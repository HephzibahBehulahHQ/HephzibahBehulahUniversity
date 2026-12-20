window.RepresentationStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO202/PO202-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Power and representation</h2><p>Who has a seat, who sets the agenda and whose proposal reaches a vote?</p>'+link(1,'Start module 2')+link(4,'Check your representation argument')+'</section>';
  const source = 'https://plato.stanford.edu/entries/political-representation/';
  const analysis = 'https://www.un.org/en/about-us/universal-declaration-of-human-rights';
  const reference = '<p>Sources · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Stanford Encyclopedia of Philosophy · Political Representation</a> and <a class="ee-link" href="'+analysis+'" target="_blank" rel="noopener noreferrer">UN Universal Declaration of Human Rights, Article 21, 1948</a>. Both open in a new tab. The board and its rules are fictional.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Bay Board · 2030</h2><p>North has 720 residents. South has 480. The ten voting members each live in one of these two areas. The chair is one of the ten and schedules proposals. Six affirmative votes are required for adoption. Members can disagree with others from their own area.</p></section>';
  const reading = `<h1>What can a seating chart tell us?</h1><div class="read">
    <p>A neighbourhood gains two seats on a public board. A newspaper calls it a victory for neighbourhood priorities. A resident asks whether the board even discussed the proposed weekend bus. What would each need to show?</p>
    <h2>Follow three kinds of evidence</h2>
    <ul><li><strong>Authorisation and accountability.</strong> Who selects the members? How can the people they represent question them or replace them?</li>
    <li><strong>Descriptive representation.</strong> How closely does the composition of the board resemble that of the public along a specified dimension, such as area of residence?</li>
    <li><strong>Substantive representation.</strong> What do members actually do to advance the interests or claims of those they represent?</li></ul>
    <p>Article 21 connects public participation with direct involvement and freely chosen representatives. It supplies no formula for this fictional board. Treat a seat share as one descriptive measure and explain why you chose the comparison group.</p>
    <details class="ai-day" id="rep-scope"><summary>Can someone influence a decision without winning a vote?</summary><p>Yes. A chair might control when a proposal is heard. To investigate that possibility, compare the scheduling rules, submitted requests and published agendas. An absent item alone cannot establish the chair’s motive.</p></details>
    ${reference}</div>`;
  const worked = `<h1>Count seats and trace a proposal</h1><div class="read">${scenario}
    <p>Four of the ten members live in North. A North resident proposes a weekend bus. The proposal reaches a vote. Three North members and two South members support it.</p>
    <details class="ai-day" id="rep-total"><summary>Check the descriptive comparison</summary><p>North accounts for 720 ÷ 1,200 = 60% of residents and 4 ÷ 10 = 40% of seats. Subtract the resident share from the seat share. The difference is −20 percentage points.</p></details>
    <h2>Check the decision separately</h2>
    <p>Three plus two gives five affirmative votes. The rule requires six, so the proposal fails. Residence did not determine each vote. Even if all four North members had supported the proposal, they would still have needed two other votes.</p>
    <p>One argument favours seats proportional to population. Another gives each area equal weight to prevent a smaller community being overlooked. Identify the principle in each. Neither the tally nor one proposal tells us how residents rank transport against other needs.</p>
    <p>To investigate substantive representation, compare dated requests, members’ proposals and recorded votes across several issues. Include unsuccessful attempts and residents who could not attend meetings.</p>${reference}</div>`;
  const quiz = [
    ['What share of the population lives in North?', ['40%','60%','72%'], 1, 'North has 720 of 1,200 residents.'],
    ['Which question concerns descriptive representation?', ['How do area shares compare between residents and board members?','Did members submit the bus plan?','When did the chair schedule a hearing?'], 0, 'Composition is being compared along a specified dimension.'],
    ['What happened with three North and two South votes in favour?', ['The chair acquired an extra vote','The proposal passed','The proposal fell one vote short'], 2, 'The total is five. The required number is six.'],
    ['What would help investigate agenda control?', ['Only a seating chart','Scheduling rules, submission dates and agendas','The meeting room colour'], 1, 'Trace a specific proposal from submission to scheduling before drawing conclusions.'],
    ['A board matches each area’s population share. What follows?', ['Its geographic composition matches on this measure','All residents support its decisions','Every proposal will pass'], 0, 'Matching one descriptive measure says little by itself about the interests advanced.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="rep-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Move the seats</h1><div class="read">'+scenario+
      '<p>Keep ten seats. Vary how many members live in North. Suppose all North members support a new proposal. Predict the minimum additional South votes needed to reach six. This is a hypothetical coalition, separate from the earlier bus vote.</p>'+privacy+
      '<form class="ai-form" id="rep-lab">'+choices('north','North members',['4','5','6'])+
      choices('extra','Additional South votes required',['0','1','2'])+
      '<button>Check the coalition</button></form><section class="ai-form" id="rep-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Power and representation · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="rep-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a balanced brief. Cite the case and a reading, compare resident and seat shares, explain a limit of this measure and propose evidence for a competing account of influence.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="rep-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Trace the proposal','Move the seats','Check your reasoning','Review representation'];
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
    const record = ['Hephzibah Behulah University · PO202-M2 · Power and representation · Independent practice only',title,
      'Fictional Bay Board, 2030 · North 720 · South 480 · 10 seats · 6 votes required.',
      'Political Representation · '+source,'UN · Article 21 · '+analysis,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO202-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#rep-lab');
    if (lab) {
      const results = document.querySelector('#rep-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = 4+Number(lab.elements['rep-north'].value);
        const prediction = Number(lab.elements['rep-extra'].value);
        const extra = 6-count;
        const lines = [
          'Your prediction · '+prediction+'. '+(prediction===extra?'Correct.':'Review. Subtract the assumed North votes from six.'),
          'North seats · '+count+'/10 = '+(count*10)+'%. North residents · 60%.',
          'Seat share minus resident share · '+(count*10-60)+' percentage points.',
          'South votes needed · '+extra+'. This assumes all '+count+' North members support the proposal.'
        ];
        report(results,count+' North members',lines,'If one North member changes position, how many additional votes are needed? Describe what a change of seat shares cannot establish.','coalition');
      };
    }
    const form = document.querySelector('#rep-quiz');
    if (form) {
      const feedback = document.querySelector('#rep-feedback');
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
          const answer = Number(form.elements['rep-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can verify the shares, evidence and limits of the claim about influence. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
