(() => {
  'use strict';
  const activity='EE101-load-v1';
  const fields=[
    'Current before connecting the load (mA)',
    'Output voltage before connecting the load (V)',
    'Output voltage with the load connected (V)',
    'Positive magnitude of the meter error limit (V)'
  ];
  const validNumber=x=>typeof x==='string'&&/^[0-9]{1,8}([.][0-9]{1,8})?$/.test(x);
  function checked(value){
    const e=value?.evidence;
    if(value?.activity!==activity||!Array.isArray(e?.answers)||e.answers.length!==4||
       !e.answers.every(validNumber)||typeof e.reason!=='string'||!e.reason.trim()||
       e.reason.length>1200||e.reason.includes('\u0000'))throw Error('Invalid activity');
    return {answers:e.answers.slice(),reason:e.reason.trim()};
  }
  async function open(file){
    if(!file||file.size>16384||!file.name.toLowerCase().endsWith('.json'))throw Error();
    return checked(JSON.parse(await file.text()));
  }
  function download(value,name){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
    a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function layout(){
    return `<a class="ee-link" href="#/course/EE101">← Electrical Foundations</a>
      <div class="eyebrow">EE101 · Independent assignment</div>
      <h1>Can the loaded divider explain the reading?</h1>
      <section class="ee-panel"><h2>Investigate a new circuit</h2>
      <p>An ideal 12 V source feeds a 4 kΩ upper resistor and an 8 kΩ lower resistor in series. Measure the output across the lower resistor. Then connect a separate 8 kΩ load in parallel with that resistor. Assume the meter draws no current.</p>
      <p>The meter reads 5.98 V under load. Its stated limit is ±(0.5% of the displayed reading + two counts). Each count is 0.01 V.</p>
      <h3>How to present your evidence</h3>
      <p>Give each of the four results with a calculation and units. For the fifth step, show the interval endpoints, compare the predicted output with that interval and explain what the comparison can establish. Keep full precision.</p>
      <p>Each justified step is worth one point in the five-point rubric. The draft checks format only. Grades require a separate review.</p>
      <details><summary>Review the five marking criteria</summary><ol>
      <li>Combine the series resistors and calculate the initial current in mA.</li>
      <li>Show how the lower resistor determines the initial voltage.</li>
      <li>Replace the parallel pair with its equivalent and calculate the new voltage.</li>
      <li>Separate the percentage and count terms before adding the error limit.</li>
      <li>Use both endpoints to justify your conclusion and name a limitation of that conclusion.</li>
      </ol></details>
      <a class="ee-link" href="#/practice/EE101">Revisit the sensor practice before starting →</a></section>
      <form class="ee-panel" id="load-case">
      <h2>Prepare your answers</h2><p>Enter nonnegative numbers using a decimal point or comma. Put your reasoning below. Leave personal information out.</p>
      ${fields.map((f,i)=>`<label for="load-${i}">${i+1}. ${f}</label><input id="load-${i}" required inputmode="decimal" maxlength="17" autocomplete="off">`).join('')}
      <label for="load-reason">Calculations and conclusion</label>
      <textarea required id="load-reason" maxlength="1200" rows="8"></textarea>
      <p>Download before leaving this page. Open a file here to revise it. Files stay on this device. A draft is not a submission.</p>
      <div class="ee-actions"><button class="ee-primary" type="submit">Download draft</button><button type="button" id="load-open">Open draft</button></div>
      <input type="file" hidden accept=".json,application/json" aria-label="EE101 assignment file">
      <output role="status"></output></form>
      <section class="ee-panel"><h2>Submission receipts</h2>
      <p>Enrolment is closed. Members can check eligibility in Member files. Only an active EE101 enrolment permits submission. Keep the receipt for each attempt. A receipt confirms delivery only.</p>
      <button data-member>Member files</button></section>`;
  }
  function mount(){
    const form=document.querySelector('#load-case'),status=form.querySelector('output');
    const boxes=fields.map((_,i)=>form.querySelector('#load-'+i)),reason=form.querySelector('textarea');
    const input=form.querySelector('[type=file]');
    let ticket=0;
    for(const box of [...boxes,reason])box.oninput=()=>{ticket++;status.textContent='Edited here. Download a new draft before leaving.'};
    form.onsubmit=e=>{
      e.preventDefault();
      const answers=boxes.map(x=>x.value.trim().replace(',','.'));
      const invalid=answers.findIndex(x=>!validNumber(x));
      if(invalid>=0){status.textContent='Enter up to eight digits on each side of the decimal separator, without units.';boxes[invalid].focus();return}
      if(!reason.value.trim()||reason.value.includes('\u0000')){reason.focus();status.textContent='Add your working and conclusion.';return}
      download({activity,evidence:{answers,reason:reason.value.trim()}},activity+'.json');
      status.textContent='Download requested. Check your device. No answers were sent.';
    };
    form.querySelector('#load-open').onclick=()=>input.click();
    input.onchange=async()=>{
      const file=input.files[0];if(!file)return;
      input.value='';const id=++ticket;
      try{
        const data=await open(file);
        if(!form.isConnected||id!==ticket)return;
        if([...boxes,reason].some(x=>x.value)&&!confirm('Replace the answers on this page with the chosen file?'))return;
        boxes.forEach((b,i)=>b.value=data.answers[i]);reason.value=data.reason;
        status.textContent='Draft opened for editing. No answers were sent.';
      }catch{if(form.isConnected&&id===ticket)status.textContent='Choose a valid EE101 loaded divider file. Your answers have not changed.'}
    };
  }
  window.EELoadCase={layout,mount,open,checked,download,activity,fields};
})();