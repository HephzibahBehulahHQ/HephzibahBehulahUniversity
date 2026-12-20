window.NeighbourStudy = (() => {
  'use strict';
  const moduleId = 'EV101-M3';
  const source = 'https://ebible.org/eng-web/LUK10.htm';
  const citation = 'Luke 10:25–37 · World English Bible Classic';
  const read = '<a class="ee-link" href="' + source + '" target="_blank" rel="noopener noreferrer">' + citation + ' ↗</a>';
  const link = (i, label) => '<a class="ee-link ai-link" href="#/lesson/EV101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Close reading · The road to Jericho</h2>' +
    '<p>Three travellers saw the same man. What makes one of them a neighbour? Follow the verbs in Luke 10, test a claim and write a short reading of the story.</p>' +
    link(1,'Start module 3') + link(4,'Close reading assessment') + '</section>';
  const lessonOne = '<h2>Whose question is it?</h2><p>' + read + '</p>' +
    '<p>Read verses 25–28 first. A lawyer asks Jesus about eternal life. Their conversation turns to loving God and neighbour. In verse 29 the lawyer asks whom he should regard as his neighbour.</p>' +
    '<p>Read verses 36–37 again with the injured man at the centre. Who asks the question now? Underline the words in your own notes that show what the Samaritan did.</p>' +
    '<p>The film retells the parable. The route is an illustration. Use the passage to check each claim. You can complete this study with the reading alone.</p>';
  const cases = [
    ['30–32 · What did they see?', 'Robbers leave a traveller badly injured on the road from Jerusalem to Jericho. A priest and then a Levite see him and pass by on the other side.', 'The passage supplies the actions. It gives no reason for either decision. Leave their motives open.'],
    ['33–34 · Where does the path turn?', 'The Samaritan also sees the man. He feels compassion, approaches him, bandages his wounds and takes him to an inn on his own animal.', 'Seeing alone cannot distinguish the three. Compare the verbs after each encounter. Approaching the man makes the next act of care possible.'],
    ['35 · How long does the help last?', 'The next day the Samaritan gives the innkeeper two denarii for care and offers to repay additional costs on his return.', 'Separate the payment already made from a promise about later expenses. We never hear the final bill.'],
    ['36–37 · Who answers?', 'Jesus asks which of the three proved a neighbour to the injured man. The lawyer identifies the one who showed mercy. Jesus directs him to act likewise.', 'The lawyer first asks who qualifies as his neighbour. Jesus invites him to recognise a neighbour through the care someone gives.']
  ];
  function worked() {
    return '<h1>Is seeing enough?</h1><div class="read" id="ev-case"><p>' + read + '</p>' +
      '<p>Test this claim in your notebook. “The Samaritan stood out because he saw the man.” Read each passage before opening the panel. Which detail would make you revise the claim?</p>' +
      cases.map(([heading, detail, why]) => '<details class="ai-day"><summary>' + heading +
        '</summary><p><strong>Paraphrase.</strong> ' + detail + '</p><p><strong>Reading.</strong> ' + why + '</p></details>').join('') +
      '<h2>A stronger claim</h2><p>All three saw the man. The Samaritan went to him and provided care that continued after he left. The bandages in verse 34 and the payment in verse 35 support that reading of mercy in verse 37.</p>' +
      '<p>Keep this comparison about the people in the parable. It cannot establish how an entire religious or ethnic community behaves. The care described here belongs to the story and is outside the scope of first-aid instruction.</p></div>';
  }

  const categories = ['Passage detail', 'Supported interpretation', 'Unsupported claim'];
  const practice = [
    ['The Levite saw the man and passed on the other side.', categories, 0, 'Verse 32 reports both actions. This sentence paraphrases the account.'],
    ['The priest avoided the man because he was late.', categories, 2, 'Verse 31 gives no timetable or motive. A possible explanation is still a guess.'],
    ['The Samaritan planned for care to continue beyond his visit.', categories, 1, 'The payment and promise in verse 35 support this inference about the purpose of the arrangement.'],
    ['The Samaritan had already paid every future expense.', categories, 2, 'Verse 35 separates two coins given now from any extra expense to be settled later.'],
    ['The closing question directs attention to how a person acts.', categories, 1, 'Compare the lawyer’s question in verse 29 with Jesus’ question in verse 36 and the answer about mercy in verse 37.']
  ];
  const assessment = [
    ['Who asks about the identity of his neighbour in verse 29?', ['The innkeeper', 'The lawyer', 'The injured man'], 1, 'The lawyer asks Jesus after their discussion of the law in verses 25–28.'],
    ['Which detail is shared by the priest, the Levite and the Samaritan?', ['Each saw the injured man', 'Each stopped to help', 'Each spoke to the innkeeper'], 0, 'Verses 31–33 describe each seeing him. Their next actions differ.'],
    ['Which pair shows care on the road and provision for later?', ['Seeing and passing by', 'Bandaging and pouring oil on the wounds', 'Bandaging and paying the innkeeper'], 2, 'Bandaging belongs to verse 34. The payment in verse 35 provides for continuing care. Oil and bandages belong to the same roadside episode.'],
    ['Which statement stays within the evidence?', ['The Levite was afraid', 'The priest passed on the other side', 'The innkeeper refused extra payment'], 1, 'Verse 31 describes the priest’s route. The account gives neither the Levite’s motive nor a refusal by the innkeeper.'],
    ['How does the exchange change by verse 36?', ['The lawyer asks for a price', 'Jesus asks which road is shorter', 'Jesus asks who proved a neighbour to the man'], 2, 'Verse 29 asks who counts as the lawyer’s neighbour. The final question invites the lawyer to identify mercy in action.']
  ];
  const evidence = 'Write two or three sentences. Compare the questions in verses 29 and 36. Cite one roadside action and one later action by verse number. Explain how they support the answer in verse 37.';
  function layout(i) {
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Close reading' : 'How far does the evidence go?';
    const prompt = test ? 'Use the passage as you answer. Only the five choices are scored. Your reading note is for personal review.' :
      'Sort each claim. A passage detail retells what the account says. A supported interpretation connects details to explain their significance. An unsupported claim adds something the passage cannot establish.';
    return '<h1>' + title + '</h1><div class="read"><p>' + read + '</p><p>' + prompt + '</p>' +
      '<p>Use the assigned story only. Leave out personal experiences and identifying details. This self-check carries no credit. Your answers stay on this page until you leave. Download your text file before leaving to reopen it in a text editor.</p>' +
      '<form class="ai-form" id="ev-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my reading' : 'Check my classifications') + '</button></form>' +
      '<section class="ai-form" id="ev-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Trace the four scenes','Sort the claims','Test your close reading','Return to the parable'];
    return '<div class="read">' + (i === 1 ? lessonOne : link(i-1,'Previous lesson')) +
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
    const form = document.getElementById('ev-study');
    if (!form) return;
    const output = document.getElementById('ev-feedback');
    const note = form.querySelector('textarea');
    const items = note ? assessment : practice;
    function clear() {
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Add your reading note before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['ev-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your note is unscored. Check that you identified both speakers, cited two distinct actions and explained mercy in your own words.' :
        'Choose one unsupported claim. Rewrite it using only an action that you can locate by verse number.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev-save">Download my record</button> <button type="button" id="ev-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      output.querySelector('#ev-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        citation, source, heading + ' · No credit', ...records, rubric,
        ...(note ? ['Unscored reading note', note.value.trim()] : [])
      ]);
      output.querySelector('#ev-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
