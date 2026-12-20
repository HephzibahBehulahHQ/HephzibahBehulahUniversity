// Practice only. Nothing here signs in a learner or sends a record to a service.
(() => {
  'use strict';
  const moduleId = 'EE101-M2';
  const fileVersion = 'hbu.ee101.m2.practice/1';
  const steps = ['Explanation', 'Worked case', 'Guided lab', 'Evidence'];
  const titles = ['Why isn’t the output 2.5 V?', 'Where does the power go?',
    'Can you predict the next reading?', 'Make your reasoning visible'];
  const url = i => '#/lesson/EE101/' + moduleId + '-L' + (i + 1);
  const channel = 'https://www.youtube.com/@HephzibahBehulahUniversityHQ';
  const simulator = 'https://adigunsimulator.hephzibahbehulah.com/#studio';
  const defaults = [5,1000,2000];
  const ranges = [[0,24],[1,1e6],[1,1e6]];
  const questions = [
    'How did the resistance ratio affect the output? Use two readings and include units.',
    'Which assumption matters here? Explain what a load across R₂ would change.',
    'Which calculation, simulator project or other source supports your explanation?'
  ];
  const byId = id => document.getElementById(id);
  const blank = () => ({ readings: [], notes: ['', '', ''] });
  let draft = blank();
  let inputs = defaults.slice();
  let pending = null;

  function valid(values) {
    return Array.isArray(values) && values.length === 3 && values.every((v,i) =>
      Number.isFinite(v) && v >= ranges[i][0] && v <= ranges[i][1]);
  }

  const display = value => value !== 0 && Math.abs(value)<0.001 ? Number(value.toPrecision(5)).toString() : value.toFixed(4);

  function solve([vin, r1, r2]) {
    const current = vin / (r1 + r2);
    return { volts: current * r2, mA: current * 1000, mW: vin * current * 1000 };
  }

  // Reject malformed drafts before replacing anything. Recompute all derived results.
  function readFile(text) {
    const obj = JSON.parse(text);
    if (obj?.format !== fileVersion || obj.module !== moduleId || !Array.isArray(obj.readings) || obj.readings.length > 12 ||
        !Array.isArray(obj.notes) || obj.notes.length !== 3 ||
        !obj.notes.every(s => typeof s === 'string' && s.length <= 1200)) throw Error('Invalid draft');
    const readings = obj.readings.map(row => {
      if (!valid(row?.values) || !Number.isFinite(row.prediction) ||
          row.prediction < 0 || row.prediction > 24) throw Error('Invalid reading');
      return { values: row.values, prediction: row.prediction };
    });
    return { readings, notes: obj.notes };
  }

  function download() {
    const record = {
      format: fileVersion, module: moduleId, kind: 'Practice only · ideal unloaded DC divider',
      units: ['Vin (V)', 'R1 (ohm)', 'R2 (ohm)'], predictionUnit: 'V',
      readings: draft.readings.map(row => ({ ...row, result: solve(row.values) })),
      questions, notes: draft.notes
    };
    const blob = new Blob([JSON.stringify(record,null,2)], {type:'application/json'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'EE101-M2-practice.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }

  function intro() {
    return `<div class="ee-intro">
      <video id="ee-film" controls playsinline preload="metadata" poster="assets/divider.png?v=6"
             aria-label="Why not 2.5 volts? Silent animated explanation">
        <source src="films/divider.mp4" type="video/mp4">
        <track kind="captions" label="English" srclang="en" src="films/divider.vtt">
        <a href="films/divider.mp4">Open the MP4</a>
      </video>
      <div>
        <div class="eyebrow">01 / WATCH · 2 MIN 08 SEC · SILENT</div>
        <h2>One path, two voltage drops</h2>
        <p>Two resistors share a 5 V supply. The same current passes through both. The larger resistance takes the larger share of the voltage.</p>
        <p>Read the output from the junction to ground, across the lower resistor R₂. With no load attached, its share is R₂ divided by the total resistance.</p>
        <div class="ee-formula">Vout = Vin × R₂ / (R₁ + R₂)</div>
        <p>Here, 2 kΩ out of 3 kΩ gives two thirds of 5 V, or <strong>3.33 V</strong>. Equal resistors would split it evenly.</p>
        <a class="ee-link" href="https://www.youtube.com/watch?v=-bDupEVb2YE" target="_blank" rel="noopener noreferrer">Watch this lesson on YouTube ↗</a><br><a class="ee-link" href="${channel}" target="_blank" rel="noopener noreferrer">Visit Hephzibah Behulah University on YouTube ↗</a>
      </div>
    </div>
    <a class="ee-link" href="https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel" target="_blank" rel="noopener noreferrer">OpenStax · Series resistance and voltage drops ↗</a><details class="ee-details"><summary>Read the timed transcript</summary>
      ${transcript.map(([time,text])=>`<p><b>${clockLabel(time)}</b> ${text}</p>`).join('')}
    </details>`;
  }

  const transcript = window.stories.find(e=>e.key==='divider').scenes.map(([title,text],i)=>[i*8,text]);

  function workedCase() {
    return `<div class="ee-panel">
      <div class="eyebrow">02 / WORKED CASE · 5 V SOURCE</div>
      <h2>Account for every milliwatt</h2>
      <p>Add the two resistances first. The circuit has one path, so I = 5 V / (1,000 Ω + 2,000 Ω) = 1/600 A. Keep this fraction until you round your answer.</p>
      <div class="ee-bars">
        <div><strong>R₁ · 1 kΩ</strong><span>1.667 V · 2.778 mW</span></div>
        <meter min="0" max="3" value="1" aria-label="R1 carries one third of the power"></meter>
        <div><strong>R₂ · 2 kΩ</strong><span>3.333 V · 5.556 mW</span></div>
        <meter min="0" max="3" value="2" aria-label="R2 carries two thirds of the power"></meter>
      </div>
      <p>Use P = I²R for each resistor. Doubling the resistance doubles the power here because both resistors carry the same current. The source supplies 5 V × 1/600 A ≈ 8.333 mW. Rounding each row separately accounts for the 0.001 mW difference.</p>
      <details class="ee-details"><summary>What changes with a 2 kΩ load?</summary>
        <p>Put another 2 kΩ in parallel with R₂. Their combined resistance is 1 kΩ. The upper and lower sections now match, so Vout becomes 2.5 V. Current splits at the junction. The unloaded calculation no longer applies to R₂ alone.</p>
      </details>
      <a class="ee-link" href="${url(2)}">Predict the next reading →</a>
    </div>`;
  }

  function project([v,r1,r2]){
    const now=new Date().toISOString();
    const part=(instanceId,libraryId,reference,value,x,y)=>({
      instanceId,libraryId,reference,value,
      position:{breadboard:[x,y],schematic:[x,y],pcb:[x,y]}
    });
    return {
      schemaVersion:1,id:'hbu-ee101-'+crypto.randomUUID(),
      metadata:{name:'EE101 • Divider',locale:'en',createdAt:now,updatedAt:now},
      components:[
        part('source-1','power.dc-source','V1',v+' V',85,145),
        part('resistor-top-1','passive.resistor','R1',r1+' Ω',235,100),
        part('resistor-bottom-1','passive.resistor','R2',r2+' Ω',405,175),
        part('ground-1','ground.signal','GND','0 V',555,220)
      ],
      nets:[
        {id:'VCC',endpoints:['source-1:+','resistor-top-1:1']},
        {id:'VOUT',endpoints:['resistor-top-1:2','resistor-bottom-1:1']},
        {id:'GND',endpoints:['resistor-bottom-1:2','source-1:-','ground-1:0']}
      ],history:[],
      breadboard:{model:'busboard-bb400',pinHoles:{
        'source-1:+':'TP2','source-1:-':'BM2','resistor-top-1:1':'B6',
        'resistor-top-1:2':'B11','resistor-bottom-1:1':'D11',
        'resistor-bottom-1:2':'D16','ground-1:0':'BM10'
      },jumpers:[{from:'TP3',to:'A6'},{from:'C16',to:'BM16'}]}
    };
  }

  function readProject(data){
    const sample=project(defaults);
    const list=arr=>JSON.stringify([...arr].sort());
    const nets=p=>list(p.nets.map(n=>list(n.endpoints)));
    const wiring=b=>JSON.stringify([b.model,list(Object.entries(b.pinHoles).map(x=>JSON.stringify(x))),
      list(b.jumpers.map(j=>list([j.from,j.to])))]);
    if(data?.schemaVersion!==1 || data.components.length!==4 ||
       nets(data)!==nets(sample) || wiring(data.breadboard)!==wiring(sample.breadboard))throw Error();
    const parts=sample.components.map(p=>{
      const part=data.components.find(c=>c.instanceId===p.instanceId);
      if(part?.libraryId!==p.libraryId || typeof part.value!=='string')throw Error();
      return part.value.trim();
    });
    function parse(value,volt){
      const match=/^(\d+(?:\.\d+)?|\.\d+)\s*(V|[kM]?(?:Ω|ohms?))$/i.exec(value);
      if(!match || volt!==(match[2].toUpperCase()==='V') || match[2][0]==='m')throw Error();
      return Number(match[1])*(match[2][0]==='M'?1e6:match[2][0].toLowerCase()==='k'?1000:1);
    }
    const values=[parse(parts[0],true),parse(parts[1],false),parse(parts[2],false)];
    if(!valid(values)||parse(parts[3],true)!==0)throw Error();
    return values;
  }

  function bench(guided) {
    return `<section class="ee-panel ee-bench">
      <div class="eyebrow">UNLOADED DIVIDER / IDEAL DC MODEL</div>
      <h2>${guided ? 'Predict, calculate, compare' : 'Change one resistance'}</h2>
      <p>${guided ? 'Record two trials. Start with 5 V, 1,000 Ω and 2,000 Ω. Next, change only R₂ to 4,000 Ω. Estimate the output before each calculation.' : 'With Vin and R₁ fixed, double R₂ to 4,000 Ω. Compare the output with your first result.'}</p>
      <form id="bench-form" novalidate>
        <div class="ee-inputs">${['Vin (V)','R₁ (Ω)','R₂ (Ω)'].map((label,i)=>
          `<label>${label}<input required type="number" step="any" min="${ranges[i][0]}" max="${ranges[i][1]}" id="${['vin','r1','r2'][i]}" value="${inputs[i]}"></label>`).join('')}</div>
        <small>0–24 V · 1–1,000,000 Ω per resistor. Simulation only.</small>
        ${guided ? '<label>Your prediction (V)<input id="prediction" type="number" min="0" max="24" step="any" required></label>':''}
        <div class="ee-actions"><button class="ee-primary" id="calculate">Calculate</button>
          <button type="button" id="ee-reset">Reset inputs</button></div>
      </form>
      <output id="calculated" aria-live="polite"></output>
      <div id="ee-share" hidden>
        <div class="ee-scale"><span></span></div>
        <div class="ee-legend"><span></span><span></span></div>
      </div>
      ${guided ? '<button id="capture" disabled>Add reading to evidence</button><p id="capture-status" role="status"></p>' : ''}
      <h3>Take your circuit into AdigunSimulator</h3><a class="ee-link" href="#/workshop/EE101">First time? Follow the AdigunSimulator workshop →</a>
      <ol><li>Calculate${guided?', choose Add reading to evidence':''}, then download your editable divider. The file contains circuit values and wiring only.</li>
      <li>In <a class="ee-link" href="${simulator}" target="_blank" rel="noopener noreferrer">AdigunSimulator ↗</a>, choose Open, select the project and run the calculation. Compare the lower resistor drop with Vout.</li>
      <li>Change R₂ in Properties. Run again, then choose File → Save as file. Return here and load the saved project to compare values.</li></ol>
      <div class="ee-actions"><button id="native-save" disabled>Download simulator project</button>
      <label class="ee-import">Load simulator values<input id="native-file" type="file" accept=".json,.adigun"></label></div>
      <p id="native-status" role="status">Use this divider’s original wiring. Loading replaces the bench inputs and clears your prediction. Recorded trials stay in place.</p>
      ${guided ? `<div id="import-choice" hidden>
        <div class="ee-actions" role="group" aria-labelledby="native-status">
          <button type="button" id="keep-and-load">Add reading and load</button>
          <button type="button" id="skip-and-load">Load without adding</button>
          <button type="button" id="cancel-load">Cancel</button>
        </div></div>` : ''}
    </section>`;
  }

  function quiz() {
    return `<fieldset class="ee-panel quiz"><legend>Check your reasoning</legend>
      <p>What happens to the output if you double R₂ with R₁ fixed, a positive input voltage and no load?</p>
      <label><input type="radio" name="answer" value="a"> It halves.</label>
      <label><input type="radio" name="answer" value="b"> It rises toward the input voltage.</label>
      <label><input type="radio" name="answer" value="c"> It exceeds the input voltage.</label>
      <button id="check-answer">Check explanation</button><p id="feedback" aria-live="polite"></p>
    </fieldset>`;
  }

  function log() {
    return `<div class="ee-panel"><h2>Practice readings</h2>
      <div id="readings"></div>
    </div>`;
  }

  function evidence() {
    return log() + `<div class="ee-panel">
      <h2>Explain your results</h2>
      ${questions.map((q,i)=>`<label>${q}<textarea id="note-${i}" maxlength="1200" rows="3"></textarea></label>`).join('')}
      <h3>Review before you export</h3>
      <ul id="checklist"></ul>
      <small>Practice checklist only. A reviewer would examine accuracy, method, limitations and attribution. No grade or credit is issued.</small>
    </div>`;
  }

  function files() {
    return `<section class="ee-panel">
      <h2>Keep your practice record</h2>
      <p>Your work stays in this tab while you move between lessons. Reloading or closing clears it. Download a JSON file to continue later. It contains readings and notes in plain text. Leave personal information out.</p>
      <div class="ee-actions">
        <button id="ee-download">Download file</button>
        <label class="ee-import">Open file<input id="ee-file" type="file" accept=".json,application/json"></label>
        <button id="ee-clear">Clear unsaved work</button>
      </div>
      <p id="file-status" role="status"></p>
    </section>`;
  }

  function layout(i) {
    const content = [
      () => intro() + bench(false) + quiz(),
      workedCase,
      () => bench(true) + log(),
      evidence
    ];
    return `<div class="pilot">
      <div class="ee-tabs" role="group" aria-label="Module 2 lessons">
        ${steps.map((s,k)=>`<a href="${url(k)}" ${i===k?'aria-current="step"':''}>0${k+1} · ${s}</a>`).join('')}
      </div>
      <div class="eyebrow">EE101 / MODULE 02</div>
      <h1>${titles[i]}</h1>
      ${content[i]()}
      ${i>1?files():''}
      <div class="ee-actions ee-next">
        <a href="${i===0?'#/module/EE101/EE101-M2':url(i-1)}">← ${i===0?'Module':steps[i-1]}</a>
        <a class="cta" href="${i===3?'#/assessment/EE101/EE101-M2':url(i+1)}">${i===3?'Module assessment':steps[i+1]} →</a>
      </div>
    </div>`;
  }

  const comparison = row => row.values[0]===5 && row.values[1]===1000;
  function refreshLog() {
    const readings = byId('readings');
    if (!readings) return;
    readings.replaceChildren();
    if (!draft.readings.length) readings.textContent = 'No readings yet. Add a prediction and a calculated reading in Guided lab.';
    draft.readings.forEach((row,i) => {
      const [v,a,b] = row.values;
      const result = solve(row.values);
      const item = document.createElement('div');
      item.className = 'ee-reading';
      const text = document.createElement('span');
      text.textContent = `Trial ${i+1} · ${v} V · R₁ ${a} Ω · R₂ ${b} Ω\nPredicted ${row.prediction} V · Calculated ${display(result.volts)} V · ${display(result.mA)} mA · ${display(result.mW)} mW total`;
      const remove = document.createElement('button');
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label','Remove trial ' + (i+1));
      remove.onclick = () => {
        draft.readings.splice(i,1);
        refreshLog();
        byId('file-status').textContent = 'Trial removed from this record.';
      };
      item.append(text,remove);
      readings.append(item);
    });
    refreshChecklist();
  }

  function refreshChecklist() {
    const list = byId('checklist');
    if (!list) return;
    const checks = [
      ['5 V with 1 kΩ and 2 kΩ',draft.readings.some(r=>comparison(r)&&r.values[2]===2000)],
      ['5 V with 1 kΩ and 4 kΩ',draft.readings.some(r=>comparison(r)&&r.values[2]===4000)],
      ...['Interpretation','Model limitations','Sources or project reference'].map((q,i)=>[q,draft.notes[i].trim().length>0])
    ];
    list.replaceChildren(...checks.map(([name,ready])=>{
      const li=document.createElement('li');
      li.textContent = (ready?'Included · ':'Missing · ') + name;
      return li;
    }));
  }

  function wireFiles() {
    if (!byId('ee-file')) return;
    const status = byId('file-status');
    function restore() {
      draft.notes.forEach((text,i)=>{
        const field=byId('note-'+i);
        if (!field) return;
        field.value=text;
        field.oninput=()=>{
          draft.notes[i]=field.value;
          status.textContent='';
          refreshChecklist();
        };
      });
      refreshLog();
      if (byId('ee-reset')) byId('ee-reset').click();
    }
    restore();
    function canReplace() {
      return !(draft.readings.length || draft.notes.some(Boolean)) ||
        window.confirm('Replace this tab’s readings and notes? Download a copy first to keep them.');
    }
    byId('ee-clear').onclick=()=>{
      if (!canReplace()) return;
      draft=blank();
      restore();
      status.textContent='Tab record cleared. Previously downloaded files are unchanged.';
    };
    byId('ee-download').onclick=()=>{
      download();
      status.textContent='Download requested. Check your downloads for EE101-M2-practice.json.';
    };
    byId('ee-file').onchange=async e=>{
      const file=e.target.files[0];
      if (!file) return;
      e.target.value='';
      try {
        if (file.size>65536) throw Error('Oversized');
        const next=readFile(await file.text());
        if (!status.isConnected || !canReplace()) return;
        draft=next;
        restore();
        status.textContent='Practice file opened. Results recalculated from inputs.';
      } catch {
        status.textContent='Could not open this file. Select an EE101 module 2 practice JSON file under 64 KB. Your work is unchanged.';
      }
    };
  }

  function wireBench(guided) {
    const form=byId('bench-form');
    if (!form) return;
    const fields=['vin','r1','r2'].map(byId);
    const output=byId('calculated');
    const share=byId('ee-share');
    const prediction=byId('prediction');
    const native=byId('native-save');
    const status=byId('native-status');
    native.onclick=()=>{
      const file=project(inputs);
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)],{type:'application/json'}));
      link.download='EE101-divider.adigun.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      status.textContent='Download requested. Open EE101-divider.adigun.json in AdigunSimulator.';
    };
    const choice=byId('import-choice');
    let staged=null,request=0;
    function closeChoice(){
      request++;
      staged=null;
      if(choice)choice.hidden=true;
    }
    function loadValues(values){
      inputs=values;
      fields.forEach((f,i)=>{f.value=values[i]});
      if(guided)prediction.value='';
      invalidate();
      status.textContent='Loaded '+values[0]+' V, '+values[1]+' Ω and '+values[2]+' Ω. '+(guided?'Enter a new prediction and calculate.':'Calculate to compare the new output.');
    }
    if(guided){
      byId('keep-and-load').onclick=()=>{
        if(!staged||!pending)return;
        if(!capture()){
          status.textContent='The record has 12 readings. Remove one before adding this reading, or cancel the import.';
          return;
        }
        loadValues(staged);
        status.textContent='Trial '+draft.readings.length+' added to your tab record. '+status.textContent;
        prediction.focus();
      };
      byId('skip-and-load').onclick=()=>{
        if(!staged)return;
        loadValues(staged);
        prediction.focus();
      };
      byId('cancel-load').onclick=()=>{
        closeChoice();
        status.textContent='Import cancelled. Inputs and evidence are unchanged.';
        byId('native-file').focus();
      };
    }
    byId('native-file').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';if(!file)return;
      closeChoice();
      const id=request;
      try{
        if(file.size>1048576)throw Error();
        const values=readProject(JSON.parse(await file.text()));
        if(!form.isConnected||id!==request)return;
        if(guided&&pending){
          staged=values;
          status.textContent='Your calculated reading has not been added to evidence. Keep it before loading '+values[0]+' V, '+values[1]+' Ω and '+values[2]+' Ω?';
          choice.hidden=false;
          byId('keep-and-load').focus();
          return;
        }
        loadValues(values);
      }catch{
        if(form.isConnected&&id===request)status.textContent='Choose an EE101 divider with original wiring and valid values, up to 1 MB. Inputs unchanged.';
      }
    };
    function invalidate() {
      closeChoice();
      native.disabled=true;
      status.textContent='';
      pending=null;
      output.textContent='';
      share.hidden=true;
      if (guided) {
        byId('capture').disabled=true;
        byId('capture-status').textContent='';
      }
    }
    function calculate() {
      invalidate();
      const values=fields.map(f=>f.valueAsNumber);
      if (!valid(values)) {
        output.textContent='Enter 0–24 V and two resistances from 1 to 1,000,000 Ω.';
        return;
      }
      if (guided && !prediction.checkValidity()) {
        output.textContent='Enter your prediction from 0 to 24 V first.';
        return;
      }
      inputs=values;
      native.disabled=values.some(x=>/e/i.test(String(x)));
      if(native.disabled)status.textContent='Use ordinary decimal values for simulator export.';
      const [v,a,b]=values;
      const result=solve(values);
      output.textContent=`Vout = ${display(result.volts)} V · I = ${display(result.mA)} mA · Total power = ${display(result.mW)} mW`;
      if (v>0) {
        share.hidden=false;
        share.querySelector('.ee-scale span').style.width=(100*a/(a+b))+'%';
        const labels=share.querySelectorAll('.ee-legend span');
        labels[0].textContent='R₁ drop · '+display((v-result.volts))+' V';
        labels[1].textContent='R₂ drop · '+display(result.volts)+' V';
      }
      if (guided) {
        pending={values,prediction:prediction.valueAsNumber};
        const delta=pending.prediction-result.volts;
        byId('capture-status').textContent=Math.abs(delta)<.005
          ? 'Your prediction agrees within 0.005 V.'
          : 'Your estimate was '+Math.abs(delta).toFixed(3)+' V too '+(delta>0?'high. ':'low. ')+'Check the fraction R₂ / (R₁ + R₂).';
        byId('capture').disabled=false;
      }
    }
    form.oninput=invalidate;
    form.onsubmit=e=>{e.preventDefault();calculate();};
    byId('ee-reset').onclick=()=>{
      inputs=defaults.slice();
      fields.forEach((f,i)=>{f.value=inputs[i];});
      if (guided) { prediction.value='';invalidate(); }
      else calculate();
    };
    if (!guided) calculate();
    else byId('capture').onclick=()=>{
      if(capture()&&staged){
        closeChoice();
        status.textContent='Reading added. Choose the simulator file again to load its values.';
      }
    };
    function capture(){
      if (!pending) return false;
      if (draft.readings.length>=12) {
        byId('capture-status').textContent='12 readings reached. Download a copy before removing a trial.';
        return false;
      }
      draft.readings.push(pending);
      pending=null;
      byId('capture').disabled=true;
      refreshLog();
      byId('capture-status').textContent='Trial '+draft.readings.length+' added to your tab record.';
      return true;
    }
  }

  function mount(i) {
    pending=null;
    wireBench(i===2);
    wireFiles();
    if (i===0) {
      byId('check-answer').onclick=()=>{
        const answer=document.querySelector('input[name=answer]:checked')?.value;
        byId('feedback').textContent=({
          a:'Try again. The lower resistor takes a larger share, even though the total current falls.',
          b:'Correct. The fraction R₂ / (R₁ + R₂) increases toward 1, so Vout rises toward Vin.',
          c:'Check the ratio. R₁ is positive, so R₂ divided by the total must stay below 1.'
        })[answer] || 'Choose an answer first.';
      };
      document.querySelectorAll('input[name=answer]').forEach(x=>{x.onchange=()=>{byId('feedback').textContent='';};});
    }
  }

  window.EE101 = { layout, mount };
})();
