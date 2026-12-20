'use strict';
const assert=require('node:assert/strict');
const route='/#/lesson/EE101/EE101-M3-L3';
const studioURL='https://adigunsimulator.hephzibahbehulah.com/#studio';
async function file(download){
  const chunks=[];
  for await(const part of await download.createReadStream())chunks.push(part);
  return {name:download.suggestedFilename(),mimeType:'application/json',buffer:Buffer.concat(chunks)};
}
async function verifyParallel(page,base){
  const el=id=>page.locator('#parallel-'+id);
  await page.goto(new URL(route,base).href,{waitUntil:'domcontentloaded'});
  await el('lab').waitFor();
  assert.equal(await el('lab').count(),1);
  assert.equal(await el('lab').locator('a').getAttribute('href'),studioURL);
  await el('lab').locator('summary').first().press('Enter');
  assert(await el('lab').getByText(/Use kΩ, V and mA/).isVisible());
  for(const control of await el('lab').locator('input,textarea,select').all()){
    assert(await control.evaluate(e=>e.labels.length>0));
  }
  const check=async (id,text)=>el(id).filter({hasText:text}).waitFor();
  const upload=data=>el('file').setInputFiles(data);
  const download=async()=>{
    const [item]=await Promise.all([page.waitForEvent('download'),el('save').click()]);
    return file(item);
  };
  await el('note').fill('I predict less current.');
  const partial=await download();
  await el(0).fill('0.0033333');
  await el('check').click();
  await check('result','Divide 5');
  for(const [i,n] of ['3.333','1.667','3','2','2','1'].entries())await el(i).fill(n);
  await el('check').press('Enter');
  await check('result','Both trials agree');
  const complete=await download();
  assert.equal(complete.name,'EE101-M3-parallel.json');
  const data=JSON.parse(complete.buffer.toString());
  assert.equal(data.method,'paper');
  assert.equal(data.lesson,'EE101-M3-L3');
  assert.equal(data.labels.length,6);
  assert.match(data.labels[5],/R3 current \(mA\)/);
  assert.match(data.trials,/B uses R3 = 2 kΩ/);
  // Direction practice is optional. The ordinary trials and draft already worked without it.
  const prediction=i=>el('direction-'+i);
  const predict=()=>el('direction-check').press('Enter');
  const focus=async i=>assert(await prediction(i).evaluate(e=>e===document.activeElement));
  await predict();
  await check('direction-feedback','Choose a direction');
  await focus(0);
  for(let i=0;i<4;i++)await prediction(i).selectOption('same');
  for(const [i,answer] of ['up','down','down','up'].entries()){
    await predict();
    await check('direction-feedback',i<2?'Step 1':'Step 2');
    await focus(i);
    await prediction(i).selectOption(answer);
    assert.equal(await el('direction-feedback').innerText(),'');
  }
  await predict();
  await check('direction-feedback','below the original 2.5 V');
  await check('result','Both trials agree');
  assert.deepEqual(JSON.parse((await download()).buffer.toString()),data);
  await prediction(2).selectOption('up');
  assert.equal(await el('direction-feedback').innerText(),'');
  await predict();
  await check('direction-feedback','Step 2');
  await focus(2);
  assert(await el('lab').evaluate(s=>s.scrollWidth<=s.clientWidth+1),'Prediction overflow');
  await el('method').selectOption('studio');
  const studioDraft=JSON.parse((await download()).buffer.toString());
  assert.equal(studioDraft.source,studioURL);
  await upload(partial);
  await el('cancel').click();
  assert.equal(await el(0).inputValue(),'3.333');
  await upload(partial);
  await el('choice').waitFor();
  await el(0).fill('7');
  assert(!await el('choice').isVisible());
  assert.equal(await el('result').innerText(),'');
  for(const d of [{...data,format:'hbu.ee101.experiment/1'},{...data,answers:['1']},{...data,note:42}]){
    await upload({...complete,buffer:Buffer.from(JSON.stringify(d))});
    await check('status','Choose a parallel lab draft');
    assert.equal(await el(0).inputValue(),'7');
  }
  await page.reload({waitUntil:'domcontentloaded'});
  await upload(complete);
  await el('open').click();
  assert.equal(await el('note').inputValue(),data.note);
  assert.equal(await el('method').inputValue(),'paper');
  assert.equal(await el(0).inputValue(),'3.333');
  await el('check').click();
  await check('result','Both trials agree');
  await el('lab').locator('summary').last().click();
  await el('project').setInputFiles(complete);
  await check('model','Choose the saved');
  assert(await el('lab').evaluate(section=>section.scrollWidth<=section.clientWidth+1),'Exercise overflow');
  return 'Parallel calculation, feedback, labels, draft recovery and separate file types passed';
}

