// Practice only. Nothing here signs in a learner or sends a record to a service.
(() => {
  'use strict';
  const moduleId = 'EE101-M2';
  const fileVersion = 'hbu.ee101.m2.practice/1';
  const steps = ['Explanation', 'Worked case', 'Guided lab', 'Evidence'];
  const titles = ['Why isn’t the output 2.5 V?', 'Where does the power go?',
    'Can you predict the next reading?', 'Make your reasoning visible'];
  const url = i => '#/lesson/EE101/' + moduleId + '-L' + (i + 1);
  const channel = 'https://www.youtube.com/@hephzibahbehulah';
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

  function solve([vin, r1, r2]) {
    const current = vin / (r1 + r2);
    return { volts: current * r2, mA: current * 1000, mW: vin * current * 1000 };
  }

  // Reject malformed drafts before replacing anything. Recompute all derived results.
  function readFile(text) {
    const obj = JSON.parse(text);
    if (obj?.format !== fileVersion || !Array.isArray(obj.readings) || obj.readings.length > 12 ||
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
      <video id="ee-film" controls playsinline preload="metadata" poster="films/divider.jpg"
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
        <a class="ee-link" href="${channel}" target="_blank" rel="noopener noreferrer">Visit Hephzibah Behulah on YouTube ↗</a>
        <small>Campus preview · This short plays here. No channel upload is claimed.</small>
      </div>
    </div>
    <details class="ee-details"><summary>Read the timed transcript</summary>
      ${transcript.map(([time,text])=>`<p><b>${clockLabel(time)}</b> ${text}</p>`).join('')}
    </details>`;
  }

  const transcript = window.stories[0].scenes.map(([title,text],i)=>[i*8,text]);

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
      <p>Try the same circuit in <a class="ee-link" href="${simulator}" target="_blank" rel="noopener noreferrer">AdigunSimulator ↗</a>. Compare the readings and keep your editable project separately. No account or files are exchanged.</p>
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
      <p>The draft stays in this tab while you move between lessons. Reloading or closing clears it. Download a JSON file to continue later. It contains readings and notes in plain text. Leave personal information out.</p>
      <div class="ee-actions">
        <button id="ee-download">Download draft</button>
        <label class="ee-import">Open draft<input id="ee-file" type="file" accept=".json,application/json"></label>
        <button id="ee-clear">Clear tab draft</button>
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
      <div class="eyebrow">EE101 / MODULE 02 · PRACTICE PREVIEW</div>
      <h1>${titles[i]}</h1>
      <p class="ee-disclaimer">Subject review pending · No enrolment or academic credit</p>
      ${content[i]()}
      ${i>1?files():''}
      <div class="ee-actions ee-next">
        <a href="${i===0?'#/module/EE101/EE101-M2':url(i-1)}">← ${i===0?'Module':steps[i-1]}</a>
        <a class="cta" href="${i===3?'#/course/EE101':url(i+1)}">${i===3?'Course overview':steps[i+1]} →</a>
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
      text.textContent = `Trial ${i+1} · ${v} V · R₁ ${a} Ω · R₂ ${b} Ω\nPredicted ${row.prediction} V · Calculated ${result.volts.toFixed(4)} V · ${result.mA.toFixed(4)} mA · ${result.mW.toFixed(4)} mW total`;
      const remove = document.createElement('button');
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label','Remove trial ' + (i+1));
      remove.onclick = () => {
        draft.readings.splice(i,1);
        refreshLog();
        byId('file-status').textContent = 'Trial removed from this draft.';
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
      status.textContent='Tab draft cleared. Previously downloaded files are unchanged.';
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
        status.textContent='Could not open this file. Select an EE101 module 2 practice JSON file under 64 KB. Your draft is unchanged.';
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
    function invalidate() {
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
      const [v,a,b]=values;
      const result=solve(values);
      output.textContent=`Vout = ${result.volts.toFixed(4)} V · I = ${result.mA.toFixed(4)} mA · Total power = ${result.mW.toFixed(4)} mW`;
      if (v>0) {
        share.hidden=false;
        share.querySelector('.ee-scale span').style.width=(100*a/(a+b))+'%';
        const labels=share.querySelectorAll('.ee-legend span');
        labels[0].textContent='R₁ drop · '+(v-result.volts).toFixed(4)+' V';
        labels[1].textContent='R₂ drop · '+result.volts.toFixed(4)+' V';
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
      if (!pending) return;
      if (draft.readings.length>=12) {
        byId('capture-status').textContent='12 readings reached. Download a copy before removing a trial.';
        return;
      }
      draft.readings.push(pending);
      pending=null;
      byId('capture').disabled=true;
      refreshLog();
      byId('capture-status').textContent='Trial '+draft.readings.length+' added to your tab draft.';
    };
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
