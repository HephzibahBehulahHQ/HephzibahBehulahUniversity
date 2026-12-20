window.RightsStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO105/PO105-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Due process and rights</h2><p>A notice was delivered. What would show that the accused could understand the charge?</p>'+link(1,'Start module 2')+link(4,'Check your rights brief')+'</section>';
  const source = 'https://www.ohchr.org/sites/default/files/ccpr.pdf';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">United Nations, International Covenant on Civil and Political Rights (1966), Article 14, PDF, opens in a new tab</a>. <a class="ee-link" href="https://legal.un.org/unjuridicalyearbook/pdfs/english/by_volume/1966/chpIV.pdf#page=20" target="_blank" rel="noopener noreferrer">Alternative UN copy · Article 14, PDF pages 20–21</a>. The treaty is real. The state, people and court records are invented. This is a historical classroom simulation with no advice on individual proceedings.</p>';
  const notice = '<section class="ai-day"><h2>Fictional State of Alder · June 2005</h2><p>Assume the state is bound by Article 14 without relevant qualifications. An adult faces a criminal charge on 3 June. The person understands language B and cannot understand or speak language A. On 3 June the clerk records giving a detailed account of the nature and basis of the charge in B. On 10 June the hearing proceeds in A. The transcript expressly records a request for an interpreter and the court’s refusal. No interpretation is provided. The file says nothing about preparation facilities or conversations with counsel.</p></section>';
  const reading = `<h1>Separate a fair process from a verdict</h1><div class="read">
    <p>A court observer can ask how someone was informed and whether they could participate without deciding whether the accusation is true. Due process concerns the procedures used when an authority makes a decision. The safeguards depend on the governing source and the kind of proceeding.</p>
    <h2>Identify the proceeding first</h2>
    <p>The International Covenant on Civil and Political Rights is a 1966 treaty. Article 14(1) addresses equality before courts and tribunals and a fair hearing in specified proceedings. Paragraph 2 protects the presumption of innocence in criminal cases. Paragraph 3 sets out minimum criminal-charge safeguards. Do not automatically transfer that list to a school meeting or an employment interview.</p>
    <details class="ai-day" id="fair-scope"><summary>Are notice and interpretation the same safeguard?</summary><p>Article 14(3)(a) concerns receiving prompt, detailed information about the accusation in a language the person understands. Article 14(3)(f) concerns free interpretation when the person cannot understand or speak the language used in court. A translated notice can address one problem while leaving the other unresolved.</p></details>
    <h2>Read the record in both directions</h2>
    <p>Paragraph 3(b) concerns adequate time and facilities to prepare and communication with counsel of one’s choice. A calendar can show elapsed time. It cannot by itself show what material was available or how demanding the preparation was.</p>
    <p>Test each statement against the file. A recorded event can support a statement or contradict it. Silence can leave the question open. Keep a request for further evidence separate from a finding.</p>${reference}</div>`;
  const worked = `<h1>Test the hearing record</h1><div class="read">${notice}
    <p>Start a timeline. On 3 June the charge and the explanation are recorded on the same day. The clerk identifies the language, detail and basis of the charge. Those facts support the notice safeguard in paragraph 3(a) on the assumed record.</p>
    <details class="ai-day" id="fair-count"><summary>Does the earlier explanation resolve the hearing issue?</summary><p>On 10 June the court uses language A. The accused cannot follow it. The transcript records a refusal and the case confirms that no interpretation occurred. This conflicts with the free interpretation safeguard in paragraph 3(f). An earlier explanation in B cannot replace interpretation of the hearing.</p></details>
    <h2>Describe the remaining uncertainty</h2>
    <p>Seven days elapsed between the dates. Article 14(3)(b) gives no universal seven-day test. Ask when relevant materials became available, how complex the case was and whether communication with chosen counsel was possible. The file establishes neither adequate preparation nor a refusal of every opportunity to prepare.</p>
    <p>A careful report separates the documented language barrier from the open preparation question. Neither finding determines guilt, the eventual verdict or a domestic remedy.</p>${reference}</div>`;
  const labels = ["Supported by the file","Contradicted by the file","Unresolved on this file"];
  const claims = [
    ["The clerk recorded an explanation in B on 3 June.",0,"The entry names both the date and the language."],
    ["The 10 June hearing was conducted in B.",1,"The hearing was conducted in A."],
    ["The accused spoke with chosen counsel before the hearing.",2,"The file gives no account of communication with counsel."],
    ["The court refused the request for an interpreter.",0,"The transcript expressly records the refusal."],
    ["The defence had adequate preparation facilities.",2,"There is no information about the facilities available."],
    ["An interpreter assisted during the hearing.",1,"The case expressly states that no interpretation was provided."]
  ];
  const quiz = [
    ["Which provision concerns the initial explanation of the charge?",["Article 14(3)(f)","Article 14(3)(a)","Article 14(2)"],1,"Paragraph 3(a) addresses timing, detail and understandable language for the accusation."],
    ["Which fact most directly raises a concern under paragraph 3(f)?",["The accused could not follow the court language and received no interpretation","The clerk used B for notice","Seven days elapsed"],0,"The interpretation safeguard concerns access to the language used in court."],
    ["What does the seven-day interval establish?",["Preparation was adequate","Preparation was impossible","The time elapsed between the two recorded dates"],2,"Timing alone cannot establish adequacy. Case demands and available facilities matter."],
    ["Which evidence addresses the open issue under paragraph 3(b)?",["The colour of the notice","Records of access to materials and opportunities to contact counsel","The name of the courtroom"],1,"Both the resources for preparation and communication with counsel matter."],
    ["What conclusion is justified about guilt?",["The supplied procedure records cannot establish guilt","The interpreter refusal proves innocence","A detailed accusation proves guilt"],0,"Article 14(2) protects the presumption of innocence. The procedural facts do not determine the accusation."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="fair-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Change the hearing record. Remove the request, refusal and statement that no interpretation occurred. Instead, the only new entry says “Interpreter booked for 10 June.” Keep the dates and language facts unchanged. Reassess hearing access, identify what remains unknown and name one record that could settle the question.';
  const extension = '<section class="ai-day" id="fair-extension"><h2>Independent work · A booking without an attendance record</h2>'+
    '<p>'+task+'</p><p>Keep this second analysis with your downloaded answers for the public-evidence dossier. Use fictional records only.</p>'+
    '<details><summary>Check the revised finding</summary><p>A booking documents an arrangement. It leaves delivery of interpretation unresolved. A hearing transcript or attendance record describing interpretation could clarify whether assistance was provided in B throughout the hearing. Check any charge for the service separately. Notice in B and the uncertainty about preparation remain unchanged.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Classify six claims</h1><div class="read">'+notice+reference+
      '<p>Judge each factual statement against the supplied file. Use “contradicted” only when the record provides contrary evidence.</p>'+privacy+
      '<form class="ai-form" id="fair-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="fair-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Due process and rights · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="fair-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an observer’s brief. Cite the case, treaty and relevant paragraphs. Compare notice with hearing access, explain what seven days can establish and request missing evidence. Keep procedure, guilt and remedies separate.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="fair-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Test the hearing record','Classify six claims','Check your reasoning','Review the safeguards'];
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
    const record = ['Hephzibah Behulah University · PO105-M2 · Due process and rights · Independent practice only',title,
      'Alder, fictional June 2005 · Accused understands B and cannot speak or understand A. Notice in B on 3 June. Hearing in A on 10 June with interpretation refused and absent. Preparation facilities and counsel contact unknown.',
      'United Nations, International Covenant on Civil and Political Rights (1966), Article 14, PDF · '+source,'Alternative UN copy · Article 14, PDF pages 20–21 · https://legal.un.org/unjuridicalyearbook/pdfs/english/by_volume/1966/chpIV.pdf#page=20',...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO105-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#fair-lab');
    if (lab) {
      const results = document.querySelector('#fair-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['fair-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Rewrite an unresolved claim as a precise question for the records officer.','statements');
      };
    }
    const form = document.querySelector('#fair-quiz');
    if (form) {
      const feedback = document.querySelector('#fair-feedback');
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
          const answer = Number(form.elements['fair-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, distinguish recorded facts, procedural concerns and questions that remain open. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
