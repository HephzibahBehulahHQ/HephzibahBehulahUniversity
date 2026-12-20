window.EVConsent = (() => {
  'use strict';
  const moduleId = 'EV105-M4';
  const sources = [
    [
        "EU GDPR · Articles 4, 5, 6, 7 and 9",
        "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/"
    ],
    [
        "European Commission · Legal grounds for processing data",
        "https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data_en"
    ],
    [
        "European Data Protection Board · Guidelines 05/2020 on consent",
        "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV105/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Recording and consent</h2><p>A fictional adult choir in the EU is considering a private rehearsal recording and a public concert clip. Build a plan that respects different choices. Use only invented examples. Never record anyone for this exercise.</p>' +
    link(1,'Start recording and consent') + link(4,'Recording and consent assessment') + '</section>';

  function opening() {
    return '<h1>What did the group agree to?</h1><div class="read" id="ev38-open">' +
      '<p>A fictional adult choir in the EU is considering a private rehearsal recording and a public concert clip. Build a plan that respects different choices. Use only invented examples. Never record anyone for this exercise.</p>' +
      [
    "Assume the EU GDPR applies and that the organiser proposes relying on consent. Read Articles 4, 5, 6, 7 and 9. Identifiable voices or images can be personal data. A worship setting may reveal religious beliefs, requiring an additional Article 9 assessment. Avoid assuming that attendance proves a belief. Seek qualified local review for any real plan.",
    "The European Commission describes several legal bases. For consent, check that people have genuine choice, understand the proposal, can act affirmatively and can withdraw as easily as they agreed. Where processing reveals religious beliefs, the organiser needs an applicable Article 9 condition as well as a lawful basis. Explicit consent is one possible condition subject to limits.",
    "The European Data Protection Board discusses consent, including separate choices for separate purposes and the effect of unequal power. In this classroom case participation in the choir must remain possible without agreeing to recording. A media plan should specify recipients, duration, access, contact and the consequences of withdrawal."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Is a sign at the entrance enough?</summary><p>A sign can give notice. It cannot by itself document a specific affirmative choice for this consent-based plan. Identify who might be captured in the background and how to avoid including them.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Separate the purposes",
        "The fictional choir offered an optional recording for a restricted rehearsal review. The invitation said nothing about public clips.",
        "The recorded choice concerns the stated private purpose only. Check lawful basis, sensitive information and the recording conditions before any capture. Hold public use for a separate decision."
    ],
    [
        "Make refusal practical",
        "A singer declines recording. A wide camera and a room microphone would still capture the singer.",
        "Moving the singer outside the frame leaves the audio problem. Use a separate voluntary take or choose a text alternative. Do not penalise anyone for refusing."
    ],
    [
        "Handle withdrawal",
        "An adult withdraws before the planned release. The proposal relies on consent.",
        "Pause the affected use. Stop further processing based on the withdrawn consent, notify the responsible team and review deletion, recipients and any retention duties. Withdrawal does not invalidate earlier lawful processing. Avoid promising that every external copy can be recovered."
    ],
    [
        "Keep evidence proportionate",
        "A production plan lists the purpose, channels, decision date, notice version, access controls, retention review and accountable role.",
        "Keep actual permission records in an approved restricted system. A student exercise needs no names, recordings or signatures. Music rights and accessibility require their own checks."
    ]
];
  function worked() {
    return '<h1>Decide what stays on hold</h1><div class="read" id="ev38-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["An agreement for private review is applied to public promotion.",["Purpose and scope","Genuine choice","Withdrawal and retention"],0,"Public promotion is an additional purpose."],
    ["Nobody can find a route to revoke agreement.",["Purpose and scope","Genuine choice","Withdrawal and retention"],2,"Withdrawal needs a practical route."],
    ["The invitation omits the public video channel.",["Purpose and scope","Genuine choice","Withdrawal and retention"],0,"The audience and destination matter to scope."],
    ["A singer must agree to appear or lose a place.",["Purpose and scope","Genuine choice","Withdrawal and retention"],1,"A penalty undermines the freedom to refuse."],
    ["The recording is kept indefinitely without a review plan.",["Purpose and scope","Genuine choice","Withdrawal and retention"],2,"Retention should be justified and reviewed."],
    ["A person who declines is still captured by the room microphone.",["Purpose and scope","Genuine choice","Withdrawal and retention"],1,"The refusal needs to work in practice."]
  ];
  const assessment = [
    ["What does the private agreement establish about a public clip?",["Public permission remains unestablished","Any upload is approved","All other rights are settled"],0,"The private choice covers the described purpose."],
    ["What follows withdrawal in this consent-based case?",["Ignore it until publication","Stop the affected consent-based use and review the files","Assume all previous lawful use became unlawful"],1,"The team needs a documented response and retention review."],
    ["Why might Article 9 matter here?",["Every choir member holds identical beliefs","The recording may reveal religious beliefs","A song is always anonymous"],1,"The context may reveal specially protected information. Assess the actual case."],
    ["What belongs in the classroom export?",["A fictional plan with roles and checkpoints","Real signed forms","An actual choir recording"],0,"Keep personal records and actual media out of the exercise."],
    ["How should the plan address a refusal?",["Record first and ask later","Exclude the singer from membership","Offer a genuine recording-free route"],2,"Choice must work for voices as well as images."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A proposed public clip excludes a singer’s image but includes their distinctive voice. Their agreement covered private review only. Draft a release decision and a fallback. Include music rights, accessibility, a withdrawal route and a dated review checkpoint.";
  const solution = "Hold the clip. Under GDPR Articles 6, 7 and 9 and the Commission guidance, recheck purpose, valid consent and any special category condition with the responsible reviewer. Offer a newly written, accessible account without personal material or music. Name a private contact and a review before the intended release date. Keep the rights record distinct. A public version still needs separate approval.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Recording and consent' : 'Which control is missing?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Choose the main gap in this proposed consent-based workflow. The case uses adults and no actual data.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev38-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev38-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev38-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev38-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev38-study');
    if (!form) return;
    const output = document.getElementById('ev38-feedback');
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
        const picked = Number(form.elements['ev38-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev38-save">Download my record</button> <button type="button" id="ev38-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev38-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev38-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
