// TR205 · Decision Modelling and Systems Mapping. Fictional library decisions.
(() => {
  'use strict';
  const readings=[
    ['Government Office for Science · Systems thinking toolkit','https://www.gov.uk/government/publications/systems-thinking-for-civil-servants/toolkit'],
    ['HM Treasury · Multi-criteria decision analysis','https://www.gov.uk/government/publications/green-book-supplementary-guidance-use-of-multi-criteria-decision-analysis/use-of-multi-criteria-decision-analysis-in-options-appraisal-of-economic-cases'],
    ['Government Data Quality Framework · Completeness and accuracy','https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework'],
    ['HM Treasury · Magenta Book on evaluation','https://www.gov.uk/government/publications/the-magenta-book/magenta-book-central-government-guidance-on-evaluation-html']
  ];
  const modules=[
    {
      title:'Stakeholders and boundaries',start:'Frame the library decision',sources:[0],
      goal:'Name the decision owner, define the affected population and test how a boundary changes a conclusion.',
      lead:'Whose time did the faster desk save?',
      terms:'Fictional Tideway Library lends recording kits. Its manager is considering a new collection desk. Compare the same 60 weekly collections under the current and proposed arrangements. Each borrower’s wait falls from 12 to 6 minutes. Staff preparation rises by 4 hours in total. Twenty accompanying helpers each spend 6 extra minutes arranging a visit.',
      notes:`<p>Build from TR105 by giving every claim an audience and evidence trail. Begin with a decision sentence. “At the next rota meeting, should the library manager pilot the new collection desk for one month, compared with keeping the current desk?” Separate who decides, who operates the change and who experiences it.</p>
        <h2>Make the boundary contestable</h2><ul><li>Borrowers want predictable access. A clock at the desk measures waiting but misses a failed journey.</li><li>Staff absorb preparation and corrections. Check shifts and displaced tasks with the rota lead.</li><li>Helpers may have little formal authority yet carry a new coordination burden. Offer an accessible way to challenge the estimate.</li><li>People unable to visit are absent from completed collections. Seek evidence from declined requests before generalising.</li></ul>
        <p>Specify the service, geography, observation period and counterfactual. Use a gain-positive ledger in person-minutes per week. Different people can lose time simultaneously. Count each person’s time once. Adding minutes treats them equally for this measure, which leaves differences in hardship unresolved.</p>
        <p>A narrow boundary may answer a legitimate question about one group. Label that question precisely. When decision authority and impact diverge, keep dissent in the brief even if the arithmetic is agreed.</p>`,
      reveal:['Could a shorter observed queue hide worse access?','Yes. People unable to use the new booking system might stop visiting. Keep refused and abandoned requests in a separate access log and compare the populations behind both averages.'],
      worked:'Reconcile three views of the same week',
      example:`<p>Borrowers save 60 × (12 − 6) = 360 person-minutes. Staff give up 4 × 60 = 240. Helpers lose 20 × 6 = 120. The desk appears to save six hours from the borrower perspective, two hours after staff time and zero after including helpers.</p>
        <h2>Ask what could change the sign</h2><p>Let h be extra minutes per helper. With 20 helpers the broad balance is 120 − 20h. At h = 6 it is zero. At h = 9 it is −60. Retain the component totals so that a zero balance cannot hide who gains and who loses.</p>
        <p>The estimate assumes stable demand, distinct minutes and no displacement beyond the stated extra work. Check whether the time measured for staff preparation already includes any helper time credited elsewhere to that same person.</p>`,
      question:['Do the 20 helpers imply 80 kit collections?','No. They accompany 20 of the 60 collections. Count people for time burdens and transactions for the service volume. Mixing the units invents demand.'],
      lab:'Change the lens and challenge the survey',
      experiment:'Keep the broad case. Switch boundaries without changing the assumed time per helper. Then restore the broad view and vary the number of helpers and their coordination time. Everyone in the ledger is fictional.',
      prompt:'Identify the decision owner and an affected group with little authority. Compare two boundaries, name one omitted outcome and propose a way to challenge the input before the rota meeting.',
      quiz:[
        ['Which role owns the stated decision?',['A borrower','The library manager','The stopwatch operator'],1,'The manager chooses whether to pilot. People affected by the decision still need a voice.'],
        ['In weekly minutes, what belongs in the ledger for four extra staff hours?',['−240','−4','+240'],0,'Convert hours to minutes and record extra work as time lost under the gain-positive convention.'],
        ['What is the broad result at 20 helpers losing nine minutes each?',['+180','+60','−60'],2,'Subtract staff time and 180 helper minutes from the 360 borrower gain.'],
        ['Which evidence helps detect exclusion?',['Only completed visits','Declined requests and abandoned bookings','The desk colour'],1,'Completed visits omit people who could no longer reach service.']
      ],
      brief:'Suppose 30 helpers each spend five extra minutes. Write a decision sentence, compare borrower-only and broad gains, calculate the break-even time per helper and record one unresolved objection.',
      model:'The manager could trial the desk against current service for one month. Borrowers gain 360 minutes per week. Including staff and helpers gives 360 − 240 − 150 = −30. The balance is zero at 120 / 30 = 4 minutes each. Even a positive balance could conceal an unacceptable barrier for helpers.'
    },
    {
      title:'Causal maps',start:'Trace feedback through the returns desk',sources:[0,3],
      goal:'Label directional hypotheses, classify loops, identify a delay and check a map against a two-week stock balance.',
      lead:'Why did the queue shrink and then come back?',
      terms:'A separate support queue begins with 30 open cases. Each week normally adds 20 new cases and 4 reopened cases and closes 24. A one-week response to backlog lifts closures to 32. The response can change the next week’s reopenings. Cases and kit collections have different denominators.',
      notes:`<p>Use quantities as nodes. Draw an arrow from a proposed driver to a response. A plus sign means raising the driver raises the response, holding other influences fixed. A minus means the opposite. Neither sign is a judgement about desirability.</p>
        <h2>Trace a small disturbance</h2><p>More backlog activates more response effort (+). More effort raises closures (+). More closures reduce backlog (−). Following the change around the loop reverses it. This is balancing feedback. Count the minus signs in a closed directed path. An odd count balances and an even count reinforces.</p>
        <p>Suppose rushed work increases reopenings next week. Backlog → effort (+), effort → reopenings (+), reopenings → backlog (+) gives reinforcing feedback. Under coached work the second sign might be negative instead. Mark the delay on that link. Neither loop label determines the size or timing of the total effect.</p>
        <p>A stock is the open count at an instant. Weekly additions and closures change that stock. Closing backlog equals opening backlog plus new cases and reopenings minus closures over the same week. A map suggests mechanisms. The numerical replay imposes one response in week one only, so it cannot forecast an indefinitely repeating feedback system.</p>`,
      reveal:['Does a positive association between effort and backlog show that effort caused the queue?','No. Larger queues may trigger extra effort. Demand surges could also affect both. Record the timing of the decision, compare similar weeks and check which tickets actually reopened.'],
      worked:'Test the delay with a stock balance',
      example:`<p>Without intervention each week ends at 30 because 20 + 4 − 24 = 0. With extra effort the first week ends at 30 + 20 + 4 − 32 = 22.</p>
        <h2>Replay the same opening from two hypotheses</h2><p>Rushed work leads to 16 total reopenings in week two. End at 22 + 20 + 16 − 24 = 34. Coached work leads to just one reopening. End at 22 + 20 + 1 − 24 = 19. Both first-week headlines would have reported eight fewer cases.</p>
        <p>Let r be total week-two reopenings. The revised stock is 18 + r. It ties the unchanged two-week baseline at r = 12. Remember to replace the normal four with r. Adding both would count normal reopenings twice.</p>`,
      question:['What evidence would distinguish a bad closure from new demand?','Use anonymised ticket links and an agreed reopening window. A fresh request for unrelated work is a new arrival. A return about the same unresolved fault belongs in the reopening flow.'],
      lab:'Edit the loop and replay the delay',
      experiment:'Switch between rushed and coached work. Change the additional closures and the delayed effect. Read the ordered links in text or inspect the diagram. Keep each case and download an editable SVG for the current map. Open it in a browser to inspect, or edit the labelled text and shapes in an SVG editor.',
      prompt:'Describe a full loop, its signs and its delay. Keep a second version with a different link assumption. Cite one observation that could contradict the revised map. Save the diagram and text record before leaving.',
      quiz:[
        ['Which variable is a stock?',['Weekly closures','Weekly new arrivals','Open cases at closing time'],2,'The backlog is counted at an instant. The other measures describe movement over an interval.'],
        ['A loop has signs +, +, −. What is its feedback type?',['Reinforcing','Balancing','Impossible to classify by signs'],1,'One negative link reverses a change as it travels around the loop.'],
        ['With eight extra closures in week one, what total week-two reopenings restore 30?',['12','8','4'],0,'Week two ends at 18 plus total reopenings. Eight is the increase above the normal four.'],
        ['What does a signed link establish by itself?',['A measured coefficient','A proven causal effect','A directional hypothesis'],2,'The diagram leaves magnitude, evidence quality and competing mechanisms open.']
      ],
      brief:'Model only four extra closures in week one and eight additional reopenings in week two. Give both ending stocks, compare with no response and explain which sign would change if coaching prevented returns.',
      model:'Week one closes 28 and ends at 26. Week two adds 20 new and 12 reopened, then closes 24 to finish at 34. That is four above baseline. A negative effort-to-reopenings link makes the delayed loop balancing.'
    },
    {
      title:'Competing options',start:'Separate eligibility from preference',sources:[1,0],
      goal:'Apply a mandatory floor before scoring, explain swing weights and locate the weight that changes a preferred option.',
      lead:'Can a high score excuse a missed requirement?',
      terms:'Three fictional desk options have projected reach and accuracy percentages. Current scores 50 and 100. Express scores 90 and 70. Assisted scores 75 and 90. Reach is the fraction of eligible requests served. Accuracy is correct kits among those served. The manager requires at least 90% accuracy before comparing value.',
      notes:`<p>First write what the service cannot compromise. Screen every option against the accuracy floor, including the status quo. A compensatory score lets one strength offset a weakness. Using it before a hard requirement could reward an option the decision maker cannot accept.</p>
        <h2>Make the value judgement visible</h2><p>For this classroom model the manager assigns linear value scales from 0 to 100 for both outcomes. Ask how much a complete swing from zero to full reach matters compared with a swing from zero to full accuracy. Allocate 100 points between those swings. If reach gets 60, use w = 0.60 and accuracy weight 1 − w = 0.40.</p>
        <p>Value = w × reach + (1 − w) × accuracy. The result is a preference score, not a probability that someone receives a correct kit. Retain the component outcomes. A higher score can hide a loss for one group.</p>
        <p>The sum assumes that a gain on one scale has the same value wherever the other scale sits. If reach matters only for accurate service, consider the joint outcome instead. Correct kits per eligible request equal reach as a fraction multiplied by accuracy conditional on service. Revisit weights if scales, objectives or stakeholders change.</p>`,
      reveal:['Would adding “requests processed” as a third criterion solve the problem?','With a fixed eligible population this count duplicates reach. It could increase the effective influence of reach without an explicit decision. Seek a distinct outcome such as burden on helpers.'],
      worked:'Challenge a ranking before recommending it',
      example:`<p>With 60% weight on reach, Current gives 0.6 × 50 + 0.4 × 100 = 70. Express gives 54 + 28 = 82. Assisted gives 45 + 36 = 81. Express has the largest score yet fails the 90% floor. Assisted leads the eligible pair.</p>
        <h2>Find the switching value</h2><p>Assisted minus Current is 25w − 10(1 − w) = 35w − 10. The tie is at w = 2/7, about 28.57%. Above that weight Assisted leads if both remain eligible. Changing the accuracy floor to 95 leaves only Current.</p>
        <p>For a separate joint measure, 200 eligible requests under Assisted imply 150 served and 135 correct. That is 67.5% of eligible demand. The 81-point score answers a different question. These figures are projections, not observed performance.</p>`,
      question:['What if the accuracy floor fell to 70 while reach weight stayed at 60%?','All three become eligible and Express leads by one point. Document who is authorised to change the floor and why. A sensitivity case does not change policy by itself.'],
      lab:'Change one value judgement at a time',
      experiment:'Keep the original policy. Change the reach weight to 28 and 29 while retaining the floor. Restore 60 and test a different accuracy requirement. Scores and eligibility appear separately. The explorer uses whole percentage weights.',
      prompt:'State which option is eligible and preferred in two cases. Explain a reversal, distinguish a policy change from a new observation and give one objection to the linear scales.',
      quiz:[
        ['Which option scores highest at 60% reach weight before screening?',['Express','Assisted','Current'],0,'Express scores 82. Eligibility is a separate question.'],
        ['Which options meet a 90% accuracy floor?',['Express and Assisted','Current and Assisted','Only Current'],1,'Equality qualifies. Assisted reaches 90, while Express reaches only 70.'],
        ['What is the exact tie weight between Current and Assisted?',['1/2','3/5','2/7'],2,'Set their difference 35w − 10 equal to zero. Rounding the weight first can change the ranking.'],
        ['What does 81 for Assisted represent?',['An observed accuracy percentage','A weighted value score','The number of delivered kits'],1,'Two projected attributes have been combined using a stated preference model.']
      ],
      brief:'At 40% reach weight and a 90% floor, score every option. Compare the preferred option with the highest joint correct-service rate. State an assumption that would justify revisiting your method.',
      model:'Current scores 80, Express 78 and Assisted 84. Express is ineligible. Assisted leads, and its joint rate of 67.5% also exceeds 50% and 63%. Agreement here does not validate the weights. If learners value access only when service is correct, test the joint outcome directly.'
    },
    {
      title:'Decision audit and revision',start:'Audit the pilot before expanding it',sources:[2,3,1],
      goal:'Bound an incomplete outcome, apply a predeclared rule and preserve a traceable decision as evidence changes.',
      lead:'Can the library claim 90% accuracy with ten missing checks?',
      terms:'A separate Assisted pilot issued 100 kits. Auditors confirmed 84 correct and 6 wrong. Ten checks are unresolved. All 100 belong in the denominator. The pilot rule requires at least 90 correct out of 100. It applies to this cohort only. No count of eligible requests was recorded.',
      notes:`<p>Give the decision a version, owner, date, alternatives and threshold. Label each input as an observation, assumption or preference. Keep the source, unit and reason for every revision. A projection in a ranking is not proof of an observed outcome.</p>
        <h2>Use bounds when records are missing</h2><p>The lower bound treats every unresolved kit as incorrect. The upper bound treats every unresolved kit as correct. These are possible extremes for the fixed cohort. They do not measure sampling uncertainty. If the lower bound meets the rule, the cohort passes. If the upper bound falls short, it fails. Otherwise the outcome is unresolved.</p>
        <p>Do not silently remove missing checks. The mix of unresolved cases may differ from the audited ones. Record why a check is absent and reconcile each recovered record to its original issue ID. Greater completeness alone cannot guarantee accurate coding.</p>
        <p>Separate the cohort decision from the expansion decision. A pass cannot establish population performance or show that Assisted caused an improvement. Compare similar eligible groups, document service mix, revisit the helpers’ burden and collect a denominator for reach before reranking.</p>`,
      reveal:['What would a future decision log contain?','For example, v1 records a hold, unresolved issue IDs and the audit lead. In v2 append the recovered counts, bounds, date, reason and decision. Retain v1 so another reviewer can reproduce the change.'],
      worked:'Recover enough evidence to change the decision',
      example:`<p>Among resolved checks 84 / 90 ≈ 93.33% are correct. Across all issued kits the possible range is 84% to 94%. Six of the ten missing kits must be correct to meet the rule. The audit lead records v1 as unresolved.</p>
        <h2>Two alternative audit returns</h2><p>In version 2A six correct and two wrong results arrive. That gives 90 correct, eight wrong and two unknown. The range is 90% to 92%, a pass even under the lower bound.</p>
        <p>In version 2B only three correct and five wrong results arrive. The range is 87% to 89%. Even two more correct results would fall short. Treat these as alternative histories from v1. Adding both would count the same original checks twice.</p>`,
      question:['Does a cohort pass show that reach was 75%?','No. A register of issued kits has no denominator of eligible requests. Retain 75% as an unverified planning assumption until eligible and unserved requests are counted.'],
      lab:'Keep an audit trail through alternative revisions',
      experiment:'Keep v1 with zero recovered records. Select eight recovered and vary how many are correct. Keep both worked alternatives. Test a complete audit. Changing the recovered total resets correct recoveries to zero. Each case starts from the original pilot.',
      prompt:'Give each saved case a version in your notes. Include the manager, an audit date, original and revised bounds, the decision and what remains unknown. Explain why the two revisions cannot be pooled.',
      quiz:[
        ['Which denominator belongs in the cohort rule?',['100 issued kits','90 resolved checks','84 known correct kits'],0,'The decision was defined over all issues. Excluding unresolved outcomes changes the question.'],
        ['At v1, how many further correct checks are required?',['Four','Six','Ten'],1,'The target is 90. Subtract the 84 already known correct.'],
        ['If eight results arrive with three correct, what is the upper bound?',['87%','90%','89%'],2,'There are 87 confirmed correct and two unknown. Even both correct would give only 89.'],
        ['What supports a claim that the desk caused improvement?',['A favourable weighted score','A credible comparison and evidence about other changes','Deleting the original decision'],1,'The observed cohort cannot reveal what would have happened under the old arrangement.']
      ],
      brief:'Draft a versioned decision brief. Seven checks return, five correct. State the bounds, decision and minimum additional evidence for a pass. Revisit the option screen and stakeholder boundary. Reference your editable map and a method source. Give the next review date, owner and reversal condition.',
      model:'v1 held at 84–94%. The new evidence gives 89 correct, eight wrong and three unresolved, hence 89–92%. Hold. One additional correct check would establish a cohort pass. Three further wrong checks would confirm failure. Keep the 90% floor and projected reach separate. Have the audit lead reconcile records before the next rota meeting. Attach the delayed reopening loop, test helper time and cite the Data Quality Framework before any expansion.'
    }
  ];
  const btn=(key,text)=>'<button type="button" id="map-'+key+'">'+text+'</button>';
  const select=(key,label,options)=>'<label>'+label+'<select id="map-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const range=(key,label,start)=>'<label>'+label+'<input style="width:100%" type="range" min="0" max="100" step="1" value="'+start+'" id="map-'+key+'"></label>';
  const archive='<h3>Case record</h3><p>Keep a case before changing the controls. Up to twelve snapshots fit in this record. Download before leaving.</p>'+
    btn('keep','Keep this case')+'<ol id="map-log"></ol>';


  const choices=(key,label,values)=>select(key,label,values.map(v=>[v,v]));
  const experiments=[
    select('lens','Whose time counts?',[[2,'All three groups'],[1,'Borrowers and staff'],[0,'Borrowers only']])+
      choices('helpers','Number of helpers',[20,0,10,30,40,60])+
      choices('minutes','Extra minutes per helper',[6,0,3,4,5,9,12]),
    select('mode','Response hypothesis',[[0,'Rushed work'],[1,'Coached work']])+
      choices('extra','Additional closures in week one',[8,4,12])+
      select('strength','Delayed effect',[[0,'Strong'],[1,'Moderate'],[2,'Small']])+
      '<p>Strong, moderate and small add 12, 8 or 4 reopenings for rushed work, or prevent 3, 2 or 1 for coached work. Choose each assumption independently.</p>'+
      '<div id="map-picture"></div>'+btn('svg','Download editable map (.svg)'),
    range('weight','Reach swing weight (%)',60)+
      choices('floor','Minimum accuracy (%)',[90,70,80,95,100]),
    choices('found','Recovered checks',[0,1,2,3,4,5,6,7,8,9,10])+
      choices('correct','Correct among recovered',[0])
  ];
  const by=key=>document.getElementById('map-'+key);
  const number=key=>Number(by(key).value);
  function boundary(show){
    const lens=number('lens'),h=number('helpers'),m=number('minutes');
    const net=360-(lens>=1?240:0)-(lens===2?h*m:0);
    show([['Borrowers only','Borrowers and staff','All three groups'][lens]+' · '+h+' helpers at '+m+' extra minutes.',
      'Weekly person-minutes · borrowers +360, staff −240, helpers −'+h*m+'.',
      'Selected balance '+net+' person-minutes per week. Excluded groups still experience the changes.',
      h?'Broad break-even at '+(120/h).toFixed(2)+' minutes per helper.':'No helper time in this case. Broad gain stays at 120 minutes.']);
  }
  function diagram(coached,extra,reopen){
    const mode=coached?'Coached':'Rushed',sign=coached?'−':'+';
    const result=30-extra+reopen-4;
    const desc='Backlog increases response. Response increases closures, reducing backlog. '+
      mode+' work '+(coached?'reduces':'increases')+' next-week reopenings, which add to backlog.';
    const node=(x,y,label)=>'<rect x="'+(x-69)+'" y="'+(y-23)+'" width="138" height="46" rx="9" fill="#163751"/>'+
      '<text x="'+x+'" y="'+(y+6)+'" fill="white">'+label+'</text>';
    const edge=(path,x,y,label)=>'<path d="'+path+'" stroke="#144c62" stroke-width="3" fill="none" marker-end="url(#map-tip)"/>'+
      '<text x="'+x+'" y="'+y+'" font-size="26">'+label+'</text>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="478" viewBox="0 0 420 478" style="max-width:100%;height:auto" role="img" aria-labelledby="map-title map-desc" lang="en">'+
      '<title id="map-title">'+mode+' response model</title><desc id="map-desc">'+desc+'</desc>'+
      '<defs><marker id="map-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#144c62"/></marker></defs>'+
      '<rect width="420" height="478" rx="16" fill="#f3faf9"/><g text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#12364c">'+
      node(210,47,'Backlog')+node(210,159,mode+' effort')+node(92,313,'Closures')+node(328,313,'Reopenings')+
      edge('M210 71 V134',232,112,'+')+edge('M173 183 L92 288',109,232,'+')+
      edge('M247 183 L328 288',312,230,sign)+edge('M47 289 V47 H139',72,112,'−')+
      edge('M373 289 V47 H281',348,112,'+')+
      '<text x="231" y="266">+1 week</text><text x="210" y="370">Week 1 · '+(24+extra)+' closures</text>'+
      '<text x="210" y="407">Week 2 · '+reopen+' reopenings</text>'+
      '<text x="210" y="447">Ending backlog · '+result+' cases</text></g></svg>';
  }
  function loops(show){
    const coached=number('mode'),extra=number('extra'),level=number('strength');
    const r=4+(coached?[-3,-2,-1]:[12,8,4])[level],end=30-extra+20+r-24;
    const svg=diagram(coached,extra,r);
    by('picture').innerHTML=svg;
    by('svg').onclick=()=>{
      try{
        const file='TR205-M2-L3-'+(coached?'coached':'rushed')+'-'+extra+'-'+r+'.svg';
        const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
        const link=document.createElement('a');link.download=file;link.href=url;link.click();
        setTimeout(()=>URL.revokeObjectURL(url),30000);
        by('status').textContent='Download requested. Open '+file+' to check the map. Edit a copy and retain the original.';
      }catch{by('status').textContent='Copy the signed links and balances below into a text editor.'}
    };
    show([(coached?'Coached':'Rushed')+' response · '+extra+' extra closures · '+['strong','moderate','small'][level]+' delayed effect.',
      'Backlog → effort (+) → closures (+) → backlog (−). Balancing.',
      'Backlog → effort (+) → reopenings ('+(coached?'−':'+')+', one-week delay) → backlog (+). '+(coached?'Balancing.':'Reinforcing.'),
      'Week 1 · 30 + 20 + 4 − '+(24+extra)+' = '+(30-extra)+' cases.',
      'Week 2 · '+(30-extra)+' + 20 + '+r+' − 24 = '+end+' cases.',
      'Difference from 30 without intervention · '+(end-30)+' cases. Each arrow is a hypothesis.']);
  }
  function rank(show){
    const w=number('weight'),floor=number('floor');
    const rows=['Reach weight '+w+'% · accuracy weight '+(100-w)+'% · minimum accuracy '+floor+'%.'];
    let best=-1,winners=[];
    for(const [name,reach,accuracy] of [['Current',50,100],['Express',90,70],['Assisted',75,90]]){
      const score=reach*w+accuracy*(100-w),ok=accuracy>=floor;
      rows.push(name+' · '+(score/100).toFixed(2)+' points · '+(ok?'eligible':'excluded')+' · joint correct service '+(reach*accuracy/100)+'%.');
      if(!ok||score<best)continue;
      if(score>best)winners=[];
      winners.push(name);best=score;
    }
    show(rows.concat('Preferred among eligible · '+winners.join(' and ')+'.'));
  }
  function audit(show){
    const got=number('found'),select=by('correct');
    if(select.options.length!==got+1){
      select.replaceChildren();
      for(let j=0;j<=got;j++)select.add(new Option(String(j),String(j)));
      select.value='0';
    }
    const yes=number('correct'),known=84+yes,wrong=6+got-yes,left=10-got,upper=known+left;
    const decision=known>=90?'Pass':upper<90?'Fail':'Unresolved';
    show(['From v1 · recovered '+got+' of 10, including '+yes+' correct.',
      known+' correct + '+wrong+' wrong + '+left+' unknown = 100 issued.',
      'Possible accuracy '+known+'% to '+upper+'% · '+decision+'.',
      decision==='Pass'?'Already at the cohort threshold or above.':decision==='Fail'?'Even all remaining checks correct cannot reach 90.':
        'Need at least '+(90-known)+' more correct among '+left+' remaining.',
      'Reach is still unknown. Preserve prior decisions before changing the inputs.']);
  }
  function practice(i){
    const log=[],output=by('output');
    let current='';
    function show(rows){
      current=rows.join(' ');
      output.replaceChildren();
      for(const row of rows){
        const p=document.createElement('p');p.textContent=row;output.append(p);
      }
      by('status').textContent='';
    }
    const run=()=>[boundary,loops,rank,audit][i](show);
    for(const input of document.querySelectorAll('#map-controls input,#map-controls select')){
      input.oninput=run;
    }
    run();
    by('keep').onclick=()=>{
      if(log.length===12){by('status').textContent='Twelve cases kept. Download your record before restarting.';return}
      if(!log.includes(current)){
        log.push(current);
        const item=document.createElement('li');item.textContent=current;by('log').append(item);
        by('status').textContent='Case '+log.length+' kept in this tab.';
      }else by('status').textContent='Already in your record.';
    };
    return ()=>['Current case',current,'Kept cases',...log.map((s,j)=>(j+1)+'. '+s)];
  }
  function assessment(m){
    let attempt=0,feedback=[];
    const form=by('questions'),panel=by('feedback');
    const chosen=j=>form.elements['item'+j];
    const clear=()=>{feedback=[];panel.replaceChildren();by('status').textContent=''};
    form.oninput=clear;
    by('note').oninput=clear;
    form.onsubmit=event=>{
      event.preventDefault();clear();
      const missing=m.quiz.findIndex((q,j)=>!chosen(j).value);
      if(missing!==-1){
        panel.textContent='Choose an answer for each item.';
        chosen(missing)[0].focus();return;
      }
      if(!by('note').value.trim()){
        panel.textContent='Write your own explanation before checking.';
        by('note').focus();return;
      }
      let score=0;
      feedback=m.quiz.map(([q,options,key,why],j)=>{
        const correct=Number(chosen(j).value)===key;
        if(correct)score++;
        return (j+1)+'. '+(correct?'Correct. ':'Review. ')+options[key]+'. '+why;
      });
      feedback.unshift('Attempt '+(++attempt)+' · '+score+'/4 choices · Unscored writing');
      feedback.push('Review your own response. '+m.model,'Change a choice or your note and check again to retry.');
      for(const row of feedback){
        const p=document.createElement('p');p.textContent=row;panel.append(p);
      }
    };
    return ()=>[...m.quiz.map(([q,options],j)=>q+' — '+(options[chosen(j).value]||'[unanswered]')),
      ...(feedback.length?feedback:['Unchecked draft'])];
  }
  function build(m,i){
    const id='TR205-M'+(i+1),refs=m.sources.map(j=>readings[j]);
    const link=(n,title)=>'<a class="ee-link" href="#/lesson/TR205/'+id+'-L'+n+'">'+title+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(i+1)+' self-check')+'</section>';
    const sources='<h2>Further reading</h2><p>These sources inform the method. The library, observations and decision rules in this course are fictional.</p><ul>'+
      refs.map(([title,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([question,answer])=>'<details class="ai-day"><summary>'+question+'</summary><p>'+answer+'</p></details>';
    const note=label=>'<label>'+label+'<textarea id="map-note" rows="6" maxlength="4000" autocomplete="off"></textarea></label>';
    function layout(n){
      if(n<1||n>4)return '';
      let title,body;
      if(n===1){title=m.lead;body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+sources}
      else if(n===2){title=m.worked;body=m.example+reveal(m.question)}
      else{
        const play=n===3;
        title=play?m.lab:m.title+' · Evidence check';
        const controls=play?'<p>'+m.experiment+'</p><div id="map-controls">'+experiments[i]+'</div>'+
          '<div id="map-output" role="status" aria-atomic="true"></div>'+archive+note(m.prompt):
          '<form id="map-questions" novalidate>'+m.quiz.map(([q,options],j)=>
            '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((text,k)=>
              '<label><input type="radio" name="item'+j+'" value="'+k+'"> '+text+'</label>').join('')+'</fieldset>').join('')+
            note(m.brief)+'<button>Check my reasoning</button><div role="status" id="map-feedback"></div></form>';
        body='<p>Use invented situations only. This exercise carries no credit. Entries clear on leaving or reloading. Download before leaving and reopen the text in a local editor. Nothing is submitted.</p>'+
          '<div class="ai-form" id="map-task" data-step="'+n+'">'+controls+
          btn('save','Download text record')+'<p role="status" id="map-status"></p></div>';
      }
      return '<h1>'+title+'</h1><section class="read"><p>'+id+' · '+m.title+'</p><p><strong>Model</strong> · '+m.terms+'</p>'+body+'</section>';
    }
    function after(n){
      return '<div class="read">'+(n>1?link(n-1,'Previous lesson'):'')+
        (n<4?link(n+1,['','Study the worked case','Explore the model','Check your evidence'][n]):link(1,'Review the method'))+'</div>';
    }
    function mount(){
      const task=by('task');
      if(!task)return;
      const n=Number(task.dataset.step),lesson=id+'-L'+n;
      const gather=n===3?practice(i):assessment(m);
      by('save').onclick=()=>{
        const record=['Hephzibah Behulah University · Trading · TR205 Decision Modelling and Systems Mapping',
          lesson+' · '+m.title+' · Fictional decision model · No credit',m.terms,
          ...(n===3?[m.experiment]:[]),...gather(),n===3?m.prompt:m.brief,by('note').value||'[not entered]',
          'Method sources',...refs.map(([title,url])=>title+' · '+url)];
        try{
          const url=URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          const link=document.createElement('a');link.download=lesson+'.txt';link.href=url;link.click();
          setTimeout(()=>URL.revokeObjectURL(url),30000);
          by('status').textContent='Download requested. Open '+link.download+' in a text editor to review or revise your record.';
        }catch{by('status').textContent='Copy the visible results and notes to your text editor before leaving.'}
      };
    }
    return {start,layout,after,mount};
  }
  modules.forEach((m,j)=>{window['TR205M'+(j+1)]=build(m,j)});
})();
