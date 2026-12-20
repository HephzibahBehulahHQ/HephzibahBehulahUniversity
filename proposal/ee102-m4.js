window.EE102M4=(()=>{
  'use strict';
  const id='EE102-M4';
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE102/'+id+'-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Inspection documentation</h2><p>Can a complete inspection file still contain an unresolved exception?</p>"+link(1,'Start module 4')+link(4,'Check module 4')+'</section>';
  const sources=[["IEC 60364-6:2016 · Verification scope","https://webstore.iec.ch/en/publication/24656"],["IEC 81346-1 · Object references","https://webstore.iec.ch/en/publication/64021"]];
  const notes="<h1>Follow the evidence to its issue</h1><div class=\"read\"><p>This exercise reviews fictional inspection summaries for gallery issue R3. No physical inspection occurs. Identify the expected objects from the current schedule before counting records. The scope contains A1, B1 and B2.</p><p>Each row contains a tag, a document revision, a recorded finding and an evidence reference. OK means the simulated record describes no exception. ISSUE documents an exception. A dash means no reference. References are identifiers in this case, not actual attachments.</p><p>For this project, documentation is complete for a tag only if exactly one current row exists and contains a finding and an evidence reference. Earlier revisions remain in the history. Two current rows require reconciliation, even when one says OK.</p><p>Track open findings separately. An ISSUE with a reference can satisfy the documentation rule while the issue itself remains open. A record without a reference cannot support a conclusion about the object. These classroom rules are not an inspection standard.</p><details class=\"ai-day\"><summary>Would three rows guarantee coverage of three objects?</summary><p>No. A tag might repeat, a row might belong to an earlier revision or a reference might be missing. Match the scope one object at a time.</p></details></div>";
  const worked="<h1>Audit the gallery records</h1><div class=\"read\"><p>The schedule expects A1, B1 and B2 at R3. A1 has an R2 entry only. B1 has R3, ISSUE, E7. B2 has R3, OK, with no reference.</p><p>A1 needs current evidence. B1 has a complete current record with an open exception. B2 lacks a reference. That gives one complete record out of three expected tags, and one explicitly documented exception.</p><p>An audit note should identify the revision, the affected tag, the observed gap and the next evidence request. Preserve R2 in the history. Request an R3 record for A1, the missing B2 reference and a separate resolution record for B1.</p><details class=\"ai-day\"><summary>If B2 gains its reference, does B1 close?</summary><p>No. B2’s documentation changes only its own coverage. A separate resolution is needed to address the B1 finding.</p></details></div>";
  const cases=[
    ["A · Baseline",["A1 R3 OK E1","B1 R3 OK E2","B2 R3 OK E3"],["A1 R3 OK E1","B1 R3 OK E2","B2 R3 OK E3"]],
    ["B · Stale and missing",["A1 R2 OK E1","B1 R3 OK E2"],["A1 R2 OK E1","B1 R3 OK E2"]],
    ["C · Documented exception",["A1 R3 OK E1","B1 R3 ISSUE E2","B2 R3 OK E3"],["A1 R3 OK E1","B1 R3 ISSUE E2","B2 R3 OK E3"]],
    ["D · Conflicting records",["A1 R3 OK E1","B1 R3 OK E2","B1 R3 ISSUE E4","B2 R3 OK -"],["A1 R3 OK E1","B1 R3 OK E2","B1 R3 ISSUE E4","B2 R3 OK -"]],
    ["E · History retained",["A1 R2 ISSUE E0","A1 R3 OK E1","B1 R3 OK E2","B2 R3 ISSUE E3"],["A1 R2 ISSUE E0","A1 R3 OK E1","B1 R3 OK E2","B2 R3 ISSUE E3"]]
  ];
  const question="How many expected tags have complete R3 documentation?";
  const scenario="The current gallery issue is R5. Expect one referenced row each for T1, T2 and T3. T1 has R4 OK E1 and R5 ISSUE E2. T2 has only R5 OK with a missing reference. T3 has R5 OK E3. Use the same one-current-row rule.";
  const quiz=[
    ["How many tags have complete current records?",["One","Three","Two"],2,"T1 and T3 have one R5 finding with a reference each."],
    ["Which current tag needs an evidence reference?",["T2","T1","T3"],0,"T2 has a recorded finding but no evidence identifier."],
    ["What does T1 show?",["No current record","A documented current exception","A resolved finding"],1,"The R5 ISSUE entry is referenced. Its resolution remains open."],
    ["What should happen to R4?",["Retain it as history","Use it to override R5","Count it twice"],0,"Separate history preserves the evidence trail without inflating the current count."],
    ["What follows if all references are supplied?",["All exceptions disappear","The physical installation is approved","Documentation coverage can be recalculated"],2,"Reference presence alone cannot demonstrate resolution or physical condition."]
  ];
  const transfer="Write a short handover distinguishing the T1 and T2 actions. Describe how to handle a second R5 row for T1 that says OK but contains no link to the original finding.";
  const comparison="Keep T1 ISSUE E2 visible and ask for linked resolution evidence. Request the missing reference for T2. A second unlinked T1 row creates a conflict under the project rule. Preserve both, document the discrepancy and seek an authorised revision before recounting.";
  const notice='Fictional classroom model. Work only with the supplied records. No physical work, real equipment checks or approval are involved.';
  const find=s=>document.getElementById('ee102-m4-'+s);
  function analyse(data){
    const current=data.map(row=>row.split(' ')).filter(row=>row[1]==='R3');
    let complete=0;
    const trace=['A1','B1','B2'].map(tag=>{
      const rows=current.filter(row=>row[0]===tag);
      if(!rows.length)return tag+' · missing current row';
      if(rows.length!==1)return tag+' · reconcile duplicate current rows';
      const [, ,finding,ref]=rows[0];
      if(!ref||ref==='-'||!['OK','ISSUE'].includes(finding))return tag+' · incomplete evidence';
      complete++;
      return tag+' · documented '+finding+' · '+ref;
    });
    const flags=current.filter(row=>row[2]==='ISSUE').length;
    return [complete,...trace,'R3 rows marked ISSUE · '+flags+'. Retain flags even on conflicting rows. This count cannot grant approval.'];
  }
  function lab(){
    return "<h1>Build an exception register</h1><div class=\"read\"><p>For A1, B1 and B2, count tags having exactly one R3 row with a recorded finding and an evidence reference. Include an ISSUE row if it meets those conditions. A dash means missing evidence.</p><p>Fields appear in the order tag, revision, finding, reference. Compare the duplicate case with the historical one. Record the difference between incomplete documentation and a documented issue.</p></div>"+
      '<form class="ai-form" id="ee102-m4-lab"><fieldset><legend>Select a record</legend>'+
      cases.map(([label],i)=>'<label><input required name="EE102M4Case" type="radio" value="'+i+'" '+(i===0?'checked':'')+'> '+label+'</label>').join('')+
      '</fieldset><div class="ai-day" id="ee102-m4-data" aria-live="polite"></div>'+
      '<label>'+question+' Enter a whole number from 0 to 9999.<input type="number" step="1" min="0" max="9999" required id="ee102-m4-guess" style="display:block;box-sizing:border-box;max-width:100%;padding:.55rem;font:inherit"></label>'+
      '<button>Check prediction</button> <button type="reset">Restore first record</button></form><section class="ai-form" id="ee102-m4-result"></section>';
  }
  function assessment(){
    return '<h1>Review a new case</h1><div class="read"><p>'+scenario+'</p><p>Only the choices are scored. This practice carries no credit. Use fictional details only.</p></div>'+
      '<form class="ai-form" id="ee102-m4-test">'+quiz.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="EE102M4Q'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
      '<h2>Defend your reasoning</h2><label>'+transfer+' Name your source and one limitation.<textarea maxlength="1800" rows="5" required></textarea></label><button>Check answers</button></form><section class="ai-form" id="ee102-m4-feedback"></section>';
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
      const box=find('result'),guess=find('guess'),group=form.elements['EE102M4Case'];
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
          const choice=Number(test.elements['EE102M4Q'+i].value),ok=choice===key;
          if(ok)score++;
          return prompt+' You chose '+options[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+options[key]+'. ')+why;
        });
        show(feedback,score+'/'+quiz.length+' · Self-check',[scenario,...lines,transfer,'Compare your reasoning. '+comparison,'The note is unscored. Revise any answer and check again to retry.'],'answers','Your note\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
