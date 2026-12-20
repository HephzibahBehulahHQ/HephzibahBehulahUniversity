window.Gate=(()=>{
 const words={
  "en": "Enter HBU|Open faculty|Explore lessons|Watch the welcome film|Preferences|Pause motion|Play motion|Media credits|Close|About|Contact|University home|Language|Theme|Background|System|Dark|Light|Chicago aerial|Energy city|Choose a faculty or try a lesson.|Hephzibah Behulah University brings the five faculties together through animated lessons and practical exercises.|Courses and films use English. Navigation follows your language choice.|Open campus|Watch with sound|Campus cinema|All lessons|Next film|Previous film|Spotlight|Read transcript|Explore the courses|Select a film|Welcome to HBU|Home|Faculties|Courses|Videos|Library|Research|Search courses|My study space|Play|Preview|Subject lessons are in English.|Aerial footage|Silent excerpt, resized to 1920 × 1080. Poster extracted.|Original animation|University artwork, original music and synthetic English narration.|Company information|Choose a department|Play film|View lesson|Contact the University through its official channel or company profile.",
  "de": "HBU betreten|Fakultät öffnen|Lektionen entdecken|Willkommensfilm ansehen|Einstellungen|Bewegung anhalten|Bewegung starten|Mediennachweise|Schließen|Über uns|Kontakt|Startseite der Universität|Sprache|Design|Hintergrund|System|Dunkel|Hell|Chicago aus der Luft|Energiestadt|Wähle eine Fakultät oder probiere eine Lektion aus.|Die Hephzibah Behulah University verbindet fünf Fakultäten mit animierten Lektionen und praktischen Übungen.|Kurse und Filme sind auf Englisch. Die Navigation folgt deiner Sprachwahl.|Zum Campus|Mit Ton ansehen|Campuskino|Alle Lektionen|Nächster Film|Vorheriger Film|Im Fokus|Transkript lesen|Kurse entdecken|Film auswählen|Willkommen an der HBU|Startseite|Fakultäten|Kurse|Videos|Bibliothek|Forschung|Kurse suchen|Mein Lernbereich|Abspielen|Vorschau|Die Fachlektionen sind auf Englisch.|Luftaufnahme|Stummer Ausschnitt, auf 1920 × 1080 skaliert. Standbild entnommen.|Eigene Animation|Eigene Illustrationen und Musik mit synthetischer englischer Erzählstimme.|Unternehmen|Fachbereich wählen|Film abspielen|Zur Lektion|Kontaktiere die Universität über ihren offiziellen Kanal oder das Unternehmensprofil.",
  "yo": "Wọ HBU|Ṣí ẹ̀ka ẹ̀kọ́|Ṣàwárí àwọn ẹ̀kọ́|Wo fíìmù ìkíni|Ètò|Dá ìṣísẹ̀ dúró|Bẹ̀rẹ̀ ìṣísẹ̀|Àwọn orísun fíìmù|Pa á dé|Nípa wa|Kàn sí wa|Ojú ìbẹ̀rẹ̀ yunifásítì|Èdè|Àwọ̀ ojú ìwé|Àwòrán abẹ́lẹ̀|Ètò ẹ̀rọ|Dúdú|Ìmọ́lẹ̀|Chicago láti òkè|Ìlú agbára|Yan ẹ̀ka kan tàbí gbìyànjú ẹ̀kọ́ kan.|Hephzibah Behulah University so ẹ̀ka márùn-ún pọ̀ nípasẹ̀ fíìmù aláwòrán àti ìṣe.|Gẹ̀ẹ́sì ni a fi ń kọ́ni àti sọ̀rọ̀ nínú fíìmù. O lè yan èdè fún ìtọ́sọ́nà.|Wọ ilé ẹ̀kọ́|Wo pẹ̀lú ohùn|Sinimá ilé ẹ̀kọ́|Gbogbo ẹ̀kọ́|Fíìmù tó kàn|Fíìmù tó kọjá|Àṣàyàn|Ka ọ̀rọ̀ fíìmù|Ṣàwárí àwọn kóòsì|Yan fíìmù|Ẹ kú àbọ̀ sí HBU|Ìbẹ̀rẹ̀|Àwọn ẹ̀ka|Àwọn kóòsì|Fíìmù|Ilé ìkàwé|Ìwádìí|Wá kóòsì|Ibi ẹ̀kọ́ mi|Mú ṣiṣẹ́|Àkọ́wò|Gẹ̀ẹ́sì ni àwọn ẹ̀kọ́ wà.|Àwòrán láti òkè|Apá fíìmù tí kò ní ohùn, 1920 × 1080. A mú àwòrán kan jáde.|Fíìmù aláwòrán wa|Àwòrán àti orin wa pẹ̀lú ohùn Gẹ̀ẹ́sì tí ẹ̀rọ ṣe.|Nípa ilé iṣẹ́|Yan ẹ̀ka|Wo fíìmù|Wo ẹ̀kọ́|Kàn sí yunifásítì lórí ikànnì rẹ̀ tàbí ojú ìwé ilé iṣẹ́.",
  "pcm": "Enter HBU|Open faculty|Find lessons|Watch di welcome film|Settings|Pause movement|Start movement|Who make di films|Close|About us|Contact us|University home|Language|Colour style|Background|Use device style|Dark|Light|Chicago from above|Energy city|Choose one faculty or try one lesson.|Hephzibah Behulah University join five faculties together with cartoon lessons and practical work.|Na English we use for lessons and films. Choose di language for di menu.|Enter campus|Watch with sound|Campus cinema|All lessons|Next film|Film wey come before|Main film|Read wetin dem talk|Find courses|Pick film|Welcome to HBU|Home|Faculties|Courses|Videos|Library|Research|Find course|My study space|Play|See small part|Na English we use teach di lessons.|Video from above|We cut one part, remove sound, resize am to 1920 × 1080 and take one picture.|Animation wey we make|Our own art and music with computer voice for English.|Company info|Choose department|Play film|Open lesson|Reach di university through di official channel or company profile."
};
 const langNames=['English','Deutsch','Yorùbá','Nigerian Pidgin'];
 const scenes=['campus-life','chicago-aerial','energy-city-artwork'];
 const future=()=>({en:'Future campus',de:'Campus der Zukunft',yo:'Ilé ẹ̀kọ́ ọjọ́ iwájú',pcm:'Campus for di future'})[lang];
 const links=[['GH','GitHub','https://github.com/HephzibahBehulah'],['f','Facebook','https://www.facebook.com/Hephzibahbehulah/'],['𝕏','X','https://x.com/HephzibaBehulah'],['IG','Instagram','https://www.instagram.com/hephzibahbehulah/'],['♪','TikTok','https://www.tiktok.com/@hephzibahbhehulah'],['in','LinkedIn','https://www.linkedin.com/in/isaacoluwoleadigun/']];
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||!!navigator.connection?.saveData;
 const read=(k,options,d)=>{try{let v=localStorage.getItem('hbu.gate.'+k);if(options.includes(v))return v}catch{}return d};
 const save=(k,v)=>{try{localStorage.setItem('hbu.gate.'+k,v)}catch{}};
 let lang=read('language',Object.keys(words),'en'),theme=read('theme',['dark','light','system'],'dark'),paused=reduced()||read('motion',['off','on'],'on')==='off';
 let scene,scope,film,second=false;
 const tx=n=>words[lang].split('|')[n];
 const name=s=>' title="'+s+'" aria-label="'+s+'"';
 const icon=(key,symbol,n)=>'<button data-hb="'+key+'"'+name(tx(n))+'>'+symbol+'</button>';
 const arrow='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
 const enter=()=>'<a class="hb-arrow" href="/hbu"'+name(tx(0))+'>'+arrow+'</a>';
 const external=([symbol,title,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'"'+name(title)+'>'+symbol+'</a>';
 const background='<video class="hb-bg" aria-hidden="true" muted playsinline loop preload="none"></video>';
 const dialog='<dialog id="hb-panel" aria-labelledby="hb-title"><div><h2 id="hb-title"></h2><button data-dismiss>×</button></div><section></section></dialog>';
 function layout(){
 return '<section class="hb-first">'+background+'<div class="hb-top"><button data-hb="about"'+name(tx(49))+'><img src="assets/hb-official.jpg" alt="Hephzibah Behulah"></button>'+
 F.map(f=>'<span class="hb-brand"><span aria-hidden="true">'+f.icon+'</span><span class="hb-brand-name">'+f.brand+'</span></span>').join('')+enter()+'</div>'+
 '<div class="hb-center"><h1>Hephzibah Behulah <span>University</span></h1>'+enter()+'</div>'+
 '<div class="hb-dock">'+icon('learn','⌁',2)+icon('film','▷',3)+icon('prefs','⚙',4)+icon('motion',paused?'▷':'Ⅱ',paused?6:5)+icon('info','ⓘ',7)+'</div>'+
 '<div class="hb-rail">'+icon('about','ⓘ',9)+external(links[0])+icon('contact','@',10)+icon('home','⌂',11)+links.slice(1).map(external).join('')+'</div>'+dialog+'</section>'
 }
 function common(){
 document.documentElement.lang=lang;
 document.body.classList.toggle('light',theme==='light'||theme==='system'&&matchMedia('(prefers-color-scheme:light)').matches);
 const nav=document.querySelectorAll('body>header nav a');
 const page=location.hash.replace(/^#\/?/,'').split('/')[0];
 const section=['faculty','department'].includes(page)?'faculties':
   ['course','module','lesson','workshop','assessment','assignment','practice'].includes(page)?'catalogue':
   ['welcome','campus-life'].includes(page)?'films':page;
 nav.forEach((a,i)=>{
   a.textContent=(i===2?'▶ ':'')+tx(35+i);
   if(a.hash==='#/'+section)a.setAttribute('aria-current',section===page?'page':'location');
   else a.removeAttribute('aria-current');
 });
 for(const [sel,i] of [['#search',40],['.tools a',41],['#theme',13]]){const el=document.querySelector(sel);el.title=tx(i);el.setAttribute('aria-label',tx(i))}
 }
 const setTheme=v=>{theme=v;save('theme',v);common()};
 function motion(v){
 paused=v;save('motion',paused?'off':'on');sync()
 }
 function sync(){
 if(!film?.isConnected)return;
 const b=document.querySelector('[data-hb=motion]');
 if(b){b.textContent=paused?'▷':'Ⅱ';b.title=tx(paused?6:5);b.setAttribute('aria-label',b.title)}
 if(paused||document.hidden||document.querySelector('#hb-panel[open],.cinema-view[open]')){film.pause();return}
 const src='assets/cinema/'+scene+'.mp4';
 if(film.getAttribute('src')!==src)film.src=src;
 film.muted=true;
 const now=film;
 film.play().catch(e=>{if(e.name!=='AbortError'&&now===film&&now.isConnected){paused=true;sync()}})
 }
 function mount(isSecond){
 second=isSecond;scope=new AbortController();
 scene=read(second?'campusScene':'entranceScene',scenes,scenes[0]);
 film=document.querySelector('.hb-bg');film.dataset.scene=scene;film.poster='assets/cinema/'+scene+(scene==='campus-life'?'.png':'.jpg');
 const panel=document.querySelector('#hb-panel'),heading=panel.querySelector('h2'),content=panel.querySelector('section'),close=panel.querySelector('button');
 close.title=tx(8);close.setAttribute('aria-label',tx(8));
 const opt=(key,label,values,labels,current)=>'<label>'+tx(label)+'<select id="hb-'+key+'">'+values.map((v,i)=>'<option value="'+v+'" '+(v===current?'selected':'')+'>'+labels[i]+'</option>').join('')+'</select></label>';
 const localLink=(href,label)=>'<a href="'+href+'">'+label+' →</a>';
 let opener;
 function show(key,button){
  opener=button;let h=tx(9),s='';
  if(key==='prefs'){
   h=tx(4);s=opt('language',12,Object.keys(words),langNames,lang)+opt('theme',13,['system','dark','light'],[tx(15),tx(16),tx(17)],theme)+opt('scene',14,scenes,[future(),tx(18),tx(19)],scene)+'<p>'+tx(22)+'</p>';
  }else if(key==='learn'||key==='home'){
   h=tx(key==='learn'?2:11);s='<p>'+tx(20)+'</p>'+localLink('/hbu',tx(0));
  }else if(key==='film'){
   h='One Spark. Five Questions.';s='<video controls playsinline poster="assets/welcome-cover.jpg" src="films/welcome.mp4"><track kind="captions" label="English" srclang="en" src="films/welcome.vtt"></video>'+localLink('#/welcome',tx(30))+localLink('#/campus-life',future())
  }else if(key==='info'){
   h=tx(7);s='<p>'+future()+' · '+tx(47)+' · HBU</p><p lang="en">An imagined future campus for an online university. Generated architectural and classroom scenery with original animated characters, synthetic English narration and original music. Pip and the classroom films use separate illustrations.</p>'+localLink('#/campus-life',tx(30))+'<p>'+tx(45)+' · Chicago · Life with Neil. '+tx(46)+'</p>'+external(['Wikimedia Commons ↗','Wikimedia Commons','https://commons.wikimedia.org/wiki/File:EVERY_ANGLE_OF_DOWNTOWN_CHICAGO_CAPTURED_BY_DRONE!.webm'])+external(['CC BY 3.0 ↗','CC BY 3.0','https://creativecommons.org/licenses/by/3.0/'])+'<p>'+tx(19)+' · '+tx(47)+' · Hephzibah Behulah</p><p>One Spark. Five Questions. · '+tx(48)+'</p>'+localLink('assets/fonts/Rajdhani-OFL.txt','Rajdhani · SIL OFL');
  }else if(key==='contact'){
   h=tx(10);s='<p>'+tx(53)+'</p>'+external(['YouTube ↗','YouTube','https://www.youtube.com/@HephzibahBehulahUniversityHQ'])+external(['LinkedIn ↗','LinkedIn',links[5][2]]);
  }else{s='<p>'+tx(21)+'</p>'+localLink('/hbu',tx(0))+localLink('#/support',tx(10))}
  heading.textContent=h;content.innerHTML=s;panel.showModal();sync();
  if(key==='film')content.querySelector('video').play().catch(()=>{});
  if(key==='prefs'){
   panel.querySelector('#hb-theme').onchange=e=>setTheme(e.target.value);
   panel.querySelector('#hb-scene').onchange=e=>{scene=e.target.value;save(second?'campusScene':'entranceScene',scene);film.pause();film.removeAttribute('src');film.dataset.scene=scene;film.poster='assets/cinema/'+scene+(scene==='campus-life'?'.png':'.jpg');film.load()};
   panel.querySelector('#hb-language').onchange=e=>{lang=e.target.value;save('language',lang);render();document.querySelector('[data-hb=prefs]').click();document.querySelector('#hb-language').focus()};
  }
 }
 close.onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
 panel.onclose=()=>{content.replaceChildren();if(opener?.isConnected)opener.focus();sync()};
 document.querySelectorAll('[data-hb]').forEach(el=>el.onclick=()=>{let k=el.dataset.hb;if(k==='motion')motion(!paused);else show(k,el)});
 document.addEventListener('visibilitychange',sync,{signal:scope.signal});
 window.addEventListener('pageshow',sync,{signal:scope.signal});
 sync()
 }
 function leave(){scope?.abort();film?.pause();film=null;document.querySelectorAll('#hb-panel video,#teaser').forEach(v=>v.pause())}
 return {layout,mount,leave,tx,icon,dialog,background,common,setTheme,sync,motion,isPaused:()=>paused};
})();