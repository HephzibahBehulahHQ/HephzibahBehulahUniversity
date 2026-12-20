async function verifyNewCourses(p,home){
 const q=s=>p.locator(s),check=(v,m)=>{if(!v)throw Error(m)};
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const width of [320,1440]){
   await p.setViewportSize({width,height:820});
   for(const id of ['EE202','EV202','TR201']){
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
         if(id==='TR201'&&m===4&&i===4)check(await q('.lesson a[href="https://adigunfreedoceditor.hephzibahbehulah.com/"]').count()===1,'document workshop');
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
module.exports={verifyNewCourses};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
  const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
  try{
   const p=await b.newPage(),home=new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href;
   await verifyNewCourses(p,home);
   
  }finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1});
}
