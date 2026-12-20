window.PythonFiles = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/AI101/AI101-M4-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Files and error handling</h2><p>A badge file includes a word where a count belongs. Recover the valid rows and make every rejected line visible.</p>"+link(1,'Start module 4')+link(4,'Check your files reasoning')+'</section>';
  const sources=[["Reading and writing files","https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"],["Handling exceptions","https://docs.python.org/3/tutorial/errors.html#handling-exceptions"],["Temporary files","https://docs.python.org/3/library/tempfile.html"]];
  const example="from tempfile import TemporaryFile\n\ndef tally(rows):\n    total = 0\n    rejected = []\n    for line, text in enumerate(rows, start=1):\n        try:\n            count = int(text.strip())\n        except ValueError:\n            rejected.append(line)\n            continue\n        if count < 0:\n            rejected.append(line)\n            continue\n        total += count // 8\n    return total, rejected\n\ncases = [\n    (\"8\\noops\\n-3\\n17\\n\", (3, [2, 3])),\n    (\"8\\n16\\n0\\n17\\n\", (5, [])),\n    (\"\\n4\\n8.5\\n7\\n\", (0, [1, 3])),\n    (\"\", (0, [])),\n]\nfor data, expected in cases:\n    with TemporaryFile(mode=\"w+t\", encoding=\"utf-8\") as rows:\n        rows.write(data)\n        rows.seek(0)\n        actual = tally(rows)\n    if actual != expected:\n        raise AssertionError((expected, actual))\n    print(actual)";
  function listing(code){
    const safe=code.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    return '<pre style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55;padding:.8rem;border:1px solid currentColor;border-radius:.6rem"><code>'+safe+'</code></pre>';
  }
  function program(code){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([code+'\n'],{type:'text/plain;charset=utf-8'}));
    a.download='AI101-M4.py';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const intro="<h1>What should happen to a bad row?</h1><div class=\"read\"><p>Each fictional text line contains one team’s badge count. The desk packs groups of eight within each team. A valid count is an integer accepted by Python’s <code>int</code> conversion and at least zero. Keep a list of rejected line numbers for review.</p><p>A text file supplies strings. The statement <code>with open(\"counts.txt\", \"r\", encoding=\"utf-8\") as rows:</code> opens an existing file for reading and closes it when the block ends. The worked example creates a temporary file instead, so no personal file is needed.</p><p>Loop over <code>enumerate(rows, start=1)</code> to obtain the line number and its text. Remove surrounding whitespace with <code>strip()</code>. Converting a blank or <code>\"oops\"</code> with <code>int</code> raises <code>ValueError</code>. Catch that exception around the conversion. Record the line number and use <code>continue</code> to advance to the next row.</p><p>A minus sign is different. <code>int(\"-3\")</code> succeeds, but a negative badge count fails the classroom rule. Check the range separately. A valid zero contributes no packs and stays out of the rejection list.</p><details class=\"ai-day\"><summary>Does a missing input file count as one bad row?</summary><p>No. Opening a missing file for reading can raise FileNotFoundError before the first row is available. Report that input failure separately. A valid empty file, by contrast, opens and contains zero rows.</p></details></div>";
  const worked="<h1>Recover the fourth line</h1><div class=\"read ai-form\"><p>Trace four rows containing 8, oops, -3 and 17. The optional Python 3 file writes only invented text to temporary storage. It closes the file automatically after each case. The tests compare the pack total and rejected lines.</p>"+listing(example)+"<button id=\"py-files-source\">Download Python example</button><p>In each string, <code>\\n</code> marks a line break. Mode <code>w+t</code> permits writing and reading text. After writing, <code>seek(0)</code> moves back to the start. Without it, the reader starts at the end and finds no rows.</p><p>The first line contributes one pack. Line two fails conversion. Line three converts but fails the range check. Line four contributes two packs. The first result is <code>(3, [2, 3])</code>. The list contains line numbers, not rejected values.</p><p>The remaining outputs are <code>(5, [])</code>, <code>(0, [1, 3])</code> and <code>(0, [])</code>. An unexpected result raises AssertionError. A file access problem remains visible because the conversion handler only catches ValueError in its small block.</p><details class=\"ai-day\"><summary>Why test a blank line separately from an empty file?</summary><p>An empty file yields no iterations. A file containing one line break yields one blank row. It fails conversion and should be counted as rejected line 1.</p></details></div>";
  const fields=[["Case number",1,1,4],["Predicted full packs","",0,10],["Predicted rejected rows","",0,4]];
  const practice="<h1>Compare four input files</h1><div class=\"read\"><p>Select a case number and predict both total complete packs and number of rejected lines. One team owns each row. Each pack holds eight badges.</p><p><strong>1.</strong> Four rows · 8, oops, -3, 17.<br><strong>2.</strong> Four rows · 8, 16, 0, 17.<br><strong>3.</strong> Four rows · blank, 4, 8.5, 7.<br><strong>4.</strong> Empty file with no rows.</p><p>Compare cases 3 and 4. Both produce the same number of packs. Which one requires a data correction? Try writing a fifth expected result for a single valid zero on paper.</p><p>This browser exercise models the example without running Python. Use the trace on paper or download each result before editing or leaving.</p>"+
    '<form class="ai-form" id="py-files-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="files'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<button>Check prediction</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="py-files-result"></section></div>';
  const scenario="A fictional text file contains five lines in order. The entries are 16, a blank line, -1, 8 and 0. Require nonnegative integers. Each team packs groups of eight separately. Skip rejected rows and record their one-based line numbers.";
  const questions=[
    ["Which entry raises ValueError when converted with int after stripping whitespace?",["The blank line","The negative integer","The zero"],0,"The blank line becomes an empty string. Both -1 and 0 are valid integer text."],
    ["Which lines belong in the rejection list?",["1 and 2","2 and 3","2 and 5"],1,"Line two fails conversion. Line three converts to a negative number. Zero is allowed."],
    ["How many complete packs remain?",["2","4","3"],2,"Sixteen contributes two, eight contributes one and zero contributes none."],
    ["Why move the temporary file cursor back to zero?",["To clear all the rows","To return to the first character before reading","To remove negative values"],1,"Writing advances the file position. Seeking back allows the next read to start at the beginning."],
    ["What does a valid empty file produce?",["One rejected blank row","A missing-file exception","Zero packs and no rejected lines"],2,"A successful open with no rows gives an empty iteration. No conversion was attempted."]
  ];
  const transfer="A second program silently skips malformed rows. Design two different files with the same pack total that expose why checking only that total is insufficient. Give the expected rejected line numbers for each.";
  const explanation="Compare a file with one line containing 8 to a file with a blank first line followed by 8. Both yield one pack. The first rejects nothing and the second must flag line 1. A total-only test would pass even if the second program discarded the evidence needed to correct the input.";
  const assessment='<h1>Review a new file</h1><div class="read"><p>'+scenario+'</p>' + 
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="py-files-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="filesq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<h2>Apply the rule to a new case</h2><p>'+transfer+'</p><label>Include your reasoning for the new case in this unscored note. Trace the accepted counts and rejected line numbers. Explain one limit of the input checks and cite the example or reading.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="py-files-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}


  function after(i){
    const reading=sources.map(([topic,url])=>'<p><a class="ee-link" href="'+url+'" target="_blank" rel="noopener noreferrer">Python 3 · '+topic+' ↗</a></p>').join('');
    return '<div class="read">'+reading+(i>1?link(i-1,'Previous files lesson'):'')+link(i===4?1:i+1,["Trace the temporary file","Compare four files","Take the files assessment","Revisit row checks"][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · AI101-M4 · Independent '+file,title,...lines,extra,...sources.map(([label,url])=>label+' '+url)].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='AI101-M4-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }


  function mount(){
    const download=document.querySelector('#py-files-source');
    if(download)download.onclick=()=>program(example);
    const lab=document.querySelector('#py-files-lab'),test=document.querySelector('#py-files-test');
    if(lab){
      const result=document.querySelector('#py-files-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();
        const values=fields.map((_,i)=>lab.elements['files'+i].valueAsNumber);
        const [id,packs,bad]=values;
        const cases=[['8','oops','-3','17'],['8','16','0','17'],['','4','8.5','7'],[]];
        const rows=cases[id-1],rejected=[];
        let total=0;
        const log=rows.map((text,i)=>{
          const label='Line '+(i+1)+' · '+(text||'blank')+' · ';
          // Only the four supplied fixtures are modelled here.
          if(text===''||!Number.isInteger(Number(text))){
            rejected.push(i+1);
            return label+'conversion failed';
          }
          if(Number(text)<0){
            rejected.push(i+1);
            return label+'negative count';
          }
          const add=Math.floor(Number(text)/8);
          total+=add;
          return label+'accepted · add '+add+' packs';
        });
        show(result,'Case '+id+' · '+total+' packs · '+rejected.length+' rejected',[
          'Predicted '+packs+' packs and '+bad+' rejected rows. Pack size 8.',
          ...(rows.length?log:['Empty file · no rows read.']),
          'Rejected lines · '+(rejected.join(', ')||'none')+'.',
          (packs===total&&bad===rejected.length?'Correct. ':'Review both counts. ')+'Conversion and range checks are separate. A zero total alone cannot identify an empty file.'
        ],'practice');
      };
    }
    if(test){
      const feedback=document.querySelector('#py-files-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['filesq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push(transfer,'Compare your reasoning. '+explanation);
        lines.push('Only the five choices are scored. Check your note for three packs, rejected lines 2 and 3, a limitation and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
