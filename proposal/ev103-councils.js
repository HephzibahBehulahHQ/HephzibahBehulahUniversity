window.EVCouncils = (() => {
  'use strict';
  const moduleId = 'EV103-M2';
  const sources = [
    [
        "Nicaea, 325 · Nicene and Post-Nicene Fathers, series 2, volume 14",
        "https://www.newadvent.org/fathers/3801.htm"
    ],
    [
        "Constantinople, 381 · Nicene and Post-Nicene Fathers, series 2, volume 14",
        "https://www.newadvent.org/fathers/3808.htm"
    ],
    [
        "Chalcedon, 451 · Nicene and Post-Nicene Fathers, series 2, volume 14",
        "https://www.newadvent.org/fathers/3811.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Councils and institutions</h2><p>An archive display claims that one meeting fixed church administration permanently. Build a dated comparison of three institutional decisions.</p>' +
    link(1,'Start councils and institutions') + link(4,'Councils and institutions assessment') + '</section>';

  function opening() {
    return '<h1>What can a council change?</h1><div class="read" id="ev26-open">' +
      '<p>An archive display claims that one meeting fixed church administration permanently. Build a dated comparison of three institutional decisions.</p>' +
      [
    "In 325 Nicaea addressed more than doctrinal language. Canon 4 describes episcopal appointment within a province. Canon 6 invokes established customs for Alexandria and names other regional privileges. Here canon means a council rule. A metropolitan is a bishop with provincial responsibilities.",
    "In 381 Constantinople’s canon 2 limits intervention outside assigned regions and refers to earlier decisions at Nicaea. It makes provision for invitation in discussing ordination and other ministries. Read the general restriction alongside its qualification.",
    "In 451 Chalcedon’s canon 28 appeals to an earlier assembly in Constantinople and links privileges to the city’s imperial standing. The text discusses specific ordination arrangements. These links use the English council texts in the New Advent edition. Focus on the numbered provisions identified here."
].map((p,k)=>'<h2>'+source(k)+'</h2><p>'+p+'</p>').join('') +
      '<details class="ai-day"><summary>Does citing an older council prevent change?</summary><p>An appeal to precedent can support a new specification. Compare what each provision regulates before calling it either repetition or rupture.</p></details>' +
      '<p>The classroom case is fictional. Source summaries are paraphrases. The exercise assesses how you use evidence. No statement of personal belief is required.</p></div>';
  }

  const cases = [
    [
        "325 · Appointment",
        "Nicaea 4 favours participation by the bishops of the province. When attendance is difficult it provides for at least three to assemble with written agreement from absent bishops and metropolitan ratification.",
        "A claim that any three may act alone omits conditions. Record both the ordinary procedure and the exception."
    ],
    [
        "381 · Boundaries",
        "Constantinople 2 recalls earlier regional arrangements and restricts ministers crossing boundaries without invitation.",
        "The invitation clause qualifies a sweeping claim that movement was always forbidden. It does not erase every other requirement."
    ],
    [
        "451 · Privileges",
        "Chalcedon 28 associates the position of Constantinople with imperial institutions and names particular regional responsibilities.",
        "The argument uses political standing as a reason for ecclesiastical arrangements. The text alone cannot establish universal acceptance."
    ],
    [
        "Separate issue from outcome",
        "The three cards concern appointment, boundaries and privileges. They do not form three versions of one identical rule.",
        "A defensible timeline shows continuing appeals to precedent alongside different administrative questions. Reception requires further evidence such as later correspondence."
    ]
];
  function worked() {
    return '<h1>Audit three timeline cards</h1><div class="read" id="ev26-case">' +
      '<p>Draft a response before opening each card. Identify the source, the inference and a limit on the conclusion.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Analysis.</strong> ' + why + '</p></details>').join('') +
      '<p>Revisit your first answer. Which source would you show to a reader who disagrees? Explain one revision.</p></div>';
  }

  const practice = [
    ["Written consent from absent bishops in an appointment procedure.",["Nicaea 4","Constantinople 2","Chalcedon 28"],0,"Nicaea 4 describes consent when assembling everyone is difficult."],
    ["An invitation qualifies a restriction on acting outside a region.",["Nicaea 4","Constantinople 2","Chalcedon 28"],1,"Constantinople 2 includes the invitation clause."],
    ["The imperial senate is relevant to the argument about privilege.",["Nicaea 4","Constantinople 2","Chalcedon 28"],2,"Chalcedon 28 connects civic and ecclesiastical standing."],
    ["At least three assemble under specified conditions.",["Nicaea 4","Constantinople 2","Chalcedon 28"],0,"The exception appears in Nicaea 4."],
    ["An earlier assembly of 150 bishops is invoked in a privilege argument.",["Nicaea 4","Constantinople 2","Chalcedon 28"],2,"Chalcedon 28 invokes that precedent."],
    ["Regional administration in Egypt is addressed alongside restrictions on crossing boundaries.",["Nicaea 4","Constantinople 2","Chalcedon 28"],1,"Constantinople 2 combines these points."]
  ];
  const assessment = [
    ["Which sequence is chronological?",["451, 325, 381","325, 381, 451","381, 451, 325"],1,"Nicaea precedes Constantinople and then Chalcedon."],
    ["What does a canon mean here?",["A council rule","A list of biblical books","An attendance count"],0,"Context determines the sense of the term."],
    ["Which claim exceeds evidence from a rule alone?",["It names a procedure","It appeals to precedent","Everyone implemented it immediately"],2,"Implementation requires separate evidence."],
    ["What is wrong with saying any three bishops suffice?",["The number is never mentioned","Consent and ratification are omitted","The rule describes a meal"],1,"Nicaea 4 adds procedural conditions."],
    ["What best tests reception of the later decision?",["A dated response from an affected community","The modern typeface","The length of the title"],0,"A response may show how an affected community received the decision."]
  ];
  const evidence = 'Respond to the transfer task above. Cite two precise sources or sections, justify a conclusion, address a plausible objection and qualify your claim.';
  const extension = "A student says that a later council citing an earlier one proves that nothing changed. Write a two-date correction. Include a procedural qualification and identify evidence you would seek about implementation.";
  const solution = "In 325 Nicaea 4 described appointment with conditions on limited attendance. In 381 Constantinople 2 invoked earlier arrangements while specifying territorial limits with an invitation clause. Their different concerns make a blanket claim of stasis unsafe. Local appointment records could help test implementation without establishing universal practice.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Councils and institutions' : 'Which provision supports the claim?';
    const prompt = test ? 'Choose the best supported response. Then write an argument using the sources.' :
      'Choose the named provision that directly supplies the detail. Each card refers to one specified canon.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a new case</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the assigned sources only. Keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev26-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev26-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev26-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev26-feedback" aria-live="polite"></section></div>';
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
    const form = document.getElementById('ev26-study');
    if (!form) return;
    const output = document.getElementById('ev26-feedback');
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
        const picked = Number(form.elements['ev26-q' + j].value);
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
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev26-save">Download my record</button> <button type="button" id="ev26-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#ev26-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored case analysis', note.value.trim()] : [])
      ]);
      output.querySelector('#ev26-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
