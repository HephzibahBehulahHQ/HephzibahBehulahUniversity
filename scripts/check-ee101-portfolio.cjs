'use strict';
// node scripts/check-ee101-portfolio.cjs
// Synthetic inputs and actual classroom exports. No live site or account.
const { readFileSync }=require('node:fs');
const { join }=require('node:path');
const vm=require('node:vm');
function check(ok,label){if(!ok)throw Error('EE101 portfolio · '+label)}
function fixture(){
  const nodes=new Map();
  let blob,download,focus,confirm=true;
  const get=id=>nodes.get(id);
  function node(id){
    return {
      isConnected:true,children:[],value:'',textContent:'',style:{},
      get valueAsNumber(){return this.value===''?NaN:Number(this.value)},
      checkValidity(){return Number.isFinite(this.valueAsNumber)},
      replaceChildren(...items){this.children=items},
      append(...items){this.children.push(...items)},
      setAttribute(){},
      focus(){focus=id},
      click(){
        if(this.download)download={name:this.download,data:JSON.parse(blob)};
        else if(!this.disabled)this.onclick?.();
      },
      querySelector:s=>s.startsWith('#')?get(s.slice(1)):node(),
      querySelectorAll:()=>[node(),node()]
    };
  }
  const window={stories:[{key:'divider',scenes:[]}],confirm:()=>confirm};
  const globals={window,document:{getElementById:get,createElement:()=>node()},
    crypto:{randomUUID:()=> 'synthetic-id'},Blob:class{constructor(parts){blob=parts.join('')}},
    URL:{createObjectURL:()=> 'memory',revokeObjectURL(){}},setTimeout(){}};
  for(const name of ['ee101.js','foundations.js','ee101-portfolio.js']){
    const source=readFileSync(join(__dirname,'..','proposal',name),'utf8');
    vm.runInNewContext(source,globals,{filename:name,timeout:3000});
  }
  function visit(app,...args){
    nodes.forEach(n=>{n.isConnected=false});
    nodes.clear();
    const html=app.layout(...args);
    for(const [,id,attrs] of html.matchAll(/ id="([^"]+)"([^>]*)>/g)){
      const n=node(id);
      n.hidden=attrs.includes('hidden');
      n.disabled=attrs.includes('disabled');
      nodes.set(id,n);
    }
    app.mount(...args);
  }
  function save(id){
    download=null;get(id).click();check(download,id+' download');
    return download;
  }
  return {get,window,visit,save,focused:()=>focus,confirm:x=>{confirm=x}};
}

