const lessons=[
  [
    "loop",
    "EE101-M1-L1",
    "elektroniker",
    "iqPi6QzjJNc"
  ],
  [
    "divider",
    "EE101-M2-L1",
    "elektroniker",
    "-bDupEVb2YE"
  ],
  [
    "paths",
    "EE101-M3-L1",
    "elektroniker",
    "pyHzyXwxcwY"
  ],
  [
    "meter",
    "EE101-M4-L1",
    "elektroniker",
    "qKt9MPqC8zc"
  ],
  [
    "ribbons",
    "EE101-M4-L2",
    "elektroniker",
    "Ykqe205TCK0"
  ],
  [
    "fees",
    "TR102-M3-L1",
    "trading",
    "YPXaEjYZw4Q"
  ],
  [
    "leakage",
    "AI103-M4-L1",
    "ai",
    "k1e8-N1s51k"
  ],
  [
    "neighbour",
    "EV101-M3-L1",
    "evangelist",
    "3koYXuQ5_f4"
  ],
  [
    "square",
    "PO101-M2-L1",
    "politics",
    "_1TEUf4z5tY"
  ],
  [
    "family",
    "EV104-M1-L1",
    "evangelist",
    "yHa4u9hYN3k"
  ]
];
const lists={
  "elektroniker": "PLD_6dskYLKwI",
  "trading": "PLQI_nXKGgF40",
  "ai": "PLTZsxPtNpuyw",
  "evangelist": "PLJ9hLccyuX10",
  "politics": "PLQ4bnZDw_U6w"
};
const channel='https://www.youtube.com/@HephzibahBehulahUniversityHQ';

async function verifyClassroom(page,base) {
  const root=new URL('/',base).href;
  const open=async(route,href)=>{
    await page.goto(root+route,{waitUntil:'domcontentloaded'});
    await page.locator('a[href="'+href+'"]').first().waitFor({state:'visible',timeout:7000});
  };
  await open('hbu',channel);
  for(const [faculty,id] of Object.entries(lists))await open('#/faculty/'+faculty,'https://www.youtube.com/playlist?list='+id);
  for(const [key,id,faculty,video] of lessons){
    if(!lists[faculty])throw Error(id);
    await open('#/lesson/'+id.split('-')[0]+'/'+id,'https://www.youtube.com/watch?v='+video);
    const playlist=page.locator('.lesson a[href^="https://www.youtube.com/playlist?list="]');
    if(await playlist.count()!==1 || !await playlist.isVisible())throw Error(id+' needs one visible playlist');
    const correct=await playlist.evaluate((link,{list,video})=>{
      const rect=link.getBoundingClientRect();
      return link.href==='https://www.youtube.com/playlist?list='+list &&
        link.previousElementSibling?.href==='https://www.youtube.com/watch?v='+video &&
        link.target==='_blank' && link.relList.contains('noopener') &&
        /playlist/i.test(link.textContent) && rect.left>=0 && rect.right<=innerWidth+1;
    },{list:lists[faculty],video});
    if(!correct)throw Error(id+' faculty playlist destination, position or label');
    const film=page.locator('video[src*="/'+key+'.mp4"],video:has(source[src*="/'+key+'.mp4"])');
    await film.waitFor({state:'attached',timeout:5000});
    await film.evaluate(v=>{v.preload='metadata';if(!v.readyState)v.load()});
    await page.waitForFunction(k=>[...document.querySelectorAll('video')].some(v=>v.currentSrc.includes('/'+k+'.mp4')&&v.duration>=120&&v.querySelector('track[src*="/'+k+'.vtt"]')),key,{timeout:15000});
  }
  return lessons.length+' lesson watch and playlist pairs, media durations and caption references, '+Object.keys(lists).length+' playlists and HBU channel passed';
}

async function verifyFilmLibrary(p,home){
 const q=s=>p.locator(s),ok=(x,m)=>{if(!x)throw Error(m)};
 await p.goto(home+'#/films',{waitUntil:'domcontentloaded'});
 await q('.film-faculties').waitFor();
 const all=Object.keys(lists).flatMap(f=>lessons.filter(e=>e[2]===f));
 const keys=()=>q('.film-tile [data-play]').evaluateAll(xs=>xs.map(e=>e.dataset.play).join(','));
 ok(await keys()===all.map(e=>e[0]).join(','),'film order '+await keys());
 ok(await q('.film-map button').count()===18,'frame map');
 for(const width of [320,1440]){
 await p.setViewportSize({width,height:820});
 for(const [f,id] of Object.entries(lists)){
   const films=all.filter(e=>e[2]===f);
   await q('.film-faculties a[href="#/films/'+f+'"]').press('Enter');
   await q('.film-faculties a[aria-current][href="#/films/'+f+'"]').waitFor();
   ok(await keys()===films.map(e=>e[0]).join(','),f+' order');
   ok(await q('.film-scenes details').count()===films.length && !await q('.film-map').count(),f+' chapters');
   ok(await q('.film-heading a[href="https://www.youtube.com/playlist?list='+id+'"]').isVisible(),f+' playlist');
   ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('.film-faculties a,.film-copy')].every(e=>e.scrollWidth<=e.clientWidth+1)),f+' layout '+width);
   for(const [key,lesson,,video] of films){
     const [c,m]=lesson.split('-'),tile=q('.film-tile').filter({has:q('[data-play="'+key+'"]')});
     for(const href of ['#/lesson/'+c+'/'+lesson,'#/module/'+c+'/'+c+'-'+m,'https://www.youtube.com/watch?v='+video])ok(await tile.locator('a[href="'+href+'"]').count()===1,lesson+' '+href);
     ok(await q('details[data-film="'+key+'"] button').count()===16,key+' scenes');
   }
   await q('.film-scenes summary').first().press('Enter');
   await q('.film-scenes details[open] [data-start="8"]').press('Enter');
   await q('.screen-dialog video').waitFor();
   await p.waitForFunction(()=>document.querySelector('.screen-dialog video')?.currentTime>=7.9);
   await p.keyboard.press('Escape');await q('.screen-dialog').waitFor({state:'hidden'});
   await q('.film-heading a[href="#/faculty/'+f+'"]').click();
   await q('.faculty-home a[href="#/films/'+f+'"]').click();
   await q('.film-faculties a[aria-current][href="#/films/'+f+'"]').waitFor();
 }
 await q('.film-faculties a[href="#/films"]').click();await q('.film-map').waitFor();
 }
 return 'Five film collections, ten module and lesson pairs, playlist order, 160 scene controls, keyboard playback and faculty round trips at 320 and 1440 passed';
}
module.exports={verifyFilmLibrary,verifyClassroom,lessons,lists,channel};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
 const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{
   const page=await b.newPage(),home=new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href;
   console.log(await verifyFilmLibrary(page,home));
   console.log(await verifyClassroom(page,home));
 }
 finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}