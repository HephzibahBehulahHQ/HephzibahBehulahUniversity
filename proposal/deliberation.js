window.DeliberationStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO202/PO202-M4-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Structured public deliberation</h2><p>How can a panel hear competing reasons and preserve disagreement in its recommendation?</p>'+link(1,'Start module 4')+link(4,'Check your meeting plan')+'</section>';
  const source = 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2020/06/innovative-citizen-participation-and-new-democratic-institutions_11aa2baf/339306da-en.pdf#page=120';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">OECD, Innovative Citizen Participation and New Democratic Institutions, 2020 · Good practice principles, PDF opens in a new tab</a>. The agenda and participant counts below are invented for a classroom exercise.</p>';
  const scenario = '<section class="ai-day"><h2>Fictional Bay Forum · 2030</h2><p>The council asks a volunteer panel whether to extend weekend opening at the public library. Its recommendation is advisory. The council retains the decision and promises a written response within 30 days.</p><p>After advance reading and earlier evidence sessions, the panel has a 60-minute closing meeting. It sets aside 6 minutes to restate the question, 18 for questions about the evidence and 12 to review the recommendation and record dissent. The remaining time is shared equally for individual contributions.</p></section>';
  const reading = `<h1>What should happen before a vote?</h1><div class="read">
    <p>A show of hands can count preferences. Deliberation asks participants to weigh reasons, hear objections and reconsider their views. A useful record explains why a proposal survived scrutiny and where disagreement remains.</p>
    <h2>Build a decision process</h2>
    <ol><li><strong>Set the remit.</strong> State the question, budget constraints, what can change, who decides and when the public can expect a response.</li>
    <li><strong>Check inclusion.</strong> Ask who could participate, whose perspective is missing and which formats or access arrangements would help. A volunteer panel cannot automatically speak for everyone.</li>
    <li><strong>Test evidence.</strong> Share comparable figures and identify gaps. Allow questions of people with contrasting experience and expertise.</li>
    <li><strong>Exchange reasons.</strong> Ask each speaker to summarise a competing view fairly before responding. Offer written contributions and a chance to correct the summary.</li>
    <li><strong>Report and follow up.</strong> Record the recommendation, objections, uncertainties and decision maker’s response without publishing private details.</li></ol>
    <details class="ai-day" id="forum-scope"><summary>Does equal time guarantee equal influence?</summary><p>No. Language, preparation, access to evidence and the way the facilitator summarises contributions can all matter. Ask participants to review the draft and correct omissions.</p></details>
    ${reference}</div>`;
  const worked = `<h1>Chair the last hour</h1><div class="read">${scenario}
    <p>Eight people attend. One argues for Sunday access for shift workers. Another worries that moving staff from weekdays will reduce access for others. A useful comparison needs staffing limits, current hours, requests for Sunday access and likely effects on other days.</p>
    <details class="ai-day" id="forum-total"><summary>How many minutes can each person use?</summary><p>The protected blocks take 6 + 18 + 12 = 36 minutes. That leaves 24 minutes. Eight equal slots allow 3 minutes each, including any handover time. If a facilitator reads a written contribution, count that time within its author’s slot.</p></details>
    <h2>Record the disagreement accurately</h2>
    <p>Five members recommend a four-week Sunday trial, two oppose it and one abstains. Five of eight members supported the proposal. Counting only the seven yes or no votes would give a different denominator. State which you used.</p>
    <p>A possible minute reads “Five members favoured a trial to test weekend demand. Two objected because weekday staffing remains uncertain. One abstained. The panel requests a staffing comparison before implementation.”</p>
    <p>The minutes show the panel’s view. They cannot establish how the entire town feels or whether the council will adopt the proposal. Ask the council to explain its decision against the objections when it responds.</p></div>`;
  const quiz = [
    ['Who decides under the fictional remit?', ['The chair alone','The council','The participant who speaks first'], 1, 'The panel advises. The council retains the decision and promises a written response.'],
    ['What belongs in the evidence discussion?', ['Comparable staffing figures and missing demand data','Only views supporting longer hours','An unsupported claim of unanimous support'], 0, 'Participants need evidence that lets them test both the access argument and the staffing objection.'],
    ['Eight members share 24 minutes equally. What is each slot?', ['Eight minutes','Four minutes','Three minutes'], 2, 'Divide 24 by eight. The protected blocks have already been removed.'],
    ['Five favour the trial, two oppose and one abstains. Which report is accurate?', ['All residents support the proposal','Five of eight panel members support the trial','Five of eight members oppose the trial'], 1, 'The count describes this panel. The dissent and abstention should remain visible.'],
    ['How can the public check the council’s follow-up?', ['Compare its dated response with the recommendation and objections','Assume silence means approval','Discard dissent after a vote'], 0, 'The response should identify the action taken and explain how the reasons were weighed.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="forum-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Protect the discussion time</h1><div class="read">'+scenario+
      '<p>Keep all three protected blocks. Vary attendance and predict the length of an equal speaking slot. Include handovers within each slot.</p>'+privacy+
      '<form class="ai-form" id="forum-lab">'+choices('attend','Participants',['6','8','12'])+
      choices('slot','Minutes per participant',['2','3','4'])+
      '<button>Check the agenda</button></form><section class="ai-form" id="forum-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Structured public deliberation · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="forum-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a short recommendation. Cite the case and the OECD guidance, show your time calculation, give the strongest objection, explain how to include a missing perspective and specify a follow-up check.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="forum-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Chair the last hour','Plan the agenda','Check your reasoning','Review deliberation'];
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
    const record = ['Hephzibah Behulah University · PO202-M4 · Structured public deliberation · Independent practice only',title,
      'Fictional Bay Forum, 2030 · 60 minutes · Protected blocks 6, 18 and 12 minutes.',
      'OECD · Good practice principles, 2020 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO202-M4-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#forum-lab');
    if (lab) {
      const results = document.querySelector('#forum-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = [6,8,12][Number(lab.elements['forum-attend'].value)];
        const prediction = 2+Number(lab.elements['forum-slot'].value);
        const available = 60-6-18-12;
        const lines = [
          'Your prediction · '+prediction+' minutes. '+(prediction===available/count?'Correct.':'Review. Subtract the three protected blocks before dividing.'),
          'Individual time · '+available+' minutes shared by '+count+'. Slot · '+(available/count)+' minutes.',
          'Your plan totals '+(36+prediction*count)+' minutes including the protected blocks.',
          'Equal slots address speaking time. They leave questions about access to materials and who was invited.'
        ];
        report(results,count+' participants',lines,'Which arrangement would help participants who prefer to submit a written response? Keep the evidence and dissent blocks intact.','agenda');
      };
    }
    const form = document.querySelector('#forum-quiz');
    if (form) {
      const feedback = document.querySelector('#forum-feedback');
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
          const answer = Number(form.elements['forum-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can verify the agenda, objection, participation plan and follow-up. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