function labFiles(){
  const {visit,window,get,save}=fixture();
  const event={preventDefault(){}};
  visit(window.EE101,2);
  for(const [r,guess] of [[2000,3.3],[4000,4]]){
    get('r2').value=r;get('prediction').value=guess;
    get('bench-form').onsubmit(event);get('capture').click();
  }
  const project=save('native-save').data;
  const divider=save('ee-download').data;
  visit(window.ElectricalFoundations,4,3);
  for(const [v,guess] of [[3.32,3.28],[3.20,3.16]]){
    get('exp-0').value=v;get('guess').value=guess;
    get('exp-form').onsubmit(event);get('exp-add').click();
  }
  const meter=save('exp-save').data;
  return {divider,project,meter};
}
const file=data=>{
  const raw=JSON.stringify(data);
  return {name:'synthetic.json',size:raw.length,text:async()=>raw};
};
async function verify(){
  const {divider,project,meter}=labFiles();
  const {get,visit,window,save,focused,confirm}=fixture();
  const el=k=>get('pf-'+k);
  const open=(k,data)=>{
    const picker=el(k);
    picker.files=[data];return picker.onchange();
  };
  const load=(k,data)=>open(k,file(data));
  const edit=value=>{el('report').value=value;el('report').oninput()};
  const view=()=>el('output').children.map(p=>p.textContent).join('\n');
  const snapshot=()=>save('pf-save').data;
  const start=()=>visit(window.EE101Portfolio);
  start();
  check(el('show').disabled&&el('save').disabled&&el('restore-divider').disabled&&el('restore-meter').disabled,'empty');
  await load('divider',divider);
  const partial=snapshot();
  check(partial.activity==='EE101-portfolio-v1'&&partial.meter===null&&el('show').disabled,'partial draft');
  start();await load('draft',partial);
  check(snapshot().divider.readings.length===2&&!el('restore-divider').disabled&&el('restore-meter').disabled,'partial reopen');

  const altered=JSON.parse(JSON.stringify(project));
  altered.components[2].value='3000 Ω';
  await load('project',altered);
  check(el('status').textContent.includes('does not match')&&!snapshot().project,'mismatch');
  await load('project',{...project,nets:[]});
  check(el('status').textContent.includes('wiring')&&!snapshot().project,'wiring');
  await load('project',{...project,history:['omitted history'],metadata:{name:'omitted name'}});
  await load('meter',meter);
  check(el('show').disabled,'missing report');
  edit('Test explanation\n<plain text> with source and units.');
  check(!el('show').disabled,'all components loaded');
  el('show').click();
  check(focused()==='pf-heading'&&view().includes('3.3333333 V')&&view().includes('4 V, 1 mA, 5 mW')&&
    view().includes('Trial 2 · matches project')&&view().includes('[3.2834, 3.3566] V. Reference inside')&&
    view().includes('[3.164, 3.236] V. Reference outside')&&view().includes('<plain text>'),'review calculations');
  const exportFile=save('pf-save'),draft=exportFile.data;
  check(exportFile.name==='EE101-portfolio-v1.json'&&!JSON.stringify(draft).includes('omitted'),'clean copy');
  // A complete M2/M4 portfolio must survive selecting the optional M3 files.
  const parallel={format:'hbu.ee101.m3.parallel/1',lesson:'EE101-M3-L3',method:'paper',
    answers:['3.333','1.667','3','2','2','1'],note:'Separate trial'};
  const loaded={...project,components:[...project.components,
    {...project.components[2],instanceId:'resistor-branch-1',reference:'R3',value:'2 kΩ'}]};
  for(const [slot,data] of [['project',loaded],['draft',parallel],['meter',parallel],
    ['meter',{format:'hbu.ee101.experiment/1',module:3,trials:[],note:''}]]){
    await load(slot,data);
    check(el('status').textContent.includes('unchanged')&&JSON.stringify(snapshot())===JSON.stringify(draft),
      'Module 3 file preserves portfolio in '+slot);
  }
  el('show').click();
  check(view().includes('Trial 2 · matches project')&&view().includes('exact reference 10/3 V')&&
    view().includes('3.32 V.')&&view().includes('3.20 V.'),'4 kΩ project keeps 2 kΩ meter reference');
  edit('Changed');
  check(el('preview').hidden&&!view(),'stale preview cleared');
  confirm(false);await load('draft',draft);check(snapshot().report==='Changed','cancelled replacement');
  confirm(true);
  for(const bad of [
    {...draft,activity:'EE101-load-v1'},
    {...draft,project:altered},
    {...draft,project:{...project,breadboard:{...project.breadboard,jumpers:[]}}},
    {...draft,divider:{...divider,readings:Array(13).fill(divider.readings[0])}},
    {...draft,meter:{...meter,module:1}},
    {...draft,meter:{...meter,trials:[{values:[3.321],prediction:3}]}},
    {...draft,report:'x'.repeat(3201)}
  ]){
    await load('draft',bad);
    check(snapshot().report==='Changed'&&el('status').textContent.includes('unchanged'),'invalid draft');
  }
  await open('meter',{...file(meter),size:65537});
  check(el('status').textContent.includes('64 KB'),'size limit');
  let finish;
  const pending=open('draft',{...file(draft),text:()=>new Promise(resolve=>{finish=resolve})});
  edit('Keep this edit');finish(JSON.stringify(draft));await pending;
  check(snapshot().report==='Keep this edit','late file read');
  el('clear').click();
  check(el('save').disabled&&el('report').value==='','clear');
  start();
  draft.divider.readings[0].result={volts:999};
  await load('draft',draft);el('show').click();
  check(view().includes('3.3333333 V')&&!view().includes('999')&&view().includes('Test explanation'),'reopen and recompute');
  const copy=save('pf-copy').data;
  const recovered=save('pf-restore-divider').data;
  const readings=save('pf-restore-meter').data;
  check(!recovered.report&&!readings.report&&!recovered.project&&!readings.project,'module-only records');
  check(!recovered.readings[0].result&&!readings.trials[0].result,'omit derived calculations');
  visit(window.ElectricalFoundations,4,3);
  await get('exp-file').onchange({target:{files:[file(readings)]}});
  const meterAgain=save('exp-save').data;
  check(meterAgain.trials.length===2&&meterAgain.trials[1].result.value===3.164,'recalculate meter');
  visit(window.EE101,2);
  await get('ee-file').onchange({target:{files:[file(recovered)]}});
  const dividerAgain=save('ee-download').data;
  check(dividerAgain.readings.length===2&&Math.abs(dividerAgain.readings[0].result.volts-10/3)<1e-12,'recalculate divider');
  await get('native-file').onchange({target:{files:[file(copy)]}});
  check(Number(get('r2').value)===4000&&get('native-status').textContent.includes('Loaded 5 V'),'native lab reopen');
  return 'EE101 portfolio · real classroom export handlers, partial and complete reopen, mismatch, invalid inputs, stale read, reviewer calculations, restored M2 and M4 records and native lab return passed';
}

