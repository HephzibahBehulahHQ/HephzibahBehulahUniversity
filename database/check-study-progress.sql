begin;
set constraints all deferred;
insert into hephzibah_university.memberships (member_id,auth_user_id,state)
values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8001-000000000001','active'),
('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8001-000000000002','active'),
('00000000-0000-4000-8000-000000000003','00000000-0000-4000-8001-000000000003','suspended');

set local role service_role;
do $test$
declare
 a uuid := '00000000-0000-4000-8001-000000000001';
 b uuid := '00000000-0000-4000-8001-000000000002';
 s uuid := '00000000-0000-4000-8001-000000000003';
 m text := 'EE101';
 f text := 'hephzibah_university.study_checklist(uuid,text,bigint,jsonb)';
begin
 if has_function_privilege('authenticated',f,'execute') or has_function_privilege('anon',f,'execute')
   then raise exception 'grant mismatch'; end if;
 if hephzibah_university.study_checklist(a,m,0,'["EE101-M1-L1"]')->>'revision' is distinct from '1'
   or hephzibah_university.study_checklist(b,m)->>'status' is distinct from 'empty'
   or hephzibah_university.study_checklist(s,m,0,'[]')->>'status' is distinct from 'inactive'
   then raise exception 'ownership'; end if;
 if hephzibah_university.study_checklist(a,m,0,'[]')->>'status' is distinct from 'conflict'
   or hephzibah_university.study_checklist(b,m,1,'[]')->>'status' is distinct from 'conflict'
   then raise exception 'revision'; end if;
 if hephzibah_university.study_checklist(a,m,1,'["EE101-M2-L3"]')->>'revision' is distinct from '2'
   then raise exception 'replace'; end if;
 if hephzibah_university.study_checklist(a,m,1,'[]')->>'status' is distinct from 'conflict'
   or hephzibah_university.study_checklist(a,m)#>>'{reviewed,0}' is distinct from 'EE101-M2-L3'
   then raise exception 'reopen'; end if;
 if hephzibah_university.study_checklist(a,m,2,'["EE101-M5-L2"]')->>'status' is distinct from 'invalid'
    or hephzibah_university.study_checklist(a,m,2,'["EE101-M1-L1","EE101-M1-L1"]')->>'status' is distinct from 'invalid'
    then raise exception 'lesson check'; end if;
end
$test$;
reset role;
set local role authenticated;
do $check$
declare i int; n int;
begin
 for i in 1..3 loop
  perform set_config('request.jwt.claims',jsonb_build_object('sub','00000000-0000-4000-8001-00000000000'||i,'is_anonymous',false)::text,true);
  select count(*) into n from hephzibah_university.study_progress;
  if n <> (case when i=1 then 1 else 0 end) then raise exception 'visibility'; end if;
 end loop;
 if has_table_privilege('authenticated','hephzibah_university.study_progress','update')
   or has_table_privilege('anon','hephzibah_university.study_progress','select') then raise exception 'direct grant'; end if;
end
$check$;
reset role;
rollback;
