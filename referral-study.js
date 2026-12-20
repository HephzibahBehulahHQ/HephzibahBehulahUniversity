window.ReferralStudy = (() => {
  'use strict';
  const moduleId = 'EV104-M4';
  const sources = [
    [
        "GOV.UK · Local library services",
        "https://www.gov.uk/local-library-services"
    ],
    [
        "Good Things Foundation · Learn My Way",
        "https://www.goodthingsfoundation.org/our-services/learn-my-way"
    ],
    [
        "Learn My Way · Learning platform",
        "https://www.learnmyway.com/"
    ]
];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV104/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Referral and team practice</h2>' +
    '<p>A visitor asks for help learning to use a computer. The team has sent a request. Can anyone promise a place?</p>' +
    link(1,'Start the referral study') + link(4,'Referral assessment') + '</section>';

  function opening() {
    return '<h1>From a suggestion to a confirmed place</h1><div class="read" id="evr-open">' +
      '<p>At a fictional community centre in England, an adult visitor wants to practise using a mouse with a tutor. They have no device at home. They prefer Thursday afternoons and want to keep control of who receives their details.</p>' +
      '<h2>Check what a source can tell you</h2><ol>' +
      '<li>' + source(0) + '<p>Libraries can provide internet access and study space. Confirm the local branch’s equipment, accessibility and staffed sessions separately.</p></li>' +
      '<li>' + source(1) + '<p>The provider describes free online digital skills learning and support through participating hubs. A learner without a device needs a practical way to get online.</p></li>' +
      '<li>' + source(2) + '<p>This is the learning platform. Finding the site tells you where learning can happen. It cannot confirm a seat at a particular centre.</p></li></ol>' +
      '<h2>Choose the next step together</h2><p>Signposting means giving the visitor information to use themselves. For a supported referral in this exercise, the visitor chooses an introduction. Explain the recipient, purpose and information first. Check the centre’s procedure with the supervisor and respect a refusal. A public timetable enquiry can be made without naming anyone.</p>' +
      '<details class="ai-day"><summary>The desk handed over a website. What is confirmed?</summary><p>No booking exists. The visitor has information. Ask whether they can use it and whether they want a different route.</p></details>' +
      '<p>All desk rules, times and records here are fictional. This ordinary adult service exercise is separate from safeguarding. If a concern arises, follow the applicable safeguarding procedure promptly. Use the examples alone. No calls, sign-ups or actual referrals are needed.</p></div>';
  }

  const cases = [
    ['Monday · Listen again', 'The visitor accepts a printed list. They decline an introduction for now. They agree to return to the desk on Wednesday.', 'Give the list. Ask the coordinator to check public session times without sending personal details. Record the status as information supplied.'],
    ['Wednesday · Agree an introduction', 'At the return visit the visitor agrees to a specific introduction through the centre’s approved process. The supervisor checks the permitted details. The coordinator sends a request for one supported session.', 'The coordinator owns the next check. Agree to review progress with the visitor at the desk by noon on Thursday. The request remains pending.'],
    ['Thursday morning · Read the reply', 'The fictional hub acknowledges the request but says the Thursday group is full. It offers to discuss Friday instead.', 'Close the Thursday request as unavailable. Friday is an option. Check whether it works for the visitor before requesting a different day. Do not assume consent carries over.'],
    ['Thursday noon · Give a truthful update', 'The visitor can only attend on Thursday. The coordinator offers to check the next Thursday group. The visitor prefers to take the list home and consider it.', 'Respect the decision. Record no booking and close the enquiry under the fictional desk procedure. Offer a way to return. Attendance and learning remain unknown.']
  ];
  function worked() {
    return '<h1>Who owns the next check?</h1><div class="read" id="evr-case">' +
      '<p>Read the invented desk log one card at a time. Predict what the team may tell the visitor. Track the person responsible, deadline and evidence for each update.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + text + '</p><p><strong>Team response.</strong> ' + why + '</p></details>').join('') +
      '<h2>Change the reply</h2><p>Suppose instead the hub confirms a place for the requested Thursday session at 2 pm. The coordinator can now report the booking. Only later evidence could establish attendance. Ask how you would measure whether the visitor actually practised the skill.</p></div>';
  }

  const categories = ['Information supplied','Referral pending','Booking confirmed'];
  const practice = [
    ['The visitor takes a printed timetable and chooses to call independently.', categories, 0, 'The desk provided information only.'],
    ['The coordinator sends the agreed introduction and awaits a reply.', categories, 1, 'An introduction begins the request. The provider has yet to confirm.'],
    ['The provider reserves a place for the agreed group and confirms the date and time.', categories, 2, 'The accepted place is evidence of a booking. Attendance remains unknown.'],
    ['The provider acknowledges the agreed request and says it is checking capacity.', categories, 1, 'Receipt and acceptance are different decisions.'],
    ['A volunteer shows the visitor the free platform and gives the address.', categories, 0, 'The visitor has a resource. No request has been sent.'],
    ['The desk receives written confirmation of one reserved place at the requested supported session.', categories, 2, 'A reservation for the requested session confirms the booking.']
  ];
  const assessment = [
    ['The visitor declines an introduction. What can the desk do?', ['Refer anyway', 'Tell the whole team the visitor’s story', 'Offer the list and respect the choice'], 2, 'The visitor controls this optional introduction.'],
    ['Why could an online link alone be insufficient?', ['The visitor lacks a device and wants tutor support', 'Every library has the same timetable', 'A website guarantees a place'], 0, 'Access and support are part of the stated need.'],
    ['What does a reply saying the request was received establish?', ['Attendance', 'Receipt only', 'A reserved place'], 1, 'A message acknowledging receipt leaves availability open.'],
    ['Which handover is checkable?', ['Someone will probably call', 'Assume the visitor attended', 'Coordinator checks the reply by Thursday noon and updates the visitor at the desk'], 2, 'The role, time and route for the update are clear.'],
    ['Thursday is full and Friday is offered. What next?', ['Discuss the alternative with the visitor before changing the request', 'Commit the visitor to Friday immediately', 'Record Thursday as confirmed'], 0, 'The alternative may fail the stated timing constraint. Recheck the plan together.']
  ];
  const initial = 'For the written plan, return to Wednesday before the hub replies. An adult visitor wants to practise using a mouse with a tutor on Thursday afternoon and has no device at home. They agreed to one introduction. The coordinator sent the request and promised a desk update by Thursday noon.';
  const update = 'Alternative Thursday reply for this exercise. At 2 pm the hub has six free computers and two one-to-one tutors. One tutor is already assigned. Two new requests for help at that time include this visitor’s. The hub acknowledges both requests but has assigned neither. It also offers self-service computers.';
  const correction = 'At the noon desk update the visitor says, “I need someone beside me. Please keep this request open, but don’t send my details anywhere else.”';
  const revise = 'Write a revised handover. Check your understanding with the visitor. How many new requests can receive simultaneous support? What remains unknown about this booking? Name a responsible role, next check, deadline and fallback within the visitor’s limits. Explain what you changed and why.';
  const comparison = [
    'Two tutors minus one already assigned leaves one available. Two new requests compete for one supported place. One request would go unmet at that time. The six free computers cannot tell us which visitor will get help.',
    'One possible reply is “Have I understood that you want a tutor alongside you and only this hub may continue with the request?” Keep the referral pending. An acknowledgement gives no evidence of a booking, attendance or learning.',
    'A possible revision keeps the existing request open. Ask whether a desk update at 1 pm works. With the supervisor, have the coordinator check this hub for a named confirmation of the supported slot by then. If there is no confirmation, explain the uncertainty and offer to check another Thursday with the visitor before changing anything. Do not send details elsewhere.',
    'The volunteer cannot allocate a tutor. This exercise concerns a voluntary adult introduction. Keep the separate safeguarding responsibilities studied in Module 3 distinct from this desk process.'
  ];
  const evidence = 'Draft a supervised team proposal using the fictional case. Cite one source, explain the need and permission boundary, assign a role and deadline, record the current status and propose a fallback. Explain when to revise it.';
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Referral and team practice' : 'How far has the request travelled?';
    const prompt = test ? 'Use the fictional desk records. Plan a supervised response for the adult visitor. Do not send messages or enter real details.' :
      'Classify the stage reached by each separate desk record. Information gives the visitor an option. A pending referral has an authorised request under way. A confirmed booking requires acceptance of a specific place.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      '<p>Only choices are scored. This exercise carries no credit. Use the fictional exercise only. Keep real people, incidents and personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="evr-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="evr-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<p>' + initial + '</p><label>' + evidence + '<textarea name="evr-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="evr-feedback" aria-live="polite"></section>' +
      (test ? '<section id="evr-revision" hidden><h2>Revise the handover after feedback</h2><p>'+update+'</p><p>'+correction+'</p>'+
        '<form id="evr-change" class="ai-form" autocomplete="off"><label>'+revise+'<textarea required maxlength="1800" rows="6"></textarea></label>'+
        '<p>Use fictional details only. Compare your revision to save both drafts together. Neither draft is scored. Leaving clears both drafts.</p>'+
        '<button>Compare my revision</button></form><section id="evr-comparison" class="ai-form" aria-live="polite"></section></section>' : '')+'</div>';
  }
  function after(i) {
    const next = ['','Trace the handover','Sort the service updates','Take the referral assessment','Return to the welcome desk'];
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
    const form = document.getElementById('evr-study');
    if (!form) return;
    const output = document.getElementById('evr-feedback');
    const note = form.querySelector('textarea');
    const items = note ? assessment : practice;
    const revision = document.getElementById('evr-revision');
    const changed = document.getElementById('evr-change');
    const review = document.getElementById('evr-comparison');
    function clear() {
      if (revision) {
        revision.hidden = true;
        review.replaceChildren();
      }
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Add your team proposal before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['evr-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your note is unscored. Check for a goal, permission boundary, source, named role, deadline, status, fallback and reason to revise. Use this plan alongside your listening, needs and safeguarding work.' :
        'Choose one pending request. Say what evidence would justify changing its status to confirmed.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="evr-save">Download my record</button> <button type="button" id="evr-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      const recordLines = [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', ...records, rubric,
        ...(note ? [initial, evidence, 'Unscored team proposal', note.value.trim()] : [])
      ];
      const firstSave=output.querySelector('#evr-save');
      firstSave.onclick = () => save(note ? 'assessment' : 'practice', recordLines);
      if (revision) {
        firstSave.textContent='Download first check';
        revision.hidden=false;
        const draft=changed.querySelector('textarea');
        draft.setCustomValidity('');
        changed.oninput=()=>{draft.setCustomValidity('');review.replaceChildren()};
        changed.onsubmit=e=>{
          e.preventDefault();
          const answer=draft.value.trim();
          if (!answer || answer===note.value.trim()) {
            draft.setCustomValidity('Explain a change in response to the Thursday update.');
            draft.reportValidity();
            return;
          }
          review.innerHTML='<h3 tabindex="-1">Check your revised plan</h3><div></div><button type="button">Download both drafts</button>';
          for (const step of comparison) {
            const p=document.createElement('p');
            p.textContent=step;
            review.querySelector('div').append(p);
          }
          review.querySelector('button').onclick=()=>save('handover',[
            ...recordLines, update, correction, revise, 'Unscored revision', answer, 'Worked comparison', ...comparison
          ]);
          review.querySelector('h3').focus();
        };
      }
      output.querySelector('#evr-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
