window.DiplomacyStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO104/PO104-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Diplomacy and agreements</h2><p>Both delegations promise to share river readings. How would they know the promise was kept?</p>'+link(1,'Start module 2')+link(4,'Check your negotiation brief')+'</section>';
  const source = 'https://peacemaker.un.org/sites/default/files/document/files/2022/08/guidanceeffectivemediationundpa2012english0_0.pdf';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">United Nations Guidance for Effective Mediation (2012), page 21, PDF, opens in a new tab</a>. The fictional river exercise adapts ideas about implementing, monitoring and resolving disagreements in peace agreements.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 talks · Bell River</h2><p>Two neighbouring states share a river. North wants predictable staff hours. South wants a reliable morning reading before its crews leave at 10:00 UTC. North can send a reading by 09:00 UTC on weekdays. Both delegations can propose a four-week trial. Their ministries must approve the final plan.</p></section>';
  const reading = `<h1>Turn a shared aim into an agreement</h1><div class="read">
    <p>Diplomacy involves communication and negotiation between political actors through their representatives. A shared aim can conceal disagreement about duties. Ask how much room each representative has to make a commitment.</p>
    <h2>Look behind a position</h2>
    <p>A position is the proposal on the table. An interest is the concern behind it. “Send a reading every hour” is a position. “We need a reading before the crew leaves” is an interest. Sharing the interest allows the other delegation to suggest a less costly timetable.</p>
    <p>Negotiators speak for their parties. A mediator can help them clarify differences and consider options. The authority to approve a proposal remains a separate question.</p>
    <details class="ai-day" id="dip-scope"><summary>Is an agreed draft enough to start the trial?</summary><p>Read the delegation instructions. In this simulation each ministry must approve. Describing a draft as approved would exceed the stated mandate.</p></details>
    <h2>Write three kinds of clause</h2>
    <p>Implementation sets out the action and resources. Monitoring specifies how a reviewer checks performance. Dispute resolution gives parties a process for addressing disagreement. Real clauses can serve more than one purpose. Start by identifying their main function.</p>${reference}</div>`;
  const worked = `<h1>Negotiate a weekday trial</h1><div class="read">${notice}
    <p>The phrase “share readings promptly” leaves open who will act, what a reading contains and how a delay will be detected. South asks for hourly messages. North asks which decision the data must inform.</p>
    <details class="ai-day" id="dip-count"><summary>What draft could meet both stated interests on weekdays?</summary><p>After both ministries approve, start the next Monday. For four weeks North’s duty officer will send the Bell gauge level in metres and observation time to South’s dispatch desk by 09:00 UTC each Monday to Friday. South will acknowledge receipt by 09:15 UTC.</p></details>
    <p>Each Friday a joint reviewer compares the timestamped receipt log with the five scheduled messages. A dispute over a missing entry goes to both desk leads within one working day. If they cannot agree within two working days, refer it to the ministries.</p>
    <h2>Test the boundary</h2>
    <p>Over four weeks the draft covers 20 weekday messages. It leaves weekend crews outside the arrangement. Ask those crews about demand, obtain staffing estimates and negotiate a separate weekend provision if needed. A timestamp can show that a message arrived. It cannot establish gauge accuracy.</p>${reference}</div>`;
  const labels = ["Implementation","Monitoring","Dispute resolution"];
  const claims = [
    ["North sends the reading by 09:00 UTC each weekday.",0,"The duty and deadline put the plan into operation."],
    ["A reviewer compares scheduled and logged messages.",1,"The comparison tests performance against the schedule."],
    ["Desk leads meet to settle a contested receipt time.",2,"The meeting addresses a specific disagreement."],
    ["South acknowledges each reading by 09:15 UTC.",0,"This is a routine task of the receiving desk."],
    ["Unresolved disputes go to the ministries.",2,"This provides the next step when desk leads disagree."],
    ["The reviewer calculates the share of readings received on time.",1,"The share summarises compliance with the deadline."]
  ];
  const quiz = [
    ["What does South need before departure?",["An hourly schedule at any cost","A reliable morning reading","Authority over North’s staffing"],1,"The morning information need is the interest behind the proposed schedule."],
    ["Who can approve this trial?",["Both ministries","The joint reviewer alone","The crews alone"],0,"The mandate allows delegates to propose a trial and reserves approval to the ministries."],
    ["How many messages does a four-week Monday to Friday plan schedule?",["28","16","20"],2,"Five messages a week for four weeks gives twenty."],
    ["What can the receipt log establish directly?",["Gauge calibration","Recorded delivery time","That crews used the reading"],1,"A delivery timestamp documents arrival. Accuracy and use need other evidence."],
    ["Which issue remains outside the proposed schedule?",["Weekend coverage","The weekday sender","The weekday deadline"],0,"No Saturday or Sunday readings are scheduled."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="dip-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Sort the draft clauses</h1><div class="read">'+notice+
      '<p>Classify each clause by its primary purpose in the proposed trial.</p>'+privacy+
      '<form class="ai-form" id="dip-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="dip-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Diplomacy and agreements · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="dip-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a negotiation brief. Cite the case and guidance. Separate positions from interests, draft an action, check and dispute process, identify approval limits and reflect on a trade-off.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="dip-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Negotiate a weekday trial','Sort the draft clauses','Check your reasoning','Review the negotiation'];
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
    const record = ['Hephzibah Behulah University · PO104-M2 · Diplomacy and agreements · Independent practice only',title,
      'Bell River, fictional 2030 · Four weeks of weekday readings subject to approval.',
      'United Nations Guidance for Effective Mediation (2012), page 21, PDF · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO104-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#dip-lab');
    if (lab) {
      const results = document.querySelector('#dip-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['dip-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain how a reviewer could spot a missed reading and where to take a disagreement.','statements');
      };
    }
    const form = document.querySelector('#dip-quiz');
    if (form) {
      const feedback = document.querySelector('#dip-feedback');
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
          const answer = Number(form.elements['dip-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, identify each role and understand why your proposal could work for both parties. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
