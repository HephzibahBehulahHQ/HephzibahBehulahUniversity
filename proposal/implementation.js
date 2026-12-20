window.ImplementationStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO103/PO103-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Implementation constraints</h2><p>A new review team is ready. Can it clear a backlog if the intake desk cannot keep up?</p>'+link(1,'Start module 4')+link(4,'Check your delivery plan')+'</section>';
  const source = 'https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK HM Treasury, The Green Book (2026), management case and chapter 10 on monitoring and evaluation, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. The queue model and thresholds are fictional.</p>';
  const scenario = '<section class="ai-day"><h2>Harbour permit office · Fictional July 2030</h2><p>Eight cases await intake at the start of Monday. Another 24 arrive before processing begins. None await final review. Every case needs one intake check and one final review. Intake can check 26 cases this week. The current review team can decide 20.</p><p>Assume intake runs first, all checked cases reach review in time, both teams process as many as possible and there is no rework, withdrawal or additional arrival during the week.</p></section>';
  const reading = `<h1>What could stop an approved policy?</h1><div class="read">
    <p>A budget can buy new review hours. It cannot guarantee that records reach the team on time. Follow one application from arrival to decision and ask what must happen at each handover.</p>
    <h2>Turn a proposal into a delivery plan</h2>
    <ul><li><strong>Owner.</strong> Name the person responsible for a stage and who can resolve a delay.</li>
    <li><strong>Dependencies.</strong> Check training, equipment, access to records, staffing and the previous team’s output before launch.</li>
    <li><strong>Capacity.</strong> Estimate how many cases each stage can complete in the same period. Identify the bottleneck, the stage that limits the flow.</li>
    <li><strong>Safeguards.</strong> Retain assisted access and check decision quality. A rush to reduce counts can create errors or leave difficult cases waiting.</li></ul>
    <details class="ai-day" id="delivery-scope"><summary>Does a shrinking queue prove that a new team worked?</summary><p>No. Fewer arrivals, simpler cases or temporary overtime could reduce it too. Monitor arrivals and case mix. Compare results with a credible estimate of what would have happened without the change.</p></details>
    <p>Monitoring tracks delivery. Evaluation asks whether the intervention contributed to the intended outcome. Set a review date and write down what would trigger revision before launching the pilot.</p>${reference}</div>`;
  const worked = `<h1>Locate the waiting cases</h1><div class="read">${scenario}
    <p>The team starts with 8 + 24 = 32 cases. Intake checks 26. Six still await intake. The reviewers receive 26 but decide only 20.</p>
    <details class="ai-day" id="delivery-total"><summary>Where are the unfinished cases?</summary><p>Six await intake and another six await review. The total backlog is 12. Cross-check by subtracting 20 decisions from 32 available cases. The queue grew by four compared with the opening eight.</p></details>
    <h2>Test the proposed change</h2>
    <p>Suppose review capacity rises to 30. Only 26 cases reach review. All 26 are decided and six still await intake. Four review slots go unused. A plan promising 30 decisions overlooks the handover constraint.</p>
    <p>This calculation assumes no cases were already waiting for review. A queue carried over at that stage would give reviewers additional work. Shorter weekly queues also tell us little about the age of individual cases.</p>
    <h2>Set a checkpoint</h2>
    <p>For a four-week pilot, have each team lead reconcile arrivals, transfers and decisions every Friday. If cases awaiting intake rise for two weeks running, ask the service manager to check staffing and timing before adding reviewers. Sample decision quality and inspect waiting times by booking channel.</p>${reference}</div>`;
  const quiz = [
    ['How many cases are available before intake starts?', ['24','32','26'], 1, 'Eight opening cases plus 24 new arrivals make 32.'],
    ['At review capacity 20, how many cases remain unfinished in total?', ['12','6','20'], 0, 'Six await intake and six await review. Count each case once.'],
    ['Why can a review capacity of 30 produce only 26 decisions in the example?', ['The team is guaranteed four absences','Only 20 cases arrived','Intake passes on 26 and no earlier review work is waiting'], 2, 'The second team needs cases from the first stage or a prior review queue.'],
    ['If 24 new cases arrive and 24 decisions are made, what happens to the overall backlog?', ['It disappears','It stays at eight','It doubles'], 1, 'With no other exits, equal inflow and outflow leave the opening backlog unchanged.'],
    ['What would help assess whether extra staff caused a change?', ['Compare a suitable reference period or group while investigating demand and case mix','Use only the last Friday’s queue length','Ignore changes in the difficulty of cases'], 0, 'A comparison can help test alternative explanations if its assumptions are credible.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="delivery-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Change review capacity</h1><div class="read">'+scenario+
      '<p>Replay the same opening week. Vary only the number of cases the final review team can decide. Predict Friday’s combined backlog, including cases still awaiting intake.</p>'+privacy+
      '<form class="ai-form" id="delivery-lab">'+choices('capacity','Weekly review capacity',['20','24','30'])+
      choices('result','Total unfinished cases',['6','8','12'])+
      '<button>Trace the handover</button></form><section class="ai-form" id="delivery-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Implementation constraints · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="delivery-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an implementation note. Cite the case and guidance. Name an owner, calculate a backlog, identify a dependency, set a review trigger and explain how you would check an unintended effect.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="delivery-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Locate the waiting cases','Change review capacity','Check your reasoning','Review delivery planning'];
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
    const record = ['Hephzibah Behulah University · PO103-M4 · Implementation constraints · Independent practice only',title,
      'Fictional Harbour, July 2030 · 8 awaiting intake and 24 arrivals. Intake capacity 26. No previous review queue.',
      'HM Treasury · The Green Book 2026 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO103-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#delivery-lab');
    if (lab) {
      const results = document.querySelector('#delivery-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const capacity = [20,24,30][Number(lab.elements['delivery-capacity'].value)];
        const prediction = [6,8,12][Number(lab.elements['delivery-result'].value)];
        const available = 8+24, checked = Math.min(available,26);
        const decided = Math.min(checked,capacity);
        const lines = [
          'Your prediction · '+prediction+'. '+(prediction===available-decided?'Correct.':'Review both queues before adding them.'),
          'Review capacity · '+capacity+'. Decisions · '+decided+'. Unused review slots · '+(capacity-decided)+'.',
          'Awaiting intake · '+(available-checked)+'. Awaiting review · '+(checked-decided)+'.',
          'Check · 8 + 24 − '+decided+' = '+(available-decided)+' unfinished.'
        ];
        report(results,'Friday backlog · '+(available-decided),lines,'Compare the result with eight opening cases. Which stage limits further improvement?','backlog');
      };
    }
    const form = document.querySelector('#delivery-quiz');
    if (form) {
      const feedback = document.querySelector('#delivery-feedback');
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
          const answer = Number(form.elements['delivery-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can reconcile both queues, identify the responsible team and understand the trigger and safeguard. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
