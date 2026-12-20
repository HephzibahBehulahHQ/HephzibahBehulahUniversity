window.PythonFunctions = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/AI101/AI101-M3-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Functions and tests</h2><p>Can a test catch one missing pack? Write down the expected count before comparing two Python functions.</p>"+link(1,'Start module 3')+link(4,'Check your functions reasoning')+'</section>';
  const sources=[["Defining functions","https://docs.python.org/3/tutorial/controlflow.html#defining-functions"],["Test cases and equality checks","https://docs.python.org/3/library/unittest.html"]];
  const example="def packs(count, size):\n    return count // size\n\ndef suspect(count, size):\n    if count <= size:\n        return 0\n    return count // size\n\nfor count, expected in [(7, 0), (8, 1), (9, 1), (16, 2)]:\n    actual = packs(count, 8)\n    other = suspect(count, 8)\n    print(count, actual == expected, other == expected)";
  function listing(code){
    const safe=code.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    return '<pre style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;padding:.8rem;border:1px solid currentColor;border-radius:.6rem"><code>'+safe+'</code></pre>';
  }
  function program(code){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([code+'\n'],{type:'text/plain;charset=utf-8'}));
    a.download='AI101-M3.py';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const intro="<h1>What should the function promise?</h1><div class=\"read\"><p>A school desk counts full badge packs for one team at a time. Put the calculation in a function so every team uses the same rule. Start with a contract. The count must be a nonnegative integer and the pack size a positive integer. The result is the number of complete packs.</p><p>The header <code>def packs(count, size):</code> names a function and its parameters. Its indented body runs when called. In <code>packs(17, 8)</code> the arguments give <code>count</code> the value 17 and <code>size</code> the value 8 for that call.</p><p>The statement <code>return count // size</code> sends an integer back to the caller. A separate <code>print</code> displays a value. If a function only prints and reaches its end, the caller gets <code>None</code>.</p><p>For a test, choose an input and expected result independently of the function. Compare the returned value with that expectation using <code>==</code>. A failed comparison tells you to check both the code and the expectation.</p><details class=\"ai-day\"><summary>Could a function that always returns zero pass a test?</summary><p>Yes. Seven badges at size eight should return zero. Include an exact pack and several packs too. One passing example cannot establish correctness for all counts.</p></details></div>";
  const worked="<h1>The one test that catches the bug</h1><div class=\"read ai-form\"><p>The first function implements the contract. The second is deliberately faulty. It rejects the first exact pack. This Python 3 file prints both comparisons so you can inspect the difference.</p>"+listing(example)+"<button id=\"py-functions-source\">Download Python example</button><p>Each pair in the list contains a count and its independently chosen expected answer. The loop gives those two values separate names. Each line prints the count, the first comparison and the second comparison.</p><p>At seven, both functions return zero. At eight the first returns one and the second returns zero. The line <code>8 True False</code> pinpoints the difference. At nine and sixteen both versions pass.</p><p>Repair the suspect function by removing the entire conditional and keeping the floor division. Keep the eight-badge case when testing future edits. These functions assume valid inputs. They do not check the contract themselves.</p><details class=\"ai-day\"><summary>Why not use packs(count, size) as the expected answer?</summary><p>Using the same implementation to produce the result and its expected value hides a shared mistake. Count the packs by hand first, then compare.</p></details></div>";
  const fields=[["Badge count",8,0,500],["Pack size",8,1,50],["Expected packs","",0,500]];
  const practice="<h1>Design a revealing test</h1><div class=\"read\"><p>Choose a count, pack size and independently predicted number of complete packs. Try 7, 8 and 9 with size eight. Then change size to five. Which input exposes the same bug now?</p><p>A mismatch with both functions may mean your expectation is wrong. Use the contract to decide. Check zero and a larger exact multiple before recording a conclusion.</p><p>This browser exercise models the example without running Python. Use the trace on paper or download each result before editing or leaving.</p>"+
    '<form class="ai-form" id="py-functions-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="functions'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<button>Check prediction</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="py-functions-result"></section></div>';
  const scenario="A team uses packs of five. The function packs returns count // size. The suspect version returns zero when count is less than or equal to size and uses the same floor division otherwise. Use fictional nonnegative integer counts.";
  const questions=[
    ["Which test distinguishes the functions?",["Four badges, expect zero","Six badges, expect one","Five badges, expect one"],2,"Only the first exact pack reaches the faulty equality case."],
    ["What does packs(14, 5) return?",["2","4","2.8"],0,"Two complete packs use ten badges. Four is the remainder."],
    ["What does a function return if it prints 2 and reaches the end without return?",["2","None","True"],1,"Printing displays a value. The caller receives None when execution falls off the end."],
    ["How should the expected count be chosen?",["Count complete groups independently","Copy the function output","Choose zero for every case"],0,"A separate calculation can catch mistakes the implementation would repeat."],
    ["The tests for counts 4 and 6 pass. What next?",["Declare all inputs correct","Add count 5 and a larger multiple","Discard the passing tests"],1,"Keep existing checks and add the exact threshold and another complete grouping."]
  ];
  const transfer="A new implementation returns count // size except that it returns one whenever count is at least size. Find a case where this passes the first exact-pack test but fails another test. Explain why the two tests are complementary.";
  const explanation="At size five, count five returns one in the new version and exposes the original equality bug. Count ten should return two, but the new version returns one. Keep both tests because the first targets the threshold and the second checks whether the result can grow beyond one.";
  const assessment='<h1>Review a new pack size</h1><div class="read"><p>'+scenario+'</p>' + 
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="py-functions-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="functionsq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<h2>Apply the rule to a new case</h2><p>'+transfer+'</p><label>Include your reasoning for the new case in this unscored note. Give one failing input, expected and actual counts, a repair and a remaining limitation. Cite the case or reading.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="py-functions-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}


  function after(i){
    const reading=sources.map(([topic,url])=>'<p><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">Python 3 · '+topic+' ↗</a></p>').join('');
    return '<div class="read">'+reading+(i>1?link(i-1,'Previous functions lesson'):'')+link(i===4?1:i+1,["Inspect the faulty function","Try a boundary test","Take the functions assessment","Revisit the contract"][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · AI101-M3 · Independent '+file,title,...lines,extra,...sources.map(([label,url])=>label+' '+url)].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='AI101-M3-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }


  function mount(){
    const download=document.querySelector('#py-functions-source');
    if(download)download.onclick=()=>program(example);
    const lab=document.querySelector('#py-functions-lab'),test=document.querySelector('#py-functions-test');
    if(lab){
      const result=document.querySelector('#py-functions-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();
        const values=fields.map((_,i)=>lab.elements['functions'+i].valueAsNumber);
        const [count,size,expected]=values;
        const actual=Math.floor(count/size),other=count<=size?0:actual;
        show(result,actual===other?'Functions agree':'Functions differ',[
          'Count '+count+' · Size '+size+' · Expected '+expected+'.',
          'packs returned '+actual+' · '+(actual===expected?'Pass':'Fail')+'.',
          'suspect returned '+other+' · '+(other===expected?'Pass':'Fail')+'.',
          (actual===expected?'Your expectation matches the contract. ':'Recheck your expected count by hand. ')+(actual===other?'This input cannot distinguish the versions. Try count equal to size.':'The suspect condition rejects the first exact pack.'),
          'Applies to one tray of nonnegative whole badges and a positive integer size. Passing a single test leaves other inputs unchecked.'
        ],'practice');
      };
    }
    if(test){
      const feedback=document.querySelector('#py-functions-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['functionsq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push(transfer,'Compare your reasoning. '+explanation);
        lines.push('Only the five choices are scored. Check your note for count five, expected one, actual zero, a repair, a limitation and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
