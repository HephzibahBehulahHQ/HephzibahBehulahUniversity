window.DistributionStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO203/PO203-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Distributional effects</h2><p>The average journey gets shorter. Why might twenty passengers still object?</p>'+link(1,'Start module 3')+link(4,'Check your distribution brief')+'</section>';
  const source = 'https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK HM Treasury, The Green Book (2026), chapter 7 on distributional and place-based analysis, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. This fictional exercise covers one outcome only.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Reed Bay · Monday morning in 2030</h2><p>Compare a proposed express bus with the existing service. Each of 100 regular riders makes one trip. Eighty direct riders would save three minutes each. Twenty connecting riders would each spend eight extra minutes changing buses. Keep the rider groups fixed and count time from door to door. Use positive numbers for time saved.</p></section>';
  const reading = `<h1>Read a public decision from two bus stops</h1><div class="read">
    <p>A passenger who misses a connection cannot spend the minutes saved by someone on the express bus. A timetable can release time overall while imposing a large delay on a smaller group.</p>
    <h2>Build the comparison</h2>
    <p>Distributional analysis asks who gains, who loses and by how much. Define the alternative, affected population, period and outcome. For each group subtract proposed journey time from current journey time. A longer proposed journey gives a negative saving.</p>
    <h2>Count riders as well as minutes</h2>
    <p>Multiply each group’s mean saving by its rider count. Add the group totals, then divide by the total riders for the overall mean. Keep the group numbers beside it. They show how many people experience each change in our simplified case.</p>
    <details class="ai-day" id="dist-scope"><summary>Why not average the two group means directly?</summary><p>That gives each group half the weight even if one carries four times as many riders. The result answers a different question. Counting each rider once still leaves an ethical question about the burden on the slower group.</p></details>
    <p>Travel patterns can vary within a group. Examine the range of delays and effects on access, including for people who might stop travelling. Never infer disability, income or other characteristics from the stop someone uses.</p>${reference}</div>`;
  const worked = `<h1>Reconstruct the headline figure</h1><div class="read">${scenario}
    <p>Direct riders save 80 × 3 = 240 rider-minutes. Connecting riders lose 20 × 8 = 160 rider-minutes. A rider-minute means one minute for one rider.</p>
    <details class="ai-day" id="dist-total"><summary>What is the saving per rider?</summary><p>Combine the signed totals. 240 − 160 = 80 rider-minutes saved. Divide by 100 riders to obtain 0.8 minutes, or 48 seconds, saved per rider on average. Nobody in the example actually saves 48 seconds.</p></details>
    <h2>Test the interpretation</h2>
    <p>Giving each group half the weight would produce (3 − 8) ÷ 2 = −2.5 minutes. The conflicting sign comes from changing the weights. Always say whose mean you are reporting.</p>
    <p>An operator might prioritise total time saved. A passenger group might prioritise reliable access to the first shift of work. Ask how often the change would make people late and price a coordinated connection before recommending a timetable. Time alone cannot establish the net social benefit.</p>
    <p>With the direct saving fixed, each of 20 connecting riders could lose 240 ÷ 20 = 12 minutes before the aggregate saving falls below zero. At that threshold the burden still exists.</p>${reference}</div>`;
  const quiz = [
    ['What share of riders loses time in the original proposal?', ['20%','50%','80%'], 0, 'Twenty connecting riders lose time out of 100 riders.'],
    ['Which total describes direct riders alone?', ['80 minutes saved','160 minutes lost','240 minutes saved'], 2, 'Eighty riders each save three minutes. The 80-minute figure combines both groups.'],
    ['What is the original mean saving per rider?', ['−2.5 minutes','0.8 minutes','3 minutes'], 1, 'Subtract 160 from 240 and divide by all 100 riders.'],
    ['What does a twelve-minute connecting delay imply?', ['Zero total saving with unequal effects','Every journey takes the same time as before','Only twelve riders lose time'], 0, 'The connecting group loses 240 rider-minutes, exactly offsetting gains elsewhere.'],
    ['Which check could reveal an omitted access problem?', ['Count passengers on the express bus alone','Report the total to more decimal places','Ask existing riders who would abandon a trip and why'], 2, 'An analysis limited to people still on board can miss exclusion.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="dist-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Change the connection time</h1><div class="read">'+scenario+
      '<p>Replace the original extra time for each connecting rider. Keep the 80 direct riders and their three-minute saving fixed. Predict the change in mean time across all 100 riders.</p>'+privacy+
      '<form class="ai-form" id="dist-lab">'+choices('delay','Extra time per connecting rider',['8 minutes','12 minutes','16 minutes'])+
      choices('result','What happens to mean journey time?',['Shorter','Unchanged','Longer'])+
      '<button>Compare both stops</button></form><section class="ai-form" id="dist-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Distributional effects · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="dist-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a decision brief. Cite the case and guidance. Reconcile group totals with the mean, explain the twelve-minute threshold, identify an omitted effect and propose a change to investigate.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="dist-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Reconstruct the headline figure','Change the connection time','Check your reasoning','Review both stops'];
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
    const record = ['Hephzibah Behulah University · PO203-M3 · Distributional effects · Independent practice only',title,
      'Reed Bay, fictional 2030 · 80 direct riders each save 3 minutes · 20 connecting riders each lose 8 minutes before sensitivity tests.',
      'HM Treasury · The Green Book 2026 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO203-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#dist-lab');
    if (lab) {
      const results = document.querySelector('#dist-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const delay = [8,12,16][Number(lab.elements['dist-delay'].value)];
        const choice = Number(lab.elements['dist-result'].value);
        const lost = 20*delay, saving = 240-lost;
        const best = saving>0?0:saving===0?1:2;
        const labels = ['Shorter','Unchanged','Longer'];
        const lines = [
          'Your prediction · '+labels[choice]+'. '+(choice===best?'Correct.':'Review. Compare total minutes saved with total minutes lost.'),
          'Direct riders save 240 rider-minutes. Connecting riders lose 20 × '+delay+' = '+lost+' rider-minutes.',
          'Mean saving · (240 − '+lost+') ÷ 100 = '+(saving/100)+' minutes.',
          'A positive saving means a shorter mean journey. In every scenario 20 riders lose time.'
        ];
        report(results,labels[best],lines,'Try another delay. Which people still lose time at the break-even point? What might prevent a missed connection?','stops');
      };
    }
    const form = document.querySelector('#dist-quiz');
    if (form) {
      const feedback = document.querySelector('#dist-feedback');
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
          const answer = Number(form.elements['dist-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can reconcile the two group totals, mean, threshold and remaining access concern. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
