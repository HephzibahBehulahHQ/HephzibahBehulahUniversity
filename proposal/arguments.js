window.ArgumentsStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO102/PO102-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Evaluating arguments</h2><p>A study room attracts more evening visits. Does the evidence support moving its opening hours?</p>'+link(1,'Start module 4')+link(4,'Check your argument map')+'</section>';
  const source = 'https://plato.stanford.edu/entries/argument/';
  const reference = '<p>Concept source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Stanford Encyclopedia of Philosophy · Argument and Argumentation, opens in a new tab</a>. Use the discussion of premises and conclusions alongside the fictional attendance log.</p>';
  const notice = '<section class="ai-day"><h2>Harbour Study Room · Fictional trial, 2030</h2><p>In week one, four morning sessions recorded 24 visits. In week two, three evening sessions recorded 27 visits. Each session lasted two hours, cost the same to run and had space for 12. One person could attend several sessions. Exams started in week two.</p><p>The committee can pay for four sessions next week. It must choose morning sessions, evenings or a mix.</p></section>';
  const reading = `<h1>What connects evidence to a decision?</h1><div class="read">
    <p>“Evenings brought more visits, so move every session to the evening.” That sentence makes a recommendation. Before agreeing, reconstruct the argument in a way its author would recognise.</p>
    <h2>Make an argument map</h2>
    <ol><li><strong>Conclusion.</strong> Name the proposal. Here it is to move all four sessions.</li>
    <li><strong>Premise.</strong> Identify a reason offered for the conclusion. Here the visit count favours evenings. Ask how it was measured.</li>
    <li><strong>Value.</strong> State the priority connecting that fact to the choice. One possible priority is maximising visits for a fixed budget.</li>
    <li><strong>Assumption.</strong> Identify what must hold for the proposal to work. Would a fourth evening session attract as many visits? Are the two weeks comparable?</li></ol>
    <p>Check whether a premise is credible and whether it supports the conclusion as strongly as claimed. A reliable attendance figure can still offer weak support for a permanent timetable change.</p>
    <details class="ai-day" id="arg-scope"><summary>What is a strong objection?</summary><p>Challenge a premise or the link to the conclusion. If evening demand rose because exams began, the time of day may explain less than the argument assumes. This objection identifies a rival explanation without accusing the speaker of bad motives.</p></details>
    ${reference}</div>`;
  const worked = `<h1>Compare the sessions fairly</h1><div class="read">${notice}
    <p>There were three more evening visits across the week, even though the centre offered one fewer session. Put both totals on the same basis before interpreting them.</p>
    <details class="ai-day" id="arg-count"><summary>Calculate visits per session</summary><p>Morning sessions averaged 24 ÷ 4 = 6 visits. Evening sessions averaged 27 ÷ 3 = 9. The difference is three visits per session. Relative to the morning rate, that is 3 ÷ 6 = 50% more.</p></details>
    <h2>Steelman each side</h2>
    <p>Give each position its strongest reasonable form. An evening timetable could make good use of limited staffing if demand persists. Keeping mornings could protect access for people who work evenings. The log cannot say how many people lack an alternative.</p>
    <p>Under an unchanged-rate assumption, four evening sessions would produce 4 × 9 = 36 visits. A mixed week with two of each gives 2 × 6 + 2 × 9 = 30. These are projections. The fourth session could spread existing visits more thinly.</p>
    <h2>Revise the conclusion</h2>
    <p>For a reversible test, the committee could run a mixed schedule over comparable weeks, alternate weekdays and record both attendance and unmet requests. A supporter of all evenings could object that the mixed schedule sacrifices potential visits. A reply is that the short trial reduces uncertainty before a longer commitment. Other conclusions are defensible with reasons and stated limits.</p></div>`;
  const claims = [
    ['The morning log records 24 visits.',0,'The total is reported directly in the trial. It counts visits, not distinct people.'],
    ['Offer four evening sessions next week.',2,'This proposes a specific action. The case does not require the committee to adopt it.'],
    ['Access for people unavailable in the evening matters more than maximising total visits.',1,'The statement ranks two priorities. The attendance log cannot settle their relative importance.'],
    ['Evenings averaged nine visits per session.',0,'This is a calculation from 27 visits and three sessions.'],
    ['The fairest schedule gives priority to the greatest number of visits per staff hour.',1,'Calling a criterion fairest expresses a value judgment that needs a defence.'],
    ['Test two morning and two evening sessions before changing the timetable permanently.',2,'The sentence recommends a trial. It would need support from reasons and an evaluation plan.']
  ];
  const labels = ['Reported or calculated evidence','Value judgment','Recommended action'];
  const quiz = [
    ['What is the evening rate per session?', ['Nine visits','Twenty-seven visits','Nine distinct people'], 0, 'Divide 27 visits by three sessions. Repeat visits are possible.'],
    ['Which assumption underlies a projection of 36 visits for four evening sessions?', ['Every resident attends once','The first week had three sessions','The evening average stays at nine'], 2, 'The estimate extends the observed average to an additional session.'],
    ['Which fact most directly complicates a claim that time of day caused the difference?', ['The committee has a timetable','Exams began in the evening trial week','The sessions had equal duration'], 1, 'Exam timing changed alongside opening hours. Either factor might affect visits.'],
    ['Which question would test a concern about exclusion?', ['Who cannot attend evenings, including people missing from the log?','Which slogan sounds strongest?','Which speaker is most popular?'], 0, 'People excluded by a schedule may never appear in attendance records.'],
    ['What makes a reply responsive to an objection?', ['Restating the conclusion more loudly','Changing the subject','Addressing the challenged assumption or revising the proposal'], 2, 'A strong reply explains how the reason survives the challenge or specifies what must change.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="arg-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Map six statements</h1><div class="read">'+notice+
      '<p>Identify the main role of each statement. Does it report evidence, rank priorities or recommend a course of action?</p>'+privacy+
      '<form class="ai-form" id="arg-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="arg-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Evaluating arguments · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="arg-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a balanced argument map. Cite the Harbour log and the reading. Name your conclusion, a calculation, a value and an assumption. State a strong objection, give your reply and identify a limit.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="arg-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Compare the sessions','Map six statements','Check your reasoning','Review the argument map'];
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
    const record = ['Hephzibah Behulah University · PO102-M4 · Evaluating arguments · Independent practice only',title,
      'Harbour Study Room, fictional 2030 · 24 visits over 4 mornings, 27 over 3 evenings. Exams started in week two.',
      'Argument and Argumentation · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO102-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#arg-lab');
    if (lab) {
      const results = document.querySelector('#arg-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['arg-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Link one factual premise and one value to a proposed action. State the assumption connecting them.','statements');
      };
    }
    const form = document.querySelector('#arg-quiz');
    if (form) {
      const feedback = document.querySelector('#arg-feedback');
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
          const answer = Number(form.elements['arg-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, recalculate the rate and follow the link from evidence to recommendation and revision. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
