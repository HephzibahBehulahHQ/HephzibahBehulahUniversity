window.EE102M3=(()=>{
  'use strict';
  const id='EE102-M3';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE102/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Protection principles</h2><p>Does clearing a simulated fault prove that only the affected gallery lost service?</p>"+link(1,'Start module 3')+link(4,'Check module 3')+'</section>';
  const sources=[["IEC 60364-4-43 · Scope of overcurrent protection","https://webstore.iec.ch/en/publication/28432"],["Schneider Electric · Selectivity concept","https://productinfo.se.com/micrologicxuserguide/doca0102-micrologic-x/English/TPC_Selectivity_b5effd44_T001599653.xml"]];
  const notes="<h1>Separate two protection questions</h1><div class=\"read\"><p>The gallery model has two rooms and a shared service. A simulated fault is assigned to one room. Each trial starts independently with both rooms available. The model logs a local response, a shared response, unresolved service or missing evidence.</p><p>Overcurrent protection concerns limiting the harmful effects of excessive current. Selectivity asks which protective device responds. For this fictional case the goal is for the local response to clear the affected room’s fault while the shared service and the other room remain available.</p><p>The status codes are project data. L means the local device alone cleared the event. S means the shared device cleared it and interrupted both rooms. U means the event remained unresolved at the end of the observation. A question mark means no usable record.</p><p>Keep three counts. Confirmed clearances include L and S. Confirmed local-only clearances include just L. Unknown records stay separate. A room going dark cannot identify a device or prove clearance on its own.</p><details class=\"ai-day\"><summary>Could all recorded events clear while the local-only goal fails?</summary><p>Yes. A shared response clears the simulated fault but also interrupts the other room. Report clearance and the effect on the other room separately.</p></details></div>";
  const worked="<h1>Audit four virtual events</h1><div class=\"read\"><p>Read the independent event list L, S, L, ?. The log confirms three clearances, two local-only responses and one unknown outcome. One otherwise unaffected room lost service during the S trial.</p><p>Among the three known responses the local-only fraction is 2/3. Across all four trials, 2/4 are confirmed local-only. These statements use different denominators.</p><p>If the missing record were local-only, the fraction across all trials would rise to 3/4. Otherwise it would stay at 2/4. These are bounds for the recorded batch. They supply no probability for a future event.</p><details class=\"ai-day\"><summary>Does the shared response prove local failure?</summary><p>No. This summary records the outcome. It gives no timing, cause or device history. Keep causal explanations separate from the observed result.</p></details></div>";
  const cases=[
    ["A · Local responses",["Trial sequence · L, L, L, L"],["L","L","L","L"]],
    ["B · Shared interruption",["Trial sequence · L, S, S, L"],["L","S","S","L"]],
    ["C · Missing evidence",["Trial sequence · L, ?, S, ?"],["L","?","S","?"]],
    ["D · No confirmed clearance",["Trial sequence · U, ?, U, ?"],["U","?","U","?"]],
    ["E · Mixed outcomes",["Trial sequence · U, L, S, ?"],["U","L","S","?"]]
  ];
  const question="How many events have confirmed clearance?";
  const scenario="A simulated gallery run records five trials. L means local clearance, S means shared clearance, U means unresolved and ? means missing. The batch is L, U, S, ?, L.";
  const quiz=[
    ["How many clearances are confirmed?",["Three","Two","Four"],0,"The two local responses and the one shared response count."],
    ["How many trials show confirmed interruption of the other room by the shared device?",["Two","One","Three"],1,"Only S documents the shared interruption."],
    ["What fraction is local-only among known outcomes?",["2/5","3/4","2/4"],2,"Retain U as a known outcome and exclude only the missing record."],
    ["What is the highest possible local-only count?",["Three","Four","Five"],0,"Only the unknown record could add to the two confirmed local outcomes."],
    ["Why keep U distinct from a missing record?",["U is a successful test","U records an unresolved event","U proves an equipment defect"],1,"An observation of non-clearance is different from absence of observation."]
  ];
  const transfer="Give two four-event batches with the same number of confirmed clearances but different impacts on the other room. State what extra evidence would be needed to explain the difference.";
  const comparison="L, L, L, L and S, S, L, L both confirm four clearances. The second includes two shared interruptions. Time-aligned simulated event records and the model revision would help investigate why. The batch totals alone cannot identify a cause.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee102-m3-'+s);
  function analyse(data){
    const count=code=>data.filter(x=>x===code).length;
    const local=count('L'),shared=count('S'),unknown=count('?');
    return [local+shared,'Local only '+local+' · Shared '+shared+' · Unresolved '+count('U')+' · Unknown '+unknown+'.',
      'Possible local-only count '+local+' to '+(local+unknown)+' out of '+data.length+'.',
      'Shared clearances also interrupt the other room. No device cause is established.'];
  }
  function lab(){
    return "<h1>Read an event batch</h1><div class=\"read\"><p>Predict how many trials have confirmed clearance, including shared responses. Compare that number with local-only outcomes in the feedback. Every trial is a separate simulation.</p><p>L = local only, S = shared, U = unresolved, ? = record missing. Trace each event and bound the possible number of local-only outcomes.</p></div>"+
      '<form class="ai-form" id="ee102-m3-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE102M3Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee102-m3-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee102-m3-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee102-m3-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee102-m3-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE102M3Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee102-m3-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE102M3Case'];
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
          const choice=Number(test.elements['EE102M3Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
