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
 const controls={
 'COURSE OUTLINE':['KURSÜBERSICHT','ÀKÓÓNÚ KÓÒSÌ','WETIN DEY DI COURSE'],
 'Lessons and activities':['Lektionen und Aufgaben','Àwọn ẹ̀kọ́ àti iṣẹ́','Lessons and wetin to do'],
 'Open →':['Öffnen →','Ṣí →','Open am →'],
 'Study activity':['Lernaufgabe','Iṣẹ́ ẹ̀kọ́','Wetin to practise'],
 'Study help':['Lernhilfe','Ìrànlọ́wọ́ ẹ̀kọ́','Help for study'],
 'STUDY HELP':['LERNHILFE','ÌRÀNLỌ́WỌ́ Ẹ̀KỌ́','HELP FOR STUDY'],
 'Using the campus':['Den Campus nutzen','Bí a ṣe ń lo ilé ẹ̀kọ́','How to use di campus'],
 'Choose a topic for instructions.':['Wähle ein Thema für die Anleitung.','Yan àkòrí kan fún ìtọ́sọ́nà.','Pick topic to see how e work.'],
 'MY STUDY SPACE':['MEIN LERNBEREICH','IBI Ẹ̀KỌ́ MI','MY STUDY SPACE'],
 'Continue learning':['Weiterlernen','Tẹ̀ síwájú nínú ẹ̀kọ́','Continue to learn'],
 'Open a lesson, run a calculation or pick up your saved work.':['Öffne eine Lektion, rechne etwas aus oder arbeite an gespeicherten Aufgaben weiter.','Ṣí ẹ̀kọ́ kan, ṣe ìṣirò tàbí tẹ̀ síwájú nínú iṣẹ́ tí o fi pamọ́.','Open lesson, calculate or continue di work wey you save.'],
 'KNOWLEDGE COMMONS':['BIBLIOTHEK','ILÉ ÌKÀWÉ','LIBRARY'],
 'Read. Watch. Investigate.':['Lesen, ansehen und nachforschen','Kàwé, wo fídíò, ṣe ìwádìí','Read, watch and find out more'],
 'The University library connects subjects and sources to its primary YouTube video classroom.':['Die Bibliothek verbindet Fächer und Quellen mit den Lektionen auf YouTube.','Ilé ìkàwé so àwọn kókó ẹ̀kọ́ àti orísun wọn pọ̀ mọ́ àwọn ẹ̀kọ́ lórí YouTube.','Di library join subjects and sources with our lessons for YouTube.'],
 'Watch animated lessons →':['Animierte Lektionen ansehen →','Wo àwọn ẹ̀kọ́ aláwòrán →','Watch animated lessons →'],
 'RESEARCH & PROJECTS':['FORSCHUNG UND PROJEKTE','ÌWÁDÌÍ ÀTI IṢẸ́ ÀKÀNṢẸ','RESEARCH AND PROJECTS'],
 'Build your portfolio':['Portfolio erstellen','Ṣe àkójọpọ̀ iṣẹ́ rẹ','Gather your work together'],
 'Use these questions to organise your research and document your work.':['Nutze diese Fragen für deine Recherche und Dokumentation.','Lo àwọn ìbéèrè yìí láti ṣètò ìwádìí rẹ kí o sì kọ iṣẹ́ rẹ sílẹ̀.','Use these questions arrange your research and record your work.'],
 'THE SCREENING ROOM':['KINOSAAL','YÀRÁ FÍÌMÙ','WHERE TO WATCH FILMS'],
 'Five faculties. One home for each lesson.':['Fünf Fakultäten. Alle Lektionen an einem Ort.','Ẹ̀ka márùn-ún. Gbogbo ẹ̀kọ́ ní ibi kan.','Five faculties. All di lessons dey here.'],
 'Self-paced study':['Selbststudium','Kọ́ ní ìyára tirẹ','Learn as e suit you'],
 'Skip to lesson':['Zur Lektion springen','Lọ sí ẹ̀kọ́','Go straight to di lesson'],
 'Module activities →':['Modulaufgaben →','Àwọn iṣẹ́ abala →','See wetin to do for dis module →'],
 'Module assessment →':['Modultest →','Ìdánwò abala →','Test for dis module →'],
 'Learning outcomes':['Lernziele','Àwọn àfojúsùn ẹ̀kọ́','Wetin you go learn'],
 'Portfolio and assessment':['Portfolio und Bewertung','Àkójọpọ̀ iṣẹ́ àti àyẹ̀wò','Your work and how we go check am'],
 'Find a course':['Kurs finden','Wá kóòsì kan','Find one course'],
 'COURSE EXPLORER':['KURSSUCHE','ÌWÁDÌÍ KÓÒSÌ','FIND COURSE'],
 'Choose a course with self-study lessons to begin now, or explore the full catalogue.':['Wähle einen Kurs zum Selbststudium oder durchsuche alle Kurse.','Yan kóòsì tí o lè kọ́ fúnra rẹ tàbí wo gbogbo kóòsì.','Pick course wey you fit study by yourself or check all di courses.'],
 'All faculties':['Alle Fakultäten','Gbogbo ẹ̀ka','All di faculties'],
 'All levels':['Alle Stufen','Gbogbo ìpele','All di levels'],
 'Foundation':['Grundlagen','Ìpìlẹ̀','Basic'],
 'Applied':['Anwendung','Ìmúlò','Practical'],
 'Available for self-study':['Zum Selbststudium','Fún ẹ̀kọ́ ara ẹni','Wey you fit study by yourself'],
 'Includes video':['Mit Video','Pẹ̀lú fídíò','Wey get video'],
 'Clear filters':['Filter löschen','Pa àwọn àlẹ̀mọ́ rẹ́','Clear di filters'],
 'Start self-paced course →':['Kurs starten →','Bẹ̀rẹ̀ kóòsì →','Start di course →'],
 'Start self-paced study →':['Selbststudium starten →','Bẹ̀rẹ̀ ẹ̀kọ́ →','Start to learn →'],
 'Course outline →':['Kursübersicht →','Àkóónú kóòsì →','See wetin dey di course →'],
 'Watch a lesson →':['Lektion ansehen →','Wo ẹ̀kọ́ →','Watch lesson →'],
 'Member files':['Meine Dateien','Àwọn fáìlì mi','My files'],
 'Saving work':['Arbeit speichern','Fi iṣẹ́ pamọ́','Save your work'],
 'Verify certificate':['Zertifikat prüfen','Ṣàyẹ̀wò ìwé ẹ̀rí','Check certificate'],
 'Support':['Hilfe','Ìrànlọ́wọ́','Get help'],
 'Animations':['Animationen','Àwọn àwòrán alárìnká','Animations'],
 'Check answers':['Antworten prüfen','Ṣàyẹ̀wò ìdáhùn','Check your answers'],
 'Try again':['Erneut versuchen','Gbìyànjú lẹ́ẹ̀kan sí i','Try again'],
 'Download review':['Auswertung herunterladen','Gba àyẹ̀wò sílẹ̀','Download di review'],
 'Calculate':['Berechnen','Ṣe ìṣirò','Calculate'],
 'Assemble your course portfolio':['Kursportfolio zusammenstellen','Kó àwọn iṣẹ́ kóòsì rẹ jọ','Put your course work together'],
 'Search by course, module or lesson…':['Kurs, Modul oder Lektion suchen…','Wá kóòsì, abala tàbí ẹ̀kọ́…','Find course, module or lesson…'],
 'Filter by faculty':['Nach Fakultät filtern','Yan ẹ̀ka','Pick faculty'],
 'Filter by level':['Nach Stufe filtern','Yan ìpele','Pick level'],
 'No courses match these filters. Clear a filter or try a different search.':['Keine Treffer. Ändere die Filter oder die Suche.','A kò rí kóòsì. Yí àlẹ̀mọ́ tàbí ọ̀rọ̀ ìwá padà.','No course match. Change filter or try another search.']
 };
 const languages=Object.keys(words);
 const original=new WeakMap();
 function translate(s){
  if(lang==='en')return s;
  const pick=a=>a[languages.indexOf(lang)-1];
  if(Object.hasOwn(controls,s))return pick(controls[s]);
  const index=['Home','Faculties','Courses','Videos','Library','Research'].indexOf(s);
  if(index>=0)return tx(34+index);
  if(s==='01 · Faculties')return '01 · '+tx(35);
  const count=s.match(/^(\d+) departments$/);
  if(count)return count[1]+' '+pick(['Fachbereiche','abala','departments']);
  const branch=s.match(/^(0[234]) · Inside (.+) · (.+)$/);
  if(branch){
   const tail=branch[1]==='02'?pick(['Fachbereiche','Àwọn abala','Departments']):branch[1]==='03'?tx(36):pick(['Lektionen und Videos nach Modul','Ẹ̀kọ́ àti fídíò ní abala kọ̀ọ̀kan','Lessons and videos for each module']);
   return branch[1]+' · '+branch[2]+' · '+tail;
  }
  const modules=s.match(/^(\d+) of (\d+) modules have lessons,/);
  if(modules)return modules[1]+'/'+modules[2]+' '+pick(['Module mit Lektionen, Übungen und Selbsttest. Speichere deine Arbeit vor dem Verlassen. Selbsttests geben keine Leistungspunkte.','abala ní ẹ̀kọ́, iṣẹ́ àti ìdánwò ara ẹni. Gba iṣẹ́ rẹ sílẹ̀ kí o tó jáde. Ìdánwò yìí kò fún ọ ní kírẹ́díìtì.','modules get lessons, practice and self-check. Download your work before you comot. Self-check no give credit.']);
  return s;
 }
 function localize(){
  const picker=document.getElementById('campus-language');
  picker.value=lang;picker.title=tx(12);picker.setAttribute('aria-label',tx(12));
  const motion=document.getElementById('motion');
  motion.title=tx(document.body.classList.contains('paused')?6:5);motion.setAttribute('aria-label',motion.title);
  const input=document.getElementById('query');
  if(input){input.placeholder=translate('Search by course, module or lesson…');input.setAttribute('aria-label',tx(40))}
  for(const [id,key] of [['faculty-filter','Filter by faculty'],['level-filter','Filter by level']])document.getElementById(id)?.setAttribute('aria-label',translate(key));
  document.querySelectorAll('footer a,footer button,.tree>h1,.tree-label,.folders-faculty small,.study-path>p,.study-path>h2,.tree .ee-link,.tree h2,.pagehead h1,.pagehead p,.container>.ee-link,.split>.box>h2,.module>span:last-child,.outline .eyebrow,.container .eyebrow,.crumbs a,.crumbs span,.filters option,.course-modes label,#reset-courses,#results .path,#results .empty,#skip-outline,.lesson button,.lesson h2').forEach(el=>{
   for(const node of el.childNodes){
    if(node.nodeType!==3||!node.data.trim())continue;
    const prev=original.get(node),s=prev?.shown===node.data?prev.source:node.data.trim();
    const label=translate(s);
    if(label===node.data.trim())continue;
    if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.value=s;
    node.data=node.data.replace(node.data.trim(),label);
    original.set(node,{source:s,shown:node.data});
   }
  });
  const result=document.getElementById('results-count');
  if(result&&result.dataset.total){
   const {total,ready}=result.dataset;
   result.textContent=total+' '+(lang==='en'?(total==='1'?'course':'courses'):tx(36))+' · '+ready+' '+translate('Available for self-study').toLowerCase();
  }
 }
 function selectLanguage(value){
  if(!languages.includes(value)||value===lang)return;
  lang=value;save('language',lang);common();localize();
  if(document.body.classList.contains('at-gate'))document.dispatchEvent(new Event('hbu-language'));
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
   h=tx(4);s=(second?opt('language',12,Object.keys(words),langNames,lang):'')+opt('theme',13,['system','dark','light'],[tx(15),tx(16),tx(17)],theme)+opt('scene',14,scenes,[future(),tx(18),tx(19)],scene)+'<p>'+tx(22)+'</p>';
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
   if(second)panel.querySelector('#hb-language').onchange=e=>{selectLanguage(e.target.value);show('prefs',opener);document.querySelector('#hb-language').focus()};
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
 return {localize,selectLanguage,layout,mount,leave,tx,icon,dialog,background,common,setTheme,sync,motion,isPaused:()=>paused};
})();