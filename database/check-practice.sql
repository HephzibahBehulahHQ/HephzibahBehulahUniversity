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
 m text := 'EE101-M1';
 f text := 'hephzibah_university.practice_file(uuid,text,bigint,jsonb)';
begin
 if has_function_privilege('authenticated',f,'execute') or has_function_privilege('anon',f,'execute')
   then raise exception 'grant mismatch'; end if;
 if hephzibah_university.practice_file(a,m,0,'{"note":"one"}')->>'revision' is distinct from '1'
   or hephzibah_university.practice_file(b,m)->>'status' is distinct from 'empty'
   or hephzibah_university.practice_file(s,m,0,'{}')->>'status' is distinct from 'inactive'
   then raise exception 'ownership'; end if;
 if hephzibah_university.practice_file(a,m,0,'{}')->>'status' is distinct from 'conflict'
   or hephzibah_university.practice_file(b,m,1,'{}')->>'status' is distinct from 'conflict'
   then raise exception 'revision'; end if;
 if hephzibah_university.practice_file(a,m,1,'{"note":"two"}')->>'revision' is distinct from '2'
   then raise exception 'replace'; end if;
 if hephzibah_university.practice_file(a,m,1,'{}')->>'status' is distinct from 'conflict'
   or hephzibah_university.practice_file(a,m)#>>'{document,note}' is distinct from 'two'
   then raise exception 'reopen'; end if;
end
$test$;
reset role;
rollback;
