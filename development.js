window.DevelopmentStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO204/PO204-M2-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Development indicators</h2><p>Can electricity access rise in both districts while falling across the region?</p>'+link(1,'Start module 2')+link(4,'Check your indicator brief')+'</section>';
  const source = 'https://unstats.un.org/sdgs/metadata/files/Metadata-07-01-01.pdf';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">UN Statistics Division, SDG indicator 7.1.1 metadata, March 2026, PDF, opens in a new tab</a>. The simplified classroom example uses fictional counts of people. It does not reproduce an official estimation process.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 and 2031 counts · Bright Valley</h2><p>In 2030 Hill records electricity access for 720 of 800 residents and Lake records it for 100 of 200. In 2031 Hill records access for 460 of 500 residents and Lake for 300 of 500. The two districts cover the region without overlap. Boundaries, dates within the year and definitions are comparable. All residents are counted once each year.</p></section>';
  const reading = `<h1>Read the metadata before reading the trend</h1><div class="read">
    <p>A development indicator translates part of a broad ambition into a measurable quantity. SDG indicator 7.1.1 concerns the share of people with access to electricity. The wider goal includes dimensions such as affordability and reliability that require additional evidence.</p>
    <h2>Write a measurement note</h2>
    <p>Identify the population, geographic boundary, period, observation unit and source. In a complete count, divide people with access by all residents and multiply by 100. A count of connected households answers a different question if household sizes vary.</p>
    <details class="ai-day" id="dev-scope"><summary>Can a new meter stand for one more person with access?</summary><p>A meter may serve several people or replace an old device. A person-based measure needs evidence about residents served. A meter count alone describes equipment.</p></details>
    <h2>Check changing weights</h2>
    <p>A regional rate weights each district rate by its population share. Population shares can change even when regional population stays fixed. To separate changes in district rates from changes in composition, apply the newer rates to a fixed set of earlier weights. Label that result as a hypothetical comparison.</p>${reference}</div>`;
  const worked = `<h1>Reconcile the two trends</h1><div class="read">${notice}
    <p>Hill rises from 720 ÷ 800 = 90% to 460 ÷ 500 = 92%. Lake rises from 100 ÷ 200 = 50% to 300 ÷ 500 = 60%. The increases are two and ten percentage points respectively.</p>
    <details class="ai-day" id="dev-count"><summary>What happens when the residents are pooled?</summary><p>In 2030 the rate is (720 + 100) ÷ 1,000 = 82%. In 2031 it is (460 + 300) ÷ 1,000 = 76%. The region falls six percentage points. Lake, with the lower rate, grows from 20% to 50% of the population.</p></details>
    <h2>Hold composition fixed</h2>
    <p>Use the 2030 shares and the 2031 rates. The hypothetical result is 0.8 × 92% + 0.2 × 60% = 85.6%. At fixed weights the improvement is 3.6 percentage points. The shift from 85.6% to the observed 76% contributes −9.6 points under this calculation. Together these changes give −6 points.</p>
    <p>Both district gains and the regional decline are credible. The figures do not explain why population shares changed or whether any particular programme caused an improvement. Ask for population histories, service records and separate reliability evidence.</p>${reference}</div>`;
  const labels = ["Observed rate","Fixed-weight comparison","Claim beyond the data"];
  const claims = [
    ["Access in Lake reaches 60% in 2031.",0,"The count is 300 of 500 residents."],
    ["The 2031 regional rate would be 85.6% at 2030 population shares.",1,"This combines later rates with earlier shares."],
    ["A new grant caused the improvement in Lake.",2,"The counts contain no comparison isolating a grant effect."],
    ["Regional access in 2030 is 82%.",0,"Both districts together record 820 people with access out of 1,000."],
    ["Every resident with access has uninterrupted electricity.",2,"The access counts contain no outage durations."],
    ["Using the old shares in both years gives a gain of 3.6 percentage points.",1,"Subtract 82% from the hypothetical 85.6%."]
  ];
  const quiz = [
    ["What is the denominator for regional access in 2031?",["500 households","760 people","1,000 residents"],2,"All residents belong in the denominator including people without access."],
    ["What happens to the observed regional share?",["It falls six percentage points","It rises 3.6 percentage points","It stays at 82%"],0,"The pooled rate moves from 82% to 76%."],
    ["What explains the reversal in the arithmetic?",["Household counts replace residents","Lake gains population share while its rate remains lower","The region doubles in size"],1,"Lake’s weight rises from one fifth to one half."],
    ["What does 85.6% represent?",["An observed district rate","The percentage with uninterrupted service","The 2031 rates combined using 2030 weights"],2,"The earlier population mix is held fixed for comparison."],
    ["Which data would help assess reliability?",["Outage duration and frequency","The name of the region","One more copy of the total population"],0,"Reliability requires information about interruptions."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="dev-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Use the 2031 population shares with the 2030 district rates. From the 2030 observed rate, calculate the change in composition first and the change in district rates second. Compare this with the order in the worked case and explain any difference.';
  const extension = '<section class="ai-day" id="dev-extension"><h2>Reverse the calculation</h2>'+
    '<p>'+task+'</p><p>Keep your response in your own notes. The answers file includes this task and your brief.</p>'+
    '<details><summary>Check your independent work</summary><p>The hypothetical rate is 0.5 × 90% + 0.5 × 50% = 70%. Changing the weights first moves 82% to 70%, a loss of 12 percentage points. Updating the rates then adds six points to reach 76%. Both orders give a six-point decline. The contribution assigned to each step changes because the weights applied to district gains differ. State which year supplies the weights.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Classify the evidence</h1><div class="read">'+notice+
      '<p>Identify whether each statement reports observed access, applies old population weights or makes a claim that the counts cannot support.</p>'+privacy+
      '<form class="ai-form" id="dev-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="dev-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Development indicators · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="dev-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write an indicator brief. Cite the case and metadata. Define the denominator, reconcile the observed and fixed-weight trends, explain the reversal and request evidence for a missing dimension.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="dev-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Reconcile the two trends','Classify the evidence','Check your reasoning','Review the indicator'];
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
    const record = ['Hephzibah Behulah University · PO204-M2 · Development indicators · Independent practice only',title,
      'Bright Valley, fictional · Hill 720/800 then 460/500. Lake 100/200 then 300/500.',
      'UN Statistics Division, SDG indicator 7.1.1 metadata, March 2026, PDF · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO204-M2-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#dev-lab');
    if (lab) {
      const results = document.querySelector('#dev-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['dev-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain why both district improvements and a regional fall can be true together.','statements');
      };
    }
    const form = document.querySelector('#dev-quiz');
    if (form) {
      const feedback = document.querySelector('#dev-feedback');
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
          const answer = Number(form.elements['dev-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, reproduce the weighted comparison and identify which result was observed. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
