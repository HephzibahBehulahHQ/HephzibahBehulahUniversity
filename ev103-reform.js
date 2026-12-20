window.EVReform = (() => {
  'use strict';
  const moduleId = 'EV103-M3';
  const sources = [
    [
        "Augsburg Confession IV · Book of Concord",
        "https://bookofconcord.org/augsburg-confession/of-justification/"
    ],
    [
        "Augsburg Confession VI · Book of Concord",
        "https://bookofconcord.org/augsburg-confession/of-new-obedience/"
    ],
    [
        "Council of Trent, Session VI · Hanover Historical Texts",
        "https://history.hanover.edu/texts/trent/ct06.html"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Reformation movements</h2><p>A museum label reduces a sixteenth-century dispute to faith on one side and buying salvation on the other. Compare the documents before rewriting it.</p>' +
    link(1,'Start reformation movements') + link(4,'Reformation movements assessment') + '</section>';

  function opening() {
    return '<h1>What did each document reject?</h1><div class="read" id="ev27-open">' +
      '<p>A museum label reduces a sixteenth-century dispute to faith on one side and buying salvation on the other. Compare the documents before rewriting it.</p>' +
      [
    "The Lutheran Augsburg Confession was presented in 1530. Article IV rejects justification by personal strength, merit or works and locates justification in Christ through faith. Mark what is rejected and what is affirmed.",
    "Article VI of the same confession treats good works as an expected fruit of faith and relates them to God’s command. It denies that people should rely on them to merit justification. Two articles give more context than an isolated slogan.",
    "The Catholic Council of Trent issued its sixth session decree on 13 January 1547. Chapter VII includes inward renewal within justification. Chapter VIII calls faith foundational and denies that what precedes justification earns its grace. The linked J. Waterworth translation appeared in 1848."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Why does the publication date matter?</summary><p>The translation appeared centuries after the decree. Date the council decision separately and identify the edition when analysing English terms.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Check the timeline",
        "Place Augsburg in 1530 and Trent’s sixth session in 1547. Label the English Waterworth edition 1848.",
        "Chronology permits a question about response. It cannot alone establish that one sentence was drafted to answer a particular article."
    ],
    [
        "Correct the first caricature",
        "Article VI makes good works relevant to the life of faith. Article IV rejects relying on human merit for justification.",
        "A claim that the confession rejects good conduct confuses its role with its importance."
    ],
    [
        "Correct the second caricature",
        "Trent VIII denies that prior works or faith merit the grace of justification. Chapter VII includes renewal in its account.",
        "Saying grace can simply be purchased misreports the selected chapters. A careful comparison must also address the scope of justification."
    ],
    [
        "Leave a real question open",
        "Does inward renewal belong within the definition of justification, and how should a historian locate the role of obedience?",
        "Trent VII explicitly includes renewal. Augsburg IV and VI discuss justification and new obedience in distinct articles. Their organisation is evidence worth exploring. It cannot settle every theological dispute."
    ]
];
  function worked() {
    return '<h1>Repair a two-column exhibit</h1><div class="read" id="ev27-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["The article headed Justification rejects reliance on personal strength.",["Augsburg IV","Augsburg VI","Trent VI, chapters VII–VIII"],0,"Article IV opens with the rejection of human strength and merit."],
    ["Good fruits appear in the article on new obedience.",["Augsburg IV","Augsburg VI","Trent VI, chapters VII–VIII"],1,"Article VI addresses obedience as a consequence of faith."],
    ["The decree includes inward renewal in justification.",["Augsburg IV","Augsburg VI","Trent VI, chapters VII–VIII"],2,"Chapter VII presents renewal as part of the account."],
    ["The article on justification cites Romans 3 and 4.",["Augsburg IV","Augsburg VI","Trent VI, chapters VII–VIII"],0,"The closing reference of article IV points to Romans."],
    ["The council calls faith foundational for justification.",["Augsburg IV","Augsburg VI","Trent VI, chapters VII–VIII"],2,"Chapter VIII explains the role of faith."],
    ["The article on new obedience warns against relying on works for merit.",["Augsburg IV","Augsburg VI","Trent VI, chapters VII–VIII"],1,"Article VI combines obligation with a limit on reliance."]
  ];
  const assessment = [
    ["What happened in 1848 in the source record?",["Augsburg presentation","Waterworth translation publication","Trent’s sixth session"],1,"The edition date belongs to the translation."],
    ["Which reading of Augsburg needs correction?",["It discusses good works","It separates two topics into articles","It dismisses all good conduct"],2,"Article VI gives conduct a positive role."],
    ["Why is a purchase metaphor inadequate for Trent VIII?",["Prior actions do not merit the grace described","The text is a price list","It was issued in 1848"],0,"Chapter VIII excludes prior merit as the basis for this grace."],
    ["What does sequence alone establish?",["Direct borrowing","The order of the documents","Agreement by every reader"],1,"Claiming dependence requires evidence beyond dates."],
    ["Which question supports further historical research?",["Which document has more web links?","How can the dispute be erased?","How did contemporary readers explain renewal and obedience?"],2,"Dated responses can show reception and interpretation."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "Draft a display label that identifies one area of overlap and one difference of emphasis. Explain what you would need to show that a particular clause answered a specific opponent.";
  const solution = "In 1530 Augsburg IV denied human merit as the basis of justification, and VI affirmed obedience. In 1547 Trent VIII also rejected prior merit while VII explicitly included inward renewal. Overlap on prior merit leaves further questions about justification. Dated drafts, debate records or correspondence would strengthen a claim of direct response.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Reformation movements' : 'Which section supplies this detail?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Choose the section that directly supplies the specified phrase or structure in the assigned English texts.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev27-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev27-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev27-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev27-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev27-study');
    if (!form) return;
    const output = document.getElementById('ev27-feedback');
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
        const picked = Number(form.elements['ev27-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev27-save">Download my record</button> <button type="button" id="ev27-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev27-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev27-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
