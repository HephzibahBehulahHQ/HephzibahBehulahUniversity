window.TRAssumptions = (() => {
  'use strict';
  const moduleId = 'TR103-M4';
  const sources = [
    [
        "GOV.UK · Plan user research",
        "https://www.gov.uk/service-manual/user-research/plan-round-of-user-research"
    ],
    [
        "GOV.UK · Moderated usability tests",
        "https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing"
    ],
    [
        "GOV.UK · Usability benchmarking",
        "https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/TR103/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Testing assumptions</h2><p>Nine correct decisions out of ten sounds promising. What if the remaining message sends someone on a wasted journey?</p>' +
    link(1,'Start the message test') + link(4,'Testing assumptions assessment') + '</section>';

  function opening() {
    return '<h1>Would you leave home?</h1><div class="read" id="tra-open">' +
      '<p>A fictional repair shop has drafted collection messages. The team thinks riders can decide whether to travel from the wording alone. This is a question about comprehension. A different test would be needed to establish whether a shop will pay.</p><h2>Set a rule before opening the log</h2><p>Use ten invented message tasks. Give each a known shop status. Ask what the reader would do next, without explaining the message. Count the first unaided decision. Include abandoned tasks in the ten.</p><ul><li>A correct decision matches the verified status.</li><li>A false-ready error means a reader would travel even though the bike is still being repaired.</li><li>Advance to another supervised exercise only if at least eight decisions are correct and no false-ready error occurs. Otherwise revise first.</li></ul><details class="ai-day"><summary>Why use two conditions?</summary><p>The eight-correct target checks general clarity. A separate rule protects against sending someone too early. These thresholds are classroom choices. They do not establish that a real service is ready.</p></details><p>Use only the supplied fictional tasks. No real messages, participants or customer records are needed.</p>' +
      '<h2>Reading desk</h2><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') +
      '</ul><p>The sources explain the method. All figures here are fictional classroom data. This exercise offers no personal financial advice.</p></div>';
  }

  const cases = [
    [
        "Check the task wording",
        "The invented message says the repair is in the final queue. The shop record says the bike is still in the workshop. The reader decides to travel.",
        "The first decision is wrong, even if a later explanation clears it up. Try an explicit instruction to wait for collection confirmation."
    ],
    [
        "Reconstruct version A",
        "Tasks 1 to 5 correctly say travel for ready bikes. Tasks 6 to 9 correctly say wait. Task 10 is the queue message and prompts travel too early.",
        "The total is 5 + 4 + 1 = 10. Correct decisions are 9 ÷ 10 = 90%."
    ],
    [
        "Apply both conditions",
        "Nine correct clears the count target. The false-ready count is one. Revise the message before advancing.",
        "A high percentage cannot cancel the second rule. Keep the failed case in the record."
    ],
    [
        "Review hypothetical version B",
        "Ten comparable tasks give eight correct, one unnecessary wait and one abandonment. No reader chooses to travel for an unfinished bike.",
        "Eight of ten and zero false-ready errors meet both conditions. Investigate the two remaining difficulties in another supervised exercise. These small logs cannot prove the revision caused a change."
    ]
];
  function worked() {
    return '<h1>Read the result before changing the rule</h1><div class="read" id="tra-case"><p>Use the same ten invented tasks throughout. A prompt asking what someone would do next leaves room for uncertainty. Asking them to confirm the bike is ready would suggest an answer.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Check.</strong> ' + why + '</p></details>').join('') +
      '<section class="ai-form"><h2>Try a different case</h2><label>Correct decisions after revision, with no false-ready errors ' +
      '<select id="tra-input">' + [7,8,9,10].map(v=>'<option>'+v+'</option>').join('') + '</select></label>' +
      '<p id="tra-result" aria-live="polite"></p><p>These alternatives assume zero false-ready errors. In a separate case with nine correct decisions, change the remaining outcome to a false-ready error. The second condition now blocks advancement.</p></section></div>';
  }

  function calculate(value) {
    const verdict = value >= 8 ? 'Plan another supervised test' : 'Revise first';
    return value * 10 + '% correct. Other outcomes ' + (10 - value) + '. ' + verdict + '.';
  }

  const practice = [
    ["Seven correct, no false-ready errors.",["Revise","Advance","Publish immediately"],0,"Seven falls below eight."],
    ["Nine correct, one false-ready error.",["Advance","Revise","Remove the last task"],1,"One false-ready error breaches the second condition."],
    ["Eight correct, one unnecessary wait, one abandonment.",["Discard the abandonment","Launch","Advance"],2,"Both conditions are met. Keep the abandoned task in the denominator."],
    ["Which prompt avoids suggesting the answer?",["What would you do next?","It is ready, right?","Would you agree the design is clear?"],0,"An open prompt allows the reader to interpret the message."],
    ["The reader becomes correct after coaching. What counts?",["Only the coached response","The first unaided decision","Two successful tasks"],1,"The rule specifies first unaided decisions."],
    ["What does a correct reading show?",["Payment intent","No future errors","Task comprehension in this exercise"],2,"A wording test measures interpretation, within its limits."]
  ];
  const assessment = [
    ["Which claim can this test address?",["Every shop will subscribe","Readers can interpret the status in these tasks","The service will always earn money"],1,"The observed task is deciding whether to travel."],
    ["Nine correct in ten with one premature trip. What next?",["Revise and retest","Ignore the exceptional case","Declare success"],0,"Premature travel breaches the stated rule."],
    ["Eight correct, one wrong and one abandoned. What percentage is correct?",["88.89%","90%","80%"],2,"An abandoned task remains among the ten started."],
    ["Which record makes the decision checkable?",["Only the final percentage","Version, rule, task counts, exceptions and decision","Only favourable comments"],1,"The reader needs to reconstruct both checks."],
    ["What should accompany a revised design?",["A named role, deadline and repeatable follow-up check","A promise of sales","A deleted original result"],0,"Keep earlier evidence and state who will check the change and when."]
  ];
  const modelPrompt = 'Assume the revised message changes weekly support work. Use the fictional Module 3 service. Each paying shop buys one €10 bundle per week. Fixed costs stay at €48 for up to ten shops. The original variable cost was €4 per shop. Replace that cost with the selected total, including support. Assume no refunds or discounts.';
  const challenge = 'Predict the highest variable cost that still covers all costs at ten shops. Compare €5.20 with €5.30, then try nine shops at €5. Explain which assumption fails and propose a separate test of paid demand. Include your conclusion in the delivery plan.';
  const euros = cents => (cents<0?'−':'') + '€' + (Math.abs(cents)/100).toFixed(2);
  const model = '<fieldset><legend>Would a clearer message cover its costs?</legend><p>'+modelPrompt+'</p><p>'+challenge+'</p>'+
    '<label>Paying shops in one week <select id="tra-shops">'+[10,9,8,7,0].map(n=>'<option>'+n+'</option>').join('')+'</select></label>'+
    '<label>Total variable cost per shop <select id="tra-unit">'+[400,500,520,530,600,1000,1100].map(n=>'<option value="'+n+'">'+euros(n)+'</option>').join('')+'</select></label>'+
    '<p role="status" id="tra-model"></p><details class="ai-day"><summary>How to check the arithmetic</summary><p>Subtract unit cost from price. Multiply the contribution by paying shops and subtract €48 once. For positive contributions, divide €48 by the contribution and round up to a whole shop. Compare that threshold with capacity.</p></details>'+
    '<a class="ee-link" href="#/lesson/TR103/TR103-M3-L2" target="_blank" rel="noopener">Review the Module 3 cost model ↗</a></fieldset>';
  function sensitivity(units,cost) {
    const contribution=1000-cost, result=units*contribution-4800;
    const required=contribution>0?Math.ceil(4800/contribution):null;
    const threshold=required===null?'No volume covers fixed costs at this contribution.':
      'Minimum to cover costs under unchanged rates · '+required+' shops. '+
      (required>10?'Beyond capacity. The current model stops at ten.':
        units<required?'Within capacity, but the selected sales fall short.':
        result===0?'Exactly break-even.':'The selected sales cover costs.');
    return units+' paying shops at '+euros(cost)+' variable cost each. Contribution per shop '+euros(contribution)+
      '. Weekly result '+euros(result)+'. '+threshold;
  }
  const modelAnswer = 'Ten shops must contribute €4.80 each to cover €48. The maximum unit cost at capacity is €10 − €4.80 = €5.20. At €5.30, ten shops lose €1 and the theoretical threshold is eleven, outside capacity. At €5, nine shops contribute €45 and lose €3. A tenth paying shop would cover costs. Version B tests comprehension. It supplies no count of paying shops. A separate fictional order log could compare paid bundles at €10 with the required count. Recheck support costs under that workload.';
  const evidence = 'Write a delivery plan for the fictional shop. Cite version A and B counts and the rule, name one change, assign a role and review date, and state what would stop the next step. Identify a separate business assumption still untested.';
  const extension = "Version B has eight correct decisions, one unnecessary wait and one abandonment. Suppose one of the eight correct records cannot be verified. Keep all ten started tasks in scope. Bound the correct rate and decide whether to advance.";
  const solution = "Seven verified successes give a lower bound of 70%. If the disputed task was correct, the upper bound is 80%. It might also hide a premature trip. Hold the decision, document the gap and recover or repeat the task under the agreed protocol. Dropping the disputed record would change the denominator.";
  const editor = 'https://adigunfreedoceditor.hephzibahbehulah.com/#studio';
  const workshop = `<details class="ai-day" id="tra-brief">
    <summary>Optional workshop · Write a decision brief</summary>
    <p>The repair shop manager has a minute to decide whether to test another message. Lead with your recommendation. Use fictional information only. This workshop is ungraded.</p>
    <ol>
      <li><strong>Draft.</strong> Use the delivery plan above. Include both test results, the disputed record, the weekly cost scenario and the condition for proceeding. Choose a responsible role and review date.</li>
      <li><strong>Save.</strong> Download the brief before leaving. It includes your current plan and selected costs. Open the text file in a text editor. Keep the original and save a revised copy, or follow the DOCX steps below.</li>
    </ol>
    <button type="button" id="tra-draft">Download brief as text</button>
    <p id="tra-draft-status" role="status"></p>
    <h3>Make an editable DOCX</h3>
    <p><a class="ee-link" href="${editor}" target="_blank" rel="noopener noreferrer">Open AdigunFreeDocEditor ↗</a> in a new tab. Guest time is limited. The link carries no answers. Use the text route if the editor is unavailable.</p>
    <ol>
      <li>Choose <strong>New → Blank Docs</strong>. Copy the fictional brief from your text file. Put the decision in bold and give the cost calculation its own paragraph.</li>
      <li>Choose <strong>File → Export DOCX</strong>. Give the downloaded file a distinct name. In a fresh Studio tab choose <strong>Open</strong> and select that file. Check the decision, formatting, euro amounts and denominator against your original.</li>
      <li>Revise one sentence so the manager can distinguish comprehension from willingness to pay. Export the revision under a new name.</li>
    </ol>
    <p>Return here with either version. Record the change below, then check your evidence and download your record. The record includes your explanation, without attaching either document.</p>
    <label>What did you verify after reopening, what changed and why?
      <textarea id="tra-revision" maxlength="800" rows="4"></textarea>
    </label>
    <details><summary>Compare a revision</summary><p>“Riders understood it, so shops will buy it” becomes “The rider test measures interpretation. Before budgeting for sales, check how many shops order a bundle at the proposed price.” The revision names the missing evidence.</p></details>
  </details>`;
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Testing assumptions' : 'Which decision follows the rule?';
    const prompt = test ? 'Use the fictional figures given in each question. Check units and assumptions before choosing.' :
      'Use ten started tasks, a minimum of eight correct decisions and zero false-ready errors. Advance means another supervised exercise only.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      (test ? '<h2>Would the verdict survive a missing result?</h2><p>' + extension + '</p><p>Include your reasoning in the written response. Compare it with the worked answer after checking.</p>' : '') +
      '<p>Only choices are scored. Each valid check counts as one attempt on this page. Leaving resets the count. This exercise carries no credit. Use the fictional exercise only. Keep personal and financial details out. Do not recruit people or submit real records. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="tra-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="tra-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? model + '<label>' + evidence + '<textarea name="tra-note" required rows="6" maxlength="1800"></textarea></label>' + workshop : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my answers') + '</button></form>' +
      '<section class="ai-form" id="tra-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Audit the test log','Review the decisions','Take the assumptions assessment','Return to the message test'];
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
    const control = document.getElementById('tra-input');
    if (control) {
      const result = document.getElementById('tra-result');
      control.onchange = () => { result.textContent = calculate(Number(control.value)); };
      control.onchange();
      return;
    }
    const form = document.getElementById('tra-study');
    if (!form) return;
    const output = document.getElementById('tra-feedback');
    const note = form.querySelector('textarea');
    const items = note ? assessment : practice;
    const estimate = document.getElementById('tra-model');
    if (estimate) {
      const status=document.getElementById('tra-draft-status');
      form.addEventListener('input',()=>{status.textContent=''});
      document.getElementById('tra-draft').onclick=()=>{
        if(!note.value.trim()){
          status.textContent='Write a delivery plan above before saving your brief.';
          note.focus();
          return;
        }
        const revision=document.getElementById('tra-revision').value.trim();
        save('brief', ['TR103 · Repair shop decision brief · Fictional case',note.value.trim(),
          'Weekly cost scenario',estimate.textContent,
          ...(revision?['Revision note',revision]:[])]);
        status.textContent='Download requested. Check your downloads before leaving this page.';
      };
      const shops=document.getElementById('tra-shops'),unit=document.getElementById('tra-unit');
      shops.onchange=unit.onchange=()=>{
        clear();
        estimate.textContent=sensitivity(Number(shops.value),Number(unit.value));
      };
      shops.onchange();
    }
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your delivery plan before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['tra-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      attempts += 1;
      const progress = 'Attempt ' + attempts + (previous === null ? '' : ' · Previous score ' + previous + '/' + items.length);
      previous = score;
      const rubric = note ? 'Your note is unscored. Check versions, denominators, both criteria, decision, responsibility, deadline and limitations. Assemble a business case with the rider problem, value claim, weekly cost model and this auditable plan.' :
        'Choose a failed task and explain why it changes the decision. Keep the original result visible when proposing a revision.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="tra-save">Download my record</button> <button type="button" id="tra-retry">Try again</button>';
      output.querySelector('h2').textContent = heading + ' · ' + progress;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric + (note ? ' Worked answer. ' + solution : '');
      if (note) {
        const comparison=document.createElement('p');
        comparison.textContent='Cost comparison. '+modelAnswer;
        output.insertBefore(comparison,output.querySelector('#tra-save'));
      }
      output.querySelector('#tra-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', progress, ...records, rubric,
        ...(note ? [evidence, extension, 'Worked answer', solution, modelPrompt, challenge, 'Selected scenario', estimate.textContent, modelAnswer, 'Unscored delivery plan', note.value.trim(), 'Brief revision · Optional, ungraded', document.getElementById('tra-revision').value.trim() || 'No revision recorded.'] : [])
      ]);
      output.querySelector('#tra-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
