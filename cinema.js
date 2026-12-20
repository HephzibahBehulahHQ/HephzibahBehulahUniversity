const clockLabel = time => [Math.floor(time/60),time%60].map(n=>String(n).padStart(2,'0')).join(':');
const lessonLink = e => '#/lesson/'+e.id.split('-')[0]+'/'+e.id;
function filmShelf(brand) {
  return '<div class="grid">'+window.stories.filter(e=>!brand||e.brand===brand).map(e=>
    `<a class="card reel" href="${lessonLink(e)}">
      <small>${e.brand} · ${e.id}</small>
      <h2>${e.title}</h2><p>${e.goal}</p>
      <small>▶ 02:08 · Silent animation</small>
    </a>`).join('')+'</div>';
}
function filmLesson(e) {
  return `<div class="pilot">
    <a class="ee-link" href="#/films">← Animation library</a>
    <h1>${e.title}</h1>
    <div class="ee-intro">
      <video controls playsinline preload="metadata" poster="films/${e.key}.jpg" aria-label="${e.title}">
        <source src="films/${e.key}.mp4" type="video/mp4">
        <track kind="captions" label="English" srclang="en" src="films/${e.key}.vtt">
        <a href="films/${e.key}.mp4">Open film</a>
      </video>
      <div>
        <div class="eyebrow">${e.theme} · 02:08 · SILENT</div>
        <h2>${e.goal}</h2>
        <p>${e.source}</p>
        ${e.url?'<a class="ee-link" target="_blank" rel="noopener noreferrer" href="'+e.url+'">Read the primary source ↗</a>':''}
        <p>Campus preview · Subject review pending</p>
        <a class="ee-link" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@hephzibahbehulah">YouTube classroom ↗</a>
      </div>
    </div>
    <details class="ee-details"><summary>Read the timed transcript</summary>
      ${e.scenes.map(([title,text],i)=>`<p><b>${clockLabel(8*i)} · ${title}</b><br>${text}</p>`).join('')}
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
