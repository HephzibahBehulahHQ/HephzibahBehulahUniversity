window.TradingFees=(()=>{
 const link=(i,label)=>'<a class="ee-link till-link" href="#/lesson/TR102/TR102-M3-L'+i+'">'+label+' →</a>';
 const start='<section class="read"><h2>Fees and liquidity</h2><p>Follow Ari’s bakery from the first invoice to payday. Watch the film, trace the cash, try your own figures and check your reasoning.</p>'+link(1,'Start module 3')+link(4,'Module assessment')+'</section>';
 const money=n=>(n<0?'−':'')+'€'+(Math.abs(n)/100).toFixed(2);
 function ledger(open,order,bill,income,late){
   return [1,2].flatMap(count=>['Blue','Green'].map(plan=>{
     const portion=order*100/count, fee=plan==='Blue'?200:portion/50;
     const a=open*100-portion-fee,b=a-bill*100,last=count===2?portion+fee:0;
     const end=b+income*100-last,low=Math.min(a,b,end,late?b-last:end);
     return {name:plan+(count===1?' once':' split'),fee:fee*count,a,b,end,low};
   }));
 }
 function report(values,late){
   const rows=ledger(...values,late), viable=rows.filter(r=>r.low>=0),best=Math.max(...viable.map(r=>r.end));
   const summary=viable.length?'Highest closing cash among workable plans — '+viable.filter(r=>r.end===best).map(r=>r.name).join(' and ')+' ('+money(best)+').':'No plan covers every payment on time.';
   return '<div class="till-grid">'+rows.map(r=>'<section><h3>'+r.name+'</h3><dl>'+['Total fees','Day 1','Day 2','Day 3 close','Lowest balance'].map((label,i)=>'<dt>'+label+'</dt><dd>'+money([r.fee,r.a,r.b,r.end,r.low][i])+'</dd>').join('')+'</dl><strong>'+(r.low<0?'Short by '+money(-r.low):'Covered')+'</strong></section>').join('')+'</div><p>'+summary+'</p>';
 }
 const story='<p>Ari starts with €184. A flour order costs €180. Pay it all on day 1 or pay half on day 1 and half on day 3. On day 2 a €50 bill must be paid. A customer pays Ari €60 on day 3 before the second instalment.</p>';
 const rules='<p>Blue adds €2 per payment. Green adds 2% of each instalment. Only the flour order attracts fees. These fictional offers have no other charges. No borrowing is available. Negative figures show projected shortfalls. A later receipt cannot fix a missed deadline.</p>';
 const quiz=[
 ['What does Blue charge for two €90 payments?',['€2','€4','€3.60'],1,'Two payments incur two €2 charges.'],
 ['What happens on day 2 if Ari pays Blue in full on day 1?',['€48 short','€2 left','€12 left'],0,'€184 − €182 − €50 = −€48. The €60 has yet to arrive.'],
 ['Which plan meets every deadline and closes with the most cash?',['Blue once','Blue split','Green split'],2,'Green split has €42.20 on day 2 and closes with €10.40. Blue split closes with €10. Both single payments fail on day 2.'],
 ['If the receipt comes after the last instalment, how much is missing just before it arrives with Green split?',['Nothing','€49.60','€50'],1,'The second payment costs €91.80 against €42.20 in hand. A positive final balance hides this gap.']
 ];
 function layout(i){
   if(i===2)return '<h1>The cheapest fee can miss payday</h1><div class="read">'+story+rules+'<h2>Trace Green in two payments</h2><p>Each €90 payment costs an extra €1.80. After the first payment Ari has €92.20. After the bill, €42.20 remains. Day 3 brings the till to €102.20 before €91.80 goes out. That leaves €10.40.</p>'+report([184,180,50,60],false)+'<p>Blue once saves €1.60 in fees compared with Green split. But only €2 remains for a €50 bill. Liquidity asks whether cash is available when it is needed.</p></div>';
   if(i===3)return '<h1>Run the bakery till</h1><div class="read"><p>Predict what happens if the receipt comes late. Then move it back and find the smallest opening balance that makes Blue once possible. Keep the order, bill and receipt fixed for this challenge.</p>'+rules+'<form id="till"><p>Enter whole euros from 0 to 10,000. The order must be at least €1. Compare one payment today with two equal payments on days 1 and 3.</p>'+['Opening cash','Flour order','Day 2 bill','Day 3 receipt'].map((label,j)=>'<label>'+label+' (€) <input required type="number" step="1" min="'+(j===1?1:0)+'" max="10000" value="'+[184,180,50,60][j]+'"></label>').join('')+'<label><input type="checkbox"> Receipt arrives after the second payment</label><button type="reset">Restore original case</button></form><div id="balances" aria-live="polite"></div><details><summary>Check your prediction</summary><p>With the late receipt even Green split needs another €49.60 at the deadline. With the original timing, Blue once needs €180 + €2 + €50 = €232 at opening. Exactly zero on day 2 still meets the bill.</p></details></div>';
   return '<h1>Module assessment · Fees and liquidity</h1><div class="read"><p>Use the original case. This self-check awards no credit. Download your answers before leaving this page.</p>'+story+rules+'<form id="fee-test">'+quiz.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((v,k)=>'<label><input required type="radio" name="q'+j+'" value="'+k+'"> '+v+'</label>').join('')+'</fieldset>').join('')+'<label>Show your day 2 and closing calculations. Explain one timing risk and name the lesson or source you used.<textarea required maxlength="2000" rows="5"></textarea></label><button>Check answers</button></form><section id="score" role="status"></section></div>';
 }
 function after(i){
   return '<div class="read">'+(i===1?'<h2>When is the money available?</h2><p>One €180 payment costs €2 with Blue and €3.60 with Green. Two €90 payments double Blue’s fee while Green still costs €3.60. Ari opens with €184. A €50 bill comes due on day 2. A €60 receipt arrives on day 3 before any second flour payment. Compare paying once today with paying half today and half on day 3. Sketch three days in your notebook. Record receipts and payments in order and circle the lowest balance.</p>':'')+(i>1?link(i-1,'Previous lesson'):'')+(i<4?link(i+1,['','Work through the case','Try the till','Take the assessment'][i]):link(1,'Revisit the film'))+'</div>';
 }
 function mount(){
   const till=document.querySelector('#till'),test=document.querySelector('#fee-test');
   if(till){
     const paint=()=>document.querySelector('#balances').innerHTML=till.checkValidity()?report([...till.querySelectorAll('[type=number]')].map(e=>e.valueAsNumber),till.querySelector('[type=checkbox]').checked):'Check the whole-euro limits above.';
     till.oninput=paint;till.onreset=e=>{e.preventDefault();for(const el of till.querySelectorAll('input')){if(el.type==='checkbox')el.checked=el.defaultChecked;else el.value=el.defaultValue}paint()};till.onsubmit=e=>e.preventDefault();paint();
   }
   if(test){
     const score=document.querySelector('#score'),note=test.querySelector('textarea');
     test.oninput=()=>{score.replaceChildren();note.setCustomValidity('')};
     test.onsubmit=e=>{
       e.preventDefault();
       if(!note.value.trim()){note.setCustomValidity('Add your calculation and source.');note.reportValidity();return}
       let points=0,record=['Hephzibah Behulah University · TR102-M3 · Self-check',...Array.from(test.parentElement.querySelectorAll('p'),p=>p.textContent).slice(1,3)];
       const feedback=quiz.map(([q,options,key,why],j)=>{
         const choice=Number(test.elements['q'+j].value),ok=choice===key;
         points+=Number(ok);record.push(q+' '+options[choice]+' — '+why);
         return '<li>'+(ok?'Correct. ':'Review. ')+why+'</li>';
       });
       score.innerHTML='<h2>'+points+'/4 · Self-check</h2><ol>'+feedback.join('')+'</ol><p>Check your own notes for both balances, the timing risk and a source. Only the four choices are scored. Change an answer and check again to retry.</p><button>Download my answers</button>';
       score.querySelector('button').onclick=()=>{
         const a=document.createElement('a');a.download='TR102-M3.txt';a.href=URL.createObjectURL(new Blob([[...record,points+'/4','Unscored notes',note.value].join('\n\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
       };
     };
   }
 }
 return {start,layout,after,mount};
})();
