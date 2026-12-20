window.LeadershipStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO202/PO202-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Ethics of public leadership</h2><p>A panel member recognises an applicant. Which safeguards help the public check the grant decision?</p>'+link(1,'Start module 3')+link(4,'Check your ethics brief')+'</section>';
  const source = 'https://www.gov.uk/government/publications/the-7-principles-of-public-life/the-7-principles-of-public-life--2';
  const reference = '<p>Primary source · UK Committee on Standards in Public Life, <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">The Seven Principles of Public Life, GOV.UK, published 31 May 1995, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. The classroom procedure below is invented.</p>';
  const notice = '<section class="ai-day"><h2>Fictional Bay Arts Fund · 2030</h2><p>Under fund policy, a reviewer with a close family connection to an applicant must declare it and withdraw from that round. A reserve reviewer takes over. The panel uses published criteria worth 60 points for community reach and 40 for feasibility. The highest combined score receives one award.</p><p>The public summary must show the decision, reasons and how conflicts were handled. Personal contact details and private family information remain in the restricted file.</p></section>';
  const reading = `<h1>What should a public leader explain?</h1><div class="read">
    <p>A reviewer’s sibling directs an arts group that applies for a grant. The reviewer believes they can judge fairly. Why might the panel still need to act?</p>
    <h2>Identify the risk before judging conduct</h2>
    <p>A private relationship can compete with a public responsibility. Recognising that risk gives the panel a reason to protect the decision process. The relationship alone cannot prove that the reviewer manipulated a score.</p>
    <p>The UK principles are selflessness, integrity, objectivity, accountability, openness, honesty and leadership. Apply them as questions. Was a relevant interest disclosed and addressed? Did reviewers use evidence against the same criteria? Can someone scrutinise the reasons? Did leaders challenge a departure from the rules?</p>
    ${reference}
    <details class="ai-day" id="ethics-scope"><summary>Does disclosure alone settle a conflict?</summary><p>Disclosure makes an interest known. Resolution concerns how the decision is protected. The Bay policy requires a replacement for this round. Other settings need their own applicable rules.</p></details>
    <p>Openness and care for personal information can coexist. A public account can explain a decision and its safeguards without naming a relative or publishing a personal phone number.</p></div>`;
  const worked = `<h1>Follow the award from disclosure to review</h1><div class="read">${notice}
    <p>A reviewer discloses the family connection before scoring. The chair records the withdrawal and seats a reserve. Following review, Studio A receives 52 for reach and 31 for feasibility. Studio B receives 48 and 37.</p>
    <details class="ai-day" id="ethics-count"><summary>Check the award against the published rule</summary><p>A scores 52 + 31 = 83. B scores 48 + 37 = 85. B wins by two points. The component scores already include the stated weights. Multiplying by 60% and 40% again would change the rule.</p></details>
    <h2>Write the public explanation</h2>
    <p>“A reviewer declared a relevant connection and took no part in this round. A reserve replaced them. Studio B’s six-point advantage on feasibility outweighed Studio A’s four-point lead on reach.” This fictional summary gives a reason without disclosing private family details.</p>
    <p>A critic could ask whether feasibility scores were justified. The arithmetic alone cannot answer. An independent reviewer should compare the published descriptors with the recorded evidence and reasons for each score. A different result after a check would need a documented explanation.</p></div>`;
  const claims = [
    ['A reviewer recognises that a sibling directs an applicant.',0,'A relationship creates a risk worth addressing. It does not show that a score was manipulated.'],
    ['The chair appoints the reserve before any scores are recorded.',1,'The replacement protects the scoring process under the fictional policy.'],
    ['The published summary explains the two-point margin.',2,'The summary lets the public examine the basis for the award.'],
    ['The reviewer declares the connection and withdraws from the round.',1,'This implements the fund’s response to the conflict.'],
    ['The panel notices a proposed reviewer has a personal financial stake in one application.',0,'The stake creates a risk. Check the rules that address this kind of interest.'],
    ['An independent reviewer checks the final score sheets against recorded reasons.',2,'This examines whether the completed decision can be justified.']
  ];
  const labels = ['Identify a risk','Apply a safeguard before scoring','Explain or review the outcome'];
  const quiz = [
    ['What does the family connection establish on its own?', ['Proof that the panel cheated','A conflict risk requiring attention','A right to an award'], 1, 'A relationship may affect impartiality or public confidence. A misconduct finding would need more evidence.'],
    ['How does the Bay policy address this connection?', ['Declaration, withdrawal and a reserve reviewer','A private promise to stay fair','Automatic rejection of the application'], 0, 'The applicant remains eligible. The connected reviewer steps away.'],
    ['Studio A scores 52 and 31. B scores 48 and 37. Which result follows?', ['A wins by four','The totals tie','B wins by two'], 2, 'The scores are 83 and 85. Add the weighted components once.'],
    ['What belongs in the public account under the case policy?', ['A private family address','The reasons and how the panel handled the conflict','Only the winning name'], 1, 'The policy requires reasons and safeguards while keeping personal contact details restricted.'],
    ['What could test whether the feasibility marks were justified?', ['Compare scoring reasons with the published descriptors and evidence','Count reactions to the announcement','Assume that correct addition proves fairness'], 0, 'Correct totals establish arithmetic. A review of evidence is needed to evaluate judgment.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="ethics-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Sort six actions</h1><div class="read">'+notice+
      '<p>Identify the main role of each event. Look at what happens and when. Distinguish noticing a risk, managing it before scoring and checking the award afterwards.</p>'+privacy+
      '<form class="ai-form" id="ethics-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="ethics-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Ethics of public leadership · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="ethics-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Draft a public explanation using fictional labels only. Cite one UK principle and the Bay policy, show the scores, respond to a fairness concern and identify what further evidence a reviewer needs.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="ethics-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the grant decision','Sort six actions','Check your reasoning','Review public ethics'];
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
    const record = ['Hephzibah Behulah University · PO202-M3 · Ethics of public leadership · Independent practice only',title,
      'Fictional Bay Arts Fund, 2030 · 60 points reach and 40 feasibility · declared conflicts require withdrawal and replacement.',
      'UK Committee on Standards in Public Life · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO202-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#ethics-lab');
    if (lab) {
      const results = document.querySelector('#ethics-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['ethics-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 actions',lines,'To retry, change a choice and check again. Identify one record that could verify each safeguard.','actions');
      };
    }
    const form = document.querySelector('#ethics-quiz');
    if (form) {
      const feedback = document.querySelector('#ethics-feedback');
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
          const answer = Number(form.elements['ethics-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, verify the margin and distinguish a risk from evidence of misconduct. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
