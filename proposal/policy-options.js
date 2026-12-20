window.PolicyOptionsStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO103/PO103-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Policy options</h2><p>Two proposals fit a spending limit. Which one best meets the stated objective, and when would your choice change?</p>'+link(1,'Start module 3')+link(4,'Check your options brief')+'</section>';
  const source = 'https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK HM Treasury, The Green Book (2026), chapters 5 and 6, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. The classroom decision rule is fictional and covers only part of a public appraisal.</p>';
  const scenario = '<section class="ai-day"><h2>Harbour permit office · Fictional June 2030</h2><p>Compare one month and the same 100 complete applications. A timely decision takes at most ten working days. Existing arrangements are forecast to deliver 80 timely decisions. All costs below are additional monthly spending in fictional budget units.</p><ul><li>A · A checklist and staff coaching cost 200 and forecast 90 timely decisions.</li><li>B · A second review team costs 400 and forecasts 94 timely decisions.</li><li>C · An online-only desk costs 150 and forecasts 95 timely decisions.</li></ul><p>Choose at most one change. The board requires assisted phone access and permits up to 400 additional units. A and B keep phone access. Among feasible options maximise timely decisions. Break ties with lower spending.</p></section>';
  const reading = `<h1>What choices belong on the table?</h1><div class="read">
    <p>A manager proposes opening a second review team. The board asks whether improving forms might prevent repeat reviews in the first place. These alternatives act on different parts of the process.</p>
    <h2>Start with mechanisms</h2>
    <p>Write the desired outcome before listing options. A checklist could reduce missing information. Extra staff could relieve a queue. Either could fail if the true delay is an external verification step. Ask what evidence would distinguish those mechanisms.</p>
    <p>Use business as usual as the reference case. Include likely changes in demand and staffing in that forecast. Create a broad list of alternatives before screening for minimum requirements. Record why an option is excluded so a low headline price does not silently override an access obligation.</p>
    <details class="ai-day" id="option-scope"><summary>Is the cheapest cost per improvement always the preferred option?</summary><p>No. One rule might minimise the cost of achieving a fixed target. Another might maximise improvements under a spending cap. State the decision rule and examine who gains and who bears costs.</p></details>
    <p>Compare all options over the same period. Separate resource costs, service effects, uncertainty and distributional consequences. A single ratio cannot capture all four.</p>${reference}</div>`;
  const worked = `<h1>Compare the shortlist</h1><div class="read">${scenario}
    <p>C has the highest forecast but removes the required assisted channel. Exclude C under the stated rule. Existing arrangements, A and B remain available. B fits the cap exactly and has the highest feasible forecast.</p>
    <details class="ai-day" id="option-total"><summary>How much does the move from A to B buy?</summary><p>Compared with existing arrangements, A adds ten timely decisions. The cost per additional timely decision is 200 ÷ 10 = 20 units. B adds fourteen at 400 ÷ 14, about 28.57 units each. Moving from A to B adds four at an extra 200, or 50 units for each further timely decision.</p></details>
    <h2>Explain why the ranking can change</h2>
    <p>The board’s stated rule favours B. If instead the board wanted the cheapest feasible way to reach at least 90 timely decisions, A would win. Both use the same forecasts. The objective changes.</p>
    <p>Next hold the original objective fixed. If B produced only 90 timely decisions, A would tie on service and win on cost. B needs at least 91 whole timely decisions to outperform A. Check whether hiring delays could put that forecast at risk.</p>
    <p>The figures omit staff strain, application complexity and uneven effects across users. Before implementation, ask for a staffing plan, comparable pilot data and outcomes by channel. The forecast does not prove that the action caused an improvement.</p>${reference}</div>`;
  const quiz = [
    ['What should the extra decisions be compared with?', ['The 80 forecast under existing arrangements','An office with no applications','The previous month without checking demand'], 0, 'The business-as-usual forecast supplies the same-period comparison.'],
    ['Why is C excluded?', ['Its extra spending exceeds 400','It produces fewer than 80 timely decisions','It removes required phone access'], 2, 'The access condition applies before ranking the forecasts.'],
    ['How many extra timely decisions does A forecast relative to the reference case?', ['Ninety','Ten','Twenty'], 1, 'Subtract the reference forecast of 80 from 90.'],
    ['At the original forecasts, what is the additional cost per extra timely decision moving from A to B?', ['50 units','20 units','400 units'], 0, 'The cost difference is 200. The outcome difference is four. Divide 200 by four.'],
    ['If B also forecasts 90 timely decisions, what does the stated rule select?', ['B because its budget is larger','C because it has the highest forecast','A because its cost is lower at the same outcome'], 2, 'A ties B on the objective, costs less and keeps assisted access.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="option-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Stress-test the forecast</h1><div class="read">'+scenario+
      '<p>Replace only B’s original forecast with a new estimate. Keep costs, phone access, the spending cap and the tie rule fixed. Identify the preferred option.</p>'+privacy+
      '<form class="ai-form" id="option-lab">'+choices('forecast','Revised B forecast',['88 timely decisions','90 timely decisions','94 timely decisions'])+
      choices('result','Which proposal meets the rule best?',['A · Checklist','B · Review team','C · Online only'])+
      '<button>Check the shortlist</button></form><section class="ai-form" id="option-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Policy options · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="option-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an options brief. Cite the case and guidance. Explain the constraint, compare incremental costs and results, show when your ranking changes and identify one missing effect and evidence request.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="option-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Compare the shortlist','Stress-test the forecast','Check your reasoning','Review policy options'];
    return '<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,next[i])+'</div>';
  }

  function report(panel, title, lines, guidance, file, note) {
    panel.replaceChildren();
    function add(tag, text) {
      const node = document.createElement(tag);
      node.textContent = text;
      panel.append(node);
      return node;
    }
    const heading = add('h2', title);
    heading.tabIndex = -1;
    lines.forEach(line=>add('p',line));
    add('p',guidance);
    const record = ['Hephzibah Behulah University · PO103-M3 · Policy options · Independent practice only',title,
      'Fictional Harbour, June 2030 · Baseline 80/100. A costs 200 for 90. B costs 400 for 94 before revision. C removes phone access.',
      'HM Treasury · The Green Book 2026 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO103-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#option-lab');
    if (lab) {
      const results = document.querySelector('#option-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const b = [88,90,94][Number(lab.elements['option-forecast'].value)];
        const choice = 'ABC'[Number(lab.elements['option-result'].value)];
        const best = b>90?'B':'A';
        const lines = [
          'Your prediction · '+choice+'. '+(choice===best?'Correct.':'Review the access condition and compare feasible outcomes first.'),
          'B forecast · '+b+'/100. B adds '+(b-80)+' timely decisions over the reference case.',
          'C fails the phone access requirement. Both A and B fit the budget.',
          b<90?'A costs less and delivers more on these estimates.':b===90?'A and B tie on outcomes. A costs 200 less.':'B adds '+(b-90)+' over A at '+(200/(b-90))+' units per further timely decision.'
        ];
        report(results,'Preferred option · '+best,lines,'Change the forecast and identify the first whole number at which B wins. Which evidence would make that forecast credible?','options');
      };
    }
    const form = document.querySelector('#option-quiz');
    if (form) {
      const feedback = document.querySelector('#option-feedback');
      const note = form.querySelector('textarea');
      form.oninput = () => { note.setCustomValidity(''); feedback.replaceChildren(); };
      form.onsubmit = event => {
        event.preventDefault();
        if (!note.value.trim()) {
          note.setCustomValidity('Write your brief before checking.');
          note.reportValidity();
          return;
        }
        let score = 0;
        const lines = quiz.map(([q,answers,key,why],j)=>{
          const answer = Number(form.elements['option-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can reproduce the incremental comparison, trace both sources and understand the limits of the ranking. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
