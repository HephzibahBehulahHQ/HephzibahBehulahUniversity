window.NegotiationStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO204/PO204-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Negotiation cases</h2><p>Two delegations can save 20 units together. Which divisions of the bill will both accept?</p>'+link(1,'Start module 3')+link(4,'Check your negotiation brief')+'</section>';
  const source = 'https://www.pon.harvard.edu/daily/negotiation-skills-daily/what-is-distributive-negotiation/';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Harvard Law School Program on Negotiation, What Is Distributive Negotiation? Opens in a new tab</a>. The two cost-sharing rounds are fictional. All values use common teaching units.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 talks · North Key and West Key</h2><p>Two states need the same regional map update. Their best independent options cost North 75 units and West 65. A joint service costs 120 in total. Assume exactly equivalent results, no extra costs and complete information. Delegates may accept a share equal to their own fallback cost. Neither may accept a higher share.</p><p>In round two only, West receives a verified alternative costing 40 for the same service. All other terms stay fixed.</p></section>';
  const reading = `<h1>Separate the fallback from the opening offer</h1><div class="read">
    <p>A negotiator might open by asking a partner to pay the whole bill. That request gives few clues about what the negotiator would do if talks ended. Start by specifying a credible alternative.</p>
    <h2>Identify three different ideas</h2>
    <p>The best alternative to a negotiated agreement, often called the BATNA, is the best available action if talks fail. A reservation point is the deal value at which the party is indifferent between accepting and using that alternative. The zone of possible agreement is the set of outcomes both parties could accept.</p>
    <details class="ai-day" id="nego-scope"><summary>When does an independent price set a ceiling on a contribution?</summary><p>In this model the service is equally valuable under either arrangement. If the joint service is slower or less reliable, a delegate may require compensation for the difference. Compare timing, quality and implementation risk before treating prices as interchangeable.</p></details>
    <h2>Test each party separately</h2>
    <p>For a fixed bill, each additional unit paid by one side lowers the other side’s contribution by one. Test both contributions against their limits. An equal split can be acceptable even when savings are unequal. Arithmetic alone cannot select a fair division.</p>${reference}</div>`;
  const worked = `<h1>Bargain over a joint service</h1><div class="read">${notice}
    <p>Let North pay x units. West pays 120 − x. North needs x no higher than 75. West needs 120 − x no higher than 65, so North must pay at least 55. The feasible range for North is 55 through 75 inclusive.</p>
    <details class="ai-day" id="nego-count"><summary>How do equal bills compare with equal savings?</summary><p>At 60 each, North saves 15 and West saves five. At 65 from North and 55 from West, each saves ten against its fallback. Both packages distribute the same 20 units of total saving.</p></details>
    <h2>Round two</h2>
    <p>West now receives a verified independent offer of 40 for identical service. North would need to contribute at least 120 − 40 = 80. Its ceiling is still 75. The range is empty. Pressuring either side to split the difference leaves at least one mandate unmet.</p>
    <p>A revised joint bill of 115 would allow exactly one split, 75 and 40, with no savings. A lower price could restore positive joint savings. Recheck service equivalence and explain which assumptions changed before revising the offer.</p>${reference}</div>`;
  const labels = ["Both can accept","North exceeds its limit","West exceeds its limit"];
  const claims = [
    ["Original round. North pays 50 and West pays 70.",2,"West would pay five more than its independent cost."],
    ["Original round. North pays 55 and West pays 65.",0,"West meets its ceiling exactly and North saves twenty."],
    ["Original round. North pays 76 and West pays 44.",1,"North can obtain the same result for 75."],
    ["Original round. North pays 65 and West pays 55.",0,"Each pays ten less than its independent cost."],
    ["Round two. North pays 75 and West pays 45.",2,"West now has the 40-unit option."],
    ["Round two. North pays 80 and West pays 40.",1,"West meets its new ceiling but North exceeds 75."]
  ];
  const quiz = [
    ["What does West do if talks fail in the original round?",["Obtain the independent service for 65","Pay North’s opening demand","Obtain the later offer for 40"],0,"The original independent option costs 65. The improved offer arrives later."],
    ["What is the lowest original contribution North can offer while keeping West within its limit?",["45","55","65"],1,"Subtract West’s maximum of 65 from 120."],
    ["Which original split gives both equal savings?",["North 60 and West 60","North 55 and West 65","North 65 and West 55"],2,"Both save ten relative to their own fallbacks."],
    ["What changes in round two at the original joint price?",["No split meets both limits","Every split becomes feasible","North’s ceiling becomes 80"],0,"Combined maximum contributions fall to 115, below the 120 bill."],
    ["What could change the reservation points beyond price?",["Renaming the meeting","Changing the service quality","Reprinting the same offer"],1,"A quality difference could change the relative value of a joint service."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="nego-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  const task = 'Keep the second-round limits of 75 and 40. A joint service is now offered for 109 units. Find the feasible range for North and a split with equal savings. Write an opening position and a revised offer. Explain how the improved fallback affected West’s bargaining position.';
  const extension = '<section class="ai-day" id="nego-extension"><h2>Negotiate a lower price</h2>'+
    '<p>'+task+'</p><p>Keep your response in your own notes. The answers file includes this task and your brief.</p>'+
    '<details><summary>Check your independent work</summary><p>North can pay 69 to 75 inclusive because 109 − 40 = 69. North pays 72 and West pays 37 for equal savings of three each. West can reject a contribution above 40. Before recommending the revised deal, verify that the lower-priced service offers the same coverage, delivery time and quality.</p></details></section>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Test six proposed splits</h1><div class="read">'+notice+
      '<p>Use the 75 and 65 ceilings in the original round. In round two use 75 and 40. Check which party, if any, would exceed its mandate.</p>'+privacy+
      '<form class="ai-form" id="nego-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="nego-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Negotiation cases · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="nego-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a negotiation brief. Cite the case and concept source, derive the first range and compare two fairness principles. Explain the second round and propose a change that respects both mandates.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="nego-feedback" aria-live="polite"></section>'+extension+'</div>';
    return '';
  }

  function after(i) {
    const next = ['','Bargain over a joint service','Test six proposed splits','Check your reasoning','Review the bargaining range'];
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
    const record = ['Hephzibah Behulah University · PO204-M3 · Negotiation cases · Independent practice only',title,
      'North Key and West Key, fictional 2030 · Joint bill 120. Limits 75 and 65 initially, then 75 and 40.',
      'Harvard Law School Program on Negotiation, What Is Distributive Negotiation? · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note,'Independent work',task);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO204-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#nego-lab');
    if (lab) {
      const results = document.querySelector('#nego-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['nego-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Propose a new price that makes both parties strictly better off in round two. Show each saving.','statements');
      };
    }
    const form = document.querySelector('#nego-quiz');
    if (form) {
      const feedback = document.querySelector('#nego-feedback');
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
          const answer = Number(form.elements['nego-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, reproduce both ranges and distinguish acceptable deals from preferred deals. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
