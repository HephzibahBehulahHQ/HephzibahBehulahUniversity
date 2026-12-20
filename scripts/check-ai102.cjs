async function verifyAI102(p,home){
 const {DatabaseSync}=require('node:sqlite'),db=new DatabaseSync(':memory:');
 const check=(v,m)=>{if(!v)throw Error(m)};
 const q=s=>p.locator(s);
 const file=async selector=>{
  const [d]=await Promise.all([p.waitForEvent('download'),p.click(selector)]);
  const chunks=[];for await(const chunk of await d.createReadStream())chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
 };
 const keys=[[1,2,0,1],[2,0,1,2],[0,1,2,1],[1,0,2,1]];
 const expected=[['2/5','3/5','4/5'],['12 minutes','10 minutes','11 minutes'],['6 rows','5 rows','1 row','1 row','2 rows'],['Mean 12. Median 6','Mean 5. Median 5','Mean 15. Median 8','Mean 10. Median 5']];
 const ids=['123456','12346','5','6','45'];
 for(let width of [320,1440]){
   await p.setViewportSize({width,height:820});
   await p.goto(home+'#/course/AI102',{waitUntil:'domcontentloaded'});
   await q('.study-path').waitFor();
   check(await q('.path-unit').count()===4,'modules');
   for(let n=1;n<=4;n++){
    for(let i=1;i<=4;i++){
      const route='#/lesson/AI102/AI102-M'+n+'-L'+i;
      await p.goto(home+route,{waitUntil:'domcontentloaded'});
      await q('.lesson h1').waitFor();
      check(!await q('.lesson h1').getByText('Study outline').count(),route);
      const fit=async()=>check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.lesson table,.lesson pre,.lesson fieldset')].every(e=>e.scrollWidth<=e.clientWidth+2)),route+' width '+width);
      await fit();
      if(i===3){
        for(const [j,label] of expected[n-1].entries()){
          await q('#ai102-choice').selectOption(String(j));
          await q('#ai102-prediction').fill('Compare known times');
          await p.click('#ai102-lab > button');
          const result=await q('#ai102-work p').innerText();check(result.includes(label),label+' '+result);
          if(n===3){
            const sql=await file('#ai102-sql');
            const records=db.prepare(sql).all();
            check(records.map(r=>r.id).join('')===ids[j],'SQL selection');
            check(records.map(r=>[r.id,r.desk,r.minutes??'NULL',r.label??'NULL'].join(' | ')).join('\n')===result.split('\n').slice(1).join('\n'),'SQL match');
          }
          await fit();
        }
        await q('#ai102-note').fill('Test log');
        check((await file('#ai102-save')).includes('Test log'),'lab export');
        await q('#ai102-prediction').fill('Changed');
        check(await q('#ai102-work').isHidden(),'stale calculation');
      }
      if(i===4){
        for(let j=0;j<4;j++)await p.check('input[name=ai102-q'+j+'][value="'+keys[n-1][j]+'"]');
        await q('#ai102-note').fill('My report');
        await p.click('#ai102-test > button');
        check((await q('#ai102-feedback h2').innerText()).includes('4/4'),'score '+n);
        const text=await file('#ai102-record');check(text.includes('4/4')&&text.includes('My report'),'report');
        await p.click('#ai102-retry');check(!await q('#ai102-record').count(),'retry');
        for(let j=0;j<4;j++)await p.check('input[name=ai102-q'+j+'][value="'+((keys[n-1][j]+1)%3)+'"]');
        await p.click('#ai102-test > button');
        check((await q('#ai102-feedback h2').innerText()).includes('0/4'),'wrong answers');
        await fit();
        await q('#ai102-note').fill('Fix');check(!await q('#ai102-record').count(),'stale assessment');
      }
    }
   }
   console.log(width,'16 lessons, 15 scenarios, 5 exact SQL comparisons, assessment, retry and downloads passed');
 }
 db.close();
}
module.exports={verifyAI102};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
    try{await verifyAI102(await b.newPage(),new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href)}finally{await b.close()}
  })().catch(e=>{console.error(e);process.exitCode=1});
}
