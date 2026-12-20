-- Owner assigns a distinct panel per receipt. No browser or Edge Function can create a panel.
create table hephzibah_university.ee101_panels (
  receipt_id uuid primary key references hephzibah_university.submissions(receipt_id),
  marker uuid not null references hephzibah_university.memberships(member_id),
  moderator uuid not null references hephzibah_university.memberships(member_id),
  appeal_reviewer uuid not null references hephzibah_university.memberships(member_id),
  active boolean not null default false,
  check (marker<>moderator and marker<>appeal_reviewer and moderator<>appeal_reviewer)
);
create index ee101_marker_idx on hephzibah_university.ee101_panels(marker);
create index ee101_moderator_idx on hephzibah_university.ee101_panels(moderator);
create index ee101_appeal_idx on hephzibah_university.ee101_panels(appeal_reviewer);
create table hephzibah_university.ee101_decisions (
  receipt_id uuid not null references hephzibah_university.ee101_panels(receipt_id),
  revision integer not null check (revision>0),
  actor uuid not null references hephzibah_university.memberships(member_id),
  event text not null check(event in ('mark','return','approve','appeal','resolve')),
  criteria text check(criteria ~ '^[01]{5}$'),
  feedback text not null check(char_length(feedback) between 1 and 1500 and feedback ~ '[^[:space:]]'),
  recorded_at timestamptz not null default clock_timestamp(),
  primary key(receipt_id,revision),
  check ((event in ('mark','approve','resolve'))=(criteria is not null))
);
create index ee101_actor_idx on hephzibah_university.ee101_decisions(actor);
alter table hephzibah_university.ee101_panels enable row level security;
alter table hephzibah_university.ee101_decisions enable row level security;
revoke all on hephzibah_university.ee101_panels,hephzibah_university.ee101_decisions from public,anon,authenticated,service_role;
grant select on hephzibah_university.ee101_panels,hephzibah_university.ee101_decisions to service_role;
grant insert on hephzibah_university.ee101_decisions to service_role;

create function hephzibah_university.ee101_review(identity_id uuid, receipt uuid,
  operation text default 'read', prior integer default null, marks text default null, message text default null)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  who uuid;
  job text;
  sub hephzibah_university.submissions%rowtype;
  panel hephzibah_university.ee101_panels%rowtype;
  last_event hephzibah_university.ee101_decisions%rowtype;
  actions text[]:=array[]::text[];
  history jsonb;
  rev integer;
  answer text;
  denied constant jsonb:='{"status":"inactive"}';
begin
  select member_id into who from hephzibah_university.memberships
    where auth_user_id=identity_id and state='active' for share;
  if not found then return denied; end if;
  select s.* into sub from hephzibah_university.submissions s
    join hephzibah_university.enrolments e using(member_id,course_id)
    join hephzibah_university.memberships m using(member_id)
    where s.receipt_id=receipt and s.activity_id='EE101-load-v1' and s.course_id='EE101'
      and e.state='active' and m.state='active' for update of e for share of m;
  if not found then return denied; end if;
  select * into panel from hephzibah_university.ee101_panels where receipt_id=receipt and active;
  if sub.member_id=who then job:='learner';
  elsif panel.receipt_id is null or sub.member_id in (panel.marker,panel.moderator,panel.appeal_reviewer) then return denied;
  elsif panel.marker=who then job:='marker';
  elsif panel.moderator=who then job:='moderator';
  elsif panel.appeal_reviewer=who then job:='appeal reviewer';
  else return denied; end if;
  select * into last_event from hephzibah_university.ee101_decisions
    where receipt_id=receipt order by revision desc limit 1;
  rev:=coalesce(last_event.revision,0);
  if job='appeal reviewer' and coalesce(last_event.event,'') not in ('appeal','resolve') then return denied; end if;
  if job in ('marker','moderator') and exists (
    select from hephzibah_university.ee101_decisions where receipt_id=receipt and actor=who
    and ((job='marker' and event in ('return','approve')) or (job='moderator' and event='mark'))
  ) then return denied; end if;
  if panel.receipt_id is not null and sub.member_id not in (panel.marker,panel.moderator,panel.appeal_reviewer) then
    if job='marker' and (rev=0 or last_event.event='return') then actions:=array['mark'];
    elsif job='moderator' and last_event.event='mark' and last_event.actor<>who then actions:=array['return','approve'];
    elsif job='learner' and last_event.event='approve' then actions:=array['appeal'];
    elsif job='appeal reviewer' and last_event.event='appeal' and not exists(
      select from hephzibah_university.ee101_decisions where receipt_id=receipt and actor=who and event in ('mark','approve','return')
    ) then actions:=array['resolve']; end if;
  end if;
  if operation is null then return denied; end if;
  if operation<>'read' then
    if prior is distinct from rev then return jsonb_build_object('status','conflict'); end if;
    if not (operation=any(actions)) then return denied; end if;
    if (operation<>'approve' and (message is null or char_length(message) not between 1 and 1500 or message !~ '[^[:space:]]')) or (operation='approve' and message is not null)
      or (operation in ('mark','resolve') and (marks is null or marks !~ '^[01]{5}$'))
      or (operation not in ('mark','resolve') and marks is not null)
    then return jsonb_build_object('status','invalid'); end if;
    if operation='approve' then
      marks:=last_event.criteria;
      answer:=last_event.feedback;
    else answer:=btrim(message); end if;
    insert into hephzibah_university.ee101_decisions(receipt_id,revision,actor,event,criteria,feedback)
      values(receipt,rev+1,who,operation,marks,answer);
    return jsonb_build_object('status','recorded','revision',rev+1);
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('revision',revision,'event',event,'criteria',criteria,
    'feedback',feedback,'recordedAt',recorded_at) order by revision),'[]'::jsonb) into history
    from hephzibah_university.ee101_decisions
    where receipt_id=receipt and (job<>'learner' or event in ('approve','appeal','resolve'));
  return jsonb_build_object('status','ok','role',job,'attempt',sub.attempt,'actions',actions,
    'revision',case when job='learner' and history='[]'::jsonb then 0 else rev end,
    'history',history,'evidence',sub.evidence);
end
$$;
revoke all on function hephzibah_university.ee101_review(uuid,uuid,text,integer,text,text) from public,anon,authenticated;
grant execute on function hephzibah_university.ee101_review(uuid,uuid,text,integer,text,text) to service_role;