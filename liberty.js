window.LibertyStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO102/PO102-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Liberty and equality</h2><p>Twelve people want eight workshop places. What would equal access mean?</p>'+link(1,'Start module 1')+link(4,'Check your argument')+'</section>';
  const source = 'https://www.un.org/en/about-us/universal-declaration-of-human-rights';
  const reference = '<p>Primary text · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">United Nations · Universal Declaration of Human Rights, 10 December 1948, Articles 1 and 27(1), opens in a new tab</a>. This international declaration supplies principles for discussion. It specifies no workshop booking method.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Harbour Arts Centre · 2030</h2><p>Twelve eligible residents want a free workshop. Six can apply at noon. Six finish work later and apply at 18:00. Everyone applies once and accepts any place offered. A queue gives priority to earlier applications, breaking ties randomly. A separate fair draw waits until all twelve have applied and selects distinct names with equal chances.</p></section>';
  const reading = `<h1>Is one rule for everyone fair?</h1><div class="read">
    <p>A centre opens workshop bookings at noon. Everyone can apply under the same published rule. Is the offer equally useful to a worker who must stay away from a phone until evening?</p>
    <h2>Say which freedom matters</h2>
    <p>One way to discuss liberty is to ask who is prevented from choosing. Another is to ask whether a person has a practical opportunity to exercise that choice. A worker might have permission to book but no way to act before the spaces fill.</p>
    <h2>Say what should be equal</h2>
    <ul><li>Equal treatment can mean applying the same published procedure to every application.</li><li>Equal chances can mean giving each applicant the same probability of selection.</li><li>Equal outcomes might mean the same number of places for two groups of equal size.</li></ul>
    <p>These are different tests. State your preferred test and why it fits the purpose of the workshop. An argument can defend prompt confirmation while recognising the difficulty of applying during a shift.</p>
    <details class="ai-day" id="liberty-scope"><summary>Does a shared rule guarantee equal chances?</summary><p>No. A queue applies one rule to everyone, yet access to an early booking time can change the chance of a place.</p></details>
    <p>Article 1 connects freedom with equal dignity and rights. Article 27(1) recognises participation in community cultural life and enjoyment of the arts. Neither text settles the choice between a queue and a draw.</p>${reference}</div>`;
  const worked = `<h1>Eight seats, twelve applicants</h1><div class="read">${scenario}
    <p>Suppose the centre has eight places. Predict how many remain after all six noon applications are accepted under the queue.</p>
    <details class="ai-day" id="liberty-total"><summary>Compare individual chances</summary><p>The queue leaves 8 − 6 = 2 places for the evening group. A noon applicant gets a place for certain. Each evening applicant has a 2 in 6 chance because ties are broken fairly. In the draw each applicant has an 8 in 12 chance, or two thirds.</p></details>
    <h2>What would each rule achieve?</h2>
    <p>The draw equalises individual chances. On average, each six-person group would receive four places over repeated draws. A single draw can still give five places to one group and three to the other.</p>
    <p>A queue lets earlier applicants make plans immediately. A draw gives evening workers the same chance but delays confirmation. Neither rule provides twelve places. Someone defending a draw should address the cost of waiting. Someone defending the queue should address unequal access to the opening time.</p>
    <p>All counts are assumed. To apply this argument elsewhere, find out when people can apply and whether a late confirmation prevents attendance.</p>${reference}</div>`;
  const quiz = [
    ['What stays the same for everyone in a first-come queue?', ['The published priority rule','The time each person can apply','The chance of admission'], 0, 'Priority follows the same procedure. Access to an earlier time differs.'],
    ['With eight places, how many remain for the evening group after six noon applicants are admitted?', ['Six','Four','Two'], 2, 'Eight places minus six leaves two.'],
    ['What is the chance for one applicant in the fair draw for eight places?', ['One half','Two thirds','One third'], 1, 'Eight of twelve distinct applicants are selected with equal probability.'],
    ['What does the draw guarantee under the assumptions?', ['Equal chances for individual applicants','Exactly four places for each group','Admission for everyone'], 0, 'An expected split is different from a guaranteed split.'],
    ['Which conclusion respects the scope of Article 27(1)?', ['It prescribes a lottery','It requires a noon queue','Cultural participation matters, and the booking rule needs its own justification'], 2, 'The declaration gives a principle. The assumed case and a defended fairness criterion supply the rest of the argument.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="liberty-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Change the workshop capacity</h1><div class="read">'+scenario+
      '<p>Keep both groups at six. Vary only the number of places. Predict how many evening applicants the queue admits and compare the individual probabilities under each rule.</p>'+privacy+
      '<form class="ai-form" id="liberty-lab">'+choices('capacity','Available workshop places',['6','8','10'])+
      choices('evening','Evening places under the queue',['0','2','4'])+
      '<button>Compare both rules</button></form><section class="ai-form" id="liberty-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Liberty and equality · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="liberty-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an argument for either rule. Cite a declaration article and the fictional booking data, show a calculation, define your fairness criterion, present the strongest objection and answer it.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="liberty-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Compare eight places','Change the capacity','Check your reasoning','Review liberty and equality'];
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
    const record = ['Hephzibah Behulah University · PO102-M1 · Liberty and equality · Independent practice only',title,
      'Fictional Harbour Arts Centre, 2030 · Six noon and six evening applicants. One application per person. Fair ties.',
      'UN · Universal Declaration of Human Rights, Articles 1 and 27(1) · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO102-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#liberty-lab');
    if (lab) {
      const results = document.querySelector('#liberty-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = 6+2*Number(lab.elements['liberty-capacity'].value);
        const prediction = 2*Number(lab.elements['liberty-evening'].value);
        const available = count-6;
        const lines = [
          'Your prediction · '+prediction+'. '+(prediction===available?'Correct.':'Review. Subtract the six noon places first.'),
          'Queue · '+available+' evening places. Noon chance 6/6. Evening chance '+available+'/6.',
          'Draw · Each person has a '+count+'/12 chance. Expected places per group · '+(count/2)+'. A single draw can differ.',
          'Both rules leave '+(12-count)+' people without a place. Equal chances cannot remove this shortage.'
        ];
        report(results,count+' workshop places',lines,'Change the capacity. Explain which difference between the two booking rules remains.','places');
      };
    }
    const form = document.querySelector('#liberty-quiz');
    if (form) {
      const feedback = document.querySelector('#liberty-feedback');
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
          const answer = Number(form.elements['liberty-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can check the article and arithmetic, name the fairness criterion and recognise the strongest counterargument and your response. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
