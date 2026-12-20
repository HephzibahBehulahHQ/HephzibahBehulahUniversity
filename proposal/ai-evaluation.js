window.AIEvaluation=(()=>{
 const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/AI103/AI103-M4-L'+i+'">'+label+' →</a>';
 const start='<section class="read"><h2>Evaluation and leakage</h2><p>Can a perfect score hide a bad prediction? Investigate the library records, then take the morning shift at a bakery.</p>'+link(1,'Start module 4')+link(4,'Module assessment')+'</section>';
 const days=[[12,20],[8,16],[15,19],[11,20],[9,17],[16,20]];
 const outcome=x=>x?'Sold out':'Rolls left';
 const setting='<p>A baker makes 20 rolls each morning. By 08:00, the till has recorded every paid preorder. Count individual rolls, even when a customer orders several. These sales count towards the noon total. There are no cancellations or extra batches. Predict a sellout by noon if there are at least 12 preorders. The baseline always predicts rolls left.</p>';
 function worked(){
   return '<h1>Can the baker trust the score?</h1><div class="read">'+setting+
   '<h2>Freeze the rule before opening the records</h2><p>Use the 08:00 count as the input, or feature. The answer, called the label, is whether all 20 sold by noon. These four fictional days were set aside before scoring. Read each prediction, then open the day to see what happened.</p>'+
   [['Monday',14,20,'Correct sellout. The baseline missed it.'],['Tuesday',9,18,'Correct. Both rules expected leftovers.'],['Wednesday',12,19,'False alarm. Exactly 12 qualifies, yet one roll remains. The baseline was right.'],['Thursday',10,20,'Missed sellout. Both rules missed this busy morning.']].map(([day,n,sold,why])=>'<details class="ai-day"><summary>'+day+' · '+n+' preorders · '+outcome(n>=12)+'</summary><p>At noon, '+sold+' sold. '+why+'</p></details>').join('')+
   '<h2>Two right answers each</h2><p>The cutoff gets Monday and Tuesday right. The baseline gets Tuesday and Wednesday right. Each scores 2 ÷ 4 = 50%. The cutoff makes one false alarm and misses one sellout. The baseline avoids false alarms but misses both sellouts.</p><p>Checking whether noon sales equal 20 would give 4/4. It just reads the answer. Even a separate test week cannot repair a field that looks into the future.</p><h2>What would you do with a warning?</h2><p>If a warning brings in another worker, a false alarm costs staff time. A missed rush could leave customers waiting. Which mistake matters more depends on the decision. Report both counts with the score.</p></div>';
 }
 function choices(name,q,options){
   return '<fieldset><legend>'+q+'</legend>'+options.map((v,k)=>'<label><input required name="'+name+'" type="radio" value="'+k+'"> '+v+'</label>').join('')+'</fieldset>';
 }
 const shift='In the six-day lab, the fixed rule warned on two of three sellout mornings and one of three mornings with rolls left. Now suppose only 6 of 60 fictional mornings sell out. This fraction is the base rate. Assume the rule still flags two thirds of sellouts and one third of mornings with leftovers. These are assumptions for a calculation, not measured future results.';
 const task='Make a table with sellouts and leftovers as rows and warning or no warning as columns. Fill the row totals first. Include all four counts in your note and explain what you would check before changing the staffing rule.';
 const quiz=[
 ['At 08:00, which field can the prediction system use?',['A 07:55 order first uploaded at 08:15','Paid orders already visible at 08:00','Whether the last roll sold before noon'],1,'Both the event and the system’s access to it must come in time.'],
 ['There are 12 preorders and 19 sales by noon. What happened at a cutoff of 12?',['A missed sellout','A correct sellout','A false alarm'],2,'The cutoff includes 12, but a roll was left.'],
 ['A classmate uses whether the last roll sold by noon to score 100% on a later week. Why is that unreliable?',['The field reveals future information','Testing must use the training days','A perfect score is always wrong'],0,'The noon sellout flag is the very answer being predicted. Separating weeks cannot make future information available at 08:00.'],
 ['On ten other mornings, a cutoff rule gets seven calls right, raises two false alarms and misses one sellout. The baseline gets six right and misses four sellouts. Each false alarm costs 4 units, each miss costs 2 and correct calls cost zero. Which rule has lower total loss on these mornings?',['The cutoff rule because it makes one fewer mistake','The baseline because its four misses cost less than the cutoff rule’s errors','They tie because the cutoff rule prevents three misses'],1,'The cutoff rule scores 70% but costs 2 × 4 + 1 × 2 = 10 units. The baseline scores 60% and costs 4 × 2 = 8 units. The three avoided misses save 6 units, but the two false alarms cost 8. At 3 units per false alarm the rules would tie.'],
 ['The baker compares several cutoffs on those ten mornings and chooses the one with the lowest loss. How should the baker estimate its future cost?',['Report the lowest loss on those same ten mornings','Keep adjusting the cutoff on the final test period until it beats the baseline','Freeze the cutoff and costs, then compare both rules on the same later, untouched mornings'],2,'Using the outcomes to select a cutoff makes those ten mornings validation data. The lowest observed loss can be optimistic because a cutoff can benefit from chance. Compare loss per morning for the chosen rule and baseline on a later period set aside before selection. If you tune again on that period, reserve a new test period.'],
 ['What fraction of warnings would correctly predict a sellout in the 60-morning scenario?',['4/6 (66.7%)','4/60 (6.7%)','4/22 (18.2%)'],2,'Of 6 sellouts, 4 trigger warnings and 2 are missed. Of 54 mornings with leftovers, 18 trigger false alarms and 36 are correctly left unflagged. Precision counts true warnings among all warnings, so divide 4 by 4 + 18. Recall divides 4 by all 6 sellouts. Dividing by 60 gives the fraction of all mornings with a correct warning. Precision falls from 2/3 to 4/22 because sellouts are rarer.'],
 ['How often would each rule be right across the 60 mornings?',['Fixed rule 40/60, baseline 54/60','Fixed rule 4/22, baseline 54/60','Fixed rule 40/60, baseline 6/60'],0,'Accuracy counts both kinds of correct call. The fixed rule gets 4 + 36 = 40 right (66.7%), matching its earlier 4/6. Always predicting leftovers gets 54 right (90%) but misses every sellout. Each original rate came from just three mornings per outcome. Check both rates on fresh consecutive mornings and compare staffing costs with the cost of missed rushes before switching.']
 ];
 function layout(i){
   if(i===2)return worked();
   if(i===3)return '<h1>Make the call at eight</h1><div class="read">'+setting+'<p>Try six new fictional days. Use the fixed cutoff of 12 for each call. Once you reveal noon sales, compare your calls with the fixed rule. Any later changes are practice on known outcomes. Your first calls stay in this exercise until you leave or reload. Download a text record before leaving. Returning to these same days cannot make them unseen again.</p><form class="ai-form" id="calls">'+days.map(([n],j)=>choices('d'+j,'Day '+(j+1)+' · '+n+' preorders',['Rolls left','Sold out'])).join('')+'<button>Reveal noon sales</button></form><section id="noon" aria-live="polite"></section></div>';
   return '<h1>Module assessment · Evaluation and leakage</h1><div class="read">'+setting+'<p>This self-check carries no credit. Your answers stay on this page until you leave. Save a text file before leaving to review your work in a text editor.</p><form class="ai-form" id="ai-test">'+quiz.map(([q,options],j)=>(j===5?'<h2>What if sellouts become rare?</h2><p>'+shift+'</p><p>'+task+'</p>':'')+choices('q'+j,(j+1)+'. '+q,options)).join('')+'<label>Write a decision note. Name an available input, explain one field you excluded and describe how you would test a revised rule. Use the ten fictional mornings in question 4. Show both loss calculations, explain why the rankings differ and name one limitation. For the 60 mornings, include the four counts and your staffing check.<textarea maxlength="2400" rows="5" required></textarea></label><button>Check my reasoning</button></form><section id="ai-feedback" role="status"></section></div>';
 }
 function after(i){
   return '<div class="read">'+(i===1?'<h2>Rebuild the library prediction</h2><p>All four loans are due on day 10. Actual return days are 8, 12, 10 and 13. Only the second and fourth are late. Always predicting on time gets 2/4. Using the actual return day gets 4/4, but the librarian at checkout cannot see it.</p><p>Target leakage means the inputs give away information about the answer that the predictor would lack at decision time. Keep return dates for scoring later. At checkout, use only information already available then.</p>':link(i-1,'Previous lesson'))+link(i===4?1:i+1,['','Read the four-day case','Try six new days','Take the assessment','Revisit the film'][i])+'</div>';
 }
 function counts(predictions){
   let hits=0,correctLeft=0,falseAlarms=0,misses=0;
   days.forEach(([,sold],i)=>{
     if(predictions[i]){if(sold===20)hits++;else falseAlarms++}
     else if(sold===20)misses++;else correctLeft++;
   });
   return {hits,correctLeft,falseAlarms,misses};
 }
 function metrics(predictions){
   const {hits,correctLeft,falseAlarms,misses}=counts(predictions);
   const correct=hits+correctLeft;
   return correct+'/6 ('+Number((correct*100/6).toFixed(1))+'%) · Correct sellouts '+hits+' · Correct leftovers '+correctLeft+' · False alarms '+falseAlarms+' · Misses '+misses;
 }
 function lossFeedback(cutoff,weight){
   const loss=limit=>{
     const {falseAlarms,misses}=counts(days.map(([n])=>n>=limit));
     return {falseAlarms,misses,total:falseAlarms*weight+misses};
   };
   const fixed=loss(12),explored=loss(cutoff);
   const baseline=counts(days.map(()=>false)).misses;
   const formula=r=>r.falseAlarms+' × '+weight+' + '+r.misses+' × 1 = '+r.total;
   const verdict=fixed.total===baseline?'The two rules tie on cost.':
     fixed.total<baseline?'The fixed rule costs less.':'The baseline costs less despite lower accuracy.';
   return 'False alarm weight '+weight+' · One missed sellout costs 1 unit. '+
     'Fixed rule · '+formula(fixed)+'. Baseline · 0 × '+weight+' + '+baseline+' × 1 = '+baseline+'. '+verdict+
     ' Explored cutoff '+cutoff+' · '+formula(explored)+'.';
 }
 function costPanel(){
   return '<h3>Can a more accurate rule cost more?</h3>'+
     '<p>A warning brings in an extra worker. Assume a missed rush costs one unit and correct decisions have zero cost. These fictional weights let us compare decisions. We have no measured staffing costs.</p>'+
     '<p>Total loss over six days = false alarms × cost per false alarm + misses × cost per miss. Predict when the fixed rule and baseline will tie, then change the weight.</p>'+
     '<div class="ai-form"><fieldset><legend>Cost of one false alarm</legend>'+
     [1,2,3].map(n=>'<label><input type="radio" name="ai-loss" value="'+n+'" '+(n===1?'checked':'')+'> '+n+(n===1?' unit':' units')+'</label>').join('')+
     '</fieldset></div><p id="ai-loss-feedback" role="status"></p>'+
     '<details class="ai-day"><summary>Explain the break-even point</summary>'+
     '<p>Compared with the baseline, the fixed rule prevents two misses but adds one false alarm. The two avoided misses are worth two units together. At two units per false alarm the rules tie. Above two, the baseline costs less even though its accuracy stays at 50%.</p>'+
     '<p>These are observed costs on six days. Choosing the cutoff after seeing the outcomes turns those days into validation data. Set the cost assumptions from the decision, freeze the selected rule and compare both rules on a later untouched period.</p></details>';
 }
 function download(name,content){
   const a=document.createElement('a');a.download='AI103-M4-'+name+'.txt';
   a.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }
 function mount(){
   const calls=document.querySelector('#calls'),test=document.querySelector('#ai-test');
   if(calls){
     const result=document.querySelector('#noon');
     let firstCalls,attempts=0;
     calls.oninput=()=>result.replaceChildren();
     calls.onsubmit=e=>{
       e.preventDefault();
       const mine=days.map((_,j)=>calls.elements['d'+j].value==='1');
       if(!firstCalls)firstCalls=mine.slice();
       const retry=++attempts>1;
       const changed=mine.flatMap((call,i)=>call!==firstCalls[i]?[i+1]:[]);
       const original='<h3>First calls on this page · 08:00</h3><p>'+firstCalls.map((call,i)=>'Day '+(i+1)+' · '+outcome(call)).join(' / ')+'</p><p>'+metrics(firstCalls)+'</p>';
       const comparison=retry?'<h3>Practice after reveal · Attempt '+attempts+'</h3><p>'+metrics(mine)+'</p><p>Days changed since the first calls — '+(changed.join(', ')||'none')+'. You have already seen the noon totals. Even a perfect retry cannot establish how well you predict new days.</p>':'';
       result.innerHTML='<h2 tabindex="-1">The noon receipts</h2>'+original+comparison+
       '<p>At checkout the librarian cannot use actual return dates. At 08:00 the baker cannot use noon totals. Keep both outcomes for scoring. The first calls here describe this page visit only, even if you have practised these days before.</p><h3>Current calls by day</h3>'+days.map(([n,total],j)=>'<div class="ai-day"><strong>Day '+(j+1)+' · '+n+' preorders · '+total+' sold</strong><p>You predicted '+outcome(mine[j]).toLowerCase()+'. '+(mine[j]===(total===20)?'Correct.':mine[j]?'False alarm.':'Missed sellout.')+(mine[j]!==(n>=12)?' Check the cutoff. The rule predicts '+outcome(n>=12).toLowerCase()+'.':'')+'</p></div>').join('')+
       '<h3>Fixed rule · 12 or more</h3><p>'+metrics(days.map(([n])=>n>=12))+'</p><h3>Baseline · always rolls left</h3><p>'+metrics(days.map(()=>false))+'</p><h2>Change one assumption</h2><p>Which day changes if the cutoff rises to 13? Try it. Once you use these outcomes to choose a cutoff, reserve new days for the final test.</p><label>Explore a preorder cutoff after reveal <select>'+Array.from({length:21},(_,n)=>'<option '+(n===12?'selected':'')+'>'+n+'</option>').join('')+'</select></label><p id="explore" role="status"></p>'+costPanel()+'<button>Download practice record</button>';
       const field=result.querySelector('select');
       const updateLoss=()=>{
         const weight=Number(result.querySelector('input[name="ai-loss"]:checked').value);
         result.querySelector('#ai-loss-feedback').textContent=lossFeedback(Number(field.value),weight);
       };
       result.querySelectorAll('input[name="ai-loss"]').forEach(radio=>radio.onchange=updateLoss);
       field.onchange=()=>{
         const k=Number(field.value),changed=days.flatMap(([n],j)=>(n>=k)!==(n>=12)?[j+1]:[]);
         result.querySelector('#explore').textContent='Exploration after reveal · Cutoff '+k+' · '+metrics(days.map(([n])=>n>=k))+'. Days changed from 12 — '+(changed.join(', ')||'none')+'.';
         updateLoss();
       };
       field.onchange();result.querySelector('h2').focus();
       result.querySelector('button').onclick=()=>download('practice','AI103 · Six-day practice · Sell 20 rolls by noon\n'+[...result.querySelectorAll('h2,h3,strong,p')].map(el=>el.textContent).join('\n'));
     };
   }
   if(test){
     const note=test.querySelector('textarea'),feedback=document.querySelector('#ai-feedback');
     test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
     test.onsubmit=e=>{
       e.preventDefault();
       if(!note.value.trim()){note.setCustomValidity('Add your decision note.');note.reportValidity();return}
       let score=0;
       const record=quiz.map(([q,opts,key,why],j)=>{
         const k=Number(test.elements['q'+j].value),ok=k===key;
         score+=Number(ok);
         return q+' Your answer — '+opts[k]+'. '+(ok?'Correct. ':'Review. Correct answer — '+opts[key]+'. ')+why;
       });
       feedback.innerHTML='<h2 tabindex="-1">'+score+'/'+quiz.length+' · Self-check</h2><ol>'+record.map(r=>'<li>'+r+'</li>').join('')+'</ol><p>Only the choices are scored. Check your note for the ten-day source, decision time, excluded input, both losses, a fresh test period and a limitation. Compare your four counts and staffing check with answers 6 and 7. Edit any answer to try again.</p><button>Download my answers</button>';
       feedback.querySelector('h2').focus();
       feedback.querySelector('button').onclick=()=>download('answers',['Hephzibah Behulah University · AI103 · Module 4 · Self-check '+score+'/'+quiz.length+' · No credit',...record.slice(0,5),shift,task,...record.slice(5),'Unscored decision note',note.value].join('\n\n'));
     };
   }
 }
 return {start,layout,after,mount};
})();
