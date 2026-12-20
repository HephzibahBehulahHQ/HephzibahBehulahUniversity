-- Design review only. Apply in a caller-controlled transaction after university-schema.sql.
-- No RPC endpoint, enrolment, policy, panel, grade or award is provisioned here.
-- Only a trusted backend may supply identity_id after checking a confirmed, non-anonymous
-- identity. Require explicit learner confirmation and validation of the unmodified device
-- file before requesting a new attempt. Never infer authorship or academic quality from this check.
-- This validator targets the guided EE101-portfolio-v1 case in proposal/ee101-portfolio.js.
-- It accepts the exported structure, not the partial drafts accepted by the local editor.

create function hephzibah_university.ee101_portfolio_valid(p jsonb)
returns boolean language plpgsql immutable security invoker set search_path='' as $$
declare
  d jsonb:=p->'divider';
  m jsonb:=p->'meter';
  native jsonb:=p->'project';
  item jsonb;
  xy jsonb;
  fields text[];
  amount numeric;
  i integer;
  parts constant jsonb:='[{"instanceId":"source-1","libraryId":"power.dc-source","reference":"V1"},{"instanceId":"resistor-top-1","libraryId":"passive.resistor","reference":"R1"},{"instanceId":"resistor-bottom-1","libraryId":"passive.resistor","reference":"R2"},{"instanceId":"ground-1","libraryId":"ground.signal","reference":"GND"}]';
