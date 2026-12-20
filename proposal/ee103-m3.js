window.EE103M3=(()=>{
  'use strict';
  const id='EE103-M3';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE103/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Latches timers and counters</h2><p>How can the gallery display stay requested across scans yet register only one completed preview?</p>"+link(1,'Start module 3')+link(4,'Check module 3')+'</section>';
  const sources=[["CODESYS · Reset-dominant latch","https://content.helpme-codesys.com/en/libs/Standard/Current/Bistable-Function-Blocks/RS.html"],["CODESYS · On-delay timer","https://content.helpme-codesys.com/en/libs/Standard/Current/Timer/TON.html"],["CODESYS · Up counter","https://content.helpme-codesys.com/en/libs/Standard/Current/Counter/CTU.html"]];
  const notes="<h1>Remember a request and count its completion</h1><div class=\"read\"><p>This model reads one row per scan of a virtual gallery display. Each row gives time in seconds and two Boolean inputs, Set and Reset. The stored request, Ready flag and completion count all start at zero.</p><p>First update the latch, a stored Boolean. Reset clears the request even when Set is also 1. Otherwise Set makes the request 1. With neither input active, the latch retains its previous value.</p><p>Next apply a two-second on-delay. At the first scan with an active latch, record the time. Ready becomes 1 on the first observation at least two seconds later while the latch stays active. When the latch clears, erase the start time and set Ready to 0 immediately.</p><p>Finally increment the cumulative count only on a rising edge of Ready, a change from 0 to 1. Reset here clears the request and its timing, not the cumulative count. The order of these operations is part of the model.</p><details class=\"ai-day\"><summary>Do three active scans always imply two seconds have elapsed?</summary><p>No. At 0, 0.2 and 0.5 seconds, three observations span only half a second. Use timestamps. Even perfectly regular samples span one fewer interval than their count.</p></details></div>";
  const worked="<h1>Find the second rising edge</h1><div class=\"read\"><p>Read times 0, 1, 2, 3, 4 and 6 seconds. Set is 100010 and Reset is 000100, with one digit per time. The latch trace is 111011.</p><p>At time 0 the timer starts. At time 2 Ready first rises. Reset at time 3 clears the latch and timer. Set at time 4 starts the second interval. Ready rises again at time 6.</p><p>Ready is 001001. The cumulative counts are 0, 0, 1, 1, 1, 2. Compare the number of Ready rows with the number of edges in a longer uninterrupted interval.</p><details class=\"ai-day\"><summary>What if Reset and the two-second threshold coincide?</summary><p>The model applies Reset first. The timer therefore sees an inactive request on that scan. There is no Ready edge for the interrupted interval.</p></details></div>";
  const cases=[
    ["A · Held request",["Times in seconds · 0, 1, 2, 3, 4, 5","Set · 100000","Reset · 000000"],[[0,1,2,3,4,5],"100000","000000"]],
    ["B · Interrupted",["Times in seconds · 0, 1, 2, 3, 4, 5","Set · 100100","Reset · 001000"],[[0,1,2,3,4,5],"100100","001000"]],
    ["C · Two runs",["Times in seconds · 0, 1, 2, 3, 4, 6","Set · 100010","Reset · 000100"],[[0,1,2,3,4,6],"100010","000100"]],
    ["D · Simultaneous",["Times in seconds · 0, 1, 2, 3, 4, 5","Set · 100000","Reset · 100000"],[[0,1,2,3,4,5],"100000","100000"]],
    ["E · Uneven clock",["Times in seconds · 0, 0.2, 0.5, 1, 1.5, 1.9","Set · 100000","Reset · 000000"],[[0,0.2,0.5,1,1.5,1.9],"100000","000000"]]
  ];
  const question="How many Ready rising edges occur?";
  const scenario="The gallery logs times 0, 1, 2, 3, 4, 5 and 6 seconds. Set is 1000100. Reset is 0001000. Start with zero state. Reset wins, then update the two-second on-delay, then count rising edges. The count survives Reset.";
  const quiz=[
    ["When does Ready first become 1?",["At 1 s","At 2 s","At 3 s"],1,"The first active observation at zero starts the timer. Two seconds have elapsed at time 2."],
    ["What is the stored request at 3 s?",["0","1","Unknown"],0,"Reset at time 3 clears the request before the timer update."],
    ["Which trace represents Ready?",["1110111","0110011","0010001"],2,"Only times 2 and 6 satisfy the delay after the respective starts."],
    ["What is the final count?",["One","Two","Three"],1,"The first edge remains counted when the latch clears. The second occurs at time 6."],
    ["If both Set and Reset were 1 at 4 s, which conclusion follows?",["The second interval would never start in this trace","The counter would reset","The timer would ignore Reset"],0,"Reset wins at time 4 and no later Set is present. The first count remains."]
  ];
  const transfer="Construct two four-scan records with identical input bits but different final counts. Then give a case where counting every high Ready sample overstates the number of completions.";
  const comparison="Use Set 1000 and Reset 0000. Times 0, 1, 2, 3 give Ready 0011 and one rising edge. Times 0, 0.2, 0.4, 0.6 give Ready 0000. The first record has two high samples for a single completion. The timing rule depends on elapsed time and the observed scan instants.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee103-m3-'+s);
  function analyse(data){
    const [times,set,reset]=data;
    let active=false,start=null,previous=false,count=0;
    const trace=times.map((time,i)=>{
      active=reset[i]!=='1'&&(set[i]==='1'||active);
      if(!active)start=null;
      else if(start===null)start=time;
      const ready=active&&time-start>=2;
      if(ready&&!previous)count++;
      previous=ready;
      return time+' s · Latch '+Number(active)+' · Ready '+Number(ready)+' · Count '+count;
    });
    return [count,...trace,'Reset clears the timed request. The count survives across requests within one record.'];
  }
  function lab(){
    return "<h1>Trace the latch and timer</h1><div class=\"read\"><p>Predict the final cumulative count. Use the timestamps rather than assuming a fixed scan period. Reset dominates Set. Ready rises after at least two active seconds and counts only once per continuous active interval.</p><p>Record A and E have identical inputs. Compare their timestamps. Record D tests simultaneous inputs. Start each record with fresh state.</p></div>"+
      '<form class="ai-form" id="ee103-m3-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE103M3Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee103-m3-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee103-m3-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee103-m3-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee103-m3-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE103M3Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee103-m3-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE103M3Case'];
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
          const choice=Number(test.elements['EE103M3Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
