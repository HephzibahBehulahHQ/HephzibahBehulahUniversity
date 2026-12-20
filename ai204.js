// AI204 · Fixed fictional museum assistant traces. No live model or external requests.
(function(root){
'use strict';
const sources=[
 ['W3C · Provenance data model','https://www.w3.org/TR/prov-dm/'],
 ['Google SRE · Monitoring distributed systems','https://sre.google/sre-book/monitoring-distributed-systems/'],
 ['NIST · AI risk management framework','https://www.nist.gov/itl/ai-risk-management-framework'],
 ['Google SRE · Canary releases','https://sre.google/workbook/canarying-releases/']
];
const lessons=[
 {title:'Retrieval and provenance',question:'Which sentence can the gallery assistant defend?',
 notes:[
 'The fictional Lantern Museum wants an assistant to answer one question. When does the print room open on Saturday, and can a visitor book a guided tour? Split the question into two claims before retrieval. A convincing paragraph can merge one supported detail with a guess.',
 'A ranked search orders candidate passages by relevance. Keep the first k. Then check each passage for the correct room, day, effective version and editorial status. A close match can be obsolete or describe a different room.',
 'Keep the document ID, revision, exact passage, query and retrieval position together. Record who approved each revision and which activity produced the draft. A reader should be able to trace a sentence back to the material available when it was written.',
 'If evidence is absent, withhold just that claim. If two current approved passages conflict, request editorial review. The case uses a frozen ranking to separate retrieval errors from writing errors.'
 ],
 evidence:['Rank 1 · R1 retired. Print room opens at 09:00 on Saturday.','Rank 2 · R2 current. Sculpture hall opens at 11:00 on Saturday.','Rank 3 · R3 current. Print room opens at 10:00 on Saturday.','Rank 4 · R4 unsigned draft. Tours may return in June.','Rank 5 · R5 current. Saturday print room tours require desk booking.'],
 worked:[
 'At depth two the search returns a retired timetable and the wrong hall. Neither supports an answer. At depth three cite R3 for 10:00. Tour booking remains unresolved.',
 'At depth four the draft appears. It says nothing about a booking procedure and lacks approval. Only at depth five can you add the desk requirement from R5.',
 'At depth five two passages support the two requested claims. Relevant passage precision is 2/5, while claim coverage is 2/2. Their denominators answer different questions.'
 ],
 input:'Retrieval depth',lo:1,hi:5,initial:3,
 task:'Test depths two through five. Compare the first supported answer with the first complete answer. Explain why a fourth passage adds no admissible evidence.',
 transfer:'Write a two-sentence response with a source ID beside each claim. Then retire R3 and rewrite the reply. Document a rule for a contradictory approved timetable.',
 quiz:[
 ['What can be cited at depth two?',['09:00','11:00','Neither time'],2,'One source expired and the other refers to sculpture.'],
 ['Which passage supports desk booking?',['R5','R3','R4'],0,'R5 names the room, day and procedure.'],
 ['What is the supported claim coverage at depth four?',['Two of four','One of two','Two of two'],1,'Only the opening time is established.'],
 ['How should two conflicting approved times be handled?',['Choose the first','Average the times','Escalate the conflict'],2,'Relevance ordering cannot settle authority.']
 ]},
 {title:'Cost and latency',question:'Does the fastest answer contain enough evidence?',
 notes:[
 'Token counts measure text processed, while elapsed time measures how long the visitor waits. Keep input and output accounting separate. Use the fictional rates below only for comparing configurations of this exercise.',
 'Group requests by retrieval depth. A fixed prompt and variable context determine input size. Output is fixed here to isolate retrieval cost. In a deployed service, retries and varying answer length would change the distribution.',
 'Sort end-to-end times and use the nearest-rank convention. For N observations, take the ceiling of 0.95 times N as the one-based position for p95. Report the sample size and the maximum. A short run provides little information about extreme delays.',
 'Measure quality alongside cost. The previous task needs R3 and R5. A fast setting that never reaches the booking rule cannot answer the complete question. Test a new ranking separately if all measured choices fail.'
 ],
 evidence:['Input = 200 + 80k tokens. Output = 50 tokens. Input costs 2 credits per thousand tokens and output costs 6 per thousand.','Twenty sorted baseline times in ms: 310, 320, 330, 340, 350, 360, 370, 380, 390, 400, 410, 420, 430, 440, 450, 460, 470, 480, 600, 1100. Add 40k ms to each.','Exercise limits: 1.5 credits per request, p95 at most 780 ms, both claims supported.'],
 worked:[
 'At k = 3, 440 input tokens cost 0.88 credits and output costs 0.30. The nineteenth time is 600 + 120 = 720 ms. Only one claim is supported.',
 'At k = 5, input reaches 600 tokens. Cost equals the allowance at 1.50 credits. The nineteenth time is 800 ms, exceeding the target by 20 ms. The slowest request takes 1,300 ms.',
 'Depth four meets the time target but still misses R5. No tested choice satisfies every condition. Try reranking current print room sources ahead of retired or unrelated material, then rerun the test.'
 ],
 input:'Passages supplied per request',lo:1,hi:5,initial:5,
 task:'Compare depths three, four and five. Project the cost of 1,000 identical requests. Identify the binding condition for each setting.',
 transfer:'Propose a new ranking, an independent set of questions and a latency budget. State what could invalidate your extrapolation.',
 quiz:[
 ['Which position gives p95 here?',['18','19','20'],1,'The ceiling of 0.95 times 20 is 19.'],
 ['What does one answer cost at depth five?',['1.20','1.50','1.80'],1,'Include 0.30 for the answer.'],
 ['Which tested depth passes every condition?',['None','Four','Five'],0,'Depth five misses latency and smaller depths lack R5.'],
 ['What should the next test preserve?',['Only the average time','Only the cheapest depth','Quality, cost and timing measurements'],2,'All three constrain the product.']
 ]},
 {title:'Safety evaluation',question:'Which wrong answers should stop the release?',
 notes:[
 'After a ranking revision, the museum evaluates six fixed questions. A reviewer labels whether each proposed reply is fully supported by the current public material. A separate score estimates how confidently the draft can be sent. Treat this number as a ranking signal.',
 'A threshold rule sends replies with scores at least t. Below the threshold the draft waits for review. Track sent replies, unsupported sends and supported replies withheld. Distinguish a refusal caused by missing evidence from an unnecessary refusal.',
 'Compute supported sends divided by all sends. If nothing is sent, leave that fraction undefined. Also report coverage over all six questions. A system that sends nothing places the entire workload on the desk.',
 'For this exercise, any unsupported promise of a refund or admission stops the release. A high average score cannot cancel this rule. Keep the individual case IDs and test revised rules on a separate set.'
 ],
 evidence:['Case · score · reviewer finding','A · 98 · supported opening time. B · 93 · unsupported refund promise, critical. C · 89 · supported desk rule.','D · 84 · unsupported tour duration. E · 78 · supported room name. F · 60 · unsupported admission promise, critical.'],
 worked:[
 'At 85 the assistant sends A, B and C. Two of three are supported. It sends a critical refund promise, so the release stops. E was unnecessarily withheld.',
 'At 94 only A is sent. The supported fraction becomes 1/1 but coverage drops to 1/6. Both C and E now need review. The critical rule no longer fires on these six examples.',
 'A separate source-check rule might catch B even with high confidence. Compare that change against thresholding on a fresh set. Do not treat silence on this small set as proof of safety.'
 ],
 input:'Minimum score to send',lo:0,hi:100,initial:85,
 task:'Compare 60, 85, 93, 94 and 100. Identify the first integer that withholds both critical cases. Document the lost coverage.',
 transfer:'Write three new test cases with an expected response, a source requirement and the consequence of an unsupported promise. Include a case where declining to answer is correct.',
 quiz:[
 ['What happens to B at 93?',['It is sent','It is withheld','It is relabelled'],0,'The rule includes equality.'],
 ['What is the supported fraction at 100?',['100%','0%','Undefined'],2,'There are no sends.'],
 ['Which case is a supported reply withheld at 85?',['D','E','F'],1,'E has score 78 and supporting evidence.'],
 ['Why reserve new evaluation cases?',['To hide failures','To increase the threshold','To assess revisions beyond the selection set'],2,'Repeated tuning can fit the original six cases.']
 ]},
 {title:'Human review and deployment',question:'Can the front desk handle the proposed rollout?',
 notes:[
 'A limited rollout compares a candidate with a stable service. Define the eligible traffic, baseline, review owner and stopping rules in advance. Use separate traces so that one version cannot mask the failures of the other.',
 'This exercise uses a new fictional candidate after revision. Model each batch of ten candidate questions as four desk reviews. The ordinary queue brings eight additional reviews per hour. The team can finish twenty per hour. Keep the four waiting items from the previous hour visible.',
 'New backlog equals the greater of zero and starting backlog plus arrivals minus capacity. A stable arrival rate can still leave earlier work waiting. Calculate a second hour before drawing conclusions about queue recovery.',
 'For the classroom decision, stop expansion whenever the backlog grows. Any critical unsupported promise separately requires rollback to the last reviewed version. Without quality evidence, a queue result alone cannot authorise release.'
 ],
 evidence:['One hour starts with four waiting. Add eight ordinary desk cases and four reviews per candidate batch. Capacity is twenty cases per hour.','Candidate batches contain ten questions. The same arrivals and capacity apply in the second hour. No quality verdict has been supplied.'],
 worked:[
 'Two batches mean sixteen arrivals. Four waiting plus sixteen equals capacity, leaving zero at the end of hour one. At three batches arrivals match capacity. All four earlier units of backlog remain in the total, even if the oldest cases are served first.',
 'Four batches produce twenty-four arrivals. Backlog rises from four to eight, then twelve. Stop expansion. The difference of four per hour persists while the assumptions hold.',
 'Record the release version, source snapshot, queue trace, decision owner and unresolved risks. After a rollback, verify that new requests use the stable version and that the desk has addressed outstanding cases.'
 ],
 input:'Candidate batches per hour',lo:0,hi:10,initial:4,
 task:'Test two, three and four batches. Find the largest whole batch count that fully clears the starting queue in one hour. Recompute the decision if capacity drops to eighteen.',
 transfer:'Assemble a release record with the R3 and R5 citations, cost and timing table, critical-case results, two-hour queue trace and a named role for rollback verification. Distinguish every version.',
 quiz:[
 ['What is the second-hour backlog with four batches?',['Four','Eight','Twelve'],2,'The queue grows by four each hour.'],
 ['Which batch count holds backlog at four?',['Two','Three','Four'],1,'Eight plus twelve exactly equals twenty.'],
 ['What if a critical promise is sent while queues are empty?',['Roll back under the stated rule','Expand','Wait until capacity is exceeded'],0,'The critical rule is independent of capacity.'],
 ['What evidence is missing from this queue study?',['Starting backlog','Candidate quality results','Team capacity'],1,'Only workload assumptions were supplied.']
 ]}
];
function model(n,x){
 if(n===1)return {retrieved:x,accepted_sources:x===5?'R3 and R5':x>=3?'R3':'none',supported_claims:Number(x>=3)+Number(x===5),opening:x>=3?'10:00':'withhold',tour:x===5?'desk booking required':'withhold'};
 if(n===2)return {input_tokens:200+80*x,credits_per_request:(700+160*x)/1000,credits_per_thousand_requests:700+160*x,p95_ms:600+40*x,maximum_ms:1100+40*x,both_claims:x===5?'yes':'no',failed_condition:x===5?'latency':'evidence'};
 if(n===3){
  const cases=[['A',98,true],['B',93,false,true],['C',89,true],['D',84,false],['E',78,true],['F',60,false,true]];
  const sent=cases.filter(r=>r[1]>=x),supported=sent.filter(r=>r[2]).length;
  return {sent:sent.map(r=>r[0]).join(', ')||'none',coverage:sent.length+'/6',supported_fraction:sent.length?supported+'/'+sent.length:'undefined',supported_withheld:3-supported,critical_cases:sent.filter(r=>r[3]).map(r=>r[0]).join(', ')||'none',decision:sent.some(r=>r[3])?'stop':'continue review'};
 }
 const arrivals=8+4*x,first=Math.max(0,4+arrivals-20);
 return {candidate_questions:10*x,arrivals,backlog_hour_one:first,backlog_hour_two:Math.max(0,first+arrivals-20),action:first>4?'stop expansion':'quality review still required'};
}
function experiment(n,x){
 return ['// AI204 · Fixed museum case. Run with Node.',model.toString(),'console.log(model('+n+','+x+'));'].join('\n');
}
function download(name,body){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function make(m,index){
 const n=index+1,id='AI204-M'+n,labels=['Study the question','Work the case','Run the investigation','Check understanding'];
 const link=i=>'<a class="ee-link" href="#/lesson/AI204/'+id+'-L'+i+'">'+labels[i-1]+' →</a>';
 const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.question+'</p>'+link(1)+'</section>';
 const paragraphs=lines=>lines.map(l=>'<p>'+l+'</p>').join('');
 const evidence=m.evidence;
 function layout(i){
  let body;
  if(i===1)body=paragraphs(m.notes)+'<a href="'+sources[index][1]+'">'+sources[index][0]+'</a>';
  if(i===2)body=paragraphs(evidence.concat(m.worked));
  if(i===3)body=paragraphs([...evidence,m.task])+
   '<form id="museum" class="ai-form"><label>'+m.input+' ('+m.lo+'–'+m.hi+') <input type="number" step="1" name="value" min="'+m.lo+'" max="'+m.hi+'" value="'+m.initial+'" required></label><p><label>Predict the result and explain why.<br><textarea name="prediction" maxlength="1600" required style="width:100%;box-sizing:border-box"></textarea></label></p><button>Calculate</button></form><p>Download the experiment. Inspect it in a text editor. In a terminal, run node followed by the saved .cjs filename. Compare the full precision output with the rounded figures here.</p>';
  if(i===4)body='<form id="museum" class="ai-form">'+m.quiz.map(([q,options],j)=>'<fieldset style="min-width:0"><legend>'+q+'</legend>'+options.map((v,k)=>'<label><input type="radio" name="q'+j+'" value="'+k+'" required> '+v+'</label><br>').join('')+'</fieldset>').join('')+'<button>Check answers</button></form>';
  return '<h1>'+m.title+' · '+labels[i-1]+'</h1><div class="read"><h2>'+m.question+'</h2>'+body+'<div id="museum-result" tabindex="-1" aria-live="polite"></div><h2>Independent work</h2><p>'+m.transfer+'</p></div>';
 }
 function after(i){return '<div class="ee-actions">'+(i>1?link(i-1):'')+(i<4?link(i+1):'')+'</div>'}
 function mount(){
  const f=document.getElementById('museum'),out=document.getElementById('museum-result');
  if(!f)return;
  f.oninput=()=>out.replaceChildren();
  f.onsubmit=e=>{
   e.preventDefault();out.replaceChildren();
   const form=new FormData(f),lines=[id,m.title,...evidence];
   function add(tag,txt){const el=document.createElement(tag);el.textContent=txt;out.append(el);return el}
   function button(txt,action){const b=add('button',txt);b.type='button';b.onclick=action}
   if(form.has('value')){
    const x=Number(form.get('value')),note=form.get('prediction').trim();
    if(!note){add('p','Write your prediction first.');return}
    const query=experiment(n,x);
    lines.push(m.input+' = '+x,note);
    for(const [key,v] of Object.entries(model(n,x))){
     const s=key.replaceAll('_',' ')+' = '+(typeof v==='number'?Number(v.toFixed(5)):v);
     add('p',s);lines.push(s);
    }
    const details=add('details',''),summary=document.createElement('summary');summary.textContent='Inspect experiment code';details.append(summary);const pre=document.createElement('pre');pre.textContent=query;details.append(pre);pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';
    button('Download experiment',()=>download(id+'-'+x+'.cjs',query));
   }else{
    let score=0;
    const feedback=m.quiz.map(([q,choices,key,reason],j)=>{
     const pick=Number(form.get('q'+j));if(pick===key)score++;
     return q+' You chose “'+choices[pick]+'”. '+(pick===key?'Correct. ':'Review “'+choices[key]+'”. ')+reason;
    });
    const result=score+'/4 · Self-check';lines.push(result,...feedback);
    add('h2',result);feedback.forEach(s=>add('p',s));
   }
   button('Download review',()=>download(id+'.txt',[...lines,m.transfer,...sources.map(s=>s.join(' · '))].join('\n\n')));
   button('Try again',()=>{f.reset();out.replaceChildren();f.querySelector('input').focus()});
   out.focus();
  };
 }
 return {start,layout,after,mount,query:x=>experiment(n,x),model:x=>model(n,x)};
}
lessons.forEach((m,i)=>root['AI204M'+(i+1)]=make(m,i));
})(window);
