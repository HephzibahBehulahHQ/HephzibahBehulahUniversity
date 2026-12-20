window.RMSStudy = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE201/EE201-M1-L'+i+'">'+label+' →</a>';
  const start='<section class="read"><h2>Sinusoids and RMS</h2><p>Why does a voltage that averages zero still heat a resistor? Use EE101’s current and power equations to explain the trace.</p>'+link(1,'Start module 1')+link(4,'Check your RMS reasoning')+'</section>';
  const source='https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit';
  const scope='<p>Screen exercise only. Assume a pure sine wave with no DC offset, an ideal source and a fixed positive resistance. Average over a complete cycle. The figures are calculated. They do not establish safe hardware ratings.</p>';
  const fmt=n=>String(Number(n.toPrecision(6)));
  function trace(peak,hz){
    // Same 20 ms and ±12 V axes for every trial. Compute answers analytically.
    const path=Array.from({length:401},(_,i)=>{
      const x=42+260*i/400;
      const y=82-5*peak*Math.sin(2*Math.PI*hz*.020*i/400);
      return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);
    }).join(' ');
    return '<figure style="margin:1rem 0"><svg viewBox="0 0 320 178" style="display:block;width:100%;max-width:560px" aria-hidden="true">'+
      '<path d="M42 22H302M42 82H302M42 142H302M42 22V142M172 22V142M302 22V142" fill="none" stroke="currentColor" opacity=".45"/>'+
      '<g fill="currentColor" font-size="12"><text x="0" y="26">+12 V</text><text x="12" y="86">0 V</text><text x="0" y="146">−12 V</text><text x="39" y="163">0</text><text x="154" y="163">10 ms</text><text x="279" y="163">20 ms</text></g>'+
      '<path d="'+path+'" stroke="var(--cyan)" stroke-width="2.5" fill="none"/></svg>'+
      '<figcaption>Voltage starts at zero and rises. The 20 ms window spans '+fmt(hz/50)+' cycle'+(hz===50?'':'s')+'. Over a full cycle the voltage runs from −'+peak+' V to +'+peak+' V.</figcaption></figure>';
  }
  const intro='<h1>Zero average, warm resistor?</h1><div class="read">'+scope+
    '<p>A virtual source drives a 2 kΩ resistor. Its voltage peaks at 8 V and repeats 50 times each second. Frequency f is 50 hertz (Hz). The period T is the time for one cycle. T = 1/f = 0.020 seconds or 20 milliseconds (ms).</p>'+
    trace(8,50)+'<h2>Follow one cycle</h2><p>Read v(t) = 8 sin(2π × 50 × t) volts with time t in seconds and the angle in radians. At 0, 5, 10, 15 and 20 ms the voltage is 0, +8, 0, −8 and 0 V. Peak is the distance from zero to the crest. Peak-to-peak spans both extremes, so it is 16 V.</p>'+
    '<p>Take positive conventional current through the resistor from the positive voltage reference terminal to the other terminal. At +8 V the current is +4 mA. At −8 V it reverses to −4 mA. The signed voltage averages to zero over the cycle.</p>'+
    '<details class="ai-day"><summary>Does the resistor return power at the negative peak?</summary><p>Multiply −8 V by −4 mA. The result is +32 mW. Both signs reverse together. At any instant the resistor absorbs v²/R, which cannot be negative.</p></details>'+
    '<h2>A voltage with the same heating effect</h2><p>Root mean square (RMS) gives the magnitude of the constant voltage that would produce the same average power in this resistor. Square the voltage first, find its mean over the cycle, then take the positive square root.</p></div>';
  const worked='<h1>From an 8 V crest to 16 mW</h1><div class="read">'+scope+
    '<p>Keep the 8 V peak, 50 Hz source and 2 kΩ resistor. A classmate reports 32 mW of average power. Which step might have gone wrong?</p>'+
    '<ol><li><strong>Square.</strong> Squaring the voltage gives 64 V² times the square of a sine.</li>'+
    '<li><strong>Average.</strong> For an angle x, sin²(x) = (1 − cos(2x))/2. Across a full cycle the cosine averages to zero. This leaves 64/2 = 32 V².</li>'+
    '<li><strong>Take the root.</strong> RMS voltage is √32 V = 8/√2 V ≈ 5.657 V. The RMS current is (8/√2) ÷ 2 ≈ 2.828 mA because volts divided by kilohms give milliamperes.</li>'+
    '<li><strong>Check the power.</strong> Use the unrounded mean square. 32 V² ÷ 2,000 Ω = 0.016 W = 16 mW. The classmate used 8² ÷ 2 = 32 mW, the instantaneous power at a crest.</li></ol>'+
    '<details class="ai-day"><summary>What if the display said 8 V peak-to-peak?</summary><p>Halve that span to get 4 V peak. Then 4² ÷ (2 × 2) gives 4 mW. Halving peak voltage quarters average power at fixed resistance.</p></details>'+
    '<h2>Where does the shortcut stop?</h2><p>Divide peak by √2 only for a zero-offset sine in this exercise. A square wave switching between +8 V and −8 V has constant squared voltage of 64 V² and RMS voltage of 8 V. For other shapes, go back to the definition.</p></div>';
  const fields=[['Peak voltage (V)',8,1,12],['Frequency (Hz)',50,10,200],['Resistance (kΩ)',2,1,100]];
  const practice='<h1>Change one quantity at a time</h1><div class="read">'+scope+
    '<p>Predict average power in milliwatts. Start with 8 V peak, 50 Hz and 2 kΩ. Change only frequency to 100 Hz. Compare cycles and power. Then compare 4 V and 8 V peak at 100 Hz. Download each trial before editing or leaving.</p>'+
    '<p>For a paper record, write T in ms = 1,000/f, RMS volts = peak volts ÷ √2 and average mW = (peak volts)² ÷ (2 × resistance in kΩ). The graph always shows 20 ms. Average power uses a full cycle even if the graph shows only part of one.</p>'+
    '<form class="ai-form" id="rms-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="rms'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<label>Predicted average power (mW, 0–1,000) <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" name="estimate" type="number" min="0" max="1000" step="any" required></label>'+
    '<button>Calculate trace</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="rms-result"></section></div>';
  const scenario='A zero-offset sinusoidal source drives an ideal 1 kΩ resistor. The display shows 20 V peak-to-peak at 100 Hz. Use complete cycles.';
  const questions=[
    ['What is the peak voltage?',['20 V','7.071 V','10 V'],2,'The wave swings equally above and below zero. Half the 20 V span is 10 V.'],
    ['How long is one cycle?',['10 ms','100 ms','5 ms'],0,'1 ÷ 100 Hz gives 0.01 s, or 10 ms. Five milliseconds is only half a cycle.'],
    ['Which reading is closest to the RMS voltage?',['0 V','7.071 V','14.142 V'],1,'Divide 10 V by √2. Zero is the signed mean and 14.142 V uses the full span as peak.'],
    ['What average power does the resistor absorb?',['100 mW','0 mW','50 mW'],2,'The mean square is 10² ÷ 2 = 50 V². Divide by 1,000 Ω to get 0.05 W.'],
    ['Only frequency doubles. What changes?',['The period halves and average power stays at 50 mW','Average power doubles','RMS voltage halves'],0,'The period drops to 5 ms. The squared sine still averages one half over each cycle. Peak and ideal resistance stay fixed.']
  ];
  const assessment='<h1>Read the label before calculating</h1><div class="read"><p>'+scenario+'</p>'+scope+
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="rms-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="wave'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<label>Show your peak conversion and power calculation with units. Cite the case or reading and state one limit of the method.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="rms-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}
  function after(i){
    return '<div class="read"><p>Reading · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">OpenStax · University Physics Volume 2, §15.4, Power in an AC Circuit ↗</a></p>'+
      (i>1?link(i-1,'Previous RMS lesson'):'')+link(i===4?1:i+1,['Calculate the heating effect','Try the waveform lab','Take the RMS assessment','Revisit the waveform'][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · EE201-M1 · Independent '+file,title,...lines,extra,'OpenStax · '+source].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='EE201-M1-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }
  function mount(){
    const lab=document.querySelector('#rms-lab'),test=document.querySelector('#rms-test');
    if(lab){
      const result=document.querySelector('#rms-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();
        const [peak,hz,r,guess]=['rms0','rms1','rms2','estimate'].map(name=>lab.elements[name].valueAsNumber);
        const rms=peak/Math.SQRT2,power=peak*peak/(2*r);
        show(result,'Average power '+fmt(power)+' mW',[
          'Peak '+peak+' V · Peak-to-peak '+2*peak+' V · Frequency '+hz+' Hz · Resistance '+r+' kΩ.',
          'Period '+fmt(1000/hz)+' ms · Cycles in 20 ms '+fmt(hz/50)+'.',
          'RMS voltage '+fmt(rms)+' V · RMS current '+fmt(rms/r)+' mA · Maximum instantaneous power '+fmt(2*power)+' mW.',
          'Your prediction '+guess+' mW. '+(Math.abs(guess-power)<=.001+1e-12?'Within 0.001 mW.':'Check the peak label and divide the squared peak by twice the resistance in kΩ.'),
          'Full-cycle average for an ideal fixed resistor and a zero-offset sine. Values shown to six significant digits or fewer. Frequency changes the period while the average power depends on peak and resistance.'
        ],'practice');
        result.querySelector('h2').insertAdjacentHTML('afterend',trace(peak,hz));
      };
    }
    if(test){
      const feedback=document.querySelector('#rms-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['wave'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push('Only the five choices are scored. Check your note for a peak conversion, power with units, a limitation and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
