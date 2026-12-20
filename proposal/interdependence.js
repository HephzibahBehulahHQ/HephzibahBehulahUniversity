window.InterdependenceStudy = (() => {
  const link = (i,label) => '<a class="ee-link ai-link" href="#/lesson/PO104/PO104-M3-L'+i+'">'+label+' →</a>';
  const start = '<section class="read"><h2>Trade and interdependence</h2><p>Can the same shipment be 75% of imports and 20% of exports?</p>'+link(1,'Start module 3')+link(4,'Check your trade brief')+'</section>';
  const source = 'https://www.oecd.org/en/topics/supply-chain-interdependencies.html';
  const reference = '<p>Source · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">OECD, Supply chain interdependencies, opens in a new tab</a>. All quantities in this exercise are invented for teaching.</p>';
  const notice = '<section class="ai-day"><h2>Fictional 2030 ledger · Loom Bay and Reed Port</h2><p>In April, Loom Bay uses 100 identical spools of thread. Domestic makers supply 20. Loom Bay imports 60 from Reed Port and 20 from elsewhere. Reed Port exports 300 spools in total that month, including the 60 to Loom Bay. Neither economy starts the month with spare inventory.</p></section>';
  const reading = `<h1>Follow one shipment in two directions</h1><div class="read">
    <p>A purchase across a border is an import for the buyer’s economy and an export for the seller’s. The shipment has one quantity, but its relative importance depends on the question you ask.</p>
    <h2>Choose a denominator</h2>
    <p>To measure reliance on one source within imports, divide shipments from that source by all imports of the same product. To measure that source’s share of total use, include domestic supply used at home as well. To measure an exporter’s reliance on a destination, divide sales to that destination by all exports of that product.</p>
    <details class="ai-day" id="trade-scope"><summary>When could adding output and imports overstate domestic use?</summary><p>Some output may be exported or put into storage. Here the domestic number covers only spools used locally, and every imported spool is used in the month. Always check the accounting assumptions.</p></details>
    <h2>Ask what happens if trade changes</h2>
    <p>Interdependence means changes on one side can affect the other. The effects need not be equal. A buyer may lose inputs and a seller may lose customers. Investigate disruption risk, how important the product is and how quickly substitutes can be found before judging vulnerability.</p>${reference}</div>`;
  const worked = `<h1>Read both ledgers</h1><div class="read">${notice}
    <p>Loom Bay imports 60 + 20 = 80 spools. Reed Port supplies 60 ÷ 80 = 75% of those imports. Its share of all spools used in Loom Bay is 60 ÷ 100 = 60%.</p>
    <details class="ai-day" id="trade-count"><summary>How significant is Loom Bay to Reed Port?</summary><p>Loom Bay takes 60 ÷ 300 = 20% of Reed Port’s exports of thread. This says nothing about total export revenue across other goods. It also leaves domestic sales in Reed Port unknown.</p></details>
    <h2>Test a disruption</h2>
    <p>Suppose only half the scheduled Reed Port shipment arrives in April. The 30 missing spools can be partly replaced by 12 additional compatible spools from elsewhere before month end. With unchanged demand and domestic supply, 18 spools remain missing. Loom Bay can cover 82% of its planned use.</p>
    <p>Another buyer might take Reed Port’s delayed spools later. Ask about contract terms and alternative destinations before inferring lost revenue. For Loom Bay, ask whether replacements arrive in time for each order and how much they cost.</p>${reference}</div>`;
  const labels = ["Share of imports","Share of domestic use","Share of exports"];
  const claims = [
    ["Reed Port supplies 60 of 80 incoming foreign spools.",0,"Only purchases from abroad enter this denominator."],
    ["Loom Bay takes 60 of 300 spools sent abroad by Reed Port.",2,"The seller’s foreign shipments supply the denominator."],
    ["Reed Port supplies 60 of 100 spools used in Loom Bay.",1,"Domestic and imported spools both contribute to use."],
    ["Other foreign suppliers provide 20 of the 80 imported spools.",0,"These suppliers account for one quarter of incoming foreign supply."],
    ["Domestic makers supply 20 of the 100 spools consumed locally.",1,"The denominator includes use of thread from every source."],
    ["Reed Port sends 240 of its 300 exported spools to other destinations.",2,"The other destinations together take 80% of these exports."]
  ];
  const quiz = [
    ["What fraction of Loom Bay’s thread imports comes from Reed Port?",["60%","20%","75%"],2,"Sixty of the 80 imported spools come from Reed Port."],
    ["What is Loom Bay’s share of Reed Port’s thread exports?",["20%","75%","80%"],0,"Divide 60 by 300."],
    ["Half the 60-spool shipment fails to arrive. Twelve extra spools replace part of the loss. What is the remaining gap?",["30 spools","18 spools","48 spools"],1,"Thirty are missing before replacements and 18 after."],
    ["Which evidence best tests whether a replacement solves the problem?",["Its package colour","The number of countries on a map","Compatibility, delivery time and price"],2,"A replacement must fit the equipment and arrive when needed at a workable price."],
    ["What do the different shares show?",["The same flow has different relative sizes","They prove the larger economy always wins negotiations","They measure profit losses directly"],0,"Shares give context for exposure. Substitution and costs also matter."]
  ];
  const choices = (name, question, answers) => '<fieldset><legend>'+question+'</legend>'+
    answers.map((a,k)=>'<label><input type="radio" name="trade-'+name+'" value="'+k+'" required> '+a+'</label>').join('')+'</fieldset>';
  const privacy = '<p>Independent practice carries no credit. Entries clear when you leave. Download your text record first and reopen it in a text editor. It stays on your device. Leave personal details out.</p>';

  function layout(i) {
    if (i===1) return reading;
    if (i===2) return worked;
    if (i===3) return '<h1>Choose the denominator</h1><div class="read">'+notice+
      '<p>Classify each ratio for the original April plan. Identify what the denominator measures.</p>'+privacy+
      '<form class="ai-form" id="trade-lab">'+claims.map(([q],j)=>choices('claim'+j,(j+1)+'. '+q,labels)).join('')+
      '<button>Check my evidence</button></form><section class="ai-form" id="trade-results" aria-live="polite"></section></div>';
    if (i===4) return '<h1>Trade and interdependence · Evidence check</h1><div class="read">'+notice+reference+privacy+
      '<form class="ai-form" id="trade-quiz">'+quiz.map(([q,a],j)=>choices('q'+j,(j+1)+'. '+q,a)).join('')+
      '<label>Write a trade brief. Cite the case and OECD concept. Calculate the three shares and the replacement gap, identify effects on both economies and request evidence before judging vulnerability.<textarea maxlength="1800" rows="6" required></textarea></label>'+
      '<button>Check my answers</button></form><section class="ai-form" id="trade-feedback" aria-live="polite"></section></div>';
    return '';
  }

  function after(i) {
    const next = ['','Read both ledgers','Choose the denominator','Check your reasoning','Review the shipment'];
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
    const record = ['Hephzibah Behulah University · PO104-M3 · Trade and interdependence · Independent practice only',title,
      'Loom Bay, fictional 2030 · 100 used, 80 imported, 60 from Reed Port out of 300 exported.',
      'OECD, Supply chain interdependencies · '+source,...lines,guidance];
    if (note) record.push('Unscored brief',note);
    add('button','Download text record').onclick = () => {
      const a = document.createElement('a');
      a.download = 'PO104-M3-'+file+'.txt';
      a.href = URL.createObjectURL(new Blob([record.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    };
    heading.focus();
  }

  function mount() {
    const lab = document.querySelector('#trade-lab');
    if (lab) {
      const results = document.querySelector('#trade-results');
      lab.oninput = () => results.replaceChildren();
      lab.onsubmit = event => {
        event.preventDefault();
        let score = 0;
        const lines = claims.map(([q,key,why],j)=>{
          const choice = Number(lab.elements['trade-claim'+j].value);
          const ok = choice===key;
          if (ok) score++;
          return q+' You chose '+labels[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+labels[key]+'. ')+why;
        });
        report(results,score+'/6 statements',lines,'To retry, change a choice and check again. Explain how a change of denominator can change the headline without changing the shipment.','statements');
      };
    }
    const form = document.querySelector('#trade-quiz');
    if (form) {
      const feedback = document.querySelector('#trade-feedback');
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
          const answer = Number(form.elements['trade-q'+j].value);
          const ok = answer===key;
          if (ok) score++;
          return q+' You chose “'+answers[answer]+'”. '+(ok?'Correct. ':'Review. Answer — '+answers[key]+'. ')+why;
        });
        report(feedback,score+'/'+quiz.length+' choices · Self-check',lines,
          'The brief is unscored. Check that a colleague can trace your sources, recalculate the three shares and trace your assumptions about replacement supply. Edit an answer and check again to retry.',
          'answers',note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
