window.AIIntegration = (() => {
  'use strict';
  const moduleId = 'AI201-M4';
  const sources = [
    [
        "Node.js · Test runner",
        "https://nodejs.org/api/test.html"
    ],
    [
        "Node.js · Assertions",
        "https://nodejs.org/api/assert.html"
    ],
    [
        "Martin Fowler · Integration Test",
        "https://martinfowler.com/bliki/IntegrationTest.html"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/AI201/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Integration testing</h2><p>A display reports zero seats after a successful quote. Did the room fill exactly, or did an absent field quietly become zero?</p>' +
    link(1,'Start the integration lab') + link(4,'Integration testing assessment') + '</section>';

  function opening() {
    return '<h1>Make the parts prove their agreement</h1><div class="read" id="aix-open">' +
      '<p>Build a small offline application from three parts. The validator accepts only seats from one to eight and available from zero to eight, with exactly those fields and integer values. The quote returns ok and the leftover count if the request fits, otherwise full and the unchanged availability. The display must distinguish zero from an absent count.</p><h2>Choose the test boundary</h2><p>A unit check can give the display a hand-written record. An integration check here passes an invented request through validation, the real local quote and the display together. State exactly which components run and which are simulated. No live service or persistent reservation is involved.</p><p>Write the expected status and count before running the code. A check that derives its expected result by calling the same implementation can reproduce the same mistake. The reference links show testing concepts and optional Node.js tools. This example uses plain JavaScript comparisons.</p><details class="ai-day"><summary>Can a plausible number hide a broken interface?</summary><p>A fallback of zero could hide a missing count on an exact fit. Check that the required field exists and has the right type before trusting the displayed number.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>AI101 or equivalent programming experience is assumed. The examples use JavaScript with invented records. The browser exercise runs offline once the page loads. No real service or account is involved.</p></div>';
  }

  const cases = [
    [
        "Normal request",
        "Two requested from five should yield ok 3 with one quote call.",
        "Compute five minus two independently. A visible number without the status is incomplete evidence."
    ],
    [
        "Two zeros",
        "The exact fit gives ok 0. Requesting one from zero gives full 0. Both invoke the provider once.",
        "A display that checks only the count loses an important distinction."
    ],
    [
        "Invalid input",
        "A text request fails validation before the provider runs. Missing availability also fails.",
        "The user sees invalid and the counter stays zero. A test of only the final message might miss a needless provider call."
    ],
    [
        "Mismatched output",
        "Case 5 replaces remaining with seatsLeft. A display that defaults a missing number to zero would appear correct for this exact fit.",
        "The explicit field check reports contract error. This protects the interface but cannot establish that every in-range number is mathematically correct."
    ]
];
  function worked() {
    return '<h1>Trace a request across three boundaries</h1><div class="read" id="aix-case"><p>Select cases 1 through 6. The first three request two of five, three of three and one of zero. Case 4 sends seats as text. Case 5 repeats the exact fit with an intentionally mismatched provider. Case 6 omits availability. Predict the visible result and the number of quote calls.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Run the cases</h2><label>Case number ' +
      '<select id="aix-input">' + [1,2,3,4,5,6].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="aix-result" aria-live="polite"></p><p>Case 5 intentionally changes a field before display. Detecting the mismatch is the expected result for that test. The other cases use the normal path. Each run resets its counter. The listing uses Object.hasOwn in a modern JavaScript runtime.</p></section>' + "<h2>Run and extend the example</h2><p>The selector runs the same calculation as the function below. In JavaScript, const names a binding, === checks strict equality and arrays start at index zero. Copy the full listing into integration.js and run node integration.js if you already use Node.js. The first failed comparison stops the program. Alternatively, trace each case on paper and compare it with the selector.</p><pre style=\"white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%\"><code>function calculate(value) {\n    function valid(row) {\n      return row !== null &amp;&amp; typeof row === \"object\" &amp;&amp; !Array.isArray(row)\n        &amp;&amp; Object.keys(row).length === 2\n        &amp;&amp; Object.hasOwn(row, \"seats\") &amp;&amp; Object.hasOwn(row, \"available\")\n        &amp;&amp; Number.isInteger(row.seats) &amp;&amp; row.seats &gt;= 1 &amp;&amp; row.seats &lt;= 8\n        &amp;&amp; Number.isInteger(row.available) &amp;&amp; row.available &gt;= 0 &amp;&amp; row.available &lt;= 8;\n    }\n    function quote({seats, available}) {\n      return seats &lt;= available\n        ? {status:\"ok\", remaining:available - seats}\n        : {status:\"full\", remaining:available};\n    }\n    function display(result) {\n      if (![\"ok\",\"full\"].includes(result.status)\n          || !Object.hasOwn(result, \"remaining\")\n          || !Number.isInteger(result.remaining)\n          || result.remaining &lt; 0 || result.remaining &gt; 8) return \"contract error\";\n      return result.status + \" \" + result.remaining;\n    }\n    const rows = [\n      {seats:2, available:5}, {seats:3, available:3},\n      {seats:1, available:0}, {seats:\"3\", available:3},\n      {seats:3, available:3}, {seats:1}\n    ];\n    const row = rows[value - 1];\n    let calls = 0;\n    function run(input) {\n      if (!valid(input)) return \"invalid\";\n      calls++;\n      const output = quote(input);\n      if (value === 5) return display({status:output.status, seatsLeft:output.remaining});\n      return display(output);\n    }\n    return run(row) + \" · calls \" + calls;\n  }\n\nconst expected = [\n  \"ok 3 · calls 1\",\n  \"ok 0 · calls 1\",\n  \"full 0 · calls 1\",\n  \"invalid · calls 0\",\n  \"contract error · calls 1\",\n  \"invalid · calls 0\"\n];\nexpected.forEach((want, index) =&gt; {\n  const actual = calculate(index + 1);\n  if (actual !== want) throw Error(\"Case \" + (index + 1) + \" got \" + actual);\n  console.log(index + 1, actual);\n});\n</code></pre><p>Refactor the injected mismatch into a separate test fixture. Add a wrong but in-range count. Compare the observed text against a hand-calculated expectation to catch a value that the shape check alone accepts. Supply run instructions, test records and a brief version history.</p><p>For the ten-hour module, allow two hours for the reading and source comparison, two for tracing, three for building and checking your own variant and three for the assessment and revision. Record the version, input, expected result, actual result and explanation. Keep your work privately.</p>" + '</div>';
  }

  function calculate(value) {
    function valid(row) {
      return row !== null && typeof row === "object" && !Array.isArray(row)
        && Object.keys(row).length === 2
        && Object.hasOwn(row, "seats") && Object.hasOwn(row, "available")
        && Number.isInteger(row.seats) && row.seats >= 1 && row.seats <= 8
        && Number.isInteger(row.available) && row.available >= 0 && row.available <= 8;
    }
    function quote({seats, available}) {
      return seats <= available
        ? {status:"ok", remaining:available - seats}
        : {status:"full", remaining:available};
    }
    function display(result) {
      if (!["ok","full"].includes(result.status)
          || !Object.hasOwn(result, "remaining")
          || !Number.isInteger(result.remaining)
          || result.remaining < 0 || result.remaining > 8) return "contract error";
      return result.status + " " + result.remaining;
    }
    const rows = [
      {seats:2, available:5}, {seats:3, available:3},
      {seats:1, available:0}, {seats:"3", available:3},
      {seats:3, available:3}, {seats:1}
    ];
    const row = rows[value - 1];
    let calls = 0;
    function run(input) {
      if (!valid(input)) return "invalid";
      calls++;
      const output = quote(input);
      if (value === 5) return display({status:output.status, seatsLeft:output.remaining});
      return display(output);
    }
    return run(row) + " · calls " + calls;
  }

  const practice = [
    ["Two requested and five available.",["ok 3 · calls 1","full 5 · calls 1","invalid · calls 0"],0,"The validated request fits and leaves three."],
    ["A numeric string reaches the validator.",["ok 0 · calls 1","full 0 · calls 1","invalid · calls 0"],2,"The strict validator rejects text before quoting."],
    ["One requested and zero available.",["ok 0 · calls 1","full 0 · calls 1","invalid · calls 0"],1,"Zero availability is valid."],
    ["Missing availability.",["invalid · calls 0","full 0 · calls 1","contract error · calls 1"],0,"The invalid input never reaches the provider."],
    ["Case 5 substitutes seatsLeft for remaining.",["ok 0 · calls 1","contract error · calls 1","invalid · calls 0"],1,"The provider ran before the output was changed."],
    ["What would detect a wrong in-range result?",["The field name alone","The counter alone","An independently predicted count"],2,"A valid type and range cannot establish the expected arithmetic."]
  ];
  const assessment = [
    ["What is the boundary of this integration test?",["A live reservation system","Validation, local quote and display","Only a spelling check"],1,"All three components execute on the normal route."],
    ["What evidence confirms the provider was skipped?",["The invalid result and zero calls","A blank screen","The correct colour"],0,"The counter exposes the internal call path."],
    ["Why include both zero cases?",["To avoid testing field names","To prove persistence","To distinguish a fit from a full room"],2,"Status distinguishes equal numeric outputs."],
    ["Which change can hide a missing count?",["Checking ownership of the field","Substituting zero without a check","Comparing status and count"],1,"A fallback can mask an absent property."],
    ["Which claim exceeds the test evidence?",["A seat was reserved in a real system","An invalid request was blocked in the example","The mismatch was detected"],0,"The model has no persistent booking operation."]
  ];
  const evidence = 'Write an integration report. Identify the boundary, one fixture and three expected and observed outputs. Include the call counts, a mismatch, a proposed correction and a limitation.';
  const extension = "A provider returns ok with remaining 2 when two places were requested from five. Explain which checks pass, which independent assertion fails and how to prevent the mistake from returning.";
  const solution = "The fields and integer bounds pass. The expected count is three, so an independent comparison of ok 3 against ok 2 fails even with one provider call. Preserve the failing input, fix the arithmetic, then rerun the full suite including both zero cases. Record expected and actual output at the reviewed version. This still does not test concurrent reservations.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Integration testing' : 'What does the test establish?';
    const prompt = test ? 'Use the given interface and fictional examples. Check one normal case and one boundary before writing your response.' :
      'Use the stated local pipeline. Every case starts with a fresh call counter.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a changed requirement</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep private data out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="aix-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="aix-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="aix-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="aix-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Run the booking pipeline','Select the test evidence','Take the integration assessment','Return to the pipeline'];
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
    const control = document.getElementById('aix-input');
    if (control) {
      const result = document.getElementById('aix-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('aix-study');
    if (!form) return;
    const output = document.getElementById('aix-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your integration report before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['aix-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check independent predictions, named components, evidence for failure paths and a retest. Keep the runnable listing, version notes, assumptions and report together as a private portfolio.' :
        'Choose a case with zero remaining. Predict how a missing-field fallback could conceal an error.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="aix-save">Download my record</button> <button type="button" id="aix-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#aix-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored integration report', note.value.trim()] : [])
      ]);
      output.querySelector('#aix-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
