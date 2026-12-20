window.TRScarcity = (() => {
  'use strict';
  const moduleId = 'TR101-M1';
  const sources = [
    [
        "St. Louis Fed · Opportunity cost",
        "https://www.stlouisfed.org/open-vault/2020/january/real-life-examples-opportunity-cost"
    ],
    [
        "Page One Economics · Money and missed opportunities",
        "https://fraser.stlouisfed.org/title/page-one-economics-5939/money-missed-opportunities-701261/content/fulltext/frbsl-pageone-201910-money-missed-opportunities"
    ],
    [
        "St. Louis Fed · Thinking like an economist",
        "https://www.stlouisfed.org/open-vault/2020/march/three-ways-think-like-an-economist"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Scarcity and opportunity cost</h2><p>One oven, one hour and three orders. Which order would you take, and what would you give up?</p>' +
    link(1,'Start the market stall') + link(4,'Scarcity and opportunity cost assessment') + '</section>';

  function opening() {
    return '<h1>The last oven slot</h1><div class="read" id="trs-open">' +
      '<p>At a town market, Jo has one oven slot before closing. Each order takes the full hour. Each order is available once and confirmed if accepted. There is no second oven and no later slot. An idle oven earns zero.</p><h2>Compare like with like</h2><ul><li>Bread brings €42 and uses €12 of ingredients.</li><li>Rolls bring €35 and use €11.</li><li>Cakes bring €46 and use €28.</li></ul><p>Jo wants the highest contribution towards common costs. Subtract the ingredients used only for that order. Assume every other cost and the time required are identical. These contributions do not measure total profit.</p><p>Scarcity means the available resource cannot serve every use. The opportunity cost of an order is the value of the best feasible alternative Jo gives up. Rank the alternatives after setting aside the chosen job.</p><details class="ai-day"><summary>If Jo takes bread, what is lost?</summary><p>Rolls contribute €24. Cakes contribute €18. Rolls are the best remaining option. Adding both amounts would assume two hours were available.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Remove the order-specific costs",
        "Bread yields 42 − 12 = €30. Rolls yield 35 − 11 = €24. Cakes yield 46 − 28 = €18.",
        "The biggest receipt belongs to cakes, yet cakes leave the smallest contribution."
    ],
    [
        "Find the next best use",
        "With bread in the oven, the best unused job is rolls at €24.",
        "The opportunity cost is €24. Both unused jobs compete for the same slot."
    ],
    [
        "Measure the advantage",
        "Bread leaves 30 − 24 = €6 more than rolls.",
        "The €6 difference measures the advantage of choosing bread. The alternative itself is worth €24."
    ],
    [
        "Test the break-even point between jobs",
        "At €18 for bread ingredients, bread contributes 42 − 18 = €24.",
        "A tie leaves no advantage. Choosing either still means giving up the other €24 use."
    ]
];
  function worked() {
    return '<h1>What if the price of ingredients changes?</h1><div class="read" id="trs-case"><p>Keep the orders fixed. Estimate the best job before checking the arithmetic.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Change one assumption</h2><label>Bread ingredients in euros ' +
      '<select id="trs-input">' + [12,18,22,28].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="trs-result" aria-live="polite"></p><p>Only the cost of making bread changes. At what cost do rolls and bread tie? Explain why cakes eventually become the best alternative to rolls.</p></section></div>';
  }

  function calculate(value) {
    const bread = 42 - value;
    const winner = bread > 24 ? 'Bread' : bread === 24 ? 'Tie' : 'Rolls';
    return 'Bread €' + bread + ' · Rolls €24 · Cakes €18. ' + winner + '. Opportunity cost of choosing rolls is €' + Math.max(bread,18) + '.';
  }

  const practice = [
    ["Which resource stops Jo accepting all orders?",["The number of customers","One oven slot","The number of recipes"],1,"Every job needs the full hour in the same oven."],
    ["What is the opportunity cost of bread?",["€24","€42","€6"],0,"Only one alternative could use the slot. Rolls yield €24."],
    ["What would choosing cakes forgo?",["€18","€24","€30"],2,"Bread is still possible if cakes are declined."],
    ["How much more does bread contribute than rolls?",["€6","€24","€30"],0,"Subtract €24 from €30."],
    ["At €22 of bread ingredients which job contributes most?",["Bread","Rolls","Cakes"],1,"Bread falls to €20. Rolls stay at €24."],
    ["At €28 of bread ingredients what is the best alternative to rolls?",["Bread","Leaving the oven idle","Cakes"],2,"Cakes at €18 beat bread at €14 and idle at zero."]
  ];
  const assessment = [
    ["A different stall can take one job. Net contributions are €16, €13 and €9. What is given up by taking €16?",["€22","€13","€3"],1,"The best other job contributes €13."],
    ["Two feasible jobs each contribute €17. What does choosing one forgo?",["€17","Zero","€34"],0,"The advantage is zero but the other use is still valuable."],
    ["A job contributes €28 and the next best contributes €19. What is the advantage?",["€19","€47","€9"],2,"Subtract the next best contribution from €28."],
    ["The €19 job becomes impossible and the only other job contributes €11. What is the revised opportunity cost of the €28 job?",["€19","€11","€28"],1,"Exclude unavailable alternatives."],
    ["What limits this comparison?",["It assumes equal time and comparable other costs","The highest receipt always wins","A tie removes scarcity"],0,"Unequal durations could change which combinations are feasible."]
  ];
  const evidence = 'Write a decision note for Jo. Cite the case, compare two net contributions, distinguish the opportunity cost and advantage, then change one ingredient cost and explain your revision.';
  const extension = "Return to the original contributions of €30, €24 and €18. Each order is available once. One more hour costs €21, with no other changes. Decide whether to buy it. State the highest fee you would pay and repeat the decision if bread ingredients rise to €28.";
  const solution = "With one hour choose bread for €30. Two hours allow bread and rolls for €54 before the fee. The extra hour adds €24, so paying €21 improves the result by €3. At €24 the team is indifferent. When bread contributes €14, choose rolls first and cakes second. That extra hour adds only €18. Paying €21 would reduce the result by €3. The value of capacity depends on the next feasible use.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Scarcity and opportunity cost' : 'Which alternative counts?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'Use the original €12 bread cost unless a question changes it. Each job takes the only slot.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>What is a second hour worth?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="trs-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="trs-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="trs-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="trs-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Compare the three jobs','Try the stall decisions','Take the scarcity assessment','Return to the stall'];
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
    const control = document.getElementById('trs-input');
    if (control) {
      const result = document.getElementById('trs-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('trs-study');
    if (!form) return;
    const output = document.getElementById('trs-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your decision note before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['trs-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check the figures, units, next best feasible job, difference and revised assumption.' :
        'Recalculate the opportunity cost of rolls once bread ingredients reach €28.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="trs-save">Download my record</button> <button type="button" id="trs-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#trs-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored decision note', note.value.trim()] : [])
      ]);
      output.querySelector('#trs-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
