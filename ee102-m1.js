window.EE102M1=(()=>{
  'use strict';
  const id='EE102-M1';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE102/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Symbols and drawing conventions</h2><p>How can two drawings show three marks each and still disagree about the equipment?</p>"+link(1,'Start module 1')+link(4,'Check module 1')+'</section>';
  const sources=[["IEC 60617 · Graphical symbols for diagrams","https://webstore.iec.ch/en/publication/2723"],["IEC 81346-1 · Reference designations","https://webstore.iec.ch/en/publication/64021"]];
  const notes="<h1>Read a drawing as a record</h1><div class=\"read\"><p>The virtual campus gallery has a floor plan and a component schedule. A mark describes a kind of object. A tag identifies an individual object. A schedule is a list that ties those identities to recorded details. A revision identifies which version of a document you are reading.</p><p>For this exercise, a triangle means a display and a circle means a sensor. A1 is a display. B1 and B2 are distinct sensors. The local legend assigns the letters A and B. These are invented classroom symbols. The IEC references below explain the separate roles of symbols and reference designations.</p><figure class=\"ai-day\"><p aria-hidden=\"true\" style=\"font-size:1.35rem;word-spacing:.2rem\">△ A1　○ B1　○ B2</p><figcaption>Issue R2 legend · triangle A1 identifies the display. Circles B1 and B2 identify the two sensors.</figcaption></figure><p>Read the issue label and legend first. Compare tags only within the same gallery and coordinated revision. This plan requires one mark per scheduled object. Other document sets can legitimately repeat the same reference on different views.</p><p>Check both identity and multiplicity. For each distinct tag, count its occurrences on the plan and in the schedule. A difference locates a discrepancy. Matching tags alone cannot establish that the symbol or location is correct.</p><details class=\"ai-day\"><summary>Could the two circles be interchangeable?</summary><p>Both describe sensors. Exchanging the B1 and B2 tags preserves their counts but can reverse their location records. Compare the zone assigned to each tag as a separate check.</p></details></div>";
  const worked="<h1>Find the missing sensor record</h1><div class=\"read\"><p>Gallery G, issue R2. The schedule lists A1, B1 and B2 once each. The plan reads triangle A1, circle B1, circle B1. The total is three in both documents.</p><p>A1 appears once in each record. B1 occurs twice on the plan and once in the schedule. B2 occurs zero times on the plan and once in the schedule. Two distinct tags have unequal counts.</p><p>One changed label could explain both discrepancies. The counts cannot tell us which B1 mark to change. Keep the issue open and compare with the authorised zone register.</p><details class=\"ai-day\"><summary>Would one relabelled mark reduce two discrepancies?</summary><p>Yes, if the register identifies which mark belongs to B2. Two unequal tag counts can arise from one wrong label. The discrepancy count is not a count of physical devices.</p></details></div>";
  const cases=[
    ["A · Baseline",["Schedule · A1, B1, B2.","Plan · Triangle A1, Circle B1, Circle B2."],[["A1","B1","B2"],["A1","B1","B2"]]],
    ["B · Same total",["Schedule · A1, B1, B2.","Plan · Triangle A1, Circle B1, Circle B1."],[["A1","B1","B2"],["A1","B1","B1"]]],
    ["C · New tag",["Schedule · A1, B1, B2.","Plan · Triangle A1, Circle B1, Circle B3."],[["A1","B1","B2"],["A1","B1","B3"]]],
    ["D · Reordered",["Schedule · A1, B1, B2.","Plan · Circle B2, Triangle A1, Circle B1."],[["A1","B1","B2"],["B2","A1","B1"]]]
  ];
  const question="How many distinct tags have unequal counts?";
  const scenario="Issue R4 lists A1, B1 and B2 exactly once. Its plan shows circle A1, circle B1 and circle B2. The issue legend assigns a triangle to A1 and circles to B1 and B2.";
  const quiz=[
    ["How many tag counts differ?",["One","Zero","Two"],1,"Every tag occurs once in each record."],
    ["Which mark conflicts with the legend?",["B1","B2","A1"],2,"A1 requires the triangle mark under this project legend."],
    ["What does B2 identify here?",["One particular sensor","Every sensor","The issue number"],0,"The shared symbol describes the class. The tag distinguishes the individual."],
    ["Which comparison would detect swapped locations?",["Total marks","Distinct sensor count","Zone recorded for each tag"],2,"The same tags and counts can occupy different locations."],
    ["An older issue uses different marks. Which evidence should guide review?",["The oldest sheet","The legend and schedule for the current issue","The most frequent shape"],1,"A convention must be interpreted within the matching document issue."]
  ];
  const transfer="Construct a second plan that passes the count and symbol tests but fails a location check. State the smallest extra item of evidence that would reveal it.";
  const comparison="Assign B1 to east and B2 to west in the register. Reverse them on the plan and leave both circles intact. A trusted east-zone record for B1 reveals a contradiction. A complete audit still requires every location.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee102-m1-'+s);
  function analyse(data){
    const [schedule,plan]=data;
    const tags=[...new Set([...schedule,...plan])];
    let mismatches=0;
    const trace=tags.map(tag=>{
      const a=plan.filter(x=>x===tag).length,b=schedule.filter(x=>x===tag).length;
      if(a!==b)mismatches++;
      return tag+' · plan '+a+' · schedule '+b+(a===b?' · match':' · review');
    });
    return [mismatches,...trace,'Only tag counts were compared. Check the revision, mark type and location separately.'];
  }
  function lab(){
    return "<h1>Reconcile issue R2</h1><div class=\"read\"><p>All records use the same local legend and issue. Predict the number of distinct tags with unequal counts. Include unexpected tags from the plan as well as missing schedule tags.</p><p>Try the duplicate, the unexpected tag and the reordered plan. For each tag make a row showing plan count and schedule count. Ignore list order.</p></div>"+
      '<form class="ai-form" id="ee102-m1-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE102M1Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee102-m1-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee102-m1-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee102-m1-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee102-m1-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE102M1Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee102-m1-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE102M1Case'];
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
          const choice=Number(test.elements['EE102M1Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
