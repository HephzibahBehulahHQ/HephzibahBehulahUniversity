window.LegalSourcesStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO105/PO105-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Sources of law</h2><p>Two sections appear side by side in one Act. Did they take effect on the same day?</p>'+link(1,'Start module 1')+link(4,'Check your source brief')+'</section>';
  const source = 'https://www.legislation.gov.uk/ukpga/2018/12/enacted';
  const instrument = 'https://www.legislation.gov.uk/uksi/2018/625/regulation/2/made';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK Data Protection Act 2018 as enacted, heading and section 212, opens in a new tab</a>. <a class="ee-link" href="'+instrument+'" target="_blank" rel="noopener noreferrer">SI 2018/625 as made, regulation 2</a>. <a class="ee-link" href="https://www.parliament.uk/about/how/laws/secondary-legislation/" target="_blank" rel="noopener noreferrer">Supplementary UK Parliament guide to secondary legislation</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0</a>. All links open in new tabs. Historical source-reading exercise only. No advice on current obligations.</p>';
  const notice = '<section class="ai-day"><h2>United Kingdom · May 2018 · Fictional newsroom</h2><p>An editor writes “The whole Act took effect on 25 May.” Check the claim against these real records. The Data Protection Act 2018 is dated 23 May 2018. Section 212(2)(a) brings sections 1 and 3 into force on passage. Section 212(1) allows regulations to set dates subject to exceptions. Statutory Instrument 2018/625, regulation 2(1)(a), lists section 2 for 25 May 2018 so far as it was not already in force.</p></section>';
  const reading = `<h1>Trace a rule to the document that made it</h1><div class="read">
    <p>A headline can draw attention to a legal change. To establish what happened, name the jurisdiction, the provision and the date. Then locate the document with authority to make that change.</p>
    <h2>Distinguish two kinds of legislation</h2>
    <p>In this UK example, Parliament passes an Act. That is primary legislation. An Act can give a minister power to make secondary legislation, also called delegated legislation. A statutory instrument, abbreviated SI, is one way of exercising that power. Read the provision giving the power alongside the instrument using it.</p>
    <p>Both an Act and regulations can be primary sources for historical research. “Secondary legislation” describes how the rule was made. An explanatory article about the rule has a different role.</p>
    <details class="ai-day" id="lsrc-scope"><summary>Does the date on an Act settle every start date?</summary><p>Commencement means a provision comes into force. An Act can start some provisions immediately, specify a later date for others and empower a minister to bring further provisions into force. Read the exceptions as well as the general rule.</p></details>
    <h2>Leave a trail another reader can check</h2>
    <p>Record the title, year, exact section or regulation, version and claim supported. “As enacted” identifies the original Act and “as made” identifies the original instrument. Use the original records to reconstruct this event. A question about a later date would require checking changes and territorial application. This lesson covers legislation, one part of legal research.</p>${reference}</div>`;
  const worked = `<h1>Check the newsroom claim</h1><div class="read">${notice}
    <p>First open the Act as enacted. Its heading gives 23 May 2018. Find section 212, headed Commencement. Subsection (1) gives the Secretary of State power to appoint dates by regulations, subject to subsections (2) and (3).</p>
    <p>Follow the first exception. Section 212(2)(a) lists sections 1 and 3 among the provisions starting on passage. For section 1 the date is therefore 23 May. A single counterexample already defeats the word “whole”.</p>
    <details class="ai-day" id="lsrc-count"><summary>Where does the editor’s 25 May date come from?</summary><p>Read the opening words of regulation 2(1) in SI 2018/625 together with item (a). They identify 25 May 2018 for section 2, subject to the qualification for provisions already in force. The item gives the section number. The opening words give the date.</p></details>
    <h2>Correct the claim without overreaching</h2>
    <p>A defensible headline is “UK Act starts in stages. Section 1 begins on 23 May and section 2 on 25 May.” Cite both instruments and preserve the qualification in your research note. This comparison does not date every other section or tell a reader what to do today.</p>${reference}</div>`;
  const labels = ["Act of Parliament","Delegated legislation","Editorial interpretation"];
  const claims = [
    ["Section 212(1) empowers the Secretary of State to appoint dates.",0,"The power comes from the Act itself."],
    ["Regulation 2(1)(a) lists section 2 for commencement.",1,"The provision sits in SI 2018/625."],
    ["The newsroom claims the whole Act started together.",2,"This is an editorial inference contradicted by section 212(2)(a)."],
    ["Section 212(2)(a) identifies sections 1 and 3.",0,"The Act specifies this exception directly."],
    ["The editor revises the headline to describe a staged start.",2,"Even an accurate summary is still a summary."],
    ["The opening words of regulation 2(1) name 25 May 2018.",1,"The instrument supplies the appointed date for the list that follows."]
  ];
  const quiz = [
    ["Which provision authorises the appointment of dates by regulations?",["Regulation 2(1)(a)","Section 212(1) of the Act","The headline"],1,"The Act confers the power. The instrument exercises it."],
    ["When did section 1 come into force?",["23 May 2018","25 May 2018","The date the editor corrected the story"],0,"Section 212(2)(a) links section 1 to passage on 23 May."],
    ["Which source supplies the appointed date for section 2?",["Section 212(2)(a)","The editor’s opinion","SI 2018/625, regulation 2(1) and item (a)"],2,"Read the opening date and the listed provision together."],
    ["Why can delegated legislation serve as a primary historical source?",["It repeats a news story","It directly records the exercise of delegated power","It was published before the Act"],1,"The instrument is direct evidence of the official action."],
    ["What is the narrowest justified conclusion?",["Sections 1 and 2 started on different dates","Every UK Act follows this timetable","The original documents settle all current duties"],0,"The two records establish the dates for the provisions examined."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="lsrc-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Build a third entry for your public-evidence dossier. A colleague says section 3 also started on 25 May. Record the jurisdiction, date, original source, exact subsection, finding and URL. Explain why the source for section 2 cannot settle this claim.';
  const extension = '<section class="ai-day" id="lsrc-extension"><h2>Independent work · Trace section 3</h2>'+
    '<p>'+task+'</p><p>Keep this entry with your downloaded answers. Use only the historical case.</p>'+
    '<details><summary>Check your source entry</summary><p>United Kingdom, 23 May 2018. The Data Protection Act 2018 as enacted, section 212(2)(a), includes section 3 alongside section 1. Both began on passage. Regulation 2(1)(a) of SI 2018/625 deals with section 2. Cite the Act link above and identify the subsection so another reader can reproduce the check.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Classify six source statements</h1><div class="read">'+notice+reference+
      '<p>Identify the document containing the cited provision or the editorial claim. A corrected headline is still an interpretation.</p>'+privacy+
      '<form class="ai-form" id="lsrc-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="lsrc-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Sources of law · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="lsrc-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a historical source brief. Name the jurisdiction and period. Cite both provisions and versions, explain the two dates, correct the headline and identify a limit of the evidence.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="lsrc-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Check the newsroom claim','Classify six source statements','Check your reasoning','Review the source trail'];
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
    const record = ['Hephzibah Behulah University · PO105-M1 · Sources of law · Independent practice only',title,
      'UK newsroom, fictional claim · UK Data Protection Act 2018, section 212. SI 2018/625, regulation 2(1)(a).',
      'UK Data Protection Act 2018 as enacted, heading and section 212 · '+source,'SI 2018/625 as made · '+instrument,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO105-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#lsrc-lab');
    if (lab) {
      const results = document.querySelector('#lsrc-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['lsrc-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain why a regulation can be both delegated legislation and a primary historical source.','statements');
      };
    }
    const form = document.querySelector('#lsrc-quiz');
    if (form) {
      const feedback = document.querySelector('#lsrc-feedback');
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
          const answer = Number(form.elements['lsrc-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, locate both provisions and see why a single date cannot describe the whole Act. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
