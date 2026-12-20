window.LegitimacyStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO102/PO102-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Authority and legitimacy</h2><p>A board sets a new closing time. Does following the rule mean people accept the board’s authority?</p>'+link(1,'Start module 2')+link(4,'Check your legitimacy argument')+'</section>';
  const source = 'https://www.un.org/en/about-us/universal-declaration-of-human-rights';
  const analysis = 'https://plato.stanford.edu/entries/legitimacy/';
  const reference = '<p>Sources · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UN Universal Declaration of Human Rights, Article 21(3), 1948</a> and <a class="ee-link" href="'+analysis+'" target="_blank" rel="noopener noreferrer">Stanford Encyclopedia of Philosophy, Political Legitimacy, section 1, 2023 revision</a>. Both open in a new tab. The first is a statement of principle. The second explains a conceptual distinction.</p>';
  const notice = '<section class="ai-day"><h2>Fictional Harbour Hall board · 2030</h2><p>The charter permits the board to set closing hours after seven days of public notice. Assume that all notice requirements were met. The board moves closing time from 21:00 to 20:00 to reduce staffing costs.</p><p>All 40 visitors leave by 20:00 on opening night. Of those visitors, 20 volunteer to answer a question about whether the board has a rightful role in setting hours. Twelve agree and eight disagree. Nobody is asked which closing time they prefer.</p></section>';
  const reading = `<h1>Did they agree or just leave?</h1><div class="read">
    <p>At 20:00 the lights go off and everyone walks out. One observer calls this unanimous support. Another says people just needed to catch the last bus. Neither observer has asked anyone why they left.</p>
    <h2>Three questions about one decision</h2>
    <ul><li><strong>Formal authority.</strong> What power does the governing document give this body? Check the scope and conditions of its mandate.</li>
    <li><strong>Descriptive legitimacy.</strong> Do people believe the body has the right to decide? Look for evidence about beliefs. A person can recognise the board’s role and dislike its decision.</li>
    <li><strong>Normative legitimacy.</strong> What reasons justify the exercise of power? State and defend a standard, such as accountable decision making or equal consideration of affected people.</li></ul>
    <p>Article 21(3) connects government authority with the people’s will expressed through genuine recurring elections. This is a principle about government. Using it to argue for a voice in a hall decision requires a further argument about why the analogy fits.</p>
    ${reference}
    <details class="ai-day" id="legit-scope"><summary>Can someone follow a rule they reject?</summary><p>Yes. A person may comply because they expect enforcement, wish to avoid conflict or agree with the rule. The observed action does not distinguish those explanations.</p></details></div>`;
  const worked = `<h1>Read the charter, the count and the reasons</h1><div class="read">${notice}
    <p>The change concerns closing hours, which the charter assigns to the board. The case supplies the notice condition. This supports a conclusion about the board’s formal power under the fictional charter.</p>
    <details class="ai-day" id="legit-count"><summary>Did 60% of all visitors recognise the board’s role?</summary><p>Twelve of 20 respondents agreed, so 60% of respondents did. The other 20 visitors did not answer. If none of those 20 agreed, 12 of 40 would agree. If all agreed, 32 of 40 would agree. That leaves a range from 30% to 80% among visitors.</p></details>
    <p>The question measured acceptance of the board’s role. It did not ask whether the earlier closing time was popular. People unable to attend at all are absent from this sample.</p>
    <h2>Build an argument someone could challenge</h2>
    <p>One defence is that a board following a public charter should have discretion to keep a shared hall affordable. A critic could answer that a notice period gives evening users little influence. Both arguments need evidence. Ask for the staffing budget, likely savings and the effect on groups who use the final hour.</p>
    <p>Test your own standard. Would you reach the same conclusion if the savings were tiny or if an alternative shift kept the hall open? Explain what would change your mind.</p></div>`;
  const claims = [
    ['Does the charter let the board set closing times?',0,'A mandate question asks what the written rules authorise.'],
    ['Is giving advance notice enough to justify the decision?',2,'Enough requires a standard for judging a fair process.'],
    ['Do evening users believe the board has a right to set hours?',1,'The answer needs evidence about people’s beliefs.'],
    ['Did the board satisfy the charter’s notice requirement?',0,'The question checks compliance with an explicit condition.'],
    ['Would affected residents recognise this board as a rightful decision maker?',1,'Ask residents about the board’s right to decide, separately from their preferred hours.'],
    ['Should cost savings outweigh reduced evening access?',2,'Weighing the competing interests calls for a defended value judgment.']
  ];
  const labels = ['Formal authority','Descriptive legitimacy','Normative justification'];
  const quiz = [
    ['Which finding follows from the case?', ['All visitors liked the new hours','The decision concerned a power assigned by the charter','Only respondents had permission to enter'], 1, 'The charter covers closing times and the notice requirement was met by assumption.'],
    ['What fraction of respondents recognised the board’s role?', ['12 of 20','12 of 40','40 of 40'], 0, 'Use the 20 respondents as the denominator for this claim.'],
    ['How many of the 40 visitors could agree if all nonrespondents agreed?', ['12','20','32'], 2, 'Add the 20 missing answers to the 12 known agreements. Eight explicitly disagreed.'],
    ['Which evidence would directly address support for the new closing time?', ['The charter alone','A separate question about preferred hours','The number who left on time'], 1, 'A preference question measures a different belief from the question about rightful authority.'],
    ['What would strengthen a normative argument?', ['Explain whose interests matter and respond to a serious objection','Assume that compliance proves consent','Ignore evidence that challenges your conclusion'], 0, 'Make the value judgment explicit so another reader can test it against reasons and evidence.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="legit-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Classify six questions</h1><div class="read">'+notice+
      '<p>Classify the main issue in each question. Is it about a written mandate, beliefs about rightful authority or a justification that needs a value judgment?</p>'+privacy+
      '<form class="ai-form" id="legit-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="legit-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Authority and legitimacy · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="legit-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Defend or challenge the board’s decision. Cite the charter, the visitor figures and a reading. Explain your standard, the limits of the survey, a serious objection and your reply.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="legit-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Read the visitor responses','Classify six questions','Check your reasoning','Review three questions'];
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
    const record = ['Hephzibah Behulah University · PO102-M2 · Authority and legitimacy · Independent practice only',title,
      'Harbour Hall, fictional 2030 · 40 visitors · 12 agree, 8 disagree, 20 missing answers',
      'UN · Article 21(3) · '+source,'Political Legitimacy · Section 1 · '+analysis,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO102-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#legit-lab');
    if (lab) {
      const results = document.querySelector('#legit-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['legit-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 questions',lines,'To retry, change a choice and check again. For each question, identify a source or a reason that would help answer it.','questions');
      };
    }
    const form = document.querySelector('#legit-quiz');
    if (form) {
      const feedback = document.querySelector('#legit-feedback');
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
          const answer = Number(form.elements['legit-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, check the survey denominator and explain the objection and your reply. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
