begin;
set constraints all deferred;
insert into hephzibah_university.memberships (member_id,auth_user_id,state)
values ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8001-000000000001','active'),
('00000000-0000-4000-8000-000000000002','00000000-0000-4000-8001-000000000002','active'),
('00000000-0000-4000-8000-000000000003','00000000-0000-4000-8001-000000000003','suspended');
insert into hephzibah_university.enrolments(member_id,course_id,state)
select member_id,'EE101','active' from hephzibah_university.memberships where member_id::text like '00000000-0000-4000-8000-00000000000_';
insert into hephzibah_university.practice_records(member_id,module_id,document)
select member_id,'EE101-M1','{}' from hephzibah_university.memberships where member_id::text like '00000000-0000-4000-8000-00000000000_';
insert into hephzibah_university.submissions(member_id,course_id,activity_id,attempt,evidence)
select member_id,'EE101','test',1,'{}' from hephzibah_university.memberships where member_id::text like '00000000-0000-4000-8000-00000000000_';

set local role authenticated;
do $checks$
declare i integer; target uuid; expected int; tab text; rows_seen int; own_rows int;
begin
  foreach tab in array array['memberships','enrolments','practice_records','submissions'] loop
    if has_table_privilege('anon','hephzibah_university.'||tab,'select,insert,update,delete')
      or has_table_privilege('authenticated','hephzibah_university.'||tab,'insert,update,delete') then
      raise exception 'Unexpected grant for %',tab;
    end if;
    for i in 1..5 loop
      target:=('00000000-0000-4000-8000-00000000000'||least(i,4))::uuid;
      perform set_config('request.jwt.claims',json_build_object(
        'sub','00000000-0000-4000-8001-00000000000'||case when i=5 then 1 else i end,
        'role','authenticated','is_anonymous',i=5)::text,true);
      expected:=case when i<=2 then 1 else 0 end;
      execute format('select count(*), count(*) filter(where member_id=$1) from hephzibah_university.%I',tab)
        into rows_seen,own_rows using target;
      if rows_seen<>expected or own_rows<>expected then raise exception 'Visibility check failed for % case %',tab,i;end if;
    end loop;
  end loop;
end $checks$;
reset role;
select '20 visibility checks and 8 grant checks passed' as checks;

rollback;
