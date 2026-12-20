# PO205 · Civic Data and Information Integrity

Hephzibah Behulah University · Politics · Applied self-study. The catalogue lists PO105 as prerequisite and 40 estimated hours. The fictional English council, library service, records and media items are invented solely for teaching. The course gives no legal advice. It asks for no personal data, fieldwork or public posting.

## Integration

Branch `codex/po205-civic-evidence` from 7532611. Include [po205.js](../../proposal/po205.js) in the campus build and load it before campus.js. Map PO205-M1 through PO205-M4 to window.PO205M1 through window.PO205M4. Each exposes start, layout, after and mount. Keep the existing catalogue and automatic next-module navigation. The shared release record and publication remain with the coordinator.

| Module | Task | Primary method reference |
| --- | --- | --- |
| M1 · Public data provenance | Distinguish event dates and release dates. Reconstruct how a repeated import changed a headline. | [W3C PROV Model Primer](https://www.w3.org/TR/prov-primer/) and [UK Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) |
| M2 · Verification methods | Reconcile branch figures and compare five hypothetical mixes without changing the historical totals. | [Government framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) and [OSR transparency questions](https://osr.statisticsauthority.gov.uk/guidance/regulatory-guidance-on-intelligent-transparency/pages/3/) |
| M3 · Media and misinformation | Identify a shared origin, draft a correction and distinguish observed error from unknown intent. | [WHO terminology](https://www.who.int/news-room/questions-and-answers/item/disinformation-and-public-health) for intention and [OSR guidance](https://osr.statisticsauthority.gov.uk/guidance/regulatory-guidance-on-intelligent-transparency/pages/3/) for sources and context |
| M4 · Accessible public reporting | Rebuild a colour-only message as an accessible report with a source and correction trail. | [W3C complex images](https://www.w3.org/WAI/tutorials/images/complex/), [table headings](https://www.w3.org/WAI/tutorials/tables/one-header/) and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) |

The linked bodies supply guidance only. The case and calculations are original. The WHO source is a vocabulary reference, not a basis for a health or legal claim. W3C techniques alone cannot establish accessibility conformance.

## Reproducible checks

- Six repeated May IDs affect twelve rows. Removing one extra copy per ID removes four held and two cancelled copies. The corrected count is (90 − 4) / (126 − 6) = 86/120.
- April rates are 72/80 and 10/20. May rates are 38/40 and 48/80. Both increase. Combined delivery falls from 82/100 to 86/120 because the branch with the lower rate takes a larger share of planned sessions.
- With Hill weight h between 0 and 1 the rates in percent are 50 + 40h and 60 + 35h. At h = 0.8 the figures are 82 and 88. The historical May Hill share was 40/120. The hypothetical comparison does not imply a causal effect.
- Practice and self-check downloads contain the source records, all four branch rows with units, cited methods, learner responses and feedback. The M2 practice download includes the current hypothetical calculation. Reopen files privately in a text editor. No submission or learner account is involved.

## Browser evidence

The following function passed in signed-out Edge against the campus shell with draft assets and mappings supplied only in memory. Widths 320 and 1440 covered all 16 lesson routes, 28 keyed items, source and record panels, four worked steps per module, five weighting settings, validation, feedback, retry, stale-record removal, visible labels and eight text downloads per width. Use the existing Playwright setup with a page at the built campus, then call `await verifyPO205(page)`. Integrated release checks, subject approval and assistive-technology review remain pending. No new films or credit are claimed.

```js
async function verifyPO205(t){
 const keys=[[[1,0,2],[1,2,0,1]],[[1,0,2],[1,2,0,1]],[[0,1,2],[1,2,0,1]],[[2,0,1],[2,0,1,2]]];
 const titles=['Public data provenance','Verification methods','Media and misinformation','Accessible public reporting'];
 const assert=(x,msg)=>{if(!x)throw Error(msg+' '+t.url())};
 const fit=async()=>assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('#po205-panel, #po205-form fieldset, #po205-review')].every(e=>e.scrollWidth<=e.clientWidth+1)),'overflow');
 for(const width of [320,1440]){
   await t.setViewportSize({width,height:900});
   for(const [m,title] of titles.entries()){
     const id='PO205-M'+(m+1);
     await t.evaluate(()=>location.hash='/course/PO205');
     for(let step=1;step<=4;step++){
       const label=['','Begin '+title,'Worked case','Guided practice','Module assessment'][step]+' →';
       await t.getByRole('link',{name:label,exact:true}).press('Enter');
       await t.waitForFunction(expected=>document.querySelector('#po205-panel p')?.textContent.startsWith(expected),id+'-L'+step);
       const panel=t.locator('#po205-panel');
       await fit();
       assert(await panel.locator('#po205-guidance a').count()===[2,2,2,4][m],'sources');
       assert(await panel.locator('th[scope=col]').count()===4&&await panel.locator('tbody tr').count()===4,'table');
       if(step===1){
         await panel.locator('#po205-history summary').press('Enter');
         await panel.locator('#po205-guidance summary').press('Enter');
         assert((await panel.innerText()).includes('Q41–Q44'),'change log');await fit();
       }
       if(step===1)assert((await panel.innerText()).includes('Before the worked case'),'independent text');
       if(step===2){
         for(const summary of await panel.locator('details:not([id]) summary').all())await summary.press('Enter');
         assert(await panel.locator('details[open]').count()===4,'worked cases');await fit();
       }
       if(step<3)continue;
       const form=t.locator('#po205-form'),output=t.locator('#po205-review'),answers=keys[m][step-3];
       const choose=async (j,k)=>form.locator('fieldset').nth(j).locator('input').nth(k).check();
       const submit=async()=>form.locator('button').press('Enter');
       const note='Correction C records 86 of 120. <b>Private record</b>';
       const first=form.locator('textarea').first(),last=form.locator('textarea').last();
       await submit();assert(!await output.innerText(),'incomplete');
       for(let j=0;j<answers.length;j++)await choose(j,j===0?(answers[j]+1)%3:answers[j]);
       await first.fill(note);await last.fill('   ');await submit();assert(!await output.innerText(),'blank reflection');
       await last.fill(step===3?note:'I qualified the claim after comparing monthly totals.');
       await submit();
       assert((await output.innerText()).includes('Review. Best supported')&&(await output.innerText()).includes((answers.length-1)+'/'+answers.length),'feedback');
       await fit();
       if(m===1&&step===3){
         for(const h of [100,0,20,50,80]){
           await t.selectOption('#po205-weight',String(h));
           const msg=await t.innerText('#po205-mix');
           assert([50+.4*h,60+.35*h].every(n=>msg.includes(n.toFixed(1)+'%'))&&!await output.innerText(),'mix '+h);
         }
         await submit();
       }
       await t.locator('#po205-retry').click();
       assert(!await output.innerText()&&await first.inputValue()===note&&await form.locator(':checked').count()===0,'preserve writing');
       for(const [j,k] of answers.entries())await choose(j,k);
       await submit();
       assert((await output.innerText()).includes(answers.length+'/'+answers.length+' · Attempt '+(m===1&&step===3?3:2)+' · Previous'),'score');
       if(step===4){await output.locator('summary').press('Enter');assert(await output.locator('details p').isVisible(),'model')}
       await fit();
       const [download]=await Promise.all([t.waitForEvent('download'),t.click('#po205-download')]);
       const parts=[];
       for await(const part of await download.createReadStream())parts.push(part);
       const text=Buffer.concat(parts).toString('utf8');
       assert(download.suggestedFilename()===id+'-'+(step===3?'practice':'assessment')+'.txt','filename');
       assert([id+'-L'+step,note,'Quay · 48 of 80 planned workshops held','No credit','Attempt '].every(k=>text.includes(k))&&text.includes('One possible response')===(step===4),'record');
       if(m===1&&step===3)assert(text.includes('May 88.0%'),'mix export');
       assert(!await output.locator('b').count(),'private text');
       await first.fill('Revised');assert(!await output.innerText(),'stale feedback');
       if(step===4&&m===3)assert((await t.innerText('article')).includes('Assemble the Westmere dossier'),'portfolio');
     }
   }
   console.log(width,'passed all 16 lessons, 28 answers and 8 text downloads');
 }
}
```
