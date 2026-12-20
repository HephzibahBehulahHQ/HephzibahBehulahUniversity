window.AIIntro = (() => {
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/AI103/AI103-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Problem framing</h2><p>What does “running out of bikes” mean? Turn a campus transport decision into a question you can test.</p>'+link(1,'Start module 1')+link(4,'Check your problem statement')+'</section>';
  const setting = '<p>At 08:00 a campus dispatcher decides whether to send a van with extra bikes to East Gate. Students arrive for a 09:00 class. Use fictional mornings with no van delivery. Count only bikes available to borrow.</p>';
  const reading = `<h1>Problem framing · What will you predict?</h1>
    <div class="read"><p>“Use AI to improve transport.” Before writing code, ask who will act, what they can change and when they must decide. A rider wants a bike now. A dispatcher needs time to move bikes. They need different answers.</p>
    ${setting}
    <h2>Give each row a meaning</h2>
    <p>One row represents one morning at East Gate. At 08:00, ask “Will there be zero bikes here at 09:00?” That gives an hour of warning. The time between making a prediction and the event you care about is the forecast horizon.</p>
    <p>The <strong>target</strong> is the outcome you want to predict. The recorded answer for a particular morning is its <strong>label</strong>. Here the label is Yes for zero bikes and No for one or more. Choosing between two labels is called binary classification. Predicting the number of bikes instead would be a counting problem.</p>
    <h2>What can the dispatcher know?</h2>
    <p>The count already displayed at 08:00 can be an input. Record the 09:00 count later to check the prediction. Giving the system that later reading at 08:00 would give away the answer.</p>
    <h2>When would a prediction help?</h2>
    <p>A missed empty station may leave riders waiting. A false alarm can waste a van trip. Compare your forecasts with a simple rule such as always predicting bikes will remain. Count both kinds of mistake on fresh mornings before deciding whether a more complex approach is useful.</p>
    <p>Here “empty by nine” means empty at any time from 08:00 through 09:00. “Empty at nine” asks only about 09:00. If the last bike leaves at 08:25 and another returns at 08:55, which question gets a Yes? Two snapshots could miss an empty period between checks.</p></div>`;

  const worked = `<h1>One morning, two different answers</h1><div class="read">${setting}
    <h2>Follow the bikes</h2><p>At 08:00 the station has three bikes. Two riders leave at 08:10 and a third leaves at 08:25. A bike returns at 08:55. These are all the movements before 09:00.</p>
    <p>Write down the two counts before opening the checks.</p>
    <details class="ai-day" id="frame-early"><summary>08:30 · How many remain?</summary><p>3 − 2 − 1 = 0. Someone arriving now would find the rack empty.</p></details>
    <details class="ai-day"><summary>09:00 · Was the station empty then?</summary><p>0 + 1 = 1. The answer at nine is No. The return changes the final count, even though the station was empty earlier.</p></details>
    <h2>Specify how you will measure success</h2>
    <p>If we care only about 09:00 arrivals, label this morning No. If we care about either of two checks at 08:30 and 09:00, label it Yes. An always-No forecast succeeds on the first question and misses the shortage on the second.</p>
    <p>Two checks can miss a shortage between them. To measure any empty period, record the starting count and every movement with its time. A missing reading is unknown. Never silently turn it into zero.</p>
    <h2>A problem statement you can test</h2>
    <p>For each East Gate morning without a delivery, use information available at 08:00 to predict whether the 09:00 count will be zero. Compare missed shortages and false alarms against always predicting No on later mornings.</p>
    <p>That test measures forecasting. If the van delivers bikes, the 09:00 count may change. A full rack after delivery cannot tell us what would have happened without the van.</p></div>`;

  // [08:00 input, 08:30 reading, 09:00 reading] on separate mornings.
  const mornings = [[3,0,1],[4,2,0],[1,0,0],[2,1,2]];
  const targets = ['Empty at 09:00','Empty at either check (08:30 or 09:00)'];
  const options = ['No','Yes'];
  const quiz = [
    ['What does one row represent?', ['One bike','One morning at East Gate','One van driver'], 1, 'The dispatcher makes one decision per morning for this station.'],
    ['Which input can the dispatcher use at 08:00?', ['The count already visible at 08:00','The number of returns by 09:00','The 08:30 reading'], 0, 'Only the first count is available when the van decision is made.'],
    ['The counts are zero at 08:30 and two at 09:00. What is the label for empty at 09:00?', ['Yes','Unknown','No'], 2, 'The target specifies the final check. Two bikes remain then.'],
    ['The 09:00 sensor reading is missing. How should you label empty at 09:00?', ['Yes','Unknown until verified','No'], 1, 'A failed sensor provides no evidence of the number of bikes.'],
    ['An alert led to a delivery. Three bikes remain at 09:00. What can we conclude?', ['Three remain after the delivery','The alert was definitely wrong','The station would have been empty without help'], 0, 'We observed only the morning with a delivery. The count without it is unknown.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="frame-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Label four mornings</h1><div class="read">'+setting+
      '<p>Build labels from past observations. Choose one question, then mark Yes or No for each day. Repeat with the other question. These are label checks, not predictions made at eight.</p>'+privacy+
      '<form class="ai-form" id="frame-lab">'+choices('target','Which question are you answering?',targets)+
      mornings.map(([start,early,end],j)=>choices('day'+j,'Day '+(j+1)+' · 08:00 = '+start+' · 08:30 = '+early+' · 09:00 = '+end,options)).join('')+
      '<button>Check labels</button></form><section class="ai-form" id="frame-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Problem framing · Evidence check</h1><div class="read">'+setting+privacy+
      '<form class="ai-form" id="frame-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a brief for the dispatcher. Cite the fictional East Gate readings, name the decision time and target, give a result from one morning and explain one limitation.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="frame-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Follow one morning','Label four mornings','Check your framing','Review problem framing'];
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
    const record = ['Hephzibah Behulah University · AI103-M1 · Problem framing · Independent practice only',title,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'AI103-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#frame-lab');
    if (lab) {
      const results = document.querySelector('#frame-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const target = Number(lab.elements['frame-target'].value);
        let score = 0;
        const lines = mornings.map(([start,early,end],j)=>{
          const answer = Number(lab.elements['frame-day'+j].value);
          const expected = Number(end===0 || (target===1 && early===0));
          const ok = answer===expected;
          if (ok) score++;
          return 'Day '+(j+1)+' · 08:00 = '+start+', 08:30 = '+early+', 09:00 = '+end+'. You chose '+options[answer]+'. '+
            (ok?'Correct. ':'Review. ')+options[expected]+' because '+(target===0?'the final count is '+end:expected?'at least one check is zero':'both checks are above zero')+'.';
        });
        report(results,score+'/4 labels · '+targets[target],lines,'Only day 1 changes when you switch questions. The rack refills before nine. Try the other question and revise your labels.','labels');
      };
    }
    const form = document.querySelector('#frame-quiz');
    if (form) {
      const feedback = document.querySelector('#frame-feedback');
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
          const answer = Number(form.elements['frame-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can identify the source, time and target, reproduce your example and explain what the readings miss. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
