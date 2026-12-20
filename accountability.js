window.AccountabilityStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO101/PO101-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Participation and accountability</h2><p>A council promises a later bus. What would show that people were heard and that the bus ran?</p>'+link(1,'Start module 4')+link(4,'Check your evidence trail')+'</section>';
  const source = 'https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html';
  const reference = '<p>Primary source · Germany, <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Basic Law, Articles 17, 17a and 45c · English translation including the 22 March 2025 amendments, opens in a new tab</a>. The comparison below is educational. Larkport is fictional and outside this legal example.</p>';
  const notice = '<section class="ai-day"><h2>Larkport records · Fictional May 2030</h2><p><strong>A · Consultation summary.</strong> Of 50 voluntary written submissions about adding a late bus, 30 favoured it, 12 opposed it and 8 expressed no preference. The summary counts submissions. It gives no count of distinct people.</p><p><strong>B · Council minutes.</strong> On 6 May the council approved a four-Friday trial in response to shift workers’ travel needs. It asked the operator to report after the trial.</p><p><strong>C · Operator log.</strong> The extra trip ran on 10, 17 and 31 May. The 24 May trip was cancelled. No reason or passenger counts appear in the log.</p></section>';
  const reading = `<h1>What happens after people speak?</h1><div class="read">
    <p>A resident asks for a later bus. The council files the request, votes on a trial and publishes a timetable. Which of those actions proves that a passenger got home?</p>
    <h2>Follow the evidence</h2>
    <p><strong>Participation</strong> means taking part in public decisions, for example by commenting on a plan or petitioning an institution. <strong>Accountability</strong> asks who must explain a choice, who can check the result and how a shortfall can be challenged.</p>
    <p>Separate the invitation to speak, the record of what people said, the decision and its reasons, the implementation record and any later scrutiny. Each answers a different question. A report of a cancellation can start a review without proving why the trip was cancelled.</p>
    <h2>Compare a real channel</h2>
    <p>In Germany, Article 17 generally allows anyone to make a written request or complaint alone or with others to the responsible authority or legislature. Article 17a provides for specified exceptions, including possible limits on joint petitions during military or alternative service.</p>
    <p>Under Article 45c the Bundestag appoints a Petitions Committee to handle Article 17 requests and complaints addressed to the Bundestag. A town consultation instead invites responses to a particular proposal. The two processes can raise concerns in different ways.</p>
    ${reference}
    <details class="ai-day" id="audit-scope"><summary>Does a right to petition guarantee the requested change?</summary><p>No. The cited provisions establish a channel and identify a committee. They do not promise a particular policy result. Check the responsible institution before drawing conclusions about any specific request.</p></details></div>`;

  const worked = `<h1>Did the town back the bus?</h1><div class="read">${notice}
    <p>A headline reads “60% of residents back the late bus.” Check the numerator and denominator. Which group did the council actually count?</p>
    <details class="ai-day" id="audit-count"><summary>Repair the headline</summary><p>30 ÷ 50 = 60%. Write “60% of submissions favoured the late bus.” The tally includes all eight submissions without a preference. Participation was voluntary. Repeat submissions and views of people who stayed silent are unknown.</p></details>
    <h2>Compare the decision with delivery</h2>
    <p>Record B authorises four trips. Record C reports three completed trips out of four planned, or 75%. These percentages describe different things. Subtracting 60% from 75% tells us nothing about whether public support grew.</p>
    <p>The minutes identify a reason for the trial. They cannot establish that the submissions alone caused the vote. The log shows a missed trip but gives no cause. Ask the operator for its cancellation report and the council for a dated follow-up decision.</p>
    <h2>Give each concern a fair hearing</h2>
    <p>One resident might value later travel after work. Another might ask what other trips the same budget could support. To compare those arguments, seek boarding counts, unmet travel needs and comparable operating costs. No expense figure appears in these records.</p></div>`;

  const claims = [
    ['Which record counts the submissions that supported a later bus?',0,'A records 30 favourable submissions. It cannot count individual supporters.'],
    ['Which record gives the council’s stated reason for the trial?',1,'B identifies shift workers’ travel needs.'],
    ['Which record identifies the missed Friday?',2,'C lists 24 May as cancelled. The cause remains open.'],
    ['Which record counts responses without a preference?',0,'A includes eight such submissions in its total of 50.'],
    ['Which record shows that the final Friday trip ran?',2,'C records 31 May as completed.'],
    ['Which record assigns responsibility for reporting back?',1,'B asks the operator to report. Whether the council reviewed a report is a separate question.']
  ];
  const labels = ['A · Consultation summary','B · Council minutes','C · Operator log'];
  const quiz = [
    ['Which claim does record A support?', ['60% of submissions favoured the service','60% of residents supported it','Exactly 50 different residents replied'], 0, 'Thirty of fifty submissions favoured it. No count of unique residents is given.'],
    ['What did the operator record?', ['Four trips completed','Three quarters of residents used the bus','Three of four planned trips ran'], 2, 'The service log counts trips, not people. One Friday was missed.'],
    ['Which body handles Article 17 petitions addressed to the German Bundestag under Article 45c?', ['The fictional Larkport council','The Bundestag Petitions Committee','The bus operator'], 1, 'The article identifies the committee for those Bundestag petitions.'],
    ['What would best help explain the missed trip?', ['The operator’s dated cancellation report','A list of favourable submissions','The timetable alone'], 0, 'A record of what happened that Friday may identify the reason. Check it against other evidence.'],
    ['Which question is unresolved after reading all three records?', ['How many trips ran?','When did the council approve the trial?','Did workers reach home more reliably?'], 2, 'A journey log cannot establish the effect on workers without evidence about their journeys before and during the trial.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="audit-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Match six questions</h1><div class="read">'+notice+
      '<p>Choose the record that directly answers each question. Before you check, name one thing that record leaves open.</p>'+privacy+
      '<form class="ai-form" id="audit-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="audit-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Participation and accountability · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="audit-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a neutral comparative brief. Cite two Larkport records and one Basic Law article. Compare the council consultation and the Bundestag petition channel. Explain your calculation, a limit and a follow-up question.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="audit-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the headline','Match six questions','Check your reasoning','Revisit participation'];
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
    const record = ['Hephzibah Behulah University · PO101-M4 · Participation and accountability · Independent practice only',title,
      'Fictional Larkport, May 2030 · A · 30 of 50 submissions in favour. B · 6 May trial decision. C · 3 of 4 trips ran.',
      'Germany · Basic Law Articles 17, 17a and 45c · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO101-M4-'+file+'.txt';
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
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['audit-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 sources',lines,'To retry, change a choice and check again. For each record, name one follow-up question and who could answer it.','sources');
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
          'The brief is unscored. Check that a colleague can trace all three citations, check your denominator and identify the limits of the institutional comparison. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
