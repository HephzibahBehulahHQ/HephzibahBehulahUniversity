// EE203 · The Lantern Festival is an invented animation, entirely on the page.
(() => {
  'use strict';
  const notice='Virtual study only. All events, rules and scores belong to a fictional animation. Results describe this model only. Practice carries no academic credit.';
  const transitions=['CODESYS · Statechart transitions and guards','https://content.helpme-codesys.com/en/CODESYS%20UML/_uml_elem_transition.html'];
  const scale=['NIST · Inverting a linear calibration relationship','https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc366.htm'];
  const verify=['NASA · Product verification','https://www.nasa.gov/reference/5-3-product-verification/'];
  const config=['NASA · Configuration management','https://www.nasa.gov/reference/6-5-configuration-management/'];
  const script=[520,680,720,620,700];
  const rule='Only scores from 200 to 1,000 inclusive are valid. At each tick, apply the first matching rule. Invalid score → HOLD. Otherwise reset → READY. Otherwise HOLD persists. Otherwise a score of at least 680 → SHOW. Otherwise retain the previous state. Count the resulting state.';
  const valid=x=>x>=200&&x<=1000;
  function step(before,x,reset,version=1){
    if(version===3&&reset)return ['READY','variant checks reset first'];
    if(!valid(x))return ['HOLD','outside 200 to 1,000'];
    if(reset)return ['READY','valid reset'];
    if(before==='HOLD'&&version!==4)return ['HOLD','HOLD retained'];
    if(version===2?x>680:x>=680)return ['SHOW','cue qualifies'];
    return [before,'retain prior state'];
  }
  function trace(at,replacement,reset){
    let before='READY';
    return script.map((raw,i)=>{
      const tick=i+1,x=tick===at?replacement:raw;
      const [after,reason]=step(before,x,tick===reset);
      const row={tick,x,before,after,reason,reset:tick===reset};
      before=after;
      return row;
    });
  }
  const describe=row=>'Tick '+row.tick+' · '+row.x+(row.reset?' with reset':'')+' · '+row.before+' → '+row.after+' · '+row.reason;
  // Fixed expectations come from the stated contract, independently of the model runner.
  const tests=[
    ['Boundary','READY',680,false,'SHOW'],
    ['Below','READY',679,false,'READY'],
    ['Conflict','SHOW',1001,true,'HOLD'],
    ['Memory','HOLD',720,false,'HOLD'],
    ['Reset','HOLD',720,true,'READY'],
    ['Persistence','SHOW',620,false,'SHOW']
  ];
  const units=[
    {
      title:'Sequence specifications',
      hook:'Two cues arrive on the same animation tick. Which one should the storyboard honour?',
      refs:[transitions,verify],
      lesson:['Specify one decision per tick',
        'The Lantern Festival is a fictional animation of a paper moon. Its state determines the frame caption. READY means a blank stage. SHOW means the moon appears. HOLD means display a review card. We study the sequence of captions, with no external inputs. Recall the distinction between an observation and stored state from EE103.',
        'At the beginning of each tick read the old state, an integer story score and a reset flag. Take exactly one decision and record the new state. A guard is a condition for a transition. A guard can stay true across several ticks. We use its value each tick, without requiring a new rising edge.',
        'The rule for this animation is explicit. '+rule,
        'Write a state table with old state, score, reset, first matching rule and new state. Account for all three starting states. Test determinism by finding a row with two true conditions. State why priority still yields a single result.',
        'Derive an invariant. Once HOLD appears, every subsequent row remains HOLD until a valid reset occurs. A fresh invalid row keeps it there. A valid row without reset reaches the memory rule. These possibilities exhaust the rows before a valid reset.'],
      worked:['The reset that did not count',
        'Start READY. The five scores are 520, 680, 1,001, 620 and 700. Reset appears only on tick 3. Treat each score as a separate sample. The initial state sits outside the five counted results.',
        'Tick 1 retains READY at 520. Tick 2 reaches SHOW because equality at 680 qualifies. Tick 3 has an invalid score and a reset together. The invalid rule comes first, so record HOLD. There is no second decision in that tick.',
        'Tick 4 is valid but carries no reset. Tick 5 even exceeds the cue threshold. Both stay HOLD. Only one tick ends in SHOW. A rule that automatically resumed the animation at the next qualifying score would have different memory.',
        'Move the same reset to tick 4. Now tick 3 still enters HOLD, tick 4 goes to READY and tick 5 reaches SHOW. Two ticks end in SHOW. The count changed because the ordering of events changed. Confirm it from the complete state sequence.'],
      task:'Start READY with 520, 680, 720, 620, 700. Replace one selected tick by 1,001 and optionally place one reset. Enter 0 to omit an event. '+rule,
      controls:[['Invalid tick (0 for none)',3,0,5,1],['Reset tick (0 for none)',3,0,5,1]],
      cases:[[3,3],[3,4]],ask:'How many ticks end in SHOW?',unit:'SHOW ticks',
      calculate:([invalid,reset])=>{
        const rows=trace(invalid,1001,reset);
        return [rows.filter(row=>row.after==='SHOW').length,rows.map(describe).join('\n')+'\nCount each SHOW result, including a retained one.'];
      },
      quiz:[
        ['Old state HOLD. A valid 720 and reset coincide. Which state follows?',['SHOW','READY','HOLD'],1,'The valid reset takes priority over memory and the cue. Only one decision occurs.'],
        ['Old state SHOW, score 620, no reset. Which state follows?',['SHOW','READY','HOLD'],0,'The score is valid. No rule requests a change, so the prior state persists.'],
        ['Which row distinguishes invalid-first from reset-first priority?',['680 without reset','520 with reset','1,001 with reset'],2,'This is the only row where invalidity and reset compete.']
      ],
      transfer:'Starting READY, compare 680 then 520 with 520 then 680. Use no resets. Explain why the final state is weak evidence about the sequence.',
      comparison:'The first order gives SHOW then SHOW. The second gives READY then SHOW. Both finish SHOW but only the first displays the moon on both ticks. Preserve time-indexed evidence.'
    },
    {
      title:'Analogue scaling',
      hook:'The display rounds to sixty. Is the underlying value really at the cue threshold?',
      refs:[scale,transitions],
      lesson:['Convert a score without moving the threshold',
        'Treat a continuous artistic intensity as a percentage from 0 to 100. The fictional authoring scale records integer scores. Endpoints 200 and 1,000 represent 0% and 100%. Assume a straight line between them. The slope is 100 divided by 800, or 0.125 percentage point per count.',
        'The forward model is x = 200 + 8p, with percentage p. Its inverse is p = (x − 200) / 8. Subtract the offset before dividing. Checking both endpoints detects the common error of dividing x by ten.',
        'For a valid score, p ≥ 60 is equivalent to x ≥ 680 because the slope is positive. Compare the unrounded quantity. This cue test alone cannot determine a state change. A valid reset or the prior HOLD state can take precedence.',
        'Reject out-of-domain samples in this model. Clamping 1,001 to 1,000 would turn an invalid observation into a seemingly valid maximum. Distinguish the assumed line from empirical calibration. Two chosen endpoints do not establish linearity between them.',
        'For a symmetric score bound b, examine x − b and x + b. If either leaves the domain, flag the range for review. Otherwise map both endpoints. A range spanning the threshold makes a definitive cue claim unjustified even when the centre qualifies.'],
      worked:['Two identical rounded labels',
        'At 679 counts the scaled value is (679 − 200) / 8 = 59.875%. At 680 it is 60%. A whole-percent display shows 60% for either one. Only the second meets the unrounded cue rule.',
        'Take 680 ± 2 counts as a hypothetical bound. It spans 678 to 682. The endpoints convert to 59.75% and 60.25%. The nominal score qualifies, but the interval does not establish that every compatible score qualifies.',
        'At 683 ± 2 the lowest possible score is 681, above the threshold. Compare this with 682 ± 2. Equality is included, so the latter also qualifies throughout the interval.',
        'Now test 201 ± 2. The nominal score is valid but 199 lies outside the specified scale. Report that limitation explicitly. A numerical extrapolation would conceal the missing model assumption.'],
      task:'Scale the nominal score to a percentage using (score − 200) ÷ 8 with a 60% cue. Predict before rounding. Choose a bound in counts and distinguish the centre decision from a statement about the whole interval.',
      controls:[['Nominal score',679,200,1000,1],['Symmetric bound (counts)',0,0,40,1]],
      cases:[[679,0],[680,2]],ask:'Nominal intensity (%)',unit:'%',
      calculate:([x,b])=>{
        const low=x-b,high=x+b,p=(x-200)/8;
        const detail=!valid(low)||!valid(high)?'Range leaves the model domain. Do not extrapolate.':
          'Range '+(low-200)/8+'% to '+(high-200)/8+'%. '+(low>=680?'All values qualify.':high<680?'No value qualifies.':'The cue decision is uncertain across this interval.');
        return [p,'('+x+' − 200) ÷ 8 = '+p+'%. Whole-percent display '+Math.round(p)+'%. Nominal cue '+(x>=680?'qualifies.':'falls short.')+' Scores '+low+' to '+high+'. '+detail+' A cue alone does not determine the new state.'];
      },
      quiz:[
        ['Which score represents 25%?',['250','200','400'],2,'Use 200 + 8 × 25 = 400. The offset is part of the mapping.'],
        ['Which interval guarantees a qualifying cue?',['680 ± 1','682 ± 2','679 ± 0'],1,'The lower endpoint is exactly 680 and the comparison includes equality.'],
        ['Why preserve a raw 1,001?',['It records a domain violation','It proves 100% intensity','It justifies rounding to 1,000'],0,'The rule rejects out-of-domain values. Clipping loses information that affects the state table.']
      ],
      transfer:'A designer proposes an 80% cue. Derive the new raw threshold and the smallest nominal integer score whose entire ±3 count interval qualifies. Explain one limitation.',
      comparison:'The new threshold is 200 + 8 × 80 = 840. A nominal 843 gives 840 to 846, so all values qualify. The assumed bound is not a probability and prior state or reset can still prevent SHOW.'
    },
    {
      title:'Fault diagnosis',
      hook:'The final caption looks right. Could a changed score have hidden the moon on an earlier frame?',
      refs:[transitions,verify],
      lesson:['Locate the first disagreement',
        'A fault in this exercise means a deliberate substitution in a list of fictional animation scores. Keep a reference run and a changed run. Start both at READY and use identical reset timing. Change exactly one score and keep the original sequence.',
        'Compare rows at matching ticks. Log the first changed input, the first different resulting state and how many ticks end in different states. One changed input may lead to zero, one or several different captions because multiple inputs can satisfy the same guard and because states carry memory.',
        'Distinguish detection from diagnosis. A difference establishes that the traces disagree. It cannot alone identify the reason. A late cue and a stricter threshold can both suppress a boundary transition. Inspect the recorded score and test a second scenario to separate these explanations.',
        'Choose an observation window before interpreting recovery. If no agreement returns by the last tick, record that fact. Avoid predicting what would happen after the evidence ends. State which extra event would let you test a recovery claim.'],
      worked:['One substitution, three different captions',
        'The reference scores are 520, 680, 720, 620 and 700. Without resets the resulting states are READY, SHOW, SHOW, SHOW and SHOW. At tick 4, a sub-threshold but valid score retains SHOW.',
        'Replace only tick 3 with 1,001. Now the states are READY, SHOW, HOLD, HOLD and HOLD. First divergence occurs at tick 3 and three of five results differ. The later scores are unchanged. Explain their effects using the old state in each row.',
        'Place a valid reset at tick 4 in both runs. The reference now ends SHOW, READY, SHOW over ticks 3 to 5. The changed run ends HOLD, READY, SHOW. Only tick 3 differs. Matching final states conceal the earlier discrepancy.',
        'For a counterexample change only tick 3 from 720 to 710 with no reset. All states agree because both scores qualify. A state-only comparison cannot prove that the inputs match.'],
      task:'Compare two runs from READY. The reference is 520, 680, 720, 620, 700. Change one score. Apply any reset to both runs. '+rule,
      controls:[['Tick to replace',2,1,5,1],['Replacement score',679,0,1200,1],['Common reset tick (0 for none)',0,0,5,1]],
      cases:[[2,679,0],[3,1001,0]],ask:'How many ticks have different resulting states?',unit:'different ticks',
      calculate:([k,x,r])=>{
        const a=trace(0,0,r),b=trace(k,x,r),diff=b.filter((row,i)=>row.after!==a[i].after);
        return [diff.length,'Reference run\n'+a.map(describe).join('\n')+'\nChanged run\n'+b.map(describe).join('\n')+'\n'+
          (diff.length?'First divergence at tick '+diff[0].tick+'. Different ticks · '+diff.map(d=>d.tick).join(', ')+'.':
          x===script[k-1]?'The replacement repeats the original score.':'Input differs but no resulting state changes in this window.')+' Compare prior states before attributing later differences.'];
      },
      quiz:[
        ['Which comparison isolates a single score substitution?',['Same reset timing and initial state in both runs','Change the score and initial state','Compare only the final caption'],0,'Holding the remaining conditions fixed supports attribution within this model.'],
        ['720 changes to 710 and both traces match. What follows?',['Inputs must match','These outputs cannot distinguish those inputs','The model ignores all high scores'],1,'Both values can activate the same rule. Other substitutions may produce different results.'],
        ['The last observed state is HOLD. Which statement is defensible?',['HOLD lasts forever','A valid reset occurred on this tick','The trace ends before any later recovery is shown'],2,'Finite observations cannot establish the future. A valid reset would have produced READY.']
      ],
      transfer:'Compare a score of 679 under the inclusive rule with 680 under a strict greater-than rule. Both start READY with no reset. Propose a discriminating follow-up and expected results.',
      comparison:'Both remain READY. Reuse an identical score of 680 with the same initial conditions under both rules. The inclusive rule reaches SHOW while the strict rule stays READY. Preserve the input as well as the caption.'
    },
    {
      title:'Commissioning evidence',
      hook:'Five recorded cases agree. The missing sixth case is the only one that would expose a changed rule.',
      refs:[verify,config,transitions],
      lesson:['Build an acceptance record for the animation',
        'Here commissioning means a desk review of a fictional animation revision. Give the requirement, candidate version, initial state, score, reset flag, expected result and observed result for each case. Derive the expected result from the stated contract before evaluating the candidate.',
        'Run each case independently. Restore its specified initial state instead of carrying the preceding result forward. This isolates individual guards. Also keep a separate multi-tick trace to examine memory across rows. The two forms of evidence answer different questions.',
        'Our six planned cases are Boundary, Below, Conflict, Memory, Reset and Persistence. Coverage is executed cases divided by six. Agreement is matching cases divided by executed cases. Report both counts with their denominators. An omitted case is unobserved, even when every executed case matches.',
        'Use deliberately altered rules to test the quality of the cases. A suite that accepts a known variant has a blind spot for that change. Even six agreements establish only the listed comparisons. Retain the discrepancy, the proposed correction and the repeated results as separate records.',
        'A reviewer should be able to reproduce the decision without trusting a screenshot. State which assumptions were supplied, who still needs to judge the story and which claims cannot be supported by this page.'],
      worked:['The missing boundary case',
        'Contract A uses the first matching rule. '+rule,
        'Write the six expectations. 1 Boundary · READY, 680, no reset → SHOW. 2 Below · READY, 679, no reset → READY. 3 Conflict · SHOW, 1,001, reset → HOLD.',
        '4 Memory · HOLD, 720, no reset → HOLD. 5 Reset · HOLD, 720, reset → READY. 6 Persistence · SHOW, 620, no reset → SHOW.',
        'Candidate B uses a strict threshold above 680. Execute cases 2 to 6. Five of five agree, with only five of six planned cases covered. Execute case 1. Candidate B remains READY where the contract requires SHOW. Now coverage is six of six and agreement falls to five of six.',
        'Preserve the failing trace. Compare with candidate A on all six cases. Six agreements support the correction for this suite. Repeat the earlier multi-tick trial as a regression check. A stronger suite could also probe 199, 200, 1,000 and 1,001 without a reset.'],
      task:'Choose a candidate. 1 follows the contract. 2 uses a strict threshold. 3 checks reset before invalidity. 4 skips the HOLD memory guard. Enter 0 to run all cases or a case number to omit that case. Count matches among executed cases. '+rule,
      controls:[['Candidate (1 to 4)',2,1,4,1],['Omitted case (0 for none)',1,0,6,1]],
      cases:[[2,1],[2,0]],ask:'How many executed cases match?',unit:'matches',
      calculate:([version,omit])=>{
        let count=0;
        const rows=tests.map(([name,old,x,flag,expected],i)=>{
          const prompt=(i+1)+' '+name+' · '+old+' / '+x+' / '+(flag?'reset':'no reset')+' · expected '+expected;
          if(i+1===omit)return prompt+' · OMITTED';
          const [observed,why]=step(old,x,flag,version);
          if(observed===expected)count++;
          return prompt+' · observed '+observed+' · '+(observed===expected?'match':'DIFFERENCE')+' · '+why;
        });
        const total=omit?5:6;
        return [count,'Coverage '+total+'/6. Agreement '+count+'/'+total+'.\n'+rows.join('\n')+'\n'+(omit?'Recover the omitted comparison. ':'All planned cases executed. ')+(count<total?'Preserve every discrepancy before revising.':'Agreement is confined to the cases shown.')];
      },
      quiz:[
        ['Five of five agree when one planned case is omitted. What is coverage?',['5/5','5/6','6/6'],1,'The plan contains six cases. The denominator for agreement is the executed subset.'],
        ['Which case exposes a rule that gives reset priority over invalidity?',['Below','Memory','Conflict'],2,'At 1,001 with reset, the contract reaches HOLD. Checking reset first would yield READY.'],
        ['What is the strongest record after a correction?',['Both versions, expectations, original discrepancy and repeated cases','Only a green summary','Only the latest final state'],0,'Preserve the comparison and its conditions so another reader can reproduce it.']
      ],
      transfer:'A candidate skips HOLD memory. Identify the planned case that detects it. Explain how omission could hide the discrepancy and propose one new case with a reasoned expectation.',
      comparison:'Case 4 starts HOLD with 720 and no reset. The candidate reaches SHOW while the contract keeps HOLD. Omit case 4 and the other five agree. A new HOLD, 680, no-reset case also requires HOLD because memory precedes the inclusive cue.'
    }
  ];
  const linkStyle='style="display:block;margin:1rem 0"';
  const inputStyle='style="width:100%;max-width:16rem;display:block;font:inherit;color:#fff;background:#091925;border:1px solid #9abaa9;padding:.65rem;box-sizing:border-box;border-radius:.5rem"';
  const intro=([title,...body])=>'<h1>'+title+'</h1><div class="read">'+body.map(p=>'<p>'+p+'</p>').join('')+'</div>';
  function unit(u,n){
    const id='EE203-M'+n;
    const link=(i,text)=>'<a class="ee-link" '+linkStyle+' href="#/lesson/EE203/'+id+'-L'+i+'">'+text+' →</a>';
    const get=key=>document.getElementById(id+'-'+key);
    const start='<section class="read"><h2>'+u.title+'</h2><p>'+u.hook+'</p>'+link(1,'Start module '+n)+link(4,'Check module '+n)+'</section>';
    function practice(){
      return `<h1>Compare two animation cases</h1><p class="read">${u.task}</p>
        <form class="ai-form" id="${id}-lab" autocomplete="off">
          <fieldset><legend>Set the fictional inputs</legend>
          <div class="ee-actions"><button type="button" id="${id}-a">Use case A</button>
          <button type="button" id="${id}-b">Use case B</button></div>
          <p>These buttons replace the settings and clear the prediction. Download your result before changing a value.</p>
          ${u.controls.map(([label,value,min,max,step],j)=>`<label>${label}
            <input ${inputStyle} type="number" step="${step}" min="${min}" max="${max}" required value="${value}" name="v${j}"></label>
            <small>Range ${min} to ${max} · step ${step}</small>`).join('')}

          </fieldset>
          ${n===4?'<details><summary>Inspect all six planned inputs</summary>'+tests.map(([name,old,x,flag],i)=>'<p>'+(i+1)+' · '+name+' · '+old+' · '+x+' · '+(flag?'reset':'no reset')+'</p>').join('')+'</details>':''}
          <label>${u.ask}<input ${inputStyle} type="number" min="0" step="${n===2?0.001:1}" name="prediction" required></label>
          <p>${n===2?'Enter up to three decimal places. Use the exact scaled percentage.':'Enter a whole number.'} Keep the first result before changing a field.</p>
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
      return `<h1>Defend your trace</h1><p class="read">Three independent checks. Explain the transfer case in your own words. Only the selected answers are scored.</p>
        <form class="ai-form" id="${id}-check" autocomplete="off">
        ${u.quiz.map(([prompt,options],j)=>`<fieldset><legend>${j+1}. ${prompt}</legend>
          ${options.map((opt,k)=>`<label><input required type="radio" name="${id}-q${j}" value="${k}"> ${opt}</label>`).join('')}</fieldset>`).join('')}
        <label for="${id}-note">Transfer exercise · unscored<br>${u.transfer}</label>
        <textarea id="${id}-note" required rows="6" maxlength="1600"></textarea>
        <p>Leave out personal details. Your response stays on this page and in any text copy you download.</p>
        <button class="ee-primary">Check and compare</button></form>
        <section class="read" id="${id}-feedback"></section>`;
    }
    const portfolio=`<section class="read"><h2>Assemble your evidence</h2>
      <p>Preserve the state table, scaled boundary cases, the original and changed five-tick traces and the six-case review. Include the candidate numbers, omissions, predictions, results, reasons and one extra case. Keep failed attempts alongside corrections. Identify the fictional assumptions and cite the sources of the concepts.</p>
      <p>The catalogue portfolio requires a native PLC project, state table and fault-injection trace. The downloaded animation records can support the written evidence. They contain no native project or executable logic. Native work and formal review remain outstanding. This page provides no submission or credit.</p></section>`;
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
    function download(kind,body){
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
      a.download=id+'-'+kind+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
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
          const label=predicted===value?'Prediction matches':'Review your prediction';
          result(box,label,lines,'practice');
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
  units.forEach((u,i)=>{window['EE203M'+(i+1)]=unit(u,i+1)});
})();
