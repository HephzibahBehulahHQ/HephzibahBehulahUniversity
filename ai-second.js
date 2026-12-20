window.AISecond = (() => {
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/AI103/AI103-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Features and baselines</h2><p>Can a morning bike count improve on a guess that never changes?</p>'+link(1,'Start module 2')+link(4,'Check your baseline reasoning')+'</section>';
  const setting = '<p>At East Gate, predict at 08:00 whether zero bikes will be available at 09:00. Each row represents one fictional morning without a van delivery. Count bikes ready to borrow.</p>';
  const reading = `<h1>Which clues can you use?</h1><div class="read">${setting}
    <p>A dispatcher has three columns in a spreadsheet. The first records how many bikes are ready at eight. The second counts departures from eight to nine. The third gives the rack count at nine. Which would you take to the eight o’clock meeting?</p>
    <h2>Check availability before usefulness</h2>
    <p>A feature is an input used to make a prediction. Only the first count is visible at the meeting. The departure total needs another hour. The last column determines the answer, called the label. Zero at nine means Empty. One or more means Bikes left.</p>
    <p>Check when the system receives a reading. A sensor can measure at 07:55 and upload at 08:10. Its value would still be missing at eight. Record a missing value as unknown. Zero means someone actually counted an empty rack.</p>
    <h2>Turn a count into a warning</h2>
    <p>Ask whether the 08:00 count is two or fewer. That gives a new feature with two possible values, Yes or No. The count 2 becomes Yes and 3 becomes No. This simplifies the rule, but you lose the distinction between an empty rack and two available bikes.</p>
    <h2>Give the rule something to beat</h2>
    <p>A baseline is a simple reference prediction. Suppose six of eight earlier mornings ended with bikes left. The most common outcome was Bikes left. Use it as the prediction every morning, regardless of the count. Freeze that choice before opening later records.</p>
    <p>Would you trust a high score if the baseline never warned of a shortage? Take that question to the next four mornings.</p></div>`;

  const worked = `<h1>What did the morning count add?</h1><div class="read">${setting}
    <p>Use two fixed predictions on the same four later mornings. The earlier records had six Bikes left and two Empty, so the baseline always predicts Bikes left. The count rule predicts Empty for two or fewer bikes at 08:00 and Bikes left otherwise.</p>
    <h2>Predict before opening each row</h2>
    <details class="ai-day" id="feature-boundary"><summary>Monday · 2 bikes at eight</summary><p>Zero at nine. Exactly two triggers a warning. The count rule catches the shortage and the baseline misses it.</p></details>
    <details class="ai-day"><summary>Tuesday · 5 bikes at eight</summary><p>Three at nine. Both predict Bikes left and both are right.</p></details>
    <details class="ai-day"><summary>Wednesday · 1 bike at eight</summary><p>Two at nine. The warning is a false alarm. Returns can raise the count. The baseline is right.</p></details>
    <details class="ai-day"><summary>Thursday · 4 bikes at eight</summary><p>Zero at nine. Both miss the shortage. A busy hour can empty a well-stocked rack.</p></details>
    <h2>Same score, different consequences</h2>
    <p>Accuracy is the number correct divided by the number checked. Monday and Tuesday give the rule 2/4, or 50%. Tuesday and Wednesday give the baseline 2/4 too.</p>
    <p>The rule trades one missed shortage for one false alarm. Suppose a missed shortage costs three waiting-time points and a false alarm costs one point. Correct predictions cost zero. The rule costs 3 + 1 = 4 points. The baseline costs 2 × 3 = 6. Lower is better here.</p>
    <p>Those weights are assumptions. If a false alarm costs four points instead, the rule costs seven and the baseline still costs six. Ask the dispatcher what matters before recommending either approach.</p></div>`;

  // New fictional mornings, [available at 08:00, available at 09:00].
  const days = [[4,1],[2,0],[1,0],[5,4],[2,1],[3,2]];
  const outcome = empty => empty ? 'Empty' : 'Bikes left';
  const quiz = [
    ['Which feature is usable at eight?', ['Departures from eight to nine','A count uploaded at 08:10','The count on the dashboard at 08:00'], 2, 'The value must reach the dispatcher by the decision time.'],
    ['Six of eight earlier mornings had bikes left. What does a majority baseline predict on a new day?', ['Bikes left','Empty','Six bikes'], 0, 'Choose the more frequent earlier label. Six is the number of mornings with that label.'],
    ['A warning triggers at two bikes or fewer. Two are ready at eight and one at nine. What happened?', ['A missed shortage','A false alarm','A correct warning'], 1, 'Two triggers the warning, but one bike remains.'],
    ['What do you lose by keeping only the flag for two or fewer bikes?', ['The ability to detect a count above two','The date of the next delivery','The difference between zero bikes and two'], 2, 'Both zero and two map to Yes, so you cannot recover the original count.'],
    ['Two rules each get five mornings right out of six. What should you compare next?', ['Which name sounds better','The types of mistakes and their consequences','Whether both can claim perfect accuracy'], 1, 'A missed shortage and a false alarm can have different costs.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="feature-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test a warning rule</h1><div class="read">'+setting+
      '<p>On six new mornings, compare an always-Bikes-left baseline with a rule that predicts Empty at or below your cutoff. Choose a cutoff and forecast each day using that rule. A missed shortage costs three points and a false alarm costs one. Lower cost is better.</p>'+
      '<p>After the reveal, change the cutoff and update your calls. Changing a rule after seeing results is exploration. Save new mornings for a final test.</p>'+privacy+
      '<form class="ai-form" id="feature-lab">'+choices('cutoff','Warn at or below which count?',['1 bike','2 bikes','3 bikes'])+
      days.map(([count],j)=>choices('day'+j,'Day '+(j+1)+' · '+count+' at 08:00',['Bikes left','Empty'])).join('')+
      '<button>Reveal the nine o’clock counts</button></form><section class="ai-form" id="feature-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Features and baselines · Evidence check</h1><div class="read">'+setting+privacy+
      '<form class="ai-form" id="feature-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a brief using the fictional East Gate readings. Name an available feature, define the baseline, compare one result and state a limitation.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="feature-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Compare four mornings','Test a warning rule','Check your reasoning','Review features and baselines'];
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
    const record = ['Hephzibah Behulah University · AI103-M2 · Features and baselines · Independent practice only',title,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'AI103-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function summary(name, calls) {
    let misses = 0, alarms = 0;
    days.forEach(([,end],j)=>{
      if (end===0 && !calls[j]) misses++;
      if (end>0 && calls[j]) alarms++;
    });
    return name+' · '+(days.length-misses-alarms)+'/'+days.length+' correct · Misses '+misses+
      ' · False alarms '+alarms+' · Cost '+(3*misses+alarms);
  }

  function mount() {
    const lab = document.querySelector('#feature-lab');
    if (lab) {
      const results = document.querySelector('#feature-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const cutoff = 1+Number(lab.elements['feature-cutoff'].value);
        const mine = days.map((_,j)=>lab.elements['feature-day'+j].value==='1');
        const rule = days.map(([count])=>count<=cutoff);
        const lines = days.map(([count,end],j)=>{
          const actual = end===0;
          return 'Day '+(j+1)+' · 08:00 = '+count+', 09:00 = '+end+'. You predicted '+outcome(mine[j])+'. '+
            (mine[j]===actual?'Correct. ':mine[j]?'False alarm. ':'Missed shortage. ')+
            (mine[j]===rule[j]?'You followed the rule.':'Check your cutoff. The rule predicts '+outcome(rule[j])+'.');
        });
        lines.push(summary('Your calls',mine),summary('Rule at '+cutoff,rule),summary('Baseline · always Bikes left',days.map(()=>false)));
        report(results,'Six mornings · Warn at '+cutoff+' or fewer',lines,
          'Each miss costs three points and each false alarm one. Compare cutoffs 1 and 2. They tie on accuracy. Which makes the cheaper mistake under these assumptions?','practice');
      };
    }
    const form = document.querySelector('#feature-quiz');
    if (form) {
      const feedback = document.querySelector('#feature-feedback');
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
          const answer = Number(form.elements['feature-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can identify the source and feature, reproduce the baseline comparison and explain one limitation. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
