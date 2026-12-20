window.EE103M1=(()=>{
  'use strict';
  const id='EE103-M1';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE103/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Inputs and outputs</h2><p>Does a display command prove that the requested image appeared?</p>"+link(1,'Start module 1')+link(4,'Check module 1')+'</section>';
  const sources=[["Siemens · Processing the scan cycle","https://docs.tia.siemens.cloud/r/simatic_s7_1200_g2_manual_collection_enus_20/plc-concepts-configuration-and-programming/program-structure/processing-the-scan-cycle-in-run-mode?contentId=uerGrOAaDk76d7aD5~KjZw"],["Siemens · Process images","https://docs.tia.siemens.cloud/r/en-us/v20/functional-description-of-s7-1200-cpus-s7-1200/memory-areas-s7-1200/system-memory-s7-1200/process-image-input/output-s7-1200/basic-principles-of-process-images-s7-1200"]];
  const notes="<h1>Choose the controller’s point of view</h1><div class=\"read\"><p>A programmable logic controller (PLC) repeatedly evaluates a program. Our simulation shows a gallery screen switching between a blank frame and a picture. There is no physical equipment. A scan is one numbered evaluation in this model.</p><p>An input is information the program reads. An output is a command it produces. One Boolean value, or bit, can be 1 for true or 0 for false. A process image holds a snapshot of values used by a program. Real update timing depends on the controller and task configuration.</p><p>In our fictional signal list, Request is an input from the gallery timetable. Show is the controller output. Visible is a separate input from the simulated screen. A request can be refused, and a command can be issued without a matching report.</p><p>For this exercise assume the screen reports the previous scan’s Show value exactly one scan later. Before scan 1 the command was 0. For every scan compare observed Visible with the preceding Show. Unknown or absent samples would require separate treatment.</p><details class=\"ai-day\"><summary>Why is the feedback an input if it comes from the screen?</summary><p>Direction is relative to the program. The program sends Show to the simulated screen and reads Visible back. Neither signal alone proves that a visitor saw the intended picture.</p></details></div>";
  const worked="<h1>Shift the command by one scan</h1><div class=\"read\"><p>Read the strings from left to right, starting with scan 1. Show is 0110. Observed Visible is 0011. Direct comparison in the same column would flag scans 2 and 4.</p><p>Shift Show one place to the right, prefix 0 for the earlier command and keep four observations. Expected Visible is 0011. Every observed report matches under this timing assumption.</p><p>The final Show value of 0 would be reported in scan 5. The four-row window cannot verify that final response. A matching prefix does not validate the rest of the run.</p><details class=\"ai-day\"><summary>What if the earlier command was unknown?</summary><p>Mark the first comparison unknown and assess the other three. Filling the missing command with zero without evidence could create a false discrepancy.</p></details></div>";
  const cases=[
    ["A · Normal delay",["Show output · 0110","Visible input · 0011"],["0110","0011"]],
    ["B · Early report",["Show output · 0110","Visible input · 0110"],["0110","0110"]],
    ["C · Missing report",["Show output · 0110","Visible input · 0000"],["0110","0000"]],
    ["D · Stale high",["Show output · 0000","Visible input · 1111"],["0000","1111"]],
    ["E · Short command",["Show output · 0100","Visible input · 0010"],["0100","0010"]]
  ];
  const question="How many reports disagree with the one-scan model?";
  const scenario="A simulated gallery screen reports commands one scan late. Initial Show is 0. The output log is 10110 and observed Visible is 01001. Read left to right from scan 1.";
  const quiz=[
    ["Which signal is an input to the controller?",["Show","Visible","The scan number as a display command"],1,"Visible returns information to the controller. Show is the command."],
    ["What report sequence is expected?",["10110","00101","01011"],2,"Start with 0 and copy the first four Show values."],
    ["Which scan disagrees?",["Scan 4","Scan 3","Scan 5"],0,"Scan 4 should report the 1 from scan 3. The observed value is 0."],
    ["Which command has no corresponding observation yet?",["The command at scan 1","The command at scan 5","The command at scan 4"],1,"A one-scan delay puts the final response in scan 6."],
    ["How strong is the mismatch evidence?",["It identifies a failed device","It proves the visitor saw a blank screen","It contradicts the assumed trace relationship"],2,"Timing, logging and response behaviour all need separate evidence."]
  ];
  const transfer="Give a four-scan trace that cannot distinguish a zero-scan report from a one-scan report. Then design a new command history that distinguishes them and predict both outputs.";
  const comparison="With initial 0, Show 0000 yields 0000 under both models. Show 0100 yields 0100 immediately and 0010 with one scan of delay. Aligned timestamps and a recorded initial condition are needed to interpret the difference.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee103-m1-'+s);
  function analyse(data){
    const [cmd,obs]=data,expected=('0'+cmd).slice(0,obs.length);
    const bad=Array.from(obs, (bit,i)=>bit===expected[i]?0:i+1).filter(Boolean);
    return [bad.length,'Expected Visible · '+expected,'Mismatched scans · '+(bad.join(', ')||'none'),
      'The command on scan '+cmd.length+' needs one more observation. The timing rule is a classroom assumption.'];
  }
  function lab(){
    return "<h1>Audit a feedback trace</h1><div class=\"read\"><p>Each position represents one scan, earliest first. Prefix 0 to the command history and compare only the four observed scans. Count mismatches after the one-scan shift.</p><p>Compare records A and B. In record B the strings look identical. Decide which delay model each record supports. Treat the last response as outside the window.</p></div>"+
      '<form class="ai-form" id="ee103-m1-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE103M1Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee103-m1-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee103-m1-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee103-m1-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee103-m1-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE103M1Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee103-m1-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE103M1Case'];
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
          const choice=Number(test.elements['EE103M1Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
