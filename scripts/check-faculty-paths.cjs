async function verifyPaths(t){
return t.evaluate(()=>{
 const original=location.hash;let count=0;
 const navigate=path=>{history.replaceState(null,'','#/'+path);render()};
 for(const [id,n] of Object.entries({AI103:4,TR102:4,EV101:3,EV104:1})){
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
