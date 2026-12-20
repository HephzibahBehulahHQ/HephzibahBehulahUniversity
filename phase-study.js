window.PhaseStudy = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE201/EE201-M2-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Impedance and phase</h2><p>Two circuits draw the same RMS current. Can one current lead while the other lags?</p>"+link(1,'Start module 2')+link(4,'Check your phase reasoning')+'</section>';
  const source='https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac';
  const scope="<p>Virtual series circuit only. Use steady sinusoidal operation, RMS quantities, ideal components and a 5 V RMS source. Read the reactances as positive magnitudes at a single frequency. No real equipment or ratings are involved.</p>";
  const fmt=n=>String(Number(n.toPrecision(6)));
  const prediction='Relative to source voltage, what does the current do?';
  const options=['Current leads','In phase','Current lags'];
  function triangle(r,x){
    const scale=Math.min(232/r,82/Math.max(1,Math.abs(x)));
    const end=40+r*scale,top=105-x*scale;
    return '<figure style="margin:1rem 0"><svg viewBox="0 0 320 210" style="display:block;width:100%;max-width:460px" aria-hidden="true">'+
      '<path d="M25 105H300 M40 12V198" stroke="currentColor" opacity=".45"/>'+
      '<path d="M40 105H'+end+'V'+top+'" stroke="var(--gold)" stroke-width="3" fill="none"/>'+
      '<path d="M40 105L'+end+' '+top+'" stroke="var(--cyan)" stroke-width="3"/>'+
      '<g fill="currentColor" font-size="12"><text x="5" y="13">+X</text><text x="5" y="201">−X</text><text x="299" y="122">R</text></g></svg>'+
      '<figcaption>Move right by '+r+' Ω, then '+(x===0?'stay on the axis':(x>0?'up ':'down ')+Math.abs(x)+' Ω')+'. The line from the origin to the endpoint represents impedance.</figcaption></figure>';
  }
  const intro='<h1>Which signal reaches its peak first?</h1><div class="read">'+scope+
    '<p>In the resistor from module 1, current and voltage peaked together. Add an inductor and a capacitor in series. The same conventional current passes through all three parts, yet each voltage reaches its peak at a different point in the cycle.</p>'+
    '<h2>Use current as the clock</h2><p>Phase measures how far one sinusoid is ahead of another at the same frequency. A quarter-cycle is 90°. The resistor voltage follows current. The inductor voltage leads it by 90°, while the capacitor voltage lags it by 90°.</p>'+
    '<p>Reactance measures opposition from energy storage, in ohms (Ω). At frequency f in hertz, inductive reactance XL = 2πfL for inductance L in henries. Capacitive reactance XC = 1/(2πfC) for capacitance C in farads. We give you these magnitudes directly.</p>'+
    '<details class="ai-day"><summary>Why subtract the two reactances?</summary><p>The voltage contributions point in opposite directions, 180° apart. The signed difference X = XL − XC sets the direction of their combined effect. The resistance R lies at right angles to that difference.</p></details>'+
    '<p>Impedance relates source voltage to current in magnitude and phase. Its magnitude |Z| = √(R² + X²). Define φ as the source voltage angle relative to current. Positive φ means current lags the source. Negative φ means current leads. Equal reactances give zero phase.</p></div>';
  const worked='<h1>The missing right angle</h1><div class="read">'+scope+
    '<p>Take R = 300 Ω, XL = 500 Ω and XC = 100 Ω. A classmate adds all three and gets 900 Ω. That would put every voltage on the same axis. Build the triangle instead.</p>'+
    triangle(300,400)+
    '<ol><li>Subtract the opposing contributions. X = 500 − 100 = +400 Ω.</li><li>Combine perpendicular sides. |Z| = √(300² + 400²) = 500 Ω.</li><li>Divide 5 V by 500 Ω to get 0.010 A or 10 mA RMS.</li><li>Use inverse tangent in degrees. φ = arctan(400/300) ≈ +53.13°. The source voltage peaks first, so current lags.</li></ol>'+
    '<h2>Check with voltage</h2><p>The resistor drops 3 V RMS. The inductor and capacitor drops are 5 V and 1 V. Combining 3 V horizontally with 4 V vertically recovers √(3² + 4²) = 5 V. Each component voltage comes from the same 0.010 A current.</p>'+
    '<details class="ai-day"><summary>Does 5 V times 10 mA mean 50 mW of heating?</summary><p>That product is 50 millivolt-amperes of apparent power. Only R dissipates average power here. I²R = 0.010² × 300 = 0.030 W, or 30 mW. The power factor R/|Z| is 0.6, giving the same result.</p></details></div>';
  const fields=[["Resistance R (Ω)",300,1,1000],["Inductive reactance XL (Ω)",500,1,1000],["Capacitive reactance XC (Ω)",100,1,1000]];
  const practice='<h1>Flip the phase</h1><div class="read"><p>Predict the current’s timing for 300 Ω, 500 Ω and 100 Ω. Calculate, then swap XL and XC. Finally set both to 500 Ω. Compare current magnitude, angle and heating. Download each trial before editing or leaving.</p><p>Use a right triangle on paper. Put R on the horizontal axis and XL − XC on the vertical axis. The diagonal gives |Z|. Each trial represents a separate component choice at the same frequency.</p>'+scope+
    '<form class="ai-form" id="phase-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="phase'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<fieldset><legend>'+prediction+'</legend>'+options.map((a,i)=>'<label><input required type="radio" name="predict" value="'+i+'"> '+a+'</label>').join('')+'</fieldset>'+
    '<button>Calculate</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="phase-result"></section></div>';
  const scenario="A 5 V RMS source drives R = 400 Ω, XL = 100 Ω and XC = 400 Ω in series. Measure source voltage phase relative to current.";
  const questions=[
    ["What is the signed net reactance?",["−300 Ω","+300 Ω","500 Ω"],0,"Subtract XC from XL. The larger capacitive term makes the result negative."],
    ["What is the impedance magnitude?",["700 Ω","100 Ω","500 Ω"],2,"Use √(400² + 300²) = 500 Ω. The sign matters for phase and disappears on squaring."],
    ["Which current and timing fit?",["10 mA lagging","10 mA leading","12.5 mA in phase"],1,"5 V ÷ 500 Ω gives 10 mA. The negative voltage angle means the current leads."],
    ["How much average power does the resistor absorb?",["50 mW","40 mW","25 mW"],1,"Square 0.010 A and multiply by 400 Ω. The result is 0.040 W."],
    ["Keep R fixed and set XL equal to XC. What follows?",["Zero current","A 90° lag","12.5 mA in phase"],2,"The net reactance vanishes. Divide 5 V by 400 Ω to get 12.5 mA."]
  ];
  const assessment='<h1>Explain a leading current</h1><div class="read"><p>'+scenario+'</p>'+scope+
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="phase-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="phaseq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<label>Calculate the signed reactance and source angle in degrees. Explain the current timing, cite the case or reading and state one model assumption.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="phase-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}

  function after(i){
    return '<div class="read"><p>Reading · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">OpenStax · University Physics Volume 2, §15.3, RLC Series Circuits with AC ↗</a></p>'+
      (i>1?link(i-1,'Previous phase lesson'):'')+link(i===4?1:i+1,["Build the impedance triangle","Try the phase lab","Take the phase assessment","Revisit the timing question"][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · EE201-M2 · Independent '+file,title,...lines,extra,'OpenStax · '+source].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='EE201-M2-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }

  function mount(){
    const lab=document.querySelector('#phase-lab'),test=document.querySelector('#phase-test');
    if(lab){
      const result=document.querySelector('#phase-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();

        const values=fields.map((_,i)=>lab.elements['phase'+i].valueAsNumber);
        const choice=Number(lab.elements.predict.value);
        const [r,xl,xc]=values,x=xl-xc,z=Math.hypot(r,x),angle=Math.atan2(x,r)*180/Math.PI;
        const current=5/z,key=Math.sign(x)+1;
        show(result,options[key],[
          '5 V RMS · R '+r+' Ω · XL '+xl+' Ω · XC '+xc+' Ω.',
          'Net X '+x+' Ω · |Z| '+fmt(z)+' Ω · Source angle relative to current '+fmt(angle)+'°.',
          'RMS current '+fmt(current*1000)+' mA · Average resistor power '+fmt(current*current*r*1000)+' mW.',
          'You predicted “'+options[choice]+'”. '+(choice===key?'Correct. ':'Review the sign of XL − XC. ')+(x===0?'The reactive drops cancel.':x>0?'Inductive reactance dominates. Voltage leads current.':'Capacitive reactance dominates. Current leads voltage.'),
          'Ideal steady-state series model. Use X = XL − XC, |Z| = √(R² + X²) and I²R with amperes. Rounded to six significant digits or fewer.'
        ],'practice');
        result.querySelector('h2').insertAdjacentHTML('afterend',triangle(r,x));
      };
    }
    if(test){
      const feedback=document.querySelector('#phase-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['phaseq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push('Only the five choices are scored. Check your note for a negative reactance, about −36.87°, leading current, an assumption and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
