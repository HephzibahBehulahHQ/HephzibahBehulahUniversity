(() => {
  'use strict';
  const heading='EE101 · Personal study checklist';
  const list=()=>window.HB_CURRICULUM.faculties.flatMap(f=>f.departments).flatMap(d=>d.courses).find(c=>c.id==='EE101').modules.flatMap(m=>m.lessons.map((l,i)=>({id:l.id,name:(i+1)+' · '+l.title})));
  let studied=new Set(), pending=0, dirty=false;
  const encode=()=>[heading,...list().map(l=>'['+(studied.has(l.id)?'x':' ')+'] '+l.id+' '+l.name)].join('\n');
  function decode(text){
    const rows=text.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\n$/,'').split('\n');
    const lessons=list(), result=new Set();
    if(rows.shift()!==heading||rows.length!==lessons.length)throw Error();
    lessons.forEach((l,i)=>{
      const row=rows[i];
      if(!/^\[[x ]\] /.test(row)||row.slice(4)!==l.id+' '+l.name)throw Error();
      if(row[1]==='x')result.add(l.id);
    });
    return result;
  }
  // Parse only. Each caller chooses its own destination and confirmation flow.
  async function readChecklist(file){
    if(file.size>16384||!file.name.toLowerCase().endsWith('.txt'))throw Error();
    return decode(await file.text());
  }
  function forget(){
    pending++;studied.clear();dirty=false;
    document.querySelectorAll('.study-plan').forEach(node=>node.remove());
  }
  window.addEventListener('pagehide',forget);
  window.addEventListener('pageshow',e=>{if(e.persisted)render()});
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
  document.addEventListener('click',e=>{
    if(!e.target.closest('[data-member]'))return;
    if(studied.size||dirty){
      if(!confirm('Opening member files clears your separate tab checklist. Download it first if you want to keep it. Continue?')){
        e.preventDefault();e.stopImmediatePropagation();return;
      }
    }
    forget();
    mount();
  },true);
  function mount(){
    const home=document.querySelector('#study-home');
    const anchor=home||document.querySelector('.course-start');
    const lesson=document.querySelector('.lesson>div');
    if(!anchor&&!lesson)return;
    const id=location.hash.split('/').pop();
    const lessons=list();
    if(!anchor&&!lessons.some(l=>l.id===id))return;
    if(anchor&&!home&&!location.hash.endsWith('/EE101'))return;
    const section=document.createElement('section');
    section.dataset.lesson=id;
    section.className='ee-panel study-plan';
    section.setAttribute('aria-label','Personal study checklist');
    section.innerHTML=`<h2>EE101 · Your study checklist</h2>
      <label class="study-mark"><input type="checkbox"> I studied this lesson</label>
      <strong class="study-count"></strong>
      <progress aria-label="Lessons studied"></progress>
      <a class="ee-link study-next"></a>
      <p class="study-portfolio" hidden><a class="ee-link" href="#/portfolio/EE101">Open your device portfolio →</a>
      Start a draft or open EE101-portfolio-v1.json. Your checklist and portfolio stay separate.</p>
      <p>These marks stay in this tab until you refresh, leave campus or open member files. Download a copy to continue later. This does not update your member record or earn credit.</p>
      <div class="study-actions"><button type="button" class="study-download">Download checklist</button>
      <button type="button" class="study-open">Open checklist</button>
      <input hidden type="file" accept=".txt,text/plain" aria-label="Choose EE101 checklist">
      <button type="button" class="study-clear">Clear marks</button></div>
      <output role="status"></output>`;
    if(home)home.append(section);
    else if(anchor)anchor.after(section);
    else {const back=lesson.querySelector(':scope > a.cta:last-child');if(back)back.before(section);else lesson.append(section)}
    const q=s=>section.querySelector(s), mark=q('input[type=checkbox]'), input=q('input[type=file]');
    const progress=q('progress'), link=q('.study-next'), message=q('output');
    progress.max=lessons.length;
    if(anchor)q('.study-mark').remove();
    function refresh(note){
      mark.checked=studied.has(id);
      progress.value=studied.size;
      q('.study-count').textContent=studied.size+' of '+lessons.length+' lessons studied';
      const next=lessons.find(l=>!studied.has(l.id));
      link.href=next?'#/lesson/EE101/'+next.id:'#/practice/EE101';
      link.textContent=next?'Resume at '+next.id+' · '+next.name.slice(4)+' →':'Try the sensor challenge →';
      link.hidden=next?.id===id || (anchor && !home && !studied.size);
      q('.study-portfolio').hidden=!!next;
      q('.study-clear').disabled=!studied.size;
      if(home&&!studied.size)link.textContent='Start Electrical Foundations →';
      message.textContent=note||(dirty?'Changes in this tab only. Download an updated checklist.':'');
    }
    mark.onchange=()=>{
      pending++;dirty=true;
      if(mark.checked)studied.add(id);else studied.delete(id);
      refresh();
    };
    q('.study-download').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([encode()],{type:'text/plain;charset=utf-8'}));
      a.download='EE101-study-checklist.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      dirty=false;
      refresh('Download requested. Check your device for the file before leaving. Choose Open checklist to resume.');
    };
    q('.study-clear').onclick=()=>{
      if(!confirm('Clear this tab’s marks? Downloaded files remain on your device.'))return;
      studied.clear();pending++;dirty=false;refresh('Tab checklist cleared.');
    };
    q('.study-open').onclick=()=>input.click();
    input.onchange=async()=>{
      const file=input.files[0];input.value='';if(!file)return;
      const ticket=++pending;
      const current=()=>ticket===pending&&section.isConnected;
      try{
        const restored=await readChecklist(file);
        if(!current())return;
        if((studied.size||dirty)&&!confirm('Replace the tab checklist with '+restored.size+' studied lessons from this file?'))return;
        studied=restored;dirty=false;
        refresh('Checklist opened on this device. No data was uploaded.');
      }catch{if(current())refresh('Could not open this file. Choose an unmodified EE101 checklist (.txt). Your marks have not changed.')}
    };
    refresh();
  }
  window.EEStudyPlan={mount,readChecklist};
})();
