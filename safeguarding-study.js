window.SafeguardingStudy = (() => {
  'use strict';
  const moduleId = 'EV104-M3';
  const sources = [
    [
        "GOV.UK · Report child abuse",
        "https://www.gov.uk/report-child-abuse"
    ],
    [
        "NSPCC Learning · Recognising and responding",
        "https://learning.nspcc.org.uk/child-abuse-and-neglect/recognising-and-responding-to-abuse"
    ],
    [
        "GOV.UK · Local council reporting in England",
        "https://www.gov.uk/report-child-abuse-to-local-council"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV104/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Safeguarding principles</h2>' +
    '<p>Practise listening and getting help in a fictional youth club in England. This page cannot receive reports. If a child is in immediate danger in England, call 999.</p>' +
    link(1,'Start the safeguarding study') + link(4,'Safeguarding assessment') + '</section>';

  const help = '<p><strong>England.</strong> If a child is in immediate danger, call 999 now. For a child protection concern, contact the children’s social care team at the child’s local council. Outside England use the local emergency and child protection services. This exercise cannot summon help.</p>' +
    '<p>' + source(0) + ' ' + source(2) + '</p>';
  function opening() {
    return '<h1>When listening means getting help</h1><div class="read" id="evs-open">' + help +
      '<p>This fictional exercise covers a child safety concern. You can leave at any time. You will never need to recount a personal experience. The guidance here concerns England. Organisations and roles have specific procedures and duties.</p>' +
      '<h2>A volunteer’s role</h2><p>At a fictional youth club, a child tells a volunteer they are worried about being hurt at home. The volunteer wants to show care. A promise to keep everything secret could prevent the right people helping.</p>' +
      '<ol><li>Listen calmly. Let the child use their own words. Thank them for speaking and reassure them that harm is never their fault. Avoid pressing for a detailed account.</li>' +
      '<li>Explain who needs to know. Take the concern seriously. Leave investigation to the appropriate authorities. Do not confront anyone named in a concern.</li>' +
      '<li>Act promptly. Follow the club’s safeguarding procedure and involve its designated lead. Never delay urgent help for paperwork, permission or proof.</li>' +
      '<li>Use the approved secure process to record what was said and observed, when it happened and the action taken. Distinguish exact words from interpretation. Share only with appropriate people who need the information.</li></ol>' +
      '<details class="ai-day"><summary>What if the lead is unavailable?</summary><p>Immediate danger in England requires a call to 999. For other child protection concerns contact the child’s local council children’s social care team directly. Use the club’s alternative safeguarding route too. Do not wait for a meeting.</p></details>' +
      '<p>Read ' + source(1) + ' for listening, accurate recording and escalation. Never put real information into a classroom exercise.</p></div>';
  }

  const cases = [
    ['A child asks for secrecy', 'The volunteer says, “Thank you for telling me. You did the right thing. I need to tell people who can help keep you safe.”', 'This invented reply recognises trust and explains the limit of confidentiality. Give the child time. Avoid suggesting answers or promising an outcome.'],
    ['Change one fact · Immediate danger', 'Imagine instead that the child faces immediate danger. The volunteer is in England.', 'Call 999 immediately. Follow emergency instructions. Do not wait to finish a form or locate the club lead. Use the club procedure as soon as it is safe to do so.'],
    ['Return to the original concern', 'In this version there is no indication of immediate danger. The designated lead cannot be reached.', 'Contact children’s social care at the child’s local council promptly and use the club’s alternative reporting route. A concern can be reported without proof. Do not conduct interviews to establish guilt.'],
    ['Protect the record', 'A helper asks for a summary in the club group chat.', 'Keep it out of the chat. Use the secure reporting process. Record the child’s actual words and the actions taken. The brief classroom summary here supplies no verbatim account, so never turn it into a quotation.']
  ];
  function worked() {
    return '<h1>What changes when danger is immediate?</h1><div class="read" id="evs-case">' + help +
      '<p>These are fictional alternatives. Decide what to do before opening a card. See ' + source(1) + ' for the responding and recording guidance.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Reason.</strong> ' + why + '</p></details>').join('') +
      '<h2>Check the boundary</h2><p>A caring conversation can continue alongside the right safeguarding action. A volunteer should never make a child repeat the account to a group or substitute a private meeting for a report.</p></div>';
  }

  const categories = ['Safeguarding response','Emergency action','Unsafe response'];
  const practice = [
    ['Thank the child and explain that people who can help need to know.', categories, 0, 'This combines reassurance with a truthful boundary.'],
    ['Promise to keep the concern between the two of you.', categories, 2, 'A private promise can block help. Explain who needs to know.'],
    ['Call 999 immediately when a child is in immediate danger in England.', categories, 1, 'An emergency takes priority over internal paperwork.'],
    ['Confront the person named to see how they react.', categories, 2, 'Confrontation can increase risk. Leave investigation to the appropriate authorities.'],
    ['Record the exact words securely and distinguish observation from opinion.', categories, 0, 'An accurate restricted record helps the appropriate team respond.'],
    ['Wait for a second child to confirm the story before acting.', categories, 2, 'A concern is enough to seek help. Proof is not required to report it.']
  ];
  const assessment = [
    ['A child faces immediate danger in England. What comes first?', ['Complete the log', 'Call 999 now', 'Wait for the next club session'], 1, 'Emergency help comes first. Never delay for internal approval.'],
    ['A child asks you to keep a safety concern secret. How should you reply?', ['Agree to silence', 'Promise the problem will disappear', 'Thank them and explain that people who can help need to know'], 2, 'Reassure the child and be clear about sharing with the right people.'],
    ['The lead is unavailable. You have a child protection concern without immediate danger. What next?', ['Contact the child’s local council children’s social care team promptly and use the backup procedure', 'Wait for the lead to return', 'Question friends first'], 0, 'Direct contact with the council avoids a delay. Use the club’s alternative procedure as well.'],
    ['Which record respects the facts?', ['A guessed motive presented as fact', 'A secure note separating exact words, observations and action', 'A public appeal for witnesses'], 1, 'Use the approved process and keep observations distinct from conclusions.'],
    ['What belongs outside the volunteer role?', ['Listening calmly', 'Following the safeguarding procedure', 'Interrogating the person named in the concern'], 2, 'Leave investigation to the appropriate authorities.']
  ];
  const evidence = 'Choose a check to revisit after reviewing your answers.';
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Safeguarding principles' : 'Which actions protect the child?';
    const prompt = test ? 'Use the fictional club in England. Choose the most appropriate action at each point. To report a real concern use the official routes above. This page sends nothing.' :
      'For the fictional club in England, classify each action. Choose emergency action only for the immediate danger scenario. Other appropriate steps belong under safeguarding response. This exercise cannot receive reports.';
    return '<h1>' + title + '</h1><div class="read">' + help + '<p>' + prompt + '</p>' +
      '<p>' + source(1) + '</p>' +
      '<p>Only choices are scored. This exercise carries no credit. Use the fictional exercise only. Keep real people, incidents and personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="evs-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="evs-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<select name="evs-note" required><option value="">Choose one</option><option>Check reporting</option><option>Explain privacy limits</option><option>Keep records factual</option></select></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="evs-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Follow the fictional case','Sort the responses','Take the safeguarding assessment','Return to the club'];
    return '<div class="read">' + (i===1 ? '' : link(i-1,'Previous lesson')) +
      link(i===4 ? 1 : i+1, next[i]) + '</div>';
  }
  function save(name, lines) {
    const a = document.createElement('a');
    a.download = moduleId + '-' + name + '.txt';
    const url = URL.createObjectURL(new Blob([lines.join('\n\n')], {type:'text/plain;charset=utf-8'}));
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function mount() {
    const form = document.getElementById('evs-study');
    if (!form) return;
    const output = document.getElementById('evs-feedback');
    const note = form.querySelector('select');
    const items = note ? assessment : practice;
    function clear() {
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Add your review priority before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['evs-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your priority is unscored. Explain to yourself why that check matters. Review every missed response and try again. A self-check cannot authorise work with children.' :
        'Choose one unsafe response and say to yourself what you would do instead. Review the official sources before retrying.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="evs-save">Download my record</button> <button type="button" id="evs-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      output.querySelector('#evs-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', ...records, rubric,
        ...(note ? ['Unscored review priority', note.value.trim()] : [])
      ]);
      output.querySelector('#evs-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
