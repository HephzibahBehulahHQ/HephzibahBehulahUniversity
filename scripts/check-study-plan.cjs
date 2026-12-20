async function verifyStudyPlan(t) {
  const q=s=>t.locator('.study-plan '+s);
  const assert=(test,why)=>{if(!test)throw Error(why)};
  const go=async path=>{
    await t.evaluate(path=>{location.hash='#/'+path},path);
    await t.waitForFunction(path=>location.hash==='#/'+path&&document.querySelector('.study-plan'),path);
  };
  const count=async n=>assert((await q('.study-count').textContent()).startsWith(n+' of 16'), 'Count '+n);
  const upload=data=>q('[type=file]').setInputFiles({name:'EE101-study-checklist.txt',mimeType:'text/plain',buffer:Buffer.from(data)});
  const course='course/EE101';
  await t.setViewportSize({width:320,height:780});
  await go(course);
  await count(0);
  assert(!await q('.study-portfolio a').isVisible(),'No handoff at zero');
  await t.locator('.course-start .cta').click();
  await q('[type=checkbox]').check();
  await count(1);
  assert((await q('.study-next').getAttribute('href')).endsWith('M1-L2'),'Next lesson');
  const download=t.waitForEvent('download');
  await q('.study-download').click();
  const stream=await (await download).createReadStream();
  const chunks=[];for await(const chunk of stream)chunks.push(chunk);
  const text=Buffer.concat(chunks).toString('utf8');
  assert(text.split('\n').length===17&&text.includes('[x] EE101-M1-L1'),'Export');
  await t.reload();
  await count(0);
  const exported=await t.evaluate(()=>['EE101 · Personal study checklist',...window.HB_CURRICULUM.faculties.flatMap(f=>f.departments).flatMap(d=>d.courses).find(c=>c.id==='EE101').modules.flatMap(m=>m.lessons.map((l,i)=>(l.id==='EE101-M1-L1'?'[x] ':'[ ] ')+l.id+' '+(i+1)+' · '+l.title))].join('\n'));
  assert(text===exported,'Member checklist compatibility');
  await upload(text.replaceAll('\n','\r\n'));
  await t.waitForFunction(()=>document.querySelector('.study-plan progress')?.value===1);
  await count(1);
  for(const data of [text.slice(0,-8),text.replace('M1-L2','M1-L1'),text+'\nextra','x'.repeat(17000)]){
    await upload(data);
    await t.waitForFunction(()=>document.querySelector('.study-plan output').textContent.includes('Could not'));
    await count(1);
  }
  await q('.study-next').click();
  await t.waitForFunction(()=>location.hash.endsWith('M1-L2')&&!document.querySelector('.study-mark input').checked);
  await q('[type=checkbox]').check();await count(2);
  t.once('dialog',d=>d.dismiss());await upload(text);
  await t.waitForTimeout(120);await count(2);
  t.once('dialog',d=>d.accept());await upload(text.replaceAll('[ ]','[x]'));
  await t.waitForFunction(()=>document.querySelector('.study-plan progress').value===16);
  assert((await q('.study-next').getAttribute('href'))==='#/practice/EE101','Sensor challenge');
  assert(await q('.study-portfolio a').isVisible(),'Portfolio link at 16');
  await q('[type=checkbox]').uncheck();await count(15);
  assert(!await q('.study-portfolio a').isVisible(),'Hide portfolio at 15');
  await q('[type=checkbox]').check();await count(16);
  await q('.study-portfolio a').press('Enter');
  await t.locator('#pf-draft').waitFor();
  assert(await t.locator('#pf-save').isDisabled()&&await t.locator('#pf-report').inputValue()==='','Empty device portfolio');
  await go('dashboard');await count(16);
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:820});
    for(let i=1;i<=16;i++){
      const id='EE101-M'+Math.ceil(i/4)+'-L'+((i-1)%4+1);
      await go('lesson/EE101/'+id);
      await t.waitForFunction(id=>document.querySelector('.study-plan')?.dataset.lesson===id,id);
      assert(await q('[type=checkbox]').isChecked(),'Mark '+id);
      assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+id);
    }
  }
  await go('dashboard');await t.locator('#study-home').waitFor();await count(16);
  t.once('dialog',d=>d.dismiss());await t.locator('[data-member]').first().click();await count(16);
  assert(!await t.locator('#member').isVisible(),'Canceled sign in');
  t.once('dialog',d=>d.accept());await t.locator('[data-member]').first().click();await t.locator('#member').waitFor();
  await t.keyboard.press('Escape');await count(0);
  return '16 lessons at two widths, download, reload, restore, invalid files, replacement, final challenge and member boundary passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyStudyPlan(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
