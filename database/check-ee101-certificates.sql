begin;
set constraints all deferred;
do $$
declare
  student uuid:=gen_random_uuid(); marker uuid:=gen_random_uuid(); moderator uuid:=gen_random_uuid();
  appeal uuid:=gen_random_uuid(); outsider uuid:=gen_random_uuid(); other uuid:=gen_random_uuid();
  policy uuid; cert uuid; replacement uuid; z uuid; r uuid; resp jsonb;
begin
  foreach z in array array[student,marker,moderator,appeal,outsider,other] loop
    insert into hephzibah_university.memberships(member_id,auth_user_id,state) values(z,z,'active');
  end loop;
  insert into hephzibah_university.enrolments(member_id,course_id,state) values(student,'EE101','active');
  r:=(hephzibah_university.ee101_receipt(student,1,'{"answers":["1","8","6","0.0499"],"reason":"Synthetic"}')->>'receipt')::uuid;
  insert into hephzibah_university.ee101_panels values(r,marker,moderator,appeal,true);
  set local role service_role;
  if hephzibah_university.ee101_review(outsider,r)->>'status'<>'inactive' or
     hephzibah_university.ee101_review(appeal,r)->>'status'<>'inactive' then raise exception 'unassigned';end if;
  if hephzibah_university.ee101_review(student,r,'mark',0,'11111','self')->>'status'<>'inactive' then raise exception 'self';end if;
  if hephzibah_university.ee101_review(marker,r,'mark',0,'111','bad')->>'status'<>'invalid' then raise exception 'criteria';end if;
  if hephzibah_university.ee101_review(marker,r,'mark',0,'11000','first')->>'revision' is distinct from '1' then raise exception 'first';end if;
  if hephzibah_university.ee101_review(marker,r,'approve',1)->>'status'<>'inactive' then raise exception 'not independent';end if;
  if hephzibah_university.ee101_review(student,r)->'history'<>'[]'::jsonb then raise exception 'premature feedback';end if;
  if hephzibah_university.ee101_review(moderator,r,'return',0,null,'retry')->>'status'<>'conflict' then raise exception 'revision';end if;
  perform hephzibah_university.ee101_review(moderator,r,'return',1,null,'review reasoning');
  perform hephzibah_university.ee101_review(marker,r,'mark',2,'11110','revised');
  if hephzibah_university.ee101_review(moderator,r,'approve',3,'11111')->>'status'<>'invalid' then raise exception 'score change';end if;
  perform hephzibah_university.ee101_review(moderator,r,'approve',3);
  resp:=hephzibah_university.ee101_review(student,r);
  if jsonb_array_length(resp->'history')<>1 or resp#>>'{history,0,criteria}' is distinct from '11110' or resp#>>'{history,0,feedback}' is distinct from 'revised' then raise exception 'release';end if;
  reset role;
  insert into hephzibah_university.ee101_award_policy(authorisation,minimum_points)
    values('Synthetic test only',5) returning policy_id into policy;
  if hephzibah_university.issue_ee101(policy,r,4,'work','approval') is not null then raise exception 'disabled';end if;
  update hephzibah_university.ee101_award_policy set enabled=true where policy_id=policy;
  if hephzibah_university.issue_ee101(policy,r,4,'work','approval') is not null then raise exception 'threshold';end if;
  update hephzibah_university.ee101_award_policy set minimum_points=4 where policy_id=policy;
  if hephzibah_university.issue_ee101(policy,r,3,'work','approval') is not null or
     hephzibah_university.issue_ee101(policy,r,4,'','approval') is not null then raise exception 'missing approval';end if;
  cert:=hephzibah_university.issue_ee101(policy,r,4,'work','approval');
  if cert is null or hephzibah_university.issue_ee101(policy,r,4,'work','other') is not null then raise exception 'duplicate';end if;
  set local role service_role;
  if hephzibah_university.ee101_certificate(cert) is distinct from '{"status":"valid"}'::jsonb or
    hephzibah_university.ee101_certificate(null,student)->>'code' is distinct from cert::text or
    hephzibah_university.ee101_certificate(null,outsider) is distinct from '{"status":"unknown"}'::jsonb or
    hephzibah_university.ee101_certificate(r) is distinct from '{"status":"unknown"}'::jsonb then raise exception 'disclosure';end if;
  perform hephzibah_university.ee101_review(student,r,'appeal',4,null,'Please review criterion five');
  if hephzibah_university.ee101_certificate(cert) is distinct from '{"status":"held"}'::jsonb then raise exception 'appeal hold';end if;
  if hephzibah_university.ee101_review(moderator,r,'resolve',5,'11111','no')->>'status'<>'inactive' then raise exception 'appeal role';end if;
  perform hephzibah_university.ee101_review(appeal,r,'resolve',5,'11111','criterion met');
  resp:=hephzibah_university.ee101_review(student,r);
  if resp->>'revision' is distinct from '6' or resp#>>'{history,2,criteria}' is distinct from '11111' or resp->'actions'<>'[]'::jsonb then raise exception 'appeal';end if;
  reset role;
  if hephzibah_university.ee101_certificate(cert) is distinct from '{"status":"held"}'::jsonb then raise exception 'new decision';end if;
  insert into hephzibah_university.ee101_revocations(code,decision_ref) values(cert,'test withdrawal');
  replacement:=hephzibah_university.issue_ee101(policy,r,6,'revised work','new approval');
  if replacement is null or replacement=cert then raise exception 'replacement';end if;
  set local role service_role;
  if hephzibah_university.ee101_certificate(cert) is distinct from '{"status":"revoked"}'::jsonb or
    hephzibah_university.ee101_certificate(replacement) is distinct from '{"status":"valid"}'::jsonb then raise exception 'revoked';end if;
  perform hephzibah_university.ee101_receipt(student,2,'{"answers":["1","8","6","0.0499"],"reason":"New evidence"}');
  if hephzibah_university.ee101_certificate(replacement) is distinct from '{"status":"held"}'::jsonb then raise exception 'new attempt';end if;
  if has_function_privilege('service_role','hephzibah_university.issue_ee101(uuid,uuid,integer,text,text)','execute')
    or has_function_privilege('authenticated','hephzibah_university.ee101_certificate(uuid,uuid)','execute')
    or has_function_privilege('anon','hephzibah_university.ee101_certificate(uuid,uuid)','execute')
    or has_table_privilege('service_role','hephzibah_university.ee101_awards','insert')
    or has_table_privilege('service_role','hephzibah_university.ee101_revocations','delete') then raise exception 'privilege';end if;
  reset role;
end $$;
select 'award checks passed' as result;
rollback;