window.EVAccess = (() => {
  'use strict';
  const moduleId = 'EV105-M3';
  const sources = [
    [
        "W3C WAI · Captions and subtitles",
        "https://www.w3.org/WAI/media/av/captions/"
    ],
    [
        "W3C WAI · Describing visual information",
        "https://www.w3.org/WAI/media/av/description/"
    ],
    [
        "W3C WAI · Transcripts",
        "https://www.w3.org/WAI/media/av/transcripts/"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV105/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Accessible communication</h2><p>A fictional service recording uses a bell, a silent direction card and two speakers. Rebuild the sequence so its meaning survives when sound or picture is unavailable.</p>' +
    link(1,'Start accessible communication') + link(4,'Accessible communication assessment') + '</section>';

  function opening() {
    return '<h1>What does the audience miss?</h1><div class="read" id="ev37-open">' +
      '<p>A fictional service recording uses a bell, a silent direction card and two speakers. Rebuild the sequence so its meaning survives when sound or picture is unavailable.</p>' +
      [
    "W3C guidance describes captions as synchronised text for speech and meaningful sound. In a teaching clip, a bell that changes when people respond needs a cue. Speaker identification matters when the listener would otherwise miss who is speaking.",
    "Visual description conveys information that the picture alone supplies. It can be woven into the main script. A presenter can read a changed instruction aloud and describe the relevant action rather than saying only “as you can see”.",
    "A descriptive transcript combines speech, significant sounds and necessary visual information in reading order. Make it easy to locate beside the player. A plain text copy of dialogue can omit an essential silent change."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Can one track fix every gap?</summary><p>A caption can describe a bell for someone watching silently. A person listening without a picture also needs the silent direction spoken. Compare the information each route conveys.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "0–3 seconds · Identify the voice",
        "In this fictional extract the leader says “Wait for the bell.” A draft caption reads “Wait.”",
        "Retain the complete instruction and identify the leader if the speaker is unclear. The timing condition is essential."
    ],
    [
        "3–6 seconds · Read the silent card",
        "A card marked All replaces a card marked Leader. No one speaks.",
        "Add spoken description during the gap, such as “The card now says All.” Caption the new narration too. Check that the added voice is distinguishable and fits comfortably."
    ],
    [
        "6–8 seconds · Preserve the trigger",
        "A bell sounds once. The original speech-only transcript omits it.",
        "Use a timed sound cue such as [Bell rings once]. Keep the bell audible. If other audio masks it, repair the mix."
    ],
    [
        "8–12 seconds · Verify the response",
        "The group says “Amen.” A closing title then appears with the lesson reference.",
        "Identify the group, include the reference in the descriptive transcript and ensure the audio route conveys it. Extend the shot if necessary. Test muted playback, audio alone and the text independently."
    ]
];
  function worked() {
    return '<h1>Repair a twelve-second sequence</h1><div class="read" id="ev37-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["A muted viewer needs the sound cue at the moment it occurs.",["Timed captions","Spoken visual description","Descriptive transcript"],0,"A synchronised cue supplies the bell timing."],
    ["An audio-only listener needs the silent card change.",["Timed captions","Spoken visual description","Descriptive transcript"],1,"Spoken description carries the visual instruction into the audio."],
    ["A reader needs the full sequence without opening the player.",["Timed captions","Spoken visual description","Descriptive transcript"],2,"The transcript should include visual and sound information in order."],
    ["A muted viewer needs to distinguish the leader and group during playback.",["Timed captions","Spoken visual description","Descriptive transcript"],0,"Timed speaker labels can preserve the distinction."],
    ["A listener cannot see the final reference on screen.",["Timed captions","Spoken visual description","Descriptive transcript"],1,"Read the necessary visual reference aloud."],
    ["A reader needs a searchable version of the sounds and actions.",["Timed captions","Spoken visual description","Descriptive transcript"],2,"A descriptive text version can be searched and reviewed independently."]
  ];
  const assessment = [
    ["Why preserve the bell?",["It controls the response","All background noise is equally important","It replaces every spoken line"],0,"The timing instruction depends on this sound."],
    ["Which revision conveys the silent change to an audio-only listener?",["Larger text alone","Describe the switch to All aloud","More colour contrast alone"],1,"The information needs a route into the sound."],
    ["How should a newly spoken description be handled?",["Omit it from captions","Remove the original instruction","Caption it and check the new timing"],2,"Added speech changes the final caption and transcript requirements."],
    ["How can a reviewer check a transcript independently?",["Hide the player and reconstruct the sequence from the text","Count the file size","Check only the title"],0,"Independent reading exposes missing events."],
    ["What if description overlaps the response?",["Speed it up without testing","Revise the timing or extend the shot","Cut the group label"],1,"Allow enough time for both contributions to be understood."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "In a new cut the silent card appears at the same instant as the bell. Propose a revised sequence with one caption cue, one spoken description and a descriptive transcript line. Explain what you would test after changing the timing.";
  const solution = "In the fictional teaching edit, show the card first and describe it aloud before the bell. Caption the new speech and add a timed bell cue. The descriptive transcript should place the change from Leader to All before the bell and group response. W3C guidance on captions and description supports the separate routes. Recheck synchronisation and whether the edit preserves the intended sequence. For a documentary, avoid silently altering event order.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Accessible communication' : 'Which edit meets the stated need?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Choose the edit that directly supplies the missing information through the named route.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev37-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev37-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev37-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev37-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev37-study');
    if (!form) return;
    const output = document.getElementById('ev37-feedback');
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
        const picked = Number(form.elements['ev37-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev37-save">Download my record</button> <button type="button" id="ev37-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev37-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev37-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
