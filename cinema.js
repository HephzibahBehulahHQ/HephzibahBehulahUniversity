const clockLabel = time => [Math.floor(time/60),time%60].map(n=>String(n).padStart(2,'0')).join(':');
const lessonLink = e => '#/lesson/'+e.id.split('-')[0]+'/'+e.id;
function filmShelf(brand) {
  return '<div class="grid">'+window.stories.filter(e=>!brand||e.brand===brand).map(e=>
    `<a class="card reel" href="${lessonLink(e)}">
      <small>${e.brand} · ${e.id}</small>
      <h2>${e.title}</h2><p>${e.goal}</p>
      <small>▶ 02:08 · ${e.narration?"Narrated animation":"Silent animation"}</small>
    </a>`).join('')+'</div>';
}
function filmLesson(e) {
  return `<div class="pilot">
    <a class="ee-link" href="#/films">← Animation library</a>
    <h1>${e.title}</h1>
    <div class="ee-intro">
      <video controls playsinline preload="metadata" poster="assets/${e.key}.png?v=6" aria-label="${e.title}">
        <source src="films/${e.key}.mp4" type="video/mp4">
        <track kind="captions" label="English" srclang="en" src="films/${e.key}.vtt">
        <a href="films/${e.key}.mp4">Open film</a>
      </video>
      <div>
        <div class="eyebrow">${e.theme} · 02:08 · ${e.narration?"SYNTHETIC ENGLISH NARRATION":"SILENT"}</div>
        <h2>${e.goal}</h2>
        <p>${e.source}</p>
        ${e.url?'<a class="ee-link" target="_blank" rel="noopener noreferrer" href="'+e.url+'">Read the primary source ↗</a>':''}
        ${youtubeLesson(e)}
      </div>
    </div>
    <details class="ee-details"><summary>Read the timed transcript</summary>
      ${e.scenes.map(([title,text],i)=>`<p><b>${clockLabel(8*i)} · ${title}</b><br>${e.narration?.[i]||text}</p>`).join('')}
    </details>
    <fieldset class="ee-panel quiz"><legend>Check your reasoning</legend>
      <p>${e.prompt}</p>
      ${e.choices.map((choice,i)=>`<label><input name="choice" type="radio" value="${i}"> ${choice}</label>`).join('')}
      <button id="review">Check explanation</button><p role="status" id="response"></p>
    </fieldset>
  </div>`;
}
function attachReview(e) {
  const result = document.querySelector('#response');
  document.querySelector('#review').onclick = () => {
    const selection = document.querySelector('input[name=choice]:checked');
    result.textContent = selection ? (Number(selection.value)===e.correct?'Correct. ':'Try again. ')+e.reason : 'Choose an answer first.';
  };
  document.querySelectorAll('input[name=choice]').forEach(x=>x.onchange=()=>result.textContent='');
}
// A procedural architectural entrance. No third-party footage.
function entrance() {
  const arches = Array.from({length:10},(_,i)=>{
    const s = Math.pow(.84,i);
    return `<g transform="translate(800 560) scale(${s}) translate(-800 -560)">
      <path d="M66 861V245 Q800 -470 1534 245V861" fill="none" stroke="#010d18" stroke-width="85"/>
      <path d="M66 861V245 Q800 -470 1534 245V861" fill="none" stroke="url(#stone)" stroke-width="58"/>
      <path d="M94 861V254 Q800 -430 1506 254V861" fill="none" stroke="#eec17e" stroke-width="3"/>
      <path d="M38 261H94 M1506 261H1562 M38 808H94 M1506 808H1562" stroke="#c9af7e" stroke-width="6"/>
    </g>`;
  }).join('');
  const floor = Array.from({length:31},(_,i)=>`<path d="M800 560L${(i-15)*173+800} 920" stroke="#cda977" opacity=".34"/>`).join('');
  const dust = Array.from({length:85},(_,i)=>`<circle cx="${i*97%1600}" cy="${(i*i*73)%890}" r="${i%3*.55+.6}" opacity=".${i%7+2}" fill="#f3d9a8"/>`).join('');
  return `<div class="scene atrium" aria-hidden="true">
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="stone"><stop stop-color="#142437"/><stop offset=".48" stop-color="#476575"/><stop offset="1" stop-color="#0d2332"/></linearGradient>
        <radialGradient id="sky"><stop stop-color="#f9c89c"/><stop offset=".35" stop-color="#437b87"/><stop offset="1" stop-color="#0a1c30"/></radialGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0H1600V900H0Z"/>
      <path fill="#092133" d="M0 900V560H1600V900Z"/>${floor}${arches}
      <g class="dust">${dust}</g>
    </svg>
  </div>`;
}

