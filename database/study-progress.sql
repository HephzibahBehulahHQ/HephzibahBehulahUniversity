-- Personal study checklist. This table cannot award credit or change enrolment.
create table hephzibah_university.study_progress (
  member_id uuid not null references hephzibah_university.memberships(member_id),
  course_id text not null check (course_id = 'EE101'),
  reviewed jsonb not null check (jsonb_typeof(reviewed)='array'
    and jsonb_array_length(reviewed)<=16 and reviewed <@ '["EE101-M1-L1","EE101-M1-L2","EE101-M1-L3","EE101-M1-L4","EE101-M2-L1","EE101-M2-L2","EE101-M2-L3","EE101-M2-L4","EE101-M3-L1","EE101-M3-L2","EE101-M3-L3","EE101-M3-L4","EE101-M4-L1","EE101-M4-L2","EE101-M4-L3","EE101-M4-L4"]'::jsonb),
  revision bigint not null default 1 check (revision>0),
  saved_at timestamptz not null default now(),
  primary key (member_id,course_id)
);
alter table hephzibah_university.study_progress enable row level security;
revoke all on hephzibah_university.study_progress from public, anon, authenticated, service_role;
grant select on hephzibah_university.study_progress to authenticated;
grant select,insert,update on hephzibah_university.study_progress to service_role;
create policy study_progress_read on hephzibah_university.study_progress for select to authenticated
  using (((select auth.jwt())->>'is_anonymous')='false'
    and member_id in (select member_id from hephzibah_university.memberships));

-- Server-only entry point for the University Edge Function.
create function hephzibah_university.study_checklist(
  identity_id uuid, course_code text, expected_revision bigint default null, payload jsonb default null
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  owner_id uuid;
  item hephzibah_university.study_progress%rowtype;
begin
  if course_code is null or course_code <> 'EE101'
     or (expected_revision is null) <> (payload is null)
     or expected_revision < 0 then
    return jsonb_build_object('status','invalid');
  end if;
  if payload is not null then
    if jsonb_typeof(payload) <> 'array' then return jsonb_build_object('status','invalid'); end if;
    if jsonb_array_length(payload)>16 or
      jsonb_array_length(payload)<>(select count(distinct value) from jsonb_array_elements_text(payload)
        where value ~ '^EE101-M[1-4]-L[1-4]$') then
      return jsonb_build_object('status','invalid');
    end if;
  end if;
  select member_id into owner_id from hephzibah_university.memberships
    where auth_user_id = identity_id and state = 'active' for share;
  if not found then return jsonb_build_object('status','inactive'); end if;
  if expected_revision is null then
    select * into item from hephzibah_university.study_progress
      where member_id = owner_id and course_id = course_code;
    if not found then return jsonb_build_object('status','empty'); end if;
  elsif expected_revision = 0 then
    insert into hephzibah_university.study_progress(member_id,course_id,reviewed)
      values(owner_id,course_code,payload) on conflict do nothing returning * into item;
  else
    update hephzibah_university.study_progress set
      reviewed = payload, revision = revision + 1, saved_at = clock_timestamp()
      where member_id = owner_id and course_id = course_code and revision = expected_revision
      returning * into item;
  end if;
  if not found then return jsonb_build_object('status','conflict'); end if;
  return jsonb_build_object('status','ok','revision',item.revision,'savedAt',item.saved_at,
    'reviewed',item.reviewed);
end
$$;
revoke all on function hephzibah_university.study_checklist(uuid,text,bigint,jsonb)
  from public, anon, authenticated;
grant execute on function hephzibah_university.study_checklist(uuid,text,bigint,jsonb) to service_role;