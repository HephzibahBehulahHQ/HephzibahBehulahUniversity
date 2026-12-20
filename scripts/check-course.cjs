async function verifyCourse(t){
 const go=async path=>{await t.evaluate(path=>location.hash='#/'+path,path)};
 const check=(v,m)=>{if(!v)throw Error(m)};
 const step=s=>t.locator(s);
 await go('course/EE101');
 await step('.course-start').waitFor();
 check((await step('.course-start').innerText()).includes('10 min 40 sec'),'runtime');
 await step('.course-start .cta').click();
 await step('.lesson h1').waitFor();
 check(t.url().endsWith('M1-L1'),'start');
 const keys=[[1,0,2],[2,0,1],[0,2,1],[1,2,0]];
 for(let i=0;i<4;i++){
  const m='EE101-M'+(i+1);
  await go('lesson/EE101/'+m+'-L4');
  await step('[data-notes="'+i+'"]').waitFor({state:'attached'});
  await step('.course-notes summary').click();
  let note=t.waitForEvent('download');await step('[data-notes]').click();
  check((await note).suggestedFilename()===m+'-notes.txt','notes');
  await step('.ee-next .cta').click();await step('#module-check').waitFor();
  check(t.url().endsWith('/assessment/EE101/'+m),'route '+m);
  const answer=(j,k)=>step('#module-check input[name=q'+j+'][value="'+k+'"]').check();
  for(let j=0;j<3;j++)await answer(j,(keys[i][j]+1)%3);
  await step('#module-check .ee-primary').click();
  check((await step('#module-score').innerText()).startsWith('0 of 3'),'wrong');
  check(await step('#quiz-review').isHidden(),'first miss should not open corrections');
  for(let j=0;j<3;j++)await answer(j,keys[i][j]);
  check(await step('#report-module').isDisabled(),'stale');
  await step('#module-check .ee-primary').click();
  check((await step('#module-score').innerText()).startsWith('3 of 3'),'right');
  check(await step('#quiz-review textarea:visible').count()===3,'all three corrections');
  const correction='Module '+(i+1)+' · I rechecked the units and assumptions.';
  await step('#correction-0').fill(correction);
  await step('#correction-0').press('Tab');
  check((await step('#module-score').innerText()).startsWith('3 of 3')&&!await step('#report-module').isDisabled(),'ungraded correction');
  const reflection=step('#simulation-limits');
  const explanation='An ideal current calculation does not predict component temperature.';
  check(await reflection.count()===(i===0?1:0),'M1 reflection only');
  if(i===0){
   await reflection.fill(explanation);
   await reflection.press('Tab');
   check((await step('#module-score').innerText()).startsWith('3 of 3'),'reflection changed score');
   check(!await step('#report-module').isDisabled(),'reflection disabled download');
   await step('#module-check details summary').click();
   check((await step('#module-check details p').innerText()).includes('temperature'),'model response');
  }
  const file=t.waitForEvent('download');await step('#report-module').click();
  const report=await file;
  check(report.suggestedFilename()===m+'-feedback.txt','feedback');
  {
   const chunks=[];
   for await(const chunk of await report.createReadStream())chunks.push(chunk);
   const body=Buffer.concat(chunks).toString('utf8');
   check(body.includes('My reasoning · '+correction)&&body.includes('Attempt 1 · ')&&body.includes(' → Attempt 2 · '),'correction export');
   if(i===0)check(body.includes('Your explanation · '+explanation)&&body.includes('Model response · No.'),'reflection export');
  }
  await step('#module-check + .ee-actions .cta').click();
  await t.waitForURL(u=>u.hash===(i===3?'#/practice/EE101':'#/lesson/EE101/EE101-M'+(i+2)+'-L1'));
 }
 await go('workshop/EE101');
 await step('#drop').fill('4');await step('#current').fill('1');await step('#studio-check button').click();
 check((await step('#studio-check output').innerText()).startsWith('Correct.'),'studio');
 return '4 assessments, correction histories, M1 reflection, 24 answers, 8 downloads and workshop passed';
}
module.exports = verifyCourse;
