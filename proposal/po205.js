// PO205. Independent civic evidence study. The host supplies course routing.
(() => {
  'use strict';
  const sources=[
  [
    "W3C · PROV Model Primer",
    "https://www.w3.org/TR/prov-primer/"
  ],
  [
    "UK Government · The Government Data Quality Framework",
    "https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework"
  ],
  [
    "UK Office for Statistics Regulation · Questions for public use of statistics",
    "https://osr.statisticsauthority.gov.uk/guidance/regulatory-guidance-on-intelligent-transparency/pages/3/"
  ],
  [
    "W3C WAI · Complex images",
    "https://www.w3.org/WAI/tutorials/images/complex/"
  ],
  [
    "W3C WAI · Tables with one header",
    "https://www.w3.org/WAI/tutorials/tables/one-header/"
  ],
  [
    "W3C · Understanding use of color",
    "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html"
  ],
  [
    "WHO · Disinformation and public health, terminology only",
    "https://www.who.int/news-room/questions-and-answers/item/disinformation-and-public-health"
  ]
];
  const records=[
    'Westmere Library Service is an invented English council service. All events, figures and publications in this exercise are fictional. Use the records here only. This exercise gives no legal advice.',
    'Register R · April and May 2026. A row represents one scheduled library workshop in the monthly plan. A held workshop ran as scheduled. A cancelled workshop remains in the denominator. One session has one ID across both branches. Counts describe sessions, never individual people.',
    'Export A · 2 June 2026. The analyst exported 100 April rows with 82 held and 126 May rows with 90 held. A provisional chart used that file.',
    'Audit B · 4 June 2026. A repeated import added six May rows from Quay. Each of Q41 to Q46 occurs twice with matching date, branch and status. Q41–Q44 were held. Q45 and Q46 were cancelled. The register confirms one planned session per ID. No other duplicates or missing statuses were found in this classroom audit.',
    'Correction C · 5 June 2026. The analyst retained one row per confirmed ID and issued the branch totals below. Keep A and B alongside C to explain the revision.',
    'Notice D · 6 June 2026. A local bulletin reused the provisional chart. A second post cropped that bulletin, hiding the date and source. Both describe 90 workshops as the current May total. There is no information about what either editor knew.'
  ];
  const rows=[['April','Hill',80,72],['April','Quay',20,10],['May','Hill',40,38],['May','Quay',80,48]];
  const modules=[
    {
      title:'Public data provenance',sources:[0,1],
      question:'Which file produced the headline?',
      lead:'A newsroom has a screenshot, an audit note and a revised register extract. Reconstruct the path from a scheduled workshop to a number a reader can check.',
      method:[
        ['Identify the unit','A person could attend several workshops. A cancelled session could attract no visitors. The register counts planned workshops, so a change in delivery cannot tell us how many residents took part. Write the unit, time period and population before calculating a rate.'],
        ['Draw the chain','Use the W3C provenance distinction between an entity, an activity and an agent. Export A is an entity. Extracting rows is an activity. The analyst is the responsible agent. A bulletin derived from A can faithfully copy a flawed input.'],
        ['Check versions and keys','Separate the dates of the workshops from the dates when the files were issued. Preserve the earlier version. A repeated ID raises a question. Check the key definition and compare status and date before removing anything. Two different sessions can share a date.'],
        ['Distinguish quality checks','Uniqueness asks whether a session appears more than once. Completeness asks whether expected records are present. Accuracy asks whether the records match what happened. Audit B addresses known duplicates. Complete status fields alone cannot prove every scheduled session was captured.']
      ],
      tryIt:'Draw R → A → provisional chart → D. Add B and C to a second path. Where would you attach the rule for cancellations? Where should a correction point?',
      worked:'Rebuild the May revision',
      caseIntro:'An editor proposes deleting every row carrying a repeated ID. Work out what that procedure would remove before accepting it.',
      steps:[
        ['Count affected rows','There are six affected IDs with two rows each. Twelve rows need inspection. Only six are extra copies.','Deleting both copies would erase the six genuine sessions as well.'],
        ['Reconstruct the numerator','Four of the extra rows describe held workshops. Subtract four from 90 to obtain 86 held. Removing six from 90 would also subtract two cancellations.','Numerator and denominator corrections have different sizes.'],
        ['Reconstruct the denominator','Six extra rows leave 126 − 6 = 120 planned workshops. Check the result independently within C by adding 40 and 80, then 38 and 48 for held sessions.','This is a reconciliation of related records. Both totals ultimately use the same register.'],
        ['Write a version note','On 5 June, C replaced the May figures in A after B identified six extra copies, four held. The corrected May count is 86 of 120. April stays 82 of 100.','A useful note recovers the old number and explains the correction without destroying the earlier record.']
      ],
      practiceTitle:'Trace a disputed record',
      practice:[
        ['Which item is an activity in the provenance chain?',['The analyst','Removing confirmed duplicate copies','The June chart'],1,'The analyst acts on an input to produce an output. The operation is the activity.'],
        ['How many May rows need inspection because of repeated IDs?',['Twelve','Six','Four'],0,'Six IDs occur twice. The number of rows to inspect is twice the number to remove.'],
        ['A repeated ID has conflicting statuses. What would you do?',['Prefer the status that raises the rate','Drop every entry for the ID','Flag the conflict and check the source register'],2,'This differs from audit B. A mechanical first-row rule could preserve the wrong status.']
      ],
      assessment:[
        ['Which release underlies both items in D?',['Correction C','Export A through the provisional chart','An independent visitor survey'],1,'Trace the chart to its input, even when the publication date is later than C.'],
        ['What is the corrected May fraction?',['84/120','86/126','86/120'],2,'Remove four held copies from 90 and all six copies from 126.'],
        ['Which claim still needs separate evidence?',['Every scheduled workshop was recorded','The May export included six extra copies','The correction was dated 5 June'],0,'To test coverage, compare the register against a separately maintained schedule.'],
        ['Why preserve version A?',['So both rates can be averaged','So another reader can reproduce what changed','So a later article must use it'],1,'The original input and audit trail explain earlier figures. Use C for the corrected count.']
      ],
      practiceNote:'Write one entry in a change log for Q45. Record its status, the number of copies removed and the two counts affected.',
      evidence:'Prepare a source register for the disputed May count. Identify the owner, event period, dates, input versions, key and correction rule. Explain why the bulletin can be recent while its evidence is stale.',
      model:'The analyst derived A from R on 2 June. After confirming matching copies in B, one extra row per Q41–Q46 was removed. C reports 86 held among 120 planned. The 6 June bulletin used a chart derived from A. It cannot independently confirm the corrected result.',
      revise:'What would you have to change if IDs were unique only within each branch? Explain which fields would form the new key.'
    },
    {
      title:'Verification methods',sources:[1,2],
      question:'How can both branches improve while the total falls?',
      lead:'A reviewer thinks that the combined result must be wrong because both branches improved. Recompute the figures and test how much the mix of scheduled sessions matters.',
      method:[
        ['Write a rule another reader can repeat','For each branch divide held sessions by planned sessions in that month. Multiply by 100. Retain the exact counts and round only the final reported result to one decimal place. A percentage-point difference subtracts two rates.'],
        ['Reconcile the margins','Add branch numerators and denominators separately before dividing. Check that held plus cancelled equals planned. Compare the totals with audit B. Arithmetic agreement can uncover transcription errors but cannot independently verify attendance.'],
        ['Look for a change of mix','The pooled rate is a weighted mean. Each branch gets the share of planned workshops it contributes that month. When the weights change, the combined direction can differ from both within-branch directions. This reversal is often called Simpson’s paradox.'],
        ['Ask a separate question','To isolate the role of changing weights, compare both months under one fixed mix. This is a hypothetical calculation. The published total must still describe the sessions that actually appear in the fictional register. A fixed mix alone cannot establish cause.']
      ],
      tryIt:'Before calculating, mark which branch had the lower rate and whether it supplied a larger share of planned sessions in May. Predict the effect on the combined result.',
      worked:'Reweight the same four rows',
      caseIntro:'Use correction C. Compare observed monthly totals and a second calculation holding the share of sessions at Hill fixed at April’s level.',
      steps:[
        ['Compute branch rates','Hill goes from 72/80 = 90% to 38/40 = 95%. Quay goes from 10/20 = 50% to 48/80 = 60%. The changes are +5 and +10 percentage points.','Neither branch declined on this measure. Quay still has the lower rate.'],
        ['Check the combined rate','April is 82/100 = 82%. May is 86/120 ≈ 71.7%. Four more sessions ran, but the percentage held fell by about 10.3 points.','The denominator grew by 20 sessions. A count and a rate answer different questions.'],
        ['Locate the shift','Quay supplies 20/100 of April plans and 80/120 of May plans. Its share rises from 20% to about 66.7%. The lower branch rate now carries more weight.','A simple mean of the two May percentages would assign equal branch weights and return 77.5%.'],
        ['Hold the mix fixed','Apply April weights to May rates. 0.8 × 95% + 0.2 × 60% = 88%. That exceeds the April result by 6 points. Changing from this fixed mix to the actual May mix reduces the result by about 16.3 points.','The two components sum to about −10.3 points. The partition depends on which reference weights you choose.']
      ],
      practiceTitle:'Change the branch weights',
      practice:[
        ['At equal branch weights, what is the May rate?',['71.7%','77.5%','88%'],1,'Half of 95 plus half of 60 is 77.5. Equal weights differ from May’s actual mix.'],
        ['At April weights, what would May’s rate be?',['88%','82%','95%'],0,'Weight Hill by 0.8 and Quay by 0.2. The result is hypothetical.'],
        ['Which evidence could verify whether residents attended?',['Another calculation using C','A copy of D','An independently compiled aggregate attendance count with comparable coverage'],2,'The register concerns delivery. Attendance requires its own defined measure.']
      ],
      assessment:[
        ['Which pair of statements fits C?',['Held count and delivery rate both fell','Four more were held while the rate fell about 10.3 points','Four fewer were held while the rate rose'],1,'The counts are 82 and 86. The fractions are 82/100 and 86/120.'],
        ['What is Quay’s May weight in the pooled rate?',['48/86','60/100','80/120'],2,'The weight uses planned workshops. The held count belongs in the numerator of the branch rate.'],
        ['Why does taking the simple mean change the question?',['It weights branches equally regardless of their planned counts','It removes every cancellation','It changes the reporting period'],0,'Equal weights describe an imagined mix. They need a clear label.'],
        ['What follows if April weights give a May rate of 88%?',['The council caused a six-point gain','Rates improved within a fixed mix, but the observed May total remains 86/120','Correction C must be wrong'],1,'A fixed mix distinguishes composition effects from rate changes. It is not a causal experiment.']
      ],
      practiceNote:'Use the control to compare 50% and 80% Hill shares. Write both May results, the question each answers and one reason neither is the observed May rate.',
      evidence:'Using C, reproduce both branch rates, the combined change and a fixed-weight comparison. Show the denominators. Explain to a reader how all three changes can coexist.',
      model:'Hill gained 5 points and Quay 10. Quay’s share of plans moved from one fifth to two thirds. Reweighting May to April gives 88%, versus 82% in April. Actual May was about 71.7%. Different weights explain the reversal without identifying what caused the schedule change.',
      revise:'Retest with 50% for each branch. Which parts of the explanation are stable, and which numerical result depends on the reference mix?'
    },
    {
      title:'Media and misinformation',sources:[2,6],
      question:'When are two posts only one source?',
      lead:'A clipped chart and a bulletin agree. Decide what their agreement can establish and how to correct the record without guessing the intentions of either editor.',
      method:[
        ['Break a message into claims','Use three separate tests. Is the figure current? Does the label name the right unit? Does the explanation claim a cause? A number can match an old file and still mislead if its date or status has disappeared.'],
        ['Follow the citation chain','Trace the repost to the bulletin, then the chart and A. Identify the first independent observation, if any. Repeating a derivative can show circulation. It adds no new observation of a workshop.'],
        ['Distinguish error from intent','The WHO terminology source distinguishes misinformation and disinformation partly by knowledge and intent. Here the evidence shows a superseded number and missing context. It does not show what either editor knew. Describe the error directly and leave motives open.'],
        ['Test the strongest alternative','A version mix-up, a delayed update or an intentional distortion could produce the same visible result. Each requires different evidence. Record what you would need to distinguish them. Keep the exercise within the supplied records.']
      ],
      tryIt:'Draft two sentences. First give the current figure with source and date. Then describe exactly how the earlier chart differs. Remove any claim you cannot tie to a record.',
      worked:'Correct three different claims',
      caseIntro:'A fictional desk memo bundles three claims. It says 90 workshops ran in May, fewer residents used the service, and a timetable change caused the decline. Check each separately.',
      steps:[
        ['Review the count','A had 90 held rows. C reports 86 workshops after four excess held rows were removed. The claim is outdated as a statement of the corrected May count.','Cite A when describing the old chart and C when reporting the corrected count.'],
        ['Check the unit','The registers provide workshop counts. One workshop may host many people and one person may visit several events. No figures count distinct residents.','The claim about fewer residents is unverified. It cannot be declared false on this evidence either.'],
        ['Check the explanation','Branch weights changed, but neither a timetable intervention nor a comparison without it is documented. Demand, staff availability and room capacity are possible research questions.','Decomposing the numbers explains the arithmetic. It does not identify a policy effect.'],
        ['Draft a proportionate correction','In this fictional case, the 5 June correction records 86 of 120 planned May workshops held. The early chart included duplicate records. The register does not count residents or establish why the mix changed.','A reader can recover the correction and see the remaining uncertainty without an accusation.']
      ],
      practiceTitle:'Classify the evidence',
      practice:[
        ['Why do the two items in D agree?',['They both derive from the same chart','They conducted separate surveys','Two auditors witnessed each event'],0,'The second item is a crop of the first. Trace the dependency before counting sources.'],
        ['How should you classify the current claim of 90 held workshops?',['A confirmed current result','An outdated result traceable to A','Proof of deliberate deception'],1,'The value can be reconstructed from A, but B and C explain why it changed.'],
        ['How should you classify a claim of fewer individual users?',['Verified by the lower delivery rate','Disproved by the higher held count','Unresolved because people were not counted'],2,'A workshop count cannot establish the number of unique people.']
      ],
      assessment:[
        ['What is the best first line of a correction?',['The editor deliberately hid the truth','Westmere’s 5 June correction records 86 of 120 planned May workshops held','People stopped using libraries'],1,'Lead with the corrected unit, period, denominator and dated source.'],
        ['What could narrow the question of when the change was known?',['A second crop','Another repost','A dated correction receipt and documented revision history'],2,'These records could establish timing. Receipt by itself would still not prove deceptive intent.'],
        ['Which conclusion is supported by the crop alone?',['The displayed image omits context visible in its parent','The editor knew the corrected total','The May figures were never collected'],0,'Compare visible fields. The image does not disclose the editor’s state of mind.'],
        ['What would strengthen a causal investigation?',['An identical headline on another channel','A documented intervention, prior trends and a credible comparison','The combined May fraction alone'],1,'A causal claim needs evidence about what would otherwise have happened and potential alternative explanations.']
      ],
      practiceNote:'Write one sentence each for a superseded count, a claim the data cannot resolve and an unsupported claim about intent. Cite the record that sets each limit.',
      evidence:'Prepare a correction for a fictional editor. Trace D to A, cite B and C, separate error from unresolved claims and state what would support an inference about cause. Keep the original and revised wording in your private dossier.',
      model:'The provisional 90 came through one chart reproduced twice. Audit B found four excess held rows, giving 86 of 120 in C on 5 June. Nothing here records unique users, an editor’s knowledge or an intervention. The correction should address the number and disclose those limits.',
      revise:'Underline every verb suggesting intent or cause. Which can you defend? Replace one unsupported verb and explain what evidence is missing.'
    },
    {
      title:'Accessible public reporting',sources:[2,3,4,5],
      question:'Can a reader check the headline without seeing a chart?',
      lead:'A fictional public notice has room for a headline, a short explanation and a table. Help readers recover the comparison by ear, on a narrow screen or in plain text.',
      method:[
        ['Start with the decision','An organiser needs the number of sessions that ran. A resident may want the share of the plan delivered. Pair the count with its denominator and name both months. Avoid a single verdict on whether the entire service improved.'],
        ['Provide two levels of detail','For a complex chart, give a short identification and a nearby equivalent description with the important values and relationships. A text summary can explain the reversal. A labelled table lets readers check individual branch pairs.'],
        ['Make the structure audible','Use a descriptive caption and clear column headers. Keep the month and branch identifiable for every observation. Avoid relying on green and red to carry direction. In a text export, repeat the unit and period on each line.'],
        ['Plan a correction route','Keep the issue date distinct from the period measured. State what changed, where the revised figures come from and which conclusions remain open. A usable source trail lets a reader challenge an error. The W3C materials provide technique guidance. This lesson does not certify compliance.']
      ],
      tryIt:'Read only the four data rows aloud. Can you tell which count is held and which is planned? Draft an opening sentence that would make sense without any colours, chart or visual order.',
      worked:'Replace a colour-only bulletin',
      caseIntro:'A fictional graphic uses a green arrow beside 86 and a red one beside 71.7%. A reader who receives only these numbers cannot reconstruct the comparison. Build a more informative alternative.',
      steps:[
        ['Name the comparison','Westmere held four more workshops in May than in April 2026, while the share delivered fell.','This tells the reader that two different quantities changed direction.'],
        ['Supply the base','The service held 82 of 100 planned sessions in April and 86 of 120 in May. That is a fall from 82% to about 71.7%, or roughly 10.3 percentage points.','Exact counts let another reader reproduce a rounded percentage.'],
        ['Explain the apparent reversal','Hill rose from 90% to 95% and Quay from 50% to 60%. Quay accounted for a larger share of planned workshops in May.','Both branch comparisons belong in the longer description. Keep the figures available in a table too.'],
        ['Supply a revision note','Westmere Library Service, correction C, 5 June 2026. Duplicate May rows were removed following audit B. These figures concern scheduled workshops. Attendance and causes are unknown.','A reader can now locate the correction, identify the unit and avoid a claim about individual residents.']
      ],
      practiceTitle:'Read the report without colour',
      practice:[
        ['Which phrase gives 86 a clear meaning?',['Green increase','An improved result','86 of 120 planned May workshops were held'],2,'Name the unit, direction of the fraction and reporting period.'],
        ['Which structure helps a reader check each number?',['A captioned table with labelled columns and each branch named','An image of an unlabeled table','A row of icons with colour alone'],0,'A table identifies the relationship between headings and cells. A short summary should explain why the comparison matters.'],
        ['How should the change from 82% to 71.7% be reported?',['10.3 workshops','About 10.3 percentage points lower','10.3% more sessions'],1,'Subtracting two percentages gives a difference in points. The held count actually rose.']
      ],
      assessment:[
        ['Which headline represents both measures?',['The service collapsed','Every resident gained access','More workshops ran while a smaller share of the plan was delivered'],2,'The two directions are supported. Neither a sweeping verdict nor an access claim follows.'],
        ['Which detail is essential beside an accessible chart summary?',['A way to inspect exact values, units and sources','The colour codes alone','A claim that readers should trust the graphic'],0,'Give the data and source trail in a form that does not require the image.'],
        ['Which line identifies the correction?',['The chart was fixed recently','C, issued 5 June 2026, removed six extra May rows including four held','May had no reporting errors'],1,'A correction should identify both the affected period and the nature and date of revision.'],
        ['How would you test the report before release?',['Count the number of icons','Check the largest desktop view only','Read it in order without colour and independently recompute the claims'],2,'Also test keyboard navigation, narrow layouts and how assistive technology announces headings and values.']
      ],
      practiceNote:'Draft an alternative to the fictional arrow graphic. Give one short identification and a longer description that includes exact counts, the reversal and the correction date.',
      evidence:'Assemble a private public-evidence dossier. Include a plain-language headline, four labelled rows, both monthly results, the change log from A to C, your weighting check and an explicit limit on claims about attendance or cause.',
      model:'Westmere held 82 of 100 planned workshops in April and 86 of 120 in May 2026. The rate fell about 10.3 points even though each branch improved. More of May’s plan was at Quay, which had the lower rate. Correction C dated 5 June removes duplicate records. These figures do not measure unique visitors.',
      revise:'Imagine the headline and summary arrive without a chart. Identify the first question a reader could not answer. Revise your wording and document how to check the revision.'
    }
  ];
  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const portfolio='<section class="read"><h2>Assemble the Westmere dossier</h2><p>Collect your four private assessment records in a text editor. Start with the short public report, then attach the source register, calculations, response to the misleading claim and revision log. Retain the fictional label throughout. Reproduce the May fraction from the four branch rows before signing off your draft. Keep this classroom exercise private.</p></section>';
  const table='<table style="width:100%;font-size:0.92em;text-align:left;border-spacing:3px 8px"><caption>Correction C · Workshops in 2026</caption><thead><tr>'+
    ['Month','Branch','Planned','Held'].map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  const dossier='<section><h2>Fictional evidence file</h2><p>'+records[0]+'</p>'+table+
    '<details class="ai-day" id="po205-history"><summary>Read R, A, B, C and D in date order</summary>'+records.slice(1).map(x=>'<p>'+x+'</p>').join('')+'</details></section>';
  const calculator='<section class="ai-form"><h2>Keep the mix fixed</h2><p>Predict each result before changing the control. Use one hypothetical mix for both months. Compare your calculation with the observed totals in C.</p>'+
    '<label>Hill share of planned workshops <select id="po205-weight">'+[50,80,0,20,100].map(n=>'<option value="'+n+'">'+n+'%</option>').join('')+'</select></label>'+
    '<p role="status" id="po205-mix"></p></section>';
  function build(m,index){
    const number=index+1,id='PO205-M'+number;
    const link=(i,name)=>'<a class="ee-link ai-link" href="#/lesson/PO205/'+id+'-L'+i+'">'+escape(name)+' →</a>';
    const links=m.sources.map(key=>sources[key]);
    const reading=dossier+'<details class="ai-day" id="po205-guidance"><summary>Check the method sources</summary><p>These links open in separate tabs. The organisations explain methods and terminology. They supplied none of the fictional Westmere records.</p><ul>'+
      links.map(([name,url])=>'<li><a class="ee-link" rel="noopener noreferrer" target="_blank" href="'+url+'">'+escape(name)+' ↗</a></li>').join('')+'</ul></details>';
    const start='<section class="read"><h3>'+m.title+'</h3><p>'+m.lead+'</p>'+link(1,'Begin '+m.title)+link(4,'Check '+m.title)+'</section>';
    const order=['','Reading','Worked case','Guided practice','Module assessment'];
    function layout(i){
      if(![1,2,3,4].includes(i))return '';
      const exam=i===4,questions=exam?m.assessment:m.practice;
      const title=[null,m.question,m.worked,m.practiceTitle,'Module assessment · '+m.title][i];
      const head='<h1>'+title+'</h1><div class="read" id="po205-panel"><p>'+id+'-L'+i+' · '+order[i]+'</p>';
      if(i===1)return head+'<p>'+m.lead+'</p>'+reading+
        m.method.map(([heading,p])=>'<h2>'+heading+'</h2><p>'+escape(p)+'</p>').join('')+
        '<h2>Before the worked case</h2><p>'+escape(m.tryIt)+'</p></div>';
      if(i===2)return head+'<p>'+m.caseIntro+'</p>'+reading+'<p>Draft an answer to each step before opening it. In your own notes, underline the detail that led you to revise a claim.</p>'+
        m.steps.map(([heading,answer,reason],j)=>'<details class="ai-day"><summary>'+(j+1)+'. '+heading+'</summary><p>'+escape(answer)+'</p><p><strong>Why it matters.</strong> '+escape(reason)+'</p></details>').join('')+
        '<h2>Test the result</h2><p>'+escape(m.revise)+'</p></div>';
      return head+reading+(number===2&&i===3?calculator:'')+'<p>Only choices receive a score. Your writing stays ungraded. Use the fictional evidence only. Keep personal experiences and identifying information out. Download your private record before leaving. Leaving clears this form. Open the text file in a text editor. No submission or credit.</p>'+
        '<form id="po205-form" class="ai-form" data-study="'+id+'" data-step="'+i+'" autocomplete="off">'+
        questions.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+escape(q)+'</legend>'+
          options.map((o,k)=>'<label><input type="radio" required name="po205-'+j+'" value="'+k+'"> '+escape(o)+'</label>').join('')+'</fieldset>').join('')+
        '<label>'+escape(exam?m.evidence:m.practiceNote)+'<textarea required name="response" rows="6" maxlength="6000"></textarea></label>'+
        (exam?'<label>'+escape(m.revise)+'<textarea required name="change" rows="3" maxlength="1800"></textarea></label>':'')+
        '<button type="submit">Check my '+(exam?'evidence':'practice')+'</button></form><section id="po205-review" class="ai-form" aria-live="polite"></section></div>';
    }
    function after(i){
      return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,i===4?'Review the reading':order[i+1])+'</div>'+(number===4&&i===4?portfolio:'');
    }
    function mount(){
      const form=document.querySelector('#po205-form[data-study="'+id+'"]');
      if(!form)return;
      const review=document.getElementById('po205-review');
      const exam=form.dataset.step==='4',questions=exam?m.assessment:m.practice;
      const fields=[...form.querySelectorAll('textarea')];
      const weight=document.getElementById('po205-weight');
      const mix=document.getElementById('po205-mix');
      if(weight){
        weight.onchange=()=>{
          clear();
          const hill=Number(weight.value),quay=100-hill;
          const rate=i=>rows[i][3]/rows[i][2];
          const april=hill*rate(0)+quay*rate(1);
          const may=hill*rate(2)+quay*rate(3);
          mix.textContent='Hypothetical mix · Hill '+hill+'%, Quay '+quay+'%. April '+april.toFixed(1)+'%, May '+may.toFixed(1)+'%. Change +'+(may-april).toFixed(1)+' percentage points.';
        };
        weight.onchange();
      }
      let attempt=0,previous='';
      function clear(){
        fields.forEach(x=>x.setCustomValidity(''));
        review.replaceChildren();
      }
      form.oninput=clear;
      form.onsubmit=event=>{
        event.preventDefault();clear();
        for(const x of fields)if(!x.value.trim())x.setCustomValidity('Add your written reasoning before checking.');
        if(!form.reportValidity())return;
        let score=0;
        const answers=questions.map(([question,options,key,why],j)=>{
          const answer=Number(form.elements['po205-'+j].value);
          const right=answer===key;
          if(right)score++;
          return question+' Your choice — '+options[answer]+'. '+(right?'Correct. ':'Review. Best supported — '+options[key]+'. ')+why;
        });
        const grade=score+'/'+questions.length;
        const title=grade+' · Attempt '+(++attempt)+(previous?' · Previous '+previous:'');
        previous=grade;
        const check=exam?'Your writing is ungraded. Verify the citations, the alternative you considered and the limit of your claim. Explain why you revised or retained it.':'Your note is ungraded. Check that the record supports your explanation and mark any inference clearly.';
        review.innerHTML='<h2 tabindex="-1">'+title+'</h2><ol>'+answers.map(a=>'<li>'+escape(a)+'</li>').join('')+'</ol><p>'+check+'</p>'+
          (exam?'<details class="ai-day"><summary>Compare one possible response</summary><p>'+escape(m.model)+'</p></details>':'')+
          '<button id="po205-download" type="button">Download private record</button> <button id="po205-retry" type="button">Try again</button>';
        const record=['Hephzibah Behulah University · '+id+'-L'+form.dataset.step+' · '+m.title,
          title+' · No credit',...records,
          ...rows.map(([month,branch,planned,held])=>month+' 2026 · '+branch+' · '+held+' of '+planned+' planned workshops held'),
          ...(mix?[mix.textContent]:[]),...links.map(([name,url])=>name+' · '+url),
          ...answers,check,exam?m.evidence:m.practiceNote,fields[0].value.trim(),
          ...(exam?[m.revise,fields[1].value.trim(),'One possible response',m.model]:[])];
        review.querySelector('#po205-download').onclick=()=>{
          const a=document.createElement('a');
          const href=URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          a.href=href;a.download=id+'-'+(exam?'assessment':'practice')+'.txt';
          a.click();setTimeout(()=>URL.revokeObjectURL(href),30000);
        };
        review.querySelector('#po205-retry').onclick=()=>{
          form.querySelectorAll('input').forEach(x=>x.checked=false);
          clear();form.querySelector('input').focus();
        };
        review.querySelector('h2').focus();
      };
    }
    return Object.freeze({start,layout,after,mount});
  }
  modules.forEach((m,index)=>{window['PO205M'+(index+1)]=build(m,index)});
})();
