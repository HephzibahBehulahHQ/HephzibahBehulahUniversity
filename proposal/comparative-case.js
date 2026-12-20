window.ComparativeStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO201/PO201-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Comparative case evaluation</h2><p>Compare two ways a legislature can replace a government leader. Which conclusions follow from the text alone?</p>'+link(1,'Start module 4')+link(4,'Check your comparative brief')+'</section>';
  const source = 'https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html';
  const spain = 'https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229';
  const reference = '<p>Primary texts · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Germany · Basic Law, Articles 67 and 121</a>, English translation including the 22 March 2025 amendments. <a class="ee-link" href="'+spain+'" target="_blank" rel="noopener noreferrer">Spain · Constitution of 1978, Articles 113 and 114(2)</a>, consolidated Spanish text. Both links open in a new tab. The English summaries below are teaching paraphrases.</p>';
  const notice = '<section class="ai-day"><h2>Two constitutional records</h2><p><strong>Germany.</strong> Under Article 67 the Bundestag elects a successor by a majority of its members and requests dismissal of the current Chancellor. The Federal President must comply and appoint the successor. At least 48 hours must separate the motion and election. Article 121 uses the membership specified by law.</p><p><strong>Spain.</strong> Article 113 requires a motion backed at introduction by at least one tenth of the deputies and naming a candidate for head of government. Five days must pass after presentation before the vote. The Congress of Deputies must approve by an absolute majority. Under Article 114(2) the government then submits its resignation to the King. The candidate is deemed to have the chamber’s confidence and the King appoints that person.</p></section>';
  const reading = `<h1>Compare the same political decision</h1><div class="read">
    <p>A columnist argues that making legislators wait longer always produces more stable governments. Which evidence would let you test that claim?</p>
    <h2>Choose a common question</h2>
    <p>Start with a narrower question. When a legislature seeks to replace a head of government using a motion of no confidence, what must happen before the successor takes office? Compare two national procedures. Leave elections after a general vote and confidence motions initiated by a leader outside this comparison.</p>
    ${notice}${reference}
    <details class="ai-day" id="compare-scope"><summary>What makes these cases comparable?</summary><p>Both procedures connect removal with a specific replacement. Each gives a legislature a decision, requires a majority and assigns a later role to a head of state. The motions and appointment steps have different wording, so compare those stages explicitly.</p></details>
    <h2>Keep three kinds of statement separate</h2>
    <p>A rule describes what a text requires. A record of a vote shows what happened on an occasion. A causal claim explains why an outcome occurred. A longer waiting period could allow more discussion. It could also delay a decision. Those are hypotheses to examine with further evidence.</p></div>`;
  const worked = `<h1>Check a claim about waiting time</h1><div class="read">${notice}
    <p>Claim one says the Spanish provision describes a longer minimum wait. Claim two says this makes governments last longer. Test the claims separately.</p>
    <details class="ai-day" id="compare-count"><summary>Match each clock to its starting point</summary><p>Germany measures at least 48 hours between motion and election. Spain requires five days after presentation before a vote. On the face of the provisions the Spanish interval is longer. Consult applicable parliamentary timing rules before calculating an actual sitting date.</p></details>
    <h2>Design a fairer test of claim two</h2>
    <p>Define stability first. Suppose you measure days in office for every head of government whose term began in a common study period. Record the start, end and reason for leaving. Set a common observation date for terms still running and mark them as unfinished.</p>
    <p>Look up dated parliamentary records of successful and unsuccessful motions. Check whether the constitutional wording was applicable on each date. Compare alternative explanations such as coalition changes or election timing. Selecting only successful motions would miss cases where a government survived.</p>
    <p>A defensible finding is that the two rules name different waiting periods. The texts alone cannot tell us whether either rule caused longer terms.</p>${reference}</div>`;
  const claims = [
    ['At least 48 hours must separate the motion and the election of the successor.',0,'German Article 67(2) sets this interval.'],
    ['At least one tenth of deputies must propose the motion.',1,'Spanish Article 113(2) gives the sponsorship requirement.'],
    ['The longer waiting period causes governments to last longer.',2,'A causal claim needs evidence on outcomes and competing explanations.'],
    ['The government submits its resignation to the King after adoption.',1,'Spanish Article 114(2) describes this step.'],
    ['The chamber requests that the Federal President dismiss the Chancellor.',0,'German Article 67(1) describes the dismissal request.'],
    ['The number of successful motions rose last decade.',2,'This requires dated records and a defined period. Neither constitutional text counts actual motions.']
  ];
  const labels = ['German provision','Spanish provision','Additional evidence needed'];
  const quiz = [
    ['Which question compares the same stage in both countries?', ['Which country has the better government?','What delay is specified before the decisive vote?','How popular is a fictional candidate?'], 1, 'The interval before the vote is identifiable in each procedure.'],
    ['Which requirement ties a Spanish motion to a replacement?', ['It must include a candidate for head of government','It must wait 48 hours','The Federal President must dissolve the Bundestag'], 0, 'Article 113(2) requires the motion to name a candidate.'],
    ['Under German Article 67, what follows the successful election and dismissal request?', ['A second popular vote','An automatic election in Spain','The Federal President dismisses the incumbent and appoints the successor'], 2, 'The German provision requires these steps from the Federal President.'],
    ['Why would studying only successful motions distort an effectiveness comparison?', ['They have no dates','It omits cases where the government survived','Every unsuccessful motion changed the government'], 1, 'Include both outcomes to compare how often motions succeed.'],
    ['Which conclusion is supported by the two texts?', ['Both procedures link replacement to a specific candidate','Longer delays guarantee stable coalitions','Every vote occurs on the earliest permitted date'], 0, 'The rules identify how a successor is chosen. Historical performance needs separate evidence.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="compare-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Trace six statements</h1><div class="read">'+notice+
      '<p>Match each statement to the provision that explicitly supports it. If the statement concerns effects or events outside these texts, choose Additional evidence needed.</p>'+privacy+
      '<form class="ai-form" id="compare-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="compare-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Comparative case evaluation · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="compare-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a neutral brief with citations to both constitutional texts. Compare a common stage, report a similarity and a difference, then describe one limit and evidence that could test an alternative explanation.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="compare-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the timing claim','Trace six statements','Check your reasoning','Review the comparison'];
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
    const record = ['Hephzibah Behulah University · PO201-M4 · Comparative case evaluation · Independent practice only',title,
      'Germany · Basic Law Articles 67 and 121 · '+source,'Spain · Constitution Articles 113 and 114(2) · '+spain,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO201-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#compare-lab');
    if (lab) {
      const results = document.querySelector('#compare-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['compare-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 sources',lines,'To retry, change a choice and check again. For the claims that need evidence, name a dated source and a limitation.','sources');
      };
    }
    const form = document.querySelector('#compare-quiz');
    if (form) {
      const feedback = document.querySelector('#compare-feedback');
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
          const answer = Number(form.elements['compare-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace both citations, compare the same stage and distinguish a textual conclusion from a causal claim. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
