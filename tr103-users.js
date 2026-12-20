window.TRUsers = (() => {
  'use strict';
  const moduleId = 'TR103-M1';
  const sources = [
    [
        "GOV.UK · Learning about users",
        "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs"
    ],
    [
        "GOV.UK · In-depth interviews",
        "https://www.gov.uk/service-manual/user-research/using-in-depth-interviews"
    ],
    [
        "GOV.UK · Analysing a research session",
        "https://www.gov.uk/service-manual/user-research/analyse-a-research-session"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Problems and users</h2><p>A repair shop logged six calls about collection times. How many repairs prompted them, and what are people trying to do?</p>' +
    link(1,'Start the repair desk') + link(4,'Problems and users assessment') + '</section>';

  function opening() {
    return '<h1>Six calls at the repair desk</h1><div class="read" id="tru-open">' +
      '<p>At a fictional bicycle shop, the owner wants an app. Before designing anything, study the task. A rider wants to know whether a repair is ready before travelling. Desk staff need an accurate status to answer the rider. The owner might pay for a service that helps both.</p><h2>Tuesday log</h2><p>Ten repairs were due for collection. The desk recorded one repair code per status call, in order. A, A, B, C, C, D. Two invented comments accompany the log.</p><ul><li>Rider A said the journey would take two buses.</li><li>Staff reported that mechanics sometimes updated the board after answering calls.</li></ul><p>Separate the recorded behaviour, what someone reported and your explanation. Delayed updates might explain repeat calls. A change of travel plans could also do it.</p><details class="ai-day"><summary>How many repairs prompted calls?</summary><p>Six calls refer to four repairs. A and C occur twice. The log does not identify unique callers, motives or the experience of people who never called.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Count the work",
        "A, A, B, C, C, D makes six calls. Staff answered six times.",
        "Use call count to describe workload."
    ],
    [
        "Count affected repair records",
        "A, B, C and D are four distinct codes among ten due. Four divided by ten is 40%.",
        "Use distinct repair codes to describe the share of due repairs generating calls. There are two extra calls beyond one per code."
    ],
    [
        "Check the silent group",
        "Six records had no logged call. Their experience is unknown.",
        "Silence alone cannot establish satisfaction. People unable to call are missing from the comments."
    ],
    [
        "Rewrite the request",
        "A rider arranging collection needs a reliable readiness update before making the trip. The travel comment gives one reason to care.",
        "Ask what happened the last time the rider planned a collection. Avoid assuming that a phone app is wanted. An accurate board or a staffed call could also help."
    ]
];
  function worked() {
    return '<h1>Count cases before choosing a solution</h1><div class="read" id="tru-case"><p>Assume the log captures all Tuesday status calls about the ten due repairs. Set the unit of analysis before calculating a rate.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Try a different case</h2><label>Distinct repairs with calls, out of six calls ' +
      '<select id="tru-input">' + [4,1,3,6].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="tru-result" aria-live="polite"></p><p>Keep the total at six calls across ten due repairs. Only four distinct repairs match Tuesday. The other settings are imagined logs. What changes if every call concerns a different repair?</p></section></div>';
  }

  function calculate(value) {
    return value + ' of 10 repairs (' + value * 10 + '%) prompted calls. ' + (6 - value) + ' calls beyond the first per repair.';
  }

  const practice = [
    ["Code C appears twice.",["Recorded pattern","Reported experience","Untested explanation"],0,"Both occurrences are visible in the log."],
    ["People called again because they were impatient.",["Recorded pattern","Reported experience","Untested explanation"],2,"Repeated calls cannot establish motive."],
    ["A said the trip required two buses.",["Recorded pattern","Reported experience","Untested explanation"],1,"The travel detail comes from an invented comment."],
    ["Four distinct codes appear.",["Recorded pattern","Reported experience","Untested explanation"],0,"A, B, C and D each count once."],
    ["Everyone without a call had a good experience.",["Recorded pattern","Reported experience","Untested explanation"],2,"The log contains no satisfaction measure."],
    ["Staff described delays updating the board.",["Recorded pattern","Reported experience","Untested explanation"],1,"This is what the staff reported. Timing was not measured."]
  ];
  const assessment = [
    ["Another day has eight due repairs and calls about P, P, Q, R. What share generated calls?",["50%","37.5%","25%"],1,"Three distinct repairs divided by eight gives 37.5%."],
    ["Which goal leaves room for different designs?",["Know when to collect before travelling","Install the proposed app","Sell a subscription"],0,"Readiness helps plan travel through several possible channels."],
    ["Which question best tests an explanation without suggesting an answer?",["Would our brilliant app help?","Was the mechanic too slow?","What happened when you last arranged collection?"],2,"Neutral wording lets a different explanation emerge."],
    ["Who might fund the update service in this case?",["Always the bus driver","The shop owner","Every caller automatically"],1,"The owner is a possible buyer. No purchase has been observed."],
    ["What limits the Tuesday result?",["One day at one shop may differ from other days","A code proves a unique rider","Six calls prove app demand"],0,"Compare other days and missing experiences before generalising."]
  ];
  const evidence = 'Write a problem statement from the fictional log. Name the user, task and constraint. Give a count with its denominator. Separate one possible cause from a report, ask a neutral question and name a missing voice.';
  const extension = "Suppose exactly two additional calls were omitted. Each concerned one of the ten due repairs. Give lower and upper bounds on the share of repairs that prompted a call. State why the revised call count cannot settle the share.";
  const solution = "Both omitted calls could refer to existing codes, keeping four of ten, or 40%. Two new codes would raise coverage to six of ten, or 60%. Eight calls establish workload. Without their codes the exact share remains unknown.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Problems and users' : 'Record, report or explanation?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'The six recorded codes were A, A, B, C, C, D. A mentioned two buses. Staff mentioned delayed updates. Classify each statement by its source.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>How sensitive is the result to missing records?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Do not recruit people or submit real records. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="tru-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="tru-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="tru-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="tru-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Audit the repair log','Classify the evidence','Take the users assessment','Return to the repair desk'];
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
    const control = document.getElementById('tru-input');
    if (control) {
      const result = document.getElementById('tru-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('tru-study');
    if (!form) return;
    const output = document.getElementById('tru-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your problem statement before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['tru-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check user, task, context, evidence, alternative cause and missing perspective. Remove any requirement for a particular product.' :
        'Replace one assumption with a neutral question about an earlier collection.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="tru-save">Download my record</button> <button type="button" id="tru-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#tru-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored problem statement', note.value.trim()] : [])
      ]);
      output.querySelector('#tru-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
