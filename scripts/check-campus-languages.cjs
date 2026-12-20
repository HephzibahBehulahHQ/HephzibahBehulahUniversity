async function verifyLanguages(p,home){
 const q=s=>p.locator(s),check=(v,m)=>{if(!v)throw Error(m)},errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(5000);
 const sel=q('#campus-language'),nav=q('header nav a').first();
 await p.goto(home,{waitUntil:'domcontentloaded'});
 await q('.hb-first').waitFor();check(!(await sel.isVisible()),'root globe');
 await q('[data-hb=prefs]').click();check(!await q('#hb-language').count(),'first gate language');await p.keyboard.press('Escape');
 await q('.hb-arrow').first().click();await q('.cinema').waitFor();
 const geo=async()=>p.evaluate(()=>{
  const el=s=>document.querySelector(s),box=s=>el(s).getBoundingClientRect(),a=box('#campus-language'),b=box('#theme'),c=box('.identity');
  return [a.width>=30&&a.x>c.right&&a.right<=b.left&&b.left-a.right<15&&Math.abs(a.y-b.y)<6&&document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)===el('#campus-language'),a.x,a.y,a.width,b.x,b.y,document.documentElement.scrollWidth-innerWidth];
 });
 for(const [w,h] of [[1440,900],[1024,768],[844,390],[390,844],[320,568]]){
  await p.setViewportSize({width:w,height:h});
  for(const [code,first,open] of [['de','Fakultäten','Zum Campus'],['yo','Àwọn ẹ̀ka','Wọ ilé ẹ̀kọ́'],['pcm','Faculties','Enter campus'],['en','Faculties','Open campus']]){
   await sel.selectOption(code);
   const v=await geo();check(v[0]&&v[6]<=2,'globe '+w+' '+code+JSON.stringify(v));
   check((await nav.textContent())===first&&(await q('.into').textContent()).includes(open),'nav '+code);
   check(await p.evaluate(()=>document.documentElement.lang===localStorage.getItem('hbu.gate.language')),'storage');
  }
  console.log(w,'globe geometry and four languages passed');
 }
 await sel.focus();await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');check(await sel.inputValue()==='de','keyboard');
 await p.reload({waitUntil:'domcontentloaded'});await q('.cinema').waitFor();check(await sel.inputValue()==='de','reload');
 await q('.into').click();await q('.tree').waitFor();check((await q('.tree h1').innerText()).includes('Fakultäten'),'tree');
 await q('#search').click();await q('#query').fill('AI203');await q('#level-filter').selectOption({value:'Applied'});
 for(const code of ['yo','pcm','de','en']){
  await sel.selectOption(code);
  check(await q('#query').inputValue()==='AI203'&&await q('#level-filter').inputValue()==='Applied'&&await q('#results .card').count()===1,'filter '+code);
 }
 await p.goto(home+'hbu#/lesson/AI203/AI203-M1-L3',{waitUntil:'domcontentloaded'});await q('#quality textarea').fill('My own original prediction');
 await sel.selectOption('yo');check(await q('#quality textarea').inputValue()==='My own original prediction','note');
 const urls=await p.evaluate(()=>window.HB_CURRICULUM.faculties.flatMap(f=>['faculty/'+f.id,...f.departments.flatMap(d=>['department/'+d.id,...d.courses.flatMap(c=>['course/'+c.id,...c.modules.flatMap(m=>['module/'+c.id+'/'+m.id,...m.lessons.map(l=>'lesson/'+c.id+'/'+l.id)])])])]));
 console.log('curriculum pages',urls.length);
 check(urls.length>=1075,'route list');
 for(const route of [...urls,'films','library','research','dashboard','support','verify','catalogue','faculties']){
  await p.goto(home+'hbu#/'+route,{waitUntil:'domcontentloaded'});
  const valid=await p.evaluate(()=>document.querySelector('#campus-language')?.value==='yo'&&document.querySelector('header nav a').textContent==='Àwọn ẹ̀ka'&&!document.querySelector('#app').textContent.includes('That page was not found')&&document.querySelector('#campus-language').getBoundingClientRect().width>0);
  check(valid,'route '+route);check(!errs.length,route+errs.join(','));
 }
 console.log('routes, filters, keyboard, reload and lesson note passed');
}
module.exports=verifyLanguages;
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{await verifyLanguages(await b.newPage(),new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
}
