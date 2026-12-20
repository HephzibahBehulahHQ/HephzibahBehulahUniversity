window.PublicServicesStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO101/PO101-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Public services</h2><p>Two routes share one town budget. Can an overall bus service figure hide a gap between neighbourhoods?</p>'+link(1,'Start module 3')+link(4,'Check your service comparison')+'</section>';
  const source = 'https://sdgs.un.org/goals/goal11';
  const reference = '<p>International context · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">United Nations Goal 11, target 11.2 and indicator 11.2.1, opens in a new tab</a>. The target concerns transport access by 2030. The official indicator concerns people with convenient access. This exercise measures completed trips instead.</p>';
  const scenario = '<section class="ai-day"><h2>Larkport service log · Fictional April 2030</h2><p>One Monday, East completed 18 of 20 scheduled bus trips. West completed 6 of 10. Every scheduled trip either ran the full route or was cancelled. There were no extra trips. Both operators used the same reporting rule.</p></section>';
  const reading = `<h1>Did the bus service deliver?</h1><div class="read">
    <p>A timetable promises a bus at 18:00. The driver completes the route, but the vehicle reaches the stop after a worker’s shift begins. The operator counts a completed trip. The worker misses a shift. Which record answers the council’s question?</p>
    <h2>Map responsibility</h2>
    <p>A public service meets a collective need under arrangements for public responsibility. In fictional Larkport the council funds two routes and sets the timetable. Operators run buses and log cancellations. A council review team checks the logs against the timetable. Residents can challenge missing entries with a route, stop and time.</p>
    <h2>Separate resources, delivery and outcomes</h2>
    <ul><li>An input is a resource such as a driver hour.</li><li>An output is something delivered such as a completed trip.</li><li>An outcome is a change for residents such as reaching work on time.</li></ul>
    <p>For each route divide completed trips by scheduled trips and multiply by 100. Use the same time period and definition. A route with no scheduled trips has no completion rate for that period. Record that absence separately.</p>
    <details class="ai-day" id="service-scope"><summary>Could every scheduled bus run while some residents still lack access?</summary><p>Yes. The last departure may be too early or the nearest stop too far away. Ask about timetables, fares, step-free access and the journeys people need.</p></details>
    ${reference}</div>`;
  const worked = `<h1>What hides behind 80%?</h1><div class="read">${scenario}
    <p>East completed 18 ÷ 20 = 90%. West completed 6 ÷ 10 = 60%. Subtracting these rates gives a gap of 30 percentage points.</p>
    <details class="ai-day" id="service-total"><summary>Would averaging 90% and 60% give the town’s share of completed trips?</summary><p>The simple average is 75%. That gives each route equal weight. To count each scheduled trip equally, add 18 + 6 = 24 completed trips and 20 + 10 = 30 scheduled trips. The town completed 24 ÷ 30 = 80%.</p></details>
    <h2>Ask what each source can prove</h2>
    <p>The timetable shows planned departures. The log shows completed trips. Neither records who boarded or reached work. A traveller survey can add that perspective, but a survey only on board would miss people who could not travel.</p>
    <p>One Monday cannot establish a lasting pattern. Ask for comparable weekdays and check whether both operators logged disruptions consistently. An unusual incident could explain the gap. These counts alone cannot determine its cause.</p>${reference}</div>`;
  const quiz = [
    ['What does a completed trip measure?', ['A service output','How many residents can reach work','A driver’s hourly cost'], 0, 'The log records a journey delivered. It does not track individual travel outcomes.'],
    ['Why does the town report 80% for Monday?', ['Each route receives equal weight','Only East counts','24 of 30 scheduled trips ran'], 2, 'The town rate uses all scheduled trips as the denominator.'],
    ['What is the gap between 90% and 60%?', ['30 trips','30 percentage points','3 percentage points'], 1, 'Subtract the two percentages to express the difference in percentage points.'],
    ['A new route has no scheduled trips on Sunday. What should the report say?', ['No scheduled trips, rate undefined','100% completed','0% completed'], 0, 'Division by zero is undefined. Retain the absence of scheduled service as a separate fact.'],
    ['What would help assess whether residents can reach evening classes?', ['Only Monday’s town total','A list of vehicle colours','Stop locations, class times and evidence from riders and people unable to travel'], 2, 'Travel opportunities depend on where and when service is usable. Seek evidence beyond people already on board.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="service-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Restore two trips</h1><div class="read">'+scenario+
      '<p>Replay Monday with two reserve crews. Each crew can restore exactly one cancelled trip on either route at equal cost. Nothing else changes. Keep the original schedule of 30. Choose an allocation and predict the town rate to one decimal place.</p>'+privacy+
      '<form class="ai-form" id="service-lab">'+choices('east','How many of the two restored trips go to East?',['0 East · 2 West','1 East · 1 West','2 East · 0 West'])+
      choices('rate','How many scheduled trips will run across town?',['80.0%','86.7%','90.0%'])+
      '<button>Compare the routes</button></form><section class="ai-form" id="service-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Public services · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="service-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a council brief. Cite the fictional log and UN target 11.2. Show how you calculated a rate, compare two allocations, name a limitation and request one further source.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="service-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the town total','Restore two trips','Check your reasoning','Revisit service delivery'];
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
    const record = ['Hephzibah Behulah University · PO101-M3 · Public services · Independent practice only',title,
      'Fictional Larkport, April 2030 · East 18 of 20, West 6 of 10 · UN target 11.2 and indicator 11.2.1 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO101-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#service-lab');
    if (lab) {
      const results = document.querySelector('#service-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const east = Number(lab.elements['service-east'].value);
        const choice = Number(lab.elements['service-rate'].value);
        const predicted = ['80.0%','86.7%','90.0%'][choice];
        const e = 18+east, w = 6+(2-east);
        const eastRate = e*5, westRate = w*10;
        const lines = [
          'Your prediction · '+predicted+'. '+(choice===1?'Correct.':'Review. Add two completed trips while keeping 30 scheduled.'),
          'East · '+e+'/20 = '+eastRate+'%. West · '+w+'/10 = '+westRate+'%.',
          'Gap · '+(eastRate-westRate)+' percentage points. Before the change it was 30.',
          'Town · '+(e+w)+'/30 = '+((e+w)*100/30).toFixed(1)+'% rounded. Each allocation adds two trips.',
          'Only the prediction is checked. Compare another allocation. A smaller gap in completion rates cannot establish who benefits most without rider and access evidence.'
        ];
        report(results,east+' East · '+(2-east)+' West restored',lines,'Which record would you ask the operators for before recommending a timetable change?','routes');
      };
    }
    const form = document.querySelector('#service-quiz');
    if (form) {
      const feedback = document.querySelector('#service-feedback');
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
          const answer = Number(form.elements['service-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace both sources, reproduce the rates and distinguish delivered trips from residents’ access. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
