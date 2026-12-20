window.TradingFees=(()=>{
 const link=(i,label)=>'<a class="ee-link till-link" href="#/lesson/TR102/TR102-M3-L'+i+'">'+label+' →</a>';
 const start='<section class="read"><h2>Fees and liquidity</h2><p>Follow Ari’s bakery from the first invoice to payday. Watch the film, trace the cash, try your own figures and check your reasoning.</p>'+link(1,'Start module 3')+link(4,'Module assessment')+'</section>';
 const money=n=>(n<0?'−':'')+'€'+(Math.abs(n)/100).toFixed(2);
 function ledger(open,order,bill,income,late){
   return [1,2].flatMap(count=>['Blue','Green'].map(plan=>{
     const portion=order*100/count, fee=plan==='Blue'?200:portion/50;
     const a=open*100-portion-fee,b=a-bill*100,last=count===2?portion+fee:0;
     const receipt=income*100, first=b+(late?-last:receipt),end=b+receipt-last;
     const low=Math.min(a,b,first,end),minimum=open*100-low;
     const timeline=count===1?'Receipt brings cash to '+money(end):
       late?'After payment '+money(first)+', then receipt '+money(end):
       'After receipt '+money(first)+', then payment '+money(end);
     return {name:plan+(count===1?' once':' split'),fee:fee*count,a,b,end,low,timeline,minimum};
   }));
 }
 function report(values,late){
   const rows=ledger(...values,late), viable=rows.filter(r=>r.low>=0),best=Math.max(...viable.map(r=>r.end));
   const summary=viable.length?'Highest closing cash among workable plans — '+viable.filter(r=>r.end===best).map(r=>r.name).join(' and ')+' ('+money(best)+').':'No plan covers every payment on time.';
   return '<div class="till-grid">'+rows.map(r=>'<section><h3>'+r.name+'</h3><dl>'+['Total fees','Day 1','Day 2','Day 3 close','Lowest balance'].map((label,i)=>'<dt>'+label+'</dt><dd>'+money([r.fee,r.a,r.b,r.end,r.low][i])+'</dd>').join('')+'</dl><strong>'+(r.low<0?'Short by '+money(-r.low):'Covered')+'</strong><p>Day 3 · '+r.timeline+'.</p><p>Minimum opening cash <b>'+money(r.minimum)+'</b></p></section>').join('')+'</div><p>'+summary+'</p>';
 }
 const story='<p>Ari starts with €184. A flour order costs €180. Pay it all on day 1 or pay half on day 1 and half on day 3. On day 2 a €50 bill must be paid. A customer pays Ari €60 on day 3 before the second instalment.</p>';
 const rules='<p>Blue adds €2 per payment. Green adds 2% of each instalment. Only the flour order attracts fees. These fictional offers have no other charges. No borrowing is available. Negative figures show projected shortfalls. A later receipt cannot fix a missed deadline.</p>';
 const transfer='<p>New case for your written answer only. A second bakery opens with €130, splits a €120 order with Green, pays a €30 bill on day 2 and receives €40 after the second payment on day 3. Use the same fee rules. Find the lowest balance, closing balance and exact minimum opening cash. What changes if the receipt comes first? Explain why.</p>';
 const model='Each payment is €60 + €1.20. Cash drops to €68.80, then €38.80. Paying before collection takes it to −€22.40, then €17.60. Opening with €152.40 would cover every deadline. Collecting first gives €78.80 before payment and €17.60 afterwards. The low is then €17.60, so €112.40 would suffice at opening. Timing changes the low even though the same amounts move.';
 const quiz=[
 ['What does Blue charge for two €90 payments?',['€2','€4','€3.60'],1,'Two payments incur two €2 charges.'],
 ['What happens on day 2 if Ari pays Blue in full on day 1?',['€48 short','€2 left','€12 left'],0,'€184 − €182 − €50 = −€48. The €60 has yet to arrive.'],
 ['Which plan meets every deadline and closes with the most cash?',['Blue once','Blue split','Green split'],2,'Green split has €42.20 on day 2 and closes with €10.40. Blue split closes with €10. Both single payments fail on day 2.'],
 ['If the receipt comes after the last instalment, how much is missing just before it arrives with Green split?',['Nothing','€49.60','€50'],1,'The second payment costs €91.80 against €42.20 in hand. A positive final balance hides this gap.']
 ];
 function layout(i){
   if(i===2)return '<h1>The cheapest fee can miss payday</h1><div class="read">'+story+rules+'<h2>Trace Green in two payments</h2><p>Each €90 payment costs an extra €1.80. After the first payment Ari has €92.20. After the bill, €42.20 remains. Day 3 brings the till to €102.20 before €91.80 goes out. That leaves €10.40.</p>'+report([184,180,50,60],false)+'<p>Blue once saves €1.60 in fees compared with Green split. But only €2 remains for a €50 bill. Liquidity asks whether cash is available when it is needed.</p><h2>Work backwards from the tightest moment</h2><p>Write the balance after each event, including both events on day 3. Changing opening cash moves every balance by the same amount. Subtract the lowest balance from opening cash to find the minimum that keeps every balance at or above zero. For Green split that is €184 − €10.40 = €173.60. If collection comes last, the low becomes −€49.60. The minimum rises to €184 + €49.60 = €233.60. In the whole-euro till, round this up to €234.</p></div>';
   if(i===3)return '<h1>Run the bakery till</h1><div class="read"><p>Predict what happens if the receipt comes late. Then move it back and find the smallest opening balance that makes Blue once possible. Keep the order, bill and receipt fixed for this challenge.</p>'+rules+'<form id="till"><p>Enter whole euros from 0 to 10,000. The order must be at least €1. Compare one payment today with two equal payments on days 1 and 3.</p>'+['Opening cash','Flour order','Day 2 bill','Day 3 receipt'].map((label,j)=>'<label>'+label+' (€) <input required type="number" step="1" min="'+(j===1?1:0)+'" max="10000" value="'+[184,180,50,60][j]+'"></label>').join('')+'<label><input type="checkbox"> Receipt arrives after the second payment</label><button type="reset">Restore original case</button></form><div id="balances" aria-live="polite"></div><details><summary>Check your prediction</summary><p>With the late receipt even Green split needs another €49.60 at the deadline. With the original timing, Blue once needs €180 + €2 + €50 = €232 at opening. Exactly zero on day 2 still meets the bill.</p></details></div>';
   return '<h1>Module assessment · Fees and liquidity</h1><div class="read"><p>Use the original case for questions 1–4. This self-check awards no credit. Use fictional details only. Attempts last on this page. Download each attempt before editing or leaving and reopen the text file on your device.</p>'+story+rules+'<form id="fee-test">'+quiz.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((v,k)=>'<label><input required type="radio" name="q'+j+'" value="'+k+'"> '+v+'</label>').join('')+'</fieldset>').join('')+'<h2>Test the rule at a second bakery</h2>'+transfer+'<label>Show both payment sequences and opening thresholds. Name the lesson or source you used.<textarea required maxlength="2000" rows="5"></textarea></label><button>Check answers</button></form><section id="score" role="status"></section></div>';
 }
 const challenge=`<section class="read" aria-labelledby="fee-threshold-title">
   <h2 id="fee-threshold-title">Can unequal invoices change the break-even point?</h2>
   <p>Optional, ungraded practice after the film. A supplier sets three payments of €60, €90 and €150. The amounts exclude fees. Assume sufficient cash and compare fees alone. The film’s fictional Blue charges €2 per payment. Green charges 2% of each amount. Ignore minimum fees and rounding adjustments.</p>
   <p>First the bakery must choose one plan for the whole order. Let n be the number of payments and T their total in euros. Blue charges 2 × n euros. Green charges 0.02 × T because the same rate applies to every payment. Set the two fees equal. Does the size of each payment matter if n and T stay fixed?</p>
   <form class="ai-form" id="fee-threshold" novalidate>
     <label>1. With three payments, what order total makes the two plans tie? (€)
       <input name="tie" type="text" inputmode="decimal" maxlength="12" autocomplete="off"></label>
     <fieldset><legend>2. Suppose the supplier instead requires four payments of €75. Which single plan costs less?</legend>
       <label><input type="radio" name="plan" value="blue"> Blue</label>
       <label><input type="radio" name="plan" value="green"> Green</label>
       <label><input type="radio" name="plan" value="tie"> They tie</label>
     </fieldset>
     <p>Return to €60, €90 and €150. Now the bakery may choose a different plan for each invoice. Write both fees beside each invoice and take the smaller one on each line.</p>
     <label>3. What is the lowest total fee before any extra charge? (€)
       <input name="mixed" type="text" inputmode="decimal" maxlength="12" autocomplete="off"></label>
     <label>4. A single extra charge applies only when both plans are used. How large must it be to erase the saving exactly? (€)
       <input name="premium" type="text" inputmode="decimal" maxlength="12" autocomplete="off"></label>
     <button>Check the invoice comparison</button>
     <p role="status" id="fee-explanation"></p>
   </form>
 </section>`;
 function mountThreshold(form){
   const {tie,plan,mixed,premium}=form.elements;
   const feedback=form.querySelector('#fee-explanation');
   function cents(input){
     const raw=input.value.trim().replace(',','.');
     if(!/^\d{1,7}(?:\.\d{1,2})?$/.test(raw))return null;
     const [euros,fraction='']=raw.split('.');
     return Number(euros)*100+Number(fraction.padEnd(2,'0'));
   }
   function retry(input,why){
     feedback.textContent=why+' Change your answer and try again.';
     input.focus();
   }
   form.oninput=()=>{feedback.textContent=''};
   form.onsubmit=event=>{
     event.preventDefault();
     const amounts=[6000,9000,15000]; // cents, all divisible by 50
     const blue=200*amounts.length;
     const minimum=amounts.reduce((sum,c)=>sum+Math.min(200,c/50),0);
     const format='Enter euros as a number with up to two decimal places.';
     if(cents(tie)===null)return retry(tie,format);
     if(cents(tie)!==blue*50)return retry(tie,'€100 is the tie for one payment. Count all three €2 charges, then divide that fee by 0.02 to find the order total.');
     if(plan.value!=='green')return retry(form.querySelector('[name="plan"]'),'The purchase still totals €300. Compare four €2 charges with 2% of €300.');
     if(cents(mixed)===null)return retry(mixed,format);
     if(cents(mixed)!==minimum)return retry(mixed,'Apply the €100 threshold to each invoice separately. Which two amounts fall below it?');
     if(cents(premium)===null)return retry(premium,format);
     if(cents(premium)!==blue-minimum)return retry(premium,'Subtract the mixed fee from the best single-plan fee. The extra charge applies once to the order.');
     feedback.textContent='For one plan across n payments, 0.02 × T = 2 × n gives T = €100 × n. Green costs less below that total and Blue above it. Three payments tie at €300 with €6 each. Four payments move the tie to €400, so on €300 Green costs €6 against Blue’s €8. With separate choices, Green on €60 and €90 and Blue on €150 cost €1.20 + €1.80 + €2 = €5. A €1 charge brings that to €6. Redistribution can change the mixed fee even with the same total and count. Three €100 payments would leave no saving. Next check whether the bakery can meet each deadline.';
   };
 }
 function after(i){
   return (i===1?challenge:'')+'<div class="read">'+(i===1?'<h2>When is the money available?</h2><p>One €180 payment costs €2 with Blue and €3.60 with Green. Two €90 payments double Blue’s fee while Green still costs €3.60. Ari opens with €184. A €50 bill comes due on day 2. A €60 receipt arrives on day 3 before any second flour payment. Compare paying once today with paying half today and half on day 3. Sketch three days in your notebook. Record receipts and payments in order and circle the lowest balance.</p>':'')+(i>1?link(i-1,'Previous lesson'):'')+(i<4?link(i+1,['','Work through the case','Try the till','Take the assessment'][i]):link(1,'Revisit the film'))+'</div>';
 }
 function mount(){
   const threshold=document.querySelector('#fee-threshold');
   if(threshold)mountThreshold(threshold);
   const till=document.querySelector('#till'),test=document.querySelector('#fee-test');
   if(till){
     const paint=()=>document.querySelector('#balances').innerHTML=till.checkValidity()?report([...till.querySelectorAll('[type=number]')].map(e=>e.valueAsNumber),till.querySelector('[type=checkbox]').checked):'Check the whole-euro limits above.';
     till.oninput=paint;till.onreset=e=>{e.preventDefault();for(const el of till.querySelectorAll('input')){if(el.type==='checkbox')el.checked=el.defaultChecked;else el.value=el.defaultValue}paint()};till.onsubmit=e=>e.preventDefault();paint();
   }
   if(test){
     let attempts=0;
     const score=document.querySelector('#score'),note=test.querySelector('textarea');
     test.oninput=()=>{score.replaceChildren();note.setCustomValidity('')};
     test.onsubmit=e=>{
       e.preventDefault();
       if(!note.value.trim()){note.setCustomValidity('Add your calculation and source.');note.reportValidity();return}
       let points=0,record=['Hephzibah Behulah University · TR102-M3 · Self-check','Attempt '+(++attempts),...Array.from(test.parentElement.querySelectorAll('p'),p=>p.textContent).slice(1,3)];
       const feedback=quiz.map(([q,options,key,why],j)=>{
         const choice=Number(test.elements['q'+j].value),ok=choice===key;
         points+=Number(ok);record.push(q+' '+options[choice]+' — '+why);
         return '<li>'+(ok?'Correct. ':'Review. ')+why+'</li>';
       });
       record.push(test.querySelector('p').textContent);
       score.innerHTML='<h2>'+points+'/4 · Self-check · Attempt '+attempts+'</h2><ol>'+feedback.join('')+'</ol><p>Compare your calculation and source with lesson 2. Only the four choices are scored. Change an answer and check again to retry.</p><details><summary>Compare the second bakery</summary><p>'+model+'</p></details><button>Download my answers</button>';
       score.querySelector('button').onclick=()=>{
         const a=document.createElement('a');a.download='TR102-M3.txt';a.href=URL.createObjectURL(new Blob([[...record,points+'/4','Unscored notes',note.value,'Second bakery comparison',model].join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
       };
     };
   }
 }
 return {start,layout,after,mount};
})();
