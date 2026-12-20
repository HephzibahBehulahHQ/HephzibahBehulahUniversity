(() => {
  'use strict';
  const questions = [
    ['Current','Before the sensor is connected, how much current flows through the series pair?','mA',1,
      'The two resistors add to 9 kΩ. Dividing 9 V by 9 kΩ gives 1 mA.'],
    ['Voltage divider','What voltage appears across the 6 kΩ lower resistor before the sensor is connected?','V',6,
      'The lower resistor accounts for 6/9 of the series resistance. Multiply 9 V by 6/9 to get 6 V.'],
    ['Parallel paths','Connect the sensor. What is the new output voltage across the lower resistor?','V',4.5,
      'The sensor and the lower resistor share both nodes. Two 6 kΩ paths in parallel give 3 kΩ. The upper and lower sections now split 9 V equally, leaving 4.5 V.'],
    ['Meter limits','A meter displays 4.48 V. Its error limit is ±(0.5% of the displayed value + 2 counts). Each count is 0.01 V. What is the positive magnitude of the limit?','V',0.0424,
      'Multiply 4.48 V by 0.005 and add 0.02 V for the counts. The positive limit is 0.0424 V.']
  ];
  const prompt='Is the 4.48 V display compatible with your calculated output after the sensor joins the circuit? Show the two interval endpoints in volts, compare your prediction with them and name one limitation.';
  const example='The meter interval is 4.48 V ± 0.0424 V, from 4.4376 V to 4.5224 V. My loaded prediction of 4.50 V falls inside. The difference of 0.02 V is smaller than the stated limit, so the two values are compatible under this model. A single compatible reading cannot rule out a systematic offset.';
  let interpretation='';
  const entries = questions.map(()=>({answer:'',checked:false}));
  function correct(i){
    const value=entries[i].answer.trim().replace(',','.');
    return /^(?:[0-9]+(?:[.][0-9]*)?|[.][0-9]+)$/.test(value) && Number(value)===questions[i][3];
  }
  function layout(){
    return `<a class="ee-link" href="#/course/EE101">← Electrical Foundations</a>
      <div class="eyebrow">EE101 · Independent practice</div>
      <h1>Why did the voltage drop?</h1>
      <div class="ee-panel"><h2>A sensor joins the circuit</h2>
      <p>An ideal 9 V source feeds a 3 kΩ upper resistor and a 6 kΩ lower resistor in series. Measure the output from their junction to the 0 V return. A sensor adds a second 6 kΩ path from the junction to the return.</p>
      <svg viewBox="0 0 360 204" width="100%" style="max-width:480px;font:14px system-ui" role="img" aria-label="Circuit with a switch that connects the sensor in parallel with the lower resistor">
      <g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M92 16V35m0 40V119m0 40V187H262V159M92 96H262V108M262 134l-18 -24"/><rect x="81" y="35" width="22" height="40"/><rect x="81" y="119" width="22" height="40"/><rect x="251" y="134" width="22" height="25"/></g>
      <g fill="currentColor"><circle cx="92" cy="96" r="4"/><text x="44" y="19">+9 V</text><text x="30" y="60">3 kΩ</text><text x="30" y="145">6 kΩ</text><text x="48" y="192">0 V</text><text x="125" y="88">Output</text><text x="282" y="143">Sensor</text><text x="282" y="161">6 kΩ</text></g></svg>
      <p>Use exact values for this virtual circuit. Enter numbers without units. A comma or decimal point works.</p></div>
      <section class="ee-panel" aria-labelledby="sensor-resume">
        <h2 id="sensor-resume">Continue a saved attempt</h2>
        <p>Use Download draft below to save unfinished answers and your explanation on your device. Reopen the JSON file here after a break. The text report is for reading only.</p>
        <label class="ee-import">Preview a sensor draft<input type="file" id="sensor-file" accept=".json,application/json"></label>
        <p role="status" id="sensor-preview"></p>
        <div id="sensor-choice" hidden>
          <p>Replace your current answers and explanation? Download your current draft first if you need both.</p>
          <button type="button" id="sensor-apply">Replace with this draft</button>
          <button type="button" id="sensor-cancel">Keep current work</button>
        </div>
      </section>
      <form id="assessment">${questions.map(([topic,prompt,unit],i)=>`<section class="ee-panel"><h2>0${i+1} · ${topic}</h2><label for="q${i}">${prompt} Answer in ${unit}.</label>
      <input id="q${i}" maxlength="24" inputmode="decimal" autocomplete="off" aria-describedby="reason${i}"><p id="reason${i}"></p><a class="ee-link" href="#/lesson/EE101/EE101-M${i+1}-L2">Revisit worked case →</a></section>`).join('')}
      <section class="ee-panel pilot">
        <h2>Explain your conclusion · Optional, ungraded</h2>
        <label for="sensor-interpretation">${prompt}</label>
        <textarea id="sensor-interpretation" rows="5" maxlength="1200" autocomplete="off" aria-describedby="sensor-help"></textarea>
        <small id="sensor-help">Try this before checking your answers. Only the four numbers count toward your score. The downloaded report includes your latest explanation. Leave personal details out.</small>
        <details id="sensor-example" class="ee-details" hidden><summary>Compare with one worked explanation</summary><p>${example}</p></details>
      </section>
      <div class="ee-actions"><button class="ee-primary">Check answers</button><button type="button" id="report">Download practice report</button><button type="button" id="sensor-save">Download draft</button><button type="reset">Start again</button></div>
      <p role="status" id="score" tabindex="-1"></p>
      <p role="status" id="sensor-download"></p>
      <p>Refreshing or closing this tab clears unsaved work. This practice stays on your device and carries no academic credit.</p></form>
      <p>The independent assignment uses a different circuit and a separate draft. Your practice answers stay here.</p>
      <a class="ee-link" href="#/assignment/EE101">Prepare the independent assignment →</a>`;
  }
  function mount(){
    const form=document.querySelector('#assessment');
    const score=form.querySelector('#score');
    const report=form.querySelector('#report');
    const field=form.querySelector('#sensor-interpretation');
    const model=form.querySelector('#sensor-example');
    field.value=interpretation;
    field.oninput=()=>{interpretation=field.value};
    function refresh(){
      let checked=0,passed=0;
      entries.forEach((entry,i)=>{
        const output=form.querySelector('#reason'+i);
        output.textContent='';
        if(!entry.checked)return;
        checked++;
        if(correct(i))passed++;
        output.textContent=(correct(i)?'Correct. ':'Review this step. ')+questions[i][4];
      });
      score.textContent=passed+' correct · '+checked+' of 4 checked';
      report.disabled=checked!==4;
      model.hidden=report.disabled;
      if(model.hidden)model.open=false;
      else score.textContent+=' · Compare your explanation with the worked example above.';
    }
    entries.forEach((entry,i)=>{
      const input=form.querySelector('#q'+i);
      input.value=entry.answer;
      input.oninput=()=>{entry.answer=input.value;entry.checked=false;refresh()};
    });
    const el=id=>document.getElementById('sensor-'+id);
    const format='EE101-sensor-v1';
    let pending=null, revision=0;
    function clearDraft(){
      revision++;
      pending=null;
      el('choice').hidden=true;
      el('preview').textContent='';
      el('download').textContent='';
    }
    const valid=d=>d && d.format===format && Object.keys(d).length===3 &&
      Array.isArray(d.answers) && d.answers.length===questions.length &&
      d.answers.every(s=>typeof s==='string' && s.length<=24 && !/[\r\n\0]/.test(s)) &&
      typeof d.explanation==='string' && d.explanation.length<=1200 && !/[\r\0]/.test(d.explanation);
    form.addEventListener('input',clearDraft);
    el('save').onclick=()=>{
      const draft={format,answers:entries.map(x=>x.answer),explanation:interpretation};
      if(!valid(draft)){el('download').textContent='Check your entries for unsupported characters.';return}
      const url=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));
      const link=document.createElement('a');
      link.href=url;link.download='EE101-sensor-draft.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      el('download').textContent='Download requested. Check your device for EE101-sensor-draft.json.';
    };
    el('file').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';
      clearDraft();
      const token=revision;
      try{
        if(!file || file.size>16384 || !/\.json$/i.test(file.name))throw Error();
        const d=JSON.parse(await file.text());
        if(token!==revision || !form.isConnected)return;
        if(!valid(d))throw Error();
        pending=d;
        el('preview').textContent='Sensor draft · '+d.answers.filter(x=>x.trim()).length+
          ' of 4 answers · '+(d.explanation.trim()?'Includes an explanation.':'No explanation yet.');
        el('choice').hidden=false;
      }catch{
        if(token===revision && form.isConnected)el('preview').textContent='Choose an EE101 sensor draft in JSON format. Your work is unchanged.';
      }
    };
    el('cancel').onclick=()=>{
      clearDraft();el('preview').textContent='Your work is unchanged.';el('file').focus();
    };
    el('apply').onclick=()=>{
      if(!pending)return;
      entries.forEach((entry,i)=>{
        entry.answer=pending.answers[i];entry.checked=false;
        form.querySelector('#q'+i).value=entry.answer;
      });
      interpretation=pending.explanation;field.value=interpretation;
      clearDraft();refresh();
      el('preview').textContent='Draft opened. Check your answers again to refresh your report.';
      const blank=entries.findIndex(x=>!x.answer.trim());
      form.querySelector('#q'+Math.max(0,blank)).focus();
    };
    form.onsubmit=e=>{
      e.preventDefault();
      entries.forEach(entry=>entry.checked=!!entry.answer.trim());
      refresh();
      const missing=entries.findIndex(entry=>!entry.checked);
      if(missing<0)score.focus();
      else{score.textContent+=' · Enter the remaining answers.';form.querySelector('#q'+missing).focus()}
    };
    form.onreset=e=>{
      if(!confirm('Clear your four practice answers and explanation?')){e.preventDefault();return}
      clearDraft();interpretation='';
      entries.forEach(entry=>{entry.checked=false;entry.answer=''});refresh();
    };
    report.onclick=()=>{
      const lines=['EE101 · Independent practice · Sensor circuit','Personal study record only','',score.textContent];
      entries.forEach((entry,i)=>{
        const [topic,prompt,unit,,reason]=questions[i];
        lines.push('',topic,prompt,'Your answer in '+unit+' — '+entry.answer,correct(i)?'Correct':'Review',reason);
      });
      lines.push('','Interpretation · Optional, ungraded',prompt,
        'Your explanation · '+(interpretation.trim()||'No response provided.'),
        'Worked explanation · '+example);
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
      link.download='EE101-sensor-practice.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
    refresh();
  }
  window.SensorPractice={layout,mount};
})();
