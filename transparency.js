window.TransparencyStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO105/PO105-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Transparency and records</h2><p>A contractor stores the booking ledger. Does the council still hold the information?</p>'+link(1,'Start module 3')+link(4,'Check your records brief')+'</section>';
  const source = 'https://www.legislation.gov.uk/ukpga/2000/36/2026-07-16/data.html';
  const guide = 'https://ico.org.uk/for-organisations/foi/freedom-of-information-and-environmental-information-regulations/information-you-hold-for-the-purposes-of-foia/';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK Freedom of Information Act 2000, sections 1–3, version dated 16 July 2026, opens in a new tab</a>. <a class="ee-link" href="'+guide+'" target="_blank" rel="noopener noreferrer">Supplementary Information Commissioner’s Office guide to holding information</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0</a>. Links open in new tabs. The fictional archive illustrates a historical source exercise in England. This is general education with no advice on individual requests.</p>';
  const notice = '<section class="ai-day"><h2>Fictional English council · Rowan Hall, 16 July 2026</h2><p>Assume a covered council receives a valid request about June bookings. Its own signed minutes record a decision to extend opening hours. A contractor keeps the booking ledger and cancellation log on the council’s behalf. The council stores a club’s separate register solely on the club’s behalf and never uses it for council work. No one has checked whether an evaluation memo exists. The council has never recorded a forecast of next year’s demand. Producing one would require new judgement.</p></section>';
  const reading = `<h1>Separate three questions about a public record</h1><div class="read">
    <p>A resident wants to know why evening hours changed. The council says the booking database is elsewhere. Before drawing a conclusion, distinguish what was recorded, who holds it and what can be disclosed.</p>
    <h2>What information is sought?</h2>
    <p>Under section 1 of the UK Freedom of Information Act 2000, a valid request generally engages questions about confirming whether the authority holds the described information and communicating it if held. The Act sets conditions and exceptions. For this exercise use the records as they stand when the request arrives, with no later changes.</p>
    <p>Requesting recorded reasons differs from asking an officer to produce a fresh opinion. An existing entry can answer a question even if nobody has prepared a document with the requested title. Identify the information before narrowing your search to particular file names.</p>
    <details class="ai-day" id="foirec-scope"><summary>Can information be held outside the council’s own offices?</summary><p>Yes. Section 3(2) includes information another person holds on the authority’s behalf. Conversely, an authority may possess material solely for another party. Examine the actual arrangement and purpose. A storage address alone cannot settle the issue.</p></details>
    <h2>Would the information be released?</h2>
    <p>Holding information is one stage of the enquiry. Section 2 addresses exemptions, including situations affecting confirmation itself. A finding that information is held does not settle disclosure. Keep an unsearched location distinct from a confirmed absence.</p>${reference}</div>`;
  const worked = `<h1>Trace the council records</h1><div class="read">${notice}
    <p>Start with a bounded question. Which records document the change in hours and the June booking pattern? Record the request date, period, record holder, purpose and outstanding checks.</p>
    <details class="ai-day" id="foirec-count"><summary>Which entries should the council include in its search?</summary><p>The decision appears in its own minutes. The contractor keeps the ledger and cancellation log for the council. Both contractor records fall within the holding rule on the stated facts. The club register sits with the council for the club alone. It falls outside that rule on these assumptions.</p></details>
    <h2>Check what each record can establish</h2>
    <p>Minutes can show a decision without supplying the full reasons for it. Booking records can show reservations without proving attendance. Look for an existing evaluation memo in the relevant team’s records. Document the locations checked and any gaps before claiming it does not exist.</p>
    <p>A new forecast would require a prediction absent from the records. The request for existing information does not require the council to invent one. A useful alternative is to identify recorded bookings and cancellations for a specified period. Assess any applicable disclosure restrictions separately.</p>${reference}</div>`;
  const labels = ["Held by the council","Not held by the council","Unresolved on these facts"];
  const claims = [
    ["The decision recorded in the council’s own minutes.",0,"The council keeps these minutes for its own work."],
    ["The register kept solely for the club.",1,"Physical custody alone does not make the information the council’s own."],
    ["An evaluation memo that nobody has looked for yet.",2,"The team needs to check relevant records before deciding."],
    ["The June ledger maintained on behalf of the council.",0,"The contractor stores it for the authority."],
    ["A new forecast that requires fresh judgement and was never recorded.",1,"The forecast itself is absent even if some underlying data exist."],
    ["The cancellation log kept by the contractor for the council.",0,"Off-site storage does not change the stated purpose."]
  ];
  const quiz = [
    ["What matters most for the contractor’s ledger under section 3(2)?",["The distance to the contractor’s office","On whose behalf the contractor holds it","The colour of its cover"],1,"The contractor acts for the council in keeping the ledger."],
    ["What do the signed minutes establish in this file?",["A decision to extend hours","Every reason behind the decision","The number who attended each booking"],0,"The case confirms the decision alone among these claims."],
    ["What should an observer report about the evaluation memo?",["It must have been destroyed","It must exist","Its existence remains unverified"],2,"No search has been made for the memo."],
    ["Why distinguish the ledger from a new demand forecast?",["The two records always have identical content","The forecast requires a judgement that was never recorded","All predictions automatically have to be disclosed"],1,"Existing booking data and a new prediction are different information."],
    ["What follows once the ledger is identified as held?",["Consider applicable disclosure rules","Every entry must immediately be published","All reservations prove attendance"],0,"The holding question does not resolve exemptions or prove that people attended."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="foirec-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Change one fact. On the request date the council also uses the club register’s monthly booking totals for its own hall planning. All other entries remain solely in storage for the club. Classify the totals and the remaining entries separately. Give the relevant subsection, explain what changed and name a record that could verify the new use.';
  const extension = '<section class="ai-day" id="foirec-extension"><h2>Independent work · One register, two purposes</h2>'+
    '<p>'+task+'</p><p>Keep both versions of the register analysis in your public-evidence dossier. Use fictional information only.</p>'+
    '<details><summary>Check the revised analysis</summary><p>Under section 3(2)(a), the council now holds the monthly totals for its own work as well as for the club. Other entries still kept solely for the club remain outside the holding rule on the stated facts. Verify the totals against a dated planning report. This does not resolve whether any particular item must be disclosed.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Classify six information items</h1><div class="read">'+notice+reference+
      '<p>Classify each item at the time of the request. Assume the contractor and club arrangements described in the case. Decide only whether the council holds the information.</p>'+privacy+
      '<form class="ai-form" id="foirec-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="foirec-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Transparency and records · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="foirec-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a records brief. Cite the case, date and statutory provisions. Contrast the contractor and club, state one missing check, distinguish a new forecast from an existing record and explain why disclosure remains a separate question.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="foirec-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Trace the council records','Classify six information items','Check your reasoning','Review the holding rule'];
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
    const record = ['Hephzibah Behulah University · PO105-M3 · Transparency and records · Independent practice only',title,
      'Rowan Hall, fictional England 16 July 2026 · Council minutes, contractor ledger and cancellations, club-only register, unchecked memo and unrecorded forecast.',
      'UK Freedom of Information Act 2000, sections 1–3, version dated 16 July 2026 · '+source,'ICO guide · '+guide,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO105-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#foirec-lab');
    if (lab) {
      const results = document.querySelector('#foirec-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['foirec-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Draft a neutral question about an existing record and name a location to check.','statements');
      };
    }
    const form = document.querySelector('#foirec-quiz');
    if (form) {
      const feedback = document.querySelector('#foirec-feedback');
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
          const answer = Number(form.elements['foirec-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, separate possession, purpose, an incomplete search and any disclosure decision. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