// Opt in explicitly. Two fresh anonymous contexts keep the second run independent.
async function verifyParallelStudio(page,base){
  const browser=page.context().browser();
  async function run(original){
    const context=await browser.newContext({acceptDownloads:true,serviceWorkers:'block'});
    try{
      const p=await context.newPage();
      await p.addInitScript(()=>{delete window.showSaveFilePicker});
      await p.goto(studioURL,{waitUntil:'domcontentloaded'});
      await p.locator('#run-simulation').waitFor();
      await context.route('**/*',r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());
      async function readings(current,power){
        await p.locator('#run-simulation').click();
        await p.getByText(current,{exact:true}).first().waitFor();
        await p.getByText('Simulation completed',{exact:true}).first().waitFor();
        const lines=(await p.locator('body').innerText()).split('\n').map(l=>l.trim());
        assert(lines.includes('Warnings (0)')&&lines.includes('Errors (0)'));
        for(const [label,value] of [['Source Voltage','5'],['Source Current A',current],['Source Power W',power]]){
          assert(lines.some((line,i)=>line===label&&lines[i+1]===value),label+' expected '+value);
        }
      }
      if(original){
        await p.locator('#import-file').setInputFiles(original);
      }else{
        await p.getByText('Example',{exact:true}).first().click();
        await p.locator('#example-picker').selectOption({label:'5 V parallel resistor load'});
        await p.locator('#load-example').click();
      }
      await p.getByText('5 V Parallel Resistor Load',{exact:true}).first().waitFor();
      if(!original)await readings('0.0033333','0.016667');
      await p.getByRole('button',{name:'R3 Resistor',exact:true}).click();
      const value=p.locator('#property-value');
      assert.equal(await value.inputValue(),original?'2 kΩ':'1 kΩ');
      if(!original){
        await value.fill('2 kΩ');await value.press('Tab');
      }
      await readings('0.003','0.015');
      if(original)return;
      await p.getByText('File',{exact:true}).first().click();
      await p.getByText('Save as file…',{exact:true}).click();
      const destination=p.locator('select').filter({has:p.locator('option[value="download"]')});
      assert.equal(await destination.inputValue(),'download');
      assert((await p.locator('body').innerText()).includes('Workspace: Guest workspace'));
      const [copy]=await Promise.all([p.waitForEvent('download'),p.getByText('Save to selected destination',{exact:true}).click()]);
      return await file(copy);
    }finally{await context.close()}
  }
  const copy=await run();
  await run(copy);
  await page.goto(new URL(route,base).href,{waitUntil:'domcontentloaded'});
  const section=page.locator('#parallel-lab details').last();
  if(!await section.evaluate(el=>el.open))await section.locator('summary').click();
  const project=page.locator('#parallel-project');
  await project.setInputFiles(copy);
  await page.getByText(/Trial B circuit matches/).waitFor();
  for(const mutate of [
    p=>p.components.find(c=>c.reference==='R3').value='1 kΩ',
    p=>p.nets[0].endpoints.pop(),
    p=>p.breadboard.jumpers.pop()
  ]){
    const changed=JSON.parse(copy.buffer.toString());
    mutate(changed);
    await project.setInputFiles({...copy,buffer:Buffer.from(JSON.stringify(changed))});
    await page.getByText(/Choose the saved 5 V parallel/).waitFor();
  }
  return 'Guest example, edit, device save, fresh Studio reopen, campus comparison and three mismatches passed';
}
module.exports={verifyParallel,verifyParallelStudio};
