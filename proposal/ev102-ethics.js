window.EVEthics = (() => {
  'use strict';
  const moduleId = 'EV102-M3';
  const sources = [
    [
        "Markkula Center · A Framework for Ethical Decision Making",
        "https://www.scu.edu/ethics/ethics-resources/a-framework-for-ethical-decision-making/"
    ],
    [
        "James 2 · World English Bible Classic",
        "https://ebible.org/eng-web/JAS02.htm"
    ],
    [
        "Acts 6 · World English Bible Classic",
        "https://ebible.org/eng-web/ACT06.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV102/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Ethical frameworks</h2><p>A fictional community workshop has two places for three adults. Compare reasons for allocation before recommending a rule.</p>' +
    link(1,'Start ethical frameworks') + link(4,'Ethical frameworks assessment') + '</section>';

  function opening() {
    return '<h1>Who gets the last two places?</h1><div class="read" id="ev23-open">' +
      '<p>A fictional community workshop has two places for three adults. Compare reasons for allocation before recommending a rule.</p>' +
      [
    "The Markkula framework offers several lenses. Focus on three. Justice asks which differences matter for fair treatment. A utilitarian approach compares likely benefits and harms across affected people. Virtue ethics asks what character a choice expresses and cultivates. Each needs reasons and evidence.",
    "James 2:1–9 challenges favourable treatment of a richly dressed visitor over a poor one. Consider the relevance of status to a decision. A workshop policy is a modern application that needs its own argument.",
    "Acts 6:1–6 recounts a complaint that widows were being overlooked in daily distribution. The community responds by choosing people for responsibility. Distinguish noticing a pattern of exclusion from specifying a modern selection formula."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Can fair treatment require different support?</summary><p>A uniform online deadline may exclude someone without access. Whether that difference justifies another route depends on the purpose of the programme and the alternatives available.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Identify the constraint",
        "Ada and Ben applied online. Chi used the desk because the online form was inaccessible. All three are eligible and on time. Ben is related to a donor.",
        "Donor connections are irrelevant to the stated teaching purpose. Compare the access routes before treating timestamps as equally meaningful."
    ],
    [
        "Compare outcomes",
        "Only Ada lacks another opportunity this term. Ben and Chi can attend later sessions. All three would benefit today.",
        "Prioritising Ada might avoid the greatest lost opportunity. Verify the alternatives and consider delay costs before treating that as established."
    ],
    [
        "Test fairness",
        "Chi used an approved route that entered applications in a delayed batch. Giving the second place to the earliest online timestamp may disadvantage that route.",
        "A transparent draw among remaining equivalent claims could reduce this bias. Explain why any priority was applied first."
    ],
    [
        "Name a virtue and a procedure",
        "An organiser could disclose the donor connection and ask an independent colleague to apply the rule.",
        "Integrity calls for behaviour that others can check. Record the criteria and provide a way to challenge an error."
    ]
];
  function worked() {
    return '<h1>Test a workshop allocation rule</h1><div class="read" id="ev23-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["Which rule gives equivalent claims the same consideration?",["Justice","Consequences","Virtue"],0,"Justice concerns fair treatment."],
    ["Which arrangement reduces the total cost of delay?",["Justice","Consequences","Virtue"],1,"Consequences include losses across all applicants."],
    ["Would hiding the donor link cultivate dishonesty?",["Justice","Consequences","Virtue"],2,"Character is the main concern."],
    ["Does a late data entry unfairly penalise the desk route?",["Justice","Consequences","Virtue"],0,"The question tests procedural fairness."],
    ["Which plan avoids the most lost learning opportunities?",["Justice","Consequences","Virtue"],1,"The argument compares predicted outcomes."],
    ["What would an organiser committed to integrity disclose?",["Justice","Consequences","Virtue"],2,"Integrity is a character trait."]
  ];
  const assessment = [
    ["Which difference is irrelevant under the stated teaching purpose?",["Whether the desk is accessible","Donor relationship","Availability of another session"],1,"Family connections give no learning priority."],
    ["What does Acts 6 directly report?",["An online lottery","A modern access policy","A complaint about overlooked widows"],2,"The account concerns distribution and a community response."],
    ["Which assumption most affects priority for Ada?",["That she lacks another opportunity","That donors have relatives","That applications use names"],0,"The predicted loss depends on the absence of an alternative."],
    ["How might a uniform timestamp rule be biased?",["It requires a clock","Desk entries arrive in batches","Everyone is eligible"],1,"An administrative delay can distort the order."],
    ["What supports a fair review?",["Publish personal files","Hide exceptions","Record criteria and allow correction"],2,"A checkable process permits challenge without exposing personal records."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "Suppose Chi also has no alternative session and Ben’s next session would require costly travel. Propose a revised process using two ethical lenses. Explain how James 2 informs the reasoning and identify a fact that could reverse your choice.";
  const solution = "I would recheck whether the travel cost makes Ben’s alternative inaccessible. Justice questions the status preference and the timestamp distortion. Consequences require comparing actual lost opportunities. James 2:1–9 challenges status bias. If all three claims prove equivalent, a documented draw with an appeal route is defensible. Other weightings need explicit reasons.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Ethical frameworks' : 'Which question drives the argument?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Identify the main reason stated. A decision can receive support from several perspectives.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev23-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev23-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev23-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev23-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Examine the case','Sort the evidence','Take the module assessment','Return to the opening'];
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
    const form = document.getElementById('ev23-study');
    if (!form) return;
    const output = document.getElementById('ev23-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your case analysis before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['ev23-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check each attribution and compare your strongest objection with the model below. A different conclusion can be defensible with evidence.' :
        'Choose one claim you found difficult. Explain what evidence would change its classification.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev23-save">Download my record</button> <button type="button" id="ev23-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev23-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev23-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
