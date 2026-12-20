window.EVCommunities = (() => {
  'use strict';
  const moduleId = 'EV103-M1';
  const sources = [
    [
        "Acts 2 · World English Bible Classic",
        "https://ebible.org/eng-web/ACT02.htm"
    ],
    [
        "1 Corinthians 11 · World English Bible Classic",
        "https://ebible.org/eng-web/1CO11.htm"
    ],
    [
        "Didache · M. B. Riddle translation, New Advent",
        "https://www.newadvent.org/fathers/0714.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Early communities</h2><p>A museum wants one picture of an early Christian meal. Compare three sources before deciding what the caption can responsibly claim.</p>' +
    link(1,'Start early communities') + link(4,'Early communities assessment') + '</section>';

  function opening() {
    return '<h1>Did every early gathering look alike?</h1><div class="read" id="ev25-open">' +
      '<p>A museum wants one picture of an early Christian meal. Compare three sources before deciding what the caption can responsibly claim.</p>' +
      [
    "Acts 2:41–47 portrays the Jerusalem community sharing resources, gathering and breaking bread. The narrator selects features of communal life. A summary can present an ideal as well as a report. It supplies no count of meals across the wider movement.",
    "In 1 Corinthians 11:17–22 Paul criticises divisions at gatherings. Verses 33–34 urge people to wait for one another. A corrective letter offers evidence of a reported problem and a proposed remedy. The remedy alone cannot show whether behaviour changed.",
    "Didache 9 gives instructions for thanksgiving. Chapter 14 connects the regular gathering with confession and reconciliation. The linked text is M. B. Riddle’s English translation as edited for New Advent. Separate a rule, the ancient text and the date of the modern edition."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Can a rule reveal a problem?</summary><p>A rule can reveal what its authors considered important. It cannot by itself establish the frequency of a problem or the extent of compliance.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Locate the scene",
        "Acts 2:46 places gatherings in the temple and describes breaking bread in homes.",
        "A domestic meal is a defensible scene for this passage. A single room cannot stand for every early community."
    ],
    [
        "Look for friction",
        "In 1 Corinthians 11:21–22 Paul contrasts hunger with excess and challenges humiliation of people who have little.",
        "The letter questions a claim of universal equality. The critique gives no survey of all Corinthian meals."
    ],
    [
        "Read a norm",
        "Didache 14 connects reconciliation with gathering and breaking bread.",
        "The instruction identifies an expectation. It does not show that nobody ever quarrelled or that reconciliation always occurred."
    ],
    [
        "Check the timeline",
        "The linked Didache translation identifies an 1886 publication in its source note. Acts locates its own scene after Pentecost.",
        "Use separate fields for the narrated event, composition of a work and publication of an edition. Avoid dating the ancient work to 1886 or ordering the three compositions from their website order."
    ]
];
  function worked() {
    return '<h1>Caption a shared table</h1><div class="read" id="ev25-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["Acts depicts the sharing of resources.",["Narrative summary","Corrective letter","Community instruction in the Didache"],0,"Acts 2:44–45 summarises behaviour."],
    ["The writer rebukes humiliation in Corinth.",["Narrative summary","Corrective letter","Community instruction in the Didache"],1,"Paul challenges the congregation in 1 Corinthians 11:22."],
    ["Chapter 14 directs reconciliation before gathering.",["Narrative summary","Corrective letter","Community instruction in the Didache"],2,"The Didache prescribes a practice."],
    ["A congregation is urged to wait for one another in 1 Corinthians 11.",["Narrative summary","Corrective letter","Community instruction in the Didache"],1,"Verse 33 gives a remedy within the letter."],
    ["Acts describes bread being broken in homes.",["Narrative summary","Corrective letter","Community instruction in the Didache"],0,"Acts 2:46 places the action in a narrative."],
    ["Chapter 9 sets out thanksgiving instructions.",["Narrative summary","Corrective letter","Community instruction in the Didache"],2,"The Didache offers a pattern for its readers."]
  ];
  const assessment = [
    ["What can the Didache establish directly?",["Universal compliance","An expectation for its readers","The number of participants in Jerusalem"],1,"A prescribed rule records an expectation."],
    ["What challenges a claim of equality at every meal?",["An edition date","A modern illustration","The rebuke in 1 Corinthians 11:21–22"],2,"The reported division complicates a universal claim."],
    ["What does 1886 identify in the Didache source note?",["Publication of a translation volume","An ancient gathering","The first meal in Corinth"],0,"Edition dates concern transmission."],
    ["Why distinguish the Jerusalem and Corinthian settings?",["They prove identical practice","A local report may not generalise","They are modern translations"],1,"Location matters when claims extend beyond a community."],
    ["What evidence could help assess the effect of the rebuke?",["A larger illustration","Repeating the rule","A later independent account of Corinthian practice"],2,"Evidence after the intervention could help test change."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A curator removes the scene of unequal portions because the Didache expects reconciliation. Write a two-sentence caption for the restored scene. Explain separately why one expectation cannot erase the other source’s criticism.";
  const solution = "In 1 Corinthians 11:21–22 Paul criticises a gathering marked by unequal access to food. Didache 14 directs participants towards reconciliation. These sources differ in setting and purpose. A norm cannot establish compliance, and one rebuke cannot establish universal failure.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Early communities' : 'Which form of evidence?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Classify the immediate function of the selected material. A whole work may contain more than one type of writing.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev25-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev25-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev25-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev25-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev25-study');
    if (!form) return;
    const output = document.getElementById('ev25-feedback');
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
        const picked = Number(form.elements['ev25-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev25-save">Download my record</button> <button type="button" id="ev25-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev25-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev25-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
