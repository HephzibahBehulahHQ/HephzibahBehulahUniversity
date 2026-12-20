window.PythonLoops = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/AI101/AI101-M2-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Conditions and iteration</h2><p>Three teams bring badge trays. Trace each decision and keep a running count without mixing the teams’ stock.</p>"+link(1,'Start module 2')+link(4,'Check your loops reasoning')+'</section>';
  const sources=[["More control flow tools","https://docs.python.org/3/tutorial/controlflow.html"],["Lists and expressions","https://docs.python.org/3/tutorial/introduction.html"]];
  const example="trays = [7, 8, 17]\ntotal = 0\nfor count in trays:\n    if count >= 8:\n        total += count // 8\n        print(\"pack\", total)\n    else:\n        print(\"wait\", total)\nprint(\"final\", total)";
  function listing(code){
    const safe=code.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    return '<pre style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;padding:.8rem;border:1px solid currentColor;border-radius:.6rem"><code>'+safe+'</code></pre>';
  }
  function program(code){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([code+'\n'],{type:'text/plain;charset=utf-8'}));
    a.download='AI101-M2.py';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const intro="<h1>Which trays can supply a pack?</h1><div class=\"read\"><p>Each school team owns its own badges. Each pack holds eight. A tray with fewer than eight badges must wait. A tray with exactly eight qualifies. Never combine loose badges across teams in this case.</p><p>A condition such as <code>count &gt;= 8</code> produces True or False. The <code>if</code> branch runs when the condition is true. Its <code>else</code> branch handles the other case. Python uses indentation to group the statements in each branch.</p><p>A list holds values in order. With <code>for count in [7, 8, 17]:</code>, the loop assigns each value to <code>count</code> in turn. Use a colon after the loop header and indent its body. A second indentation level marks statements inside a branch.</p><p>A running total starts once before the loop. Each qualifying tray adds its own complete packs. A statement aligned with the loop header runs after the loop has finished.</p><details class=\"ai-day\"><summary>What changes if the test uses count &gt; 8?</summary><p>The tray with exactly eight takes the waiting branch. Test just below, exactly at and just above a threshold to catch this mistake.</p></details></div>";
  const worked="<h1>Follow the total through three turns</h1><div class=\"read ai-form\"><p>Trace this Python 3 example with one row per team. Record the count, the branch and the total so far.</p>"+listing(example)+"<button id=\"py-loops-source\">Download Python example</button><p>Seven fails the comparison, so the first line is <code>wait 0</code>. Eight qualifies and adds one, printing <code>pack 1</code>. Seventeen adds two, printing <code>pack 3</code>. The unindented final statement prints <code>final 3</code> once.</p><p>The update <code>total += count // 8</code> adds the new pack count to the earlier total. If the total were reset to zero at the start of every turn, only the last tray’s contribution would survive.</p><details class=\"ai-day\"><summary>The trays total 32 badges. Why do we have only three packs?</summary><p>The first tray has seven loose and the last has one. Packing the combined count would transfer badges between teams. Separate ownership prevents the fourth pack.</p></details></div>";
  const fields=[["Tray A",7,0,40],["Tray B",8,0,40],["Tray C",17,0,40],["Predicted total packs","",0,15]];
  const practice="<h1>Same count, different teams</h1><div class=\"read\"><p>Start with 7, 8 and 17 badges in separate trays. Predict the number of complete packs across all teams. Compare with 8, 8 and 16. The overall badge count is unchanged. The two sets represent separate cases.</p><p>Then set every tray below eight. Verify that three decisions still run even when the total stays at zero.</p><p>This browser exercise models the example without running Python. Use the trace on paper or download each result before editing or leaving.</p>"+
    '<form class="ai-form" id="py-loops-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="loops'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<button>Check prediction</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="py-loops-result"></section></div>';
  const scenario="Three independent teams bring trays of 8, 3 and 16 badges. Start total at zero. For each count of at least eight, add count // 8 to total. Otherwise leave total unchanged. The pack size is eight. Use fictional counts only.";
  const questions=[
    ["Which condition includes exactly eight?",["count >= 8","count > 8","count == 9"],0,"The inclusive comparison is true when count equals the threshold."],
    ["What is the running total after the second tray?",["0","1","2"],1,"The first tray contributes one. Three badges take the waiting branch and preserve the total."],
    ["What is the final total?",["2","4","3"],2,"One plus zero plus two gives three complete packs."],
    ["If total resets to zero at the start of every turn, what survives?",["2","3","0"],0,"The final turn starts over and counts only the last sixteen badges."],
    ["Where should a single final print go?",["Inside the waiting branch","Inside the qualifying branch","After the loop at the loop header’s indentation"],2,"Dedenting to the header level puts the statement outside the loop."]
  ];
  const transfer="A policy change lets teams combine leftovers. For trays of 8, 3 and 16, would the two policies produce different totals? Design another three-tray input that distinguishes them. Explain what the running total represents after each turn.";
  const explanation="Both policies yield three packs for the original trays. Try 7, 1 and 8. Separate teams yield one pack while pooling yields two. After each turn the separate-team total equals the sum of full packs from all trays processed so far. The next update preserves that statement because it adds only the new tray’s complete packs.";
  const assessment='<h1>Audit the team count</h1><div class="read"><p>'+scenario+'</p>' + 
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="py-loops-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="loopsq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<h2>Apply the rule to a new case</h2><p>'+transfer+'</p><label>Include your reasoning for the new case in this unscored note. Trace each running total. Explain the threshold, state the ownership rule and cite the example or reading.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="py-loops-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}


  function after(i){
    const reading=sources.map(([topic,url])=>'<p><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">Python 3 · '+topic+' ↗</a></p>').join('');
    return '<div class="read">'+reading+(i>1?link(i-1,'Previous loops lesson'):'')+link(i===4?1:i+1,["Follow the running total","Try three trays","Take the loop assessment","Revisit the threshold"][i-1])+'</div>';
  }
  function show(box,title,lines,file,extra=''){
    const heading=document.createElement('h2');
    heading.tabIndex=-1;
    heading.textContent=title;
    box.replaceChildren(heading);
    for(const line of lines){
      const p=document.createElement('p');
      p.textContent=line;
      box.append(p);
    }
    if(file){
      const save=document.createElement('button');
      save.textContent='Download '+file;
      save.onclick=()=>{
        const record=['Hephzibah Behulah University · AI101-M2 · Independent '+file,title,...lines,extra,...sources.map(([label,url])=>label+' '+url)].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='AI101-M2-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }


  function mount(){
    const download=document.querySelector('#py-loops-source');
    if(download)download.onclick=()=>program(example);
    const lab=document.querySelector('#py-loops-lab'),test=document.querySelector('#py-loops-test');
    if(lab){
      const result=document.querySelector('#py-loops-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();
        const values=fields.map((_,i)=>lab.elements['loops'+i].valueAsNumber);
        const trays=values.slice(0,3),guess=values[3];
        let total=0;
        const rows=trays.map((count,i)=>{
          const ready=count>=8,add=ready?Math.floor(count/8):0;
          total+=add;
          return 'Tray '+(i+1)+' · '+count+' badges · '+(ready?'pack':'wait')+' · add '+add+' · running total '+total+'.';
        });
        show(result,'Final total '+total+' packs',[
          'Separate teams, pack size 8. You predicted '+guess+'.',
          ...rows,
          (guess===total?'Correct. ':'Trace each tray separately. ')+'Pooling would give '+Math.floor((trays[0]+trays[1]+trays[2])/8)+' packs. Each team keeps its own leftovers.'
        ],'practice');
      };
    }
    if(test){
      const feedback=document.querySelector('#py-loops-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['loopsq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push(transfer,'Compare your reasoning. '+explanation);
        lines.push('Only the five choices are scored. Check your note for the totals 1, 1, 3, an inclusive comparison, separate teams and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
