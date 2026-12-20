window.ListeningStudy = (() => {
  'use strict';
  const moduleId = 'EV104-M1';
  const film = 'https://www.youtube.com/watch?v=yHa4u9hYN3k';
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/EV104/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Listening and boundaries</h2>' +
    '<p>A model bridge and a rehearsal compete for one table. Can you find out what each person needs before offering a plan?</p>' +
    link(1,'Start the listening study') + link(4,'Listening assessment') + '</section>';
  const intro = '<h2>Listen for the correction</h2>' +
    '<p>In this fictional story, Ayo needs quiet to rehearse. Tola can assemble a bridge on a tray but needs the whole table for its final test. They spend eight minutes deciding how to share the space. The film gives no fixed length for either turn.</p>' +
    '<p><strong>Paraphrase.</strong> Restate one idea in your own words. “The full table matters at the end.”</p>' +
    '<p><strong>Check.</strong> Give the speaker room to correct it. “Is that when you test the bridge?” Wait for the reply.</p>' +
    '<p><strong>Agree.</strong> Propose a next step both people can accept or decline. Each person can repeat the plan or suggest a change.</p>' +
    '<p>These are classroom examples. You can complete this study alone with the text. Keep real people, private messages and personal difficulties out of the exercise.</p>';
  const turns = [
    ['Why does the first plan fail?', 'Ayo suggests dividing the table in half. Tola lays the bridge across its full width.', 'Equal shares leave too little room to test the bridge. Ask which part of the task needs the space.'],
    ['Which detail changes the plan?', 'Tola can build on a tray. Only the final test needs the whole table.', 'Ayo checks the timing with Tola. A complete answer needs both the space and the moment it matters.'],
    ['What did the first plan miss about Ayo?', 'Ayo is rehearsing an oral presentation. Quiet matters more than owning half the table.', 'Tola checks that understanding with Ayo. Moving the bridge alone would still leave the question of noise.'],
    ['When is there an agreement?', 'They choose turns, agree when to switch and each repeat the plan.', 'A suggestion becomes an agreement when both accept it. If work runs late, ask before changing the switch time.']
  ];
  function worked() {
    return '<h1>One table, two different needs</h1><div class="read" id="listen-case">' +
      '<p>Read the four questions before opening the answers. In your own words, name the detail that changes each decision. These notes retell <a class="ee-link" href="' + film + '" target="_blank" rel="noopener noreferrer">The eight-minute family meeting ↗</a>.</p>' +
      turns.map(([q,scene,why]) => '<details class="ai-day"><summary>' + q + '</summary><p>' + scene + '</p><p><strong>Listen for this.</strong> ' + why + '</p></details>').join('') +
      '<h2>Try a different ending</h2><p>Imagine the agreed switch is at four. At five to four, Tola wants ten more minutes. These times are invented for this exercise.</p>' +
      '<p><strong>Tola</strong> · “Could we switch at ten past four instead?”</p><p><strong>Ayo</strong> · “I can’t stay later. I can hand over the table at four as planned.”</p>' +
      '<p><strong>Tola</strong> · “Okay, four still works. I’ll leave the next test for tomorrow.”</p>' +
      '<p>Ayo states a limit without giving a personal reason. Tola accepts it and changes a task under Tola’s own control. If they cannot agree, they can pause and ask a facilitator to help schedule another turn.</p></div>';
  }
  const correction = 'Sam explains, “I need quiet for the opening lines. Then the others can start setting up.”';
  const replyPrompt = 'Your turn at 02:00 in the film. Before choosing, write a reply that checks Sam’s meaning. Leave room for a correction before suggesting a plan.';
  const lab = [
    ['Sam says, “I need the club room for our reading.” What could you ask first?',
      ['I’ll reserve the room for an hour.', 'What part of the reading needs the room?', 'You want everyone else to leave, right?'], 1,
      'The open question lets Sam explain the request before you assign time or infer a motive.',
      correction],
    [correction + ' You thought Sam needed silence throughout. How do you check the correction?',
      ['So it’s just the opening lines that need quiet. Have I got that right?', 'I’ll explain to everyone why you dislike noise.', 'Let’s cancel the setup.'], 0,
      'The first reply restates a specific change and invites correction. The other replies add a motive or impose a change.',
      'Sam confirms the opening lines are the only quiet part.'],
    ['Sam says, “Please don’t record my reading.” How do you respond?',
      ['Only our group will hear it.', 'Tell me the reason and I’ll decide.', 'Okay. We’ll leave the recorder off.'], 2,
      'Sam has declined. A smaller audience still involves recording. No personal explanation is required.',
      'The recorder stays off. Sam asks whether you can listen in person.'],
    ['You can listen until four. How could you state your own limit?',
      ['I’ll stay until you finish, whatever happens.', 'I can listen until four. Would that work for the opening?', 'You must finish by four or I won’t help again.'], 1,
      'Give a real limit and invite a choice. Sam can accept, decline or suggest a different time.',
      'Sam agrees to rehearse the opening before four, with no recording.']
  ];
  const quiz = [
    ['What does the eight-minute clock measure in the film?',
      ['The time to decide on a plan', 'The length of Ayo’s turn', 'The bridge test'], 0,
      'They set aside eight minutes for the conversation. The film does not give a duration for each turn.'],
    ['Which reply checks Tola’s need before proposing a solution?',
      ['We should split the table.', 'You always need everything.', 'Do you need the full width only for the final test?'], 2,
      'The question checks the amount of space and when it is needed. Tola can correct either detail.'],
    ['Jo says, “I can help with the posters, but I won’t be in the photo.” Which reply respects both parts?',
      ['We’ll take the photo quickly.', 'You can help with posters and stay out of the photo.', 'Why won’t you be in it?'], 1,
      'Helping with a task does not imply consent to a photograph. Jo can decline without giving a reason.'],
    ['Two volunteers planned to switch tasks at noon. One wants another ten minutes. What should happen first?',
      ['Ask if a later switch works and wait for an answer', 'Announce the change to the group', 'Assume silence means yes'], 0,
      'A proposed change needs agreement. If it is declined, keep the original plan or pause to find another workable option.'],
    ['A classmate declines to explain a private matter during role play. Which response stays within the exercise?',
      ['Ask a friend for the story', 'Promise complete secrecy if they tell you', 'Offer the fictional script or a chance to pause'], 2,
      'The task tests a listening skill. A fictional example gives the same practice without pressure to disclose.']
  ];
  const notePrompt = 'Fictional prompt. Jo wants help arranging posters, asks for no photos and needs ten minutes. You have five minutes. Write a reply that checks the task, respects the photo boundary and offers a choice within your time limit.';
  function layout(i) {
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? quiz : lab;
    return '<h1>' + (test ? 'Module assessment · Listening and boundaries' : 'A rehearsal at the school club') +
      '</h1><div class="read"><p>' + (test ?
        'Use the film or its written summary. The remaining situations are invented. The choices receive feedback. Review your written reply yourself.' :
        'You are helping Sam prepare a reading. Choose a response at each turn, then compare it with a possible conversation. Each question gives you the information you need.') +
      '</p><p>Use fictional details only. Skip or pause if you prefer. This is listening practice, outside the role of counselling. No grade or credit is issued. Your answers clear when you leave. You can download a plain text record and open it in a text editor. Keep the file private.</p>' +
      '<form class="ai-form" id="listen-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        (!test && j===1 ? '<label>' + replyPrompt + ' Optional and unscored.<textarea name="listen-check" maxlength="600" rows="3"></textarea></label>' : '') +
        options.map((o,k) => '<label><input type="radio" name="listen-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + notePrompt + '<textarea name="listen-note" maxlength="1200" rows="6" required></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my listening' : 'Compare my replies') + '</button></form>' +
      '<section class="ai-form" id="listen-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Explore the table case','Practise the club conversation','Check listening and boundaries','Return to the family film'];
    return '<div class="read">' + (i === 1 ? intro : link(i-1,'Previous lesson')) +
      link(i === 4 ? 1 : i+1, next[i]) + '</div>';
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
    const form = document.getElementById('listen-study');
    if (!form) return;
    const output = document.getElementById('listen-feedback');
    const note = form.querySelector('[name="listen-note"]');
    const reply = form.querySelector('[name="listen-check"]');
    const items = note ? quiz : lab;
    function clear() {
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Write your reply to the fictional prompt.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why,model],j) => {
        const picked = Number(form.elements['listen-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why + (model ? ' Example continuation after the suggested reply — ' + model : '');
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your reply is unscored. Check for a question about the task, no photos, a five-minute limit and a real choice. One example — “Do you want help arranging the posters? I’ll leave the camera off. I can help for five minutes. Would that be useful?”' :
        'Compare your reply with turn 2. Did you mention the opening lines and invite Sam to correct you? Leave the setup decision until Sam answers. Only the four choices count. Edit your reply and check again to save a revision.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="listen-save">Download my record</button> <button type="button" id="listen-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      output.querySelector('#listen-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        'The eight-minute family meeting · HBU', film, 'Fictional classroom practice', heading + ' · No credit', ...records, rubric,
        ...(note ? [notePrompt, 'Unscored fictional reply', note.value.trim()] : []),
        ...(reply?.value.trim() ? [replyPrompt, 'Unscored listening check', reply.value.trim()] : [])
      ]);
      output.querySelector('#listen-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
