window.ChecksStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO201/PO201-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Institutional checks</h2><p>When can a parliament replace a head of government? Identify who acts, which majority counts and what follows the vote.</p>'+link(1,'Start module 3')+link(4,'Check your reading of the rules')+'</section>';
  const source = 'https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html';
  const reference = '<p>Primary text · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Germany · Basic Law, Articles 67, 68 and 121, opens in a new tab</a>. English translation including the amendments of 22 March 2025. All classroom tallies are invented.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional chamber · 2030</h2><p>For arithmetic only, assume a chamber requires more than half of its full statutory membership to elect a successor. Every seat counts in the denominator. Assume other procedural conditions are met. These are invented chamber sizes, independent of actual German seat counts.</p></section>';
  const reading = `<h1>Who can change the government?</h1><div class="read">
    <p>A headline announces “Confidence vote lost.” Before predicting what comes next, find who initiated the vote and what members were asked to decide. An institutional check is a power one public body can use to scrutinise or constrain another.</p>
    <h2>Germany · Two different procedures</h2>
    <p><strong>Article 67.</strong> To withdraw confidence in the Federal Chancellor, the Bundestag elects a successor with a majority of its members and requests dismissal of the incumbent. The Federal President must then dismiss the incumbent and appoint the elected successor. At least 48 hours must separate the motion and election.</p>
    <p>This is called a constructive vote of no confidence because a majority must unite around a replacement. That can support continuity. It can also make replacement harder when groups agree in opposition but cannot agree on a successor.</p>
    <p><strong>Article 68.</strong> Here the Chancellor seeks confidence. If the motion lacks the required majority, the Federal President may dissolve the Bundestag on the Chancellor’s proposal within 21 days. That power lapses once the Bundestag elects another Chancellor with the required majority. The motion and vote must be 48 hours apart or more.</p>
    <details class="ai-day" id="checks-scope"><summary>Does a failed Article 68 vote automatically dissolve parliament?</summary><p>No. Article 68 makes dissolution a possibility under conditions. A report of the vote alone cannot establish that the Chancellor proposed dissolution or the President acted.</p></details>
    <h2>Check the denominator</h2>
    <p>Article 121 measures a majority of Bundestag members against the membership specified by law. For this threshold, divide that number by two, discard any fraction and add one. Absences do not lower it.</p>${reference}</div>`;
  const worked = `<h1>Fifty supporters out of eighty votes</h1><div class="read">${scenario}
    <p>The chamber has 100 members by law. Fifty vote for the successor, 30 vote against and 20 are absent. A reporter calculates 50 ÷ 80 = 62.5% support among votes cast. Is that enough?</p>
    <details class="ai-day" id="checks-count"><summary>Test the required majority</summary><p>The calculation describes votes cast accurately. The threshold uses all 100 seats. Half is 50. A majority requires 51. The candidate falls one short, with 50% of statutory membership.</p></details>
    <h2>Change one assumption</h2>
    <p>Suppose one absent member attends and votes for the successor. The new tally is 51 for, 30 against and 19 absent. The threshold stays 51. The candidate now meets it.</p>
    <p>The example tests only arithmetic. For an actual German Article 67 case, identify the motion, candidate, interval, official result, request and presidential action. For an Article 68 case, check the Chancellor’s proposal and any subsequent events before describing the outcome.</p>${reference}</div>`;
  const quiz = [
    ['What makes Article 67 constructive?', ['The President calls an election automatically','The Bundestag must elect a successor','Every member must agree'], 1, 'A majority must support a specific replacement.'],
    ['Whose motion for confidence is addressed by Article 68?', ['The Federal Chancellor’s','The town council’s','A court’s'], 0, 'Article 68 concerns the Chancellor seeking the chamber’s confidence.'],
    ['What must separate an Article 67 motion and the election?', ['At least 21 days','Only a press announcement','At least 48 hours'], 2, 'The 21-day period concerns possible dissolution under Article 68.'],
    ['A fictional chamber has 101 members by law. What is the smallest majority?', ['50','51','101'], 1, 'Half of 101 is 50.5. The smallest whole number above that is 51.'],
    ['What can be concluded from a failed Article 68 confidence vote alone?', ['Dissolution is possible under further conditions','Dissolution has already occurred','A replacement has automatically taken office'], 0, 'The proposal, presidential decision, timing and any intervening election of a successor matter.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="checks-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test the majority threshold</h1><div class="read">'+scenario+
      '<p>Keep 51 votes for the successor and 29 against. The remaining members are absent. Change the statutory membership, predict the result and explain what changes at the boundary.</p>'+privacy+
      '<form class="ai-form" id="checks-lab">'+choices('count','Statutory membership',['100','101','102'])+
      choices('last','Will 51 votes meet the required majority?',['Yes','No'])+
      '<button>Check the threshold</button></form><section class="ai-form" id="checks-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Institutional checks · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="checks-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Compare Articles 67 and 68. Identify who acts, what is required and what is optional. Cite Article 121, show a threshold calculation and explain one limitation of the fictional case.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="checks-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Check fifty votes','Test three chamber sizes','Check your reasoning','Review both procedures'];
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
    const record = ['Hephzibah Behulah University · PO201-M3 · Institutional checks · Independent practice only',title,
      'Fictional chamber, 2030 · Majority of statutory membership',
      'German Basic Law · Articles 67, 68 and 121 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO201-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#checks-lab');
    if (lab) {
      const results = document.querySelector('#checks-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = 100+Number(lab.elements['checks-count'].value);
        const prediction = lab.elements['checks-last'].value==='0';
        const required = Math.floor(count/2)+1;
        const passed = 51>=required;
        const lines = [
          'Your prediction · '+(prediction?'Yes':'No')+'. '+(prediction===passed?'Correct.':'Review. Compare 51 with the required count.'),
          'For 51 · Against 29 · Absent '+(count-80)+'. The 80 votes cast stay fixed.',
          'Half of '+count+' is '+(count/2)+'. Required votes · '+required+'.',
          passed?'Threshold met. A majority of all members supported the candidate.':'Threshold missed. Exactly half is insufficient.'
        ];
        report(results,count+' statutory members',lines,'Try another size. The votes cast stay fixed while the full membership changes. This checks only the arithmetic.','threshold');
      };
    }
    const form = document.querySelector('#checks-quiz');
    if (form) {
      const feedback = document.querySelector('#checks-feedback');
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
          const answer = Number(form.elements['checks-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace each article, reproduce your calculation and distinguish mandatory steps from conditional ones. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
