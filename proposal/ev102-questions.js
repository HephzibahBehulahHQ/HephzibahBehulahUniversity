window.EVQuestions = (() => {
  'use strict';
  const moduleId = 'EV102-M1';
  const sources = [
    [
        "Ephesians 2 · World English Bible Classic",
        "https://ebible.org/eng-web/EPH02.htm"
    ],
    [
        "James 2 · World English Bible Classic",
        "https://ebible.org/eng-web/JAS02.htm"
    ],
    [
        "Romans 4 · World English Bible Classic",
        "https://ebible.org/eng-web/ROM04.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV102/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Major theological questions</h2><p>A student editor claims that grace makes practical care irrelevant. Test that headline against three letters before approving it.</p>' +
    link(1,'Start major theological questions') + link(4,'Major theological questions assessment') + '</section>';

  function opening() {
    return '<h1>Can a gift create an obligation?</h1><div class="read" id="ev21-open">' +
      '<p>A student editor claims that grace makes practical care irrelevant. Test that headline against three letters before approving it.</p>' +
      [
    "Read Ephesians 2:4–10 as a sequence. Verses 8–9 connect salvation with grace through faith and exclude grounds for boasting. Verse 10 then gives good works a place in the life described. Distinguish the basis of a gift from its intended consequence.",
    "James 2:14–17 asks about a claim to faith when a person lacks food or clothing and receives only good wishes. In verses 21–24 Abraham’s action matters to the argument about justification. An interpretation must account for both examples.",
    "Romans 4:1–5 contrasts a payment owed for work with righteousness credited through faith. Abraham is again central. Compare the use of the same figure in James. Does each writer answer the same objection?"
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Which question does each example test?</summary><p>Wages illustrate what is owed. The hungry neighbour illustrates a profession of faith that fails to meet a need. This contrast supports a distinction between the questions while leaving the language of justification to examine.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Claim A · Good works buy the gift",
        "In Ephesians 2:8–9 a gift and a reason to boast are contrasted. Romans 4:4 contrasts wages with a gift.",
        "Payment language sits uneasily with both passages. The wage comparison addresses entitlement."
    ],
    [
        "Claim B · Action is irrelevant",
        "Ephesians 2:10 gives good works a purpose. James 2:15–17 challenges words without material help.",
        "Removing payment as the basis of a gift does not remove practical responsibility."
    ],
    [
        "A harder objection",
        "James 2:24 explicitly connects works with justification. Romans 4:2–5 resists treating Abraham’s standing as earned pay.",
        "A synthesis must address that tension. Calling every use of works identical assumes what needs proving. Treating them as unrelated also needs evidence."
    ],
    [
        "A qualified reading",
        "Try “Grace and action answer different questions”. The gift explains why boasting fails. The neighbour tests what a claimed faith does.",
        "This is one interpretive proposal. It still owes readers an account of justification in James and Romans. A headline cannot resolve that dispute."
    ]
];
  function worked() {
    return '<h1>Edit a disputed headline</h1><div class="read" id="ev21-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["A worker receives what is owed.",["Ephesians 2","James 2","Romans 4"],2,"Romans 4:4 supplies the wage analogy."],
    ["A poorly clothed person receives good wishes.",["Ephesians 2","James 2","Romans 4"],1,"James 2:15–16 tests the response to need."],
    ["Creation in Christ for good works follows the rejection of boasting.",["Ephesians 2","James 2","Romans 4"],0,"Read Ephesians 2:8–10 together."],
    ["Abraham offers Isaac in the example.",["Ephesians 2","James 2","Romans 4"],1,"James 2:21 names the offering."],
    ["Abraham is discussed immediately before the wage illustration.",["Ephesians 2","James 2","Romans 4"],2,"Romans 4:1–4 moves from Abraham to pay."],
    ["Being made alive with Christ precedes the grace and faith summary.",["Ephesians 2","James 2","Romans 4"],0,"Compare Ephesians 2:4–5 with 8–9."]
  ];
  const assessment = [
    ["What does the wage analogy test?",["How much food costs","Whether payment is owed","How long Abraham lived"],1,"Romans 4:4 distinguishes payment due from a gift."],
    ["Which verse directly challenges the claim that good works have no place in Ephesians 2?",["Verse 10","Verse 1","Verse 3"],0,"Verse 10 gives a positive purpose for action."],
    ["What makes James 2:24 important to a synthesis?",["It names a wage rate","It avoids works","It connects works and justification"],2,"James uses justification language that needs explanation."],
    ["What does sharing Abraham as an example establish?",["Identical intended audiences","A point for comparison","Identical arguments"],1,"The same figure can serve different arguments."],
    ["How should an editor present the proposed synthesis?",["As an interpretation with an unresolved question","As a verbatim verse","As a universal agreement"],0,"A synthesis makes an argument beyond reporting one verse."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A fictional relief society describes volunteering as payment for grace. Rewrite the description for readers who fear both earning favour and neglecting need. Explain where your proposal remains open to criticism.";
  const solution = "I would describe care as a response to a gift. Ephesians 2:8–10 distinguishes receiving from the life that follows. James 2:15–17 tests whether words result in help. A critic can point to James 2:24 and ask whether response alone captures its account of justification. This short statement leaves that question open.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Major theological questions' : 'Which passage supplies the example?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Match the specific image or sequence, even where more than one text discusses faith.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev21-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev21-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev21-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev21-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev21-study');
    if (!form) return;
    const output = document.getElementById('ev21-feedback');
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
        const picked = Number(form.elements['ev21-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev21-save">Download my record</button> <button type="button" id="ev21-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev21-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev21-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
