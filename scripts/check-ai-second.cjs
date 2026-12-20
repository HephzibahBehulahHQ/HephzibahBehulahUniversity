async function verifyAISecond(t) {
  function check(condition, message) {
    if (!condition) throw Error('AI103-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI103/AI103-M2-L'+i);
    check(t.url().endsWith('#/lesson/AI103/AI103-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="feature-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='AI103-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI103');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('reference prediction'),'explanation');
    await go('Compare four mornings',2);
    await t.locator('#feature-boundary summary').press('Enter');
    check(await t.locator('#feature-boundary p').isVisible(),'keyboard reveal');
    await go('Test a warning rule',3);
    await t.click('#feature-lab button');
    check(!await t.innerText('#feature-results'),'empty lab');
    await pick('cutoff',1);
    for (const [j,k] of [0,1,1,0,1,0].entries()) await pick('day'+j,k);
    await t.click('#feature-lab button');
    const lab = await t.innerText('#feature-results');
    check(lab.includes('Your calls · 5/6 correct · Misses 0 · False alarms 1 · Cost 1') &&
      lab.includes('Baseline · always Bikes left · 4/6 correct · Misses 2 · False alarms 0 · Cost 6'),'comparison');
    await fit();
    await pick('cutoff',0);
    check(!await t.innerText('#feature-results'),'stale results');
    await t.click('#feature-lab button');
    const changed = await t.innerText('#feature-results');
    check(changed.includes('Check your cutoff') && changed.includes('Rule at 1 · 5/6 correct · Misses 1 · False alarms 0 · Cost 3'),'changed cutoff');
    await pick('cutoff',2);
    await pick('day5',1);
    await t.click('#feature-lab button');
    await record('#feature-results','practice',['Rule at 3 · 4/6 correct','Cost 2','Day 1','Day 6']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,1,2,1].entries()) await pick('q'+j,k);
    await t.fill('#feature-quiz textarea','   ');
    await t.click('#feature-quiz button');
    check(!await t.innerText('#feature-feedback'),'blank evidence');
    const note = 'East Gate 08:00 count · earlier majority Bikes left. Cutoff 2 scores 5/6 against 4/6. Few days.';
    await t.fill('#feature-quiz textarea',note);
    await t.click('#feature-quiz button');
    const result = await t.innerText('#feature-feedback');
    check(result.includes('4/5') && result.includes('The count on the dashboard at 08:00'),'feedback');
    await pick('q0',2);
    check(!await t.innerText('#feature-feedback'),'stale feedback');
    await t.click('#feature-quiz button');
    await fit();
    await record('#feature-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#feature-quiz textarea','Revised');
    check(!await t.innerText('#feature-feedback'),'stale brief');
    await go('Review features and baselines',1);
  }
  return 'AI103-M2 · four lessons, two widths, keyboard, cutoffs, validation, feedback, retry and text records passed';
}
module.exports = verifyAISecond;
module.exports.verifyAISecond = verifyAISecond;
