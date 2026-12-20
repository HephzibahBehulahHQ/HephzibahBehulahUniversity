(() => {
  'use strict';
  // Repair desk export R1. The repeated event is a confirmed transmission retry.
  const raw=[[1,'A',0],[2,'A',4],[3,'B',6],[3,'B',6],[4,'B',10],[5,'C',40],[6,'A',null]];
  const desks={A:'East',B:'West'};
  const rows=raw.filter(([id],i)=>raw.findIndex(r=>r[0]===id)===i);
  const dataset='Repair desk R1 · Fictional Monday intake, 09:00 to 12:00. One ticket per request. Minutes from check-in to first response, followed until closing. Zero means immediate. NULL means the timing log is missing. Ticket 3 was retransmitted unchanged. Desk directory D1 lists A as East and B as West. C has no directory entry.';
  const modules=[
    {
      title:'Questions and data provenance',hook:'Seven lines, six requests. How many people waited?',
      notes:[
        ['Define the unit before counting','A ticket identifies one request. A visitor may open two tickets. Without a visitor identifier the export cannot count people, even if every ticket number is unique. Write down what creates a row, what identifies an event and what decision the measure will inform.'],
        ['Freeze the question','The desk manager wants to know what fraction of Monday morning requests received a first response within five minutes, including exactly five. Use intake time to define membership. Following each ticket to closing means a request opened at 11:59 can qualify even if the answer came after noon.'],
        ['Keep a provenance trail','Name the input, the activity that changed it, and the responsible role. Here the intake clerk exports R1, a data steward documents the retry, and an analyst builds one row per ticket. Preserve R1. Record your rule, row counts before and after, and unresolved fields. A new export needs its own version.']
      ],
      worked:'Two of the five observed times meet the target. Reporting 2/5 = 40% describes timed tickets. For all six tickets, the missing response might miss or meet the target. The lower bound is 2/6 and the upper bound is 3/6. A claim that more than half met the target fails even at the upper bound.',
      pitfall:'A colleague counts two quick rows out of seven. That denominator counts the retry twice and silently treats a missing time as a failure. Ask for the retry log and the definition of a missing time before defending the measure.',
      task:'Change the service target. Predict the number of qualifying tickets before running the count. Compare the observed fraction with the bounds for all six.',
      options:['Within 5 minutes','Within 6 minutes','Within 10 minutes'],
      reflect:'Write the manager a two-sentence finding. Name the intake window and the unit, give both bounds and identify the record that could narrow them.',
      sample:'At five minutes, between two and three of the six Monday morning tickets qualified. Recover the timing log for ticket 6 before stating a single percentage for the whole group.',
      quiz:[
        ['Which count describes requests?',['Seven export lines','Six distinct ticket IDs','Five observed times'],1,'The retry belongs to ticket 3. Missing timing does not remove ticket 6.'],
        ['How many individual visitors were served?',['Six','Five','The export cannot tell us'],2,'One person can open several requests. There is no visitor key.'],
        ['At a six-minute target, what is the upper bound?',['4 of 6','3 of 5','4 of 7'],0,'Tickets 1, 2 and 3 qualify. Ticket 6 could also qualify.'],
        ['A corrected time arrives. Which action preserves lineage?',['Replace R1 silently','Save a new version and document the correction','Delete all untimed tickets'],1,'Keep the input and correction history so another analyst can reproduce each release.']
      ],
      source:['W3C · PROV data model','https://www.w3.org/TR/prov-dm/']
    },
    {
      title:'Cleaning and missing values',hook:'What does a zero-minute wait mean?',
      notes:[
        ['Give every field a contract','A ticket ID must be present. The desk code is text. Time is a non-negative number of minutes or a missing value. The number zero is meaningful. Reject negative times for investigation rather than turning them into positive ones.'],
        ['Resolve repeats with evidence','The retry log confirms two identical copies of ticket 3. Retain one. If the second said 16 minutes instead of 6, the key would still match but the observations would conflict. Preserve both in a review table and request a correction. Blindly keeping the first row could conceal a real update.'],
        ['Keep missingness visible','COUNT(*) counts rows. COUNT(minutes) counts non-null times. AVG(minutes) uses the known times. A blank caused by a logging failure can be related to workload, so observed waits may systematically differ from the missing waits.']
      ],
      worked:'After removing the retry there are six tickets. Five times sum to 60 minutes. The observed mean is 60/5 = 12 minutes. Replacing the missing time by zero gives 60/6 = 10 minutes. That smaller figure depends on an unsupported assumption of immediate service.',
      pitfall:'Excluding the genuine zero also changes the result. The sum stays at 60 but the denominator drops to four, raising the observed mean to 15. Use IS NULL to find missing times in SQL. A test for minutes = 0 finds real zeros.',
      task:'Compare three processing choices. Predict whether the mean rises or falls. Reconcile the denominator with the source rows and choose a rule for a report on timed requests.',
      options:['One copy per ticket, omit NULL from the mean','One copy per ticket, assume NULL equals zero','Keep the duplicate, omit NULL from the mean'],
      reflect:'Write a cleaning log with the input version, changed ticket, row counts, missing count and the consequence of an alternative rule.',
      sample:'R1 contains seven rows. The confirmed retry on ticket 3 leaves six requests. One has missing timing. I report the five known times separately. Assuming an immediate response for the missing case would lower the mean by two minutes.',
      quiz:[
        ['Which test selects the missing duration?',['minutes = NULL','minutes = 0','minutes IS NULL'],2,'SQL equality with NULL does not evaluate to true. Use IS NULL.'],
        ['After deduplication, what do COUNT(*) and COUNT(minutes) return?',['6 and 5','5 and 6','7 and 6'],0,'All tickets count as rows. Only the five timed ones count as measured durations.'],
        ['A second copy has a different time. What next?',['Average the copies','Keep both for reconciliation','Always use the lower value'],1,'The data alone do not identify which value is authoritative.'],
        ['What is the mean if the retry is kept and NULL omitted?',['10','12','11'],2,'The extra six minutes give 66 over six timed rows, or 11 minutes.']
      ],
      source:['PostgreSQL · Aggregate functions','https://www.postgresql.org/docs/current/functions-aggregate.html']
    },
    {
      title:'SQL selection and joins',hook:'How did a database query lose the longest wait?',
      notes:[
        ['Read the result one clause at a time','FROM starts with cleaned tickets t. JOIN compares t.desk with d.code in the directory d. WHERE keeps rows for which its condition is true. SELECT chooses the output columns. ORDER BY t.id makes the sequence reproducible. Column prefixes identify which table supplied a field.'],
        ['Choose what to preserve','An INNER JOIN returns matching pairs. A LEFT JOIN also retains each ticket with no matching directory row, filling directory columns with NULL. A missing label for ticket 5 and a missing duration for ticket 6 describe two different gaps.'],
        ['Check the key contract','D1 has one row per code. If code A appeared twice, each of its three tickets would produce two matches. A left join would return nine rows. Check key uniqueness before joining and compare the resulting ticket IDs with the input.']
      ],
      worked:'A left join keeps tickets 1 through 6. Ticket 5 shows desk C, no label and a wait of 40 minutes. An inner join drops that ticket. The four remaining timed tickets sum to 20 minutes and average 5 minutes. The apparent improvement from 12 to 5 comes entirely from the change in coverage.',
      pitfall:'WHERE d.label IS NOT NULL removes unmatched rows even after a left join. To find the missing mapping, filter for d.code IS NULL instead. To find missing measurements, test t.minutes IS NULL.',
      task:'Choose a query. Write down the expected ticket IDs before running it. Compare each result with the original six tickets. Download the SQL to reproduce it in a fresh SQLite database or read it as text.',
      options:['Keep all tickets','Require a directory match','Keep only unmapped desks','Find missing times','Keep waits of at least ten minutes'],
      reflect:'Identify the join key, explain why a ticket disappears and give one check for accidental row multiplication. Save the query with your answer.',
      sample:'Joining on desk code drops ticket 5 under an inner join because C is absent from D1. I would compare row counts per ticket before and after the join and ask the directory owner to resolve C.',
      quiz:[
        ['Which query keeps unmatched tickets?',['LEFT JOIN from tickets with no filter','INNER JOIN','LEFT JOIN followed by WHERE d.label IS NOT NULL'],0,'The left side survives when the right side has no match unless a filter removes it.'],
        ['What is the result of filtering for a missing directory code after a left join?',['Ticket 6','Ticket 5','Tickets 5 and 6'],1,'C has no directory match. Ticket 6 uses A, which does match.'],
        ['Two directory rows now use A. How many rows does the left join return?',['Six','Eight','Nine'],2,'Three A tickets each gain one extra match, adding three to six.'],
        ['Which IDs satisfy t.minutes >= 10?',['4, 5 and 6','4 and 5','5 only'],1,'Ten is included. An unknown duration does not satisfy this comparison.']
      ],
      source:['PostgreSQL · Table expressions and joins','https://www.postgresql.org/docs/current/queries-table-expressions.html']
    },
    {
      title:'Descriptive statistics',hook:'Does a twelve-minute average describe a typical visit?',
      notes:[
        ['Use the distribution','Sort the five measured waits. The mean is total minutes divided by the number of measurements. The median is the middle ordered value, or the average of the middle two for an even count. The range is maximum minus minimum. It depends only on the two ends.'],
        ['Match the summary to a decision','A person seeking the middle observed wait might ask for the median. A manager reconstructing total waiting minutes needs the observed count and the mean. Overlapping waits mean that a sum of waiting times does not measure staff work hours. Show the largest waits as well.'],
        ['Stress-test the conclusion','A long wait can strongly influence the mean. Check whether it is a recording error, a genuine delay or a missing desk label. A label problem alone does not invalidate a duration. Keep the primary analysis intact and label any alternative scenario.']
      ],
      worked:'For 0, 4, 6, 10 and 40, the mean is 12, the median is 6 and the range is 40 minutes. Without the unmapped ticket the values are 0, 4, 6 and 10. The mean and median both become 5. This change describes a different set of tickets.',
      pitfall:'An analyst averaging the three desk means gives (2 + 8 + 40) / 3, about 16.67. That weights desks equally. Weight the means by the measured ticket counts 2, 2 and 1 to recover (4 + 16 + 40) / 5 = 12 minutes.',
      task:'Choose the observed data or a sensitivity scenario. Predict which summary changes most. State what evidence would justify using that scenario in a report.',
      options:['Every measured ticket','Mapped desks only','Suppose the missing time was 30 minutes','Suppose the missing time was zero'],
      reflect:'Assemble the four records and SQL file. Present the mean, median, spread and measured count. State one limitation, a decision and the next evidence you would collect.',
      sample:'Five of six requests had recorded waits. The middle wait was six minutes and the mean was twelve, with a range of forty. Keep desk C in the main estimate and investigate its missing label. Recover ticket 6 before generalising to the entire intake.',
      quiz:[
        ['What is the median of the five known times?',['12','6','10'],1,'After sorting five values the third value is 6.'],
        ['What are the mean and median if the missing duration was 30?',['15 and 8','12 and 6','15 and 10'],0,'The total is 90 for six tickets. The middle pair is 6 and 10.'],
        ['Which weighting gives the mean per measured ticket?',['Equal weight per desk','Number of all visitors','Measured ticket count per desk'],2,'Desk A and B have two measured tickets each while C has one.'],
        ['What can be concluded from this extract?',['Every Monday follows this pattern','The five measured waits total 60 minutes','Staff worked exactly one hour'],1,'The extract covers one intake window. Waiting intervals can overlap.']
      ],
      source:['NIST · Measures of location','https://www.itl.nist.gov/div898/handbook/eda/section3/eda351.htm']
    }
  ];
  function query(i){
    const where=['','',' WHERE d.code IS NULL',' WHERE t.minutes IS NULL',' WHERE t.minutes >= 10'][i];
    return "WITH tickets(id,desk,minutes) AS (VALUES\n  "+
      rows.map(([id,key,m])=>"("+id+", '"+key+"', "+(m??'NULL')+")").join(',\n  ')+
      "),\ndirectory(code,label) AS (VALUES ('A','East'),('B','West'))\n"+
      "SELECT t.id, t.desk, t.minutes, d.label\nFROM tickets AS t\n"+
      (i===1?'INNER':'LEFT')+" JOIN directory AS d ON t.desk = d.code\n"+where.trim()+
      "\nORDER BY t.id;";
  }
  function calculate(n,i){
    if(n===1){
      const target=[5,6,10][i];
      const measured=rows.filter(r=>r[2]!==null),pass=measured.filter(r=>r[2]<=target);
      return 'Qualifying IDs · '+pass.map(r=>r[0]).join(', ')+'. Observed '+pass.length+'/5. All six tickets · '+pass.length+'/6 to '+(pass.length+1)+'/6. The unknown time can add at most one qualifying ticket.';
    }
    if(n===2){
      const data=i===2?raw:rows;
      const times=data.map(r=>r[2]).filter(x=>i===1||x!==null).map(Number);
      const total=times.reduce((a,b)=>a+b,0);
      return data.length+' rows · '+times.join(' + ')+' = '+total+' minutes. Mean '+total+' / '+times.length+' = '+total/times.length+' minutes. '+['The five measured times remain.','The second zero is assumed.','The retry now counts twice.'][i];
    }
    if(n===3){
      const selected=rows.filter(([,key,m])=>[true,!!desks[key],!desks[key],m===null,m!==null&&m>=10][i]);
      return selected.length+(selected.length===1?' row':' rows')+' · ID | Desk | Minutes | Label\n'+selected.map(([id,key,m])=>[id,key,m??'NULL',desks[key]??'NULL'].join(' | ')).join('\n');
    }
    const values=rows.filter(r=>i!==1||desks[r[1]]).map(r=>r[2]).filter(x=>x!==null);
    if(i>1)values.push(i===2?30:0);
    values.sort((a,b)=>a-b);
    const count=values.length,k=Math.floor(count/2),median=count%2?values[k]:(values[k-1]+values[k])/2;
    return 'Ordered minutes · '+values.join(', ')+'. Count '+count+'. Mean '+values.reduce((a,b)=>a+b,0)/count+'. Median '+median+'. Range '+(values[count-1]-values[0])+'. '+(i===0?'One time is unknown.':i===1?'Excludes the longest measured wait.':'Sensitivity scenario only. The sixth time is assumed.');
  }
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function save(name,text){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function makeUnit(m,index){
    const n=index+1,id='AI102-M'+n;
    const link=(i,text)=>'<a class="ee-link" href="#/lesson/AI102/'+id+'-L'+i+'">'+text+' →</a>';
    const start='<section class="read"><h2>'+m.title+'</h2><p>'+m.hook+'</p>'+link(1,'Start module '+n)+'</section>';
    const source='<p><a class="ee-link" href="'+m.source[1]+'" rel="noopener noreferrer" target="_blank">'+m.source[0]+' ↗</a></p>';
    const data='<details class="ai-day" open><summary>Inspect the source export</summary><p>'+dataset+'</p>'+
      '<table style="width:100%;text-align:left"><caption>R1 · Raw rows</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Desk</th><th scope="col">Minutes</th></tr></thead><tbody>'+
      raw.map(([a,b,c])=>'<tr><th scope="row">'+a+'</th><td>'+b+'</td><td>'+(c??'NULL')+'</td></tr>').join('')+'</tbody></table></details>';
    const textArea='<label for="ai102-note">'+m.reflect+'</label><textarea rows="5" id="ai102-note" maxlength="1600"></textarea>';
    function layout(i){
      const intro='<h1>'+[null,m.hook,'Audit the calculation','Test a prediction','Module assessment · '+m.title][i]+'</h1><div class="read">';
      const note='<p>Use fictional data only. Responses stay on this page. Download your work before leaving. This self-check carries no credit.</p>';
      if(i===1)return intro+m.notes.map(([a,b])=>'<h2>'+a+'</h2><p>'+b+'</p>').join('')+data+source+'</div>';
      if(i===2)return intro+data+'<h2>Work from the records</h2><p>'+m.worked+'</p><h2>Challenge the conclusion</h2><p>'+m.pitfall+'</p>'+source+'</div>';
      if(i===3)return intro+data+'<p>'+m.task+'</p>'+note+'<form class="ai-form" id="ai102-lab">'+
        '<label>Analysis<select style="width:100%;max-width:100%" id="ai102-choice">'+m.options.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label><p id="ai102-selected" role="status"></p>'+
        '<label>My prediction<input id="ai102-prediction" required maxlength="200"></label><button>Run comparison</button>'+
        '<div id="ai102-work" hidden><p role="status" style="white-space:pre-line"></p>'+
        (n===3?'<pre style="white-space:pre-wrap;overflow-wrap:anywhere"></pre><button type="button" id="ai102-sql">Download SQL</button>':'')+
        textArea+'<button type="button" id="ai102-save">Download investigation</button></div></form>'+source+'</div>';
      return intro+note+'<form class="ai-form" id="ai102-test">'+m.quiz.map(([q,options],j)=>'<fieldset><legend>'+q+'</legend>'+
        options.map((o,k)=>'<label><input type="radio" name="ai102-q'+j+'" value="'+k+'" required> '+esc(o)+'</label>').join('')+'</fieldset>').join('')+
        '<p>The written response is ungraded. Compare it with one worked response after checking.</p>'+textArea+
        '<button>Check answers</button><section aria-live="polite" id="ai102-feedback"></section></form>'+source+'</div>';
    }
    function after(i){
      return '<div class="ee-actions">'+(i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,['','Work the case','Try the investigation','Take the assessment','Revisit the notes'][i])+'</div>';
    }
    function mount(){
      const el=x=>document.getElementById('ai102-'+x),lab=el('lab'),test=el('test');
      const record=(suffix,lines)=>save(id+'-'+suffix+'.txt',[id+' · '+m.title,'Independent study · No credit',dataset,...raw.map(r=>r.map(x=>x??'NULL').join(' | ')),...lines,m.reflect,el('note').value,m.source.join(' · ')].join('\n'));
      if(lab){
        const choice=el('choice'),prediction=el('prediction'),work=el('work');
        function reset(){work.hidden=true;prediction.setCustomValidity('')}
        const describe=()=>{el('selected').textContent=m.options[Number(choice.value)]};
        describe();
        choice.onchange=()=>{reset();describe();prediction.value='';prediction.focus()};
        prediction.oninput=reset;
        lab.onsubmit=e=>{
          e.preventDefault();
          if(!prediction.value.trim()){prediction.setCustomValidity('Add your prediction.');prediction.reportValidity();return}
          const i=Number(choice.value),result=calculate(n,i);
          work.hidden=false;work.querySelector('p').textContent=result;
          work.querySelector('p').tabIndex=-1;work.querySelector('p').focus();
          if(n===3){
            work.querySelector('pre').textContent=query(i);
            el('sql').onclick=()=>save(id+'-query-'+(i+1)+'.sql',query(i));
          }
          el('save').onclick=()=>record('investigation',[m.options[i],prediction.value,result,n===3?query(i):'']);
        };
      }
      if(!test)return;
      const out=el('feedback');
      test.oninput=()=>out.replaceChildren();
      test.onsubmit=e=>{
        e.preventDefault();
        let correct=0;
        const feedback=m.quiz.map(([q,opts,key,why],i)=>{
          const picked=Number(test.elements['ai102-q'+i].value);
          if(picked===key)correct++;
          return q+' Your answer — '+opts[picked]+'. '+(picked===key?'Correct. ':'Review — '+opts[key]+'. ')+why;
        });
        const score=correct+'/'+m.quiz.length+' · Self-check';
        out.innerHTML='<h2 tabindex="-1">'+score+'</h2>'+feedback.map(x=>'<p>'+esc(x)+'</p>').join('')+
          '<h3>One possible response</h3><p>'+m.sample+'</p><button type="button" id="ai102-record">Download my record</button> <button type="button" id="ai102-retry">Try again</button>';
        el('record').onclick=()=>record('assessment',[score,...feedback,'Worked response',m.sample]);
        el('retry').onclick=()=>{test.querySelectorAll('input').forEach(x=>x.checked=false);out.replaceChildren();test.querySelector('input').focus()};
        out.querySelector('h2').focus();
      };
    }
    return {start,layout,after,mount};
  }
  modules.forEach((m,i)=>window['AI102M'+(i+1)]=makeUnit(m,i));
})();
