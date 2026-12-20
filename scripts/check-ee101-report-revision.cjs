'use strict';
// On an isolated page at #/portfolio/EE101, run check-ee101-portfolio-journey.cjs
// first. It leaves the revised draft open with the 4 kΩ project in trial 2.
module.exports=async function verifyReportRevision(page){
  const q=id=>page.locator('#pf-'+id);
  const check=(ok,message)=>{if(!ok)throw Error('EE101 report revision · '+message)};
  const original=await q('report').inputValue()+'\n<em>My evidence</em>';
  await q('report').fill(original);
  await q('revise').press('Enter');
  check(await q('original-title').evaluate(n=>n===document.activeElement),'comparison focus');
  check(await q('original').textContent()===original&&await q('original').locator('em').count()===0,'plain text snapshot');
  const hints=q('reflection').locator('summary');
  check(await hints.count()===4,'four rubric prompts');
  for(const hint of await hints.all())await hint.press('Enter');
  const text=await q('reflection').innerText();
  for(const part of ['1.667 to 1.000 mA','Trial 2 matches','4000 Ω','You predicted 4 V',
    '3.2834, 3.3566','3.164, 3.236','Credit any other sources'])check(text.includes(part),part);
  await q('edit').click();
  check(await q('report').evaluate(n=>n===document.activeElement),'report focus');
  const revised='Trial 2 used 4 kΩ. The calculated lower drop rose to 4 V as current fell to 1 mA.';
  await q('report').fill(revised);
  check(await q('original').textContent()===original,'earlier wording retained');
  await q('show').click();
  check((await q('output').innerText()).includes(revised)&&!(await q('output').innerText()).includes(original),'preview');
  const [file]=await Promise.all([page.waitForEvent('download'),q('save').click()]);
  const chunks=[];
  for await(const part of await file.createReadStream())chunks.push(part);
  const buffer=Buffer.concat(chunks);
  const data=JSON.parse(buffer.toString('utf8'));
  check(Object.keys(data).sort().join(',')==='activity,divider,meter,project,report'&&
    data.report===revised&&!buffer.toString('utf8').includes('My evidence'),'unchanged export contract');
  await q('end').click();
  check(await q('original').textContent()===''&&await q('report').inputValue()===revised,'discard comparison only');
  await q('revise').click();
  check(await q('reflection').locator('details[open]').count()===0,'hints reset');
  page.once('dialog',d=>d.accept());
  await q('clear').click();
  check(await q('reflection').isHidden()&&await q('original').textContent()===''&&await q('revise').isDisabled(),'clear');
  await q('draft').setInputFiles({name:file.suggestedFilename(),mimeType:'application/json',buffer});
  await page.waitForFunction(()=>document.querySelector('#pf-report').value.length>0);
  check(await q('report').inputValue()===revised&&await q('reflection').isHidden(),'reopen current report only');
  return 'EE101 revision prompts, current report export and reopening passed';
};
