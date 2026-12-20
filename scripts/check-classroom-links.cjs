async function verifyClassroom(page,base) {
  const root=new URL('/',base).href;
  const lessons=[
  [
    "loop",
    "EE101-M1-L1",
    "elektroniker",
    "ht_SuM5eBMA"
  ],
  [
    "divider",
    "EE101-M2-L1",
    "elektroniker",
    "BcO4qiDTLN4"
  ],
  [
    "paths",
    "EE101-M3-L1",
    "elektroniker",
    "rGiY4_yXwAE"
  ],
  [
    "meter",
    "EE101-M4-L1",
    "elektroniker",
    "nk1jOtYW2y8"
  ],
  [
    "ribbons",
    "EE101-M4-L2",
    "elektroniker",
    "wDhk50Or8pk"
  ],
  [
    "fees",
    "TR102-M3-L1",
    "trading",
    "FLeCxrv9_OQ"
  ],
  [
    "leakage",
    "AI103-M4-L1",
    "ai",
    "XpkxsOne2Ao"
  ],
  [
    "neighbour",
    "EV101-M3-L1",
    "evangelist",
    "w-_U9UTQN1I"
  ],
  [
    "square",
    "PO101-M2-L1",
    "politics",
    "GLaj3LH9v_E"
  ],
  [
    "family",
    "EV104-M1-L1",
    "evangelist",
    "9rvDuTLEXh0"
  ]
];
  const lists={
  "elektroniker": "PLUc1XOGylmBg",
  "trading": "PLelWBDGmJmRI",
  "ai": "PLVMbjellWDTI",
  "evangelist": "PLPEMHlqVFLRg",
  "politics": "PLJXofMz1ncQI"
};
  const channel='https://www.youtube.com/@HephzibahBehulahUniversity';
  const open=async(route,href)=>{
    await page.goto(root+route,{waitUntil:'domcontentloaded'});
    await page.locator('a[href="'+href+'"]').first().waitFor({state:'visible',timeout:7000});
  };
  await open('hbu',channel);
  for(const [faculty,id] of Object.entries(lists))await open('#/faculty/'+faculty,'https://www.youtube.com/playlist?list='+id);
  for(const [key,id,faculty,video] of lessons){
    if(!lists[faculty])throw Error(id);
    await open('#/lesson/'+id.split('-')[0]+'/'+id,'https://www.youtube.com/watch?v='+video);
    const film=page.locator('video[src*="/'+key+'.mp4"],video:has(source[src*="/'+key+'.mp4"])');
    await film.waitFor({state:'attached',timeout:5000});
    await film.evaluate(v=>{v.preload='metadata';if(!v.readyState)v.load()});
    await page.waitForFunction(k=>[...document.querySelectorAll('video')].some(v=>v.currentSrc.includes('/'+k+'.mp4')&&v.duration>=120&&v.querySelector('track[src*="/'+k+'.vtt"]')),key,{timeout:15000});
  }
  return lessons.length+' lesson links, media durations and caption references, '+Object.keys(lists).length+' playlists and HBU channel passed';
}

module.exports={verifyClassroom};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
 const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{console.log(await verifyClassroom(await b.newPage(),process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/'))}
 finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}