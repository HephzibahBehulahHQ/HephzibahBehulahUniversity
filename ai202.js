// AI202. The records describe an invented archive. No live document processing.
(function(root){
'use strict';
const data=[
 ['A','plain',68,80],['A','dense',8,20],
 ['B','plain',18,20],['B','dense',40,80]
];
const records=data.map(([engine,kind,ok,n])=>engine+' · '+kind+' pages · '+ok+' correct of '+n);
const sources=[
 ['Penn State · Collecting data','https://online.stat.psu.edu/stat200/Lesson01'],
 ['NIST · Wilson confidence limits','https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm'],
 ['Penn State · Comparative studies','https://online.stat.psu.edu/stat100/Lesson02'],
 ['SQLite · Common table expressions','https://www.sqlite.org/lang_with.html']
];
const lessons=[
 {
  title:'Sampling and bias',question:'Which pages get a chance to fail?',
  notes:[
   'North Pier Archive needs the share of pages whose catalogue code a reader extracts exactly. A missing character counts as an error. Fix the unit at one page, the success rule at an exact match and the target at next month’s intake. Changing the unit to characters would answer a different question.',
   'A sampling frame lists the pages eligible for selection. A log that starts only after successful recognition omits the failures we need most. Assign a page identifier at intake and retain a row even if the engine returns nothing. Audit a random selection within each layout against independently transcribed codes.',
   'A stratified estimate combines rates using the proportions of the target layouts. Write w for the plain fraction. The estimate is w times the plain rate plus (1 − w) times the dense rate. This can correct a known difference in mix. It cannot repair missing difficult pages within a layout or a change in image quality.',
   'A page from a multi-page volume may resemble its neighbours. Record a volume identifier when sampling, so the analyst can account for dependence. An enlarged sample drawn from the same few volumes may add less information than new volumes.'
  ],
  worked:[
   'Engine A handled 80 plain pages and 20 dense pages. Its logged success rate is (68 + 8) / 100 = 76%. A researcher who only checks plain pages gets 85%. Both figures describe observed records, but neither establishes the rate on a future intake.',
   'An intake forecast calls for 60% plain and 40% dense pages. Transport the two measured rates, 68/80 = 85% and 8/20 = 40%. The weighted estimate is 0.60 × 0.85 + 0.40 × 0.40 = 0.67. That is nine percentage points below the log.',
   'A useful audit compares the intake roster with the recognition log. If a batch of faint dense pages is missing, flag the gap. Weighting the remaining dense pages at 40% does not recreate the missing observations.'
  ],
  input:'Plain pages per 100 in the target intake',lo:0,hi:100,initial:60,
  task:'Estimate A’s success rate at 60 and 80 plain pages per hundred. Identify the condition under which the logged and projected rates coincide.',
  transfer:'Draft a sampling plan for a second archive. Define the roster, unit, independent reference, missing-result rule and one possible source of selection bias.',
  quiz:[
   ['A page produces no output. Which denominator rule fits this investigation?',['Keep it and count a failure','Delete it','Count only returned characters'],0,'Every eligible page enters the denominator.'],
   ['What does A achieve on dense pages?',['8%','40%','76%'],1,'Divide the eight successes by twenty dense pages.'],
   ['A 50% plain intake gives which A estimate?',['76%','85%','62.5%'],2,'Average 85% and 40% with equal weight.'],
   ['What survives reweighting?',['All differences vanish','Bias from missing faint pages within a layout','The target must equal the log'],1,'The method relies on representative measurements within each layout.']
  ]
 },
 {
  title:'Uncertainty and intervals',question:'Would more independent pages change the conclusion?',
  notes:[
   'Use a separate audit of randomly sampled pages for this module. Each page either matches its reference code or fails. Model the indicators as independent Bernoulli trials with the same success probability. Repeated pages, several pages from one volume, or selection after seeing outputs can invalidate that model.',
   'A confidence procedure is a rule for generating intervals from samples. Under the assumed model, a nominal 95% procedure aims to cover the fixed underlying rate in about 95% of repeated samples. It does not say that 95% of pages have rates inside a particular interval.',
   'The Wilson score interval inverts a test of possible success probabilities. Let p be successes divided by sample size n and set z = 1.96. Compute d = 1 + z²/n. The centre is (p + z²/(2n))/d. The half-width is z × √(p(1 − p)/n + z²/(4n²))/d. Subtract and add that half-width.',
   'This interval avoids a zero width when all sampled pages match. Its coverage is still approximate. A narrow interval says little about a faulty reference transcription or a missing part of the intake.'
  ],
  worked:[
   'A new random audit finds 19 matches among 25 pages. The point estimate is 0.76. With z² = 3.8416, d is about 1.154 and the Wilson centre is about 0.725. The endpoints are roughly 56.6% and 88.5%.',
   'Imagine an independent sample with the same observed fraction, 76 of 100. The interval narrows to roughly 66.8% through 83.3%. These are separate design scenarios. Copying each original observation four times would fabricate precision.',
   'Suppose an editor wants evidence above 70%. Both intervals include rates below that threshold. Report the uncertainty even when the point estimate looks encouraging.'
  ],
  input:'Independent batches of 25, each modelled with 19 matches',lo:1,hi:40,initial:1,
  task:'Compare 1, 4 and 16 batches as hypothetical independent samples. Find the first batch count at which the lower limit exceeds 70%. Check the unrounded lower limit.',
  transfer:'Explain why repeating one scanned volume forty times would invalidate the exercise. Suggest a different sampling unit and a reason to use it.',
  quiz:[
   ['Which change supports a larger effective sample?',['Duplicate the file','Rescore only successes','Draw new independent pages'],2,'Additional independent observations supply new information.'],
   ['Why does the Wilson centre differ from the observed fraction?',['The score calculation includes z² and n','The records changed','The result was rounded before analysis'],0,'The adjustment is larger in a smaller sample.'],
   ['What happens to systematic reference errors as sample size grows?',['They must cancel','They may persist','Wilson removes them'],1,'Sampling uncertainty does not describe systematic miscoding.'],
   ['At 19 of 25, is a 70% rate inside the interval?',['No, because 76 exceeds 70','No, because 70 is below the centre','Yes, it lies between the limits'],2,'The interval spans about 56.6% to 88.5%.']
  ]
 },
 {
  title:'Association and confounding',question:'Can the overall winner lose in both layouts?',
  notes:[
   'Return to the engine logs. A dispatcher routed more complex pages to B. Layout precedes engine selection and is associated with extraction difficulty. A comparison of the two totals therefore mixes performance with case allocation.',
   'Compute the success rate separately for each engine within each layout. Compare B minus A in percentage points. Then choose one common target mix and apply it to both engines. Changing weights between engines would reintroduce the allocation difference.',
   'A reversal between the pooled and within-layout associations is often called Simpson’s paradox. The sign of a crude difference can change because each total gives different influence to its component rates.',
   'Standardisation makes the mix explicit. A causal interpretation would need stronger assumptions, including comparability within layouts and support for each engine in the relevant groups. Faint ink or scanner quality might still affect the comparison. A paired test could run both engines on the same held-out pages against blinded reference codes.'
  ],
  worked:[
   'A succeeds on 76 of 100 pages and B on 58 of 100. The crude gap B minus A is −18 percentage points. A receives four times as many plain pages as B.',
   'On plain pages B scores 18/20 = 90% against A’s 85%. On dense pages B scores 40/80 = 50% against A’s 40%. The two differences are +5 and +10 points.',
   'With equal weights, B reaches 70% and A reaches 62.5%. The adjusted difference is +7.5 points. More generally the gap is 10 − 5w points, with w between zero and one. No shared mixture of these two measured strata makes A the leader.'
  ],
  input:'Plain pages per 100 for both engines',lo:0,hi:100,initial:50,
  task:'Try 0, 50 and 100. Compare the crude order with each adjusted order. Prove the bound on the gap and name an omitted variable that could still affect the result.',
  transfer:'Design a blinded paired comparison. Explain how to keep a page from contributing to both prompt tuning and the final evaluation.',
  quiz:[
   ['What is the crude B minus A gap?',['−18 percentage points','+18 percentage points','+7.5 percentage points'],0,'58 minus 76 gives −18.'],
   ['At 80% plain, how far ahead is B after adjustment?',['18 points','6 points','10 points'],1,'0.8 × 5 + 0.2 × 10 gives 6.'],
   ['Which variable is known to affect allocation in this example?',['Outcome after processing','A random coin flip','Page layout'],2,'The dispatcher used layout when assigning an engine.'],
   ['Which design compares identical material?',['Run both engines on every held-out page','Let A choose easier pages','Use a different year for each engine'],0,'A matched comparison removes differences in the pages presented.']
  ]
 },
 {
  title:'Communicating results',question:'What can the archive responsibly promise?',
  notes:[
   'Separate a descriptive result from a forecast and from a decision. A log reports past performance. A projection transports rates under assumptions. A decision adds a threshold chosen by the archive. One cannot silently substitute for another.',
   'For the planning exercise assume the incoming mix is 70% plain. A fictional editor uses a minimum projected exact-match rate to decide which engines merit a follow-up trial. A rate equal to the threshold qualifies. These projections carry sampling uncertainty and do not authorise unattended processing.',
   'A reproducible report names the data version, row unit, numerator, denominator, query, parameter and rule. Include a sensitivity check that could change the decision. State who should investigate exceptions and what evidence would prompt a revision.',
   'Write for two audiences. Give the editor one sentence on the decision and one on its main limitation. Give the analyst a query with all rows and a check value. Do not attach the interval from the separate random audit to these weighted projections.'
  ],
  worked:[
   'At 70% plain pages, A projects to 71.5% and B to 78%. With a minimum of 75%, B alone meets the screening rule. Neither projection proves a long-run guarantee.',
   'Raise the minimum to 79% while holding the data fixed. Neither engine qualifies. The measured evidence did not change. The editor changed the decision rule.',
   'One defensible headline is “B qualifies for a paired trial if seven in ten pages are plain and the minimum is 75%.” The analyst’s note should add the 6.5-point gap, the small plain sample for B and the risk that the next intake differs.'
  ],
  input:'Minimum projected match rate in percent',lo:0,hi:100,initial:75,
  task:'Run the screen at 71%, 75%, 78% and 79%. Export a second query. Write a recommendation that changes when the threshold changes and one limitation that does not.',
  transfer:'Prepare a one-page report with a plain-language decision, two queries, a sensitivity table, one objection and a plan for obtaining independent evidence.',
  quiz:[
   ['Which engines qualify at exactly 78%?',['Both','B only','Neither'],1,'Equality qualifies B and A is below the threshold.'],
   ['Which result belongs in the projection note?',['Guaranteed future accuracy','An interval from a separate sample','The assumed 70% plain mix'],2,'The projected rates depend on that mix.'],
   ['Which file lets an analyst reproduce the screen?',['The self-contained query with its threshold','An unlabelled chart','A screenshot of the headline'],0,'The query includes the four counts, rule and parameter.'],
   ['What should a higher threshold change?',['The historical counts','The qualification decision where applicable','The observed layout rates'],1,'The rule changes while measurements stay fixed.']
  ]
 }
];

function model(n,x){
 if(n===2){
  const k=25*x,p=.76,z=1.96,d=1+z*z/k,c=(p+z*z/(2*k))/d,h=z*Math.sqrt(p*(1-p)/k+z*z/(4*k*k))/d;
  return {pages:k,lower_pct:100*(c-h),upper_pct:100*(c+h),above_70:c-h>.7?'yes':'no'};
 }
 const mix=n===4?70:x,a=(4000+45*mix)/100,b=(5000+40*mix)/100;
 if(n===1)return {plain_pct:x,logged_a:76,projected_a:a};
 if(n===3)return {plain_pct:x,projected_a:a,projected_b:b,raw_gap:-18,adjusted_gap:b-a};
 return {threshold:x,projected_a:a,projected_b:b,trial_a:a>=x?'yes':'no',trial_b:b>=x?'yes':'no'};
}
function sql(n,x){
 if(n===2)return [
 '-- Independent audit scenario. SQLite with math functions.',
 'WITH audit AS (SELECT '+x+' * 25 AS pages, 19.0/25 AS p, 1.96 AS z),',
 'bounds AS (SELECT pages, (p+z*z/(2*pages))/(1+z*z/pages) AS c,',
 ' z*sqrt(p*(1-p)/pages+z*z/(4*pages*pages))/(1+z*z/pages) AS h FROM audit)',
 "SELECT pages,100*(c-h) AS lower_pct,100*(c+h) AS upper_pct,CASE WHEN c-h>0.70 THEN 'yes' ELSE 'no' END AS above_70 FROM bounds;"
 ].join('\n');
 return [
 '-- Fictional archive. Rates in percent. Gaps in percentage points.',
 'WITH counts(engine,kind,ok,n) AS (VALUES',
 data.map(([e,k,o,t])=>" ('"+e+"','"+k+"',"+o+","+t+")").join(',\n')+'),',
 'target(w) AS (VALUES ('+(n===4?70:x)+')),',
 'rates AS (SELECT engine,100.0*sum(ok)/sum(n) AS logged,',
 " sum((CASE WHEN kind='plain' THEN w ELSE 100-w END)*1.0*ok/n) AS projected",
 ' FROM counts CROSS JOIN target GROUP BY engine),',
 "pair AS (SELECT a.logged AS la,b.logged AS lb,a.projected AS pa,b.projected AS pb FROM rates a CROSS JOIN rates b WHERE a.engine='A' AND b.engine='B')",
 n===1?'SELECT '+x+' AS plain_pct,la AS logged_a,pa AS projected_a FROM pair;':
 n===3?'SELECT '+x+' AS plain_pct,pa AS projected_a,pb AS projected_b,lb-la AS raw_gap,pb-pa AS adjusted_gap FROM pair;':
 'SELECT '+x+' AS threshold,pa AS projected_a,pb AS projected_b,'+
 " CASE WHEN pa>="+x+" THEN 'yes' ELSE 'no' END AS trial_a, CASE WHEN pb>="+x+" THEN 'yes' ELSE 'no' END AS trial_b FROM pair;"
 ].join('\n');
}
function download(name,body){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function make(m,index){
 const n=index+1,id='AI202-M'+n,labels=['Study the question','Work the case','Run the investigation','Check understanding'];
 const link=i=>'<a class="ee-link" href="#/lesson/AI202/'+id+'-L'+i+'">'+labels[i-1]+' →</a>';
 const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.question+'</p>'+link(1)+'</section>';
 const paragraphs=lines=>lines.map(l=>'<p>'+l+'</p>').join('');
 const evidence=n===2?['Independent audit scenario · 19 exact matches per 25 pages.']:records;
 function layout(i){
  let body;
  if(i===1)body=paragraphs(m.notes)+'<a href="'+sources[index][1]+'">'+sources[index][0]+'</a>';
  if(i===2)body=paragraphs(evidence.concat(m.worked));
  if(i===3)body=paragraphs([...evidence,m.task])+
   '<form id="archive" class="ai-form"><label>'+m.input+' ('+m.lo+'–'+m.hi+') <input type="number" step="1" name="value" min="'+m.lo+'" max="'+m.hi+'" value="'+m.initial+'" required></label><p><label>Predict the result and explain why.<br><textarea name="prediction" maxlength="1600" required style="width:100%;box-sizing:border-box"></textarea></label></p><button>Calculate</button></form><p>Download the query after calculating. Run it in SQLite, with maths functions enabled for the interval. Compare each column with your prediction. Rates are percentages and gaps are percentage points.</p>';
  if(i===4)body='<form id="archive" class="ai-form">'+m.quiz.map(([q,options],j)=>'<fieldset style="min-width:0"><legend>'+q+'</legend>'+options.map((v,k)=>'<label><input type="radio" name="q'+j+'" value="'+k+'" required> '+v+'</label><br>').join('')+'</fieldset>').join('')+'<button>Check answers</button></form>';
  return '<h1>'+m.title+' · '+labels[i-1]+'</h1><div class="read"><h2>'+m.question+'</h2>'+body+'<div id="archive-result" tabindex="-1" aria-live="polite"></div><h2>Independent work</h2><p>'+m.transfer+'</p></div>';
 }
 function after(i){return '<div class="ee-actions">'+(i>1?link(i-1):'')+(i<4?link(i+1):'')+'</div>'}
 function mount(){
  const f=document.getElementById('archive'),out=document.getElementById('archive-result');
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
    const query=sql(n,x);
    lines.push(m.input+' = '+x,note);
    for(const [key,v] of Object.entries(model(n,x))){
     const s=key.replaceAll('_',' ')+' = '+(typeof v==='number'?Number(v.toFixed(5)):v);
     add('p',s);lines.push(s);
    }
    const pre=add('pre',query);pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';
    button('Download SQL',()=>download(id+'-'+x+'.sql',query));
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
 return {start,layout,after,mount,query:x=>sql(n,x),model:x=>model(n,x)};
}
lessons.forEach((m,i)=>root['AI202M'+(i+1)]=make(m,i));
})(window);
