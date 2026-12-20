window.TRValue = (() => {
  'use strict';
  const moduleId = 'TR103-M2';
  const sources = [
    [
        "OpenStax · Business model design",
        "https://openstax.org/books/entrepreneurship/pages/11-2-designing-the-business-model"
    ],
    [
        "GOV.UK · Service performance metrics",
        "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service"
    ],
    [
        "GOV.UK · Learning about users",
        "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Value propositions</h2><p>A shop can send a message quickly. Will the rider know whether to leave home?</p>' +
    link(1,'Start the service comparison') + link(4,'Value propositions assessment') + '</section>';

  function opening() {
    return '<h1>What does a rider gain?</h1><div class="read" id="trv-open">' +
      '<p>A fictional repair shop wants to offer updates before a rider travels. Its current option is a call to the desk. A proposed alternative lets riders choose a message or a staffed call after a mechanic checks readiness.</p><h2>Write a claim someone can test</h2><p>Name the user, the task, the current alternative, the expected benefit and the condition required. A message is a feature. Knowing whether to set off is a benefit. The shop owner may value reduced desk time. A rider may care more about accuracy.</p><p>Try this wording. For riders arranging collection, an update based on a checked repair record could help them decide when to leave without chasing the desk. A staffed option remains available. Check both accuracy and usefulness before making a promise.</p><details class="ai-day"><summary>Why count timely and accurate updates together?</summary><p>In a fictional trial of twelve repairs, eleven messages arrive in time. Two of those eleven are wrong. Only nine give accurate information in time. Fast delivery alone hides the two errors.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Establish the alternative",
        "Twelve desk calls at three minutes each require 36 minutes.",
        "Compare the same number of repairs for each option."
    ],
    [
        "Count the new work",
        "Checking twelve repair records takes twelve minutes. Four follow-up calls take another twelve minutes.",
        "Do not count the outgoing updates as effortless."
    ],
    [
        "Compare the totals",
        "The new process takes 24 minutes. It saves 36 − 24 = 12 minutes under these assumptions.",
        "This is a staff-time estimate. It cannot show that a rider avoided a wasted trip or that anyone would pay."
    ],
    [
        "Check the rider benefit",
        "Of twelve updates, eleven arrive in time but only nine are both timely and accurate. Nine divided by twelve is 75%.",
        "Include the late update in the denominator. Without a comparable result for the previous service, the trial cannot establish an improvement for riders."
    ]
];
  function worked() {
    return '<h1>Whose time does the service save?</h1><div class="read" id="trv-case"><p>Compare twelve repair updates under two fictional workflows. Assume one update per repair. Each old desk call takes three minutes. Each new record check takes one minute. Every follow-up call adds three more minutes.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Try a different case</h2><label>Follow-up calls ' +
      '<select id="trv-input">' + [4,0,8,10,12].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="trv-result" aria-live="polite"></p><p>Keep the original 36 minutes fixed. When do the extra calls erase the time advantage? This model omits training, setup and correction time. Use a separate check for rider outcomes.</p></section></div>';
  }

  function calculate(value) {
    const minutes = 12 + 3 * value;
    const saved = 36 - minutes;
    return 'New workload ' + minutes + ' minutes. ' + (saved < 0 ? 'Extra time ' + (-saved) : 'Time saved ' + saved) + ' minutes.';
  }

  const practice = [
    ["Riders can select a staffed call.",["Feature","Expected benefit","Trial evidence"],0,"This is an option the service offers."],
    ["Riders could plan travel with fewer wasted trips.",["Feature","Expected benefit","Trial evidence"],1,"Planning travel is the outcome the rider cares about."],
    ["Nine of twelve updates were timely and accurate.",["Feature","Expected benefit","Trial evidence"],2,"This is a measured count from the fictional case."],
    ["A mechanic checks the record before an update.",["Feature","Expected benefit","Trial evidence"],0,"The check is part of the process."],
    ["Eleven updates arrived in time.",["Feature","Expected benefit","Trial evidence"],2,"The log measures delivery timing, with accuracy still to consider."],
    ["The owner hopes to free staff time for repairs.",["Feature","Expected benefit","Trial evidence"],1,"This describes value to the possible buyer."]
  ];
  const assessment = [
    ["Which comparison is most useful for a rider who wants to avoid wasted travel?",["Number of colours in the app","Number of messages sent","Share of trips made before the bike was ready under each option"],2,"A premature trip measures the outcome more directly than delivery volume."],
    ["What share of twelve updates is timely and correct if nine qualify?",["75%","90%","100%"],0,"Nine divided by twelve gives 0.75."],
    ["What can the shop infer from a twelve-minute workload saving?",["All riders are satisfied","The model estimates lower desk time","Customers will pay more"],1,"Time saved concerns staff. Rider outcomes and willingness to pay need separate evidence."],
    ["With 12 minutes of checks and eight calls of three minutes, how does the new total compare with 36 minutes?",["Equal time","Eight minutes saved","Twelve minutes saved"],0,"Twelve plus twenty-four equals thirty-six."],
    ["What keeps the proposal useful to someone without messaging access?",["Assume a smartphone","Remove assistance","Retain the staffed option and test whether it works"],2,"The alternative needs its own usability check."]
  ];
  const evidence = 'Write a value proposition for riders and a separate reason the owner might pay. Compare the desk alternative, cite a number with units, identify an access risk and state which claim still needs testing.';
  const extension = "Assume the original desk gave ten timely, accurate answers in twelve cases. The new workflow gives nine in twelve and saves twelve minutes in total. The owner requires at least the original quality. Should the change proceed? Identify a fairer next comparison.";
  const solution = "Ten of twelve is about 83.3%. Nine of twelve is 75%, a drop of about 8.3 percentage points. The quality condition fails despite the time saving. Compare both workflows on equivalent tasks using the same deadlines, including riders who need staffed access. A small unmatched comparison cannot establish causation.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Value propositions' : 'Feature, benefit or evidence?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'A feature describes what the service does. A benefit describes a hoped-for result for someone. Evidence here means a recorded observation in the invented trial.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Does a faster desk justify the change?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Do not recruit people or submit real records. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="trv-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="trv-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="trv-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="trv-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Compare update options','Sort the service claims','Take the value assessment','Return to the service comparison'];
    return '<div class="read">' + (i===1 ? '' : link(i-1,'Previous lesson')) +
      link(i===4 ? 1 : i+1, next[i]) + '</div>';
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
    const control = document.getElementById('trv-input');
    if (control) {
      const result = document.getElementById('trv-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('trv-study');
    if (!form) return;
    const output = document.getElementById('trv-feedback');
    const note = form.querySelector('textarea');
    const items = note ? assessment : practice;
    let attempts = 0;
    let previous = null;
    function clear() {
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Add your value proposition before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['trv-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check the audience, alternative, measurable benefit, hidden work, access route and uncertainty. Avoid promises that the figures cannot support.' :
        'Try ten follow-up calls. Revise the owner benefit if the model no longer saves time.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="trv-save">Download my record</button> <button type="button" id="trv-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#trv-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored value proposition', note.value.trim()] : [])
      ]);
      output.querySelector('#trv-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
