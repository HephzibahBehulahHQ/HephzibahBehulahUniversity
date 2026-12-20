begin;
set constraints all deferred;
set local role service_role;
do $$
declare
  u uuid:=gen_random_uuid(); v uuid:=gen_random_uuid();
  m uuid:=gen_random_uuid(); n uuid:=gen_random_uuid();
  a jsonb:='{"answers":["1","8","6","0.05"],"reason":"Synthetic first answer"}';
  b jsonb:=a||'{"reason":"Revised answer"}'::jsonb;
  x jsonb; y jsonb;
begin
  insert into hephzibah_university.memberships(member_id,auth_user_id,state) values(m,u,'active'),(n,v,'active');
  if hephzibah_university.ee101_receipt(u,1,a)->>'status'<>'inactive' then raise exception 'missing enrolment'; end if;
  insert into hephzibah_university.enrolments(member_id,course_id,state) values(m,'EE101','active'),(n,'EE101','active');
  if hephzibah_university.ee101_receipt(u)->>'status'<>'empty' then raise exception 'initial'; end if;
  foreach y in array array['{}'::jsonb,a||'{"grade":99}'::jsonb,a||'{"answers":[1,2,3,4]}'::jsonb,a||'{"answers":["1","2","3"]}'::jsonb,a||'{"reason":"  "}'::jsonb] loop
    if hephzibah_university.ee101_receipt(u,1,y)->>'status'<>'invalid' then raise exception 'invalid'; end if;
  end loop;
  x:=hephzibah_university.ee101_receipt(u,1,a);
  if x->>'status'<>'ok' or x->>'receipt' is null or x is distinct from hephzibah_university.ee101_receipt(u,1,a) then raise exception 'retry'; end if;
  if hephzibah_university.ee101_receipt(u,1,b)->>'status'<>'conflict' or hephzibah_university.ee101_receipt(u,3,b)->>'status'<>'conflict' then raise exception 'wrong version'; end if;
  if hephzibah_university.ee101_receipt(u,2,a)->>'status'<>'unchanged' then raise exception 'duplicate'; end if;
  y:=hephzibah_university.ee101_receipt(u,2,b);
  if y->>'attempt'<>'2' or y->>'receipt'=x->>'receipt' or y is distinct from hephzibah_university.ee101_receipt(u) or x is distinct from hephzibah_university.ee101_receipt(u,1,a) then raise exception 'revision'; end if;
  if hephzibah_university.ee101_receipt(v)->>'status'<>'empty' or hephzibah_university.ee101_receipt(v,1,a)->>'receipt'=x->>'receipt' then raise exception 'isolation';end if;
  update hephzibah_university.enrolments set state='withdrawn' where member_id=m and course_id='EE101';
  update hephzibah_university.memberships set state='suspended' where member_id=n;
  if hephzibah_university.ee101_receipt(u)->>'status'<>'inactive' or hephzibah_university.ee101_receipt(v,2,b)->>'status'<>'inactive' then raise exception 'inactive';end if;
  if has_function_privilege('authenticated','hephzibah_university.ee101_receipt(uuid,integer,jsonb)','execute') or has_function_privilege('anon','hephzibah_university.ee101_receipt(uuid,integer,jsonb)','execute') then raise exception 'grant';end if;
end $$;
reset role;
select 'receipt checks passed' as result;
rollback;