# TR105 · Evidence and Professional Communication

Trading / Communication & Decision Design / Foundation · 24 suggested hours across 2–4 weeks. Begin after digital-literacy induction. These are independent text lessons and formative checks. Academic, rights and accessibility review remain pending. No enrolment, grades, qualifications, finished films or account integrations are implied.

## Integration

Load [tr105.js](../../proposal/tr105.js) before campus.js in the coordinator’s build. Register TR105-M1 through TR105-M4 with window.TR105M1 through window.TR105M4 in the units map. Each exposes start, layout(i), after(i) and mount(). Keep the existing catalogue order, course links and final portfolio prompt. This draft changes no shared files or published routes.

## Study and evidence plan

| Module | Explanation and demonstration | Independent work and evidence |
| --- | --- | --- |
| M1 · Sources and attribution | L1 identify provenance, L2 reconcile provisional and final dispatch records | L3 bound missing cases, L4 correct a memo and document the source trail |
| M2 · Clear technical writing | L1 define decisions and verbs, L2 edit a staffing claim | L3 test a strict threshold, L4 deliver a concise dated instruction and revision note |
| M3 · Tables and diagrams | L1 choose weights, L2 explain an aggregate reversal with a structured table | L3 vary the common workload and solve the exact boundary, L4 produce an editable decision diagram and text equivalent |
| M4 · Audience and accessibility | L1 define the reader’s task, L2 compare operations and support versions | L3 correct a colour-only warning, L4 preserve a decision brief, test it without visuals and transfer the method to a distinct desk-level policy |

For each six-hour module, allow one hour to read and annotate the method sources, one to independently reconstruct the demonstration, one to attempt and revise practice, two to produce the evidence and one to run a peer-style check on your own work. These are study estimates. The activities support a shorter review pass too.

Keep each L3 and L4 text file on the learner’s own device. The L3 file captures current entries and the M3 hypothetical mix. Each L4 record includes the chosen answers, feedback when checked and the ungraded written response. The M3 diagram remains editable as plain text with named branches. Completing the template is a learner task. The page checks for an edit and cannot judge its meaning. Compile four pieces into one traceable brief. Flag any unsupported assertion, recompute a figure from the underlying counts, test the boundary case and explain one change made for a reader.

Review subject accuracy (35%), method and evidence (25%), reasoning and limitations (25%) and communication and attribution (15%) as prompts from the catalogue. No automatic course grade or pass is calculated.

## Academic checks

All source records, people’s roles, deadlines, triggers and desk comparisons are classroom inventions. The real sources below explain method only. They were checked on the primary sites.

