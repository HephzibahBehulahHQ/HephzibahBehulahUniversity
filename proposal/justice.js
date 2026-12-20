window.JusticeStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO102/PO102-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Justice and rights</h2><p>A missing form keeps a learner out of a laptop draw. Which part of the decision needs repair?</p>'+link(1,'Start module 3')+link(4,'Check your justice argument')+'</section>';
  const source = 'https://www.un.org/en/about-us/universal-declaration-of-human-rights';
  const analysis = 'https://plato.stanford.edu/entries/justice/';
  const reference = '<p>Sources · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UN Universal Declaration of Human Rights, Article 26, 1948</a> and <a class="ee-link" href="'+analysis+'" target="_blank" rel="noopener noreferrer">Stanford Encyclopedia of Philosophy, Justice, sections 2.2–2.3</a>. Both open in a new tab. The learning centre and its entitlement rules are fictional.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Bay Learning Centre · 2030</h2><p>Eight eligible applications come from North and four from South. Each learner needs one laptop. The centre promises to include every eligible, timely application and review omissions before the draw. Each site receives laptops in proportion to its eligible applications. If necessary, each site draws names fairly, without replacement.</p></section>';
  const reading = `<h1>What is owed when places are scarce?</h1><div class="read">
    <p>A learner asks for a laptop and receives a reply saying “We cannot promise everyone a device.” That may be true. It still leaves a question. Did the centre promise everyone a fair chance?</p>
    <h2>Identify the claim and the duty</h2>
    <p>For a claim of entitlement, name the person, the promised treatment, the responsible body and the source of the promise. Distinguish an international principle, a programme rule and a personal preference.</p>
    <p>Article 26 recognises a right to education. It gives a reason to consider barriers to learning. It does not specify a laptop allocation formula or guarantee a particular device to each applicant.</p>
    <h2>Ask three questions about justice</h2>
    <ul><li><strong>Distribution.</strong> How should benefits and burdens be shared? Equal numbers per site and equal chances per learner may point in different directions.</li><li><strong>Procedure.</strong> Were criteria announced, applications recorded and decisions checked consistently?</li><li><strong>Correction.</strong> If a mistake excluded someone, what would restore the opportunity they lost?</li></ul>
    <details class="ai-day" id="justice-scope"><summary>Could the total be right while the process was wrong?</summary><p>Yes. Nine laptops could reach nine learners while a tenth eligible learner was unfairly excluded from the draw. A count of devices delivered cannot establish who had a chance.</p></details>
    ${reference}</div>`;
  const worked = `<h1>Restore the missing application</h1><div class="read">${scenario}
    <p>There are nine laptops. Before any names are drawn, the clerk finds only seven North entries. A dated receipt confirms the eighth eligible North application arrived on time. What should happen first?</p>
    <details class="ai-day" id="justice-total"><summary>Apply the stated promise</summary><p>Pause the draw, check the receipt, restore the omitted entry and verify the full list. The centre owes the learner inclusion. Automatically awarding one laptop would add a priority rule the centre never announced.</p></details>
    <h2>Calculate the corrected shares</h2>
    <p>North accounts for 8 of 12 applications, so North gets 9 × 8 ÷ 12 = 6 devices. South gets 9 × 4 ÷ 12 = 3. Under the assumed draws, each North applicant has a 6/8 chance and each South applicant a 3/4 chance. Both equal 75%.</p>
    <p>Three learners still go without a device. A critic may prefer priority for those with no alternative computer. A supporter may argue that equal chances avoid intrusive checks. To assess a change, state the evidence required, the burden on applicants and how decisions could be reviewed.</p>
    <p>Keep this correction separate from a case discovered after loans have already begun. That case would require consideration of other learners’ reliance on a decision and the available review rules.</p>${reference}</div>`;
  const quiz = [
    ['What does the programme promise an eligible applicant who applied on time?', ['A laptop regardless of supply','Inclusion in the allocation process','A permanent computer grant'], 1, 'Every eligible application must be considered. Actual awards depend on available devices and the draw.'],
    ['Which question focuses on distribution?', ['How should nine devices be divided between sites?','When was the omitted form received?','Who recorded the correction?'], 0, 'Distribution concerns the shares of benefits or burdens.'],
    ['What should the clerk do before the draw after verifying an omission?', ['Proceed with the incomplete list','Exclude another learner','Restore the eligible entry and recheck the list'], 2, 'The remedy restores the promised opportunity before allocation.'],
    ['With nine devices, what is a North applicant’s chance after correction?', ['One half','Three quarters','One third'], 1, 'Six of eight North applicants receive devices in the fair draw.'],
    ['Which claim respects the scope of Article 26?', ['Access to education matters. A particular lending rule needs further justification','Every learner has an unconditional claim to a specific laptop','Every site must receive exactly the same number of devices'], 0, 'The educational principle does not determine the detailed allocation.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="justice-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test the corrected shares</h1><div class="read">'+scenario+
      '<p>Use all twelve eligible applications. Change the number of devices, then predict the North allocation. Each scenario divides exactly, so no rounding rule is needed.</p>'+privacy+
      '<form class="ai-form" id="justice-lab">'+choices('capacity','Available laptops',['6','9','12'])+
      choices('north','Devices for North',['4','6','8'])+
      '<button>Check the shares</button></form><section class="ai-form" id="justice-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Justice and rights · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="justice-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a brief about the omitted entry. Cite the centre’s promise and one reading. Show a calculation, defend a remedy, give a serious objection and reply to it.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="justice-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the missing form','Calculate the shares','Check your reasoning','Review justice and rights'];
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
    const record = ['Hephzibah Behulah University · PO102-M3 · Justice and rights · Independent practice only',title,
      'Fictional Bay Learning Centre, 2030 · Eight North and four South applications · proportional allocation.',
      'UN · Article 26 · '+source,'Justice · '+analysis,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO102-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#justice-lab');
    if (lab) {
      const results = document.querySelector('#justice-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = 6+3*Number(lab.elements['justice-capacity'].value);
        const prediction = 4+2*Number(lab.elements['justice-north'].value);
        const north = count*8/12, south = count-north;
        const lines = [
          'Your prediction · '+prediction+'. '+(prediction===north?'Correct.':'Review. Multiply the total by 8/12.'),
          'North · '+north+' devices for 8. South · '+south+' devices for 4.',
          'Individual chance · '+north+'/8 = '+south+'/4 = '+(count*100/12)+'%.',
          'Applicants without a laptop · '+(12-count)+'. A fair chance alone cannot increase the supply.'
        ];
        report(results,count+' laptops',lines,'Which problem disappears with twelve devices? Explain why accurate application records still matter.','shares');
      };
    }
    const form = document.querySelector('#justice-quiz');
    if (form) {
      const feedback = document.querySelector('#justice-feedback');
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
          const answer = Number(form.elements['justice-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can verify the entitlement, calculation, remedy and response to a serious objection. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
