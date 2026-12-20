-- Design-review fixture for an isolated disposable instance only, after the draft SQL.
-- Uses the existing deferrable identity FK. No account is created. Always roll back.
begin;
set constraints all deferred;
do $$
declare
  student uuid:=gen_random_uuid(); second_student uuid:=gen_random_uuid();
  marker uuid:=gen_random_uuid(); moderator uuid:=gen_random_uuid();
  reviewer uuid:=gen_random_uuid(); outsider uuid:=gen_random_uuid();
  z uuid; r uuid; second_receipt uuid; resp jsonb; item jsonb; revised jsonb;
  receipt_fn constant text:='hephzibah_university.ee101_portfolio_receipt(uuid,integer,jsonb)';
  review_fn constant text:='hephzibah_university.ee101_portfolio_review(uuid,uuid,text,integer,jsonb,text)';
  relation text;
  -- Synthetic copy from the two lab and portfolio export handlers. Fixture ID and clocks fixed.
  original constant jsonb:='{"activity":"EE101-portfolio-v1",
    "divider":{"format":"hbu.ee101.m2.practice/1","module":"EE101-M2","notes":["","",""],"readings":[{"values":[5,1000,2000],"prediction":3.3},{"values":[5,1000,4000],"prediction":4}]},
    "project":{"schemaVersion":1,"id":"hbu-ee101-00000000-0000-4000-8000-000000000001","metadata":{"name":"EE101 • Divider","locale":"en","createdAt":"2026-01-01T00:00:00.000Z","updatedAt":"2026-01-01T00:00:00.000Z"},
    "components":[{"instanceId":"source-1","libraryId":"power.dc-source","reference":"V1","value":"5 V","position":{"breadboard":[85,145],"schematic":[85,145],"pcb":[85,145]}},
      {"instanceId":"resistor-top-1","libraryId":"passive.resistor","reference":"R1","value":"1000 Ω","position":{"breadboard":[235,100],"schematic":[235,100],"pcb":[235,100]}},
      {"instanceId":"resistor-bottom-1","libraryId":"passive.resistor","reference":"R2","value":"4000 Ω","position":{"breadboard":[405,175],"schematic":[405,175],"pcb":[405,175]}},
      {"instanceId":"ground-1","libraryId":"ground.signal","reference":"GND","value":"0 V","position":{"breadboard":[555,220],"schematic":[555,220],"pcb":[555,220]}}],
    "nets":[{"id":"VCC","endpoints":["source-1:+","resistor-top-1:1"]},{"id":"VOUT","endpoints":["resistor-top-1:2","resistor-bottom-1:1"]},{"id":"GND","endpoints":["resistor-bottom-1:2","source-1:-","ground-1:0"]}],
    "breadboard":{"model":"busboard-bb400","pinHoles":{"source-1:+":"TP2","source-1:-":"BM2","resistor-top-1:1":"B6","resistor-top-1:2":"B11","resistor-bottom-1:1":"D11","resistor-bottom-1:2":"D16","ground-1:0":"BM10"},"jumpers":[{"from":"TP3","to":"A6"},{"from":"C16","to":"BM16"}]},"history":[]},
    "meter":{"format":"hbu.ee101.experiment/1","module":4,"note":"","trials":[{"values":[3.32],"prediction":3.28},{"values":[3.2],"prediction":3.16}]},
    "report":"Synthetic report. The output rises while total current falls. Only the first interval includes the reference."}';
  observations constant jsonb:='{
    "subjectAccuracy":"Both divider outputs are consistent with the ideal model.",
    "methodAndEvidence":"The native copy matches the 4000 ohm trial.",
    "reasoningAndLimitations":"The meter comparison distinguishes compatibility from proof.",
    "communicationAndAttribution":"Label estimates and observed values separately."}';
