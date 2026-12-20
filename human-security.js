window.HumanSecurityStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO204/PO204-M1-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Human security</h2><p>A replacement market opens on time. Can the traders who need it still earn a living?</p>'+link(1,'Start module 1')+link(4,'Check your access brief')+'</section>';
  const source = 'https://mandates.un.org/mandate/A/RES/66/290?subject=Human+Security';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UN General Assembly resolution 66/290 on human security (2012), paragraph 3, opens in a new tab</a>. The market and access figures are fictional. The categories below organise classroom analysis.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 relocation · Sun Yard</h2><p>A council relocates its market for six weeks during repairs. All 80 registered traders are offered a stall. Each registered trader selects exactly one primary travel mode and answers yes or no to the question “Can you reach the new site before opening?” Of 60 cart users, 54 say yes. Of 20 shared van users, eight say yes. A no means the trader expects a travel barrier. Unregistered workers are absent from this survey.</p></section>';
  const reading = `<h1>Ask whose livelihood is at risk</h1><div class="read">
    <p>A council can deliver every promised stall and still leave a group of workers unable to trade. Human security directs attention to people’s survival, livelihoods and dignity. Start with what people can actually do in a particular setting.</p>
    <h2>Trace a possible chain of harm</h2>
    <p>A change of location may alter travel time. A missed opening may reduce access to customers. Lower sales may strain household budgets. Each link needs evidence. A reported transport problem establishes a concern without proving an income loss.</p>
    <details class="ai-day" id="hsec-scope"><summary>Does this approach replace state security?</summary><p>Resolution 66/290 treats human security as complementary to state security. It calls for locally grounded prevention and connects development, rights and peace. It supplies no justification for coercion.</p></details>
    <h2>Combine protection and participation</h2>
    <p>Protection can mean changing a service so people face fewer barriers. Empowerment can mean giving people authority and resources to shape that change. A measure can serve both ends. Test each against the setting, consult those usually missing and check whether solving one problem creates another.</p>${reference}</div>`;
  const worked = `<h1>Compare stall offers and access</h1><div class="read">${notice}
    <p>First distinguish delivery from access. Stall offers cover 80 of 80 registered traders. The survey suggests 54 + 8 = 62 can arrive before opening. That is 62 ÷ 80 = 77.5% of respondents.</p>
    <details class="ai-day" id="hsec-count"><summary>Which difference does the overall figure hide?</summary><p>Cart users report 54 ÷ 60 = 90% access. Van users report 8 ÷ 20 = 40%. The difference is 50 percentage points. Twelve van users and six cart users anticipate a barrier.</p></details>
    <h2>Respond before the move</h2>
    <p>Ask a steering group with voting seats for van users, cart users and unregistered workers to choose a trial timetable. Offer an earlier van at no additional fare and check whether earlier departure creates new barriers for carers. Estimate the extra operating cost before extending the offer.</p>
    <p>Measure actual arrivals in the first week, report results by travel group and ask about missed sales using voluntary aggregate feedback. Separate changes in the trader population from changes in access. Survey expectations alone cannot show what the move caused.</p>${reference}</div>`;
  const labels = ["Evidence about access","Protective measure","Decision power for workers"];
  const claims = [
    ["A survey records eight van users expecting to arrive on time.",0,"This documents a reported expectation."],
    ["The council provides an additional early van at no extra fare.",1,"The service directly tackles a possible transport barrier."],
    ["Trader delegates receive binding votes on the trial timetable.",2,"The group can influence a decision directly."],
    ["The operator adds a return trip for workers who finish later.",1,"The trip offers practical support for returning home."],
    ["The first-week register counts arrivals by travel group.",0,"This measures observed access during the trial."],
    ["Workers control a small budget for adapting the new schedule.",2,"Control over resources gives participants authority to act."]
  ];
  const quiz = [
    ["How many registered traders expect to arrive on time?",["80","62","18"],1,"Add 54 cart users to eight van users."],
    ["How large is the difference in reported access rates?",["50 percentage points","18 percentage points","77.5 percentage points"],0,"Subtract the 40% van rate from the 90% cart rate."],
    ["Which conclusion needs further evidence?",["Every registered trader answered","Twelve van users anticipate a barrier","The move has reduced household income"],2,"The survey covers expected travel. It contains no observations of earnings."],
    ["Who is omitted from this survey?",["All cart users","Unregistered workers","All van users"],1,"Only registered traders were surveyed."],
    ["What would show whether expected access became actual access?",["Count offered stalls again","Publish the new timetable","Compare observed arrivals with expectations by group"],2,"Observed arrivals address the behaviour that the survey anticipated."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="hsec-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'On the first day, 51 of the original 60 cart users and 14 of the original 20 van users arrive before opening. Calculate both rates, the combined rate and the group gap. Compare the gap with the survey and propose a way to test whether a new van service helped.';
  const extension = '<section class="ai-day" id="hsec-extension"><h2>Compare expectations with arrivals</h2>'+
    '<p>'+task+'</p><p>Keep your response in your own notes. The answers file includes this task and your brief.</p>'+
    '<details><summary>Check your independent work</summary><p>Cart users reach 51 ÷ 60 = 85% and van users reach 14 ÷ 20 = 70%. Overall, 65 ÷ 80 = 81.25%. The observed gap is 15 percentage points. The 50-point survey gap measured expectations. To estimate a service effect, compare actual arrivals before and after the change with a comparable route whose service stayed the same. Check whether timetable or market changes affected the routes differently.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Distinguish the three functions</h1><div class="read">'+notice+
      '<p>Choose the primary role of each statement. Separate evidence gathering, direct support and the power to shape a decision.</p>'+privacy+
      '<form class="ai-form" id="hsec-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="hsec-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Human security · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="hsec-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an access brief. Cite the case and resolution. Calculate group rates, trace a plausible livelihood risk, combine protection with decision power and name missing evidence and a follow-up check.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="hsec-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Compare stall offers and access','Distinguish the three functions','Check your reasoning','Review the human impact'];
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
    const record = ['Hephzibah Behulah University · PO204-M1 · Human security · Independent practice only',title,
      'Sun Yard, fictional 2030 · Each trader selects one primary mode and answers yes or no. 54 of 60 cart users and 8 of 20 van users anticipate timely access.',
      'UN General Assembly resolution 66/290 on human security (2012), paragraph 3 · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO204-M1-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#hsec-lab');
    if (lab) {
      const results = document.querySelector('#hsec-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['hsec-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Design one measure that both removes a barrier and gives workers a say in how the service runs.','statements');
      };
    }
    const form = document.querySelector('#hsec-quiz');
    if (form) {
      const feedback = document.querySelector('#hsec-feedback');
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
          const answer = Number(form.elements['hsec-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, distinguish expected and observed access and see whose views remain absent. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
