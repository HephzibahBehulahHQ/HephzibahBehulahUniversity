window.PolicyProblemStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO103/PO103-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Problem definition</h2><p>A service team asks for another desk. Can its records establish what is going wrong?</p>'+link(1,'Start module 1')+link(4,'Check your problem statement')+'</section>';
  const source = 'https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK HM Treasury, The Green Book (2026), chapter 4, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. Harbour is fictional. Its service target is a classroom assumption.</p>';
  const scenario = '<section class="ai-day"><h2>Harbour permit office · Fictional April 2030</h2><p>The office aims to decide at least 80% of complete applications within ten working days of receipt. Count each application once, including unresolved cases. Review the April intake after every case has had ten working days to reach a decision.</p><p>Of 100 complete applications received in April, 74 have confirmed timely decisions, 16 are confirmed late and 10 lack enough date information to classify. The intake count is verified independently.</p></section>';
  const reading = `<h1>Is another desk the answer?</h1><div class="read">
    <p>A manager wants a new service desk because callers complain about slow permits. An analyst asks which part of the process is slow. An unanswered phone, a missing document and an overdue decision describe different problems.</p>
    <h2>State the problem before choosing a response</h2>
    <ol><li>Name the affected population, service, place and period. Clarify who is absent from the data.</li>
    <li>Define a measurable outcome. Say when the clock starts, when it stops and which records form the denominator.</li>
    <li>Identify a comparison. A target tells you the standard. A forecast under existing arrangements estimates what would happen without a change.</li>
    <li>Describe the consequence and explain why public action may be warranted. Test more than one explanation.</li></ol>
    <p>The Green Book distinguishes the rationale for intervention, objectives, business as usual and the mechanism expected to produce a change. A present-day observation alone cannot supply a future baseline.</p>
    <details class="ai-day" id="policy-scope"><summary>What is wrong with “Our problem is too few desks”?</summary><p>It assumes staffing or counter capacity caused the delay. Compare queue times, verification backlogs and missing timestamps first. A new counter may have little effect if most of the delay comes after intake.</p></details>
    <p>Try a narrower question. What share of complete April applications received a decision within ten working days, and how certain is our answer?</p>${reference}</div>`;
  const worked = `<h1>Can the office claim success?</h1><div class="read">${scenario}
    <p>An analyst drops the ten incomplete records and reports 74 ÷ 90, about 82.2%. This describes cases with known timing. The target covers all 100 complete applications.</p>
    <details class="ai-day" id="policy-total"><summary>Calculate the smallest and largest possible shares</summary><p>If all ten unknown cases were late, the share is 74/100 = 74%. If all were timely, it is 84/100 = 84%. These are logical bounds. They assign no probabilities to the missing cases.</p></details>
    <h2>Find the decision boundary</h2>
    <p>At least 80 timely cases are needed. Subtract the 74 already confirmed. Six of the ten unknown cases would need to be timely to reach the target. Five would leave the office at 79%. Recovering six timely records would establish success even before the remaining four are classified.</p>
    <h2>Draft a bounded finding</h2>
    <p>“At least 16 complete April applications missed the standard. Missing dates leave the overall timely share between 74% and 84%, so the target result remains uncertain.”</p>
    <p>Check whether a software outage affected one submission channel. Compare missingness by channel and reconcile timestamps with receipt logs. If only difficult cases lack dates, the 82.2% figure may overstate performance. The log also excludes people who never completed an application.</p>
    <p>Before adding a desk, compare expected future demand and staffing under existing arrangements with an alternative process. A change in waiting time could also reflect a different mix of applications.</p>${reference}</div>`;
  const quiz = [
    ['Which statement defines a measurable problem?', ['A new office is necessary','Somebody should improve service','At least 16 of 100 complete April cases missed the ten-day standard'], 2, 'The statement specifies a group, period, count and standard without presuming a cause.'],
    ['Which denominator matches the April target?', ['All 100 complete applications','Only the 90 with known dates','Only cases decided on time'], 0, 'Missing timing data do not remove a complete application from the target group.'],
    ['How many of the ten unknown cases must be timely to meet 80%?', ['Five','Six','Ten'], 1, 'The target needs 80 of 100. Seventy-four are already confirmed.'],
    ['Why could the observed 74/90 be misleading?', ['Every missing record must be late','The office has 90 employees','Missing records could disproportionately involve slow cases'], 2, 'Selective missingness can make the known cases unrepresentative.'],
    ['What belongs in a business-as-usual forecast?', ['Expected demand and capacity if current arrangements continue','A guarantee that April repeats exactly','Only the preferred solution'], 0, 'Use evidence about expected future conditions under the existing arrangements.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="policy-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Recover the missing dates</h1><div class="read">'+scenario+
      '<p>Each scenario starts again from the original April records. Pick one verified discovery. Compare the lower and upper bounds with 80% before choosing a conclusion.</p>'+privacy+
      '<form class="ai-form" id="policy-lab">'+choices('found','Which missing cases were classified?',['Four late','Five late','Six timely'])+
      choices('result','What follows about the target?',['Definitely met','Definitely missed','Still uncertain'])+
      '<button>Check the evidence</button></form><section class="ai-form" id="policy-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Problem definition · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="policy-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a problem statement. Cite the April log and guidance, give the bounds and denominator, identify a possible cause and competing explanation, and say which evidence would distinguish them.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="policy-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the April records','Recover missing dates','Check your reasoning','Review problem definition'];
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
    const record = ['Hephzibah Behulah University · PO103-M1 · Problem definition · Independent practice only',title,
      'Fictional Harbour office, April 2030 · 74 timely, 16 late, 10 unknown · target at least 80% within ten working days.',
      'HM Treasury · The Green Book 2026 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO103-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#policy-lab');
    if (lab) {
      const results = document.querySelector('#policy-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const [timely,late] = [[0,4],[0,5],[6,0]][Number(lab.elements['policy-found'].value)];
        const prediction = Number(lab.elements['policy-result'].value);
        const unknown = 10-timely-late;
        const low = 74+timely, high = low+unknown;
        const expected = low>=80?0:high<80?1:2;
        const answers = ['Definitely met','Definitely missed','Still uncertain'];
        const lines = [
          'Your prediction · '+answers[prediction]+'. '+(prediction===expected?'Correct.':'Review both endpoints. Exactly 80% meets the target.'),
          'Recovered · '+timely+' timely and '+late+' late. Still unknown · '+unknown+'.',
          'Possible timely share · '+low+'% to '+high+'% of 100 complete applications.',
          ['The minimum already reaches 80%.','Even the maximum falls below 80%.','The minimum is below 80% and the maximum reaches it.'][expected]
        ];
        report(results,answers[expected],lines,'Try another discovery. Can one verified late case change the conclusion when the upper bound is exactly 80%?','bounds');
      };
    }
    const form = document.querySelector('#policy-quiz');
    if (form) {
      const feedback = document.querySelector('#policy-feedback');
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
          const answer = Number(form.elements['policy-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can reproduce the bounds, trace both sources and identify how to test the competing explanations. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