begin
  foreach relation in array array['hephzibah_university.ee101_portfolio_attempts',
    'hephzibah_university.ee101_portfolio_panels','hephzibah_university.ee101_portfolio_decisions'] loop
    if has_table_privilege('authenticated',relation,'select,insert,update,delete')
       or has_table_privilege('anon',relation,'select,insert,update,delete')
       or has_table_privilege('service_role',relation,'update,delete,truncate')
       or not (select relrowsecurity from pg_catalog.pg_class where oid=relation::regclass)
       then raise exception 'unexpected access to %',relation; end if;
  end loop;
  if has_table_privilege('service_role','hephzibah_university.ee101_portfolio_panels','insert')
    or has_function_privilege('authenticated',receipt_fn,'execute')
    or has_function_privilege('authenticated',review_fn,'execute')
    or has_function_privilege('anon',receipt_fn,'execute')
    or has_function_privilege('anon',review_fn,'execute')
    then raise exception 'unexpected panel or RPC privileges'; end if;

  foreach z in array array[student,second_student,marker,moderator,reviewer,outsider] loop
    insert into hephzibah_university.memberships(member_id,auth_user_id,state) values(z,z,'active');
  end loop;
  insert into hephzibah_university.enrolments(member_id,course_id,state)
    values(student,'EE101','active'),(second_student,'EE101','active');
  set local role service_role;
  if hephzibah_university.ee101_portfolio_receipt(outsider,1,original)->>'status' is distinct from 'inactive'
    or hephzibah_university.ee101_portfolio_receipt(student)->>'status' is distinct from 'empty'
    then raise exception 'membership alone does not grant enrolment'; end if;

  foreach item in array array[
    original - 'meter',
    original || '{"activity":"EE101-load-v1"}'::jsonb,
    original || '{"report":"  "}'::jsonb,
    original || '{"project":null}'::jsonb,
    original || jsonb_build_object('report',repeat('x',3201)),
    jsonb_set(original,'{meter,trials,0,values}','[3.321]'),
    jsonb_set(original,'{meter,trials,0,prediction}','null'),
    jsonb_set(original,'{divider,readings,0,values}','[5,2000,1000]'),
    jsonb_set(original,'{divider,readings,1,values}','[5,1000,2000]'),
    jsonb_set(original,'{project,history}','[1]'),
    jsonb_set(original,'{project,breadboard,jumpers}','[]'),
    jsonb_set(original,'{project,components,2,value}','"3000 Ω"'),
    jsonb_set(original,'{project,components,0,position,pcb}','[1,null]'),
    original || '{"unrelated":"extra"}'::jsonb
  ] loop
    if hephzibah_university.ee101_portfolio_receipt(student,1,item)->>'status' is distinct from 'invalid'
      then raise exception 'malformed evidence accepted'; end if;
  end loop;
  if hephzibah_university.ee101_portfolio_receipt(student,2,original)->>'status' is distinct from 'conflict'
    then raise exception 'skipped attempt'; end if;

  resp:=hephzibah_university.ee101_portfolio_receipt(student,1,original);
  r:=(resp->>'receipt')::uuid;
  if r is null or resp->'evidence' is distinct from original
    or hephzibah_university.ee101_portfolio_receipt(student,1,original) is distinct from resp
    or hephzibah_university.ee101_portfolio_receipt(second_student,1)->>'status' is distinct from 'empty'
    then raise exception 'first receipt, retry or isolation'; end if;
  item:=jsonb_set(original,'{project,id}','"hbu-ee101-00000000-0000-4000-8000-000000000002"');
  if hephzibah_university.ee101_portfolio_receipt(student,2,item)->>'status' is distinct from 'unchanged'
    then raise exception 'generated ID alone created another attempt'; end if;
  revised:=original || '{"report":"Revised synthetic explanation and new comparison."}'::jsonb;
  if hephzibah_university.ee101_portfolio_receipt(student,1,revised)->>'status' is distinct from 'conflict'
    then raise exception 'overwrite'; end if;
  second_receipt:=(hephzibah_university.ee101_portfolio_receipt(student,2,revised)->>'receipt')::uuid;
  if second_receipt is null or second_receipt=r
    or hephzibah_university.ee101_portfolio_receipt(student,1) is distinct from resp
    or hephzibah_university.ee101_portfolio_receipt(student)->'evidence' is distinct from revised
    then raise exception 'attempt history'; end if;

  reset role;
  begin
    insert into hephzibah_university.ee101_portfolio_panels values(r,student,student,moderator,reviewer,true);
    raise exception 'self-assignment accepted';
  exception when check_violation then null;
  end;
  begin
    insert into hephzibah_university.ee101_portfolio_panels values(r,student,marker,marker,reviewer,true);
    raise exception 'duplicate panel roles accepted';
  exception when check_violation then null;
  end;
  insert into hephzibah_university.ee101_portfolio_panels values(r,student,marker,moderator,reviewer,true);
  set local role service_role;
  if hephzibah_university.ee101_portfolio_review(second_student,r)->>'status' is distinct from 'inactive'
    or hephzibah_university.ee101_portfolio_review(marker,second_receipt)->>'status' is distinct from 'inactive'
    or hephzibah_university.ee101_portfolio_review(reviewer,r)->>'status' is distinct from 'inactive'
    or hephzibah_university.ee101_portfolio_review(student,r,'mark',0,observations,'self')->>'status' is distinct from 'inactive'
    then raise exception 'access scope'; end if;
  resp:=hephzibah_university.ee101_portfolio_review(marker,r);
  if resp->'evidence' is distinct from original or strpos(resp::text,student::text)>0
    then raise exception 'wrong snapshot or exposed learner'; end if;
  if hephzibah_university.ee101_portfolio_review(marker,r,'mark',0,observations-'subjectAccuracy','draft')->>'status' is distinct from 'invalid'
    or hephzibah_university.ee101_portfolio_review(marker,r,'mark',0,observations,' ')->>'status' is distinct from 'invalid'
    then raise exception 'rubric completeness'; end if;
  if hephzibah_university.ee101_portfolio_review(marker,r,'mark',0,observations,'first draft')->>'revision' is distinct from '1'
    then raise exception 'first proposal'; end if;
  if hephzibah_university.ee101_portfolio_review(moderator,r,'return',0,null,'retry')->>'status' is distinct from 'conflict'
    or hephzibah_university.ee101_portfolio_review(marker,r,'approve',1)->>'status' is distinct from 'inactive'
    then raise exception 'revision or moderator independence'; end if;
  perform hephzibah_university.ee101_portfolio_review(moderator,r,'return',1,null,'internal revision request');
  resp:=hephzibah_university.ee101_portfolio_review(student,r);
  if resp->'history' is distinct from '[]'::jsonb or resp->>'revision' is distinct from '0'
    then raise exception 'early release'; end if;
  perform hephzibah_university.ee101_portfolio_review(marker,r,'mark',2,observations,'released feedback');
  if hephzibah_university.ee101_portfolio_review(moderator,r,'approve',3,null,'rewrite')->>'status' is distinct from 'invalid'
    then raise exception 'moderator changed proposal'; end if;
  perform hephzibah_university.ee101_portfolio_review(moderator,r,'approve',3);
  resp:=hephzibah_university.ee101_portfolio_review(student,r);
  if resp#>'{history,0,observations}' is distinct from observations
    or resp#>>'{history,0,feedback}' is distinct from 'released feedback'
    or jsonb_array_length(resp->'history') is distinct from 1 then raise exception 'release content'; end if;
  perform hephzibah_university.ee101_portfolio_review(student,r,'appeal',4,null,'Please review the comparison.');
  if hephzibah_university.ee101_portfolio_review(marker,r,'resolve',5,observations,'no')->>'status' is distinct from 'inactive'
    then raise exception 'appeal independence'; end if;
  perform hephzibah_university.ee101_portfolio_review(reviewer,r,'resolve',5,observations,'Reviewed the comparison.');
  resp:=hephzibah_university.ee101_portfolio_review(student,r);
  if resp->>'revision' is distinct from '6' or resp#>>'{history,2,event}' is distinct from 'resolve'
    or jsonb_array_length(resp->'history') is distinct from 3
    or hephzibah_university.ee101_portfolio_review(student,r,'appeal',6,null,'repeat')->>'status' is distinct from 'inactive'
    or (select count(*) from hephzibah_university.ee101_portfolio_decisions where receipt_id=r)<>6
    then raise exception 'appeal or event history'; end if;
  reset role;
  update hephzibah_university.ee101_portfolio_panels set active=false where receipt_id=r;
  set local role service_role;
  if hephzibah_university.ee101_portfolio_review(marker,r)->>'status' is distinct from 'inactive'
    or hephzibah_university.ee101_portfolio_review(student,r)->>'revision' is distinct from '6'
    then raise exception 'panel deactivation'; end if;
  reset role;
  update hephzibah_university.memberships set state='suspended' where member_id=student;
  set local role service_role;
  if hephzibah_university.ee101_portfolio_receipt(student)->>'status' is distinct from 'inactive'
    or hephzibah_university.ee101_portfolio_review(student,r)->>'status' is distinct from 'inactive'
    then raise exception 'inactive membership'; end if;
  reset role;
end
$$;
rollback;
