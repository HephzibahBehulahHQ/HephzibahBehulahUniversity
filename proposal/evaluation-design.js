window.EvaluationDesignStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO203/PO203-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Evaluation design</h2><p>A pilot office improves by 15 percentage points. How much improvement might have happened anyway?</p>'+link(1,'Start module 2')+link(4,'Check your evaluation design')+'</section>';
  const source = 'https://www.gov.uk/government/publications/the-magenta-book/magenta-book-annex-a-analytical-methods-for-use-within-an-evaluation-html';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK HM Treasury, Magenta Book Annex A, section A2.7 on difference-in-difference, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. The two offices and all rates are fictional.</p>';
  const scenario = '<section class="ai-day"><h2>Harbour offices · Fictional 2030 pilot</h2><p>East introduces a new application checklist in May. West keeps the previous process. Each office records 100 complete applications in April and another 100 in June. The outcome is the percentage decided within ten working days. Follow-up is complete for both cohorts.</p><ul><li>East · April 60% · June 75%</li><li>West · April 55% · June 60%</li></ul></section>';
  const reading = `<h1>What would have happened without the pilot?</h1><div class="read">
    <p>A manager attributes every improvement after launch to a new checklist. A colleague points out that the seasonal rush also ended. Both stories could fit a before-and-after chart.</p>
    <h2>Specify the missing comparison</h2>
    <p>The counterfactual is the result the pilot office would have experienced in the same period without the change. We cannot observe both versions of that office at once. An evaluation design explains how another observation can help estimate the missing result.</p>
    <p>In a two-group difference-in-differences comparison, calculate the change in each office. Subtract the comparison office’s change from the pilot office’s change. Use percentage points when subtracting rates.</p>
    <details class="ai-day" id="design-scope"><summary>Must both offices start at the same level?</summary><p>No. The key assumption is that, without the pilot, their outcomes would have changed by the same amount on the chosen scale. This is the parallel trends assumption. Similar earlier movements can support its plausibility but cannot prove it.</p></details>
    <p>Check whether staff moved between offices, the checklist reached the comparison site, measurement changed or the case mix shifted differently. A single pre-pilot observation cannot show a trend. Choose the comparison and outcome before examining later results.</p>${reference}</div>`;
  const worked = `<h1>Subtract the shared change</h1><div class="read">${scenario}
    <p>East improved by 75 − 60 = 15 percentage points. West improved by 60 − 55 = 5 points. What does West’s change imply for East under parallel trends?</p>
    <details class="ai-day" id="design-total"><summary>Reconstruct East without the checklist</summary><p>Add West’s 5-point change to East’s April level of 60%. The estimated June counterfactual is 65%. East recorded 75%, a difference of 10 percentage points. Cross-check by subtracting changes, 15 − 5 = 10.</p></details>
    <h2>Try to disprove your own explanation</h2>
    <p>Suppose East also hired experienced staff in May and West did not. The comparison could capture both changes. Request staffing records and earlier monthly results. Check whether the eligibility definition changed, including whether the checklist changed which applications counted as complete.</p>
    <p>These are separate monthly cohorts, not repeated observations of the same applications. A comparison of two offices and two months cannot establish the uncertainty around the estimate or exclude local shocks. Report the 10-point estimate with its assumptions and avoid promising the same result elsewhere.</p>${reference}</div>`;
  const quiz = [
    ['What is the counterfactual of interest?', ['East’s actual June rate','West’s April rate','East’s June rate had it continued without the pilot'], 2, 'The question concerns the same office and period under a different arrangement.'],
    ['Which calculation gives the change in West?', ['60 − 55 = 5 points','75 − 60 = 15 points','60 − 60 = 0 points'], 0, 'Use the comparison office’s own June and April rates.'],
    ['What is the estimated difference in changes using the original rates?', ['15 percentage points','10 percentage points','5 percentage points'], 1, 'Subtract West’s five-point change from East’s fifteen-point change.'],
    ['What does parallel trends require here?', ['Equal starting rates','Equal application identifiers','Equal changes in the absence of the checklist'], 2, 'Different baseline levels are compatible with equal untreated changes.'],
    ['Which event most directly threatens the comparison?', ['A separate staffing increase only in East at launch','Both offices using the same measurement window','Both cohorts completing follow-up'], 0, 'An East-only change can contribute to the observed difference.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="design-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Change the comparison trend</h1><div class="read">'+scenario+
      '<p>Replace West’s June rate only. Keep both April rates and East’s June rate fixed. Predict the sign of East’s change minus West’s change. Use each comparison as a separate hypothetical case.</p>'+privacy+
      '<form class="ai-form" id="design-lab">'+choices('west','Revised June rate at West',['60%','70%','75%'])+
      choices('result','Expected sign',['Positive','Zero','Negative'])+
      '<button>Check the estimate</button></form><section class="ai-form" id="design-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Evaluation design · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="design-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an evaluation memo. Cite the case and Annex A. Define the counterfactual, show your calculation, state the identifying assumption, describe a credible threat and propose a diagnostic check.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="design-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Subtract the shared change','Change the comparison','Check your reasoning','Review evaluation design'];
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
    const record = ['Hephzibah Behulah University · PO203-M2 · Evaluation design · Independent practice only',title,
      'Fictional Harbour, 2030 · East 60% to 75%, West initially 55% to 60% · 100 applications per office per month.',
      'HM Treasury · Magenta Book Annex A2.7 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO203-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#design-lab');
    if (lab) {
      const results = document.querySelector('#design-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const june = [60,70,75][Number(lab.elements['design-west'].value)];
        const choice = Number(lab.elements['design-result'].value);
        const west = june-55, estimate = (75-60)-west;
        const expected = estimate>0?0:estimate===0?1:2;
        const signs = ['Positive','Zero','Negative'];
        const lines = [
          'Your prediction · '+signs[choice]+'. '+(choice===expected?'Correct.':'Review both changes before subtracting.'),
          'West · '+june+'% in June. Change · '+west+' percentage points.',
          'Estimated East counterfactual · '+(60+west)+'%.',
          'Difference in changes · 15 − '+west+' = '+estimate+' percentage points.'
        ];
        report(results,signs[expected]+' estimate',lines,'A negative estimate can coexist with improvement at East. Explain why the comparison changes the interpretation and which assumptions still need scrutiny.','estimate');
      };
    }
    const form = document.querySelector('#design-quiz');
    if (form) {
      const feedback = document.querySelector('#design-feedback');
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
          const answer = Number(form.elements['design-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can reproduce both changes, trace the counterfactual and assess the threat and proposed diagnostic. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
