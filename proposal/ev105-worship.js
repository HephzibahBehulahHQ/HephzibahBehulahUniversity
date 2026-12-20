window.EVWorship = (() => {
  'use strict';
  const moduleId = 'EV105-M1';
  const sources = [
    [
        "1 Corinthians 14 · World English Bible Classic",
        "https://ebible.org/eng-web/1CO14.htm"
    ],
    [
        "USCCB · General Instruction of the Roman Missal, chapter II",
        "https://www.usccb.org/prayer-and-worship/the-mass/general-instruction-of-the-roman-missal/girm-chapter-2"
    ],
    [
        "Church of England · Common Worship, Holy Communion Order One with Prayer A",
        "https://www.churchofengland.org/liturgy/common-worship/holy-communion-order-one/text-with-prayer-A"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV105/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Worship traditions</h2><p>A fictional editor labels every Amen as a closing signal. Compare three sources to decide what an audience would miss if the caption omitted the speaker.</p>' +
    link(1,'Start worship traditions') + link(4,'Worship traditions assessment') + '</section>';

  function opening() {
    return '<h1>Who says Amen?</h1><div class="read" id="ev35-open">' +
      '<p>A fictional editor labels every Amen as a closing signal. Compare three sources to decide what an audience would miss if the caption omitted the speaker.</p>' +
      [
    "Read 1 Corinthians 14:15–17. Paul asks how a listener can respond to thanksgiving without understanding it. The question concerns intelligibility and building up others. This is a letter addressing a community. It gives a context for the word Amen without prescribing the complete structure of a modern service.",
    "In the Roman Catholic instruction, paragraph 54 describes a brief silence, the Collect and an acclamation by the people through which they make the prayer their own. Paragraph 45 distinguishes different uses of silence. Read these as directions for worship. A Collect here is a prayer.",
    "The Church of England order marks who speaks. Under The Collect the text directs all to respond Amen. Read the heading, stage direction and response together. This text can establish an assigned part. An observer would need different evidence to describe how a particular congregation participated."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Is a recurring word enough to prove identical practice?</summary><p>The same response can appear in different settings. Identify who speaks, what comes before it and what each writer explicitly says about its function. Avoid inferring agreement on every feature of worship.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Record the occurrence",
        "A draft cue reads “Amen” after the Collect. The editor has removed the speaker label.",
        "In the Church of England order, restoring the group label preserves the difference between the preceding prayer and the shared response."
    ],
    [
        "Compare the explanation",
        "Paragraph 54 in the Roman instruction describes the people taking the prayer as their own.",
        "This supports an interpretation of participation in that setting. Do not silently import this wording into the Church of England text."
    ],
    [
        "Ask about understanding",
        "Paul’s question in 1 Corinthians 14:16 links the ability to respond to understanding what is said.",
        "An editor might therefore supply plain context for the response. That editing choice is a modern application."
    ],
    [
        "Write a source-aware note",
        "Try “The order assigns Amen to all after the Collect. A Roman instruction explains a similar response as making the prayer one’s own.”",
        "This note distinguishes the sources. A specific recording would still need accurate speaker identification and separate permission."
    ]
];
  function worked() {
    return '<h1>Restore the missing speaker</h1><div class="read" id="ev35-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["The writer discusses singing with understanding.",["1 Corinthians 14","Roman instruction","Church of England order"],0,"Verse 15 includes singing and prayer."],
    ["The heading The Collect leads to a response labelled All.",["1 Corinthians 14","Roman instruction","Church of England order"],2,"The order assigns the response to the group."],
    ["Paragraph 54 explains making the prayer one’s own.",["1 Corinthians 14","Roman instruction","Church of England order"],1,"The explanation accompanies the acclamation."],
    ["A question concerns a listener unable to understand thanksgiving.",["1 Corinthians 14","Roman instruction","Church of England order"],0,"Verse 16 connects understanding with a possible response."],
    ["Paragraph 45 distinguishes purposes of silence.",["1 Corinthians 14","Roman instruction","Church of England order"],1,"The Roman instruction addresses silence explicitly."],
    ["The selected order identifies Eucharistic Prayer A in its title.",["1 Corinthians 14","Roman instruction","Church of England order"],2,"The title identifies the selected Church of England resource."]
  ];
  const assessment = [
    ["What can the printed order establish?",["Every person spoke","A prescribed group response","All services were identical"],1,"The instruction assigns a role. Actual participation remains a separate question."],
    ["What would best test actual participation at a particular event?",["An authorised record of the event","A different printed order","The number of headings"],0,"Event evidence can test what happened on that occasion."],
    ["Which reading of Paul is most defensible?",["He specifies a modern subtitle style","He names both later orders","He links response with comprehension"],2,"His question concerns whether a listener understands the thanksgiving."],
    ["How should a word study treat a recurring term?",["Treat every use as identical","Compare speakers and surrounding actions","Remove the source reference"],1,"Context helps distinguish different functions."],
    ["What is the status of adding an explanatory cue?",["A modern editorial application","A verse in the letter","Evidence of universal practice"],0,"The cue is an editorial choice that needs justification."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A caption draft attributes the entire Collect and Amen to one speaker. Write a corrected teaching note using one named order and the letter. Explain how your wording would change if the available sound did not identify who actually responded.";
  const solution = "The Church of England order assigns Amen to all after the Collect. Paul’s question in 1 Corinthians 14:16 makes intelligibility relevant to participation. A teaching note can describe the assigned response, but a caption for an uncertain recording should avoid inventing speaker identities. Verify the event before assigning the sound to a group.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Worship traditions' : 'Which source supplies the detail?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Match each claim to the assigned section that gives the specific detail.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev35-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev35-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev35-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev35-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev35-study');
    if (!form) return;
    const output = document.getElementById('ev35-feedback');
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
        const picked = Number(form.elements['ev35-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev35-save">Download my record</button> <button type="button" id="ev35-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev35-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev35-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
