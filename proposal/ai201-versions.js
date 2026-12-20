window.AIVersions = (() => {
  'use strict';
  const moduleId = 'AI201-M3';
  const sources = [
    [
        "Pro Git · Recording changes",
        "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
    ],
    [
        "Pro Git · Branches in a nutshell",
        "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
    ],
    [
        "Pro Git · Basic branching and merging",
        "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/AI201/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Version control</h2><p>Two teams edit separate files. Each branch passes its own check. Why can the combined code still print a missing seat count?</p>' +
    link(1,'Start the history review') + link(4,'Version control assessment') + '</section>';

  function opening() {
    return '<h1>A clean merge with a broken result</h1><div class="read" id="aig-open">' +
      '<p>Our fictional project has a provider file and a display file. A commit records a snapshot and refers to its parent history. A branch name points to a commit and can move as new work is recorded. Keep a diagram of the names and arrows. No repository commands are needed for this exercise.</p><h2>Three views</h2><p>The working tree contains current edits. The index holds the staged snapshot for the next ordinary commit. The current commit supplies the last recorded version on this branch. If you stage an edit and then change the file again, the second edit remains outside that staged snapshot until staged.</p><p>In a practice repository, git status summarises changes, git diff shows unstaged differences against the index for tracked content and git diff --staged compares the index with the current commit. Review both comparisons before claiming what a snapshot includes.</p><details class="ai-day"><summary>Does a successful textual merge prove compatibility?</summary><p>A merge can combine changed files without understanding that a caller requires a particular field. Run a behavioural check on the combined snapshot.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>AI101 or equivalent programming experience is assumed. The examples use JavaScript with invented records. The browser exercise runs offline once the page loads. No real service or account is involved.</p></div>';
  }

  const cases = [
    [
        "A · Establish the base",
        "A supports remaining, the public field, and seatsLeft, an older alias. The old display reads seatsLeft. Both hold three for the example.",
        "The version-one contract still requires remaining. One old display cannot prove the whole contract."
    ],
    [
        "B and C · Work diverges",
        "B mistakenly removes remaining from the provider. C independently switches the display from seatsLeft to remaining. Neither changes the other file.",
        "B passes its old display check despite breaking the documented interface. C passes against the original provider."
    ],
    [
        "D · Combine the files",
        "The merged provider returns only seatsLeft while the display reads remaining. The property is missing.",
        "No competing edits to one line are needed. Test a known request across the combined parts before accepting the change."
    ],
    [
        "E · Correct and review",
        "Restore remaining alongside the older name. Retain the updated display and add tests for both expected callers.",
        "Plan a later removal of seatsLeft only after checking remaining consumers. Document compatibility and keep the repair distinct in the history."
    ]
];
  function worked() {
    return '<h1>Trace a two-parent merge</h1><div class="read" id="aig-case"><p>Select snapshots in order. Case 1 is base A. Cases 2 and 3 are sibling commits B and C. Case 4 is merge D with both parents. Case 5 is repair E on D. The JavaScript model selects the provider fields and the consumer field for each snapshot. It simulates data flow without invoking Git.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Run the cases</h2><label>Snapshot case ' +
      '<select id="aig-input">' + [1,2,3,4,5].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="aig-result" aria-live="polite"></p><p>Only one end-to-end example is shown. Passing it says nothing about an empty room or an exact fit. The old alias is a temporary migration detail in this exercise.</p></section>' + "<h2>Run and extend the example</h2><p>The selector runs the same calculation as the function below. In JavaScript, const names a binding, === checks strict equality and arrays start at index zero. Copy the full listing into versions.js and run node versions.js if you already use Node.js. The first failed comparison stops the program. Alternatively, trace each case on paper and compare it with the selector.</p><pre style=\"white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%\"><code>function calculate(value) {\n    const both = {remaining:3, seatsLeft:3};\n    const renamed = {seatsLeft:3};\n    const snapshots = [\n      [\"A\", both, \"seatsLeft\"],\n      [\"B\", renamed, \"seatsLeft\"],\n      [\"C\", both, \"remaining\"],\n      [\"D\", renamed, \"remaining\"],\n      [\"E\", both, \"remaining\"]\n    ];\n    const [id, provider, field] = snapshots[value - 1];\n    const actual = provider[field];\n    return id + (actual === 3 ? \" · pass 3\" : \" · missing \" + field);\n  }\n\nconst expected = [\n  \"A · pass 3\",\n  \"B · pass 3\",\n  \"C · pass 3\",\n  \"D · missing remaining\",\n  \"E · pass 3\"\n];\nexpected.forEach((want, index) =&gt; {\n  const actual = calculate(index + 1);\n  if (actual !== want) throw Error(\"Case \" + (index + 1) + \" got \" + actual);\n  console.log(index + 1, actual);\n});\n</code></pre><p>Draw A to B and A to C, then B and C to D, then D to E. Build a test matrix for both caller fields at each snapshot. Extend it to include zero remaining. Document a safe order for retiring the temporary alias.</p><p>For the ten-hour module, allow two hours for the reading and source comparison, two for tracing, three for building and checking your own variant and three for the assessment and revision. Record the version, input, expected result, actual result and explanation. Keep your work privately.</p>" + '</div>';
  }

  function calculate(value) {
    const both = {remaining:3, seatsLeft:3};
    const renamed = {seatsLeft:3};
    const snapshots = [
      ["A", both, "seatsLeft"],
      ["B", renamed, "seatsLeft"],
      ["C", both, "remaining"],
      ["D", renamed, "remaining"],
      ["E", both, "remaining"]
    ];
    const [id, provider, field] = snapshots[value - 1];
    const actual = provider[field];
    return id + (actual === 3 ? " · pass 3" : " · missing " + field);
  }

  const practice = [
    ["Where is a new edit before staging?",["Working tree","Index","Recorded commit"],0,"The working copy reflects the edit first."],
    ["Which snapshot supplies the next ordinary commit without extra flags?",["Remote issue","Index","A second branch"],1,"The staged snapshot is represented by the index."],
    ["Which object records the project snapshot and parent references?",["Directory listing","Branch name alone","Commit"],2,"A commit records a tree reference and parent information."],
    ["Which comparison checks tracked edits made after staging?",["git diff --staged","git diff","A release title"],1,"The default diff compares tracked working changes to the index."],
    ["Which comparison inspects staged changes against the current commit?",["git diff --staged","A screenshot","Only the current branch name"],0,"The staged comparison shows what is prepared."],
    ["Which item can move forward to name a new commit?",["An old immutable snapshot","A stored tree object","A branch reference"],2,"A branch is a movable reference."]
  ];
  const assessment = [
    ["Which pair shares A as its immediate parent?",["B and C","D and E","A and E"],0,"Both sibling snapshots branch from A."],
    ["Why does B pass its local display example?",["It supports every documented field","It still provides seatsLeft","It tests the merged display"],1,"The old display reads the retained alias."],
    ["What fails at D?",["Every file is missing","A cannot have two children","The new display expects remaining"],2,"The combined provider lacks the required field."],
    ["Which test would have identified the defect already at B?",["Check the public remaining field","Check only the old display","Read only the branch name"],0,"The public field is absent from B."],
    ["What should precede removing the legacy alias?",["An assumption that all users upgraded","Checks of dependent callers and a migration plan","A change of colours"],1,"Compatibility concerns other callers as well as this display."]
  ];
  const evidence = 'Write a review note with parent links, one expected and actual output, the first contract violation, the first visible combined failure and a compatibility test for the repair.';
  const extension = "An intern stages the provider repair, then adds a zero-seat test without staging that test. The working example now passes. Explain what the next ordinary commit contains and how a reviewer can verify the exact proposed snapshot.";
  const solution = "The staged provider repair is prepared for the commit. The later test edit is absent. Compare staged and unstaged changes, include the intended test, then execute checks against the resulting recorded snapshot in a clean review environment. Record the snapshot identity and outputs. A working-tree pass cannot establish what an earlier staged snapshot contains.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Version control' : 'Which view answers the question?';
    const prompt = test ? 'Use the given interface and fictional examples. Check one normal case and one boundary before writing your response.' :
      'Choose the most direct view of an ordinary tracked file in the fictional project. No commands need to be executed.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a changed requirement</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep private data out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="aig-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="aig-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="aig-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="aig-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Replay the snapshots','Classify the changes','Take the version assessment','Return to the history'];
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
    const control = document.getElementById('aig-input');
    if (control) {
      const result = document.getElementById('aig-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('aig-study');
    if (!form) return;
    const output = document.getElementById('aig-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your review note before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['aig-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check B versus D, the two distinct files, the staged snapshot and the evidence needed to retire an alias.' :
        'Distinguish a textual conflict from a cross-file behaviour change. Give one test for each concern.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="aig-save">Download my record</button> <button type="button" id="aig-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#aig-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored review note', note.value.trim()] : [])
      ]);
      output.querySelector('#aig-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
