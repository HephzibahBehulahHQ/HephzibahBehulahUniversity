// EE202 · Fictional archive display. The geometry is sheet space only.
(() => {
  'use strict';
  const notice='Virtual document review only. Symbols, capacities, coordinates and acceptance rules are invented for this exercise. No field work, equipment selection, construction or compliance decisions.';
  const nasa='https://www.nasa.gov/reference/';
  const req=['NASA · Technical requirements definition',nasa+'4-2-technical-requirements-definition/'];
  const trade=['NASA · Design solution definition',nasa+'4-4-design-solution-definition/'];
  const config=['NASA · Configuration management',nasa+'6-5-configuration-management/'];
  const verify=['NASA · Product verification',nasa+'5-3-product-verification/'];
  const tags=['IEC 81346-1 · Public scope of reference designations','https://webstore.iec.ch/en/publication/64021'];
  const sheet=['IEC 61082-1 · Public scope of electrotechnical documentation','https://webstore.iec.ch/en/publication/4469'];
  const models=[['Quill',4,5,'R'],['Folio',6,7,'R'],['Atlas',8,8,'S']];
  const lengthAt=y=>8+2*(y-1);
  const units=[
    {
      title:'Requirements and schematics',
      hook:'Two records say D2. Does the archive have two displays, or has one tag been copied?',
      refs:[req,tags,sheet],
      lesson:['Make the brief testable',
        'The fictional Lantern Archive needs an editable CAD sheet for a display panel. A curator wants each room status to have a named destination. Start with the information flow. A functional schematic says what relates to what. A layout says where marks sit on the drawing. A component schedule describes each tagged item. They answer different questions.',
        'In our studio notation, H1 represents the status hub. D1, D2 and D3 represent display groups. Arrows mean a status is reported to a display. They describe information only. Draw H1 → D1, H1 → D2 and H1 → D3, or write each relationship as a separate text row.',
        'Requirement T asks for exactly one schedule entry per schematic tag and no unexpected entries. Requirement C asks for enough named status positions. Requirement G keeps a drawing line clear of a note. Requirement V records which revision was checked. These are local exercise rules. IEC catalogue descriptions supply context for unambiguous identification and document presentation. They do not define our tag codes.',
        'Trace in both directions. From a requirement, identify a drawing object and a check. From each object, find its reason for existing. Mark unknowns explicitly. A matching pair of tags can still carry the wrong description. Ask a reader to reconstruct the brief from your rows.'],
      worked:['Four rows can still hide a missing object',
        'The expected set is H1, D1, D2, D3. The submitted schedule reads H1, D1, D2, D2. H1 and D1 occur exactly once. D2 has two rows and D3 has none. Two of four expected tags pass the unique-match check. Coverage is 2 ÷ 4 = 50%.',
        'Counting distinct expected names present would give three of four, or 75%. That answers a different question. A duplicated identifier cannot tell a reviewer which row to use. Raw row count would misleadingly suggest complete coverage.',
        'Check the source drawing before correcting anything. If the second D2 describes a different view of D2, retain one item and cross-reference the view. If the row describes D3, correct its tag with evidence. Both stories fit the count, so a count alone cannot settle intent.',
        'Write a trace row for T with the sheet revision, expected list, observed multiplicities, exception and proposed follow-up. Keep the original list so another reviewer can reproduce the discrepancy.'],
      task:'For each expected tag enter its occurrence count. Count a tag as matched only when it occurs once. Unexpected tags are tracked separately and can defeat T even at full coverage.',
      controls:[['H1 rows',1,0,3,1],['D1 rows',1,0,3,1],['D2 rows',2,0,3,1],['D3 rows',0,0,3,1],['Unexpected rows',0,0,3,1]],
      cases:[[1,1,2,0,0],[1,1,1,1,1]],ask:'Unique-match coverage (%)',unit:'%',
      calculate:values=>{
        const labels=['H1','D1','D2','D3'],bad=labels.filter((_,i)=>values[i]!==1);
        return [(4-bad.length)*25,(bad.length?'Review '+bad.join(', ')+'.':'Each expected tag occurs once.')+' Unexpected rows = '+values[4]+'. '+(bad.length||values[4]?'T remains unresolved.':'T matches this inventory.')+' Check descriptions independently.'];
      },
      quiz:[
        ['Expected H1, D1 and D2. Rows H1, D1, D1. How many expected tags occur exactly once?',['Two','One','Three'],1,'Only H1 is unique. D1 repeats and D2 is missing.'],
        ['A second view shows H1. What evidence supports retaining one schedule item?',['Both views point to the same documented object','The views are the same colour','The sheet has a spare line'],0,'The underlying identity controls the schedule. A second depiction need not introduce a new object.'],
        ['All expected tags occur once but X9 is unexplained. What can be claimed?',['T passes automatically','A display must be removed','Full unique-match coverage with an open exception'],2,'Coverage uses the expected set. T also tests for extra entries.']
      ],
      transfer:'An editor proposes replacing every occurrence of D2 with D3. Explain what this could break. Give a defensible decision rule and a regression check.',
      comparison:'A global edit could erase the valid D2 and redirect its trace. Establish the identity of the disputed row, change only confirmed references, then check the full expected set in both directions and record unresolved meanings.'
    },
    {
      title:'Component selection',
      hook:'The largest symbol has the most capacity. Why might it still be ineligible for this drawing?',
      refs:[trade,req],
      lesson:['Screen hard constraints before preferences',
        'The schedule has one row for H1. Choose its fictional library symbol by the number of status labels it supports, the width of its drawing box and the data schema it understands. No label count represents an electrical rating. Width is measured in drawing cells.',
        'Library extract A lists Quill with 4 labels, 5 cells and schema R. Folio offers 6 labels, 7 cells and schema R. Atlas offers 8 labels, 8 cells and schema S. The required schema is R. Assume no conversion. A missing attribute would need evidence before a choice could be justified.',
        'For a brief with N active labels, reserve B and width limit W, eligibility requires capacity ≥ N + B, width ≤ W and exact schema agreement. Headroom is capacity minus active labels minus reserve. A zero margin satisfies the stated boundary but absorbs no further increase.',
        'Once you have a feasible set, compare preferences. Fewer cells may help a crowded drawing. More headroom may preserve a later option. Record the priority and test how a change in the brief could reverse your ranking. Do not rank away a failed hard constraint.'],
      worked:['A narrow box and a growing brief',
        'D1, D2 and D3 request two, one and one labels respectively. Four are active. The curator wants one reserved position and permits seven cells for H1. Screen for at least five labels, at most seven cells and schema R.',
        'Quill misses capacity by one. Folio fits with one label beyond the reserve and no spare drawing width. Atlas fails both width and schema. Only Folio qualifies. Record H1, Folio, library extract A, quantity one, the input brief and these exclusions.',
        'A request for one more active label raises required capacity to six. Folio still qualifies exactly. A second additional label would leave no eligible entry. Document the conflict instead of quietly dropping reserve or changing the schema.',
        'Independently lower active demand to three and keep the original reserve and width. Quill and Folio now both fit. Compare the smallest acceptable footprint with the largest headroom. State which criterion determined your recommendation.'],
      task:'Count eligible H1 library entries. Both inequalities and schema R must hold. Quill has 4 labels and width 5, Folio 6 and 7, Atlas 8 and 8. Only Atlas has schema S.',
      controls:[['Active labels',4,1,10,1],['Reserved labels',1,0,4,1],['Width limit (drawing cells)',7,1,10,1]],
      cases:[[4,1,7],[3,1,7]],ask:'How many library entries qualify?',unit:'eligible',
      calculate:([n,b,w])=>{
        const rows=models.map(([name,cap,width,schema])=>{
          const reasons=[cap<n+b?'short by '+(n+b-cap)+' labels':'',width>w?'too wide by '+(width-w)+' cells':'',schema!=='R'?'schema mismatch':''].filter(Boolean);
          return [!reasons.length,name+' · '+(reasons.join(', ')||'eligible with '+(cap-n-b)+' spare after reserve')];
        });
        return [rows.filter(row=>row[0]).length,'Required capacity = '+(n+b)+'. '+rows.map(row=>row[1]).join('. ')+'.'];
      },
      quiz:[
        ['Five active labels plus one reserved, width seven, schema R. Which entry qualifies?',['Atlas','Quill','Folio'],2,'Folio meets the capacity and width boundaries exactly and matches R.'],
        ['Six active labels plus one reserved with schema R. What follows even at width ten?',['Accept Atlas','Report a conflict','Treat reserve as free capacity'],1,'Neither R entry supports seven labels. Increasing width cannot change the schema.'],
        ['Which record best supports a later review?',['Library revision, inputs, margins and exclusions','Selected name alone','A cropped picture of the symbol'],0,'A reviewer must be able to repeat the screen and see which assumptions mattered.']
      ],
      transfer:'With three active labels, one reserved and width seven, a colleague always chooses the narrowest symbol. Give the consequence of adding one active label and defend a choice under uncertainty.',
      comparison:'Quill initially qualifies at width five but has zero spare capacity after reserve. One extra active label exceeds it. Folio needs two extra cells and still qualifies after the change. State whether compactness or resilience to this change matters more.'
    },
    {
      title:'Panel layout and routing',
      hook:'A short line cuts through the revision note. Can a longer path preserve all the information?',
      refs:[sheet,trade],
      lesson:['Separate logical meaning from sheet geometry',
        'Freeze the relationship H1 → D1. Study one detail view with a local grid. Each symbol is represented by one anchor point. The H1 library width belongs to a different schedule view. We are measuring the length of an annotation line on a drawing. There are no physical distances.',
        'Let x increase to the right and y downwards from the upper left. H1 sits at (1,1) and D1 at (9,1). A protected note occupies x from 4 to 6 and y from 0 to 2, boundaries included. Requirement G forbids contact with the note and limits the annotation to 14 grid steps.',
        'Choose an integer row y from 1 to 5. The line runs from (1,1) to (1,y), then (9,y) and finally (9,1). Add the absolute coordinate changes. The horizontal span is eight steps. Each vertical segment adds y − 1. Total length L = 8 + 2(y − 1).',
        'The two vertical segments are outside the horizontal extent of the note. Only the middle segment can meet it. If you change the anchors, repeat that argument. A calculation for one family of paths cannot establish an optimum over all drawing styles.'],
      worked:['Find the shortest admissible annotation',
        'Row 1 gives eight steps and crosses the note. Row 2 gives ten steps but touches its lower edge. The inclusive boundary makes both inadmissible. A visibly thin line is still a contact in this centreline model.',
        'Row 3 gives 2 + 8 + 2 = 12 steps. Row 4 gives 14 and still fits. Row 5 gives 16, which exceeds the limit. The admissible set is therefore rows 3 and 4.',
        'Within this family, moving down one row always adds two steps. The first clear row is shortest. Row 4 gains an extra row of separation at the cost of the entire remaining length margin. If the note grows through row 3, only row 4 survives.',
        'Document the coordinates before and after the edit. The logical arrow still ends at D1. Check separately that a reader can identify it at the intended zoom. Label size and neighbouring features lie outside the centreline test.'],
      task:'Inspect the live drawing and its coordinate description. Predict the annotation length, then check whether the path avoids the note and stays within the length budget. Test the exact boundary.',
      controls:[['Chosen row',2,1,5,1],['Last protected row',2,1,5,1],['Maximum steps',14,8,18,1]],
      cases:[[2,2,14],[3,2,14]],ask:'Path length (grid steps)',unit:'steps',
      calculate:([y,last,max])=>{
        const length=lengthAt(y);
        return [length,'8 + 2 × '+(y-1)+' = '+length+'. '+(y<=last?'The path touches or crosses the note.':'The path clears the note.')+' '+(length>max?'Over budget by '+(length-max)+'.':'Unused steps = '+(max-length)+'.')+' '+(y>last&&length<=max?'G satisfied.':'G unresolved.')];
      },
      quiz:[
        ['The note ends on row 3. The cap is 14. Which row meets both rules?',['4','3','5'],0,'Row 3 touches the note. Row 4 uses 14 steps. Row 5 exceeds the cap.'],
        ['Why is the first clear row shortest within this family?',['The note has constant width','Each extra row adds two steps','Every drawing has exactly two bends'],1,'The horizontal span stays fixed and both vertical legs increase by one.'],
        ['What can a valid path still fail to show?',['Its computed step count','The coordinates of its anchors','Whether adjacent text remains readable'],2,'This geometric check omits text extents, zoom and surrounding objects.']
      ],
      transfer:'The note now includes row 4. Defend or reject the claim that a compliant path remains within 14 steps. Describe a document change to investigate without changing the relationship.',
      comparison:'The first clear row is 5, which takes 16 steps. No member of this family qualifies. Propose a separate detail view or a reviewed relocation of the note. Recheck the new geometry and preserve H1 → D1.'
    },
    {
      title:'Revision and verification',
      hook:'Revision B looks nearly identical to A. Which checks must you repeat before accepting its evidence?',
      refs:[config,verify,req],
      lesson:['A revision is a claim about a specific drawing',
        'A baseline is an agreed point of comparison. Keep the old record, identify the requested change and follow its dependencies into the schematic, schedule, detail view and check log. Verification compares a defined version with its requirements. A separate conversation with the curator is needed to establish whether the display solves the intended problem.',
        'In baseline A the archive uses H1, D1, D2 and D3 exactly once. Folio serves four active labels with one reserved. The route crosses row 3 below a note ending on row 2. The log identifies A. The proposed B adds a fifth active label and expands the note through row 3.',
        'For B, test T for the four exact identities. Test C for schema R, width at most seven and capacity for five active plus one reserve. Test G for no contact through row 3 and at most 14 steps. Test V for log revision B. V checks the label only. A matching letter cannot establish that an inspection occurred.',
        'Inspect each requirement independently. A passing count supports triage. It cannot certify a drawing. A missing check, a failed check and a check passed against an obsolete revision are different findings. Record expected, observed, reason, action and retest for each exception.'],
      worked:['Reopen an apparently complete revision',
        'A copy marked B still has the A log and row 3. Its final schedule entry was accidentally duplicated as D2. The symbol remains Folio. Inspect the document before editing it.',
        'T fails because D2 appears twice and D3 is absent. C passes because six labels exactly meet the revised count and Folio is seven cells wide with schema R. G fails because the expanded note now includes row 3. V fails because the log still identifies A. One check out of four passes.',
        'After confirming that the final entry represents D3, correct it. Row 4 clears the note at exactly 14 steps. Repeat all checks and create the B log for the revised drawing. Verify the three previously failed comparisons again against the preserved input. Now all four comparisons agree.',
        'Challenge the result. If the final entry actually represents a second view of D2, renaming it would conceal a missing D3. The automated comparison has no evidence about intent. Record the source of the identity decision and request an independent review.'],
      task:'Edit the B detail and schedule. The last display code is 2 for D2 or 3 for D3. Symbol codes are 1 Quill, 2 Folio, 3 Atlas. Log codes are 1 for A or 2 for B. Predict how many of T, C, G and V agree. Save the original, explain a revision and reopen a copy.',
      controls:[['Final display code (2 D2, 3 D3)',2,2,3,1],['H1 symbol (1 Quill, 2 Folio, 3 Atlas)',2,1,3,1],['Annotation row',3,1,5,1],['Log revision (1 A, 2 B)',1,1,2,1]],
      cases:[[2,2,3,1],[3,2,4,2]],ask:'How many of the four comparisons agree?',unit:'of 4',
      calculate:([tag,code,y,log])=>{
        const [name,capacity,width,schema]=models[code-1];
        const checks=[
          [tag===3,'T · '+(tag===3?'Four distinct expected tags.':'Duplicate D2 and missing D3.')],
          [capacity>=6&&width<=7&&schema==='R','C · '+name+' has '+capacity+' labels, width '+width+' and schema '+schema+'. Need at least 6, at most 7 and R.'],
          [y>3&&lengthAt(y)<=14,'G · Row '+y+' uses '+lengthAt(y)+' steps. Must clear row 3 within 14.'],
          [log===2,'V · Log '+(log===1?'A':'B')+' compared with drawing B.']
        ];
        return [checks.filter(row=>row[0]).length,checks.map(([ok,why])=>(ok?'Match · ':'Review · ')+why).join('\n')+'\nThese checks cannot establish identity or review history.'];
      },
      quiz:[
        ['After a change the log still names A. How should the reviewer proceed?',['Overwrite the letter alone','Preserve A, repeat affected checks and record B','Discard A and accept the drawing'],1,'Evidence needs a traceable relationship to the version examined.'],
        ['A reviewer sees 4/4. What remains unresolved?',['Whether the log code equals B','Whether row 4 fits the model','Whether the display groups reflect the actual brief'],2,'The tests compare encoded data. The curator still needs to confirm meaning.'],
        ['The protected note grows. Which check directly addresses the changed condition?',['G on the revised detail','A count of schedule entries','The previous log date'],0,'Geometric intersection depends on the note boundary. Re-evaluate the path and its budget.']
      ],
      transfer:'Propose a negative test that changes only one field of a matching B copy. Predict the one comparison that should fail. Describe how to preserve, reopen and independently inspect the two records.',
      comparison:'Keep the original matching JSON. Change only the row from 4 to 3, predict three matches and save a separate copy. G alone fails through boundary contact despite the shorter line. Reopen each file, compare coordinates, check T, C and V again, and explain what the test still cannot prove.'
    }
  ];
  function view(n,values){
    const y=n===3?values[0]:values[2],last=n===3?values[1]:3;
    const points='60,78 60,'+(28+50*y)+' 540,'+(28+50*y)+' 540,78';
    const positions='H1 (1,1) → (1,'+y+') → (9,'+y+') → D1 (9,1). Note spans x = 4 to 6 and y = 0 to '+last+', edges included.';
    const schedule=n===4?'<p><strong>Sheet B · component schedule</strong></p><p>H1 · '+models[values[1]-1][0]+' × 1 · library A. Display rows, one each · D1, D2, D'+values[0]+'. Log '+(values[3]===1?'A':'B')+'.</p><p>Required information flow · H1 → D1, D2 and D3. Five active labels plus one reserve. Schema R. Width limit 7. Maximum 14 steps.</p>':'';
    return schedule+`<svg viewBox="0 0 600 324" style="display:block;width:100%;max-width:38rem" aria-hidden="true">
      <rect width="600" height="324" rx="18" fill="#091925"/>
      ${Array.from({length:6},(_,i)=>'<path d="M60 '+(28+50*i)+' h480" stroke="#396074" stroke-width="2"/><text x="12" y="'+(37+50*i)+'" fill="white" font-size="26">'+i+'</text>').join('')}
      <rect x="240" y="28" width="120" height="${last*50}" fill="#b9dae5" stroke="white" stroke-width="3"/>
      <text x="300" y="62" font-size="28" text-anchor="middle" fill="#071624">NOTE</text>
      <polyline points="${points}" fill="none" stroke="#071624" stroke-width="12"/>
      <polyline points="${points}" fill="none" stroke="#ffce69" stroke-width="6" stroke-dasharray="14 6"/>
      <g fill="#ffce69"><circle cx="60" cy="78" r="11"/><circle cx="540" cy="78" r="11"/></g>
      <g fill="white" font-size="28"><text x="75" y="63">H1</text><text x="481" y="63">D1</text></g>
    </svg><p>${positions}</p>`;
  }
  function editable(lab,fields,get,unit){
    const note=get('rationale'),input=get('open'),status=get('status');
    const data=()=>fields.map(field=>field.valueAsNumber);
    const schema='EE202-sheet-B/1';
    const describe=([tag,symbol,row,log])=>({
      sheet:'B',flow:['H1 → D1','H1 → D2','H1 → D3'],
      schedule:[['H1',models[symbol-1][0]],['D1','Display'],['D2','Display'],['D'+tag,'Display']],
      detail:[[1,1],[1,row],[9,row],[9,1]],protectedArea:[[4,0],[6,3]],log:log===1?'A':'B'
    });
    let changes=0;
    lab.addEventListener('input',()=>{changes++;status.textContent=''});
    get('save').onclick=()=>{
      if(!fields.every(field=>field.reportValidity()))return;
      if(!note.value.trim()){status.textContent='Add an inspection rationale before downloading.';note.focus();return}
      const values=data();
      const plan={schema,values,rationale:note.value.trim(),drawing:describe(values)};
      download('EE202-B-'+values.join('-')+'.json',JSON.stringify(plan,null,2),'application/json');
      status.textContent='Download requested. Keep each revision separately and verify by reopening it.';
    };
    input.onchange=async()=>{
      const file=input.files[0];if(!file)return;
      input.value='';
      const token=++changes;
      try{
        if(file.size>32768)throw Error();
        const plan=JSON.parse(await file.text());
        if(token!==changes)return;
        if(plan.schema!==schema||!Array.isArray(plan.values)||plan.values.length!==fields.length||
          !plan.values.every((v,i)=>Number.isInteger(v)&&v>=unit.controls[i][2]&&v<=unit.controls[i][3])||
          typeof plan.rationale!=='string'||!plan.rationale.trim()||plan.rationale.length>1600||
          JSON.stringify(describe(plan.values))!==JSON.stringify(plan.drawing))throw Error();
        fields.forEach((field,i)=>field.value=plan.values[i]);
        note.value=plan.rationale;lab.elements.namedItem('prediction').value='';
        lab.dispatchEvent(new Event('input'));
        status.textContent='Reopened sheet B and rationale. Predict again to repeat the checks.';
      }catch{
        if(token===changes)status.textContent='Cannot reopen this copy. Use an unchanged EE202 sheet B JSON download. Your current drawing is unchanged.';
      }
    };
  }
  function download(name,body,type='text/plain;charset=utf-8'){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const linkStyle='style="display:block;margin:1rem 0"';
  const inputStyle='style="width:100%;max-width:16rem;display:block;font:inherit;color:#fff;background:#091925;border:1px solid #9abaa9;padding:.65rem;box-sizing:border-box;border-radius:.5rem"';
  const intro=([title,...body])=>'<h1>'+title+'</h1><div class="read">'+body.map(p=>'<p>'+p+'</p>').join('')+'</div>';
  function unit(u,n){
    const id='EE202-M'+n;
    const link=(i,text)=>'<a class="ee-link" '+linkStyle+' href="#/lesson/EE202/'+id+'-L'+i+'">'+text+' →</a>';
    const get=key=>document.getElementById(id+'-'+key);
    const start='<section class="read"><h2>'+u.title+'</h2><p>'+u.hook+'</p>'+link(1,'Start module '+n)+link(4,'Check module '+n)+'</section>';
    function practice(){
      return `<h1>Review the archive drawing</h1><p class="read">${u.task}</p>
        <form class="ai-form" id="${id}-lab" autocomplete="off">
          <fieldset><legend>Enter the drawing data</legend>
          <div class="ee-actions"><button type="button" id="${id}-a">Use case A</button>
          <button type="button" id="${id}-b">Use case B</button></div>
          <p>These buttons replace the settings and clear the prediction. Download your result before changing a value.</p>
          ${u.controls.map(([label,value,min,max,step],j)=>`<label>${label}
            <input ${inputStyle} type="number" step="${step}" min="${min}" max="${max}" required value="${value}" name="v${j}"></label>
            <small>Range ${min} to ${max} · step ${step}</small>`).join('')}

          </fieldset>
          ${n>=3?'<div id="'+id+'-view"></div>':''}
          ${n===4?`<fieldset><legend>Editable study plan</legend>
          <label for="${id}-rationale">Inspection rationale · state the evidence, change, reason and remaining uncertainty. Omit personal details.</label>
          <textarea id="${id}-rationale" rows="5" maxlength="1600"></textarea>
          <button type="button" id="${id}-save">Download editable sheet B</button>
          <p>Save before opening another copy. Reopening replaces the current fields and rationale. Presets clear the rationale. The local JSON contains your plan and note. Repeat predictions after reopening. This format is for the exercise only.</p>
          <label>Reopen sheet B JSON<input type="file" id="${id}-open" accept=".json,application/json" style="max-width:100%"></label>
          <p role="status" id="${id}-status"></p></fieldset>`:''}
          <label>${u.ask}<input ${inputStyle} type="number" min="0" step="1" name="prediction" required></label>
          <p>Enter a whole number. A correct prediction can still describe a drawing that needs revision.</p>
          <button type="submit" class="ee-primary">Check prediction</button>
        </form><section class="read" id="${id}-result"></section>`;
    }
    function assessment(){
      return `<h1>Defend your inspection</h1><p class="read">Three independent checks. Explain the transfer case in your own words. Only the selected answers are scored.</p>
        <form class="ai-form" id="${id}-check" autocomplete="off">
        ${u.quiz.map(([prompt,options],j)=>`<fieldset><legend>${j+1}. ${prompt}</legend>
          ${options.map((opt,k)=>`<label><input required type="radio" name="${id}-q${j}" value="${k}"> ${opt}</label>`).join('')}</fieldset>`).join('')}
        <label for="${id}-note">Transfer exercise · unscored<br>${u.transfer}</label>
        <textarea id="${id}-note" required rows="6" maxlength="1600"></textarea>
        <p>Leave out personal details. Your response stays on this page and in any text copy you download.</p>
        <button class="ee-primary">Check and compare</button></form>
        <section class="read" id="${id}-feedback"></section>`;
    }
    const portfolio=`<section class="read"><h2>Assemble the archive portfolio</h2>
      <p>Keep both versions of the editable sheet B from guided practice. Reopen each, repeat the four comparisons and save the findings. Include the schedule, source assumptions, coordinates, one negative test and a reasoned inspection record. Identify the requirement, expected result, observed result and remaining uncertainty for each exception.</p>
      <p>The local drawing has one detail view and a text schedule. Its JSON belongs to this exercise. A full CAD project, verified native exchange, formal submission and human review remain separate. Use the coordinate description alongside the visual plan.</p></section>`;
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
        download(id+'-'+kind+'.txt',body);
      };
      box.append(save);h.focus();
    }
    function mount(){
      const lab=get('lab'),test=get('check');
      if(lab){
        const box=get('result'),inputs=u.controls.map((_,j)=>lab.elements.namedItem('v'+j));
        const guess=lab.elements.namedItem('prediction');
        if(n===4)editable(lab,inputs,get,u);
        const refresh=()=>{
          box.replaceChildren();
          if(n>=3)get('view').innerHTML=inputs.every(field=>field.validity.valid)?
            view(n,inputs.map(field=>field.valueAsNumber)):'<p>Complete every drawing field within its range to restore the view.</p>';
        };
        refresh();
        for(const [j,key] of ['a','b'].entries())get(key).onclick=()=>{
          inputs.forEach((field,k)=>field.value=u.cases[j][k]);
          guess.value='';if(n===4)get('rationale').value='';lab.dispatchEvent(new Event('input'));inputs[0].focus();
        };
        lab.oninput=refresh;
        lab.onsubmit=e=>{
          e.preventDefault();
          const values=inputs.map(field=>field.valueAsNumber);
          const [value,explain]=u.calculate(values),predicted=guess.valueAsNumber;
          const lines=[u.task,...u.controls.map(([label],j)=>label+' · '+values[j]),
            ...(n===4?['Inspection rationale · '+(get('rationale').value.trim()||'Not yet recorded')]:[]),
            u.ask+' · Prediction '+predicted,
            'Result · '+value+' '+u.unit,explain];
          result(box,predicted===value?'Prediction matches':'Review your prediction',lines,'practice');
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
  units.forEach((u,i)=>{window['EE202M'+(i+1)]=unit(u,i+1)});
})();
