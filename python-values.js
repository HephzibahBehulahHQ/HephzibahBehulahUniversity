window.PythonValues = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/AI101/AI101-M1-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Values and expressions</h2><p>How many complete badge packs can the school desk hand out? Start with a count and turn it into a checkable Python result.</p>"+link(1,'Start module 1')+link(4,'Check your values reasoning')+'</section>';
  const sources=[["Numbers and text","https://docs.python.org/3/tutorial/introduction.html"]];
  const example="badges = 47 + 6\nsize = 8\npacks = badges // size\nloose = badges % size\nprint(packs, loose)\nprint(packs * size + loose)";
  function listing(code){
    const safe=code.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    return '<pre style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;padding:.8rem;border:1px solid currentColor;border-radius:.6rem"><code>'+safe+'</code></pre>';
  }
  function program(code){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([code+'\n'],{type:'text/plain;charset=utf-8'}));
    a.download='AI101-M1.py';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const intro="<h1>Is 8 a number or a label?</h1><div class=\"read\"><p>The school desk has 53 badges. Each team needs a pack of eight. Count complete packs and keep the loose badges separate. Use fictional counts throughout.</p><p>A value is a piece of data. A type determines which operations make sense. The integer <code>8</code> counts badges. The string <code>\"8\"</code> stores a character. A float such as <code>8.5</code> represents a number with a fractional part in this example.</p><p>An expression produces a value. Python evaluates the right side of <code>badges = 47 + 6</code> first and binds the result, 53, to the name <code>badges</code>. Later expressions can use that name.</p><p>Multiplication and division come before addition. Compare <code>2 + 3 * 8</code>, which gives 26, with <code>(2 + 3) * 8</code>, which gives 40. Parentheses make the intended grouping visible.</p><details class=\"ai-day\"><summary>What happens when you add two strings, \"4\" and \"7\"?</summary><p>The expression <code>\"4\" + \"7\"</code> joins text to give <code>\"47\"</code>. Integer addition <code>4 + 7</code> gives 11. Mixing a string and an integer with + raises TypeError.</p></details></div>";
  const worked="<h1>Why 6.625 packs will not do</h1><div class=\"read ai-form\"><p>Read the Python 3 example from top to bottom. Predict what each name holds before reading the output. The file uses only built-in operations.</p>"+listing(example)+"<button id=\"py-values-source\">Download Python example</button><p>Ordinary division <code>53 / 8</code> gives 6.625. For these nonnegative integers, floor division <code>//</code> counts complete packs. The remainder operator <code>%</code> counts badges left over.</p><p>The first line prints <code>6 5</code>. Six packs use 48 badges. The second prints <code>53</code> because 6 × 8 + 5 recovers the original count. Also check that zero ≤ loose &lt; size. A full pack cannot stay in the loose pile.</p><p>This model needs a positive integer pack size. Division or remainder by zero would raise ZeroDivisionError.</p><details class=\"ai-day\"><summary>Could five packs and thirteen loose badges pass the check?</summary><p>They total 53, but thirteen is at least eight. Make one more pack. The remainder bound catches an error that the total alone misses.</p></details></div>";
  const fields=[["Badge count",53,0,500],["Pack size",8,1,50],["Predicted full packs","",0,500]];
  const practice="<h1>Cross a pack boundary</h1><div class=\"read\"><p>Predict complete packs for 53 badges at eight per pack. Repeat with 55 and 56 badges. Which extra badge opens the next pack?</p><p>Trace the count, pack size, quotient and remainder. Check both the reconstructed total and the remainder bound.</p><p>This browser exercise models the example without running Python. Use the trace on paper or download each result before editing or leaving.</p>"+
    '<form class="ai-form" id="py-values-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="values'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<button>Check prediction</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="py-values-result"></section></div>';
  const scenario="The art club has 29 badges and adds another 5. Each pack holds 6. Use Python 3 and whole counts. Keep your note free of personal details.";
  const questions=[
    ["Which expression counts all badges?",["\"29\" + \"5\"","29 + 5","29 * 5"],1,"The integer sum is 34. Joining the two text values would give the string 295."],
    ["Which expression counts complete packs?",["29 + 5 // 6","(29 + 5) / 6","(29 + 5) // 6"],2,"Group the addition first, then use floor division. This gives five complete packs."],
    ["How many badges remain loose?",["4","5","6"],0,"34 % 6 equals 4 after packing 30 badges."],
    ["Which pair satisfies both checks?",["4 packs and 10 loose","6 packs and 2 loose","5 packs and 4 loose"],2,"Only 5 × 6 + 4 totals 34 with a remainder below six."],
    ["Why exclude a zero pack size?",["The result would become text","Integer division by zero raises an error","Zero means a single large pack"],1,"No quotient is defined for division by zero. Python raises ZeroDivisionError."]
  ];
  const transfer="A second program reports four packs and ten loose badges from 34 badges at size six. Reconstruct the total. Give a second check that rejects this output and justify why both checks together identify a unique answer.";
  const explanation="Both 4 × 6 + 10 and 5 × 6 + 4 give 34. Ten loose badges violate the remainder bound. With whole counts and a positive size, changing the pack count by even one forces the remainder to move by at least one full pack. Two remainders between zero and size minus one cannot differ by that much.";
  const assessment='<h1>Count the art club packs</h1><div class="read"><p>'+scenario+'</p>' + 
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="py-values-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="valuesq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<h2>Apply the rule to a new case</h2><p>'+transfer+'</p><label>Include your reasoning for the new case in this unscored note. Write the two count expressions, verify the total, state one input assumption and cite the example or reading.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="py-values-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}


  function after(i){
    const reading=sources.map(([topic,url])=>'<p><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">Python 3 · '+topic+' ↗</a></p>').join('');
    return '<div class="read">'+reading+(i>1?link(i-1,'Previous values lesson'):'')+link(i===4?1:i+1,["Trace the pack count","Try the packing desk","Take the values assessment","Revisit values and types"][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · AI101-M1 · Independent '+file,title,...lines,extra,...sources.map(([label,url])=>label+' '+url)].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='AI101-M1-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }


  function mount(){
    const download=document.querySelector('#py-values-source');
    if(download)download.onclick=()=>program(example);
    const lab=document.querySelector('#py-values-lab'),test=document.querySelector('#py-values-test');
    if(lab){
      const result=document.querySelector('#py-values-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();
        const values=fields.map((_,i)=>lab.elements['values'+i].valueAsNumber);
        const [badges,size,guess]=values,packs=Math.floor(badges/size),loose=badges%size;
        show(result,packs+' complete packs · '+loose+' loose',[
          'Badges '+badges+' · Pack size '+size+' · Predicted '+guess+'.',
          (guess===packs?'Correct. ':'Count only full packs. ')+badges+' // '+size+' = '+packs+' and '+badges+' % '+size+' = '+loose+'.',
          'Check · '+packs+' × '+size+' + '+loose+' = '+badges+'. The remainder is at least zero and smaller than '+size+'.',
          'Classroom model for nonnegative whole counts and a positive integer size.'
        ],'practice');
      };
    }
    if(test){
      const feedback=document.querySelector('#py-values-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['valuesq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push(transfer,'Compare your reasoning. '+explanation);
        lines.push('Only the five choices are scored. Check your note for five packs, four loose, a total of 34, a positive pack size and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
