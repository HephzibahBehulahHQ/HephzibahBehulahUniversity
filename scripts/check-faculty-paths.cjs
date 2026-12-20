async function verifyPaths(t){
return t.evaluate(()=>{
 const original=location.hash;let count=0;
 const navigate=path=>{history.replaceState(null,'','#/'+path);render()};
 for(const [id,n] of Object.entries({"PO105":4,"EV102":4,"EE102":4,"EV103":4,"PO103":4,"EE103":4,"EV105":4,"PO203":4,"AI201":4,"PO104":4,"PO204":4,"PO202":4,"AI101":4,"TR101":4,"TR103":4,"PO201":4,"PO102":4,"AI103":4,"TR102":4,"EV101":4,"EV104":4,"EE201":4,"PO101":4})){
  navigate('course/'+id);
  if(document.querySelectorAll('.path-unit').length!==n)throw Error(id+' study path');
  for(let i=1;i<=n;i++){
   let key=id+'-M'+i;
   navigate('module/'+id+'/'+key);
   if(document.querySelectorAll('.module').length!==4||!document.querySelector('aside a[href="#/lesson/'+id+'/'+key+'-L1"]'))throw Error(key+' start');
   for(let j=1;j<=4;j++){
    navigate('lesson/'+id+'/'+key+'-L'+j);const lesson=document.querySelector('article.lesson');
    if(!lesson.querySelector('h1')||lesson.innerText.includes('Study outline'))throw Error(key+' lesson '+j);
    if(j===4&&i<n&&!lesson.innerText.includes('Next module'))throw Error(key+' continuation');
    if(i===4&&j===4&&!lesson.innerText.includes('Assemble your course portfolio'))throw Error(key+' portfolio');
    if(id==='EV101'&&i===4&&j===4&&(!lesson.innerText.includes('verse references')||lesson.innerText.includes('Reconcile your ledger')))throw Error('EV101 portfolio mismatch');
    if(i===4&&j===4&&id!=='TR102'&&lesson.innerText.includes('Reconcile your ledger'))throw Error(id+' unrelated trading task');
    const marker={PO105:"public-evidence dossier",PO204:"participation barriers",AI201:"input contract",PO104:"negotiation reflection",EE103:"transition table",EV105:"rights register",PO203:"audit trigger",EV103:"critical timeline",EV102:"theological position",EE102:"component schedule",PO103:"options appraisal",PO202:"point of dissent",AI101:'runnable Python',TR101:'market brief',TR103:'auditable delivery plan',PO201:'comparative institutions brief',PO102:'argument map'};
    if(i===4&&j===4&&marker[id]&&!lesson.innerText.includes(marker[id]))throw Error(id+' missing course-specific portfolio');
    count++;
   }
  }
 }
 history.replaceState(null,'',original||'#/');render();return count;
})
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyPaths(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
