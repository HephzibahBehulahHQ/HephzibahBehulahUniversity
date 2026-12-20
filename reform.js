window.ReformStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO204/PO204-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Institutional reform</h2><p>A majority votes for regional representation. Why might the old rules still apply?</p>'+link(1,'Start module 4')+link(4,'Check your reform brief')+'</section>';
  const source = 'https://legal.un.org/repertory/art108_109.shtml';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">United Nations Charter, Article 108, UN Repertory, opens in a new tab</a>. The fictional Forum has its own rules. Its membership and reform proposal are invented for comparison.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 negotiations · Delta Forum</h2><p>The Forum has 31 members. A proposal would give each region a rotating seat on the agenda committee. Amendment requires yes votes from at least two thirds of all 31 members, followed by domestic ratification by at least two thirds of all 31, including all four founding members. Assume verified records, unchanged membership and no other conditions.</p></section>';
  const reading = `<h1>Separate a reform proposal from its route to adoption</h1><div class="read">
    <p>Institutions distribute authority through rules about who participates, how proposals advance and when decisions take effect. A change to representation can alter which issues receive attention. Its prospects depend partly on who must approve a change to the existing rules.</p>
    <h2>Read the amendment provision</h2>
    <p>Under Article 108 a UN Charter amendment needs adoption by two thirds of General Assembly members. It also requires ratification through domestic constitutional processes by two thirds of UN members, including all permanent members of the Security Council. The article distinguishes an international vote from national steps.</p>
    <details class="ai-day" id="refm-scope"><summary>Would an Assembly vote alone establish that an amendment is in force?</summary><p>No. Check ratification numbers and the identities of required ratifiers. The special condition described here concerns ratification. Do not silently add it to the Assembly vote.</p></details>
    <h2>Assess the proposed change itself</h2>
    <p>Ask which groups now gain a voice, whether they can set an agenda and who remains outside. A rotating seat can broaden participation while reducing continuity. A handover record could help successive representatives follow unfinished work. Neither procedural success nor wider representation alone establishes better decisions.</p>${reference}</div>`;
  const worked = `<h1>Test the amendment route</h1><div class="read">${notice}
    <p>Compute the threshold using all members. Two thirds of 31 is 20⅔. Twenty affirmative votes fall short. Twenty-one suffice at the first stage even if a founder votes against. The second stage requires at least 21 ratifications and all four founders.</p>
    <details class="ai-day" id="refm-count"><summary>What if 23 vote yes and 24 ratify, including three founders?</summary><p>The vote clears the threshold. Ratification meets the numerical test but lacks a required founder. The proposal has been adopted and is awaiting completion of ratification. If the fourth founder joins the 24, all stated conditions will be met.</p></details>
    <h2>Negotiate over the design</h2>
    <p>One delegation wants short terms to widen access. Another worries that frequent turnover will interrupt ongoing cases. Compare annual rotation with a two-year term and a published handover. Invite smaller regions to test whether travel costs still prevent participation.</p>
    <p>Request the vote record, ratification register and implementation plan separately. After a reform, compare which regions propose agenda items, how many are considered and which participants still face barriers. Avoid attributing a change to rotation without checking other changes.</p>${reference}</div>`;
  const labels = ["Adoption falls short","Adopted, ratification incomplete","In force under Forum rules"];
  const claims = [
    ["20 yes votes out of 28 members attending.",0,"The rule counts all 31 members in the denominator."],
    ["21 yes votes. Twenty ratifications including all founders.",1,"The numerical ratification threshold still requires one more."],
    ["22 yes votes. Twenty-one ratifications including all founders.",2,"Both numerical tests and the founder condition are met."],
    ["24 yes votes. Twenty-six ratifications including three founders.",1,"One required ratifier is absent."],
    ["19 yes votes including all founders.",0,"Founder support cannot replace the adoption threshold."],
    ["21 yes votes including three founders. Twenty-two ratifications including all four.",2,"The special identity test applies at ratification."]
  ];
  const quiz = [
    ["How many yes votes does adoption require in the Forum?",["20","21","16"],1,"Two thirds of 31 exceeds twenty. Use the smallest whole number that meets the rule."],
    ["Which record verifies the special condition?",["A list of delegates at the vote","The proposed committee timetable","A ratification register identifying the founders"],2,"The register must establish who ratified as well as how many."],
    ["Can a founder vote against adoption and later ratify in this model?",["Yes, these are separate acts","No, the vote permanently fixes ratification","Only if all 31 voted yes"],0,"The fictional rules impose the founder condition at the second stage."],
    ["Which evidence concerns implementation?",["A copy of the proposed text alone","Regional participation and agenda items considered after rotation","A count of the words in the proposal"],1,"Compare actual participation with the objectives of the reform."],
    ["How should the Forum be compared with Article 108?",["Assume all founders are real permanent members","Treat 31 as the size of the United Nations","Compare the two stages while keeping the membership rules distinct"],2,"The Forum is a teaching model with its own institutional design."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="refm-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Record the rotating-seat clause, the two stages of the tally and the priorities of two delegations. Compare annual rotation with a two-year term and written handover. Identify participation barriers, draft an objection, then show how you revised an offer. Give a fallback if talks stall. Define how you would measure whether regional proposals receive consideration.';
  const extension = '<section class="ai-day" id="refm-extension"><h2>Portfolio · Source-based diplomatic case study and negotiation reflection</h2>'+
    '<p>'+task+'</p><p>Keep your response in your own notes. The answers file includes this task and your brief.</p>'+
    '<details><summary>Check your independent work</summary><p>A small region might ask for travel support before accepting longer terms. Explain the cost and identify whose consent you need. If the committee considers six of eight proposals, report 6 ÷ 8 = 75% and investigate the two exclusions. With no submissions the rate is undefined. Ask whether a barrier prevented participation. Keep the vote and ratification records distinct from this implementation measure.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Classify six reform records</h1><div class="read">'+notice+
      '<p>Apply only the Delta Forum rule. Classify the status reached by each proposal at the stated point in time.</p>'+privacy+
      '<form class="ai-form" id="refm-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="refm-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Institutional reform · Evidence check</h1><div class="read">'+notice+'<p><strong>Assessment record</strong> · 23 members voted yes. There are 24 ratifications, including three of the four founders.</p>'+reference+privacy+
      '<form class="ai-form" id="refm-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a diplomatic case study and negotiation reflection. Cite Article 108 and the fictional rule, calculate the threshold, diagnose why this proposal has stalled, offer a design concession and explain how you would evaluate participation.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="refm-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Test the amendment route','Classify six reform records','Check your reasoning','Review the amendment rule'];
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
    const record = ['Hephzibah Behulah University · PO204-M4 · Institutional reform · Independent practice only',title,
      'Delta Forum, fictional 2030 · 31 members. Two thirds for each stage and all four founders required at ratification.'+(note?' Vote 23 yes. Ratifications 24 including three founders.':''),
      'United Nations Charter, Article 108, UN Repertory · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO204-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#refm-lab');
    if (lab) {
      const results = document.querySelector('#refm-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['refm-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain how a delegation could support more representation while questioning the length of a rotating term.','statements');
      };
    }
    const form = document.querySelector('#refm-quiz');
    if (form) {
      const feedback = document.querySelector('#refm-feedback');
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
          const answer = Number(form.elements['refm-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, verify both stages and distinguish procedural approval from implementation effects. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