function gallery(full=false,faculty=null) {
  const groups=F.map(f=>({f,films:window.stories.filter(e=>e.brand===f.brand)}));
  const films=groups.filter(g=>!faculty||g.f===faculty).flatMap(g=>g.films);
  const tabs=[['','All films',window.stories.length],...groups.map(({f,films})=>[f.id,f.icon+' '+f.brand,films.length])];
  const navigation=full?'<div class="film-faculties" role="navigation" aria-label="Films by faculty">'+tabs.map(([id,label,count])=>
    `<a href="#/films${id?'/'+id:''}" ${(faculty?.id||'')===id?'aria-current="page"':''}>${esc(label)} <b>${count}</b></a>`).join('')+'</div>':'';
  const context=e=>{
    const [course,module,lesson]=e.id.split('-');
    const {d}=find(course);
    return `<small>${esc(e.brand)} · ${course}<br>${esc(d.name)}</small>
      <h3>${esc(e.title)}</h3>
      <a class="film-module" href="#/module/${course}/${course}-${module}">Module ${module.slice(1)} ↗</a><small>Lesson ${lesson.slice(1)} · </small>
      <small>${e.narration?'English narration':'Silent · On-screen text'}</small>`;
  };
  const tiles=films.map(e=>`<article class="film-tile">
    <button class="watch-film" data-play="${e.key}" aria-label="Play ${e.title}">
      <img src="assets/${e.key}.png?v=6" alt="" width="540" height="960">
      <span>▶ Play · ${clockLabel(e.scenes.length*8)}</span>
    </button>
    <div class="film-copy">${context(e)}
    <a class="ee-link" href="${lessonLink(e)}">Open lesson →</a><br>${youtubeLesson(e)}</div>
  </article>`).join('');
  return `<section class="film-home" aria-label="Watch animated lessons">
    ${navigation}
    <div class="film-heading"><h2>${faculty?esc(faculty.brand)+' · '+clockLabel(films.reduce((n,e)=>n+e.scenes.length*8,0))+' total':'Watch the lessons'}</h2>
      ${faculty?`<a class="ee-link" href="#/faculty/${faculty.id}">Explore ${esc(faculty.brand)} →</a>
      <a class="ee-link" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/playlist?list=${facultyPlaylists[faculty.id]}">${esc(faculty.brand)} playlist on YouTube ↗</a>`:`<a class="ee-link" href="${full?'#/':'#/films'}">${full?'Campus home':'All scenes & transcripts'} →</a>`}
    </div>
    <div class="film-wall">${tiles}</div>
    ${full?`<section class="film-scenes"><h2>Jump to a scene</h2>
    <div class="hbu-index"><p>Choose a lesson and play any chapter. Times are minutes and seconds.</p>
    ${films.map(e=>`<details data-film="${e.key}"><summary>${e.brand} · ${e.title}</summary><div class="ee-actions">${e.scenes.map(([name],i)=>`<button data-play="${e.key}" data-start="${8*i}">${clockLabel(i*8)} · ${name}</button>`).join('')}</div></details>`).join('')}
    </div>${faculty?'':`<h2>Explore by frame</h2><p>Pick a frame to watch from the opening, middle or final challenge. The grid shows the original six films.</p>
    <div class="film-map"><img src="assets/pilot-frames.jpg" width="960" height="852" alt="Six lessons shown in three rows">
    ${[0,65,120].map(time=>window.stories.filter(e=>['divider','fees','leakage','neighbour','square','family'].includes(e.key)).map(e=>`<button data-play="${e.key}" data-start="${time}" aria-label="${e.title} at ${clockLabel(time)}"><span>▶ ${clockLabel(time)}</span></button>`).join('')).join('')}</div>
    <p>Where did half the current go?</p>
    <div class="ee-actions">${[0,72,112].map((time,i)=>`<button data-play="loop" data-start="${time}">${clockLabel(time)} · ${['The mystery','Predict','Reverse the puzzle'][i]}</button>`).join('')}</div>
    <p>Series and parallel · Compare two circuits</p>
    <div class="ee-actions">${[0,48,104].map((time,i)=>`<button data-play="paths" data-start="${time}">${clockLabel(time)} · ${['Series','Parallel','Open a branch'][i]}</button>`).join('')}</div>
    <p>Measurement · Is 3.32 V close enough?</p>
    <div class="ee-actions">${[0,48,88].map((time,i)=>`<button data-play="meter" data-start="${time}">${clockLabel(time)} · ${['Reference','Combine terms','Second reading'][i]}</button>`).join('')}</div>
    <p>Open any lesson above for the timed transcript and practice activity.</p>`}
    <a class="ee-link" href="https://www.youtube.com/@HephzibahBehulahUniversityHQ">Hephzibah Behulah University on YouTube ↗</a></section>`:''}
  </section>`;
}
const screenDialog=document.createElement('dialog');
screenDialog.className='screen-dialog';
screenDialog.setAttribute('aria-labelledby','screen-title');
document.body.append(screenDialog);
function stopFilm(){
  const video=screenDialog.querySelector('video');
  if(video){video.pause();video.removeAttribute('src');video.load()}
  screenDialog.replaceChildren();
}
screenDialog.addEventListener('close',stopFilm);
window.addEventListener('hashchange',()=>{if(screenDialog.open)screenDialog.close()});
document.addEventListener('click',event=>{
  const button=event.target.closest('button[data-play]');
  if(!button)return;
  const e=window.stories.find(s=>s.key===button.dataset.play);
  if(!e)return;
  const start=Number(button.dataset.start||0);
  screenDialog.innerHTML=`<div class="screen-bar"><strong id="screen-title">${e.title}</strong><button aria-label="Close video">✕</button></div>
    <video src="films/${e.key}.mp4" controls playsinline aria-label="${e.title}">
      <track kind="captions" label="English" srclang="en" src="films/${e.key}.vtt">
    </video>
    <a class="ee-link" href="${lessonLink(e)}">Read transcript & try the lesson →</a>`;
  screenDialog.querySelector('button').onclick=()=>screenDialog.close();
  screenDialog.showModal();
  const video=screenDialog.querySelector('video');
  if(start)video.currentTime=start;
  video.play().catch(()=>{ /* Native controls remain available. */ });
});

function youtubeLesson(e){
  const id=videoIds[e.id];
  return id ? `<a class="ee-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>` : "";
}
