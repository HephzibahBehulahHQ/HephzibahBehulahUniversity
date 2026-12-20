// TR202 · Trading Research and Risk Controls. Closed fictional exercises only.
(() => {
  'use strict';
  const warning='Paper research only. Every record, scenario, cost and limit is invented. No market data, personal inputs, orders, financial recommendations or promised outcomes. ';
  const readings=[
    ['CFA Institute · Backtesting and Simulation','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/backtesting-and-simulation'],
    ['Government Data Quality Framework · Completeness and accuracy','https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework'],
    ['CFA Institute · Explicit and implicit trading costs','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/trading-costs-and-electronic-markets'],
    ['CFA Institute · Measuring and Managing Market Risk','https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/measuring-managing-market-risk'],
    ['CFA Institute contributor · Peak-to-trough drawdowns','https://rpc.cfainstitute.org/blogs/enterprising-investor/2013/sculpting-investment-portfolios-maximum-drawdown-and-optimal-portfolio-strategy'],
    ['Basel Committee · Stress testing principles','https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30'],
    ['EBA · Guidelines on institutions’ stress testing, reverse stress definition (PDF, p. 14)','https://www.eba.europa.eu/documents/10180/2282644/2b604bc8-fd08-4b17-ac4a-cdd5e662b802/Guidelines%20on%20institutions%20stress%20testing%20%28EBA-GL-2018-04%29.pdf#page=14']
  ];
  const modules=[
    {
      title:'Data quality and survivorship',start:'Rebuild the original cohort',sources:[0,1],
      goal:'Reconstruct a point-in-time cohort, reconcile an exit and quantify the distortion from filtering on end-of-period survival.',
      lead:'How did a losing cohort become a positive headline?',
      terms:warning+'The Quartz archive tracks four paper series A, B, C and D. All start period 1 at 100 points. A, B and C end at 112, 104 and 92. D closes early with 60 points and a later settlement of 12 before period end. A new series E begins mid-period.',
      notes:`<p>Build from TR102 by separating a claim from its supporting ledger. The question is the mean one-period percentage change for all series present at the start, weighted equally at that date. Decide the inclusion rule before looking at outcomes. A period-end list answers a different question.</p>
        <h2>Make a point-in-time register</h2><p>For each ID store the effective start, exit date, observation date, release date, version, source and units. Keep an exit row and its settlement record. Check duplicate IDs, missing periods, unit changes and revisions before calculating. A missing value does not establish a zero return.</p>
        <p>Survivorship bias enters when a later survival condition determines the earlier sample. Removing a poor exit raises this mean. Removing a strong exit could lower it. Look-ahead bias is broader. It includes using a revision in a simulated decision before the revision became available.</p>
        <p>For this audit a point received early stays at its face value through the end. Include every settlement once and assume no other distributions or costs. Use 100 × (ending value / starting value − 1). The common starting value makes each point of change numerically equal to one percentage point of that series’ return.</p>`,
      reveal:['Why can the settlement enter the outcome but not the opening decision?','The archive can use later evidence to measure what happened by period end. An opening decision must use only information released by the opening cutoff. Record the two timestamps separately.'],
      worked:'Audit the missing fourth row',
      example:`<p>A, B and C change by +12%, +4% and −8%. Their mean is 8 / 3 ≈ +2.67%. D ends with 60 + 12 = 72 points, a change of −28%. The full mean is (12 + 4 − 8 − 28) / 4 = −5%. Check it by comparing the combined 380 ending points with the original 400.</p>
        <h2>Describe the error on its own scale</h2><p>The survivor mean exceeds the cohort mean by about 7.67 percentage points. E lacks the required starting observation. Adding E to replace D would alter the cohort and its exposure period.</p>
        <p>Before verifying the settlement, suppose the case file establishes only a range from 0 to 40. For settlement z the full mean is (z − 32) / 4 percent, between −8% and +2%. A positive headline would require z above 32. Record this as sensitivity to incomplete evidence.</p>`,
      question:['Would carrying D at its opening 100 be neutral?','It imposes a zero return without evidence. The resulting full mean becomes +2%, seven percentage points above the reconciled −5%.'],
      lab:'Change the inclusion rule and settlement evidence',
      experiment:'Keep the original cohort with the documented settlement of 12. Compare a survivors-only extract and an unsupported zero-return substitution. Restore the full cohort and test settlement assumptions of 0, 32 and 40. Only 12 is documented in this fictional file.',
      prompt:'Identify the estimand, retained IDs, exclusion rule, settlement evidence, change in percentage points and one check for duplicates or revised observations.',
      quiz:[
        ['Which IDs belong to the start cohort?',['A, B and C','A, B, C and D','A, B, C and E'],1,'D existed at the start. E began later and lacks a full-period observation.'],
        ['What is the documented ending value for D?',['72 points','60 points','100 points'],0,'Add the 12 settlement to the 60 closure value once.'],
        ['How much higher is the survivor mean than the reconciled mean?',['2.67 percentage points','5 percentage points','About 7.67 percentage points'],2,'Subtract −5 from 8 / 3. Round only after subtracting.'],
        ['Which item would contaminate a simulated opening decision?',['A timestamped opening list','A correction released after the opening cutoff','An ID assigned before the period'],1,'Information must have been available at the time of the simulated decision.']
      ],
      brief:'Suppose D closed at 60 and a revised archive instead verifies 24 more points before the end. Calculate the full mean and the survivor gap. Document how you would preserve both versions.',
      model:'D ends at 84, down 16%. The full mean is (8 − 16) / 4 = −2%. The survivor gap is about 4.67 percentage points. Keep the prior file, release time, reason for revision and reconciliation to the exit ID. Do not feed the later correction into the opening rule.'
    },
    {
      title:'Backtest assumptions',start:'Audit the replay clock',sources:[0,2],
      goal:'Specify a reproducible historical replay, reject unavailable labels and reconcile gross points, transition costs and a declared comparison.',
      lead:'Could the model have known that label in time?',
      terms:warning+'Six fictional intervals change by +3, −4, +5, +2, −1 and +2 points. An archived activity flag reads 1, 1, 0, 1, 0, 0. A one includes that interval’s full point change. A zero contributes nothing. The fourth flag was released after its interval began.',
      notes:`<p>A backtest applies specified rules to earlier observations. Here the activity flags are supplied test inputs. There is no rule for predicting prices. Before replay, write the data version, decision cutoff, exposure convention, missing-data rule, cost convention and comparison series.</p>
        <h2>Keep a timing ledger</h2><p>Separate the time a value describes from the time it became available. A flag must be known by the interval start. In the compliant classroom replay an unavailable flag becomes zero for that interval. Later publication cannot rewrite the recorded decision. Keep the unchecked archive as an error demonstration.</p>
        <p>Begin and end inactive. Charge c points for every change between zero and one, including initial activation and terminal reset. Consecutive ones need no extra switch. Gross points equal the sum of included changes. Net points equal gross minus switches times c. Exposure stays fixed. These additive points are not compounded percentage returns.</p>
        <p>Use a comparison that includes every interval with the same unit exposure and cost per switch. Different activity counts still imply different exposure. Before testing a new hypothesis, reserve later data and freeze the rule. Repeatedly adjusting after viewing the reserve makes it part of development.</p>`,
      reveal:['Is a cost-free sensitivity case adequate evidence?','It isolates the gross arithmetic. The reported result also needs a stated cost model, its omissions and alternative assumptions. This exercise omits variable costs, timing uncertainty beyond the flagged release and market impact.'],
      worked:'Reconcile the archived and cutoff-safe ledgers',
      example:`<p>At 0.5 points per switch the unchecked archive includes intervals 1, 2 and 4. Gross is 3 − 4 + 2 = 1. Four switches cost 2. Net is −1. This result uses a late flag and cannot support the original timing claim.</p>
        <p>Apply the cutoff. The flags become 1, 1, 0, 0, 0, 0. Gross is −1. Two switches cost 1. Net is −2. Removing the late contribution costs two gross points but also removes one point of charges. Net changes by just one point.</p>
        <h2>Rebuild the comparator</h2><p>All six changes sum to 7. Initial activation and terminal reset cost 1 together, leaving 6. The valid replay trails by 8 points. Six invented observations, different exposure and a simple cost rule offer no basis for a forecast.</p>`,
      question:['What happens if each switch costs one point?','The invalid archive nets 1 − 4 = −3. The valid replay nets −1 − 2 = −3. Equal totals can hide a timing violation. Review the event record even when the headline matches.'],
      lab:'Replay the six intervals',
      experiment:'Keep the cutoff-safe case and the unchecked case. Vary only the charge. Compare the interval contributions, switch count and net difference from the six-interval comparator. The unchecked case is always flagged as invalid.',
      prompt:'Write a protocol with timestamps, treatment of late data, comparator, gross and net results and one omitted implementation cost. State which run is unusable and why.',
      quiz:[
        ['Which flag fails the availability test?',['First','Second','Fourth'],2,'Its release followed the start of the interval whose change it would include.'],
        ['How many switches does the valid flag sequence contain?',['One','Two','Four'],1,'It starts inactive, turns on before interval one and off before interval three.'],
        ['At a charge of 0.5 what is the valid net?',['−2 points','−1 point','+1 point'],0,'Gross is −1 and two switches consume another point.'],
        ['Why freeze a rule before inspecting a reserved period?',['To guarantee accuracy','To remove all costs','To reduce tuning to those outcomes'],2,'Using the reserved period to choose the rule undermines an independent evaluation.']
      ],
      brief:'At 0.25 points per switch, compare both versions and the all-interval series. Explain why a favourable comparison could still be misleading.',
      model:'The unchecked archive nets 0, the valid replay −1.5 and the comparator 6.5. The valid gap is −8. Even a favourable gap on other invented data could reflect unequal exposure, hindsight or omitted costs.'
    },
    {
      title:'Position sizing and drawdown',start:'Test a fictional exposure control',sources:[3,4],
      goal:'Check a predefined paper exposure against a model loss limit. Rebuild a running peak and distinguish drawdown from final change.',
      lead:'How can a positive finish hide a deep decline?',
      terms:warning+'A laboratory record starts at 100 points. Choose only preset copies of a synthetic exposure. Cumulative point changes per copy at times 0 through 4 are 0, +5, −6, −0.5 and +4. There are no deposits, withdrawals or resizing during a replay.',
      notes:`<p>Position size here means the number of copies assigned in a frozen test file. These copies have identical changes. Multiplying a single path creates no independent evidence. The laboratory screens each file against a hypothetical loss of 5 points per copy plus 1 point per copy of friction. Its arbitrary limit is 12 points. Equality passes this check.</p>
        <h2>Distinguish two tests</h2><p>The scenario check multiplies copies by assumed loss plus friction per copy. It answers a question about an imposed event. The separate observed path marks the file at 100 plus copies times each cumulative change. Do not apply those cumulative changes as repeated increments. The displayed path already includes its own assumed costs.</p>
        <p>At time t the running peak is the highest recorded level through t. Define positive drawdown as 100 × (peak − current level) / peak. Maximum drawdown is the largest of those declines. The earlier peak must precede or coincide with the current observation. A future record cannot serve as an earlier peak.</p>
        <p>The arbitrary control is a test of assumptions. A larger shock or cost can exceed it. The recorded maximum uses only the supplied observations. It cannot establish the largest decline between observations or bound future losses.</p>`,
      reveal:['Why is the scenario limit different from a drawdown limit?','One is a point loss under an imposed shock. The other tracks percentage declines from changing historical peaks. A rule covering one need not cover the other.'],
      worked:'Recreate the peak before computing the decline',
      example:`<p>With two copies, levels are 100, 110, 88, 99 and 108. Peaks are 100, 110, 110, 110 and 110. Drawdowns are 0%, 0%, 20%, 10% and about 1.82%. Maximum drawdown is 22 / 110 = 20%, even though the final level is 8% above the start.</p>
        <h2>Keep the denominator visible</h2><p>Recovering from 88 to 110 requires 22 / 88 = 25% of the trough level. The same 22-point distance has two different percentage denominators. Recovery has not occurred by the final observation.</p>
        <p>The baseline shock test gives 2 × (5 + 1) = 12 points, exactly at the limit. Replacing the imposed five-point loss with eight changes this to 18. The first result cannot guarantee the second. Keep failed files as evidence of the control’s behaviour.</p>`,
      question:['Would doubling copies exactly double this maximum drawdown percentage?','From one to two copies, the point drop doubles from 11 to 22. The peak also changes from 105 to 110. The percentages move from about 10.48% to 20%.'],
      lab:'Compare the control with the full path',
      experiment:'Keep the two-copy base record. Vary only the shock and verify that the observed path stays fixed. Then compare one, two and three copies. The zero-copy record is a check on the model arithmetic. A failed file remains visible for audit.',
      prompt:'Identify a peak, subsequent trough and denominator. Contrast the maximum and final drawdowns. Explain why a passing shock check cannot certify the path.',
      quiz:[
        ['Which peak applies at level 88 in the two-copy record?',['110','100','108'],0,'The running maximum through time two is 110. The later value of 108 is unavailable then.'],
        ['What is the maximum two-copy drawdown?',['22%','20%','12%'],1,'Divide the 22-point fall by its prior peak of 110.'],
        ['What rise takes 88 back to 110?',['20%','22%','25%'],2,'Measure the gain relative to 88. The peak denominator belongs to the decline calculation.'],
        ['What does a 12-point scenario result establish?',['No larger loss is possible','The file meets this specified limit under these assumptions','The final value must be positive'],1,'A fixed shock test does not cover every path or every unmodelled event.']
      ],
      brief:'Audit the three-copy record under the base shock. Give the point loss, control status, peak, trough, maximum drawdown and final level. Explain why the two tests should appear separately.',
      model:'The assumed loss is 18 points, six above the limit. The peak is 115 and the trough 82. The 33-point fall is about 28.70% of the peak. The final level is 112. A positive finish does not erase the earlier decline or the failed scenario.'
    },
    {
      title:'Stress testing and reporting',start:'Build a scenario and reverse the question',sources:[5,6,3],
      goal:'Reconcile joint shocks, locate a breach boundary and produce a paper research report that can be independently checked.',
      lead:'What combination breaks a control that passed each test alone?',
      terms:warning+'A separate classroom file contains three copies of block X and two of block Y. Let x and y be adverse point changes per copy. A file-wide disruption cost f applies once. Scenario loss L = 3x + 2y + f. The limit is 25 points. A breach means strictly above 25.',
      notes:`<p>Define the purpose before choosing shocks. A sensitivity check varies one driver while holding the others fixed. A joint scenario specifies several changes together. This classroom model adds losses and includes a single disruption charge. It supplies neither event probabilities nor an empirical dependence model.</p>
        <h2>Work backwards from a failure</h2><p>Reverse stress testing starts with an unacceptable outcome and asks which assumptions would produce it. For fixed y and f the equality boundary is x = (25 − 2y − f) / 3. Values strictly above it breach. If the boundary is negative, even zero X loss already breaches. Compare unrounded totals before formatting.</p>
        <p>The controls below restrict shocks to whole points. The smallest nonnegative integer breach is one above the floor of the boundary, with a lower limit of zero. If the control offers no such value, report that it lies outside the available grid. A scenario grid cannot establish that every plausible failure is covered.</p>
        <h2>Record the challenge</h2><p>Give the report a version, data cutoff, objective, owner role and independent reviewer role. Show component losses, cost convention, limit, missing mechanisms and which assumption to challenge next. Keep breaches in the research file. This is a classroom adaptation of stress-testing principles, with no claim of regulatory compliance.</p>`,
      reveal:['Why avoid a probability claim about the worst displayed row?','The grid was chosen for teaching. It contains no sampling model, event frequency or evidence that its largest loss is the largest possible.'],
      worked:'One charge, two adverse changes',
      example:`<p>With x = 5, y = 4 and f = 3, test X alone at 15 + 3 = 18. Test Y alone at 8 + 3 = 11. Both pass separately. The joint loss is 15 + 8 + 3 = 26, a breach of one point. Adding 18 and 11 directly would count the file-wide charge twice.</p>
        <h2>Find the first breach</h2><p>Hold y = 4 and f = 3. The boundary for x is (25 − 8 − 3) / 3 = 14/3. At x = 4 the loss is 23. At x = 5 it is 26. The first integer breach is five.</p>
        <p>Remove the charge in a separate sensitivity run. The same joint changes now give 23. The verdict depends on the disruption assumption. Document why the cost was included and what evidence could change it.</p>`,
      question:['At y = 5 and f = 3, does x = 4 breach?','No. The loss is 12 + 10 + 3 = 25. Equality is allowed, so the first integer breach is five. A different comparison operator would change the verdict.'],
      lab:'Build a paper stress register',
      experiment:'Keep the joint case and each single-driver case. Preserve the cost when turning off one driver. Test equality, then change the cost. The reverse check holds Y and cost fixed and searches for the first whole X shock that breaches.',
      prompt:'Record the model version, single and joint results, reverse boundary, effect of cost and one missing mechanism. Name a reviewer role and a trigger for repeating the audit.',
      quiz:[
        ['What is the base joint loss?',['26 points','29 points','23 points'],0,'Add 15 and 8 plus the shared charge of three exactly once.'],
        ['Why can both individual tests pass while the joint test fails?',['One block disappears','The two contributions accumulate against one limit','The model assigns a probability'],1,'The shared limit applies to the whole file. Neither single-driver case includes both losses.'],
        ['What happens at exactly 25?',['Automatic breach','Insufficient data','Pass at the boundary'],2,'The preset condition is strictly greater than 25. Test equality explicitly.'],
        ['Which conclusion is supported by a breach?',['The event is likely','This combination exceeds the stated model limit','All possible losses are known'],1,'A constructed scenario demonstrates conditional exposure without establishing a frequency or exhaustive maximum.']
      ],
      brief:'Write a paper-only research memo for x = 4, y = 5 and f = 3, then increase f to 6. Reconcile both outcomes and reverse thresholds. Cite one method source. Include a cohort check, a replay timing check and one drawdown limitation from earlier modules. State what evidence would trigger revision.',
      model:'Version one gives 25, a pass, and the first whole X breach is 5. Version two gives 28, a breach, and the first whole X breach is 4. Cite the Basel Committee for documentation principles. Retain the exited series, reject the late flag and note that sampled drawdown misses between-record movement. Recheck if the disruption estimate changes. No real-world action follows from these fictional totals.'
    }
  ];
  const btn=(key,text)=>'<button type="button" id="risk-'+key+'">'+text+'</button>';
  const select=(key,label,options)=>'<label>'+label+'<select id="risk-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const archive='<h3>Case record</h3><p>Keep a case before changing the controls. Up to twelve snapshots fit in this record. Download before leaving.</p>'+
    btn('keep','Keep this case')+'<ol id="risk-log"></ol>';



  const choices=(key,label,values)=>select(key,label,values.map(v=>[v,v]));
  const experiments=[
    select('sample','Archive rule',[[0,'Keep start cohort'],[1,'Survivors only'],[2,'Assume zero return for D']])+
      choices('settle','Settlement for D (points)',[12,0,8,24,32,40]),
    select('timing','Flag availability',[[0,'Respect cutoff'],[1,'Ignore late flag timing']])+
      choices('cost','Points per switch',[0.5,0,0.25,0.75,1,2]),
    choices('copies','Preset file copies',[2,0,1,3])+
      choices('shock','Scenario loss per copy before friction',[5,0,3,8,12])+
      choices('drag','Friction per copy',[1,0,2]),
    choices('x','Adverse X points per copy',[5,0,1,2,3,4,6,7,8,9])+
      choices('y','Adverse Y points per copy',[4,0,2,5,7,10,13])+
      choices('charge','Shared disruption points',[3,0,6])
  ];
  const by=key=>document.getElementById('risk-'+key);
  const number=key=>Number(by(key).value);
  const fmt=v=>v.toFixed(2);
  function cohort(show){
    const rule=number('sample'),z=number('settle'),full=(z-32)/4;
    const value=[full,8/3,2][rule];
    show(['Settlement '+z+' points · '+(z===12?'documented fictional value':'sensitivity assumption')+'.',
      'A +12%, B +4%, C −8%, D '+(z-40)+'%. Full cohort mean '+fmt(full)+'%.',
      ['A B C D · full cohort','A B C · D excluded by survival filter','A B C D · D overwritten at 0%'][rule],
      'Selected mean '+fmt(value)+'% · selected minus full '+fmt(value-full)+' percentage points.',
      rule?'Biased or unsupported extract for the stated question.':'Original membership retained. Check the settlement source.']);
  }
  function replay(show){
    const invalid=number('timing'),cost=number('cost');
    const data=[3,-4,5,2,-1,2],flags=[1,1,0,invalid,0,0];
    const rows=[invalid?'Invalid timing · late flag used.':'Cutoff respected · fourth flag set to zero.'];
    let last=0,switches=0,gross=0;
    flags.forEach((v,j)=>{
      const change=Math.abs(v-last),points=v*data[j];
      last=v;switches+=change;gross+=points;
      rows.push('Interval '+(j+1)+' · flag '+v+', contribution '+points+', switch cost '+fmt(change*cost)+'.');
    });
    switches+=last;
    const net=gross-switches*cost,comparison=data.reduce((a,b)=>a+b)-2*cost;
    show(rows.concat('Terminal reset cost '+fmt(last*cost)+'. Gross '+gross+' · switches '+switches+' at '+fmt(cost)+' each · net '+fmt(net)+' points.',
      'All intervals net '+fmt(comparison)+' points · replay minus comparison '+fmt(net-comparison)+' points.'));
  }
  function exposure(show){
    const n=number('copies'),shock=number('shock'),drag=number('drag'),loss=n*(shock+drag);
    let peak=100,max=0;
    const rows=[n+' copies · scenario '+n+' × ('+shock+' + '+drag+') = '+loss+' points.',
      (loss>12?'Limit breached':'Within limit')+' · margin '+(12-loss)+' points against 12.'];
    [0,5,-6,-0.5,4].forEach((v,j)=>{
      const level=100+n*v;
      peak=Math.max(peak,level);
      const draw=100*(peak-level)/peak;
      max=Math.max(max,draw);
      rows.push('Time '+j+' · level '+level+', peak '+peak+', drawdown '+fmt(draw)+'%.');
    });
    show(rows.concat('Maximum sampled drawdown '+fmt(max)+'%. Scenario assumptions leave the sampled path unchanged.'));
  }
  function stress(show){
    const x=number('x'),y=number('y'),f=number('charge');
    const loss=3*x+2*y+f,bound=(25-2*y-f)/3,first=Math.max(0,Math.floor(bound)+1);
    show(['X '+x+' · Y '+y+' · shared charge '+f+' points.',
      'Only X plus charge '+(3*x+f)+' · only Y plus charge '+(2*y+f)+'.',
      'Joint loss '+(3*x)+' + '+(2*y)+' + '+f+' = '+loss+' points. '+(loss>25?'Breach':'Pass')+' · margin '+(25-loss)+' against 25.',
      'Equality at X = '+(25-2*y-f)+' / 3 (about '+fmt(bound)+'). First whole X breach '+first+'.',
      first===0?'Other contributions already breach at X zero.':'Compare X '+(first-1)+' with X '+first+' while holding Y and the charge fixed.',
      'No event probability assigned.']);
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
    const run=()=>[cohort,replay,exposure,stress][i](show);
    for(const input of document.querySelectorAll('#risk-controls input,#risk-controls select')){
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
    const id='TR202-M'+(i+1),refs=m.sources.map(j=>readings[j]);
    const link=(n,title)=>'<a class="ee-link" href="#/lesson/TR202/'+id+'-L'+n+'">'+title+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>Paper-only research with fictional data. No live orders or profit claims.</p><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(i+1)+' self-check')+'</section>';
    const sources='<h2>Further reading</h2><p>These sources inform the method. The paper series, model inputs and controls in this course are fictional.</p><ul>'+
      refs.map(([title,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([question,answer])=>'<details class="ai-day"><summary>'+question+'</summary><p>'+answer+'</p></details>';
    const note=label=>'<label>'+label+'<textarea id="risk-note" rows="6" maxlength="4000" autocomplete="off"></textarea></label>';
    function layout(n){
      if(n<1||n>4)return '';
      let title,body;
      if(n===1){title=m.lead;body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+sources}
      else if(n===2){title=m.worked;body=m.example+reveal(m.question)}
      else{
        const play=n===3;
        title=play?m.lab:m.title+' · Evidence check';
        const controls=play?'<p>'+m.experiment+'</p><div id="risk-controls">'+experiments[i]+'</div>'+
          '<div id="risk-output" role="status" aria-atomic="true"></div>'+archive+note(m.prompt):
          '<form id="risk-questions" novalidate>'+m.quiz.map(([q,options],j)=>
            '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((text,k)=>
              '<label><input type="radio" name="item'+j+'" value="'+k+'"> '+text+'</label>').join('')+'</fieldset>').join('')+
            note(m.brief)+'<button>Check my reasoning</button><div role="status" id="risk-feedback"></div></form>';
        body='<p>Use invented records only. Never enter real holdings or account details. This exercise carries no credit. Entries clear on leaving or reloading. Download before leaving and reopen the text in a local editor. Nothing is submitted.</p>'+
          '<div class="ai-form" id="risk-task" data-step="'+n+'">'+controls+
          btn('save','Download text record')+'<p role="status" id="risk-status"></p></div>';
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
        const record=['Hephzibah Behulah University · Trading · TR202 Trading Research and Risk Controls',
          lesson+' · '+m.title+' · Paper-only fictional research · No credit',m.terms,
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
  modules.forEach((m,j)=>{window['TR202M'+(j+1)]=build(m,j)});
})();
