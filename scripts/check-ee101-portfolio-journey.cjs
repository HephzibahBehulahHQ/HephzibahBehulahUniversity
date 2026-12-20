'use strict';

// Pass an isolated Playwright page at the built campus root with downloads enabled.
// This test follows the on-campus lab links and keeps all JSON transfers in memory.
const check=(ok,message)=>{if(!ok)throw Error('EE101 portfolio journey · '+message)};
async function download(page,id,expected){
  const [item]=await Promise.all([
    page.waitForEvent('download'),
    page.locator('#'+id).click()
  ]);
  const name=item.suggestedFilename();
  check(name===expected,id+' produced '+name);
  const chunks=[];
  for await(const part of await item.createReadStream())chunks.push(part);
  const buffer=Buffer.concat(chunks);
  const data=JSON.parse(buffer.toString('utf8'));
  return {data,file:{name,mimeType:'application/json',buffer}};
}

async function lab(page,moduleNumber,work){
  const hash='#/lesson/EE101/EE101-M'+moduleNumber+'-L3';
  const link=page.locator('#ee101-portfolio a[href="'+hash+'"]').first();
  const [tab]=await Promise.all([page.context().waitForEvent('page'),link.click()]);
  try{
    await tab.waitForURL(url=>url.hash===hash);
    return await work(tab);
  }finally{
    await tab.close();
    await page.bringToFront();
  }
}

const interpretation='The lower fraction rose from 2/3 to 4/5 while total resistance increased.';
const meterNote='Only the first interval includes the exact 10/3 V reference.';
const report='M2 calculations predict about 3.3333 V and 4 V. The ideal model omits loading.\n'+
  'M4 intervals are [3.2834, 3.3566] V and [3.164, 3.236] V. One compatible display cannot exclude bias.';

async function dividerFiles(tab){
  const q=id=>tab.locator('#'+id);
  await q('vin').fill('5');
  await q('r1').fill('1000');
  for(const [lower,prediction,expected] of [['2000','3.3','3.3333 V'],['4000','4','4.0000 V']]){
    await q('r2').fill(lower);
    await q('prediction').fill(prediction);
    await q('calculate').click();
    check((await q('calculated').innerText()).includes(expected),'divider trial '+lower);
    await q('capture').click();
  }
  const project=await download(tab,'native-save','EE101-divider.adigun.json');
  await tab.locator('.ee-next .cta').click();
  await q('note-0').fill(interpretation);
  const divider=await download(tab,'ee-download','EE101-M2-practice.json');
  const rows=divider.data.readings;
  check(rows.length===2&&rows[0].prediction===3.3&&rows[1].values[2]===4000&&
    rows[1].result.volts===4&&divider.data.notes[0]===interpretation,'divider export');
  return {project,divider};
}

async function meterFile(tab){
  for(const [reading,prediction,expected] of [['3.32','3.28','inside'],['3.20','3.16','outside']]){
    await tab.locator('#exp-0').fill(reading);
    await tab.locator('#guess').fill(prediction);
    await tab.locator('#exp-form .ee-primary').click();
    check((await tab.locator('#exp-result').innerText()).includes(expected),'meter trial '+reading);
    await tab.locator('#exp-add').click();
  }
  await tab.locator('#exp-note').fill(meterNote);
  const meter=await download(tab,'exp-save','EE101-M4.json');
  const rows=meter.data.trials;
  check(rows.length===2&&rows[0].result.value===3.2834&&rows[1].result.value===3.164&&
    meter.data.note===meterNote,'meter export');
  return meter;
}

