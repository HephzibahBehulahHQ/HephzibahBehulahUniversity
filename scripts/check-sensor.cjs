async function verifySensor(t){
 await t.evaluate(()=>location.hash='/course/EE101');
 await t.locator('a[href="#/practice/EE101"]').click();
 const form=t.locator('#assessment');
 const check=async expected=>{
  await form.locator('button.ee-primary').click();
  const result=await t.locator('#score').innerText();
  if(!result.startsWith(expected))throw Error(result);
 };
 const field=form.locator('#sensor-interpretation'),model=form.locator('#sensor-example');
 const explanation='My interval includes 4.50 V.\nThe 0.02 V difference < 0.0424 V still allows bias.';
 const report=async()=>{
  const [file]=await Promise.all([t.waitForEvent('download'),t.locator('#report').click()]);
  if(file.suggestedFilename()!=='EE101-sensor-practice.txt')throw Error('download');
  const chunks=[];
  for await(const part of await file.createReadStream())chunks.push(part);
  return Buffer.concat(chunks).toString('utf8');
 };
 if(await field.evaluate(e=>e.required)||!await model.isHidden())throw Error('optional before feedback');
 await check('0 correct');
 const answers=['1','6','4,5','0.02'];
 for(let i=0;i<4;i++)await t.locator('#q'+i).fill(answers[i]);
 await field.fill(explanation);
 await check('3 correct');
 await model.locator('summary').press('Enter');
 const worked=await model.innerText();
 for(const part of ['4.4376 V','4.5224 V','4.50 V','systematic offset']){
  if(!worked.includes(part))throw Error('model '+part);
 }
 await form.locator('a').last().click();
 await t.waitForURL(u=>u.hash==='#/lesson/EE101/EE101-M4-L2');
 await t.locator('#app .lesson h1').waitFor();
 await t.goBack();
 if(await t.locator('#q3').inputValue()!=='0.02'||await field.inputValue()!==explanation)throw Error('restore');
 await t.locator('#q3').fill('0.0424');
 if(await t.locator('#report').isEnabled()||!await model.isHidden())throw Error('stale report');
 await field.fill('');
 await check('4 correct · 4 of 4 checked');
 if(!(await report()).includes('Your explanation · No response provided.'))throw Error('blank response');
 await field.fill(explanation);
 const score=await t.locator('#score').innerText();
 if(!score.startsWith('4 correct · 4 of 4 checked')||!await t.locator('#report').isEnabled())throw Error('ungraded edit');
 const text=await report();
 for(const part of [score,'Your explanation · '+explanation,'Worked explanation ·','4.4376 V','4.5224 V']){
  if(!text.includes(part))throw Error('missing report detail');
 }
 for(const width of [320,768,1280]){
  await t.setViewportSize({width,height:720});
  if(await t.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))throw Error('width '+width);
 }
 await t.locator('a[href="#/assignment/EE101"]').first().click();
 await t.locator('#load-case').waitFor();
 if(await t.locator('#load-reason').inputValue()||await t.locator('#load-0').inputValue())throw Error('practice carried into assignment');
 await t.goBack();
 if(await field.inputValue()!==explanation)throw Error('return to practice');
 t.once('dialog',d=>d.dismiss());await form.locator('button[type=reset]').click();
 if(await field.inputValue()!==explanation)throw Error('cancel reset');
 t.once('dialog',d=>d.accept());await form.locator('button[type=reset]').click();
 if(await field.inputValue()||!await model.isHidden()||await t.locator('#q0').inputValue()!==''||await t.locator('#report').isEnabled())throw Error('clear');
 await field.fill(explanation);
 await t.reload();
 if(await field.inputValue()||!await model.isHidden())throw Error('fresh practice');
 return 'sensor 4/4, ungraded reasoning, two reports, assignment separation, reset and widths passed';
}
module.exports = verifySensor;
