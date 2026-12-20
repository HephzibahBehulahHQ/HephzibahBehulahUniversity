window.PowersStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO201/PO201-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Federal and local powers</h2><p>Who can set library hours? Compare two constitutional starting points and trace a fictional decision.</p>'+link(1,'Start module 2')+link(4,'Check your comparison')+'</section>';
  const source = 'https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html';
  const canada = 'https://laws-lois.justice.gc.ca/eng/const/section-92.html?wbdisable=true';
  const reference = '<p>Primary texts · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Germany · Basic Law, Articles 28(2), 70 and 83</a> in the English translation including the 22 March 2025 amendments. <a class="ee-link" href="'+canada+'" target="_blank" rel="noopener noreferrer">Canada · Constitution Act, 1867, section 92(8)</a>. Both open in a new tab.</p>';
  const notice = '<section class="ai-day"><h2>Fictional Harbour Library · 2030</h2><p><strong>A · Regional statute.</strong> The municipal council sets library hours. It must provide at least 30 hours each week.</p><p><strong>B · Council resolution.</strong> The library will open for 32 hours weekly, including four on Saturday. The director assigns staff to shifts.</p><p><strong>C · Staff log.</strong> Staff delivered 28 hours on weekdays and two on Saturday during the first week. No reason for the shortfall is recorded.</p></section>';
  const reading = `<h1>Who has the power to decide?</h1><div class="read">
    <p>A library closes early. One reader blames the national parliament. Another blames the person at the desk. Before deciding who should explain the change, identify the rule, the decision and the delivery record.</p>
    <h2>Ask two different questions</h2>
    <p>A branch describes a function such as legislation or administration. A level identifies the territory and institutions involved. In a federation, constitutional rules divide powers between the federation and constituent units. The way municipalities fit into that arrangement requires a closer look.</p>
    <p>In Germany, Article 70 starts with legislative authority in the Länder, the states, where the Basic Law has not given it to the Federation. Article 83 generally assigns implementation of federal laws to the Länder, with exceptions. Even the author and administrator of one law can differ.</p>
    <p>Article 28(2) protects municipal responsibility for local affairs within legal limits. In Canada, section 92(8) assigns provincial legislatures exclusive lawmaking authority over municipal institutions in their provinces.</p>
    ${reference}
    <details class="ai-day" id="power-scope"><summary>Do these texts answer the same question?</summary><p>Germany’s Article 28(2) states a protection for municipal self-government. Canada’s section 92(8) identifies a legislative subject and the level empowered to legislate. Comparing those two provisions alone cannot rank actual local autonomy.</p></details>
    <p>For a real library, check the jurisdiction, date, applicable legislation, governing body and local decisions. The following invented rules belong to a separate classroom jurisdiction.</p></div>`;

  const worked = `<h1>Did the library meet its commitments?</h1><div class="read">${notice}
    <p>The statute sets a floor. The council chooses a schedule. The director fills shifts. The log describes what happened. Keep all four responsibilities separate.</p>
    <details class="ai-day" id="power-count"><summary>Compare the two benchmarks</summary><p>28 + 2 = 30 hours. That meets the fictional weekly minimum exactly. It falls two hours short of the 32-hour schedule. The gap comes from Saturday, when only two of four planned hours were delivered.</p></details>
    <p>Residents who rely on Saturday hours might ask why those hours were lost. A manager could point out that the overall statutory minimum was met. Both observations fit the records. Neither settles the reason for the gap.</p>
    <h2>Change one fact</h2>
    <p>Suppose the director adds two weekday hours while leaving Saturday unchanged. The new total reaches 32. The Saturday commitment still falls short. Check the distribution as well as the total.</p>
    <p>For a cross-country brief, identify which constitutional text you would start with in each country. Then seek the relevant Land or provincial legislation, the local mandate and the service records. Never transplant Harbour’s invented 30-hour floor into either country.</p></div>`;
  const claims = [
    ['Where is the minimum weekly requirement stated?',0,'A sets the 30-hour floor.'],
    ['Which record assigns the director responsibility for staffing?',1,'B delegates staff allocation to the director.'],
    ['Where can you check how long the library actually opened on Saturday?',2,'C reports two hours delivered on Saturday.'],
    ['Which record sets four Saturday hours as the target?',1,'B specifies the planned distribution.'],
    ['Where is the council given the power to set hours?',0,'A names the council as the decision maker.'],
    ['Which record lets you calculate the first week’s actual total?',2,'C gives 28 weekday hours and two Saturday hours.']
  ];
  const labels = ['A · Regional statute','B · Council resolution','C · Staff log'];
  const quiz = [
    ['Which body may legislate on municipal institutions in a Canadian province under section 92(8)?', ['The German Bundestag','The provincial legislature','The Harbour Library director'], 1, 'Section 92 allocates legislative subjects to the provinces.'],
    ['What qualification accompanies municipal self-government in German Article 28(2)?', ['Municipalities act within legal limits','The council sets all federal rules','Only one city qualifies'], 0, 'The guarantee covers local affairs and recognises limits prescribed by law.'],
    ['Which statement fits Article 83 of the German Basic Law?', ['Federal legislation always requires federal administration','Municipalities implement every law','The Länder generally implement federal laws, subject to exceptions'], 2, 'Legislative authority and administrative responsibility can sit at different levels.'],
    ['What does Harbour’s first-week log show when compared with A and B?', ['The library exceeded its schedule','It met the minimum but missed the schedule','It missed the minimum by four hours'], 1, 'Thirty hours equals the floor and falls two short of the schedule.'],
    ['Which comparison is warranted?', ['The texts illuminate different aspects of local power. Specific library rules need further evidence','Both countries require a 30-hour week','The two provisions settle which country gives towns more freedom'], 0, 'One text protects local responsibility. The other assigns legislative competence. The library figures are fictional.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="power-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Match six questions</h1><div class="read">'+notice+
      '<p>Choose the record that directly answers each question. Before you check, name one thing that record leaves open.</p>'+privacy+
      '<form class="ai-form" id="power-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="power-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Federal and local powers · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="power-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Cite both constitutional texts and one Harbour record. Compare the roles of the institutions, show a calculation, state a limit and identify the additional evidence needed for a real jurisdiction.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="power-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Compare the hours','Match six questions','Check your reasoning','Revisit local power'];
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
    const record = ['Hephzibah Behulah University · PO201-M2 · Federal and local powers · Independent practice only',title,
      'Fictional Harbour Library, 2030 · A · 30-hour floor. B · 32-hour plan including four Saturday hours. C · 28 weekday and two Saturday hours.',
      'Germany · Basic Law Articles 28(2), 70 and 83 · '+source,'Canada · Constitution Act, 1867, s. 92(8) · '+canada,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO201-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#power-lab');
    if (lab) {
      const results = document.querySelector('#power-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['power-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 sources',lines,'To retry, change a choice and check again. For each record, name one follow-up question and who could answer it.','sources');
      };
    }
    const form = document.querySelector('#power-quiz');
    if (form) {
      const feedback = document.querySelector('#power-feedback');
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
          const answer = Number(form.elements['power-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace all three citations, check your denominator and identify the limits of the institutional comparison. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
