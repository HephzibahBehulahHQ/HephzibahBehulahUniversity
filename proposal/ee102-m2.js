window.EE102M2=(()=>{
  'use strict';
  const id='EE102-M2';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE102/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Loads and circuit schedules</h2><p>Can identical energy totals hide different peak demands in a gallery schedule?</p>"+link(1,'Start module 2')+link(4,'Check module 2')+'</section>';
  const sources=[["U.S. EIA · Measuring electricity","https://www.eia.gov/energyexplained/electricity/measuring-electricity.php"],["Electrical Installation Guide · Coincidence and demand","https://www.electrical-installation.org/enwiki/Estimation_of_actual_maximum_kVA_demand"]];
  const notes="<h1>Read across time before adding peaks</h1><div class=\"read\"><p>The fictional gallery reports two circuit groups, G1 and G2. Each row lists active power in watts for four consecutive half-hour slots. Every value is constant throughout its slot. Zero means idle. All clocks and slot boundaries align.</p><p>The schedule stores group ID, time basis, active power and status. A watt measures a rate. Multiplying watts by hours gives watt-hours of energy. A 100 W display for half an hour uses 50 Wh.</p><p>Compute the total in each column, then select the largest column total. That is the coincident peak in this model. Adding the maximum of each row assumes those maxima occur together. The sum of row maxima is an upper bound because each row is at most its maximum in every slot.</p><p>For a nonzero sum of individual maxima, divide the group peak by that sum to obtain a coincidence factor for this interval and quantity. If all rows are idle, the ratio is undefined. We model active watts only. No conductor, equipment or protection rating follows.</p><details class=\"ai-day\"><summary>Could a half-hour average hide a shorter peak?</summary><p>Yes. The same average could describe a constant value or a brief high value and a quiet period. Here constant slots are an explicit assumption.</p></details></div>";
  const worked="<h1>Move a showing by half an hour</h1><div class=\"read\"><p>G1 reports 100, 100, 0, 0 W. G2 reports 0, 80, 80, 0 W. The four column totals are 100, 180, 80 and 0 W. The peak is 180 W in slot 2. Energy is (100 + 180 + 80 + 0) × 0.5 = 180 Wh.</p><p>Move the G2 showing one slot later. Its row becomes 0, 0, 80, 80 W. The new totals are 100, 100, 80 and 80 W. The peak falls to 100 W, while energy stays at 180 Wh.</p><p>The individual peaks still sum to 180 W. The new coincidence factor is 100/180 ≈ 0.556. This is a result for these slots alone.</p><details class=\"ai-day\"><summary>Did the lower peak save energy?</summary><p>Each group still runs at the same power for the same total duration. The changed timing reduces overlap and preserves energy.</p></details></div>";
  const cases=[
    ["A · Alternating",["G1 (W) · 100, 100, 0, 0","G2 (W) · 0, 0, 80, 80"],[[100,100,0,0],[0,0,80,80]]],
    ["B · One overlap",["G1 (W) · 100, 100, 0, 0","G2 (W) · 0, 80, 80, 0"],[[100,100,0,0],[0,80,80,0]]],
    ["C · Both together",["G1 (W) · 100, 100, 0, 0","G2 (W) · 80, 80, 0, 0"],[[100,100,0,0],[80,80,0,0]]],
    ["D · Partial output",["G1 (W) · 100, 100, 0, 0","G2 (W) · 0, 40, 40, 0"],[[100,100,0,0],[0,40,40,0]]],
    ["E · Idle",["G1 (W) · 0, 0, 0, 0","G2 (W) · 0, 0, 0, 0"],[[0,0,0,0],[0,0,0,0]]]
  ];
  const question="What is the peak column total in W?";
  const scenario="Two virtual circuits report successive constant quarter-hour power levels. X records 120, 0, 120, 0 W. Y records 0, 80, 80, 0 W. Both clocks are aligned.";
  const quiz=[
    ["Which slot sets the group peak?",["Slot 1","Slot 2","Slot 3"],2,"Slot 3 combines 120 W and 80 W. The other totals are 120, 80 and 0 W."],
    ["What energy is used across the hour?",["100 Wh","200 Wh","400 Wh"],0,"Multiply the sum of column totals, 400 W, by one quarter of an hour."],
    ["Which coincidence factor applies?",["0.5","1","2"],1,"The 200 W group peak equals the sum of the two row maxima."],
    ["Move the second 80 W entry from slot 3 to slot 4. What is the new peak?",["200 W","80 W","120 W"],2,"The revised group totals are 120, 80, 120 and 80 W."],
    ["What would invalidate the column comparison?",["Different clock origins","Different group names","An idle slot"],0,"If slot 1 covers different times, the paired values may never coincide."]
  ];
  const transfer="Compare the original and revised schedules. Derive a lower bound for the peak from the energy and duration alone. Explain why that bound need not be attainable with the given individual loads.";
  const comparison="Both schedules use 100 Wh in one hour. The average is 100 W, so a peak below 100 W cannot supply that energy. X alone reaches 120 W. With nonnegative loads the peak must be at least 120 W, and the revised schedule attains it.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee102-m2-'+s);
  function analyse(data){
    const [a,b]=data,totals=a.map((v,i)=>v+b[i]),peak=Math.max(...totals);
    const bound=Math.max(...a)+Math.max(...b);
    const energy=totals.reduce((sum,w)=>sum+w,0)/2;
    return [peak,'Column totals (W) · '+totals.join(', '),
      'Energy '+energy+' Wh · Sum of individual maxima '+bound+' W.',
      'Coincidence factor · '+(bound?(peak/bound).toFixed(3):'undefined because both maxima are zero'),
      'This comparison assumes constant power in aligned half-hour slots.'];
  }
  function lab(){
    return "<h1>Audit the gallery schedule</h1><div class=\"read\"><p>Predict the greatest simultaneous active power in watts for each record. Write four column totals and compare the energy of records A, B and C.</p><p>Each row contains four half-hour values in W. For record D distinguish partial output from a change of time units. Explain why the factor in record E has no numerical value.</p></div>"+
      '<form class="ai-form" id="ee102-m2-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE102M2Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee102-m2-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee102-m2-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee102-m2-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee102-m2-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE102M2Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee102-m2-feedback"></section>';
  }
  function layout(i){return [()=>notes,()=>worked,lab,assessment][i-1]()+'<p class="read">'+notice+'</p>'}
  function after(i){
    const refs=sources.map(([topic,url])=>'<p><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+topic+' ↗</a></p>').join('');
    return '<div class="read">'+(i>2?'<p>Download your record before editing or leaving. Changes clear the feedback. Keep text downloads for your own review.</p>':'')+refs+
      (i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,['Study the worked case','Try the guided case','Take the module check','Revisit the explanation'][i-1])+'</div>';
  }
  function download(filename,text){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    a.download=filename;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function show(box,title,lines,file,extra=''){
    const heading=document.createElement('h2');
    heading.tabIndex=-1;
    heading.textContent=title;
    box.replaceChildren(heading);
    for(const line of lines){
      const p=document.createElement('p');
      p.textContent=line;
      box.append(p);
    }
    const save=document.createElement('button');
    save.textContent='Download '+file;
    save.onclick=()=>download(id+'-'+file+'.txt',['Hephzibah Behulah University · '+id,notice,title,...lines,extra,...sources.map(s=>s.join(' · '))].join('\n\n'));
    box.append(save);
    heading.focus();
  }
  function mount(){
    const form=find('lab'),test=find('test');
    if(form){
      const box=find('result'),guess=find('guess'),group=form.elements['EE102M2Case'];
      function display(i){
        const [,rows]=cases[i];
        find('data').replaceChildren(...rows.map(text=>{
          const p=document.createElement('p');
          p.textContent=text;
          return p;
        }));
        guess.value='';
        box.replaceChildren();
      }
      display(0);
      form.oninput=e=>{
        box.replaceChildren();
        if(e.target!==guess)display(Number(group.value));
      };
      form.onreset=()=>display(0);
      form.onsubmit=e=>{
        e.preventDefault();
        const [label,rows,data]=cases[Number(group.value)],guessValue=guess.valueAsNumber;
        const [value,...explanation]=analyse(data);
        show(box,guessValue===value?'Prediction correct':'Review your prediction',[label,...rows,question,'Predicted '+guessValue+' · Result '+value,...explanation],'practice');
      };
    }
    if(test){
      const feedback=find('feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your reasoning.');note.reportValidity();return}
        let score=0;
        const lines=quiz.map(([prompt,options,key,why],i)=>{
          const choice=Number(test.elements['EE102M2Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
