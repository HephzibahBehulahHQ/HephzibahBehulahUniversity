window.EE103M2=(()=>{
  'use strict';
  const id='EE103-M2';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE103/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Scan cycle and Boolean logic</h2><p>How does placing a pause condition inside one branch change the virtual gallery display?</p>"+link(1,'Start module 2')+link(4,'Check module 2')+'</section>';
  const sources=[["Siemens · Processing the scan cycle","https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/plc-concepts-configuration-and-programming/program-structure/processing-the-scan-cycle-in-run-mode?contentId=uerGrOAaDk76d7aD5~KjZw"],["CODESYS · AND","https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_operator_and.html"],["CODESYS · OR","https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_operator_or.html"],["CODESYS · NOT","https://content.helpme-codesys.com/en/CODESYS%20Development%20System/_cds_operator_not.html"]];
  const notes="<h1>Read a snapshot, then evaluate the rule</h1><div class=\"read\"><p>This virtual programmable logic controller (PLC) reads three Boolean inputs at the start of each scan. A is the timetable request, B is the host request and P is a pause. A value of 1 means true. The computed command is Show.</p><p>Our simplified scan takes one input snapshot, evaluates a rule once and records the result for that same row. This is a calculation log. A published output or returned screen report can have a different timestamp. Actual controllers have specific task and update schedules.</p><p>Inclusive OR is true if either or both requests are true. AND needs both operands true. NOT reverses a Boolean. To allow either request but honour pause in every case, use Show = (A OR B) AND (NOT P).</p><p>There are eight possible snapshots because each of three inputs has two values. When P = 1, all four request combinations produce 0. When P = 0, the request pairs 01, 10 and 11 produce 1. Only 00 produces 0.</p><details class=\"ai-day\"><summary>Could a pulse occur between two identical snapshots?</summary><p>Yes. The trace records only the sampled values. Without intermediate observations, two zero snapshots cannot rule out a short request between them.</p></details></div>";
  const worked="<h1>Find the grouping mistake</h1><div class=\"read\"><p>Compare the required rule (A OR B) AND (NOT P) with A OR (B AND (NOT P)). In the second version a timetable request can turn on Show even when pause is true.</p><p>Try A = 1, B = 0, P = 1. The required rule gives (1 OR 0) AND 0 = 0. The alternative gives 1 OR (0 AND 0) = 1. This one counterexample disproves equivalence.</p><p>Across the whole truth table, the two expressions disagree exactly when A and P are both 1. B can have either value. If A is zero both reduce to B AND (NOT P). If P is zero both reduce to A OR B.</p><details class=\"ai-day\"><summary>Would testing all active requests with P = 0 expose the mistake?</summary><p>No. Both rules reduce to A OR B for those rows. Include a paused timetable request to discriminate between the rules.</p></details></div>";
  const cases=[
    ["A · Timetable only",["A · 0110","B · 0000","P · 0000"],["0110","0000","0000"]],
    ["B · Paused request",["A · 0110","B · 0000","P · 0100"],["0110","0000","0100"]],
    ["C · Both requests",["A · 1100","B · 0110","P · 0010"],["1100","0110","0010"]],
    ["D · Paused throughout",["A · 1111","B · 1111","P · 1111"],["1111","1111","1111"]],
    ["E · No requests",["A · 0000","B · 0000","P · 0110"],["0000","0000","0110"]]
  ];
  const question="How many required Show commands are 1?";
  const scenario="The gallery logs A = 1010, B = 0110 and P = 1001. The command at each scan is (A OR B) AND (NOT P). The alternative is A OR (B AND (NOT P)). The leftmost digit is scan 1.";
  const quiz=[
    ["Which required trace follows?",["1110","0010","0110"],2,"Pause blocks scan 1. A host request permits scan 2 and both requests permit scan 3. Neither requests scan 4."],
    ["Which scan distinguishes the alternative?",["Scan 3","Scan 1","Scan 2"],1,"Only scan 1 has A and P both true."],
    ["What does inclusive OR do at scan 3?",["Returns 1","Returns 0","Retains the previous value"],0,"Both requests are true. Inclusive OR accepts this case."],
    ["How many rows make a full three-input truth table?",["Six","Eight","Four"],1,"Three independent Boolean input choices give 2 × 2 × 2 combinations."],
    ["What does the calculated command establish?",["The screen displayed the image","Every physical pulse was observed","The rule output for the captured inputs"],2,"A model result describes the supplied snapshots only. Separate observations would be needed for display behaviour."]
  ];
  const transfer="Give the smallest set of input rows that exposes both differences between the required and alternative truth tables. Then give one sequence that would fail to expose either difference and explain why.";
  const comparison="In A, B, P order the two differing rows are 101 and 111. Include both to observe the whole difference set. The sequence 000, 010, 100, 110 leaves pause false throughout and cannot reveal the grouping error.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee103-m2-'+s);
  function analyse(data){
    const [a,b,p]=data,correct=[],alternative=[],bad=[];
    for(let i=0;i<a.length;i++){
      const left=a[i]==='1',right=b[i]==='1',pause=p[i]==='1';
      correct.push(Number((left||right)&&!pause));
      alternative.push(Number(left||(right&&!pause)));
      if(correct[i]!==alternative[i])bad.push(i+1);
    }
    return [correct.reduce((v,n)=>v+n,0),'Required · '+correct.join('')+' · Alternative · '+alternative.join(''),
      'Disagreement scans · '+(bad.join(', ')||'none'),
      'Both rules use the same snapshot. The alternative ignores pause for A.'];
  }
  function lab(){
    return "<h1>Trace four snapshots</h1><div class=\"read\"><p>Each column is one scan. Read digits left to right. Predict the number of scans in which the required Show command is 1. Count commands rather than transitions.</p><p>A is timetable, B is host, P is pause. For each column calculate (A OR B) AND (NOT P). Compare with the alternative that checks pause only for B.</p></div>"+
      '<form class="ai-form" id="ee103-m2-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE103M2Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee103-m2-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee103-m2-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee103-m2-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee103-m2-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE103M2Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee103-m2-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE103M2Case'];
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
          const choice=Number(test.elements['EE103M2Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
