// TR105 · Evidence and Professional Communication. All records and policies are fictional.
(() => {
  'use strict';
  const sources=[
    ['Oxford University · Referencing','https://www.ox.ac.uk/students/academic/guidance/skills/referencing'],
    ['W3C · PROV data model','https://www.w3.org/TR/prov-dm/'],
    ['W3C WAI · Writing for web accessibility','https://www.w3.org/WAI/tips/writing/'],
    ['W3C WAI · Tables tutorial','https://www.w3.org/WAI/tutorials/tables/'],
    ['W3C WAI · Complex images','https://www.w3.org/WAI/tutorials/images/complex/'],
    ['W3C WAI · Use of color','https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html']
  ];
  const editor='https://adigunfreedoceditor.hephzibahbehulah.com/';
  const record=[
    'North Quay Dispatch · fictional evidence pack · 2026. One record per eligible parcel. Timely means handed to the carrier by 17:00 local time on the scheduled dispatch date. Delivery is not measured.',
    'A · Operations desk, March register, final, 2 April. Short route 72 timely of 80. Long route 12 of 20.',
    'B · Operations desk, April extract, provisional, 1 May. 70 timely among 98 classified parcels. Two of 100 eligible parcels await checks.',
    'C · Audit desk, April register, final, 3 May. Of the two unresolved parcels, one was timely and one was late. Short route 19 of 20. Long route 52 of 80.',
    'D · Service lead, internal review rule, 1 March. If the final overall timely share is below 75%, the shift lead reviews staffing and route mix within two working days. No automatic staffing change.'
  ];
  const pack='<details class="ai-day"><summary>Open fictional records A to D</summary>'+
    record.map(s=>'<p>'+s+'</p>').join('')+'</details>';
  const modules=[
    {
      title:'Sources and attribution', start:'Trace a disputed number', sources:[0,1],
      question:'Which April number belongs in a decision brief?',
      goal:'Build a traceable source register, reconcile two versions and preserve uncertainty.',
      notes:`<h2>Start with the claim you want to make</h2>
      <p>“Dispatch slowed” is ambiguous. Ask whether fewer parcels met a specified cutoff, whether journeys took longer or whether the mix of routes changed. Each needs different evidence. Our register can answer the first and describe the mix. It contains neither journey times nor customer arrival scans.</p>
      <h2>Keep a chain another person can follow</h2>
      <p>Identify the record, its producer and the activity that changed it. Then record the date, version, unit, coverage, relevant row and transformation. If you derive a rate, cite the source counts and show your calculation. A polished dashboard that repeats the same register gives you a second display of one observation.</p>
      <p>Credit both quoted words and paraphrased ideas. Mark exact wording with quotation marks. In a paraphrase, change the structure as well as the vocabulary while keeping the original scope. Use a consistent citation style that lets another reader find the evidence.</p>
      <h2>Why a denominator can change</h2>
      <p>Separate eligibility from classification. An eligible parcel with an unresolved timestamp is still part of the target population. State how many are unresolved and bound the possible result before using the latest available rate.</p>`,
      reveal:['What would a second independent check look like?','Compare the register against carrier handover receipts collected separately. Check identifiers and cutoff definitions before treating disagreement as an error.'],
      worked:'Reconcile the April registers',
      example:`<p>On 1 May the desk has 70 timely parcels out of 98 classified. That is about 71.43% among classified parcels. Calling it the final April rate quietly drops two eligible parcels.</p>
      <p>Assuming the other classifications stand, if both unresolved parcels were late the full rate would be 70/100. If both were timely it would be 72/100. This 70–72% range describes missing information, not sampling uncertainty.</p>
      <p>On 3 May the audit resolves one of each. Now 70 + 1 = 71 timely and 28 + 1 = 29 late. Check the route rows independently by addition. 19 + 52 = 71 and 20 + 80 = 100. Both reconciliations agree. They use the same underlying records.</p>
      <h2>Source note for a reader</h2><p>North Quay Audit desk, April register C, final, 3 May 2026, short and long rows. Timely dispatch = (19 + 52) / (20 + 80) = 71%. Supersedes provisional extract B for this purpose. Customer delivery status remains unknown.</p>`,
      check:['Could the unresolved cases have prevented a review under rule D?','Even 72% is below 75%. Prepare for review, then use the final register to apply the rule. Keep the date of the decision distinct from the period measured.'],
      lab:'Bound a new extract',
      task:'A fictional May register E contains 80 eligible parcels, 60 timely, 16 late and four unresolved. Keep all 80 in the target population. Find the lowest and highest possible final percentages. Then suppose two of the unresolved parcels prove timely and the other two late.',
      values:[
        ['Minimum possible timely share (%)',75,'Use confirmed timely parcels only in the numerator. Divide by all 80.'],
        ['Maximum possible timely share (%)',80,'Add all four unresolved parcels to the 60 before dividing by 80.'],
        ['Resolved timely share (%)',77.5,'Add only the two confirmed on time. Keep the denominator fixed.']
      ],
      reasoning:'60/80 = 75%, 64/80 = 80%, then 62/80 = 77.5%. None is below 75%. This conclusion depends on the 76 initial classifications remaining correct.',
      reflection:'Write a dated source note for E. Distinguish your provisional range from the resolved figure. Name one record you would request to verify the cutoff.',
      quiz:[
        ['Which source supports the final April percentage?',['B alone','C with the route counts','D with the review threshold'],1,'C resolves the two unknown cases. D defines a decision rule.'],
        ['A manager copies C into a slide. How many independent measurements do the slide and C supply?',['One underlying measurement','Two independent measurements','Three because C has two rows'],0,'Copying changes presentation. It adds no new observation.'],
        ['What can a later reader verify from 70/98?',['All April deliveries','Two confirmed late parcels','The share among classified records in B'],2,'B excludes the two unresolved records from its classified subtotal.'],
        ['You rewrite the audit conclusion in your own words. What should remain?',['Only a link to the home page','Credit, version, date and scope','Quotation marks around the paraphrase'],1,'Preserve attribution and identify the specific evidence. Reserve quotation marks for exact words.']
      ],
      evidence:'Prepare two register entries for B and C, then a short correction to a memo that used B as final. Cite the rows and explain the unresolved cases.',
      rubric:'Can a colleague reconstruct 71/100 and explain why 70/98 was a different question? Check dates, responsible desks and the unsupported delivery inference.'
    },
    {
      title:'Clear technical writing',start:'Write a decision someone can act on',sources:[2,0],
      question:'What should the shift lead do with a 13-point fall?',
      goal:'Separate observations, interpretations and actions. State a threshold precisely enough to test its boundary.',
      notes:`<h2>Write for the next action</h2>
      <p>Start by naming the person who must decide and the decision they face. Give the action, trigger and deadline together. Follow with the minimum evidence needed to challenge the decision, then identify the uncertainty that could change it.</p>
      <h2>Make the comparison reproducible</h2>
      <p>For a change in shares, subtract the earlier percentage from the later percentage. The result is in percentage points. For a relative change, divide that difference by the earlier percentage and multiply by 100. The second operation needs a nonzero baseline.</p>
      <p>Keep exact counts until the decision is made. D says “below 75%”. At exactly 75% this rule does not trigger a review. Replacing “below” with “at or below” would change the policy.</p>
      <h2>Control the strength of the verb</h2><p>“Recorded” attributes a measurement. “Could explain” offers a hypothesis. “Caused” needs a credible account of what would otherwise have happened. A rule can require investigation while the cause remains unknown.</p>`,
      reveal:['Why avoid “deliveries dropped 13%”?','Delivery was never measured. The 13 is a difference between two dispatch percentages. A 13% relative fall from 84% would give 73.08%.'],
      worked:'Edit a briefing without weakening its decision',
      example:`<p>Draft under review. “Bad staffing cut service by thirteen percent. Hire more people immediately.” Underline each assertion and match it to A, C or D. No source establishes staffing as the cause or hiring as the remedy.</p>
      <p>March had (72 + 12) / 100 = 84% timely dispatch. April had (19 + 52) / 100 = 71%. The signed change is 71 − 84 = −13 percentage points. Relative to March, −13 / 84 × 100 is approximately −15.48%.</p>
      <h2>Revision for the shift lead</h2><p>Review staffing and route mix within two working days under rule D. April timely dispatch was 71 of 100, below the 75% threshold. March recorded 84 of 100. The 13-point decline concerns handover by 17:00. Check route volumes before attributing the result to staffing. Sources A and C, final registers.</p>
      <p>The revision preserves urgency and identifies the next evidence needed. A decision to investigate requires less evidence than a claim about a cause.</p>`,
      check:['Should the headline lead with both percentage measures?','Choose the measure that answers the reader’s question. Percentage points show distance from a target. Give relative change separately when the earlier rate is the intended baseline.'],
      lab:'Stress-test a threshold',
      task:'A separate fictional depot uses rule D. It recorded 160 timely dispatches out of 200 in one period and 149 out of 200 in the next. Calculate the signed change. Find the smallest number of additional on-time classifications needed in the second period to reach the threshold, keeping the total fixed. This is a sensitivity check. Never alter records to reach a target.',
      values:[
        ['Later timely share (%)',74.5,'The later numerator is 149. Divide by 200 and multiply by 100.'],
        ['Signed change (percentage points)',-5.5,'Subtract the earlier 80% from the later percentage. Use a minus sign for a fall.'],
        ['Gap to the threshold (parcels)',1,'75% of 200 is 150. Compare that with 149.']
      ],
      reasoning:'149/200 = 74.5%. The rate fell by 5.5 percentage points. The depot is one parcel short of 150. Rounding the percentage to a whole number before applying D could hide the trigger.',
      reflection:'Write a two-sentence instruction for the depot. Give the trigger and deadline. Add a sentence explaining why rounding matters.',
      quiz:[
        ['Which headline is defensible for A and C?',['Timely dispatch fell 13 percentage points','Staff cuts caused delays','Customer deliveries fell 13%'],0,'The registers measure dispatch shares. They cannot establish delivery or cause.'],
        ['Which expression measures the relative change from March?',['−13 / 71 × 100','−13 / 84 × 100','84 / 71 × 100'],1,'The earlier rate supplies the reference.'],
        ['A final rate is 75.00%. What does D require?',['Automatic hiring','A mandatory review','No review under this trigger alone'],2,'The threshold is strict. Other reasons for reviewing may exist.'],
        ['Which action is specific and authorised by D for April?',['Improve operations soon','Shift lead to review staffing and mix within two working days','Replace the long route'],1,'The named actor, deadline and scope let a colleague verify compliance with the fictional rule.']
      ],
      evidence:'Rewrite the flawed staffing claim for the shift lead in up to 80 words. Add a revision note explaining a verb and a number you changed.',
      rubric:'Check for the actor, deadline, exact comparison, source versions and a bounded claim. Could someone mistake a hypothesis for a finding?'
    },
    {
      title:'Tables and diagrams',start:'Explain a reversal',sources:[3,4],
      question:'How can every route improve while the overall share falls?',
      goal:'Build a table with denominators, distinguish observed from standardised rates and draw a decision process in editable text.',
      notes:`<h2>Choose what the display must answer</h2>
      <p>Use a table to recover exact counts and compare groups. Use a process diagram to show which decision follows each check. A line between two boxes can mean sequence, authority or a proposed causal effect. Give it a verb so a reader can tell which.</p>
      <h2>Weight each group by its size</h2>
      <p>For disjoint routes covering all parcels, the overall timely share is total timely divided by total eligible. Equivalently, multiply each route rate by its fraction of all parcels and add. An unweighted average answers the different question of what would happen with equal route weights.</p>
      <p>A reversal between the grouped comparisons and the aggregate is often called Simpson’s paradox. Ask what changed in the composition before treating the aggregate as a measure of performance within either route.</p>
      <h2>Make the table navigable</h2><p>Give it a caption, named row and column headers, units and sources. Keep totals distinguishable from component rows. Give a text summary that explains the main comparison and enough detail to reproduce it.</p>`,
      reveal:['Can we choose whichever weighting gives a better result?','Choose the target population before comparing. The actual mix describes the desk workload. A common mix isolates a descriptive comparison at fixed weights. Report both and label the assumption.'],
      worked:'Rebuild the route table',
      example:`<table style="width:100%;table-layout:fixed;overflow-wrap:anywhere">
        <caption>Timely dispatches / eligible parcels and rate · A and C, 2026</caption>
        <thead><tr><th scope="col">Route</th><th scope="col">March</th><th scope="col">April</th></tr></thead>
        <tbody>${[['Short','72/80','90%','19/20','95%'],['Long','12/20','60%','52/80','65%'],['All','84/100','84%','71/100','71%']].map(([r,a,b,c,d])=>'<tr><th scope="row">'+r+'</th><td>'+a+'<br>'+b+'</td><td>'+c+'<br>'+d+'</td></tr>').join('')}</tbody></table>
        <p>Both routes gained five percentage points. The long route, which has a lower timely rate, grew from 20% to 80% of volume. March was 0.8 × 90% + 0.2 × 60% = 84%. April was 0.2 × 95% + 0.8 × 65% = 71%.</p>
        <h2>Hold the mix still</h2><p>Apply March weights to April rates. The result is 0.8 × 95% + 0.2 × 65% = 89%. Compared with March this is a five-point gain. Moving from that hypothetical 89% to the observed 71% subtracts 18 points. Together +5 − 18 = −13 points. This accounting identity does not identify a cause.</p>
        <h2>Model a decision, not a cause</h2>
        <p>Final register → calculate actual rate → below 75%? Yes → shift lead reviews. No → record result without triggering D. A provisional register takes a separate path to reconciliation. Never substitute 89% for the observed April rate when applying D.</p>`,
      check:['What if the company used April weights for both months?','March becomes 0.2 × 90% + 0.8 × 60% = 66%. April stays at 71%. The five-point difference persists because each route improved by exactly five points. This invariance need not hold for unequal gains.'],
      lab:'Build a common-mix comparison',
      task:'A reviewer proposes a standard workload with half short and half long parcels in each month. Use A and C to calculate the two standardised rates. Finally compare actual April with standardised April. Use actual minus standardised.',
      values:[
        ['March at equal weights (%)',75,'Average the two March route rates, 90% and 60%.'],
        ['April at equal weights (%)',80,'Average 95% and 65%. Both routes now have weight 0.5.'],
        ['Actual April minus standardised April (points)',-9,'Subtract the hypothetical share from the actual 71%.']
      ],
      reasoning:'At equal weights the rates move from 75% to 80%. Actual April is nine points below its equal-weight value. D still uses the actual 71%. Keep the weighting decision visible.',
      reflection:'Draft a table caption and a text diagram. Give separate outcomes for a provisional file, a final 71% and a final 75%. Identify the responsible role.',
      quiz:[
        ['Which operation recovers the actual April rate?',['Average 95% and 65%','Divide 71 by 80','Divide 19 + 52 by 20 + 80'],2,'Pooling counts keeps the actual route weights.'],
        ['What is the 89% figure?',['Observed April','April rates at March weights','A forecast of next month'],1,'It is a constructed comparison at a stated reference mix.'],
        ['Which statement fits both levels of the table?',['Route rates rose while the overall rate fell','Both route rates declined','The short route gained parcels'],0,'The lower-rate route accounted for more of the total.'],
        ['Which diagram label makes D testable?',['Red or green','Check the situation','Final actual timely share below 75%?'],2,'A labelled condition defines both the input and the boundary.']
      ],
      evidence:'Build a three-row table in editable text with the route counts, rates and total. Write a summary of the reversal. Include the branch diagram below and test it at exactly 75%.',
      rubric:'Can someone recover all four denominators, distinguish the weighted example from reality and trace each yes or no path? Keep arrows for decisions separate from causal claims.'
    },
    {
      title:'Audience and accessibility',start:'Publish a usable decision brief',sources:[2,4,5],
      question:'What must survive when your chart disappears?',
      goal:'Adapt one decision for two audiences, supply an equivalent text route and document a usability check and revision.',
      notes:`<h2>Define the reader’s task</h2>
      <p>The shift lead must know what to review and when. A customer support colleague needs a defensible answer about what a dispatch statistic means for a particular parcel. Give each a different opening, keeping the facts and limitations consistent.</p>
      <h2>Preserve the evidence without the graphic</h2>
      <p>For a complex image provide a short identifying description and a nearby detailed account. Name the comparison, units and takeaway. Include the underlying counts in text or a structured table. State the reading order and both outcomes of a decision branch.</p>
      <p>Do not rely on red, green or position alone. Use explicit words such as “review required”. Give links meaningful names, use real headings and check that keyboard focus follows the reading order. Visual bolding by itself does not create a heading.</p>
      <h2>Test the communication</h2><p>Hide the chart. From the remaining text, recover the trigger, action, actor and deadline. Check again at a narrow width. Log what you tried, the failure and the revision. These checks cover selected barriers only. They cannot certify accessibility.</p>`,
      reveal:['Is “a chart of dispatch data” enough?','It identifies the topic but omits the decision. Include the fall from 84% to 71%, the within-route improvements and a reference to the full counts.'],
      worked:'One result, two readers',
      example:`<h2>Operations note</h2><p>Shift lead, review staffing and route mix within two working days. The April register C shows 71 of 100 parcels handed over by the cutoff, below the 75% trigger in D. Both routes improved by five points, so compare volumes before drawing a conclusion about staffing.</p>
      <h2>Customer support note</h2><p>In April, 71 of 100 parcels reached the carrier by 17:00 on the scheduled dispatch day. This figure cannot tell us when one parcel reached its recipient. Check the carrier’s delivery record for that question.</p>
      <h2>Text for a missing graphic</h2><p>Timely dispatch fell from 84% to 71% as the long-route share grew. Short route, March 72 of 80, April 19 of 20. Long route, March 12 of 20, April 52 of 80. Sources A and C. The review decision uses the observed overall rate.</p>
      <p>Audit the two notes. The action and deadline belong in the operations note. Both versions define the limit of their inference. A customer needs the distinction between handover and delivery more than a staffing discussion.</p>`,
      check:['What would you change in “See the red number above and click here”?','Name the result and action, then give a descriptive destination such as “Read the April dispatch register”. Avoid relying on colour or placement.'],
      lab:'Check an alternative format',
      task:'A draft says “The red route got worse. See chart.” Replace it with a text summary. First reconstruct the three figures an editor needs to verify your description using A and C.',
      values:[
        ['April long-route timely share (%)',65,'Use 52 timely out of 80 on this route.'],
        ['Change in long-route timely share (points)',5,'Subtract the earlier 12/20 as a percentage from the April rate.'],
        ['April overall shortfall below the trigger (points)',4,'Subtract the observed April overall share from 75%. Enter the magnitude.']
      ],
      reasoning:'The long route improved from 60% to 65%. The overall share of 71% was four points below the trigger. Saying the route got worse reverses the evidence even if the reader can see the colours.',
      reflection:'Rewrite the warning for someone reading plain text. Then write a version for the shift lead. Note one detail that must stay unchanged and one that can move.',
      quiz:[
        ['A reader cannot see the chart. What preserves its meaning?',['A colour key alone','A concise takeaway and the full labelled counts nearby','A decorative chart icon'],1,'The reader needs the relationship and the underlying values.'],
        ['What can support staff infer about a specific delivery from C?',['It arrived by 17:00','It was probably late','Its delivery time is unknown'],2,'The group dispatch measure contains no individual delivery event.'],
        ['Which link label helps someone scanning a list of links?',['April dispatch register and definitions','Here','More'],0,'Name the destination and purpose.'],
        ['A keyboard test succeeds once. What should the report say?',['All access barriers are gone','Record the route, result and remaining checks','The file is certified accessible'],1,'One observed path supports a limited claim about that path.']
      ],
      evidence:'Assemble the four records. Write a decision brief with a source trail, route comparison, decision diagram and a plain-text alternative. Add a support response and a before-and-after revision with the test that justified it.',
      rubric:'Hide the original graphic. Can you reproduce the decision and the two route changes? Check the threshold boundary, both audiences, meaningful labels, reading order, ownership, deadline and limits of the evidence.'
    }
  ];
  const experiment=`<section class="read"><h2>Which mix would cross the line?</h2>
    <p>Keep April’s two route rates fixed. Predict the smallest short-route share that would lift the standardised April rate to 75%. Test your prediction with the slider. These are hypothetical weights, so the actual review decision stays unchanged.</p>
    <div class="ai-form"><label>Short-route weight (%)<input type="range" min="0" max="100" step="1" value="50" id="tr105-weight" style="width:100%"></label>
    <p role="status" id="tr105-weight-report"></p></div>
    <details class="ai-day"><summary>Solve the boundary without a slider</summary>
      <p>Let w be the fraction of short-route parcels. The standardised April percentage is 95w + 65(1 − w) = 65 + 30w. Set this equal to 75. Then w = 10/30 = 1/3. At whole percentage steps 33% produces 74.9% and 34% produces 75.2%. Record why the first whole step above the line differs from the exact boundary.</p>
    </details></section>`;
  const transfer=`<section class="read"><h2>Independent transfer · A different decision</h2>
    <p>Use a separate fictional source. South Quay, station log F, final, 7 June 2026. A desk processed 46 of 50 requests within one day. A second desk processed 36 of 50. A poster says “92% of all requests finished within one day”. The manager must review each desk below 80% by 10 June.</p>
    <p>Prepare an alternative poster and an internal note. Test the scope of “all”, give a route through your editable decision diagram and state one question a reader still cannot answer. Keep this transfer case separate from rule D.</p>
    <details class="ai-day"><summary>Compare after drafting</summary><p>Across both desks, 82 of 100 requests met the one-day target. The desks achieved 92% and 72% respectively. Only the second triggers the manager’s review. A pooled figure alone would miss that action. The log does not say why the desks differ. A text equivalent should retain both denominators and identify who acts by 10 June.</p></details></section>`;
  const guest=`<section class="read"><h2>Revise your brief in a file you control</h2>
    <p>Use fictional data only. Keep the four downloaded self-check records. The University does not receive your edits. Neither route requires an account.</p>
    <h3>Complete text route</h3><ol>
    <li>Open your downloaded text in any plain-text editor. Save a working copy. Add the date and state the decision first. Copy your source register, table and editable diagram from the earlier records.</li>
    <li>For the diagram, put one decision on each line. Label each destination in words. Follow the route for a provisional record and both sides of the 75% boundary. Explain the process in complete sentences for readers who skip the diagram.</li>
    <li>Read without colour or layout. Compare figures with A and C, correct one ambiguity and save a revised copy. Close and reopen it. Record the change and reason under Revision below or in the file itself.</li></ol>
    <h3>Optional guest DOCX route</h3>
    <p>Open <a class="ee-link" href="${editor}" target="_blank" rel="noopener noreferrer">AdigunFreeDocEditor in a new tab ↗</a>. On the product home page choose <strong>Try the real document editor</strong>. This short exercise uses the guest document editor. Keep the campus tab open.</p>
    <ol><li>In Document text, type a title and two sentences from your brief. Select the decision word and try Bold. Keep its meaning clear without formatting.</li>
    <li>Choose Download DOCX. Open a fresh product tab, choose Try the real document editor again, then Reopen DOCX. Select the downloaded copy. Check names, figures and the emphasised word.</li>
    <li>Revise an unclear sentence, download a second copy and return here. Describe the revision in your own words. Keep the full plain-text record and diagram separately. File support is limited. If a control or format is unavailable, complete the same review in plain text.</li></ol></section>`;
  const flow='A. Is the register final?\nNo → reconcile missing records and repeat A.\nYes → calculate the actual share, then go to B.\nB. Is it below 75%?\nYes → [actor, action and deadline]\nNo → [record the outcome]\nText alternative → [describe both paths]';
  const hints=['Explain the method','Work through the case','Try the practice','Check your evidence'];
  function build(m,index){
    const id='TR105-M'+(index+1);
    const link=(i,text)=>'<a class="ee-link" href="#/lesson/TR105/'+id+'-L'+i+'">'+text+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.goal+'</p>'+link(1,m.start)+link(4,'Module '+(index+1)+' self-check')+'</section>';
    const references=m.sources.map(i=>sources[i]);
    const reading='<h2>Method sources</h2><p>These readings inform the method. The dispatch records and review rule are invented.</p><ul>'+
      references.map(([title,url])=>'<li><a class="ee-link" target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a></li>').join('')+'</ul>';
    const reveal=([q,a])=>'<details class="ai-day"><summary>'+q+'</summary><p>'+a+'</p></details>';
    const notes=(label,key='note')=>'<label>'+label+'<textarea id="tr105-'+key+'" rows="6" maxlength="4500"></textarea></label>';
    function layout(i){
      if(i<1||i>4)return '';
      let title,body;
      if(i===1){
        title=m.question;
        body='<p>'+m.goal+'</p>'+m.notes+reveal(m.reveal)+reading;
      }else if(i===2){
        title=m.worked;
        body=m.example+reveal(m.check);
      }else{
        const practice=i===3;
        title=practice?m.lab:m.title+' · Evidence check';
        const questions=practice?m.values.map(([label],j)=>
          '<label>'+label+'<input type="text" name="v'+j+'" maxlength="16" autocomplete="off" aria-describedby="tr105-format"></label>').join(''):
          m.quiz.map(([q,options],j)=>'<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+
            options.map((o,k)=>'<label><input type="radio" name="q'+j+'" value="'+k+'"> '+o+'</label>').join('')+'</fieldset>').join('');
        body='<p>Ungraded self-study. Use fictional material only. Download before leaving or reloading. Your entries stay on this page and your own device. The download is a text record you can edit separately.</p>'+
          (practice?'<p>'+m.task+'</p><p id="tr105-format">Use numbers only. A dot or comma marks decimals. Use a minus sign for a fall.</p>':'<p>Answer all four choices and explain your decision. Only the choices receive automatic feedback. Review your writing against the criteria.</p>')+
          '<form class="ai-form" id="tr105-work" data-kind="'+i+'" novalidate>'+questions+
          (index===2&&!practice?'<h2>Editable process diagram</h2>'+notes('Complete or replace the text diagram. Label your paths and include a prose equivalent.','flow'):'')+
          notes(practice?m.reflection:m.evidence)+
          (index===3&&!practice?notes('Revision · What did you change after testing your file? You can add this later.','revision'):'')+
          '<button type="submit">Check my work</button><div role="status" id="tr105-result"></div>'+
          '<button type="button" id="tr105-save">Download text record</button><p role="status" id="tr105-status"></p></form>'+
          (index===2&&practice?experiment:'')+(index===3&&!practice?guest+transfer:'');
      }
      return '<h1>'+title+'</h1><section class="read"><p>'+id+' · '+m.title+'</p>'+pack+body+'</section>';
    }
    function after(i){
      return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+
        (i<4?link(i+1,hints[i]):link(1,'Review the method'))+'</div>';
    }
    function mount(){
      const form=document.querySelector('#tr105-work');
      if(!form)return;
      const practice=form.dataset.kind==='3';
      const get=key=>document.getElementById('tr105-'+key);
      const note=get('note'),diagram=get('flow'),revision=get('revision');
      const result=get('result'),status=get('status');
      if(diagram)diagram.value=flow;
      const weight=get('weight');
      if(weight){
        function showMix(){
          const w=Number(weight.value),march=600+3*w,april=650+3*w;
          get('weight-report').textContent=w+'% short and '+(100-w)+'% long. March '+(march/10).toFixed(1)+
            '%. April '+(april/10).toFixed(1)+'%. Standardised April is '+(april<750?'below':'at or above')+
            ' 75%. The recorded April share remains 71%.';
        }
        weight.oninput=showMix;
        showMix();
      }
      const items=practice?m.values:m.quiz;
      const control=j=>form.elements[(practice?'v':'q')+j];
      const answers=()=>items.map((item,j)=>control(j).value.trim());
      let feedback=[],attempt=0;
      form.oninput=()=>{feedback=[];result.replaceChildren();status.textContent=''};
      function warn(el,message){
        result.textContent=message;
        el.focus();
      }
      form.onsubmit=e=>{
        e.preventDefault();
        feedback=[];result.replaceChildren();status.textContent='';
        const values=answers();
        const missing=values.findIndex(v=>practice?!/^[+−-]?\d+(?:[.,]\d{1,6})?$/.test(v):!v);
        if(missing!==-1){
          const c=control(missing);
          return warn(practice?c:c[0],practice?'Enter each answer as a decimal number without units.':'Choose an answer for each question.');
        }
        if(!practice&&!note.value.trim())return warn(note,'Add your own reasoning before checking.');
        if(diagram&&(!diagram.value.trim()||diagram.value===flow))return warn(diagram,'Edit the diagram and test both paths.');
        attempt++;
        let correct=0;
        feedback=items.map((item,j)=>{
          const [q,options,key,why]=item;
          const value=values[j];
          const ok=practice?Number(value.replace('−','-').replace(',','.'))===options:Number(value)===key;
          if(ok)correct++;
          return (j+1)+'. '+(ok?'Correct. ':'Review. ')+(practice?key:'Answer — '+options[key]+'. '+why);
        });
        feedback.unshift('Attempt '+attempt+' · '+correct+' of '+items.length+' correct · Independent practice only');
        feedback.push(practice?(correct===items.length?m.reasoning:'Try the suggested calculation and check again.'):m.rubric);
        feedback.push('Review your reasoning. Edit an answer and check again to retry.');
        for(const text of feedback){
          const p=document.createElement('p');p.textContent=text;result.append(p);
        }
      };
      get('save').onclick=()=>{
        const lesson=id+'-L'+form.dataset.kind;
        const lines=['Hephzibah Behulah University · Trading · TR105 · Evidence and Professional Communication',
          lesson+' · '+m.title+' · Independent record, no credit',...record,
          practice?m.task:m.evidence,...answers().map((v,j)=>items[j][0]+' — '+
            (v?(practice?v:items[j][1][Number(v)]):'[unanswered]')),
          ...(weight?['Hypothetical route mix',get('weight-report').textContent]:[]),
          ...(diagram?['Editable decision diagram',diagram.value]:[]),
          practice?m.reflection:'My evidence',note.value||'[not entered]',
          ...(revision?['Revision',revision.value||'[pending]']:[]),
          ...(feedback.length?feedback:['Unchecked draft. Recheck after changes.']),
          'Method sources',...references.map(([title,url])=>title+' · '+url)];
        try{
          const url=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));
          const a=document.createElement('a');a.href=url;a.download=lesson+'.txt';a.click();
          setTimeout(()=>URL.revokeObjectURL(url),30000);
          status.textContent='Download requested. Open '+a.download+' in a text editor. Keep your original and save changes separately.';
        }catch{status.textContent='Copy your answers into a text editor before leaving. The download could not start.'}
      };
    }
    return {start,layout,after,mount};
  }
  modules.forEach((m,j)=>{window['TR105M'+(j+1)]=build(m,j)});
})();
