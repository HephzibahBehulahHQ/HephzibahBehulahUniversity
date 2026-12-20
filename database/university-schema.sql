-- Apply only to the existing University schema. The caller supplies the transaction.
create table hephzibah_university.memberships (
  member_id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null deferrable initially immediate,
  state text not null default 'pending' check (state in ('pending','active','suspended','closed')),
  created_at timestamptz not null default now()
);
create table hephzibah_university.enrolments (
  member_id uuid not null references hephzibah_university.memberships(member_id),
  course_id text not null check (course_id ~ '^[A-Z]{2}[0-9]{3}$'),
  state text not null default 'pending' check (state in ('pending','active','withdrawn','finished')),
  created_at timestamptz not null default now(),
  primary key (member_id,course_id)
);
create table hephzibah_university.practice_records (
  member_id uuid not null references hephzibah_university.memberships(member_id),
  module_id text not null check (module_id ~ '^EE101-M[1-4]$'),
  document jsonb not null check (jsonb_typeof(document)='object' and octet_length(document::text)<=65536),
  revision bigint not null default 1 check (revision>0),
  saved_at timestamptz not null default now(),
  primary key (member_id,module_id)
);
create table hephzibah_university.submissions (
  receipt_id uuid primary key default gen_random_uuid(),
  member_id uuid not null,
  course_id text not null,
  activity_id text not null check (char_length(activity_id) between 1 and 90),
  attempt integer not null check (attempt>0),
  evidence jsonb not null check (jsonb_typeof(evidence)='object' and octet_length(evidence::text)<=65536),
  submitted_at timestamptz not null default now(),
  foreign key(member_id,course_id) references hephzibah_university.enrolments(member_id,course_id),
  unique (member_id,course_id,activity_id,attempt)
);

alter table hephzibah_university.memberships enable row level security;
alter table hephzibah_university.enrolments enable row level security;
alter table hephzibah_university.practice_records enable row level security;
alter table hephzibah_university.submissions enable row level security;

revoke all on hephzibah_university.memberships, hephzibah_university.enrolments,
  hephzibah_university.practice_records, hephzibah_university.submissions
  from public, anon, authenticated, service_role;
grant select on hephzibah_university.memberships, hephzibah_university.enrolments,
  hephzibah_university.practice_records, hephzibah_university.submissions to authenticated;
grant select,insert,update on hephzibah_university.memberships,hephzibah_university.enrolments to service_role;
grant select,insert,update,delete on hephzibah_university.practice_records to service_role;
grant select,insert on hephzibah_university.submissions to service_role;

create policy member_read on hephzibah_university.memberships for select to authenticated
  using (((select auth.jwt())->>'is_anonymous')='false' and auth_user_id=(select auth.uid()) and state='active');
create policy enrolment_read on hephzibah_university.enrolments for select to authenticated
  using (((select auth.jwt())->>'is_anonymous')='false' and member_id in (select member_id from hephzibah_university.memberships));
create policy practice_read on hephzibah_university.practice_records for select to authenticated
  using (((select auth.jwt())->>'is_anonymous')='false' and member_id in (select member_id from hephzibah_university.memberships));
create policy receipt_read on hephzibah_university.submissions for select to authenticated
  using (((select auth.jwt())->>'is_anonymous')='false' and member_id in (select member_id from hephzibah_university.memberships));
