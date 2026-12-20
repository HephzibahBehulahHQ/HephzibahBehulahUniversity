window.EVSecond = (() => {
  'use strict';
  const moduleId = 'EV101-M2';
  const sources = [
    ['Ezra 1 · New American Bible, Revised Edition', 'https://bible.usccb.org/bible/ezra/1'],
    ['Cyrus Cylinder · Livius translation, lines 30–33', 'https://www.livius.org/sources/content/cyrus-cylinder/cyrus-cylinder-translation'],
    ['Encyclopaedia Iranica · The Cyrus cylinder', 'https://www.iranicaonline.org/articles/cyrus-iv/']
  ];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Historical context</h2>' +
    '<p>A clay cylinder and a biblical account both speak of restoration. Could one be a copy of the other? Check the details before writing a museum label.</p>' +
    link(1,'Start historical context') + link(4,'Historical context assessment') + '</section>';

  function opening() {
    return '<h1>What can one object tell us?</h1><div class="read" id="ev2-open">' +
      '<p>Imagine a school exhibition about the return from exile. A draft caption calls a clay cylinder “the exact words of Ezra 1”. You have two ancient accounts in translation and a modern reference article. How would you check the caption?</p>' +
      '<h2>Set the scene</h2><p>In 539 BCE, Cyrus of Persia conquered Babylon. Ezra 1 places its announcement in the opening of Cyrus’s rule. The conquest gives a historical setting. By itself, that date cannot tell us when someone wrote or edited the book of Ezra.</p>' +
      '<h2>Give each source a job</h2><ol>' +
      '<li>' + source(0) + '<p>Read verses 1–4, then 5–11. The biblical narrator introduces a proclamation and describes a response. Keep the numbered verses separate from the modern editors’ notes below them.</p></li>' +
      '<li>' + source(1) + '<p>Use the numbered lines of the inscription. In lines 30–33 a royal voice describes returning sacred images and people to places associated with them. A public claim about a ruler’s actions invites questions about how the ruler wants to be seen.</p></li>' +
      '<li>' + source(2) + '<p>Use this modern account for the date of the conquest, the clay object and its discovery in Babylon. The cylinder is a fragmentary royal inscription in Akkadian. The translation gives us access to the surviving text.</p></li></ol>' +
      '<h2>Start a source card</h2><p>Write down the speaker, place, action and precise verse or line. Then add one question the source leaves open. You can use the paraphrases in the next lesson if the external pages are unavailable.</p>' +
      '<details class="ai-day"><summary>Check the date on your card</summary><p>Label 539 BCE as the conquest of Babylon. A date for an event and a date for the composition of a book are separate claims.</p></details></div>';
  }

  const cases = [
    ['Ezra 1:1–4 · Who speaks?', 'The narrator attributes the initiative to the LORD. The proclamation presented as Cyrus’s calls for the rebuilding of the temple in Jerusalem, in Judah.', 'Mark the shift from narrator to proclamation. The chapter gives a religious interpretation of the event as well as a reported announcement.'],
    ['Ezra 1:5–11 · Who responds?', 'Leaders, priests and Levites prepare to go. Neighbours contribute supplies. The account also describes temple vessels being brought out and taken from Babylon to Jerusalem.', 'Separate the call to rebuild from the response. A report that some prepared to leave cannot establish that every displaced person returned.'],
    ['Cylinder lines 30–33 · What is named?', 'The royal account names places including Susa. It describes returning divine images and inhabitants. Line 33 invokes Marduk in connection with resettling gods.', 'Mark Susa on this card and Jerusalem on the Ezra card. These four lines do not name Jerusalem. Avoid transferring a place or a religious explanation from one text into the other.'],
    ['Compare the cards · How strong is the link?', 'Both accounts associate Cyrus with restoration. The subjects and places differ. The temple vessels in Ezra and the divine images in the inscription are distinct objects.', 'The parallel helps us ask how royal support for restoration was presented. It cannot establish that the cylinder reproduces the wording of the proclamation in Ezra. Silence in these lines also cannot disprove the Jerusalem account.']
  ];
  function worked() {
    return '<h1>Repair the exhibition caption</h1><div class="read" id="ev2-case">' +
      '<p>Read ' + source(0) + ' alongside ' + source(1) + '. Open each card to compare a paraphrase with a reading decision. Identify the claim you would keep, narrow or remove.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p><strong>Evidence.</strong> ' + text + '</p><p><strong>Reading decision.</strong> ' + why + '</p></details>').join('') +
      '<h2>A defensible label</h2><p>Ezra 1:2–4 presents Cyrus supporting the rebuilding of the temple in Jerusalem. In the Cyrus Cylinder, lines 30–33, the king describes returning sacred images and inhabitants elsewhere. The inscription gives context for the theme of restoration. These lines cannot verify the precise words in Ezra.</p>' +
      '<p>Try removing the last sentence. What might a visitor now assume? A useful label identifies both the connection and the limit.</p></div>';
  }

  const categories = ['Ezra 1', 'Cylinder lines 30–33', 'Neither extract establishes this'];
  const practice = [
    ['Jerusalem in Judah is the destination for rebuilding the temple.', categories, 0, 'Ezra 1:2–3 names Jerusalem and the rebuilding task.'],
    ['Susa appears among the place names.', categories, 1, 'Line 30 names Susa. The name belongs on the inscription card.'],
    ['The two accounts reproduce the same proclamation word for word.', categories, 2, 'The accounts concern different places and actions. A thematic parallel cannot establish identical wording.'],
    ['Every displaced person chose to leave Babylon.', categories, 2, 'Neither passage provides a complete record of individual choices.'],
    ['The account connects Marduk with the resettlement of gods.', categories, 1, 'Line 33 makes this connection. The narrator in Ezra uses a different religious frame.'],
    ['A treasurer counts out temple vessels.', categories, 0, 'Ezra 1:7–8 describes the transfer. Compare those vessels with the images in line 32.']
  ];
  const assessment = [
    ['Which event belongs beside 539 BCE on the timeline?', ['The discovery of the cylinder', 'Cyrus’s conquest of Babylon', 'The publication of the English translation'], 1, 'The modern reference article dates the conquest. Discovery and translation belong to the history of the object and its study.'],
    ['Which pair correctly identifies the two places in the assigned passages?', ['Ezra names Jerusalem and the cylinder names Susa', 'Both name Jerusalem', 'Ezra names Susa and the cylinder names Jerusalem'], 0, 'Compare Ezra 1:2–3 with line 30 of the inscription.'],
    ['Which item is a modern scholarly aid?', ['The proclamation reported in Ezra', 'The royal claims in the inscription', 'The Encyclopaedia Iranica article'], 2, 'The article describes the ancient object and gives historical context. The other options describe voices in the ancient texts.'],
    ['Which claim does a comparison support?', ['The cylinder quotes Ezra exactly', 'Both associate Cyrus with restoration', 'Every community had the same experience'], 1, 'A shared theme is observable. Exact wording and universal experience require further evidence.'],
    ['A visitor says the absence of Jerusalem in lines 30–33 disproves Ezra. How should the caption respond?', ['Those lines alone cannot settle what happened in Jerusalem', 'Add Jerusalem to the translated inscription', 'Remove every reference to Ezra'], 0, 'Omission from this extract limits what we can conclude. Keep each source’s evidence visible.']
  ];
  const evidence = 'Write a short exhibition label. Cite an Ezra verse and a cylinder line, compare one action in each and state a limit on the conclusion. Name the translations you used.';
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Historical context' : 'Which source supports the claim?';
    const prompt = test ? 'Answer from the named sources. You are checking a reading method. You do not need to state a personal belief.' :
      'Match each claim to the numbered verses of Ezra 1 or lines 30–33 of the cylinder. Choose neither if the claim goes beyond both extracts. Keep commentary separate.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      '<p>Only choices are scored. This exercise carries no credit. Use passage details and keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev2-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev2-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev2-note" required rows="6" maxlength="1800"></textarea></label>' : '') +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev2-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Compare the source cards','Sort six historical claims','Take the context assessment','Return to the exhibition'];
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
    const form = document.getElementById('ev2-study');
    if (!form) return;
    const output = document.getElementById('ev2-feedback');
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
      if (note && !note.value.trim()) note.setCustomValidity('Add your exhibition label before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['ev2-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your note is unscored. Check your label for two translations, a verse, an inscription line, a comparison and a limit.' :
        'Choose one unsupported claim. Rewrite it so a visitor can check it against one numbered verse or line.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev2-save">Download my record</button> <button type="button" id="ev2-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      output.querySelector('p').textContent = rubric;
      output.querySelector('#ev2-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', ...records, rubric,
        ...(note ? ['Unscored exhibition label', note.value.trim()] : [])
      ]);
      output.querySelector('#ev2-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
