const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const context = {window:{},document:{getElementById(id){return elements[id]}}};
const elements = Object.fromEntries(['query','plan-faculty','plan-count','plan-results','plan-reset'].map(id=>[id,{value:'',focus(){}}]));
vm.createContext(context);
for (const file of ['production-catalogue.js','production-catalogue-ui.js'])
  vm.runInContext(fs.readFileSync('proposal/'+file,'utf8'),context,{filename:file});
const faculties=context.window.HBU_PRODUCTION, plan=context.window.HBUPlan;
const departments=faculties.flatMap(f=>f.departments);
const courses=departments.flatMap(d=>d.courses);
const subjects=courses.flatMap(c=>c.subjects);
const videos=subjects.flatMap(s=>s.videos);
assert.deepEqual([faculties.length,departments.length,courses.length,subjects.length,videos.length],[5,50,100,400,5000]);
for(const [type,items] of [['plan-department',departments],['plan-course',courses],['subject',subjects],['video-plan',videos]]){
  assert.equal(new Set(items.map(x=>x.id)).size,items.length);
  for(const item of items) assert.ok(plan.render(type,item.id,()=>true)?.includes('<h1>'),type+' '+item.id);
  assert.equal(plan.render(type,'missing',()=>false),null);
}
for(const f of faculties) assert.equal((plan.departmentRows(f.id).match(/href="#\/plan-department\//g)||[]).length,10);
plan.bind();
assert.equal(elements['plan-count'].textContent,'100 courses');
elements['plan-faculty'].value='ai'; elements['plan-faculty'].onchange();
assert.equal(elements['plan-count'].textContent,'20 courses');
elements.query.value=courses[0].id; elements.query.oninput();
assert.equal(elements['plan-count'].textContent,'0 courses');
elements['plan-reset'].onclick(); assert.equal(elements['plan-count'].textContent,'100 courses');
const {campusFiles}=require('./build-campus.cjs');
const html=fs.readFileSync('proposal/campus.html','utf8');
const built=campusFiles(html,fs.readFileSync('proposal/campus.js','utf8'));
for(const file of ['production-catalogue.js','production-catalogue-ui.js']){
  assert.ok(built.assets.includes(file)); assert.ok(fs.existsSync('proposal/'+file)); assert.ok(html.includes('src="'+file));
}
console.log('Passed: 5 faculties, 50 departments, 100 courses, 400 subjects, 5,000 video routes, filters and build assets.');
