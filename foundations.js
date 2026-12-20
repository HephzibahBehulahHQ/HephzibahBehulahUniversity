(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const steps = ['Explanation','Worked case','Guided lab','Evidence'];
  const format = 'hbu.ee101.experiment/1';
  const url = (m,n) => '#/lesson/EE101/EE101-M'+m+'-L'+n;
  const number = x => Number(x.toPrecision(6)).toString();
  const resultText = (m,value) => m===4 ? String(value) : number(value);
  function meterBounds(reading){
    // One 0.01 V display count is 1,000 units of 0.00001 V.
    // In these units 0.5% contributes exactly 5 per count, plus 2,000 for two counts.
    const counts=Math.round(reading*100);
    const center=counts*1000,limit=counts*5+2000;
    return {margin:limit/100000,lo:(center-limit)/100000,hi:(center+limit)/100000};
  }
  const units = ['Current in mA','Total current in mA','Lower bound in V'];
  const content = {
    1:{
      titles:['Which quantity changes?','The missing factor of 1,000','Build a virtual test loop','Explain two readings'],
      opening:'A 6 V source drives a single resistor. Replace the resistor with one twice as large. What happens to the voltage across it? What happens to the current?',
      concept:'Voltage measures energy per unit charge between two points. Current measures the rate at which charge passes a point. Resistance relates the two in an ohmic component. The ideal source keeps the same voltage across the resistor. Doubling the resistance halves the current.',
      rule:'I (mA) = V (V) ÷ R (kΩ)',
      boundary:'Use only the on-screen model. Its source holds a fixed voltage, its wires have zero resistance and its resistor stays at a constant temperature. These assumptions cannot tell you whether physical equipment is safe.',
      caseTitle:'A 6 V source and a 2 kΩ resistor',
      work:['Convert kilohms to ohms. 2 kΩ equals 2,000 Ω.','Divide 6 V by 2,000 Ω to get 0.003 A. Multiply by 1,000 to convert to 3 mA.','Check by multiplication. 0.003 A × 2,000 Ω gives the original 6 V.','Change the resistance to 4 kΩ. The source still supplies 6 V and the loop draws 1.5 mA.'],
      mistake:'Writing 3 A instead of 3 mA makes the current a thousand times too large. A 3 A current through 2,000 Ω would require 6,000 V in this model.',
      prompt:'Keep the source at 6 V. Test 2 kΩ, then 4 kΩ. Predict each current before calculating.',
      fields:[['Source (V)',6,0,24],['Resistance (kΩ)',2,0.1,100]],
      prediction:units[0], unit:'mA',
      solve:([v,r])=>({value:v/r,detail:'Resistance '+number(r*1000)+' Ω · Current '+number(v/(r*1000))+' A · Power '+number(v*v/r)+' mW'}),
      quiz:['At 9 V and 3 kΩ, which reading is consistent with the model?',['3 A','3 mA','27 mA'],1,'9 V ÷ 3,000 Ω = 0.003 A. Multiplying by 1,000 converts amperes to milliamperes.'],
      report:'Use two trials to explain which quantity stayed constant. Include a unit conversion and identify one limitation of the virtual source.',
      source:['OpenStax · Ohm’s law','https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law']
    },
    3:{
      titles:['One path or two?','Two ways to connect the same pair','Switch the network','Defend your circuit choice'],
      opening:'Two identical boxes each contain a 1 kΩ and a 2 kΩ resistor. Both connect to 6 V. One draws 2 mA and the other draws 9 mA. How can both readings be right?',
      concept:'In series there is a single path. Both resistors carry the same current and their voltage drops add to the source voltage. In parallel both branches span the same two nodes. They have the same voltage and their currents add at the junction.',
      rule:'Series R = R₁ + R₂  ·  Parallel R = R₁R₂ ÷ (R₁ + R₂)',
      boundary:'A parallel equivalent resistance must be smaller than either positive branch resistance. A series equivalent must be larger than either resistor. Use those limits to catch mistakes before rounding.',
      caseTitle:'The same source, two different currents',
      work:['Series gives 1 + 2 = 3 kΩ. Dividing 6 V by 3 kΩ gives 2 mA.','At 2 mA the drops are 2 V across 1 kΩ and 4 V across 2 kΩ. Their sum is 6 V.','In parallel, 6 V spans each resistor. The branch currents are 6 mA and 3 mA. Together they draw 9 mA.','The parallel equivalent is 2/3 kΩ. Using 6 V ÷ (2/3 kΩ) also gives 9 mA.'],
      mistake:'Splitting the current equally works only for equal branch resistances. The 1 kΩ branch takes twice the current of the 2 kΩ branch.',
      prompt:'Hold 6 V, 1 kΩ and 2 kΩ fixed. Record a series trial, then a parallel trial. Compare total current and check the branch readings.',
      fields:[['Source (V)',6,0,24],['R₁ (kΩ)',1,0.1,100],['R₂ (kΩ)',2,0.1,100],['Connection',0,0,1]],
      prediction:units[1],unit:'mA',
      solve:([v,a,b,p])=>{
        const r=p?a*b/(a+b):a+b;
        const i=v/r;
        return {value:i,detail:'Equivalent '+number(r)+' kΩ · '+(p?'Branch currents '+number(v/a)+' mA and '+number(v/b)+' mA':'Voltage drops '+number(i*a)+' V and '+number(i*b)+' V')};
      },
      quiz:['Two 4 kΩ resistors in parallel connect across 8 V. What is the total current?',['1 mA','2 mA','4 mA'],2,'Each branch draws 8 V ÷ 4 kΩ = 2 mA. The total is 4 mA. The equivalent resistance is 2 kΩ.'],
      report:'Compare the two connections with identical inputs. Show one current or voltage sum and explain why the equivalent resistance changes.',
      source:['OpenStax · Resistors in series and parallel','https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel']
    },
    4:{
      titles:['How precise is the display?','Read a meter specification','Test a measurement interval','Write a measurement report'],
      opening:'A virtual meter displays 3.32 V. The ideal divider predicts 3.333… V. Do those numbers disagree once the meter’s stated error limit is included?',
      concept:'Resolution is the size of one display step. In this example one count is 0.01 V. A fictional meter specifies a maximum error of ±(0.5% of the displayed reading + 2 counts). Both contributions matter. Repeating a reading may reveal scatter, but a repeated result can still have systematic error.',
      rule:'Limit = 0.005 × reading + 2 × 0.01 V',
      boundary:'This exercise uses a symmetric manufacturer-style error bound. It is not a statistical confidence interval or a combined uncertainty budget. We treat the reference as exact for this comparison and include no extra rounding term.',
      caseTitle:'Does 3.32 V agree with the divider?',
      work:['Use the displayed value for the percentage term. 0.005 × 3.32 V gives 0.0166 V.','Two counts add 0.02 V. The total limit is 0.0366 V.','Keep full precision while comparing. Subtract and add 0.0366 V to obtain 3.2834 V to 3.3566 V.','The exact reference 10/3 V falls inside this interval. A reading of 3.20 V gives an upper bound of 3.236 V, which excludes that reference.'],
      mistake:'Two counts means two display increments, not two percent. Agreement within a bound cannot prove the circuit or meter is correct.',
      prompt:'Use the 10/3 V divider reference. Enter 3.32 V, then 3.20 V. Predict the lower bound for each reading. Compare before rounding.',
      fields:[['Meter reading (V)',3.32,0,24]],
      prediction:units[2],unit:'V',
      solve:([v])=>{
        const {margin,lo,hi}=meterBounds(v);
        return {value:lo,detail:'Limit ±'+margin+' V · Upper bound '+hi+' V · Reference 10/3 V '+(lo<=10/3 && hi>=10/3?'inside':'outside')+' the interval'};
      },
      quiz:['At 2.00 V, what is the error limit under this specification?',['±0.03 V','±0.01 V','±0.02 V'],0,'0.5% of 2.00 V is 0.01 V. Two counts add 0.02 V, giving a total bound of ±0.03 V.'],
      report:'State the specification, calculate both intervals and compare them with 10/3 V. Explain why one consistent reading cannot establish accuracy.',
      source:['NIST · Evaluating uncertainty from available information','https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-4-type-b-evaluation-standard-uncertainty']
    }
  };
  const records = {};
  const empty = () => ({trials:[], note:''});
  const valid = (m,v) => Array.isArray(v) && v.length===content[m].fields.length &&
    content[m].fields.every(([,initial,min,max],i)=>Number.isFinite(v[i])&&v[i]>=min&&v[i]<=max) &&
    (m!==3||Number.isInteger(v[3])) && (m!==4||Math.abs(v[0]*100-Math.round(v[0]*100))<1e-8);
  const same = (values,expected) => values.length===expected.length && expected.every((n,i)=>values[i]===n);
  function diagram(m,v){
    const [source,a,b,p]=v;
    let art='';
    if(m===4){
      const {margin,lo,hi}=meterBounds(source);
      const x=180+Math.max(-144,Math.min(144,(10/3-source)*100/margin));
      art=`<path d="M25 92H335" stroke="currentColor"/><path d="M80 91H280" stroke="var(--cyan)" stroke-width="12"/>
      <path d="M${x} 60v54" stroke="var(--gold)" stroke-width="4"/>
      <text x="180" y="29">Meter ${source.toFixed(2)} V</text>
      <text x="180" y="53" fill="var(--gold)">Reference 10/3 V ${Math.abs(10/3-source)>1.44*margin?'(off scale)':''}</text>
      <text x="80" y="139">${lo} V</text><text x="280" y="139">${hi} V</text>`;
    }else{
      const resistor=(x,r)=>`<path d="M${x} 22v31m0 54v31" stroke="currentColor"/><rect x="${x-12}" y="53" width="24" height="54" rx="4" fill="var(--cyan)"/><text x="${x+48}" y="84">${r} kΩ</text>`;
      art=`<path d="M46 63V22H${p?269:203}M46 97v41H${p?269:203}M26 63H66M34 97H58" stroke="currentColor" fill="none" stroke-width="2"/>
      <text x="46" y="85">${source} V</text><text x="12" y="64">+</text>`+
      (m===1?resistor(203,a):p?resistor(150,a)+resistor(269,b):
      `<path d="M203 22v116" stroke="currentColor"/>`+[a,b].map((r,i)=>`<rect x="191" y="${32+i*55}" width="24" height="41" rx="4" fill="var(--cyan)"/><text x="257" y="${58+i*55}">${r} kΩ</text>`).join(''));
    }
    return `<svg viewBox="0 0 360 160" aria-hidden="true" style="display:block;width:100%;max-width:520px;margin:auto;font:13px system-ui;fill:currentColor;text-anchor:middle">${art}</svg>`;
  }
  function workspace(m,u){
    return `<section class="ee-panel"><h2>Record your trials</h2><p>${u.prompt}</p>
      <form id="exp-form"><div class="ee-inputs">${u.fields.map(([label,value,min,max],i)=>
        `<label>${label}${i===3?'<select id="exp-3"><option value="0">Series</option><option value="1">Parallel</option></select>':
          `<input id="exp-${i}" type="number" step="${m===4?'0.01':'any'}" required min="${min}" max="${max}" value="${value}">`}</label>`).join('')}</div>
      <small>${m===4?'Use 0.01 V display increments from 0 to 24 V.':'Source 0–24 V · Each resistor 0.1–100 kΩ · Simulation only'}</small>
      <div id="exp-diagram"></div>
      <label>Your prediction · ${u.prediction}<input id="guess" type="number" step="any" required></label>
      <button class="ee-primary">Calculate</button></form>
      <output id="exp-result" aria-live="polite"></output><button id="exp-add" disabled>Add trial to record</button>
    </section>`;
  }
  function layout(m,n){
    const u=content[m];
    const page=[
      ()=>`<p>${u.opening}</p><p>${u.concept}</p><div class="ee-formula">${u.rule}</div>${diagram(m,u.fields.map(x=>x[1]))}<p>${u.boundary}</p>`,
      ()=>`<h2>${u.caseTitle}</h2><ol>${u.work.map(s=>'<li>'+s+'</li>').join('')}</ol><h3>Check your reasoning</h3><p>${u.mistake}</p>`,
      ()=>workspace(m,u),
      ()=>`<fieldset class="ee-panel quiz"><legend>Check your reasoning</legend><p>${u.quiz[0]}</p>${u.quiz[1].map((a,i)=>`<label><input name="check" type="radio" value="${i}"> ${a}</label>`).join('')}
      <button id="exp-check">Check answer</button><p role="status" id="exp-feedback"></p></fieldset>`
    ][n-1]();
    const record=`<section class="ee-panel"><h2>Module ${m} record</h2><div id="exp-trials"></div>
      <label>${u.report}<textarea rows="4" maxlength="1600" id="exp-note"></textarea></label>
      <p>Your record stays in this tab until you refresh or close it. Download a file to keep it. Leave out personal details.</p>
      <div class="ee-actions"><button id="exp-save">Download file</button><label class="ee-import">Open file<input id="exp-file" type="file" accept=".json,application/json"></label><button id="exp-clear">Clear record</button></div>
      <p id="exp-status" role="status"></p></section>`;
    const next=n<4?url(m,n+1):'#/assessment/EE101/EE101-M'+m;
    return `<div class="pilot"><div class="ee-tabs">${steps.map((s,i)=>`<a href="${url(m,i+1)}" ${n===i+1?'aria-current="step"':''}>0${i+1} · ${s}</a>`).join('')}</div>
    <div class="eyebrow">EE101 / MODULE 0${m}</div><h1>${u.titles[n-1]}</h1>
    ${([1,3,4].includes(m)&&n===1||m===4&&n===2)?filmLesson(window.stories.find(e=>e.id==='EE101-M'+m+'-L'+n)).replace('<h1>','<h2>').replace('</h1>','</h2>'):''}
    ${page}${n>2?record:''}
    <a class="ee-link" href="${u.source[1]}" target="_blank" rel="noopener noreferrer">${u.source[0]} ↗</a>
    <div class="ee-actions ee-next"><a href="${n>1?url(m,n-1):'#/module/EE101/EE101-M'+m}">← ${n>1?steps[n-2]:'Module'}</a>
    <a class="cta" href="${next}">${n<4?steps[n]:'Module assessment'} →</a></div></div>`;
  }
  function mount(m,n){
    if(n<3)return;
    const u=content[m],state=records[m]??=empty();
    const note=byId('exp-note'),status=byId('exp-status');
    function show(){
      note.value=state.note;
      const list=byId('exp-trials');
      list.textContent=state.trials.length?'':'No trials yet. Use Guided lab to collect readings.';
      state.trials.forEach(({values,prediction},i)=>{
        const result=u.solve(values);
        const row=document.createElement('p');
        row.textContent='Trial '+(i+1)+' · '+values.map((v,j)=>j===3?(v?'Parallel':'Series'):u.fields[j][0]+' '+v).join(' · ')+
          ' · Predicted '+prediction+' '+u.unit+' · Calculated '+resultText(m,result.value)+' '+u.unit+' · '+result.detail+' ';
        const remove=document.createElement('button');
        remove.textContent='Remove';
        remove.setAttribute('aria-label','Remove trial '+(i+1));
        remove.onclick=()=>{state.trials.splice(i,1);show();status.textContent='Trial removed.'};
        row.append(remove);list.append(row);
      });
    }
    note.oninput=()=>{state.note=note.value;status.textContent=''};
    const replace=()=>!(state.note||state.trials.length)||confirm('Replace your current record? Download a copy first to keep it.');
    byId('exp-clear').onclick=()=>{if(replace()){Object.assign(state,empty());show();invalidate();status.textContent='Record cleared.'}};
    byId('exp-save').onclick=()=>{
      const data={format,module:m,fields:u.fields.map(x=>x[0]),prediction:u.prediction,...state,
        trials:state.trials.map(t=>({...t,result:u.solve(t.values)}))};
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
      a.download='EE101-M'+m+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      status.textContent='Download requested. Check your downloads for '+a.download;
    };
    byId('exp-file').onchange=async e=>{
      const file=e.target.files[0];e.target.value='';if(!file)return;
      try{
        if(file.size>65536)throw Error();
        const data=JSON.parse(await file.text());
        if(data?.format!==format||data.module!==m||typeof data.note!=='string'||data.note.length>1600||
          !Array.isArray(data.trials)||data.trials.length>12||
          !data.trials.every(t=>valid(m,t?.values)&&Number.isFinite(t.prediction)))throw Error();
        if(!status.isConnected||!replace())return;
        state.note=data.note;
        state.trials=data.trials.map(({values,prediction})=>({values,prediction}));
        show();invalidate();status.textContent='Record opened. Results recalculated.';
      }catch{status.textContent='Choose a valid EE101 module '+m+' JSON file up to 64 KB. Your work is unchanged.'}
    };
    show();
    let pending=null;
    function invalidate(){
      pending=null;
      if(n!==3)return;
      byId('exp-add').disabled=true;byId('exp-result').textContent='';
      const values=inputs();
      byId('exp-diagram').innerHTML=valid(m,values)?(m===4?'Predict the lower bound to reveal the interval.':diagram(m,values)):'';
    }
    function inputs(){return u.fields.map((_,i)=>i===3?Number(byId('exp-3').value):byId('exp-'+i).valueAsNumber)}
    if(n===4){
      const response=byId('exp-feedback');
      document.querySelectorAll('input[name=check]').forEach(x=>x.onchange=()=>response.textContent='');
      byId('exp-check').onclick=()=>{
        const choice=document.querySelector('input[name=check]:checked');
        response.textContent=choice?(Number(choice.value)===u.quiz[2]?'Correct. ':'Try again. ')+u.quiz[3]:'Choose an answer first.';
      };
      return;
    }
    invalidate();
    byId('exp-form').oninput=invalidate;
    byId('exp-form').onsubmit=e=>{
      e.preventDefault();invalidate();
      const values=inputs(),prediction=byId('guess').valueAsNumber;
      const out=byId('exp-result');
      if(!valid(m,values)||!Number.isFinite(prediction)){out.textContent='Check your inputs.';return}
      if(m===4)byId('exp-diagram').innerHTML=diagram(m,values);
      const solved=u.solve(values);
      out.textContent=u.prediction+' = '+resultText(m,solved.value)+' · '+solved.detail+' · Absolute prediction error '+number(Math.abs(prediction-solved.value))+' '+u.unit;
      pending={values,prediction};
      byId('exp-add').disabled=false;
    };
    byId('exp-add').onclick=()=>{
      if(!pending)return;
      if(state.trials.length>=12){status.textContent='Remove a trial before adding another.';return}
      if(state.trials.some(t=>same(t.values,pending.values)&&pending.prediction===t.prediction)){
        status.textContent='This prediction and setup are already in your record.';return
      }
      state.trials.push(pending);pending=null;byId('exp-add').disabled=true;
      show();status.textContent='Trial '+state.trials.length+' added.';
    };
  }
  window.ElectricalFoundations={layout,mount};
})();
