window.DiversityStudy = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/TR102/TR102-M2-L'+i+'">'+label+' →</a>';
  const start='<section class="read"><h2>Diversification</h2><p>Two market stalls use different signs. What happens when they share one delivery van?</p>'+link(1,'Start module 2')+link(4,'Check your diversification reasoning')+'</section>';
  const rule='<p>These are fictional classroom probabilities. A missed delivery costs the stated amount once per affected stall. Ignore other losses and costs. The model describes a single market day and makes no forecast.</p>';
  const sources=[
    ['Independence and mutual exclusion','3-2-independent-and-mutually-exclusive-events'],
    ['Addition and multiplication rules','3-3-two-basic-rules-of-probability'],
    ['Expected value','4-2-mean-or-expected-value-and-standard-deviation']
  ].map(([label,path])=>[label,'https://openstax.org/books/introductory-statistics-2e/pages/'+path]);
  const reading='<h2>Check the method</h2><p>OpenStax · Introductory Statistics 2e. The deliveries are invented examples.</p><ul>'+
    sources.map(([label,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a></li>').join('')+'</ul>';
  const intro='<h1>Two stalls, one set of keys</h1><div class="read"><p>Jo runs a flower stall and a fruit stall. Both need an early delivery. Each missed delivery costs €40 in spoiled stock. A van has a one-in-four chance of missing its deadline.</p>'+
    '<h2>Trace the cause</h2><p>One van carries both orders. If that van misses the deadline, both stalls lose stock. When it arrives on time, neither loses stock. These two loss events are perfectly positively correlated. Knowing what happened to the flowers tells you exactly what happened to the fruit.</p>'+
    '<p>Now imagine two vans. Give each the same one-in-four chance of delay. For this comparison assume independent delays. Learning that the flower van was late leaves the fruit van’s chance of delay at one in four.</p>'+
    '<details class="ai-day"><summary>Would two different van logos prove independence?</summary><p>No. A single flooded bridge could still delay both. Ask which roads, depots or dispatch systems the vans share. A real pair of delays could be partly correlated.</p></details>'+
    '<h2>Decide which risk you mean</h2><p>Diversification spreads exposure across different sources of risk. Before comparing the arrangements, predict whether losing all €80 becomes less likely. Then make a separate prediction for losing any money at all.</p>'+rule+'</div>';
  const worked='<h1>Count sixteen possible outcomes</h1><div class="read"><p>Use sixteen equally likely possibilities for one day. Each late stall costs €40. The sixteen possibilities describe a model. A real run of sixteen days could give different counts.</p>'+
    '<h2>Shared van</h2><p>Mark four of sixteen cards late. A late card affects both stalls. Twelve cards cost €0, none cost €40 and four cost €80. The chance of losing the full €80 is 4/16 = 25%. The chance of any loss is also 25%.</p>'+
    '<h2>Independent vans</h2><p>Draw a four-by-four grid. Each row represents one flower van result and each column a fruit van result. Mark the first row and first column late. Independence makes each cell equally likely.</p>'+
    '<ul><li>Nine cells have no mark. Both arrive on time.</li><li>Three cells in the first row and three in the first column have one mark. Exactly one stall loses €40.</li><li>The corner has two marks. Both stalls lose stock, costing €80 with probability ¼ × ¼ = 1/16 or 6.25%.</li></ul>'+
    '<p>Count the corner once. Seven cells have some loss, so the chance of any loss rises to 7/16 = 43.75%.</p>'+
    '<details class="ai-day"><summary>Which model has the smaller average loss?</summary><p>They tie. Expected loss is the probability-weighted average across possible results. The shared van gives (4 × €80) ÷ 16 = €20. Independent vans give (6 × €40 + 1 × €80) ÷ 16 = €20. No single card costs €20. The average need not be a possible daily result.</p></details>'+
    '<p>Independence reduces the chance of the largest loss here. The largest possible loss remains €80 and smaller losses become more frequent.</p>'+
    '<h2>What if the vans share a bridge?</h2><p>Suppose each van still has a 25% chance of delay. This time two of the sixteen equally likely cards show both late. A route map alone cannot supply that number. We are testing an assumption.</p>'+
    '<ul><li>Two cards show both late. Each stall needs four late cards in total, so two more show only flowers late and two show only fruit late.</li><li>The remaining ten cards show neither late. Six cards show any delay, or 37.5%.</li><li>Expected loss is (4 × €40 + 2 × €80) ÷ 16 = €20. The chance of the €80 loss is 12.5%, double the independent result.</li></ul>'+
    '<details class="ai-day"><summary>Which overlap values are possible?</summary><p>Use percentage points. Let p be each stall’s delay chance and q the chance both are late. Each single-stall outcome has probability p − q. Neither has probability 100 − 2p + q. Any delay has probability 2p − q. All four outcomes must be nonnegative.</p>'+
    '<p>Therefore q cannot exceed p or fall below the larger of zero and 2p − 100. At p = 75%, q must be at least 50%. Otherwise more than 100% of days would have a delay. Independence gives q = p × p ÷ 100. It is only one possible overlap.</p></details>'+reading+rule+'</div>';
  const practice='<h1>Change the chance of delay</h1><div class="read"><p>Each stall has the same chance of a missed delivery. Compare one shared van with two independent vans. Try 25%, then 50%, keeping the cost at €40. Predict the chance that both stalls lose stock under independence. Enter a percentage such as 6.25 for 6.25%.</p>'+rule+
    '<p>Use invented values only. Download each result as text before editing or leaving. For the independent paper model, use a 100 × 100 grid. Mark the specified percentage of rows and columns. For a different overlap, use four counts out of 10,000 instead. Subtract the both-late count from each stall’s total and allocate the rest to neither.</p>'+
    '<form class="ai-form" id="div-lab">'+[
      ['Delay chance per stall (1–99 whole percent)',1,99,1,25],
      ['Loss per late stall (€1–€1,000 in whole euros)',1,1000,1,40],
      ['Your prediction for both late with independent vans (0–100%, up to two decimals)',0,100,0.01,'']
    ].map(([label,min,max,step,value],i)=>'<label>'+label+' <input type="number" style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" name="div'+i+'" min="'+min+'" max="'+max+'" step="'+step+'" required value="'+value+'"></label>').join('')+
    '<label>Optional joint delay chance (%) <input id="div-overlap" name="overlap" type="number" min="0" max="100" step="0.01" aria-describedby="div-hint" style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem"></label>'+
    '<p id="div-hint">Leave blank for the original comparison. For a third model, try 12.5 with 25% per stall. Give the percentage of all days with both late. Try zero too. If each chance exceeds 50%, some overlap is unavoidable. Use up to two decimals.</p>'+
    '<button>Compare deliveries</button> <button type="reset">Restore original case</button></form><section id="div-results" class="ai-form"></section></div>';
  const scenario='Two school kiosks each lose €30 if their supplies arrive late. Each kiosk has a 20% chance of delay. Compare a shared truck that serves both together with two trucks whose delays are independent.';
  const questions=[
    ['What is the chance both kiosks lose stock with one shared truck?',['4%','40%','20%'],2,'The same late truck affects both. Count the single delay event once.'],
    ['With independent trucks, how often do both lose stock?',['10%','4%','20%'],1,'Multiply 0.20 by 0.20 to get 0.04, or 4%.'],
    ['With independent trucks, what is the chance of at least one loss?',['36%','40%','32%'],0,'Both arrive on time with probability 0.80 × 0.80 = 0.64. Subtract from 1. Adding 20% twice would count the 4% overlap twice.'],
    ['Which expected daily losses fit the two arrangements?',['€12 in both','€6 shared and €12 independent','€12 shared and €2.40 independent'],0,'Each kiosk contributes 0.20 × €30 = €6 to the average. Add both. Counting only the double loss misses days when just one delivery is late.'],
    ['Both trucks must cross the same bridge. Which conclusion follows?',['Both trucks must always arrive together.','The chance of both late must be 4%.','Check shared closures before assuming independence.'],2,'A closure can delay both. Without more evidence we cannot assign a new joint probability.']
  ];
  const transfer='For a separate fictional day, keep each kiosk at 20% per day and suppose the chance of both late on a given day is 10%. Calculate the daily chance of any loss and the expected daily loss. Compare with independence and state what evidence you would need to defend this overlap.';
  const solution='At 10% overlap, each kiosk is late alone on 10% of days. The chance of exactly one late is 20%. Any delay is 20% + 20% − 10% = 30%, below 36% under independence. Both late rises from 4% to 10%. Expected loss stays €12 because 0.20 × €30 + 0.10 × €60 = €12. Matched delivery logs for both kiosks, including days with neither late, would help assess the assumption.';
  const assessment='<h1>What could delay both kiosks?</h1><div class="read"><p>'+scenario+'</p>'+rule+
    '<p>Use only the fictional case. This self-check awards no credit. Valid checks count as attempts until you leave. Download your text record for personal review before leaving.</p><form class="ai-form" id="div-test">'+
    questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="kiosk'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<h2>Transfer to shared routes</h2><p>'+transfer+'</p><label>Include the transfer case in your response. Show your calculation for both late and for any delay. Explain the tradeoff, name one shared cause and cite the case or lesson you used.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="div-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}
  function after(i){
    return '<div class="read">'+(i>1?link(i-1,'Previous diversification lesson'):'')+link(i===4?1:i+1,['Count the outcomes','Compare van delays','Take the kiosk assessment','Revisit the market stalls'][i-1])+'</div>';
  }
  const percent=n=>(n/100).toFixed(2)+'%';
  const euros=cents=>'€'+(cents/100).toFixed(2);
  function compare(p,cost,prediction){
    const both=p*p,one=2*p*(100-p),neither=(100-p)**2;
    const correct=Math.round(prediction*100)===both;
    return [
      'Delay chance per stall '+p+'% · Loss per late stall €'+cost+' · Maximum loss €'+2*cost+' in either model.',
      'You predicted '+prediction+'% for both independent deliveries late. '+(correct?'Correct. ':'Review the overlap. ')+p+' × '+p+' = '+both+' out of 10,000 equally likely cells.',
      'Shared van · Neither late '+percent(10000-100*p)+' · Exactly one late 0.00% · Both late '+percent(100*p)+' · Any late '+percent(100*p)+'.',
      'Independent vans · Neither late '+percent(neither)+' · Exactly one late '+percent(one)+' · Both late '+percent(both)+' · Any late '+percent(one+both)+'.',
      'Any delay includes exactly one delay or both. Its chance rises by '+(one/200).toFixed(2)+' percentage points. The chance of both late falls by the same amount.',
      'Expected loss in either model = 2 × '+p+'% × €'+cost+' = '+euros(2*p*cost)+'. Each stall keeps its own delay probability.',
      'Fictional classroom model. What happens to the chance of both late if you double only the cost per stall? Try it with a cost up to €500 and check which quantities change.'
    ];
  }
  // Counts out of 10,000 keep two-decimal percentage boundaries exact.
  function overlapModel(p,cost,q){
    const each=100*p,lower=Math.max(0,2*each-10000);
    if(q<lower || q>each){
      return {error:'At '+p+'% per stall, enter an overlap from '+percent(lower)+' to '+percent(each)+'. Every outcome must have a nonnegative probability.'};
    }
    const single=each-q,neither=10000-2*each+q;
    const relation=q===p*p?'equals':q>p*p?'exceeds':'is below';
    return {lines:[
      'Joint model · Neither late '+percent(neither)+' · Flowers only '+percent(single)+' · Fruit only '+percent(single)+' · Both late '+percent(q)+'.',
      'Any late '+percent(2*each-q)+' · Exactly one late '+percent(2*single)+'. The overlap '+relation+' the independent value of '+percent(p*p)+'.',
      'Expected daily loss '+euros(2*p*cost)+'. Each stall has the same chance of a loss as before. The mix of outcomes can change without changing this average.',
      q===0?'No double loss is possible in this model. The largest possible loss is €'+cost+'.':'A double loss is possible. Its cost is €'+2*cost+'.'
    ]};
  }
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
        const record=['Hephzibah Behulah University · TR102-M2 · Independent '+file,title,...lines,extra,...sources.map(([label,url])=>'OpenStax · '+label+' · '+url)].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='TR102-M2-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }
  function mount(){
    const lab=document.querySelector('#div-lab'),test=document.querySelector('#div-test');
    if(lab){
      const box=document.querySelector('#div-results');
      const overlap=lab.elements.overlap;
      lab.oninput=lab.onreset=()=>{overlap.setCustomValidity('');box.replaceChildren()};
      lab.onsubmit=e=>{
        e.preventDefault();
        const values=[0,1,2].map(i=>lab.elements['div'+i].valueAsNumber);
        const lines=compare(...values);
        if(overlap.value!==''){
          const joint=overlapModel(values[0],values[1],Math.round(overlap.valueAsNumber*100));
          if(joint.error){
            overlap.setCustomValidity(joint.error);
            overlap.reportValidity();
            return;
          }
          lines.push(...joint.lines);
        }
        show(box,'A day at the market',lines,'practice');
      };
    }
    if(test){
      const feedback=document.querySelector('#div-feedback'),note=test.querySelector('textarea');
      let attempts=0;
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['kiosk'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push('Attempt '+(++attempts)+' on this page.',transfer,'Worked transfer · '+solution);
        lines.push('Only the five choices are scored. Check your note for both probabilities, the tradeoff, a shared cause and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
