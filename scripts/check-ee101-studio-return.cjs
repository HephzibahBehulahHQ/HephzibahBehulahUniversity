'use strict';

// Call await require('./scripts/check-ee101-studio-return.cjs')(page) from the
// repository root. Only the supplied campus page's URL and browser are used.
// Run explicitly when external testing of public AdigunSimulator is intended.
const verifyPortfolioJourney=require('./check-ee101-portfolio-journey.cjs');

function check(ok,label){
  if(!ok)throw Error('EE101 Studio return · '+label);
}
async function readFile(download){
  const chunks=[];
  for await(const part of await download.createReadStream())chunks.push(part);
  return {name:download.suggestedFilename(),mimeType:'application/json',buffer:Buffer.concat(chunks)};
}
async function simulate(studio,current,upper,lower,power){
  await studio.locator('#run-simulation').click();
  await studio.getByText(lower,{exact:true}).first().waitFor();
  await studio.getByText('Simulation completed',{exact:true}).first().waitFor();
  const lines=(await studio.locator('body').innerText()).split('\n').map(l=>l.trim());
  check(lines.includes('Warnings (0)')&&lines.includes('Errors (0)'),'wiring diagnostics');
  for(const [label,value] of [
    ['Circuit current',current],['Upper resistor drop',upper],
    ['Lower resistor drop',lower],['Source power delivered',power]
  ]){
    check(lines.some((line,i)=>line===label&&lines[i+1]===value),label+' expected '+value);
  }
}
async function verifyStudioReturn(page){
  const browser=page.context().browser();
  check(browser,'a Playwright browser is required for an isolated context');
  const campusURL=new URL(page.url());
  campusURL.hash='#/portfolio/EE101';
  const context=await browser.newContext({acceptDownloads:true,serviceWorkers:'block'});
  try{
    const campus=await context.newPage();
    await campus.goto(campusURL.href,{waitUntil:'domcontentloaded'});
    let copy;
    campus.on('download',item=>{
      if(item.suggestedFilename()==='EE101-divider-copy.adigun.json')copy=item;
    });
    await verifyPortfolioJourney(campus);
    check(copy,'missing portfolio project download');
    const original=await readFile(copy);
    const studio=await context.newPage();
    // Exercise the file download fallback without opening an OS picker.
    await studio.addInitScript(()=>{delete window.showSaveFilePicker});
    await studio.goto('https://adigunsimulator.hephzibahbehulah.com/#studio',{waitUntil:'domcontentloaded'});
    await studio.locator('#run-simulation').waitFor();
    // Allow normal anonymous startup, then prohibit HTTP writes before import.
    await context.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())
      ?route.continue():route.abort());
    await studio.locator('#import-file').setInputFiles(original);
    await studio.getByText('EE101 • Divider',{exact:true}).first().waitFor();
    await simulate(studio,'1 mA','1 V','4 V','5 mW');

    await studio.getByRole('button',{name:'R2 Resistor',exact:true}).click();
    const value=studio.locator('#property-value');
    check(await value.inputValue()==='4000 Ω'&&await value.isEditable(),'editable original R2');
    await value.fill('3000 Ω');
    await value.press('Tab');
    await simulate(studio,'1.25 mA','1.25 V','3.75 V','6.25 mW');
    await studio.getByText('File',{exact:true}).first().click();
    await studio.getByText('Save as file…',{exact:true}).click();
    const destination=studio.locator('select').filter({has:studio.locator('option[value="download"]')});
    await destination.waitFor();
    check((await studio.locator('body').innerText()).includes('Workspace: Guest workspace'),'expected guest workspace');
    check(await destination.inputValue()==='download','device download is not selected');
    const [download]=await Promise.all([
      studio.waitForEvent('download'),
      studio.getByText('Save to selected destination',{exact:true}).click()
    ]);
    const saved=await readFile(download);
    check(saved.name.endsWith('.adigun.json'),'native download extension');
    const edited=JSON.parse(saved.buffer.toString('utf8'));
    check(edited.components.find(c=>c.reference==='R2')?.value==='3000 Ω','saved R2');

    // Load the exact download bytes into a fresh University tab.
    const lab=await context.newPage();
    campusURL.hash='#/lesson/EE101/EE101-M2-L3';
    await lab.goto(campusURL.href,{waitUntil:'domcontentloaded'});
    const q=id=>lab.locator('#'+id);
    await q('native-file').setInputFiles(saved);
    await lab.waitForFunction(()=>document.querySelector('#native-status')?.textContent.includes('Loaded 5 V'));
    check(await q('vin').inputValue()==='5'&&await q('r1').inputValue()==='1000'&&
      await q('r2').inputValue()==='3000','edited circuit inputs');
    check(await q('prediction').inputValue()===''&&await q('capture').isDisabled(),'fresh prediction required');
    await q('prediction').fill('3.75');
    await q('calculate').click();
    const result=await q('calculated').innerText();
    check(result.includes('3.7500 V')&&result.includes('1.2500 mA')&&result.includes('6.2500 mW'),'campus result');
    await q('capture').click();
    check((await q('readings').innerText()).includes('R₂ 3000 Ω'),'recorded revised trial');
    return 'EE101 portfolio → guest Studio → device download → fresh campus lab. R2 changed from 4000 Ω to 3000 Ω. Both returned 3.75 V, 1.25 mA and 6.25 mW.';
  }finally{
    await context.close();
  }
}
module.exports=verifyStudioReturn;
