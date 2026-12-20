// EE205 · Paper Comet is an invented illustrated cabin. All numbers are artwork parameters.
(() => {
  'use strict';
  const notice='Fictional studio exercise. Values describe graphic layers only. No aircraft functions, equipment, physical light levels or operational decisions are represented. Practice carries no credit.';
  const cie=['CIE · Spatial brightness','https://www.cie.co.at/eilvterm/17-22-060'];
  const svg=['W3C · SVG rendering model','https://www.w3.org/TR/SVG2/render.html'];
  const easing=['W3C · Easing functions','https://www.w3.org/TR/css-easing-1/'];
  const colour=['W3C · Use of Color','https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html'];
  const status=['W3C · Status Messages','https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html'];
  const verify=['NASA · Product verification methods','https://www.nasa.gov/reference/5-3-product-verification/'];
  const opening=[60,40,80],closing=[20,30,40];
  const zones=['Ceiling','Wall','Page'];
  const title=['Review','Prologue','Epilogue'];
  const fmt=x=>Number(x.toFixed(4));
  const valuesText=v=>v.map((x,i)=>zones[i]+' '+fmt(x)).join(' · ');
  function sample(end,time,curve){
    const u=time/100,f=curve===1?u:u*u;
    return opening.map((a,i)=>fmt(a+(end[i]-a)*f));
  }
  function choose([request,complete,current]){
    return complete&&current?request:0;
  }
  function audit([c,w,p,curve]){
    const end=[c,w,p],middle=sample(end,50,curve);
    const checks=end.map((x,i)=>[Math.abs(x-closing[i])<=5,zones[i]+' endpoint '+x+' against '+closing[i]+' ± 5']);
    checks.push([Math.abs(middle[2]-60)<=2,'Page midpoint '+middle[2]+' against 60 ± 2']);
    return checks;
  }
  const units=[
    {
      title:'Cabin zones and requirements',
      hook:'The illustrator has matched the average colour-layer setting. Why does the page still disappear into the wall?',
      refs:[svg,cie,colour],
      lesson:['Write a brief that can be challenged',
        'Paper Comet is a cutaway illustration of an imaginary cabin in a picture book. Its author wants the eye to travel from the ceiling to a page beside a window. Our three zones are Ceiling, Wall and Page, always in that order. Write a separate visual intention for each.',
        'Each number from 0 to 100 is a graphic overlay opacity in points. Divide by 100 for the SVG fraction. At zero the overlay is transparent. At 100 it is opaque over its shape. Different base colours and surrounding details can make equal settings look different.',
        'Recall EE105. A point on this drawing scale does not measure illuminance, perceived brightness or text contrast. The page illustration has no calibrated light data. We can check drawing settings exactly and still need a separate reader study to evaluate visual emphasis.',
        'The Prologue brief asks for 60, 40 and 80 points. Permit an absolute deviation of five points in each zone, including the boundary. Define the largest error as the maximum of the three absolute differences. A match requires that maximum to be at most five.',
        'Make an evidence row for each zone with intent, target, observed setting, signed difference and decision. Keep the signs to guide a revision. Use absolute differences to prevent errors in different directions cancelling.'],
      worked:['An average that conceals two misses',
        'The submitted Prologue reads 70, 30 and 80. The target and submission both sum to 180 and average 60. The signed differences are +10, −10 and 0. Their mean is zero, yet Ceiling and Wall each miss the brief.',
        'Absolute differences are 10, 10 and 0. Their mean is about 6.67, and the maximum is 10. The maximum directly tests our all-zone tolerance. A mean alone cannot say whether every zone is inside the band.',
        'A revision uses 65, 35 and 80. The largest error is now 5. All zones meet the numeric condition, including both boundary values. Compare the labelled drawing with the earlier one. Describe what changed and what a viewer would still need to judge.',
        'A third proposal uses 70, 40 and 80. Its mean absolute error is only 3.33 points. Explain why accepting it on that statistic would silently replace the original requirement.'],
      task:'Prologue targets are Ceiling 60, Wall 40 and Page 80. Inspect the artwork and predict the largest absolute deviation in points. The permitted band is ±5 for every zone.',
      controls:[['Ceiling opacity',70,0,100,5],['Wall opacity',30,0,100,5],['Page opacity',80,0,100,5]],
      cases:[[70,30,80],[65,35,80]],ask:'Largest absolute deviation (points)',unit:'points',
      calculate:v=>{
        const delta=v.map((x,i)=>x-opening[i]),peak=Math.max(...delta.map(Math.abs));
        return [peak,'Signed changes · '+valuesText(delta)+'. '+(peak<=5?'Every zone is in band.':'Review '+zones.filter((_,i)=>Math.abs(delta[i])>5).join(' and ')+'.')+' Opacity agreement cannot establish reader preference.'];
      },
      quiz:[
        ['At 60, 40 and 85, what is the maximum absolute difference?',['0','5','15'],1,'Only Page differs. Its five-point difference lies on the permitted boundary.'],
        ['Why can the mean signed difference hide a miss?',['Positive and negative changes cancel','Opacity has no numerical scale','Every zone uses the same base colour'],0,'A high Ceiling and low Wall can offset each other in a sum. Check each region.'],
        ['What can a perfect numeric match demonstrate?',['All viewers prefer it','Measured brightness is correct','The encoded zone settings agree with the brief'],2,'This is a graphic parameter check. Perception requires other evidence.']
      ],
      transfer:'Compare 60, 40, 90 with 65, 45, 85. Which has the smaller mean absolute error? Which satisfies the brief? Explain why your ranking depends on the specified metric.',
      comparison:'The first averages 10/3 points and the second averages 5. The first has a maximum of 10 and fails the zone condition. The second has a maximum of 5 and matches. Retain the requirement that determined your decision.'
    },
    {
      title:'Flight-phase scene sequences',
      hook:'Two picture-book transitions share both endpoint frames. Will a reader see the same middle illustration?',
      refs:[easing,svg],
      lesson:['Specify the frames between two chapters',
        'The word phase here means a chapter in the imaginary voyage. The animation brief moves from Prologue to Epilogue. It contains no real flight stages. Use still frames to examine the sequence at your own pace.',
        'The approved starting vector is 60, 40, 80 and the closing vector is 20, 30, 40. Let u be elapsed story time divided by total story duration, between zero and one. For each zone with starting value a and ending value b, compute a + (b − a) × f(u).',
        'In the linear version f(u) = u. In our second illustration f(u) = u². Both give zero at the start and one at the end. For interior samples the second curve advances a smaller fraction of the change. These mathematical choices belong to our story.',
        'Because both functions stay between zero and one, every interpolated setting lies between its endpoints. This is a useful range check. Equal numeric steps do not imply equal perceived changes. Use explicit captions and inspect samples without relying on motion or colour.',
        'Choose start, midpoint and end checks before comparing versions. Test at least one other fraction to challenge a proposed rule. An endpoint screenshot alone cannot identify the curve.'],
      worked:['Recover the missing middle frame',
        'At 50% story time u = 0.5. Linear progress is one half. Ceiling is 60 + (20 − 60) × 0.5 = 40. Wall is 35. Page is 80 + (40 − 80) × 0.5 = 60.',
        'The squared curve gives progress 0.25 at the same time. Ceiling is 50, Wall 37.5 and Page 70. The ten-point Page difference arises despite identical endpoints. Preserve both the time and the rule in the record.',
        'Suppose the illustrator asks when Page first reaches 50. Solve 50 = 80 − 40f. Then f = 0.75. Linear story time is 75%. For the squared curve u = √0.75, about 86.6%. A five-point sampling grid would show the first sampled value at or below 50 at 90%.',
        'Compare those two claims carefully. The calculated crossing describes the continuous rule. The observed crossing describes your available frames. Report the sampling interval with either estimate.'],
      task:'Move between Prologue (60, 40, 80) and Epilogue (20, 30, 40). Curve 1 is linear and curve 2 squares the elapsed fraction. Predict the Page setting. The illustration shows the sampled frame without autoplay.',
      controls:[['Elapsed story time (%)',50,0,100,5],['Curve (1 linear, 2 squared)',1,1,2,1]],
      cases:[[50,1],[50,2]],ask:'Page opacity at this time (points)',unit:'points',
      calculate:([t,k])=>{
        const v=sample(closing,t,k),f=(t/100)**k;
        return [v[2],'Progress '+fmt(f)+'. Page = 80 − 40 × '+fmt(f)+'. '+valuesText(v)+'. Compare the two curves at identical times before drawing a conclusion.'];
      },
      quiz:[
        ['Which sample distinguishes these curves?',['0%','100%','50%'],2,'They agree at both endpoints. Midpoint progress is 0.5 versus 0.25.'],
        ['At 25% of linear time, Page has moved how far from 80?',['25 points','10 points','40 points'],1,'One quarter of the total forty-point change is ten. The new value is 70.'],
        ['Which observation is consistent with both curves?',['Every setting stays between its endpoints','The midpoint always equals the arithmetic mean','The intermediate frames are identical'],0,'Both progress functions lie in the closed interval from zero to one.']
      ],
      transfer:'A captured Page setting is 70 and both endpoints are known. Can you identify the elapsed time without the curve? Give both possibilities and one check that would discriminate.',
      comparison:'Progress is (80 − 70)/40 = 0.25. This gives 25% time on the linear curve or 50% on the squared curve. Request the timestamp or compare a second frame at a known interior time.'
    },
    {
      title:'Controls and fail-safe concepts',
      hook:'The editor remembers the previous picture after a new scene record arrives incomplete. Which label can the reviewer trust?',
      refs:[status,colour,verify],
      lesson:['Make missing evidence visible',
        'This lesson explores fallback behaviour in a fictional drawing viewer. The only possible outputs are two picture-book illustrations and a plain Review card. The word fail-safe in the catalogue prompts a question about assumptions. We define a visible fallback for absent artwork data. No conclusion about real systems follows.',
        'Separate the requested illustration from the displayed one. Request 1 means Prologue and request 2 means Epilogue. Complete equals one only when all three artistic layers have values. Current equals one only when the picture and caption name the same revision. The flags are invented inputs for testing.',
        'Display the request only if both flags are one. In every other case, remove the coloured layers and show Review, code 0, with the missing conditions in text. Never label an older picture as the current request.',
        'Write the truth table before trying the viewer. For either request, the flag pairs 00, 01 and 10 give Review. Only 11 gives the requested illustration. There are eight combinations after counting both requests. A test set containing only complete artwork misses six of them.',
        'Use a written caption and status message as well as a visual change. Check keyboard navigation and consider a reader who cannot distinguish the two palettes. A correct state table alone cannot establish accessibility.'],
      worked:['Distinguish a request from a result',
        'An earlier illustration shows Prologue. The editor requests Epilogue with Complete = 1 and Current = 0. One drawing exists, but its caption belongs to a different revision. The expected output is Review, code 0.',
        'A faulty viewer using either flag instead of both would display Epilogue. A stale viewer might still show Prologue under the new title. Record the request, both flags, the observed illustration and the caption to distinguish these errors.',
        'Change only Current to 1. Both conditions now hold and the output is Epilogue, code 2. Repeat in reverse order. An implementation that retains the preceding picture when a flag drops will now be exposed.',
        'For a challenge, observe that 00 and 11 agree under both AND and OR. A suite with only those two pairs can look successful without telling the rules apart. Identify the two missing discriminating pairs.'],
      task:'Predict the displayed code for a requested drawing. Request 1 is Prologue, 2 is Epilogue. Both Complete and Current must be 1. Otherwise the viewer displays Review, code 0. Check the written result as well as the illustration.',
      controls:[['Requested drawing (1 or 2)',2,1,2,1],['Complete (0 no, 1 yes)',1,0,1,1],['Current (0 no, 1 yes)',0,0,1,1]],
      cases:[[2,1,0],[2,1,1]],ask:'Displayed code (0, 1 or 2)',unit:'display code',
      calculate:v=>{
        const out=choose(v);
        return [out,'Requested '+title[v[0]]+'. Displayed '+title[out]+'. '+(out?'Both evidence conditions hold.':(!v[1]?'Artwork incomplete. ':'')+(!v[2]?'Revision mismatch.':''))+' Record both names to distinguish an old image from the new decision.'];
      },
      quiz:[
        ['Request 1 with Complete 0 and Current 1. What appears?',['Review','Prologue','Epilogue'],0,'One missing condition is enough to withhold the picture.'],
        ['Which pair distinguishes AND from OR?',['11','10','00'],1,'Exactly one true input distinguishes the rules. OR accepts it while AND does not.'],
        ['Which check is most likely to reveal a stale picture?',['Only request complete scenes','Only read the requested name','Start with a visible scene, then invalidate one flag'],2,'Observe whether the old scene actually disappears and Review is named.']
      ],
      transfer:'Design two consecutive requests that isolate the Complete flag while keeping the request and revision constant. Include an observation independent of colour and a remaining uncertainty.',
      comparison:'Use Prologue with both flags true, then Prologue with only Complete false. The caption must change from Prologue to Review and the illustration must disappear. A keyboard or screen-reader check remains a separate observation.'
    },
    {
      title:'Simulation review and documentation',
      hook:'The final picture matches. Is the picture-book revision ready to defend at a critique?',
      refs:[verify,easing,colour],
      lesson:['Preserve an editable decision',
        'The editor fixes the opening at 60, 40, 80. The closing brief is Ceiling 20, Wall 30, Page 40, each with a five-point inclusive tolerance. One further requirement asks for a Page midpoint of 60 ± 2 points. This is the author’s graphic brief, independent of the earlier viewer logic test.',
        'Record the three closing values and one curve choice. The three endpoint comparisons and one midpoint comparison produce four findings. Agreement counts help locate discrepancies, but losing one required comparison cannot be offset by passing another.',
        'Keep the original file, a changed copy and an explanation of the change. Compare equivalent timestamps and use independently calculated expectations. A screenshot records a particular view. The editable parameters let another reviewer generate an unsampled frame.',
        'Examine how requirements interact. Under linear interpolation a closing Page value b gives a midpoint (80 + b)/2. The midpoint tolerance permits b from 36 to 44. The endpoint permits 35 through 45. Their intersection is 36 through 44. On the editor’s five-point grid only 40 satisfies both.',
        'For the squared curve the midpoint is 60 + b/4. The smallest endpoint in the allowed range, 35, gives 68.75. No allowed endpoint can meet the midpoint brief with this curve. State the reason before changing a setting.'],
      worked:['Isolate the curve change',
        'Revision A ends at 20, 30, 40 with the squared curve. The closing comparisons all agree. The Page midpoint is 70. Its ten-point difference exceeds the permitted two points, leaving three of four matches.',
        'Keep every endpoint fixed and revise only the curve to linear. The midpoint is now 60. All four comparisons agree. At 25% of story time the same revision should show 50, 37.5 and 70. Use this extra frame to check a reopened copy.',
        'Now test a nearby counterexample. Change only the closing Page value to 45. The endpoint remains in band. The linear midpoint becomes 62.5 and misses the upper bound by 0.5. Rounding before comparison could change a verdict in a different boundary case.',
        'Report the parameter revision, the precise discrepancy and the limits of the four checks. The review does not evaluate typography, perceived brightness, reader preference or behaviour with missing artwork. Include a separate review question for each concern you consider material.'],
      task:'Edit the closing illustration. Compare its three zones with 20, 30, 40 (±5 each) and Page at 50% story time with 60 (±2). The opening is fixed at 60, 40, 80. Curve 1 is linear and curve 2 is squared. Keep the two versions and document one change.',
      controls:[['Closing Ceiling',20,0,100,5],['Closing Wall',30,0,100,5],['Closing Page',40,0,100,5],['Curve (1 linear, 2 squared)',2,1,2,1]],
      cases:[[20,30,40,2],[20,30,40,1]],ask:'How many of the four comparisons agree?',unit:'of 4',
      calculate:v=>{
        const checks=audit(v);
        return [checks.filter(([ok])=>ok).length,checks.map(([ok,description])=>(ok?'Match · ':'Review · ')+description).join('\n')+'\nQuarter-time check · '+valuesText(sample(v.slice(0,3),25,v[3]))+'. Keep viewer behaviour and reader judgement separate.'];
      },
      quiz:[
        ['Which revision tests the curve alone?',['Change curve and closing Page','Keep endpoints fixed and change only the curve','Change the closing Ceiling'],1,'A one-factor comparison isolates the effect of interpolation.'],
        ['Linear closing Page 35 gives a midpoint of 57.5. What follows?',['Both Page checks pass','Both Page checks fail','Endpoint passes, midpoint fails'],2,'35 is on the endpoint boundary. The midpoint must be at least 58.'],
        ['What is the strongest evidence of editability?',['Reopen a file, change a parameter and independently reproduce the new frame','Save a screenshot','Report the total number of matches'],0,'Reconstruction and a controlled edit exercise the stored parameters. A single picture cannot.']
      ],
      transfer:'A colleague insists on the squared curve while retaining both Page constraints. Use the smallest allowed closing value to evaluate feasibility, then identify a question for the illustrator.',
      comparison:'The minimum possible squared midpoint is 60 + 35/4 = 68.75, above 62. No permitted closing Page value works. Ask which requirement should be reconsidered and document that decision before changing the brief.'
    }
  ];
  function picture(v){
    const [ceiling,wall,page]=v.map(x=>x/100);
    return `<svg viewBox="0 0 640 390" width="640" height="390" style="display:block;width:100%;height:auto;max-width:40rem;margin:.75rem auto" aria-hidden="true">
      <defs>
        <linearGradient id="ee205-sky" x2="0%" y2="100%"><stop stop-color="#293b7b"/><stop offset="1" stop-color="#f79987"/></linearGradient>
        <clipPath id="ee205-window"><rect x="368" y="106" width="155" height="166" rx="65"/></clipPath>
      </defs>
      <rect width="640" height="390" rx="36" fill="#121c39"/>
      <path d="M22 300V139Q22 76 100 76H551Q618 96 618 168V302Z" fill="#26315a"/>
      <path d="M22 300V139Q22 76 100 76H551Q618 96 618 168V302Z" fill="#9ccde9" opacity="${wall}"/>
      <path d="M38 104Q86 21 198 21H473Q565 21 596 104L560 81H80Z" fill="#334266"/>
      <path d="M38 104Q86 21 198 21H473Q565 21 596 104L560 81H80Z" fill="#ffe1a3" opacity="${ceiling}"/>
      <path d="M83 81H558" stroke="#fddc95" stroke-width="8" opacity="${ceiling}"/>
      <rect x="355" y="93" width="181" height="192" rx="78" fill="#131b35"/>
      <g clip-path="url(#ee205-window)">
        <rect x="368" y="106" width="155" height="166" fill="url(#ee205-sky)"/>
        <circle cx="472" cy="158" r="20" fill="#ffdfa1"/>
        <path d="M363 222L405 185L434 226L464 202L539 242V289H363Z" fill="#6a5a96"/>
        <path d="M360 256L430 218L470 235L535 210V289H360Z" fill="#284477"/>
        <path d="M402 148h14m-7-7v14m29 15h9m-4-5v10" stroke="white" stroke-width="3"/>
      </g>
      <path d="M59 348L40 179Q38 139 78 135H165Q196 135 205 183L233 297H277Q311 298 310 348Z" fill="#19233c"/>
      <path d="M70 322L54 176Q53 150 83 150H158Q184 150 189 185L216 307Z" fill="#4a5994"/>
      <rect x="44" y="128" width="142" height="68" rx="29" fill="#5f78b2"/>
      <path d="M65 173Q106 188 164 170M92 219L103 278" stroke="#a9b5de" fill="none" stroke-width="5"/>
      <rect x="68" y="295" width="232" height="57" rx="26" fill="#354579"/>
      <path d="M210 327H590L559 359H224Z" fill="#8c6358"/>
      <path d="M244 257Q300 239 354 262Q412 239 469 257L478 320Q414 307 354 333Q300 308 238 320Z" fill="#595578" stroke="#121c39" stroke-width="8"/>
      <path d="M244 257Q300 239 354 262Q412 239 469 257L478 320Q414 307 354 333Q300 308 238 320Z" fill="#fff1bc" opacity="${page}"/>
      <path d="M354 262V328M262 274L333 277M260 290L333 293M377 277L449 274M377 293L451 290" stroke="#353351" stroke-width="5" fill="none"/>
      <g fill="#101b33"><rect x="287" y="29" width="54" height="46" rx="13"/><rect x="253" y="146" width="54" height="46" rx="13"/><rect x="496" y="286" width="54" height="46" rx="13"/></g>
      <g font-size="32" fill="#fff" font-weight="bold" text-anchor="middle"><text x="314" y="63">C</text><text x="280" y="180">W</text><text x="523" y="320">P</text></g>
    </svg>`;
  }
  function preview(n,v,t){
    const out=choose(v);
    if(n===3&&!out)return '<p><strong>Review · illustration withheld</strong></p><p>Requested '+title[v[0]]+'. '+(!v[1]?'Artwork incomplete. ':'')+(!v[2]?'Revision mismatch.':'')+'</p>';
    const [name,frame]=n===1?['Prologue study',v]:
      n===2?['Story frame at '+v[0]+'%',sample(closing,v[0],v[1])]:
      n===3?[title[out],out===1?opening:closing]:
      ['Revision frame at '+t+'%',sample(v.slice(0,3),t,v[3])];
    return '<p><strong>'+name+'</strong></p>'+picture(frame)+
      '<p>C · ceiling above the seat, W · wall beside the window, P · open page on the table. The sky, seat and overlay colours stay fixed.</p>'+
      (n===2?'<p>Predict the numeric value before reading the frame values in the result.</p>':'<p>Opacity points · '+valuesText(frame)+'</p>');
  }
  function edit(lab,get,inputs,refresh,u,download){
    const file=get('open'),note=get('design'),msg=get('status'),time=get('frame');
    const format='EE205-artwork/1';
    let token=0;
    lab.addEventListener('input',()=>{token++;msg.textContent=''});
    get('save').onclick=()=>{
      if(!inputs.every(input=>input.reportValidity()))return;
      if(!note.value.trim()){msg.textContent='Add a design reason before downloading.';note.focus();return}
      const values=inputs.map(field=>field.valueAsNumber);
      const data={format,opening,closing:values.slice(0,3),curve:values[3],frame:Number(time.value),reason:note.value.trim()};
      download('artwork-'+values.join('-'),JSON.stringify(data,null,2),true);
      msg.textContent='Download requested. Preserve versions separately and check the reopened frame.';
    };
    file.onchange=async()=>{
      const f=file.files[0];if(!f)return;
      file.value='';const current=++token;
      try{
        if(f.size>32768)throw Error();
        const data=JSON.parse(await f.text());
        if(current!==token)return;
        if(data.format!==format||JSON.stringify(data.opening)!==JSON.stringify(opening)||
          !Array.isArray(data.closing)||data.closing.length!==3||!Number.isInteger(data.frame)||data.frame<0||data.frame>100||data.frame%5||
          typeof data.reason!=='string'||!data.reason.trim()||data.reason.length>1600)throw Error();
        const values=[...data.closing,data.curve];
        if(!values.every((x,j)=>Number.isInteger(x)&&x>=u.controls[j][2]&&x<=u.controls[j][3]&&
          (x-u.controls[j][2])%u.controls[j][4]===0))throw Error();
        inputs.forEach((field,j)=>field.value=values[j]);
        note.value=data.reason;time.value=data.frame;
        lab.elements.namedItem('prediction').value='';
        refresh();msg.textContent='Artwork reopened. Recheck the frame and make a fresh prediction.';
      }catch{if(current===token)msg.textContent='Cannot reopen this file. Choose an EE205 artwork JSON. The current drawing is unchanged.'}
    };
  }
  const linkStyle='style="display:block;margin:1rem 0"';
  const inputStyle='style="width:100%;max-width:16rem;display:block;font:inherit;color:#fff;background:#091925;border:1px solid #9abaa9;padding:.65rem;box-sizing:border-box;border-radius:.5rem"';
  const intro=([title,...body])=>'<h1>'+title+'</h1><div class="read">'+body.map(p=>'<p>'+p+'</p>').join('')+'</div>';
  function unit(u,n){
    const id='EE205-M'+n;
    const link=(i,text)=>'<a class="ee-link" '+linkStyle+' href="#/lesson/EE205/'+id+'-L'+i+'">'+text+' →</a>';
    const get=key=>document.getElementById(id+'-'+key);
    const start='<section class="read"><h2>'+u.title+'</h2><p>'+u.hook+'</p>'+link(1,'Start module '+n)+link(4,'Check module '+n)+'</section>';
    function practice(){
      return `<h1>Compare two cabin illustrations</h1><p class="read">${u.task}</p>
        <form class="ai-form" id="${id}-lab" autocomplete="off">
          <fieldset><legend>Set the fictional inputs</legend>
          <div class="ee-actions"><button type="button" id="${id}-a">Use case A</button>
          <button type="button" id="${id}-b">Use case B</button></div>
          <p>These buttons replace the settings and clear the prediction. Download your result before changing a value.</p>
          ${u.controls.map(([label,value,min,max,step],j)=>`<label>${label}
            <input ${inputStyle} type="number" step="${step}" min="${min}" max="${max}" required value="${value}" name="v${j}"></label>
            <small>Range ${min} to ${max} · step ${step}</small>`).join('')}

          </fieldset>
          ${n===4?`<fieldset><legend>Reopenable illustration</legend>
          <label>Preview time (%)<input type="range" min="0" max="100" step="5" value="50" style="width:100%" id="${id}-frame"></label>
          <label for="${id}-design">Design reason and limitation · leave out personal details</label>
          <textarea id="${id}-design" rows="4" maxlength="1600"></textarea>
          <button type="button" id="${id}-save">Download editable illustration</button>
          <p>Save before using a preset or opening a file. These actions replace your design fields. Kept results remain in the comparison log. A file includes the illustration settings, preview time and design reason.</p>
          <label>Reopen artwork JSON<input type="file" accept=".json,application/json" style="max-width:100%" id="${id}-open"></label>
          <p role="status" id="${id}-status"></p></fieldset>`:''}
          <div role="status" id="${id}-view"></div>
          <label>${u.ask}<input ${inputStyle} type="number" min="0" step="0.0001" name="prediction" required></label>
          <p>Use the exact result, with up to four decimal places. Keep the first result before changing a field.</p>
          <button type="submit" class="ee-primary">Check prediction</button>
        </form><section class="read" id="${id}-result"></section>
        <section class="read"><h2>Revision log</h2><p>Keep a result, change one assumption and check again. Explain why the two outcomes differ or agree. This log stays in the current lesson until you leave it.</p>
        <p id="${id}-count" role="status">No results kept.</p>
        <label for="${id}-revision">Reason for the change and one limitation. Omit personal details.</label>
        <textarea ${inputStyle} id="${id}-revision" maxlength="1600" rows="4"></textarea>
        <button type="button" id="${id}-pair" disabled>Download comparison</button>
        <button type="button" id="${id}-clear" disabled>Clear kept results</button>
        <div id="${id}-history"></div></section>`;
    }
    function assessment(){
      return `<h1>Defend your design evidence</h1><p class="read">Three independent checks. Explain the transfer case in your own words. Only the selected answers are scored.</p>
        <form class="ai-form" id="${id}-check" autocomplete="off">
        ${u.quiz.map(([prompt,options],j)=>`<fieldset><legend>${j+1}. ${prompt}</legend>
          ${options.map((opt,k)=>`<label><input required type="radio" name="${id}-q${j}" value="${k}"> ${opt}</label>`).join('')}</fieldset>`).join('')}
        <label for="${id}-note">Transfer exercise · unscored<br>${u.transfer}</label>
        <textarea id="${id}-note" required rows="6" maxlength="1600"></textarea>
        <p>Leave out personal details. Your response stays on this page and in any text copy you download.</p>
        <button class="ee-primary">Check and compare</button></form>
        <section class="read" id="${id}-feedback"></section>`;
    }
    const portfolio=`<section class="read"><h2>Assemble your scene justification</h2>
      <p>Reopen the original and revised artwork in module 4 guided practice. Keep both editable files, one identical-time comparison, one additional frame, the three zone checks and the written viewer test. Explain which requirement prompted your change and which reader question still needs evidence. Credit the definitions and distinguish observation from inference.</p>
      <p>The catalogue calls for a native aircraft interior lighting scene and design justification. These local illustrations support the design study. They use a course-specific format with no verified native exchange. A native project and formal assessment remain separate.</p></section>`;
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
    function download(kind,body,json=false){
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([body],{type:json?'application/json':'text/plain;charset=utf-8'}));
      a.download=id+'-'+kind+(json?'.json':'.txt');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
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
        download(kind,body);
      };
      box.append(save);h.focus();
    }
    function mount(){
      const lab=get('lab'),test=get('check');
      if(lab){
        const box=get('result'),inputs=u.controls.map((_,j)=>lab.elements.namedItem('v'+j));
        const guess=lab.elements.namedItem('prediction');
        const kept=[],history=get('history'),pair=get('pair'),note=get('revision');
        const update=()=>{
          pair.disabled=kept.length!==2||!note.value.trim();
          get('clear').disabled=!kept.length;
          get('count').textContent=kept.length===2?(note.value.trim()?'Comparison ready.':'Two results kept. Add your explanation to download the comparison.'):kept.length?'First result kept. Change a setting and keep the next result.':'No results kept.';
        };
        note.oninput=update;
        get('clear').onclick=()=>{
          kept.length=0;history.replaceChildren();note.value='';box.replaceChildren();update();inputs[0].focus();
        };
        pair.onclick=()=>{
          if(kept.length!==2||!note.value.trim())return;
          download('comparison',['Hephzibah Behulah University · '+id+'-L3',u.title,notice,
            ...kept.map((record,i)=>'Run '+(i+1)+'\n'+record.text),
            'Revision rationale\n'+note.value.trim(),...u.refs.map(pair=>pair.join(' · '))].join('\n\n'));
        };
        const refresh=()=>{
          box.replaceChildren();
          get('view').innerHTML=inputs.every(field=>field.validity.valid)?
            preview(n,inputs.map(field=>field.valueAsNumber),n===4?Number(get('frame').value):0):
            '<p>Complete every setting within its range to restore the illustration.</p>';
        };
        if(n===4)edit(lab,get,inputs,refresh,u,download);
        refresh();
        for(const [j,key] of ['a','b'].entries())get(key).onclick=()=>{
          inputs.forEach((field,k)=>field.value=u.cases[j][k]);
          guess.value='';if(n===4){get('design').value='';get('frame').value='50'}lab.dispatchEvent(new Event('input'));inputs[0].focus();
        };
        lab.oninput=e=>{if(e.target===guess||e.target===get('design'))box.replaceChildren();else refresh()};
        lab.onsubmit=e=>{
          e.preventDefault();
          const values=inputs.map(field=>field.valueAsNumber);
          const [value,explain]=u.calculate(values),predicted=guess.valueAsNumber;
          const lines=[u.task,...u.controls.map(([label],j)=>label+' · '+values[j]),
            ...(n===4?['Design reason · '+(get('design').value.trim()||'Not recorded'),'Preview time · '+get('frame').value+'%']:[]),
            u.ask+' · Prediction '+predicted,
            'Result · '+value+' '+u.unit,explain];
          const label=predicted===value?'Prediction matches':'Review your prediction';
          result(box,label,lines,'practice');
          if(kept.length===2)return;
          if(kept.length&&kept[0].key===values.join(',')){
            get('count').textContent='Change at least one model input for a second result.';return;
          }
          const keep=document.createElement('button');keep.type='button';keep.textContent='Keep this result';
          keep.onclick=()=>{
            const text=[label,...lines].join('\n');
            kept.push({key:values.join(','),text});
            const details=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('p');
            summary.textContent='Run '+kept.length+' · '+value+' '+u.unit;
            body.textContent=text;body.style.whiteSpace='pre-wrap';body.style.overflowWrap='anywhere';
            details.append(summary,body);history.append(details);
            keep.remove();update();summary.focus();
          };
          box.append(keep);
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
  units.forEach((u,i)=>{window['EE205M'+(i+1)]=unit(u,i+1)});
})();
