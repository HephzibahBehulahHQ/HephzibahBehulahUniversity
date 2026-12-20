// TR201 · Markets and Economic Evidence. All case data are invented.
(() => {
  'use strict';
  const readings=[
    ['US Department of Justice · Herfindahl–Hirschman Index','https://www.justice.gov/atr/herfindahl-hirschman-index'],
    ['University of Victoria · Externalities','https://pressbooks.bccampus.ca/uvicecon103/chapter/5-1-externalities/'],
    ['University of Victoria · Taxes and subsidies','https://pressbooks.bccampus.ca/uvicecon103/chapter/4-6-taxes/'],
    ['HM Treasury · The Green Book 2026, uncertainty and switching values','https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026'],
    ['Cornell · Minimax regret (PDF, p. 13)','https://www.cs.cornell.edu/courses/cs5846/2021sp/cs576wk1.pdf#page=13']
  ];
  const modules=[
    {
      title:'Market structure',start:'Draw the market boundary',sources:[0],
      goal:'Define a market, measure concentration and test whether a change of boundary alters the conclusion.',
      lead:'Do four couriers mean customers have four choices?',
      terms:'Rill Quay is fictional. October dispatch logs count 100 same-day island parcels across independent operators A, B, C and D. They carried 40, 30, 20 and 10 respectively. A separate evening service E carried another 100 next-day parcels.',
      notes:`<p>Build from TR101 supply and demand. A market definition is a claim about substitution. Specify the service, area, time window and unit of observation. A clinic waiting for refrigerated samples and a shop sending postcards might have different alternatives on the same quay.</p>
        <h2>Read the structure</h2><p>Many interchangeable sellers with easy entry can face strong price pressure. Differentiated services can retain some discretion. In an oligopoly, a few sellers may have to anticipate each other’s responses. A sole supplier might still face potential entry. Ask who controls routes, berth access and spare capacity before assigning a label.</p>
        <p>Use a consistent denominator. With percentage shares s, the Herfindahl–Hirschman Index (HHI) is the sum of s² across independent suppliers. Squaring gives a large firm extra weight. A monopoly scores 10,000. Four equal suppliers score 2,500. An index of 3,000 corresponds to 10,000 / 3,000 ≈ 3.33 equally sized suppliers. That figure describes concentration. The actual count here is four.</p>
        <p>Parcel counts measure volume. Revenue shares could differ if urgent deliveries command a premium. Concentration alone cannot establish markups, coordination or the effect of a merger. Keep the denominator and the proposed explanation separate.</p>`,
      reveal:['What evidence would justify counting E?','Look for actual switching to next-day delivery when same-day prices rose, check delivery deadlines and ask whether E had capacity. A shared harbour address tells us little about substitution.'],
      worked:'One dispatch log, two denominators',
      example:`<p>For same-day service alone, 40² + 30² + 20² + 10² = 3,000. Combine B and C under one owner and hold volume fixed. The new shares are 40%, 50%, 10%. The index rises to 4,200.</p>
        <h2>Check the change independently</h2><p>Expanding (b + c)² gives the original squares plus 2bc. Here 2 × 30 × 20 = 1,200 points. The shortcut assumes all other shares stay fixed.</p>
        <p>If next-day service qualifies, divide each count by 200. Shares become 20%, 15%, 10%, 5%, 50%. The independent baseline is 2,500 + 400 + 225 + 100 + 25 = 3,250. Adding an operator can raise concentration when its share is large. Combining B and C adds only 300 points here.</p>
        <p>Report both estimates as sensitivity checks. Choosing the boundary that delivers a preferred index would reverse the order of evidence and conclusion.</p>`,
      question:['What does the smaller change on the broad definition mean?','Each partner’s share halves when the denominator doubles. Their product falls to one quarter. The underlying parcel flows did not change.'],
      lab:'Change the boundary and the owner',
      experiment:'Keep the original same-day case. Predict the effect of common ownership for A and D, then change the service boundary. Compare the same pair on both definitions. Every case keeps parcel counts fixed.',
      prompt:'State which boundary suits a time-critical clinic. Give two calculated changes, a rival interpretation and one observation that would make you revise the boundary.',
      quiz:[
        ['Which observation most supports a broad market?',['The firms use similar colours','Many customers switch to E after a same-day price rise','Both services load at the quay'],1,'Switching is evidence of substitution. Check capacity and other changes before treating that response as causal.'],
        ['Four equal operators have what HHI?',['2,500','400','10,000'],0,'Each has 25%. Four squares of 25 sum to 2,500.'],
        ['What is the same-day increase for A and D under common control?',['50','400','800'],2,'The cross term is twice 40 times 10. The original squares are already in the baseline.'],
        ['What is needed to infer a price effect?',['Only the HHI','Evidence on competition, costs and substitution','A longer list of brand names'],1,'Prices depend on responses by buyers and rivals. A count of names may even mask common control.']
      ],
      brief:'On a different quay, firms carry 50, 25 and 25 of 100 parcels. Compute the index before and after the two smaller firms combine. State the weakest assumption behind interpreting this as a threat to customers.',
      model:'The baseline is 2,500 + 625 + 625 = 3,750. Two equal firms give 5,000, up 1,250. Shares may shift or easy entry may constrain prices. Ask who could add capacity and how quickly.'
    },
    {
      title:'Externalities and incentives',start:'Count the costs beyond the quay',sources:[1,2],
      goal:'Compare marginal private and social returns, choose an efficient quantity and distinguish a corrective charge from a resource cost.',
      lead:'Who loses sleep when the quay stays open?',
      terms:'A separate fictional evening trial offers up to five extra boat trips in order. Additional gross benefits are 18, 15, 12, 9 and 6 credits. Each trip uses 8 credits of resources. Each imposes the same noise harm on neighbours. Credits are a common accounting unit.',
      notes:`<p>An external cost falls on someone outside a decision and is absent from the private comparison. Here the operator can capture each trip’s full gross benefit and pays its resource cost. Residents receive no compensation. Treat all affected parties within one social boundary and use equal weights per credit.</p>
        <h2>Work at the margin</h2><p>For trip j, private gain is its benefit minus 8. Social gain subtracts marginal noise harm too. Rank trips from highest to lowest benefit. Take successive trips while marginal gain is positive. We skip zero gains by convention, since both quantities tie at that step.</p>
        <p>A charge per trip changes the operator’s incentive. If the authority is inside the boundary, paying it moves credits between parties. Count the harm itself and any real administration cost once. Do not subtract the charge again from total social benefit.</p>
        <p>A charge equal to constant marginal harm aligns choices in this model. Real exposure can depend on route, hour and cumulative disturbance. Ask whose sleep was measured and who could avoid the noise.</p>`,
      reveal:['What changes if the operator pays residents directly?','That payment may change incentives and distribution. Unless the disturbance itself changes, it still counts as harm. Check whether compensation and noise estimates describe the same loss.'],
      worked:'The fourth trip has a willing buyer',
      example:`<p>Assume harm of 3 per trip. Before any charge, private gains are 10, 7, 4, 1 and −2. The operator runs four trips. Social gains are 7, 4, 1, −2 and −5. Three trips maximise net benefit at 12 credits. Running four leaves 10.</p>
        <h2>Reconcile the accounts</h2><p>A charge of 3 leaves the operator with 45 gross benefit − 24 resource cost − 9 charges = 12. The authority receives 9 and residents bear 9 of noise harm. Together that gives 12 + 9 − 9 = 12. The gain over the uncharged outcome is 2, even though receipts are 9.</p>
        <p>If collecting the charge takes 3 credits of real staff time per evening, the same policy yields 9 after administration. Compare that with 10 under no intervention.</p>`,
      question:['Would a charge of 2 also select three trips?','Yes. The fourth private gain falls from 1 to −1 while the third remains +2. Discrete trips allow several charges to implement the same quantity.'],
      lab:'Set a charge and reconcile all three accounts',
      experiment:'Keep harm at 3. Compare charges of 0, 3 and 6. Then hold the charge fixed and change actual harm. Administration is zero in this explorer. Positive marginal returns determine trips.',
      prompt:'Explain who gains and who bears a loss. Compare receipts with the change in social value. Identify one missing exposure measure and a cost that would alter your conclusion.',
      quiz:[
        ['With harm 3, what is trip four’s social gain?',['1','−3','−2'],2,'Subtract both resources and noise from its gross benefit of 9.'],
        ['At a charge of 3, three trips yield how much revenue for the authority?',['12','9','3'],1,'Three trips each transfer three credits. This is a receipt, distinct from the net policy gain.'],
        ['If noise is unchanged, what happens to social value when receipts are returned as lump sums at zero cost?',['It stays the same at fixed trips','It doubles','It falls by the refund'],0,'The transfer cancels within the boundary. Its distribution may still matter to people.'],
        ['Why could a uniform charge perform poorly?',['Trips occur in order','Each trip uses fuel','Marginal disturbance varies by hour'],2,'One price can miss large differences in harm between otherwise similar journeys.']
      ],
      brief:'Recalculate the best trip count for harm of 5. Compare a charge of 3 with a charge of 5. Explain the largest fixed administrative cost the change could justify on net value alone.',
      model:'Social gains are 5, 2, −1, −4 and −7. Charge 3 selects three trips worth 6. Charge 5 selects two worth 7. The change can absorb one credit of extra cost before the two policies tie.'
    },
    {
      title:'Policy shocks',start:'Follow a fee through the market',sources:[2],
      goal:'Solve a competitive equilibrium with a per-unit wedge and separate model predictions from observed changes.',
      lead:'If couriers send the fee, do they bear it all?',
      terms:'Use a separate competitive parcel market for a single day. Q is continuous parcels per day. Buyers pay B = 30 − 0.2Q. Suppliers require S = 6 + bQ after fees. Both prices are credits per parcel. The operator remits t per parcel. No other disturbances or external costs enter the base model.',
      notes:`<p>At a common quantity, inverse demand gives willingness to pay for the last parcel and inverse supply gives the price needed to provide it. With a charge, B − S = t. Substituting both schedules gives 24 − (0.2 + b)Q = t, so Q = (24 − t) / (0.2 + b). Compare against t = 0 at the same slope.</p>
        <h2>Measure economic incidence</h2><p>The buyer’s burden per continuing parcel is the rise in B. The seller’s is the fall in S. Their sum equals the fee. Here the buyer fraction is 0.2 / (0.2 + b) and the seller fraction is b / (0.2 + b). Increasing b means supply quantity responds less to a given net price change. Holding demand fixed, sellers then absorb a larger fraction.</p>
        <p>These are level changes per traded unit. Total surplus also changes as some exchanges stop. With straight lines and no prior distortion, lost gains from trade form a triangle of area ½ × fee × reduction in quantity. Revenue collected on continuing trades is a transfer within the model.</p>
        <p>Use this as a conditional benchmark. The four firms in the October log do not establish price-taking behaviour. An observed rise after a fee could also reflect fuel costs or seasonal demand.</p>`,
      reveal:['What would you compare outside the model?','Track buyer prices, net receipts and volume on similar untreated routes over the same dates. Check earlier trends, spillovers and other simultaneous changes before arguing the comparison identifies an effect.'],
      worked:'A four-credit fee and a six-credit headline',
      example:`<p>Set b = 0.2. At zero fee, Q = 24 / 0.4 = 60. Both sides see 18 credits. For a fee of 4, Q falls to 20 / 0.4 = 50. Buyers pay 30 − 10 = 20. Sellers receive 6 + 10 = 16. The fee splits evenly, despite one side doing the paperwork.</p>
        <h2>Account for lost trades</h2><p>The authority receives 4 × 50 = 200 credits per day. Ten trades disappear. Their lost gains range from 4 down to 0, averaging 2. Total lost surplus is 20 per day. This calculation excludes any benefit from reducing noise.</p>
        <p>A fictional newspaper reports a rise from 18 to 24. That is a six-credit increase, four more than the model predicts. Check changes in service mix, inflation and route coverage. The discrepancy alone does not establish a cause.</p>`,
      question:['Would collecting the same fee from buyers change Q in this model?','No. Under full compliance and unchanged schedules, the price gap remains 4. Administrative costs, evasion or different perceptions could undermine that result.'],
      lab:'Change the fee and the supply response',
      experiment:'Keep a fee of 4 and compare b = 0.2 with b = 0.4. Compare each after-fee price with its own baseline. Try a zero fee too. Values display two decimals and calculations use full precision.',
      prompt:'Give the buyer and seller changes per parcel, lost daily gains and one assumption behind that loss. Name an untreated comparison and one way it could mislead.',
      quiz:[
        ['At b = 0.2 and t = 4, what is Q?',['50','60','20'],0,'Subtract the wedge from 24 before dividing by the combined inverse slopes of 0.4.'],
        ['Which calculation gives the seller burden per continuing parcel in that case?',['20 − 16','18 − 16','4 × 50'],1,'Compare the original price with the new net receipt. The buyer-seller gap is the whole fee.'],
        ['What is the lost daily surplus in the base worked case?',['200','40','20'],2,'Half of four times ten measures the triangle. Receipts of 200 remain inside the boundary.'],
        ['Demand rose on the policy date. What follows?',['The fee did nothing','A simple before and after comparison mixes effects','All price changes came from the fee'],1,'The fee-only benchmark fixes demand. A concurrent change breaks that comparison.']
      ],
      brief:'Set b = 0.4 and t = 6. Compute both quantities, buyer and seller burdens, receipts and lost gains. Explain why the loss formula needs revision if each parcel causes noise.',
      model:'Quantity falls from 40 to 30. The original price is 22. Buyers pay 24 and sellers receive 18, a split of 2 and 4. Receipts are 180 and the triangle is 30. Avoided external harm from ten fewer parcels would offset some or all of that loss.'
    },
    {
      title:'Scenario evaluation',start:'Write a conditional market brief',sources:[3,4],
      goal:'Compare alternatives by expected social value and worst regret, find a switching value and communicate uncertainty.',
      lead:'Which ferry schedule would you defend if demand disappoints?',
      terms:'A fictional one-week pilot has two exclusive and exhaustive demand states, busy and quiet. Incremental social values in credits versus existing service are 120 and −60 for Express, 60 and 30 for Flexible, and zero in both states for existing service. All include routine costs and estimated disturbance.',
      notes:`<p>Commit to one schedule before demand is known. Let p be the assumed chance of a busy week, the same across options. An expected value weights each state by its probability. For Express that gives 120p − 60(1 − p) = 180p − 60. Flexible gives 60p + 30(1 − p) = 30p + 30. These hypothetical weights are assumptions to test.</p>
        <h2>Choose a decision rule</h2><p>A decision maker maximising expected net social value compares the weighted totals. An alternative is minimax regret. In each state subtract each option’s value from the highest attainable value in that state. Then choose the option with the smallest worst shortfall. Regret measures an opportunity missed relative to perfect hindsight. It differs from the option’s own worst net value.</p>
        <p>Compare the rules before defending either. A credible probability estimate helps with weighting. A concern about a large avoidable mistake may motivate the second rule. Specify the set of scenarios, who bears the inconvenience and any minimum access requirement that excludes an option before scoring.</p>`,
      reveal:['What if the schedule changes demand itself?','A common busy-week probability may be untenable. Define external conditions shared by the options and model how each schedule affects demand within those conditions, or estimate option-specific responses.'],
      worked:'A busy harbour can still favour flexibility',
      example:`<p>At p = 0.70, Express gives 84 − 18 = 66 and Flexible gives 42 + 9 = 51. Existing service gives zero. Set the first two equations equal. The difference is 150p − 90, which vanishes at p = 0.60. Above this value Express leads under expected value.</p>
        <h2>Check the worst missed opportunity</h2><p>Busy-week best is 120 and quiet-week best is 30. Express regrets are 0 and 90. Flexible regrets are 60 and 0. Existing service regrets are 120 and 30. Minimising maximum regret selects Flexible even at p = 0.70 when both states remain in scope.</p>
        <p>Now a survey suggests an extra 30 credits of disruption for Express in quiet weeks only. Its quiet value falls to −90. Its expected lead becomes 180p − 120, so the switch rises to two thirds. At 70% Express still leads by 6. Check the survey population before adopting the estimate.</p>`,
      question:['What does the expected lead mean for one observed week?','A weighted difference of 6 can arise from a busy advantage of 60 and a quiet loss of 120. Neither realised state produces 6.'],
      lab:'Stress-test the choice before drafting',
      experiment:'Keep the 70% case. Move to 60%, then add the quiet-week disruption. Find a probability at which the additional harm reverses the expected-value recommendation. Both states remain admissible for regret. Displayed percentages are rounded to two decimals.',
      prompt:'Save the competing scenarios. Write a three-sentence brief giving the decision rule, switching value, an affected group and the evidence you would collect before proceeding.',
      quiz:[
        ['Without extra harm, where do Express and Flexible tie?',['60%','50%','70%'],0,'Solve 150p = 90. Both alternatives yield 48 credits at the switch.'],
        ['What is Express regret in a quiet week before extra harm?',['60','90','120'],1,'Flexible earns 30 while Express yields −60. The 90 gap includes the missed positive benefit.'],
        ['At 70% busy without extra harm, what does minimax regret choose?',['Express','Existing service','Flexible'],2,'Worst regrets are 90, 120 and 60 respectively. The rule compares maxima across both states.'],
        ['What makes a market brief reproducible?',['Omit conflicting results','Show inputs, assumptions, calculations and a condition for revision','Only name the favoured schedule'],1,'Another reader needs a baseline and enough evidence to challenge the recommendation.']
      ],
      brief:'Prepare the course market brief. At 65% busy compare both disruption assumptions and both decision rules. Cite a method source and label invented inputs. Use an earlier module to challenge one assumption. Name an affected group, an evidence gap and a revision trigger.',
      model:'At 65% Express falls from 57 to 46.5 with extra disruption. Flexible stays at 49.5 and existing service at zero. Expected value switches from Express to Flexible. Worst regret favours Flexible in both. Cite the Green Book for sensitivity testing. As in the noise trial, check whose sleep loss was valued. A revised quiet harm above 7.5 / 0.35 ≈ 21.43 changes the expected-value choice.'
    }
  ];
  const btn=(key,text)=>'<button type="button" id="market-'+key+'">'+text+'</button>';
  const select=(key,label,options)=>'<label>'+label+'<select id="market-'+key+'">'+options.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
  const range=(key,label,start)=>'<label>'+label+'<input style="width:100%" type="range" min="0" max="100" step="1" value="'+start+'" id="market-'+key+'"></label>';
  const archive='<h3>Case record</h3><p>Keep a case before changing the controls. Up to twelve snapshots fit in this record. Download before leaving.</p>'+
    btn('keep','Keep this case')+'<ol id="market-log"></ol>';

  const experiments=[
    select('scope','Service boundary',[[0,'Same-day only'],[1,'Include next-day']])+
      select('pair','Common control',[['none','All independent'],['BC','B and C'],['AD','A and D'],['AB','A and B']]),
    select('harm','Harm per trip (credits)',[3,0,1,4,5,8,10].map(v=>[v,v]))+
      select('charge','Charge per trip (credits)',[0,2,3,5,6,10].map(v=>[v,v])),
    select('fee','Fee per parcel (credits)',[4,0,2,6,8,10].map(v=>[v,v]))+
      select('slope','Inverse supply slope b',[0.2,0.1,0.4,0.6].map(v=>[v,v])),
    range('busy','Busy week probability (%)',70)+
      select('extra','Additional Express harm in quiet week (credits)',[0,15,30,60].map(v=>[v,v]))
  ];
  const by=key=>document.getElementById('market-'+key);
  const number=key=>Number(by(key).value);
  const total=list=>list.reduce((sum,v)=>sum+v,0);
  const fmt=v=>v.toFixed(2);
  function concentration(show){
    const broad=number('scope'),pair=by('pair').value;
    const shares=broad?{A:20,B:15,C:10,D:5,E:50}:{A:40,B:30,C:20,D:10};
    const hhi=()=>total(Object.values(shares).map(v=>v*v));
    const base=hhi();
    if(pair!=='none'){
      shares[pair]=shares[pair[0]]+shares[pair[1]];
      delete shares[pair[0]];delete shares[pair[1]];
    }
    show([(broad?'Both services · 200':'Same-day · 100')+' parcels · '+(pair==='none'?'Independent':pair+' combined'),
      'Shares · '+Object.entries(shares).map(([name,value])=>name+' '+value+'%').join(', '),
      'Independent HHI '+base+' → current HHI '+hhi()+' · increase '+(hhi()-base)+' points.',
      'Equivalent equal suppliers '+fmt(10000/hhi())+'. Check substitution before interpreting the boundary.']);
  }
  function noise(show){
    const h=number('harm'),c=number('charge'),gains=[10,7,4,1,-2];
    const trips=cost=>gains.filter(v=>v>cost).length;
    const privateNet=q=>total(gains.slice(0,q));
    const social=q=>privateNet(q)-q*h;
    const q=trips(c),best=trips(h);
    show(['Harm '+h+' · charge '+c+' credits per trip. Zero marginal gains skipped.',
      'Social gains by trip · '+gains.map(v=>v-h).join(', '),
      'Operator chooses '+q+' trips · social optimum '+best+' trips.',
      'Operator net '+(privateNet(q)-q*c)+' + receipts '+(q*c)+' − resident harm '+q*h+' = social value '+social(q)+' credits.',
      'Versus no charge '+(social(q)-social(trips(0)))+' credits of change. Gap to optimum '+(social(best)-social(q))+' credits.']);
  }
  function incidence(show){
    const t=number('fee'),b=number('slope'),base=24/(.2+b),q=(24-t)/(.2+b);
    const start=30-.2*base,buyer=30-.2*q,seller=6+b*q;
    show(['Fee '+t+' · b = '+b+' · parcels per day '+fmt(base)+' → '+fmt(q),
      'Initial price '+fmt(start)+' · buyer pays '+fmt(buyer)+' · seller retains '+fmt(seller)+' credits per parcel.',
      'Buyer burden '+fmt(.2*(base-q))+' · seller burden '+fmt(b*(base-q))+' credits per parcel.',
      'Daily receipts '+fmt(q*t)+' · lost gains '+fmt(.5*t*(base-q))+' credits. This excludes external effects.']);
  }
  function scenario(show){
    const chance=number('busy'),extra=number('extra');
    const express=120*chance-(60+extra)*(100-chance),flex=60*chance+30*(100-chance);
    const result=express===flex?'Tie':express>flex?'Express':'Flexible';
    show(['Busy '+chance+'% · extra quiet harm '+extra+' credits. Regret retains both states even at endpoint weights.',
      'Busy / quiet · Express 120 / '+(-60-extra)+' · Flexible 60 / 30 · existing 0 / 0.',
      'Expected credits · Express '+fmt(express/100)+' · Flexible '+fmt(flex/100)+' · existing 0. Choice · '+result+'.',
      'Switch at '+fmt(100*(90+extra)/(150+extra))+'% busy. Use unrounded values to decide.',
      'Worst regrets · Express '+(90+extra)+' · Flexible 60 · existing 120. Minimax choice · Flexible.']);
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
    const run=()=>[concentration,noise,incidence,scenario][i](show);
    for(const input of document.querySelectorAll('#market-controls input,#market-controls select')){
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
    const id='TR201-M'+(i+1),refs=m.sources.map(j=>readings[j]);
    const link=(n,title)=>'<a class="ee-link" href="#/lesson/TR201/'+id+'-L'+n+'">'+title+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(i+1)+' self-check')+'</section>';
    const sources='<h2>Further reading</h2><p>These sources inform the method. The markets, quantities and policy choices in this course are fictional.</p><ul>'+
      refs.map(([title,url])=>'<li><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([question,answer])=>'<details class="ai-day"><summary>'+question+'</summary><p>'+answer+'</p></details>';
    const note=label=>'<label>'+label+'<textarea id="market-note" rows="6" maxlength="4000" autocomplete="off"></textarea></label>';
    function layout(n){
      if(n<1||n>4)return '';
      let title,body;
      if(n===1){title=m.lead;body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+sources}
      else if(n===2){title=m.worked;body=m.example+reveal(m.question)}
      else{
        const play=n===3;
        title=play?m.lab:m.title+' · Evidence check';
        const controls=play?'<p>'+m.experiment+'</p><div id="market-controls">'+experiments[i]+'</div>'+
          '<div id="market-output" role="status" aria-atomic="true"></div>'+archive+note(m.prompt):
          '<form id="market-questions" novalidate>'+m.quiz.map(([q,options],j)=>
            '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+options.map((text,k)=>
              '<label><input type="radio" name="item'+j+'" value="'+k+'"> '+text+'</label>').join('')+'</fieldset>').join('')+
            note(m.brief)+'<button>Check my reasoning</button><div role="status" id="market-feedback"></div></form>';
        body='<p>Use invented situations only. This exercise carries no credit. Entries clear on leaving or reloading. Download before leaving and reopen the text in a local editor. Nothing is submitted.</p>'+
          '<div class="ai-form" id="market-task" data-step="'+n+'">'+controls+
          btn('save','Download text record')+'<p role="status" id="market-status"></p></div>';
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
        const record=['Hephzibah Behulah University · Trading · TR201 Markets and Economic Evidence',
          lesson+' · '+m.title+' · Fictional market data · No credit',m.terms,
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
  modules.forEach((m,j)=>{window['TR201M'+(j+1)]=build(m,j)});
})();
