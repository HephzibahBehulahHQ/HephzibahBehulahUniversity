-- Server-only entry point for the University Edge Function.
create function hephzibah_university.practice_file(
  identity_id uuid, module_code text, expected_revision bigint default null, payload jsonb default null
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  owner_id uuid;
  item hephzibah_university.practice_records%rowtype;
begin
  if module_code is null or module_code !~ '^EE101-M[1-4]$'
     or (expected_revision is null) <> (payload is null)
     or expected_revision < 0 then
    return jsonb_build_object('status','invalid');
  end if;
  select member_id into owner_id from hephzibah_university.memberships
    where auth_user_id = identity_id and state = 'active' for share;
  if not found then return jsonb_build_object('status','inactive'); end if;
  if expected_revision is null then
    select * into item from hephzibah_university.practice_records
      where member_id = owner_id and module_id = module_code;
    if not found then return jsonb_build_object('status','empty'); end if;
  elsif expected_revision = 0 then
    insert into hephzibah_university.practice_records(member_id,module_id,document)
      values(owner_id,module_code,payload) on conflict do nothing returning * into item;
  else
    update hephzibah_university.practice_records set
      document = payload, revision = revision + 1, saved_at = clock_timestamp()
      where member_id = owner_id and module_id = module_code and revision = expected_revision
      returning * into item;
  end if;
  if not found then return jsonb_build_object('status','conflict'); end if;
  return jsonb_build_object('status','ok','revision',item.revision,'savedAt',item.saved_at,
    'document',item.document);
end
$$;
revoke all on function hephzibah_university.practice_file(uuid,text,bigint,jsonb)
  from public, anon, authenticated;
grant execute on function hephzibah_university.practice_file(uuid,text,bigint,jsonb) to service_role;