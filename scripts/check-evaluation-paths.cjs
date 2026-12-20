function testEvaluation(src){
 const w={};new Function('window',src)(w);
 const check=(v,m)=>{if(!v)throw Error(m)};
 let total=0;
 for(let n=1;n<=4;n++)for(let x=n===2?1:0;x<=(n===2?20:100);x++){
  const u=w['AI203M'+n],r=u.model(x),msg=n+'-'+x;
  let got;new Function('console',u.query(x))({log:v=>{got=v}});
  check(JSON.stringify(got)===JSON.stringify(r),'export '+msg);
  if(n===1){
   const hits=[95,80,55,75,45,20].filter(y=>y>=x).length,fp=[70,35,15,42,25,10].filter(y=>y>=x).length;
   check(r.hits===hits&&r.misses===6-hits&&r.false_alarms===fp&&r.correct_clearances===6-fp&&r.precision_pct===(hits+fp?100*hits/(hits+fp):'undefined'),msg);
  }
  if(n===2)check(r.loss_A===1+2*x&&r.loss_B===3+x&&r.lower_loss===(x===2?'tie':x<2?'A':'B'),msg);
  if(n===3)check(Math.abs(r.projected_recall_A_pct-(100-2*x/3))<1e-8&&Math.abs(r.projected_recall_B_pct-(100-x/3))<1e-8,msg);
  if(n===4)check(r.hits===4&&r.misses===1&&r.false_alarms===2&&r.recall_pct===80&&(r.review==='request review')===(x>80),msg);
  total++;
 }
 console.log(total,'AI203 results and exports passed');
}
async function verifyNewCourses(p,home){
 const q=s=>p.locator(s),check=(v,m)=>{if(!v)throw Error(m)};
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const width of [320,1440]){
   await p.setViewportSize({width,height:820});
   for(const id of ['AI203','EE204','TR204','EV204']){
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
async function verifyAI203(p,home){
 const q=s=>p.locator(s);
 for(let m=1;m<=4;m++){
  const path=home+'#/lesson/AI203/AI203-M'+m+'-L';
  await p.goto(path+'3',{waitUntil:'domcontentloaded'});
  const f=q('#quality'),out=q('#quality-result'),input=f.locator('input').first(),run=f.locator('button');
  await f.locator('textarea').fill('Compare with an independent sample');
  await input.fill('101');await run.click();
  if(await out.innerText())throw Error('invalid range');
  await input.fill(String([0,50,4,30,85][m]));await run.click();
  await out.locator('summary').click();await out.locator('pre').waitFor();
  const dl=p.waitForEvent('download');await out.getByText('Download experiment').click();
  if(!(await dl).suggestedFilename().endsWith('.cjs'))throw Error('query export');
  await input.fill('4');if(await out.innerText())throw Error('stale result');
  await p.goto(path+'4',{waitUntil:'domcontentloaded'});
  for(let j=0;j<4;j++)await f.locator('input[name=q'+j+']').first().check();
  await run.click();await out.locator('h2').waitFor();
  if(!(await out.innerText()).includes('/4'))throw Error('quiz');
  await out.getByText('Try again').click();if(await f.locator(':checked').count())throw Error('reset');
 }
 console.log('AI203 four investigations, bounds, experiment downloads, assessments and retry passed');
}

const verifyEE203Comparisons=require('./check-ee203-comparisons.cjs');
if(require.main===module){
 testEvaluation(require('node:fs').readFileSync(require.resolve('../proposal/ai203.js'),'utf8'));
 const {chromium}=require('playwright-core');
 (async()=>{const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{const p=await b.newPage(),home=new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href;
 await verifyNewCourses(p,home);await verifyAI203(p,home);console.log(await verifyEE203Comparisons(p))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
}
