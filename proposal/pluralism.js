window.PluralismStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO202/PO202-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Pluralism and disagreement</h2><p>Nine neighbours rank three uses for a park. Can each proposal win a majority and still lose one?</p>'+link(1,'Start module 1')+link(4,'Check your comparison')+'</section>';
  const source = 'https://plato.stanford.edu/entries/value-pluralism/';
  const analysis = 'https://plato.stanford.edu/entries/social-choice/';
  const reference = '<p>Concept sources · Stanford Encyclopedia of Philosophy, <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Value Pluralism</a> and <a class="ee-link" href="'+analysis+'" target="_blank" rel="noopener noreferrer">Social Choice Theory, section 1.1</a>. Both open in a new tab. All preferences below are fictional.</p>';
  const scenario = '<section class="ai-day"><h2>Harbour Park · Fictional 2030 panel</h2><p>The budget permits one project. A is a quiet garden, B is a games court and C is a covered meeting area. Every panellist ranks all three from first to last without ties.</p><ul><li>Four people · A then B then C</li><li>Three people · B then C then A</li><li>Two people · C then A then B</li></ul><p>In each comparison all nine choose whichever of the two projects they rank higher. Their rankings remain fixed.</p></section>';
  const reading = `<h1>What kind of disagreement is this?</h1><div class="read">
    <p>A park committee hears three requests. One resident wants somewhere quiet. Another wants space for active play. A third wants shelter for neighbourhood meetings. Ask what would still divide them if everyone agreed on the costs.</p>
    <h2>Separate evidence from priorities</h2>
    <p>A disagreement about the price of a roof can be investigated with comparable estimates. A disagreement about whether quiet should matter more than play requires reasons for valuing each use. The same person can value both and still face a difficult choice.</p>
    <p>Value pluralism recognises a plurality of distinct values. Political disagreement can also arise from different beliefs, experiences and interests. A divided vote alone cannot establish what values motivated anyone.</p>
    <details class="ai-day" id="plural-scope"><summary>Does taking disagreement seriously mean treating all claims as true?</summary><p>No. Check the facts behind each proposal. Give competing priorities their strongest fair hearing and explain the standard used to decide between them.</p></details>
    <h2>Read a ranking</h2>
    <p>“A then B then C” puts A above B, B above C and A above C. It gives an order. It cannot say whether someone prefers A only slightly or intensely. Keep the distinction between an individual ranking and the result of a group vote.</p>${reference}</div>`;
  const worked = `<h1>Look beyond first choices</h1><div class="read">${scenario}
    <p>A has four first choices, B three and C two. A has a plurality. A majority here needs five votes. Count all rankings in each pair, including those whose first choice is absent.</p>
    <details class="ai-day" id="plural-total"><summary>Who wins when A faces B?</summary><p>The four A-first panellists and both C-first panellists put A above B. That gives A six votes against B’s three.</p></details>
    <h2>Check the other two pairs</h2>
    <p>B beats C by seven to two. The four A-first panellists prefer B to C and the three B-first panellists agree. C beats A by five to four because the three B-first panellists and both C-first panellists prefer C to A.</p>
    <p>So A beats B, B beats C and C beats A. This is a majority cycle. A Condorcet winner would defeat every other option in a direct comparison. There is none here, even though each person has an internally consistent order.</p>
    <p>What should a public report disclose? Give the rankings, the rule and the result. A first-choice tally highlights initial support. Pairwise comparisons show which alternatives defeat each other. Neither tells us how residents outside this panel would vote.</p>${reference}</div>`;
  const quiz = [
    ['Which disagreement calls most directly for comparable factual evidence?', ['The quoted cost of the roof','The relative importance of quiet and play','Whether earlier speakers deserve priority'], 0, 'Comparable cost estimates can test a factual claim. A value priority also needs a reason.'],
    ['Why does A lack a first-choice majority?', ['A has no supporters','The budget permits two projects','Four of nine is below five'], 2, 'The largest first-choice group is smaller than a majority.'],
    ['How many people prefer C to A?', ['Two','Five','Seven'], 1, 'The two C-first and three B-first panellists put C above A.'],
    ['What would a Condorcet winner do?', ['Beat each rival in a direct comparison','Win only its first contest','Receive exactly four first choices'], 0, 'Each project here loses one comparison, so none qualifies.'],
    ['What do the rankings leave unknown?', ['Which option the first group placed last','How many people put B first','The strength of each preference'], 2, 'An order gives relative position without measuring intensity.']
  ];
  const pairs = [['A','B','C'],['B','C','A'],['C','A','B']];
  const ballots = ['ABC','ABC','ABC','ABC','BCA','BCA','BCA','CAB','CAB'];
  function contest(x,y) {
    const n = ballots.filter(order=>order.indexOf(x)<order.indexOf(y)).length;
    return {winner:n>4?x:y,line:x+' '+n+' · '+y+' '+(9-n)};
  }
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="plural-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Change the order of the votes</h1><div class="read">'+scenario+
      '<p>The first two projects face each other. The winner faces the remaining project. Predict the final winner. Repeat with another first pair to see what the order changes.</p>'+privacy+
      '<form class="ai-form" id="plural-lab">'+choices('pair','Which projects meet first?',['A and B','B and C','C and A'])+
      choices('last','Which project wins the final comparison?',['A','B','C'])+
      '<button>Trace both votes</button></form><section class="ai-form" id="plural-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Pluralism and disagreement · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="plural-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a neutral argument map. Cite the panel and one reading. Compare two voting orders, show a tally, defend a procedure, give the strongest objection and explain a limitation.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="plural-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Count the pairs','Change the voting order','Check your reasoning','Review disagreement'];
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
    const record = ['Hephzibah Behulah University · PO202-M1 · Pluralism and disagreement · Independent practice only',title,
      'Fictional Harbour Park 2030 · A garden, B games court, C meeting area · 4 ABC, 3 BCA, 2 CAB.',
      'Value Pluralism · '+source,'Social Choice Theory · '+analysis,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO202-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#plural-lab');
    if (lab) {
      const results = document.querySelector('#plural-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const [x,y,z] = pairs[Number(lab.elements['plural-pair'].value)];
        const prediction = 'ABC'[Number(lab.elements['plural-last'].value)];
        const first = contest(x,y), final = contest(first.winner,z);
        const lines = [
          'Your choice · '+prediction+'. '+(prediction===final.winner?'Correct.':'Review the group whose first choice is absent from the final pair. Check all nine rankings.'),
          'First vote · '+first.line+'. '+first.winner+' advances.',
          'Final vote · '+final.line+'. '+final.winner+' wins.'
        ];
        report(results,'Final winner · '+final.winner,lines,
          'Compare all three orders. The panel and rankings stayed fixed. Why should a report include the voting procedure?','votes');
      };
    }
    const form = document.querySelector('#plural-quiz');
    if (form) {
      const feedback = document.querySelector('#plural-feedback');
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
          const answer = Number(form.elements['plural-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can verify the counts, identify the competing values and understand your objection and reply. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
