async function verifyLanguages(p,home){
 p.setDefaultTimeout(5000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const q=s=>p.locator(s),check=(v,m)=>{if(!v)throw Error(m)};
 await p.goto(home+'hbu#/research',{waitUntil:'domcontentloaded'});
 const sel=q('#campus-language');
 const routes=['research','library','catalogue','faculties'];
 for(const width of [1440,320]){
  await p.setViewportSize({width,height:820});
  for(const route of routes){
   await p.goto(home+'hbu#/'+route,{waitUntil:'domcontentloaded'});
   await sel.selectOption('en');
   const original=await q('#app').innerText();
   const texts=await q('#app .card h2,#app .card p,.pagehead h1,.pagehead p').allTextContents();
   for(const code of ['de','yo','pcm']){
    await sel.selectOption(code);
    const now=await q('#app').innerText();
    const shown=await q('#app .card h2,#app .card p,.pagehead h1,.pagehead p').allTextContents();for(const [i,text] of texts.entries())check(shown[i]!==text,code+' '+route+' untranslated '+text.slice(0,90));
    const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
    check(!overflow,'overflow '+width+' '+code+' '+route);
    if(route==='catalogue'){
     check(await q('#results .card').count()===50,'course count');
     if(code==='de'){
      check(now.includes('Gleichstromkreise und Messnachweise')&&now.includes('4 von 4 Modulen verfügbar')&&!now.includes(' hours'),'metadata');
      await q('#query').fill('Gleichstrom');check(await q('#results a[href="#/course/EE101"]').count()===1,'translated search');
      await q('#query').fill('');
     }
    }
    if(route==='research'&&code==='de')check(now.includes('Forschung und Projekte')&&now.includes('06 · Weitergabe'),'research');
    if(route==='library'&&code==='de')check(now.includes('Fachsammlungen')&&now.includes('YouTube-Lernkanal'),'library');
   }
   await sel.selectOption('en');check(await q('#app').innerText()===original,'English roundtrip '+route);
  }
  console.log(width,'rendered research, library, 50 courses, faculty folders, search and round trips passed');
 }
 const d=await p.evaluate(()=>window.HB_CURRICULUM.faculties.flatMap(f=>f.departments.map(d=>[d.id,d.name,d.courses.map(c=>[c.id,c.title,c.modules.map(m=>m.title)])])));
 for(const lang of ['de','yo','pcm']){
  await sel.selectOption(lang);
  for(const faculty of ['elektroniker','trading','ai','evangelist','politics']){
   await p.goto(home+'hbu#/faculty/'+faculty,{waitUntil:'domcontentloaded'});
   const view=await q('.faculty-home').innerText();
   check(!view.includes('Departments and programmes')&&!view.includes('Registration and study access'),lang+' '+faculty);
   check(await q('.faculty-path').count()===5,'paths '+faculty);
  }
  for(const [id,name,courses] of d){
   await p.goto(home+'hbu#/department/'+id,{waitUntil:'domcontentloaded'});
   const view=await q('#app').textContent();check(!view.includes(name),lang+' '+name);
   for(const [cid,title,modules] of courses){
    check(!view.includes(title),lang+' '+title);
    await p.goto(home+'hbu#/course/'+cid,{waitUntil:'domcontentloaded'});
    const headings=await q('summary.module').allTextContents();
    check(headings.length===4&&headings.every((s,i)=>s.trim()!=='0'+(i+1)+' · '+modules[i]),lang+' '+cid+' '+headings.join(','));
   }
  }
  console.log(lang,'25 departments, 50 course titles, 200 module headings checked');
 }
 check(!errors.length,errors.join(','));
}
module.exports=verifyLanguages;
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{await verifyLanguages(await b.newPage(),new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
}
