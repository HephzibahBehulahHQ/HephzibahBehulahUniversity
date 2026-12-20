const {chromium}=require('playwright-core');const assert=require('node:assert/strict');const fs=require('node:fs');
const c=JSON.parse(fs.readFileSync('curriculum/catalogue.json'));const fsx=c.faculties;
assert.equal(fsx.length,5);const departments=fsx.flatMap(f=>f.departments),courses=departments.flatMap(d=>d.courses),modules=courses.flatMap(c=>c.modules),lessons=modules.flatMap(m=>m.lessons);
assert.equal(departments.length,25);assert.equal(courses.length,50);assert.equal(modules.length,200);assert.equal(lessons.length,800);
assert.equal(new Set([...departments,...courses,...modules,...lessons].map(x=>x.id)).size,1075);
for(const course of courses){assert.equal(course.modules.reduce((n,m)=>n+m.hours,0),course.hours);assert.equal(Object.values(course.assessment.rubric).reduce((a,b)=>a+b),100);assert.equal(course.status,'syllabus-draft');for(const pre of course.prerequisites.filter(p=>/^[A-Z]{2}\d{3}$/.test(p)))assert(courses.some(c=>c.id===pre));}
assert.equal(courses.find(c=>c.id==='EE101').hours,12);
(async()=>{const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>{if(r.resourceType()!=='media'||r.failure()?.errorText!=='net::ERR_ABORTED')requests.push(r.url())});const base=process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html';let checks=0;
try{await page.goto(base);await page.screenshot({path:'proposal/assets/campus-landing.png'});await page.locator('#motion').click();assert(await page.locator('body').evaluate(e=>e.classList.contains('paused')));checks++;
const go=async path=>{await page.evaluate(hash=>location.hash=hash,'#/'+path);await page.waitForFunction(path=>location.hash==='#/'+path,path);await page.waitForTimeout(15);};
await page.locator('.cta').click();await page.locator('h1').filter({hasText:'Five faculties. One home for each lesson.'}).waitFor();assert.equal(await page.locator('.card:not(.reel)').count(),5);checks++;
for(const f of fsx){await go('faculty/'+f.id);assert.equal(await page.locator('.card:not(.reel)').count(),5);for(const d of f.departments){await go('department/'+d.id);assert.equal(await page.locator('.card:not(.reel)').count(),2);checks++;}checks++;}
await go('faculty/elektroniker');await page.screenshot({path:'proposal/assets/campus-faculty.png'});
for(const course of courses){await go('course/'+course.id);assert.equal(await page.locator('.module').count(),4);assert((await page.locator('.tree .folders-course [aria-current]').textContent()).includes(course.title));checks++;for(const m of course.modules){await go('module/'+course.id+'/'+m.id);assert.equal(await page.locator('.module').count(),4);checks++;}}
await go('course/EE101');await page.screenshot({path:'proposal/assets/campus-course.png'});await go('catalogue');assert.equal(await page.locator('#results .card').count(),50);await page.locator('#faculty-filter').selectOption('elektroniker');assert.equal(await page.locator('#results .card').count(),10);await page.locator('#level-filter').selectOption('Applied');assert.equal(await page.locator('#results .card').count(),5);await page.locator('#query').fill('zzzznothing');assert.equal(await page.locator('#results .card').count(),0);await page.locator('#query').fill('');checks+=4;
await go('lesson/EE101/EE101-M2-L1');await page.locator('#calculated').waitFor();assert.match(await page.locator('#calculated').textContent(),/3\.3333 V.*1\.6667 mA/);await page.locator('#r2').fill('4000');await page.locator('#calculate').click();assert.match(await page.locator('#calculated').textContent(),/4\.0000 V/);await page.locator('input[value=b]').check();await page.locator('#check-answer').click();assert.match(await page.locator('#feedback').textContent(),/^Correct/);checks+=3;await page.locator('.lesson').evaluate(el=>el.scrollTop=0);await page.screenshot({path:'proposal/assets/campus-lesson.png'});
for(const p of ['dashboard','research','library','support']){await go(p);assert(await page.locator('h1').isVisible());checks++;}await go('dashboard');await page.screenshot({path:'proposal/assets/campus-dashboard.png'});await page.locator('#account').click();assert(await page.locator('#modal').isVisible());await page.keyboard.press('Escape');assert(!await page.locator('#modal').isVisible());checks++;
for(const theme of ['dark','light']){if(theme==='light')await page.locator('#theme').click();for(const [width,height]of [[320,568],[390,844],[844,390],[1440,1000]]){await page.setViewportSize({width,height});for(const path of ['','faculties','faculty/elektroniker','department/elektroniker-1','course/EE101','module/EE101/EE101-M2','lesson/EE101/EE101-M2-L1','catalogue','dashboard']){await go(path);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${theme} ${width} ${path} overflow`);checks++;}}}
await page.locator('#theme').click();await page.setViewportSize({width:390,height:844});await go('');await page.screenshot({path:'proposal/assets/campus-mobile.png',fullPage:true});assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);const hierarchy=await verifyFolders(page);assert.equal(hierarchy.lessons,800);assert.equal(hierarchy.films,6);const classroom=await verifyClassroom(page);const result={classroom,hierarchy,checks,counts:{faculties:5,departments:25,courses:50,modules:200,lessonBriefs:800},pageErrors:errors,failedRequests:requests,scope:'Campus regression checks only. Run check-pilot.cjs for media and practice records.'};fs.writeFileSync('docs/campus-validation.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});

async function verifyFolders(page){
  const summary=await page.evaluate(()=>{
    let checked=0,lessons=0,films=0;
    const original=location.href;
    const check=(v,m)=>{if(!v)throw Error(m)};
    const navigate=path=>{history.replaceState(null,'','#/'+path);render()};
    const links=(selector)=>Array.from(document.querySelectorAll(selector),n=>n.hash);
    const same=(selector,expected)=>check(JSON.stringify(links(selector))===JSON.stringify(expected),location.hash+' '+selector);
    const faculties=window.HB_CURRICULUM.faculties;
    navigate('faculties');
    same('.folder',faculties.map(f=>'#/faculty/'+f.id));
    for(const f of faculties){
      navigate('faculty/'+f.id);
      same('.folders-department a',f.departments.map(d=>'#/department/'+d.id));
      for(const d of f.departments){
        navigate('department/'+d.id);
        same('.folders-course a',d.courses.map(c=>'#/course/'+c.id));
        for(const c of d.courses){
          navigate('course/'+c.id);
          same('.folder[aria-current]', ['#/faculty/'+f.id,'#/department/'+d.id,'#/course/'+c.id]);
          const all=c.modules.flatMap(m=>m.lessons.map(l=>'#/lesson/'+c.id+'/'+l.id));
          same('.lesson-row',all);
          const videos=window.stories.filter(e=>e.id.startsWith(c.id+'-'));
          same('.lesson-feature a[href^="#"]',videos.map(lessonLink));
          check(document.querySelectorAll('.topic-group').length===4,c.id);
          check(document.documentElement.scrollWidth<=innerWidth,'overflow '+c.id);
          checked++;lessons+=all.length;films+=videos.length;
        }
      }
    }
    history.replaceState(null,'',original);render();
    return {checked,lessons,films};
  });
  return summary;
}

async function verifyClassroom(page){
 const stats=await page.evaluate(async()=>{
    const result=[];
    const initial=location.href;
    const show=path=>{history.replaceState(null,'',path);render()};
    show('#/films');
    const posters=[...document.querySelectorAll('.watch-film img')];
    await Promise.all(posters.map(n=>n.decode()));
    for(const e of window.stories){
      const course=e.id.split('-')[0];
      const info=find(course);
      const link='https://www.youtube.com/watch?v='+videoIds[e.id];
      const list='https://www.youtube.com/playlist?list='+facultyPlaylists[info.f.id];
      show('#/course/'+course);
      if(!document.querySelector('.lesson-feature a[href="'+link+'"]')||document.querySelector('.faculty-video').href!==list)throw Error('Course '+course);
      show(lessonLink(e));
      if(!document.querySelector('.lesson a[href="'+link+'"]')||document.querySelectorAll('.path a').length!==4)throw Error('Lesson '+e.id);
      result.push([e.id,videoIds[e.id],info.f.brand]);
    }
    show(initial);
    return {results:result,posters:posters.length};
 });
 if(stats.posters!==6||new Set(stats.results.map(r=>r[1])).size!==6)throw Error('Expected six different videos and six posters');
 return stats;
}
