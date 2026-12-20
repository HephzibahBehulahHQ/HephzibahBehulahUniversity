window.EVDisagreement = (() => {
  'use strict';
  const moduleId = 'EV102-M4';
  const sources = [
    [
        "Romans 14 · World English Bible Classic",
        "https://ebible.org/eng-web/ROM14.htm"
    ],
    [
        "1 Corinthians 8 · World English Bible Classic",
        "https://ebible.org/eng-web/1CO08.htm"
    ],
    [
        "Acts 15 · World English Bible Classic",
        "https://ebible.org/eng-web/ACT15.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV102/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Reasoned disagreement</h2><p>A fictional student society must choose between one shared menu and labelled alternatives. Write a recommendation that someone on either side would recognise as fair.</p>' +
    link(1,'Start reasoned disagreement') + link(4,'Reasoned disagreement assessment') + '</section>';

  function opening() {
    return '<h1>Can one table hold two convictions?</h1><div class="read" id="ev24-open">' +
      '<p>A fictional student society must choose between one shared menu and labelled alternatives. Write a recommendation that someone on either side would recognise as fair.</p>' +
      [
    "Romans 14:1–6 addresses differences over eating and days. Verses 13–21 ask readers to consider obstacles, peace and mutual benefit. Watch for both the warning against judgement and the responsibility to consider another person.",
    "In 1 Corinthians 8:1–13 the issue concerns food offered to idols. Knowledge, love, example and conscience interact. An action understood as permitted by one person may pressure another. Compare the mechanism of influence with the modern case before applying it.",
    "Acts 15:1–6 reports a dispute over circumcision. Verses 22–29 describe a written decision and messengers. The letter includes instructions about food. Its context differs from a campus committee, so distinguish the decision process from the content of its rules."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>What would count as a fair objection?</summary><p>A fair objection targets a reason the other side actually relies on. Before replying, explain why an informed person might regard that reason as important.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "One shared menu",
        "One group proposes a simple menu everyone can freely share. A single option could reduce pressure to explain individual choices.",
        "The argument depends on a genuinely acceptable common option. It fails if some members are effectively excluded."
    ],
    [
        "Labelled alternatives",
        "Another group wants participants to choose privately among clearly labelled dishes. This may leave more room for conscience.",
        "A visible queue could still expose a choice. A formal option does not establish freedom from pressure."
    ],
    [
        "Check the analogy",
        "Romans 14:13–19 emphasises the effect of conduct on others. In 1 Corinthians 8:10 the example of someone eating may influence an observer.",
        "Both invite attention to social pressure. Neither describes a modern queue. State the extra assumption before recommending a layout."
    ],
    [
        "Make dissent visible",
        "Offer optional alternatives without public explanations. Record the objection that a separate collection point may signal difference. Revisit the plan if it does.",
        "Acts 15:22–29 offers an example of communicating a decision. A society minute has a different authority. Preserve the unresolved objection."
    ]
];
  function worked() {
    return '<h1>Write a recommendation with dissent</h1><div class="read" id="ev24-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["Romans 14 discusses eating and special days.",["Passage summary","Interpretive inference","Committee proposal"],0,"Romans 14:2–6 addresses both topics."],
    ["The society should collect choices privately.",["Passage summary","Interpretive inference","Committee proposal"],2,"The society belongs to the fictional case."],
    ["The influence of an example may matter more than a formal option.",["Passage summary","Interpretive inference","Committee proposal"],1,"This draws a broader lesson from the passages."],
    ["Acts 15 describes sending a letter.",["Passage summary","Interpretive inference","Committee proposal"],0,"Acts 15:22–23 introduces the communication."],
    ["A visible queue might create pressure comparable to the example in Corinth.",["Passage summary","Interpretive inference","Committee proposal"],1,"The analogy requires an inference about a new setting."],
    ["Record the minority view in the meeting notes.",["Passage summary","Interpretive inference","Committee proposal"],2,"This is a proposed modern procedure."]
  ];
  const assessment = [
    ["What is the strongest reason for a common menu?",["It removes all disagreement forever","It may reduce pressure if all can freely share","It proves one group right"],1,"The condition of genuine access matters."],
    ["Which text specifically discusses food offered to idols and the example of another diner?",["Romans 14:5","Acts 15:1","1 Corinthians 8:7–10"],2,"This passage connects eating, influence and conscience."],
    ["What would weaken the private choice proposal?",["A queue visibly identifies every choice","Members can select quietly","The alternatives are clearly described"],0,"Public exposure undermines the intended privacy."],
    ["How should the committee use Acts 15?",["Claim identical authority","Compare the communication process while naming differences","Treat the letter as a menu"],1,"A historical account can inform a comparison without directly settling it."],
    ["What belongs in a reasoned conclusion?",["Only the vote count","A presumed motive","An objection and a condition for revision"],2,"State the cost of the decision and what could change it."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A shared menu becomes acceptable to everyone but costs twice the available budget. Alternatives fit the budget yet reveal individual choices at collection. Propose a revised procedure and state the strongest unresolved objection.";
  const solution = "Try identical collection bags with private selection and confirm that this design still fits the budget. Romans 14:19 supports attention to mutual benefit. The influence described in 1 Corinthians 8:10 helps explain the concern about exposure. A critic may question whether colleagues will still notice the difference. Seek feedback before retaining the system.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Reasoned disagreement' : 'Which voice is speaking?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Separate a report about a passage, an inference about its significance and an invented committee action.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev24-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev24-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev24-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev24-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev24-study');
    if (!form) return;
    const output = document.getElementById('ev24-feedback');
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
        const picked = Number(form.elements['ev24-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev24-save">Download my record</button> <button type="button" id="ev24-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev24-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev24-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