async function verifyPortfolioJourney(page){
  const q=id=>page.locator('#pf-'+id);
  await page.evaluate(()=>{location.hash='#/portfolio/EE101'});
  await q('draft').waitFor();
  const {project,divider}=await lab(page,2,dividerFiles);
  const meter=await lab(page,4,meterFile);
  for(const [slot,source] of Object.entries({divider,project,meter})){
    await q(slot).setInputFiles(source.file);
    await page.waitForFunction(key=>document.querySelector('#pf-remove-'+key)?.disabled===false,slot);
  }
  check(await q('show').isDisabled(),'missing report allowed a preview');
  await q('report').fill(report);
  await q('show').focus();
  await page.keyboard.press('Enter');
  await q('heading').waitFor();
  const preview=await q('output').innerText();
  for(const detail of [interpretation,meterNote,'Trial 2 · matches project','3.3333333 V',
    '4 V, 1 mA, 5 mW','[3.2834, 3.3566] V. Reference inside','[3.164, 3.236] V. Reference outside']){
    check(preview.includes(detail),'reviewer preview missing '+detail);
  }
  const draft=await download(page,'pf-save','EE101-portfolio-v1.json');
  check(draft.data.activity==='EE101-portfolio-v1'&&draft.data.report===report&&
    draft.data.divider.readings.length===2&&draft.data.meter.trials.length===2,'draft content');
  await page.reload();
  await q('draft').waitFor();
  check(await q('save').isDisabled()&&await q('report').inputValue()==='','fresh page');
  await q('draft').setInputFiles(draft.file);
  await q('show').click();
  check(await q('report').inputValue()===report&&await q('output').innerText()===preview,'review changed after reopening');

  const recovered=await download(page,'pf-restore-divider','EE101-M2-restored.json');
  const recoveredMeter=await download(page,'pf-restore-meter','EE101-M4-restored.json');
  await lab(page,4,async tab=>{
    await tab.locator('#exp-file').setInputFiles(recoveredMeter.file);
    await tab.waitForFunction(()=>document.querySelector('#exp-status')?.textContent.includes('Record opened'));
    check(await tab.locator('#exp-note').inputValue()===meterNote,'restored meter note');
    const trials=await tab.locator('#exp-trials').innerText();
    check(trials.includes('3.2834 V')&&trials.includes('3.164 V')&&trials.includes('Predicted 3.28 V'),'meter trial recovery');
  });

  const copy=await download(page,'pf-copy','EE101-divider-copy.adigun.json');
  check(copy.data.id!==project.data.id&&copy.data.history.length===0,'project identity and history');
  check(JSON.stringify(copy.data.nets)===JSON.stringify(project.data.nets)&&
    JSON.stringify(copy.data.breadboard)===JSON.stringify(project.data.breadboard),'project wiring');
  const updated=await lab(page,2,async tab=>{
    const f=id=>tab.locator('#'+id);
    await f('ee-file').setInputFiles(recovered.file);
    await tab.waitForFunction(()=>document.querySelector('#file-status')?.textContent.includes('Practice file opened'));
    check(await tab.locator('#readings .ee-reading').count()===2,'restored divider trials');
    await f('native-file').setInputFiles(copy.file);
    await tab.waitForFunction(()=>document.querySelector('#native-status')?.textContent.includes('Loaded 5 V'));
    check(await f('vin').inputValue()==='5'&&await f('r1').inputValue()==='1000'&&
      await f('r2').inputValue()==='4000','wrong inputs on return');
    check(await f('prediction').inputValue()===''&&await f('capture').isDisabled(),'stale prediction on return');
    await f('prediction').fill('4');
    await f('calculate').click();
    const result=await f('calculated').innerText();
    check(result.includes('4.0000 V')&&result.includes('1.0000 mA')&&result.includes('5.0000 mW'),'reconstructed circuit');
    await f('r2').fill('2000');
    await f('prediction').fill('3.33');
    await f('calculate').click();
    check((await f('calculated').innerText()).includes('3.3333 V'),'copy is not editable');
    await f('r2').fill('3000');
    await f('prediction').fill('3.75');
    await f('calculate').click();
    await f('capture').click();
    return download(tab,'ee-download','EE101-M2-practice.json');
  });
  check(updated.data.readings.length===3&&updated.data.readings[0].prediction===3.3&&
    updated.data.readings[2].result.volts===3.75&&updated.data.notes[0]===interpretation,'appended divider trial');
  page.once('dialog',dialog=>dialog.type()==='confirm'&&dialog.message().includes('divider trials')
    ?dialog.accept():dialog.dismiss());
  await q('divider').setInputFiles(updated.file);
  await page.waitForFunction(()=>document.querySelector('#pf-divider-info')?.textContent.startsWith('3 divider trials'));
  await q('show').click();
  const revised=await q('output').innerText();
  check(revised.includes('Trial 2 · matches project')&&revised.includes('3.75 V, 1.25 mA')&&
    revised.includes(meterNote)&&revised.includes(interpretation)&&await q('report').inputValue()===report,'revised preview');
  const revisedDraft=await download(page,'pf-save','EE101-portfolio-v1.json');
  await page.reload();
  await q('draft').setInputFiles(revisedDraft.file);
  await q('show').click();
  check(await q('output').innerText()===revised,'third trial lost after reopening the revised draft');
  return 'EE101 · nine downloads, both lab records restored, native return and third trial reopened in revised draft passed';
}

module.exports=verifyPortfolioJourney;
