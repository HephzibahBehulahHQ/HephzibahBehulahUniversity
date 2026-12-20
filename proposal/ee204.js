// EE204 · Four invented hours at the paper theatre. All calculations are classroom models.
(() => {
  'use strict';
  const notice='Virtual planning study only. Data and conversion factors are fictional. No site predictions, equipment decisions or academic credit.';
  const sunRef=['US Department of Energy · Solar radiation basics','https://www.energy.gov/cmei/systems/solar-radiation-basics'];
  const capacity=['EIA · Generation and capacity factor','https://www.eia.gov/energyexplained/electricity/electricity-in-the-us-generation-capacity-and-sales.php'];
  const hybrid=['NREL · Complementarity of renewable energy-based hybrid systems','https://www.nrel.gov/docs/fy23osti/81901.pdf'];
  const storage=['EIA · Electricity storage and duration','https://www.eia.gov/energyexplained/electricity/energy-storage-for-electricity-generation.php'];
  const efficiency=['EIA · Round-trip efficiency','https://www.eia.gov/todayinenergy/detail.php?id=46756'];
  const sum=series=>series.reduce((a,b)=>a+b,0);
  const number=x=>Number(x.toFixed(6));
  const wind=[[6,2,2,6],[2,6,6,2]];
  const sunlight=[0.2,0.8,0.6,0];
  const demand=[[8,8,8,8],[8,10,8,6]];
  const solar=(area,fraction,resource)=>sunlight.map(h=>number(h*area*fraction/100*resource/100));
  const series=values=>values.map(number).join(', ');
  function balance([profile,load,resource,limit]){
    let stock=0;
    const rows=solar(50,20,resource).map((pv,i)=>{
      const w=wind[profile-1][i],d=demand[load-1][i],start=stock;
      const direct=Math.min(pv+w,d),surplus=pv+w-direct,gap=d-direct;
      const input=Math.min(surplus,Math.max(0,limit-stock)/0.8);
      const output=Math.min(gap,stock*0.9);
      stock=Math.max(0,Math.min(limit,stock+input*0.8-output/0.9));
      const spill=surplus-input,unmet=gap-output,loss=input*0.2+output/0.9-output;
      return [i+1,pv,w,d,start,direct,input,output,spill,unmet,loss,stock].map(number);
    });
    const total=i=>number(sum(rows.map(r=>r[i])));
    return {rows,unmet:total(9),summary:'Generation '+number(total(1)+total(2))+' kWh. Demand '+total(3)+' kWh. Served '+number(total(5)+total(7))+' kWh. Spill '+total(8)+' kWh. Loss '+total(10)+' kWh. Closing stock '+stock+' kWh.'};
  }
  const header=['hour','solar_kWh','wind_kWh','demand_kWh','opening_kWh','direct_kWh','charge_input_kWh','delivered_kWh','spill_kWh','unmet_kWh','loss_kWh','closing_kWh'];
  const units=[
    {
      title:'Solar resource assumptions',
      hook:'A paper theatre wants a four-hour energy study. What did the sunlight column actually measure?',
      refs:[sunRef,capacity],
      lesson:['Define the resource before estimating output',
        'Revisit the energy ledger from EE104. This time the supply changes from hour to hour. The paper theatre is fictional. We have four consecutive one-hour intervals, numbered 1 to 4, and no location or calendar date. Each reading covers an entire interval.',
        'Irradiance is radiant power per area, often in watts per square metre. Irradiation is its time integral, an energy per area. Our sheet already gives irradiation H in kWh/m² for each hour. Do not multiply by duration again. A half-hour mean of 400 W/m² would contribute 0.4 kW/m² × 0.5 h = 0.2 kWh/m².',
        'Assume an abstract collecting area A and a constant net conversion fraction f. Interval electrical energy is H × A × f. The square metres cancel. The net fraction includes all conversion effects for this step. It is a teaching assumption with no additional efficiency multiplier.',
        'Record the time basis, orientation convention, missing values and origin of every input before comparing studies. Here all readings refer to the same fictional plane. A measured zero and a missing entry require different treatment. Leave a missing observation unresolved or document an explicit replacement scenario.',
        'A common resource multiplier represents one systematic change across the four hours. It preserves the timing pattern. Test another explanation that changes the shape, then ask what the total alone would hide.'],
      worked:['Distinguish less sunlight from less conversion',
        'The four irradiation entries are 0.2, 0.8, 0.6 and 0 kWh/m². Their sum is 1.6 kWh/m² across the study window. With a model area of 50 m² this is 80 kWh of incident radiant energy.',
        'Use 20% net conversion. Each interval contributes 2, 8, 6 and 0 kWh of electrical energy respectively. Total 16 kWh. Reconstruct the resource from hour 2 by dividing 8 by the product of 50 and 0.20. The result is 0.8 kWh/m².',
        'Now scale all four resource entries to 75% of their first values. Electrical output becomes 1.5, 6, 4.5 and 0 kWh. The new total is 12 kWh. Treat this as a sensitivity case with no assigned probability.',
        'A separate model with the original resource and 15% conversion also returns 12 kWh. Even the four outputs alone cannot distinguish the two explanations because only the product enters the model. Ask for independent resource observations before attributing the difference.'],
      task:'Use the four interval irradiation values 0.2, 0.8, 0.6 and 0 kWh/m². Multiply each by the model area, net conversion fraction and common resource fraction. Predict the electrical total.',
      controls:[['Model area (m²)',50,10,100,10],['Net conversion (%)',20,10,30,1],['Resource relative to baseline (%)',100,0,125,5]],
      cases:[[50,20,100],[50,20,75]],ask:'Four-hour solar energy (kWh)',unit:'kWh',
      calculate:([area,fraction,resource])=>{
        const values=solar(area,fraction,resource);
        return [number(sum(values)),'Interval output (kWh) · '+series(values)+'. Incident energy '+number(1.6*area*resource/100)+' kWh before conversion. A common multiplier changes magnitude and preserves the relative timing when positive.'];
      },
      quiz:[
        ['Mean irradiance is 600 W/m² for 30 minutes. What is the irradiation?',['0.6 kWh/m²','0.3 kWh/m²','300 kWh/m²'],1,'Convert 600 W to 0.6 kW and multiply by half an hour.'],
        ['A 10% relative reduction applies to the 16 kWh baseline. What remains?',['14.4 kWh','6 kWh','15.9 kWh'],0,'The multiplier is 0.90. A relative reduction differs from a percentage-point change in conversion.'],
        ['An interval is blank. Which action preserves traceability?',['Enter zero automatically','Silently copy the previous hour','Flag the gap and report any replacement separately'],2,'A missing observation does not establish zero irradiation. Preserve the uncertainty.']
      ],
      transfer:'Compare a 25% relative reduction in both resource and conversion with a single 50% reduction in resource. Use the 16 kWh baseline and explain why the results differ.',
      comparison:'Two multipliers of 0.75 give 0.5625 of baseline, or 9 kWh. One multiplier of 0.5 gives 8 kWh. The second relative reduction acts on an already reduced quantity.'
    },
    {
      title:'Wind generation profiles',
      hook:'Two wind profiles have matching capacity factors. Which covers more of a time-varying demand?',
      refs:[capacity,hybrid],
      lesson:['Keep the clock attached to the energy',
        'Start a wind-only comparison. Use four one-hour mean powers in chronological order. With an 8 kW reference capacity the four-hour reference energy is 32 kWh. Capacity factor over this window equals observed energy divided by that reference energy.',
        'Wind generation profiles here are supplied directly. No wind-speed conversion or annual forecast is implied. A sorted list of values shows frequency but destroys the timestamps needed to compare simultaneous supply and demand.',
        'In each interval, direct service is the smaller of generation and demand. Unmet energy equals demand minus direct service. Surplus equals generation minus direct service. Without storage or exchange a surplus cannot be moved into a different hour.',
        'Distinguish the share of demand served from the share of generation used. Direct service is the numerator in both. The denominators differ. Report an undefined fraction if its denominator vanishes.',
        'If you compare resources for complementarity, align their time windows and consider the demand profile too. Two sources can be strongest in different hours and still leave a gap when demand is highest.'],
      worked:['Same mean, different service',
        'Wind profile 1 has one-hour means 6, 2, 2 and 6 kW. Profile 2 has 2, 6, 6 and 2 kW. Both produce 16 kWh. Both capacity factors are 16 ÷ 32 = 50%.',
        'A separate rehearsal needs 6, 2, 2 and 6 kWh. Profile 1 meets each entry. Profile 2 directly serves 2, 2, 2 and 2 kWh. The first and fourth hours each lack 4 kWh. Middle surpluses total 8 kWh.',
        'Profile 2 serves only 8 of 16 kWh despite generating exactly the requested total. Summing first and taking the smaller total would erase the timing mismatch. The correct method takes the minimum in each hour before summing.',
        'With a constant 4 kWh per hour, both profiles serve 12 of 16 kWh. Their gaps occur at different times. This comparison shows why the demand assumption belongs beside any resource ranking.'],
      task:'Compare profile 1 (6, 2, 2, 6 kW) with profile 2 (2, 6, 6, 2 kW). Rehearsal 1 needs 6, 2, 2, 6 kWh. Rehearsal 2 needs 4 kWh each hour. Use one-hour intervals and no storage.',
      controls:[['Wind profile (1 or 2)',1,1,2,1],['Rehearsal demand (1 or 2)',1,1,2,1]],
      cases:[[1,1],[2,1]],ask:'Total unmet demand (kWh)',unit:'kWh',
      calculate:([profile,load])=>{
        const w=wind[profile-1],d=load===1?[6,2,2,6]:[4,4,4,4];
        const served=w.map((v,i)=>Math.min(v,d[i]));
        const gap=d.map((v,i)=>v-served[i]);
        return [sum(gap),'Direct service (kWh) · '+series(served)+'. Unmet by hour (kWh) · '+series(gap)+'. Surplus '+(sum(w)-sum(served))+' kWh. Capacity factor 16/32 = 50%. Timing determines which hours fall short.'];
      },
      quiz:[
        ['An 8 kW reference over four hours yields 12 kWh. What is the window capacity factor?',['150%','25%','37.5%'],2,'Divide 12 kWh by 8 kW × 4 h = 32 kWh.'],
        ['What can be lost when each resource series is sorted independently?',['Its sum','Simultaneity between resources','Its maximum'],1,'The values survive, but the original pairing by hour disappears.'],
        ['10 kWh generated, 8 kWh demanded and 6 kWh directly used. What share of demand was served?',['75%','60%','80%'],0,'Divide 6 by 8. Dividing by 10 gives the share of generation used.']
      ],
      transfer:'A reviewer claims profile 1 is always better. Construct a four-hour demand series with total 16 kWh that reverses the rehearsal ranking and quantify both shortfalls.',
      comparison:'Use demand 2, 6, 6, 2 kWh. Profile 2 matches every hour. Profile 1 misses 4 kWh in each middle hour for 8 kWh unmet. The original ranking was conditional on the rehearsal.'
    },
    {
      title:'Storage and conversion losses',
      hook:'Two surplus kilowatt-hours arrive before a two-kilowatt-hour gap. Where does the missing energy go?',
      refs:[storage,efficiency],
      lesson:['Account for energy at each boundary',
        'Use a fictional energy ledger with an internal stock S in kWh and an upper bound C. These are stored energy values. They differ from power limits, which would constrain how fast energy could enter or leave. We omit rate limits, standing losses and changes in efficiency.',
        'Let U be surplus after direct service. At charge efficiency 0.8 the accepted input is the smaller of U and (C − S) ÷ 0.8. The stock increases by 0.8 times that input. Any unaccepted surplus is spill. A conversion loss occurs only on the accepted portion.',
        'Now let a later gap be D. At delivery efficiency 0.9 the delivered energy is the smaller of D and 0.9S, using the updated stock. Withdraw delivered energy divided by 0.9 from stock. The remaining gap is unmet demand.',
        'For a complete cycle back to the original stock, the returned fraction of accepted input is 0.8 × 0.9 = 0.72. If the stock ends higher than it began, some energy is still held. A low delivered-to-input ratio over that interval cannot by itself establish poor conversion.',
        'Check the whole record. Opening stock plus offered surplus must equal closing stock plus delivered energy, spill and conversion losses. Unmet demand belongs on the demand side of the ledger.'],
      worked:['Separate spill, conversion loss and stock',
        'Start empty with room for 4 kWh. Offer 2 kWh. All of it enters the conversion step. The store gains 1.6 kWh, with 0.4 kWh lost. A later 2 kWh gap receives 1.44 kWh. The final stock is zero.',
        'The delivery loss is 1.6 − 1.44 = 0.16 kWh. The remaining gap is 0.56 kWh. Verify 2 = 1.44 + 0.40 + 0.16. Here the loss equals the unmet energy because the original surplus and gap were equal and there was no spill or closing stock.',
        'Repeat with an internal limit of 1 kWh. The accepted input is 1 ÷ 0.8 = 1.25 kWh. Spill is 0.75 kWh. The store returns 0.9 kWh. Total conversion loss is 0.25 + 0.1 = 0.35 kWh. The unmet amount is 1.1 kWh.',
        'Test the timing assumption. If the gap comes first and the store starts empty, the entire initial gap is unmet. Surplus arriving later can raise closing stock but cannot retrospectively serve the gap.'],
      task:'Start empty. One surplus precedes one gap. The charge fraction is 0.8 and the delivery fraction is 0.9. Limit the internal stock before calculating how much of the later gap is served.',
      controls:[['Offered surplus (kWh)',2,0,12,1],['Internal limit (kWh)',4,0,10,1],['Later gap (kWh)',2,0,12,1]],
      cases:[[2,4,2],[2,1,2]],ask:'Energy delivered to the later gap (kWh)',unit:'kWh',
      calculate:([offer,limit,gap])=>{
        const accepted=Math.min(offer,limit/0.8),stored=0.8*accepted;
        const delivered=Math.min(gap,stored*0.9),withdrawn=delivered/0.9;
        return [number(delivered),'All entries in kWh. Accepted '+number(accepted)+'. Spill '+number(offer-accepted)+'. Stock before delivery '+number(stored)+'. Charge loss '+number(accepted-stored)+'. Delivery loss '+number(withdrawn-delivered)+'. Closing stock '+number(stored-withdrawn)+'. Unmet '+number(gap-delivered)+'. Split spill from conversion losses before checking the balance.'];
      },
      quiz:[
        ['What is the largest input the empty store can accept with a 4 kWh internal limit and 80% charge efficiency?',['5 kWh','3.2 kWh','4 kWh'],0,'Divide the available internal space by 0.8. Five accepted kWh add four kWh to the stock.'],
        ['A 2 kWh internal stock faces a 3 kWh gap. At 90% delivery what reaches demand?',['2 kWh','1.8 kWh','2.7 kWh'],1,'The maximum deliverable amount is 0.9 × 2 = 1.8 kWh.'],
        ['A study ends with positive stock after starting empty. Why might delivered divided by accepted be below 72%?',['The stock is always a loss','The model has no charge losses','Some accepted energy remains stored'],2,'Compare matched starting and ending stocks before interpreting the observed ratio as complete-cycle efficiency.']
      ],
      transfer:'Start empty with a 4 kWh limit. Offer 5 kWh, then face a gap of only 0.9 kWh. Reconcile all energy terms and explain why the observed return is only 18%.',
      comparison:'Accept 5, lose 1 while charging and store 4 kWh. Withdraw 1 to deliver 0.9 and lose 0.1 kWh. The remaining 3 kWh accounts for the difference. Check 5 = 0.9 + 1.1 + 3. This is a partial cycle.'
    },
    {
      title:'Hybrid system evaluation',
      hook:'Solar and wind together generate exactly 32 kWh. Why might the theatre still miss part of its 32 kWh demand?',
      refs:[hybrid,storage,efficiency],
      lesson:['Follow the time order before ranking scenarios',
        'Return to the four-hour theatre. Baseline solar output is 2, 8, 6, 0 kWh. Wind profile 1 adds 6, 2, 2, 6 kWh. Profile 2 adds 2, 6, 6, 2 kWh. These one-hour series share timestamps. The rehearsal demands from module 2 are replaced by two full theatre schedules.',
        'Schedule 1 requires 8 kWh each hour. Schedule 2 moves 2 kWh from hour 4 to hour 2, giving 8, 10, 8, 6 kWh. Both sum to 32. Begin every run empty. No imports, exports or borrowing from later intervals are available.',
        'First allocate the smaller of available generation and demand to direct service. On a surplus use the internal capacity rule with charge efficiency 0.8. On a deficit use only the opening stock at delivery efficiency 0.9. Carry the closing stock to the next row. No rate limits or standing losses apply.',
        'Reconcile two identities. Demand equals direct service plus storage delivery plus unmet energy. Generation plus opening stock equals direct service plus storage delivery plus conversion losses, spill and closing stock. For the entire window intermediate stocks cancel.',
        'Report unmet energy by hour and in total, spill, losses and closing stock. Sensitivity to one multiplier is not a reliability estimate. Test more than one demand pattern and identify missing variation before drawing conclusions beyond these hours.'],
      worked:['Equal generation, unequal timing',
        'Use wind 1, schedule 1, baseline solar and a 4 kWh internal limit. Combined generation is 8, 10, 8, 6 kWh. Hours 1 and 3 balance. Hour 2 adds 1.6 kWh to stock. Hour 4 receives 1.44 kWh from storage. Unmet demand is 0.56 kWh.',
        'Now change only to wind 2. Generation is 4, 14, 12, 2 kWh. The first hour lacks 4 kWh before any surplus is available. Hour 2 offers 6 kWh. Five enter the conversion step, filling the store. One spills. The next 4 kWh surplus also spills.',
        'Hour 4 lacks 6 kWh before storage. Delivery of 3.6 leaves 2.4 kWh unmet. Total unmet is 4 + 2.4 = 6.4 kWh. Direct service is 22 kWh. Reconcile generation as 22 + 3.6 + 5 spill + 1.4 loss = 32 kWh.',
        'Return to wind 1 and change only to schedule 2. The four generation entries match the four demands, so there is no shortfall. Now scale the solar series to 75%. With schedule 2 the gaps are 0.5, 2, 1.5 and 0 kWh. The zero-shortfall conclusion depended on the resource case.',
        'Extend the comparison to all four combinations of schedules 1 and 2 and solar multipliers 100% and 75% with wind 1. Report the difference between schedules at each resource level. The benefit in these four hours need not persist under another weather sequence.'],
      task:'Use solar 2, 8, 6, 0 kWh multiplied by the chosen percentage. Wind 1 adds 6, 2, 2, 6 and wind 2 adds 2, 6, 6, 2. Demand 1 is 8, 8, 8, 8 and demand 2 is 8, 10, 8, 6. Start empty. Serve direct demand first. Store surplus at 80% and return energy at 90%. Predict total unmet energy.',
      controls:[['Wind profile (1 or 2)',1,1,2,1],['Demand schedule (1 or 2)',1,1,2,1],['Solar relative to baseline (%)',100,0,125,5],['Internal limit (kWh)',4,0,10,1]],
      cases:[[1,1,100,4],[2,1,100,4]],ask:'Total unmet energy (kWh)',unit:'kWh',
      calculate:values=>{
        const {rows,unmet,summary}=balance(values);
        return [unmet,summary+'\nAll hourly entries in kWh. Values displayed to at most six decimals.\n'+rows.map(([h,pv,w,d,start,direct,input,output,spill,gap,loss,end])=>
          'Hour '+h+' · solar '+pv+' + wind '+w+' · demand '+d+' · opening '+start+' · direct '+direct+' · charge input '+input+' · delivered '+output+' · spill '+spill+' · unmet '+gap+' · loss '+loss+' · closing '+end).join('\n')+'\nCheck supply and demand separately. Tiny residuals can arise from decimal display.'];
      },
      quiz:[
        ['Generation and demand both total 32 kWh. What additional information is essential to calculate the shortfall?',['Only the mean demand','Aligned hourly profiles, stock and conversion rules','Only the largest generator output'],1,'A surplus cannot travel back in time. State and efficiency determine how much can move forward.'],
        ['Which comparison isolates a demand shift?',['Wind 1 with schedule 1 versus wind 2 with schedule 2','Change the solar multiplier and demand together','Keep both resources and storage fixed while changing only the schedule'],2,'A controlled comparison changes one specified factor and starts from the same stock.'],
        ['A four-hour case has zero unmet energy. What conclusion is warranted?',['All four modelled demands were met under these assumptions','Every future interval will be served','The assumed solar input has been independently measured'],0,'Only the simulated window has been checked. Neither future weather nor data quality follows from the result.']
      ],
      transfer:'With wind 1 and a 4 kWh limit, compare the effect of switching demand schedules at 100% and 75% solar. Quote all four shortfalls and describe what you would need to generalise.',
      comparison:'At 100% the shortfall falls from 0.56 to 0 kWh. At 75% both schedules lack 4 kWh. The timing advantage disappears in this case. Seek longer aligned resource and demand records and test opening stock, losses and missing rate limits.'
    }
  ];
  const linkStyle='style="display:block;margin:1rem 0"';
  const inputStyle='style="width:100%;max-width:16rem;display:block;font:inherit;color:#fff;background:#091925;border:1px solid #9abaa9;padding:.65rem;box-sizing:border-box;border-radius:.5rem"';
  const intro=([title,...body])=>'<h1>'+title+'</h1><div class="read">'+body.map(p=>'<p>'+p+'</p>').join('')+'</div>';
  function unit(u,n){
    const id='EE204-M'+n;
    const link=(i,text)=>'<a class="ee-link" '+linkStyle+' href="#/lesson/EE204/'+id+'-L'+i+'">'+text+' →</a>';
    const get=key=>document.getElementById(id+'-'+key);
    const start='<section class="read"><h2>'+u.title+'</h2><p>'+u.hook+'</p>'+link(1,'Start module '+n)+link(4,'Check module '+n)+'</section>';
    function practice(){
      return `<h1>Test the theatre model</h1><p class="read">${u.task}</p>
        <form class="ai-form" id="${id}-lab" autocomplete="off">
          <fieldset><legend>Set the fictional inputs</legend>
          <div class="ee-actions"><button type="button" id="${id}-a">Use case A</button>
          <button type="button" id="${id}-b">Use case B</button></div>
          <p>These buttons replace the settings and clear the prediction. Download your result before changing a value.</p>
          ${u.controls.map(([label,value,min,max,step],j)=>`<label>${label}
            <input ${inputStyle} type="number" step="${step}" min="${min}" max="${max}" required value="${value}" name="v${j}"></label>
            <small>Range ${min} to ${max} · step ${step}</small>`).join('')}

          </fieldset>
          <label>${u.ask}<input ${inputStyle} type="number" min="0" step="any" name="prediction" required></label>
          <p>Use at least three decimal places for a repeating value. Accepted tolerance is ±0.0005 kWh. Keep the first result before changing a field.</p>
          <button type="submit" class="ee-primary">Check prediction</button>
        </form><section class="read" id="${id}-result"></section>
        <section class="read"><h2>Revision log</h2><p>Keep a result, change one assumption and check again. Explain why the two outcomes differ or agree. This log stays in the current lesson until you leave it.</p>
        <p id="${id}-count" role="status">No results kept.</p>
        <label for="${id}-revision">Reason for the change and one limitation. Omit personal details.</label>
        <textarea ${inputStyle} id="${id}-revision" maxlength="1600" rows="4"></textarea>
        <button type="button" id="${id}-pair" disabled>Download comparison</button>
        <button type="button" id="${id}-clear" disabled>Clear kept results</button>
        <div id="${id}-history"></div></section>`;
    }
    function assessment(){
      return `<h1>Defend your planning assumptions</h1><p class="read">Three independent checks. Explain the transfer case in your own words. Only the selected answers are scored.</p>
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
      <p>Rebuild the four hourly rows in a spreadsheet or a labelled text calculation. Preserve your input series, units, opening stock, equations, rounding choices and the two energy balances. Use the guided practice CSV to check your reconstruction. It contains values only. Keep the formulas in your own model.</p>
      <p>For each demand schedule compare baseline solar with a 75% case at fixed wind and storage. Repeat one baseline case with the other wind profile. Record a prediction, any correction and the largest hourly gap. Explain one limitation that could change the ranking and cite the sources of your methods.</p>
      <p>Keep the original and revised copies, including the comparison notes. Local files support independent study. Formal submission and review remain separate.</p></section>`;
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
    function download(kind,body,csv=false){
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([body],{type:csv?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}));
      a.download=id+'-'+kind+(csv?'.csv':'.txt');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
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
        download(kind,body);
      };
      box.append(save);h.focus();
    }
    function mount(){
      const lab=get('lab'),test=get('check');
      if(lab){
        const box=get('result'),inputs=u.controls.map((_,j)=>lab.elements.namedItem('v'+j));
        const guess=lab.elements.namedItem('prediction');
        const kept=[],history=get('history'),pair=get('pair'),note=get('revision');
        const update=()=>{
          pair.disabled=kept.length!==2||!note.value.trim();
          get('clear').disabled=!kept.length;
          get('count').textContent=kept.length===2?(note.value.trim()?'Comparison ready.':'Two results kept. Add your explanation to download the comparison.'):kept.length?'First result kept. Change a setting and keep the next result.':'No results kept.';
        };
        note.oninput=update;
        get('clear').onclick=()=>{
          kept.length=0;history.replaceChildren();note.value='';box.replaceChildren();update();inputs[0].focus();
        };
        pair.onclick=()=>{
          if(kept.length!==2||!note.value.trim())return;
          download('comparison',['Hephzibah Behulah University · '+id+'-L3',u.title,notice,
            ...kept.map((record,i)=>'Run '+(i+1)+'\\n'+record.text),
            'Revision rationale\\n'+note.value.trim(),...u.refs.map(pair=>pair.join(' · '))].join('\\n\\n'));
        };
        for(const [j,key] of ['a','b'].entries())get(key).onclick=()=>{
          inputs.forEach((field,k)=>field.value=u.cases[j][k]);
          guess.value='';box.replaceChildren();inputs[0].focus();
        };
        lab.oninput=()=>box.replaceChildren();
        lab.onsubmit=e=>{
          e.preventDefault();
          const values=inputs.map(field=>field.valueAsNumber);
          const [value,explain]=u.calculate(values),predicted=guess.valueAsNumber;
          const lines=[u.task,...u.controls.map(([label],j)=>label+' · '+values[j]),
            u.ask+' · Prediction '+predicted,
            'Result · '+value+' '+u.unit,explain];
          const label=Math.abs(predicted-value)<=0.000500000001?'Prediction matches':'Review your prediction';
          result(box,label,lines,'practice');
          if(n===4){
            const save=document.createElement('button');
            save.type='button';save.textContent='Download hourly CSV';
            save.onclick=()=>{
              const {rows}=balance(values);
              const columns=['wind_profile','demand_schedule','solar_percent','limit_kWh','charge_fraction','delivery_fraction',...header];
              const csv=[columns,...rows.map(row=>[...values,0.8,0.9,...row])].map(row=>row.join(',')).join('\\r\\n');
              download('hourly-'+values.join('-'),csv,true);
            };
            box.append(save);
          }
          if(kept.length===2)return;
          if(kept.length&&kept[0].key===values.join(',')){
            get('count').textContent='Change at least one model input for a second result.';return;
          }
          const keep=document.createElement('button');keep.type='button';keep.textContent='Keep this result';
          keep.onclick=()=>{
            const text=[label,...lines].join('\\n');
            kept.push({key:values.join(','),text});
            const details=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('p');
            summary.textContent='Run '+kept.length+' · '+value+' '+u.unit;
            body.textContent=text;body.style.whiteSpace='pre-wrap';body.style.overflowWrap='anywhere';
            details.append(summary,body);history.append(details);
            keep.remove();update();summary.focus();
          };
          box.append(keep);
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
  units.forEach((u,i)=>{window['EE204M'+(i+1)]=unit(u,i+1)});
})();
