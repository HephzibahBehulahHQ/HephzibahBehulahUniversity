window.PolicyAuditStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO203/PO203-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Audit and policy revision</h2><p>Four receipts have no timestamp. Can a council tell whether its service met a promise?</p>'+link(1,'Start module 4')+link(4,'Check your audit brief')+'</section>';
  const source = 'https://www.gao.gov/assets/gao-24-106786.pdf';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">US Government Accountability Office, Government Auditing Standards, 2024 revision, paragraphs 8.124–8.128, PDF opens in a new tab</a>. The finding framework informs this exercise. All service rules and records are fictional.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Mill Lane office · April 2030</h2><p>The local pledge requires at least 90% of all eligible applications received in April to receive an acknowledgement within 24 hours. An independent register lists all 40 eligible cases. Delivery records confirm 34 on time and two late. Four have no reliable delivery timestamp. Every deadline has passed.</p></section>';
  const reading = `<h1>Turn a service promise into an audit question</h1><div class="read">
    <p>A manager wants a yes or no answer before a funding meeting. Start by deciding which claim the evidence could actually establish.</p>
    <h2>Separate the elements of a finding</h2>
    <p>A criterion describes the expected standard. A condition describes what the records establish. A cause explains a discrepancy. An effect describes its actual or possible consequences. How far an audit should go depends on the question being asked.</p>
    <p>A missing timestamp leaves delivery time unknown. The system might have dropped the timestamp during transfer, or staff might have sent a late acknowledgement. Look for an independent delivery record before attributing blame. A consequence we can already identify is reduced certainty about service performance.</p>
    <details class="ai-day" id="audit-scope"><summary>Can we simply exclude cases with missing timestamps?</summary><p>The pledge covers all eligible applications. Filtering to complete records changes the question. Missing records might also be concentrated on busy days when delays are more frequent.</p></details>
    <h2>Keep two decisions separate</h2>
    <p>Repairing an evidence gap can be justified even if the pledge was met. Changing the service itself requires a reason to expect the change will help. To assess the effect of a revised process, plan a credible comparison as in module two.</p>${reference}</div>`;
  const worked = `<h1>Bound the result before revising a policy</h1><div class="read">${scenario}
    <p>The threshold is 0.90 × 40 = 36 timely acknowledgements. Dividing 34 by the 36 complete records gives about 94.4%. That rate describes only cases with known timing.</p>
    <details class="ai-day" id="audit-total"><summary>What can all 40 records establish?</summary><p>If all four unknown cases were late, the rate was 34 ÷ 40 = 85%. If all were timely, it was 38 ÷ 40 = 95%. Both outcomes fit the evidence. At least two of the four must have been timely to meet the pledge.</p></details>
    <h2>Write a proportionate response</h2>
    <p>Report an unresolved result for April. By 7 May the records lead should reconcile the four cases against independent delivery confirmations. If at least two are confirmed timely, the threshold is secured. Three confirmed late among the four would put the threshold out of reach.</p>
    <p>For May, compare a daily exception report with a manual weekly check. Record staff time, service delays and whether either approach misses paper applications. Assign an independent reviewer to reconcile the entire May register once all deadlines pass. Reopen any unresolved case and investigate confirmed delays separately.</p>
    <p>A May improvement alone would give weak evidence about which change caused it. Check workload, channel mix and other changes before making that claim.</p>${reference}</div>`;
  const quiz = [
    ['How many April applications must have been acknowledged on time?', ['36 cases','34 cases','40 cases'], 0, 'At least 90% of 40 means 36 or more.'],
    ['What range is consistent with the April evidence?', ['Exactly 94.4%','85% to 100%','85% to 95%'], 2, 'The four unknowns can add zero through four timely cases to the confirmed 34. Two late cases are certain.'],
    ['Two unknowns are confirmed timely. Two remain unresolved. What follows?', ['The result is still uncertain','The pledge was met','The pledge was missed'], 1, 'At least 36 are now confirmed timely. The exact final rate can still vary.'],
    ['What can be inferred about the cause of the missing timestamps?', ['It requires further investigation','All four acknowledgements were late','An employee erased the times'], 0, 'A gap in records cannot identify the cause. Seek independent confirmations and examine the process.'],
    ['Which follow-up checks both measurement and delivery?', ['Count only electronic applications','Assume missing times indicate success','Reconcile all cases and report timeliness separately from missing records'], 2, 'Complete documentation and prompt delivery are distinct outcomes.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="audit-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test the audit conclusion</h1><div class="read">'+scenario+
      '<p>Try a different register of 40 cases. Four remain unknown in every version. Use the same 90% pledge. Decide what the evidence establishes even if the exact rate is unavailable.</p>'+privacy+
      '<form class="ai-form" id="audit-lab">'+choices('timely','Confirmed timely and late cases',['36 timely and zero late','34 timely and two late','31 timely and five late'])+
      choices('result','Which conclusion is supported?',['Met','Unresolved','Missed'])+
      '<button>Check the bounds</button></form><section class="ai-form" id="audit-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Audit and policy revision · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="audit-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an audit brief. Cite the case and method, report the range and avoid unverified causes. For your policy options appraisal compare two responses, name a responsible role, deadline and follow-up measure. Address costs, uneven effects and remaining uncertainty.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="audit-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Bound the result','Test the audit conclusion','Check your reasoning','Review the finding'];
    return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,next[i])+'</div>';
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
    const record = ['Hephzibah Behulah University · PO203-M4 · Audit and policy revision · Independent practice only',title,
      'Mill Lane, fictional April 2030 · 40 cases · 90% pledge · Original register 34 timely, two late, four unknown.',
      'US GAO · Government Auditing Standards 2024 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO203-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#audit-lab');
    if (lab) {
      const results = document.querySelector('#audit-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const timely = [36,34,31][Number(lab.elements['audit-timely'].value)];
        const choice = Number(lab.elements['audit-result'].value);
        const upper = timely+4;
        const best = timely>=36?0:upper>=36?1:2;
        const labels = ['Met','Unresolved','Missed'];
        const lines = [
          'Your prediction · '+labels[choice]+'. '+(choice===best?'Correct.':'Review. Compare both bounds with 36 timely cases.'),
          'Trial register · '+timely+' timely, '+(36-timely)+' late and four unknown.',
          'Possible timely cases · '+timely+' to '+upper+' out of 40. Possible rate · '+(timely*2.5)+'% to '+(upper*2.5)+'%.',
          ['Even the lower bound meets the pledge.','The range includes results on both sides of 90%.','Even the upper bound falls short.'][best]
        ];
        report(results,labels[best],lines,'Try another register. Does a clear decision about the threshold make it safe to ignore incomplete records? Explain.','bounds');
      };
    }
    const form = document.querySelector('#audit-quiz');
    if (form) {
      const feedback = document.querySelector('#audit-feedback');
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
          const answer = Number(form.elements['audit-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can reconcile the threshold, lower and upper bounds, response options and follow-up plan. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
