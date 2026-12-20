window.EVFourth = (() => {
  'use strict';
  const moduleId = 'EV101-M4';
  const sources = [
    ['Luke 10:25–37 · World English Bible Classic', 'https://ebible.org/eng-web/LUK10.htm'],
    ['Luke 9:51–56 · World English Bible Classic', 'https://ebible.org/eng-web/LUK09.htm'],
    ['Leviticus 19:17–18, 33–34 · New American Bible, Revised Edition', 'https://bible.usccb.org/bible/leviticus/19']
  ];
  const source = i => '<a class="ee-link" href="' + sources[i][1] + '" target="_blank" rel="noopener noreferrer">' + sources[i][0] + ' ↗</a>';
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/EV101/' + moduleId + '-L' + i + '">' + label + ' →</a>';
  const start = '<section class="read"><h2>Comparing interpretations</h2>' +
    '<p>Which title would you give the parable in Luke 10? Test two readings, then defend your own title in a source-cited passage study.</p>' +
    link(1,'Start comparing interpretations') + link(4,'Interpretation assessment') + '</section>';

  function opening() {
    return '<h1>One parable, two titles</h1><div class="read" id="ev4-open">' +
      '<p>A school reading group needs a heading for Luke 10:25–37. One reader suggests “Mercy that stays the night”. Another suggests “An unexpected neighbour”. These are invented classroom titles. What would each help you notice? What might you miss?</p>' +
      '<h2>Read in three passes</h2><ol>' +
      '<li>' + source(0) + '<p>Mark the boundaries. A conversation about life and love frames a parable. In verse 29 the lawyer asks who his neighbour is. In verses 36–37 Jesus asks which traveller acted as a neighbour, and the lawyer identifies the one who showed mercy. Underline the actions in between.</p></li>' +
      '<li>' + source(1) + '<p>Look back one chapter. A Samaritan village declines to receive Jesus as he heads for Jerusalem. Jesus rebukes two disciples who propose destruction. In chapter 10 a Samaritan becomes the example of mercy. Does reading the scenes together change your expectations? Keep the village and the traveller distinct.</p></li>' +
      '<li>' + source(2) + '<p>Check a wider claim. Verse 18 connects neighbour love with refusing revenge. Verses 33–34 call for love of the foreigner living among the people. This makes it difficult to claim that concern for outsiders begins in Luke. These verses alone cannot tell us how every listener understood the parable.</p></li></ol>' +
      '<h2>Build a fair comparison</h2><p>Use your close reading from Module 3 or the paraphrases above. For each title write one observation, one inference and one detail that the title leaves in the background. Label each source and edition. The summaries here are paraphrases. The proposed titles and judgements are interpretations.</p>' +
      '<details class="ai-day"><summary>Is the first title a quotation?</summary><p>No. Luke 10:34–35 describes care at the inn and payment the next day. The title draws an inference about sustained care. It supplies no exact number of hours.</p></details></div>';
  }

  const cases = [
    ['Reading A · Mercy that stays the night', 'In Luke 10:33–35 the Samaritan approaches, treats the wounds, brings the man to an inn and arranges further care. In verse 37 the lawyer identifies mercy.', 'The sequence supports a reading about care that continues beyond the first encounter. It explains the call to act in verse 37. On its own it says little about why a Samaritan takes the central role.'],
    ['Reading B · An unexpected neighbour', 'In Luke 10:31–33 the priest and Levite pass by. A Samaritan stops. Compare the refusal at one village in Luke 9:51–53 with the help in Luke 10.', 'A reader who remembers chapter 9 may be surprised by the example in chapter 10. The contrast challenges a judgement based on a group label. We cannot claim that every reader felt surprise or that the injured man belonged to a particular group.'],
    ['Challenge · What could weaken my reading?', 'Luke 10:36 asks about the three travellers. The reply in verse 37 identifies the helper by what he did. Leviticus 19:33–34 already calls for love of a resident foreigner.', 'Reading B needs the actions that Reading A highlights. Calling the helper unexpected must never imply that the law taught indifference to outsiders. Neither passage tells us why the priest or Levite passed by.'],
    ['Decision · Change one word', 'The night in title A is inferred from the next day in verse 35. The continuing provision is more explicit. The surprise in title B depends partly on what a reader brings to the story.', 'Try “Mercy that makes a plan”. The title fits the arrangements at the inn. A subtitle can keep the second reading visible by naming the Samaritan as the example. Another defensible choice could put the contrast first.']
  ];
  function worked() {
    return '<h1>Make a case for a title</h1><div class="read" id="ev4-case">' +
      '<p>Open each card after predicting which detail might test the title. The evidence is paraphrased from ' + source(0) + ', ' + source(1) + ' and ' + source(2) + '.</p>' +
      cases.map(([q,text,why]) => '<details class="ai-day"><summary>' + q + '</summary><p><strong>Evidence.</strong> ' + text + '</p><p><strong>Interpretation.</strong> ' + why + '</p></details>').join('') +
      '<h2>One possible argument</h2><p>I would choose “Mercy that makes a plan”. The arrangement with the innkeeper in Luke 10:35 gives practical weight to the closing instruction in verse 37. The contrast with Luke 9:51–53 helps me see why the helper’s identity matters too. Both passages are from the World English Bible Classic. My title captures continuing care but leaves that contrast implicit.</p>' +
      '<p>Try reversing the decision. Which verse would you cite first? Explain why it matters more for your audience.</p></div>';
  }

  const categories = ['Observation in the passage', 'Reasoned interpretation', 'Claim beyond the evidence'];
  const practice = [
    ['Luke 10:35 describes a payment to the innkeeper.', categories, 0, 'Verse 35 names the payment. This is a paraphrase of an action.'],
    ['The next-day arrangement in Luke 10:35 suggests that mercy can involve planning.', categories, 1, 'Planning is a conclusion drawn from the arrangement. The verse describes the action.'],
    ['The priest explains that he is afraid of the robbers.', categories, 2, 'Verse 31 describes passing by and gives no explanation for it.'],
    ['The Samaritan in the parable comes from the village in Luke 9.', categories, 2, 'Neither passage connects this individual to that village.'],
    ['Reading Luke 9:53 beside Luke 10:33 can challenge assumptions about who will help.', categories, 1, 'This connects two scenes and proposes a possible effect on a reader.'],
    ['Leviticus 19:34 calls for love of the foreigner living among the people.', categories, 0, 'The instruction appears in the verse itself. Applying it to a new case would be another step.']
  ];
  const assessment = [
    ['Which detail most directly supports a reading about care continuing over time?', ['The route to Jericho', 'The arrangement for later expenses in verse 35', 'The number of travellers in verse 36'], 1, 'The provision for later costs extends care beyond the immediate encounter.'],
    ['How can Luke 9 help a reading of Luke 10?', ['The contrast may surprise a reader who remembers the village', 'It identifies the injured man', 'It explains why the priest passed by'], 0, 'The comparison suggests an effect on readers. The identity and motive remain open.'],
    ['Which observation tests the claim that love of outsiders begins in Luke?', ['A traveller goes to Jericho', 'The innkeeper receives payment', 'Leviticus 19:34 commands love of a resident foreigner'], 2, 'The earlier instruction challenges a broad claim about the absence of such love.'],
    ['How does the dialogue frame the parable?', ['Jesus ends by naming the injured man’s hometown', 'The question moves from identifying a neighbour to recognising neighbourly action', 'The lawyer gives a reason for each traveller’s choice'], 1, 'Read the lawyer’s question in verse 29 beside Jesus’ question and the response in verses 36–37.'],
    ['What makes a comparison fair?', ['Give each reading evidence and a limit before explaining a preference', 'Require all readers to feel the same surprise', 'Count how many words appear in each title'], 0, 'A reasoned choice addresses the strongest detail in the alternative reading.']
  ];
  const repairs = [
    [practice[2][0], 'Luke 10:31 describes the priest seeing the man and passing on the other side. The verse leaves his reason unstated.'],
    [practice[3][0], 'Luke 10:33 describes a Samaritan who comes to the man and feels compassion. The verse gives no home village.']
  ];
  const rewrite = '<fieldset id="ev4-repair" hidden><legend>Rewrite one claim · Optional and unscored</legend>' +
    '<p>Select a claim. Replace the unsupported detail with a paraphrase of one numbered verse. Say what the verse leaves open. You can compare your revision with an example after checking the categories.</p>' +
    '<label>Claim to revise<select name="ev4-claim" style="display:block;width:100%;max-width:100%;box-sizing:border-box;font:inherit">' +
    '<option value="0">Claim 3 · The priest</option><option value="1">Claim 4 · The village</option></select></label>' +
    '<label>Your revision and verse reference<textarea name="ev4-rewrite" rows="4" maxlength="800"></textarea></label></fieldset>';
  const evidence = 'Write a short passage study. Name the edition and literary form. Compare two titles with a verse for each. Check a context passage, explain your preferred reading and state a limit. Revise one phrase and explain the change.';
  function layout(i) {
    if (i === 1) return opening();
    if (i === 2) return worked();
    if (i !== 3 && i !== 4) return '';
    const test = i === 4;
    const items = test ? assessment : practice;
    const title = test ? 'Module assessment · Comparing interpretations' : 'Observation, interpretation or overreach?';
    const prompt = test ? 'Answer from the named sources. You are checking a reading method. You do not need to state a personal belief.' :
      'Classify each sentence. An observation can paraphrase a verse. An interpretation explains a pattern with evidence. A claim beyond the evidence adds an unsupported detail.';
    return '<h1>' + title + '</h1><div class="read"><p>' + prompt + '</p>' +
      '<details class="ai-day"><summary>Consult the three sources</summary><ul>' + sources.map((_,k)=>'<li>'+source(k)+'</li>').join('') + '</ul></details>' +
      '<p>Only choices are scored. This exercise carries no credit. Use passage details and keep personal information out. Leaving the page clears your work. Save a private text record to read later in a text editor.</p>' +
      '<form class="ai-form" id="ev4-study" data-lesson="' + i + '" autocomplete="off">' +
      items.map(([q,options],j) => '<fieldset><legend>' + (j+1) + '. ' + q + '</legend>' +
        options.map((o,k) => '<label><input type="radio" name="ev4-q' + j + '" value="' + k + '" required> ' + o + '</label>').join('') +
        '</fieldset>').join('') +
      (test ? '<label>' + evidence + '<textarea name="ev4-note" required rows="6" maxlength="1800"></textarea></label>' : rewrite) +
      '<button type="submit">' + (test ? 'Check my evidence' : 'Check my categories') + '</button></form>' +
      '<section class="ai-form" id="ev4-feedback" aria-live="polite"></section></div>';
  }
  function after(i) {
    const next = ['','Compare the two titles','Sort six reading claims','Take the interpretation assessment','Return to the titles'];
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
    const form = document.getElementById('ev4-study');
    if (!form) return;
    const output = document.getElementById('ev4-feedback');
    const note = form.querySelector('[name="ev4-note"]');
    const revision = form.querySelector('[name="ev4-rewrite"]');
    const claim = form.querySelector('[name="ev4-claim"]');
    const drafts = ['', ''];
    let selected = 0;
    if (claim) claim.onchange = () => {
      drafts[selected] = revision.value;
      selected = Number(claim.value);
      revision.value = drafts[selected];
      clear();
    };
    const items = note ? assessment : practice;
    function clear() {
      if (note) note.setCustomValidity('');
      output.replaceChildren();
    }
    form.oninput = clear;
    form.onsubmit = event => {
      event.preventDefault();
      clear();
      if (note && !note.value.trim()) note.setCustomValidity('Add your passage study before checking.');
      if (!form.reportValidity()) return;
      let score = 0;
      const records = items.map(([question,options,key,why],j) => {
        const picked = Number(form.elements['ev4-q' + j].value);
        const correct = picked === key;
        if (correct) score++;
        return question + ' Your answer — ' + options[picked] + '. ' +
          (correct ? 'Correct. ' : 'Review. Best answer — ' + options[key] + '. ') + why;
      });
      const heading = score + '/' + items.length + (note ? ' · Self-check' : ' · Practice');
      const rubric = note ? 'Your note is unscored. Check your study for an edition, genre, two readings with verse references, context, a justified decision, a limit and a revision.' :
        'Use the optional rewrite above to revise one unsupported claim. Add a verse reference and check again to see an example. Both drafts stay here through retries and appear in your download when filled in.';
      output.innerHTML = '<h2 tabindex="-1"></h2><ol></ol><p></p><button type="button" id="ev4-save">Download my record</button> <button type="button" id="ev4-retry">Try again</button>';
      output.querySelector('h2').textContent = heading;
      const list = output.querySelector('ol');
      for (const record of records) {
        const li = document.createElement('li');
        li.textContent = record;
        list.append(li);
      }
      const evidenceLines = [];
      if (revision) {
        revision.closest('fieldset').hidden = false;
        drafts[selected] = revision.value;
        for (const [i,draft] of drafts.entries()) {
          if (!draft.trim()) continue;
          evidenceLines.push('Unscored rewrite · ' + repairs[i][0], 'My revision · ' + draft.trim(), 'Compare · ' + repairs[i][1]);
        }
      }
      output.querySelector('p').textContent = evidenceLines.length ?
        'Check each rewrite against the numbered verse. Did you remove the unsupported detail? Edit your draft and check again to revise.' : rubric;
      for (const text of evidenceLines) {
        const p = document.createElement('p');
        p.textContent = text;
        p.style.overflowWrap = 'anywhere';
        output.insertBefore(p, output.querySelector('#ev4-save'));
      }
      output.querySelector('#ev4-save').onclick = () => save(note ? 'assessment' : 'practice', [
        'Hephzibah Behulah University · ' + moduleId + '-L' + form.dataset.lesson,
        ...sources.map(([label,url])=>label+' · '+url), heading + ' · No credit', ...records, output.querySelector('p').textContent, ...evidenceLines,
        ...(note ? ['Unscored passage study', note.value.trim()] : [])
      ]);
      output.querySelector('#ev4-retry').onclick = () => {
        form.querySelectorAll('input').forEach(input => { input.checked = false; });
        clear();
        form.querySelector('input').focus();
      };
      output.querySelector('h2').focus();
    };
  }
  return {start, layout, after, mount};
})();
