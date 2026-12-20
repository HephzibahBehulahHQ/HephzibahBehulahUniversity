window.TRInflation = (() => {
  'use strict';
  const moduleId = 'TR101-M3';
  const sources = [
    [
        "European Central Bank · Inflation",
        "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_inflation.en.html"
    ],
    [
        "US Bureau of Labor Statistics · Purchasing power",
        "https://www.bls.gov/cpi/factsheets/purchasing-power-constant-dollars.htm"
    ],
    [
        "US Bureau of Labor Statistics · CPI questions",
        "https://www.bls.gov/cpi/questions-and-answers.htm"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Inflation and purchasing power</h2><p>A weekly allowance rises by €10. Why does it cover less of the same shopping list?</p>' +
    link(1,'Start the basket study') + link(4,'Inflation and purchasing power assessment') + '</section>';

  function opening() {
    return '<h1>Two receipts, one list</h1><div class="read" id="tri-open">' +
      '<p>Jo compares prices for the same quantities and quality one year apart. Use this small basket to learn how an index works. Official consumer price indices cover many more items and use published methods and weights.</p><h2>Price per item</h2><ul><li>Four loaves at €2 each last year and €2.50 now.</li><li>Two bags of rice at €4 each in both years.</li><li>One box of fruit at €4 in both years.</li></ul><p>Inflation describes a broad increase in prices over time. One changing price can move this tiny basket. It cannot establish inflation across an economy.</p><details class="ai-day"><summary>Why does the whole basket rise less than bread?</summary><p>Bread rises 25%. Its original cost of €8 was 40% of the €20 basket. Everything else stays fixed. The same list now costs €22, a rise of 10%.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Price the fixed quantities",
        "Last year 4 × 2 + 2 × 4 + 4 = €20. This year 4 × 2.50 + 2 × 4 + 4 = €22.",
        "Using one of each would change the weights and answer a different question."
    ],
    [
        "Build an index",
        "Set last year to 100. This year 100 × 22 ÷ 20 = 110. The percentage change is (22 − 20) ÷ 20 × 100 = 10%.",
        "The index level is 110. Prices rose 10% over the year."
    ],
    [
        "Convert today’s money",
        "The allowance rose 5%. At original prices, €210 × 20 ÷ 22 is approximately €190.91. Compared with €200, that is a change of about −4.55%.",
        "Use the ratio 1.05 ÷ 1.10 before subtracting one. Subtracting the two rates gives only an approximation."
    ],
    [
        "Find the amount that preserves buying power",
        "Last year €200 bought ten baskets. This year ten cost 10 × €22 = €220.",
        "Keeping purchasing power constant for this list requires the same proportional rise as the basket. Other households may buy different quantities."
    ]
];
  function worked() {
    return '<h1>Will the allowance keep up?</h1><div class="read" id="tri-case"><p>The weekly amount rises from €200 to €210 over the same year. Compare what the money could buy using the original basket as a unit.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Change one assumption</h2><label>Current weekly euros ' +
      '<select id="tri-input">' + [210,200,220,242].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="tri-result" aria-live="polite"></p><p>Keep the original €200 and both basket prices fixed. Compare each current amount. A fractional basket expresses buying power, even where individual items are indivisible. Round only the final result.</p></section></div>';
  }

  function calculate(value) {
    const real = value * 20 / 22;
    const change = (real / 200 - 1) * 100;
    return 'At original prices €' + real.toFixed(2) + '. Change in buying power ' + change.toFixed(2) + '%. Equivalent baskets ' + (value / 22).toFixed(2) + '.';
  }

  const practice = [
    ["What is the new index?",["10","110","120"],1,"Multiply 100 by 22 ÷ 20."],
    ["How much did the basket price rise in percent?",["10%","2%","110%"],0,"Divide the change of €2 by the original €20."],
    ["Which amount now buys the same as €200 before?",["€200","€210","€220"],2,"Ten baskets now cost €220."],
    ["What is €210 now worth at original prices?",["€231","€190.91","€210"],1,"Multiply €210 by 20 ÷ 22."],
    ["What if the allowance stays at €200?",["Buying power falls about 9.09%","Buying power rises 10%","Buying power stays constant"],0,"The new to old quantity ratio is 20 ÷ 22."],
    ["Why can two households experience different changes?",["All baskets have equal weights","Index values are amounts in euros","Their purchases differ"],2,"Different spending patterns give different weights to price changes."]
  ];
  const assessment = [
    ["A different fixed basket rises from €40 to €50. What is the rate?",["10%","20%","25%"],2,"The increase of €10 is a quarter of the original price."],
    ["What now preserves the buying power of €160 when the basket moves from €40 to €50?",["€200","€170","€160"],0,"Four baskets now cost €200."],
    ["An index moves from 120 to 126. What is the change?",["6%","5%","26%"],1,"An index gain of six points divided by 120 is 5%."],
    ["Inflation falls from 6% to 2% in successive years. What happens to the price level in year two?",["It rises more slowly","It falls 4%","It returns to its starting point"],0,"A positive rate still raises the price level."],
    ["Which conclusion fits one town stall receipt?",["It measures national inflation","It describes all consumers","It documents one basket at those prices"],2,"A broader claim needs representative prices and spending weights."]
  ];
  const evidence = 'Write a basket note. Cite the case, state the quantities and comparison period, calculate the basket rate and convert €210 into original euros. Try a different allowance and explain one limitation.';
  const extension = "A second household originally spends €20 on two loaves at €2 and €16 of other items. Only bread rises to €2.50. Compare its basket rate and the effect of a 5% allowance rise with the original household. Explain why a single average can hide this difference.";
  const solution = "The second basket rises to €21, or 5%. A 5% allowance increase preserves its buying power. The first basket rises 10%, leaving a real decrease of about 4.55%. The same bread price change has a different effect because the original bread shares are 20% and 40%. Neither basket measures a whole population.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Inflation and purchasing power' : 'What happens to buying power?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'Use a basket costing €20 then €22, with a base index of 100. Round final amounts to two decimal places when needed.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Whose basket loses more?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="tri-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="tri-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="tri-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="tri-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Compare the two receipts','Try the basket questions','Take the inflation assessment','Return to the receipts'];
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
    const control = document.getElementById('tri-input');
    if (control) {
      const result = document.getElementById('tri-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('tri-study');
    if (!form) return;
    const output = document.getElementById('tri-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your basket note before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['tri-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check weights, price ratio, comparison year, units, rounding and the scope of the conclusion.' :
        'Recheck the comparison using an unchanged allowance. Explain why the loss differs from the percentage price rise.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="tri-save">Download my record</button> <button type="button" id="tri-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#tri-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored basket note', note.value.trim()] : [])
      ]);
      output.querySelector('#tri-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
