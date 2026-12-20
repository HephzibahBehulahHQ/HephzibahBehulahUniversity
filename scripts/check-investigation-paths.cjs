function verifySQL(src){
 const w={};new Function('window',src)(w);
 const db=new (require("node:sqlite").DatabaseSync)(":memory:");
 let count=0;
 for(let n=1;n<=4;n++)for(let x=n===2?1:0;x<=(n===2?40:100);x++){
 const u=w['AI202M'+n],row=db.prepare(u.query(x)).get(),m=u.model(x);
 const a=40+.45*x,b=50+.4*x,k=x*25,z=1.96,t=19*x,delta=z*Math.sqrt(t*(1-.76)+z*z/4);
 const l=100*(t+z*z/2-delta)/(k+z*z),h=100*(t+z*z/2+delta)/(k+z*z);
 const expected=[null,[x,76,a],[k,l,h,l>70?'yes':'no'],[x,a,b,-18,10-.05*x],[x,71.5,78,x<=71?'yes':'no',x<=78?'yes':'no']][n];
 if(Object.keys(row).join()!=Object.keys(m).join())throw Error('fields');
 for(const record of [m,row])expected.forEach((v,i)=>{const got=Object.values(record)[i];if(!(v===got||Math.abs(v-got)<1e-8))throw Error(JSON.stringify({n,x,record,v}))});
 count++;}
 db.close();console.log(count,'SQLite comparisons passed');
}
async function verifyNewCourses(p,home){
 const q=s=>p.locator(s),check=(v,m)=>{if(!v)throw Error(m)};
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const width of [320,1440]){
   await p.setViewportSize({width,height:820});
   for(const id of ['AI202','EE203','TR203','EV203']){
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
async function verifyAI202(p,home){
 const q=s=>p.locator(s);
 for(let m=1;m<=4;m++){
  const path=home+'#/lesson/AI202/AI202-M'+m+'-L';
  await p.goto(path+'3',{waitUntil:'domcontentloaded'});
  const f=q('#archive'),out=q('#archive-result'),input=f.locator('input').first(),run=f.locator('button');
  await f.locator('textarea').fill('Compare with an independent sample');
  await input.fill('101');await run.click();
  if(await out.innerText())throw Error('invalid range');
  await input.fill(String([0,60,1,50,75][m]));await run.click();
  await out.locator('pre').waitFor();
  const dl=p.waitForEvent('download');await out.getByText('Download SQL').click();
  if(!(await dl).suggestedFilename().endsWith('.sql'))throw Error('query export');
  await input.fill('4');if(await out.innerText())throw Error('stale result');
  await p.goto(path+'4',{waitUntil:'domcontentloaded'});
  for(let j=0;j<4;j++)await f.locator('input[name=q'+j+']').first().check();
  await run.click();await out.locator('h2').waitFor();
  if(!(await out.innerText()).includes('/4'))throw Error('quiz');
  await out.getByText('Try again').click();if(await f.locator(':checked').count())throw Error('reset');
 }
 console.log('AI202 four investigations, bounds, SQL downloads, assessments and retry passed');
}
module.exports={verifyNewCourses,verifyAI202,verifySQL};
if(require.main===module){
 verifySQL(require('node:fs').readFileSync(require.resolve('../proposal/ai202.js'),'utf8'));
 const {chromium}=require('playwright-core');
 (async()=>{const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{const p=await b.newPage(),home=new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href;
 await verifyNewCourses(p,home);await verifyAI202(p,home)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
}
