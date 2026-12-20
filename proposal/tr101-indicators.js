window.TRIndicators = (() => {
  'use strict';
  const moduleId = 'TR101-M4';
  const sources = [
    [
        "US Bureau of Labor Statistics · CPS definitions",
        "https://www.bls.gov/cps/definitions.htm"
    ],
    [
        "US Bureau of Labor Statistics · Measuring unemployment",
        "https://www.bls.gov/cps/cps_htgm.htm"
    ],
    [
        "US Bureau of Labor Statistics · Seasonal adjustment",
        "https://www.bls.gov/cps/seasonal-adjustment-methodology.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Reading economic indicators</h2><p>A reporter sees unemployment fall and announces more jobs. Can two monthly snapshots support that headline?</p>' +
    link(1,'Start the market report') + link(4,'Reading economic indicators assessment') + '</section>';

  function opening() {
    return '<h1>Did employment rise?</h1><div class="read" id="trd-open">' +
      '<p>A fictional US town market newsletter compares two unadjusted monthly snapshots. Both cover 100 people in the civilian noninstitutional population aged 16 and over. The counts are already classified using US Current Population Survey concepts. They are invented for this exercise.</p><h2>Read the counts before the rates</h2><ul><li>April. 72 employed, 8 unemployed, 20 outside the labour force.</li><li>May. 72 employed, 3 unemployed, 25 outside the labour force.</li></ul><p>The labour force includes employed and unemployed people. Being without work alone does not establish unemployment. The survey generally requires availability and recent active job search, with a specific exception for qualifying temporary layoffs.</p><details class="ai-day"><summary>Who belongs in the April denominator?</summary><p>The labour force is 72 + 8 = 80 people. Divide unemployment by 80. For participation, divide the labour force by all 100 people in scope. For the employment share, divide the employed count by 100.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Check the population",
        "April gives 72 + 8 + 20 = 100. May gives 72 + 3 + 25 = 100.",
        "Confirm that the series use the same geography, age coverage, period length and adjustment basis."
    ],
    [
        "Calculate April",
        "The labour force is 80. Unemployment is 8 ÷ 80 × 100 = 10%. Participation is 80 ÷ 100 × 100 = 80%.",
        "The employment share is 72%. People outside the labour force still count in the population."
    ],
    [
        "Calculate May",
        "The labour force is 75. Unemployment is 3 ÷ 75 × 100 = 4.00%. Participation is 75%.",
        "Unemployment fell six percentage points. Participation fell five percentage points. Employment stayed at 72 people."
    ],
    [
        "Rewrite the headline",
        "Try “Unemployment rate falls as participation drops. Employment count unchanged.”",
        "The figures count people. They do not measure job openings or explain who moved between categories. Seasonal changes may affect adjacent months. Check a longer, comparable series before claiming a trend."
    ]
];
  function worked() {
    return '<h1>Change the denominator</h1><div class="read" id="trd-case"><p>Keep employment at 72 and the population at 100. Shift the number classified as unemployed. The balance belongs outside the labour force.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Change one assumption</h2><label>Unemployed people ' +
      '<select id="trd-input">' + [3,0,6,8,18].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="trd-result" aria-live="polite"></p><p>Compare 0 and 18. Can employment stay unchanged across both cases? These snapshots do not track individuals. They cannot establish why people changed category.</p></section></div>';
  }

  function calculate(value) {
    const force = 72 + value;
    return 'Labour force ' + force + '. Outside ' + (100 - force) + '. Unemployment rate ' + (100 * value / force).toFixed(2) + '%. Participation ' + force + '%. Employment share 72%.';
  }

  const practice = [
    ["What is the April labour force?",["72","80","100"],1,"Add employed and unemployed people."],
    ["Which denominator gives the May unemployment rate?",["75","100","72"],0,"The labour force contains 72 employed and 3 unemployed people."],
    ["What is the May participation rate?",["3%","72%","75%"],2,"Divide the labour force of 75 by the population of 100."],
    ["How far does unemployment fall from 10% to 4%?",["Six percent of the original rate","Six percentage points","Four percentage points"],1,"The difference is six percentage points. Relative to 10% the decrease is 60%."],
    ["Which share stays constant?",["Employment as a share of the population","Labour force participation","Unemployment rate"],0,"Seventy-two of one hundred are employed in both snapshots."],
    ["Which claim exceeds the evidence?",["The labour force shrank","Participation fell","Five specific people stopped searching because of the weather"],2,"Totals cannot identify individual transitions or explain motives."]
  ];
  const stall = [
    'A stall owner says, “Revenue rose, so demand must have grown.” Check the claim using these two fictional records. Each month covers 20 trading days at the same stall.',
    'A · Bread stall ledger, 31 May 2026. April sales were 100 identical loaves at $2 each. May sales were 90 at $2.40 each.',
    'B · Town basket bulletin, 2 June 2026. A fixed basket of household goods has a price index of 100 in April 2026 and 108 in May 2026. Use it to compare what the receipts can buy.',
    'For questions 6 and 7, calculate receipts each month. Convert May receipts to April dollars by multiplying by the April index divided by the May index. Sketch price against quantity and ask whether the two points identify a change in demand.'
  ];
  const transfer = 'For your TR101 portfolio, cite records A and B with their dates. Rewrite the stall headline using the changes in units sold, nominal receipts and buying power. Give a rival explanation and one observation that could help distinguish it. What if the May index were revised to 110?';
  const comparison = 'Model revision. Bread stall ledger (31 May 2026) shows 10% fewer loaves sold and 8% higher receipts. Town basket bulletin (2 June 2026) implies unchanged buying power. Higher flour costs could reduce supply and move sales along a stable demand curve. Check dated supplier invoices and compare quantities customers request at the same price under comparable conditions. Two sales totals cannot isolate demand. At index 110, $216 × 100 ÷ 110 ≈ $196.36 in April dollars, down about 1.82% from $200.';
  const assessment = [
    ["Another town has 90 employed and 10 unemployed among 125 people. What is the unemployment rate?",["8%","80%","10%"],2,"Divide ten by the labour force of one hundred."],
    ["What is participation for the same town with 100 in the labour force out of 125?",["80%","90%","100%"],0,"Divide one hundred by one hundred and twenty-five."],
    ["Two months each show 90 employed in a population of 125. What follows?",["Nobody changed jobs","Employment share stayed at 72%","No employers hired anyone"],1,"Both totals produce 90 ÷ 125 = 72%. Individual changes are unknown."],
    ["Which comparison is best for checking a short-term trend?",["Different age groups with different coverage","One adjusted month and one unadjusted month","A longer series with consistent coverage and adjustment"],2,"Changes in coverage or seasonal treatment can distort a comparison."],
    ["What would support a claim about why people left the labour force?",["Additional evidence about transitions and reasons","The unemployment rate alone","The town population alone"],0,"A reason requires evidence beyond the aggregate counts."],
    ["How did the stall’s receipts change from April to May at the published index?",["Nominal and real receipts both rose 8%","Nominal receipts rose 8% and real receipts stayed level","Real receipts fell 10% because the stall sold fewer loaves"],1,"April receipts were $200 and May receipts were $216. The $16 increase is 8% of $200. At index 108, $216 × 100 ÷ 108 = $200 in April dollars. The 10% drop measures loaves sold."],
    ["Which conclusion about bread demand is defensible?",["A supply contraction could explain a movement along unchanged demand","Higher receipts establish an outward demand shift","Fewer loaves sold establish an inward demand shift"],0,"A higher price and fewer sales fit a movement along an unchanged downward-sloping demand curve. Demand could also have shifted alongside supply. Comparing sales at different prices cannot establish what buyers would request at a common price."]
  ];
  const evidence = 'Write a market brief for the newsletter. Cite the case and a method source. Label the period, population and adjustment. Calculate both unemployment and participation rates, check employment, revise the headline and state a limit.';
  const extension = "Use the same 100 people in both snapshots. In one scenario five unemployed people leave the labour force. Construct another route to the May totals in which five unemployed people find jobs. Name the evidence needed to tell the routes apart.";
  const solution = "Start with 72 employed, 8 unemployed and 20 outside. Five unemployed people take jobs while five previously employed people leave the labour force. The totals are again 72, 3 and 25. Linked observations over time could distinguish these paths. The two snapshots alone cannot.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Reading economic indicators' : 'Which denominator fits?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'Use April counts of 72 employed, 8 unemployed and 20 outside. May counts are 72, 3 and 25. Each snapshot covers 100 people.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Can the same totals hide different movements?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="trd-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => (test && j === 5 ? '<section aria-labelledby="trd-stall"><h2 id="trd-stall">Check the stall headline</h2>' + stall.map(line=>'<p>'+line+'</p>').join('') + '</section>' : '') +
        '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="trd-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + ' ' + transfer + '<textarea name="trd-note" required rows="6" maxlength="2600"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="trd-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Audit the headline','Check the indicators','Take the indicators assessment','Return to the report'];
    return '<div class="read">' + (i===1 ? '' : link(i-1,'Previous lesson')) +
      link(i===4 ? 1 : i+1, next[i]) + (i===4 ? '<a class="ee-link ai-link" href="#/course/TR101">Review the course portfolio →</a>' : '') + '</div>';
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
    const control = document.getElementById('trd-input');
    if (control) {
      const result = document.getElementById('trd-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('trd-study');
    if (!form) return;
    const output = document.getElementById('trd-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your market brief before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['trd-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check sources, denominators, percentage points, wording and one uncertainty. Keep this brief with your earlier stall, price and basket decisions. Explain how each result limits a market claim.' :
        'Try the headline again with six unemployed people. Check employment and participation before writing.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="trd-save">Download my record</button> <button type="button" id="trd-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      if (note) {
        const example = document.createElement('p');
        example.textContent = comparison;
        output.querySelector('p').after(example);
      }
      output.querySelector('#trd-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...(note ? stall : []), ...records, rubric,
        ...(note ? [evidence, extension, transfer, 'Worked answer', solution, comparison, 'Unscored market brief', note.value.trim()] : [])
      ]);
      output.querySelector('#trd-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
