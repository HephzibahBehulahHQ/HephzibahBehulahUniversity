window.StatesStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO104/PO104-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>States and institutions</h2><p>A delegation celebrates a favourable recommendation. Can it claim a seat at the United Nations yet?</p>'+link(1,'Start module 1')+link(4,'Check your membership brief')+'</section>';
  const source = 'https://legal.un.org/repertory/art4.shtml';
  const reference = '<p>Primary sources · United Nations Charter, <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Article 4 on admission</a>, '+[7,9,18].map(n=>'<a class="ee-link" href="https://legal.un.org/repertory/art'+n+'.shtml" target="_blank" rel="noopener noreferrer">Article '+n+'</a>').join(', ')+'. All links open in new tabs. The case is fictional.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 classroom simulation · Orin Reach</h2><p>Assume Orin Reach is a state satisfying the membership conditions in Article 4. Its delegates deliver a declaration accepting Charter obligations. The Security Council recommends admission. A news bulletin claims that Orin Reach is already a UN member. The General Assembly has yet to decide.</p></section>';
  const reading = `<h1>Who can speak and who can decide?</h1><div class="read">
    <p>A national delegation, the state it represents and the organisation it hopes to join can appear in the same headline. Sorting them out is the first step towards testing the headline.</p>
    <h2>Identify the actor</h2>
    <p>For this exercise a state is a political community with territory, population and governing authority that acts in international relations. Its government conducts policy. A delegation consists of people authorised to represent it. Replacing a delegate need not change the identity of the state.</p>
    <p>An international organisation brings members together under shared rules. Institutions include the rules and established procedures that shape how actors interact. Article 7 of the UN Charter identifies the General Assembly and Security Council among the UN’s principal organs. An organ is a body within the organisation with assigned functions.</p>
    <details class="ai-day" id="state-scope"><summary>Would sending three delegates give a member three Assembly votes?</summary><p>Article 9 describes Assembly membership and representation. Article 18 gives each member one vote. Additional representatives can divide the work without multiplying votes.</p></details>
    <h2>Identify the rule</h2>
    <p>Under Article 4 an applicant state must be peace-loving and accept the Charter obligations. The organisation must judge it willing and able to fulfil them. Admission depends on two separate institutional acts. Distinguish the applicant’s commitments from the decisions of UN organs.</p>
    <p>UN membership and statehood are different questions. We assume statehood here. We cannot use this exercise to settle a disputed claim to statehood.</p>${reference}</div>`;
  const worked = `<h1>Check a premature headline</h1><div class="read">${notice}
    <p>First identify the speaker. Delegates can make a commitment on behalf of the applicant within their authority. They cannot give their own state a UN seat.</p>
    <p>Next read Article 4. The Council has taken the recommendation step. The bulletin treats that event as the Assembly decision. These acts belong to distinct bodies.</p>
    <details class="ai-day" id="state-count"><summary>How should the editor rewrite the bulletin?</summary><p>“Security Council recommends Orin Reach for membership. General Assembly decision pending.” Before describing admission as complete, obtain the Assembly’s decision on the application.</p></details>
    <h2>Follow the vote</h2>
    <p>Admission is an important question under Article 18. Suppose a valid simulated Assembly vote has 150 members voting yes or no, with nobody abstaining. Two thirds of 150 is 100. A vote of 99 in favour and 51 against falls one short. With 100 in favour and 50 against, the threshold is met.</p>
    <p>This calculation assumes a favourable Council recommendation and a valid Assembly vote. It says nothing about whether countries outside the meeting will change their diplomatic relations.</p>${reference}</div>`;
  const labels = ['Applicant state','Security Council','General Assembly'];
  const claims = [
    ['Accepts Charter obligations in the application.',0,'The declaration concerns the commitments of Orin Reach.'],
    ['Takes the admission decision following a favourable recommendation.',2,'Article 4 assigns the decision to the Assembly.'],
    ['Issues the recommendation recorded in the bulletin.',1,'The Council recommendation precedes the Assembly decision.'],
    ['Authorises the delegation delivering the declaration.',0,'The delegates act for the applicant.'],
    ['Produces the recommendation the editor should verify first.',1,'Ask for the Council record rather than a prediction about its vote.'],
    ['Applies the two-thirds rule to the admission vote under Article 18.',2,'The threshold applies in the Assembly.']
  ];
  const quiz = [
    ['Whom do the delegates represent?', ['Orin Reach','The Security Council','The General Assembly'], 0, 'Their authority in this case comes from the applicant.'],
    ['Which act has already occurred in the bulletin scenario?', ['An Assembly vote admitting the state','A unanimous endorsement by all UN members','A Council recommendation'], 2, 'The case confirms the recommendation alone among these choices.'],
    ['Which record would establish the missing decision?', ['A second declaration from the applicant','An Assembly decision on admission','A press prediction'], 1, 'The next act in Article 4 belongs to the Assembly.'],
    ['How many yes votes reach two thirds of 150 members present and voting?', ['100','99','75'], 0, 'Divide 150 by three and multiply by two.'],
    ['What can be concluded while the decision is pending?', ['The applicant cannot be a state','Its delegates have Assembly votes','The reported recommendation alone cannot establish admission'], 2, 'Statehood is assumed in the exercise and the two institutional acts are distinct.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="state-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Assign the roles</h1><div class="read">'+notice+
      '<p>Match each act to the actor responsible in the simulation. Use Articles 4, 9 and 18 to check the distinctions.</p>'+privacy+
      '<form class="ai-form" id="state-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="state-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>States and institutions · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="state-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a briefing for the editor. Cite the case and Charter provisions. Distinguish the three actors, correct the headline, show the threshold calculation and identify a question the available evidence cannot settle.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="state-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check a premature headline','Assign the roles','Check your reasoning','Review the actors'];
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
    const record = ['Hephzibah Behulah University · PO104-M1 · States and institutions · Independent practice only',title,
      'Orin Reach, fictional 2030 · Council recommends admission and Assembly decision is pending.',
      'United Nations Charter Articles 4, 7, 9 and 18 · Admission rule · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO104-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#state-lab');
    if (lab) {
      const results = document.querySelector('#state-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['state-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain how the evidence needed to verify a recommendation differs from the evidence needed to verify admission.','statements');
      };
    }
    const form = document.querySelector('#state-quiz');
    if (form) {
      const feedback = document.querySelector('#state-feedback');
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
          const answer = Number(form.elements['state-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, verify the vote threshold and distinguish the acts of the applicant, Council and Assembly. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
