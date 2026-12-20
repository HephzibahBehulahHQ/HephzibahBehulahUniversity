window.TRCosts = (() => {
  'use strict';
  const moduleId = 'TR103-M3';
  const sources = [
    [
        "OpenStax · Unit contribution",
        "https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin"
    ],
    [
        "OpenStax · Break-even units",
        "https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars"
    ],
    [
        "OpenStax · Sensitivity analysis",
        "https://openstax.org/books/principles-managerial-accounting/pages/3-3-perform-break-even-sensitivity-analysis-for-a-single-product-under-changing-business-situations"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Revenue and cost</h2><p>A repair update service could earn €10 per shop each week. Can it cover its weekly costs before it runs out of capacity?</p>' +
    link(1,'Start the service budget') + link(4,'Revenue and cost assessment') + '</section>';

  function opening() {
    return '<h1>What does one shop contribute?</h1><div class="read" id="trc-open">' +
      '<p>A fictional team proposes a weekly update service for bicycle shops. Each subscribed shop receives one standard bundle. Riders pay nothing. A paid shop-week is the unit of sale. Demand at the proposed price remains unknown.</p><h2>One week, one service</h2><ul><li>Assumed price per shop-week is €10.</li><li>Variable messaging and support cost is €4 per shop-week.</li><li>Fixed weekly administration and platform cost is €48, even with no sales.</li><li>Staff can serve at most ten shops per week under these assumptions.</li></ul><p>Revenue is the price times units sold. Variable cost grows with sales. Fixed cost stays unchanged across this range. Contribution is what remains after variable costs to cover fixed costs and then contribute to the operating result.</p><details class="ai-day"><summary>Is all €10 available for fixed costs?</summary><p>Each sale contributes €10 − €4 = €6. Selling one more bundle within capacity improves the weekly result by €6. The weekly fixed charge still applies.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Seven shops",
        "Revenue is 7 × €10 = €70. Total cost is €48 + 7 × €4 = €76.",
        "The €6 shortfall is an operating loss under these assumptions, despite positive revenue."
    ],
    [
        "Find the threshold",
        "Fixed cost divided by contribution per unit is €48 ÷ €6 = 8 shops.",
        "At eight shops, revenue and total cost both equal €80. Break-even means a zero result."
    ],
    [
        "Check the limit",
        "At capacity ten shops contribute 10 × €6 = €60. Subtract €48 once to get €12.",
        "This is a scenario at full use. A staffing limit supplies no evidence that ten shops will buy."
    ],
    [
        "Raise support cost",
        "At a variable cost of €6 each sale contributes €4. Covering €48 requires 12 shops. At ten shops the result is 10 × €4 − €48 = −€8.",
        "Twelve exceeds current capacity. Adding staff could change fixed costs, so the team would need a new model before expanding."
    ]
];
  function worked() {
    return '<h1>How many subscriptions cover the bill?</h1><div class="read" id="trc-case"><p>Assume all bundles are delivered and earned in the same week, without discounts or refunds. Compare volume with capacity. No tax, financing or payment timing is modelled.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Try a different case</h2><label>Shops served this week ' +
      '<select id="trc-input">' + [7,0,8,9,10].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="trc-result" aria-live="polite"></p><p>The selector uses the original €4 variable cost. Now try €6 per shop on paper. Would serving all ten shops still cover the weekly fixed cost?</p></section></div>';
  }

  function calculate(value) {
    const revenue = value * 10;
    const cost = 48 + 4 * value;
    const result = revenue - cost;
    return 'Revenue €' + revenue + '. Cost €' + cost + '. ' + (result < 0 ? 'Loss €' + (-result) : result === 0 ? 'Break-even' : 'Surplus €' + result) + '.';
  }

  const practice = [
    ["Which weekly amount remains at zero sales?",["€0","€4","€48"],2,"The fixed charge applies even at zero volume."],
    ["How much does one sale contribute?",["€6","€10","€14"],0,"Contribution is €10 less €4."],
    ["What is revenue at seven shops?",["€42","€70","€76"],1,"Seven bundles at €10 produce €70 before costs."],
    ["Which volume breaks even?",["Seven","Ten","Eight"],2,"Eight contributions of €6 cover €48."],
    ["What is the weekly result at nine shops?",["€6 surplus","€54 surplus","€6 loss"],0,"Nine contributions total €54 before subtracting €48."],
    ["If variable cost reaches €6, what happens at ten shops?",["€12 surplus","€8 loss","Break-even"],1,"Ten contributions of €4 fall €8 short."]
  ];
  const assessment = [
    ["A different plan charges €12 with €5 variable cost and €45 fixed per week. What is the unit contribution?",["€17","€7","€45"],1,"Subtract only the unit variable cost from price."],
    ["What is the result at six shops with €7 contribution and €45 fixed?",["€3 loss","€3 surplus","€42 surplus"],0,"Six times seven is €42. Fixed cost is €45."],
    ["How many whole shops first cover €45 at €7 each?",["Six","Eight","Seven"],2,"Round up 45 ÷ 7 to seven whole subscriptions. Seven contribute €49, leaving €4."],
    ["What if capacity is only six under this different plan?",["Six guarantees a surplus","The cost-covering volume is infeasible","Fixed costs disappear"],1,"A limit of six prevents reaching seven."],
    ["What is still missing after solving for the threshold?",["Evidence of demand at the proposed price","The ability to promise a return","A reason to ignore costs"],0,"A calculation of required sales cannot show willingness to buy."]
  ];
  const evidence = 'Write a costed proposal using the original shop-week figures. Cite the case, show revenue and costs at a chosen volume, find the threshold, test the higher support cost and explain capacity and demand limits.';
  const extension = "Keep the higher €6 variable cost and €10 price. An assistant raises capacity from ten to fifteen shops and adds €10 to the weekly fixed bill. Find the smallest feasible volume that covers costs. Compare fourteen and fifteen subscriptions before recommending any test.";
  const solution = "Weekly fixed cost becomes €58. Four euros per subscription require 58 ÷ 4 = 14.5, so fifteen whole subscriptions are needed. Fourteen lose €2 and fifteen leave €2. The plan has no spare capacity at the first viable volume. Seek demand evidence and check for additional costs before committing.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Revenue and cost' : 'Which costs move with sales?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'Use €10 revenue and €4 variable cost per shop-week, €48 fixed each week and capacity for ten. Change a figure only when asked.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Does hiring extra support solve the gap?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Do not recruit people or submit real records. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="trc-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="trc-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="trc-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="trc-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Calculate the service result','Check the cost figures','Take the costs assessment','Return to the service budget'];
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
    const control = document.getElementById('trc-input');
    if (control) {
      const result = document.getElementById('trc-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('trc-study');
    if (!form) return;
    const output = document.getElementById('trc-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your costed proposal before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['trc-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check units, fixed cost counted once, unit contribution, capacity and a reason to revise. Label projected sales as assumptions.' :
        'Try a different weekly volume and reconcile revenue minus cost with contribution minus fixed cost.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="trc-save">Download my record</button> <button type="button" id="trc-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#trc-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored costed proposal', note.value.trim()] : [])
      ]);
      output.querySelector('#trc-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
