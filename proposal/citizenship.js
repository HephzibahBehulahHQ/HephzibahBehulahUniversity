window.CitizenshipStudy = (() => {
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/PO101/PO101-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Citizenship and rights</h2><p>Who can comment on a bus route? Who can vote? Compare a town notice with an international treaty.</p>'+link(1,'Start module 1')+link(4,'Check your source reading')+'</section>';
  const source = 'https://treaties.un.org/doc/Publication/UNTS/Volume%20999/volume-999-I-14668-English.pdf';
  const reference = '<p>Primary source · United Nations, <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">International Covenant on Civil and Political Rights (1966), Articles 19 and 25 · PDF, opens in a new tab</a>. See PDF pages 8–9. The summaries here paraphrase the English text.</p>';
  const notice = '<section class="ai-day"><h2>Town notice · Fictional Larkport, April 2030</h2><p><strong>A · Consultation.</strong> All residents may send written comments on the proposed bus route through 12 April. The council will publish a summary. Comments are advisory.</p><p><strong>B · Council election.</strong> Only people listed on the final electoral register may cast a ballot on 24 April. The ballot chooses councillors only. Written comments are excluded from the vote count.</p></section>';
  const reading = `<h1>Who gets a say?</h1><div class="read">
    <p>Imagine that the last evening bus might stop running. You live near its final stop. A neighbour says, “If you can send a comment, you can vote too.” Which words in the notice would settle that?</p>
    ${notice}
    <h2>Separate status from action</h2>
    <p>Citizenship describes a legal bond with a state. Residence concerns where someone lives. A register records names for a particular purpose. Someone can live in town without being a citizen of the country. Knowing one fact alone does not establish the other two.</p>
    <p>A right identifies something a person is entitled to do or receive. A procedure describes how to exercise it. A consultation gathers views. An election here selects representatives. Who is named in each rule? What action does the text cover? Which conditions apply?</p>
    <h2>Compare the wording</h2>
    <p>Article 19(2) covers everyone’s freedom to seek, receive and share ideas and information. Under Article 19(3), restrictions on that freedom must have a basis in law and be necessary for a listed purpose, such as protecting other people’s rights or reputations.</p>
    <p>Article 25 addresses citizens. It covers participation in public affairs, voting and standing in genuine periodic elections, and equal access to public service. It rules out unreasonable restrictions and the distinctions specified in Article 2.</p>
    ${reference}
    <details class="ai-day" id="civic-scope"><summary>Does Article 25 tell us who is on the town register?</summary><p>No. It describes rights of citizens. It supplies neither a local list nor a blanket ban on voting by others. For an actual election, check the jurisdiction, date, applicable law and official eligibility guidance.</p></details>
    <p>The notice is a fictional classroom source. We can test claims about its wording without deciding whether a real election procedure is lawful.</p></div>`;

  const worked = `<h1>One resident, two decisions</h1><div class="read">${notice}
    <p>On 10 April, Jo lives in Larkport and wants to keep the evening bus. Jo’s name is absent from the final register. The case says nothing about Jo’s citizenship.</p>
    <h2>Read only as far as the evidence goes</h2>
    <details class="ai-day" id="civic-jo"><summary>May Jo submit a written comment?</summary><p>Yes. Clause A covers residents. Jo lives there and 10 April falls before the deadline. The council promises a summary. Jo has no promise of an individual reply or a particular route decision.</p></details>
    <details class="ai-day"><summary>May Jo cast a ballot under clause B?</summary><p>No. The register is a required condition and Jo is absent. This tells us nothing about why the name is missing, whether a correction is possible or what citizenship Jo holds.</p></details>
    <details class="ai-day"><summary>Can we say the notice breaches the treaty?</summary><p>The evidence is insufficient. We would need the applicable legal framework, registration rules, reason for exclusion and available remedies. A classroom notice alone cannot establish those facts.</p></details>
    <h2>Write a fair comparison</h2>
    <p>Clause A allows residents to share local knowledge. Clause B ties a choice of representatives to a register. Supporters of a register might value a consistent check on participation. Critics might ask how omissions are corrected. Both are arguments to investigate. Neither proves how well this process works.</p>
    ${reference}</div>`;

  const claims = [
    ['Resident Sam may submit a written comment on 12 April.',0,'Clause A includes residents and runs through 12 April.'],
    ['A written comment counts as a ballot for a councillor.',1,'Clause A calls comments advisory. Clause B describes a separate election.'],
    ['Sam is on the final electoral register.',2,'The notice gives no individual entries. Residence alone does not establish registration.'],
    ['The notice requires a register entry before someone votes.',0,'Clause B makes the entry necessary. It does not explain how to obtain one.'],
    ['The council must answer every resident individually.',2,'A summary is promised in A. The notice neither requires nor rules out individual replies.'],
    ['The ballot directly selects the new bus route.',1,'Clause B says the ballot chooses councillors.']
  ];
  const labels = ['Supported','Contradicted','Unresolved'];
  const quiz = [
    ['What does knowing that Jo lives in Larkport establish?', ['A place of residence','Citizenship of the country','An entry in the final register'], 0, 'The case gives a residence. Citizenship and registration need separate evidence.'],
    ['Which group does Article 19(2) address?', ['Only people registered to vote','Only citizens','Everyone'], 2, 'The freedom to exchange information and ideas extends to everyone. Article 19(3) sets conditions for restrictions.'],
    ['What can we infer from the reference to citizens in Article 25?', ['Local registration rules are identical everywhere','Citizens are the rights holders named in that article','Every country must exclude all other residents from local ballots'], 1, 'The article identifies its rights holders. It does not settle every local voting rule.'],
    ['What does clause A promise?', ['A published summary','A route chosen by counting comments','A reply to every writer'], 0, 'Only the summary is specified. The comments are advisory.'],
    ['Which source would best help check an omitted name in a real election?', ['An anonymous discussion','An earlier bus timetable','The relevant election authority’s current register correction procedure'], 2, 'Verify the jurisdiction, election date and current official process before drawing a conclusion.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="civic-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test six claims</h1><div class="read">'+notice+
      '<p>Use the notice alone. Choose Supported if the wording establishes the claim, Contradicted if it conflicts with the wording, or Unresolved if the notice leaves it open. Missing evidence alone cannot prove that a claim is false.</p>'+privacy+
      '<form class="ai-form" id="civic-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="civic-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Citizenship and rights · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="civic-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a neutral brief about a fictional resident. Compare commenting with voting using a notice clause and a treaty article. Explain your reasoning, one conclusion, one uncertainty and a source that could resolve it.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="civic-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Read Jo’s case','Test six claims','Check your reasoning','Revisit the notice'];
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
    const record = ['Hephzibah Behulah University · PO101-M1 · Citizenship and rights · Independent practice only',title,
      'Fictional Larkport · April 2030 · A · resident comments through 12 April, advisory, summary published. B · final register required for the 24 April council election.',
      'UN · ICCPR (1966) · Articles 19 and 25 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO101-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#civic-lab');
    if (lab) {
      const results = document.querySelector('#civic-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['civic-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 claims',lines,'To retry, change a choice and check again. For each unresolved claim, name the additional record you would need.','claims');
      };
    }
    const form = document.querySelector('#civic-quiz');
    if (form) {
      const feedback = document.querySelector('#civic-feedback');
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
          const answer = Number(form.elements['civic-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace both citations, follow your comparison and distinguish a conclusion from a gap in the evidence. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
