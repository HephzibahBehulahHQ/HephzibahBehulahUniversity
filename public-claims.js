window.PublicClaimsStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO105/PO105-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Evidence and public claims</h2><p>A council answered 25% more requests on time. Did a larger share of residents receive a timely reply?</p>'+link(1,'Start module 4')+link(4,'Check your public evidence brief')+'</section>';
  const source = 'https://osr.statisticsauthority.gov.uk/wp-content/uploads/sites/3/2022/02/regulatory_guidance_intelligent_transparency_updated_Sept_2023.pdf';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK Office for Statistics Regulation, Regulatory guidance on intelligent transparency, September 2023 edition, PDF, opens in a new tab</a>. The guidance informs the method. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. All council numbers and statements are invented. The timing target is a fictional service measure with no claim about legal compliance.</p>';
  const notice = '<section class="ai-day"><h2>Fictional English council · Rowan Hall, July 2026</h2><p>Bulletin A says “Our new rota raised the share of booking enquiries answered on time by 25%.” The rota began on 1 June. Ledger B, version 1, covers all booking enquiries received in May and June. May had 60 enquiries and 36 timely replies. June had 90 enquiries and 45 timely replies. Each enquiry is counted once. Timely means a first reply within two working days. All deadlines have passed. One resident can send several enquiries.</p></section>';
  const reading = `<h1>Turn a headline into testable claims</h1><div class="read">
    <p>A percentage can be arithmetically correct and still answer the wrong question. An editor needs to know what changed, who or what was counted and whether the evidence supports an explanation.</p>
    <h2>Write a claim in three parts</h2>
    <p>First identify the quantity. A count answers how many. A share divides the count meeting a condition by the whole eligible group. Second specify the comparison period and baseline. Third separate any claim about what caused the change.</p>
    <p>For relative change, subtract the earlier value from the later value, divide by the earlier value and multiply by 100. This comparison needs a nonzero baseline. To report a gap in percentage points, subtract one percentage from the other.</p>
    <details class="ai-day" id="pclaim-scope"><summary>Can an enquiry rate be described as a percentage of residents?</summary><p>Only if the records support that unit of analysis. A resident may send multiple enquiries. Counting messages gives frequent users more weight. A resident-level measure would need a defined population and a rule for people with several replies.</p></details>
    <h2>Make the calculation reproducible</h2>
    <p>Retain the original wording, source version, definitions, dates, numerator and denominator. Publish enough context to explain the limitation most likely to change the interpretation. The UK statistics regulator’s transparency guidance provides a model for showing sources and explaining figures.</p>${reference}</div>`;
  const worked = `<h1>Recalculate the bulletin</h1><div class="read">${notice}
    <p>Start with the count. The office sent 45 − 36 = 9 more timely replies. Relative to May, that is 9 ÷ 36 × 100 = 25%. The bulletin uses this number for a different quantity.</p>
    <details class="ai-day" id="pclaim-count"><summary>Did the share rise as well?</summary><p>May’s share was 36 ÷ 60 = 60%. June’s was 45 ÷ 90 = 50%. The change is 50% − 60% = −10 percentage points. Relative to the May share, the decline is 10 ÷ 60 × 100, or about 16.7%.</p></details>
    <h2>Separate the correction from the explanation</h2>
    <p>Enquiry volume rose by 30 ÷ 60 = 50%, faster than the count of timely replies. This explains the arithmetic. It cannot tell us what would have happened in June without the new rota. Compare staff hours, case mix and longer trends with a similar office that retained its rota before drawing a causal conclusion.</p>
    <p>Suggested correction for Ledger B, version 1. “Timely first replies rose from 36 to 45. Across all booking enquiries, the timely share fell from 60% in May to 50% in June. These figures alone cannot establish the rota’s effect.”</p>${reference}</div>`;
  const labels = ["Supported by the ledger","Contradicted by the ledger","More evidence needed"];
  const claims = [
    ["The office recorded nine more timely replies in June.",0,"Subtract the May count of 36 from the June count of 45."],
    ["The share of enquiries answered on time rose by 25%.",1,"The count rose by 25%. The share fell by ten percentage points."],
    ["Without the new rota the June share would have been lower.",2,"The ledger contains no credible estimate of June without the new rota."],
    ["June had 50% more enquiries than May.",0,"The additional 30 enquiries equal half the May total of 60."],
    ["Exactly 45 different residents received timely replies in June.",2,"Several enquiries may belong to the same person."],
    ["Six in ten June enquiries received a timely first reply.",1,"June recorded 45 of 90, which is five in ten."]
  ];
  const quiz = [
    ["What does the 25% increase describe?",["The timely share","The count of timely replies","The number of distinct residents"],1,"The increase of nine is divided by the original count of 36."],
    ["What is the June denominator for the enquiry rate?",["90 enquiries","45 timely replies","60 May enquiries"],0,"The eligible group consists of all June enquiries."],
    ["How did the timely share change from May to June?",["It rose 25 percentage points","It fell by 10% relative to May","It fell 10 percentage points"],2,"The share moved from 60% to 50%. The relative decline is about 16.7%."],
    ["What would strengthen an investigation of the rota’s effect?",["Restating the bulletin","Comparable office trends and evidence on workload","Counting the words in the headline"],1,"A relevant comparison helps assess what might have happened without the change."],
    ["Which correction is supported?",["More timely replies, a smaller timely share and an uncertain cause","The rota definitely caused the decline","All residents received slower replies"],0,"Counts and shares moved in opposite directions. The ledger cannot settle causation or individual experiences."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="pclaim-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Keep version 1 for the scored choices. For a separate revision, Ledger B version 2 corrects the earlier assumption that every entry was unique. Fifteen June rows were duplicate copies of late enquiries. Remove those rows only. May and the count of timely June replies are unchanged. Recalculate both June measures, compare with May and issue a dated correction that preserves both versions.';
  const extension = '<section class="ai-day" id="pclaim-extension"><h2>Independent work · A revised ledger</h2>'+
    '<p>'+task+'</p><p>Keep an original and revised calculation sheet in your own notes. Record the source, version, unit, formula and limitation for each. Add your source trace, hearing comparison and records analysis from the earlier modules. Ask another reader to reproduce one result or reopen your records and recompute it yourself. Keep this classroom dossier free of personal details and legal advice.</p>'+
    '<details><summary>Check the revised figures</summary><p>June now has 90 − 15 = 75 enquiries. The timely count is still 45, up 25% from 36. The revised June share is 45 ÷ 75 = 60%, equal to May. Withdraw the earlier finding of a ten-point decline when describing version 2. State that the denominator was corrected. Neither version establishes a causal effect or a count of individual residents.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test six public statements</h1><div class="read">'+notice+reference+
      '<p>Use Ledger B, version 1. Distinguish statements that conflict with the figures from statements that require information the ledger does not contain.</p>'+privacy+
      '<form class="ai-form" id="pclaim-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="pclaim-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Evidence and public claims · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="pclaim-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Prepare a reproducible public-evidence dossier. Quote Bulletin A, identify the ledger version and guidance, show count and share calculations, write a corrected headline and state what evidence is missing. Avoid legal conclusions.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="pclaim-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  const prompts = [
    ['headline','Corrected headline','Describe what happened to both the count and the share.'],
    ['quantities','Quantities and calculations','Show timely replies divided by all enquiries for each month. Distinguish percent change from percentage points.'],
    ['dates','Dates and baseline','Which months and year are you comparing? Which month comes first?'],
    ['source','Source and version','Identify the bulletin and the ledger version. Include the definition of a timely reply.'],
    ['cause','Causal caveat','What can’t this ledger tell you about the new rota? What comparison would help?']
  ];
  const decision = `<section class="read" aria-labelledby="pclaim-decision-title">
    <h2 id="pclaim-decision-title">Should we print it?</h2>
    <p>Optional, ungraded practice. Tola is editing a fictional council bulletin. It credits the new rota with raising the timely share by 25%. Check Ledger B, version 1. In May, 36 of 60 booking enquiries received timely first replies. In June, 45 of 90 did.</p>
    <form class="ai-form" id="pclaim-decision" novalidate>
      <p id="pclaim-units">Compare June with May. Enter numbers with a minus sign for a fall. Round only the final changes to one decimal place. Whole numbers are fine.</p>
      <label>Change in the count of timely replies (%)<input type="text" name="count" style="display:block;width:100%;box-sizing:border-box" maxlength="24" autocomplete="off" aria-describedby="pclaim-units"></label>
      <label>Change in the timely share (percentage points)<input type="text" name="share" style="display:block;width:100%;box-sizing:border-box" maxlength="24" autocomplete="off" aria-describedby="pclaim-units"></label>
      ${choices('print','What should Tola do?',['Print the claim as written','Revise the claim before printing'])}
      <button>Check my decision</button>
      <p role="status" id="pclaim-decision-result"></p>
    </form>
  </section>`;

  function mountDecision(form) {
    const feedback = form.querySelector('#pclaim-decision-result');
    const {count,share} = form.elements;
    const print = form.elements['pclaim-print'];
    // Keep the units distinct. Round ties away from zero for both signs.
    function rounded(input, unit) {
      const raw = input.value.trim().replace(/^−/,'-').replace(unit,'').trim();
      if (!/^[+-]?\d+(?:[.,]\d{1,6})?$/.test(raw)) return null;
      const n = Number(raw.replace(',','.'));
      return Math.sign(n)*Math.round(Math.abs(n)*10)/10;
    }
    function retry(control, hint) {
      feedback.textContent = hint+' Try again.';
      control.focus();
    }
    form.oninput = () => { feedback.textContent = ''; };
    form.onsubmit = event => {
      event.preventDefault();
      const growth = rounded(count,/%$/);
      const points = rounded(share,/(?:pp|percentage points)$/i);
      if (growth===null) return retry(count,'Enter the count change as a number, optionally followed by %.');
      if (growth!==25) return retry(count,'The count rose by nine replies. Divide nine by May’s 36 and multiply by 100.');
      if (points===null) return retry(share,'Use a signed number for percentage points. Leave off the % sign.');
      if (points!==-10) return retry(share,'Divide each timely count by that month’s total. Subtract May’s percentage from June’s. A fall needs a minus sign.');
      if (!print.value) return retry(print[0],'Choose whether to print the original claim.');
      if (print.value==='0') return retry(print[0],'The 25% belongs to the count. Does the bulletin describe that quantity? Can the ledger isolate the effect of the rota?');
      feedback.textContent = 'Revise the claim. The count rose by (45 − 36) ÷ 36 × 100 = 25%. May’s share was 36 ÷ 60 = 60%. June’s was 45 ÷ 90 = 50%. The change was 50% − 60% = −10 percentage points. The ledger cannot tell us what would have happened without the new rota. Write a corrected headline in your notebook.';
    };
  }

  // The campus renders after(1) beside both reading and classroom layouts.
  const notebook = '<section class="read" aria-labelledby="pclaim-notebook-title">'+
    '<h2 id="pclaim-notebook-title">Your evidence notebook</h2>'+
    '<p>Check the headline as an editor. Leave a record another reader could use to repeat your calculation.</p>'+notice+
    '<div class="ai-form" id="pclaim-notebook">'+
    prompts.map(([key,label,hint])=>'<label for="pclaim-note-'+key+'">'+label+'</label>'+
      '<p id="pclaim-hint-'+key+'">'+hint+'</p>'+
      '<textarea id="pclaim-note-'+key+'" rows="3" maxlength="1200" autocomplete="off" aria-describedby="pclaim-hint-'+key+'"></textarea>').join('')+
    '<p>These ungraded notes stay on this page until you leave or reload. The University does not save or submit them. Leave personal details out. Download even a partial draft before leaving. Reopen the text file in a text editor. It remains on this device after sign-out.</p>'+
    '<button type="button" disabled>Download notebook (.txt)</button>'+
    '<p role="status" id="pclaim-note-status">Write a note in any field to enable download.</p></div></section>';

  function downloadText(file,lines) {
    const a = document.createElement('a');
    a.download = 'PO105-M4-'+file+'.txt';
    a.href = URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));
    try { a.click(); }
    finally { setTimeout(()=>URL.revokeObjectURL(a.href),30000); }
  }

  function mountNotebook(panel) {
    const fields = prompts.map(([key])=>panel.querySelector('#pclaim-note-'+key));
    const button = panel.querySelector('button');
    const status = panel.querySelector('#pclaim-note-status');
    const values = ()=>fields.map(field=>field.value.trim());
    const update = ()=>{
      const count = values().filter(Boolean).length;
      button.disabled = !count;
      status.textContent = count ? count+' of 5 fields filled. Download the current draft before leaving.' :
        'Write a note in any field to enable download.';
    };
    panel.oninput = update;
    update();
    button.onclick = ()=>{
      const notes = values();
      if (!notes.some(Boolean)) return update();
      const lines = [
        'Hephzibah Behulah University · PO105-M4-L1 · Evidence notebook · Ungraded draft',
        'Fictional Rowan Hall · July 2026 · Bulletin A claims the new rota raised the timely share by 25%.',
        'Ledger B, version 1 · May 36 of 60 · June 45 of 90 booking enquiries. First reply within two working days. The rota began on 1 June 2026.',
        'Method · UK Office for Statistics Regulation · Intelligent transparency · September 2023 · '+source,
        ...prompts.map(([,label],i)=>label+'\n'+(notes[i]||'[Not entered]'))
      ];
      try {
        downloadText('L1-notebook',lines);
        status.textContent = 'Download requested. Check your downloads for PO105-M4-L1-notebook.txt and open it in a text editor.';
      } catch {
        status.textContent = 'Could not start the download. Your notes are still here. Copy them into a text editor before leaving.';
      }
    };
  }

  function after(i) {
    const next = ['','Recalculate the bulletin','Test six public statements','Check your reasoning','Review the headline'];
    return (i===1?decision+notebook:'')+'<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,next[i])+'</div>';
  }

  function report(panel, title, lines, guidance, file, note) {
    panel.replaceChildren();
    function add(tag, text) {
      const node = document.createElement(tag);
      node.textContent = text;
      panel.append(node);
      return node;
    }
    const heading = add('h2', title);
    heading.tabIndex = -1;
    lines.forEach(line=>add('p',line));
    add('p',guidance);
    const record = ['Hephzibah Behulah University · PO105-M4 · Evidence and public claims · Independent practice only',title,
      'Rowan Hall, fictional July 2026 · Bulletin A attributes a 25% rise in timely share to a new rota. Ledger B v1 · May 36 of 60 and June 45 of 90 first replies within two working days.',
      'UK Office for Statistics Regulation, Regulatory guidance on intelligent transparency, September 2023 edition, PDF · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => downloadText(file,record);
    heading.focus();
  }

  function mount() {
    const editor = document.querySelector('#pclaim-decision');
    if (editor) mountDecision(editor);
    const panel = document.querySelector('#pclaim-notebook');
    if (panel) mountNotebook(panel);
    const lab = document.querySelector('#pclaim-lab');
    if (lab) {
      const results = document.querySelector('#pclaim-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['pclaim-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Change one unsupported statement into a precise question that could be investigated with additional evidence.','statements');
      };
    }
    const form = document.querySelector('#pclaim-quiz');
    if (form) {
      const feedback = document.querySelector('#pclaim-feedback');
      const note = form.querySelector('textarea');
      form.oninput = () => { note.setCustomValidity(''); feedback.replaceChildren(); };
      form.onsubmit = event => {
        event.preventDefault();
        if (!note.value.trim()) {
          note.setCustomValidity('Write your brief before checking.');
          note.reportValidity();
          return;
        }
        let score = 0;
        const lines = quiz.map(([q,answers,key,why],j)=>{
          const answer = Number(form.elements['pclaim-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, reproduce your percentages and distinguish a descriptive correction from a causal claim. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
