(() => {
  'use strict';
  const base = 'https://fqcbfnktdvqojyezxeis.supabase.co';
  const apikey = 'sb_publishable_kUwuugYcMSOUVfSicQE1TQ_2j_B6P8o';
  const dialog = document.querySelector('#member');
  const panel = dialog.querySelector('section');
  const status = dialog.querySelector('output');
  const el = id => dialog.querySelector('#'+id);
  let address='', stage='email', token='', revision=null, record=null, module='EE101-M1';
  let request=null, next=0, timer, expiry, expiresAt, generation=0;

  function note(message){
    const target=stage==='summary'?el('summary-status'):status;
    target.textContent=message;
  }
  function cooldown(){
    clearInterval(timer);
    const send = el('send');
    if (!send) return;
    const update=()=>{
      const seconds=Math.ceil((next-Date.now())/1000);
      send.disabled=!!request || seconds>0;
      send.textContent=seconds>0 ? 'Wait '+seconds+' s' : stage==='code'?'Resend code':'Send sign-in code';
      if(seconds<=0)clearInterval(timer);
    };
    timer=setInterval(update,500);
    update();
  }
  function show(){
    note('');
    if(stage==='email'){
      panel.innerHTML='<p>For active University members only. Registration is closed. Use your existing email to access private Electrical Foundations files and study progress. You can study and download lab work without signing in.</p><form><label>Email address<input id="address" type="email" autocomplete="email" maxlength="254" required></label><button id="send">Send sign-in code</button></form>';
      el('address').value=address;
      panel.querySelector('form').onsubmit=e=>{e.preventDefault();address=el('address').value.trim();sendCode()};
    }else if(stage==='code'){
      panel.innerHTML='<p>If your email is registered, enter the Hephzibah Behulah code sent to <strong></strong>.</p><form><label>Email code<input id="otp" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9]{6,10}" maxlength="10" required></label><button>Verify code</button></form><button id="send"></button><button id="back">Change email</button>';
      panel.querySelector('strong').textContent=address;
      el('back').onclick=()=>{stage='email';show()};
      el('send').onclick=sendCode;
      panel.querySelector('form').onsubmit=e=>{e.preventDefault();verify(el('otp').value)};
    }else{
      panel.innerHTML='<p><strong></strong> · Closing clears this tab’s sign-in. Downloads remain on this device.</p><button id="progress-summary">My EE101 progress summary</button><button id="progress">My study progress</button><button id="start-portfolio">Start a portfolio from cloud records</button><button id="receipts">EE101 submission receipts</button><button id="find-review">Review and appeals</button><button id="award">My EE101 certificate</button><label>Electrical Foundations<select id="module">'+[1,2,3,4].map(n=>'<option>EE101-M'+n+'</option>').join('')+'</select></label><button id="read">Check cloud copy</button><div id="copy"></div><button id="exit">Sign out</button>';
      panel.querySelector('strong').textContent=address;
      el('progress-summary').onclick=openSummary;
      el('start-portfolio').onclick=startPortfolio;
      el('award').onclick=()=>{if(!el('local')?.files.length||confirm('Leave the selected file on this device?'))run(CertificateCheck.mine)};
      el('find-review').onclick=()=>{if(!el('local')?.files.length||confirm('Leave the selected file on this device?'))findReview()};
      el('receipts').onclick=()=>{if(!el('local')?.files.length||confirm('Leave the selected practice file without uploading it?'))run(send=>receipts(send))};
      el('progress').onclick=()=>{if(!el('local')?.files.length || confirm('Leave the selected file on this device without uploading it?'))run(send=>checklist(send))};
      if(request)panel.querySelectorAll('input,button,select').forEach(x=>x.disabled=true);
      el('module').value=module;
      el('module').onchange=()=>{module=el('module').value;revision=record=null;el('copy').replaceChildren();note('')};
      el('read').onclick=()=>cloud();
      el('exit').onclick=()=>dialog.close();
    }
    cooldown();
    panel.querySelector('input,select')?.focus();
  }

  // Use only existing read operations. Keep response documents, identifiers and
  // certificate codes out of the summary DOM and its navigation handlers.
  function openSummary(){
    if(request||stage!=='files')return;
    if(el('local')?.files.length&&!confirm('Leave the selected file on this device without uploading it?'))return;
    record=revision=null;
    note('');
    stage='summary';
    panel.innerHTML='<h3 tabindex="-1">EE101 · My progress summary</h3>'+
      '<p id="summary-status" role="status" aria-atomic="true"></p>'+
      '<button id="summary-refresh" aria-describedby="summary-status">Refresh summary</button> <button id="summary-back">Back to files</button>'+
      '<button type="button" id="summary-checklist" aria-describedby="summary-study">Open My study progress</button>'+
      '<p>These are separate private records. Study, practice and submissions do not establish eligibility for a certificate. Enrolment is closed.</p>'+
      '<h4>Study checklist</h4><p id="summary-study"></p>'+
      '<h4>Loaded divider assignment</h4><p id="summary-attempt"></p>'+
      '<h4>Feedback on that attempt</h4><p id="summary-feedback"></p>'+
      '<h4>Course certificate</h4><p id="summary-award"></p>';
    el('summary-back').onclick=()=>{stage='files';show();cloud()};
    el('summary-refresh').onclick=loadSummary;
    el('summary-checklist').onclick=openChecklistFromSummary;
    panel.querySelector('h3').focus();dialog.scrollTop=0;
    loadSummary();
  }
  async function openChecklistFromSummary(){
    const button=el('summary-checklist');
    if(request||stage!=='summary'||!dialog.open||!token||button!==this)return;
    if(Date.now()>=expiresAt){dialog.close();return}
    if(!navigator.onLine){
      note('Offline. Reconnect to open your saved checklist.');
      el('summary-status').scrollIntoView({block:'nearest'});
      return;
    }
    await run(async(post,current)=>{
      note('Opening your saved checklist…');
      // Read the latest revision through the normal checklist path. Never send
      // checklist selections or a revision when opening the editor.
      await checklist(async(path,body)=>{
        const response=await post(path,body);
        if(!current()||stage!=='summary'||!dialog.open||!button.isConnected)return null;
        if(Date.now()>=expiresAt){dialog.close();return null}
        return response;
      });
      if(current()&&stage==='progress'&&dialog.open){
        const heading=panel.querySelector('h3');
        heading.tabIndex=-1;
        heading.focus();
        dialog.scrollTop=0;
      }
    });
    if(button.isConnected&&dialog.open&&stage==='summary')el('summary-status').scrollIntoView({block:'nearest'});
  }
  async function loadSummary(){
    if(request||stage!=='summary'||!dialog.open)return;
    const refresh=el('summary-refresh');
    const fields=['study','attempt','feedback','award'].map(id=>el('summary-'+id));
    const unavailable='Unavailable. Refresh to check again.';
    const online=navigator.onLine;
    for(const field of fields)field.textContent=online?'Checking…':unavailable;
    if(!online)note('Offline. Reconnect and refresh the summary.');
    else await run(readSummary);
    // A close or account switch can replace this dialog while reads are pending.
    if(!refresh.isConnected||!dialog.open||stage!=='summary')return;
    for(const field of fields)if(field.textContent==='Checking…')field.textContent=unavailable;
    if(document.activeElement===refresh)refresh.scrollIntoView({block:'nearest'});
  }
  async function readSummary(post,current){
    const active=()=>current()&&stage==='summary'&&dialog.open&&Date.now()<expiresAt;
    const date=value=>typeof value==='string'&&Number.isFinite(Date.parse(value))?new Date(value).toLocaleString():'';
    let limited=false;
    const read=async(name,body)=>{
      let reply;
      try{reply=await post('/functions/v1/hephzibah-university-'+name,body)}
      catch{return null}
      if(!active())return null;
      if(!reply){limited=true;return null}
      if(reply.code===401||(name==='practice'&&reply.code===403)){
        end();show();note('An active membership and a current sign-in are required.');return null;
      }
      return reply;
    };
    const progress=await read('practice',{action:'progress',course:'EE101'});
    if(!active()||!progress?.ok){
      if(active()&&!limited)note('Could not confirm your study record. Refresh to try again.');
      return;
    }
    const p=progress.data;
    const rows={};
    if(p?.status==='empty')rows.study='No saved checklist. Open My study progress to begin.';
    else if(p?.status==='ok'&&Array.isArray(p.reviewed)&&p.reviewed.every(id=>typeof id==='string'&&/^EE101-M[1-4]-L[1-4]$/.test(id))&&
      new Set(p.reviewed).size===p.reviewed.length&&Number.isSafeInteger(p.revision)&&p.revision>0&&date(p.savedAt)){
      rows.study=p.reviewed.length+' of 16 lessons marked studied. Saved '+date(p.savedAt)+'. '+
        (p.reviewed.length===16?'Review your device portfolio separately.':'Open My study progress to resume.');
    }
    const [submission,certificate]=await Promise.all([
      read('receipt',{action:'latest'}),read('certificate',{action:'mine'})
    ]);
    if(!active())return;
    const item=submission?.data;
    if(submission?.code===403){
      rows.attempt='Unavailable. An active membership and EE101 enrolment are required.';
      rows.feedback='Unavailable without access to the assignment.';
    }else if(submission?.ok&&item?.status==='empty'){
      rows.attempt='No submitted attempts. Device drafts stay separate.';
      rows.feedback='No attempt to review.';
    }else if(submission?.ok&&item?.status==='ok'&&Number.isSafeInteger(item.attempt)&&item.attempt>0&&
        typeof item.receipt==='string'&&item.receipt&&date(item.submittedAt)){
      rows.attempt='Attempt '+item.attempt+' received '+date(item.submittedAt)+'. Open EE101 submission receipts for details.';
      if(!limited){
        const result=await read('review',{receipt:item.receipt,operation:'read'});
        if(!active())return;
        const review=result?.data;
        if(result?.ok&&review?.status==='ok'&&review.role==='learner'&&review.attempt===item.attempt&&Array.isArray(review.history)){
          const event=review.history.at(-1);
          const labels={approve:'Feedback released',appeal:'Appeal recorded',resolve:'Appeal resolved'};
          if(!review.history.length)rows.feedback='No feedback has been released for this attempt.';
          else if(Object.hasOwn(labels,event?.event)&&date(event.recordedAt)){
            rows.feedback=labels[event.event]+' · '+date(event.recordedAt)+'. See View feedback and appeals under EE101 submission receipts.';
          }
        }
      }
    }
    const award=certificate?.data;
    const labels={valid:'Valid',held:'On hold',revoked:'Revoked'};
    if(certificate?.ok&&award?.status==='unknown')rows.award='No EE101 certificate on record.';
    else if(certificate?.ok&&Object.hasOwn(labels,award?.status)&&date(award.issuedAt)){
      rows.award=labels[award.status]+' · Issued '+date(award.issuedAt)+'. Open My EE101 certificate for details.';
    }
    for(const [id,text] of Object.entries(rows))el('summary-'+id).textContent=text;
    if(!limited)note(Object.keys(rows).length===4?
      'Summary checked. Return to files for details.':'Some records are unavailable. Refresh to try again.');
  }

  function startPortfolio(){
    if(request||stage!=='files')return;
    if(el('local')?.files.length&&!confirm('Leave the selected file on this device without uploading it?'))return;
    record=revision=null;
    stage='portfolio';
    panel.innerHTML='<h3>Start an EE101 portfolio</h3>'+
      '<p>Check your saved Module 2 divider and Module 4 meter records. You can download the available trials, predictions and notes together. This does not change your cloud files or submit work.</p>'+
      '<button id="collect-records">Check both cloud records</button><ul id="record-summary"></ul>'+
      '<div id="draft-actions" hidden><p>Use a private device. Your notes stay in the downloaded file. Add your editable circuit and written report in the portfolio after signing out.</p>'+
      '<button id="collect-download">Download portfolio draft</button></div>'+
      '<button id="collect-back">Back to files</button>';
    note('');
    el('collect-back').onclick=()=>{stage='files';show();cloud()};
    el('collect-records').onclick=()=>run(async(post,current)=>{
      const list=el('record-summary'),actions=el('draft-actions'),save=el('collect-download');
      list.replaceChildren();actions.hidden=true;save.onclick=null;el('collect-open')?.remove();
      const records=[],summary=[];
      for(const number of [2,4]){
        const reply=await post('/functions/v1/hephzibah-university-practice',
          {action:'read',module:'EE101-M'+number});
        if(!reply||!current()||stage!=='portfolio'||!dialog.open)return;
        if(!reply.ok){
          if(reply.code===401||reply.code===403){end();show();note('An active University membership and a current sign-in are required.');return}
          note('Could not check both records. Try again before downloading.');return;
        }
        const data=reply.data;
        if(data?.status==='empty'){records.push(null);summary.push('Module '+number+' · No cloud record');continue}
        if(data?.status!=='ok'||!data.document||!Number.isSafeInteger(data.revision)||data.revision<1){
          note('Could not confirm the Module '+number+' record. Check the original file.');return;
        }
        records.push(data.document);
        summary.push('Module '+number+' · Revision '+data.revision);
      }
      let draft;
      try{draft=window.EE101Portfolio.fromRecords(...records)}
      catch{note('These records could not be opened. Check each module file separately.');return}
      const counts=[draft.divider?.readings.length,draft.meter?.trials.length];
      summary.forEach((value,i)=>{
        const li=document.createElement('li');
        li.textContent=value+(records[i]?' · '+counts[i]+(counts[i]===1?' trial':' trials'):'');
        list.append(li);
      });
      if(!records.some(Boolean)){note('No records found. Save a Module 2 or Module 4 file first.');return}
      actions.hidden=false;
      note(records.every(Boolean)?'Both records are ready.':'One record is available. You can add the other on your device.');
      save.onclick=()=>{
        if(!current()||stage!=='portfolio'||!dialog.open||request||Date.now()>=expiresAt)return;
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([JSON.stringify(draft)],{type:'application/json'}));
        a.download='EE101-portfolio-v1.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
        note('Download requested. Sign out, open Build a portfolio on this device on the EE101 course page and select your downloaded draft.');
        if(location.hash!=='#/portfolio/EE101'&&!el('collect-open')){
          const open=document.createElement('button');
          open.id='collect-open';open.textContent='Sign out and open portfolio';
          open.onclick=()=>{
            if(request||!dialog.open||!current()||stage!=='portfolio'||location.hash==='#/portfolio/EE101')return;
            dialog.addEventListener('close',()=>{if(!dialog.open&&stage==='email'&&!token)location.hash='#/portfolio/EE101'},{once:true});
            dialog.close();
          };
          actions.append(open);
        }
      };
    });
    el('collect-records').focus();
  }

  function end(){
    changed=false;
    generation++;
    request?.abort();request=null;
    clearTimeout(expiry);clearInterval(timer);
    const previous=token;
    stage='email';address=token='';record=revision=null;module='EE101-M1';
    panel.replaceChildren();note('');
    if(previous)fetch(base+'/auth/v1/logout?scope=local',{
      method:'POST',headers:{apikey,Authorization:'Bearer '+previous},keepalive:true
    }).catch(()=>{});
  }
  async function run(work){
    if(request)return;
    if(!navigator.onLine){note(stage==='progress'?'Offline. Download your checklist before the window closes.':'Offline. Keep your downloaded file and try again when connected.');return}
    const id=generation;
    request=new AbortController();
    const active=request;
    const focus=document.activeElement;
    const timeout=setTimeout(()=>active.abort(),18000);
    panel.querySelectorAll('input,button,select').forEach(x=>x.disabled=true);
    note(stage==='summary'?'Checking your EE101 records…':'Working…');
    try{
      await work(async(path,body)=>{
        const response=await fetch(base+path,{method:'POST',signal:active.signal,cache:'no-store',redirect:'error',
          headers:{apikey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},
          body:JSON.stringify(body)});
        const data=await response.json();
        if(id!==generation || active.signal.aborted)throw Error();
        if(response.status===429){
          const retry=response.headers.get('Retry-After');
          const seconds=Number(retry)||Math.ceil((Date.parse(retry)-Date.now())/1000)||60;
          next=Date.now()+Math.max(1,seconds)*1000;
          note('Request limit reached. Wait before trying again.');
          return null;
        }
        return {code:response.status,ok:response.ok,data};
      },()=>id===generation && !active.signal.aborted);
    }catch{
      if(id===generation)note(stage==='summary'?'Summary unavailable. Refresh to try again.':stage==='progress'?'Progress unconfirmed. Review before retrying.':stage==='files'?'Request unconfirmed. Keep your file and check the cloud copy before retrying.':'Request unconfirmed. Check your connection and your email.');
    }finally{
      clearTimeout(timeout);
      if(id===generation){
        if(stage==='summary'&&active.signal.aborted)note('Summary timed out. Refresh to try again.');
        request=null;
        panel.querySelectorAll('input,button,select').forEach(x=>x.disabled=false);
        cooldown();
        if(focus?.isConnected && panel.contains(focus) && !focus.disabled)focus.focus({preventScroll:true});
        else if(!panel.contains(document.activeElement))panel.querySelector('input,select,summary,button:enabled')?.focus({preventScroll:true});
      }
    }
  }
  let changed=false;
  const leave=()=>!changed || confirm(stage==='review'?'Discard your unsent review edits?':'Leave without saving your study checklist?');
  dialog.addEventListener('cancel',e=>{if(!leave())e.preventDefault()});
  dialog.querySelector('form').addEventListener('submit',e=>{if(!leave())e.preventDefault()});
  window.addEventListener('beforeunload',e=>{if(changed){e.preventDefault();e.returnValue=true}});

  function wireChecklistImport(boxes,refresh,setImportPending){
    const picker=el('import-checklist'),preview=el('checklist-preview');
    const summary=el('checklist-summary'),list=el('checklist-additions');
    const session=generation;
    let ticket=0, additions=[];
    function reset(){
      ticket++;
      additions=[];
      preview.hidden=true;
      list.replaceChildren();
      summary.textContent='';
      setImportPending(false);
    }
    picker.onchange=async()=>{
      const file=picker.files[0];
      picker.value='';
      if(!file)return;
      reset();
      const id=ticket;
      setImportPending(true);
      const current=()=>session===generation&&dialog.open&&stage==='progress'&&picker.isConnected&&id===ticket;
      try{
        const marks=await window.EEStudyPlan.readChecklist(file);
        if(!current())return;
        additions=boxes.filter(b=>!b.checked&&marks.has(b.value));
        if(!additions.length){
          note('No new lessons in this checklist. Your selections are unchanged.');
          return;
        }
        summary.textContent='Review '+additions.length+' new '+(additions.length===1?'lesson':'lessons')+' before adding to your selections.';
        additions.forEach(box=>{
          const item=document.createElement('li');
          item.textContent=box.value+' · '+box.parentElement.textContent;
          list.append(item);
        });
        preview.hidden=false;
        note('No changes yet. Choose Add lessons or Cancel import.');
        summary.focus();
      }catch{
        if(current())note('Choose an unmodified EE101 checklist (.txt) up to 16 KB. Your selections are unchanged.');
      }finally{
        if(current()&&preview.hidden)setImportPending(false);
      }
    };
    el('add-lessons').onclick=()=>{
      if(!additions.length)return;
      additions.forEach(box=>{box.checked=true});
      reset();
      refresh();
      picker.focus();
    };
    el('cancel-import').onclick=()=>{
      reset();
      refresh();
      picker.focus();
    };
    return reset;
  }

  async function checklist(post,update){
    const res=await post('/functions/v1/hephzibah-university-practice',
      {action:'progress',course:'EE101',...update});
    if(!res)return;
    if(!res.ok){
      if(res.code===401||res.code===403){
        end();show();note('Sign in again to check your saved progress.');return;
      }
      note(res.code===409?'Progress changed elsewhere. Review your selections before reloading.':
        'Progress unconfirmed. Keep this window open and check your connection.');
      return;
    }
    const data=res.data;
    const empty=data.status==='empty';
    if(!empty && (data.status!=='ok'||!Array.isArray(data.reviewed)||!Number.isSafeInteger(data.revision)))throw Error();
    const version=empty?0:data.revision;
    const checked=new Set(empty?[]:data.reviewed);
    const course=window.HB_CURRICULUM.faculties.flatMap(f=>f.departments).flatMap(d=>d.courses).find(c=>c.id==='EE101');
    stage='progress';changed=false;
    panel.innerHTML='<h3>Electrical Foundations</h3><p>Tick lessons you have studied. Your checklist is private to your account. These marks carry no academic credit.</p><p id="deadline"></p><button id="backup">Download checklist</button>'+
      '<label>Import checklist (.txt)<input id="import-checklist" type="file" accept=".txt,text/plain"></label>'+
      '<p>Review new lessons before adding them. Your current selections stay checked. Choose Save progress to update your account.</p>'+
      '<div id="checklist-preview" hidden><p id="checklist-summary" tabindex="-1"></p><ul id="checklist-additions"></ul>'+
      '<button id="add-lessons">Add lessons</button><button id="cancel-import">Cancel import</button></div>'+
      '<strong id="total"></strong><progress max="16" aria-labelledby="total"></progress><div id="modules"></div>'+
      '<div id="portfolio-next" hidden><p>All 16 lessons are marked studied. This checklist carries no credit. Your portfolio is separate. Start a draft or choose EE101-portfolio-v1.json from your device. No account data will be copied.</p>'+
      '<button type="button" id="open-portfolio">Sign out and open your device portfolio</button></div>'+
      '<button id="save-progress">Save progress</button> <button id="reload-progress">Reload</button> <button id="files">Back to files</button>';
    el('deadline').textContent='This window closes at '+new Date(expiresAt).toLocaleTimeString()+'. Save or download changes before then, even when offline.';
    const boxes=[];
    const selected=()=>boxes.filter(b=>b.checked).map(b=>b.value);
    el('backup').onclick=()=>{
      const lines=['EE101 · Personal study checklist',...boxes.map(b=>
        (b.checked?'[x] ':'[ ] ')+b.value+' '+b.parentElement.textContent)];
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
      a.download='EE101-study-checklist.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      note('Download requested. Check your device. This does not save to the cloud.');
    };
    const handoff=el('portfolio-next');
    const destination='#/portfolio/EE101';
    let importPending=false,confirmed=true;
    function navigation(){
      const blocked=changed||importPending||!confirmed;
      const resume=panel.querySelector('a');
      if(resume)resume.hidden=blocked;
      handoff.hidden=blocked||location.hash===destination||boxes.length!==16||!boxes.every(b=>checked.has(b.value));
    }
    el('open-portfolio').onclick=()=>{
      if(handoff.hidden||request||!dialog.open||!leave())return;
      // The existing close handler clears this tab's identity and progress first.
      dialog.addEventListener('close',()=>{
        if(!dialog.open&&stage==='email'&&!token)location.hash=destination;
      },{once:true});
      dialog.close();
    };
    const refresh=()=>{
      const values=selected();
      changed=values.length!==checked.size||values.some(id=>!checked.has(id));
      el('total').textContent=values.length+' of 16 lessons studied';
      panel.querySelector('progress').value=values.length;
      navigation();
      note(changed?'Unsaved changes. Choose Save progress.':!confirmed?'Reload to confirm your saved progress.':empty?'No progress saved yet.':
        'Progress saved '+new Date(data.savedAt).toLocaleString()+' · revision '+version);
    };
    const resetImport=wireChecklistImport(boxes,refresh,pending=>{importPending=pending;navigation()});
    course.modules.forEach((m,i)=>{
      const group=document.createElement('details');
      const heading=document.createElement('summary');
      heading.textContent=(i+1)+' · '+m.title;
      group.append(heading);
      m.lessons.forEach((lesson,j)=>{
        const label=document.createElement('label');
        const box=document.createElement('input');
        box.type='checkbox';box.value=lesson.id;box.checked=checked.has(lesson.id);
        box.onchange=()=>{resetImport();refresh()};
        boxes.push(box);
        label.append(box,(j+1)+' · '+lesson.title);
        group.append(label);
      });
      el('modules').append(group);
    });
    const next=boxes.find(b=>!b.checked);
    if(next){
      next.closest('details').open=true;
      const link=document.createElement('a');
      link.className='ee-link';link.href='#/lesson/EE101/'+next.value;
      link.textContent='Resume at '+next.value+' and sign out →';
      link.onclick=e=>{if(!leave()||request){e.preventDefault();return}dialog.close()};
      el('modules').after(link,document.createElement('br'));
    }
    el('save-progress').onclick=()=>{
      if(!el('checklist-preview').hidden){el('checklist-summary').focus();note('Choose Add lessons or Cancel import first.');return}
      resetImport();
      if(!changed){refresh();return}
      confirmed=false;navigation();
      run(send=>checklist(send,{revision:version,reviewed:selected()}));
    };
    el('reload-progress').onclick=()=>{if(leave()){confirmed=false;resetImport();run(send=>checklist(send))}};
    el('files').onclick=()=>{if(leave()){changed=false;stage='files';show();cloud()}};
    refresh();
    panel.querySelector('summary').focus();
    dialog.scrollTop=0;
  }

const CertificateCheck=(()=>{
  function recordText(date,code){
    return ['Hephzibah Behulah University','EE101 · Electrical Foundations','Course completion verification record','Issued '+date,'Code '+code,'Check current status at https://hephzibahbehulahuniversity.hephzibahbehulah.com/#/verify','This record does not verify the identity of the presenter.'].join('\n');
  }
  const path='/functions/v1/hephzibah-university-certificate';
  const format=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
  const messages={
    valid:'Valid · The register confirms this EE101 course completion code.',
    held:'On hold · Completion cannot currently be confirmed. Check again after review.',
    revoked:'Revoked · This code no longer confirms completion.',
    unknown:'No matching certificate. Check the code with the person who shared it.'
  };
  function layout(){
    return `<div class="pagehead"><div class="eyebrow">HEPHZIBAH BEHULAH UNIVERSITY</div>
      <h1>Verify a certificate</h1></div>
      <form class="ee-panel" id="certificate-check" autocomplete="off">
      <h2>EE101 · Electrical Foundations</h2>
      <p>Use the verification code shared by the certificate holder. A submission receipt or email sign-in code will not work here.</p>
      <details class="ee-details" id="record-open">
        <summary>Use a downloaded verification record</summary>
        <p>Choose the original EE101-verification.txt on this device. The file stays here. Its contents cannot confirm status. Only Check status sends the code to the register.</p>
        <label class="ee-import">Choose a text record<input type="file" id="record-file" accept=".txt,text/plain"></label>
        <p id="record-info" role="status"></p>
        <div id="record-choice" hidden>
          <button type="button" id="record-use">Use this code</button>
          <button type="button" id="record-cancel">Cancel</button>
        </div>
      </details>
      <label for="verification-code">Certificate code</label>
      <input id="verification-code" required maxlength="40" autocapitalize="off" spellcheck="false" aria-describedby="code-format">
      <small id="code-format">Enter 36 characters including the four hyphens.</small>
      <div class="ee-actions"><button type="submit" class="ee-primary">Check status</button><button type="reset">Clear</button></div>
      <output role="status" aria-live="polite"></output></form>
      <section class="ee-panel"><h2>What this check confirms</h2>
      <p>This checks the status of an EE101 course completion code. The result cannot identify the person presenting it. The register keeps names, grades and submitted work private.</p>
      <p>Self-study, a completed checklist and practice scores do not earn a certificate. Course enrolment is closed.</p>
      <button data-member>Member files</button></section>`;
  }
  function mount(){
    const form=document.querySelector('#certificate-check');
    const input=form.querySelector('#verification-code'),output=form.querySelector('output'),button=form.querySelector('[type=submit]');
    const file=form.querySelector('#record-file'),choice=form.querySelector('#record-choice'),info=form.querySelector('#record-info');
    let revision=0,pending='';
    function discard(){
      revision++;pending='';choice.hidden=true;info.textContent='';file.value='';
    }
    let active;
    const clear=()=>{active?.abort();active=null;button.disabled=false;output.textContent=''};
    form.onreset=()=>{clear();discard();input.focus()};
    input.oninput=()=>{clear();discard()};
    file.onchange=async()=>{
      const selected=file.files[0];
      clear();discard();
      const token=revision;
      try{
        if(!selected||selected.size>2048||!/[.]txt$/i.test(selected.name))throw Error();
        const text=(await selected.text()).replace(/\r\n/g,'\n').replace(/\n$/,'');
        if(token!==revision||!form.isConnected)return;
        const lines=text.split('\n'),date=lines[3]?.slice(7),code=lines[4]?.slice(5);
        if(!format.test(code)||!/^\d{4}-\d\d-\d\d$/.test(date)||
          new Date(date).toISOString().slice(0,10)!==date||text!==recordText(date,code))throw Error();
        pending=code;
        info.textContent='File preview · EE101 · Date printed '+date+' · Code ending '+code.slice(-6)+'. Status unchecked.';
        choice.hidden=false;
      }catch{
        if(token===revision&&form.isConnected)info.textContent='File not recognised. Choose the original EE101 text record or enter the certificate code manually.';
      }
    };
    form.querySelector('#record-cancel').onclick=()=>{discard();file.focus()};
    form.querySelector('#record-use').onclick=()=>{
      if(!pending)return;
      input.value=pending;discard();clear();
      output.textContent='Code loaded. Choose Check status to contact the register.';
      input.focus();
    };
    form.onsubmit=async e=>{
      e.preventDefault();clear();
      if(pending){info.textContent='Use this code or cancel the file preview before checking.';choice.querySelector('button').focus();return}
      discard();const code=input.value.trim();
      if(!format.test(code)){output.textContent='Check the format. Enter the complete certificate code with hyphens.';input.focus();return}
      const controller=active=new AbortController();
      const timer=setTimeout(()=>controller.abort(),12000);
      output.textContent='Checking the register…';button.disabled=true;
      try{
        const r=await fetch(base+path,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
          signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'check',code})});
        const data=await r.json();
        if(!r.ok||!Object.hasOwn(messages,data.status))throw Error();
        if(active===controller&&form.isConnected)output.textContent=messages[data.status];
      }catch{
        if(active===controller&&form.isConnected)output.textContent='Status unavailable. Check your connection and try again. No result has been confirmed.';
      }finally{clearTimeout(timer);if(active===controller){button.disabled=false;active=null}}
    };
  }
  async function mine(send){
    const res=await send(path,{action:'mine'});
    if(!res)return;
    if(res.code===401){end();show();note('Sign in again to check your record.');return}
    if(!res.ok||!Object.hasOwn(messages,res.data.status)){note('Certificate status unavailable. Try again later.');return}
    const {status:state,code,issuedAt}=res.data;
    const empty=state==='unknown';
    if(!empty&&(!format.test(code)||!Number.isFinite(Date.parse(issuedAt))))throw Error();
    stage='certificate';
    panel.innerHTML='<h3 tabindex="-1">EE101 · Course completion</h3><p id="award-state"></p><div id="award-record"></div><button id="award-back">Back to files</button>';
    el('award-state').textContent=empty?'No EE101 certificate is on record for this account.':messages[state];
    if(!empty){
      const date=new Date(issuedAt).toISOString().slice(0,10);
      const box=el('award-record');
      const detail=document.createElement('p');detail.textContent='Issued '+date+' · Verification code '+code;box.append(detail);
      if(state==='valid'){
        const help=document.createElement('p');help.textContent='Share this code only if you want someone to check its status. The file stays on this device after sign-out.';box.append(help);
        const download=document.createElement('button');download.textContent='Download verification record';
        download.onclick=()=>{
          const text=recordText(date,code);
          const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='EE101-verification.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
          note('Download requested. Check your device.');
        };
        box.append(download);
      }
    }
    el('award-back').onclick=()=>{stage='files';show();cloud()};
    note('');panel.querySelector('h3').focus();dialog.scrollTop=0;
  }
  return {layout,mount,mine};
})();
window.CertificateCheck=CertificateCheck;
  function findReview(){
    stage='review';
    panel.innerHTML='<h3>EE101 · Review and appeals</h3><p>Enter a receipt from your own submission or an assignment you have been authorised to review.</p><form><label>Receipt ID<input id="receipt-id" autocomplete="off" maxlength="36" required></label><button>Open review</button></form><button id="review-back">Back to files</button>';
    el('review-back').onclick=()=>{stage='files';show();cloud()};
    panel.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      const id=el('receipt-id').value.trim();
      if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id)){note('Enter the full receipt ID.');return}
      run(send=>review(send,id));
    };
    note('');el('receipt-id').focus();
  }
  async function review(post,receipt,change){
    const path='/functions/v1/hephzibah-university-review';
    const res=await post(path,{receipt,...(change||{operation:'read'})});
    if(!res)return;
    if(!res.ok){
      if(res.code===401){end();show();note('Sign in again before checking this receipt.');return}
      if(res.code===403){changed=false;findReview();note('This review is unavailable to this account.');return}
      note(res.code===409?'Review changed. Save your notes separately and reload before deciding.':'Update unconfirmed. Keep a copy of your notes and check the review again.');
      return;
    }
    const data=res.data;
    if(change){
      if(data.status!=='recorded'||data.revision!==change.prior+1)throw Error();
      changed=false;findReview();el('receipt-id').value=receipt;
      note('Recorded revision '+data.revision+'. Open review to see the updated record.');
      return;
    }
    if(data.status!=='ok'||!Array.isArray(data.history)||!Array.isArray(data.actions)||!Number.isSafeInteger(data.revision))throw Error();
    const evidence=EELoadCase.checked({activity:EELoadCase.activity,evidence:data.evidence});
    stage='review';changed=false;
    const names={mark:'Propose marks',approve:'Approve and release',return:'Return for revision',appeal:'Request a review',resolve:'Record appeal decision'};
    const events={mark:'Proposed marks',approve:'Released result',return:'Returned for revision',appeal:'Appeal requested',resolve:'Appeal decision'};
    const criteria=['Series current and units','Unloaded voltage','Loaded equivalent and voltage','Percentage and count terms','Interval and interpretation'];
    panel.innerHTML='<h3 tabindex="-1">EE101 · Loaded divider</h3><p id="review-label"></p><details><summary>Submitted evidence</summary><div id="submitted-work"></div></details><div id="review-log"></div><div id="review-choices"></div><button id="reload-review">Reload review</button> <button id="other-review">Another receipt</button> <button id="review-files">Back to files</button>';
    const para=(root,value)=>{const p=document.createElement('p');p.textContent=value;root.append(p)};
    el('review-label').textContent='Attempt '+data.attempt+' · '+data.role+' · '+receipt;
    const work=el('submitted-work');
    para(work,'12 V source · 4 kΩ upper · 8 kΩ lower · 8 kΩ parallel load. Meter 5.98 V ±(0.5% of reading + 0.02 V).');
    EELoadCase.fields.forEach((f,i)=>para(work,f+' · '+evidence.answers[i]));
    para(work,evidence.reason);
    if(!data.history.length)para(el('review-log'),data.role==='learner'?'No result has been released.':'No review recorded.');
    for(const entry of data.history){
      const block=document.createElement('article');
      const heading=document.createElement('h4');
      heading.textContent=events[entry.event]+' · '+new Date(entry.recordedAt).toLocaleString();
      block.append(heading);
      if(entry.criteria){
        const bits=entry.criteria.split('');
        para(block,bits.filter(x=>x==='1').length+' of 5 points');
        const list=document.createElement('ol');
        criteria.forEach((name,i)=>{const row=document.createElement('li');row.textContent=name+' · '+bits[i]+'/1';list.append(row)});
        block.append(list);
      }
      para(block,entry.feedback);el('review-log').append(block);
    }
    if(data.role==='learner'){
      const copy=document.createElement('div');
      copy.innerHTML='<h4>Revise your work</h4>'+
        '<p id="review-copy-help">Use a private device. This copy contains your four answers and working from this attempt. It stays on your device after sign-out. Keep your receipt separately.</p>'+
        '<button type="button" id="review-copy" aria-describedby="review-copy-help">Download editable copy</button>'+
        '<p id="review-copy-status" role="status"></p>'+
        '<p>After signing out, choose Prepare the independent assignment in EE101, then Open draft. Edit your working and download a new draft. To submit it as a new attempt, return to EE101 submission receipts and confirm separately. Revising a draft leaves this review and any appeal unchanged.</p>';
      el('review-log').after(copy);
      const button=el('review-copy');
      button.onclick=()=>{
        if(!button.isConnected||request||stage!=='review'||!dialog.open||Date.now()>=expiresAt)return;
        EELoadCase.download({activity:EELoadCase.activity,evidence},'EE101-load-v1-editable.json');
        el('review-copy-status').textContent='Download requested. Check your device for EE101-load-v1-editable.json. Nothing was submitted.';
      };
    }
    const controls=el('review-choices');
    const scoring=data.actions.some(a=>a==='mark'||a==='resolve');
    if(scoring){
      const group=document.createElement('fieldset');
      group.innerHTML='<legend>One point per justified step</legend>';
      criteria.forEach((name,i)=>{
        const label=document.createElement('label');
        label.textContent=name;
        const select=document.createElement('select');
        select.innerHTML='<option value="">Choose points</option><option value="0">0 · Not demonstrated</option><option value="1">1 · Demonstrated</option>';
        select.onchange=()=>{changed=true};label.append(select);group.append(label);
      });
      controls.append(group);
    }
    if(data.actions.length){
      const label=document.createElement('label');
      label.textContent=data.role==='learner'?'What should the independent reviewer reconsider?':data.role==='moderator'?'Reason for returning the proposal. Leave blank to release the proposed marks and feedback.':'Explain each point and how the work could improve.';
      const feedback=document.createElement('textarea');feedback.rows=4;feedback.maxLength=1500;
      feedback.oninput=()=>{changed=true};label.append(feedback);controls.append(label);
      for(const action of data.actions){
        const button=document.createElement('button');button.textContent=names[action];
        button.onclick=()=>{
          const payload={operation:action,prior:data.revision};
          if(scoring){
            const values=[...controls.querySelectorAll('select')].map(e=>e.value);
            if(values.some(v=>!v)){note('Choose a score for every criterion.');return}
            payload.marks=values.join('');
          }
          if(action==='approve'){
            if(feedback.value.trim()){note('Clear the return reason before approving.');return}
          }else{
            payload.message=feedback.value.trim();
            if(!payload.message){note('Add a reason before continuing.');feedback.focus();return}
          }
          if(confirm(names[action]+' for EE101 attempt '+data.attempt+'? This action remains in the review history.'))run(send=>review(send,receipt,payload));
        };
        controls.append(button);
      }
    }
    el('reload-review').onclick=()=>{if(leave())run(send=>review(send,receipt))};
    el('other-review').onclick=()=>{if(leave()){changed=false;findReview()}};
    el('review-files').onclick=()=>{if(leave()){changed=false;stage='files';show();cloud()}};
    note('This review closes at '+new Date(expiresAt).toLocaleTimeString()+'. Unsent edits expire with this window.');
    panel.querySelector('h3').focus();dialog.scrollTop=0;
  }

  async function receipts(post,submission){
    const res=await post('/functions/v1/hephzibah-university-receipt',submission||{action:'latest'});
    if(!res)return;
    if(!res.ok){
      if(res.code===401){end();show();note('Sign in again to check the latest receipt.');return}
      if(res.code===403){note('An active membership and EE101 enrolment are required. Keep your draft on this device.');return}
      if(res.code===409){note(res.data?.status==='unchanged'?'This evidence already matches the last attempt.':'Attempt changed. Reload the latest receipt before submitting again.');return}
      note('Delivery unconfirmed. Keep your draft and reload the latest receipt before retrying.');return;
    }
    const data=res.data,empty=data.status==='empty';
    const {open,checked,fields,activity,download}=window.EELoadCase;
    if(!empty&&(data.status!=='ok'||!Number.isSafeInteger(data.attempt)||data.attempt<1||
      typeof data.receipt!=='string'||!data.receipt||!Number.isFinite(Date.parse(data.submittedAt))))throw Error();
    const evidence=empty?null:checked(data);
    const attempt=empty?1:data.attempt+1;
    stage='receipt';
    panel.innerHTML='<h3 tabindex="-1">EE101 · Loaded divider</h3><p id="receipt-owner"></p><p id="receipt-state"></p>'+
      '<button id="get-receipt">Download latest receipt</button><button id="latest">Reload latest receipt</button>'+
      '<p>Choose your downloaded assignment. Review every answer below. Submission keeps a private copy and a permanent attempt number. Revisions create new attempts. Keep your own receipt. A receipt does not award a grade.</p>'+
      '<label>Assignment file<input type="file" id="case-file" accept=".json,application/json"></label>'+
      '<div id="case-review"></div><button id="case-back">Back to files</button>';
    el('receipt-owner').textContent=address;
    el('receipt-state').textContent=empty?'No submitted attempts.':'Attempt '+data.attempt+' received '+new Date(data.submittedAt).toLocaleString()+' · '+data.receipt;
    if(!empty){
      const button=document.createElement('button');button.textContent='View feedback and appeals';
      button.onclick=()=>{if(!el('case-file').files.length||confirm('Leave the selected draft on your device?'))run(send=>review(send,data.receipt))};
      el('get-receipt').after(button);
    }
    if(empty)el('get-receipt').remove();
    else el('get-receipt').onclick=()=>download({activity,attempt:data.attempt,submittedAt:data.submittedAt,receipt:data.receipt,evidence},activity+'-receipt-'+data.attempt+'.json');
    el('latest').onclick=()=>run(send=>receipts(send));
    el('case-back').onclick=()=>{stage='files';show();cloud()};
    const file=el('case-file'),preview=el('case-review');
    file.onchange=async()=>{
      const selected=file.files[0];preview.replaceChildren();if(!selected)return;
      const active=()=>file.isConnected&&file.files[0]===selected&&stage==='receipt'&&!request;
      let payload;
      try{payload=await open(selected)}catch{if(active())note('Choose a valid loaded divider draft.');return}
      if(!active())return;
      [...fields.map((f,i)=>f+' · '+payload.answers[i]),payload.reason].forEach(value=>{
        const row=document.createElement('p');row.textContent=value;preview.append(row);
      });
      const button=document.createElement('button');button.textContent='Submit attempt '+attempt;
      button.onclick=()=>{
        if(!active()||!button.isConnected||!confirm('Submit EE101 attempt '+attempt+' for '+address+' to the University? Earlier attempts will remain on record.'))return;
        run(send=>receipts(send,{action:'submit',attempt,evidence:payload}));
      };
      preview.append(button);note('Review this file. Nothing has been submitted yet.');
    };
    note(empty?'Ready to review a draft.':'Latest receipt confirmed.');
    panel.querySelector('h3').focus();dialog.scrollTop=0;
  }

  function sendCode(){
    if(next>Date.now())return;
    run(async post=>{
      next=Date.now()+60000;
      const r=await post('/auth/v1/otp',{email:address,create_user:false});
      if(!r)return;
      if(!r.ok){note('Could not send a code. Check your email address and try again later.');return}
      stage='code';show();
    });
  }
  function verify(code){
    run(async post=>{
      const r=await post('/auth/v1/verify',{email:address,token:code,type:'email'});
      if(!r)return;
      if(!r.ok||!r.data.access_token){note('Code unavailable or expired. Check your latest email.');return}
      token=r.data.access_token;
      const lifetime=Math.max(1,Math.min(900,Number(r.data.expires_in)||900))*1000;
      expiresAt=Date.now()+lifetime;
      expiry=setTimeout(()=>dialog.close(),lifetime);
      stage='files';show();
      await readOrSave(post);
    });
  }
  function cloud(file){
    run(async(post,current)=>{
      if(!file)return readOrSave(post);
      if(file.size>65536){note('Choose a lab file up to 64 KB.');return}
      let document;
      try{document=JSON.parse(await file.text())}catch{if(current())note('Choose a valid lab JSON file.');return}
      if(!current())return;
      await readOrSave(post,{revision,document});
    });
  }
  async function readOrSave(post,save){
    const requested=module;
    const r=await post('/functions/v1/hephzibah-university-practice',
      {module,action:save?'save':'read',...save});
    if(!r||module!==requested||stage!=='files')return;
    if(!r.ok){
      if(r.code===401||r.code===403){
        end();show();note('An active University membership and a current sign-in are required.');return;
      }
      note(r.code===409?'Cloud copy changed. Check it again before replacing it.':
        r.code===400?'Choose the matching EE101 module file.':'Save status unknown. Check the cloud copy again.');
      return;
    }
    const data=r.data;
    if(data.status!=='empty' && (data.status!=='ok'||!data.document||!Number.isSafeInteger(data.revision)))throw Error();
    record=data.document||null;revision=data.revision||0;
    const copy=el('copy');
    copy.innerHTML=(record?'<button id="download">Download cloud copy</button>':'')+
      '<p>Choose your downloaded lab JSON. Only inputs and notes are stored. Leave out personal details.</p><label>Device file<input id="local" type="file" accept=".json,application/json"></label><button id="upload">'+(record?'Replace cloud copy':'Save to University cloud')+'</button>';
    if(record)el('download').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify(record)],{type:'application/json'}));
      a.download=module+'-r'+revision+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      note('Download requested. Use Open file in this module’s Evidence lesson.');
    };
    el('upload').onclick=()=>{
      const file=el('local').files[0];
      if(!file){note('Choose a device file first.');return}
      if(confirm('Save '+file.name+' to '+module+' for '+address+'?'+(record?' This replaces your cloud copy.':'')))cloud(file);
    };
    note(record?'Cloud revision '+revision+' saved '+new Date(data.savedAt).toLocaleString():'No cloud copy for this module.');
  }
  dialog.onclose=end;
  window.addEventListener('pagehide',()=>{if(dialog.open){dialog.close();end()}});
  document.addEventListener('click',e=>{
    if(!e.target.closest('[data-member]')||dialog.open)return;
    show();dialog.showModal();panel.querySelector('input')?.focus();
  });
})();
