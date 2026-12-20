async function verifyAIIntro(t) {
  function check(condition, message) {
    if (!condition) throw Error('AI103-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI103/AI103-M1-L'+i);
    check(t.url().endsWith('#/lesson/AI103/AI103-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="frame-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='AI103-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI103');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('empty at any time from 08:00 through 09:00'),'decision example');
    check((await t.innerText('article.lesson')).includes('forecast horizon'),'explanation');
    await go('Follow one morning',2);
    await t.locator('#frame-early summary').press('Enter');
    check(await t.locator('#frame-early p').isVisible(),'keyboard reveal');
    await go('Label four mornings',3);
    await t.click('#frame-lab button');
    check(!await t.innerText('#frame-results'),'empty lab');
    await pick('target',0);
    for (const [j,k] of [0,1,1,0].entries()) await pick('day'+j,k);
    await t.click('#frame-lab button');
    check((await t.innerText('#frame-results')).includes('4/4 labels'),'final check');
    await pick('target',1);
    check(!await t.innerText('#frame-results'),'stale labels');
    await t.click('#frame-lab button');
    check((await t.innerText('#frame-results')).includes('3/4 labels'),'changed question');
    await pick('day0',1);
    await t.click('#frame-lab button');
    await fit();
    await record('#frame-results','labels',['4/4 labels','either check','Day 1','Day 4']);
    await go('Check your framing',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#frame-quiz textarea','   ');
    await t.click('#frame-quiz button');
    check(!await t.innerText('#frame-feedback'),'blank evidence');
    const note = 'East Gate · day 1 at 08:00. Predict empty at 09:00. One remains. Two checks can miss shortages.';
    await t.fill('#frame-quiz textarea',note);
    await t.click('#frame-quiz button');
    const result = await t.innerText('#frame-feedback');
    check(result.includes('4/5') && result.includes('One morning at East Gate'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#frame-feedback'),'stale feedback');
    await t.click('#frame-quiz button');
    await fit();
    await record('#frame-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#frame-quiz textarea','Revised');
    check(!await t.innerText('#frame-feedback'),'stale brief');
    await go('Review problem framing',1);
  }
  return 'AI103-M1 · four lessons, two widths, keyboard, labels, validation, feedback, retry and text records passed';
}
module.exports = verifyAIIntro;
module.exports.verifyAIIntro = verifyAIIntro;
