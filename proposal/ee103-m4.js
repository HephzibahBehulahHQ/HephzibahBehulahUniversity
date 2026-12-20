window.EE103M4=(()=>{
  'use strict';
  const id='EE103-M4';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE103/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Interlocks and fault states</h2><p>How can one gallery screen reject contradictory scene requests and preserve a visible record of the conflict?</p>"+link(1,'Start module 4')+link(4,'Check module 4')+'</section>';
  const sources=[["CODESYS · Statechart tutorial","https://content.helpme-codesys.com/en/CODESYS%20UML/f_uml_sc_tutorial.html"],["CODESYS · Transition conditions","https://content.helpme-codesys.com/en/CODESYS%20UML/_uml_elem_transition.html"]];
  const notes="<h1>Specify the state before reading the output</h1><div class=\"read\"><p>This case concerns two fictional image layers in a screen animation. A software interlock prevents the model from selecting both scenes at once. No machinery, operational safety function or physical control is involved.</p><p>The state after a scan is Idle, Scene A, Scene B or Fault. Start in Idle. An input guard is a condition for taking a transition. Evaluate the following rules in order, exactly once per scan.</p><ol><li>If both scenes are requested, enter Fault regardless of Reset.</li><li>If already in Fault, leave it only when Reset is present and neither scene is requested. That row ends in Idle. Otherwise keep Fault.</li><li>Outside Fault, select a single requested scene or Idle if neither is requested. Reset alone has no extra effect outside Fault.</li></ol><p>Read the output from the new state. Only Scene A produces bits 10. Only Scene B produces 01. Idle and Fault both give 00. Every state therefore satisfies the invariant that the two output bits cannot both be 1.</p><details class=\"ai-day\"><summary>Can an output of 00 identify the state?</summary><p>No. Idle and Fault both hide the scenes. The state history or an explicit fault indicator is needed to tell them apart.</p></details></div>";
  const worked="<h1>Why the scene stays blank</h1><div class=\"read\"><p>Use N for no requests, A and B for one scene, X for both, R for Reset alone and AR for A with Reset. The sequence A, X, AR, R, B starts from Idle.</p><p>A selects Scene A. X enters Fault. AR cannot clear it because A is still requested. R clears it to Idle. The final B then selects Scene B.</p><p>The new states are Scene A, Fault, Fault, Idle and Scene B. The output pairs are 10, 00, 00, 00 and 01. Two scans end in Fault although only one conflict event occurs.</p><details class=\"ai-day\"><summary>What if the programmer handles a single request before checking the existing fault?</summary><p>The AR row might show Scene A even though the recorded conflict has not been cleared. The output would still be one scene at most. Mutual exclusion alone cannot prove correct fault retention.</p></details></div>";
  const cases=[
    ["A · Normal sequence",["Inputs · A, A, N, B, N"],["A","A","N","B","N"]],
    ["B · Conflict retained",["Inputs · A, X, A, N, B"],["A","X","A","N","B"]],
    ["C · Acknowledged",["Inputs · B, X, N, R, A"],["B","X","N","R","A"]],
    ["D · Reset with request",["Inputs · X, AR, B, R, B"],["X","AR","B","R","B"]],
    ["E · Repeated conflict",["Inputs · X, R, X, X, R"],["X","R","X","X","R"]]
  ];
  const question="How many scans end in Fault?";
  const scenario="Start in Idle. Apply N, X, B, AR, R, A. N requests neither scene, X both scenes and AR requests A plus Reset. R alone clears Fault to Idle. Scene A yields 10, Scene B yields 01 and the remaining states yield 00. Record the state after each scan.";
  const quiz=[
    ["What state follows X?",["Scene A","Scene B","Fault"],2,"Contradictory requests have priority over selecting a single scene."],
    ["What happens at AR?",["Fault persists","Scene A appears","The model enters Idle"],0,"Reset is accompanied by a scene request, so the guard for clearing Fault is false."],
    ["How many rows end in Fault?",["One","Three","Four"],1,"Rows 2, 3 and 4 end in Fault. Row 5 ends in Idle."],
    ["Which output follows R alone in this trace?",["10","01","00"],2,"The reset-only row clears Fault to Idle without selecting a scene."],
    ["What can the output mapping alone establish?",["Both scenes are never selected together","Every conflict is resolved eventually","Every blank frame is a fault"],0,"There is no state with output 11. That fact alone does not establish progress or distinguish the blank states."]
  ];
  const transfer="Give two input traces with identical output pairs but different final states. Add a common final request that makes their outputs diverge. Explain why testing only mutual exclusion could miss a faulty reset rule.";
  const comparison="From Idle compare N, N with X, N. Both produce 00 then 00, but the second ends in Fault. Append A. The first selects 10 and the second stays at 00. A faulty reset rule could select just one scene too early and still never produce 11. Test the transition sequence alongside the invariant.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee103-m4-'+s);
  function analyse(data){
    let state='Idle',faults=0;
    const trace=data.map((event,i)=>{
      const old=state;
      if(event==='X')state='Fault';
      else if(old==='Fault')state=event==='R'?'Idle':'Fault';
      else if(event==='A'||event==='AR')state='Scene A';
      else if(event==='B')state='Scene B';
      else state='Idle';
      if(state==='Fault')faults++;
      const bits=state==='Scene A'?'10':state==='Scene B'?'01':'00';
      return 'Scan '+(i+1)+' · '+old+' + '+event+' → '+state+' · '+bits;
    });
    return [faults,...trace,'Conflict inputs '+data.filter(x=>x==='X').length+'. Blank output occurs in both Idle and Fault.'];
  }
  function lab(){
    return "<h1>Replay the scene log</h1><div class=\"read\"><p>Count the scans that end in Fault. Start each sequence in Idle. X requests both scenes, A and B request one, N requests neither, R requests Reset alone and AR requests A with Reset.</p><p>Use the priority table from the explanation. Fault persists until a row with R alone. Record each new state and both output bits. Distinguish the number of conflicting inputs from time spent in Fault.</p></div>"+
      '<form class="ai-form" id="ee103-m4-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE103M4Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee103-m4-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee103-m4-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee103-m4-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee103-m4-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE103M4Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee103-m4-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE103M4Case'];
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
          const choice=Number(test.elements['EE103M4Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
