window.HBUEntrance=(()=>{
 const tx=Gate.tx;const featured={title:'One Spark. Five Questions.',key:'welcome',get brand(){return tx(33)},id:'HBU',duration:'2:12'};
 const lineup=()=>{
 const remaining=window.stories.slice(),first=[];
 for(const brand of ['Elektroniker','Trading','AI','Evangelist','Politics']){
 const n=remaining.findIndex(e=>e.brand===brand);if(n>=0)first.push(...remaining.splice(n,1))
 }
 return [featured,...first,...remaining]
 };
 const channel='https://www.youtube.com/@HephzibahBehulahUniversityHQ';
 function layout(){return `<section class="cinema" aria-label="${tx(25)}">
 ${Gate.background}${Gate.dialog}<div class="sky-specks" aria-hidden="true">${Array.from({length:42},(_,i)=>'<i style="left:'+((i*71)%99)+'%;top:'+((i*33.6)%92)+'%;animation-delay:-'+i*.8+'s"></i>').join('')}</div>
 <div class="cinema-stage"><div class="invitation">
 <div class="cinema-kicker"><span></span> HBU &nbsp; / &nbsp; ONLINE CAMPUS</div>
 <h1>Hephzibah Behulah<br><em>University</em></h1>
 <p class="cinema-motto">${window.HB_CURRICULUM.faculties.map(f=>'<a href="#/faculty/'+f.id+'">'+f.icon+' '+f.brand+'</a>').join(' <b>|</b> ')}</p>
 <div class="cinema-ctas"><a class="into" href="#/faculties">${tx(23)} <span>→</span></a><a href="${channel}" class="channel-link" target="_blank" rel="noopener noreferrer"><i>▶</i> YouTube ↗</a></div>
 </div>
 <section class="billboard" aria-label="${tx(29)}">
 <div class="marquee"><span class="spotlight">● &nbsp; ${tx(29).toUpperCase()}</span><strong id="feature-name" aria-live="polite"></strong><small id="runtime"></small></div>
 <div class="movie-screen"><video id="teaser" muted playsinline preload="metadata" aria-hidden="true"></video></div><div class="movie-tools"><button class="watch-now" id="watch-feature">▶ &nbsp; ${tx(24)}</button><button id="still" aria-label="Pause preview">Ⅱ</button>${Gate.icon('prefs','⚙',4)}${Gate.icon('info','ⓘ',7)}</div>
 </section></div>
 <section class="cinema-shelf" aria-label="${tx(32)}">
 <div class="shelf-name"><strong>${tx(25)}</strong><a href="#/films">${tx(26)} ↗</a><div class="stepper"><span id="position"></span><button aria-label="${tx(28)}" data-step="-1">‹</button><button data-step="1" aria-label="${tx(27)}">›</button></div></div>
 <div class="reel-row"></div></section>
 </section>`}
 function mount(){
 const films=lineup(),row=document.querySelector('.reel-row'),v=document.querySelector('#teaser'),btn=document.querySelector('#still');
 let picked=0,paused=Gate.isPaused();
 const sync=()=>{btn.textContent=paused?'▶':'Ⅱ';btn.setAttribute('aria-label',paused?tx(6):tx(5));document.querySelector('.cinema')?.classList.toggle('still',paused)};
 const run=()=>{v.muted=true;if(!paused&&!v.getAttribute('src'))v.src='films/'+films[picked].key+'.mp4';if(paused||document.hidden||document.querySelector('dialog[open]'))v.pause();else v.play().catch(e=>{if(e.name!=='AbortError'&&v.isConnected){paused=true;sync()}});sync()};
 const mod=n=>(n+films.length)%films.length;
 function tiles(){
 const count=innerWidth<600?3:innerWidth<980?4:6;
 const hasFocus=row.contains(document.activeElement);
 row.innerHTML=Array.from({length:count},(_,j)=>{
 const n=mod(picked+j),e=films[n],img=n?'assets/'+e.key+'.png':'assets/welcome-cover.jpg';
 return '<button class="reel-choice" data-pick="'+n+'" aria-pressed="'+(j===0)+'" aria-label="'+(j===0?tx(42):tx(43))+' '+e.title+'"><img alt="" src="'+img+'"><span><small>'+String(n+1).padStart(2,'0')+'</small>'+e.brand+'</span></button>'
 }).join('');
 if(hasFocus)row.firstElementChild.focus({preventScroll:true});
 }
 function pick(n){
 picked=mod(n);const e=films[picked];
 v.poster=picked?'assets/'+e.key+'.png':'assets/welcome-cover.jpg';if(paused){v.removeAttribute('src');v.load()}else v.src='films/'+e.key+'.mp4';
 v.classList.toggle('portrait',!!picked);
 document.querySelector('#position').textContent=String(picked+1).padStart(2,'0')+' / '+films.length;
 document.querySelector('#feature-name').textContent=e.title;
 document.querySelector('#runtime').textContent=e.duration||'2:08';
 tiles();run()
 }
 function play(){
 const e=films[picked];
 v.pause();
 const modal=document.createElement('dialog');modal.className='cinema-view';modal.setAttribute('aria-label',e.title);
 modal.innerHTML='<div><strong>'+e.title+'</strong><button aria-label="'+tx(8)+'">✕</button></div><video controls playsinline src="films/'+e.key+'.mp4" ><track kind="captions" label="English" srclang="en" src="films/'+e.key+'.vtt"></video><a href="'+(picked?lessonLink(e):'#/welcome')+'">'+tx(30)+' →</a>';
 document.body.append(modal);modal.showModal();Gate.sync();const player=modal.querySelector('video');player.play().catch(()=>{});
 const close=()=>modal.close();
 window.addEventListener('hashchange',close,{once:true});
 modal.querySelector('button').onclick=close;
 modal.onclose=()=>{window.removeEventListener('hashchange',close);player.pause();modal.remove();Gate.sync();if(v.isConnected)run()}
 }
 row.onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;const n=Number(b.dataset.pick);if(n===picked)play();else pick(n)};
 document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>pick(picked+Number(b.dataset.step)));
 document.querySelector('#watch-feature').onclick=play;
 v.onended=()=>pick(picked+1);btn.onclick=()=>{paused=!paused;Gate.motion(paused);run()};
 const resize=new ResizeObserver(()=>{if(!row.isConnected)resize.disconnect();else tiles()});resize.observe(row);
 const ctl=new AbortController();
 document.addEventListener('hbu-language',()=>{
  const q=s=>document.querySelector(s);
  q('.cinema').setAttribute('aria-label',tx(25));
  q('.into').firstChild.textContent=tx(23)+' ';
  q('.billboard').setAttribute('aria-label',tx(29));
  q('.spotlight').textContent='●  '+tx(29).toUpperCase();
  q('#watch-feature').textContent='▶  '+tx(24);
  q('.cinema-shelf').setAttribute('aria-label',tx(32));
  q('.shelf-name strong').textContent=tx(25);
  q('.shelf-name a').textContent=tx(26)+' ↗';
  for(const [sel,i] of [['[data-step="1"]',27],['[data-step="-1"]',28],['[data-hb=prefs]',4],['[data-hb=info]',7],['#hb-panel [data-dismiss]',8]]){
   const el=q(sel);el.title=tx(i);el.setAttribute('aria-label',tx(i))
  }
  tiles();sync();
 },{signal:ctl.signal});
 document.addEventListener('visibilitychange',run,{signal:ctl.signal});
 const opened=new MutationObserver(run);
 opened.observe(document.querySelector('#hb-panel'),{attributes:true,attributeFilter:['open']});
 window.addEventListener('hashchange',()=>{ctl.abort();resize.disconnect();opened.disconnect();v.pause()},{once:true});
 pick(0);
 }
 return {layout,mount}
})();