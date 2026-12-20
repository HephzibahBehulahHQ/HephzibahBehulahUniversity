async function verifyMenu(p,root){
  p.setDefaultTimeout(12000);
  const links=p.locator('header nav a');
  async function check(key){
    await p.waitForFunction(k=>{
      const all=[...document.querySelectorAll('header nav a')];
      const active=all.filter(a=>a.hasAttribute('aria-current'));
      return k?active.length===1&&active[0].hash==='#/'+k:active.length===0
    },key);
    const gold=await links.evaluateAll(items=>{
      const ref=document.createElement('span');ref.style.color='var(--gold)';document.body.append(ref);
      const color=getComputedStyle(ref).color;ref.remove();
      return items.filter(a=>getComputedStyle(a).color===color).map(a=>a.hash)
    });
    if(gold.join()!==(key?'#/'+key:''))throw Error(key+' highlighted '+gold);
  }
  for(const width of [1440,390]){
    await p.setViewportSize({width,height:860});
    await p.goto(root+'#/films',{waitUntil:'domcontentloaded'});
    await check('films');
    for(let k of ['library','research','faculties','catalogue','films','library']){
      await p.locator('header nav a[href="#/'+k+'"]').click();await check(k)
    }
    await p.goBack();await check('films');await p.goForward();await check('library');
    for(const [path,key] of [['department/elektroniker-1','faculties'],['course/EE101','catalogue'],['welcome','films'],['dashboard','']]){
      await p.evaluate(k=>location.hash='/'+k,path);await check(key)
    }
    console.log(width,'navigation passed')
  }
}
module.exports={verifyMenu};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
 const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{await verifyMenu(await b.newPage(),new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href)}
 finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}