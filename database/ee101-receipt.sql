-- Service-only. The caller must derive identity_id from a verified University sign-in.
create function hephzibah_university.ee101_receipt(
  identity_id uuid, requested_attempt integer default null, payload jsonb default null
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  owner_id uuid;
  item hephzibah_university.submissions%rowtype;
  activity constant text := 'EE101-load-v1';
  current_attempt integer;
  answer jsonb;
begin
  if identity_id is null or (requested_attempt is null)<>(payload is null)
     or requested_attempt<1 then return jsonb_build_object('status','invalid'); end if;
  select m.member_id into owner_id from hephzibah_university.memberships m
    join hephzibah_university.enrolments e on e.member_id=m.member_id
    where m.auth_user_id=identity_id and m.state='active'
      and e.course_id='EE101' and e.state='active'
    for share of m for update of e;
  if not found then return jsonb_build_object('status','inactive'); end if;
  select * into item from hephzibah_university.submissions
    where member_id=owner_id and course_id='EE101' and activity_id=activity
    order by attempt desc limit 1;
  current_attempt:=coalesce(item.attempt,0);
  if requested_attempt is null then
    if current_attempt=0 then return jsonb_build_object('status','empty'); end if;
  else
    if jsonb_typeof(payload)<>'object' or octet_length(payload::text)>8192
       or not (payload ?& array['answers','reason'])
       or payload - array['answers','reason'] <> '{}'::jsonb
       or jsonb_typeof(payload->'answers')<>'array'
       or jsonb_typeof(payload->'reason')<>'string'
       or char_length(btrim(payload->>'reason')) not between 1 and 1200
       or (payload->>'reason') !~ '[^[:space:]]' then
      return jsonb_build_object('status','invalid');
    end if;
    if jsonb_array_length(payload->'answers')<>4 then return jsonb_build_object('status','invalid'); end if;
    for answer in select value from jsonb_array_elements(payload->'answers') loop
      if jsonb_typeof(answer)<>'string' or (answer #>> '{}') !~ '^[0-9]{1,8}([.][0-9]{1,8})?$' then
        return jsonb_build_object('status','invalid');
      end if;
    end loop;
    if requested_attempt<=current_attempt then
      select * into item from hephzibah_university.submissions
        where member_id=owner_id and course_id='EE101' and activity_id=activity and attempt=requested_attempt;
      if not found or item.evidence is distinct from payload then return jsonb_build_object('status','conflict'); end if;
    elsif requested_attempt<>current_attempt+1 then
      return jsonb_build_object('status','conflict');
    else
      if current_attempt>0 and item.evidence=payload then return jsonb_build_object('status','unchanged'); end if;
      insert into hephzibah_university.submissions(member_id,course_id,activity_id,attempt,evidence)
        values(owner_id,'EE101',activity,requested_attempt,payload) returning * into item;
    end if;
  end if;
  return jsonb_build_object('status','ok','activity',activity,'attempt',item.attempt,
    'receipt',item.receipt_id,'submittedAt',item.submitted_at,'evidence',item.evidence);
end
$$;
revoke all on function hephzibah_university.ee101_receipt(uuid,integer,jsonb) from public,anon,authenticated;
grant execute on function hephzibah_university.ee101_receipt(uuid,integer,jsonb) to service_role;