window.NeedsStudy = (() => {
  'use strict';
  const moduleId = 'EV104-M2';
  const sources = [
    [
        "Community Tool Box · Planning a needs assessment",
        "https://ctb.ku.edu/en/table-of-contents/assessment/assessing-community-needs-and-resources/develop-a-plan/main"
    ],
    [
        "Community Tool Box · Community assets",
        "https://ctb.ku.edu/en/table-of-contents/assessment/assessing-community-needs-and-resources/identify-community-assets/main"
    ],
    [
        "GOV.UK Service Manual · Learning about users and their needs",
        "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV104/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Service needs assessment</h2>' +
    '<p>A study hall has four quiet seats and a box of suggestions. Is buying more chairs the right first move?</p>' +
    link(1,'Start the needs study') + link(4,'Needs assessment') + '</section>';

  const arrivals = [
    ['All eight readers arrive together. Four seats are free.',4,'Eight requests minus four free seats leaves four waiting.'],
    ['Four readers finish and leave before the next four arrive. Four seats are available.',0,'Each group finds four free seats. The same eight readers create no queue.'],
    ['This time two of the first four are still reading when the next four arrive. The room still has four seats.',2,'Two seats are free. Four new requests minus two free seats leaves two waiting.'],
    ['Now assume a supervisor approves six seats. All eight readers arrive together.',2,'Eight requests minus six free seats leaves two waiting. This matches the previous queue for a different reason.']
  ];
  const trial = 'A separate trial moves a rehearsal to create six quiet places. Five readers arrive together. Two people lose rehearsal access. What would you recommend?';
  const actions = ['Keep the change because one quiet seat is spare.', 'Restore the previous layout and compare other times with the supervisor.', 'Count the spare reading seat as a rehearsal place.'];
  const carry = 'Seven readers arrive together. Six quiet seats are free and nobody is waiting. How many wait? What would you check about rehearsal access at the same time? Write a recommendation and name one assumption you would test.';
  function arrivalLab() {
    return '<section class="ai-form"><h2>One rush or two waves?</h2>'+
      '<p>Suppose eight adults each request one quiet seat. These are invented arrival patterns. The cards record priorities only. Predict how many people are waiting immediately after the last arrival in each case. Count seats free just before the last group arrives. Nobody was already waiting.</p>'+
      '<form class="ai-form" id="evn-arrivals" autocomplete="off">'+arrivals.map(([label],i)=>
        '<label>'+(i+1)+'. '+label+' Waiting <select name="wave'+i+'" required><option value="">Choose</option>'+
        Array.from({length:9},(_,j)=>'<option>'+j+'</option>').join('')+'</select></label>').join('')+
      '<fieldset><legend>'+trial+'</legend>'+actions.map((a,i)=>'<label><input required name="action" type="radio" value="'+i+'"> '+a+'</label>').join('')+'</fieldset>'+
      '<p>Use fictional figures only. This practice carries no credit. Download your comparison before editing or leaving. Reopen the private file in a text editor.</p>'+
      '<button>Check my predictions</button></form><section id="evn-arrival-review" aria-live="polite"></section></section>';
  }
  function opening() {
    return '<h1>What is missing from the study hall?</h1><div class="read" id="evn-open">' +
      '<p>In this fictional case a community centre runs one evening study hour for adults. A volunteer wants to buy chairs. Use the listening skill from Module 1 to ask what visitors want to do and what gets in the way.</p>' +
      '<h2>Open the evidence box</h2><ul><li>Attendance sheet. Twenty adults visited on Tuesday. Each could return one optional card choosing their main priority.</li>' +
      '<li>Reply count. Twelve returned a card. Eight chose a quiet place to read, three chose help finding materials and one chose longer hours.</li>' +
      '<li>Room inventory. Four quiet seats are available. The supervisor could approve two more quiet places by moving a noisy activity to another room. No change has been approved.</li></ul>' +
      '<p>Write the need in a way that leaves room for several solutions. A visitor needs to read without interruptions. A chair in a noisy corner may leave the problem untouched.</p>' +
      '<details class="ai-day"><summary>Does two thirds describe everyone?</summary><p>8 of 12 respondents chose quiet reading. That is two thirds of the replies. Eight of the twenty visitors did not reply. Their priorities remain unknown. People who could not attend are missing altogether.</p></details>' +
      '<h2>Trace the method</h2><ol><li>' + source(0) + '<p>Name the decision, the evidence you need and whose views are missing.</p></li>' +
      '<li>' + source(1) + '<p>List space, people and time already available. Separate an approved resource from a possibility.</p></li>' +
      '<li>' + source(2) + '<p>Describe the task people want to complete before choosing equipment.</p></li></ol>' +
      '<p>The records and figures are invented for this exercise. Work from these totals only. Do not recruit people or collect personal details.</p>'+arrivalLab()+'</div>';
  }

  const cases = [
    ['Count replies', 'The priorities add to 8 + 3 + 1 = 12. Twelve of twenty visitors replied, or 60%.', 'Report both the response rate and the priority count. An unanswered card says nothing about a preference.'],
    ['Estimate a gap', 'Suppose all eight who chose quiet want a separate seat at the same time and nobody else asks. Four seats would leave 8 − 4 = 4 requests unmet.', 'That is a planning estimate. Nobody counted actual refusals. A different arrival pattern could change the result.'],
    ['Test a change', 'With approval, two extra places would bring quiet capacity to six seats. At the same assumed demand, 8 − 6 = 2 requests would remain unmet.', 'Check whether moving the noisy activity would displace anyone. Keep a second option open, such as a later quiet period.'],
    ['Decide what to measure', 'Imagine a supervised trial with six quiet places. Five requests arrive together and one place is unused. At the same time, two people lose access to the other activity.', 'Counting empty seats alone hides that cost. Compare unmet requests for both activities at the same point in each session. Revise the plan before extending it.']
  ];
  function worked() {
    return '<h1>Can the room solve the problem?</h1><div class="read" id="evn-case">' +
      '<p>Use Tuesday’s fictional records. Predict the shortfall before opening each card. Keep a column for observations and another for estimates.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Decision.</strong> ' + why + '</p></details>').join('') +
      '<h2>A proposal to revise</h2><p>Eight of twelve Tuesday replies prioritised quiet reading. With supervisor approval, test the two extra places for one hour. Compare the numbers waiting for each activity at the same time before and during the trial. If the move displaces the other group, restore the original layout and consider a different time.</p>' +
      '<p>What is missing? The cards came from visitors. A future supervisor could offer an accessible, optional way for people unable to attend to comment. For this class, simply name the gap.</p></div>';
  }

  const categories = ['Recorded fact','Conditional estimate','Unsupported claim'];
  const practice = [
    ['Eight simultaneous requests for four quiet places would leave four waiting.', categories, 1, 'Subtract capacity from assumed demand. This is a scenario.'],
    ['The room inventory lists four quiet places.', categories, 0, 'Capacity tells us how many places exist. It says nothing about how many people used them.'],
    ['Every visitor who skipped the card wanted help finding books.', categories, 2, 'The eight missing preferences are unknown.'],
    ['If six quiet places were approved and eight requested together, two requests would be unmet.', categories, 1, 'Eight minus six gives two under the stated conditions.'],
    ['Buying chairs will remove all interruptions.', categories, 2, 'The records do not establish the cause of the noise or the effect of extra furniture.'],
    ['Three cards prioritised help finding materials.', categories, 0, 'The reply count records three such choices.']
  ];
  const assessment = [
    ['What fraction of returned cards prioritised quiet?', ['8 of 20', '12 of 20', '8 of 12'], 2, 'Use the twelve returned cards as the denominator for a question about replies.'],
    ['Seven readers arrive together. All six approved seats are free and nobody is waiting. How many wait?', ['None', 'One', 'Three'], 1, 'Seven requests minus six free seats leaves one waiting. If a reader were still using one seat, only five would be free and two would wait.'],
    ['Why limit the finding to respondents?', ['Respondents may differ from people who skipped the card', 'The supervisor knows every preference', 'Eight missing replies mean eight objections'], 0, 'Respondents may differ from other visitors. People unable to attend are also absent.'],
    ['Which plan tests the proposal fairly?', ['Count new chairs only', 'Ask only visitors already seated', 'Compare unmet requests for both activities at matching times'], 2, 'Checking both groups helps reveal whether the change moved the problem.'],
    ['A trial displaces the other activity. What next?', ['Continue because the quiet seats are popular', 'Review the harm with the supervisor and try a different timetable on paper', 'Publish individual complaints'], 1, 'A reversible change allows revision. Keep people’s information private.']
  ];
  const transfer = 'Compare two fictional Tuesdays at 18:00. On each evening five new readers and five different people seeking rehearsal space arrive. Nobody is already waiting. Each arrival needs one place in the chosen activity. These are separate records from the priority cards.';
  const before = 'Before the change, two of four reading seats are occupied. All five rehearsal places are free.';
  const during = 'In a supervised trial, three of six reading seats are occupied. Only three rehearsal places are available and all three are free.';
  const task = 'For each evening, work out how many new requests each activity cannot meet immediately. Would you keep the trial layout? Test your reasoning again if only two reading seats were occupied during the trial. Explain one limit of the comparison.';
  const example = [
    'Before the change, four reading seats minus two in use leaves two free. Three of the five new readers wait. All five rehearsal requests are met.',
    'During the trial, six reading seats minus three in use leaves three free. Two readers wait. Two rehearsal requests also go unmet. One fewer reader waits while two more people lack rehearsal access.',
    'If only two reading seats were occupied during the trial, four would be free. One reader would wait and two rehearsal requests would still go unmet. That makes three unmet requests in total, the same count as before. The people affected and the activities they need have changed.',
    'One defensible decision is to restore the previous layout and ask the supervisor to test a different timetable on paper. Compare both activities over more sessions. Matching the clock time does not hold occupancy constant or establish what caused the difference.'
  ];
  const comparison = '<fieldset id="evn-comparison"><legend>Who gains a place and who loses one?</legend><p>'+transfer+'</p><p>'+before+'</p><p>'+during+'</p><p>'+task+'</p><p>Include your reasoning in the unscored plan. Check your figures against a worked comparison after submitting.</p></fieldset>';
  const evidence = 'Draft a supervised service proposal using only the fictional hall records. Cite one count with its denominator, an available asset and a missing voice. Estimate a gap under a stated assumption. Name a trial, measure and reason to revise.';
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Service needs assessment' : 'What do the hall records support?';
    const prompt = test ? 'Base each decision on the fictional study hall. No fieldwork or contact with real participants is needed.' :
      'Sort six claims about the hall. A recorded fact is on a card or inventory. A conditional estimate follows by arithmetic under stated assumptions. An unsupported claim needs more information.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      '<p>Only choices are scored. This exercise carries no credit. Use the fictional exercise only. Keep real people, incidents and personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="evn-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="evn-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? comparison + '<label>' + evidence + '<textarea name="evn-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="evn-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Check the room plan','Sort the service claims','Take the needs assessment','Return to the study hall'];
    return '<div class="read">' + (i===1 ? '' : link(i-1,'Previous lesson')) +
      link(i===4 ? 1 : i+1, next[i]) + (i===4 ? '<div role="navigation" aria-label="Resume the needs study"><p>Save your answers before leaving. If you came directly from Lesson 1, continue the worked case here.</p>' + link(2,'Return to Lesson 2 · Check the room plan') + '</div>' : '') + '</div>';
  }
  function save(name, lines) {
    const a = document.createElement('a');
    a.download = moduleId + '-' + name + '.txt';
    const url = URL.createObjectURL(new Blob([lines.join('\n\n')], {type:'text/plain;charset=utf-8'}));
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function mount() {
    const exercise=document.getElementById('evn-arrivals');
    if (exercise) {
      const review=document.getElementById('evn-arrival-review');
      let attempt=0;
      exercise.oninput=()=>review.replaceChildren();
      exercise.onsubmit=event=>{
        event.preventDefault();
        if (!exercise.reportValidity()) return;
        const lines=arrivals.map(([label,answer,why],i)=>{
          const guess=Number(exercise.elements['wave'+i].value);
          return label+' Your prediction · '+guess+'. '+(guess===answer?'Correct. ':'Review. ')+why;
        });
        const choice=Number(exercise.elements.action.value);
        lines.push(trial+' You chose “'+actions[choice]+'” '+(choice===1?'Supported. ':'Review. ')+
          'No reader waits, but two people lose rehearsal access. A reading seat cannot replace rehearsal space. Restore the layout and compare unmet requests for both groups at matching times before trying a different schedule.');
        lines.push('The cards cannot tell us which arrival pattern occurred. Write down the assumption you would check. Which two cases have the same queue but different capacity? Change an answer to try again.');
        const title='Arrival comparison · Attempt '+(++attempt);
        review.innerHTML='<h3 tabindex="-1"></h3><ol></ol>'+
          '<h3>Try a new arrival pattern</h3><p>'+carry+'</p>'+
          '<p>Download the comparison and this question before leaving. Keep your recommendation in your own notes. In Lesson 4, check question 2 and include your recommendation in the service proposal. Your answers do not carry over automatically.</p>'+
          '<button type="button">Download my comparison</button>'+
          '<div role="navigation" aria-label="Continue the needs study">'+link(2,'Continue to Lesson 2 · Worked case')+
          link(4,'Jump to Lesson 4 · Needs assessment')+'</div>';
        const heading=review.querySelector('h3');
        heading.textContent=title;
        for(const line of lines){
          const item=document.createElement('li');
          item.textContent=line;
          review.querySelector('ol').append(item);
        }
        review.querySelector('button').onclick=()=>save('arrivals',[
          'Hephzibah Behulah University · EV104-M2-L1 · Fictional estimates · No credit',title,
          'Eight readers each request one seat. Count the queue immediately after the final arrival.',...lines, 'EV104-M2-L4 · Question 2 and service proposal', carry
        ]);
        heading.focus();
      };
      return;
    }
    const form = document.getElementById('evn-study');
    if (!form) return;
    const output = document.getElementById('evn-feedback');
    const note = form.querySelector('textarea');
    const items = note ? assessment : practice;
    function clear() {
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Add your service proposal before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['evn-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your note is unscored. Check your proposal for a count and denominator, asset, assumption, missing voice, supervised test, measure and revision.' :
        'Choose one unsupported claim and rewrite it using a named record and a clear limit.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="evn-save">Download my record</button> <button type="button" id="evn-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      if (note) {
        const panel = document.createElement('details');
        panel.className = 'ai-day';
        panel.id = 'evn-worked-access';
        const title = document.createElement('summary');
        title.textContent = 'Compare both activities at 18:00';
        panel.append(title);
        for (const step of example) {
          const p = document.createElement('p');
          p.textContent = step;
          panel.append(p);
        }
        output.insertBefore(panel, output.querySelector('#evn-save'));
      }
      output.querySelector('#evn-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', ...records, rubric,
        ...(note ? [evidence, transfer, before, during, task, 'Unscored service proposal', note.value.trim(), 'Worked comparison', ...example] : [])
      ]);
      output.querySelector('#evn-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
