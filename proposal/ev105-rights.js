window.EVRights = (() => {
  'use strict';
  const moduleId = 'EV105-M2';
  const sources = [
    [
        "US Copyright Office · Musicians and Music",
        "https://www.copyright.gov/engage/musicians/"
    ],
    [
        "Creative Commons · Attribution 4.0 International",
        "https://creativecommons.org/licenses/by/4.0/"
    ],
    [
        "Creative Commons · BY 4.0 legal code",
        "https://creativecommons.org/licenses/by/4.0/legalcode.en"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV105/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Music rights</h2><p>A fictional student team has a licensed tune and a recording found on a choir page. Build a rights record for a public video without uploading or downloading anything.</p>' +
    link(1,'Start music rights') + link(4,'Music rights assessment') + '</section>';

  function opening() {
    return '<h1>Can the choir track go under a film?</h1><div class="read" id="ev36-open">' +
      '<p>A fictional student team has a licensed tune and a recording found on a choir page. Build a rights record for a public video without uploading or downloading anything.</p>' +
      [
    "The US Copyright Office distinguishes the musical work, including any lyrics, from a recording of a performance. A particular arrangement may involve further rights. Use this US distinction to inventory the assets. The case is an exercise in checking documentation, not a ruling about any real use.",
    "The Creative Commons BY 4.0 summary describes permissions to share and adapt subject to conditions. Record the creator, source, applicable licence and modifications. Check any supplied notices. The summary points to binding terms and warns that other rights can matter.",
    "In the BY 4.0 legal code, section 1 treats synchronising licensed music, performance or recorded sound with moving images as creating adapted material. Section 3 describes conditions when sharing. Verify what the licensor actually controls before relying on a licence label."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>What if the tune and recording have identical titles?</summary><p>Matching titles identify a possible connection. They do not establish that the same party controls both works or that permission covers every layer.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Inventory the sources",
        "Case card T identifies an original instrumental composition called Harbour by the fictional composer Nia, offered under CC BY 4.0. Card R is a choir recording of that tune. Its page gives no reuse terms.",
        "Record separate rows for T and R with provenance, rightsholder, version, proposed uses, proof, limits and reviewer. Flag any added text or arrangement."
    ],
    [
        "Locate the evidence gap",
        "The team plans to cut the choir recording and synchronise it with public moving images. Only T has documented licensing terms.",
        "Do not clear R on the strength of T. Under this exercise’s release rule, hold the recording until reliable evidence covers the use or choose a documented alternative."
    ],
    [
        "Draft an attribution",
        "For T, identify Harbour and Nia, retain the supplied source link and notices, link to CC BY 4.0 and state that the music was edited and synchronised.",
        "This is a checklist. The case provides no real asset URL and grants no actual permission. A credit cannot by itself fill a rights gap."
    ],
    [
        "Evaluate an alternative",
        "The team proposes an original instrumental recording of the tune. This could remove reliance on R if no part of R or its distinctive arrangement is reused.",
        "Check T’s terms, the new contributors, recording ownership, any other rights and the intended destinations. Escalate unresolved issues to a qualified reviewer before any real use."
    ]
];
  function worked() {
    return '<h1>Audit a fictional release folder</h1><div class="read" id="ev36-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["The author of the underlying melody.",["Composition record","Recording record","Release and credit record"],0,"The melody belongs on the musical work row."],
    ["Who controls the choir audio file?",["Composition record","Recording record","Release and credit record"],1,"The recording requires its own evidence."],
    ["A note describing cuts made for the public film.",["Composition record","Recording record","Release and credit record"],2,"The release record should identify changes."],
    ["The licence attached specifically to Nia’s written tune.",["Composition record","Recording record","Release and credit record"],0,"The case limits that evidence to T."],
    ["The identity of the particular recorded take.",["Composition record","Recording record","Release and credit record"],1,"Different recordings can share a composition."],
    ["The final placement of creator and licence links.",["Composition record","Recording record","Release and credit record"],2,"Credit placement is a distribution check."]
  ];
  const assessment = [
    ["Why hold the proposed choir audio?",["The name is short","Its reuse terms are undocumented","A tune can never be licensed"],1,"The documentation for T leaves R unresolved."],
    ["Under the assigned BY 4.0 definition, what does timed synchronisation of licensed music with moving images create?",["Adapted material","Proof of ownership","A waiver of all attribution"],0,"Section 1 explicitly addresses synchronisation."],
    ["Where are the sharing conditions stated in the legal code?",["The track title","A comment thread","Section 3"],2,"Section 3 specifies the licence conditions."],
    ["What does a new recording change?",["It erases all rights","It may remove reliance on the old audio","It transfers every right automatically"],1,"Check the underlying work and the new contributions separately."],
    ["Which claim can this exercise support?",["The evidence for the proposed use is incomplete","The whole release is cleared","Every unlabelled track is unlawful"],0,"A gap justifies a hold under the exercise rule. A legal conclusion requires more facts."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "The team receives permission for classroom playback of R. It now wants a public edited video and a downloadable audio edition. Write a decision for each use, name the documents still needed and propose a fallback.";
  const solution = "Record the documented classroom permission with its scope. Neither public video synchronisation nor audio redistribution is established by that permission. Check T and R, arrangements, contributors and destination-specific terms. Use the Copyright Office distinction and BY 4.0 sections 1 and 3. A silent text alternative avoids using R while evidence is missing.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Music rights' : 'Which part of the record?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Sort each detail by its primary purpose in this fictional audit.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev36-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev36-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev36-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev36-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev36-study');
    if (!form) return;
    const output = document.getElementById('ev36-feedback');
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
        const picked = Number(form.elements['ev36-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev36-save">Download my record</button> <button type="button" id="ev36-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev36-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev36-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
