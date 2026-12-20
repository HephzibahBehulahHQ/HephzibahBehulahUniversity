// TR204 · City Logistics and Interactive Scenario Design. Original fictional district and traces.
(() => {
  'use strict';
  const readings=[
    ['Google OR-Tools · Routing with time windows','https://developers.google.com/optimization/routing/vrptw'],
    ['W3C · State machines, events and guarded transitions','https://www.w3.org/TR/scxml/'],
    ['W3C · Keyboard operation','https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html'],
    ['W3C · Status messages','https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html'],
    ['W3C · Minimum target size','https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html'],
    ['W3C · Involving users in evaluation','https://www.w3.org/WAI/test-evaluate/involving-users/'],
    ['NIST · Paired observations, introductory discussion','https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm']
  ];
  const network='Fictional Blue Arch district. Depot D dispatches two exhibit crates, one for Arcade A and one for Bindery B. Directed travel minutes are D → A 4, D → B 7, A → B 4, B → A 6, A → D 6 and B → D 5. Service takes 2 minutes at each stop. Start service at A in minutes 10–17 and B in 0–13, inclusive. Wait if early. Record a miss if late, still serve, then return to D.';
  const modules=[
    {
      title:'Routes and constraints',start:'Test a route against opening hours',sources:[0],
      goal:'Enumerate feasible routes in a small directed network. Explain how waiting and service windows change the ranking.',
      lead:'Why can the shorter drive miss a delivery?',
      terms:network,
      notes:`<p>Build on TR104 by specifying what a player can actually change. The player chooses the order of two deliveries. The simulation owns travel times and opening hours. One vehicle carries both crates, can visit each customer once and returns directly after the second stop. No intermediate depot visits or voluntary pauses are allowed.</p>
        <h2>Write the contract before choosing a route</h2><p>The hard requirement is two on-time service starts. Among feasible routes minimise elapsed time to return. A service beginning at closing time is allowed even if unloading finishes later. If no order meets the contract, report infeasibility and ask which assumption may change.</p>
        <p>For each directed leg, arrival equals previous departure plus travel. Start equals the later of arrival and opening. Wait equals start minus arrival. Lateness is the positive part of start minus closing. Depart after service. Record each component so a reader can locate the first failure.</p>
        <p>Two destinations have two possible orders. Enumeration proves a result within this limited set. With n distinct stops the unrestricted ordering count is n factorial, the product of integers from 1 to n. Capacity, road closures or precedence can eliminate many orders. A quick rule such as nearest first deserves testing against a small exact case.</p>`,
      reveal:['Why keep both directions of the same street pair?','The route uses A → B in four minutes or B → A in six. Replacing both with four silently improves the second order by two minutes.'],
      worked:'Replay both orders from minute zero',
      example:`<h2>Arcade first</h2><p>Reach A at 4. Wait 6 and serve from 10 to 12. Reach B at 16, three minutes after its window. Finish at 18 and return at 23. Travel alone was 4 + 4 + 5 = 13 minutes.</p>
        <h2>Bindery first</h2><p>Reach B at 7 and leave at 9. Reach A at 15 and leave at 17. Return at 23. Travel was 7 + 6 + 6 = 19 minutes. Both starts qualify.</p>
        <p>Both elapsed totals equal 23. The first uses 13 travel + 6 wait + 4 service. The second uses 19 travel + 0 wait + 4 service. Only the second is feasible. A two-minute departure delay still permits A at 17 via B. A three-minute delay gives A at 18 and neither route qualifies.</p>`,
      question:['Would an unloading-complete deadline change the two-minute delay result?','Yes. The B-first vehicle would finish at A at 19, after 17. An ambiguous deadline can change a pass into a failure even when travel is identical.'],
      lab:'Enumerate the two orders',
      experiment:'Keep the original A-first trace and compare B first. Predict the last feasible dispatch minute. Test a delay and an additional one-way detour from B to A. The detour applies only in that direction.',
      prompt:'Keep both orders and one boundary case. Write the objective, a start-time rule, the first violated constraint and one reason a real travel estimate might be unreliable.',
      quiz:[
        ['Which instant decides whether a stop passes?',['Vehicle return','Start of service','End of unloading'],1,'The window is inclusive and applies to service start. Waiting can separate it from arrival.'],
        ['A vehicle reaches A at minute 4. How much does it wait?',['6 minutes','10 minutes','No wait'],0,'Service begins at 10. Only the interval from 4 to 10 is waiting.'],
        ['What is the base travel total for D → B → A → D?',['13','23','19'],2,'Add the directed legs 7, 6 and 6. The four service minutes belong in elapsed time.'],
        ['Both routes return at 23. What decides the choice?',['A is closer to D','B first alone meets both windows','Both have equal travel'],1,'The hard constraint eliminates A first before return times are compared.']
      ],
      brief:'Depart at minute 1 with a one-minute B → A detour. Compare both routes. If the detour grows by one more minute, can either still qualify? Explain the boundary.',
      model:'A first still starts B at 16 and misses by three. B first starts B at 8, leaves at 10 and starts A at 17. It qualifies and returns at 25. One extra minute pushes A to 18. Neither order then passes.'
    },
    {
      title:'Agent and vehicle states',start:'Write a transition contract',sources:[1,0],
      goal:'Model the dispatcher, vehicle and cargo as related state variables. Test legal moves, rejected moves and conservation of crates.',
      lead:'Can a crate be delivered twice by pressing a button twice?',
      terms:network+' Use the base times with dispatch at minute 0. Loading takes no simulated time.',
      notes:`<p>A state is the information needed to decide the effect of the next event. Here a dispatcher issues a command. The vehicle has a location and clock. Each labelled crate is waiting at D, on board or delivered. The dispatcher sees a phase such as ready to load, ready to travel, awaiting service or finished.</p>
        <h2>Make each transition explicit</h2><ul><li>Load both crates only at the initial depot state. Capacity is two.</li><li>Travel to a customer only with its crate aboard and no outstanding service at the present stop. Advance the clock by the directed travel time in one step.</li><li>Serve only at the pending stop. Wait if early, record lateness and move that crate from cargo to delivered. A late service still transfers the crate.</li><li>Return only after both deliveries. A completed run permits no more dispatch commands.</li></ul>
        <p>A guard is a condition that must hold before a change. Rejection produces an explanation and leaves the simulated state unchanged. Keep error evidence separate from simulation time. A reset begins a new run.</p>
        <p>Check two invariants after every accepted command. Waiting + on board + delivered must always equal two. Each named crate occupies exactly one state. Checking just the total could miss a duplicated A and a lost B. Also check that accepted actions never turn the clock backwards.</p>`,
      reveal:['Why can the same input have different effects?','Serve after arriving transfers a crate. Serve again fails because no stop is pending. The event name alone cannot tell you the next state.'],
      worked:'Trace a rejected return',
      example:`<ol><li>Initially D, minute 0, two waiting. Load moves A and B aboard.</li><li>Go to B. The clock reaches 7. A request to return now fails. Two crates remain aboard and time stays 7.</li><li>Serve B. The clock reaches 9, only A is aboard and B is delivered. A second Serve fails at minute 9.</li><li>Go to A, serve and return. The clock reads 15, 17 and 23 after those three actions. Both records are on time.</li></ol>
        <p>The six accepted commands determine the route. Two refusals change the event log but add no simulated minutes. To reproduce a failure keep the starting state, command order, expected result and observed result.</p>`,
      question:['Could a duplicate delivery pass the count test?','Yes. A faulty list containing two copies of B might still have length two. Compare the exact delivered set with {A, B} and check the cargo after each transfer.'],
      lab:'Drive the state machine one event at a time',
      experiment:'Try travelling before loading. Load both crates and travel to B. Attempt an early return, serve twice, then finish the route. Keep the trace before starting again. Compare with an A-first run. Each run records up to 30 commands including refusals.',
      prompt:'Write a failing command and its precondition, the state that must remain unchanged, and one invariant the trace can verify. Compare a completed route with a contract pass.',
      quiz:[
        ['What changes after a refused travel command?',['Vehicle location','Cargo','The event log only'],2,'The refusal remains evidence. The vehicle state and simulated clock are unchanged.'],
        ['After serving B first, what remains aboard?',['Both crates','Only A','Nothing'],1,'Travel leaves both aboard. Service transfers the crate belonging to the pending stop.'],
        ['Which check catches a missing A replaced by another B?',['Compare individual IDs and states','Check only total count','Count commands'],0,'The count can remain two while the identity invariant fails.'],
        ['Both crates delivered, one late, and the van returned. Which result is possible?',['No completed route','A guaranteed contract pass','Completed route with a failed contract'],2,'Physical completion and the on-time rule are separate properties.']
      ],
      brief:'Specify a negative test for a second Load at the depot and a repeated Serve after A first. Include the expected minute, cargo, delivered set and recovery command.',
      model:'After the first Load at 0, a second must retain A and B aboard and no deliveries. Go to A. After serving A, time is 12, B is aboard and A delivered. A repeated Serve must preserve all three. Continue to B.'
    },
    {
      title:'Accessibility and controls',start:'Design a route without a drag gesture',sources:[2,3,4,5],
      goal:'Specify equivalent controls, inspect focus and feedback and run a repeatable comparison without measuring personal ability.',
      lead:'Can you dispatch the van without seeing the map?',
      terms:network+' The guided and compact panels use the same commands and deterministic clock. Think for as long as needed. Real time never affects the score.',
      notes:`<p>Start from the task. The dispatcher must identify legal destinations, issue a command, understand its result and recover after an error. A drawn path can be useful, but a text list of directed legs and labelled buttons can support the entire task without vision, precise dragging or a countdown.</p>
        <h2>Write acceptance tests</h2><ol><li>Keyboard. Starting before the controls, use Tab and Shift+Tab to reach and leave the group in a sensible order. Operate buttons with Enter or Space. Look for an indicator showing which button has focus.</li><li>Feedback. After each action, retain focus and update a concise status. Include the event, location, time and cargo. State why a refusal happened. Leave a readable history outside the live message.</li><li>Pointer. Check button size and spacing. WCAG 2.2 criterion 2.5.8 sets a 24 by 24 CSS pixel minimum with exceptions. This exercise aims for at least 44 by 44 on its command buttons.</li></ol>
        <p>These are selected checks. They cannot establish full accessibility. A status region in markup is a starting point. Verify announcements on the actual browser and assistive technology combination, and involve users with consent before drawing conclusions about usability.</p>`,
      reveal:['Why keep history outside the announcement?','A long repeated transcript can bury the newest change. Announce the immediate outcome and let the learner return to the full ordered record when needed.'],
      worked:'Compare the same mistake in two panels',
      example:`<p>Use a compact panel first. Load, travel to B, then attempt Return before service. The refusal should explain the missing deliveries, keep focus on Return and leave the vehicle at B at 7 with both crates. Find Serve and recover at minute 9.</p>
        <p>Now reset and choose guided mode. The same state adds a next-action hint. Repeat exactly the same commands. If identical commands change simulated time or cargo across modes, the display has changed a rule. Record the first divergence as a defect.</p>
        <h2>Separate two questions</h2><p>A scripted sequence checks functional equivalence. To study whether a hint helps people, allow independent choices and record first-run success, refusals and requests for help. Alternate which mode comes first across comparable sessions. Learning the route in the first run can improve the second.</p>`,
      question:['Do fewer clicks necessarily mean a more accessible control?','No. A short sequence may rely on a hidden gesture or an unreadable status. Check task completion, discoverability, error recovery and user feedback together.'],
      lab:'Audit a compact and a guided dispatch',
      experiment:'Start in compact mode. Test the B-first sequence with a deliberate early Return using keyboard or your preferred input. Keep the case. Restart with guidance and repeat. Each mode button starts a fresh trace, up to 30 commands. Compare focus, labels, refusals and final time.',
      prompt:'Identify the input method and mode order. Write one expected versus observed result, a barrier or remaining unknown, a proposed change and a retest. Use fictional cases only and do not enter personal information.',
      quiz:[
        ['What is the best keyboard alternative to dragging a route?',['Labelled destinations and an action button','A smaller map','A faster drag'],0,'The underlying dispatch action needs an operable equivalent with the same result.'],
        ['A refused command leaves the vehicle unchanged. What should the interface do?',['Say nothing','Explain the reason and preserve focus','Reset the run'],1,'The user needs feedback and a way to recover without losing work.'],
        ['Which result would signal a rule mismatch between displays?',['Different hint text','Different order of test sessions','Different clocks after identical commands'],2,'Presentation may vary. Identical accepted events from identical states must produce the same simulated clock.'],
        ['What is a limitation of a keyboard-only check?',['It cannot test focus','It cannot establish assistive technology support on every platform','It requires a timer'],1,'Keyboard operation matters, but announcements and different interaction methods need their own checks.']
      ],
      brief:'Specify a regression test for operating Serve by keyboard on arrival at A first. Include expected focus, clock, cargo and recovery on a second activation. Name one check requiring another input or assistive technology.',
      model:'At A at minute 4, activate Serve with Space. Expect the wait to 10, release at 12 and B aboard. Focus should remain on Serve. A second press should explain the refusal with no clock change. Test the announcement separately with a screen reader.'
    },
    {
      title:'Scenario evaluation',start:'Plan a matched playtest',sources:[5,6],
      goal:'Compare paired outcomes, weigh conflicting evidence and write a reproducible scenario specification and playtest report.',
      lead:'Did the hints help, or did the second run get easier?',
      terms:'Eight fictional pairs compare compact C and guided G. A pass requires both service starts on time and a depot return. Each pair uses the same case in both modes. Cases 1–4 see C first and 5–8 see G first. These invented observations are separate from your own traces.',
      notes:`<p>Declare a primary outcome before looking at results. Binary contract success is different from returning to the depot, making few errors or enjoying the experience. Keep a second measure, such as refusal count, to expose a possible trade-off.</p>
        <h2>Preserve the match</h2><p>For each case subtract compact success from guided success, coding pass as 1 and failure as 0. The difference is +1 for a guided-only pass, −1 for a compact-only pass and zero for a tie. Sum differences and divide by the number of complete pairs for the mean paired change. Multiply by 100 for percentage points.</p>
        <p>Compare the two order groups. Equal group sizes alone cannot remove practice effects, differing case difficulty or fatigue. If an outcome is missing, keep the reason and show how excluding that pair affects the estimate. Never turn a missing observation into a failure without a stated rule.</p>
        <p>Retain the version of the event rules and the exact command trace. Distinguish an intentional test refusal from a spontaneous error. A scripted refusal is evidence of recovery behaviour, not a usability failure rate.</p>`,
      reveal:['Does eight pairs mean sixteen independent cases?','Each of eight cases contributes two related outcomes. The within-case difference preserves that link. Generalisation would require a sampling and order design beyond this classroom log.'],
      worked:'Find both the improvements and the reversals',
      example:`<p>Read each pair in compact then guided order, regardless of which mode was attempted first. The eight pairs are 1/1, 0/1, 0/1, 1/1, 1/1, 1/0, 0/1 and 0/0. Compact passes four and guided six. The difference is 75% − 50% = 25 percentage points.</p>
        <p>Three cases improve, one reverses and four tie. Check (3 − 1) / 8 = 0.25. Cases 1–4 have two improvements and no reversals. Cases 5–8 have one of each. The order groups therefore show +50 and 0 percentage points respectively. Familiarity is a rival explanation.</p>
        <h2>Challenge the record</h2><p>If guided evidence for case 6 were missing, excluding the entire pair would leave three gains and no losses across seven, about +42.86 points. The apparent benefit grows because the only reversal disappeared. Report the exclusion and recover the original trace before recommending a rollout.</p>`,
      question:['Why keep the four ties in the denominator?','The target is average change across all matched cases. Restricting the estimate to changed cases answers a different question about the direction of disagreement.'],
      lab:'Audit the paired record',
      experiment:'Compare all pairs and each order group. Replay a missing guided observation for case 6, then restore it. Read the refusal totals as a secondary outcome. The complete-pair rule applies to both measures. Percentages use unrounded counts.',
      prompt:'Record the gains, reversals, ties, denominator and refusal counts. Write a bounded conclusion, an order effect to investigate and a reason to revisit one excluded case.',
      quiz:[
        ['How many pairs pass only with guidance in the full record?',['Three','Six','Two'],0,'Cases 2, 3 and 7 change from zero to one. The six guided passes also include three joint passes.'],
        ['What is the full paired change?',['50 percentage points','25 percentage points','Two percentage points'],1,'Three gains minus one reversal gives two net gains across eight pairs.'],
        ['What changes when the only reversal is excluded?',['The evidence becomes complete','The original observations change','The estimated gain rises to about 42.86 points'],2,'Removing a negative difference changes the numerator and reduces the denominator to seven.'],
        ['What should a follow-up test preserve?',['Only the best run','Both order groups, input method and versioned traces','Only the final scores'],1,'These details help distinguish presentation, learning and rule changes.']
      ],
      brief:'Write an original scenario specification. Change one directed leg or one service window, state the start state and invariant, predict a boundary outcome, then report a playable baseline trace from lesson three of module two or three. Separately evaluate the eight invented pairs. Propose a fair next test and a reason to revise.',
      model:'Example revision v2 closes A at 14. With both crates initially waiting at D and total crates fixed at two, the baseline B-first trace starts A at 15 and would now miss by one. Label this a prediction unless tested. Attach your own v1 trace. The paired log favours hints by 25 points overall but by zero in the G-first group. Use new equivalent routes, alternate order and track refusals before deciding.'
    }
  ];
  const btn=(key,text)=>'<button type="button" id="arch-'+key+'">'+text+'</button>';
  const select=(key,label,options)=>'<label>'+label+'<select id="arch-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const archive='<h3>Case record</h3><p>Keep a case before changing the controls. Up to twelve snapshots fit in this record. Download before leaving.</p>'+
    btn('keep','Keep this case')+'<ol id="arch-log"></ol>';



  const commands=[['load','Load both'],['a','Go to A'],['b','Go to B'],['serve','Serve'],['home','Return to D']];
  const cmd=(key,title)=>'<button type="button" style="min-width:44px;min-height:44px;margin:4px" id="arch-'+key+'">'+title+'</button>';
  const driver=commands.map(parts=>cmd(...parts)).join('')+'<p>Keep this case before restarting.</p>';
  const experiments=[
    select('order','Route order',[[0,'Arcade first'],[1,'Bindery first']])+
      select('delay','Dispatch minute',[0,1,2,3,6,7].map(x=>[x,x]))+
      select('detour','Extra B → A minutes',[0,1,2,3,5].map(x=>[x,x])),
    driver+cmd('reset','Restart'),
    driver+cmd('reset','Restart compact')+cmd('guide','Restart guided'),
    select('group','Order group',[[0,'Both orders'],[1,'Compact first'],[2,'Guided first']])+
      select('missing','Case 6 guided record',[[0,'Available'],[1,'Missing']])
  ];
  const by=key=>document.getElementById('arch-'+key);
  const number=key=>Number(by(key).value);
  const minutes={DA:4,DB:7,AB:4,BA:6,AD:6,BD:5};
  function service(stop,arrival){
    const start=Math.max(arrival,stop==='A'?10:0);
    return {start,wait:start-arrival,late:Math.max(0,start-(stop==='A'?17:13)),finish:start+2};
  }
  function routes(show){
    const delay=number('delay'),detour=number('detour'),order=number('order')?'BA':'AB';
    let site='D',clock=delay,travel=0,waiting=0,misses=0;
    const rows=['D → '+order[0]+' → '+order[1]+' → D · depart '+delay+' · extra B → A '+detour+' min.'];
    for(const to of order){
      const leg=site+to,time=minutes[leg]+(leg==='BA'?detour:0);
      clock+=time;travel+=time;
      const s=service(to,clock);
      rows.push(to+' · arrival '+clock+', wait '+s.wait+', start '+s.start+', late by '+s.late+', depart '+s.finish+'.');
      if(s.late)misses++;
      waiting+=s.wait;clock=s.finish;site=to;
    }
    const back=minutes[site+'D'];
    rows.push('Return minute '+(clock+back)+' · elapsed '+(clock+back-delay)+' = travel '+(travel+back)+' + waiting '+waiting+' + service 4.',
      misses?'Fails · missed windows '+misses+'.':'Pass · both starts on time.');
    show(rows);
  }
  function dispatch(show,guidance){
    let guided=false,trace=[],site,clock,pending,finished,misses,cargo;
    const ids=value=>['A','B'].filter(id=>cargo[id]===value).join(', ')||'none';
    function paint(message){
      const state=site+' at minute '+clock+' · aboard '+ids('aboard')+' · delivered '+ids('done')+' · waiting '+ids('waiting')+'.';
      const closed=trace.length>=30;
      const hint=finished?'Restart for a new route.':cargo.A==='waiting'?'Load both crates.':pending?'Serve '+site+'.':
        ids('aboard')==='none'?'Return to D.':'Choose an aboard destination · '+ids('aboard')+'.';
      const status=finished?'Completed · contract '+(misses?'failed':'passed')+'.':pending?'Awaiting service at '+site+'.':'In progress.';
      const lines=[(guided?'Guided':'Compact')+' · '+message,state,status+' Missed windows '+misses+'.'];
      if(closed)lines.push('Trace full. Keep this case and restart.');
      else if(guided)lines.push('Hint · '+hint);
      show(lines,trace);
      const list=by('trace');
      list.replaceChildren();
      for(const row of trace){
        const li=document.createElement('li');li.textContent=row;list.append(li);
      }
    }
    function reset(withHint){
      guided=withHint;trace=[];site='D';clock=0;pending=false;finished=false;misses=0;
      cargo={A:'waiting',B:'waiting'};paint('Ready.');
    }
    function run(action,title){
      if(trace.length>=30)return paint('Command refused at trace limit.');
      let error='',result='';
      if(finished)error='Run finished. Restart to dispatch again.';
      else if(action==='load'){
        if(site!=='D'||cargo.A!=='waiting')error='Load only once at the initial depot.';
        else{cargo.A=cargo.B='aboard';result='Both crates loaded.'}
      }else if(action==='serve'){
        if(!pending)error='No service pending. Travel to an outstanding stop first.';
        else{
          const s=service(site,clock);
          result='Wait '+s.wait+', start '+s.start+', late by '+s.late+'.';
          if(s.late)misses++;
          clock=s.finish;cargo[site]='done';pending=false;
        }
      }else if(action==='home'){
        if(cargo.A!=='done'||cargo.B!=='done')error='Deliver both crates before returning.';
        else{clock+=minutes[site+'D'];site='D';finished=true;result='Returned to depot.'}
      }else{
        const to=action.toUpperCase();
        if(pending)error='Serve the current stop before travelling.';
        else if(cargo[to]!=='aboard')error=cargo[to]==='done'?'Already delivered.':'Load both crates first.';
        else{clock+=minutes[site+to];site=to;pending=true;result='Arrived at '+site+'.'}
      }
      const message=title+' · '+(error?'Refused. '+error:result);
      trace.push(message+' '+site+' at '+clock+' · A '+cargo.A+', B '+cargo.B+'.');
      paint(message);
    }
    for(const [key,title] of commands)by(key).onclick=()=>run(key,title);
    by('reset').onclick=()=>reset(false);
    if(guidance)by('guide').onclick=()=>reset(true);
    reset(false);
  }
  function audit(show){
    // Compact pass, guided pass, compact refusals, guided refusals.
    const pairs=[[1,1,0,1],[0,1,2,1],[0,1,1,0],[1,1,0,0],[1,1,1,0],[1,0,0,2],[0,1,2,1],[0,0,2,2]];
    const group=number('group'),missing=number('missing');
    const rows=[['Both orders','Compact first','Guided first'][group]+' · case 6 guided '+(missing?'missing':'available')+'.',
      'Each case lists compact / guided.'];
    let n=0,c=0,g=0,up=0,down=0,rc=0,rg=0;
    pairs.forEach(([a,b,x,y],j)=>{
      if(group&&group!==(j<4?1:2))return;
      if(j===5&&missing){rows.push('6 · excluded as incomplete.');return}
      rows.push((j+1)+' · passes '+a+' / '+b+' · refusals '+x+' / '+y+'.');
      n++;c+=a;g+=b;rc+=x;rg+=y;
      if(b>a)up++;
      if(b<a)down++;
    });
    rows.push(n+' pairs · gains '+up+', reversals '+down+', ties '+(n-up-down)+'.',
      'Compact '+c+' / '+n+' · guided '+g+' / '+n+' · change '+(100*(g-c)/n).toFixed(2)+' percentage points.',
      'Refusals · compact '+rc+', guided '+rg+'.');
    show(rows);
  }
  function practice(i){
    const log=[],output=by('output');
    let current='';
    function show(rows,trace=[]){
      current=rows.concat(trace.map((s,j)=>(j+1)+'. '+s)).join(' ');
      output.replaceChildren();
      for(const row of rows){
        const p=document.createElement('p');p.textContent=row;output.append(p);
      }
      by('status').textContent='';
    }
    const run=()=>[routes,dispatch,dispatch,audit][i](show,i===2);
    for(const input of document.querySelectorAll('#arch-controls input,#arch-controls select')){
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
    const id='TR204-M'+(i+1),refs=m.sources.map(j=>readings[j]);
    const link=(n,title)=>'<a class="ee-link" href="#/lesson/TR204/'+id+'-L'+n+'">'+title+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(i+1)+' self-check')+'</section>';
    const sources='<h2>Further reading</h2><p>These sources inform the method. The district, travel times and playtest records in this course are fictional.</p><ul>'+
      refs.map(([title,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([question,answer])=>'<details class="ai-day"><summary>'+question+'</summary><p>'+answer+'</p></details>';
    const note=label=>'<label>'+label+'<textarea id="arch-note" rows="6" maxlength="4000" autocomplete="off"></textarea></label>';
    function layout(n){
      if(n<1||n>4)return '';
      let title,body;
      if(n===1){title=m.lead;body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+sources}
      else if(n===2){title=m.worked;body=m.example+reveal(m.question)}
      else{
        const play=n===3;
        title=play?m.lab:m.title+' · Evidence check';
        const controls=play?'<p>'+m.experiment+'</p><div id="arch-controls">'+experiments[i]+'</div>'+
          '<div id="arch-output" role="status" aria-atomic="true"></div>'+(i===1||i===2?'<h3>Command history</h3><ol id="arch-trace"></ol>':'')+archive+note(m.prompt):
          '<form id="arch-questions" novalidate>'+m.quiz.map(([q,options],j)=>
            '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((text,k)=>
              '<label><input type="radio" name="item'+j+'" value="'+k+'"> '+text+'</label>').join('')+'</fieldset>').join('')+
            note(m.brief)+'<button>Check my reasoning</button><div role="status" id="arch-feedback"></div></form>';
        body='<p>Use invented situations only. This exercise carries no credit. Entries clear on leaving or reloading. Download before leaving and reopen the text in a local editor. Nothing is submitted.</p>'+
          '<div class="ai-form" id="arch-task" data-step="'+n+'">'+controls+
          btn('save','Download text record')+'<p role="status" id="arch-status"></p></div>';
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
        const record=['Hephzibah Behulah University · Trading · TR204 City Logistics and Interactive Scenario Design',
          lesson+' · '+m.title+' · Fictional scenario data · No credit',m.terms,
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
  modules.forEach((m,j)=>{window['TR204M'+(j+1)]=build(m,j)});
})();
