# EV201 · Advanced Biblical Interpretation

University Evangelist faculty. The catalogue lists EV101 as prerequisite and 40 estimated hours across four modules. The exercises are text-based independent study. Actual study time, academic signoff, rights review and accessibility review remain open. No film, credentials, assessment submission, automatic writing grade or student account is implied.

## Course handoff

The isolated asset is [proposal/ev201.js](../../proposal/ev201.js) on `codex/ev201-passage-study`, based on def5dddc. Include it once before campus.js in the integrated build. In the campus unit map, use EV201-M1 through EV201-M4 with window.EV201M1 through window.EV201M4, respectively. All four expose start, layout, after and mount. Keep the existing catalogue IDs and automatic links to subsequent modules. The last lesson supplies the passage-study assembly instructions. No shared routing, build or public assets were edited in this draft.

| Module | Reading and worked question | Evidence |
| --- | --- | --- |
| M1 · Genre and rhetoric | Read all of [Psalm 1](https://ebible.org/eng-web/PSA001.htm). Does the ordering of three postures require a chronology? | Defend a genre claim and weigh progression against breadth. |
| M2 · Intertextual references | Compare the tree with [Jeremiah 17:5–10](https://ebible.org/eng-web/JER17.htm). Follow the editorial note at [Luke 10:27](https://ebible.org/eng-web/LUK10.htm) to [Leviticus 19:18](https://ebible.org/eng-web/LEV19.htm). | Separate thematic parallels, editorial guidance and claims of dependence. |
| M3 · Translation comparison | Align Psalm 1 in the World English Bible Classic and [King James Version + Apocrypha](https://ebible.org/eng-kjv/PSA001.htm). Compare running text and footnotes separately. | Identify editions, exact short extracts, a stable image, a possible effect and an unresolved question. |
| M4 · Interpretive research | Reconsider Psalm 1 in light of [Psalm 73:2–3, 12–17 and 28](https://ebible.org/eng-web/PSA073.htm). | Present an objection, revise a claim and assemble the four records into a source-cited passage study. |

All source pages were checked at the linked eBible.org edition paths. Unless marked otherwise, readings use the World English Bible Classic. These are literary comparisons of English texts. They make no claim to establish the priority of a manuscript, authorship, an original-language reading, doctrinal approval or anyone’s character. The worked answers offer reasoned examples. Alternate readings can be evaluated on the evidence they provide.

Each module has one reading, four worked steps, a three-item practice and a four-item assessment with a separate response and revision. Compare a first claim with its strongest counterexample. Record the reasoning behind retaining or revising it. Use private records to support independent study. Text downloads reopen in an editor and do not repopulate the form.

## Browser verification

The function below passed in Playwright on the public campus shell with only the new source and unit mappings supplied in memory. Widths 320 and 1440 covered 16 routes, keyboard reveals, all 28 keyed responses, errors and revision, portfolio assembly instructions and eight local text records at each width. Before release, run it against the coordinator’s integrated build and check the new course and module links. Use a fresh Playwright page at the campus root with the repository’s existing browser setup. Call `await verifyEV201(page)`. The source and test are confined to this course. Coordinator retains the shared release record.

```js
async function verifyEV201(t){
 const keys=[[[1,0,2],[1,2,0,1]],[[2,0,1],[2,0,1,2]],[[0,1,2],[1,0,2,1]],[[0,1,2],[0,2,1,2]]];
 const titles=['Genre and rhetoric','Intertextual references','Translation comparison','Interpretive research'];
 const assert=(x,msg)=>{if(!x)throw Error(msg+' '+t.url())};
 const fit=async()=>assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#ev201-panel, #ev201-form fieldset, #ev201-review')].every(e=>e.scrollWidth<=e.clientWidth+1)),'overflow');
 for(const width of [320,1440]){
   await t.setViewportSize({width,height:900});
   for(const [m,title] of titles.entries()){
     const id='EV201-M'+(m+1);
     await t.evaluate(()=>location.hash='/course/EV201');
     for(let step=1;step<=4;step++){
       const label=['','Begin '+title,'Worked case','Guided practice','Module assessment'][step]+' →';
       await t.getByRole('link',{name:label,exact:true}).press('Enter');
       await t.waitForFunction(expected=>document.querySelector('#ev201-panel p')?.textContent.startsWith(expected),id+'-L'+step);
       const panel=t.locator('#ev201-panel');
       await fit();
       assert(await panel.locator('a[href^="https://ebible.org/"]').count()===[1,4,2,4][m],'edition links');
       if(step===1)assert((await panel.innerText()).includes('Before the worked case'),'independent text');
       if(step===2){
         for(const summary of await panel.locator('summary').all())await summary.press('Enter');
         assert(await panel.locator('details[open]').count()===4,'worked cases');await fit();
       }
       if(step<3)continue;
       const form=t.locator('#ev201-form'),output=t.locator('#ev201-review'),answers=keys[m][step-3];
       const choose=async (j,k)=>form.locator('fieldset').nth(j).locator('input').nth(k).check();
       const submit=async()=>form.locator('button').press('Enter');
       const note='Compare Psalm 1:3 with its setting. <b>Private record</b>';
       const first=form.locator('textarea').first(),last=form.locator('textarea').last();
       await submit();assert(!await output.innerText(),'incomplete');
       for(let j=0;j<answers.length;j++)await choose(j,j===0?(answers[j]+1)%3:answers[j]);
       await first.fill(note);await last.fill('   ');await submit();assert(!await output.innerText(),'blank reflection');
       await last.fill(step===3?note:'I qualified the claim after reading verse 4.');
       await submit();
       assert((await output.innerText()).includes('Review. Best supported')&&(await output.innerText()).includes((answers.length-1)+'/'+answers.length),'feedback');
       await fit();
       await t.locator('#ev201-retry').click();
       assert(!await output.innerText()&&await first.inputValue()===note&&await form.locator(':checked').count()===0,'preserve writing');
       for(const [j,k] of answers.entries())await choose(j,k);
       await submit();
       assert((await output.innerText()).includes(answers.length+'/'+answers.length+' · Attempt 2 · Previous'),'score');
       if(step===4){await output.locator('summary').press('Enter');assert(await output.locator('details p').isVisible(),'model')}
       await fit();
       const [download]=await Promise.all([t.waitForEvent('download'),t.click('#ev201-download')]);
       const parts=[];
       for await(const part of await download.createReadStream())parts.push(part);
       const text=Buffer.concat(parts).toString('utf8');
       assert(download.suggestedFilename()===id+'-'+(step===3?'practice':'assessment')+'.txt','filename');
       assert([id+'-L'+step,note,'World English Bible Classic','No credit','Attempt 2'].every(k=>text.includes(k))&&text.includes('One possible reading')===(step===4),'record');
       assert(!await output.locator('b').count(),'private text');
       await first.fill('Revised');assert(!await output.innerText(),'stale feedback');
       if(step===4&&m===3)assert((await t.innerText('article')).includes('Assemble your passage study'),'portfolio');
     }
   }
   console.log(width,'passed all 16 lessons, 28 answers and 8 text downloads');
 }
}
```
