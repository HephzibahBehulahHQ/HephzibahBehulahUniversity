window.FilterStudy = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE201/EE201-M3-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Filters and resonance</h2><p>Which tone reaches the output most strongly? Sweep a virtual series circuit and compare its response on either side of resonance.</p>"+link(1,'Start module 3')+link(4,'Check your filter reasoning')+'</section>';
  const source='https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit';
  const scope="<p>On-screen calculations only. Use a constant 5 V RMS sine source, ideal series R, L and C in steady state, and an unloaded voltage reading across R. Assume no other resistance. This model cannot establish equipment ratings.</p>";
  const fmt=n=>String(Number(n.toPrecision(6)));
  const prediction='Which reactance is larger at the test frequency?';
  const options=['Capacitive (XC)','They are equal','Inductive (XL)'];
  function response(r,base,ratio){
    const y=k=>137-120*r/Math.hypot(r,base*(k-1/k));
    const path=Array.from({length:401},(_,i)=>(i?'L':'M')+(34+i*.65).toFixed(2)+' '+y(2**(i/100-2)).toFixed(2)).join(' ');
    const x=164+65*Math.log2(ratio);
    return '<figure style="margin:1rem 0"><svg viewBox="0 0 320 168" style="display:block;width:100%;max-width:560px" aria-hidden="true">'+
      '<path d="M34 17H294 M34 17V137H294 M164 17V137" stroke="currentColor" opacity=".55" fill="none"/>'+
      '<path d="'+path+'" stroke="var(--cyan)" stroke-width="2.5" fill="none"/>'+
      '<circle cx="'+x+'" cy="'+y(ratio)+'" r="5" fill="var(--gold)" stroke="currentColor"/>'+
      '<g fill="currentColor" font-size="12"><text x="1" y="21">5 V</text><text x="1" y="140">0 V</text><text x="28" y="156">¼</text><text x="94" y="156">½</text><text x="159" y="156">1</text><text x="224" y="156">2</text><text x="289" y="156">4</text></g></svg>'+
      '<figcaption>Output versus frequency divided by resonance. Each tick doubles frequency. The curve rises to 5 V at 1 and falls beyond it. The marked point is at '+fmt(ratio)+' times resonance, giving '+fmt(5*r/Math.hypot(r,base*(ratio-1/ratio)))+' V RMS.</figcaption></figure>';
  }
  const intro='<h1>Which tone gets through?</h1><div class="read">'+scope+
    '<p>A signal generator plays one frequency at a time. A resistor, inductor and capacitor form one loop. Read the output across the resistor. Voltage gain means output RMS volts divided by input RMS volts. A gain of 0.6 gives 3 V from 5 V.</p>'+
    '<h2>Follow the frequency</h2><p>At low frequency the capacitor strongly opposes current. At high frequency the inductor does. In between there is a frequency where their voltage drops cancel in the sum around the loop. This is series resonance.</p>'+
    '<p>Let f be frequency in hertz. XL = 2πfL increases with frequency. XC = 1/(2πfC) decreases. Both are positive reactance magnitudes in ohms. The impedance magnitude is |Z| = √(R² + (XL − XC)²). The same current flows through R, so gain = R/|Z|.</p>'+
    '<details class="ai-day"><summary>When does the resistor receive the full source voltage?</summary><p>At XL = XC, the impedance magnitude is smallest and equals R. Gain reaches 1. The inductor and capacitor can each have a voltage even though their combined contribution cancels.</p></details>'+
    '<p>Lower gain on both sides of the peak makes this a band-pass response. The choice of output matters. Moving the reading to the capacitor would change the response.</p></div>';
  const worked='<h1>Find the peak before sweeping</h1><div class="read">'+scope+
    '<p>Set R = 100 Ω, L = 100 mH and C = 10 µF. Convert the units first. L = 0.1 H and C = 0.000010 F.</p>'+
    '<ol><li>Set XL equal to XC. Solve for the resonant frequency f₀ = 1/(2π√(LC)). Here √(LC) = 0.001 s and f₀ ≈ 159.155 Hz.</li>'+
    '<li>At f₀ both reactances are 100 Ω. The current is 5 V ÷ 100 Ω = 50 mA. The output is 5 V RMS.</li>'+
    '<li>At twice f₀, XL doubles to 200 Ω and XC halves to 50 Ω. The difference is +150 Ω. Now |Z| = √(100² + 150²) ≈ 180.278 Ω. Gain is about 0.5547 and the output falls to 2.774 V RMS.</li></ol>'+
    response(100,100,2)+
    '<details class="ai-day"><summary>What happens at half f₀?</summary><p>XL becomes 50 Ω and XC becomes 200 Ω. The sign of the difference flips. Its square stays the same, so the output is again about 2.774 V. The two frequencies are equally far from the peak on a ratio scale.</p></details>'+
    '<h2>Separate peak position from width</h2><p>Half-power points are where resistor power is half its maximum at fixed R. Because power depends on voltage squared, the output there is 5/√2 ≈ 3.536 V. The frequency gap between those points is the bandwidth. For this series model it equals R/(2πL) ≈ 159.155 Hz.</p></div>';
  const fields=[["Resistance R (Ω)",100,50,500],["Inductance L (mH)",100,10,200],["Capacitance C (µF)",10,5,50],["Test frequency (% of resonance)",200,25,400]];
  const practice='<h1>Sweep the passband</h1><div class="read"><p>Try 200%, 100% and 50% of resonance. Those settings mean twice, exactly and half the resonant frequency. Predict which reactance is larger before each run. Keep R at 100 Ω, L at 100 mH and C at 10 µF. Download each trial before changing inputs or leaving.</p>'+
    '<p>Then set R to 200 Ω at twice resonance. Which changed, the resonant frequency or the bandwidth? Repeat the calculations on paper using f₀ = 1/(2π√(LC)) with henries and farads. Compare voltages using the resistor as output.</p>'+scope+
    '<form class="ai-form" id="filter-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="filter'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<fieldset><legend>'+prediction+'</legend>'+options.map((a,i)=>'<label><input required type="radio" name="predict" value="'+i+'"> '+a+'</label>').join('')+'</fieldset>'+
    '<button>Calculate</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="filter-result"></section></div>';
  const scenario="A 5 V RMS sine drives a series circuit with 100 Ω, 100 mH and 10 µF. Read the unloaded output across the resistor. The original resonance is about 159.155 Hz. Change only the quantity named in each question, starting from the original circuit.";
  const questions=[
    ["Which condition gives maximum output?",["XL = 2XC","XL = XC","R = 0 Ω"],1,"Equal and opposite reactive contributions leave |Z| = R."],
    ["What is the peak output at resonance?",["2.5 V","3.536 V","5 V"],2,"All the source voltage appears across R in this ideal loop."],
    ["Capacitance rises to 40 µF. Where is the new peak?",["About 79.6 Hz","About 39.8 Hz","About 318.3 Hz"],0,"Four times the capacitance doubles √(LC). This halves the resonant frequency."],
    ["Resistance doubles. Which change follows?",["The peak frequency doubles","The peak frequency halves","Bandwidth doubles and peak frequency stays fixed"],2,"R appears in R/(2πL). It does not appear in the series resonance condition."],
    ["Which output marks half of maximum resistor power?",["2.5 V","About 3.536 V","About 1.768 V"],1,"Divide 5 V by √2. Halving voltage instead would leave only a quarter of the power."]
  ];
  const assessment='<h1>What moved the passband?</h1><div class="read"><p>'+scenario+'</p>'+scope+
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="filter-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="filterq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<label>Show the capacitance change and the half-power calculation. Cite the case or reading and state one assumption about the output.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="filter-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}

  function after(i){
    return '<div class="read"><p>Reading · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">OpenStax · University Physics Volume 2, §15.5, Resonance in an AC Circuit ↗</a></p>'+
      (i>1?link(i-1,'Previous filter lesson'):'')+link(i===4?1:i+1,["Find the peak","Try the filter lab","Take the filter assessment","Revisit the passband"][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · EE201-M3 · Independent '+file,title,...lines,extra,'OpenStax · '+source].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='EE201-M3-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }

  function mount(){
    const lab=document.querySelector('#filter-lab'),test=document.querySelector('#filter-test');
    if(lab){
      const result=document.querySelector('#filter-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();

        const values=fields.map((_,i)=>lab.elements['filter'+i].valueAsNumber);
        const choice=Number(lab.elements.predict.value);
        const [r,mH,uF,percent]=values,l=mH/1000,c=uF/1e6,k=percent/100;
        const f0=1/(2*Math.PI*Math.sqrt(l*c)),base=Math.sqrt(l/c);
        const xl=base*k,xc=base/k,z=Math.hypot(r,xl-xc),gain=r/z,key=Math.sign(percent-100)+1;
        show(result,'Output '+fmt(5*gain)+' V RMS',[
          '5 V RMS · R '+r+' Ω · L '+mH+' mH · C '+uF+' µF · Test '+percent+'% of resonance.',
          'Resonance '+fmt(f0)+' Hz · Test frequency '+fmt(k*f0)+' Hz · Bandwidth '+fmt(r/(2*Math.PI*l))+' Hz.',
          'XL '+fmt(xl)+' Ω · XC '+fmt(xc)+' Ω · |Z| '+fmt(z)+' Ω · Gain '+fmt(gain)+'.',
          'You predicted “'+options[choice]+'”. '+(choice===key?'Correct. ':'Review the test frequency. ')+(key===1?'Equal reactances give maximum output.':key===0?'Below resonance XC exceeds XL.':'Above resonance XL exceeds XC.'),
          'Ideal steady-state series model. Output across R = source × R/|Z|. At fixed L and C, increasing R widens the band and leaves resonance fixed. Results use six significant digits or fewer.'
        ],'practice');
        result.querySelector('h2').insertAdjacentHTML('afterend',response(r,base,k));
      };
    }
    if(test){
      const feedback=document.querySelector('#filter-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['filterq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push('Only the five choices are scored. Check your note for a halved peak frequency, 3.536 V, the unloaded resistor output and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
