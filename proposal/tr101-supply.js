window.TRSupply = (() => {
  'use strict';
  const moduleId = 'TR101-M2';
  const sources = [
    [
        "St. Louis Fed · Supply and demand",
        "https://www.stlouisfed.org/publications/page-one-economics/2021/03/01/the-science-of-supply-and-demand"
    ],
    [
        "St. Louis Fed · How prices communicate",
        "https://www.stlouisfed.org/publications/page-one-economics/2013/04/01/prices-the-marketplaces-communication-system"
    ],
    [
        "OpenStax · Demand and supply summary",
        "https://openstax.org/books/principles-economics-3e/pages/3-key-concepts-and-summary"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Supply and demand</h2><p>The stalls have enough bread at one price and a queue at another. How many loaves can actually change hands?</p>' +
    link(1,'Start the bread market') + link(4,'Supply and demand assessment') + '</section>';

  function opening() {
    return '<h1>Two sides of the bread market</h1><div class="read" id="trq-open">' +
      '<p>For one Saturday hour, count the loaves that all buyers would purchase and all bakers would offer at each posted price. These are plans at alternative prices. The market runs only once.</p><h2>Read the schedule</h2><ul><li>€2 per loaf. Buyers want 50 and sellers offer 10.</li><li>€3. Buyers want 40 and sellers offer 20.</li><li>€4. Buyers want 30 and sellers offer 30.</li><li>€5. Buyers want 20 and sellers offer 40.</li><li>€6. Buyers want 10 and sellers offer 50.</li></ul><p>Demand describes how much buyers are willing and able to purchase across prices. Supply records the corresponding seller plans. Moving between rows changes quantity demanded and supplied while other conditions stay fixed.</p><details class="ai-day"><summary>Where do the plans agree?</summary><p>At €4 per loaf both sides plan 30 loaves. That is the equilibrium for these schedules. Actual sales can fall short if some customers and sellers cannot meet.</p></details>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Set €3",
        "Buyers want 40 but only 20 are offered. The gap is 40 − 20 = 20 loaves.",
        "A shortage leaves demand unmet. At most 20 loaves can sell."
    ],
    [
        "Set €4",
        "Demanded and supplied quantities each equal 30 loaves.",
        "The model allows 30 exchanges. Adding the two sides would count each exchange twice."
    ],
    [
        "Set €5",
        "Buyers want 20 and sellers offer 40. The surplus is 40 − 20 = 20 loaves.",
        "The limit is now the buyer side. The same maximum of 20 held at €3 for a different reason."
    ],
    [
        "Change the whole demand schedule",
        "For the festival add 20 loaves to buyer plans at every price. Keep the seller schedule fixed. At €4 buyers now want 50 and sellers offer 30. At €5 both plan 40.",
        "The new equilibrium is €5 and 40 loaves. A change at every price shifts demand. The price control below uses the original schedule."
    ]
];
  function worked() {
    return '<h1>Set a price for one hour</h1><div class="read" id="trq-case"><p>Assume buyers and sellers can meet, loaves are identical and the posted price cannot change during the hour. Each sale needs both a buyer and a seller.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Change one assumption</h2><label>Euros per loaf ' +
      '<select id="trq-input">' + [2,3,4,5,6].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="trq-result" aria-live="polite"></p><p>Compare €3 with €5. The same maximum can hide opposite problems. Now imagine a festival brings 20 extra willing buyers, each wanting one loaf at every price. Find the new balance on paper.</p></section></div>';
  }

  function calculate(value) {
    const demand = 70 - 10 * value;
    const supply = 10 * value - 10;
    const gap = demand === supply ? 'Balanced' : (demand > supply ? 'Shortage ' : 'Surplus ') + Math.abs(demand - supply);
    return 'Loaves per hour. Buyers ' + demand + ' · Sellers ' + supply + '. ' + gap + '. Maximum sales ' + Math.min(demand,supply) + '.';
  }

  const practice = [
    ["At €2 buyers want 50 and sellers offer 10. What is the gap?",["Shortage of 40","Surplus of 40","Shortage of 10"],0,"Demanded quantity exceeds supply by 50 − 10."],
    ["Where do the original plans balance?",["€3 and 20","€5 and 40","€4 and 30"],2,"At €4 both sides plan 30 loaves."],
    ["At €5 buyers want 20 and sellers offer 40. What caps sales?",["The 40 offered","The 20 wanted","The sum of 60"],1,"Every sale needs a buyer."],
    ["Which change shifts the demand schedule?",["Extra festival buyers at every price","Moving from €3 to €4 on the same schedule","Counting a sale twice"],0,"New willing buyers change the quantities at each price."],
    ["With the festival, what happens at €5?",["A surplus of 20","Balance at 40","Balance at 20"],1,"Original demand of 20 rises by 20 to match 40 offered."],
    ["Why might actual sales fall below the maximum?",["Price is in euros","The schedule has five rows","Some buyers arrive after closing"],2,"Trading requires the two sides to meet."]
  ];
  const assessment = [
    ["At a different market 14 units are offered and 19 wanted. What is the shortage?",["33","5","14"],1,"Nineteen minus fourteen gives five units of unmet demand."],
    ["At a fixed price 28 are offered and 12 wanted. How many at most can sell?",["28","16","12"],2,"The smaller quantity caps transactions."],
    ["At €7 both sides plan 18 units. Which claim is justified?",["The schedules balance at 18","The market sells 36","Every resident can afford one"],0,"Both sides describe the same possible 18 exchanges."],
    ["A food festival increases orders at every price. Which schedule changes directly?",["Neither","Demand","Only supply"],1,"An increase in buyer plans at each price shifts demand."],
    ["Two prices permit the same maximum sales. What should the analyst check?",["Only the currency","Only the opening time","Which side has excess quantity at each price"],2,"Sales alone cannot distinguish a shortage from a surplus."]
  ];
  const evidence = 'Write a market note comparing €3 with €5. Cite the case, show each gap and sales limit, then explain how the festival changes the balance and give one limitation.';
  const extension = "Start from €4 and 30 loaves. Compare the festival with a separate case in which sellers offer 20 fewer loaves at every price, down to a minimum of zero. Use the original buyer schedule in this second case. Compare both new equilibria. Which observation would distinguish them?";
  const solution = "At €5 the original buyer and seller quantities are 20 and 40. Extra festival demand gives 40 on both sides. Reduced supply gives 20 on both sides. Price rises to €5 in either case. The quantity relative to 30 distinguishes these two models if the market clears. Simultaneous changes would require more evidence.";
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Supply and demand' : 'Which side limits sales?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'Use the original Saturday schedule unless the festival is specified. The units are loaves per hour at each price.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Can a higher price identify the cause?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="trq-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="trq-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="trq-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="trq-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Open the price board','Try the market questions','Take the supply assessment','Return to the market'];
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
    const control = document.getElementById('trq-input');
    if (control) {
      const result = document.getElementById('trq-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('trq-study');
    if (!form) return;
    const output = document.getElementById('trq-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your market note before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['trq-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check units, direction of each gap, sales cap, revised equilibrium and one limit.' :
        'State which side is limiting at €3 and €5 and explain the shared sales ceiling.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="trq-save">Download my record</button> <button type="button" id="trq-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      output.querySelector('#trq-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, 'Unscored market note', note.value.trim()] : [])
      ]);
      output.querySelector('#trq-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
