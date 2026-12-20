-- Owner-managed EE101 release policy. No rows are seeded or activated.
create table hephzibah_university.ee101_award_policy(
  policy_id uuid primary key default gen_random_uuid(),
  authorisation text not null check(length(btrim(authorisation)) between 1 and 250),
  minimum_points smallint not null check(minimum_points between 1 and 5),
  enabled boolean not null default false,
  approved_at timestamptz not null default clock_timestamp()
);
create table hephzibah_university.ee101_awards(
  code uuid primary key default gen_random_uuid(),
  policy_id uuid not null references hephzibah_university.ee101_award_policy,
  member_id uuid not null references hephzibah_university.memberships,
  receipt_id uuid not null,
  revision integer not null,
  completion_ref text not null check(length(btrim(completion_ref)) between 1 and 250),
  approval_ref text not null check(length(btrim(approval_ref)) between 1 and 250),
  issued_at timestamptz not null default clock_timestamp(),
  foreign key(receipt_id,revision) references hephzibah_university.ee101_decisions(receipt_id,revision)
);
create index ee101_award_owner on hephzibah_university.ee101_awards(member_id,issued_at);
create index ee101_award_policy_ref on hephzibah_university.ee101_awards(policy_id);
create index ee101_award_result on hephzibah_university.ee101_awards(receipt_id,revision);
create table hephzibah_university.ee101_revocations(
  code uuid primary key references hephzibah_university.ee101_awards,
  decision_ref text not null check(length(btrim(decision_ref)) between 1 and 250),
  revoked_at timestamptz not null default clock_timestamp()
);
alter table hephzibah_university.ee101_award_policy enable row level security;
alter table hephzibah_university.ee101_awards enable row level security;
alter table hephzibah_university.ee101_revocations enable row level security;
create policy policy_private on hephzibah_university.ee101_award_policy as restrictive for all to anon,authenticated using(false) with check(false);
create policy awards_private on hephzibah_university.ee101_awards as restrictive for all to anon,authenticated using(false) with check(false);
create policy revocations_private on hephzibah_university.ee101_revocations as restrictive for all to anon,authenticated using(false) with check(false);
revoke all on hephzibah_university.ee101_award_policy,hephzibah_university.ee101_awards,hephzibah_university.ee101_revocations from public,anon,authenticated,service_role;
grant select(code,member_id,receipt_id,revision,issued_at) on hephzibah_university.ee101_awards to service_role;
grant select(code) on hephzibah_university.ee101_revocations to service_role;

-- Only the database owner can run this operation after institutional approval.
create function hephzibah_university.issue_ee101(p_policy uuid,p_receipt uuid,p_revision integer,p_completion text,p_approval text)
returns uuid language plpgsql security invoker set search_path='' as $$
declare
  learner uuid;
  required_points integer;
  result hephzibah_university.ee101_decisions%rowtype;
  certificate uuid;
begin
  select minimum_points into required_points from hephzibah_university.ee101_award_policy
    where policy_id=p_policy and enabled for share;
  if not found then return null; end if;
  select s.member_id into learner from hephzibah_university.submissions s
    join hephzibah_university.enrolments e using(member_id,course_id)
    join hephzibah_university.memberships m using(member_id)
    where s.receipt_id=p_receipt and s.course_id='EE101' and s.activity_id='EE101-load-v1'
      and e.state in ('active','finished') and m.state='active' and m.auth_user_id is not null
    for update of e for share of m;
  if not found or p_completion is null or p_approval is null or p_completion !~ '[^[:space:]]'
    or p_approval !~ '[^[:space:]]' or btrim(p_completion)=btrim(p_approval) then return null; end if;
  if exists(select from hephzibah_university.ee101_awards a where a.member_id=learner
     and not exists(select from hephzibah_university.ee101_revocations v where v.code=a.code)) then return null; end if;
  if p_receipt is distinct from (select receipt_id from hephzibah_university.submissions
    where member_id=learner and course_id='EE101' and activity_id='EE101-load-v1' order by attempt desc limit 1) then return null; end if;
  select * into result from hephzibah_university.ee101_decisions where receipt_id=p_receipt order by revision desc limit 1;
  if not found or result.revision is distinct from p_revision or result.event not in ('approve','resolve')
    or length(replace(result.criteria,'0',''))<required_points then return null; end if;
  insert into hephzibah_university.ee101_awards(policy_id,member_id,receipt_id,revision,completion_ref,approval_ref)
    values(p_policy,learner,p_receipt,p_revision,p_completion,p_approval) returning code into certificate;
  return certificate;
end $$;
revoke all on function hephzibah_university.issue_ee101(uuid,uuid,integer,text,text) from public,anon,authenticated,service_role;

create function hephzibah_university.ee101_certificate(lookup_code uuid default null,identity_id uuid default null)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  item record;
  state_text text;
begin
  if (lookup_code is null)=(identity_id is null) then return jsonb_build_object('status','unknown'); end if;
  select a.code,a.receipt_id,a.revision,a.issued_at,a.member_id into item from hephzibah_university.ee101_awards a
  where a.code=lookup_code or (identity_id is not null and a.member_id in (
    select member_id from hephzibah_university.memberships where auth_user_id=identity_id and state='active'))
  order by a.issued_at desc limit 1;
  if not found then return jsonb_build_object('status','unknown'); end if;
  if exists(select from hephzibah_university.ee101_revocations where code=item.code) then state_text:='revoked';
  elsif exists(select from hephzibah_university.ee101_decisions where receipt_id=item.receipt_id and revision>item.revision)
    or exists(select from hephzibah_university.submissions s where s.member_id=item.member_id and s.course_id='EE101'
       and s.activity_id='EE101-load-v1' and s.attempt>(select attempt from hephzibah_university.submissions where receipt_id=item.receipt_id))
    then state_text:='held';
  else state_text:='valid'; end if;
  if identity_id is null then return jsonb_build_object('status',state_text); end if;
  return jsonb_build_object('status',state_text,'code',item.code,'issuedAt',item.issued_at);
end $$;
revoke all on function hephzibah_university.ee101_certificate(uuid,uuid) from public,anon,authenticated;
grant execute on function hephzibah_university.ee101_certificate(uuid,uuid) to service_role;