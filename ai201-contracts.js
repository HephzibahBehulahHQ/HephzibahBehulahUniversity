window.AIContracts = (() => {
  'use strict';
  const moduleId = 'AI201-M1';
  const sources = [
    [
        "MDN · API",
        "https://developer.mozilla.org/en-US/docs/Glossary/API"
    ],
    [
        "MDN · Functions",
        "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"
    ],
    [
        "JSON Schema · Object properties",
        "https://json-schema.org/understanding-json-schema/reference/object"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/AI201/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Interfaces and contracts</h2><p>Two teams share a workshop booking tool. What can one team change without breaking the other team’s code?</p>' +
    link(1,'Start the booking contract') + link(4,'Interfaces and contracts assessment') + '</section>';

  function opening() {
    return '<h1>Quote a place without booking it</h1><div class="read" id="aic-open">' +
      '<p>An application programming interface (API) is the surface one program offers another. Our API is a local function called quote. A caller supplies the requested seats and current availability. The provider reports a possible outcome. Calling quote never reserves a place.</p><h2>Version one</h2><p>For this first exercise both inputs are already checked whole numbers. Requested seats range from one to eight. Availability ranges from zero to eight. If seats fit, return status ok and the number that would remain. Otherwise return status full and the unchanged availability. Always include both status and remaining. Leave the input unchanged.</p><p>These are preconditions, postconditions and a restriction on side effects. Field names and meanings are observable. The choice of internal variable names is private. A schema can specify required fields, but a separate behavioural check should verify the arithmetic and absence of mutation.</p><details class="ai-day"><summary>Can two quotes both succeed for the same last place?</summary><p>Two independent quotes can each see one available place. A quote only describes a snapshot. A real reservation would need a separate operation that checks current capacity when committing.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>AI101 or equivalent programming experience is assumed. The examples use JavaScript with invented records. The browser exercise runs offline once the page loads. No real service or account is involved.</p></div>';
  }

  const cases = [
    [
        "Trace a normal request",
        "Two requested against five available leaves three in a successful quote.",
        "The caller receives a calculation. The original availability is still five."
    ],
    [
        "Probe equality",
        "With three requested and three available, equality satisfies the condition. The result is ok with zero remaining.",
        "A strict less-than comparison would reject this valid boundary."
    ],
    [
        "Keep failure meaningful",
        "Four requested against three available returns full and three remaining.",
        "Returning a negative seat count would describe a different contract."
    ],
    [
        "Evaluate a change",
        "Renaming remaining to seatsLeft without preserving the old name leaves an existing caller reading a missing property.",
        "Preserve the field for existing callers or plan an explicit transition. Test the original consumer against the revision."
    ]
];
  function worked() {
    return '<h1>Read the caller’s view</h1><div class="read" id="aic-case"><p>Select a case number. Each starts from a fresh snapshot. Case 1 requests two of five, case 2 requests three of three, case 3 requests four of three and case 4 requests one of zero.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Run the cases</h2><label>Case number ' +
      '<select id="aic-input">' + [1,2,3,4].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="aic-result" aria-live="polite"></p><p>Compare cases 2 and 4. Both return zero remaining. Only the status distinguishes an exact fit from a full room.</p></section>' + "<h2>Run and extend the example</h2><p>The selector runs the same calculation as the function below. In JavaScript, const names a binding, === checks strict equality and arrays start at index zero. Copy the full listing into contracts.js and run node contracts.js if you already use Node.js. The first failed comparison stops the program. Alternatively, trace each case on paper and compare it with the selector.</p><pre style=\"white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%\"><code>function calculate(value) {\n    function quote({seats, available}) {\n      const fits = seats &lt;= available;\n      return {\n        status: fits ? \"ok\" : \"full\",\n        remaining: fits ? available - seats : available\n      };\n    }\n    const pairs = [[2,5],[3,3],[4,3],[1,0]];\n    const [seats, available] = pairs[value - 1];\n    const request = Object.freeze({seats, available});\n    const result = quote(request);\n    return result.status + \" · remaining \" + result.remaining;\n  }\n\nconst expected = [\n  \"ok · remaining 3\",\n  \"ok · remaining 0\",\n  \"full · remaining 3\",\n  \"full · remaining 0\"\n];\nexpected.forEach((want, index) =&gt; {\n  const actual = calculate(index + 1);\n  if (actual !== want) throw Error(\"Case \" + (index + 1) + \" got \" + actual);\n  console.log(index + 1, actual);\n});\n</code></pre><p>Build an independent caller that checks both fields. Replace the less-than-or-equal comparison with strict less-than in a copy. Predict the failing case, explain the failure, then restore the contract. Document how callers should handle an extra optional field.</p><p>For the ten-hour module, allow two hours for the reading and source comparison, two for tracing, three for building and checking your own variant and three for the assessment and revision. Record the version, input, expected result, actual result and explanation. Keep your work privately.</p>" + '</div>';
  }

  function calculate(value) {
    function quote({seats, available}) {
      const fits = seats <= available;
      return {
        status: fits ? "ok" : "full",
        remaining: fits ? available - seats : available
      };
    }
    const pairs = [[2,5],[3,3],[4,3],[1,0]];
    const [seats, available] = pairs[value - 1];
    const request = Object.freeze({seats, available});
    const result = quote(request);
    return result.status + " · remaining " + result.remaining;
  }

  const practice = [
    ["Requested seats must be a whole number from one through eight.",["Precondition","Result guarantee","Internal choice"],0,"This is assumed before the call."],
    ["A full result preserves the available count.",["Internal choice","Precondition","Result guarantee"],2,"This describes the observable return value."],
    ["The provider calls a local variable fits.",["Precondition","Internal choice","Result guarantee"],1,"The caller never relies on that local name."],
    ["Availability is supplied as a whole number.",["Precondition","Result guarantee","Return field"],0,"This restricts the allowed inputs."],
    ["A successful result includes remaining.",["Internal name","Return guarantee","Optional suggestion"],1,"Both fields are required by the contract."],
    ["Two quotes on unchanged inputs leave the input unchanged.",["Required mutation","New booking","Side-effect restriction"],2,"The function only computes a result."]
  ];
  const assessment = [
    ["With eight requested and eight available, which result is correct?",["full and eight","ok and zero","ok and eight"],1,"Eight fits exactly."],
    ["What would expose an accidental strict less-than comparison?",["Three requested from three","One requested from eight","Four requested from one"],0,"Only equality distinguishes the comparisons."],
    ["What can break an existing reader of remaining?",["A new comment","A local variable rename","Removing the field"],2,"The reader relies on that public field."],
    ["Which claim exceeds this contract?",["A successful quote guarantees a reservation","A quote can report zero remaining","The input should stay unchanged"],0,"No state is committed by the operation."],
    ["Why check status as well as remaining?",["The status is a password","Zero occurs for both success and failure","Zero is always an error"],1,"A full room and an exact fit can both display zero."]
  ];
  const evidence = 'Write a contract review identifying inputs, return fields, side effects and one counterexample. Include an expected result, the observed result and a revision.';
  const extension = "A caller rejects any response with more than two properties. The provider wants to add an optional room label. Explain whether old clients will work, propose a transition and design a two-version test.";
  const solution = "An extra property may be harmless for tolerant readers but breaks this strict caller whenever sent. Keep the two-field response for the existing interface. Test the original caller there and a revised caller on a separate opt-in response. Include the same exact-fit input to isolate the shape change from the calculation.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Interfaces and contracts' : 'Which contract element?';
    const prompt = test ? 'Use the given interface and fictional examples. Check one normal case and one boundary before writing your response.' :
      'Classify each item by its role in the agreed version-one interface.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a changed requirement</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep private data out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="aic-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="aic-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="aic-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="aic-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Trace a booking quote','Review contract choices','Take the contract assessment','Return to the contract'];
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
    const control = document.getElementById('aic-input');
    if (control) {
      const result = document.getElementById('aic-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('aic-study');
    if (!form) return;
    const output = document.getElementById('aic-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your contract review before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['aic-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check the exact-fit boundary, the unchanged input and one existing consumer. Explain what remains outside the contract.' :
        'Construct a pair of responses with equal remaining values but different status.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="aic-save">Download my record</button> <button type="button" id="aic-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#aic-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored contract review', note.value.trim()] : [])
      ]);
      output.querySelector('#aic-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
