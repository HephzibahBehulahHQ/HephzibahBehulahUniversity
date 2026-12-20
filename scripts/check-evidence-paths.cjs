async function verifyNewCourses(p,home){
 const q=s=>p.locator(s),check=(v,m)=>{if(!v)throw Error(m)};
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const width of [320,1440]){
   await p.setViewportSize({width,height:820});
   for(const id of ['AI104','EE104','TR104','PO205']){
     await p.goto(home+'#/course/'+id,{waitUntil:'domcontentloaded'});
     await q('.study-path').waitFor();
     check(await q('.path-unit').count()===4,id+' study path');
     for(let m=1;m<=4;m++){
       const mod=id+'-M'+m;
       for(let i=1;i<=4;i++){
         const hash='#/lesson/'+id+'/'+mod+'-L'+i;
         await p.goto(home+hash,{waitUntil:'domcontentloaded'});
         await q('.lesson h1').first().waitFor();
         const report=await p.evaluate(()=>{
           const article=document.querySelector('.lesson');
           return {title:article.querySelector('h1').innerText,len:article.innerText.length,wide:document.documentElement.scrollWidth>innerWidth+2,
             links:Array.from(article.querySelectorAll('a'),e=>e.hash),actions:article.querySelectorAll('button,input,textarea,select').length};
         });
         check(report.title!=='Study outline'&&report.len>250&&!report.wide,hash+' '+width+' '+JSON.stringify(report).slice(0,200));
         if(i===4){
           check(report.actions>0,'assessment '+hash);
           if(m<4)check(report.links.includes('#/lesson/'+id+'/'+id+'-M'+(m+1)+'-L1'),'next '+hash);
           else check((await q('.lesson').innerText()).includes('Assemble your course portfolio'),'portfolio '+hash);
         }
       }
     }
     console.log(id,width,'4 modules, 16 lessons, assessment controls and portfolio passed');
   }
 }
 check(!errs.length,errs.join(','));
}
async function verifyAI104(p,home){
 const keys=[['102','1021'],['101','2012'],['0123','1021'],['102','1021']];
 const check=(v,m)=>{if(!v)throw Error(m)};
 await p.setViewportSize({width:320,height:780});
 for(let m=1;m<=4;m++)for(let i=3;i<=4;i++){
   await p.goto(home+'#/lesson/AI104/AI104-M'+m+'-L'+i,{waitUntil:'domcontentloaded'});
   const f=p.locator('#ai104-work'),o=p.locator('#ai104-out'),submit=f.locator('button');
   await submit.click();check(!await o.innerText(),'blank attempt');
   const answers=keys[m-1][i-3];
   for(let j=0;j<answers.length;j++)await f.locator('input[name=q'+j+']').nth(Number(answers[j])).check();
   await submit.click();
   check((await o.innerText()).includes(answers.length+'/'+answers.length),'feedback '+m+' '+i);
   check(await p.evaluate(()=>document.documentElement.scrollWidth<=322),'wide feedback');
   const [file]=await Promise.all([p.waitForEvent('download'),o.locator('button').first().click()]);
   const content=require('node:fs').readFileSync(await file.path(),'utf8');
   check(content.includes('AI104-M'+m)&&content.includes('Correct.')&&content.includes('R3'),'record');
   if(i===3&&m===3)check(content.includes('coverage of 2/4 and grounded precision of 1/2'),'metrics');
   await f.locator('input[name=q0]').nth((Number(answers[0])+1)%2).check();
   check(!await o.innerText(),'stale feedback '+m+' '+i+' '+(await o.innerText()).slice(0,100));
   await submit.click();check((await o.innerText()).includes('Review'),'revision');
   await o.locator('button').last().click();check(!await f.locator(':checked').count(),'reset');
 }
 console.log('AI104 passed all eight forms, downloads, scoring, revisions and resets');
}
module.exports={verifyNewCourses,verifyAI104};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
  const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
  try{
   const p=await b.newPage(),home=new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href;
   await verifyNewCourses(p,home);
   await verifyAI104(p,home);
  }finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1});
}
