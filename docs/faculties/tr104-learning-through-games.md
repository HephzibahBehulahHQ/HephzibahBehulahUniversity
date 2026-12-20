# TR104 · Learning Through Game Systems

Trading / Interactive Games & Simulation / Foundation. The catalogue suggests 24 study hours across 2–4 weeks after digital-literacy induction. These four independent text modules use original fictional playtests. No club data, real player performance, game assets, outside app, payment, account or video is needed.

## Integration and scope

Load [tr104.js](../../proposal/tr104.js) before campus.js in the coordinator’s build. Register TR104-M1 through TR104-M4 with window.TR104M1 through window.TR104M4. Each exposes start, layout(i), after(i) and mount(). The standard course path supplies links between modules and the final portfolio prompt. This draft contains no shared routing, product changes or published media.

## Study plan

| Module | L1 and L2 | L3 and L4 |
| --- | --- | --- |
| Rules and feedback | Define a state, trace a refusal, derive a score bound. | Compare energy caps, replay a successful run and specify a five-possession variant. |
| Probability and choices | Define objective and assumptions, enumerate two-attempt outcomes. | Compare fixed policies at multiple targets and critique the independence assumption. |
| Football systems and tactics | Distinguish pitch cues, measured progression and match performance. | Trace two routes under each of two defensive shapes. Specify a matched rehearsal. |
| Simulation limits and transfer | Separate verification from transfer. Standardise to a common opponent mix. | Vary mix and reading error independently. Produce a scenario specification and recorded playtest report. |

For a six-hour module, allow one hour for concepts and sources, one to reproduce the worked case, two to plan and compare independent playtests, one to write the report and one to verify and revise it. These are suggested study allocations. Keep the four L3 records and L4 written responses. Download before leaving each activity. The text files can be reviewed and edited in any text editor. First save a copy of the original.

For the course portfolio, identify the observation unit, rules, accessible controls, test plan, expected behaviour and recorded outcomes. Keep observed fictional counts distinct from calculated projections. Explain one limit and a change to the design. Ask a reader to reconstruct a trace, compare it with the rule, and flag an unsupported conclusion. If studying alone, hide the worked case and repeat the check. Use the catalogue dimensions of accuracy, evidence, reasoning and communication as review prompts. The four-choice self-check supplies explanations. It cannot evaluate a written report or award credit.

## Assumptions and academic checks

- M1. Energy is capped after recovery. Rejected actions do not consume turns. At most two pushes fit in four legal possessions. The trace link, link, push, push reaches eight at cap four and fails on its last push at cap two. Push, link, link, push reaches eight under either cap.
- M2. At 40% independent success, attack twice gives the mass function 0 points at 36%, 5 at 48%, 10 at 16%. Its mean is four. The explorer enumerates outcomes. It samples no random numbers. Safe twice is optimal for reaching four, while attack twice has a 64% chance of reaching five.
- M3. The diagram shows an intended passing sequence. Its numbers come from invented tabletop records. Against compression the switch leads by 20 percentage points. Against spread recycling leads by ten. The diagram and text describe the same routes. The reader can change shape and action without a time limit.
- M4. With c the compressed fraction and e the common conditional misread chance, expected percentage under adaptation is (80 − 20e)c + (50 − 10e)(1 − c). At c = 0.6 and e = 0.25 it is 64%, tying fixed switch. Results depend on unchanged within-shape rates. No recommendation about actual teams follows.

## Sources and boundaries

The following primary or instructional pages were checked for the methods taught. They supply no fictional scores, athletes, rules or assets.

