// EE105 · a virtual cabin row. All readings and design targets are invented for study.
(() => {
  'use strict';
  const notice='Virtual study only. All cabin data are fictional. No aircraft controls, installation instructions or compliance decisions are involved. Practice carries no academic credit.';
  const cie='https://cie.co.at/eilvterm/';
  const wcag='https://www.w3.org/WAI/WCAG22/Understanding/';
  const units=[
    {
      title:'Light and human perception',
      hook:'Two readers at row eight disagree. Can a number in lux settle the argument?',
      refs:[['CIE · Illuminance',cie+'17-21-060'],['CIE · Spatial brightness',cie+'17-22-060']],
      lesson:['What lands on the tray?',
        'A window passenger wants more light. An aisle passenger asks for less. Begin with a question you can answer from a model. How much visible light reaches a defined reading plane? Keep a second question for a person. How bright does the surrounding space appear?',
        'Luminous flux in lumens (lm) weights light by a reference visual response. Illuminance in lux (lx) describes the flux incident per unit area. Over a finite patch use the area mean E = Φ / A, in lm/m². Count only the flux reaching the patch. A source output label by itself cannot tell you that fraction.',
        'A mean hides spatial variation. A dark patch and a bright patch can average to a plausible value. Appearance also depends on what the surface reflects towards the observer, the surroundings and adaptation. A lux value alone cannot rank comfort.',
        'In your notebook, separate model inputs, calculated quantities and observer reports into three columns. Predict which column changes when the virtual page material changes while the light arriving at it stays fixed.'],
      worked:['One tray, two stories',
        'Use a virtual 0.80 m × 0.50 m tray below a source rated at 240 lm. A scene calculation assigns 20% of its flux to this tray. Assume a flat plane and steady output.',
        'Area = 0.40 m². Incident flux = 240 × 0.20 = 48 lm. Mean illuminance = 48 / 0.40 = 120 lx. Dividing the full 240 lm by the area would predict 600 lx and silently assume every lumen arrived here.',
        'Now split the tray into equal halves. Send 16 lm to one half and 32 lm to the other. The means become 80 and 160 lx. Both halves together still receive 48 lm. A single 120 lx label would hide a twofold difference.',
        'Change only the incident fraction to 15%. Predict and check 36 lm / 0.40 m² = 90 lx. Before attributing the reader’s complaint to light level, compare the same page at the same viewpoint and ask which detail felt hard to see.'],
      task:'A designer changes the fraction of light reaching the same tray. Predict the new mean. Then change only the area and predict again.',
      controls:[['Incident flux (lm)',36,0,240,1],['Tray area (m²)',0.4,0.1,1,0.05]],
      ask:'Mean illuminance (lx)',unit:'lx',
      calculate:([f,a])=>[f/a,f+' lm ÷ '+a+' m². Multiply the result by area to recover the incident flux. Doubling area at fixed flux halves the mean. This gives no point-by-point guarantee.'],
      cases:[[36,0.4],[36,0.8]],
      transfer:'Two unequal tray patches measure 60 lx over 0.10 m² and 140 lx over 0.30 m². Find the area mean and suggest a fair way to compare perceived brightness.',
      comparison:'Weight each patch by its area. The patches receive 6 and 42 lm. Divide 48 lm by 0.40 m² for 120 lx. The simple average of 100 lx would weight the small patch too heavily. Keep material and viewpoint fixed and record a separate observer judgement.',
      quiz:[
        ['A 200 lm lamp sends 15% of its output onto 0.25 m². What is the mean?',['30 lx','120 lx','800 lx'],1,'The 30 lm incident flux covers one quarter of a square metre, so multiply it by four.'],
        ['A page changes from matte to glossy while incident flux and area stay fixed. What follows?',['The mean lux stays the same','The page looks brighter to everyone','The source flux doubles'],0,'The quotient is unchanged. The reflected pattern and the reader’s experience still need checking.'],
        ['Equal halves average 80 and 160 lx. Which claim is justified?',['Every point is 120 lx','The reader is comfortable','The combined mean is 120 lx'],2,'Equal areas justify equal weights. They supply no evidence about comfort or individual points.']
      ]
    },
    {
      title:'Colour temperature and RGBW',
      hook:'Can two recipes deliver the same light level while producing different whites?',
      refs:[['CIE · Correlated colour temperature','https://www.cie.co.at/eilvterm/17-23-068'],['US Department of Energy · Colour-tunable products','https://www.energy.gov/cmei/ssl/understanding-led-color-tunable-products']],
      lesson:['Four channels, one reading',
        'Keep the tray and viewpoint fixed. An RGBW fixture combines independently controlled red, green, blue and white channels. A percentage is a command to a particular channel. A 50% white command need not contribute the same illuminance as 50% red.',
        'Correlated colour temperature (CCT) describes a near-white light by reference to the closest chromaticity on the Planckian locus, the curve traced by an ideal thermal radiator. It is expressed in kelvins (K). A lower CCT is conventionally called warmer. It does not measure component temperature, illuminance or colour rendering.',
        'A saturated blue scene can be far from that curve. Forcing a CCT onto it can be misleading. To compare whites ask for chromaticity or spectral evidence as well as a lux reading. Two spectra can even share a CCT while coloured objects look different.',
        'For this exercise assume independent, additive channels with linear output at a single tray point. Full-scale R, G, B and W contribute 20, 60, 10 and 120 lx respectively. These invented coefficients belong only to this scene. The model predicts lux, never CCT.'],
      worked:['How many settings give 120 lx?',
        'Scene A uses [R, G, B, W] = [0, 0, 0, 100] percent. Only white contributes, giving 120 lx. Scene B uses [30, 40, 0, 75]. Convert each command to a fraction before multiplying.',
        'Scene B gives 0.30 × 20 + 0.40 × 60 + 0 × 10 + 0.75 × 120 = 6 + 24 + 0 + 90 = 120 lx. The equal totals do not determine the spectra. Each percentage has its own channel maximum, so the four commands need not sum to 100%.',
        'Suppose a separate virtual colour report lists two near-white scenes at 3000 K and 4200 K. The first is warmer by convention. These are independent observations. Averaging the four commands or the two CCTs cannot predict a mixture’s CCT.',
        'A useful inverse problem is to find W for a 90 lx target with R, G and B fixed at 30, 40 and 0%. The first three give 30 lx, leaving 60 lx. W must supply half its maximum, so W = 50%. Reject a solution outside 0–100%.'],
      task:'Use the same full-scale contributions of 20, 60, 10 and 120 lx. Compare the two recipes, then invent another setting that keeps the same predicted level. What colour claim still needs evidence?',
      controls:[['Red (%)',50,0,100,1],['Green (%)',50,0,100,1],['Blue (%)',20,0,100,1],['White (%)',40,0,100,1]],
      ask:'Predicted point illuminance (lx)',unit:'lx',
      calculate:values=>{
        const parts=values.map((v,i)=>v*[20,60,10,120][i]/100);
        return [parts.reduce((a,b)=>a+b,0),parts.join(' + ')+' lx in R, G, B, W order. Divide each command by 100 before multiplying. Equal totals can hide different spectra.'];
      },
      cases:[[50,50,20,40],[0,0,0,75]],
      transfer:'A colleague proposes a 150 lx scene using white alone. Diagnose the constraint, offer a feasible RGBW alternative, and identify the evidence needed to describe its colour.',
      comparison:'White alone requires 125%, beyond the model. White at 100% and green at 50% give 120 + 30 = 150 lx. Colour remains an open question. Request chromaticity evidence and check proximity to the Planckian locus before reporting CCT.',
      quiz:[
        ['Green and white each run at 50%. Other channels are off. What is predicted?',['60 lx','180 lx','90 lx'],2,'Half of 60 plus half of 120 gives 30 + 60 lx.'],
        ['Two verified near-white scenes are 3000 K and 4200 K. What can we infer?',['The second is brighter','The first is called warmer','Both render all colours identically'],1,'CCT describes a colour appearance axis. A separate measurement is needed for illuminance.'],
        ['Why hesitate to report CCT for a strongly saturated scene?',['Its chromaticity may be too far from the reference curve','All LEDs have the same CCT','Lux is measured in kelvins'],0,'A nearest reference temperature loses descriptive value far from the Planckian locus.']
      ]
    },
    {
      title:'Lighting layouts',
      hook:'What happens when moving the light improves one seat at the expense of another?',
      refs:[['CIE · Illuminance uniformity',cie+'17-29-160'],['CIE · Illuminance',cie+'17-21-060']],
      lesson:['Map the row before choosing a layout',
        'The colour model tested one point. A layout needs spatial evidence. Define three equal-area reading zones on the same virtual plane. Left to right, the labels are Window, Centre and Aisle. Freeze the RGBW recipe, viewing task and ambient contribution. Change only the distribution in the model.',
        'Let each zone reading represent a uniform patch. Estimate the row mean by adding the three readings and dividing by three. Estimate illuminance uniformity U₀ by dividing the lowest reading by the mean. This ratio has no unit. If all readings are zero the ratio is undefined.',
        'A ratio near one indicates similar levels in the sampled areas. A row with 5 lx everywhere also has a ratio of one. Specify the task and compare the mean and minimum as well. A three-zone estimate can miss a shadow between points.',
        'Draw the same plan twice. On the second copy mark where an extra sample could overturn your ranking. Examples include an edge between lighting zones or the boundary of an obstruction. Keep point locations identical across the layouts.'],
      worked:['One average, two layouts',
        'The three zones in layout A read 80, 120 and 160 lx. In layout B they read 110, 120 and 130 lx. Each totals 360 across three equally weighted readings, giving 120 lx. These readings are spatial samples. Their sum is not luminous flux.',
        'A has U₀ = 80/120 = 0.667 to three decimals. B has U₀ = 110/120 = 0.917. For our fictional brief, keep the mean at 120 lx and prefer the higher minimum. Choose B on this evidence and record the 30 lx gain at the window.',
        'Stress the assumption. If the aisle value in B falls to 70 lx, the mean becomes 100 lx and U₀ becomes 0.700. The ratio still exceeds A’s, yet the aisle value and mean miss the original design intent.',
        'Measure the weakest area again in the virtual model and refine the grid. If the window patch represents twice the area of each other patch, A’s mean becomes (2 × 80 + 120 + 160)/4 = 110 lx. State your weights.'],
      task:'Model three equally weighted zones in a virtual row. Calculate U₀ using the lowest reading and the unrounded mean. Compare both layouts. Then scale every reading by the same factor.',
      controls:[['Window (lx)',75,0,500,1],['Centre (lx)',100,0,500,1],['Aisle (lx)',125,0,500,1]],
      ask:'Estimated uniformity U₀ (ratio)',unit:'',
      calculate:values=>{
        const mean=values.reduce((a,b)=>a+b,0)/3,minimum=Math.min(...values);
        if(!mean)return [null,'Every reading is zero. The mean is zero, so division is undefined. Change at least one zone to a positive value.'];
        return [minimum/mean,'The minimum is '+minimum+' lx and the mean is '+round(mean)+' lx. Divide the minimum by the unrounded mean. Compare the weakest seat separately before selecting a design.'];
      },
      cases:[[75,100,125],[90,100,110]],
      transfer:'Compare a row at 30, 30 and 30 lx with a row at 90, 100 and 110 lx. A fictional brief asks for at least 80 lx at each sampled zone. Defend a choice and name a missing check.',
      comparison:'Uniformity is 1.000 in the first case and 0.900 in the second. Only the second clears the 80 lx point requirement. A finer grid might reveal a darker region. Neither result measures glare or comfort.',
      quiz:[
        ['What is the estimated U₀ for equal patches at 60, 90 and 120 lx?',['0.667','0.500','0.750'],0,'The mean is 90 lx. The denominator is the mean, so use 60/90.'],
        ['All three positive readings double. What happens to U₀?',['It doubles','It stays the same','It halves'],1,'The minimum and mean scale by the same factor.'],
        ['Which observation most directly challenges a three-patch model?',['The centre has a label','The sums match','A deep shadow falls between samples'],2,'Sparse sampling can overstate the actual minimum. Refine both layouts at matching positions.']
      ]
    },
    {
      title:'Scene design and accessibility',
      hook:'How can someone tell which virtual scene is active without relying on colour?',
      refs:[['W3C · Use of Color, WCAG 2.2',wcag+'use-of-color.html'],['W3C · Contrast Minimum, WCAG 2.2',wcag+'contrast-minimum.html']],
      lesson:['Separate the scene from its controls',
        'Two scenes share one virtual row. Reading keeps the tray labels visible. Rest reduces the background light in the model. A designer uses a green dot for Reading and a blue dot for Rest. What remains when a learner cannot distinguish the two colours?',
        'Make the state explicit in text, for example “Reading selected”. Pair a meaningful label with a native control whose selected state is exposed to assistive technology. Provide keyboard access and visible focus. Use a user-triggered change and a static alternative. No flashing or live lamp control is needed.',
        'For ordinary text in this web interface, compare relative luminances on a 0 to 1 scale. Use (lighter + 0.05)/(darker + 0.05). WCAG 2.2 criterion 1.4.3 uses at least 4.5 to 1 for normal text in this case. Test the unrounded ratio. This check covers one aspect of screen text only.',
        'Relative luminance here is a normalized screen value. Tray illuminance is measured in lux. Do not put lux or raw RGB code values into the contrast formula. Cabin comfort, screen text contrast and access to a control are three different questions.'],
      worked:['Can a label rescue the switch?',
        'The Reading label has a light foreground of 0.40 and a dark background of 0.05. Its ratio is 0.45/0.10 = 4.5 to 1. For the Rest label, 0.39 against the same background gives 4.4 to 1. The second pair falls short.',
        'Revise Rest to 0.55 on 0.05. The ratio becomes 0.60/0.10 = 6 to 1. This revision addresses normal text contrast. It leaves the original colour-only state cue unresolved.',
        'Replace the dot-only display with a named scene selector and a visible status message. Test with the colour swatch hidden. Use the keyboard to select Rest and return to Reading. Record the words shown each time and whether focus stays visible.',
        'Try a near miss. A foreground of 0.399 on 0.05 gives 4.49 to 1. Rounding that to 4.5 before deciding would reverse the verdict. Retain the original inputs and state exactly which condition was checked.'],
      task:'Compare the two virtual controller labels. Use the supplied relative luminances to predict their text contrast. Then choose a scene with the keyboard and check the written status independently of the ratio.',
      controls:[['Text relative luminance',0.55,0,1,0.001],['Background relative luminance',0.05,0,1,0.001]],
      ask:'Predicted contrast ratio (enter the first number)',unit:'to 1',
      calculate:values=>{
        const hi=Math.max(...values),lo=Math.min(...values);
        const ratio=(hi+0.05)/(lo+0.05);
        const meets=2*(Math.round(hi*1000)+50)>=9*(Math.round(lo*1000)+50);
        return [ratio,'('+hi+' + 0.05) ÷ ('+lo+' + 0.05). The unrounded result '+(meets?'meets':'falls below')+' the 4.5 to 1 screen-text requirement. Check the written state and keyboard operation separately.'];
      },
      cases:[[0.55,0.05],[0.399,0.05]],
      transfer:'Write a handover note for a virtual Reading and Rest pair. Include your preferred row layout and evidence, a cue independent of colour, a keyboard test and one unverified claim. What would change your choice?',
      comparison:'For the worked row, B keeps 120 lx and raises the minimum to 110 lx. Name the active scene in text. Verify that selecting Rest and returning to Reading updates that text with visible keyboard focus. A finer grid could overturn the layout choice. The numbers alone cannot establish comfort.',
      quiz:[
        ['For normal text, which foreground meets 4.5 to 1 against 0.05?',['0.35','0.40','0.399'],1,'(0.40 + 0.05)/0.10 gives exactly 4.5. The 0.399 option gives 4.49.'],
        ['Which revision lets someone identify the selected scene without hue?',['A brighter green dot','A second shade of blue','A named choice and a written selected state'],2,'The label conveys the state independently of colour. Check keyboard access too.'],
        ['The text contrast is 6 to 1. What is justified?',['This pair meets the normal-text contrast check','The cabin suits every reader','The controller is fully accessible'],0,'A contrast calculation addresses this text pair only. Test interaction and scene effects independently.']
      ]
    }
  ];
  function round(x){return Number(x.toFixed(3))}
  const linkStyle='style="display:block;margin:1rem 0"';
  const inputStyle='style="width:100%;max-width:16rem;display:block;font:inherit;color:#fff;background:#091925;border:1px solid #9abaa9;padding:.65rem;box-sizing:border-box;border-radius:.5rem"';
  const intro=([title,...body])=>'<h1>'+title+'</h1><div class="read">'+body.map(p=>'<p>'+p+'</p>').join('')+'</div>';
  function unit(u,n){
    const id='EE105-M'+n;
    const link=(i,text)=>'<a class="ee-link" '+linkStyle+' href="#/lesson/EE105/'+id+'-L'+i+'">'+text+' →</a>';
    const get=key=>document.getElementById(id+'-'+key);
    const start='<section class="read"><h2>'+u.title+'</h2><p>'+u.hook+'</p>'+link(1,'Start module '+n)+link(4,'Check module '+n)+'</section>';
    function practice(){
      return `<h1>Compare two virtual settings</h1><p class="read">${u.task}</p>
        <form class="ai-form" id="${id}-lab" autocomplete="off">
          <fieldset><legend>Set up your calculation</legend>
          <div class="ee-actions"><button type="button" id="${id}-a">Use case A</button>
          <button type="button" id="${id}-b">Use case B</button></div>
          <p>These buttons replace the settings and clear the prediction. Download your result before changing a value.</p>
          ${u.controls.map(([label,value,min,max,step],j)=>`<label>${label}
            <input ${inputStyle} type="number" step="${step}" min="${min}" max="${max}" required value="${value}" name="v${j}"></label>
            <small>Range ${min} to ${max} · step ${step}</small>`).join('')}
          ${n===4?`<label>Virtual scene<select ${inputStyle} id="${id}-scene"><option>Reading</option><option>Rest</option></select></label>
          <p role="status" id="${id}-state">Reading selected</p>
          <p>The selector changes the written scene name only. The numbers model a separate screen label. Your browser colours stay fixed.</p>`:''}
          </fieldset>
          <label>${u.ask}<input ${inputStyle} type="number" min="0" step="any" name="prediction" required></label>
          <p>Give at least three decimal places for a repeating value. Accepted tolerance is ±0.0005. The comparison uses the unrounded model.</p>
          <button class="ee-primary">Check prediction</button>
        </form><section class="read" id="${id}-result"></section>`;
    }
    function assessment(){
      return `<h1>Defend your design decision</h1><p class="read">Three independent checks. Explain the transfer case in your own words. Only the selected answers are scored.</p>
        <form class="ai-form" id="${id}-check" autocomplete="off">
        ${u.quiz.map(([prompt,options],j)=>`<fieldset><legend>${j+1}. ${prompt}</legend>
          ${options.map((opt,k)=>`<label><input required type="radio" name="${id}-q${j}" value="${k}"> ${opt}</label>`).join('')}</fieldset>`).join('')}
        <label for="${id}-note">Transfer exercise · unscored<br>${u.transfer}</label>
        <textarea id="${id}-note" required rows="6" maxlength="1600"></textarea>
        <p>Leave out personal details. Your response stays on this page and in any text copy you download.</p>
        <button class="ee-primary">Check and compare</button></form>
        <section class="read" id="${id}-feedback"></section>`;
    }
    const portfolio=`<section class="read"><h2>Plan your virtual cabin portfolio</h2>
      <p>Use your records to document two scenes in a fictional row. Keep receptor positions and units explicit. Separate incident light, colour observations, layout statistics and screen accessibility. Include the original values, one change, the repeated calculation and a limitation. Credit the definitions and identify the fictional data.</p>
      <p>The catalogue calls for a native aircraft interior lighting scene with a design justification. If you have an authorised CabinLighting workspace, keep and reopen the editable scene there, compare the two states and record the actual settings you can verify. If unavailable, sketch the row as labelled text and list the native checks still outstanding. This page exports study notes only. A native project and formal review remain separate.</p></section>`;
    function layout(i){
      return [()=>intro(u.lesson),()=>intro(u.worked),practice,assessment][i-1]()+
        '<p class="read">'+notice+'</p>';
    }
    function after(i){
      const references=u.refs.map(([name,url])=>'<a class="ee-link" '+linkStyle+' href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+' ↗</a>').join('');
      return (i===4&&n===4?portfolio:'')+'<section class="read"><h2>Trace the evidence</h2>'+
        '<p>Use these references for definitions and scope. The numbers and scenarios are classroom examples.</p>'+references+
        (i>=3?'<p>Download before editing or leaving. Changes clear feedback. The text file stays on your device. No account or automatic saving is used.</p>':'')+
        (i>1?link(i-1,'Previous lesson'):'')+link(i===4?1:i+1,['Study the worked case','Try the guided practice','Take the self-check','Revisit the explanation'][i-1])+'</section>';
    }
    function result(box,label,lines,kind){
      const h=document.createElement('h2');
      h.tabIndex=-1;h.textContent=label;box.replaceChildren(h);
      for(const line of lines){
        const p=document.createElement('p');p.textContent=line;
        p.style.whiteSpace='pre-wrap';p.style.overflowWrap='anywhere';box.append(p);
      }
      const save=document.createElement('button');
      save.textContent='Download '+kind+' notes';
      save.onclick=()=>{
        const body=['Hephzibah Behulah University · '+id+(kind==='practice'?'-L3':'-L4'),u.title,notice,label,...lines,
          ...u.refs.map(pair=>pair.join(' · '))].join('\n\n');
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
        a.download=id+'-'+kind+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      };
      box.append(save);h.focus();
    }
    function mount(){
      const lab=get('lab'),test=get('check');
      if(lab){
        const box=get('result'),inputs=u.controls.map((_,j)=>lab.elements.namedItem('v'+j));
        const guess=lab.elements.namedItem('prediction'),scene=get('scene');
        for(const [j,key] of ['a','b'].entries())get(key).onclick=()=>{
          inputs.forEach((field,k)=>field.value=u.cases[j][k]);
          guess.value='';box.replaceChildren();inputs[0].focus();
        };
        lab.oninput=()=>{
          box.replaceChildren();
          if(scene)get('state').textContent=scene.value+' selected';
        };
        lab.onsubmit=e=>{
          e.preventDefault();
          const values=inputs.map(field=>field.valueAsNumber);
          const [value,explain]=u.calculate(values),predicted=guess.valueAsNumber;
          const lines=[u.task,...u.controls.map(([label],j)=>label+' · '+values[j]),
            ...(scene?['Selected scene · '+scene.value]:[]),u.ask+' · Prediction '+predicted,
            'Result · '+(value===null?'Undefined':round(value)+' '+u.unit),explain];
          result(box,value===null?'Check the denominator':Math.abs(predicted-value)<=0.000500000001?'Prediction matches':'Review your prediction',lines,'practice');
        };
      }
      if(test){
        const box=get('feedback'),note=get('note');
        test.oninput=()=>{note.setCustomValidity('');box.replaceChildren()};
        test.onsubmit=e=>{
          e.preventDefault();
          if(!note.value.trim()){note.setCustomValidity('Explain your decision before comparing it.');note.reportValidity();return}
          let score=0;
          const lines=u.quiz.map(([question,choices,key,why],j)=>{
            const choice=Number(test.elements.namedItem(id+'-q'+j).value);
            const ok=choice===key;if(ok)score++;
            return question+'\nYour answer · '+choices[choice]+'\n'+(ok?'Correct. ':'Review. Answer · '+choices[key]+'. ')+why;
          });
          result(box,score+'/3 · Self-check',[...lines,u.transfer,'Your unscored response\n'+note.value.trim(),
            'Compare your method · '+u.comparison,'Change any answer and check again to retry.'],'feedback');
        };
      }
    }
    return {start,layout,after,mount};
  }
  units.forEach((u,i)=>{window['EE105M'+(i+1)]=unit(u,i+1)});
})();
