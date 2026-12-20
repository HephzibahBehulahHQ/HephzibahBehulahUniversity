window.CooperationStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO104/PO104-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Conflict and cooperation</h2><p>Two ports both want a shared ferry. Why might each prefer to let the other pay?</p>'+link(1,'Start module 4')+link(4,'Check your cooperation brief')+'</section>';
  const source = 'https://legal.un.org/repertory/art33.shtml';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">United Nations Charter, Article 33, UN Repertory, opens in a new tab</a>. Article 33 lists peaceful ways to address certain disputes. The fictional ferry and its point values illustrate incentives only.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 meeting · Vale and Pine</h2><p>Two states share a ferry route. Each can fund a booking desk or wait. If both fund, each receives three net benefit points. If only one funds, it receives zero and the other receives four. If both wait, each receives one. The parties decide simultaneously for one season and value only their own points in this model.</p></section>';
  const reading = `<h1>Explain a stalled partnership</h1><div class="read">
    <p>Conflict can arise when actors want different outcomes or disagree over who should bear the cost of a shared goal. Cooperation involves adjusting actions in response to each other. The same parties can cooperate on a timetable while contesting the bill.</p>
    <h2>Ask what each side would do</h2>
    <p>Hold one side’s action fixed and compare the other side’s options. Then repeat with the first side taking its alternative action. A choice that gives a higher payoff in both comparisons is strictly dominant. An individually attractive decision can produce an outcome both sides would prefer to change together.</p>
    <details class="ai-day" id="coop-scope"><summary>Do the point values prove what real governments will choose?</summary><p>No. The values express assumptions. Repeated meetings, public scrutiny, other obligations and different views within each state can change the incentives.</p></details>
    <h2>Choose a process</h2>
    <p>Article 33 addresses disputes whose continuation is likely to threaten international peace and security. It lists peaceful approaches including negotiation, enquiry and mediation. The ferry example borrows these methods for practice without assuming the Charter threshold is reached.</p>
    <p>Direct negotiation allows parties to exchange offers. Enquiry clarifies disputed facts. Mediation uses a third party to help the parties search for agreement. Several processes may be combined.</p>${reference}</div>`;
  const worked = `<h1>Test the two offers</h1><div class="read">${notice}
    <p>If Pine funds, Vale receives four by waiting and three by funding. If Pine waits, Vale receives one by waiting and zero by funding. Waiting wins both comparisons. The same reasoning applies to Pine because the payoffs are symmetric.</p>
    <details class="ai-day" id="coop-count"><summary>Which outcome gives both parties more than mutual waiting?</summary><p>Waiting together gives one point each. Funding together gives three each. Neither can reach that outcome alone. If a partner funds, waiting is still tempting because it gives four.</p></details>
    <h2>Change the offer</h2>
    <p>Try a conditional arrangement. Both states place a commitment with a joint office. It releases the funds only if both commit by Friday. Otherwise both recover their contributions and receive the one-point fallback. Assume administration is costless and the office follows the rule.</p>
    <p>If Pine commits, Vale now earns three by committing and one by waiting. If Pine waits, Vale earns one either way. The design removes the gain from leaving the partner to pay. It still leaves room for both to wait. Ask whether the office is trusted and who would fund its work.</p>${reference}</div>`;
  const labels = ["Negotiation","Enquiry","Mediation"];
  const claims = [
    ["Delegates directly exchange proposals about sharing the desk.",0,"The parties bargain with each other."],
    ["A joint panel establishes how many passengers used the route.",1,"The task is to verify a disputed fact."],
    ["An agreed facilitator helps both parties find acceptable wording.",2,"The third party supports an agreement between the delegations."],
    ["An independent team checks whether both deposits arrived on Friday.",1,"The team establishes what happened."],
    ["Vale and Pine trade offers directly on the release deadline.",0,"Both sides negotiate a condition themselves."],
    ["A neutral chair helps the parties explore a compromise on costs.",2,"The chair helps the parties work towards their own solution."]
  ];
  const quiz = [
    ["What does Vale earn by waiting if Pine funds in the original game?",["Three points","Four points","One point"],1,"A sole funder gets zero and the other party gets four."],
    ["Which original choice gives Vale a higher payoff whatever Pine does?",["Wait","Fund","Both choices always tie"],0,"Four exceeds three and one exceeds zero."],
    ["What happens if both fund in the original game?",["One each","Four each","Three each"],2,"This gives each two more points than mutual waiting."],
    ["Under the new rule, what does Vale earn by committing if Pine waits?",["Zero","One point","Three points"],1,"No funds are released and both obtain the fallback."],
    ["Why might both still wait under the new rule?",["The rule guarantees three points for waiting","The office forces them to wait","If the partner waits, both options give one point"],2,"A lone commitment brings no improvement when the partner waits."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="coop-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Select a peaceful process</h1><div class="read">'+notice+
      '<p>Name the primary process in each action. Consider who is involved and whether the immediate task is finding facts or reaching agreement.</p>'+privacy+
      '<form class="ai-form" id="coop-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="coop-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Conflict and cooperation · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="coop-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a source-based diplomatic case study and negotiation reflection. Cite Article 33 with its scope, compare both payoff structures, propose a process and identify an assumption that might change your offer.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="coop-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Test the two offers','Select a peaceful process','Check your reasoning','Review the partnership'];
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
    const record = ['Hephzibah Behulah University · PO104-M4 · Conflict and cooperation · Independent practice only',title,
      'Vale and Pine, fictional 2030 · Original mutual funding gives 3 each, sole funder 0 and other 4, mutual waiting 1 each.',
      'United Nations Charter, Article 33, UN Repertory · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO104-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#coop-lab');
    if (lab) {
      const results = document.querySelector('#coop-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['coop-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain how a factual enquiry could inform a later negotiation and when mediation might help.','statements');
      };
    }
    const form = document.querySelector('#coop-quiz');
    if (form) {
      const feedback = document.querySelector('#coop-feedback');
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
          const answer = Number(form.elements['coop-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, compare the incentives and follow your choice of process and revision. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
