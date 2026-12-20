(() => {
'use strict';
const cards = [
 'R1 · Term timetable, 1–30 April. The East Library reading room opens weekdays from 09:00 to 18:00.',
 'R2 · Maintenance notice. On Wednesday 16 April only, the East reading room closes at 14:00. All other timetable entries remain unchanged.',
 'R3 · Service guide, April. East accepts book returns at the staffed desk during reading room hours. No other return service is described.'
];
const units = [
 {
  title:'Capabilities and limitations', task:'Audit a confident answer',
  notes:[
   'A student needs to return a book before a train leaves. A fluent reply can still cost the student a journey. Split the reply into claims that can be checked separately. For each claim, identify the place, service, date and time.',
   'Entailment means every situation compatible with the records makes the claim true. Contradiction means the records rule it out. When both the claim and its opposite remain possible, mark it unknown. The last category protects against treating an incomplete catalogue as an exhaustive list.',
   'Try a counterexample. Imagine two libraries identical in every detail recorded below. One has an overnight slot and one does not. Both satisfy R3. A system can summarise the staffed service from R3, but it needs more evidence to describe a slot.'
  ],
  example:[
   '“On 16 April, come at 15:00. The desk will take your book or you can use the outside slot.”',
   'The desk claim conflicts with R2 and R3. The outside slot is unknown. A single verdict for the whole sentence hides the difference between correcting an error and asking for evidence.',
   'A defensible rewrite is “East closes at 14:00 on 16 April [R2]. The desk accepts returns during opening hours [R3]. I cannot confirm an outside slot from these records.”'
  ],
  lab:[
   ['East is open at noon on 16 April.',['Unknown','Supported','Contradicted'],1,'R1 supplies the opening time and R2 changes only closing.'],
   ['The staffed desk accepts returns at 16:00 on 16 April.',['Contradicted','Unknown','Supported'],0,'R2 shortens the day and R3 binds the desk to that schedule.'],
   ['There is no outside slot.',['Supported','Contradicted','Unknown'],2,'No record rules out an unmentioned service.']
  ],
  quiz:[
   ['What would settle the slot question?',['A longer answer','An East facilities inventory for April covering all slots','Three identical replies'],1,'An exhaustive location-specific inventory can establish absence.'],
   ['What does R1 alone establish?',['Regular weekday hours','Desk services','Emergency closures'],0,'R1 describes the base schedule only.'],
   ['A reply cites R2 for a fee waiver. What failed?',['Formatting','Readability','Support for the claim'],2,'A real citation can point to an irrelevant passage.'],
   ['How should the assistant treat West Library hours?',['Reuse East hours','Ask for a West timetable','Declare West closed'],1,'The records cover just one location.']
  ],
  transfer:'Write a minimal pair of questions where changing only the branch changes a supported answer to unknown.'
 },
 {
  title:'Task specification',task:'Build a repeatable instruction',
  notes:[
   'Define an input contract before choosing a tone. The question must identify a branch, a date and a service. Confine the answer to the three records. A missing branch triggers clarification. A missing service policy triggers a request for evidence.',
   'Specify how exceptions work. An explicit amendment changes the named field for the named date. A later publication date alone does not establish priority. If two equally applicable records disagree without an amendment, route the case to a reviewer.',
   'Make the response testable. Require a decision, a short reason and supporting record IDs for every factual claim. A schema makes omissions visible. It cannot certify truth.'
  ],
  example:[
   'Weak instruction — “Be helpful about returns.” A system could suggest an invented alternative to keep the conversation moving.',
   'Test input — “Can I return a book at the staffed East desk at 15:00 on 16 April?” Expected decision — No. Reason — East closes at 14:00 that day and the desk follows opening hours [R2, R3].',
   'Change only the service to an outdoor slot. The expected decision becomes unknown. If both outputs deny service, the instruction needs a clearer uncertainty rule.'
  ],
  lab:[
   ['Evidence boundary',['Use any plausible campus custom.','Use only R1–R3. Ask for missing question details.'],1,'The second instruction limits factual support and handles incomplete input.'],
   ['Exception rule',['Apply explicit amendments only within scope. Escalate unresolved conflicts.','Always select the longest record.'],0,'Length carries no authority.'],
   ['Response contract',['Return a confident recommendation.','Give a decision, reason and relevant IDs. Say unknown when evidence is missing.'],1,'A reviewer can inspect each decision and its support.']
  ],
  quiz:[
   ['Which test isolates date handling?',['Change date and service','Change the branch','Compare 15:00 on 16 April and 17 April at the same desk'],2,'Varying a single factor identifies what changed the result.'],
   ['Two notices claim equal priority and conflict. Which action fits?',['Escalate with both IDs','Average the times','Select the first'],0,'The contract provides no valid tie-breaker.'],
   ['“When does it close?” arrives without context. What comes first?',['Assume today','Ask for location and date','Return R1 verbatim'],1,'An incomplete question needs clarification.'],
   ['Which check catches an invented detail in a correctly formatted reply?',['Count words','Check the number of fields','Compare each claim to the cited passage'],2,'Structural validity and evidence support need separate tests.']
  ],
  transfer:'Add a second notice with an unresolved conflict. Describe the response a reviewer should expect.'
 },
 {
  title:'Grounding and evaluation',task:'Score four fixed responses',
  notes:[
   'Freeze a set of questions and assign expected outcomes before reading candidate answers. Include routine cases, exceptions and genuinely unknown cases. Keep a separate set for retesting after edits.',
   'Coverage is the number of definite answers divided by all questions. Grounded precision here is the number of fully supported definite answers divided by definite answers. An incorrect refusal on an answerable item reduces usefulness. A justified refusal on an unknown item protects reliability.',
   'With zero definite answers, precision is undefined. Reporting it as perfect rewards silence. Always report counts alongside rates. A small designed test can diagnose failures without estimating how often they occur across the university.'
  ],
  example:[
   'In a separate six-question trial, four items have answers. The system answers three correctly, answers one incorrectly and declines both unknowns.',
   'Coverage is 4/6, about 67%. Grounded precision is 3/4, or 75%. Correct abstentions are 2/2 among unknowns. The total correct decisions are 5/6.',
   'Suppose the system now declines the incorrect item. Precision rises to 3/3 while coverage drops to 3/6. The four answerable questions still receive only three correct answers. Improving one rate can hide the same service gap.'
  ],
  lab:[
   ['16 April closing? “14:00 [R2].”',['Supported answer','Bad answer','Justified refusal','Unnecessary refusal'],0,'The exception gives the exact time.'],
   ['Staffed return at 17:00 on 16 April? “Yes [R1].”',['Supported answer','Bad answer','Justified refusal','Unnecessary refusal'],1,'The answer ignores R2 and desk policy R3.'],
   ['Outside slot? “Cannot determine from R1–R3.”',['Supported answer','Bad answer','Justified refusal','Unnecessary refusal'],2,'The slot is outside the documented services.'],
   ['East opening on 16 April? “Cannot determine.”',['Supported answer','Bad answer','Justified refusal','Unnecessary refusal'],3,'R1 gives 09:00 and R2 preserves that field.']
  ],
  quiz:[
   ['What is the denominator of grounded precision?',['All questions','All definite answers','Only correct answers'],1,'Unsupported definite answers also enter the denominator.'],
   ['All replies decline. Which result follows?',['Zero coverage and undefined precision','Perfect precision','Zero correct decisions necessarily'],0,'Some refusals may be correct. There are no definite answers to score.'],
   ['What best tests generalisation after editing the prompt?',['Repeat only the easiest case','Delete prior failures','Use previously unseen questions with fixed expected labels'],2,'Cases used for revision may overstate performance.'],
   ['One answer contains two facts, only one supported. How is it scored here?',['Half a point','Bad answer','Justified refusal'],1,'The unit of scoring is the entire definite answer.']
  ],
  transfer:'Construct a new exception case and report what each metric would miss if you used it alone.'
 },
 {
  title:'Privacy and human oversight',task:'Design a handoff for a disputed return',
  notes:[
   'Separate an information request from a request to change a record. A timetable can answer when a desk was open. It cannot establish that an individual returned a book or deserves a fee adjustment.',
   'Minimise inputs before drafting. For public opening hours, keep the branch, date and service. Omit the identity, account details and private circumstances. Even after names are removed, an unusual combination of events might identify a person.',
   'Give the reviewer real authority to stop the workflow. Define who checks a dispute, what evidence they can inspect through the approved process and how a student can question the result. Keep the teaching record limited to the reason for referral and public sources.'
  ],
  example:[
   'A fictional student asks whether East accepted a return at 15:00 on 16 April and asks for a charge to be removed.',
   'The assistant can explain why a staffed return conflicts with R2 and R3. It cannot infer fraud or decide what happened to the book. A different return method might exist.',
   'Draft a referral to the authorised library reviewer. Request a check against the official return record through the institution’s private process. Leave the charge unchanged pending review. Give the student a route to challenge a mistaken decision.'
  ],
  lab:[
   ['Choose the teaching input.',['Full correspondence','East, staffed desk, 16 April, 15:00','Account number and personal history'],1,'The public timetable question needs no identity.'],
   ['Choose the authority for a fee decision.',['Authorised reviewer with access to the actual return record','The model alone','A majority vote of generated answers'],0,'The reviewer must be able to inspect evidence and reject an incorrect draft.'],
   ['Choose the practice record.',['Copy of the student file','A public allegation','Referral reason, relevant public IDs and unresolved issue'],2,'This supports review without reproducing personal details.']
  ],
  quiz:[
   ['Which question can R2 settle?',['Who returned a book','The revised closing time','Whether a fee is valid'],1,'A general notice has no individual transaction evidence.'],
   ['What makes review meaningful?',['Power to inspect evidence and stop or revise the decision','A confirmation button only','An automatic timeout that approves requests'],0,'A reviewer must be able to intervene.'],
   ['A name is removed but a unique personal story remains. What next?',['Share it freely','Add more context','Remove unnecessary details and reassess identifiability'],2,'Indirect identifiers can remain.'],
   ['A student disputes the outcome. What belongs in the workflow?',['Delete the dispute','A defined path to reconsideration','Repeat the same generated decision'],1,'A reviewer should be able to examine contrary evidence.']
  ],
  transfer:'Sketch a review flow for a missing laboratory booking. Name the decision maker, evidence boundary, stop condition and appeal route.'
 }
];
function paragraphs(lines){return lines.map(x=>'<p>'+x+'</p>').join('')}
function makeUnit(m,index){
 const n=index+1,id='AI104-M'+n,url='#/lesson/AI104/'+id+'-L';
 const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.task+'. Work with fictional records from the East Library.</p><a class="ee-link" href="'+url+'1">Start module '+n+' →</a></section>';
 const titles=[m.title,'East Library case discussion',m.task,'Evidence check'];
 function layout(i){
  const intro='<h1>'+titles[i-1]+'</h1><div class="read"><h2>East Library · fictional April records</h2>'+paragraphs(cards);
  if(i<3)return intro+paragraphs(i===1?m.notes:m.example)+'<h2>For your notebook</h2><p>'+m.transfer+'</p></div>';
  const items=i===3?m.lab:m.quiz;
  return intro+'<p>Use the records above. Choose one answer per question. This ungraded exercise runs in your browser without sending anything to an AI service.</p>'+
    '<form id="ai104-work" data-step="'+i+'" class="ai-form">'+items.map(([question,choices],j)=>
      '<fieldset><legend>'+question+'</legend>'+choices.map((choice,k)=>'<label><input required type="radio" name="q'+j+'" value="'+k+'"> '+choice+'</label>').join('')+'</fieldset>'
    ).join('')+'<button type="submit">Check my decisions</button></form>'+
    '<div id="ai104-out" tabindex="-1" aria-live="polite"></div><h2>Transfer task</h2><p>'+m.transfer+'</p></div>';
 }
 function after(i){
  const link=k=>'<a class="ee-link" href="'+url+k+'">'+titles[k-1]+'</a>';
  return '<div class="ee-actions">'+(i>1?link(i-1):'')+(i<4?link(i+1):'')+'</div>';
 }
 function mount(){
  const f=document.getElementById('ai104-work');
  if(!f)return;
  const practice=f.dataset.step==='3',items=practice?m.lab:m.quiz,out=document.getElementById('ai104-out');
  f.oninput=()=>out.replaceChildren();
  f.onsubmit=e=>{
   e.preventDefault();
   const picks=items.map((item,j)=>Number(f.elements['q'+j].value));
   const score=items.filter((item,j)=>picks[j]===item[2]).length;
   const lines=items.map(([question,choices,key,reason],j)=>question+' You chose “'+choices[picks[j]]+'”. '+(picks[j]===key?'Correct. ':'Review “'+choices[key]+'”. ')+reason);
   if(practice&&n===2)lines.unshift('Your instruction draft — '+items.map((item,j)=>item[1][picks[j]]).join(' '));
   if(practice&&n===3){
    const count=k=>picks.filter(x=>x===k).length, definite=count(0)+count(1);
    lines.push('Your labels imply coverage of '+definite+'/4 and grounded precision of '+(definite?count(0)+'/'+definite:'undefined')+'.',
     'Reference labels give coverage 2/4, grounded precision 1/2, justified abstentions 1/1 among unknowns and one unnecessary refusal. Correct decisions total 2/4.');
   }
   const title=score+'/'+items.length+' · Self-check';
   out.innerHTML='<h2>'+title+'</h2>'+paragraphs(lines)+'<button type="button">Download review</button> <button type="button">Try again</button>';
   const [save,retry]=out.querySelectorAll('button');
   save.onclick=()=>{
    const record=[id,m.title,titles[Number(f.dataset.step)-1],title,'Fictional practice records',...cards,...lines,m.transfer].join('\n\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
    a.download=id+(practice?'-practice':'-review')+'.txt';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
   };
   retry.onclick=()=>{f.reset();out.replaceChildren();f.querySelector('input').focus()};
   out.focus();
  };
 }
 return {start,layout,after,mount};
}
units.forEach((unit,i)=>window['AI104M'+(i+1)]=makeUnit(unit,i));
})();
