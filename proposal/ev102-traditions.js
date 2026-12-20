window.EVTraditions = (() => {
  'use strict';
  const moduleId = 'EV102-M2';
  const sources = [
    [
        "Westminster Confession · chapter 28",
        "https://opc.org/wcf.html"
    ],
    [
        "Baptist Faith and Message 2000 · article VII",
        "https://bfm.sbc.net/bfm2000/"
    ],
    [
        "Acts 16 · World English Bible Classic",
        "https://ebible.org/eng-web/ACT16.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV102/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Traditions and diversity</h2><p>An exhibition label claims that every Christian tradition baptises the same people in the same way. Audit that claim using two confessions and a narrative.</p>' +
    link(1,'Start traditions and diversity') + link(4,'Traditions and diversity assessment') + '</section>';

  function opening() {
    return '<h1>What does a household tell us?</h1><div class="read" id="ev22-open">' +
      '<p>An exhibition label claims that every Christian tradition baptises the same people in the same way. Audit that claim using two confessions and a narrative.</p>' +
      [
    "Westminster Confession 28.1–4, as published by the Orthodox Presbyterian Church, calls baptism a sacrament. It includes professing believers and infants of one or both believing parents. It permits pouring or sprinkling without requiring immersion.",
    "The Southern Baptist Convention’s Baptist Faith and Message 2000, article VII, describes a believer immersed in water. It treats the act as obedience symbolising faith and a new life. Attribute this formulation to this statement rather than to every Baptist community.",
    "Acts 16:14–15 reports baptism for Lydia and her household. Verses 30–34 describe the jailer and his household. The narrator mentions people hearing the message but gives no ages or detailed account of how water was applied."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Can a narrative settle a rule?</summary><p>Household membership alone does not establish ages. A tradition may read the story alongside other passages and commitments. The additional premises need to be named.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Candidate",
        "Westminster 28.4 includes infants under a stated parental condition. Article VII describes a believer.",
        "Report the positive wording in both documents. Avoid treating the infant condition as a rule for every infant."
    ],
    [
        "Mode",
        "Westminster 28.3 accepts pouring and sprinkling. Article VII specifies immersion.",
        "Saying immersion is unnecessary does not by itself say it is forbidden."
    ],
    [
        "Meaning",
        "Westminster 28.1 uses covenant and sacrament language. Article VII speaks of symbolic obedience.",
        "The contrast deserves attention. Neither short summary can stand for everything a community teaches about grace."
    ],
    [
        "Type of evidence",
        "Acts narrates households. The two later documents set out confessional positions.",
        "A claim about what one congregation does today would need additional evidence about that congregation."
    ]
];
  function worked() {
    return '<h1>Build a comparison with three columns</h1><div class="read" id="ev22-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["Lydia offers hospitality after baptism.",["Westminster 28","Baptist Faith and Message VII","Acts 16"],2,"Acts 16:15 reports her invitation."],
    ["Pouring or sprinkling is permitted.",["Westminster 28","Baptist Faith and Message VII","Acts 16"],0,"Westminster 28.3 identifies both modes."],
    ["Immersion symbolises the believer’s new life.",["Westminster 28","Baptist Faith and Message VII","Acts 16"],1,"Article VII connects immersion and symbolism."],
    ["The jailer washes wounds.",["Westminster 28","Baptist Faith and Message VII","Acts 16"],2,"Acts 16:33 describes the care and baptism."],
    ["Infants of one or both believing parents are included.",["Westminster 28","Baptist Faith and Message VII","Acts 16"],0,"Westminster 28.4 supplies the condition."],
    ["Baptism is described as a prerequisite to the privileges of church membership.",["Westminster 28","Baptist Faith and Message VII","Acts 16"],1,"Article VII makes this connection."]
  ];
  const assessment = [
    ["What age information does the Lydia account give about household members?",["Every age","No ages","Only infants"],1,"Acts 16:15 does not list their ages."],
    ["What follows from saying immersion is unnecessary?",["An alternative is permitted","Immersion is forbidden everywhere","Water is unnecessary"],0,"The section names other ways to apply water."],
    ["What evidence best tests a claim about a specific congregation today?",["One ancient household","A universal assumption","Current local records and an attributed account"],2,"Local practice needs local evidence."],
    ["Which comparison keeps the same question on both sides?",["Mode versus hospitality","Mode versus mode","Candidate versus location"],1,"A consistent question makes the contrast interpretable."],
    ["What is the strongest scope for this study?",["Two published formulations read beside one narrative","All Christians everywhere","All households in antiquity"],0,"The source selection bounds the claim."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A visitor says that household baptism proves infants were present. Another says that no infants could have been present. Draft a fair response and explain what separate question the two confessions answer.";
  const solution = "Acts 16:15 does not specify the household ages, so neither certainty follows. Westminster 28.4 and article VII identify candidates within their own theological accounts. A visitor may appeal to wider biblical reasoning, but that is an additional argument rather than an age list in Acts.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Traditions and diversity' : 'Which source makes the claim?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Identify the document that explicitly supplies the detail. Classify by wording rather than by agreement with a conclusion.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev22-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev22-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev22-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev22-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev22-study');
    if (!form) return;
    const output = document.getElementById('ev22-feedback');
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
        const picked = Number(form.elements['ev22-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev22-save">Download my record</button> <button type="button" id="ev22-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev22-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev22-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
