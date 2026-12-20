window.BudgetStudy = (() => {
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/TR102/TR102-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Budgets and compounding</h2><p>Can a school club cover a €300 repair? Follow its receipts and test how the timing of a transfer changes the answer.</p>'+link(1,'Start module 1')+link(4,'Check your budget reasoning')+'</section>';
  const assumptions = '<p>Use fictional classroom figures only. In the standard schedule, each year the club earns a fixed percentage credit on its opening fund, rounded to the nearest cent with half cents rounded up. It then adds the full annual surplus. Income and costs repeat. Ignore fees, taxes, price changes and withdrawals. This exercise makes no prediction about actual returns.</p>';
  const intro = '<h1>Can the club afford the repair?</h1><div class="read"><p>The school radio club needs €300 to repair its mixer at the end of year three. It starts with €100 in a repair fund. Each year the club receives €550 and spends €500 running its shows. A fictional school scheme adds 10% to the fund each year.</p>'+
    '<h2>Separate the fund from the budget</h2><p>The fund is a balance at one instant. The budget tracks money coming in and going out over a period. Subtract €500 of costs from €550 of income. The €50 left over can move to the fund at year end. Adding the entire €550 would count money already spent.</p>'+
    '<h2>Whose money earns the next credit?</h2><p>Ten percent means ten parts per hundred. On €100 that gives €10. Add the €50 transfer after the credit to close year one at €160. That entire €160 becomes next year’s starting amount. When a previous credit earns another credit, the effect is called compounding.</p>'+
    '<details class="ai-day"><summary>Predict the year-two credit. Is it €10, €15 or €16?</summary><p>€16. The original €100 earns €10, the transfer earns €5 and last year’s €10 credit earns €1. The next transfer has yet to arrive.</p></details>'+assumptions+'</div>';
  const worked = '<h1>Where did the last €1.40 go?</h1><div class="read"><p>The mixer costs €300. Start with €100. From €550 income less €500 costs the club transfers €50 each year. Calculate 10% of each opening fund, then add the credit and transfer.</p>'+
    '<ol><li>Year 1. €100 + €10 + €50 = <strong>€160</strong>.</li><li>Year 2. €160 + €16 + €50 = <strong>€226</strong>.</li><li>Year 3. €226 + €22.60 + €50 = <strong>€298.60</strong>.</li></ol>'+
    '<p>The €300 target is out of reach by €1.40. Check the total a second way. Opening money and three transfers supply €250. The three credits add €48.60.</p>'+
    '<h2>Is all €48.60 due to compounding?</h2><p>Compare a rule that credits only the original money and prior transfers. The three bases would be €100, €150 and €200. Credits of €10, €15 and €20 would produce €295. The extra €3.60 comes from earning credits on earlier credits.</p>'+
    '<details class="ai-day"><summary>What if the first €50 went in before the first credit?</summary><p>The first base would be €150. The €15 credit would bring the fund to €165. Count the transfer only once. The standard ledger keeps transfers at year end. For a separate comparison, imagine the same €50 is available at the start of each year. Add it before calculating each credit. Year two closes at €215 + €21.50 = €236.50. Year three closes at €286.50 + €28.65 = €315.15. Both schedules transfer €150 in total. The €16.55 difference comes entirely from credits.</p></details>'+assumptions+'</div>';
  const fields = [
    ['Starting fund (€)',100,10000],['Yearly income (€)',550,10000],
    ['Yearly costs (€)',500,10000],['Annual credit (%)',10,10],['Years',3,10]
  ];
  const practice = '<h1>Test a €1 change</h1><div class="read"><p>Run the radio club case with the figures below. Then lower yearly costs to €499 and predict whether the €300 target will be met. Compare both records. Finally try a zero rate to isolate transfers.</p>'+assumptions+
    '<h2>Could timing change the result?</h2><p>Predict the standard year-end result first. Compare it with a second schedule where the same annual amount is available in full at the start of each year. For example, the club could receive its income in advance and reserve all running costs immediately. Move the transfer once, before the credit. Never count future income as cash already available.</p><p>Use the original club figures to explain how the repair decision changes. Which line in the two ledgers explains the difference? Check your explanation at a zero rate. Save the comparison and your reasoning together in your private course folder.</p>'+
    '<p>Enter whole euros from 0 to 10,000, a whole percentage from 0 to 10 and 1 to 10 whole years. Use fictional amounts. Download each result as text before editing or leaving.</p>'+
    '<form class="ai-form" id="budget-lab">'+fields.map(([label,value,max],i)=>'<label>'+label+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="b'+i+'" min="'+(i===4?1:0)+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<fieldset><legend>Will the fund reach €300 with year-end transfers?</legend><label><input required type="radio" name="target" value="yes"> Yes</label><label><input required type="radio" name="target" value="no"> No</label></fieldset>'+
    '<button>Calculate ledger</button> <button type="reset">Restore club figures</button></form><section class="ai-form" id="budget-result"></section></div>';
  const questions = [
    ['How much can the club transfer each year?',['€320','€20','€200'],1,'Subtract €300 from €320. The €200 opening fund is already in place.'],
    ['Which amount earns the first 5% credit?',['€200','€220','€520'],0,'The €20 transfer arrives after the credit, so only €200 earns the first €10.'],
    ['What is the second credit?',['€10','€11','€11.50'],2,'Year one closes at €200 + €10 + €20 = €230. Multiply €230 by 0.05.'],
    ['How much is left after paying €260 at the end of year two?',['€0.50','€1.50','€21.50'],1,'€230 + €11.50 + €20 = €261.50. Subtract €260 once.'],
    ['How much of the second credit comes from the first credit itself?',['€0.50','€1.50','€10'],0,'The first €10 credit earns 5% × €10 = €0.50. The first transfer separately earns €1.']
  ];
  const scenario = 'A chess club starts with €200. Each year it receives €320 and spends €300. It credits 5% of the opening fund before transferring the annual surplus. It needs €260 at the end of year two.';
  const assessment = '<h1>Can the chess club cover its costs?</h1><div class="read"><p>'+scenario+'</p>'+assumptions+
    '<p>This self-check carries no credit. Use fictional details. Download your answers before leaving. The text file is for your own review.</p><form class="ai-form" id="budget-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input type="radio" required name="budget'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<label>Show both years, state whether the club can pay, name one assumption and cite the case or lesson you used.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section id="budget-feedback" class="ai-form"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}
  function after(i){
    return '<div class="read">'+(i>1?link(i-1,'Previous budget lesson'):'')+link(i===4?1:i+1,['Trace the three years','Try the club ledger','Take the budget assessment','Revisit the radio club'][i-1])+'</div>';
  }
  const money = cents => '€'+(cents/100).toFixed(2);
  function show(box,title,lines,file,extra=''){
    const heading=document.createElement('h2');
    heading.tabIndex=-1;
    heading.textContent=title;
    box.replaceChildren(heading);
    for(const line of lines){
      const p=document.createElement('p');
      p.textContent=line;
      box.append(p);
    }
    if(file){
      const save=document.createElement('button');
      save.textContent='Download '+file;
      save.onclick=()=>{
        const record=['Hephzibah Behulah University · TR102-M1 · Independent '+file,title,...lines,extra].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='TR102-M1-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }
  function compareTiming(start,transfer,rate,years,standardClose){
    let opening=start;
    const rows=['Earlier transfers · Assume the same money is already available at the start of each year. Add it once before calculating the credit. Round each credit to cents, half up.'];
    for(let year=1;year<=years;year++){
      const base=opening+transfer;
      const credit=Math.floor((base*rate+50)/100);
      rows.push('Year '+year+' · Opening '+money(opening)+' + early transfer '+money(transfer)+' = base '+money(base)+'. Base '+money(base)+' + credit '+money(credit)+' = '+money(base+credit)+'.');
      opening=base+credit;
    }
    const change=opening-standardClose;
    rows.push('Earlier schedule · '+(opening>=30000?'Target met · Extra '+money(opening-30000):'Short by '+money(30000-opening))+'.',
      'Both schedules transfer '+money(transfer*years)+' in total. Moving the transfers earlier adds '+money(change)+' in credits. '+
      (change===0?'The closing balances match. Check the rate and the amount transferred.':standardClose<30000&&opening>=30000?'Only the earlier schedule reaches the repair target.':'The repair decision stays the same.'));
    return rows;
  }
  function mount(){
    const lab=document.querySelector('#budget-lab'),test=document.querySelector('#budget-test');
    if(lab){
      const result=document.querySelector('#budget-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();
        const [start,income,costs,rate,years]=fields.map((_,i)=>lab.elements['b'+i].valueAsNumber);
        const transfer=(income-costs)*100;
        if(transfer<0){
          show(result,'Budget shortfall',['Costs exceed income by '+money(-transfer)+' per year. This model allows no withdrawals or borrowing. Change the budget to balance it before calculating.']);
          return;
        }
        let fund=start*100,credits=0;
        const lines=['Standard schedule · Opening '+money(fund)+' · Income '+money(income*100)+' · Costs '+money(costs*100)+' · Year-end transfer '+money(transfer)+' · Annual rate '+rate+'% · Years '+years+'.'];
        for(let year=1;year<=years;year++){
          const credit=Math.floor((fund*rate+50)/100);
          const close=fund+credit+transfer;
          lines.push('Year '+year+' · Opening '+money(fund)+' + credit '+money(credit)+' + transfer '+money(transfer)+' = '+money(close)+'.');
          credits+=credit;
          fund=close;
        }
        const guess=lab.elements.target.value==='yes';
        lines.push('Total transfers '+money(years*transfer)+' · Credits '+money(credits)+' · Closing '+money(fund)+'.',
          'Your prediction for €300 — '+(guess?'yes':'no')+'. '+(guess===(fund>=30000)?'Correct.':'Review the opening amount and credit in each row.'),
          'Standard fictional model. Each credit uses the opening fund and rounds half cents up. Transfers arrive after credit. No fees, taxes or withdrawals.');
        lines.push(...compareTiming(start*100,transfer,rate,years,fund));
        show(result,fund>=30000?'Target met · Extra '+money(fund-30000):'Short by '+money(30000-fund),lines,'practice');
      };
    }
    if(test){
      const feedback=document.querySelector('#budget-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['budget'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push('Only the five choices are scored. Check your note for two closing balances, a decision, an assumption and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
