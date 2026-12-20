async function verifyRMS(t){
  const check=(v,m)=>{if(!v)throw Error('EE201-M1 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/EE201/EE201-M1-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#rms-lab','#rms-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='EE201-M1-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EE201');
    await go('Start module 1',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    check((await t.innerText('article figcaption')).includes('1 cycle.'),'wave description');
    await go('Calculate the heating effect',2);
    check((await t.innerText('article')).includes('32 V² ÷ 2,000 Ω'),'worked case');
    await go('Try the waveform lab',3);
    const calc=()=>t.click('#rms-lab button:first-of-type');
    const result=()=>t.innerText('#rms-result');
    const set=(name,v)=>t.fill('#rms-lab input[name='+name+']',String(v));
    await calc();check(!await result(),'missing prediction');
    await set('estimate',16);await calc();
    const original=await result();
    check(['Average power 16 mW','Period 20 ms','RMS voltage 5.65685 V','RMS current 2.82843 mA','Within 0.001 mW.'].every(term=>original.includes(term)),'original case');
    const path=()=>t.locator('#rms-result svg path').last().getAttribute('d');
    const before=await path();
    await fit();
    await set('rms1',100);check(!await result(),'stale trace');await calc();
    check((await result()).includes('Period 10 ms')&&(await result()).includes('2 cycles.')&&(await result()).includes('Average power 16 mW')&&before!==await path(),'frequency change');
    await save('#rms-result button','practice',['Frequency 100 Hz','Average power 16 mW','2.82843 mA','OpenStax']);
    await set('rms0',4);await calc();
    check((await result()).includes('Average power 4 mW')&&(await result()).includes('Check the peak label'),'half peak');
    for(const [name,bad,good] of [['rms0',0,8],['rms0',13,8],['rms1',9,50],['rms1',201,50],['rms2',0,2],['rms2',2.5,2],['estimate',-1,16]]){
      await set(name,bad);await calc();check(!await result(),'invalid '+name+' '+bad);await set(name,good);
    }
    await set('rms0',1);await set('rms1',10);await set('rms2',100);await set('estimate',0.005);await calc();
    check((await result()).includes('Average power 0.005 mW')&&(await result()).includes('0.2 cycles.'),'partial cycle');
    await set('rms0',12);await set('rms1',200);await set('rms2',1);await set('estimate',72);await calc();
    check((await result()).includes('Average power 72 mW')&&(await result()).includes('4 cycles.'),'upper bounds');
    await t.click('#rms-lab [type=reset]');
    check(!await result()&&await t.inputValue('#rms-lab [name=rms0]')==='8','reset');
    await go('Take the RMS assessment',4);
    const pick=(i,k)=>t.locator('#rms-test input[name=wave'+i+']').nth(k).check();
    const grade=()=>t.click('#rms-test button');
    const score=()=>t.innerText('#rms-feedback');
    for(let i=0;i<5;i++)await pick(i,[0,0,1,2,0][i]);
    await t.fill('#rms-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#rms-test textarea','Worked case, 10 V peak, 50 mW, sine only.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — 10 V'),'feedback');
    await pick(0,2);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#rms-feedback button','answers',['5/5','Worked case','50 mW','OpenStax']);
    await go('Revisit the waveform',1);
  }
  return 'EE201-M1 · four lessons at 320 and 1440, keyboard, trace, limits, retries and both text records passed';
}
module.exports={verifyRMS};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyRMS(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
