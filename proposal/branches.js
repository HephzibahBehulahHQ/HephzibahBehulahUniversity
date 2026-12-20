window.BranchesStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO101/PO101-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Branches of government</h2><p>Follow a German federal bill and distinguish a parliamentary vote from an administrative decision and a court judgment.</p>'+link(1,'Start module 2')+link(4,'Check your institutional reasoning')+'</section>';
  const source = 'https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html';
  const passage = 'https://www.bundestag.de/en/parliament/function/legislation/passage-245704';
  const reference = '<p>Germany · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Basic Law, English translation including the 22 March 2025 amendments</a> · Articles 20, 50, 76–78, 82, 83 and 92. Read alongside the <a class="ee-link" href="'+passage+'" target="_blank" rel="noopener noreferrer">Bundestag guide to legislation</a>. Both open in a new tab.</p>';
  const reading = `<div class="read"><h2>Three jobs behind one headline</h2>
    <p>A report says “Government approves a new rule.” Who acted? Article 20(2) of Germany’s Basic Law distinguishes legislative, executive and judicial bodies. Start with the action rather than the headline.</p>
    <ul><li><strong>Legislative.</strong> The Bundestag votes on federal bills. The Länder, Germany’s states, participate through the Bundesrat. A committee can recommend changes before the chamber votes.</li>
    <li><strong>Executive.</strong> Public authorities administer the law. Under Article 83 the Länder generally carry out federal laws, subject to constitutional exceptions.</li>
    <li><strong>Judicial.</strong> Judges decide legal disputes within their jurisdiction. Article 92 identifies courts at both federal and state levels.</li></ul>
    <p>Branch and level answer different questions. An office of a Land and a court of that same Land belong to the same level but perform different jobs. Institutions can also interact. The Federal Government can introduce a bill under Article 76. That step alone gives the proposal no legal effect.</p>
    <details class="ai-day" id="branch-scope"><summary>Is a committee recommendation the final decision?</summary><p>No. It helps the Bundestag consider the text. The parliamentary vote, the Bundesrat procedure and the steps for publication still matter. Look for an effective date before claiming a rule applies.</p></details>
    ${reference}</div>`;
  const scenario = '<p>Fictional German case · Assume a federal act about equipment certificates has completed the required legislative steps. Its published text sets 1 July 2025 as the effective date. Assume a Land office is competent and a court later accepts a challenge. The certificate scheme and dates are invented.</p>';
  const worked = `<h1>When does the certificate rule apply?</h1><div class="read">${scenario}
    <p>A newspaper reports a committee recommendation in May. The fictional act is published on 15 June. A reader asks whether a new requirement applies on 20 June.</p>
    <details class="ai-day" id="branch-date"><summary>Compare the three dates</summary><p>The committee proposed wording. Publication made the final text available. The act specifies 1 July, so its new requirement is still outside its effective period on 20 June. Article 82 distinguishes publication from entry into force.</p></details>
    <h2>Read the later documents</h2>
    <p>On 8 July the Land office refuses a certificate. On the assumed facts this is executive action. A later judgment reviewing the refusal is judicial action. Both concern one certificate, yet each document answers a different question.</p>
    <p>Was the refusal lawful? The dates show only that the new act was in force. To answer the merits we would need the eligibility provisions, facts, reasons and judgment. Recording a challenge tells us nothing about who won.</p>
    <h2>Question for the editor</h2>
    <p>Replace “Government decides the case” with a precise headline. For example, “Land office refuses certificate under new rule. Court hears challenge.” Keep the vote and publication in the background chronology.</p>${reference}</div>`;
  const claims = [
    ['A Bundestag committee recommends revised wording.',0,'The recommendation prepares the legislative vote.'],
    ['A Land office applies the act to an application.',1,'An authority administers the rule in a specific case.'],
    ['A court gives judgment on the certificate refusal.',2,'Judges resolve the legal dispute.'],
    ['The Bundesrat considers a bill adopted by the Bundestag.',0,'The Länder are participating in federal legislation in this step.'],
    ['Judges rule on a dispute about the meaning of the act.',2,'Interpretation in deciding a court case is judicial work.'],
    ['The Land office issues a certificate after checking the file.',1,'Processing the application and issuing the document are executive tasks.']
  ];
  const labels = ['Legislative','Executive','Judicial'];
  const quiz = [
    ['A committee recommends a change. What has happened?', ['The chamber has received a proposal to consider','The rule now applies everywhere','A court has decided a dispute'], 0, 'Committees examine details and recommend wording. The remaining steps still matter.'],
    ['Which statement fits Article 83?', ['Only federal courts administer acts','Every act requires a new national office','The Länder generally carry out federal laws, with exceptions'], 2, 'The constitutional default gives this task to the Länder.'],
    ['What distinguishes two Bundesrat routes?', ['All bills require identical votes','Some require consent. Others follow an objection procedure','The Bundesrat replaces the courts'], 1, 'Articles 77 and 78 distinguish consent and objection. Check the bill type before describing its route.'],
    ['The fictional act was published on 15 June and specifies 1 July. When does it take effect?', ['1 July','15 June','The May committee meeting'], 0, 'The example gives an explicit commencement date.'],
    ['Which document best establishes how a court resolved this dispute?', ['A campaign speech','The committee agenda','The judgment in that case'], 2, 'Use the court’s actual decision and reasons to check what it decided.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="branch-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return '<h1>Branches of government</h1>';
    if (i===2) return worked;
    if (i===3) return '<h1>Sort six actions</h1><div class="read">'+scenario+
      '<p>Classify the function in each example. Passing and preparing a law are legislative tasks. Administering it is executive work. Adjudicating a dispute is judicial work.</p>'+privacy+
      '<form class="ai-form" id="branch-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="branch-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Branches of government · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="branch-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a neutral brief about the fictional certificate. Compare two institutions and their actions. Cite a Basic Law article and the Bundestag guide. Explain your method, finding and one limit.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="branch-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Read the certificate case','Sort six actions','Check your reasoning','Revisit the bill'];
    return (i===1?reading:'')+'<div class="read">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,next[i])+'</div>';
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
    const record = ['Hephzibah Behulah University · PO101-M2 · Branches of government · Independent practice only',title,
      'Germany · Fictional certificate, 2025 · Basic Law Articles 20, 50, 76–78, 82, 83 and 92 · '+source,
      'Bundestag · '+passage,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO101-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#branch-lab');
    if (lab) {
      const results = document.querySelector('#branch-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['branch-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 actions',lines,'To retry, change a choice and check again. For each action, identify the actor, its task and a document that would record the result.','actions');
      };
    }
    const form = document.querySelector('#branch-quiz');
    if (form) {
      const feedback = document.querySelector('#branch-feedback');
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
          const answer = Number(form.elements['branch-q'+j].value);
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
