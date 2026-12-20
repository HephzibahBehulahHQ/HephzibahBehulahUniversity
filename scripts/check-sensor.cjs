async function verifySensor(t){
 await t.evaluate(()=>location.hash='/course/EE101');
 await t.locator('a[href="#/practice/EE101"]').click();
 const form=t.locator('#assessment');
 const check=async expected=>{
  await form.locator('button.ee-primary').click();
  const result=await t.locator('#score').innerText();
  if(!result.startsWith(expected))throw Error(result);
 };
 await check('0 correct');
 const answers=['1','6','4,5','0.02'];
 for(let i=0;i<4;i++)await t.locator('#q'+i).fill(answers[i]);
 await check('3 correct');
 await form.locator('a').last().click();
 await t.locator('#app .pilot').waitFor();
 await t.goBack();
 if(await t.locator('#q3').inputValue()!=='0.02')throw Error('restore');
 await t.locator('#q3').fill('0.0424');
 if(await t.locator('#report').isEnabled())throw Error('stale report');
 await check('4 correct');
 const download=t.waitForEvent('download');await t.locator('#report').click();
 if((await download).suggestedFilename()!=='EE101-sensor-practice.txt')throw Error('download');
 for(const width of [320,768,1280]){
  await t.setViewportSize({width,height:720});
  if(await t.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))throw Error('width '+width);
 }
 t.once('dialog',d=>d.accept());await form.locator('button[type=reset]').click();
 if(await t.locator('#q0').inputValue()!==''||await t.locator('#report').isEnabled())throw Error('clear');
 return 'sensor passed';
}
module.exports = verifySensor;
