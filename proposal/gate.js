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
 const moduleNames=new Map(["Quantities and safe simulation","Ohm’s law and power","Series and parallel networks","Measurement and uncertainty","Sinusoids and RMS","Impedance and phase","Filters and resonance","Sampling and aliasing","Symbols and drawing conventions","Loads and circuit schedules","Protection principles","Inspection documentation","Requirements and schematics","Component selection","Panel layout and routing","Revision and verification","Inputs and outputs","Scan cycle and Boolean logic","Latches timers and counters","Interlocks and fault states","Sequence specifications","Analogue scaling","Fault diagnosis","Commissioning evidence","Generation and demand","Transmission and distribution","Load profiles","Energy and cost calculations","Solar resource assumptions","Wind generation profiles","Storage and conversion losses","Hybrid system evaluation","Light and human perception","Colour temperature and RGBW","Lighting layouts","Scene design and accessibility","Cabin zones and requirements","Flight-phase scene sequences","Controls and fail-safe concepts","Simulation review and documentation","Scarcity and opportunity cost","Supply and demand","Inflation and purchasing power","Reading economic indicators","Market structure","Externalities and incentives","Policy shocks","Scenario evaluation","Budgets and compounding","Diversification","Fees and liquidity","Fraud and consumer protection","Data quality and survivorship","Backtest assumptions","Position sizing and drawdown","Stress testing and reporting","Problems and users","Value propositions","Revenue and cost","Testing assumptions","Process mapping","Scheduling and capacity","Quality and risk registers","Delivery retrospective","Rules and feedback","Probability and choices","Football systems and tactics","Simulation limits and transfer","Routes and constraints","Agent and vehicle states","Accessibility and controls","Sources and attribution","Clear technical writing","Tables and diagrams","Audience and accessibility","Stakeholders and boundaries","Causal maps","Competing options","Decision audit and revision","Values and expressions","Conditions and iteration","Functions and tests","Files and error handling","Interfaces and contracts","Data validation","Version control","Integration testing","Questions and data provenance","Cleaning and missing values","SQL selection and joins","Descriptive statistics","Sampling and bias","Uncertainty and intervals","Association and confounding","Communicating results","Problem framing","Features and baselines","Train validation and test splits","Evaluation and leakage","Error analysis","Model comparison","Fairness and drift","Reproducibility and monitoring","Capabilities and limitations","Task specification","Grounding and evaluation","Privacy and human oversight","Retrieval and provenance","Cost and latency","Safety evaluation","Human review and deployment","Networks and segmentation","Identity and permissions","Logs and evidence","Incident triage","Evidence preservation","Threat modelling","Remediation in an isolated lab","Verification and response review","Canon and literary forms","Historical context","Close reading","Comparing interpretations","Genre and rhetoric","Intertextual references","Translation comparison","Interpretive research","Major theological questions","Traditions and diversity","Ethical frameworks","Reasoned disagreement","Human dignity","Work and stewardship","Technology and responsibility","Comparative ethical cases","Early communities","Councils and institutions","Reformation movements","Global Christian histories","Mission and local agency","Colonial context","Contemporary movements","Historical source criticism","Listening and boundaries","Service needs assessment","Safeguarding principles","Referral and team practice","Programme planning","Confidentiality and care","Conflict and supervision","Evaluating service outcomes","Worship traditions","Music rights","Accessible communication","Recording and consent","Language and translation","Lexical tools and limits","Parallel editions","Digital study evidence","Citizenship and rights","Branches of government","Public services","Participation and accountability","Electoral systems","Federal and local powers","Institutional checks","Comparative case evaluation","Liberty and equality","Authority and legitimacy","Justice and rights","Evaluating arguments","Pluralism and disagreement","Power and representation","Ethics of public leadership","Structured public deliberation","Problem definition","Stakeholder analysis","Policy options","Implementation constraints","Budgets and public value","Evaluation design","Distributional effects","Audit and policy revision","States and institutions","Diplomacy and agreements","Trade and interdependence","Conflict and cooperation","Human security","Development indicators","Negotiation cases","Institutional reform","Sources of law","Due process and rights","Transparency and records","Evidence and public claims","Public data provenance","Verification methods","Media and misinformation","Accessible public reporting"].map(t=>[t.toLowerCase(),t]));
 const controls={
  "DC Circuits and Evidence":["Gleichstromkreise und Messnachweise","Àwọn àyíká iná DC àti ẹ̀rí ìwọ̀n","DC circuits and wetin measurement show"],
  "AC Circuits and Signal Analysis":["Wechselstromkreise und Signalanalyse","Àwọn àyíká iná AC àti ìtúpalẹ̀ àmì","AC circuits and how to study signals"],
  "Electrical Drawings and Installation Planning":["Elektrozeichnungen und Installationsplanung","Àwòrán iná àti ètò ìfisílẹ̀ ẹ̀rọ iná","Electrical drawings and how to plan installation"],
  "Electrical CAD and Panel Engineering":["Elektro-CAD und Schaltschrankbau","CAD fún iná àti ìṣètò àpótí ìṣàkóso","Electrical CAD and how to design control panels"],
  "PLC Logic and State Machines":["SPS-Logik und Zustandsautomaten","Ìlànà PLC àti ẹ̀rọ tó ń yí ipò padà","How PLC logic and state machines dey work"],
  "Industrial Control System Design":["Entwurf industrieller Steuerungssysteme","Ìṣètò àwọn ètò ìṣàkóso ilé iṣẹ́","How to design control systems for industry"],
  "Electrical Energy Systems":["Elektrische Energiesysteme","Àwọn ètò agbára iná mànàmáná","How electric power systems dey work"],
  "Renewable Systems Planning":["Planung erneuerbarer Energiesysteme","Ìṣètò agbára tí a lè mú padà","How to plan renewable energy systems"],
  "Lighting and Colour Foundations":["Grundlagen der Licht- und Farbenlehre","Ìpìlẹ̀ ìmọ́ ìmọ́lẹ̀ àti àwọ̀","Basics of light and colour"],
  "Aircraft Cabin Lighting Design":["Lichtplanung für Flugzeugkabinen","Ìṣètò ìmọ́lẹ̀ inú ọkọ̀ òfuurufú","How to design light inside aircraft cabin"],
  "Economics for Everyday Decisions":["Ökonomie für Alltagsentscheidungen","Ìmọ̀ ọrọ̀ ajé fún ìpinnu ojoojúmọ́","Economics for decisions wey we dey make every day"],
  "Markets and Economic Evidence":["Märkte und Wirtschaftsdaten","Àwọn ọjà àti ẹ̀rí nípa ọrọ̀ ajé","Markets and wetin economic data show"],
  "Financial Literacy and Risk":["Finanzwissen und Risiko","Ìmọ̀ nípa owó àti ewu","How money and risk dey work"],
  "Trading Research and Risk Controls":["Handelsforschung und Risikokontrolle","Ìwádìí òwò àti ìṣàkóso ewu","How to study trading and control risk"],
  "Business Models and Customer Research":["Geschäftsmodelle und Kundenforschung","Àwọn ọ̀nà ìṣòwò àti ìwádìí nípa oníbàárà","Business models and how to study customers"],
  "Operations and Project Delivery":["Betriebsabläufe und Projektumsetzung","Ìṣàkóso iṣẹ́ àti ìmúṣẹ àkànṣe","How to run operations and deliver projects"],
  "Learning Through Game Systems":["Lernen mit Spielsystemen","Kíkẹ́kọ̀ọ́ nípasẹ̀ àwọn ètò eré","How to learn through games"],
  "City Logistics and Interactive Scenario Design":["Stadtlogistik und interaktive Szenarien","Ìpèsè ẹrù ní ìlú àti ìṣètò àpẹẹrẹ ìbánisọ̀rọ̀","City delivery and how to design interactive scenarios"],
  "Evidence and Professional Communication":["Belege und berufliche Kommunikation","Ẹ̀rí àti ìbánisọ̀rọ̀ níbi iṣẹ́","How to use evidence for work communication"],
  "Decision Modelling and Systems Mapping":["Entscheidungsmodelle und Systemkarten","Àwòṣe ìpinnu àti àwòrán ètò","How to model decisions and map systems"],
  "Python and Computational Thinking":["Python und algorithmisches Denken","Python àti ìrònú ní ìgbésẹ̀ kọ̀ǹpútà","Python and how to reason through computing problems"],
  "Software Design and APIs":["Softwareentwurf und APIs","Ìṣètò sọ́fítíwè àti API","How to design software and APIs"],
  "Data Literacy and SQL":["Datenkompetenz und SQL","Ìmọ̀ dátà àti SQL","How to understand data and use SQL"],
  "Statistical Investigation":["Statistische Untersuchungen","Ìwádìí pẹ̀lú ìṣirò àkójọpọ̀","How to investigate with statistics"],
  "Machine Learning Foundations":["Grundlagen des maschinellen Lernens","Ìpìlẹ̀ ẹ̀kọ́ ẹ̀rọ","Basics of how machines dey learn"],
  "Reliable Applied Machine Learning":["Zuverlässiges maschinelles Lernen in der Praxis","Lílo ẹ̀kọ́ ẹ̀rọ tó ṣeé gbẹ́kẹ̀ lé","How to use machine learning wey person fit trust"],
  "Responsible AI and Prompt Design":["Verantwortungsvolle KI und Promptgestaltung","Lílo AI pẹ̀lú ojúṣe àti ìṣètò ìtọ́ni","How to use AI responsibly and write prompts"],
  "Applied AI Product Engineering":["KI-Produktentwicklung in der Praxis","Ṣíṣe àwọn ọjà AI ní ìṣe","How to build products with AI"],
  "Defensive Cyber Foundations":["Grundlagen der Cyberabwehr","Ìpìlẹ̀ ààbò lórí ayélujára","Basics of how to protect digital systems"],
  "Incident Investigation and Secure Operations":["Vorfalluntersuchung und sicherer Betrieb","Ìwádìí ìṣẹ̀lẹ̀ àti ààbò iṣẹ́","How to review incidents and keep operations safe"],
  "Reading the Bible in Context":["Die Bibel im Kontext lesen","Kíkà Bíbélì pẹ̀lú àyíká ọ̀rọ̀ rẹ̀","How to read Bible with the context"],
  "Advanced Biblical Interpretation":["Vertiefte Bibelauslegung","Ìtumọ̀ Bíbélì ní ìjìnlẹ̀","How to interpret Bible in depth"],
  "Christian Thought and Ethical Reasoning":["Christliches Denken und ethisches Urteilen","Ìrònú Kristẹni àti ìdájọ́ ìwà","Christian thought and how to reason about right and wrong"],
  "Theology and Contemporary Life":["Theologie und heutiges Leben","Ìmọ̀ nípa Ọlọ́run àti ìgbésí ayé òde òní","Theology and how we dey live today"],
  "Christian History Foundations":["Grundlagen der Kirchengeschichte","Ìpìlẹ̀ ìtàn ìjọ Kristẹni","Basics of church history"],
  "Christianity in African and Global Contexts":["Christentum in Afrika und weltweit","Ẹ̀sìn Kristẹni ní Áfíríkà àti kárí ayé","Christianity for Africa and around di world"],
  "Communication and Community Service":["Kommunikation und Gemeinwesenarbeit","Ìbánisọ̀rọ̀ àti iṣẹ́ àwùjọ","How to communicate and serve community"],
  "Pastoral Learning and Community Projects":["Seelsorge und Gemeindeprojekte","Ẹ̀kọ́ ìtọ́jú ìjọ àti àwọn iṣẹ́ àwùjọ","Pastoral care and projects for community"],
  "Worship and Responsible Media":["Gottesdienst und verantwortungsvolle Mediennutzung","Ìjọsìn àti lílo mídíà pẹ̀lú ojúṣe","Worship and how to use media responsibly"],
  "Biblical Languages and Digital Study":["Biblische Sprachen und digitale Studienmethoden","Àwọn èdè Bíbélì àti ìkẹ́kọ̀ọ́ onídíjítà","Bible languages and how to study with digital tools"],
  "Citizenship and Public Institutions":["Staatsbürgerschaft und öffentliche Institutionen","Ẹ̀tọ́ ọmọ orílẹ̀-èdè àti àwọn ilé iṣẹ́ ìjọba","Citizenship and how public institutions dey work"],
  "Comparative Political Institutions":["Politische Institutionen im Vergleich","Ìfiwéra àwọn ilé iṣẹ́ ìṣèlú","How to compare political institutions"],
  "Political Ideas and Arguments":["Politische Ideen und Argumente","Àwọn èrò àti àríyànjiyàn ìṣèlú","Ideas and arguments for politics"],
  "Contemporary Political Reasoning":["Politische Urteilsbildung heute","Ìrònú nípa ìṣèlú òde òní","How to reason about politics today"],
  "Public Policy Foundations":["Grundlagen der öffentlichen Politik","Ìpìlẹ̀ ìlànà ìjọba","Basics of government policy"],
  "Policy Evaluation and Public Finance":["Politikbewertung und öffentliche Finanzen","Àyẹ̀wò ìlànà àti owó ìjọba","How to assess policy and public money"],
  "International Relations Foundations":["Grundlagen der internationalen Beziehungen","Ìpìlẹ̀ ìbáṣepọ̀ àgbáyé","Basics of how countries relate"],
  "Peace, Development and Global Governance":["Frieden, Entwicklung und globale Ordnung","Àlàáfíà, ìdàgbàsókè àti ìṣàkóso àgbáyé","Peace, development and how di world dey govern"],
  "Law and Public Accountability":["Recht und öffentliche Rechenschaft","Òfin àti jíjíhìn sí aráàlú","Law and how public officials dey account for their work"],
  "Civic Data and Information Integrity":["Bürgerdaten und Informationsintegrität","Dátà aráàlú àti ìpéye ìsọfúnni","Civic data and how to keep information correct"],
  "Electrical, Automation & Design":["Elektrotechnik, Automatisierung und Gestaltung","Iná mànàmáná, ìṣiṣẹ́ aládàáṣe àti àpẹrẹ","Electrical work, automation and design"],
  "Electrical Foundations":["Grundlagen der Elektrotechnik","Ìpìlẹ̀ ìmọ̀ iná mànàmáná","Basics of electrical work"],
  "Installation & Technical Design":["Installation und technische Planung","Ìfisílẹ̀ ẹ̀rọ àti àpẹrẹ iṣẹ́ ẹ̀rọ","How to plan and install technical systems"],
  "Automation & Control":["Automatisierung und Steuerung","Ìṣiṣẹ́ aládàáṣe àti ìṣàkóso","How automation and control dey work"],
  "Power & Renewable Energy":["Strom und erneuerbare Energien","Iná mànàmáná àti agbára tí a lè mú padà","Power and energy wey fit renew"],
  "Lighting & Aviation Interiors":["Beleuchtung und Flugzeuginnenräume","Ìmọ́lẹ̀ àti inú ọkọ̀ òfuurufú","Lighting and inside aircraft"],
  "Enterprise, Decisions & Interactive Systems":["Unternehmen, Entscheidungen und interaktive Systeme","Ìṣòwò, ìpinnu àti ètò ìbánisọ̀rọ̀","Business, decisions and interactive systems"],
  "Economics & Markets":["Wirtschaft und Märkte","Ọrọ̀ ajé àti ọjà","Economics and how markets dey work"],
  "Finance & Responsible Trading":["Finanzen und verantwortungsvoller Handel","Ìṣúná àti òwò pẹ̀lú ojúṣe","Money and how to trade responsibly"],
  "Enterprise & Operations":["Unternehmen und Betriebsabläufe","Ìṣòwò àti ìṣàkóso iṣẹ́","Business and how to run am"],
  "Interactive Games & Simulation":["Interaktive Spiele und Simulation","Àwọn eré ìbánisọ̀rọ̀ àti àfarawé","Games and how to simulate real situations"],
  "Communication & Decision Design":["Kommunikation und Entscheidungsprozesse","Ìbánisọ̀rọ̀ àti ètò ìpinnu","Communication and how to plan decisions"],
  "Computing, Data & Cybersecurity":["Informatik, Daten und Cybersicherheit","Ìmọ̀ kọ̀ǹpútà, dátà àti ààbò orí ayélujára","Computing, data and online safety"],
  "Programming & Software Systems":["Programmierung und Softwaresysteme","Kíkọ ètò kọ̀ǹpútà àti sọ́fítíwè","Programming and how software systems dey work"],
  "Data Analytics & Statistics":["Datenanalyse und Statistik","Ìtúpalẹ̀ dátà àti ìṣirò àkójọpọ̀","How to analyse data and statistics"],
  "Machine Learning":["Maschinelles Lernen","Ẹ̀kọ́ ẹ̀rọ","How machines dey learn"],
  "AI Systems & Human Interaction":["KI-Systeme und menschliche Interaktion","Ètò AI àti ìbáṣepọ̀ ènìyàn","AI systems and how people use dem"],
  "Cybersecurity & Networks":["Cybersicherheit und Netzwerke","Ààbò orí ayélujára àti nẹ́tíwọ́ọ̀kì","Digital safety and computer networks"],
  "Biblical Studies & Community":["Bibelwissenschaft und Gemeinde","Ìmọ̀ Bíbélì àti àwùjọ","Bible studies and community"],
  "Biblical Studies":["Bibelwissenschaft","Ẹ̀kọ́ Bíbélì","How to study Bible"],
  "Theology & Ethics":["Theologie und Ethik","Ìmọ̀ nípa Ọlọ́run àti ìwà","Theology and right conduct"],
  "Church History & World Christianity":["Kirchengeschichte und weltweites Christentum","Ìtàn ìjọ àti ẹ̀sìn Kristẹni kárí ayé","Church history and Christianity around di world"],
  "Ministry & Community Care":["Kirchlicher Dienst und Gemeindearbeit","Iṣẹ́ ìránṣẹ́ àti ìtọ́jú àwùjọ","Ministry and community care"],
  "Worship, Languages & Media":["Gottesdienst, Sprachen und Medien","Ìjọsìn, èdè àti mídíà","Worship, languages and media"],
  "Civic Leadership & Policy":["Gesellschaftliche Führung und Politik","Aṣáájú àwùjọ àti ìlànà ìjọba","Community leadership and policy"],
  "Civic Education & Institutions":["Politische Bildung und Institutionen","Ẹ̀kọ́ ọmọ orílẹ̀-èdè àti àwọn ilé iṣẹ́","Civic education and how institutions work"],
  "Political Thought & Ethics":["Politisches Denken und Ethik","Ìrònú ìṣèlú àti ìwà","Political ideas and right conduct"],
  "Public Policy & Administration":["Öffentliche Politik und Verwaltung","Ìlànà àti ìṣàkóso ìjọba","Government policy and administration"],
  "International Relations & Peace":["Internationale Beziehungen und Frieden","Ìbáṣepọ̀ àgbáyé àti àlàáfíà","Peace and how countries relate"],
  "Governance, Law & Public Evidence":["Regierungsführung, Recht und öffentliche Nachweise","Ìṣàkóso, òfin àti ẹ̀rí ìlú","Governance, law and evidence for public use"],
  "01 · Question":["01 · Forschungsfrage","01 · Ìbéèrè ìwádìí","01 · Question for research"],
  "What can you investigate with the time and materials available? Set a clear boundary for the project.":["Was kannst du mit der verfügbaren Zeit und den vorhandenen Materialien untersuchen? Grenze dein Projekt klar ein.","Kí ni o lè ṣèwádìí pẹ̀lú àkókò àti ohun èlò tí o ní? Ṣe ààlà iṣẹ́ rẹ ní kedere.","Wetin you fit investigate with di time and materials wey you get? Make am clear where di project go stop."],
  "02 · Sources":["02 · Quellen","02 · Àwọn orísun","02 · Where information come from"],
  "Record each author, title, date and link. Explain which claims each source supports.":["Notiere Autor, Titel, Datum und Link für jede Quelle. Erkläre, welche Aussagen sie stützt.","Kọ orúkọ òǹkọ̀wé, àkọlé, ọjọ́ àti ìjápọ̀ orísun kọ̀ọ̀kan sílẹ̀. Ṣàlàyé ọ̀rọ̀ tí orísun kọ̀ọ̀kan fi ẹ̀rí tì lẹ́yìn.","Write di author, title, date and link for each source. Explain which claim each source support."],
  "03 · Method":["03 · Methode","03 · Ọ̀nà ìwádìí","03 · How you do am"],
  "What did you measure or compare? Write the steps so another person could repeat them.":["Was hast du gemessen oder verglichen? Beschreibe die Schritte so, dass jemand anderes sie wiederholen kann.","Kí ni o wọ̀n tàbí fi wéra? Kọ àwọn ìgbésẹ̀ náà sílẹ̀ kí ẹlòmíràn lè tún wọn ṣe.","Wetin you measure or compare? Write di steps so another person fit repeat am."],
  "04 · Results":["04 · Ergebnisse","04 · Àbájáde","04 · Wetin you find"],
  "Keep the original files. Use units, label your figures and record any unexpected observations.":["Bewahre die Originaldateien auf. Gib Einheiten an, beschrifte Abbildungen und halte unerwartete Beobachtungen fest.","Pa àwọn fáìlì ìpilẹ̀ mọ́. Ṣàfihàn ẹyọ ìwọ̀n, fi àkọlé sí àwòrán, kí o sì kọ àwọn ohun tí o kò retí sílẹ̀.","Keep di original files. Show di units, label your diagrams and record anything wey surprise you."],
  "05 · Reflection":["05 · Reflexion","05 · Àròjinlẹ̀","05 · Think am over"],
  "Where could your method fall short? Describe what you would change next time.":["Wo liegen die Grenzen deiner Methode? Beschreibe, was du beim nächsten Mal ändern würdest.","Níbo ni ọ̀nà tí o lò ti lè kù sí? Ṣàlàyé ohun tí o máa yí padà nígbà míì.","Where your method fit fall short? Explain wetin you go change next time."],
  "06 · Sharing":["06 · Weitergabe","06 · Pínpín iṣẹ́","06 · How to share"],
  "Remove personal details and obtain permission before sharing anyone else’s work.":["Entferne persönliche Angaben und hole die Erlaubnis ein, bevor du die Arbeit anderer teilst.","Yọ àlàyé ara ẹni kúrò, kí o sì gba àṣẹ kí o tó pín iṣẹ́ ẹlòmíràn.","Comot personal details and ask for permission before you share another person work."],
  "Research & projects":["Forschung und Projekte","Ìwádìí àti iṣẹ́ àkànṣe","Research and projects"],
  "Subject collections":["Fachsammlungen","Àkójọpọ̀ àwọn kókó ẹ̀kọ́","Collections by subject"],
  "Browse the course catalogue by faculty or subject.":["Durchsuche das Kursverzeichnis nach Fakultät oder Fach.","Ṣàwárí àwọn kóòsì nípa ẹ̀ka tàbí kókó ẹ̀kọ́.","Check di course list by faculty or subject."],
  "YouTube learning channel →":["YouTube-Lernkanal →","Ìkànnì ẹ̀kọ́ YouTube →","Our YouTube channel for learning →"],
  "Explore all five Hephzibah Behulah University faculty playlists.":["Entdecke die fünf Fakultätsplaylists der Hephzibah Behulah University.","Wo àkójọ fídíò àwọn ẹ̀ka márùn-ún ti Hephzibah Behulah University.","Check di five faculty playlists for Hephzibah Behulah University."],
  "Watch the lesson and follow the calculations in the lab.":["Sieh dir die Lektion an und rechne die Beispiele im Labor nach.","Wo ẹ̀kọ́ náà kí o sì tẹ̀ lé ìṣirò rẹ̀ nínú yàrá ìdánwò.","Watch di lesson and follow di calculations for lab."],
  "▶ Video":["▶ Video","▶ Fídíò","▶ Video"],
  "Module assessment":["Modultest","Ìdánwò abala","Test for di module"],
  "Video & transcript":["Video und Transkript","Fídíò àti àkọsílẹ̀","Video and wetin dem talk"],
  "Lesson notes":["Lektionsnotizen","Àkọsílẹ̀ ẹ̀kọ́","Notes for di lesson"],
  "Worked case":["Durchgerechnetes Beispiel","Àpẹẹrẹ tí a ṣàlàyé","Example wey we work through"],
  "Guided practice":["Angeleitete Übung","Ìdánilẹ́kọ̀ọ́ pẹ̀lú ìtọ́sọ́nà","Practice with guidance"],
  "explanation":["Erklärung","àlàyé","explanation"],
  "worked case":["Beispiel mit Lösung","àpẹẹrẹ pẹ̀lú ojútùú","example wey we work through"],
  "guided practice":["angeleitete Übung","ìdánilẹ́kọ̀ọ́ pẹ̀lú ìtọ́sọ́nà","practice with guidance"],
  "evidence check":["Nachweise prüfen","àyẹ̀wò ẹ̀rí","check di evidence"],
  "Foundation to Applied Practice":["Von den Grundlagen zur Anwendung","Láti ìpìlẹ̀ dé ìmúlò","From basics to practical work"],
  "Digital-literacy induction; course-specific prerequisites below":["Einführung in digitale Kompetenzen. Die Voraussetzungen für einzelne Kurse stehen unten.","Ìṣáájú sí ìmọ̀ ẹ̀rọ onídíjítà. Wo àwọn ohun tí kóòsì kọ̀ọ̀kan ń béèrè ní ìsàlẹ̀.","Start with digital skills. Check wetin each course need below."],
  "Foundation course → applied course → moderated portfolio; later specialist courses require separate design":["Grundkurs → Anwendungskurs → geprüftes Portfolio. Weitere Fachkurse erfordern eine eigene Planung.","Kóòsì ìpìlẹ̀ → kóòsì ìmúlò → àkójọpọ̀ iṣẹ́ tí a ṣàyẹ̀wò. A nílò ètò míì fún àwọn kóòsì àkànṣe.","Basic course → practical course → portfolio wey reviewers check. Specialist courses need separate plan."],
  "Explanation":["Erklärung","Àlàyé","How e work"],
  "Interactive lab":["Interaktives Labor","Yàrá ìdánwò","Lab wey you fit try"],
  "Evidence record":["Nachweisdokumentation","Àkọsílẹ̀ ẹ̀rí","Record of wetin you find"],
  "Prediction lab":["Prognoselabor","Yàrá àsọtẹ́lẹ̀","Lab for prediction"],
  "Interactive till":["Interaktive Kasse","Ẹ̀rọ ìsanwó","Till wey you fit try"],
  "Study outline":["Lernübersicht","Àkóónú ẹ̀kọ́","Wetin you go study"],
  "Course information":["Kursinformationen","Àlàyé kóòsì","Details about di course"],
  "Digital-literacy induction":["Einführung in digitale Kompetenzen","Ìṣáájú sí ìmọ̀ ẹ̀rọ onídíjítà","Intro to digital skills"],
  "Human rubric assessment, second-marker sampling, revision and appeal":["Bewertung anhand von Kriterien, stichprobenartige Zweitkorrektur, Überarbeitung und Einspruch","Àyẹ̀wò gẹ́gẹ́ bí òṣùwọ̀n, àyẹ̀wò àpẹẹrẹ láti ọwọ́ olùṣàyẹ̀wò kejì, àtúnṣe àti ẹ̀bẹ̀","Person go mark with criteria, another marker go check samples, you fit revise and appeal"],
  "Accuracy 35% · Evidence 25% · Reasoning 25% · Communication 15%":["Genauigkeit 35% · Nachweise 25% · Begründung 25% · Darstellung 15%","Ìpéye 35% · Ẹ̀rí 25% · Ìdí 25% · Ìbánisọ̀rọ̀ 15%","Accuracy 35% · Evidence 25% · How you reason 25% · How you explain 15%"],
  "Next module":["Nächstes Modul","Abala tó kàn","Next module"],
  "Next lesson":["Nächste Lektion","Ẹ̀kọ́ tó kàn","Next lesson"],
  "Previous lesson":["Vorherige Lektion","Ẹ̀kọ́ tó kọjá","Last lesson"],
  "Back to course":["Zurück zum Kurs","Padà sí kóòsì","Go back to course"],
  "Independent work":["Selbstständige Arbeit","Iṣẹ́ ara ẹni","Work wey you go do by yourself"],
  "Check understanding":["Verständnis prüfen","Ṣàyẹ̀wò òye","Check wetin you understand"],
  "Study the question":["Fragestellung prüfen","Ṣàyẹ̀wò ìbéèrè","Study di question"],
  "Work the case":["Fall bearbeiten","Ṣàyẹ̀wò àpẹẹrẹ","Work through di case"],
  "Run the investigation":["Untersuchung durchführen","Ṣe ìwádìí","Run di investigation"],
  "Trace a circuit, interpret a drawing or test a signal. Explore automation, energy systems and the design of aircraft cabin lighting.":["Verfolge einen Stromkreis, lies eine technische Zeichnung oder prüfe ein Signal. Entdecke Automatisierung, Energiesysteme und die Lichtplanung für Flugzeugkabinen.","Tẹ̀ lé àyíká iná, ka àwòrán iṣẹ́ ẹ̀rọ tàbí dán àmì wò. Kọ́ nípa ìṣiṣẹ́ aládàáṣe, agbára àti ìmọ́lẹ̀ inú ọkọ̀ òfuurufú.","Follow one circuit, read technical drawing or test signal. Learn how automation, power systems and aircraft cabin lighting dey work."],
  "Follow a payment from a household budget to a market decision. Compare risks, test a business idea and explain the evidence behind your choice.":["Verfolge eine Zahlung vom Haushaltsbudget bis zur Marktentscheidung. Vergleiche Risiken, teste eine Geschäftsidee und begründe deine Wahl mit Belegen.","Tẹ̀ lé ìsanwó láti ètò ìnáwó ilé dé ìpinnu ọjà. Fi àwọn ewu wéra, dán èrò ìṣòwò wò, kí o sì ṣàlàyé ẹ̀rí tó ṣe àtìlẹ́yìn fún ìpinnu rẹ.","Follow how payment take move from house budget reach market decision. Compare risks, test business idea and explain wetin support your choice."],
  "Start with code and data. Learn how to test a prediction, recognise unreliable evidence and design responsible software.":["Beginne mit Code und Daten. Prüfe Vorhersagen, erkenne unzuverlässige Belege und entwickle Software verantwortungsvoll.","Bẹ̀rẹ̀ pẹ̀lú kóòdù àti dátà. Kọ́ bí a ṣe ń dán àsọtẹ́lẹ̀ wò, mọ ẹ̀rí tí kò ṣeé gbẹ́kẹ̀ lé, àti bí a ṣe ń ṣe sọ́fítíwè pẹ̀lú ojúṣe.","Start with code and data. Learn how to test prediction, spot evidence wey no reliable and build software responsibly."],
  "Read a passage in context, compare interpretations and explore how listening, history and ethics shape community service.":["Lies einen Text im Zusammenhang und vergleiche Auslegungen. Untersuche, wie Zuhören, Geschichte und Ethik die Gemeindearbeit prägen.","Ka àyọkà nínú àyíká ọ̀rọ̀ rẹ̀, fi àwọn ìtumọ̀ wéra, kí o sì ṣàyẹ̀wò ipa ìfetísílẹ̀, ìtàn àti ìwà lórí iṣẹ́ àwùjọ.","Read passage with context and compare meanings. See how listening, history and right conduct shape community work."],
  "Follow a public decision from a resident’s question to a vote, a policy and its effects. Compare institutions and check the evidence behind public claims.":["Verfolge den Weg von einer Bürgerfrage über eine Abstimmung bis zur politischen Maßnahme und ihren Folgen. Vergleiche Institutionen und prüfe öffentliche Aussagen.","Tẹ̀ lé ìbéèrè aráàlú dé ìdìbò, ìlànà ìjọba àti àbájáde rẹ̀. Fi àwọn ilé iṣẹ́ wéra kí o sì ṣàyẹ̀wò ẹ̀rí tó wà lẹ́yìn ọ̀rọ̀ gbangba.","Follow question wey person ask for community reach vote, policy and wetin follow. Compare institutions and check evidence for public claims."],
  "Departments and programmes":["Fachbereiche und Studienprogramme","Àwọn abala àti ètò ẹ̀kọ́","Departments and study programmes"],
  "Choose a department to see both courses, entry requirements and modules.":["Wähle einen Fachbereich, um beide Kurse, die Voraussetzungen und die Module zu sehen.","Yan abala kan láti rí kóòsì méjèèjì, àwọn ohun tí a nílò àti àwọn apá ẹ̀kọ́.","Pick department to see both courses, wetin you need to start and di modules."],
  "Registration and study access":["Registrierung und Lernzugang","Ìforúkọsílẹ̀ àti àǹfààní ìkẹ́kọ̀ọ́","How to register and study"],
  "Start any available self-study lesson without an account. New member registration and formal course enrolment are closed. Independent study carries no academic credit or certificate.":["Du kannst alle verfügbaren Selbstlernlektionen ohne Konto beginnen. Neue Registrierungen und die formale Kurseinschreibung sind geschlossen. Für das Selbststudium gibt es weder Leistungspunkte noch ein Zertifikat.","O lè bẹ̀rẹ̀ ẹ̀kọ́ ara ẹni láìní àkọọ́lẹ̀. Ìforúkọsílẹ̀ ọmọ ẹgbẹ́ tuntun àti kóòsì ti wà ní títì. Ẹ̀kọ́ ara ẹni kò fúnni ní kírẹ́díìtì tàbí ìwé ẹ̀rí.","You fit start any self-study lesson wey dey available without account. New registration and formal enrolment don close. Self-study no give academic credit or certificate."],
  "My study space":["Mein Lernbereich","Ibi ẹ̀kọ́ mi","My study area"],
  "Existing member sign-in":["Als Mitglied anmelden","Wọlé gẹ́gẹ́ bí ọmọ ẹgbẹ́","Sign in if you be member"],
  "Entry":["Voraussetzungen","Ohun tí a nílò","Wetin you need"],
  "Portfolio":["Arbeitsmappe","Àkójọpọ̀ iṣẹ́","Work wey you gather"],
  "Course outline":["Kursübersicht","Àkóónú kóòsì","Wetin dey di course"],
  "SELF-PACED STUDY":["SELBSTSTUDIUM","Ẹ̀KỌ́ ARA ẸNI","LEARN AT YOUR OWN PACE"],
  "Predict a meter reading, build a divider in AdigunSimulator and decide how much confidence to place in a measurement.":["Sage einen Messwert voraus, baue einen Spannungsteiler in AdigunSimulator und beurteile, wie verlässlich eine Messung ist.","Ṣe àsọtẹ́lẹ̀ ìwọ̀n, kọ́ olùpín foliteji nínú AdigunSimulator, kí o sì ṣàyẹ̀wò bí ìwọ̀n náà ṣe ṣeé gbẹ́kẹ̀ lé.","Predict wetin meter go show, build voltage divider for AdigunSimulator and decide how well you fit trust di reading."],
  "16 lessons · 4 module assessments · 1 sensor challenge":["16 Lektionen · 4 Modultests · 1 Sensoraufgabe","Ẹ̀kọ́ 16 · Ìdánwò abala 4 · Ìpèníjà sensọ̀ 1","16 lessons · 4 module tests · 1 sensor challenge"],
  "Start course":["Kurs starten","Bẹ̀rẹ̀ kóòsì","Start di course"],
  "Learn AdigunSimulator":["AdigunSimulator kennenlernen","Kọ́ bí a ṣe ń lo AdigunSimulator","Learn how to use AdigunSimulator"],
  "Series, parallel and loaded dividers":["Reihen- und Parallelschaltungen sowie belastete Spannungsteiler","Ìsopọ̀ ní ọ̀wọ́, ní ìfẹ̀gbẹ́kẹ̀gbẹ́ àti olùpín tó ní ẹrù","Series, parallel and voltage dividers wey carry load"],
  "Build a portfolio on this device":["Arbeitsmappe auf diesem Gerät erstellen","Kó iṣẹ́ rẹ jọ sórí ẹ̀rọ yìí","Gather your work for this device"],
  "Prepare the independent assignment":["Selbstständige Aufgabe vorbereiten","Múra sílẹ̀ fún iṣẹ́ ara ẹni","Prepare di assignment wey you go do by yourself"],
  "Animation and transcript":["Animation und Transkript","Àwòrán alárìnká àti àkọsílẹ̀","Animation and wetin dem talk"],
  "▶ Watch lesson":["▶ Lektion ansehen","▶ Wo ẹ̀kọ́","▶ Watch di lesson"],
  "Open lesson":["Lektion öffnen","Ṣí ẹ̀kọ́","Open di lesson"],
  "Animated lessons":["Animierte Lektionen","Àwọn ẹ̀kọ́ aláwòrán","Animated lessons dem"],
  "Watch a film here or on YouTube. Open its lesson for the transcript and practice, or choose a module to study the full topic.":["Sieh dir einen Film hier oder auf YouTube an. Öffne die Lektion für das Transkript und die Übungen oder wähle ein Modul für das gesamte Thema.","Wo fídíò níbí tàbí lórí YouTube. Ṣí ẹ̀kọ́ fún àkọsílẹ̀ àti ìdánilẹ́kọ̀ọ́ tàbí yan abala láti kẹ́kọ̀ọ́ gbogbo kókó náà.","Watch film here or for YouTube. Open di lesson to read wetin dem talk and practise, or pick module to study di whole topic."],
  "All films":["Alle Filme","Gbogbo fídíò","All di films"],
  "Watch the lessons":["Lektionen ansehen","Wo àwọn ẹ̀kọ́","Watch di lessons"],
  "Watch on YouTube ↗":["Auf YouTube ansehen ↗","Wò ó lórí YouTube ↗","Watch am for YouTube ↗"],
  "Silent":["Ohne Ton","Láìsí ohùn","No sound"],
  "On-screen text":["Text im Bild","Ọ̀rọ̀ lójú ẹ̀rọ","Text for screen"],
  "Where did half the current go?":["Wo ist die Hälfte des Stroms geblieben?","Ibo ni ìdajì ìṣàn iná lọ?","Where half di current go?"],
  "Why not 2.5 volts?":["Warum nicht 2,5 Volt?","Kí ló dé tí kò fi jẹ́ fóòlù 2.5?","Why e no be 2.5 volts?"],
  "Same parts, four and a half times the current?":["Gleiche Bauteile, viereinhalbfacher Strom?","Èròjà kan náà, ṣùgbọ́n ìṣàn iná ìlọ́po mẹ́rin ààbọ̀?","Same parts, but current come be four and half times as much?"],
  "Is 3.32 V close enough?":["Sind 3,32 V genau genug?","Ṣé 3.32 V sún mọ́ iye náà tó?","3.32 V near enough?"],
  "Can both meters be right?":["Können beide Messgeräte richtig liegen?","Ṣé ẹ̀rọ ìwọ̀n méjèèjì lè tọ̀nà?","Both meters fit dey correct?"],
  "The fee you forgot":["Die vergessene Gebühr","Owó iṣẹ́ tí o gbàgbé","Di fee wey you forget"],
  "The model saw the answer":["Das Modell kannte die Antwort","Àwòṣe náà ti rí ìdáhùn","Di model don see di answer"],
  "Who acted as a neighbour?":["Wer verhielt sich wie ein Nächster?","Ta ló ṣe bí aládùúgbò?","Who behave like neighbour?"],
  "Who decides on a federal bill?":["Wer entscheidet über einen Bundesgesetzentwurf?","Ta ló ń pinnu lórí àbá òfin ìjọba àpapọ̀?","Who dey decide on federal bill?"],
  "The eight-minute family meeting":["Die achtminütige Familienbesprechung","Ìpàdé ìdílé oníṣẹ́jú mẹ́jọ","Di family meeting wey take eight minutes"],
  "English narration":["Englischer Kommentar","Ìtàn ní èdè Gẹ̀ẹ́sì","Voice for English"],
  "▶ Play":["▶ Abspielen","▶ Mú ṣiṣẹ́","▶ Play am"],
  "Jump to a scene":["Zu einer Szene springen","Lọ sí apá fíìmù kan","Go straight to one scene"],
  "Campus home":["Campus-Startseite","Ìbẹ̀rẹ̀ ilé ẹ̀kọ́","Campus home page"],
  "Choose a lesson and play any chapter. Times are minutes and seconds.":["Wähle eine Lektion und spiele ein Kapitel ab. Die Zeiten sind in Minuten und Sekunden angegeben.","Yan ẹ̀kọ́ kan kí o sì mú orí èyíkéyìí ṣiṣẹ́. Ìṣẹ́jú àti ìṣẹ́jú àáyá ni àkókò wà.","Pick lesson and play any chapter. Time dey for minutes and seconds."],
  "Animation library":["Animationsbibliothek","Ilé ìkàwé àwòrán alárìnká","Library of animations"],
  "Watch a lesson":["Lektion ansehen","Wo ẹ̀kọ́","Watch one lesson"],
  "Choose an animation or jump to a specific scene.":["Wähle eine Animation oder springe direkt zu einer Szene.","Yan fíìmù alárìnká tàbí lọ sí apá kan pàtó.","Pick animation or go straight to one scene."],
  "Sensor circuit challenge":["Aufgabe zur Sensorschaltung","Ìpèníjà àyíká sensọ̀","Try di sensor circuit"],
  "Connect all four modules and download your feedback.":["Verbinde die Inhalte aller vier Module und lade deine Rückmeldung herunter.","So àwọn abala mẹ́rin pọ̀ kí o sì gba èsì rẹ sílẹ̀.","Join all four modules together and download your feedback."],
  "Electrical lab":["Elektrolabor","Yàrá ìdánwò iná","Lab for electrical work"],
  "Predict a voltage, compare readings and record evidence.":["Sage eine Spannung voraus, vergleiche Messwerte und dokumentiere die Ergebnisse.","Ṣe àsọtẹ́lẹ̀ foliteji, fi ìwọ̀n wéra, kí o sì kọ ẹ̀rí sílẹ̀.","Predict voltage, compare readings and record wetin you find."],
  "Open module 2 work":["Arbeit aus Modul 2 öffnen","Ṣí iṣẹ́ abala kejì","Open work for module 2"],
  "Open your saved voltage divider file. For another module, use Open file in its lab or evidence tab.":["Öffne die gespeicherte Datei deines Spannungsteilers. Für andere Module wähle „Open file“ im Labor oder im Bereich für Nachweise.","Ṣí fáìlì olùpín foliteji tí o fi pamọ́. Fún abala míì, yan “Open file” nínú yàrá ìdánwò tàbí apá ẹ̀rí.","Open di voltage divider file wey you save. For another module, pick Open file for lab or evidence tab."],
  "Keep your work":["Arbeit sichern","Pa iṣẹ́ rẹ mọ́","Keep your work safe"],
  "How saving works":["So speicherst du deine Arbeit","Bí a ṣe ń fi iṣẹ́ pamọ́","How to save work"],
  "Videos and transcripts":["Videos und Transkripte","Fídíò àti àkọsílẹ̀","Videos and wetin dem talk"],
  "Choose Play to watch. Select Open lesson and expand the timed transcript to read at your own pace.":["Wähle „Abspielen“. Öffne die Lektion und klappe das Transkript mit Zeitmarken auf, um in deinem Tempo zu lesen.","Yan “Mú ṣiṣẹ́”. Ṣí ẹ̀kọ́, kí o sì ṣí àkọsílẹ̀ tó ní àmì àkókò láti kà á bí o ṣe fẹ́.","Pick Play to watch. Open di lesson and expand di transcript with time so you fit read at your own pace."],
  "Restore your readings":["Messwerte wiederherstellen","Gba ìwọ̀n rẹ padà","Bring your readings back"],
  "Choose Open file and select the JSON file you downloaded from the lab. If a file fails to open, your current notes stay in place.":["Wähle „Open file“ und dann die JSON-Datei aus dem Labor. Falls das Öffnen fehlschlägt, bleiben deine Notizen erhalten.","Yan “Open file” àti fáìlì JSON tí o gbà láti yàrá ìdánwò. Bí fáìlì kò bá ṣí, àkọsílẹ̀ rẹ kò ní sọnù.","Pick Open file and choose di JSON file wey you download from lab. If e no open, your current notes go remain."],
  "Motion and contrast":["Bewegung und Kontrast","Ìṣípò àti ìyàtọ̀ àwọ̀","Movement and contrast"],
  "Use the pause button in the header to stop background movement. Use the circle beside it to switch between light and dark themes.":["Halte die Hintergrundbewegung mit der Pausentaste oben an. Mit dem Kreis daneben wechselst du zwischen hellem und dunklem Design.","Lo bọ́tìnì ìdádúró lókè láti dá àwòrán ẹ̀yìn dúró. Lo àyíká lẹ́gbẹ̀ẹ́ rẹ̀ láti yí àwọ̀ ojú ìwé padà.","Use pause button for top to stop background movement. Use circle beside am to change between light and dark."],
  "Study access":["Lernzugang","Àǹfààní ìkẹ́kọ̀ọ́","How to study"],
  "You can study without an account. Formal enrolment is closed. Independent study does not earn academic credit or a certificate.":["Du kannst ohne Konto lernen. Die formale Einschreibung ist geschlossen. Für das Selbststudium gibt es weder Leistungspunkte noch ein Zertifikat.","O lè kẹ́kọ̀ọ́ láìní àkọọ́lẹ̀. Ìforúkọsílẹ̀ ti wà ní títì. Ẹ̀kọ́ ara ẹni kò fúnni ní kírẹ́díìtì tàbí ìwé ẹ̀rí.","You fit learn without account. Formal enrolment don close. Self-study no give academic credit or certificate."],
  "Verify a certificate":["Zertifikat prüfen","Ṣàyẹ̀wò ìwé ẹ̀rí","Check certificate"],
  "Quantities and safe simulation":["Elektrische Größen und sichere Simulation","Àwọn ìwọ̀n iná àti àfarawé láìséwu","Wetin we dey measure for circuit and how to run simulation safely"],
  "Ohm’s law and power":["Ohmsches Gesetz und elektrische Leistung","Òfin Ohm àti agbára iná","Ohm’s law and how to calculate electric power"],
  "Series and parallel networks":["Reihen- und Parallelschaltungen","Ìsopọ̀ ní ọ̀wọ́ àti ní ìfẹ̀gbẹ́kẹ̀gbẹ́","How to join circuit for series and parallel"],
  "Measurement and uncertainty":["Messung und Messunsicherheit","Ìdíwọ̀n àti àìdánilójú","How to measure and know how sure the reading be"],
  "Sinusoids and RMS":["Sinusschwingungen und Effektivwerte","Àwọn ìgbì sáìnì àti RMS","How sine wave dey work and wetin RMS mean"],
  "Impedance and phase":["Impedanz und Phasenlage","Ìdènà sí ìṣàn iná àti ìpele ìgbì","How impedance and phase dey affect AC circuit"],
  "Filters and resonance":["Filter und Resonanz","Àwọn asẹ́ àmì àti ìdáhùn ìgbì tó lágbára","How filter dey work and when resonance dey happen"],
  "Sampling and aliasing":["Abtastung und Aliasing","Yíyan àpẹẹrẹ àmì àti ìfarajọ ìgbì","How sampling fit make one signal look like another one"],
  "Symbols and drawing conventions":["Schaltzeichen und Zeichnungskonventionen","Àwọn àmì àti ìlànà yíya àwòrán","Signs and rules wey we dey use draw circuit"],
  "Loads and circuit schedules":["Lasten und Stromkreisverzeichnisse","Àwọn ẹrù iná àti tábìlì àwọn àyíká iná","Electrical load and how to list wetin each circuit carry"],
  "Protection principles":["Grundlagen der Schutztechnik","Àwọn ìlànà ààbò","How circuit protection dey work"],
  "Inspection documentation":["Prüfdokumentation","Ìkọsílẹ̀ àyẹ̀wò","How to record wetin inspection show"],
  "Requirements and schematics":["Anforderungen und Schaltpläne","Àwọn ohun tí a nílò àti àwòrán ìsopọ̀","Wetin the design need and how to draw the circuit"],
  "Component selection":["Komponentenauswahl","Yíyan àwọn ẹ̀yà èlò","How to choose parts for the circuit"],
  "Panel layout and routing":["Schaltschrankaufbau und Leitungsführung","Ìṣètò pánẹ́ẹ̀lì àti ọ̀nà àwọn wáyà","How to arrange panel and pass wire"],
  "Revision and verification":["Überarbeitung und Verifikation","Àtúnṣe àti ìmúdájú","How to correct design and check say e meet the plan"],
  "Inputs and outputs":["Ein- und Ausgänge","Àwọn àmì ìwọlé àti ìjáde","Wetin dey enter system and wetin dey come out"],
  "Scan cycle and Boolean logic":["SPS-Zyklus und boolesche Logik","Àyípo àyẹ̀wò àti ọgbọ́n ìṣirò Boolean","How PLC dey scan and use Boolean logic"],
  "Latches timers and counters":["Speicherglieder, Zeitglieder und Zähler","Àwọn ẹ̀rọ ìdìmú ipò, aago àti ohun ìkà iye","How latch, timer and counter dey work"],
  "Interlocks and fault states":["Verriegelungen und Fehlerzustände","Àwọn ìdènà ààbò àti ipò àṣìṣe","How interlock dey work and wetin dey happen when fault show"],
  "Sequence specifications":["Spezifikation von Steuerungsabläufen","Ìlànà ìtẹ̀lé àwọn ìgbésẹ̀","How to spell out the order wey machine go follow"],
  "Analogue scaling":["Skalierung von Analogwerten","Ìyípadà òṣùwọ̀n àmì ànálọ́ọ̀gù","How to convert analogue signal to the unit wey you need"],
  "Fault diagnosis":["Fehlerdiagnose","Ìwádìí ohun tó fa àṣìṣe","How to trace wetin cause fault"],
  "Commissioning evidence":["Inbetriebnahmenachweise","Ẹ̀rí ìdánwò ṣáájú ìbẹ̀rẹ̀ iṣẹ́","Records wey show how dem test system before e start work"],
  "Generation and demand":["Stromerzeugung und Strombedarf","Ìmújáde iná àti iye tí a nílò","How much power we dey generate and how much people need"],
  "Transmission and distribution":["Übertragung und Verteilung","Gígbé iná àti pínpín rẹ̀ ká","How power dey travel reach where people dey use am"],
  "Load profiles":["Lastprofile","Bí ẹrù iná ṣe ń yí padà pẹ̀lú àkókò","How electrical load dey change with time"],
  "Energy and cost calculations":["Energie- und Kostenberechnungen","Ìṣirò iye agbára tí a lò àti ìnáwó","How to calculate energy use and wetin e go cost"],
  "Solar resource assumptions":["Annahmen zum Solarstrahlungsangebot","Àwọn àbá ìpilẹ̀ nípa agbára oòrùn","Wetin we assume about how much sunlight dey available"],
  "Wind generation profiles":["Erzeugungsprofile der Windenergie","Ìyípadà ìmújáde iná láti inú afẹ́fẹ́","How power wey wind dey generate dey change with time"],
  "Storage and conversion losses":["Speicher- und Umwandlungsverluste","Ìpàdánù agbára nígbà ìpamọ́ àti ìyípadà","Energy wey we lose as we store am or convert am"],
  "Hybrid system evaluation":["Bewertung hybrider Energiesysteme","Ìgbéléwọ̀n ètò àpapọ̀ orísun agbára","How to check system wey combine different sources of power"],
  "Light and human perception":["Licht und menschliche Wahrnehmung","Ìmọ́lẹ̀ àti bí ènìyàn ṣe ń rí i","How our eyes and brain dey see light"],
  "Colour temperature and RGBW":["Farbtemperatur und RGBW","Òṣùwọ̀n ooru àwọ̀ ìmọ́lẹ̀ àti RGBW","How colour temperature and RGBW dey work"],
  "Lighting layouts":["Beleuchtungsanordnung","Ìṣètò àwọn fìtílà","How to arrange light for different places"],
  "Scene design and accessibility":["Lichtszenen und Barrierefreiheit","Àpẹẹrẹ ìmọ́lẹ̀ àti ìrọ̀rùn lílò fún gbogbo ènìyàn","How to design lighting scenes wey everybody fit use"],
  "Cabin zones and requirements":["Kabinenzonen und Anforderungen","Àwọn agbègbè inú ọkọ̀ òfuurufú àti ohun tí wọ́n nílò","Different parts of plane cabin and wetin each part need"],
  "Flight-phase scene sequences":["Lichtszenen im Verlauf der Flugphasen","Ìtẹ̀lé ìyípadà ìmọ́lẹ̀ ní ìpele kọ̀ọ̀kan ìrìn òfuurufú","How cabin light go change for each stage of flight"],
  "Controls and fail-safe concepts":["Steuerung und Fail-Safe-Konzepte","Àwọn ohun ìdarí àti ètò ààbò nígbà ìkùnà","How control dey work and how system fit stay safe if e fail"],
  "Simulation review and documentation":["Simulationsauswertung und Dokumentation","Àtúnyẹ̀wò àfarawé àti ìkọsílẹ̀ rẹ̀","How to check simulation and write down wetin e show"],
  "Scarcity and opportunity cost":["Knappheit und Opportunitätskosten","Àìtó àti iye àǹfààní tó dára jù tí a fi sílẹ̀","When things no reach and wetin you give up as you choose"],
  "Supply and demand":["Angebot und Nachfrage","Ìpèsè àti ìbéèrè ọjà","Wetin sellers fit supply and wetin buyers want buy"],
  "Inflation and purchasing power":["Inflation und Kaufkraft","Ìgbéga iye owó ọjà àti agbára ìràjà","How rise in price dey affect wetin your money fit buy"],
  "Reading economic indicators":["Wirtschaftsindikatoren interpretieren","Òye àwọn atọ́ka ètò ọrọ̀ ajé","How to read figures wey show how economy dey go"],
  "Market structure":["Marktstruktur","Ìgbékalẹ̀ ọjà","How market take arrange and who dey compete"],
  "Externalities and incentives":["Externe Effekte und Anreize","Ipa lórí àwọn tí kò kópa àti ohun ìwúrí","How decisions dey affect other people and wetin dey motivate people"],
  "Policy shocks":["Wirtschaftspolitische Schocks","Ipa àyípadà òjijì nínú ìlànà ìjọba","Wetin fit happen when policy change suddenly"],
  "Scenario evaluation":["Szenarienbewertung","Ìgbéléwọ̀n àwọn ipò tí ó ṣeé ṣe","How to weigh wetin fit happen for different situations"],
  "Budgets and compounding":["Budgetplanung und Zinseszinseffekt","Ètò ìnáwó àti èlé lórí èlé","How to plan money and calculate interest on top interest"],
  "Diversification":["Diversifikation","Pípín ìdókòwò sí onírúurú ohun","How to spread investment make risk no gather for one place"],
  "Fees and liquidity":["Gebühren und Liquidität","Àwọn owó iṣẹ́ àti bí ó ṣe rọrùn láti sọ dúkìá di owó","Charges and how easy e be to turn asset to cash"],
  "Fraud and consumer protection":["Betrug und Verbraucherschutz","Jìbìtì àti ààbò oníbàárà","How to spot fraud and protect people wey buy things"],
  "Data quality and survivorship":["Datenqualität und Survivorship-Bias","Dídára dátà àti ojúsàájú yíyan àwọn tó ṣẹ́ kù","How to check data when only the ones wey survive dey show"],
  "Backtest assumptions":["Annahmen beim Backtesting","Àwọn àbá ìpilẹ̀ fún ìdánwò pẹ̀lú dátà àtijọ́","Wetin we assume when we test strategy with old data"],
  "Position sizing and drawdown":["Positionsgrößen und Drawdown","Ìwọ̀n ìdókòwò àfarawé àti ìṣubú láti iye tó ga jù","How big each trade be and how far value drop from the top"],
  "Stress testing and reporting":["Stresstests und Berichterstattung","Ìdánwò lábẹ́ ipò líle àti ìròyìn àbájáde","How to test for hard conditions and report wetin happen"],
  "Problems and users":["Probleme und Nutzergruppen","Àwọn ìṣòro àti àwọn aṣàmúlò","People wey go use the product and the problems wey dem get"],
  "Value propositions":["Nutzenversprechen","Àǹfààní tí a ń ṣèlérí fún oníbàárà","Wetin your product fit do wey go make people choose am"],
  "Revenue and cost":["Erlöse und Kosten","Owó tí ń wọlé àti ìnáwó","Money wey enter business and wetin business spend"],
  "Testing assumptions":["Annahmen prüfen","Dídán àwọn àbá ìpilẹ̀ wò","How to test whether wetin we assume correct"],
  "Process mapping":["Prozessdarstellung","Yíya àwòrán ìṣàn iṣẹ́","How to draw the steps wey work dey follow"],
  "Scheduling and capacity":["Termin- und Kapazitätsplanung","Ìṣètò àkókò àti agbára ìṣiṣẹ́","How to plan time and check how much work we fit do"],
  "Quality and risk registers":["Qualitäts- und Risikoregister","Àwọn àkọsílẹ̀ dídára iṣẹ́ àti ewu","How to keep records of quality and risk"],
  "Delivery retrospective":["Rückblick auf die Projektabwicklung","Àtúnyẹ̀wò iṣẹ́ lẹ́yìn ìfijiṣẹ́","How to look back on work wey team don deliver"],
  "Rules and feedback":["Regeln und Rückmeldungen","Àwọn òfin àti èsì","Rules and how you go know wetin your action cause"],
  "Probability and choices":["Wahrscheinlichkeit und Entscheidungen","Ìṣeeṣe àti yíyan","Chance say something go happen and how we take choose"],
  "Football systems and tactics":["Spielsysteme und Taktik im Fußball","Àwọn ètò àti ọgbọ́n eré bọ́ọ̀lù ẹlẹ́sẹ̀","How football teams dey arrange play and plan tactics"],
  "Simulation limits and transfer":["Grenzen der Simulation und Praxistransfer","Ààlà àfarawé àti lílo ẹ̀kọ́ rẹ̀ ní ibòmíràn","Where simulation get limit and wetin you fit use for real life"],
  "Routes and constraints":["Routen und Randbedingungen","Àwọn ipa ọ̀nà àti ìdíwọ́","Roads wey you fit follow and wetin fit block your way"],
  "Agent and vehicle states":["Zustände von Agenten und Fahrzeugen","Ipò aṣojú àti ọkọ̀","Wetin dey happen to each agent and vehicle for the simulation"],
  "Accessibility and controls":["Barrierefreiheit und Bedienung","Ìrọ̀rùn lílò fún gbogbo ènìyàn àti àwọn ohun ìdarí","How to make controls wey different people fit use"],
  "Sources and attribution":["Quellen und Urheberangaben","Àwọn orísun àti títọ́ka sí wọn","Where information come from and how to give credit"],
  "Clear technical writing":["Verständliches technisches Schreiben","Kíkọ àlàyé iṣẹ́ amọ̀ja ní kedere","How to explain technical matter well for writing"],
  "Tables and diagrams":["Tabellen und Diagramme","Àwọn tábìlì àti àwòrán àlàyé","How to use table and diagram show information"],
  "Audience and accessibility":["Zielgruppen und Barrierefreiheit","Àwọn olùgbọ́ àti olùkà àti ìrọ̀rùn ìráyè sí ìsọfúnni","Who go read am and how dem fit use am"],
  "Stakeholders and boundaries":["Interessengruppen und Systemgrenzen","Àwọn tí ọ̀ràn kàn àti ààlà ìwádìí","People wey the decision concern and where the work stop"],
  "Causal maps":["Wirkungsdiagramme","Àwòrán ìbáṣepọ̀ okùnfà àti àbájáde","How to draw map wey show wetin dey cause wetin"],
  "Competing options":["Konkurrierende Handlungsoptionen","Àwọn àṣàyàn tí a ń fi wéra","How to compare different choices wey dey compete"],
  "Decision audit and revision":["Entscheidungen prüfen und überarbeiten","Àyẹ̀wò àti àtúnṣe ìpinnu","How to check why dem take decision and when to change am"],
  "Values and expressions":["Werte und Ausdrücke","Àwọn iye àti gbólóhùn ìṣirò","Values and how code dey work out expressions"],
  "Conditions and iteration":["Bedingungen und Schleifen","Àwọn ipò àti ṣíṣe ìgbésẹ̀ léraléra","How code dey check condition and repeat work"],
  "Functions and tests":["Funktionen und Tests","Àwọn iṣẹ́ àti ìdánwò","How to write function and test am"],
  "Files and error handling":["Dateien und Fehlerbehandlung","Àwọn fáìlì àti bí a ṣe ń bójú tó àṣìṣe","How code dey handle file and error"],
  "Interfaces and contracts":["Schnittstellen und Verträge","Àwọn ọ̀nà ìbánisọ̀rọ̀ láàárín ètò àti àdéhùn wọn","How software parts dey connect and wetin each one promise to do"],
  "Data validation":["Datenvalidierung","Ìdánilójú pé dátà tẹ̀ lé ìlànà","How to check whether data follow the rules"],
  "Version control":["Versionsverwaltung","Ìṣàkóso àwọn ẹ̀dà","How to track different versions of code"],
  "Integration testing":["Integrationstests","Ìdánwò ìṣiṣẹ́ àwọn ẹ̀yà papọ̀","How to test whether software parts dey work together"],
  "Questions and data provenance":["Fragestellungen und Datenherkunft","Àwọn ìbéèrè àti ìtàn orísun dátà","Questions wey we dey ask and where the data come from"],
  "Cleaning and missing values":["Datenbereinigung und fehlende Werte","Ṣíṣe àtúnṣe dátà àti àwọn iye tí kò sí","How to clean data and handle values wey no dey"],
  "SQL selection and joins":["SQL-Abfragen und Joins","Yíyan àti síso tábìlì pọ̀ ní SQL","How to use SQL choose data and join tables"],
  "Descriptive statistics":["Deskriptive Statistik","Ìṣirò àpèjúwe dátà","How to use figures summarise data"],
  "Sampling and bias":["Stichprobenziehung und Verzerrungen","Yíyan àpẹẹrẹ àti ojúsàájú","How to choose sample and spot wetin fit make am one-sided"],
  "Uncertainty and intervals":["Unsicherheit und Intervallschätzung","Àìdánilójú àti ààlà ìṣirò","How sure we be and the range wey our estimate cover"],
  "Association and confounding":["Zusammenhänge und Störfaktoren","Ìbáṣepọ̀ àti àwọn ohun tó ń da ìtúmọ̀ rẹ̀ rú","How things dey relate and wetin else fit explain the link"],
  "Communicating results":["Ergebnisse vermitteln","Ṣíṣe àgbékalẹ̀ àbájáde","How to explain wetin the results show"],
  "Problem framing":["Problemformulierung","Sísọ ìṣòro ní pàtó","How to set out the problem wey we wan solve"],
  "Features and baselines":["Merkmale und Referenzmodelle","Àwọn àbùdá àti òṣùwọ̀n ìfiwéra","Wetin model dey use predict and how to set a baseline"],
  "Train validation and test splits":["Aufteilung in Trainings-, Validierungs- und Testdaten","Pípín dátà fún ìdánilẹ́kọ̀ọ́, ìmúdájú àti ìdánwò","How to share data for training, validation and testing"],
  "Evaluation and leakage":["Modellbewertung und Datenleckage","Ìgbéléwọ̀n àti lílo dátà tí kò yẹ","How to check model and spot data wey leak enter the wrong stage"],
  "Error analysis":["Fehleranalyse","Ìtúpalẹ̀ àṣìṣe","How to study the mistakes wey model make"],
  "Model comparison":["Modellvergleich","Ìfiwéra àwọn àwòṣe","How to compare one model with another"],
  "Fairness and drift":["Fairness und Modelldrift","Ìṣòdodo àti ìyípadà dátà bí àkókò ti ń lọ","How fair model be and how data fit change with time"],
  "Reproducibility and monitoring":["Reproduzierbarkeit und Überwachung","Àtúndánwò àti àbójútó","How to check results again and monitor the model"],
  "Capabilities and limitations":["Fähigkeiten und Grenzen","Àwọn ohun tí AI lè ṣe àti ààlà rẹ̀","Wetin AI fit do and where e get limit"],
  "Task specification":["Aufgabenspezifikation","Sísọ iṣẹ́ tí a fẹ́ ní pàtó","How to state the work wey you want AI to do"],
  "Grounding and evaluation":["Quellenbindung und Bewertung","Fífi ìdáhùn lé ẹ̀rí àti ìgbéléwọ̀n rẹ̀","How to base answer on evidence and check am"],
  "Privacy and human oversight":["Datenschutz und menschliche Aufsicht","Àṣírí àti àbójútó ènìyàn","How to protect private information and let people oversee AI"],
  "Retrieval and provenance":["Informationsabruf und Herkunftsnachweise","Àwárí ìsọfúnni àti ìtàn orísun rẹ̀","How to find information and trace where e come from"],
  "Cost and latency":["Kosten und Latenz","Ìnáwó àti àkókò ìdúró de èsì","Wetin e cost and how long answer take"],
  "Safety evaluation":["Sicherheitsbewertung","Ìgbéléwọ̀n ààbò","How to check whether AI safe to use"],
  "Human review and deployment":["Menschliche Prüfung und Bereitstellung","Àyẹ̀wò láti ọwọ́ ènìyàn àti fífi ètò sí ìlò","How people go review system before dem put am to work"],
  "Networks and segmentation":["Netzwerke und Segmentierung","Àwọn nẹ́tíwọ́ọ̀kì àti pípín wọn sí apá","How network dey work and how to divide am into sections"],
  "Identity and permissions":["Identitäten und Berechtigungen","Ìdánimọ̀ àti àṣẹ ìráyè","How to know who dey use system and wetin dem fit do"],
  "Logs and evidence":["Protokolle und Nachweise","Àwọn àkọsílẹ̀ ìṣẹ̀lẹ̀ àti ẹ̀rí","Records wey system keep and wetin dem fit prove"],
  "Incident triage":["Ersteinschätzung von Sicherheitsvorfällen","Yíyan ìṣẹ̀lẹ̀ ààbò tó yẹ ká kọ́kọ́ bójú tó","How to decide which incident need attention first"],
  "Evidence preservation":["Beweissicherung","Ìtọ́jú ẹ̀rí","How to keep evidence make e no change or go missing"],
  "Threat modelling":["Bedrohungsmodellierung","Ṣíṣe àwòṣe ewu ààbò","How to map wetin fit threaten system"],
  "Remediation in an isolated lab":["Fehlerbehebung im isolierten Labor","Àtúnṣe nínú yàrá ìdánwò tí a yà sọ́tọ̀","How to fix problem for lab wey dem separate from other systems"],
  "Verification and response review":["Überprüfung und Auswertung der Reaktion","Ìmúdájú àti àtúnyẹ̀wò ìgbésẹ̀ ìdáhùn","How to confirm say the fix work and review our response"],
  "Canon and literary forms":["Kanon und literarische Formen","Àwọn ìwé Bíbélì àti oríṣiríṣi ọ̀nà ìkọ̀wé","Books wey people accept as Scripture and styles of writing"],
  "Historical context":["Historischer Kontext","Ipò ìtàn ní àkókò yẹn","Wetin dey happen for that time in history"],
  "Close reading":["Textnahe Lektüre","Kíkà pẹ̀lú àfiyèsí kíkún","How to read passage well, word by word"],
  "Comparing interpretations":["Auslegungen vergleichen","Ìfiwéra àwọn ìtumọ̀","How to compare different ways people understand passage"],
  "Genre and rhetoric":["Gattung und Rhetorik","Oríṣi àyọkà àti ọgbọ́n ìsọ̀rọ̀","Different styles of writing and how writer dey persuade people"],
  "Intertextual references":["Intertextuelle Bezüge","Ìtọ́kasí láàárín àwọn àyọkà","How one passage dey refer to another passage"],
  "Translation comparison":["Übersetzungsvergleich","Ìfiwéra àwọn ìtumọ̀ èdè","How to compare different translations"],
  "Interpretive research":["Exegetische Forschung","Ìwádìí nípa ìtumọ̀ àyọkà","How to research wetin passage mean"],
  "Major theological questions":["Theologische Grundfragen","Àwọn ìbéèrè pàtàkì nípa ẹ̀kọ́ Ọlọ́run","Big questions about God and wetin Christians believe"],
  "Traditions and diversity":["Traditionen und Vielfalt","Onírúurú àṣà ẹ̀sìn","Different church traditions and wetin make each one unique"],
  "Ethical frameworks":["Ethische Denkmodelle","Àwọn ìlànà ìwà rere","Ways to judge wetin right and wetin wrong"],
  "Reasoned disagreement":["Begründeter Widerspruch","Àìfohùnṣọ̀kan tó dá lórí ìrònú","How to disagree and give good reasons"],
  "Human dignity":["Menschenwürde","Iyì ọmọ ènìyàn","Why every human being deserve respect"],
  "Work and stewardship":["Arbeit und verantwortliche Haushalterschaft","Iṣẹ́ àti ìtọ́jú ohun tí a fi lé wa lọ́wọ́","Work and how to care for wetin dem put for your hand"],
  "Technology and responsibility":["Technologie und Verantwortung","Ìmọ̀ ẹ̀rọ àti ojúṣe","How to use technology responsibly"],
  "Comparative ethical cases":["Vergleichende ethische Fallanalysen","Ìfiwéra àwọn ọ̀ràn ìwà rere","How to compare cases wey concern right and wrong"],
  "Early communities":["Frühe christliche Gemeinden","Àwọn àwùjọ Kristẹni ìgbà àkọ́kọ́","How the first Christian communities take live"],
  "Councils and institutions":["Konzilien und Institutionen","Àwọn ìgbìmọ̀ àti ilé-iṣẹ́ ìjọ","How church councils and other institutions take work"],
  "Reformation movements":["Reformationsbewegungen","Àwọn ẹgbẹ́ àtúnṣe ìjọ","Different movements wey push for church reform"],
  "Global Christian histories":["Geschichte des Christentums weltweit","Ìtàn ẹ̀sìn Kristẹni ní onírúurú ilẹ̀ ayé","How Christianity take develop for different parts of the world"],
  "Mission and local agency":["Mission und lokale Handlungsmacht","Iṣẹ́ ìhìnrere àti agbára àwọn ará ìbílẹ̀ láti pinnu","Mission work and how people for the area take shape am"],
  "Colonial context":["Kolonialer Kontext","Ipò lábẹ́ ìjọba amúnisìn","Wetin dey happen under colonial rule"],
  "Contemporary movements":["Zeitgenössische Bewegungen","Àwọn ẹgbẹ́ ìgbà òde òní","Christian movements wey dey today"],
  "Historical source criticism":["Historische Quellenkritik","Àyẹ̀wò fínnífínní àwọn orísun ìtàn","How to check the sources wey tell us about the past"],
  "Listening and boundaries":["Zuhören und Grenzen setzen","Fífetísílẹ̀ àti ààlà ìbáṣepọ̀","How to listen well and know where your role stop"],
  "Service needs assessment":["Bedarfsanalyse für Hilfsangebote","Ìwádìí irú ìrànlọ́wọ́ tí a nílò","How to find out wetin community need from a service"],
  "Safeguarding principles":["Grundlagen von Schutzkonzepten","Àwọn ìlànà ààbò lọ́wọ́ ìpalára àti ìlòkulò","Basic ways to protect people from harm"],
  "Referral and team practice":["Weitervermittlung und Teamarbeit","Ìtọ́kasí sí olùrànlọ́wọ́ mìíràn àti iṣẹ́ àjọṣe","How to link people to support and work as a team"],
  "Programme planning":["Programmplanung","Ìgbékalẹ̀ ètò iṣẹ́","How to plan community programme"],
  "Confidentiality and care":["Vertraulichkeit und Fürsorge","Ìpamọ́ àṣírí àti ìtọ́jú","How to care for people and keep their matter private"],
  "Conflict and supervision":["Konflikte und Supervision","Ìforígbárí àti àbójútó","How to handle disagreement and who go supervise the work"],
  "Evaluating service outcomes":["Wirkung von Hilfsangeboten bewerten","Ìgbéléwọ̀n àbájáde iṣẹ́ ìrànlọ́wọ́","How to check wetin change after the service"],
  "Worship traditions":["Gottesdiensttraditionen","Àwọn àṣà ìjọsìn","Different ways Christians dey worship"],
  "Music rights":["Musikrechte","Ẹ̀tọ́ lórí orin","Who get right to use music and wetin the right cover"],
  "Accessible communication":["Barrierefreie Kommunikation","Ìbánisọ̀rọ̀ tó rọrùn fún gbogbo ènìyàn","How to share information so everybody fit follow"],
  "Recording and consent":["Aufnahmen und Einwilligung","Gbígba ohùn àti àwòrán sílẹ̀ àti ìyọ̀ǹda","How to get permission before you record"],
  "Language and translation":["Sprache und Übersetzung","Èdè àti ìtumọ̀ èdè","How language and translation dey work"],
  "Lexical tools and limits":["Lexikalische Hilfsmittel und ihre Grenzen","Àwọn irinṣẹ́ ìwádìí ọ̀rọ̀ àti ààlà wọn","Tools wey help us study words and where dem get limit"],
  "Parallel editions":["Parallelausgaben","Àwọn ẹ̀dà tí a tò lẹ́gbẹ̀ẹ́ ara wọn","How to study different editions side by side"],
  "Digital study evidence":["Nachweise für digitale Textarbeit","Ẹ̀rí ìkẹ́kọ̀ọ́ pẹ̀lú ìmọ̀ ẹ̀rọ","How to show evidence for wetin you find with digital study tools"],
  "Citizenship and rights":["Staatsbürgerschaft und Rechte","Jíjẹ́ ọmọ orílẹ̀-èdè àti ẹ̀tọ́","Wetin e mean to be citizen and the rights wey you get"],
  "Branches of government":["Staatsgewalten","Àwọn ẹ̀ka ìjọba","Different arms of government and wetin dem dey do"],
  "Public services":["Öffentliche Dienstleistungen","Àwọn iṣẹ́ ìjọba fún aráàlú","Services wey government dey provide for people"],
  "Participation and accountability":["Beteiligung und Rechenschaftspflicht","Ìkópa àti jíjíhìn","How people fit take part and hold leaders to account"],
  "Electoral systems":["Wahlsysteme","Àwọn ètò ìdìbò","Different ways to run election and decide who win"],
  "Federal and local powers":["Zuständigkeiten von Bund und Kommunen","Agbára ìjọba àpapọ̀ àti ìjọba ìbílẹ̀","Powers wey federal and local government get"],
  "Institutional checks":["Institutionelle Kontrollmechanismen","Àwọn ìdènà lórí lílo agbára àwọn ẹ̀ka ìjọba","How institutions dey check one another make power no pass limit"],
  "Comparative case evaluation":["Vergleichende Fallbewertung","Ìgbéléwọ̀n àwọn ọ̀ràn nípasẹ̀ ìfiwéra","How to compare cases and judge wetin dem show"],
  "Liberty and equality":["Freiheit und Gleichheit","Òmìnira àti ìdọ́gba","Freedom and equal treatment for everybody"],
  "Authority and legitimacy":["Autorität und Legitimität","Àṣẹ àti ìtẹ́wọ́gbà rẹ̀","Who get power and wetin give dem right to use am"],
  "Justice and rights":["Gerechtigkeit und Rechte","Ìdájọ́ òdodo àti ẹ̀tọ́","Justice and the rights wey people get"],
  "Evaluating arguments":["Argumente bewerten","Ìgbéléwọ̀n àwọn àríyànjiyàn","How to weigh the reasons wey people give"],
  "Pluralism and disagreement":["Pluralismus und Meinungsverschiedenheiten","Onírúurú èrò àti àìfohùnṣọ̀kan","How people wey get different views fit live together and disagree"],
  "Power and representation":["Macht und Repräsentation","Agbára àti aṣojú aráàlú","Who get power and who dey speak for people"],
  "Ethics of public leadership":["Ethik öffentlicher Führungsverantwortung","Ìlànà ìwà rere fún aṣáájú ìlú","Wetin right and wrong mean for public leadership"],
  "Structured public deliberation":["Strukturierte öffentliche Beratung","Ìjíròrò aráàlú tó tẹ̀ lé ìlànà","How to organise public discussion make people weigh the matter"],
  "Problem definition":["Problemdefinition","Ìtumọ̀ ìṣòro ní pàtó","How to state the problem clearly"],
  "Stakeholder analysis":["Analyse der Interessengruppen","Ìtúpalẹ̀ àwọn tí ọ̀ràn kàn","How to study who the matter concern and wetin each side want"],
  "Policy options":["Politische Handlungsoptionen","Àwọn àṣàyàn ìlànà ìjọba","Different policies wey government fit choose"],
  "Implementation constraints":["Hürden bei der Umsetzung","Àwọn ìdíwọ́ fún ìmúṣẹ","Wetin fit make am hard to put plan to work"],
  "Budgets and public value":["Öffentliche Haushalte und gesellschaftlicher Nutzen","Ètò ìnáwó àti àǹfààní fún aráàlú","How to plan public spending and check wetin people gain"],
  "Evaluation design":["Evaluationsdesign","Ìgbékalẹ̀ ètò ìgbéléwọ̀n","How to plan the way you go check results"],
  "Distributional effects":["Verteilungswirkungen","Bí àǹfààní àti ẹrù ṣe pín láàárín àwọn ẹgbẹ́","Who gain and who bear the cost"],
  "Audit and policy revision":["Prüfung und Überarbeitung politischer Maßnahmen","Àyẹ̀wò àti àtúnṣe ìlànà ìjọba","How to check policy and make changes"],
  "States and institutions":["Staaten und Institutionen","Àwọn orílẹ̀-èdè àti ètò ìṣàkóso wọn","Countries and the institutions wey dem dey work with"],
  "Diplomacy and agreements":["Diplomatie und Abkommen","Ìbáṣepọ̀ àwọn orílẹ̀-èdè àti àdéhùn","How countries dey talk and reach agreement"],
  "Trade and interdependence":["Handel und wechselseitige Abhängigkeit","Ìṣòwò àti bí orílẹ̀-èdè ṣe gbára lé ara wọn","How countries dey trade and depend on one another"],
  "Conflict and cooperation":["Konflikt und Kooperation","Ìforígbárí àti ìfọwọ́sowọ́pọ̀","How countries dey clash and work together"],
  "Human security":["Menschliche Sicherheit","Ààbò ọmọ ènìyàn","How to keep people safe from harm and serious hardship"],
  "Development indicators":["Entwicklungsindikatoren","Àwọn atọ́ka ìdàgbàsókè","Figures wey show how development dey go"],
  "Negotiation cases":["Fallstudien zu Verhandlungen","Àwọn àpẹẹrẹ ìdúnàádúrà","Cases wey show how people dey negotiate"],
  "Institutional reform":["Institutionelle Reformen","Àtúnṣe àwọn ètò ìṣàkóso","How to change the way institutions dey work"],
  "Sources of law":["Rechtsquellen","Àwọn orísun òfin","Where law dey come from"],
  "Due process and rights":["Rechtsstaatliche Verfahren und Rechte","Títẹ̀lé ìlànà òfin àti ẹ̀tọ́","How to follow proper legal steps and respect people’s rights"],
  "Transparency and records":["Transparenz und Aktenführung","Ìṣípayá àti àkọsílẹ̀","How to make public work open and keep records"],
  "Evidence and public claims":["Belege und öffentliche Behauptungen","Ẹ̀rí àti àwọn ohun tí a sọ ní gbangba","Evidence for wetin people dey claim for public"],
  "Public data provenance":["Herkunft öffentlicher Daten","Ìtàn orísun dátà ìgbangba","Where public data come from and how e take reach us"],
  "Verification methods":["Verifikationsmethoden","Àwọn ọ̀nà ìmúdájú","Different ways to check whether information correct"],
  "Media and misinformation":["Medien und Fehlinformationen","Àwọn ilé iṣẹ́ ìròyìn àti ìsọfúnni tí kò tọ́","How wrong information dey spread for media"],
  "Accessible public reporting":["Barrierefreie öffentliche Berichterstattung","Gbígbé ìròyìn kalẹ̀ kí gbogbo aráàlú lè ráyè sí i","How to report public matters so everybody fit understand"],
  "Calculated circuit, native project and measurement report":["Berechnete Schaltung, Projekt im Originalformat und Messbericht","Àyíká iná tí a ṣírò, iṣẹ́ ní ọ̀nà ìpilẹ̀ àti ìròyìn ìwọ̀n","Circuit calculations, original project file and report of readings"],
  "Editable electrical plan, component schedule and inspection rationale":["Bearbeitbarer Elektroplan, Bauteilliste und Begründung der Prüfung","Àwòrán iná tó ṣeé túnṣe, àkójọ ẹ̀yà àti ìdí àyẹ̀wò","Electrical plan wey you fit edit, parts list and reason for inspection"],
  "Native PLC project, state table and fault-injection trace":["SPS-Projekt im Originalformat, Zustandstabelle und Protokoll simulierter Fehler","Iṣẹ́ PLC ní ọ̀nà ìpilẹ̀, tábìlì ipò àti àkọsílẹ̀ àṣìṣe àfarawé","Original PLC project, state table and record of simulated faults"],
  "Reproducible energy model with uncertainty and demand scenarios":["Reproduzierbares Energiemodell mit Unsicherheiten und Bedarfsszenarien","Àwòṣe agbára tó ṣeé tún ṣe pẹ̀lú àìdánilójú àti àpẹẹrẹ ìbéèrè","Energy model wey others fit repeat with uncertainty and demand scenarios"],
  "Native aircraft interior lighting scene and design justification":["Lichtszene für eine Flugzeugkabine im Originalformat mit Entwurfsbegründung","Àpẹẹrẹ ìmọ́lẹ̀ inú ọkọ̀ òfuurufú ní ọ̀nà ìpilẹ̀ àti ìdí àpẹrẹ","Original aircraft cabin lighting scene and why you design am so"],
  "Evidence-led market brief with sources and limitations":["Marktanalyse mit Belegen, Quellen und Grenzen","Àlàyé ọjà pẹ̀lú ẹ̀rí, orísun àti ààlà","Market report with evidence, sources and limits"],
  "Paper-only risk research; no live orders or profit promise":["Risikostudie auf dem Papier ohne echte Aufträge oder Gewinnversprechen","Ìwádìí ewu lórí ìwé láìsí òwò gidi tàbí ìlérí èrè","Research risk on paper only. No real orders or promise of profit"],
  "Business case and auditable delivery plan":["Geschäftskonzept und überprüfbarer Umsetzungsplan","Àbá ìṣòwò àti ètò ìmúṣẹ tó ṣeé ṣàyẹ̀wò","Business case and plan wey person fit check"],
  "Original scenario specification and recorded playtest evidence":["Eigener Szenarioentwurf und dokumentierter Spieltest","Àpẹẹrẹ eré ti ara ẹni àti àkọsílẹ̀ ìdánwò rẹ̀","Your own scenario and record of how di playtest go"],
  "Traceable decision brief and editable systems diagram":["Nachvollziehbare Entscheidungsvorlage und bearbeitbares Systemdiagramm","Àlàyé ìpinnu tó ṣeé tọpinpin àti àwòrán ètò tó ṣeé túnṣe","Decision report wey person fit trace and system map wey you fit edit"],
  "Runnable tested application with documented assumptions":["Getestete, ausführbare Anwendung mit dokumentierten Annahmen","Ètò kọ̀ǹpútà tí a ti dán wò àti àkọsílẹ̀ àwọn àbá ìpilẹ̀","App wey person fit run, with tests and assumptions written down"],
  "Reproducible data report with query files and limitations":["Reproduzierbarer Datenbericht mit Abfragedateien und Grenzen","Ìròyìn dátà tó ṣeé tún ṣe pẹ̀lú fáìlì ìbéèrè àti ààlà","Data report wey others fit repeat, with query files and limits"],
  "Held-out evaluation report, model card and reproducible experiment":["Auswertung mit zurückgehaltenen Daten, Modellbeschreibung und reproduzierbares Experiment","Ìròyìn àyẹ̀wò dátà tí a yà sọ́tọ̀, àlàyé àwòṣe àti ìdánwò tó ṣeé tún ṣe","Report on separate test data, model card and experiment wey others fit repeat"],
  "Evaluated AI workflow with cited sources and review controls":["Bewerteter KI-Arbeitsablauf mit Quellenangaben und Prüfschritten","Ètò iṣẹ́ AI tí a ṣàyẹ̀wò pẹ̀lú orísun àti ìlànà àtúnyẹ̀wò","AI workflow wey you test with sources and review steps"],
  "Supplied-evidence incident report and verified defensive correction":["Vorfallbericht auf Grundlage der bereitgestellten Belege und überprüfte Schutzmaßnahme","Ìròyìn ìṣẹ̀lẹ̀ látinú ẹ̀rí tí a pèsè àti àtúnṣe ààbò tí a ṣàyẹ̀wò","Incident report from di evidence provided and correction wey you verify"],
  "Source-cited passage study distinguishing text and interpretation":["Textstudie mit Quellenangaben und klarer Trennung von Wortlaut und Auslegung","Ìkẹ́kọ̀ọ́ àyọkà pẹ̀lú orísun tó ya ọ̀rọ̀ sí mímọ̀ kúrò nínú ìtumọ̀","Study with sources wey separate di passage from your interpretation"],
  "Clearly attributed theological position and balanced case analysis":["Theologische Position mit Quellenangabe und ausgewogene Fallanalyse","Èrò nípa ẹ̀kọ́ Ọlọ́run pẹ̀lú orísun àti ìtúpalẹ̀ tó dọ́gba","Theological position with sources and balanced case analysis"],
  "Critical timeline and contextual source commentary":["Kritische Zeitleiste mit Einordnung der Quellen","Àtẹ ìtàn pẹ̀lú àyẹ̀wò orísun nínú àyíká rẹ̀","Timeline with careful review of sources and context"],
  "Supervised service proposal; not a counselling licence":["Betreutes Dienstprojekt ohne Beratungsbefugnis","Àbá iṣẹ́ ìrànlọ́wọ́ lábẹ́ àbójútó tí kò fúnni ní àṣẹ ìgbaninímọ̀ràn","Supervised service proposal. E no give licence to counsel"],
  "Licensed media plan and source-aware word study":["Medienplan mit Nutzungsrechten und Wortstudie mit Quellenangaben","Ètò mídíà pẹ̀lú àṣẹ lílò àti ìkẹ́kọ̀ọ́ ọ̀rọ̀ pẹ̀lú orísun","Media plan with permission and word study with sources"],
  "Neutral comparative institutions brief with primary sources":["Neutraler Institutionenvergleich mit Primärquellen","Ìfiwéra àwọn ilé iṣẹ́ láìṣègbè pẹ̀lú orísun àkọ́kọ́","Fair comparison of institutions with first-hand sources"],
  "Balanced argument map with counterarguments and citations":["Ausgewogene Argumentationsübersicht mit Gegenargumenten und Belegen","Àwòrán àríyànjiyàn pẹ̀lú èrò òdì àti ẹ̀rí","Balanced map of arguments with other views and sources"],
  "Policy options appraisal with uncertainty and implementation plan":["Bewertung politischer Optionen mit Unsicherheiten und Umsetzungsplan","Àyẹ̀wò àwọn àṣàyàn ìlànà pẹ̀lú àìdánilójú àti ètò ìmúṣẹ","Compare policy options with uncertainty and plan to carry am out"],
  "Source-based diplomatic case study and negotiation reflection":["Diplomatische Fallstudie mit Quellen und Reflexion zur Verhandlung","Ìwádìí ìbáṣepọ̀ orílẹ̀-èdè pẹ̀lú orísun àti àròjinlẹ̀ lórí ìdúnàádúrà","Case study on diplomacy with sources and review of negotiation"],
  "Reproducible public-evidence dossier; no legal-advice claim":["Nachprüfbare Sammlung öffentlicher Belege ohne Rechtsberatung","Àkójọpọ̀ ẹ̀rí ìlú tó ṣeé ṣàyẹ̀wò tí kò fúnni ní ìmọ̀ràn òfin","Public evidence wey person fit check. No legal advice"],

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
  if(s.startsWith('Faculty of '))return pick(['Fakultät für ','Ẹ̀ka ','Faculty for '])+translate(s.slice(11));
  if(s.startsWith('▶ '))return '▶ '+translate(s.slice(2));
  if(s.startsWith('· '))return '· '+translate(s.slice(2));
  if(s.endsWith(' ·'))return translate(s.slice(0,-2))+' ·';
  const study=s.match(/^Study (\w+\d+)$/);
  if(study)return pick(['Kurs '+study[1],'Kọ́ '+study[1],'Study '+study[1]]);
  const week=s.match(/^(.+) weeks suggested$/);
  if(week&&!s.includes(' · '))return pick([week[1]+' Wochen empfohlen','A dábàá ọ̀sẹ̀ '+week[1],week[1]+' weeks na wetin we suggest']);
  const exam=s.match(/^(.+) assessment$/);
  if(exam)return pick(['Test zu „'+translate(exam[1])+'“','Ìdánwò fún '+translate(exam[1]),'Test for '+translate(exam[1])]);
  const video=s.match(/^Watch (.+) films and explore scenes$/);
  if(video)return pick([video[1]+'-Filme und Szenen ansehen','Wo fíìmù '+video[1]+' àti àwọn apá rẹ̀','Watch '+video[1]+' films and check di scenes']);
  const media=s.match(/^(\d+) stories across (\d+) faculties$/);
  if(media)return pick([media[1]+' Geschichten aus '+media[2]+' Fakultäten','Ìtàn '+media[1]+' láti ẹ̀ka '+media[2],media[1]+' stories from '+media[2]+' faculties']);
  const item=s.match(/^(Module|Lesson) (\d+)( ↗)?$/);
  if(item)return (item[1]==='Module'?pick(['Modul','Abala','Module']):pick(['Lektion','Ẹ̀kọ́','Lesson']))+' '+item[2]+(item[3]||'');
  const clip=s.match(/^MODULE (\d+) \/ LESSON (\d+) · 2 MIN 08 SEC$/);
  if(clip)return translate('Module '+clip[1])+' / '+translate('Lesson '+clip[2])+' · 02:08';
  const stat=s.match(/^(\d+) (courses|films?|study hours)$/);
  if(stat)return stat[1]+' '+(stat[2]==='courses'?tx(36):stat[2]==='study hours'?pick(['Lernstunden','wákàtí ẹ̀kọ́','study hours']):pick([stat[1]==='1'?'Film':'Filme','fídíò','films']));
  if(s.endsWith(' modules ready for self-study'))return translate(s.slice(0,-15));
  if(s.endsWith(' on YouTube ↗'))return s.slice(0,-13)+pick([' auf YouTube ↗',' lórí YouTube ↗',' for YouTube ↗']);
  if(s.startsWith('/ '))return '/ '+translate(s.slice(2));
  if(s.endsWith(' →'))return translate(s.slice(0,-2))+' →';
  if(s.startsWith('← '))return '← '+translate(s.slice(2));
  const hours=s.match(/^(\d+) hours$/);
  if(hours)return pick([hours[1]+' Stunden','Wákàtí '+hours[1],hours[1]+' hours']);
  const ready=s.match(/^(\d+) of (\d+) modules ready$/);
  if(ready)return pick([ready[1]+' von '+ready[2]+' Modulen verfügbar',ready[1]+' nínú abala '+ready[2]+' ti ṣetán',ready[1]+' out of '+ready[2]+' modules don ready']);
  const total=s.match(/^(\d+) modules$/);
  if(total)return pick([total[1]+' Module','Abala '+total[1],total[1]+' modules']);
  const time=s.match(/^(\d+) study hours · (.+) · Suggested duration (.+) weeks$/);
  if(time)return [translate(time[1]+' hours'),translate(time[2]),pick(['Empfohlen: '+time[3]+' Wochen','Àkókò tí a dábàá: ọ̀sẹ̀ '+time[3],'Time wey we suggest: '+time[3]+' weeks'])].join(' · ');
  if(s.startsWith('Estimated study time · '))return pick(['Geschätzte Lernzeit','Àkókò ẹ̀kọ́ tí a fojú díwọ̀n','Time wey e fit take'])+' · '+translate(s.split(' · ')[1]);
  if(s.startsWith('Prerequisites · '))return pick(['Voraussetzungen','Ohun tí a nílò','Wetin you need'])+' · '+translate(s.slice(16));
  const goal=s.match(/^Explain and apply (.+) using traceable evidence\.$/);
  const example=s.match(/^Explain (.+), apply it to a bounded case and justify the result\.$/);
  const practice=s.match(/^Complete a documented (.+) case; state sources, method, result and limitations\.$/);
  if(goal||example||practice){
   const key=moduleNames.get((goal||example||practice)[1].toLowerCase());
   if(key){
    const title=translate(key);
    if(goal)return title+' – '+pick(['Erkläre das Thema und wende es mit nachvollziehbaren Belegen an.','Ṣàlàyé kókó náà, kí o sì lò ó pẹ̀lú ẹ̀rí tó ṣeé tọpinpin.','Explain am and use evidence wey person fit trace.']);
    if(example)return title+' – '+pick(['Erkläre das Thema, wende es auf einen klar abgegrenzten Fall an und begründe das Ergebnis.','Ṣàlàyé kókó náà, lò ó fún àpẹẹrẹ pàtó kí o sì fi ìdí àbájáde múlẹ̀.','Explain am, try am for one clear case and give reason for di result.']);
    return title+' – '+pick(['Dokumentiere einen Fall mit Quellen, Methode, Ergebnis und Grenzen.','Ṣe àkọsílẹ̀ àpẹẹrẹ kan pẹ̀lú orísun, ọ̀nà, àbájáde àti ààlà.','Record one case with sources, method, result and limits.']);
   }
  }
  if(!s.startsWith('0')&&s.includes(' · '))return s.split(' · ').map(translate).join(' · ');
  if(/^0\d · /.test(s)&&!s.includes(' · Inside '))return s.slice(0,5)+translate(s.slice(5));
  const count=s.match(/^(\d+) departments$/);
  if(count)return count[1]+' '+pick(['Fachbereiche','abala','departments']);
  const branch=s.match(/^(0[234]) · Inside (.+) · (.+)$/);
  if(branch){
   const tail=branch[1]==='02'?pick(['Fachbereiche','Àwọn abala','Departments']):branch[1]==='03'?tx(36):pick(['Lektionen und Videos nach Modul','Ẹ̀kọ́ àti fídíò ní abala kọ̀ọ̀kan','Lessons and videos for each module']);
   return branch[1]+' · '+translate(branch[2])+' · '+tail;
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
  document.querySelectorAll('.container>.grid>.card h2,.container>.grid>.card p,#results .card h2,#results .card p,#results .meta span,.folder span,.folder small,.tree .module,.lesson-row span,.lesson-row small,.tree .box summary,.tree .box p,.tree .box li,.module span,.module small,.outline strong,.outline a,.lesson a.ee-link,.lesson h1,.course-start p,.course-start a,.course-start .meta span,.faculty-home p,.faculty-home a,.faculty-home strong,.faculty-home summary,.faculty-home small,.faculty-home button,.faculty-home .faculty-film span,.lesson-feature b,.lesson-feature p,.lesson-feature .watch-now,.container>.box>*,.film-home a,.film-home h2,.film-home h3,.film-home small,.watch-film span,.hbu-index>p,.split .box h2,.split .box a,.split .box h3,.crumbs,.split>.box>p,footer a,footer button,.tree>h1,.tree-label,.folders-faculty small,.study-path>p,.study-path>h2,.tree .ee-link,.tree h2,.pagehead h1,.pagehead p,.container>.ee-link,.split>.box>h2,.module>span:last-child,.outline .eyebrow,.container .eyebrow,.crumbs a,.crumbs span,.filters option,.course-modes label,#reset-courses,#results .path,#results .empty,#skip-outline,.lesson button,.lesson h2').forEach(el=>{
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
  const heading=document.querySelector('#app h1');
  if(heading&&location.hash.startsWith('#/'))document.title=heading.textContent.trim().replace(/\s+/g,' ')+' · Hephzibah Behulah University';
  const result=document.getElementById('results-count');
  if(result&&result.dataset.total){
   const {total,ready}=result.dataset;
   result.textContent=total+' '+(lang==='en'?(total==='1'?'course':'courses'):tx(36))+' · '+ready+' '+(lang==='de'?'zum Selbststudium':translate('Available for self-study').toLowerCase());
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
 return {translate,localize,selectLanguage,layout,mount,leave,tx,icon,dialog,background,common,setTheme,sync,motion,isPaused:()=>paused};
})();