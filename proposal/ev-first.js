window.EVFirst = (() => {
  'use strict';
  const moduleId = 'EV101-M1';
  const sources = [
    ['Sefaria · Tanakh', 'https://www.sefaria.org/texts/Tanakh'],
    ['USCCB · Books of the Bible', 'https://bible.usccb.org/bible'],
    ['Orthodox Presbyterian Church · Westminster Confession, chapter 1, sections 2–3', 'https://opc.org/wcf.html'],
    ['Psalm 1 · World English Bible Classic', 'https://ebible.org/eng-web/PSA001.htm'],
    ['2 Samuel 12:1–7 · New American Bible, Revised Edition', 'https://bible.usccb.org/bible/2samuel/12']
  ];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Canon and literary forms</h2>' +
    '<p>Why does the same book appear under different headings? Compare three lists, then read a poem and a story inside a story.</p>' +
    link(1,'Start canon and literary forms') + link(4,'Canon and form assessment') + '</section>';

  function opening() {
    return '<h1>Where would you look for Psalms?</h1><div class="read" id="ev1-open">' +
      '<p>Imagine two readers looking for Psalms. One finds it under Writings. The other finds it under Wisdom Books. Both have found the book. What exactly is different?</p>' +
      '<h2>Three questions to keep separate</h2>' +
      '<p><strong>Canon.</strong> Which books does a particular community recognise as Scripture? Name the community and the source of its list.</p>' +
      '<p><strong>Arrangement.</strong> How does this edition or index organise those books? A change of heading alone cannot establish that a book was added or removed.</p>' +
      '<p><strong>Literary form.</strong> What kind of writing is this passage? Look for clues such as a poetic comparison or a short story that invites a judgement.</p>' +
      '<h2>Check three sources</h2><ol>' +
      '<li>' + source(0) + '<p>This Jewish library organises the Tanakh into Torah, Prophets and Writings. It places II Samuel in Prophets and Psalms in Writings.</p></li>' +
      '<li>' + source(1) + '<p>This Catholic index lists 2 Samuel among the historical books and Psalms under Wisdom Books. Tobit appears under Biblical Novellas in its Old Testament.</p></li>' +
      '<li>' + source(2) + '<p>This Reformed Protestant confession lists Psalms and II Samuel in its Old Testament. Tobit does not appear on that list. Compare sections 2 and 3 for the confession’s distinction between Scripture and the Apocrypha.</p></li></ol>' +
      '<h2>Try the distinction</h2><p>Which comparison gives stronger evidence about inclusion, the headings over Psalms or the entries for Tobit?</p>' +
      '<details class="ai-day"><summary>Check the two comparisons</summary><p>The headings tell us how two indexes arrange Psalms. The Catholic index includes Tobit and the Westminster list omits it. That is a difference in the contents of the named lists.</p></details>' +
      '<p>These are specific examples. The Westminster list represents one Protestant tradition. This short comparison cannot describe every Jewish or Christian community or explain the history of each list. Use each source’s own terms.</p></div>';
  }

  const cases = [
    ['Psalm 1:1–2 · Follow the subject', 'The poem describes someone who turns away from harmful counsel and takes delight in the law of the LORD.', 'The first lines establish whom the next image describes. Keep that person in mind as the poem shifts to a tree.'],
    ['Psalm 1:3–4 · Compare two images', 'A tree near water produces fruit in season. Wind carries loose chaff away. Chaff is the light material separated from grain.', 'The speaker compares people with a rooted tree and drifting chaff. One reading is that these contrasting images invite us to consider stability. The comparison itself does not give a timetable for personal success.'],
    ['2 Samuel 12:1–4 · Track the speakers', 'Nathan tells David about a rich man with many animals who takes a poor man’s one beloved lamb to feed a visitor.', 'The surrounding narrative reports Nathan speaking to David. Inside it, the story of the lamb asks the listener to judge a choice. Keep the two levels distinct.'],
    ['2 Samuel 12:5–7 · Watch the turn', 'David reacts angrily to the rich man’s conduct. Nathan then identifies David as the man under judgement.', 'The parable draws David into judging conduct before Nathan turns that judgement back on him. The account gives no reason to infer that David himself literally stole a lamb.']
  ];
  function worked() {
    return '<h1>What is the passage doing?</h1><div class="read" id="ev1-case">' +
      '<p>Read ' + source(3) + ' and ' + source(4) + '. The panels paraphrase each scene and offer an interpretation. Predict what the writer is asking the reader to notice before opening each one.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p><strong>Paraphrase.</strong> ' + text + '</p><p><strong>Reading.</strong> ' + why + '</p></details>').join('') +
      '<h2>Build a claim you can check</h2><p>Start with the passage and translation. Mark the comparison or the speaker change. State what it suggests, then name one conclusion the evidence cannot establish.</p>' +
      '<p><strong>Worked note.</strong> In Psalm 1:3–4, World English Bible Classic, the tree stays beside water while the wind moves the chaff. I read the contrast as an image of stability and vulnerability. The text gives me no way to calculate how long a particular person will prosper.</p>' +
      '<p>Now return to II Samuel. Sefaria places the book in Prophets. The story Nathan tells inside chapter 12 is a parable. Both descriptions can be useful because they answer different questions.</p></div>';
  }

  const categories = ['Contents of a list', 'Arrangement of a book', 'Literary form in a passage'];
  const practice = [
    ['Does the USCCB Old Testament list include Tobit?', categories, 0, 'This asks whether a book is present. The USCCB index includes Tobit.'],
    ['Which heading contains Psalms in Sefaria’s Tanakh?', categories, 1, 'The question locates a book under Writings in a particular index.'],
    ['How does the contrast between a tree and chaff work in Psalm 1:3–4?', categories, 2, 'The question asks how two poetic comparisons direct attention.'],
    ['Does the Westminster Confession name II Samuel in its Old Testament?', categories, 0, 'Section 2 includes II Samuel. The question concerns inclusion.'],
    ['How does Nathan use a story to elicit a judgement from David?', categories, 2, 'The question concerns the way a parable works within the surrounding narrative.'],
    ['Where does the USCCB index group Psalms?', categories, 1, 'Wisdom Books is the heading in that index. A heading alone cannot identify the form of every passage.']
  ];
  const assessment = [
    ['Which question asks about canon?', ['What does the tree represent?', 'Which books does this community recognise as Scripture?', 'Which heading comes first?'], 1, 'Canon concerns recognition of books as Scripture. Order and image are different questions.'],
    ['What does comparing the two headings for Psalms establish?', ['The two indexes group the book differently', 'One collection omits Psalms', 'Both communities interpret every psalm alike'], 0, 'Writings and Wisdom Books are different groupings. Both indexes include Psalms. Neither heading settles interpretation.'],
    ['What conclusion does the comparison of Tobit support?', ['Every Christian list is identical', 'No Protestant has ever read Tobit', 'The USCCB index includes it and the Westminster list omits it'], 2, 'A comparison of two named lists supports a claim about their contents. It cannot describe every reader’s practice.'],
    ['Which observation supports a poetic reading of Psalm 1:3–4?', ['The number of chapters in Psalms', 'The contrast between the tree and windblown chaff', 'The position of Psalms in a table of contents'], 1, 'The contrast is evidence from the passage itself. The other answers concern the collection.'],
    ['What makes Nathan’s account of the lamb a parable within a narrative?', ['David judges the rich man before Nathan applies the case to David', 'The heading says Prophets', 'David personally takes a lamb in the outer story'], 0, 'In 2 Samuel 12:5–7 the judgement turns back on the listener. The rich man belongs to the story Nathan tells.']
  ];
  const evidence = 'Choose Psalm 1:3–4 or 2 Samuel 12:1–7. Name the edition, cite one detail and explain how the literary form shapes your reading. State one claim you cannot establish from that detail.';
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Canon and literary forms' : 'Sort the reading questions';
    const prompt = test ? 'Answer from the named sources. You are checking a reading method. You do not need to state a personal belief.' :
      'Classify each question by the evidence needed. A list shows inclusion. A heading shows arrangement. The wording and structure of a passage help identify its literary form.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the five sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      '<p>Only choices are scored. This exercise carries no credit. Use passage details and keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev1-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev1-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev1-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev1-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Read the paired passages','Sort six questions','Take the canon assessment','Return to the three lists'];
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
    const form = document.getElementById('ev1-study');
    if (!form) return;
    const output = document.getElementById('ev1-feedback');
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
        const picked = Number(form.elements['ev1-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your note is unscored. Check your note for an edition, verse reference, textual detail, interpretation and limit.' :
        'Choose one question and rewrite it to require a different kind of evidence. A question about the heading over Psalms could become a question about the tree in Psalm 1.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev1-save">Download my record</button> <button type="button" id="ev1-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      output.querySelector('#ev1-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', ...records, rubric,
        ...(note ? ['Unscored reading note', note.value.trim()] : [])
      ]);
      output.querySelector('#ev1-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
