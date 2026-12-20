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
  const frameTask = 'Compare “Do this” in verse 28 with “Go and do likewise” in verse 37. Who speaks and who is addressed? Trace what each instruction points back to. Does the story replace the earlier command or show one way to carry it out? Defend your reading and name one limit.';
  const frameReading = 'Jesus addresses the lawyer both times. In verses 27–28, the instruction follows the lawyer’s answer about loving God and neighbour. In verses 36–37, it follows his identification of mercy. One reading is that the parable makes the neighbour command concrete. The bandaging in verse 34 and the provision in verse 35 show how care can continue. The change in emphasis alone cannot establish that the earlier command has been withdrawn.';
  const studio = 'https://adigunbible.hephzibahbehulah.com/';
  const paraphrase = 'The lawyer identifies the one who showed mercy. Jesus tells him to act in the same way.';
  const observation = 'Luke 10:37 in the World English Bible Classic gives the instruction “Go and do likewise.” The lesson retells it in the third person. The change from direct speech to reported speech is observable. Its effect on the reader is an interpretation.';
  const comparison = `<section id="ev-editions"><h2>Whose words are these?</h2>
    <p><strong>Open route · No sign-in needed.</strong> Read <a class="ee-link" href="${source}" target="_blank" rel="noopener noreferrer">Luke 10:36–37 in the World English Bible Classic ↗</a>. Compare the final instruction with the campus retelling below. You can finish here using only these two texts.</p>
    <p><strong>Lesson paraphrase.</strong> ${paraphrase}</p>
    <details class="ai-day"><summary>Optional comparison with a named edition in AdigunBible</summary>
      <p><a class="ee-link" href="${studio}" target="_blank" rel="noopener noreferrer">Open the AdigunBible overview ↗</a>. The full reading Studio is separate from the University. It requires sign-in or an available four-minute trial. Neither is required for this exercise.</p>
      <p>If you have access, locate Luke 10:37. Compare the instruction in a named edition with the open text. Record the exact edition label and any review status you see. AdigunBible is the reader here. Its original mixed text, the separate Adigun Edition and a named translation such as American Standard Version 1901 are distinct. A language setting alone cannot identify a translation.</p>
      <p>If the verse falls back to another text, the edition is unclear or access ends, use the open route. Attribute only wording you can verify for this verse. Never infer the edition from a similar phrase.</p>
    </details>
    <p>Both links open a new tab. Return to this University tab, record your comparison and choose <strong>Trace the four scenes</strong> below for Lesson 2. Nothing transfers automatically.</p>
    <form class="ai-form" id="ev-compare" autocomplete="off">
      <fieldset><legend>What kind of evidence does the lesson retelling provide?</legend>
      <label><input type="radio" name="attribution" value="edition" required> A verbatim quotation from a second Bible edition</label>
      <label><input type="radio" name="attribution" value="retelling" required> A paraphrase to check against the named passage</label></fieldset>
      <label>Observation. Name each text and cite verse 37. Compare who speaks and how the instruction is reported. Use your own words.<textarea name="detail" rows="3" maxlength="700" required></textarea></label>
      <label>Interpretation. Does the wording affect how you understand the instruction? Give a reason and one limit.<textarea name="reading" rows="3" maxlength="700" required></textarea></label>
      <p>No credit. Use passage details only. Leave out personal and account information. Leaving clears your answers. Download your private record first and reopen it in a text editor.</p>
      <button>Check attribution</button>
    </form><div id="ev-compare-feedback" role="status"></div></section>`;
  const lessonOne = '<h2>Whose question is it?</h2><p>' + read + '</p>' +
    '<p>Read verses 25–28 first. A lawyer asks Jesus about eternal life. Their conversation turns to loving God and neighbour. In verse 29 the lawyer asks whom he should regard as his neighbour.</p>' +
    '<p>Read verses 36–37 again with the injured man at the centre. Who asks the question now? Underline the words in your own notes that show what the Samaritan did.</p>' +
    '<p>The film retells the parable. The route is an illustration. Use the passage to check each claim. You can complete this study with the reading alone.</p>' +
    '<section id="ev-frame"><h2>Read the edges of the story</h2><p>The retelling begins at verse 29. Read the exchange immediately before it, then return to the ending. The quoted phrases below use the World English Bible Classic.</p>' +
    '<p>' + frameTask + '</p><p>Make two columns in your private notes. Put the words and their verse numbers on one side and your interpretation on the other.</p>' +
    '<details class="ai-day"><summary>Compare one reading with yours</summary><p>' + frameReading + '</p><p>Revisit your claim. Which words could support another reading? Explain where the text leaves a question open.</p></details></section>' + comparison;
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
    ['How does the exchange change by verse 36?', ['The lawyer asks for a price', 'Jesus asks which road is shorter', 'Jesus asks who proved a neighbour to the man'], 2, 'Verse 29 asks who counts as the lawyer’s neighbour. The final question invites the lawyer to identify mercy in action.'],
    ['A reader argues that the final instruction cancels the command discussed before the story. Which comparison best tests that claim?', ['The priest and Levite both passed by, so the earlier command had expired', 'Verse 28 endorses the answer about love, and verse 37 directs the same listener to practise mercy', 'The payment in verse 35 sets a fixed price for every act of mercy'], 1, 'Compare what the lawyer has just said each time Jesus directs him to act. A shift from a command to an example need not imply cancellation. Neither the passersby nor the amount paid settles that question.']
  ];
  const evidence = 'Write two or three sentences. Compare the questions in verses 29 and 36. Cite one roadside action and one later action by verse number. Explain how they support the answer in verse 37.';
  const revision = 'Return to your Lesson 1 comparison. Add a sentence weighing an alternative interpretation of the two instructions against the words in verses 27–28 and 36–37.';
  function layout(i) {
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Close reading' : 'How far does the evidence go?';
    const prompt = test ? 'Use the passage as you answer. Only the six choices are scored. Your reading note is for personal review.' :
      'Sort each claim. A passage detail retells what the account says. A supported interpretation connects details to explain their significance. An unsupported claim adds something the passage cannot establish.';
    return '<h1>' + title + '</h1><div class="read"><p>' + read + '</p><p>' + prompt + '</p>' +
      '<p>Use the assigned story only. Leave out personal experiences and identifying details. This self-check carries no credit. Your answers stay on this page until you leave. Download your text file before leaving to reopen it in a text editor.</p>' +
      '<form class="ai-form" id="ev-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + ' ' + revision + '<textarea name="ev-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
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
  function mountComparison(form) {
    const result = document.getElementById('ev-compare-feedback');
    const notes = [...form.querySelectorAll('textarea')];
    form.oninput = () => {
      notes.forEach(field => field.setCustomValidity(''));
      result.replaceChildren();
    };
    form.onsubmit = event => {
      event.preventDefault();
      notes.forEach(field => field.setCustomValidity(field.value.trim() ? '' : 'Add a short passage note.'));
      if (!form.reportValidity()) return;
      const correct = form.elements.attribution.value === 'retelling';
      const response = correct ? 'Correct. Cite the lesson as a paraphrase.' : 'Review. Retelling a passage does not establish a second translation.';
      const feedback = response + ' ' + observation + ' Your notes and any edition labels are unverified. Check each attribution against the source, then edit and try again.';
      result.innerHTML = '<p tabindex="-1"></p><button type="button">Download comparison</button>';
      const text = result.querySelector('p');
      text.textContent = feedback;
      result.querySelector('button').onclick = () => save('comparison', [
        'Hephzibah Behulah University · EV101-M3-L1 · No credit', citation, source,
        'Lesson paraphrase · ' + paraphrase, feedback,
        'Observation · ' + notes[0].value.trim(), 'Interpretation · ' + notes[1].value.trim()
      ]);
      text.focus();
    };
  }
  function mount() {
    const compare = document.getElementById('ev-compare');
    if (compare) mountComparison(compare);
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
      const rubric = note ? 'Your note is unscored. Check that you identified both speakers, cited two distinct actions and explained mercy in your own words. Distinguish the words of both instructions from the conclusion you draw about them.' :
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
      if (note) {
        const panel = document.createElement('details');
        panel.className = 'ai-day';
        panel.id = 'ev-revise';
        panel.innerHTML = '<summary>Reconsider the two instructions</summary><p>' + frameTask + '</p><p>' + frameReading + '</p>';
        output.querySelector('p').after(panel);
      }
      output.querySelector('#ev-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        citation, source, heading + ' · No credit', ...records, rubric,
        ...(note ? [evidence, revision, frameTask, 'Unscored reading note', note.value.trim(), 'One possible reading', frameReading] : [])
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
