// AI203 · Fictional archive quality review. No student data or external requests.
(function(root){
'use strict';
const sources=[
 ['scikit-learn · Classification metrics','https://scikit-learn.org/stable/modules/model_evaluation.html'],
 ['scikit-learn · Evaluation pitfalls','https://scikit-learn.org/stable/common_pitfalls.html'],
 ['Fairlearn · Disaggregated metrics','https://fairlearn.org/main/api_reference/generated/fairlearn.metrics.MetricFrame.html'],
 ['Mitchell et al. · Model cards','https://arxiv.org/abs/1810.03993']
];
const data=[
 ['P1',1,95,96],['P2',1,80,74],['P3',1,55,53],['P4',0,70,62],['P5',0,35,52],['P6',0,15,12],
 ['O1',1,75,82],['O2',1,45,68],['O3',1,20,35],['O4',0,42,56],['O5',0,25,30],['O6',0,10,15]
];
const records=['Page · defect label · model A score · model B score. P means plain and O means ornate. Each score is out of 100.',...data.map(row=>row.join(' · '))];
const lessons=[
 {
 title:'Error analysis',question:'Which damaged pages would a reviewer never see?',
 notes:[
 'A digitisation team routes suspect pages to a human. A trained reviewer recorded a defect label before seeing either model. Label 1 means a damaged page. The fictional scores rank suspicion. A score of 80 has no established probability interpretation.',
 'At a chosen threshold, route a page if its score reaches or exceeds the cutoff. Count true positives and false positives among routed pages. In the remaining pile, separate missed defects from correctly cleared pages. Account for all twelve pages once.',
 'Precision divides detected defects by all routed pages. Recall divides detected defects by all actual defects. When the queue is empty, precision has no denominator. Record that explicitly. The absence of alerts gives no assurance that every scan is legible.',
 'Inspect the missed IDs by layout, collection and label quality. Write a possible failure mechanism and the evidence that would disprove it. This small development set supports investigation. Keep final evaluation pages separate.'
 ],
 worked:[
 'At 50, model A routes P1, P2, P3, P4 and O1. Four have defects. P4 consumes review time and O2 and O3 pass through despite their defects. The remaining five are correct clearances.',
 'Precision is 4/5 and recall is 4/6. Lowering the threshold to 45 recovers O2 without adding a false alarm. Lower it again to 42 and O4 enters the queue. Recall stays at 5/6 while precision falls to 5/7.',
 'P3 scores exactly 55. Raise the cutoff from 55 to 56 and explain the change in the missed list. Record the comparison before trying other cutoffs.'
 ],
 input:'A score cutoff',lo:0,hi:100,initial:50,
 task:'Compare cutoffs 42, 45, 50 and 100. Reconstruct the four counts and explain the empty queue. Download the run that best illustrates your argument.',
 transfer:'Prepare an error log. Record a missed ID, a plausible cause, a competing explanation and the additional independent observations needed to distinguish them.',
 quiz:[
 ['What is the denominator of recall here?',['All six defects','All twelve pages','Only routed defects'],0,'Recall asks how many actual positives were found.'],
 ['Which page produces a false alarm at 50 for A?',['O2','P4','P3'],1,'P4 scores 70 with label zero.'],
 ['What is precision at cutoff 100 for A?',['Zero','One','Undefined'],2,'No page reaches 100.'],
 ['How should you interpret a score of 80?',['80% certainty','A ranking score','80 observed errors'],1,'No probability calibration is supplied.']
 ]},
 {
 title:'Model comparison',question:'Does the better model change with the price of a miss?',
 notes:[
 'Lock the candidate versions and the threshold at 50. Evaluate A and B on precisely the same development pages. A paired comparison lets you see which individual decisions changed. Separate independent collections before training so that near-duplicate scans cannot inflate the comparison.',
 'Assign one unit of effort to each false alarm and x units of loss to a missed defect. The exercise assigns zero to correct decisions. Total loss equals false alarms plus x times misses. This deliberately omits the effort of reviewing true positives.',
 'Inspect disagreement rows before choosing a system. A and B can agree on the wrong answer. Retain the shared errors in both denominators. A relative improvement can still leave unacceptable defects.',
 'Choose the cost rule before accessing holdout labels. Record your reasoning and what happens under other plausible costs. If you tune on the final evaluation, reserve a fresh independent sample before making a new performance claim.'
 ],
 worked:[
 'B picks up O2 but sends P5 and O4 unnecessarily. Both models miss O3. A has one false alarm and two misses. B has three false alarms and one miss.',
 'The loss functions are 1 + 2x and 3 + x. Set them equal and obtain x = 2. At x = 1, A wins 3 to 4. At x = 4, B wins 7 to 9.',
 'The queue sizes are five and eight. If each routed page also costs one unit, add those sizes to the losses. The break-even cost moves to five. State which decision rule you used.'
 ],
 input:'Loss per missed defect',lo:1,hi:20,initial:4,
 task:'Find the tie and both strict preferences. Then add one unit per queued page by hand. Explain why the two comparisons differ.',
 transfer:'Write a selection memo with a loss table, a queue limit, your tie rule and the version you would freeze before an independent audit.',
 quiz:[
 ['At x = 2 what is the original result?',['Tie at five','A wins','B wins'],0,'Both original losses equal five.'],
 ['Which miss persists under both models?',['O2','O3','P5'],1,'O3 scores below 50 twice.'],
 ['Why preserve a separate holdout?',['To increase the training score','To avoid reporting selected development performance as independent','To remove all uncertainty'],1,'Selecting a system can favour accidental patterns in development data.'],
 ['What happens if each queued page also costs one?',['The tie moves to five','The tie stays at two','The comparison becomes impossible'],0,'The larger queue costs B three additional units relative to A.']
 ]},
 {
 title:'Fairness and drift',question:'Could the overall score fall while every layout keeps the same recall?',
 notes:[
 'Separate plain and ornate pages. For each layout compute recall among actual defects and report its denominator. This is a service quality comparison across document layouts. The records contain no demographic labels and cannot establish fairness for any population of people.',
 'To isolate composition change, hold each layout’s recall fixed. Let w be the share of ornate pages among defects, expressed as a fraction. Project recall as (1 − w) times plain recall plus w times ornate recall. Weighting by all pages would assume the defect mix matches the intake mix.',
 'Composition can change even when within-layout performance is stable. A new scanner might instead change how the model behaves within one layout. Compare dates, hardware and audited outcomes by layout before attributing a cause.',
 'Three positive pages per group provide weak evidence. Small samples and label disagreements can move a rate sharply. Record the consequences of missed pages and ask which users rely on the affected material before proposing a remedy.'
 ],
 worked:[
 'At cutoff 50, A detects all three plain defects and one of three ornate defects. B detects three and two respectively. Each additional detection changes a group estimate by about 33 percentage points.',
 'If 30 of every 100 future defects are ornate, A projects 70 + 10 = 80 detections and B projects 70 + 20 = 90. If 90 are ornate, the corresponding projections become 40 and 70.',
 'These are sensitivity calculations. To check for deterioration, independently label recent plain and ornate pages, including pages that never went to review. Compare each group with its earlier audit.'
 ],
 input:'Ornate pages per 100 actual defects',lo:0,hi:100,initial:30,
 task:'Compare ornate shares of 0, 30, 90 and 100. Calculate the slope of each projection and identify the assumptions behind it.',
 transfer:'Design a monitoring table with totals, reviewed defects, misses, dates and missing labels. Explain who could be disadvantaged and which evidence is absent.',
 quiz:[
 ['Which weights belong in an overall recall projection?',['Shares of all pages','Shares of actual defects','Shares of reviewers'],1,'Recall conditions on actual positives.'],
 ['At 90% ornate, what does A project?',['40%','90%','70%'],0,'Ten plain and thirty ornate detections sum to forty.'],
 ['What does one additional detected ornate defect change in this sample?',['One percentage point','Nothing','About 33 percentage points'],2,'There are only three ornate defects.'],
 ['Can these layout figures establish demographic fairness?',['Yes','No','Only for B'],1,'No demographic evidence was collected.']
 ]},
 {
 title:'Reproducibility and monitoring',question:'What must another team know to repeat your decision?',
 notes:[
 'The archive froze B version 1 at cutoff 50 under a miss cost of four. Before inspecting the separate audit, the team set a review trigger if recall falls below 85%. Reconstruct this documented decision first. Later trigger changes are sensitivity studies.',
 'The independent fictional audit contains ten new pages, five with defects. Keep the audit separate from development. Record the row identifiers, labels, score direction, equality convention and version. Anyone can rerun the exported JavaScript with Node and compare the result.',
 'A model card describes intended use, excluded uses, evaluation conditions, measured outcomes, limitations and responsible reviewers. Include the missing training provenance here. Predictions alone cannot reproduce training or certify a production system.',
 'For subsequent monitoring, sample a fresh batch weekly from both queued and cleared pages. Obtain independent labels, report missing labels and compare recall by layout. If the trigger fires, request human review and record the disposition. Never tune on these ten pages and call that an independent recheck.'
 ],
 worked:[
 'The held-out scores are 95, 78, 71, 50 and 32 for damaged pages and 82, 61, 40, 18 and 5 for intact pages. At 50 the model catches four of five, with two false alarms. Precision is 4/6 and recall is 4/5.',
 'At the predeclared 85% trigger, 80% recall requests review. A trigger of 80% would not fire because equality is allowed. Neither comparison changes a prediction.',
 'One more correct detection would change observed recall by twenty points. Report the counts, preserve the frozen result and propose a larger independent audit before a deployment decision.'
 ],
 input:'Review trigger in percent',lo:0,hi:100,initial:85,
 task:'Reproduce the original decision and compare triggers of 79, 80 and 81. Attach the original experiment and an explanation of the boundary to your report.',
 transfer:'Write a model card and held-out evaluation report. Include the frozen configuration, a reproduction command, limitations, monitoring owner, action on review and a fresh evaluation plan.',
 quiz:[
 ['What is the frozen B cutoff?',['85','50','80'],1,'The trigger is separate from the page-level cutoff.'],
 ['What fires at the original 85% trigger?',['Human review','Automatic approval','Retraining on audit pages'],0,'Four of five falls short of 85%.'],
 ['What did the experiment reproduce?',['The complete training pipeline','The unseen population','The evaluation of fixed predictions'],2,'No training data or training algorithm was supplied.'],
 ['Which pages should the next audit sample?',['Only routed pages','Only misses','Both cleared and routed pages'],2,'Looking only at the queue conceals false negatives.']
 ]}
];

const audit=[95,78,71,50,32,82,61,40,18,5].map((v,i)=>['H'+(i+1),Number(i<5),null,v]);
function evaluate(rows,n,x){
 function count(col,threshold,subset=rows){
  const tp=[],fp=[],fn=[],tn=[];
  for(const row of subset){
   const [id,label]=row;
   (row[col]>=threshold?(label?tp:fp):(label?fn:tn)).push(id);
  }
  return {hits:tp.length,false_alarms:fp.length,misses:fn.length,correct_clearances:tn.length,
   missed_pages:fn.join(', ')||'none',queue:tp.length+fp.length,
   precision_pct:tp.length+fp.length?100*tp.length/(tp.length+fp.length):'undefined',
   recall_pct:100*tp.length/(tp.length+fn.length)};
 }
 if(n===1)return count(2,x);
 const b=count(3,50);
 if(n===4)return {version:'B v1',cutoff:50,...b,trigger_pct:x,review:b.recall_pct<x?'request review':'below-trigger rule did not fire'};
 if(n===2){
  const a=count(2,50),la=a.false_alarms+x*a.misses,lb=b.false_alarms+x*b.misses;
  return {loss_A:la,loss_B:lb,queue_A:a.queue,queue_B:b.queue,lower_loss:la===lb?'tie':la<lb?'A':'B'};
 }
 function projection(col){
  const group=c=>count(col,50,rows.filter(r=>r[0][0]===c)).recall_pct;
  return ((100-x)*group('P')+x*group('O'))/100;
 }
 return {ornate_share_pct:x,projected_recall_A_pct:projection(2),projected_recall_B_pct:projection(3)};
}
function model(n,x){return evaluate(n===4?audit:data,n,x)}
function experiment(n,x){
 return ['// AI203 · Frozen predictions. Save as .cjs and run with Node.',
 '// Each row holds page ID, actual label, A score and B score. Audit has only B.',
 'const rows = '+JSON.stringify(n===4?audit:data,null,1)+';',
 evaluate.toString(),'console.log(evaluate(rows,'+n+','+x+'));'].join('\n');
}
function download(name,body){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function make(m,index){
 const n=index+1,id='AI203-M'+n,labels=['Study the question','Work the case','Run the investigation','Check understanding'];
 const link=i=>'<a class="ee-link" href="#/lesson/AI203/'+id+'-L'+i+'">'+labels[i-1]+' →</a>';
 const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.question+'</p>'+link(1)+'</section>';
 const paragraphs=lines=>lines.map(l=>'<p>'+l+'</p>').join('');
 const evidence=n===4?['Audit · page, label and B score',...audit.map(r=>[r[0],r[1],r[3]].join(' · '))]:records;
 function layout(i){
  let body;
  if(i===1)body=paragraphs(m.notes)+'<a href="'+sources[index][1]+'">'+sources[index][0]+'</a>';
  if(i===2)body=paragraphs(evidence.concat(m.worked));
  if(i===3)body=paragraphs([...evidence,m.task])+
   '<form id="quality" class="ai-form"><label>'+m.input+' ('+m.lo+'–'+m.hi+') <input type="number" step="1" name="value" min="'+m.lo+'" max="'+m.hi+'" value="'+m.initial+'" required></label><p><label>Predict the result and explain why.<br><textarea name="prediction" maxlength="1600" required style="width:100%;box-sizing:border-box"></textarea></label></p><button>Calculate</button></form><p>Download the experiment. Inspect it in a text editor. In a terminal, run node followed by the saved .cjs filename. Compare the full precision output with the rounded figures here.</p>';
  if(i===4)body='<form id="quality" class="ai-form">'+m.quiz.map(([q,options],j)=>'<fieldset style="min-width:0"><legend>'+q+'</legend>'+options.map((v,k)=>'<label><input type="radio" name="q'+j+'" value="'+k+'" required> '+v+'</label><br>').join('')+'</fieldset>').join('')+'<button>Check answers</button></form>';
  return '<h1>'+m.title+' · '+labels[i-1]+'</h1><div class="read"><h2>'+m.question+'</h2>'+body+'<div id="quality-result" tabindex="-1" aria-live="polite"></div><h2>Independent work</h2><p>'+m.transfer+'</p></div>';
 }
 function after(i){return '<div class="ee-actions">'+(i>1?link(i-1):'')+(i<4?link(i+1):'')+'</div>'}
 function mount(){
  const f=document.getElementById('quality'),out=document.getElementById('quality-result');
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
lessons.forEach((m,i)=>root['AI203M'+(i+1)]=make(m,i));
})(window);
