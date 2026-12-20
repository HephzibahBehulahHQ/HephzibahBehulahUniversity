async function verifyAIThird(t) {
  function check(condition, message) {
    if (!condition) throw Error('AI103-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI103/AI103-M3-L'+i);
    check(t.url().endsWith('#/lesson/AI103/AI103-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="split-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='AI103-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI103');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('ten warning rules on the previous ten mornings'),'decision example');
    check((await t.innerText('article.lesson')).includes('Training.'),'explanation');
    await go('Open the three envelopes',2);
    await t.locator('#split-training summary').press('Enter');
    check(await t.locator('#split-training p').isVisible(),'keyboard reveal');
    await go('Choose a rule',3);
    await t.click('#split-lab button');
    check(!await t.innerText('#split-results'),'empty lab');
    await pick('base',0);
    await pick('rule',0);
    await t.click('#split-lab button');
    const wrong = await t.innerText('#split-results');
    check(wrong.includes('Recount') && wrong.includes('Check day 5') && !wrong.includes('Day 8'),'closed test');
    check(await t.locator('#split-results button').count()===0,'premature reveal');
    await pick('base',1);
    await pick('rule',1);
    check(!await t.innerText('#split-results'),'stale results');
    await t.click('#split-lab button');
    const ready = await t.innerText('#split-results');
    check(ready.includes('A scores 2/3. B scores 3/3.') && !ready.includes('Day 8'),'selection');
    await t.locator('#split-results button').press('Enter');
    const test = await t.innerText('#split-results');
    check(test.includes('False alarm') && test.includes('Missed shortage'),'errors');
    await fit();
    await record('#split-results','comparison',['Warning B · 2/4 correct. Baseline · 2/4 correct.','Day 8','Day 11']);
    await t.click('#split-lab button');
    await t.click('#split-results button');
    check((await t.innerText('#split-results')).includes('Practice replay'),'replay');
    await go('Check your split reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#split-quiz textarea','   ');
    await t.click('#split-quiz button');
    check(!await t.innerText('#split-feedback'),'blank evidence');
    const note = 'East Gate · days 1–4 train, 5–7 validate, 8–11 test. B wins 3/3, then scores 2/4. Use new days after revision.';
    await t.fill('#split-quiz textarea',note);
    await t.click('#split-quiz button');
    const result = await t.innerText('#split-feedback');
    check(result.includes('4/5') && result.includes('Training rows only'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#split-feedback'),'stale feedback');
    await t.click('#split-quiz button');
    await fit();
    await record('#split-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#split-quiz textarea','Revised');
    check(!await t.innerText('#split-feedback'),'stale brief');
    await go('Review the three periods',1);
  }
  return 'AI103-M3 · four lessons, two widths, keyboard, selection, reveal, replay, validation, feedback, retry and text records passed';
}
module.exports = verifyAIThird;
module.exports.verifyAIThird = verifyAIThird;
