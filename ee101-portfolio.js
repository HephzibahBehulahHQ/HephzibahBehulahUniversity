// Device-only EE101 evidence. Independent of EE101-load-v1 and all account services.
(() => {
  'use strict';
  const activity='EE101-portfolio-v1';
  const empty=()=>({activity,divider:null,project:null,meter:null,report:''});
  const names={divider:'Divider trials',project:'Editable divider',meter:'Meter trials'};
  const records={divider:'EE101-M2-restored.json',meter:'EE101-M4-restored.json'};
  const limits={divider:65536,project:1048576,meter:65536,draft:1310720};
  const text=(x,max)=>typeof x==='string'&&x.length<=max&&!x.includes('\0');
  const range=(x,min,max)=>Number.isFinite(x)&&x>=min&&x<=max;
  const validInputs=v=>Array.isArray(v)&&v.length===3&&range(v[0],0,24)&&
    range(v[1],1,1000000)&&range(v[2],1,1000000);
  const same=(a,b)=>a.length===b.length&&a.every((n,i)=>n===b[i]);
  function requireThat(ok,message){if(!ok)throw Error(message)}

  function divider(d){
    const message='Choose a Module 2 practice record with valid readings and notes.';
    requireThat(d?.format==='hbu.ee101.m2.practice/1'&&d.module==='EE101-M2'&&
      Array.isArray(d.notes)&&d.notes.length===3&&d.notes.every(n=>text(n,1200))&&
      Array.isArray(d.readings)&&d.readings.length<=12,message);
    const readings=d.readings.map(r=>{
      requireThat(validInputs(r?.values)&&range(r.prediction,0,24),message);
      return {values:r.values,prediction:r.prediction};
    });
    return {format:d.format,module:d.module,notes:d.notes,readings};
  }
  function meter(d){
    const message='Choose a Module 4 record with readings in steps of 0.01 V.';
    requireThat(d?.format==='hbu.ee101.experiment/1'&&d.module===4&&text(d.note,1600)&&
      Array.isArray(d.trials)&&d.trials.length<=12,message);
    const trials=d.trials.map(t=>{
      const v=t?.values?.[0];
      requireThat(Array.isArray(t?.values)&&t.values.length===1&&range(v,0,24)&&
        Math.abs(v*100-Math.round(v*100))<1e-8&&Number.isFinite(t.prediction),message);
      return {values:[Math.round(v*100)/100],prediction:t.prediction};
    });
    return {format:d.format,module:4,note:d.note,trials};
  }

  // Match the native lab's four components, net endpoints, pin holes and jumpers.
  const parts=[
    ['source-1','power.dc-source','V1'],['resistor-top-1','passive.resistor','R1'],
    ['resistor-bottom-1','passive.resistor','R2'],['ground-1','ground.signal','GND']
  ];
  const nets=[
    {id:'VCC',endpoints:['source-1:+','resistor-top-1:1']},
    {id:'VOUT',endpoints:['resistor-top-1:2','resistor-bottom-1:1']},
    {id:'GND',endpoints:['resistor-bottom-1:2','source-1:-','ground-1:0']}
  ];
  const breadboard={model:'busboard-bb400',pinHoles:{
    'source-1:+':'TP2','source-1:-':'BM2','resistor-top-1:1':'B6',
    'resistor-top-1:2':'B11','resistor-bottom-1:1':'D11',
    'resistor-bottom-1:2':'D16','ground-1:0':'BM10'
  },jumpers:[{from:'TP3',to:'A6'},{from:'C16',to:'BM16'}]};
  const wiringError='Choose an editable EE101 divider with the original components and wiring.';
  const ordered=values=>JSON.stringify([...values].sort());
  function wiring(p){
    const b=p?.breadboard;
    requireThat(Array.isArray(p?.nets)&&p.nets.every(n=>Array.isArray(n?.endpoints))&&
      b?.pinHoles&&Array.isArray(b.jumpers),wiringError);
    return JSON.stringify([ordered(p.nets.map(n=>ordered(n.endpoints))),b.model,
      ordered(Object.entries(b.pinHoles).map(pair=>JSON.stringify(pair))),
      ordered(b.jumpers.map(j=>ordered([j?.from,j?.to])))]);
  }
  function valuesOf(project){
    return parts.map(([id],i)=>{
      const v=project.components.find(c=>c.instanceId===id).value.trim();
      const match=/^(\d+(?:\.\d+)?|\.\d+)\s*(V|[kM]?(?:Ω|ohms?))$/i.exec(v);
      requireThat(match&&((i===0||i===3)===(match[2].toUpperCase()==='V'))&&match[2][0]!=='m',wiringError);
      return Number(match[1])*(match[2][0]==='M'?1e6:match[2][0].toLowerCase()==='k'?1000:1);
    });
  }
  function project(p){
    requireThat(p?.schemaVersion===1&&Array.isArray(p.components)&&p.components.length===4&&
      wiring(p)===wiring({nets,breadboard}),wiringError);
    const components=parts.map(([instanceId,libraryId,reference])=>{
      const c=p.components.find(item=>item?.instanceId===instanceId);
      requireThat(c?.libraryId===libraryId&&c.reference===reference&&text(c.value,64),wiringError);
      const position={};
      for(const view of ['breadboard','schematic','pcb']){
        const xy=c.position?.[view];
        requireThat(Array.isArray(xy)&&xy.length===2&&xy.every(Number.isFinite),wiringError);
        position[view]=xy;
      }
      return {instanceId,libraryId,reference,value:c.value,position};
    });
    const [v,a,b,g]=valuesOf({components});
    requireThat(validInputs([v,a,b])&&g===0,wiringError);
    // Keep an editable copy, omitting original names, identifiers and history.
    const now=new Date().toISOString();
    return {schemaVersion:1,id:'hbu-ee101-'+crypto.randomUUID(),
      metadata:{name:'EE101 • Divider',locale:'en',createdAt:now,updatedAt:now},
      components,nets,breadboard,history:[]};
  }
  const parse={divider,project,meter};
  function match(d){
    if(d.project&&d.divider){
      const values=valuesOf(d.project).slice(0,3);
      requireThat(d.divider.readings.some(r=>same(r.values,values)),
        'This project does not match a recorded supply, R₁ and R₂. Add its trial in Module 2 or choose the matching project.');
    }
    return d;
  }
  function reopen(data){
    requireThat(data?.activity===activity&&text(data.report,3200)&&
      Object.keys(data).sort().join(',')==='activity,divider,meter,project,report',
      'Choose an EE101 portfolio v1 draft.');
    const d=empty();
    for(const k of Object.keys(names))if(data[k]!==null)d[k]=parse[k](data[k]);
    d.report=data.report;
    return match(d);
  }
  function missing(d){
    const items=[];
    for(const r of [2000,4000]){
      if(!d.divider?.readings.some(t=>same(t.values,[5,1000,r])))items.push('5 V divider trial with R₂ = '+r+' Ω');
    }
    if(!d.project||![2000,4000].some(r=>same([5,1000,r],valuesOf(d.project).slice(0,3))))items.push('editable project for either divider trial');
    for(const v of [3.32,3.2]){
      if(!d.meter?.trials.some(t=>t.values[0]===v))items.push(v.toFixed(2)+' V meter trial');
    }
    if(!d.report.trim())items.push('written comparison and limitations');
    return items;
  }
  const show=x=>Number(x.toPrecision(8)).toString();
  function preview(d){
    const [v,a,b]=valuesOf(d.project);
    const lines=['EE101 · Reviewer preview','Practice only. These values are recalculated from inputs. No result or grade has been approved.',
      '', 'Editable project · '+v+' V, R₁ '+a+' Ω, R₂ '+b+' Ω',
      'Open the project copy in AdigunSimulator and compare the lower resistor drop with the matching trial.',
      '', '1. Divider · ideal unloaded DC','I = Vin / (R₁ + R₂). Vout = I × R₂. Source power = Vin × I.'];
    d.divider.readings.forEach(({values,prediction},i)=>{
      const [source,upper,lower]=values,current=source/(upper+lower);
      lines.push('Trial '+(i+1)+(same(values,[v,a,b])?' · matches project':'')+
        ' · '+source+' V, R₁ '+upper+' Ω, R₂ '+lower+' Ω',
        'Predicted '+prediction+' V. Calculated '+show(current*lower)+' V, '+show(current*1000)+' mA, '+show(source*current*1000)+' mW.');
    });
    d.divider.notes.forEach((s,i)=>lines.push(['Interpretation','Model limits','Source'][i]+' · '+(s.trim()||'No note.')));
    lines.push('', '2. Virtual meter · exact reference 10/3 V','Limit = 0.005 × display + 2 × 0.01 V.');
    d.meter.trials.forEach(({values:[reading],prediction},i)=>{
      const counts=Math.round(reading*100),limit=counts*5+2000;
      const lo=(counts*1000-limit)/100000,hi=(counts*1000+limit)/100000;
      lines.push('Trial '+(i+1)+' · '+reading.toFixed(2)+' V. Predicted lower bound '+prediction+' V.',
        'Limit ±'+limit/100000+' V. Interval ['+lo+', '+hi+'] V. Reference '+(lo<=10/3&&10/3<=hi?'inside':'outside')+'.');
    });
    lines.push('Meter note · '+(d.meter.note.trim()||'No note.'),'','3. Learner report',d.report,'',
      'Questions for human review',
      'Can you reproduce both trials and distinguish estimates from simulated readings?',
      'Does the explanation justify the change in output and current using the resistance ratio?',
      'Are the interval conclusions, model limitations, units and sources clear?');
    return lines.join('\n');
  }

  function layout(){
    const slot=(k,filename,lesson,label)=>`<section class="ee-panel">
      <h3>${names[k]}</h3>
      <p><a class="ee-link" href="#/lesson/EE101/${lesson}" target="_blank" rel="noopener">${label} ↗</a></p>
      <label>Choose ${filename}<input id="pf-${k}" type="file" style="display:block;width:100%;min-width:0;box-sizing:border-box" accept="${k==='project'?'.json,.adigun':'.json'}"></label>
      <p id="pf-${k}-info"></p><p id="pf-${k}-error"></p>
      <div class="ee-actions">
        ${records[k]?`<button id="pf-restore-${k}">Download Module ${k==='divider'?2:4} record</button>`:''}
        <button id="pf-remove-${k}">Remove ${names[k].toLowerCase()}</button>
      </div>
      ${records[k]?`<p id="pf-restore-${k}-status" role="status"></p>`:''}
    </section>`;
    return `<div class="pilot" id="ee101-portfolio">
      <a class="ee-link" href="#/course/EE101">← Electrical Foundations</a>
      <h1>Build your EE101 portfolio</h1>
      <p>Collect your simulation evidence for personal review. No files are sent to the University. This page gives no credit or grade. The <a class="ee-link" href="#/assignment/EE101" target="_blank" rel="noopener">independent assignment ↗</a> uses a separate file.</p>
      <section class="ee-panel">
        <h2>Continue a draft</h2>
        <p>Download before leaving or refreshing. Only your downloaded copy survives. Your notes and report are plain text. Leave personal information out.</p>
        <label>Open EE101-portfolio-v1.json<input id="pf-draft" type="file" style="display:block;width:100%;min-width:0;box-sizing:border-box" accept=".json,application/json"></label>
        <p role="status" id="pf-status"></p>
      </section>
      <h2>1. Collect your files</h2>
      <p>Use 5 V and R₁ = 1,000 Ω. Record R₂ = 2,000 Ω and 4,000 Ω in Module 2. Keep the original editable file. This draft makes a project copy with a fresh identifier and no prior project name or history. It keeps the component values, positions and wiring.</p>
      <p id="pf-file-guide">Use the unloaded Module 2 divider project here. For Module 4, import EE101-M4.json and compare both readings with the 2 kΩ trial’s 10/3 V reference, even if your saved project uses 4 kΩ.</p>
      <p id="pf-parallel-guide">Choose Download draft before leaving this page. Reopen EE101-M3-parallel.json in the <a class="ee-link" href="#/lesson/EE101/EE101-M3-L3" target="_blank" rel="noopener noreferrer">optional Module 3 lab ↗</a>. Keep that draft, its loaded Studio project and the regular EE101-M3.json record separate from this portfolio.</p>
      <details class="ee-details"><summary>Continue a lab from this portfolio</summary>
        <p>Download the Module 2 or Module 4 record below. Follow its lab link and choose Open file to restore the trials, predictions and notes. The lab recalculates results. Save any work already in that lab before replacing it.</p>
        <p>For a changed Studio circuit, open the Module 2 record first, then choose Load simulator values. Predict, calculate and add the new reading to evidence. Keep the two original trials and the matching guided project.</p>
        <p>Choose Download file in the lab. Return here and select that updated record to replace the earlier one. Check your report and download a new draft.</p>
      </details>
      ${slot('divider','EE101-M2-practice.json','EE101-M2-L3','Record both divider trials')}
      ${slot('project','a matching divider project','EE101-M2-L3','Calculate either trial and choose Download simulator project')}
      ${slot('meter','EE101-M4.json','EE101-M4-L3','Record the 3.32 V and 3.20 V trials')}
      <section class="ee-panel">
        <h2>2. Write your report</h2>
        <label for="pf-report">Compare your predictions and results. Label any simulator observations separately. Explain how the resistor ratio changes the output and current. Show both meter intervals and compare them with 10/3 V. Explain one limitation and identify your sources.</label>
        <textarea id="pf-report" rows="8" maxlength="3200"></textarea>
        <p>Simulation only. If Studio is unavailable, show your calculation and state which simulator results you could not check.</p>
        <h3>Practise revising your report</h3>
        <p id="pf-revise-help">Once the guided preview is ready, keep a temporary copy of your wording here. Compare it with your edits. This exercise is unscored. Only your current report goes into the download. Changing files or leaving clears the comparison.</p>
        <div class="ee-actions"><button id="pf-revise" aria-describedby="pf-revise-help">Compare with this version</button></div>
        <section id="pf-reflection" hidden aria-labelledby="pf-original-title">
          <h4 id="pf-original-title" tabindex="-1">Earlier wording</h4>
          <p id="pf-original" style="white-space:pre-wrap;overflow-wrap:anywhere"></p>
          <p>Find one claim that needs stronger evidence. Try explaining it before opening a hint.</p>
          <details class="ee-details"><summary>Subject accuracy · Why can voltage rise as current falls?</summary>
            <p>Keep 5 V and R₁ = 1 kΩ fixed. As R₂ rises from 2 to 4 kΩ, total resistance rises from 3 to 5 kΩ. Current falls from about 1.667 to 1.000 mA. The share R₂/(R₁ + R₂) rises from 2/3 to 4/5, so the drop across R₂ rises from 10/3 V to 4 V. Identify the two nodes for that voltage.</p>
          </details>
          <details class="ee-details"><summary>Method and evidence · Which prediction can I check?</summary>
            <p id="pf-trial"></p>
            <p>Compare the two values in volts. If you ran the simulation, label the observation separately. Otherwise state what remains unverified.</p>
          </details>
          <details class="ee-details"><summary>Reasoning and limitations · Does agreement rule out bias?</summary>
            <p>For R₂ = 2 kΩ only, compare the exact 10/3 V reference with both virtual meter intervals. At 3.32 V the bound is ±0.0366 V, giving [3.2834, 3.3566] V. At 3.20 V it is ±0.036 V, giving [3.164, 3.236] V. Only the 3.32 V interval contains the reference. Explain how a consistent offset could still fit inside that limit.</p>
          </details>
          <details class="ee-details"><summary>Communication and attribution · Could another learner reproduce my claim?</summary>
            <p>Replace “the voltage was right” with a sentence naming the trial, quantity, unit and method. Cite your Module 2 record and the Module 4 meter rule. Credit any other sources you used.</p>
          </details>
          <p>Revise the report above. Which change makes your conclusion easier to check?</p>
          <div class="ee-actions"><button id="pf-edit">Edit current report</button><button id="pf-end">Discard comparison</button></div>
        </section>
      </section>
      <section class="ee-panel">
        <h2>3. Check and download</h2>
        <p id="pf-needed" role="status"></p>
        <p>Partial drafts are welcome. The reviewer preview uses the guided cases above. It checks for the files and report, with no automatic marking.</p>
        <div class="ee-actions">
          <button id="pf-save" class="ee-primary">Download draft</button>
          <button id="pf-show">Reviewer preview</button>
          <button id="pf-copy">Download editable project copy</button>
          <button id="pf-clear">Clear this page</button>
        </div>
        <p role="status" id="pf-action"></p>
        <section id="pf-preview" hidden><h3 tabindex="-1" id="pf-heading">Review your evidence</h3>
          <div id="pf-output"></div>
        </section>
      </section>
    </div>`;
  }
  function download(name,data){
    const link=document.createElement('a');
    link.download=name;
    link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  function mount(){
    const root=document.getElementById('ee101-portfolio');
    const el=k=>root.querySelector('#pf-'+k);
    const status=el('status'),action=el('action'),report=el('report');
    let draft=empty(),ticket=0,busy=false;
    const hasWork=()=>!!(draft.divider||draft.project||draft.meter||draft.report);
    function endComparison(){
      el('reflection').hidden=true;
      el('original').textContent='';
      el('trial').textContent='';
      for(const hint of el('reflection').querySelectorAll('details'))hint.open=false;
      el('revise').hidden=false;
    }
    el('revise').onclick=()=>{
      if(busy||missing(draft).length)return;
      const values=valuesOf(draft.project).slice(0,3);
      const index=draft.divider.readings.findIndex(r=>same(r.values,values));
      const [v,upper,lower]=values;
      el('trial').textContent='Trial '+(index+1)+' matches your project with R₂ = '+lower+
        ' Ω. You predicted '+draft.divider.readings[index].prediction+
        ' V. The ideal calculation gives '+show(v*lower/(upper+lower))+' V across R₂.';
      el('original').textContent=draft.report;
      el('revise').hidden=true;
      el('reflection').hidden=false;
      el('original-title').focus();
    };
    el('edit').onclick=()=>report.focus();
    el('end').onclick=()=>{
      endComparison();
      (el('revise').disabled?report:el('revise')).focus();
    };
    function hidePreview(){
      el('preview').hidden=true;
      el('output').replaceChildren();
    }
    function refresh(){
      hidePreview();
      const needed=missing(draft);
      el('needed').textContent=needed.length?'For the guided preview, add '+needed.join(' · ')+'.':'Ready for a personal review.';
      el('show').disabled=busy||needed.length>0;
      el('revise').disabled=el('show').disabled;
      el('save').disabled=busy||!hasWork();
      el('copy').disabled=busy||!draft.project;
      el('clear').disabled=!busy&&!hasWork();
      for(const k of Object.keys(records)){
        el('restore-'+k).disabled=busy||!draft[k];
        el('restore-'+k+'-status').textContent='';
      }
      for(const k of Object.keys(names))el('remove-'+k).disabled=!draft[k];
      const {divider,project,meter}=draft;
      el('divider-info').textContent=divider?divider.readings.length+(divider.readings.length===1?' divider trial loaded.':' divider trials loaded.'):'No divider trials loaded.';
      el('meter-info').textContent=meter?meter.trials.length+(meter.trials.length===1?' meter trial loaded.':' meter trials loaded.'):'No meter trials loaded.';
      if(project){
        const [v,a,b]=valuesOf(project);
        el('project-info').textContent=v+' V · R₁ '+a+' Ω · R₂ '+b+' Ω';
      }else el('project-info').textContent='No project loaded.';
    }
    function set(next,message){
      ticket++;
      busy=false;
      endComparison();
      draft=next;
      report.value=draft.report;
      status.textContent=message;
      for(const k of Object.keys(names))el(k+'-error').textContent='';
      action.textContent='';
      refresh();
    }
    for(const k of Object.keys(limits)){
      const picker=el(k);
      picker.onchange=async()=>{
        const file=picker.files[0];picker.value='';
        if(!file)return;
        const id=++ticket;
        const current=()=>id===ticket&&root.isConnected;
        busy=true;
        for(const slot of Object.keys(names))el(slot+'-error').textContent='';
        refresh();
        status.textContent='Checking this file on your device…';
        action.textContent='';
        try{
          const extension=k==='project'?/\.(json|adigun)$/i:/\.json$/i;
          requireThat(extension.test(file.name)&&file.size<=limits[k],
            'Choose a matching file up to '+limits[k]/1024+' KB.');
          const raw=await file.text();
          if(!current())return;
          let data;
          try{data=JSON.parse(raw)}catch{throw Error('Choose a valid JSON file.')}
          const next=k==='draft'?reopen(data):match({...draft,[k]:parse[k](data)});
          const replacing=k==='draft'?hasWork():!!draft[k];
          if(replacing&&!window.confirm(k==='draft'?'Replace all work on this page with the selected draft?':'Replace the current '+names[k].toLowerCase()+'?')){
            status.textContent='Cancelled. Existing work is unchanged.';
            return;
          }
          set(next,k==='draft'?'Draft opened on this device.':names[k]+' loaded on this device.');
        }catch(error){
          if(current()){
            status.textContent=(error?.constructor===Error?error.message:'Could not read the file.')+' Existing work is unchanged.';
            if(k!=='draft')el(k+'-error').textContent=status.textContent;
          }
        }finally{
          if(current()){busy=false;refresh()}
        }
      };
    }
    for(const k of Object.keys(names))el('remove-'+k).onclick=()=>{
      if(window.confirm('Remove '+names[k].toLowerCase()+' from this draft?'))set({...draft,[k]:null},names[k]+' removed.');
    };
    report.oninput=()=>{
      if(busy)status.textContent='File opening cancelled because the report changed.';
      busy=false;ticket++;
      draft.report=report.value;
      action.textContent='';
      refresh();
    };
    el('clear').onclick=()=>{
      if(window.confirm('Clear this page? Downloaded files remain on your device.')){
        set(empty(),'Page cleared.');
        el('draft').focus();
      }
    };
    for(const [k,name] of Object.entries(records)){
      el('restore-'+k).onclick=()=>{
        if(busy||!draft[k])return;
        download(name,draft[k]);
        el('restore-'+k+'-status').textContent='Download requested. Choose Open file in the lab and select '+name+'.';
      };
    }
    el('save').onclick=()=>{
      download(activity+'.json',draft);
      action.textContent='Download requested. Check your device for '+activity+'.json.';
    };
    el('copy').onclick=()=>{
      download('EE101-divider-copy.adigun.json',draft.project);
      action.textContent='Download requested. Use Load simulator values in the Module 2 lab or Open in AdigunSimulator.';
    };
    el('show').onclick=()=>{
      if(busy||missing(draft).length)return;
      const out=el('output');
      out.replaceChildren();
      for(const line of preview(draft).split('\n')){
        if(!line)continue;
        const p=document.createElement('p');
        p.textContent=line;
        out.append(p);
      }
      el('preview').hidden=false;
      el('heading').focus();
    };
    refresh();
  }
  function fromRecords(divider,meter){
    return reopen({...empty(),divider,meter});
  }
  window.EE101Portfolio={layout,mount,fromRecords};
})();
