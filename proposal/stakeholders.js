window.StakeholderStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO103/PO103-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Stakeholder analysis</h2><p>An office plans to move appointments online. Who can decide, who must deliver and whose experience is missing?</p>'+link(1,'Start module 2')+link(4,'Check your engagement plan')+'</section>';
  const source = 'https://analysisfunction.civilservice.gov.uk/policy-store/stakeholder-mapping/';
  const reference = '<p>Method source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UK Government Analysis Function, Stakeholder mapping, 2 February 2024, opens in a new tab</a>. Contains public sector information adapted under the <a class="ee-link" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">Open Government Licence v3.0, opens in a new tab</a>. The classroom map below is an adaptation for a fictional service.</p>';
  const scenario = '<section class="ai-day"><h2>Harbour permit office · Fictional May 2030</h2><p>The board approves changes to booking channels. Clerks handle bookings and the software team configures appointment slots. Moving all bookings online could change the experience of people who now book by phone. No decision has been made.</p><p>Of 100 distinct recent users, 60 booked online and 40 by phone. Thirty online users and four phone users answered the same survey. Among those respondents, 24 online and one phone user preferred an online-only system.</p></section>';
  const reading = `<h1>Who has a stake in this decision?</h1><div class="read">
    <p>A stakeholder is a person or group that can affect a decision, deliver it or experience its consequences. A useful map explains why each group matters and what evidence would change that judgment.</p>
    <h2>Separate influence from exposure</h2>
    <ul><li><strong>Influence.</strong> Who can approve a change, amend it or make implementation possible?</li>
    <li><strong>Exposure.</strong> Whose costs, waiting time or ability to use the service could change?</li>
    <li><strong>Evidence.</strong> What do meeting records, staff observations and service users actually tell us? Mark guesses separately.</li></ul>
    <p>The government mapping guidance discusses influence and engagement. Here we separately ask how strongly a person might be affected. Low formal power is a reason to check barriers to participation. It tells us little about the importance of someone’s experience.</p>
    <details class="ai-day" id="stake-scope"><summary>Is a phone user necessarily opposed to online booking?</summary><p>No. Someone might routinely use the phone but welcome online appointments. Another might need assistance. Ask about experience, constraints and preferences separately.</p></details>
    <p>Map groups for this decision, record your reasons and revisit the map after new evidence. A person can be both a staff member and a service user.</p>${reference}</div>`;
  const worked = `<h1>Which voices reached the board?</h1><div class="read">${scenario}
    <p>Twenty-five of 34 respondents prefer online-only booking, about 73.5%. A board member says that nearly three quarters of recent users want the change. Check that inference.</p>
    <details class="ai-day" id="stake-total"><summary>Compare the response rates</summary><p>Online users responded at 30 ÷ 60 = 50%. Phone users responded at 4 ÷ 40 = 10%. Phone users are 40% of recent users but only 4 ÷ 34, about 11.8%, of respondents. The survey does not establish a preference for all recent users.</p></details>
    <h2>Plan the next conversation</h2>
    <p>Ask the board to confirm its mandate and the decision date. Ask clerks and software staff to trace a failed booking. Offer a phone response option and accessible written formats for users. Include people who tried but never completed a booking because they are absent from this list.</p>
    <p>A team might prioritise a faster digital process. Another might prioritise continued access for people who need assistance. Test both views with completion rates, costs and accounts of failed attempts. Publish a summary explaining which concerns changed the design and which remain unresolved.</p>
    <p>For independent practice use only the invented figures. Do not collect contact details or approach real users.</p></div>`;
  const quiz = [
    ['Who approves a channel change in this case?', ['All survey respondents','The board','The software team alone'], 1, 'The case gives the board formal authority. Others may influence or implement the change.'],
    ['Which group may face a direct access barrier even without a formal vote?', ['Users relying on assisted phone booking','Only the board chair','Only the software supplier'], 0, 'Removing a channel can change practical access independently of decision authority.'],
    ['What was the response rate among phone users?', ['40%','4%','10%'], 2, 'Four of the 40 phone users responded. Use the group size as the denominator.'],
    ['Which claim does the original survey support?', ['All users prefer an online-only system','25 of 34 respondents prefer online-only booking','No phone user supports the change'], 1, 'The count covers respondents. The other 66 preferences are unknown.'],
    ['What would improve the stakeholder map?', ['Include failed attempts and test assumptions about access','Treat silence as agreement','Assign preferences from booking channel alone'], 0, 'Recent successful bookings exclude some people who tried to use the service.']
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="stake-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test a follow-up survey</h1><div class="read">'+scenario+
      '<p>Keep 30 online respondents. Change the total number of phone respondents after a fictional follow-up. Count each person once. New preferences are unknown. Predict how far the phone response rate falls below the online rate.</p>'+privacy+
      '<form class="ai-form" id="stake-lab">'+choices('phone','Total phone respondents including the original four',['4','12','20'])+
      choices('gap','Response rate gap in percentage points',['0','20','40'])+
      '<button>Check the response gap</button></form><section class="ai-form" id="stake-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Stakeholder analysis · Evidence check</h1><div class="read">'+scenario+reference+privacy+
      '<form class="ai-form" id="stake-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an engagement plan. Cite the case and the mapping guidance, compare influence with exposure, show a response rate, identify a missing voice and explain how you would check an assumption without collecting personal details.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="stake-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Review the survey','Test the follow-up','Check your reasoning','Review stakeholder analysis'];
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
    const record = ['Hephzibah Behulah University · PO103-M2 · Stakeholder analysis · Independent practice only',title,
      'Harbour, fictional May 2030 · Online respondents 30/60, phone respondents initially 4/40.',
      'UK Government Analysis Function · Stakeholder mapping · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO103-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#stake-lab');
    if (lab) {
      const results = document.querySelector('#stake-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        const count = 4+8*Number(lab.elements['stake-phone'].value);
        const prediction = 20*Number(lab.elements['stake-gap'].value);
        const phoneRate = count*100/40;
        const lines = [
          'Your prediction · '+prediction+' percentage points. '+(prediction===50-phoneRate?'Correct.':'Review. Subtract the phone response rate from 50%.'),
          'Phone response rate · '+count+'/40 = '+phoneRate+'%. Online response rate · 30/60 = 50%.',
          'Response gap · '+(50-phoneRate)+' percentage points.',
          'Phone share of respondents · '+count+'/'+(30+count)+' = '+(count*100/(30+count)).toFixed(1)+'% rounded.',
          'Even matching response rates cannot establish that respondents and nonrespondents have the same preferences.'
        ];
        report(results,count+' phone respondents',lines,'Which people remain absent even if every recent user answers?','coverage');
      };
    }
    const form = document.querySelector('#stake-quiz');
    if (form) {
      const feedback = document.querySelector('#stake-feedback');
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
          const answer = Number(form.elements['stake-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can verify the map, rate, evidence gap and proposed follow-up. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
