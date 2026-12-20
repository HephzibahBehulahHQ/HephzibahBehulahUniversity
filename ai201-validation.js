window.AIValidation = (() => {
  'use strict';
  const moduleId = 'AI201-M2';
  const sources = [
    [
        "MDN · Number.isInteger",
        "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger"
    ],
    [
        "JSON Schema · Numeric types",
        "https://json-schema.org/understanding-json-schema/reference/numeric"
    ],
    [
        "JSON Schema · Object properties",
        "https://json-schema.org/understanding-json-schema/reference/object"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/AI201/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Data validation</h2><p>A request for three seats arrives as the text “3”. Another requests three when only two remain. Should these produce the same result?</p>' +
    link(1,'Start the validation study') + link(4,'Data validation assessment') + '</section>';

  function opening() {
    return '<h1>Reject the record or decline the request?</h1><div class="read" id="aiv-open">' +
      '<p>Work with invented, already parsed JSON values. Define the boundary before calling the booking quote. Accept a non-array object with exactly two own fields, seats and available. Require integer numbers from 1 to 8 for seats and from 0 to 8 for available, inclusive. Ignore field order. Return the first error in this order: shape, seats, available.</p><h2>Boundary versus business rule</h2><p>For a valid record, compare the counts. Too few places gives full, a normal outcome. Invalid data never reaches that comparison. In this example a successful record produces ok. These are diagnostic labels for the exercise. The full quote interface would also return remaining.</p><p>Number.isInteger checks a numeric value without turning text into a number. The bounds are separate. A missing property, a null value and zero may require different treatment. Define the policy explicitly so another team can test it.</p><details class="ai-day"><summary>Is zero always invalid?</summary><p>Zero availability is valid. Zero requested seats is outside the contract. A common rule that rejects every zero would hide a genuinely full room.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>AI101 or equivalent programming experience is assumed. The examples use JavaScript with invented records. The browser exercise runs offline once the page loads. No real service or account is involved.</p></div>';
  }

  const cases = [
    [
        "Check structure",
        "A record with seats but no available field fails shape before either number is checked.",
        "A required field and its permitted values are distinct constraints."
    ],
    [
        "Check type",
        "A text value containing 3 has a possible numeric interpretation. The strict input rule rejects it.",
        "Converting values silently would change the contract. Document conversion separately if needed."
    ],
    [
        "Check the business outcome",
        "One seat requested with zero available passes validation and returns full.",
        "Counting this as a malformed row would inflate the data error rate and hide unmet demand."
    ],
    [
        "Check competing failures",
        "A record with requested zero and availability nine violates both bounds.",
        "The stated order returns seats first. A system that reports all problems would need a different documented result shape."
    ]
];
  function worked() {
    return '<h1>Trace the first failed condition</h1><div class="read" id="aiv-case"><p>Cases 1–8 respectively use an exact fit, a numeric string, no available places, zero requested, a missing field, a fractional request, an extra field and an out-of-range availability. Predict the first return before choosing the case.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Run the cases</h2><label>Case number ' +
      '<select id="aiv-input">' + [1,2,3,4,5,6,7,8].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="aiv-result" aria-live="polite"></p><p>The example validates already parsed values. It cannot recover whether an integer was originally written with a decimal point. If original spelling matters, preserve the original text separately.</p></section>' + "<h2>Run and extend the example</h2><p>The selector runs the same calculation as the function below. In JavaScript, const names a binding, === checks strict equality and arrays start at index zero. Copy the full listing into validation.js and run node validation.js if you already use Node.js. The first failed comparison stops the program. Alternatively, trace each case on paper and compare it with the selector.</p><pre style=\"white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%\"><code>function calculate(value) {\n    function check(row) {\n      if (!row || typeof row !== \"object\" || Array.isArray(row)) return \"shape\";\n      const keys = Object.keys(row);\n      if (keys.length !== 2 || !keys.includes(\"seats\") || !keys.includes(\"available\")) return \"shape\";\n      const valid = (n, min) =&gt; Number.isInteger(n) &amp;&amp; n &gt;= min &amp;&amp; n &lt;= 8;\n      if (!valid(row.seats, 1)) return \"seats\";\n      if (!valid(row.available, 0)) return \"available\";\n      return row.seats &lt;= row.available ? \"ok\" : \"full\";\n    }\n    const rows = [\n      {seats:3, available:3}, {seats:\"3\", available:3},\n      {seats:1, available:0}, {seats:0, available:4},\n      {seats:3}, {seats:1.5, available:2},\n      {seats:2, available:2, label:\"A\"}, {seats:2, available:9}\n    ];\n    return check(rows[value - 1]);\n  }\n\nconst expected = [\n  \"ok\",\n  \"seats\",\n  \"full\",\n  \"seats\",\n  \"shape\",\n  \"seats\",\n  \"shape\",\n  \"available\"\n];\nexpected.forEach((want, index) =&gt; {\n  const actual = calculate(index + 1);\n  if (actual !== want) throw Error(\"Case \" + (index + 1) + \" got \" + actual);\n  console.log(index + 1, actual);\n});\n</code></pre><p>Extend the list with null, an empty array, an upper-bound pair and a row in which both numbers are wrong. Add one expected result per row. Change the order of the field checks and identify which case detects the change.</p><p>For the ten-hour module, allow two hours for the reading and source comparison, two for tracing, three for building and checking your own variant and three for the assessment and revision. Record the version, input, expected result, actual result and explanation. Keep your work privately.</p>" + '</div>';
  }

  function calculate(value) {
    function check(row) {
      if (!row || typeof row !== "object" || Array.isArray(row)) return "shape";
      const keys = Object.keys(row);
      if (keys.length !== 2 || !keys.includes("seats") || !keys.includes("available")) return "shape";
      const valid = (n, min) => Number.isInteger(n) && n >= min && n <= 8;
      if (!valid(row.seats, 1)) return "seats";
      if (!valid(row.available, 0)) return "available";
      return row.seats <= row.available ? "ok" : "full";
    }
    const rows = [
      {seats:3, available:3}, {seats:"3", available:3},
      {seats:1, available:0}, {seats:0, available:4},
      {seats:3}, {seats:1.5, available:2},
      {seats:2, available:2, label:"A"}, {seats:2, available:9}
    ];
    return check(rows[value - 1]);
  }

  const practice = [
    ["Requested 1 and available 0.",["Invalid","Valid and full","Valid and ok"],1,"Zero available is allowed."],
    ["Requested text “4” and available 8.",["Invalid","Valid and full","Valid and ok"],0,"Text fails the numeric check."],
    ["Requested 8 and available 8.",["Invalid","Valid and full","Valid and ok"],2,"Both upper bounds are inclusive."],
    ["The required fields and one extra field.",["Invalid","Valid and full","Valid and ok"],0,"The stipulated object shape is closed."],
    ["Requested 2 and available 6.",["Invalid","Valid and full","Valid and ok"],2,"The values are in range and fit."],
    ["Requested 8 and available 7.",["Invalid","Valid and full","Valid and ok"],1,"The data is valid but capacity is insufficient."]
  ];
  const assessment = [
    ["Which pair tests both sides of the lower seats boundary with availability 8?",["3 and 4","7 and 8","0 and 1"],2,"Zero fails and one passes."],
    ["What does a fractional numeric request fail?",["Integer check","Field presence","Object membership"],0,"The field exists but the numeric value is fractional."],
    ["Both fields are present. Requested 0 and available 9. Which error appears first?",["available","seats","shape"],1,"The seats check precedes the availability check."],
    ["Why keep full distinct from malformed?",["To hide demand","To skip all checks","To measure service demand separately from data quality"],2,"The counts describe different operational problems."],
    ["What can the parsed value alone establish about 3 versus 3.0?",["Both can represent the same number","The original spelling is recoverable","The second is always text"],0,"Parsing may discard formatting."]
  ];
  const evidence = 'Write a validation report. Identify the first failing rule in two examples. Include an exact boundary, a valid full result and a test that reveals a changed assumption.';
  const extension = "A spreadsheet export supplies all counts as text. Design a separate adapter while preserving the original strict interface. Specify accepted spelling, rejection behaviour and tests for a blank, a decimal and an out-of-range count.";
  const solution = "One policy accepts only a single digit from 1 through 8 for seats and 0 through 8 for availability before conversion. Reject blanks, 3.0 and 9 with a field-specific note. Retain the strict validator after conversion. Show that text 3 works through the adapter while the direct strict call still rejects it. Alternative formatting rules require explicit tests.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Data validation' : 'Which outcome is justified?';
    const prompt = test ? 'Use the given interface and fictional examples. Check one normal case and one boundary before writing your response.' :
      'Apply the strict two-field rule. Assume numeric values unless explicitly labelled as text.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Transfer to a changed requirement</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep private data out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="aiv-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="aiv-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="aiv-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="aiv-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Run the validation cases','Classify the outcomes','Take the validation assessment','Return to the input rules'];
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
    const control = document.getElementById('aiv-input');
    if (control) {
      const result = document.getElementById('aiv-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('aiv-study');
    if (!form) return;
    const output = document.getElementById('aiv-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your validation report before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['aiv-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check structure, numeric type, bounds, first failure and separate reporting of valid refusals.' :
        'Choose a case with two invalid fields. Explain how returning every error would change the caller’s contract.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="aiv-save">Download my record</button> <button type="button" id="aiv-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#aiv-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored validation report', note.value.trim()] : [])
      ]);
      output.querySelector('#aiv-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
