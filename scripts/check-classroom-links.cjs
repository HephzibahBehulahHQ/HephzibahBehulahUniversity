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

module.exports={verifyClassroom,lessons,lists,channel};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
 const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{console.log(await verifyClassroom(await b.newPage(),process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/'))}
 finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}