- [Hunicke, LeBlanc and Zubek, MDA](https://users.cs.northwestern.edu/~hunicke/MDA.pdf) and [W3C, keyboard operation](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) inform the distinction between rules, patterns and player experience and the untimed interaction.
- [OpenStax, expected value](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) and [NIST, binomial distribution](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm) inform the two-attempt model.
- [FIFA Training Centre, switch of play](https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/switch-of-play.php) and [player numbers and space](https://www.fifatrainingcentre.com/en/practice/training-perspectives/designing-games-for-development/the-role-of-player-numbers-and-space.php) inform tactical cues and the discussion of changed constraints.
- [Government Analysis Function, The AQuA Book](https://www.gov.uk/government/publications/the-aqua-book-guidance-on-producing-quality-analysis-for-government) informs the distinction between checking a calculation and judging its fitness for use.

Academic, rights and accessibility review remain pending. The activities make no enrolment, credit, assessment approval or session persistence claim.

## Reproducible browser checks

Signed-out Edge with the new units temporarily registered in memory passed at 320 × 900 and 1440 × 900. A 390 px inspection confirmed the labelled pitch diagram and two-pass route. Each width exercised all 16 lesson routes, both cap conditions, 28 probability and target combinations, four tactical cases and 24 transfer cases. Verified retry, incomplete work, stale feedback removal, retained cases and local text downloads. The tests use synthetic entries only.

Use an isolated Playwright page at the candidate campus root with downloads enabled. Call exercise(page, width) at both widths. The production integration remains with the release coordinator.

```js
const assert=require('node:assert/strict');
async function exercise(page,width){
  const root=new URL('/',page.url()).href;
  const get=id=>page.locator('#yard-'+id);
  await page.goto(root+'#/course/TR104',{waitUntil:'domcontentloaded'});
  await page.locator('.study-path .path-unit').nth(3).waitFor();
  assert.equal(await page.locator('.study-path .path-unit').count(),4);
  await page.locator('.study-path .path-unit a').first().click();
  async function fit(m,i){
    await page.waitForURL(u=>u.hash==='#/lesson/TR104/TR104-M'+m+'-L'+i);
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
  const go=async(m,i)=>page.locator('article a[href="#/lesson/TR104/TR104-M'+m+'-L'+i+'"]').first().click();
  const tap=id=>get(id).press('Enter');
  const output=async expected=>assert((await get('output').innerText()).includes(expected),expected+' '+await get('output').innerText());
  for(let m=1;m<=4;m++){
    const keys=[[1,0,2,1],[2,1,0,2],[0,1,2,1],[0,1,2,1]][m-1];
    for(let i=1;i<=4;i++){
      await fit(m,i);
      if(i<=2){
        await page.locator('article .ai-day summary').first().press('Enter');
        await fit(m,i);
      }else if(i===3){
        if(m===1){
          for(let k of ['link','link','push','push'])await tap(k);
          await output('Target reached');
          assert(await get('push').isDisabled());
          await tap('keep');await tap('undo');await output('3/4 used');
          await get('cap').selectOption('2');await tap('reset');
          for(let k of ['link','link','push','push'])await tap(k);
          await output('Push refused');await output('3/4 used · 0 energy · 5 points');
          await tap('reset');
          for(let k of ['push','link','link','push'])await tap(k);
          await output('Target reached');
        }else if(m===2){
          await output('Chance of target 64%');
          await tap('keep');
          for(let p of [0,1,20,40,50,73,100]){
            await get('chance').fill(String(p));
            for(let t of [4,5,7,10]){
              await get('target').selectOption(String(t));
              const last=(await get('output').locator('p').last().innerText());
              assert(last.includes('Chance of target '+(t<=5?(10000-(100-p)**2)/100:p*p/100)+'%'));
            }
          }
        }else if(m===3){
          for(let s of [0,1])for(let a of [0,1]){
            await get('shape').selectOption(String(s));await get('route').selectOption(String(a));
            await output(s===a?'choice leads':'choice trails');
            await output(s?'10 percentage points':'20 percentage points');
            assert.equal(await get('pitch').locator('path[marker-end]').count(),a+1);
            await tap('keep');
          }
        }else{
          await tap('keep');
          for(let mix of [0,20,33,34,60,100])for(let e of [0,25,50,100]){
            await get('mix').fill(String(mix));await get('error').fill(String(e));
            const adapt=(mix*((100-e)*80+e*60)+(100-mix)*((100-e)*50+e*40))/10000;
            await output('Read and adapt '+adapt+'%');
            await output('Fixed switch '+(4000+40*mix)/100+'%');
          }
        }
        await tap('keep');await tap('keep');
        assert((await get('status').innerText()).includes('Already'));
        await get('note').fill('Case '+m+' <test>');
        const txt=await save();
        for(const str of ['Kept cases','Case '+m+' <test>','https://','Current case'])assert(txt.includes(str),str);
        await fit(m,i);
      }else{
        const form=get('questions'),btn=form.getByRole('button',{name:'Check my reasoning'});
        await btn.press('Enter');
        assert((await get('feedback').innerText()).includes('Choose'));
        assert((await save()).includes('Unchecked draft'));
        const pick=(j,v)=>form.locator('input[name="item'+j+'"]').nth(v).check();
        for(let j=0;j<4;j++)await pick(j,keys[j]);
        await pick(0,(keys[0]+1)%3);await btn.click();
        assert((await get('feedback').innerText()).includes('explanation'));
        await get('note').fill('Review '+m+' · <text>');
        await btn.click();
        assert((await get('feedback').innerText()).includes('3/4'));
        await pick(0,keys[0]);assert.equal(await get('feedback').innerText(),'');
        await btn.press('Enter');
        const txt=await save();
        for(const str of ['4/4','Review '+m+' · <text>', 'https://','Attempt 2'])assert(txt.includes(str),str);
        await fit(m,i);
        await get('note').fill('updated');
        assert.equal(await get('feedback').innerText(),'');
        assert(!(await save()).includes('Attempt 2'));
      }
      if(i<4)await go(m,i+1);
    }
    console.log(width,'module',m,'passed');
    if(m<4)await go(m+1,1);
  }
}

```
