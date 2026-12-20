window.EE101Parallel = (() => {
  'use strict';
  const format='hbu.ee101.m3.parallel/1';
  const studio='https://adigunsimulator.hephzibahbehulah.com/#studio';
  const fields=[
    ['A · Total current (mA)',10/3,'The lower pair is 0.5 kΩ. Divide 5 V by 1.5 kΩ.'],
    ['A · Junction voltage (V)',5/3,'Multiply the total current in mA by 0.5 kΩ.'],
    ['B · Total current (mA)',3,'The lower pair is 2/3 kΩ. Include R1 before dividing.'],
    ['B · Junction voltage (V)',2,'Subtract the drop across R1 from 5 V.'],
    ['B · R2 current (mA)',2,'Divide the junction voltage by 1 kΩ.'],
    ['B · R3 current (mA)',1,'Use the same junction voltage across 2 kΩ.']
  ];
  function layout(){
    return `<section class="read" id="parallel-lab" aria-labelledby="parallel-heading">
      <h2 id="parallel-heading">Optional lab · Can less current give more output voltage?</h2>
      <p>In this ideal DC simulation a 5 V source feeds R1 (1 kΩ). From its far end, the junction, R2 (1 kΩ) and R3 both return to 0 V. Only R2 and R3 are in parallel. Use the screen or the written method. No physical wiring is needed.</p>
      <section class="ee-panel" aria-labelledby="parallel-direction-title">
        <h3 id="parallel-direction-title">Before calculating · Which way will the readings move?</h3>
        <p>Optional, ungraded practice. These choices stay outside your lab draft. Start with R3 disconnected. Two equal 1 kΩ resistors split 5 V equally, so the junction is at 2.5 V and the source supplies 2.5 mA.</p>
        <p>First add R3 (1 kΩ) across R2. Then keep the branch connected and increase R3 to 2 kΩ. Compare each step with the circuit immediately before it. Keep the 5 V source, R1 and R2 fixed.</p>
        ${['1 · Add R3','2 · Increase R3'].map((step,i)=>`<div class="ee-inputs">
          ${['source current','junction voltage'].map((quantity,j)=>`<label>${step} · ${quantity}
            <select id="parallel-direction-${2*i+j}">
              <option value="">Choose a change</option><option value="up">Rises</option>
              <option value="down">Falls</option><option value="same">Stays the same</option>
            </select></label>`).join('')}
        </div>`).join('')}
        <button type="button" class="ee-primary" id="parallel-direction-check">Check my predictions</button>
        <p id="parallel-direction-feedback" role="status"></p>
      </section>
      <h3>Record the two trials</h3>
      <p>Trial A uses R3 = 1 kΩ. In B change only R3 to 2 kΩ. Predict how the total current and junction voltage will change.</p>
      <label for="parallel-note">Prediction and explanation · Keep your first idea and add what you learned. Check that the branch currents add up.</label>
      <textarea id="parallel-note" rows="3" maxlength="900" style="width:100%;box-sizing:border-box"></textarea>
      <details class="ee-details"><summary>Calculate both trials without Studio</summary>
        <p>Use kΩ, V and mA. Find the lower resistance by dividing the product of R2 and R3 by their sum. Add R1 to get total resistance. Divide 5 by the total to find the source current.</p>
        <p>Multiply that current by the lower resistance to get the junction voltage. Divide this voltage by each branch resistance for its current. Check that the voltage across R1 plus the junction voltage is 5 V.</p>
      </details>
      <details class="ee-details"><summary>Try the same circuit in AdigunSimulator</summary>
        <ol><li>Save any existing work first. Open <a class="ee-link" href="${studio}" target="_blank" rel="noopener noreferrer">AdigunSimulator Studio ↗</a>. Choose Example, then 5 V parallel resistor load and Load selected example.</li>
        <li>Choose Run calculation. In Simulation Output multiply Source Current A by 1,000 for mA. Calculate the junction voltage yourself.</li>
        <li>For B, select R3. In Properties change Value to 2 kΩ, press Tab and run again. Record the current and derive both branch readings.</li>
        <li>Use File → Save as file… and choose the device download. Save to selected destination. In a fresh Studio workspace use Open to reopen the project and run it again. Did the current match?</li></ol>
        <label class="ee-import">Check the saved B circuit here<input id="parallel-project" type="file" accept=".json"></label>
        <p role="status" id="parallel-model"></p>
        <p>This checks the example’s component values, nets and board connections. It cannot prove a simulation ran. Keep the editable project separately.</p>
      </details>
      <h3>Compare your results</h3>
      <p>Use at least three decimal places for recurring values. Convert any readings in amps to milliamps first.</p>
      <div class="ee-inputs">${fields.map(([label],i)=>`<label>${label}<input id="parallel-${i}" inputmode="decimal" maxlength="16" autocomplete="off"></label>`).join('')}</div>
      <button type="button" class="ee-primary" id="parallel-check">Check both trials</button>
      <p id="parallel-result" role="status"></p>
      <h3>Keep your own record</h3>
      <label for="parallel-method">Source of your readings</label>
      <select id="parallel-method"><option value="paper">Hand calculations</option><option value="studio">Studio and calculations</option></select>
      <p>Leave out personal details. Download before leaving. This ungraded draft includes the circuit description, units, entries, method and notes. Reopen it here to revise it. Nothing is submitted.</p>
      <div class="ee-actions"><button type="button" id="parallel-save">Download parallel lab draft</button>
      <label class="ee-import">Preview a parallel lab draft<input id="parallel-file" type="file" accept=".json"></label></div>
      <p id="parallel-status" role="status"></p>
      <div id="parallel-choice" hidden><button type="button" id="parallel-open">Replace my entries</button>
      <button type="button" id="parallel-cancel">Keep my entries</button></div>
    </section>`;
  }

  // This is a fixed example. Never send these five parts through the M2 importer.
  function matchesB(p){
    const same=(a,b)=>Array.isArray(a)&&JSON.stringify([...a].sort())===JSON.stringify([...b].sort());
    const parts=[
      ['source-1','power.dc-source','V1','5 V'],
      ['resistor-top-1','passive.resistor','R1','1 kΩ'],
      ['resistor-bottom-1','passive.resistor','R2','1 kΩ'],
      ['resistor-branch-1','passive.resistor','R3','2 kΩ'],
      ['ground-1','ground.signal','GND','0 V']
    ];
    const nets=[
      ['source-1:+','resistor-top-1:1'],
      ['resistor-top-1:2','resistor-bottom-1:1','resistor-branch-1:1'],
      ['resistor-bottom-1:2','resistor-branch-1:2','source-1:-','ground-1:0']
    ];
    const holes={'source-1:+':'TP2','source-1:-':'BM2','resistor-top-1:1':'A6',
      'resistor-top-1:2':'A10','resistor-bottom-1:1':'C10','resistor-bottom-1:2':'C14',
      'resistor-branch-1:1':'E10','resistor-branch-1:2':'E14'};
    const b=p.breadboard;
    return p.schemaVersion===1 && Array.isArray(p.components) && p.components.length===5 &&
      parts.every(([id,type,ref,value])=>p.components.some(c=>c.instanceId===id &&
        c.libraryId===type && c.reference===ref && c.value===value)) &&
      Array.isArray(p.nets) && p.nets.length===3 &&
      nets.every(n=>p.nets.some(x=>same(x.endpoints,n))) &&
      b.model==='busboard-bb400' && Object.keys(b.pinHoles).length===8 &&
      Object.entries(holes).every(([pin,hole])=>b.pinHoles[pin]===hole) &&
      Array.isArray(b.jumpers) && b.jumpers.length===2 &&
      [['TP3','B6'],['D14','BM14']].every(pair=>b.jumpers.some(j=>same([j.from,j.to],pair)));
  }
  function mount(){
    const el=id=>document.getElementById('parallel-'+id);
    const predictions=[0,1,2,3].map(i=>el('direction-'+i));
    const feedback=el('direction-feedback');
    for(const choice of predictions)choice.onchange=()=>{feedback.textContent=''};
    el('direction-check').onclick=()=>{
      const missing=predictions.find(choice=>!choice.value);
      if(missing){
        feedback.textContent='Choose a direction for both quantities at each step.';
        missing.focus();
        return;
      }
      const wrong=['up','down','down','up'].findIndex((answer,i)=>predictions[i].value!==answer);
      if(wrong!==-1){
        const hints=[
          'Adding a parallel path reduces the resistance below the junction. What happens to 5 V divided by a smaller total resistance?',
          'More source current means a larger drop across R1. How much of the fixed 5 V remains for the junction?',
          'Increasing R3 raises the resistance of the lower pair. Compare the total resistance with step 1 before dividing 5 V by it.',
          'Less current flows through R1 than in step 1. Subtract its smaller voltage drop from 5 V.'
        ];
        feedback.textContent=(wrong<2?'Step 1':'Step 2')+' · '+hints[wrong]+' Try again.';
        predictions[wrong].focus();
        return;
      }
      feedback.textContent='Both changes agree. Adding R3 lowers the bottom resistance from 1 to 0.5 kΩ. Source current rises and the junction voltage falls. Increasing R3 raises the bottom resistance to 2/3 kΩ. Current falls and the junction voltage rises, but it stays below the original 2.5 V. Explain why the drop across R1 changes in each step.';
    };
    const entries=fields.map((_,i)=>el(i));
    const note=el('note'),method=el('method'),status=el('status'),result=el('result');
    const capture=()=>({
      format,lesson:'EE101-M3-L3',method:method.value,
      source:method.value==='studio'?studio:'Ideal DC calculation',
      trials:'5 V, R1 = 1 kΩ feeding R2 = 1 kΩ in parallel with R3. A uses R3 = 1 kΩ. B uses R3 = 2 kΩ.',
      labels:fields.map(([label])=>label),
      answers:entries.map(x=>x.value),note:note.value
    });
    const number=/^(?:\d+(?:\.\d+)?|\.\d+)$/;
    const valid=d=>d.format===format && d.lesson==='EE101-M3-L3' && ['paper','studio'].includes(d.method) &&
      typeof d.note==='string' && d.note.length<=900 && !d.note.includes('\0') &&
      Array.isArray(d.answers) && d.answers.length===fields.length &&
      d.answers.every(s=>typeof s==='string'&&s.length<=16&&(!s||number.test(s)));
    el('check').onclick=()=>{
      const wrong=fields.findIndex(([,n],i)=>!number.test(entries[i].value)||
        Math.abs(Number(entries[i].value)-n)>0.00051);
      if(wrong!==-1){
        result.textContent=fields[wrong][0]+' · '+fields[wrong][2]+' Use decimal numbers only and try again.';
        entries[wrong].focus();
        return;
      }
      result.textContent='Both trials agree. Total current falls from 3.333 to 3 mA. Less voltage drops across R1, so the junction rises from 1.667 to 2 V. The two branches carry 2 and 1 mA. Studio source powers should be about 0.016667 and 0.015 W. Add your explanation to the notes.';
    };
    el('save').onclick=()=>{
      const draft=capture();
      if(!valid(draft)){status.textContent='Use decimal numbers or leave unfinished readings blank.';return}
      clear();
      const url=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));
      const link=document.createElement('a');
      link.href=url;link.download='EE101-M3-parallel.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      status.textContent='Download requested. Check your device for EE101-M3-parallel.json.';
    };
    let pending=null,revision=0;
    function clear(){
      revision++;pending=null;el('choice').hidden=true;
    }
    for(const input of [...entries,note,method])input.oninput=()=>{
      clear();result.textContent='';status.textContent='';
    };
    el('cancel').onclick=()=>{clear();status.textContent='Your entries are unchanged.'};
    el('open').onclick=()=>{
      if(!pending)return;
      entries.forEach((e,i)=>e.value=pending.answers[i]);
      note.value=pending.note;method.value=pending.method;
      clear();result.textContent='';el('model').textContent='';
      status.textContent='Draft opened. Check your answers again.';
    };
    async function read(file,max){
      if(!file||file.size>max||!file.name.toLowerCase().endsWith('.json'))throw Error();
      return JSON.parse(await file.text());
    }
    el('file').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';
      clear();const token=revision;
      try{
        const d=await read(file,16384);
        if(token!==revision)return;
        if(!valid(d))throw Error();
        pending=d;
        status.textContent='Draft preview · '+(d.method==='paper'?'Hand calculations':'Studio and calculations')+
          ' · '+d.answers.filter(Boolean).length+' of 6 readings. Replace current entries?';
        el('choice').hidden=false;
      }catch{if(token===revision)status.textContent='Choose a parallel lab draft. Your entries are unchanged.'}
    };
    let projectVersion=0;
    el('project').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';
      const version=++projectVersion;
      el('model').textContent='Checking the project…';
      try{
        const p=await read(file,131072);
        if(!matchesB(p))throw Error();
        if(version===projectVersion)el('model').textContent='Trial B circuit matches. Compare the reopened source current with your entries.';
      }catch{if(version===projectVersion)el('model').textContent='Choose the saved 5 V parallel resistor load project with R3 set to 2 kΩ and the original wiring.'}
    };
  }
  return {layout,mount};
})();
