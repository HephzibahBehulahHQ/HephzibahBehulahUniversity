// TR203 · Operations and Project Delivery. Fictional exhibition service.
(() => {
  'use strict';
  const readings=[
    ['ASQ · Flowcharts and process maps','https://asq.org/quality-resources/flowchart'],
    ['Lean Enterprise Institute · Processing and lead times','https://www.lean.org/lexicon-terms/cycle-time/'],
    ['US GAO · Schedule Assessment Guide','https://www.gao.gov/products/gao-16-89g'],
    ['ASQ · Cost of quality','https://asq.org/quality-resources/cost-of-quality/'],
    ['HM Treasury · The Orange Book, risk management','https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts'],
    ['HSE · After-action review (PDF)','https://books.hse.gov.uk/gempdf/SCT_after-action_review.pdf'],
    ['Hyndman and Athanasopoulos · Forecast accuracy in The forecaster’s toolbox','https://otexts.com/fpp3/toolbox.html']
  ];
  const modules=[
    {
      title:'Process mapping',start:'Trace one request through the workshop',sources:[0,1],
      goal:'Draw a process with a decision and a return path. Use elapsed time and first-pass yield to test a proposed change.',
      lead:'Why did a ten-minute job take half an hour?',
      terms:'Lantern Hall is a fictional student exhibition. One request for a display kit enters a desk, passes to a maker and ends at release by a checker. Times below are minutes per request. Follow one request from receipt, including waits.',
      notes:`<p>TR103 asked whether a service meets a need. Now make its promise observable. Name the customer, the output and the event that counts as complete. A maker finishing the box and a checker releasing it are different milestones. This study ends at recorded release, before collection.</p>
        <h2>Make a map someone can challenge</h2><p>Use an oval for each boundary, rectangles for work and a diamond for a question. Give the desk, maker and checker separate lanes. Draw labelled arrows across lanes whenever custody changes. Put the request ID, timestamp and receiving role beside each handoff.</p>
        <ol><li>Desk records a valid request in 2 minutes. The request waits for the maker.</li><li>Maker packs in 6 minutes. Checker compares the kit with the approved list in 2 minutes.</li><li>Complete? Yes leads to release. No leads to a 4-minute correction and another 2-minute check. Assume every second check passes and there is no second wait.</li></ol>
        <p>Touch time adds active steps. Lead time also includes waiting. Here nothing overlaps within one request. First-pass yield is requests passing on the first check divided by all requests reaching it. Retain the original ID on a return. Counting checks as requests distorts that denominator.</p>`,
      reveal:['What if the second check can also fail?','Add a branch back to correction or onward to an exception owner. Measure repeat counts and waits. The single-return model will understate work if those extra visits are ignored.'],
      worked:'A release log with repeated IDs',
      example:`<p>Twenty distinct requests each waited 20 minutes. Fifteen passed the first check. Five returned once. That gives 25 checks and 20 releases. First-pass yield is 15 / 20 = 75%. Final yield is 100%. Both facts can hold at once.</p>
        <h2>Rebuild the time estimate two ways</h2><p>The direct route takes 2 + 20 + 6 + 2 = 30 minutes. Correction raises that to 36. Mean lead time is (15 × 30 + 5 × 36) / 20 = 31.5 minutes. Equivalently, start with 30 and add 0.25 × 6 = 1.5.</p>
        <p>Active work totals 20 × 10 + 5 × 6 = 230 staff-minutes. Waiting contributes 400 request-minutes, which need not be paid idle time. Cutting every wait in half saves 10 elapsed minutes per request in this model. Preventing all five returns saves 1.5 active minutes per request. Compare both outcomes before picking an intervention.</p>`,
      question:['Does an average of 31.5 meet a 32-minute promise for every request?','No. Five requests took 36 minutes. Report 15 of 20 on time and show the long route alongside the average.'],
      lab:'Change the queue or prevent returns',
      experiment:'Keep the original 20-request log. Predict what happens to the 32-minute promise if the queue falls by five minutes. Then restore the original wait and eliminate returns. This model varies waiting and defects independently.',
      prompt:'Describe the map in words or draw it on paper. Record start, decision, both branches and release. Compare average lead time, active staff time and on-time counts. What could link waiting to returns?',
      quiz:[
        ['What is the final event in this map?',['Packing finished','Checker records release','Visitor collects the display'],1,'Release is the stated boundary. Collection would introduce another time interval.'],
        ['In the original log, which ratio measures first-pass yield?',['15 / 20','20 / 25','20 / 20'],0,'Follow unique request IDs through their first check. The last ratio measures eventual release.'],
        ['What is the extra active time for one return?',['2 minutes','4 minutes','6 minutes'],2,'Correction takes four minutes and verification another two.'],
        ['What best tests a promise for every request?',['Only the average','Individual elapsed times against the limit','Total active minutes'],1,'A short direct path can hide delays among the returns. Check the distribution and the late count.']
      ],
      brief:'Twelve new requests each wait 18 minutes. Three need one return. Write a text map with an owner for the return. Report first-pass yield, mean lead time and the number released within 32 minutes. Identify a missing timestamp.',
      model:'Desk → maker → checker. A mismatch goes to the maker and back to the checker before release. Nine of twelve pass first time. The two paths take 28 and 34 minutes, giving a mean of 29.5 and nine on time. Log when the maker actually starts to verify the assumed queue.'
    },
    {
      title:'Scheduling and capacity',start:'Build the opening-day schedule',sources:[2,1],
      goal:'Calculate a critical path and float, test shared resources and schedule a finite batch through two stages.',
      lead:'Can a faster packing team rescue opening day?',
      terms:'A separate setup trial starts at minute 0. A approves the list in 20 minutes. Then B prepares labels in 30 and C sets up benches in 45. D signs off in 15 after both finish. Only then can packing begin. The last kit must be checked by minute 140.',
      notes:`<p>Use finish-to-start links. Earliest finish equals earliest start plus duration. A task waiting for several predecessors takes the latest of their finishes as its start. The longest dependency path fixes the earliest setup finish when resources are available.</p>
        <h2>Check latest dates</h2><p>Work backwards from the earliest setup finish. Latest start is latest finish minus duration. For multiple successors take the smallest successor latest start as the predecessor’s latest finish. Total float is latest start minus earliest start. Zero float identifies a critical task in this unconstrained network.</p>
        <p>Two independent tasks can still compete for one technician. Make the order explicit and recalculate. Then separate capacity from completion time. Each dedicated packer needs 6 minutes per kit, so one can sustain 10 kits per hour. One checker needs 4 minutes, so can sustain 15. With two packers the checker limits the line. An empty line still needs time to deliver the first kit.</p>
        <p>Assume all orders are ready at sign-off, no returns, no interruptions and immediate transfer. A checker starts only when a packed kit and the checker are both available. Keep setup float separate from slack against the final customer deadline.</p>`,
      reveal:['Why can a longer label task leave launch unchanged?','With separate staff, B can use up to 15 minutes of float before it overtakes C. A shared technician changes the feasible overlap, so recalculate before using that allowance.'],
      worked:'From a dependency diagram to the eighth kit',
      example:`<p>With separate staff, A finishes at 20, B at 50 and C at 65. D runs from 65 to 80. The critical path is A → C → D. B can finish at 65 and start at 35. Its earliest start is 20, leaving 15 minutes of float.</p>
        <h2>Follow the queue</h2><p>With one packer, kit one is packed at 86 and checked at 90. Kit two leaves at 96. Kit eight leaves at 90 + 7 × 6 = 132. The deadline margin is 8 minutes.</p>
        <p>Two packers deliver pairs at 86, 92, 98 and 104. One checker finishes at 90, 94, 98, 102, 106, 110, 114 and 118. Saving 14 minutes may be unnecessary if the sole objective is meeting minute 140. Include staffing cost and disruption risk before deciding.</p>
        <p>One technician doing B then C moves sign-off to 20 + 30 + 45 + 15 = 110. Even two packers now finish the eighth kit at 148. Adding labour downstream cannot fully recover the lost setup overlap.</p>`,
      question:['How many of eight kits actually clear by 140 in the shared-technician, two-packer case?','Six. The checker finishes at 120, 124, 128, 132, 136 and 140 before the last two at 144 and 148. Equality meets the deadline.'],
      lab:'Schedule each kit and identify the constraint',
      experiment:'Keep eight kits and one packer. Add a packer, then share the setup technician. Compare the finish log, number on time and deadline margin. Try a larger order without changing setup.',
      prompt:'Write a feasible plan with task IDs, dependencies, staff assignments and timestamps. Which resource is limiting the line? Give a revision trigger and distinguish setup float from delivery margin.',
      quiz:[
        ['Which path fixes setup with separate staff?',['A → B → D','B → C','A → C → D'],2,'Its 80 minutes exceed the 65-minute route through B. Both paths start with approval.'],
        ['B starts at 20 and could start at 35. What is its float?',['35 minutes','15 minutes','20 minutes'],1,'Subtract earliest start from latest start using the same finish objective.'],
        ['Two packers and one checker sustain how many kits per hour?',['15','20','35'],0,'Parallel packers supply 20 per hour but every kit still passes one checker capable of 15.'],
        ['Two kits reach an idle checker together at 86. When is the second released?',['86','90','94'],2,'The checker works through two serial four-minute checks.']
      ],
      brief:'For ten kits and separate setup staff, compare one and two packers against the deadline. Would you still promise ten with a shared technician and two packers? Give the actual finish times.',
      model:'With separate staff the tenth leaves at 144 or 126, respectively. Only two packers meet the deadline. With a shared setup technician the two-packer finish slips to 156. Negotiate scope or restore overlap before committing.'
    },
    {
      title:'Quality and risk registers',start:'Design a control and record the residual risk',sources:[3,4],
      goal:'Define a testable acceptance rule, compare quality costs and document residual exposure with an owner and trigger.',
      lead:'Does a low complaint count prove the kits are right?',
      terms:'A separate trial covers 100 exhibition kits. An obsolete insert affects an estimated 8% of kits. A template lock costs 35 credits per batch and reduces that probability to 3%. An optional screen costs 20 per batch. A detected error costs 2 to correct. An escaped error costs 20 after release. All figures are fictional.',
      notes:`<p>Specify the requirement before choosing a test. Here each insert must match the revision on the approved list. Record kit ID, expected revision, observed revision, checker, decision and date. Quarantine a known mismatch, correct it and require a fresh pass before release. A complaint measures reporting as well as defects.</p>
        <h2>Separate prevention from detection</h2><p>The template lock prevents some mistakes. Screening appraises kits already made. A caught mismatch incurs internal failure cost. A missed one incurs external failure cost. Assume all caught errors are fixed, no false alarms and that the stated screen sensitivity is the fraction of defective kits caught. A clean screen cannot guarantee a good kit.</p>
        <p>Expected escapes equal batch size × error probability × (1 − sensitivity). This average can be fractional. Adding expected losses does not require independent errors, but a shared outdated template can create a much worse single batch. Check severity and hard requirements separately from average cost.</p>
        <h2>Keep two records</h2><p>A risk register describes an uncertain event, its cause, consequence, likelihood, impact, owner, response, remaining exposure, trigger and review date. An issue log tracks a failure already observed through correction and closure evidence. Update both if an incident changes your assumptions.</p>`,
      reveal:['Which number belongs in a risk register for “one or more escapes”?','An expected count is insufficient. Under independent kits with escape probability q, the chance of at least one is 1 − (1 − q)¹⁰⁰. A common template fault can invalidate independence. State the event and unit explicitly.'],
      worked:'Price the check and name its owner',
      example:`<p>Without either control expect eight errors, all escaping, costing 160 credits. Screening alone at 75% sensitivity finds six and misses two. Total expected cost is 20 + 6 × 2 + 2 × 20 = 72. Prevention alone costs 35 + 3 × 20 = 95.</p>
        <p>With both, expect 2.25 internal corrections and 0.75 escapes. Total cost is 35 + 20 + 2.25 × 2 + 0.75 × 20 = 74.5. If the team requires fewer than one expected escape per batch, only the combined option qualifies here. That criterion does not promise a defect-free batch.</p>
        <h2>Risk R1 · revision mismatch</h2><p>After both controls, each kit has estimated escape probability 0.03 × 0.25 = 0.0075. A wrong insert can force reprinting at 20 credits per escape. The production lead checks the lock before the next batch. On the first reported escape, pause affected releases, open an issue and reconcile revision IDs. Review the register after batch two against a separate audit.</p>`,
      question:['When would adding the lock to screening alone break even?','The lock removes five expected defects. At 75% detection each prevented defect saves 0.75 × 2 + 0.25 × 20 = 6.5. The threshold is 32.5 credits, below the quoted 35. A quality constraint can still justify the lock.'],
      lab:'Test cost and acceptance separately',
      experiment:'Keep the original screen alone at 75% sensitivity, then add the lock. Test weaker and stronger detection. Turning the screen off removes its cost and all detection. Compare all four options against a strict limit of fewer than one expected escape.',
      prompt:'Write risk R2 for a common template error. Name an owner, control, remaining exposure, escalation threshold, action and review point. Distinguish the acceptance rule for one kit from the batch planning target.',
      quiz:[
        ['What is the template lock designed to do?',['Prevent errors','Find all errors after packing','Measure complaints'],0,'It changes the probability of creating a defect. Appraisal works on kits already produced.'],
        ['A screen finds 75% of eight expected errors. How many escape on average?',['Six','Two','Eight'],1,'The missed fraction is 25%. Apply that fraction to defective kits.'],
        ['Which observation belongs immediately in the issue log?',['A potential change next year','An untested estimate of future delay','Kit 19 was released with an obsolete insert'],2,'This event has occurred. Assign containment and record the closure check.'],
        ['With both controls at 75% detection, does 0.75 expected escapes guarantee zero?',['Yes, round down','No, it is an average over batches','Yes, detection is perfect'],1,'Actual batches contain whole counts and some can exceed the mean.']
      ],
      brief:'At 90% detection compare the screen alone with both controls. Which is cheaper while meeting the expected escape target? Record one concern that could overturn your choice.',
      model:'Screen alone catches 7.2 and misses 0.8, costing 20 + 14.4 + 16 = 50.4. Both catch 2.7 and miss 0.3, costing 55 + 5.4 + 6 = 66.4. Both meet the target. Recheck the cheaper screen-only option if shared errors make detection unreliable.'
    },
    {
      title:'Delivery retrospective',start:'Reconcile the promise with the delivery log',sources:[5,6],
      goal:'Rebuild daily backlog, assess forecast error and write an auditable business case with a testable improvement.',
      lead:'How can forty available slots leave two kits unfinished?',
      terms:'Four fictional exhibition days. Each morning the forecast is 10 kits. Actual new requests are 10, 12, 8 and 10. Daily release slots are 8, 14, 10 and 8. Every request is due by the end of its arrival day. Clear older work first. Start empty. Unused slots expire.',
      notes:`<p>Freeze the forecast and record the plan version before opening. Each evening capture new orders, starting backlog, available slots, releases and closing backlog. Separate demand from completed work. Using releases to estimate demand can hide orders that capacity prevented you from finishing.</p>
        <h2>Balance each day</h2><p>Available work equals opening backlog plus arrivals. Releases are the smaller of available work and capacity. Closing backlog equals available work minus releases. With oldest first, today’s on-time completions are releases beyond the opening backlog, with a floor of zero. Late work completed today stays late in the original cohort.</p>
        <p>Define forecast error as actual arrivals minus the forecast recorded beforehand. Mean error reveals directional bias in the sample. Mean absolute error (MAE) averages the magnitudes so early and late misses cannot cancel. Both use kits per day. Four observations provide a diagnosis, with little evidence about future reliability.</p>
        <h2>Review without hindsight</h2><p>Ask what was intended, what happened, why the gap might have arisen and what to change. Preserve conflicting explanations. Give one action an owner, deadline, success measure and a condition for reversing course.</p>`,
      reveal:['Could an unused slot on day three complete a day-four request?','Only if the work can move across that boundary. This trial requires the actual request before packing. Spare time expires. A different process might prepare common components in advance.'],
      worked:'Rebuild the four daily balances',
      example:`<ol><li>Day 1. Ten arrive, eight leave on time and two wait.</li><li>Day 2. Fourteen slots clear two late kits plus all twelve new ones. The queue empties.</li><li>Day 3. Eight arrive and leave. Two slots expire.</li><li>Day 4. Eight of ten leave. Two remain overdue.</li></ol>
        <p>Releases total 38. On-time completions total 8 + 12 + 8 + 8 = 36 of 40, or 90%. Two late completions and two unfinished requests account for the remainder. Forecast errors are 0, +2, −2 and 0. Mean error is zero and MAE is 1 kit per day.</p>
        <h2>Propose a change with a counterfactual</h2><p>Move two slots from day three to day four. Replaying the same arrivals gives 38 on time and no backlog. If each additional on-time release is worth 4 credits and each moved slot costs 3, the net change is 2 × 4 − 2 × 3 = 2 credits. This narrow valuation ignores the value of clearing late work. It also assumes staff can change shifts.</p>
        <p>That replay uses hindsight. Pre-register the shift rule for a future four-day trial. Compare similar event days and record service mix and absences. A successful replay alone cannot show what the next event will deliver.</p>`,
      question:['Why is 36 / 38 the wrong rate for the original promise?','It excludes two unfinished requests whose deadlines already passed. The promise covers all 40 arrivals, including those still waiting.'],
      lab:'Replay the week with a revised roster',
      experiment:'Keep the original roster. Move zero to four slots from day three to day four. Then move two requests from day four to day three as a demand stress test. Net change always compares the revised roster to the original under the same arrivals. Only extra on-time completions and moving costs are valued.',
      prompt:'Log the best and a disappointing replay. Which observation would make you reject the roster change? State a review date, owner, on-time target and one quality measure that must not deteriorate.',
      quiz:[
        ['How many day-two completions were late in the original plan?',['Two','Zero','Fourteen'],0,'The first two slots cleared day-one backlog. All twelve new requests met their deadline.'],
        ['What is baseline MAE?',['Zero','One kit per day','Two kits per day'],1,'Absolute errors total four kits across four days. Signed errors cancel.'],
        ['Which denominator fits the four-day on-time promise?',['Slots used','Only days with a queue','All forty requests due'],2,'Count the original due cohort. Dropping unfinished work inflates apparent service.'],
        ['What is the strongest next step after the favourable replay?',['Declare permanent success','Test a written rule prospectively and track quality','Delete the original plan'],1,'Keep the baseline and define how new evidence will support or refute the change.']
      ],
      brief:'Produce a business case and auditable delivery plan. Compare moving two slots under both arrival patterns. Give the objective, costs, recommendation, one process handoff, a dated dependency, a quality risk with an owner, a method source and a revision trigger.',
      model:'Original arrivals improve from 36 to 38 on time for a net +2. Under stress, arrivals are 10, 12, 10, 8. The original roster delivers 38 on time. Moving two slots delays two day-three orders, so only 36 are on time and net change is −14. Pilot only if demand timing supports the move. For example, the roster lead verifies checker cover before day three and cancels the move if ten requests are expected that day. Link revision mismatches to a named checker and cite the after-action review method.'
    }
  ];
  const btn=(key,text)=>'<button type="button" id="ops-'+key+'">'+text+'</button>';
  const select=(key,label,options)=>'<label>'+label+'<select id="ops-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const archive='<h3>Case record</h3><p>Keep a case before changing the controls. Up to twelve snapshots fit in this record. Download before leaving.</p>'+
    btn('keep','Keep this case')+'<ol id="ops-log"></ol>';


  const choices=(key,label,values)=>select(key,label,values.map(v=>[v,v]));
  const experiments=[
    choices('wait','Wait per request (minutes)',[20,0,10,15,16,22,25])+
      choices('returns','Requests returned once out of 20',[5,0,1,10,15,20]),
    choices('kits','Order size (kits)',[8,1,6,10,12,16])+
      choices('packers','Dedicated packers',[1,2])+
      select('shared','Setup assignments',[[0,'B and C in parallel'],[1,'One technician, B then C']]),
    select('lock','Template lock',[[0,'Off'],[1,'On']])+
      select('screen','Screen and detection rate',[[75,'75%'],[0,'Off'],[50,'50%'],[90,'90%'],[100,'100%']]),
    choices('move','Slots moved from day 3 to day 4',[0,1,2,3,4])+
      select('stress','Arrival pattern',[[0,'Original'],[2,'Two orders arrive a day earlier']])
  ];
  const by=key=>document.getElementById('ops-'+key);
  const number=key=>Number(by(key).value);
  const fmt=v=>v.toFixed(2);
  function flow(show){
    const wait=number('wait'),r=number('returns'),direct=10+wait,active=200+6*r;
    const onTime=(direct<=32?20-r:0)+(direct+6<=32?r:0);
    show(['Wait '+wait+' minutes · '+r+' of 20 returned · first-pass yield '+(100-5*r)+'%.',
      'Desk → queue → maker → checker → release · '+(20-r)+' direct at '+direct+' min each.',
      'Correction → recheck → release · '+r+' at '+(direct+6)+' min total each.',
      'Mean lead '+fmt(wait+active/20)+' min · active work '+active+' staff-minutes · checks '+(20+r)+'.',
      'Within 32 minutes · '+onTime+' / 20. Missed · '+(20-onTime)+'.']);
  }
  function schedule(show){
    const n=number('kits'),p=number('packers'),shared=number('shared');
    const setup=shared?110:80,checks=[],packs=[];
    let free=setup;
    for(let i=1;i<=n;i++){
      const ready=setup+6*Math.ceil(i/p);
      free=Math.max(free,ready)+4;
      packs.push(ready);checks.push(free);
    }
    show([n+' kits · '+p+' packing staff · '+(shared?'shared technician':'parallel setup')+'.',
      'Setup finishes (minutes) · A 20, B 50, C '+(setup-15)+', D '+setup+'.',
      'Sustained capacity '+(p===1?'10 kits/hour at packing.':'15 kits/hour at checking.'),
      'Packed by kit · '+packs.join(', ')+'.','Released by kit · '+checks.join(', ')+'.',
      'Finish '+free+' · deadline margin '+(140-free)+' minutes · on time '+checks.filter(v=>v<=140).length+' / '+n+'.']);
  }
  function quality(show){
    const lock=number('lock'),screen=number('screen'),errors=lock?3:8;
    const caught=errors*screen/100,missed=errors-caught,prevention=35*lock,appraisal=screen?20:0;
    show(['Template lock '+(lock?'on':'off')+' · screen '+(screen?screen+'%':'off')+' · 100 kits.',
      'Expected errors '+errors+' · corrected '+fmt(caught)+' · escapes '+fmt(missed)+'.',
      'Prevention '+prevention+' + appraisal '+appraisal+' + internal failure '+fmt(2*caught)+' + external failure '+fmt(20*missed)+'.',
      'Total expected cost '+fmt(prevention+appraisal+2*caught+20*missed)+' credits.',
      (missed<1?'Meets':'Misses')+' the planning target of fewer than one expected escape. Check individual kits separately.']);
  }
  function review(show){
    const move=number('move'),stress=number('stress'),arrivals=[10,12,8+stress,10-stress];
    const replay=shift=>{
      let open=0,released=0,onTime=0;
      const days=arrivals.map((orders,i)=>{
        const slots=[8,14,10-shift,8+shift][i];
        const done=Math.min(open+orders,slots),today=Math.max(0,done-open);
        const before=open;open+=orders-done;released+=done;onTime+=today;
        return 'Day '+(i+1)+' · open '+before+' + new '+orders+' − released '+done+' = backlog '+open+
          '. Slots '+slots+', on time '+today+', expired '+(slots-done)+'.';
      });
      return {days,released,onTime,open};
    };
    const base=replay(0),test=replay(move),change=test.onTime-base.onTime;
    const errors=arrivals.map(n=>n-10),mae=errors.reduce((sum,e)=>sum+Math.abs(e),0)/4;
    show(['Slots moved '+move+' · arrivals '+arrivals.join(', ')+'.',...test.days,
      'Releases '+test.released+' · late completions '+(test.released-test.onTime)+' · unfinished '+test.open+'.',
      'On time '+test.onTime+' / 40 ('+(test.onTime*2.5)+'%) · original roster '+base.onTime+' / 40.',
      'Signed errors '+errors.join(', ')+' · mean 0 · MAE '+mae+' kit(s) per day.',
      'Net change '+(4*change-3*move)+' credits from '+change+' additional on-time completions at 4 each and '+3*move+' moving cost.']);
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
    const run=()=>[flow,schedule,quality,review][i](show);
    for(const input of document.querySelectorAll('#ops-controls input,#ops-controls select')){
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
    const id='TR203-M'+(i+1),refs=m.sources.map(j=>readings[j]);
    const link=(n,title)=>'<a class="ee-link" href="#/lesson/TR203/'+id+'-L'+n+'">'+title+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(i+1)+' self-check')+'</section>';
    const sources='<h2>Further reading</h2><p>These sources inform the method. The exhibition, records and costs in this course are fictional.</p><ul>'+
      refs.map(([title,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([question,answer])=>'<details class="ai-day"><summary>'+question+'</summary><p>'+answer+'</p></details>';
    const note=label=>'<label>'+label+'<textarea id="ops-note" rows="6" maxlength="4000" autocomplete="off"></textarea></label>';
    function layout(n){
      if(n<1||n>4)return '';
      let title,body;
      if(n===1){title=m.lead;body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+sources}
      else if(n===2){title=m.worked;body=m.example+reveal(m.question)}
      else{
        const play=n===3;
        title=play?m.lab:m.title+' · Evidence check';
        const controls=play?'<p>'+m.experiment+'</p><div id="ops-controls">'+experiments[i]+'</div>'+
          '<div id="ops-output" role="status" aria-atomic="true"></div>'+archive+note(m.prompt):
          '<form id="ops-questions" novalidate>'+m.quiz.map(([q,options],j)=>
            '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((text,k)=>
              '<label><input type="radio" name="item'+j+'" value="'+k+'"> '+text+'</label>').join('')+'</fieldset>').join('')+
            note(m.brief)+'<button>Check my reasoning</button><div role="status" id="ops-feedback"></div></form>';
        body='<p>Use invented situations only. This exercise carries no credit. Entries clear on leaving or reloading. Download before leaving and reopen the text in a local editor. Nothing is submitted.</p>'+
          '<div class="ai-form" id="ops-task" data-step="'+n+'">'+controls+
          btn('save','Download text record')+'<p role="status" id="ops-status"></p></div>';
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
        const record=['Hephzibah Behulah University · Trading · TR203 Operations and Project Delivery',
          lesson+' · '+m.title+' · Fictional delivery data · No credit',m.terms,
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
  modules.forEach((m,j)=>{window['TR203M'+(j+1)]=build(m,j)});
})();
