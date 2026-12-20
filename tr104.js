// TR104 · Learning Through Game Systems. Original teaching models and invented playtests.
(() => {
  'use strict';
  const readings=[
    ['Hunicke, LeBlanc and Zubek · MDA framework (PDF)','https://users.cs.northwestern.edu/~hunicke/MDA.pdf'],
    ['W3C · Keyboard operation','https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html'],
    ['OpenStax · Expected value and standard deviation','https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation'],
    ['NIST · Binomial distribution','https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm'],
    ['FIFA Training Centre · Switch of play','https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/switch-of-play.php'],
    ['FIFA Training Centre · Player numbers and space','https://www.fifatrainingcentre.com/en/practice/training-perspectives/designing-games-for-development/the-role-of-player-numbers-and-space.php'],
    ['Government Analysis Function · The AQuA Book','https://www.gov.uk/government/publications/the-aqua-book-guidance-on-producing-quality-analysis-for-government']
  ];
  const modules=[
    {
      title:'Rules and feedback', start:'Play four possessions', sources:[0,1],
      goal:'Specify a rule precisely, trace its consequences and test whether a change affects play.',
      lead:'Can a team spend its last sprint too early?',
      terms:'Four possessions. Start with two energy and zero points. Push costs two energy and adds three points. Link adds one energy up to four and adds one point. Reach eight points.',
      notes:`<p>Imagine a fictional training pitch called Harbour Yard. Each possession is one opportunity to push forward or link passes. Points represent progress in this classroom exercise. They are not football goals. No timing, reflexes or real opponents are involved.</p>
        <h2>Write a rule another person could run</h2>
        <p>Describe the state before play, the available actions, how an action changes the state and what ends a run. Here a state has three numbers. Possessions used limits time, energy limits actions and points determine whether the team reaches the target.</p>
        <p>A push requires at least two energy. Reject an unaffordable push without consuming a possession. A link earns a point even at full energy. Apply the cap after adding energy. Stop after four legal actions and check the target then.</p>
        <h2>Distinguish a rule from its consequences</h2>
        <p>The energy cost is a mechanic. A pattern such as linking twice after an early push is a dynamic that emerges in play. Tension about spending the last sprint is a possible player experience. A trace can demonstrate the pattern. It cannot establish how a player felt.</p>
        <p>Useful feedback names the attempted action, shows the changed state and explains a rejection. A visible text history lets a learner check the update without relying on motion or colour.</p>`,
      reveal:['Can points alone tell you the next legal action?','No. At cap four, a single push leaves zero energy and three points. Three links leave four energy and three points. The next push is legal only in the second state. Record the cap and energy.'],
      worked:'Audit a four-possession run',
      example:`<p>Use the standard cap of four. Record the state as possessions used, energy left, points. Starting from (0, 2, 0), push to (1, 0, 3). A second attempted push is refused. Link to (2, 1, 4), link again to (3, 2, 5), then push to (4, 0, 8).</p>
        <h2>Prove whether eight is the maximum</h2>
        <p>Let p be the number of pushes. There are 4 − p links. Even with no wasted recovery, energy available is at most 2 + (4 − p). Pushes cost 2p, so 2p ≤ 6 − p and p ≤ 2. The score is 3p + (4 − p) = 4 + 2p. Eight is an upper bound. Our trace attains it.</p>
        <h2>Change only the cap</h2>
        <p>Link, link, push, push works with cap four. With cap two, each early link still earns one point but wastes its recovery. The third action spends the two energy. The fourth push is now illegal. Yet push, link, link, push still reaches eight. The cap changes which sequences succeed without changing the best score.</p>`,
      question:['What does a failed push measure?','It may signal a misunderstanding of the rule or an intentional boundary test. Ask the player what they predicted. Do not equate refused clicks with confusion.'],
      lab:'Change the energy cap',
      experiment:'Predict the final legal state for link, link, push, push under each cap. Run it at four, keep a copy, then repeat at two. Try an alternative order to recover eight points. The log only stores the current run.',
      prompt:'Describe a rejected action and the state before and after it. Which change affected the set of winning sequences? Give one example.',
      quiz:[
        ['At energy one, a player chooses push. Which state changes?',['Only the possession count','None of the three numbers','Only points'],1,'The precondition fails. Refused inputs leave the state intact.'],
        ['A link starts at energy four with cap four. What happens?',['Energy stays four, points rise by one','Energy rises to five','The link is refused'],0,'The cap restricts recovery, while the link still consumes a possession and earns a point.'],
        ['Why can three pushes never fit in the standard four possessions?',['A team must alternate actions','Four possessions cap the score at four','Three pushes cost six energy but only one link is left'],2,'One link plus the starting energy supplies at most three.'],
        ['What can a trace establish on its own?',['That the player enjoyed the game','Whether a recorded transition followed the rule','That more energy improves real fitness'],1,'A trace can be checked against a transition function. Experience and physical claims need separate evidence.']
      ],
      brief:'Specify a five-possession variant with the original start and cap. Derive a score bound and give a legal trace. Explain what you would ask a player about the feedback.',
      model:'With five possessions, 2p ≤ 2 + 5 − p. Whole pushes cannot exceed two. Push, link, link, push, link attains nine points. Ask the player to predict the state after a rejected push before explaining it.'
    },
    {
      title:'Probability and choices',start:'Compare two ways to score',sources:[2,3],
      goal:'Calculate expected points, enumerate a two-turn distribution and choose a policy for a stated objective.',
      lead:'Would you choose a certain four points or a chance of ten?',
      terms:'A separate two-possession drill. Safe earns two points for certain. Attack earns five on success and zero otherwise. The two attack outcomes are independent with a constant probability p. Energy is reset and irrelevant here.',
      notes:`<p>A policy is a rule for choosing an action. Fix both choices before the drill for the first comparison. A second question asks what changes if the first result is visible before choosing again.</p>
        <h2>Decide what counts as success</h2>
        <p>Maximising average points and maximising the probability of reaching a target are different objectives. Write one down before comparing the options. Expected points are a probability-weighted average across possible outcomes. They need not be a score a team can obtain in one run.</p>
        <p>One attack has expected value 5p + 0 × (1 − p) = 5p. The safe action earns two. They tie when p = 2/5. For two attacks the mean is 10p. Adding means does not require independence. Multiplying the two success probabilities does require an appropriate dependence assumption.</p>
        <h2>Enumerate rather than rely on a lucky run</h2><p>List both failures, the two distinct ways to succeed once and both successes. Under independence, the probabilities are (1 − p)², 2p(1 − p) and p². Check that the three sum to one. Constant p and independence are classroom assumptions, not facts about sporting performance.</p>`,
      reveal:['What happens if both attempts always share the same outcome?','At p = 0.4 the mean is still four points. Under perfect agreement the chance of ten becomes 40% instead of 16%. The five-point outcome disappears.'],
      worked:'Compare the same policies under two targets',
      example:`<p>Take p = 0.4. Two safe actions always earn four. Two attacks produce zero with probability 0.6² = 0.36, five with probability 2 × 0.4 × 0.6 = 0.48 and ten with probability 0.4² = 0.16.</p>
        <p>The mean is 0 × 0.36 + 5 × 0.48 + 10 × 0.16 = 4. A single safe action and one attack also average four. They give either two points (60%) or seven (40%).</p>
        <h2>Choose by the actual objective</h2><p>To reach at least four, two safe actions succeed every time. To reach at least five, two attacks succeed in 48% + 16% = 64% of cases. The mixed pair succeeds in 40% and the safe pair never reaches five.</p>
        <p>If choices can adapt, begin with an attack for target five. After a success, a safe action preserves the target. After a failure, try another attack. The chance of meeting five remains 64%, but this policy never earns ten. Record whether adaptation is allowed.</p>`,
      question:['Why is “40% chance each time” insufficient for the two-attack distribution?','It gives the marginal chance for each attempt. Fatigue or learning can link the results. The product calculation also needs the conditional chance of the second success given the first result.'],
      lab:'Explore the full outcome distribution',
      experiment:'Start at 40% and target five. Predict the best policy for reaching the target. Switch the target to four, then vary the success probability. The explorer enumerates all outcomes. It does not roll random numbers.',
      prompt:'Compare two targets at the same probability. Record the competing policies, the best chance at each target and why a tie in expected points does not settle the choice.',
      quiz:[
        ['At p = 0.6, what are expected points for two attacks?',['Three','Five','Six'],2,'Two times five times 0.6 gives six. No single two-attack run scores six.'],
        ['At p = 0.4, what is the chance of exactly one success in two independent attacks?',['24%','48%','64%'],1,'Either attempt can be the sole success. Add the two 0.24 cases.'],
        ['At p = 0.4 and a target of four, which fixed pair maximises the chance of reaching it?',['Safe twice','One of each','Attack twice'],0,'Only two safe actions guarantee four.'],
        ['A missed first attempt changes the second success chance. Which calculation needs revisiting?',['Adding probabilities of disjoint outcomes','The fixed safe score','Using p squared for both successes without checking dependence'],2,'Joint probabilities depend on conditional behaviour. Check both conditional branches.']
      ],
      brief:'Use p = 0.5 and target seven. Compare all three fixed policies by mean and by chance of reaching seven. State which criterion you would use and one dependency to investigate.',
      model:'The safe pair has mean four and 0% chance. A mixed pair averages 4.5 with a 50% chance. Two attacks average five with a 25% chance. Target attainment favours the mixed pair. Test whether the first action changes the second chance.'
    },
    {
      title:'Football systems and tactics',start:'Read the far side',sources:[4,5],
      goal:'Define a tactical opportunity, compare actions within a defensive shape and explain the cost of misreading it.',
      lead:'When is the far side worth a pass?',
      terms:'Harbour Yard · fictional football trials. A success is a controlled reception beyond a marked line within two passes. Every possession counts once. Compressed defence, switch 16/20, recycle 6/10. Spread defence, switch 4/10, recycle 10/20.',
      notes:`<p>Picture the ball on the left. A defender who moves toward the ball may vacate space on the right. Switching play means moving the attack to the other side. Recycling means using a nearby supporting player to keep possession and create another passing angle.</p>
        <h2>Read space, time and cover together</h2>
        <p>Width gives a receiver room only if the ball can reach them before the defence recovers. Check pressure on the passer, the receiver’s space and which teammate can cover a turnover. A good passing route on paper can close while the ball travels.</p>
        <p>For our model divide the pitch into left, central and right lanes. Inspect the defence before the pass. Call it compressed if all three defenders are in the ball-side or central lanes. In the spread setup one defender occupies the far lane. These two shapes are our simplified categories.</p>
        <h2>Make the outcome measurable</h2>
        <p>Start the record when the left player takes control. End it after a controlled reception beyond the line, a turnover or the second pass. A turnover counts as an unsuccessful possession. One completed sideways pass is insufficient. We measure progress through this exercise, not goals or match victories.</p>`,
      reveal:['Why classify the defenders before the outcome?','Changing the label after a failed pass can make the original decision seem worse than it looked at the time. Use a fixed start frame and a written lane definition.'],
      worked:'Compare the options within each shape',
      example:`<p>Against compressed opposition, a switch succeeded on 16 of 20 attempts, or 80%. Recycling succeeded on six of ten, or 60%. The observed advantage of switching is 20 percentage points.</p>
        <p>Against a spread defence, switching produced 4/10 = 40%. Recycling produced 10/20 = 50%. The switch advantage is now −10 points. A rule based on these logs would switch against compression and recycle against spread.</p>
        <h2>Ask what the comparison leaves out</h2>
        <p>These are separate possessions. We never observe both actions on exactly the same attempt. If the strongest passers selected the switches, skill could explain some of the difference. Compare matched starting situations and rotate roles before claiming that one tactic caused better outcomes.</p>
        <p>A policy comparison also depends on the consequence of a miss. If losing the ball near your own line matters more than a missed opportunity, collect turnover location and recovery data before using this measure alone.</p>`,
      question:['Would a pass into the right lane automatically count as a success?','No. Check controlled reception beyond the marked line within the two-pass window. A pass at the same depth can change sides without meeting the objective.'],
      lab:'Draw a route through the defence',
      experiment:'Set the defensive shape before selecting a pass. Predict which action has the higher observed rate. Trace both options against each shape. The arrows illustrate intended paths. The count panel compares past fictional possessions, without predicting an individual pass.',
      prompt:'Name the cue that changed your choice. Give the relevant numerators and denominators, the difference in points and one reason a different team might get another result.',
      quiz:[
        ['Which is admissible evidence when choosing the initial pass?',['The defender positions at first control','Whether the receiver later lost the ball','The final match result'],0,'Only the first cue is available at the time of this choice.'],
        ['Against compression, how much higher is the observed switch rate?',['Ten percentage points','Twenty percentage points','Sixteen percentage points'],1,'16/20 is 80% and 6/10 is 60%. Subtract the rates.'],
        ['A switch reaches the far lane but the second pass is intercepted before any reception beyond the line. How is it coded?',['One goal','Discard the possession','One unsuccessful possession'],2,'Keep the attempt in the denominator even though the path changed sides.'],
        ['How could you reduce confounding by player skill in a new rehearsal?',['Keep only successful switches','Rotate passers across tactics in comparable setups','Use the same action every time'],1,'Balanced role rotation makes skill less closely tied to the action under study.']
      ],
      brief:'Specify a paired rehearsal. Hold starting lanes and the pass window fixed, vary the action and rotate roles. Include a rule for a turnover, an ambiguous start and a missed observation.',
      model:'Define the region and starting frame before play. Alternate which action goes first across matched pairs and rotate roles. Count turnovers as failures. Flag ambiguous starts and missing observations separately. Report how many remain and test whether alternate classifications reverse the conclusion.'
    },
    {
      title:'Simulation limits and transfer',start:'Test a change of opponent',sources:[6,5],
      goal:'Verify a model, vary a key assumption and write a bounded recommendation for a new setting.',
      lead:'Will the same tactic travel?',
      terms:'Use the fictional M3 conditional rates. Against compression, switch 16/20 and recycle 6/10. Against spread, switch 4/10 and recycle 10/20. Weight both actions by the same proposed opponent mix. The adaptive policy assumes the shape is read correctly.',
      notes:`<p>First verify that the calculation implements the stated rules. Test both extreme cases, recompute an interior case and check that all rates remain between zero and one. Then ask the separate question of whether the model represents the setting in which you want to act.</p>
        <h2>A fair comparison needs a shared population</h2><p>The raw switch rate is 20/30. The recycle rate is 16/30. But two thirds of switch possessions faced compression, compared with only one third of recycle possessions. These observed totals describe the log. They cannot answer what would happen if both actions faced the same mix.</p>
        <p>Let c be the fraction of compressed situations in a proposed new series. Use the same c for both tactics. In percentage units, the switch estimate is 80c + 40(1 − c) = 40 + 40c. The recycle estimate is 60c + 50(1 − c) = 50 + 10c.</p>
        <h2>Test transportability</h2><p>This projection assumes the rates within each shape carry over. That could fail on a narrower pitch, with different players or under a faster press. A conditional policy also needs a reliable read of the defence. Distinguish a changed mix of situations from a changed response within each situation.</p>`,
      reveal:['What does passing an endpoint test establish?','It checks an implementation against its specified inputs. It does not show that next week’s opponents will behave like the fictional log. Compare a new observed series with the projected results.'],
      worked:'Find where the recommendation reverses',
      example:`<p>At 20% compressed situations, switching gives 40 + 40 × 0.2 = 48%. Recycling gives 50 + 10 × 0.2 = 52%. A fixed recycle policy leads by four points even though switching led in the raw log.</p>
        <p>Subtract the two expressions. Switching leads by 30c − 10 points. The tie is c = 1/3. At 60% compression the rate estimates are 64% for switching and 56% for recycling.</p>
        <h2>Price a reading error in lost opportunities</h2><p>With perfect recognition, switching against compression and recycling against spread yields 80c + 50(1 − c). At 60% compression this is 68%. If one quarter of each shape is misread, the expected loss is 0.25 × (0.6 × 20 + 0.4 × 10) = 4 points. The adaptive estimate falls to 64%, tying a fixed switch policy.</p>
        <p>The equal error probability in both groups is an assumption. If rushed players misread one shape more often, estimate separate error rates. Do not treat constructed percentages as measured future results.</p>`,
      question:['Why might perfect recognition add no benefit?','If every situation is compressed, always switching makes exactly the same decision. Any reading error can then hurt performance.'],
      lab:'Stress-test the policy',
      experiment:'Change the fraction of compressed situations and the chance of misreading each shape. When a read is wrong the player chooses the other action. Test 0% and 100% compression, then 60% compression and 25% error. Compare the three policies before changing either input.',
      prompt:'Give one case that reverses the fixed-policy ranking and one that removes the advantage of adaptation. Explain why the two tests address different assumptions.',
      quiz:[
        ['Why do the raw totals risk a misleading comparison?',['Different mixes of defensive shapes','The counts have no denominator','The samples must have equal numbers of successes'],0,'The tactics encountered different proportions of the easier condition. Standardise to a shared mix.'],
        ['At 20% compression, which fixed tactic has the higher estimated rate?',['Switch at 48%','Recycle at 52%','A tie at 50%'],1,'Use 20% of the compressed rate and 80% of the spread rate for each option.'],
        ['A 60% compressed mix with a 25% misread rate gives which adaptive rate?',['68%','60%','64%'],2,'Perfect reads give 68%. The weighted cost of misreading is four percentage points.'],
        ['What is the next test before applying this model to a different pitch?',['Repeat the spreadsheet with unchanged inputs','Collect a new matched playtest and compare conditional outcomes','Claim a win rate from controlled receptions'],1,'New observations can reveal changed within-shape behaviour. A calculation alone cannot validate transfer.']
      ],
      brief:'Assemble an original scenario specification and playtest report. Use the four practice files. Define the objective, state, actions, end rule, accessible controls and recording method. Give one boundary test, one tactical comparison, a transfer failure and a revision. Keep projections separate from observations.',
      model:'An auditable report lets a second reader replay the turn sequence, reproduce a probability, locate the starting lanes and identify when the recommendation changes. Explain how you would compare a new log with the old one. State which decisions remain unsupported.'
    }
  ];
  const btn=(key,text)=>'<button type="button" id="yard-'+key+'">'+text+'</button>';
  const select=(key,label,options)=>'<label>'+label+'<select id="yard-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const range=(key,label,start)=>'<label>'+label+'<input style="width:100%" type="range" min="0" max="100" step="1" value="'+start+'" id="yard-'+key+'"></label>';
  const archive='<h3>Playtest record</h3><p>Keep a case before changing the controls. Up to twelve snapshots fit in this record. Download before leaving.</p>'+
    btn('keep','Keep this case')+'<ol id="yard-log"></ol>';
  const experiments=[
    select('cap','Energy cap for the next run',[[4,'Four'],[2,'Two']])+btn('reset','Start a new run')+
      '<p>Start a new run to apply a changed cap. Keep a snapshot first. Each run has four legal actions.</p>'+
      '<div class="ee-actions">'+btn('push','Push · spend two')+btn('link','Link · recover one')+btn('undo','Undo last move')+'</div>',
    range('chance','Attack success probability (%)',40)+
      select('target','Target points',[[5,'At least five'],[4,'At least four'],[7,'At least seven'],[10,'At least ten']]),
    select('shape','Defence before the pass',[[0,'Compressed'],[1,'Spread']])+
      select('route','Proposed action',[[0,'Switch to the far side'],[1,'Recycle through support']])+
      '<div id="yard-pitch"></div>',
    range('mix','Compressed situations (%)',60)+range('error','Chance of misreading either shape (%)',0)
  ];
  const pct=n=>Number(n.toFixed(4))+'%';
  const by=key=>document.getElementById('yard-'+key);
  function turns(show){
    let cap=4,trace=[];
    function state(){
      const rows=[];
      let energy=2,points=0;
      for(const action of trace){
        energy=action==='Push'?energy-2:Math.min(cap,energy+1);
        points+=action==='Push'?3:1;
        rows.push(action+' → '+energy+' energy, '+points+' points');
      }
      return {energy,points,rows};
    }
    function paint(message=''){
      const {energy,points,rows}=state(),finished=trace.length===4;
      by('push').disabled=by('link').disabled=finished;
      by('undo').disabled=!trace.length;
      show(['Cap '+cap+' · '+trace.length+'/4 used · '+energy+' energy · '+points+' points',
        ...rows.map((r,j)=>(j+1)+'. '+r),
        finished?(points>=8?'Target reached.':'Target missed. Try another order.'):message||'Choose your next move.']);
    }
    by('reset').onclick=()=>{trace=[];cap=Number(by('cap').value);paint('New run. Start at two energy.')};
    by('cap').onchange=()=>paint('The current run keeps its cap. Start a new run to apply your selection.');
    by('undo').onclick=()=>{trace.pop();paint('Last move removed.')};
    by('push').onclick=()=>{
      if(state().energy<2)return paint('Push refused. You need two energy. The possession remains available.');
      trace.push('Push');paint();
    };
    by('link').onclick=()=>{trace.push('Link');paint()};
    paint();
  }
  function probability(show){
    const p=Number(by('chance').value)/100,q=1-p,target=Number(by('target').value);
    const outcomes=[
      ['Safe twice',[[4,1]]],
      ['One of each',[[2,q],[7,p]]],
      ['Attack twice',[[0,q*q],[5,2*p*q],[10,p*p]]]
    ];
    const rows=outcomes.map(([name,options])=>{
      const mean=options.reduce((total,[points,prob])=>total+points*prob,0);
      const chance=options.reduce((total,[points,prob])=>total+(points>=target?prob:0),0);
      return name+' · '+options.map(([v,w])=>v+' points at '+pct(w*100)).join(', ')+
        '. Mean '+Number(mean.toFixed(2))+'. Chance of target '+pct(100*chance)+'.';
    });
    show(['Success per attack '+pct(100*p)+' · target at least '+target,...rows]);
  }
  function tactics(show){
    const spread=Number(by('shape').value),recycle=Number(by('route').value);
    const players=[[48,150],[157,175],[265,53],[97,55]];
    const defenders=[[61,98],[127,65],spread?[242,87]:[151,108]];
    const marker=([x,y],j,attack)=>'<g transform="translate('+x+' '+y+')">'+
      (attack?'<circle r="13" fill="#ffe299"/>':'<rect x="-12" y="-12" width="24" height="24" fill="#b9e8ff"/>')+
      '<text font-size="12" font-weight="bold" y="4" text-anchor="middle" fill="#071729">'+(attack?'A':'D')+(j+1)+'</text></g>';
    const paths=recycle?['M62 154 L138 171','M150 161 L105 74']:['M61 144 L245 62'];
    by('pitch').innerHTML='<svg viewBox="0 0 310 210" role="img" aria-label="Proposed football route. Full positions and direction follow." style="width:100%;max-width:510px">'+
      '<defs><marker id="yard-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="white"/></marker></defs>'+
      '<rect width="310" height="210" rx="8" fill="#104a41"/><path d="M103 0V210 M207 0V210" stroke="#88bbb1" stroke-dasharray="4 5"/>'+
      '<path d="M0 80H310" stroke="#ffcb56" stroke-width="2"/><text x="155" y="19" text-anchor="middle" font-size="13" fill="white">Attack toward the top</text>'+
      paths.map(path=>'<path d="'+path+'" stroke="white" fill="none" stroke-width="3" marker-end="url(#yard-arrow)"/>').join('')+
      players.map((v,i)=>marker(v,i,true)).join('')+defenders.map((v,i)=>marker(v,i,false)).join('')+'</svg>';
    const rates=spread?['4/10 = 40%','10/20 = 50%']:['16/20 = 80%','6/10 = 60%'];
    show([(spread?'Spread. D3 is in the right lane.':'Compressed. D3 stays central.')+
      ' D1 guards the left and D2 the centre. Circles attack toward the top across the horizontal target line. Squares defend.',
      recycle?'Recycle. A1 on the left passes back to A2 centrally, then A2 aims beyond the line to A4 on the left.':
        'Switch. A1 on the left aims beyond the line to A3 on the right. A2 supports centrally and A4 waits on the left.',
      'Switch '+rates[0]+'. Recycle '+rates[1]+'.',
      (spread===recycle?'Your choice leads':'Your choice trails')+' by '+(spread?10:20)+' percentage points in this log. A drawn path does not guarantee a completed pass.']);
  }
  function transfer(show){
    const c=Number(by('mix').value)/100,e=Number(by('error').value)/100;
    const cross=40+40*c,keep=50+10*c,adaptive=(80-20*e)*c+(50-10*e)*(1-c);
    show(['Compressed '+pct(c*100)+' · spread '+pct((1-c)*100)+' · error in each group '+pct(e*100),
      'Fixed switch '+pct(cross)+'. Fixed recycle '+pct(keep)+'. Read and adapt '+pct(adaptive)+'.',
      'With a misread, the compressed rate falls from 80% to 60% and the spread rate from 50% to 40%. Weight each pair by the error chance, then combine the shapes. These are projections.']);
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
    const run=()=>[turns,probability,tactics,transfer][i](show);
    for(const input of document.querySelectorAll('#yard-controls input,#yard-controls select')){
      if(i!==0)input.oninput=run;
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
    const id='TR104-M'+(i+1),refs=m.sources.map(j=>readings[j]);
    const link=(n,title)=>'<a class="ee-link" href="#/lesson/TR104/'+id+'-L'+n+'">'+title+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(i+1)+' self-check')+'</section>';
    const sources='<h2>Further reading</h2><p>These sources inform the method. The teams, playtest counts and scoring rules in this course are fictional.</p><ul>'+
      refs.map(([title,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([question,answer])=>'<details class="ai-day"><summary>'+question+'</summary><p>'+answer+'</p></details>';
    const note=label=>'<label>'+label+'<textarea id="yard-note" rows="6" maxlength="4000" autocomplete="off"></textarea></label>';
    function layout(n){
      if(n<1||n>4)return '';
      let title,body;
      if(n===1){title=m.lead;body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+sources}
      else if(n===2){title=m.worked;body=m.example+reveal(m.question)}
      else{
        const play=n===3;
        title=play?m.lab:m.title+' · Evidence check';
        const controls=play?'<p>'+m.experiment+'</p><div id="yard-controls">'+experiments[i]+'</div>'+
          '<div id="yard-output" role="status" aria-atomic="true"></div>'+archive+note(m.prompt):
          '<form id="yard-questions" novalidate>'+m.quiz.map(([q,options],j)=>
            '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((text,k)=>
              '<label><input type="radio" name="item'+j+'" value="'+k+'"> '+text+'</label>').join('')+'</fieldset>').join('')+
            note(m.brief)+'<button>Check my reasoning</button><div role="status" id="yard-feedback"></div></form>';
        body='<p>Use invented situations only. This exercise carries no credit. Entries clear on leaving or reloading. Download before leaving and reopen the text in a local editor. Nothing is submitted.</p>'+
          '<div class="ai-form" id="yard-task" data-step="'+n+'">'+controls+
          btn('save','Download text record')+'<p role="status" id="yard-status"></p></div>';
      }
      return '<h1>'+title+'</h1><section class="read"><p>'+id+' · '+m.title+'</p><p><strong>Model</strong> · '+m.terms+'</p>'+body+'</section>';
    }
    function after(n){
      return '<div class="read">'+(n>1?link(n-1,'Previous lesson'):'')+
        (n<4?link(n+1,['','Study the worked case','Run the playtest','Check your evidence'][n]):link(1,'Review the method'))+'</div>';
    }
    function mount(){
      const task=by('task');
      if(!task)return;
      const n=Number(task.dataset.step),lesson=id+'-L'+n;
      const gather=n===3?practice(i):assessment(m);
      by('save').onclick=()=>{
        const record=['Hephzibah Behulah University · Trading · TR104 Learning Through Game Systems',
          lesson+' · '+m.title+' · Fictional playtest · No credit',m.terms,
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
  modules.forEach((m,j)=>{window['TR104M'+(j+1)]=build(m,j)});
})();
