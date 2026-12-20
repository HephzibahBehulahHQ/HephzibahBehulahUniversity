// EE104 · Foundry Campus. All readings, rates and tolerances are fictional.
(() => {
  'use strict';
  const notice='Virtual classroom only. All data are fictional. No equipment operation, real tariffs, financial recommendations or academic credit.';
  const eia='https://www.eia.gov/energyexplained/electricity/';
  const measure=['EIA · Measuring electricity',eia+'measuring-electricity.php'];
  const grid=['EIA · Delivery and balancing',eia+'delivery-to-consumers.php'];
  const profile=['EIA · Patterns in electricity demand','https://www.eia.gov/todayinenergy/detail.php?id=4190'];
  const units=[
    {
      title:'Generation and demand',
      hook:'The Foundry Campus generates as much energy as it uses over two hours. Could it still need an import?',
      refs:[measure,grid],
      lesson:['Draw a boundary around the campus',
        'Put the library, studio and local generation inside a box. A single exchange with the wider network crosses its edge. A photovoltaic array converts light into electrical power. Its rated capacity describes a possible output under specified conditions. Use the actual modelled output during the interval in your balance.',
        'Power is a rate. One kilowatt (kW) is 1,000 watts. Energy accumulates over time. An average of 8 kW sustained over a quarter of an hour corresponds to 8 × 0.25 = 2 kilowatt-hours (kWh). An interval mean does not reveal the largest instantaneous power.',
        'In this model local generation G and demand D share one boundary. Ignore storage and internal losses. Count imports positively and exports negatively. The signed exchange X satisfies G + X = D, so X = D − G. Negative X describes a surplus sent out in this fictional network. No energy disappears.',
        'Write an evidence table with interval start, duration, demand, generation, signed exchange and exchanged energy. State where you drew the boundary. If a battery were inside the box, which extra flow would you need to observe?'],
      worked:['Net zero across two hours',
        'From 08:00 to 09:00 the library and studio together average 24 kW. Local generation averages 18 kW. The campus imports 24 − 18 = 6 kW on average, or 6 kWh over this hour. Check the balance by adding 18 and 6.',
        'From 09:00 to 10:00 demand stays at 24 kW while local generation rises to 30 kW. Exchange becomes −6 kW, or −6 kWh in one hour. The second row checks because 30 + (−6) = 24.',
        'The totals are 48 kWh generated and 48 kWh used. Signed exchange is zero. Gross imports and exports are each 6 kWh in the two constant blocks. A claim of uninterrupted independence would contradict the first row.',
        'Challenge the time base. If the second interval lasts only 30 minutes it exports 3 kWh. Net import becomes 3 kWh. A simple sum of the two power readings would conceal the change.'],
      task:'Model one interval of the two-hour experiment. Predict signed exchange energy. Run both cases, keep each download and explain why equal and opposite results still imply dependence on the network.',
      controls:[['Demand (kW)',24,0,120,1],['Local generation (kW)',18,0,120,1],['Duration (minutes)',60,5,180,5]],
      cases:[[24,18,60],[24,30,60]],ask:'Signed exchange energy (kWh, use a minus sign for export)',unit:'kWh',
      calculate:([d,g,t])=>{
        const x=d-g;
        return [x*t/60,(d+' − '+g+' = '+x+' kW. Multiply by '+t+'/60 h. ')+(x>0?'Net import.':x<0?'Net export.':'Zero net exchange. Treat the block as constant before inferring zero gross flows.')+' Check local generation plus exchange against demand.'];
      },
      quiz:[
        ['Demand averages 32 kW, output 20 kW for 15 minutes. What is the exchange energy?',['12 kWh','3 kWh imported','3 kWh exported'],1,'The 12 kW gap persists for 0.25 h. The positive sign means import.'],
        ['A source rated 40 kW delivers 12 kW during a 20 kW demand block. Which exchange balances the row?',['8 kW import','20 kW export','28 kW import'],0,'Use the delivered 12 kW. Capacity alone does not supply the load.'],
        ['Which observation disproves a claim of no imports during a day with net zero exchange?',['Daily generation equals daily use','A zero exchange interval','A positive exchange interval'],2,'One positive interval already requires an import. Later exports can cancel it in the daily sum.']
      ],
      transfer:'Demand is 16 kW. Generation is 10 kW for 30 minutes and 22 kW for 90 minutes. Reconstruct both exchanges and evaluate the claim that a net exporter never imports.',
      comparison:'The first block imports 6 × 0.5 = 3 kWh. The second exports 6 × 1.5 = 9 kWh. Net exchange is −6 kWh, yet the first interval still relies on an import. Keep both rows.'
    },
    {
      title:'Transmission and distribution',
      hook:'A remote source sends a block of energy towards the campus. How much arrives after two stages?',
      refs:[grid,['EIA · Transmission and distribution losses','https://www.eia.gov/tools/faqs/faq.php?id=105&t=3']],
      lesson:['Follow the energy through two boundaries',
        'Move the boundary upstream. Transmission carries bulk energy over distance. Distribution serves local users. Transformers change voltage between stages. In a simplified resistive path the heating loss varies with current squared, so a lower current for the same transmitted power can reduce that loss. Real networks have additional losses.',
        'Our ledger tracks energy in one direction over a common interval. There is no local generation, storage or other customer on this imaginary path. The source sends S kWh. Each stage loses a stated fraction of its own input. Delivered energy equals S × (1 − t) × (1 − d), with percentages divided by 100.',
        'Define efficiency as delivered energy divided by sent energy when S is positive. Write two separate loss entries. Both losses plus the campus receipt must add back to S. Fractions in a real network can change with loading and time.',
        'Sketch three meter positions and label their units. Would a comparison of a whole-day sending total with a one-hour receipt isolate a loss? Explain why the reporting interval matters.'],
      worked:['Why two ten-percent losses leave 81 percent',
        'A virtual source sends 60 kWh in one hour. The first stage loses 10% of 60 = 6 kWh. Its output is 54 kWh. Distribution receives that smaller amount and loses 10% of 54 = 5.4 kWh.',
        'Campus receipt is 48.6 kWh. Check 48.6 + 5.4 + 6 = 60. Efficiency is 48.6 / 60 = 0.81. The combined loss is 19%. Adding the percentages would count a second loss on energy already gone.',
        'Reverse the calculation. To explain a 48 kWh receipt under the same assumptions, divide 48 by 0.81 to infer about 59.259 kWh sent. Keep full precision until the final line. This inverse is meaningful here because both retained fractions are positive.',
        'Swapping the stage percentages preserves the product. Would it also preserve the amount lost at each stage? Test this with different percentages before reading the feedback.'],
      task:'Predict the receipt at the campus boundary. Compare the two loss orders. Record the energy entering distribution as well as the final receipt. All figures refer to the same simulated hour.',
      controls:[['Source energy (kWh)',60,0,300,1],['Transmission loss (%)',10,0,50,1],['Distribution loss (%)',5,0,50,1]],
      cases:[[60,10,5],[60,5,10]],ask:'Delivered energy (kWh)',unit:'kWh',
      calculate:([s,t,d])=>{
        const mid=s*(100-t)/100,end=mid*(100-d)/100;
        return [end,'Transmission loses '+round(s-mid)+' kWh. Distribution receives '+round(mid)+' kWh and loses '+round(mid-end)+' kWh. Check that receipt plus both losses equals '+s+' kWh. '+(s?'Efficiency = '+round(100*end/s)+'%.':'Efficiency from the readings is undefined because sent energy is zero.')];
      },
      quiz:[
        ['100 kWh enters stages losing 20% and 10% of their own inputs. What arrives?',['70 kWh','80 kWh','72 kWh'],2,'After the first loss 80 kWh remains. The next loss is 8 kWh.'],
        ['A 90% efficient path delivers 54 kWh. How much entered?',['48.6 kWh','60 kWh','59.4 kWh'],1,'Undo the retained fraction by dividing 54 by 0.9.'],
        ['A campus receipt exceeds the source reading. What should the analyst do first?',['Check the intervals, boundaries and other inputs','Record the difference as ordinary heating loss','Drop the larger reading'],0,'The stated passive model cannot produce a gain. Preserve the evidence and inspect the assumptions.']
      ],
      transfer:'A source records 80 kWh and the handover meter records 76 kWh. The campus receives 68.4 kWh. Find both loss percentages and the combined loss percentage. State a condition for this interpretation.',
      comparison:'Transmission loses 4/80 = 5%. Distribution loses 7.6/76 = 10%. The total loss is 11.6/80 = 14.5%. These fractions assume matched intervals and no other exchanges.'
    },
    {
      title:'Load profiles',
      hook:'Two six-hour schedules use exactly 168 kWh. Which has the smaller peak, and what can a block average hide?',
      refs:[measure,profile],
      lesson:['Read the area under a load profile',
        'Return to the campus meter for a separate six-hour study. Assume zero local generation. A load profile places time on the horizontal axis and demand on the vertical axis. Each rectangle has the width of its interval in hours and the height of its mean power in kW. Its area gives energy in kWh.',
        'Three contiguous blocks run from 08:00 to 09:00, 09:00 to 11:00 and 11:00 to 14:00. Call their mean powers A, B and C. Total energy E = A × 1 h + B × 2 h + C × 3 h. The six-hour mean is E / 6 h. Each hour deserves equal weight even when each row covers a different duration.',
        'Here peak means the largest of the three block means. The ratio of overall mean to this peak is a block-based load factor. With nonnegative loads and positive peak it lies above zero and at or below one. At zero peak the ratio is undefined. Shorter spikes may disappear inside a block.',
        'Sketch the three rectangles to scale or list their widths and heights in text. Mark the peak and the horizontal line representing the mean. Show how the area above that line balances the area below.'],
      worked:['Move one virtual studio activity',
        'Schedule A averages 24, 48 and 16 kW. The rectangles contain 24, 96 and 48 kWh. The total is 168 kWh. The mean is 28 kW. Giving the three powers equal weight would give about 29.33 kW.',
        'In schedule B the middle block is 12 kW lower for two hours and the last block is 8 kW higher for three. Both changes represent 24 kWh. The new profile is 24, 36 and 24 kW. Its energy stays at 168 kWh.',
        'The largest block mean falls from 48 to 36 kW, a reduction of 12/48 = 25%. The load factor rises from 28/48 ≈ 0.583 to 28/36 ≈ 0.778. These statements describe the chosen resolution.',
        'Construct a counterexample to a peak guarantee. Inside the middle block of B, one hour at 60 kW and another at 12 kW still average 36 kW. The block summary alone cannot rule out the 60 kW hour.'],
      task:'Calculate the six-hour average for each profile. Record the three energy contributions, block peak and load factor. Change a single block to challenge the claim that a lower peak always means less energy.',
      controls:[['08:00 to 09:00 (kW)',24,0,120,1],['09:00 to 11:00 (kW)',48,0,120,1],['11:00 to 14:00 (kW)',16,0,120,1]],
      cases:[[24,48,16],[24,36,24]],ask:'Six-hour average power (kW)',unit:'kW',
      calculate:([a,b,c])=>{
        const e=a+2*b+3*c,peak=Math.max(a,b,c);
        return [e/6,a+' + '+2*b+' + '+3*c+' = '+e+' kWh. Divide by 6 h. Peak block mean = '+peak+' kW. '+(peak?'Block load factor = '+round(e/(6*peak))+'.':'Block load factor is undefined at zero peak.')+' Finer observations would be needed to bound shorter peaks.'];
      },
      quiz:[
        ['10 kW for one hour followed by 30 kW for three hours. What is the overall mean?',['25 kW','20 kW','40 kW'],0,'Add 10 and 90 kWh and divide by four hours.'],
        ['A 2 h block falls by 9 kW. What rise across a 3 h block exactly offsets that energy change?',['9 kW','6 kW','13.5 kW'],1,'The reduction is 18 kWh. Divide it over the three hours.'],
        ['Which claim follows from a largest two-hour mean of 40 kW?',['Every minute stays at or below 40 kW','The full day uses 40 kWh','At least one such block contains 80 kWh'],2,'40 kW averaged over two hours implies 80 kWh in that block. Short spikes remain possible.']
      ],
      transfer:'Compare a constant 28 kW profile with schedule B over the same six hours. Evaluate the claim that smoother demand saves energy. Name a measurement that would strengthen a peak comparison.',
      comparison:'Both supply 168 kWh. The constant profile has a block peak of 28 kW and factor 1, compared with 36 kW and about 0.778. Smoothing alone proves no energy saving. Compare synchronized shorter interval readings to investigate hidden peaks.'
    },
    {
      title:'Energy and cost calculations',
      hook:'Can two equal-energy profiles have different model costs? Check the time bands and test how sensitive the answer is.',
      refs:[measure,['EIA · Electricity price factors',eia+'prices-and-factors-affecting-prices.php']],
      lesson:['Build a reproducible cost ledger',
        'Use classroom points as an invented cost unit. For this six-hour window the first and last blocks cost 0.20 points per kWh. The middle block costs 0.40 points per kWh. Add a fixed 5 points once per study window. The model excludes taxes, demand charges and exports.',
        'Let L be energy in the two lower-rate blocks together and H be energy in the middle block, both in kWh. Cost C = 5 + 0.20 × L + 0.40 × H. Multiplication cancels kWh, leaving points. A fixed charge survives even if both energy terms vanish.',
        'Model a common scale error on all energy readings. If the true energies could be between 90% and 110% of their entries, multiply the variable part by 0.9 and 1.1 and add the fixed part afterwards. The resulting range is conditional on a chosen bound. It has no probability attached.',
        'Write down what stays fixed across scenarios. A shared error moves both estimates together. Allowing each scenario to have its own scale error can change which comparisons are robust. Neither assumption is established by the arithmetic.'],
      worked:['What explains the gap of 4.8 points?',
        'Schedule A has 24 + 48 = 72 kWh in the lower band and 96 kWh in the middle. It costs 5 + 14.4 + 38.4 = 57.8 points. Schedule B has 24 + 72 = 96 kWh in the lower band and 72 kWh in the middle. It costs 5 + 19.2 + 28.8 = 53 points.',
        'The 24 kWh change of band explains the entire gap. Multiply 24 by the rate difference of 0.20 to recover 4.8 points. At one common rate both would have identical totals because both contain 168 kWh.',
        'With a 10% energy bound, A spans 5 + 0.9 × 52.8 to 5 + 1.1 × 52.8, or 52.52 to 63.08 points. B spans 48.2 to 57.8. Compare the range endpoints before drawing a conclusion.',
        'If one positive scale factor applies to both schedules, A minus B lies between 0.9 × 4.8 and 1.1 × 4.8, or 4.32 to 5.28 points. With separate factors the lowest A minus the highest B is −5.28 points. The ranges overlap in both models, yet reversal is possible only in the second.'],
      task:'Enter the two energy totals for each schedule and predict nominal points including the fixed 5. Compare the bounded totals. Repeat with a zero bound to isolate the effect of uncertainty.',
      controls:[['First plus last block (kWh)',72,0,600,1],['Middle block (kWh)',96,0,300,1],['Energy uncertainty bound (%)',10,0,50,1]],
      cases:[[72,96,10],[96,72,10]],ask:'Nominal total (points)',unit:'points',
      calculate:([l,h,p])=>{
        const v=(l+2*h)/5;
        return [5+v,'Lower band '+round(l/5)+' plus middle band '+round(2*h/5)+' = '+round(v)+' variable points. Add 5 once. With ±'+p+'% on energy only, total ranges from '+round(5+v*(1-p/100))+' to '+round(5+v*(1+p/100))+' points. Identify whether the scale error is shared before comparing two cases.'];
      },
      quiz:[
        ['40 kWh in the lower band and 10 kWh in the middle. What is the total?',['12 points','17 points','23 points'],1,'Use 8 + 4 variable points and add the fixed 5 once.'],
        ['A total of 35 points includes 5 fixed points. With ±10% on energy alone, what range follows?',['31.5 to 38.5','27 to 33','32 to 38'],2,'Only the 30 variable points change. The deviation is 3 points.'],
        ['Both schedules share a scale factor between 0.9 and 1.1. Which conclusion survives?',['A still exceeds B in points','The gap is always 4.8 points','A must be below B because the ranges overlap'],0,'The fixed terms cancel. Multiplying the positive gap by the same positive factor preserves its sign.']
      ],
      transfer:'Create a third schedule with 24, 30 and 28 kW over the same three blocks. Compare it with B for energy, peak, points and a shared 10% error. Name one way your comparison might fail.',
      comparison:'The blocks contribute 24, 60 and 84 kWh. Total 168 kWh, peak 30 kW, lower band 108 kWh. Cost = 5 + 21.6 + 24 = 50.6 points. B exceeds it by 2.4 points, or 2.16 to 2.64 under a shared scale error. Different scale errors could reverse the ordering. Shorter peaks also remain unknown.'
    }
  ];
  function round(x){return Number(x.toFixed(3))}
  const linkStyle='style="display:block;margin:1rem 0"';
  const inputStyle='style="width:100%;max-width:16rem;display:block;font:inherit;color:#fff;background:#091925;border:1px solid #9abaa9;padding:.65rem;box-sizing:border-box;border-radius:.5rem"';
  const intro=([title,...body])=>'<h1>'+title+'</h1><div class="read">'+body.map(p=>'<p>'+p+'</p>').join('')+'</div>';
  function unit(u,n){
    const id='EE104-M'+n;
    const link=(i,text)=>'<a class="ee-link" '+linkStyle+' href="#/lesson/EE104/'+id+'-L'+i+'">'+text+' →</a>';
    const get=key=>document.getElementById(id+'-'+key);
    const start='<section class="read"><h2>'+u.title+'</h2><p>'+u.hook+'</p>'+link(1,'Start module '+n)+link(4,'Check module '+n)+'</section>';
    function practice(){
      return `<h1>Compare two virtual settings</h1><p class="read">${u.task}</p>
        <form class="ai-form" id="${id}-lab" autocomplete="off">
          <fieldset><legend>Set up your calculation</legend>
          <div class="ee-actions"><button type="button" id="${id}-a">Use case A</button>
          <button type="button" id="${id}-b">Use case B</button></div>
          <p>These buttons replace the settings and clear the prediction. Download your result before changing a value.</p>
          ${u.controls.map(([label,value,min,max,step],j)=>`<label>${label}
            <input ${inputStyle} type="number" step="${step}" min="${min}" max="${max}" required value="${value}" name="v${j}"></label>
            <small>Range ${min} to ${max} · step ${step}</small>`).join('')}

          </fieldset>
          <label>${u.ask}<input ${inputStyle} type="number" min="${n===1?-360:0}" step="any" name="prediction" required></label>
          <p>Give at least three decimal places for a repeating value. Accepted tolerance is ±0.0005. The comparison uses the unrounded model.</p>
          <button type="submit" class="ee-primary">Check prediction</button>
        </form><section class="read" id="${id}-result"></section>`;
    }
    function assessment(){
      return `<h1>Defend your energy model</h1><p class="read">Three independent checks. Explain the transfer case in your own words. Only the selected answers are scored.</p>
        <form class="ai-form" id="${id}-check" autocomplete="off">
        ${u.quiz.map(([prompt,options],j)=>`<fieldset><legend>${j+1}. ${prompt}</legend>
          ${options.map((opt,k)=>`<label><input required type="radio" name="${id}-q${j}" value="${k}"> ${opt}</label>`).join('')}</fieldset>`).join('')}
        <label for="${id}-note">Transfer exercise · unscored<br>${u.transfer}</label>
        <textarea id="${id}-note" required rows="6" maxlength="1600"></textarea>
        <p>Leave out personal details. Your response stays on this page and in any text copy you download.</p>
        <button class="ee-primary">Check and compare</button></form>
        <section class="read" id="${id}-feedback"></section>`;
    }
    const portfolio=`<section class="read"><h2>Assemble your reproducible energy model</h2>
      <p>Prepare a text table or spreadsheet for two demand schedules. Give each row a start time, duration, mean kW, kWh, rate and variable points. Identify the campus meter, assume no generation in the six-hour study and count the fixed term once. Use your module downloads and cite the source of each definition. Label all fictional inputs.</p>
      <p>Report peak block mean, energy, cost and uncertainty under shared and separate scale errors. State a conclusion and a counterexample. Exchange tables with a study partner if available, or recalculate from the inputs alone. Record any discrepancy and your revision.</p>
      <p>Extension. Pick one hour with no local generation. Infer upstream energy for that hour using the two retained fractions from module 2. Check conservation and explain why adding upstream losses to the campus receipt would change the cost boundary. Your downloads are local study records. Formal submission and review are separate.</p></section>`;
    function layout(i){
      return [()=>intro(u.lesson),()=>intro(u.worked),practice,assessment][i-1]()+
        '<p class="read">'+notice+'</p>';
    }
    function after(i){
      const references=u.refs.map(([name,url])=>'<a class="ee-link" '+linkStyle+' href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>').join('');
      return (i===4&&n===4?portfolio:'')+'<section class="read"><h2>Trace the evidence</h2>'+
        '<p>Use these references for definitions and scope. The numbers and scenarios are classroom examples.</p>'+references+
        (i>=3?'<p>Download before editing or leaving. Changes clear feedback. The text file stays on your device. No account or automatic saving is used.</p>':'')+
        (i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,['Study the worked case','Try the guided practice','Take the self-check','Revisit the explanation'][i-1])+'</section>';
    }
    function result(box,label,lines,kind){
      const h=document.createElement('h2');
      h.tabIndex=-1;h.textContent=label;box.replaceChildren(h);
      for(const line of lines){
        const p=document.createElement('p');p.textContent=line;
        p.style.whiteSpace='pre-wrap';p.style.overflowWrap='anywhere';box.append(p);
      }
      const save=document.createElement('button');
      save.textContent='Download '+kind+' notes';
      save.onclick=()=>{
        const body=['Hephzibah Behulah University · '+id+(kind==='practice'?'-L3':'-L4'),u.title,notice,label,...lines,
          ...u.refs.map(pair=>pair.join(' · '))].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
        a.download=id+'-'+kind+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);h.focus();
    }
    function mount(){
      const lab=get('lab'),test=get('check');
      if(lab){
        const box=get('result'),inputs=u.controls.map((_,j)=>lab.elements.namedItem('v'+j));
        const guess=lab.elements.namedItem('prediction');
        for(const [j,key] of ['a','b'].entries())get(key).onclick=()=>{
          inputs.forEach((field,k)=>field.value=u.cases[j][k]);
          guess.value='';box.replaceChildren();inputs[0].focus();
        };
        lab.oninput=()=>{
          box.replaceChildren();

        };
        lab.onsubmit=e=>{
          e.preventDefault();
          const values=inputs.map(field=>field.valueAsNumber);
          const [value,explain]=u.calculate(values),predicted=guess.valueAsNumber;
          const lines=[u.task,...u.controls.map(([label],j)=>label+' · '+values[j]),
            u.ask+' · Prediction '+predicted,
            'Result · '+(value===null?'Undefined':round(value)+' '+u.unit),explain];
          result(box,value===null?'Check the calculation':Math.abs(predicted-value)<=0.000500000001?'Prediction matches':'Review your prediction',lines,'practice');
        };
      }
      if(test){
        const box=get('feedback'),note=get('note');
        test.oninput=()=>{note.setCustomValidity('');box.replaceChildren()};
        test.onsubmit=e=>{
          e.preventDefault();
          if(!note.value.trim()){note.setCustomValidity('Explain your decision before comparing it.');note.reportValidity();return}
          let score=0;
          const lines=u.quiz.map(([question,choices,key,why],j)=>{
            const choice=Number(test.elements.namedItem(id+'-q'+j).value);
            const ok=choice===key;if(ok)score++;
            return question+'\nYour answer · '+choices[choice]+'\n'+(ok?'Correct. ':'Review. Answer · '+choices[key]+'. ')+why;
          });
          result(box,score+'/3 · Self-check',[...lines,u.transfer,'Your unscored response\n'+note.value.trim(),
            'Compare your method · '+u.comparison,'Change any answer and check again to retry.'],'feedback');
        };
      }
    }
    return {start,layout,after,mount};
  }
  units.forEach((u,i)=>{window['EE104M'+(i+1)]=unit(u,i+1)});
})();
