(() => {
  'use strict';
  const units=[
    {
      notes:['Current measures the charge passing a point each second. In a single steady loop the current is the same at every point.','Voltage is energy transferred per unit charge. An ideal 6 V source maintains 6 V across a single resistor.','Use I = V / R. With volts and kilohms you get milliamperes. At 6 V and 2 kΩ the current is 3 mA. Doubling R halves the current.','This exercise is a virtual calculation. The model omits real power ratings, heating effects on resistance and supply limits.'],
      reflection:{
        prompt:'An ideal 6 V source and a 2 kΩ resistor give 3 mA in a simulation. Does this result establish that physical equipment is safe? Name one factor the model leaves out and explain why it matters.',
        model:'No. The calculation predicts current under ideal assumptions. The model holds temperature fixed, so it cannot tell us how hot the resistor would get or whether its temperature would exceed its rating.'
      },
      questions:[
        ['A simulation uses 8 V and 4 kΩ. Which current should the meter show?',['2 A','2 mA','32 mA'],1,'4 kΩ is 4,000 Ω. Divide 8 by 4,000 to get 0.002 A, or 2 mA.'],
        ['At a fixed 8 V, the resistor changes from 4 kΩ to 8 kΩ. What stays the same?',['The voltage across the single resistor','The current','The power'],0,'The ideal source holds the voltage at 8 V. Current drops from 2 mA to 1 mA, so power also halves.'],
        ['Two ideal ammeters sit on opposite sides of one resistor in a steady series loop. What should they show?',['Zero after the resistor','More current before the resistor','Equal current'],2,'Charge does not accumulate in the resistor. It transfers energy while the same charge per second flows through both meters.']
      ]
    },{
      notes:['For a two-resistor unloaded divider, the same current passes through R₁ and R₂. Add them to find the total resistance.','Measure Vout from the junction to the return. Vout = Vin × R₂ / (R₁ + R₂). Reversing the resistor order changes the fraction.','At 9 V with 1 kΩ above 2 kΩ, I = 3 mA. The drops are 3 V and 6 V. The source delivers 27 mW.','A load across R₂ changes the bottom resistance. In the simulator, compare the lower resistor drop with your unloaded calculation.'],
      questions:[
        ['A 12 V ideal source feeds 2 kΩ above 4 kΩ. What voltage appears across the lower resistor with no load?',['4 V','6 V','8 V'],2,'The lower resistor accounts for 4 of the 6 kΩ. Multiply 12 V by 4/6 to get 8 V.'],
        ['The same divider draws 2 mA at 12 V. How much power does the source deliver?',['24 mW','24 W','6 mW'],0,'P = VI. Multiply 12 V by 0.002 A to obtain 0.024 W, or 24 mW.'],
        ['A second 4 kΩ resistor is now connected across the lower 4 kΩ resistor. What is the new output?',['8 V','6 V','4 V'],1,'The parallel pair equals 2 kΩ. It matches the upper resistor, so each section drops half of 12 V.']
      ]
    },{
      notes:['In series, resistances add and current is common. In parallel, each branch shares the same voltage and the branch currents add.','For two parallel resistors, use R₁ × R₂ / (R₁ + R₂). The result must be smaller than either resistance.','With 6 V across parallel branches of 1 kΩ and 2 kΩ, the currents are 6 mA and 3 mA. The source supplies 9 mA.','Compare only one change at a time. Record source voltage, resistor values, connection type and predicted current before each run.'],
      questions:[
        ['A single series path has 3 kΩ and 6 kΩ across 9 V. What current passes through the 6 kΩ resistor?',['1 mA','1.5 mA','3 mA'],0,'Both resistors carry the loop current. The total is 9 kΩ, so 9 V / 9 kΩ = 1 mA.'],
        ['Move those resistors into parallel across 9 V. What is the total current?',['1 mA','3 mA','4.5 mA'],2,'Both branches see 9 V. Add 3 mA through 3 kΩ and 1.5 mA through 6 kΩ.'],
        ['The 6 kΩ branch opens. The ideal 9 V source stays connected across the 3 kΩ branch. What changes?',['Both currents vanish','The total falls to 3 mA','The total rises to 6 mA'],1,'The open branch carries no current. The remaining branch still has 9 V across 3 kΩ and draws 3 mA.']
      ]
    },{
      notes:['Resolution is the smallest display step. In this example one count is 0.01 V, so two counts contribute 0.02 V.','For this meter only, the maximum error is ±(0.5% of the displayed reading + 2 counts). Use 0.005 as the multiplier.','At 3.32 V the bound is 0.0166 V + 0.02 V = 0.0366 V. The interval is 3.2834 V to 3.3566 V.','Compare an exact reference before rounding. Agreement means the result is consistent with the model. Repetition alone cannot rule out systematic error.'],
      questions:[
        ['A meter resolves 0.01 V per count. It displays 4.00 V with a limit of ±(0.5% of the reading + 2 counts). What is the error magnitude?',['0.02 V','0.04 V','0.52 V'],1,'0.005 × 4.00 V gives 0.02 V. Add 0.02 V for two counts to get 0.04 V.'],
        ['Which exact reference fits the interval 4.00 V ± 0.04 V?',['4.05 V','3.95 V','4.03 V'],2,'The interval runs from 3.96 V to 4.04 V inclusive. Only 4.03 V falls inside.'],
        ['Ten readings all show 4.00 V. What can you conclude?',['The displayed readings agree','The true voltage is exactly 4.00 V','The meter has no systematic error'],0,'The display repeated the same value. A limited resolution or a consistent bias can still hide a difference.']
      ]
    }
  ];
  const answers=units.map(()=>({picks:[null,null,null],checked:false,attempts:[],corrections:[]}));
  const route=m=>'#/assessment/EE101/'+m.id;
  function notes(m,i){
    return '<details class="ee-panel course-notes"><summary>Study notes · '+m.title+'</summary><ol>'+
      units[i].notes.map(n=>'<li>'+n+'</li>').join('')+'</ol><button data-notes="'+i+'">Download module notes</button></details>';
  }
  function save(name,lines){
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));
    link.download=name+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-notes]');
    if(!button)return;
    const i=Number(button.dataset.notes),m=find('EE101').c.modules[i];
    save(m.id+'-notes',['Hephzibah Behulah University',m.id+' · '+m.title,...units[i].notes,
      'Lesson · '+location.origin+location.pathname+'#/lesson/EE101/'+m.id+'-L1']);
  });
  function assessment(c,i){
    const m=c.modules[i],state=answers[i],unit=units[i];
    const onward=i===3?'#/practice/EE101':'#/lesson/EE101/'+c.modules[i+1].id+'-L1';
    return `<a class="ee-link" href="#/course/EE101">← Electrical Foundations</a>
      <div class="eyebrow">${m.id} · MODULE ASSESSMENT</div>
      <h1>${m.title}</h1>
      <p>Answer all three questions for worked feedback. Checked attempts and optional notes stay in this tab until you close or refresh it. Download feedback includes them. It carries no academic credit.</p>
      ${notes(m,i)}
      <form id="module-check" autocomplete="off">${unit.questions.map(([prompt,options],j)=>`
        <fieldset class="ee-panel quiz"><legend>${j+1}. ${prompt}</legend>
        ${options.map((option,k)=>`<label><input type="radio" name="q${j}" value="${k}" ${state.picks[j]===k?'checked':''} required> ${option}</label>`).join('')}
        <p data-result="${j}"></p></fieldset>`).join('')}
        ${unit.reflection?`<section class="ee-panel pilot">
          <h2>Simulation limits · Optional, ungraded</h2>
          <label for="simulation-limits">${unit.reflection.prompt}</label>
          <textarea id="simulation-limits" rows="4" maxlength="800" aria-describedby="reflection-help"></textarea>
          <small id="reflection-help">Leave personal details out. Your explanation stays in this tab until you refresh or close it. Download feedback includes your latest text. Only the three questions above count toward your practice score.</small>
          <details class="ee-details"><summary>Compare with one model response</summary><p>${unit.reflection.model}</p></details>
        </section>`:''}
        <div class="ee-actions"><button class="ee-primary">Check answers</button><button type="button" id="report-module" disabled>Download feedback</button></div>
        <p id="module-score" role="status" tabindex="-1"></p>
        <section id="quiz-review" class="ee-panel pilot" hidden>
          <h2>Explain your corrections · Optional, ungraded</h2>
          <p>Look back at the first time you corrected each question. What led you to the earlier answer? Use a calculation, unit or circuit principle to explain your change. Leave personal details out.</p>
          ${unit.questions.map(([prompt],j)=>`
            <div id="correction-row-${j}" hidden>
              <label for="correction-${j}">${j+1}. ${prompt}</label>
              <p id="correction-pair-${j}"></p>
              <textarea rows="3" maxlength="800" id="correction-${j}" aria-describedby="correction-pair-${j}"></textarea>
            </div>`).join('')}
        </section>
      </form>
      <div class="ee-actions"><a class="ee-link" href="#/lesson/EE101/${m.id}-L3">Revisit lab</a>
      <a class="cta" href="${onward}">${i===3?'Sensor circuit challenge':'Start module '+(i+2)} →</a></div>`;
  }
  function mount(i){
    const state=answers[i],questions=units[i].questions;
    const form=document.querySelector('#module-check'),score=form.querySelector('#module-score'),report=form.querySelector('#report-module');
    const reflection=units[i].reflection;
    if(reflection){
      const field=form.querySelector('#simulation-limits');
      field.value=state.reflection??'';
      field.oninput=()=>{state.reflection=field.value};
    }
    const review=form.querySelector('#quiz-review');
    const corrections=questions.map(([,options,correct],j)=>{
      const row=form.querySelector('#correction-row-'+j);
      const pair=form.querySelector('#correction-pair-'+j);
      const field=form.querySelector('#correction-'+j);
      field.value=state.corrections[j]??'';
      field.oninput=()=>{state.corrections[j]=field.value};
      return {row,pair,field,correct,options};
    });
    function show(){
      let total=0;
      questions.forEach(([,options,correct,reason],j)=>{
        const right=state.picks[j]===correct;
        if(right)total++;
        form.querySelector('[data-result="'+j+'"]').textContent=state.checked?
          (right?'Correct. ':'Review this answer. ')+options[correct]+'. '+reason:'';
      });
      score.textContent=state.checked?total+' of 3 correct. '+(total===3?'Continue when ready.':'Read the explanations and try again.'):'';
      let corrected=false;
      corrections.forEach(({row,pair,correct,options},j)=>{
        const first=state.attempts.findIndex(picks=>picks[j]!==correct);
        const retry=first<0?-1:state.attempts.findIndex((picks,k)=>k>first&&picks[j]===correct);
        row.hidden=!state.checked||retry<0;
        if(row.hidden)return;
        corrected=true;
        pair.textContent='Attempt '+(first+1)+' · '+options[state.attempts[first][j]]+
          ' → Attempt '+(retry+1)+' · '+options[correct];
      });
      review.hidden=!corrected;
      if(corrected)score.textContent+=' You can explain your corrections below.';
      report.disabled=!state.checked;
    }
    form.onchange=e=>{
      if(!/^q[0-2]$/.test(e.target.name))return;
      state.picks[Number(e.target.name.slice(1))]=Number(e.target.value);
      state.checked=false;show();
    };
    form.onsubmit=e=>{
      e.preventDefault();
      state.picks=questions.map((_,j)=>Number(form.elements.namedItem('q'+j).value));
      state.attempts.push(state.picks.slice());
      state.checked=true;show();score.focus();
    };
    report.onclick=()=>save('EE101-M'+(i+1)+'-feedback',['EE101 · Module '+(i+1)+' · Independent practice',score.textContent,
      ...questions.map(([q,options,correct,why],j)=>[q,'Your answer · '+options[state.picks[j]],'Correct answer · '+options[correct],why].join('\n')),
      ...(reflection?['Simulation limits · Optional, ungraded',reflection.prompt,
        'Your explanation · '+(state.reflection?.trim()||'No response provided.'),
        'Model response · '+reflection.model]:[]),
      'Checked attempts · Questions 1, 2 and 3',
      ...state.attempts.map((picks,k)=>'Attempt '+(k+1)+' · '+picks.map((p,j)=>questions[j][1][p]).join(' | ')),
      ...corrections.flatMap(({row,pair,field},j)=>row.hidden?[]:[
        'Question '+(j+1)+' correction · Optional, ungraded',pair.textContent,
        'My reasoning · '+(field.value.trim()||'No response provided.')])]);
    show();
  }
  function workshop(){
    return `<a class="ee-link" href="#/course/EE101">← Electrical Foundations</a>
      <div class="eyebrow">PRODUCT WORKSHOP · EE101 / MODULE 2</div>
      <h1>Run your first divider in AdigunSimulator</h1>
      <p>Open an editable circuit, change one component and bring the saved design back to your lab. Use the on-screen circuit only. Keep both circuit files and a separate practice record.</p>
      <section class="ee-panel"><h2>1. Prepare a baseline</h2>
      <p>In the <a class="ee-link" target="_blank" rel="noopener" href="#/lesson/EE101/EE101-M2-L3">University lab ↗</a>, use 5 V, R₁ = 1,000 Ω and R₂ = 2,000 Ω. Predict Vout, choose Calculate, then Add reading to evidence. Check that the baseline appears under Practice readings.</p>
      <p>Choose Download simulator project to save EE101-divider.adigun.json. This file contains the circuit only. Keep the lab tab open for both trials.</p></section>
      <section class="ee-panel"><h2>2. Run the circuit</h2>
      <p>Launch <a class="ee-link" target="_blank" rel="noopener noreferrer" href="https://adigunsimulator.hephzibahbehulah.com/#studio">AdigunSimulator ↗</a>. Save any existing work first. Choose Open, select the divider file and choose Run calculation.</p>
      <p>Find Lower resistor drop in Simulation Output. It should read about 3.33333 V. The upper resistor drops about 1.66667 V. Together they account for the full 5 V.</p></section>
      <section class="ee-panel"><h2>3. Change one value</h2>
      <p>Select R2 on the canvas. In Properties, change Value to 4000 Ω. Press Tab, then Run calculation. Keep the 5 V source and R1 unchanged.</p>
      <p>If Studio is unavailable, divide 5 V by the total resistance, then multiply that current by 4,000 Ω. Check your two results below.</p>
      <form id="studio-check"><label>New lower resistor drop (V)<input id="drop" type="number" step="any" required></label>
      <label>New circuit current (mA)<input id="current" type="number" step="any" required></label>
      <button class="ee-primary">Check readings</button><output role="status"></output></form></section>
      <section class="ee-panel"><h2>4. Save, reopen and compare</h2>
      <p>Use File → Save as file. Give the changed design a distinct name and choose the device file option. Save to the selected destination. Reopen that copy in Studio and run it again.</p>
      <p>Return to the same lab tab. Choose Load simulator values and select the edited circuit. If the lab asks about an unrecorded baseline, choose Add reading and load to keep it. If the wiring changed, reopen the original project in Studio and edit only R2.</p>
      <p>If Studio is unavailable, change R₂ to 4,000 Ω directly in the lab. In either case, enter a fresh prediction, choose Calculate, then Add reading to evidence. Check that Practice readings shows both 2,000 Ω and 4,000 Ω trials.</p></section>
      <section class="ee-panel"><h2>5. Keep your evidence</h2>
      <p>In the lab tab, choose Evidence. Explain why the output rose while the current fell. Include values, units and the two project filenames if you used Studio. Otherwise, describe your calculation.</p>
      <p>Choose Download file to save EE101-M2-practice.json before closing or reloading. Other tabs cannot see unsaved readings or notes. To continue in this workshop tab, follow the link below and choose Open file with your saved practice JSON.</p></section>
      <a class="cta" href="#/lesson/EE101/EE101-M2-L4">Open Evidence for a saved record →</a>`;
  }
  function wireWorkshop(){
    const form=document.querySelector('#studio-check'),out=form.querySelector('output');
    form.oninput=()=>out.textContent='';
    form.onsubmit=e=>{
      e.preventDefault();
      const v=form.querySelector('#drop').valueAsNumber,i=form.querySelector('#current').valueAsNumber;
      out.textContent=i!==1?'Check the current first. Add 1 kΩ and 4 kΩ, then divide 5 V by that sum in kilohms.':
        v!==4?'The current is right. Multiply 1 mA by the lower resistance of 4 kΩ.':
        'Correct. 5 V / 5 kΩ gives 1 mA. The lower resistor drops 4 V and the upper drops 1 V.';
    };
  }
  window.ModuleStudy={workshop,wireWorkshop,notes,assessment,mount,route};
})();