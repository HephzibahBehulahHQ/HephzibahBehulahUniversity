window.AIThird = (() => {
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/AI103/AI103-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Train, validation and test splits</h2><p>Keep tomorrow’s bike counts out of today’s decisions. Choose a rule before opening the final records.</p>'+link(1,'Start module 3')+link(4,'Check your split plan')+'</section>';
  const setting = '<p>Each row is one fictional morning at East Gate with no van delivery. At 08:00, use the number of available bikes to predict whether the rack will be empty at 09:00. Zero at nine means Empty. Otherwise the label is Bikes left.</p>';
  const reading = `<h1>Which mornings should you save?</h1><div class="read">${setting}
    <p>A team compares ten warning rules on the previous ten mornings and reports the highest score. Each morning contributes one row. The team may have picked a rule that suits those particular mornings by chance. How would you check whether it works next week?</p>
    <h2>Give each period one job</h2>
    <ol><li><strong>Training.</strong> Use the earliest completed mornings to learn patterns. For example, count which label occurs most often to fit a constant baseline.</li>
    <li><strong>Validation.</strong> Compare possible rules on the next mornings. Pick a scoring measure and a way to break ties before looking. The validation results help you choose, so the winner’s score may be optimistic.</li>
    <li><strong>Test.</strong> Reserve the latest mornings. Freeze your choice and check it once on these rows. Report the result even when it disappoints.</li></ol>
    <h2>Keep the order of the forecast</h2>
    <p>We want to predict future mornings from earlier ones. Shuffling dates can let a later timetable influence an earlier forecast. Distinct dates alone are insufficient. Each training outcome must already be known before you use it, and every input must have been available at prediction time.</p>
    <p>Keep duplicate records of the same morning together and remove accidental copies before scoring. If you fill a missing count with an average, calculate that average on training rows alone. Apply the same value later.</p>
    <h2>What if you peek?</h2>
    <p>Once test results influence a change, those examples have helped design the new rule. They can still teach you something. Set aside fresh later mornings to evaluate the revision.</p></div>`;

  const worked = `<h1>A forecast in three envelopes</h1><div class="read">${setting}
    <p>Use a separate envelope for each period. Compare the earlier majority label with a warning rule that predicts Empty for two or fewer bikes at eight. Pick the higher validation accuracy. If tied, keep the simpler constant baseline.</p>
    <details class="ai-day" id="split-training"><summary>Training · Days 1–5</summary><p>The 09:00 counts are 4, 0, 3, 1 and 2. Four of five mornings have bikes left. The fitted baseline predicts Bikes left every day.</p></details>
    <details class="ai-day"><summary>Validation · Days 6–8</summary><p>Read each pair as bikes at eight followed by bikes at nine. Day 6 goes from 1 to 0, day 7 from 3 to 2 and day 8 from 2 to 0. The baseline gets only day 7 right. The warning rule gets 3/3. Freeze the warning rule.</p></details>
    <p>Before opening the last envelope, write your calls for starting counts 2, 4 and 1. Which two trigger warnings?</p>
    <details class="ai-day"><summary>Test · Days 9–11</summary><p>The calls are Empty, Bikes left, Empty. Actual 09:00 counts are 1, 2 and 0. Day 9 is a false alarm. The other two calls are correct, so the frozen rule scores 2/3.</p></details>
    <h2>Explain the change</h2>
    <p>The team chose a rule using three validation mornings. Its perfect score there did not guarantee a repeat. On just three test mornings one mistake changes accuracy by a third. Report both counts with their roles instead of averaging the two scores.</p>
    <p>If you lower the cutoff because of day 9, write down why. The next comparison needs mornings beyond day 11 that have played no part in this choice.</p></div>`;

  // Separate fictional series for guided practice, [08:00 count, 09:00 count].
  const training = [[1,0],[2,1],[3,2],[4,2]];
  const validation = [[2,0],[1,0],[3,1]];
  const test = [[2,1],[1,0],[3,0],[4,2]];
  const rules = ['A · Warn at 1 or fewer','B · Warn at 2 or fewer'];
  const score = (rows,cutoff) => rows.filter(([start,end])=>(start<=cutoff)===(end===0)).length;
  const rowsText = (rows,first) => rows.map(([start,end],j)=>'Day '+(first+j)+' · '+start+' to '+end).join(' / ');
  const quiz = [
    ['Where should you calculate the average used to fill missing inputs?', ['Training rows only','All dates together','Test rows only'], 0, 'Later observations would influence the earlier preparation step.'],
    ['Why reserve the latest mornings here?', ['They guarantee more empty racks','They are always easier','They represent the future period the team wants to forecast'], 2, 'The intended use is to predict later mornings from earlier information.'],
    ['Two rules tie on validation accuracy. What should decide the tie?', ['The higher test score','A tie policy set before comparison','Whichever has more test rows'], 1, 'A preselected policy keeps the final check separate from selection.'],
    ['You revise the cutoff after seeing the test score. What should you report for the revision?', ['A new estimate on fresh later mornings when available','The previous test score as proof','The best score after many tries on the same test rows'], 0, 'Those test results informed the revision, so they cannot independently assess it.'],
    ['The test period had four mornings. One prediction changes from correct to incorrect. How much does accuracy fall?', ['1 percentage point','4 percentage points','25 percentage points'], 2, 'Each morning accounts for one quarter of the test set.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="split-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Choose before the final reveal</h1><div class="read">'+setting+
      '<p>Start a new series. Read each pair as 08:00 to 09:00. Compare two fixed warnings. A predicts Empty at one bike or fewer. B predicts Empty at two or fewer. Otherwise predict Bikes left.</p>'+
      '<h2>Training · Derive a baseline</h2><p>'+rowsText(training,1)+'.</p><p>Use the most frequent 09:00 label as a constant baseline.</p>'+
      '<h2>Validation · Choose a warning</h2><p>'+rowsText(validation,5)+'.</p><p>Pick the warning with more correct calls here. If tied, prefer A. Compare your choice with the baseline on the final four mornings.</p>'+privacy+
      '<form class="ai-form" id="split-lab">'+choices('base','Which label wins on the training mornings?',['Empty','Bikes left'])+
      choices('rule','Which warning wins on validation?',rules)+
      '<button>Check my selection</button></form><section class="ai-form" id="split-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Train, validation and test splits · Evidence check</h1><div class="read">'+setting+privacy+
      '<form class="ai-form" id="split-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a brief using the fictional East Gate readings. Name the periods, state how the rule was selected, report a test result and explain what would require new data.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="split-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Open the three envelopes','Choose a rule','Check your split reasoning','Review the three periods'];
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
    const record = ['Hephzibah Behulah University · AI103-M3 · Train, validation and test splits · Independent practice only',title,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'AI103-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#split-lab');
    if (lab) {
      const results = document.querySelector('#split-results');
      let revealed = false;
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const base = Number(lab.elements['split-base'].value);
        const rule = Number(lab.elements['split-rule'].value);
        const baseline = Number(training.filter(([,end])=>end>0).length>training.length/2);
        const a = score(validation,1), b = score(validation,2);
        const winner = Number(b>a);
        const lines = [
          'Training · '+rowsText(training,1)+'. Three of four end with bikes left. You chose '+(base?'Bikes left':'Empty')+'.',
          'Validation · '+rowsText(validation,5)+'. A scores '+a+'/3. B scores '+b+'/3. You chose '+rules[rule]+'.'
        ];
        if (base!==baseline || rule!==winner) {
          results.textContent = lines.join(' ')+(base!==baseline?' Recount the 09:00 labels.':'')+
            (rule!==winner?' Check day 5. Starting with two triggers only B.':'')+' Revise your selection to continue.';
          results.tabIndex = -1;
          results.focus();
          return;
        }
        const heading = revealed?'Practice replay · Results already seen':'Selection ready · Test still closed';
        results.replaceChildren();
        const explanation = document.createElement('p');
        explanation.textContent = heading+'. '+lines.join(' ')+' Lock the baseline and warning for this comparison.';
        results.append(explanation);
        const reveal = document.createElement('button');
        reveal.textContent = 'Reveal test scores';
        results.append(reveal);
        reveal.focus();
        reveal.onclick = () => {
          const title = revealed?'Practice replay · Results already seen':'Test · Four later mornings';
          revealed = true;
          const cutoff = winner+1;
          const outcomes = test.map(([start,end],j)=>{
            const warn = start<=cutoff;
            return 'Day '+(j+8)+' · '+start+' to '+end+'. '+(warn?'Empty':'Bikes left')+
              (warn===(end===0)?' · Correct':warn?' · False alarm':' · Missed shortage');
          });
          report(results,title,[...lines,...outcomes,
            'Warning B · '+score(test,cutoff)+'/4 correct. Baseline · '+test.filter(([,end])=>end>0).length+'/4 correct.'],
            'A tie on these four days gives little evidence about future mornings. A revised rule needs fresh later mornings. Repeating this activity, even after reloading, reuses the same data.','comparison');
        };
      };
    }
    const form = document.querySelector('#split-quiz');
    if (form) {
      const feedback = document.querySelector('#split-feedback');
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
          const answer = Number(form.elements['split-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can identify each period, reproduce the selection and test result and explain why a revision needs fresh data. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
