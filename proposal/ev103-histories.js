window.EVHistories = (() => {
  'use strict';
  const moduleId = 'EV103-M4';
  const sources = [
    [
        "Walters Art Museum · Ethiopian Gospels W.850",
        "https://art.thewalters.org/object/W.850/"
    ],
    [
        "Metropolitan Museum · Kongo Crucifix",
        "https://www.metmuseum.org/art/collection/search/318324"
    ],
    [
        "Metropolitan Museum · The Good Shepherd",
        "https://www.metmuseum.org/art/collection/search/77165"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Global Christian histories</h2><p>An exhibition designer wants a single arrow linking Ethiopia, Kongo and India. Test the proposal against three museum records and build a more careful timeline.</p>' +
    link(1,'Start global christian histories') + link(4,'Global Christian histories assessment') + '</section>';

  function opening() {
    return '<h1>Can three objects tell one story?</h1><div class="read" id="ev28-open">' +
      '<p>An exhibition designer wants a single arrow linking Ethiopia, Kongo and India. Test the proposal against three museum records and build a more careful timeline.</p>' +
      [
    "The Walters dates its Ethiopian Gospels W.850 to the first half of the sixteenth century. The manuscript uses Ge’ez and includes painted parchment pages. Its acquisition in 1998 is part of the history of the collection. Separate language, material, production and ownership.",
    "The Metropolitan Museum attributes this crucifix to a Kongo artist. The Date field gives the sixteenth to seventeenth centuries with later additions. The materials include brass and wood. The commentary places Christian imagery in conversation with existing Kongo uses of the cross. Distinguish that interpretation from material description.",
    "The Metropolitan Museum catalogues this eighteenth-century ivory Good Shepherd as Indo-Portuguese, with Goa or Diu given as alternatives. Retain the uncertainty. A catalogue attribution does not identify a specific workshop or establish how every viewer understood the figure."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Why avoid the arrow?</summary><p>Overlapping dates cannot establish a sequence of borrowing. Even clearly different dates require evidence of contact before a historian can assert transmission.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "Separate making and collecting",
        "The Walters identifies an early sixteenth-century manuscript and a 1998 museum purchase. Its provenance includes changes with unknown acquisition methods.",
        "A history of ownership should preserve gaps. A modern purchase does not date the creation of the book."
    ],
    [
        "Audit a disagreement within a record",
        "The Kongo record’s object date spans the sixteenth and seventeenth centuries with later additions. The commentary also discusses fifteenth-century objects using wording that may imply this example belongs there.",
        "Cite the date field explicitly and flag the discrepancy for curatorial clarification. Avoid silently moving the object to a precise year."
    ],
    [
        "Keep uncertainty visible",
        "The Indian attribution gives Goa or Diu. The material is ivory.",
        "A material can guide research into trade. It cannot alone identify an exact route, the maker’s intentions or where a viewer first encountered this object."
    ],
    [
        "Compare without flattening",
        "A manuscript, a composite crucifix and an ivory figure show different material forms of Christian expression in three settings.",
        "A comparison can ask how local makers worked with inherited forms. A claim of an unbroken route between these particular objects would require additional evidence."
    ]
];
  function worked() {
    return '<h1>Build a timeline with ranges</h1><div class="read" id="ev28-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["A painted manuscript in Ge’ez.",["Ethiopian Gospels","Kongo crucifix","The Good Shepherd"],0,"The Walters record identifies the language and materials."],
    ["The date field includes later additions.",["Ethiopian Gospels","Kongo crucifix","The Good Shepherd"],1,"The Kongo record distinguishes later work."],
    ["The regional attribution leaves two places open.",["Ethiopian Gospels","Kongo crucifix","The Good Shepherd"],2,"The entry names Goa or Diu."],
    ["A 1998 museum purchase is distinguished from production.",["Ethiopian Gospels","Kongo crucifix","The Good Shepherd"],0,"The Walters credits the purchase separately."],
    ["The medium is ivory.",["Ethiopian Gospels","Kongo crucifix","The Good Shepherd"],2,"The Good Shepherd entry names ivory."],
    ["A cross is discussed in relation to earlier regional symbolism.",["Ethiopian Gospels","Kongo crucifix","The Good Shepherd"],1,"The Kongo commentary offers this interpretation."]
  ];
  const assessment = [
    ["Why might the two early production ranges overlap?",["Both objects were purchased together","Both were made in 1998","Both ranges include part of the sixteenth century"],2,"The ranges allow overlap without proving simultaneous production."],
    ["What does the 1998 date identify?",["A museum acquisition","An ancient translation","The exact date of the crucifix"],0,"The Walters separates purchase from manufacture."],
    ["How should a historian handle conflicting dates on one page?",["Choose the earliest without comment","Identify both fields and seek clarification","Average the centuries"],1,"Transparency preserves the source problem."],
    ["What would best support a direct connection between two workshops?",["A similar shape alone","Modern display in one room","Authenticated correspondence identifying the exchange"],2,"A dated record of exchange would address the proposed link."],
    ["Which location label respects the evidence?",["Goa or Diu","Certainly Goa","A named workshop in Diu"],0,"The catalogue leaves alternatives open."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A donor asks for a caption stating that the Ethiopian book inspired the Kongo crucifix and that the crucifix travelled to Goa. Write a critical timeline and a replacement caption. Identify what evidence could strengthen or overturn your account.";
  const solution = "W.850 belongs to the first half of the sixteenth century. The Met date field for the Kongo work gives a partly overlapping range and later additions. The eighteenth-century ivory is associated with Goa or Diu. A caption can compare three material expressions without asserting a route. A dated commission, shipping record or workshop correspondence could support a narrower connection.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Global Christian histories' : 'Which collection record supports the detail?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Match the detail to its specific object record. The selected catalogue entries are the scope of the comparison.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev28-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev28-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev28-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev28-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev28-study');
    if (!form) return;
    const output = document.getElementById('ev28-feedback');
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
        const picked = Number(form.elements['ev28-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev28-save">Download my record</button> <button type="button" id="ev28-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev28-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev28-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
