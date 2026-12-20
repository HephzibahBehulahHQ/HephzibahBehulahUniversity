'use strict';
const fs = require('node:fs');
module.exports = async function resume(t){
 const ok=(x,m)=>{if(!x)throw Error(m)},l=id=>t.locator('#sensor-'+id),q=i=>t.locator('#q'+i);
 const explanation='A < B & 4.50 V\nTest again.';
 const open=async data=>l('file').setInputFiles({name:'EE101-sensor-draft.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
 const save=async()=>{let [d]=await Promise.all([t.waitForEvent('download'),l('save').click()]);ok(d.suggestedFilename()==='EE101-sensor-draft.json','name');return JSON.parse(fs.readFileSync(await d.path(),'utf8'))};
 for(let width of [320,1440]){
 await t.setViewportSize({width,height:800});
 await q(0).fill('1');await q(2).fill('4,5');await l('interpretation').fill(explanation);
 const d=await save();ok(d.answers.join('|')==='1||4,5|'&&d.explanation===explanation,'round trip');
 await t.reload();await q(0).fill('9');
 for(let bad of [{...d,format:'EE101-M3'},{...d,answers:[0,1,2,3]},{...d,score:4},{...d,explanation:'x'.repeat(1201)},{...d,explanation:'x'.repeat(16384)}]){
 await open(bad);await t.getByText(/Choose an EE101 sensor draft/).waitFor();ok(await q(0).inputValue()==='9'&&await l('apply').isHidden(),'bad file')}
 await open(d);await l('cancel').press('Enter');ok(await q(0).inputValue()==='9','cancel');
 await open(d);await l('apply').waitFor();await q(0).fill('8');ok(await l('apply').isHidden(),'edit');
 await open(d);await l('apply').waitFor();ok((await l('preview').innerText()).includes('2 of 4'),'preview');ok(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width '+width);
 await l('apply').press('Enter');ok(await q(1).evaluate(e=>e===document.activeElement),'focus');
 ok(await q(2).inputValue()==='4,5'&&await l('interpretation').inputValue()===explanation,'restore');
 await q(1).fill('6');await q(3).fill('0.0424');await t.click('#assessment .ee-primary');ok((await t.innerText('#score')).startsWith('4 correct'),'score');
 const full=await save();await open(full);await l('apply').click();ok(await t.isDisabled('#report')&&await l('example').isHidden()&&(await t.innerText('#score')).startsWith('0 correct'),'stale');
 await open(d);await l('apply').waitFor();t.once('dialog',d=>d.accept());await t.click('#assessment [type=reset]');ok(await l('apply').isHidden()&&await q(0).inputValue()==='','reset');
 console.log('draft PASS '+width)}
};