- [Oxford referencing guide](https://www.ox.ac.uk/students/academic/guidance/skills/referencing) and [W3C PROV-DM](https://www.w3.org/TR/prov-dm/) support the attribution and provenance discussion.
- [W3C writing guidance](https://www.w3.org/WAI/tips/writing/) informs audience-aware headings, meaningful links and concise language.
- [Tables](https://www.w3.org/WAI/tutorials/tables/), [complex images](https://www.w3.org/WAI/tutorials/images/complex/) and [use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) inform the table headers, two-part alternatives and visible text cues. The course makes no conformance claim.

For North Quay, A gives 72 + 12 = 84 of 100. B has two unknowns, so April lies between 70 and 72 of 100 until C resolves it as 19 + 52 = 71. A and C give a 13-point loss overall despite a five-point gain on each route. April at March weights gives 89%. Changing the weight alone then removes 18 points. With a short-route fraction w, the April standardised rate is 65 + 30w percent. At 1/3 it equals 75%. This answers a hypothetical question. The rule uses the observed 71%. The separate South Quay exercise uses desk-level triggers even though its combined rate is 82%.

## Optional product exercise

The [AdigunFreeDocEditor home page](https://adigunfreedoceditor.hephzibahbehulah.com/) offers **Try the real document editor**. A signed-out desktop check created a synthetic note, applied bold, downloaded adigun-study.docx, reopened the file through Reopen DOCX in a fresh blank tab, verified text and emphasis, then edited the reopened text. The same home-page controls appeared at 390 px. Test mobile file operations separately. The course does not pass records to a product, recover accounts or process DOCX files. Plain-text editing, reopening and a revision note complete the same task.

## Browser verification

Both 320 × 900 and 1440 × 900 passed against the proposed asset with the four units registered in memory over the public campus. Checks covered the course start, all sixteen lesson routes, keyboard disclosures, partial drafts, invalid and correct answers, retry, all eight evidence activities, stale-feedback removal, source links in records, the diagram, revision field and the seven selected weighting cases. The new asset is pending release integration.

To reproduce, use the following check in the coordinator’s Playwright harness with an isolated page, downloads enabled and the root set to the candidate campus. Call exercise(page, width) at each width. All answers and files are synthetic.

```js
const assert=require('node:assert/strict');
async function exercise(page,width){
  const root=new URL('/',page.url()).href;
  const get=id=>page.locator('#tr105-'+id);
  await page.goto(root+'#/course/TR105',{waitUntil:'domcontentloaded'});
  await page.locator('.study-path .path-unit').nth(3).waitFor();
  assert.equal(await page.locator('.study-path .path-unit').count(),4);
  await page.locator('.study-path .path-unit a').first().click();
  async function fit(m,i){
    await page.waitForURL(u=>u.hash==='#/lesson/TR105/TR105-M'+m+'-L'+i);
    await page.locator('article h1').first().waitFor();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width M'+m+' L'+i);
    assert.equal(await page.locator('article h1').count(),1);
  }
  async function save(){
    const [item]=await Promise.all([page.waitForEvent('download'),get('save').click()]);
    assert.equal(item.suggestedFilename(),page.url().split('/').pop()+'.txt');
    let chunks=[];for await(let c of await item.createReadStream())chunks.push(c);
    return Buffer.concat(chunks).toString('utf8');
  }
  const go=async(m,i)=>page.locator('article a[href="#/lesson/TR105/TR105-M'+m+'-L'+i+'"]').first().click();
  for(let m=1;m<=4;m++){
    const vals=[[75,80,'77,5'],[74.5,'−5.5',1],[75,80,-9],[65,5,4]][m-1];
    const keys=[[1,0,2,1],[0,1,2,1],[2,1,0,2],[1,2,0,1]][m-1];
    for(let i=1;i<=4;i++){
      await fit(m,i);
      await page.locator('article .ai-day summary').first().press('Enter');
      await fit(m,i);
      if(i<=2){
        await page.locator('article .ai-day summary').last().press('Enter');
        await fit(m,i);
        if(m===3&&i===2)assert.equal(await page.locator('article table th[scope=row]').count(),3);
      }else{
        const form=get('work'),btn=form.getByRole('button',{name:'Check my work'});
        await btn.press('Enter');
        assert(await get('result').innerText());
        if(!(await save()).includes('Unchecked draft'))throw Error('missing draft');
        const fill=(j,v)=>form.locator('input[name="v'+j+'"]').fill(String(v));
        const pick=(j,v)=>form.locator('input[name="q'+j+'"]').nth(v).check();
        if(i===3){
          if(m===3){
            for(const w of [0,20,33,34,50,80,100]){
              await get('weight').fill(String(w));
              const out=await get('weight-report').innerText();
              assert(out.includes('April '+((95*w+65*(100-w))/100).toFixed(1)+'%'));
              assert(out.includes(w<34?'is below':'is at or above'));
              assert(out.includes('remains 71%'));
            }
            await get('weight').fill('33');await get('weight').press('ArrowRight');
          }
          for(let j=0;j<3;j++)await fill(j,vals[j]);
          await fill(0,0);
        }else{
          for(let j=0;j<4;j++)await pick(j,keys[j]);
          await pick(0,(keys[0]+1)%3);await btn.click();
          assert((await get('result').innerText()).includes('own reasoning'));
        }
        await get('note').fill('Review '+m+' · <text> 17:00');
        if(m===3&&i===4){
          await btn.click();assert((await get('result').innerText()).includes('diagram'));
          await get('flow').fill('If below 75% → review. Otherwise record.');
        }
        if(m===4&&i===4){
          assert.equal(await page.locator('article a[href*="adigunfreedoceditor"]').getAttribute('target'),'_blank');
          await get('revision').fill('Revised deadline');
        }
        await btn.click();
        assert((await get('result').innerText()).includes('Review.'));
        if(i===3)await fill(0,vals[0]);else await pick(0,keys[0]);
        assert.equal(await get('result').innerText(),'');
        await btn.press('Enter');
        const score=i===3?'3 of 3':'4 of 4';
        assert((await get('result').innerText()).includes(score),'answers M'+m+' L'+i+' '+await get('result').innerText());
        const txt=await save();
        for(const str of [score,'Review '+m+' · <text>', 'https://','Attempt 2'])assert(txt.includes(str),str);
        if(i===3&&m===3)assert(txt.includes('34% short')&&txt.includes('75.2%'));
        if(i===4&&m===3)assert(txt.includes('Otherwise record.'));
        if(i===4&&m===4)assert(txt.includes('Revised deadline'));
        await fit(m,i);
        await get('note').fill('updated');
        assert.equal(await get('result').innerText(),'');
        assert(!(await save()).includes('Attempt 2'));
      }
      if(i<4)await go(m,i+1);
    }
    console.log(width,'module',m,'passed');
    if(m<4)await go(m+1,1);
  }
}

```