// Call on an isolated integrated campus page. All inputs are generated above.
async function browser(page){
  const files=labFiles();
  const el=k=>page.locator('#pf-'+k);
  const load=(k,data)=>el(k).setInputFiles({name:k+'.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
  const go=async()=>{
    await page.evaluate(()=>{location.hash='#/portfolio/EE101'});
    await el('draft').waitFor();
  };
  await go();
  for(const k of ['divider','project','meter']){
    await load(k,files[k]);
    await page.waitForFunction(k=>document.querySelector('#pf-remove-'+k)?.disabled===false,k);
  }
  await el('report').fill('Example comparison and limitations for a synthetic record.');
  await el('show').focus();
  await page.keyboard.press('Enter');
  await el('heading').waitFor();
  check(await el('heading').evaluate(e=>e===document.activeElement),'keyboard preview');
  for(const width of [320,1440]){
    await page.setViewportSize({width,height:800});
    const guide=el('parallel-guide');
    const link=guide.locator('a[href="#/lesson/EE101/EE101-M3-L3"]');
    check(await link.isVisible()&&await link.getAttribute('target')==='_blank'&&
      (await guide.innerText()).includes('Download draft before leaving')&&
      (await guide.innerText()).includes('EE101-M3-parallel.json'),'Module 3 return link '+width);
    const filesGuide=await el('file-guide').innerText();
    check(filesGuide.includes('unloaded Module 2')&&filesGuide.includes('EE101-M4.json')&&
      filesGuide.includes('10/3 V')&&filesGuide.includes('4 kΩ'),'meter reference guide '+width);
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width '+width);
  }
  const done=page.waitForEvent('download');
  await el('save').click();
  const download=await done;
  check(download.suggestedFilename()==='EE101-portfolio-v1.json','download name');
  const chunks=[];
  for await(const part of await download.createReadStream())chunks.push(part);
  const saved=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  await page.reload();await go();
  check(await el('show').isDisabled(),'fresh page');
  await load('draft',saved);
  await el('show').click();
  check((await el('output').innerText()).includes('Reference outside'),'browser preview reopen');
  await load('draft',{...saved,activity:'EE101-load-v1'});
  await page.waitForFunction(()=>document.querySelector('#pf-status')?.textContent.includes('unchanged'));
  check((await el('report').inputValue())===saved.report,'invalid file preserves report');
  return 'EE101 portfolio browser · keyboard preview, 320/1440, download, reload, reopen and invalid file passed';
}

module.exports=verify;
module.exports.browser=browser;
if(require.main===module)verify().then(console.log,error=>{console.error(error);process.exitCode=1});
