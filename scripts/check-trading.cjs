async function verifyTrading(t){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
 const go=async name=>{await t.getByRole('link',{name,exact:true}).click();await fit()};
 for(const width of [320,1440]){
 await t.setViewportSize({width,height:900});
 await t.evaluate(()=>location.hash='/course/TR102');
 await go('Start module 3 →');
 await t.locator('article video').first().waitFor({state:'attached'});
 await go('Work through the case →');
 const values=()=>t.locator('.till-grid dd').allTextContents();
 check((await values()).join('|')==='€2.00|€2.00|−€48.00|€12.00|−€48.00|€3.60|€0.40|−€49.60|€10.40|−€49.60|€4.00|€92.00|€42.00|€10.00|€10.00|€3.60|€92.20|€42.20|€10.40|€10.40','ledger');
 await go('Try the till →');
 const green=t.locator('#balances .till-grid section').last();
 check((await green.innerText()).includes('After receipt €102.20, then payment €10.40')&&await green.locator('b').innerText()==='€173.60','receipt first');
 await t.locator('#till [type=checkbox]').check();
 check((await green.innerText()).includes('After payment −€49.60, then receipt €10.40')&&await green.locator('b').innerText()==='€233.60','payment first');
 await fit();
 check((await values())[19]==='−€49.60'&&(await values())[14]==='−€50.00','late');
 const cash=t.locator('#till input').first();
 await cash.fill('12.1');check(!(await values()).length,'invalid');
 await cash.fill('233');check((await values())[19]==='−€0.60','below minimum');
 await cash.fill('234');check((await values())[19]==='€0.40','rounded up');
 await cash.fill('232');check((await values())[4]==='€0.00','boundary');
 await t.locator('#till button').click();
 check((await values())[19]==='€10.40','reset');
 await go('Take the assessment →');
 const choose=(j,k)=>t.locator('#fee-test input[name=q'+j+']').nth(k).check();
 for(let j=0;j<4;j++)await choose(j,[0,0,2,1][j]);
 await t.locator('#fee-test textarea').fill('Late low −22.40, close 17.60, minimum 152.40. Early low 17.60, minimum 112.40. TR102-M3-L2.');
 await t.locator('#fee-test button').click();
 check((await t.innerText('#score')).includes('3/4'),'score');await fit();
 await t.locator('#score summary').press('Enter');
 check((await t.innerText('#score')).includes('€152.40')&&(await t.innerText('#score')).includes('€112.40'),'transfer');
 await choose(0,1);check(!await t.innerText('#score'),'stale');
 await t.locator('#fee-test button').click();
 check((await t.innerText('#score')).includes('4/4 · Self-check · Attempt 2'),'retry');
 const [download]=await Promise.all([t.waitForEvent('download'),t.locator('#score button').click()]);
 check(download.suggestedFilename()==='TR102-M3.txt'&&!await download.failure(),'download');
 const evidence=await require('node:fs/promises').readFile(await download.path(),'utf8');
 check(['Attempt 2','second bakery opens','TR102-M3-L2','€112.40','€152.40'].every(x=>evidence.includes(x)),'private evidence');
 await go('Revisit the film →');
 }
 return 'Trading · 2 widths, 4 lessons, cash, timing, validation, retry and downloads passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyTrading(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
