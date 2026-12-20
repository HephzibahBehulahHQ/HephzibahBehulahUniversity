window.SamplingStudy = (() => {
  const link=(i,label)=>'<a class="ee-link ai-link" href="#/lesson/EE201/EE201-M4-L'+i+'">'+label+' →</a>';
  const start="<section class=\"read\"><h2>Sampling and aliasing</h2><p>Can the same sequence of readings come from two different tones? Compare uniform samples and decide what the record can establish.</p>"+link(1,'Start module 4')+link(4,'Check your sampling reasoning')+'</section>';
  const source='https://www.analog.com/media/en/training-seminars/tutorials/mt-002.pdf';
  const scope="<p>Virtual samples only. Use one ideal 1 V peak cosine starting at its positive maximum, sampled uniformly from time zero. Ignore noise and amplitude rounding in the calculation. The chart and readings are a model.</p>";
  const fmt=n=>String(Number(n.toPrecision(6)));
  const prediction='Where is the input relative to half the sample rate?';
  const options=['Below the boundary','At the boundary','Above the boundary'];
  const samples=(f,fs)=>Array.from({length:9},(_,i)=>Math.cos(2*Math.PI*f*i/fs));
  const valuesText=(f,fs)=>samples(f,fs).map(v=>Math.abs(v)<0.0005?'0':String(Number(v.toFixed(3)))).join(', ');
  function dots(f,fs){
    return '<figure style="margin:1rem 0"><svg viewBox="0 0 320 170" style="display:block;width:100%;max-width:560px" aria-hidden="true">'+
      '<path d="M37 20H305 M37 78H305 M37 136H305" stroke="currentColor" opacity=".55" fill="none"/>'+
      '<g fill="currentColor" font-size="12"><text x="0" y="24">+1 V</text><text x="6" y="82">0 V</text><text x="0" y="140">−1 V</text>'+
      samples(f,fs).map((v,i)=>'<circle cx="'+(43+32*i)+'" cy="'+(78-58*v)+'" r="5" fill="var(--cyan)"/><text x="'+(39+32*i)+'" y="158">'+i+'</text>').join('')+
      '</g></svg><figcaption>Sample numbers 0 through 8. Readings in volts, rounded to three decimal places where needed. '+valuesText(f,fs)+'. No line is drawn between readings.</figcaption></figure>';
  }
  const intro='<h1>What happens between readings?</h1><div class="read">'+scope+
    '<p>A sensor records the voltage at regular instants. Frequency f counts cycles per second. Sample rate fs counts readings per second. At 8 samples per second the gap between readings is 1/fs = 0.125 seconds, or 125 ms.</p>'+
    '<p>For a 2 Hz cosine, each sample advances one quarter of a cycle. The first five readings in volts are +1, 0, −1, 0 and +1. The voltage could change many times between readings. Can these readings alone identify the original tone?</p>'+
    '<h2>Give the source a boundary</h2><p>Aliasing occurs when different continuous signals produce the same sampled sequence. The Nyquist frequency is half the sample rate. For an ideal baseband signal whose highest frequency is B, use a rate strictly greater than 2B to keep the entire band below this boundary. This assumes a known band limit and ideal reconstruction from a complete sequence.</p>'+
    '<details class="ai-day"><summary>Why leave out equality?</summary><p>At 8 samples per second a 4 Hz cosine starting at its peak alternates +1 and −1 V. Start the same frequency at a sine zero crossing instead and every reading is zero. At the boundary, amplitude and phase cannot generally be recovered.</p></details>'+
    '<p>An analogue low-pass filter before sampling can attenuate unwanted high frequencies. Real filters need room to roll off. Once two inputs give identical readings, processing those readings alone cannot identify which input arrived.</p></div>';
  const worked='<h1>Two tones, one record</h1><div class="read">'+scope+
    '<p>Set the input to 6 Hz and sample at 8 readings per second. The Nyquist frequency is 4 Hz. Mark sample number n starting at zero. Time in seconds is n/8.</p>'+
    '<ol><li>The 6 Hz signal advances 6/8 of a turn per reading. Three quarters forward lands at the same position as one quarter backward.</li>'+
    '<li>Cosine has the same value at opposite angles. The backward quarter turns give the same readings as forward quarter turns from a 2 Hz cosine.</li>'+
    '<li>The apparent frequency is 8 − 6 = 2 Hz. This equality holds at each integer sample number, even if the record is extended.</li></ol>'+
    dots(6,8)+
    '<details class="ai-day"><summary>Would a 14 Hz cosine fit too?</summary><p>Yes. It advances 14/8 turns per sample. Discarding one complete turn leaves 6/8, which gives the same readings again. For any positive f, take its distance to the nearest whole multiple of fs, including zero. The result lies between 0 and fs/2.</p></details>'+
    '<p>Raise the sample rate to 16 per second. Now 6 Hz lies below the 8 Hz boundary. A 2 Hz cosine and a 6 Hz cosine differ at the first sample after time zero. To exclude other possibilities you still need information about the input band.</p></div>';
  const fields=[["Tone frequency (Hz)",6,1,40],["Sample rate (samples per second)",8,4,40]];
  const practice='<h1>Change the sampling clock</h1><div class="read"><p>Try 6 Hz, then 2 Hz, both at 8 samples per second. Compare the nine readings. Repeat 6 Hz at 12 and 16 samples per second. Download each trial as text before editing or leaving.</p>'+
    '<p>On paper calculate the sample interval, the half-rate boundary and the distance from the input frequency to the nearest multiple of the sample rate. For each sample number n, the voltage in volts equals cos(2πfn/fs) with the angle in radians. A displayed zero may be rounded.</p>'+scope+
    '<form class="ai-form" id="sampling-lab">'+fields.map(([label,value,min,max],i)=>'<label>'+label+' · whole numbers '+min+'–'+max+' <input style="display:block;max-width:100%;box-sizing:border-box;font:inherit;padding:.45rem" type="number" name="sampling'+i+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" required></label>').join('')+
    '<fieldset><legend>'+prediction+'</legend>'+options.map((a,i)=>'<label><input required type="radio" name="predict" value="'+i+'"> '+a+'</label>').join('')+'</fieldset>'+
    '<button>Calculate</button> <button type="reset">Restore original case</button></form><section class="ai-form" id="sampling-result"></section></div>';
  const scenario="A virtual sensor supplies a 9 Hz cosine with 1 V peak and zero phase. Capture uniform readings at 12 samples per second starting at time zero. Consider an ideal baseband signal with components up to 9 Hz when choosing a new rate.";
  const questions=[
    ["How far apart are the readings?",["12 ms","6 ms","About 83.33 ms"],2,"One twelfth of a second equals about 83.33 ms."],
    ["What is the Nyquist frequency?",["24 Hz","6 Hz","12 Hz"],1,"Half of 12 samples per second is 6 Hz. This boundary comes from the clock."],
    ["Which lower cosine gives the same sequence?",["3 Hz","6 Hz","4.5 Hz"],0,"The nearest sample-rate multiple is 12 Hz. Its distance from 9 Hz is 3 Hz. The two cosines start at the same maximum."],
    ["Which rate puts the entire specified band strictly below the boundary?",["16 samples per second","20 samples per second","18 samples per second"],1,"The rate must exceed 18 samples per second for this model. Equality leaves a component on the boundary."],
    ["How could the sensor reduce unwanted high-frequency content before recording?",["Add an analogue low-pass filter before sampling","Collect more readings at the same rate after aliasing","Rename the apparent tone"],0,"Attenuating out-of-band content before sampling limits its contribution to aliases. Identical sample records alone cannot identify their source."]
  ];
  const assessment='<h1>Can a 3 Hz trace hide a faster tone?</h1><div class="read"><p>'+scenario+'</p>'+scope+
    '<p>Use fictional numbers only. This self-check awards no credit. Download your answers for private review before leaving. Editing clears the result.</p>'+
    '<form class="ai-form" id="sampling-test">'+questions.map(([q,options],i)=>'<fieldset><legend>'+q+'</legend>'+options.map((a,j)=>'<label><input required type="radio" name="samplingq'+i+'" value="'+j+'"> '+a+'</label>').join('')+'</fieldset>').join('')+
    '<label>Show the half-rate and apparent-frequency calculations. Explain one limit of the record and cite the case or reading.<textarea required rows="5" maxlength="1600"></textarea></label><button>Check my answers</button></form><section class="ai-form" id="sampling-feedback"></section></div>';
  function layout(i){return [intro,worked,practice,assessment][i-1]}

  function after(i){
    return '<div class="read"><p>Reading · <a class="ee-link" href="'+source+'" target="_blank" rel="noopener noreferrer">Analog Devices, MT-002, What the Nyquist Criterion Means ↗</a></p>'+
      (i>1?link(i-1,'Previous sampling lesson'):'')+link(i===4?1:i+1,["Compare the two tones","Try the sampling lab","Take the sampling assessment","Revisit the sampling clock"][i-1])+'</div>';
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
        const record=['Hephzibah Behulah University · EE201-M4 · Independent '+file,title,...lines,extra,'Analog Devices · '+source].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([record],{type:'text/plain;charset=utf-8'}));
        a.download='EE201-M4-'+file+'.txt';
        a.click();
        setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);
    }
    heading.focus();
  }

  function mount(){
    const lab=document.querySelector('#sampling-lab'),test=document.querySelector('#sampling-test');
    if(lab){
      const result=document.querySelector('#sampling-result');
      lab.onreset=lab.oninput=()=>result.replaceChildren();
      lab.onsubmit=e=>{
        e.preventDefault();

        const values=fields.map((_,i)=>lab.elements['sampling'+i].valueAsNumber);
        const choice=Number(lab.elements.predict.value);
        const [f,fs]=values,nearest=Math.round(f/fs)*fs,alias=Math.abs(f-nearest);
        const key=Math.sign(2*f-fs)+1;
        show(result,options[key],[
          '1 V peak · Input '+f+' Hz · Rate '+fs+' samples per second · Interval '+fmt(1000/fs)+' ms.',
          'Nyquist frequency '+fmt(fs/2)+' Hz · Nearest multiple '+nearest+' Hz · Apparent frequency '+alias+' Hz.',
          'You predicted “'+options[choice]+'”. '+(choice===key?'Correct. ':'Compare the input with half the rate. ')+(key===1?'At equality, other starting phases can give different amplitudes.':key===0?'The input is inside the first half-rate band.':'The input folds into the first half-rate band.'),
          alias===0?'Every reading is +1 V. The samples look constant even though the source oscillates.':2*alias===fs?'The samples alternate +1 and −1 V for this starting phase.':'Other frequencies can give the same sequence without a band limit.',
          'Samples 0–8 in volts (up to three decimals) · '+valuesText(f,fs)+'.',
          'Ideal cosine starting at its maximum. The apparent frequency is the distance to the nearest multiple of the sample rate. At a tie either multiple gives the same distance.'
        ],'practice');
        result.querySelector('h2').insertAdjacentHTML('afterend',dots(f,fs));
      };
    }
    if(test){
      const feedback=document.querySelector('#sampling-feedback'),note=test.querySelector('textarea');
      test.oninput=()=>{note.setCustomValidity('');feedback.replaceChildren()};
      test.onsubmit=e=>{
        e.preventDefault();
        if(!note.value.trim()){note.setCustomValidity('Include your working and assumption.');note.reportValidity();return}
        let score=0;
        const lines=questions.map(([q,opts,key,why],i)=>{
          const choice=Number(test.elements['samplingq'+i].value),ok=choice===key;
          if(ok)score++;
          return q+' You chose '+opts[choice]+'. '+(ok?'Correct. ':'Review. Answer — '+opts[key]+'. ')+why;
        });
        lines.push('Only the five choices are scored. Check your note for a 6 Hz boundary, a 3 Hz alias, a limitation and a source. Edit any answer and check again to retry.');
        show(feedback,score+'/5 · Self-check',[scenario,...lines],'answers','Unscored working\n'+note.value);
      };
    }
  }
  return {start,layout,after,mount};
})();
