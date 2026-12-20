window.ElectoralStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO201/PO201-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Electoral systems</h2><p>Three districts cast 300 votes. How can the same totals produce two different councils?</p>'+link(1,'Start module 1')+link(4,'Check your allocation reasoning')+'</section>';
  const source = 'https://www.parliament.uk/about/how/elections-and-voting/voting-systems/';
  const briefing = 'https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI%282024%29762352';
  const reference = '<p>Method sources · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK Parliament · Voting systems in the UK</a> for single-seat plurality. <a class="ee-link" href="'+briefing+'" target="_blank" rel="noopener noreferrer">European Parliament research briefing · Understanding the d’Hondt method (2024)</a> for the divisor calculation. Both open in a new tab.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Bay Council · 2030</h2><p>Each district records 100 valid votes. Read each line in group order A, B, C.</p><ul><li>North · 42, 38, 20</li><li>Centre · 43, 39, 18</li><li>South · 15, 50, 35</li></ul><p>Each group fields one candidate per single-seat district. For a separate council-wide calculation, treat each candidate vote as a vote for that group’s list. Assume enough candidates, no minimum vote threshold and no ties for a winning place.</p></section>';
  const reading = `<h1>How does a vote become a seat?</h1><div class="read">
    <p>Start with the seat count. A district electing one representative has a district magnitude of one. A district electing three has a magnitude of three. Then ask how the winners are chosen.</p>
    <h2>One seat at a time</h2>
    <p>Under single-seat plurality, often called first past the post, compare the candidates within each district. The largest vote count wins. A majority means more than half, while a plurality can fall short of that.</p>
    <details class="ai-day" id="seat-scope"><summary>Can 42 votes out of 100 win?</summary><p>Yes, against 38 and 20. No opponent has more votes. The winner has a plurality but lacks a majority.</p></details>
    <h2>Several seats in one district</h2>
    <p>For a list allocation using d’Hondt, divide each list’s original vote count by one plus its seats already won. Award the next seat to the highest quotient, then update the divisor for that winner. Keep the vote totals fixed. Repeat until every seat is filled.</p>
    <p>Whole seats limit precision. Even a proportional formula can give a small list no seat. The examples below avoid ties. For an actual count, check the jurisdiction’s tie rules, eligible lists, dates and thresholds.</p>
    ${reference}
    <p>Build on PO101 by distinguishing a rule from an opinion about its merits. These examples compare mechanisms. They do not predict how anyone would vote under a change of rules.</p></div>`;
  const worked = `<h1>Count the same 300 votes twice</h1><div class="read">${scenario}
    <h2>Three separate districts</h2>
    <p>North and Centre elect A with 42 and 43. South elects B with 50. The seat totals are A 2, B 1, C 0. Check the vote totals by adding each column. A has 100, B has 127 and C has 73. B has the most votes overall, while A wins the most districts.</p>
    <details class="ai-day" id="seat-total"><summary>Pool the districts for three list seats. Who wins each round?</summary><ol>
    <li>B leads with 127. Its next quotient is 127 ÷ 2 = 63.5.</li>
    <li>A has 100 against 63.5 and 73. A wins. Its next quotient is 50.</li>
    <li>C has 73 against 50 and 63.5. C wins. The result is one seat each.</li></ol></details>
    <h2>How much changed?</h2>
    <p>Group C has about 24.3% of votes and either zero or one of the three seats. Neither allocation gives C exactly 24.3% of seats. A district seat identifies one local winner. Pooling lets support spread across districts contribute to a list seat.</p>
    <p>The comparison changes both the district boundaries and the formula. Holding votes fixed lets us check the arithmetic, but it cannot isolate one cause or show how campaigning and turnout might change.</p>${reference}</div>`;
  const quiz = [
    ['Why does A win North?', ['Its 42 votes exceed each rival’s total','It has more than half the votes','It has the most votes council-wide'], 0, '42 beats 38 and 20. A majority of 100 would require at least 51.'],
    ['Which group has the largest pooled total?', ['A with 100','C with 73','B with 127'], 2, 'Add 38, 39 and 50 for B. The three groups together total 300.'],
    ['After B wins one list seat, what is its next quotient?', ['127','63.5','126'], 1, 'Divide the original 127 by one plus the seat already won.'],
    ['What is the district magnitude when all three seats are pooled?', ['Three','One','One hundred'], 0, 'Magnitude counts seats elected in a district.'],
    ['Which limitation belongs in a comparison of the two councils?', ['Every real election uses these exact rules','A proportional method always matches vote shares exactly','The example holds voting behaviour fixed and changes both geography and formula'], 2, 'The same ballots support a mechanical comparison. The exercise cannot measure responses to new rules.']
  ];
  const totals = [100,127,73];
  function allocate(count) {
    const seats = [0,0,0], lines = [];
    let last;
    for (let i=1;i<=count;i++) {
      const values = totals.map((v,j)=>v/(1+seats[j]));
      const winner = values.indexOf(Math.max(...values));
      lines.push('Seat '+i+' · '+totals.map((v,j)=>'ABC'[j]+' '+v+' ÷ '+(seats[j]+1)).join(', ')+' · Winner '+'ABC'[winner]);
      last = 'ABC'[winner];
      seats[winner]++;
    }
    return {seats,lines,last};
  }
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="seat-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Add seats to the pooled count</h1><div class="read">'+scenario+
      '<p>Keep one council-wide district and the d’Hondt formula. Only the number of seats changes. Use pooled totals A 100, B 127, C 73. Predict which list will win the final seat. Check the divisors before choosing again.</p>'+privacy+
      '<form class="ai-form" id="seat-lab">'+choices('count','How many seats are available?',['Three','Four','Five'])+
      choices('last','Who wins the final seat?',['A','B','C'])+
      '<button>Trace the allocation</button></form><section class="ai-form" id="seat-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Electoral systems · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="seat-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Compare the two three-seat councils. Cite both method sources, show one calculation, explain the difference and identify an assumption that may fail in a real election.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="seat-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Count the votes twice','Add list seats','Check your reasoning','Review the methods'];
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
    const record = ['Hephzibah Behulah University · PO201-M1 · Electoral systems · Independent practice only',title,
      'Fictional Bay Council 2030 · A, B, C · North 42/38/20 · Centre 43/39/18 · South 15/50/35',
      'UK Parliament · '+source,'European Parliament · '+briefing,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO201-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#seat-lab');
    if (lab) {
      const results = document.querySelector('#seat-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = 3+Number(lab.elements['seat-count'].value);
        const prediction = 'ABC'[Number(lab.elements['seat-last'].value)];
        const {seats,lines,last} = allocate(count);
        lines.unshift('You chose '+prediction+'. '+(prediction===last?'Correct.':'Review the last divisors. The final seat goes to '+last+'.'));
        report(results,'Seats · A '+seats[0]+', B '+seats[1]+', C '+seats[2],lines,
          'Compare adjacent council sizes. Which quotient changed after the last seat? Keep the original vote totals for every division.','seats');
      };
    }
    const form = document.querySelector('#seat-quiz');
    if (form) {
      const feedback = document.querySelector('#seat-feedback');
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
          const answer = Number(form.elements['seat-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can check both sources, reproduce each allocation and locate the limits of your comparison. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
