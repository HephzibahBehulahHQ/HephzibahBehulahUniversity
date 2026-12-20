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

  function note(message){ status.textContent=message; }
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
      panel.innerHTML='<p><strong></strong> · Closing clears this tab’s sign-in. Downloads remain on this device.</p><button id="progress">My study progress</button><label>Electrical Foundations<select id="module">'+[1,2,3,4].map(n=>'<option>EE101-M'+n+'</option>').join('')+'</select></label><button id="read">Check cloud copy</button><div id="copy"></div><button id="exit">Sign out</button>';
      panel.querySelector('strong').textContent=address;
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
    note('Working…');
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
      if(id===generation)note(stage==='progress'?'Progress unconfirmed. Review before retrying.':stage==='files'?'Request unconfirmed. Keep your file and check the cloud copy before retrying.':'Request unconfirmed. Check your connection and your email.');
    }finally{
      clearTimeout(timeout);
      if(id===generation){
        request=null;
        panel.querySelectorAll('input,button,select').forEach(x=>x.disabled=false);
        cooldown();
        if(focus?.isConnected && panel.contains(focus) && !focus.disabled)focus.focus({preventScroll:true});
        else if(!panel.contains(document.activeElement))panel.querySelector('input,select,summary,button:enabled')?.focus({preventScroll:true});
      }
    }
  }
  let changed=false;
  const leave=()=>!changed || confirm('Leave without saving your study checklist?');
  dialog.addEventListener('cancel',e=>{if(!leave())e.preventDefault()});
  dialog.querySelector('form').addEventListener('submit',e=>{if(!leave())e.preventDefault()});
  window.addEventListener('beforeunload',e=>{if(changed){e.preventDefault();e.returnValue=true}});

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
    panel.innerHTML='<h3>Electrical Foundations</h3><p>Tick lessons you have studied. Your checklist is private to your account. These marks carry no academic credit.</p><p id="deadline"></p><button id="backup">Download checklist</button><strong id="total"></strong><progress max="16" aria-labelledby="total"></progress><div id="modules"></div><button id="save-progress">Save progress</button> <button id="reload-progress">Reload</button> <button id="files">Back to files</button>';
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
    const refresh=()=>{
      const values=selected();
      changed=values.length!==checked.size||values.some(id=>!checked.has(id));
      el('total').textContent=values.length+' of 16 lessons studied';
      panel.querySelector('progress').value=values.length;
      const resume=panel.querySelector('a');
      if(resume)resume.hidden=changed;
      note(changed?'Unsaved changes. Choose Save progress.':empty?'No progress saved yet.':
        'Progress saved '+new Date(data.savedAt).toLocaleString()+' · revision '+version);
    };
    course.modules.forEach((m,i)=>{
      const group=document.createElement('details');
      const heading=document.createElement('summary');
      heading.textContent=(i+1)+' · '+m.title;
      group.append(heading);
      m.lessons.forEach((lesson,j)=>{
        const label=document.createElement('label');
        const box=document.createElement('input');
        box.type='checkbox';box.value=lesson.id;box.checked=checked.has(lesson.id);
        box.onchange=refresh;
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
      if(!changed){refresh();return}
      run(send=>checklist(send,{revision:version,reviewed:selected()}));
    };
    el('reload-progress').onclick=()=>{if(leave())run(send=>checklist(send))};
    el('files').onclick=()=>{if(leave()){changed=false;stage='files';show();cloud()}};
    refresh();
    panel.querySelector('summary').focus();
    dialog.scrollTop=0;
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