begin
  if jsonb_typeof(p) is distinct from 'object' or octet_length(p::text)>1310720
     or p - array['activity','divider','meter','project','report'] <> '{}'::jsonb
     or p->>'activity' is distinct from 'EE101-portfolio-v1'
     or jsonb_typeof(p->'report') is distinct from 'string'
     or char_length(p->>'report')>3200 or p->>'report' !~ '[^[:space:]]'
     or jsonb_typeof(d) is distinct from 'object' or jsonb_typeof(m) is distinct from 'object'
     or jsonb_typeof(native) is distinct from 'object' then return false; end if;

  if d - array['notes','readings'] <> '{"format":"hbu.ee101.m2.practice/1","module":"EE101-M2"}'::jsonb
     or jsonb_typeof(d->'notes') is distinct from 'array' or jsonb_array_length(d->'notes')<>3
     or jsonb_typeof(d->'readings') is distinct from 'array' or jsonb_array_length(d->'readings') not between 2 and 12
     then return false; end if;
  for item in select value from jsonb_array_elements(d->'notes') loop
    if jsonb_typeof(item)<>'string' or char_length(item#>>'{}')>1200 then return false; end if;
  end loop;
  for item in select value from jsonb_array_elements(d->'readings') loop
    if jsonb_typeof(item)<>'object' or item - array['prediction','values'] <> '{}'::jsonb
       or jsonb_typeof(item->'prediction') is distinct from 'number'
       or (item->>'prediction')::numeric not between 0 and 24
       or jsonb_typeof(item->'values') is distinct from 'array' or jsonb_array_length(item->'values')<>3
       then return false; end if;
    for i in 0..2 loop
      if jsonb_typeof(item->'values'->i) is distinct from 'number' then return false; end if;
      amount:=(item->'values'->>i)::numeric;
      if (i=0 and amount not between 0 and 24) or (i>0 and amount not between 1 and 1000000)
        then return false; end if;
    end loop;
  end loop;
  -- JSON containment alone ignores array order. Require the exact ordered trials.
  if not exists(select from jsonb_array_elements(d->'readings') where value->'values'='[5,1000,2000]'::jsonb)
     or not exists(select from jsonb_array_elements(d->'readings') where value->'values'='[5,1000,4000]'::jsonb)
     then return false; end if;

  if m - array['note','trials'] <> '{"format":"hbu.ee101.experiment/1","module":4}'::jsonb
     or jsonb_typeof(m->'note') is distinct from 'string' or char_length(m->>'note')>1600
     or jsonb_typeof(m->'trials') is distinct from 'array' or jsonb_array_length(m->'trials') not between 2 and 12
     or not ((m->'trials') @> '[{"values":[3.32]},{"values":[3.20]}]'::jsonb)
     then return false; end if;
  for item in select value from jsonb_array_elements(m->'trials') loop
    if jsonb_typeof(item)<>'object' or item - array['prediction','values'] <> '{}'::jsonb
       or jsonb_typeof(item->'prediction') is distinct from 'number'
       or jsonb_typeof(item->'values') is distinct from 'array' or jsonb_array_length(item->'values')<>1
       or jsonb_typeof(item#>'{values,0}') is distinct from 'number' then return false; end if;
    amount:=(item#>>'{values,0}')::numeric;
    if amount not between 0 and 24 or round(amount,2)<>amount then return false; end if;
  end loop;

  -- The lab creates a clean copy with fixed wiring, no extra history and new metadata.
  if native - array['id','metadata','components','breadboard','nets'] <> '{"schemaVersion":1,"history":[]}'::jsonb
     or native->'breadboard' is distinct from '{"model":"busboard-bb400","pinHoles":{"source-1:+":"TP2","source-1:-":"BM2","resistor-top-1:1":"B6","resistor-top-1:2":"B11","resistor-bottom-1:1":"D11","resistor-bottom-1:2":"D16","ground-1:0":"BM10"},"jumpers":[{"from":"TP3","to":"A6"},{"from":"C16","to":"BM16"}]}'::jsonb
     or native->'nets' is distinct from '[{"id":"VCC","endpoints":["source-1:+","resistor-top-1:1"]},{"id":"VOUT","endpoints":["resistor-top-1:2","resistor-bottom-1:1"]},{"id":"GND","endpoints":["resistor-bottom-1:2","source-1:-","ground-1:0"]}]'::jsonb
     or coalesce(native->>'id','') !~ '^hbu-ee101-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
     or (native->'metadata') - array['createdAt','updatedAt'] is distinct from '{"name":"EE101 • Divider","locale":"en"}'::jsonb
     or coalesce(native#>>'{metadata,createdAt}','') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}[.][0-9]{3}Z$'
     or native#>>'{metadata,createdAt}' is distinct from native#>>'{metadata,updatedAt}'
     or jsonb_typeof(native->'components') is distinct from 'array' or jsonb_array_length(native->'components')<>4
     then return false; end if;
  for i in 0..3 loop
    item:=native->'components'->i;
    if item - array['value','position'] is distinct from parts->i
       or jsonb_typeof(item->'value') is distinct from 'string' or char_length(item->>'value')>64
       or jsonb_typeof(item->'position') is distinct from 'object'
       or not ((item->'position') ?& array['breadboard','pcb','schematic'])
       or (item->'position') - array['breadboard','pcb','schematic'] <> '{}'::jsonb then return false; end if;
    for xy in select value from jsonb_each(item->'position') loop
      if jsonb_typeof(xy)<>'array' or jsonb_array_length(xy)<>2
        or jsonb_typeof(xy->0)<>'number' or jsonb_typeof(xy->1)<>'number' then return false; end if;
    end loop;
    fields:=regexp_match(btrim(item->>'value'),'^([0-9]*[.]?[0-9]+)[[:space:]]*(V|[kM]?(Ω|ohms?))$','i');
    if fields is null or left(fields[2],1)='m' or (i in (0,3))<>(upper(fields[2])='V') then return false; end if;
    amount:=fields[1]::numeric * case when left(fields[2],1)='M' then 1000000 when lower(left(fields[2],1))='k' then 1000 else 1 end;
    if (i=0 and amount<>5) or (i=1 and amount<>1000) or (i=2 and amount not in (2000,4000))
       or (i=3 and amount<>0) then return false; end if;
  end loop;
  return true;
exception when data_exception then
  return false;
end
$$;

create table hephzibah_university.ee101_portfolio_attempts (
  receipt_id uuid primary key default gen_random_uuid(),
  member_id uuid not null,
  course_id text not null default 'EE101' check(course_id='EE101'),
  attempt integer not null check(attempt>0),
  evidence jsonb not null check(hephzibah_university.ee101_portfolio_valid(evidence)),
  submitted_at timestamptz not null default clock_timestamp(),
  foreign key(member_id,course_id) references hephzibah_university.enrolments(member_id,course_id),
  unique(member_id,attempt),
  unique(receipt_id,member_id)
);

-- Owner assigns a distinct panel per exact receipt. A new attempt starts unassigned.
create table hephzibah_university.ee101_portfolio_panels (
  receipt_id uuid primary key,
  learner uuid not null,
  marker uuid not null references hephzibah_university.memberships(member_id),
  moderator uuid not null references hephzibah_university.memberships(member_id),
  appeal_reviewer uuid not null references hephzibah_university.memberships(member_id),
  active boolean not null default false,
  foreign key(receipt_id,learner) references hephzibah_university.ee101_portfolio_attempts(receipt_id,member_id),
  check (learner not in (marker,moderator,appeal_reviewer)
    and marker<>moderator and marker<>appeal_reviewer and moderator<>appeal_reviewer)
);
create index portfolio_marker_idx on hephzibah_university.ee101_portfolio_panels(marker);
create index portfolio_moderator_idx on hephzibah_university.ee101_portfolio_panels(moderator);
create index portfolio_appeal_idx on hephzibah_university.ee101_portfolio_panels(appeal_reviewer);

-- Require a written observation for each catalogue dimension, without a numeric grade.
create function hephzibah_university.ee101_portfolio_rubric(p jsonb)
returns boolean language sql immutable security invoker set search_path='' as $$
  select case when jsonb_typeof(p)='object' then
    p ?& array['subjectAccuracy','methodAndEvidence','reasoningAndLimitations','communicationAndAttribution']
    and (select count(*)=4 and bool_and(jsonb_typeof(value)='string'
         and char_length(value#>>'{}')<=1500 and (value#>>'{}') ~ '[^[:space:]]') from jsonb_each(p))
    else false end
$$;

create table hephzibah_university.ee101_portfolio_decisions (
  receipt_id uuid not null references hephzibah_university.ee101_portfolio_panels(receipt_id),
  revision integer not null check(revision>0),
  actor uuid not null references hephzibah_university.memberships(member_id),
  event text not null check(event in ('mark','return','approve','appeal','resolve')),
  observations jsonb,
  feedback text not null check(char_length(feedback) between 1 and 1500 and feedback ~ '[^[:space:]]'),
  recorded_at timestamptz not null default clock_timestamp(),
  primary key(receipt_id,revision),
  check(case when event in ('mark','approve','resolve')
    then hephzibah_university.ee101_portfolio_rubric(observations) else observations is null end)
);
create index portfolio_actor_idx on hephzibah_university.ee101_portfolio_decisions(actor);

alter table hephzibah_university.ee101_portfolio_attempts enable row level security;
alter table hephzibah_university.ee101_portfolio_panels enable row level security;
alter table hephzibah_university.ee101_portfolio_decisions enable row level security;
create policy portfolio_private_attempts on hephzibah_university.ee101_portfolio_attempts
  as restrictive for all to anon,authenticated using(false) with check(false);
create policy portfolio_private_panels on hephzibah_university.ee101_portfolio_panels
  as restrictive for all to anon,authenticated using(false) with check(false);
create policy portfolio_private_decisions on hephzibah_university.ee101_portfolio_decisions
  as restrictive for all to anon,authenticated using(false) with check(false);

-- Read latest with just identity_id, recover a specific attempt by number, or append
-- explicitly with both number and payload. The enrolment row serializes this course's writes.
create function hephzibah_university.ee101_portfolio_receipt(identity_id uuid,
  requested_attempt integer default null,payload jsonb default null)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  owner_id uuid;
  item hephzibah_university.ee101_portfolio_attempts%rowtype;
  latest integer;
begin
  select m.member_id into owner_id from hephzibah_university.memberships m
    join hephzibah_university.enrolments e using(member_id)
    where m.auth_user_id=identity_id and m.state='active' and e.course_id='EE101' and e.state='active'
    for update of e for share of m;
  if not found then return '{"status":"inactive"}'::jsonb; end if;
  if requested_attempt<1 or (payload is not null and
     (requested_attempt is null or not hephzibah_university.ee101_portfolio_valid(payload)))
     then return '{"status":"invalid"}'::jsonb; end if;

  select * into item from hephzibah_university.ee101_portfolio_attempts
    where member_id=owner_id order by attempt desc limit 1;
  latest:=coalesce(item.attempt,0);
  if requested_attempt<=latest then
    select * into item from hephzibah_university.ee101_portfolio_attempts
      where member_id=owner_id and attempt=requested_attempt;
    if not found then return '{"status":"empty"}'::jsonb; end if;
    if payload is not null and item.evidence is distinct from payload then
      return '{"status":"conflict"}'::jsonb;
    end if;
  elsif payload is null then
    if requested_attempt is not null or latest=0 then return '{"status":"empty"}'::jsonb; end if;
  else
    if requested_attempt::bigint<>latest::bigint+1 then return '{"status":"conflict"}'::jsonb; end if;
    -- The device editor regenerates the copy identifier and timestamps on open.
    -- Ignore only these transient fields when deciding if a new attempt changed.
    if latest>0 and (item.evidence #- '{project,id}' #- '{project,metadata}') =
                    (payload #- '{project,id}' #- '{project,metadata}') then
      return '{"status":"unchanged"}'::jsonb;
    end if;
    insert into hephzibah_university.ee101_portfolio_attempts(member_id,attempt,evidence)
      values(owner_id,requested_attempt,payload) returning * into item;
  end if;
  return jsonb_build_object('status','ok','activity','EE101-portfolio-v1','attempt',item.attempt,
    'receipt',item.receipt_id,'submittedAt',item.submitted_at,'evidence',item.evidence);
end
$$;

-- Keep panel assignments stable. Owner maintenance must lock the corresponding
-- enrolment row before deactivating a panel or changing its roster.
create function hephzibah_university.ee101_portfolio_review(identity_id uuid,receipt uuid,
  operation text default 'read', prior integer default null, rubric jsonb default null, message text default null)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
  who uuid;
  job text;
  sub hephzibah_university.ee101_portfolio_attempts%rowtype;
  panel hephzibah_university.ee101_portfolio_panels%rowtype;
  previous hephzibah_university.ee101_portfolio_decisions%rowtype;
  actions text[]:=array[]::text[];
  history jsonb;
  rev integer;
  denied constant jsonb:='{"status":"inactive"}';
begin
  select member_id into who from hephzibah_university.memberships
    where auth_user_id=identity_id and state='active' for share;
  if not found or operation is null then return denied; end if;
  select s.* into sub from hephzibah_university.ee101_portfolio_attempts s
    join hephzibah_university.enrolments e using(member_id,course_id)
    join hephzibah_university.memberships m using(member_id)
    where s.receipt_id=receipt and e.state='active' and m.state='active' and m.auth_user_id is not null
    for update of e for share of m;
  if not found then return denied; end if;
  select * into panel from hephzibah_university.ee101_portfolio_panels where receipt_id=receipt and active;
  if sub.member_id=who then job:='learner';
  elsif panel.marker=who then job:='marker';
  elsif panel.moderator=who then job:='moderator';
  elsif panel.appeal_reviewer=who then job:='appeal reviewer';
  else return denied; end if;

  select * into previous from hephzibah_university.ee101_portfolio_decisions
    where receipt_id=receipt order by revision desc limit 1;
  rev:=coalesce(previous.revision,0);
  if job='appeal reviewer' and coalesce(previous.event,'') not in ('appeal','resolve') then return denied; end if;
  if exists(select from hephzibah_university.ee101_portfolio_decisions
    where receipt_id=receipt and actor=who and
      ((job='marker' and event<>'mark') or (job='moderator' and event not in ('return','approve'))
       or (job='appeal reviewer' and event<>'resolve'))) then return denied; end if;

  if panel.receipt_id is not null then
    if job='marker' and (rev=0 or previous.event='return') then actions:=array['mark'];
    elsif job='moderator' and previous.event='mark' and previous.actor<>who then actions:=array['return','approve'];
    elsif job='learner' and previous.event='approve' then actions:=array['appeal'];
    elsif job='appeal reviewer' and previous.event='appeal' then actions:=array['resolve'];
    end if;
  end if;
  if operation<>'read' then
    if not (operation=any(actions)) then return denied; end if;
    if prior is distinct from rev then return '{"status":"conflict"}'::jsonb; end if;
    if operation='approve' then
      if message is not null or rubric is not null then return '{"status":"invalid"}'::jsonb; end if;
      message:=previous.feedback;
      rubric:=previous.observations;
    else
      if message is null or char_length(message)>1500 or message !~ '[^[:space:]]'
        then return '{"status":"invalid"}'::jsonb; end if;
      if operation in ('mark','resolve') then
        if not hephzibah_university.ee101_portfolio_rubric(rubric) then return '{"status":"invalid"}'::jsonb; end if;
      elsif rubric is not null then return '{"status":"invalid"}'::jsonb;
      end if;
    end if;
    insert into hephzibah_university.ee101_portfolio_decisions(receipt_id,revision,actor,event,observations,feedback)
      values(receipt,rev+1,who,operation,rubric,message);
    return jsonb_build_object('status','recorded','revision',rev+1);
  end if;

  -- Staff see the exact snapshot and workflow. No account IDs are added to responses.
  -- A learner sees only released feedback and the appeal history.
  select coalesce(jsonb_agg(jsonb_build_object('revision',revision,'event',event,
    'observations',observations,'feedback',feedback,'recordedAt',recorded_at) order by revision),'[]'::jsonb)
    into history from hephzibah_university.ee101_portfolio_decisions
    where receipt_id=receipt and (job<>'learner' or event in ('approve','appeal','resolve'));
  return jsonb_build_object('status','ok','role',job,'attempt',sub.attempt,'actions',actions,
    'revision',case when job='learner' and history='[]'::jsonb then 0 else rev end,
    'history',history,'evidence',sub.evidence);
end
$$;

revoke all on hephzibah_university.ee101_portfolio_attempts,
  hephzibah_university.ee101_portfolio_panels,hephzibah_university.ee101_portfolio_decisions
  from public,anon,authenticated,service_role;
grant select,insert on hephzibah_university.ee101_portfolio_attempts,
  hephzibah_university.ee101_portfolio_decisions to service_role;
grant select on hephzibah_university.ee101_portfolio_panels to service_role;

revoke all on function hephzibah_university.ee101_portfolio_valid(jsonb),
  hephzibah_university.ee101_portfolio_rubric(jsonb),
  hephzibah_university.ee101_portfolio_receipt(uuid,integer,jsonb),
  hephzibah_university.ee101_portfolio_review(uuid,uuid,text,integer,jsonb,text)
  from public,anon,authenticated,service_role;
grant execute on function hephzibah_university.ee101_portfolio_valid(jsonb),
  hephzibah_university.ee101_portfolio_rubric(jsonb),
  hephzibah_university.ee101_portfolio_receipt(uuid,integer,jsonb),
  hephzibah_university.ee101_portfolio_review(uuid,uuid,text,integer,jsonb,text)
  to service_role;
