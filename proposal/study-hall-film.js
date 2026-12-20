// EV104-M2-L1 · production-only 1080 × 1920 Canvas renderer. No campus registration.
// See docs/faculties/ev104-study-hall-film.md for the two required reference gates.
// Load renderer.js, decode assets/hb-official.jpg, then use StudyHallFilm.drawFrame(ctx, seconds, logo).
// renderVisual yields a silent REVIEW file. Do not publish it. For withVoice load narration.js
// and registered MediaBunny AAC tools. Provide 42 approved mono 24 kHz Float32Array clips.
// Check full spoken mix, acting, branding, timed captions and encoded duration before release.
(function(root) {
  'use strict';
  const id='EV104-M2-L1', fps=30, width=1080, height=1920, beat=4, rate=24000;
  const cues=[
    ["The chair that solves nothing","Buy a chair?","Would you buy another chair","for this study hall?"],
    ["The chair that solves nothing","One more chair","Mina has found a spare.","Watch the reader."],
    ["The chair that solves nothing","The line slips","The rehearsal starts.","There goes the same line again."],
    ["The chair that solves nothing","A seat is available","A chair gives our reader","somewhere to sit."],
    ["The chair that solves nothing","What is missing?","What would help them finish","that paragraph?"],
    ["The chair that solves nothing","Uninterrupted reading","Try describing the need first.","Reading without interruptions."],
    ["Who answered?","20 visitors","On Tuesday, twenty adults","visited this fictional centre."],
    ["Who answered?","12 replies","Twelve returned a card.","Each chose one priority."],
    ["Who answered?","8 quiet • 3 materials","Eight picked quiet reading.","Three wanted help finding materials."],
    ["Who answered?","1 longer hours","One chose longer hours.","Whose views are missing?"],
    ["Who answered?","8 missing replies","Eight visitors gave no answer.","Others may have missed Tuesday."],
    ["Who answered?","Unknown priorities","Neither group’s preferences","appear on these cards."],
    ["A denominator changes the claim","Two thirds","Mina says two thirds","chose quiet reading."],
    ["A denominator changes the claim","Of which group?","Two thirds of which group?"],
    ["A denominator changes the claim","8 of 12 replies","Eight of twelve respondents.","That’s two thirds."],
    ["A denominator changes the claim","Response rate","The response rate uses","a different denominator."],
    ["A denominator changes the claim","12 of 20 = 60%","Twelve replies from twenty visitors","give sixty percent."],
    ["A denominator changes the claim","When?","Neither figure tells us","when people needed a seat."],
    ["One rush or two waves?","8 together • 4 seats","Imagine all eight ask together.","Four quiet seats are available."],
    ["One rush or two waves?","How many wait?","How many people would wait?"],
    ["One rush or two waves?","4 would wait","Four. Now let four finish","before the next four arrive."],
    ["One rush or two waves?","Two waves • 0 wait","Same eight requests.","This time nobody waits."],
    ["One rush or two waves?","Same eight requests","We changed the timing.","The cards stayed exactly the same."],
    ["One rush or two waves?","Estimated only","Both results are estimates.","Nobody recorded a queue."],
    ["The folding wall","Approval needed","The supervisor could approve","moving the rehearsal next door."],
    ["The folding wall","4 + 2 proposed","That would free two more","quiet places."],
    ["The folding wall","How many wait?","Assume eight requests arrive","together again. How many wait?"],
    ["The folding wall","2 would wait","Six places leave two waiting."],
    ["The folding wall","Check next door","The move still needs approval.","Look beyond the reading room."],
    ["The folding wall","Who else?","What happens to the people","who came to rehearse?"],
    ["The empty seat","5 requests • 6 places","Picture a supervised trial.","Five readers ask at once."],
    ["The empty seat","1 spare • Success?","One quiet seat stays empty.","Has the change worked?"],
    ["The empty seat","2 lose access","Look next door. Two people","lose access to rehearsal."],
    ["The empty seat","Hold the stamp","Mina puts down her stamp.","Check both groups."],
    ["The empty seat","Match the times","Count unmet requests at matching","times before and during the trial."],
    ["The empty seat","One trial only","One quiet evening cannot tell us","what usually happens."],
    ["A decision worth revising","Restore four places","If people lose access,","restore the layout and reconsider."],
    ["A decision worth revising","Change the hour?","Could a later quiet hour","protect both activities?"],
    ["A decision worth revising","7 requests • 6 seats","Your turn. Seven requests arrive","together for six places."],
    ["A decision worth revising","How many wait?","How many wait? What else","would you check?"],
    ["A decision worth revising","1 would wait","One waits. Check access","to rehearsal as well."],
    ["A decision worth revising","Name an assumption","Write a recommendation.","Name one assumption you would test."]
  ].map(([title,display,...lines],i)=>Object.freeze({
    number:i+1, start:i*beat, end:(i+1)*beat, title, display,
    lines:Object.freeze(lines), text:lines.join(' ')
  }));
  Object.freeze(cues);
  const duration=cues.length*beat;
  const time=s=>new Date(s*1000).toISOString().slice(11,23);
  const vtt='WEBVTT\n\n'+cues.filter(c=>c.text).map(c=>
    time(c.start)+' --> '+time(c.end)+'\n'+c.lines.join('\n')+'\n').join('\n');
  const transcript=cues.map(c=>c.text||'\n\n').join(' ').replace(/ *\n\n */g,'\n\n');
  const narration=cues.map(c=>c.text?Object.freeze({
    cue:c.number,text:c.text,start:c.start+0.1,limit:beat-0.2
  }):null);
  Object.freeze(narration);
  const clamp=x=>Math.max(0,Math.min(x,1));
  function smooth(x){x=clamp(x);return x*x*(3-2*x)}
  function at(seconds) {
    if(!Number.isFinite(seconds)||seconds<0||seconds>=duration) throw RangeError('Outside study hall timeline');
    return cues[Math.floor(seconds/beat)];
  }

  function drawFrame(ctx,seconds,logo) {
    const cue=at(seconds), n=cue.number, t=seconds-cue.start;
    if(!(logo?.naturalWidth>0&&logo.naturalHeight>0))throw Error('Decode assets/hb-official.jpg first');
    const ink='#142e3b',deep='#102731',paper='#fff4d9',gold='#ffc14e',teal='#096560',
      mint='#92e5c4',coral='#a83432',orange='#ef7542',skin='#a85839',light='#cf7954',hair='#34243b';
    const p=smooth(t/1.6),wave=Math.sin(seconds*3.1),ask=[5,10,14,20,27,30,32,40].includes(n);
    const rect=(x,y,w,h,color,r=8)=>{
      ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
    };
    const oval=(x,y,rx,ry,c)=>{
      ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
    };
    const line=(pts,c,w=3)=>{
      ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
      pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
    };
    const txt=(s,x,y,size,c=ink,max=400,weight=700)=>{
      ctx.fillStyle=c;ctx.font=weight+' '+size+'px Arial, sans-serif';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(s),x,y,max);
    };
    const center=(s,y,size=23,c=ink)=>txt(s,254,y,size,c,389);
    function tag(s,x,y,w,c=ink,fg=paper,size=19){
      rect(x-w/2,y-18,w,36,c,7);txt(s,x,y+1,size,fg,w-12);
    }

    ctx.save();
    try {
      ctx.setTransform(2,0,0,2,0,0);
      ctx.lineCap='round';ctx.lineJoin='round';
      rect(0,0,540,960,deep,0);
      for(let j=0;j<13;j++)line([[0,205+j*52],[540,92+j*52]],'#173742',2);
      rect(27,42,455,71,ink,14);
      txt('EVANGELIST  /  EV104',340,66,17,mint,243);
      txt('FICTIONAL STUDY HALL',340,91,16,paper,240);
      center(cue.title,147,27,paper);
      rect(34,179,446,301,'#aa5635',22);
      rect(34,173,446,300,gold,22);
      rect(41,180,432,286,paper,16);
      if(n<=6)reading();
      else if(n<=18)cards();
      else if(n===35||n===36||n===38||n===42)notebook();
      else model();
      mina();
      rect(29,698,451,94,'#091625',13);
      cue.lines.forEach((s,i)=>center(s,cue.lines.length===1?746:728+i*34,22,paper));
      // Fixed branding is composited last on every frame, including the holds.
      const fit=Math.min(153/logo.naturalWidth,55/logo.naturalHeight);
      const w=logo.naturalWidth*fit,h=logo.naturalHeight*fit;
      ctx.drawImage(logo,121-w/2,77-h/2,w,h);
      rect(27,817,455,49,ink,9);
      txt('HEPHZIBAH BEHULAH UNIVERSITY',254,842,18,gold,409);
      txt(id+'    /    '+String(n).padStart(2,'0')+' of 42',254,888,15,mint,330);
    } finally {ctx.restore()}


    function chair(x,y,color) {
      for(const d of [-17,17])line([[x+d,y],[x+d*1.25,y+27]],ink,5);
      rect(x-22,y-33,44,32,color,8);
      rect(x-26,y-3,52,10,ink,4);
      line([[x-12,y-23],[x+12,y-23]],paper,3);
    }
    function reading(){
      const shake=n>=3&&n<6?Math.sin(seconds*9)*3:0;
      const x=102+79*smooth((seconds-2)/4);
      tag('TUESDAY  /  STUDY HOUR',254,212,306);
      rect(64,244,218,156,'#f3d9ac',12);
      rect(293,244,154,156,'#eeb597',12);
      chair(x,355,teal);
      for(const d of [-22,22])oval(x+d,383,5,5,ink);
      if(n===1)line([[x-22,349],[x-33,349],[x-33,307]],orange,5);
      if(n>=2){
        const y=295+shake+(1-p)*(n===2?-10:0);
        oval(x,y-6,32,32,hair);oval(x,y,28,28,light);
        for(const d of [-10,10])line([[x+d-4,y],[x+d+3,y+1]],ink,3);
        rect(x-45,319,90,42,teal,7);
        line([[x,324],[x,360]],mint,3);
        for(let i=0;i<3;i++)line([[x-36,329+i*10],[x-8,329+i*10]],paper,2);
        const row=n===6?Math.floor(t*.72):Math.floor(seconds%2);
        line([[x+7,329+row*10],[x+34,329+row*10]],gold,4);
      }
      for(const j of [0,1]){
        const a=341+56*j,b=317+(j?wave:-wave)*5;
        oval(a,b-14,19,19,j?light:skin);rect(a-19,b+6,38,53,j?teal:coral,11);
        line([[a,b+21],[a-17,b+16],[a-27,b-8+wave*11]],ink,6);
        rect(a-34,b-18+wave*11,18,23,paper,2);
      }
      if(shake)for(let i=0;i<3;i++){
        const d=(seconds*.65+i/3)%1;
        txt('♪',316-77*d,269+23*d,21,coral);
      }
      center(n<3?'Reader              Rehearsal':n<6?'Back to the same line…':'Need · read without interruption',430,20,teal);
    }
    function cards(){
      tag(n<13?'TUESDAY  /  20 VISITORS':n<=15?'PRIORITY CARDS':'PARTICIPATION',254,211,305);
      const group=n===14?p:n===15?1-p:n>=16?1:0;
      if(n>=13){
        rect(90,240,194+127*group,158,'#f0ab39',13);
        rect(95,245,184+127*group,148,paper,9);
      }
      for(let i=0;i<20;i++){
        const x=121+65*Math.floor(i/4),y=264+(i%4)*37;
        const returned=i<12&&n>=8;
        const detail=n>=9&&i<11||n>=10&&i===11;
        const flip=n===8&&i<12?Math.abs(Math.cos(Math.PI*smooth(t*.69-i*.14))):1;
        const w=2+42*flip;
        rect(x-w/2,y-14,w,28,returned?i<8?teal:i<11?coral:ink:'#dfc998',5);
        if(flip>.55)txt(returned?(detail?(i<8?'Q':i<11?'M':'H'):'✓'):n>=11?'?':i+1,x,y+1,17,returned?paper:ink,37);
      }
      center(n<8?'One token per visitor':n===8?'12 returned a card':n<=12?'Q Quiet   M Materials   H Hours':n<=14?'Which group?':n===15?'Quiet ÷ replies':n<=17?'Replies ÷ visitors':'Arrival times unknown',430,19,teal);
    }
    function model(){
      const trial=n>=31&&n<=34,final=n>=39;
      const cap=n<=25||n===37?4:6;
      const count=trial?5:final?7:n===37||n===25||n===26?0:8;
      const second=n===21&&t>=2||n>=22&&n<=24;
      const reveal=n===21&&t<2||n>=28&&n<=30||n===41;
      tag(second?'IF  /  SEPARATE ARRIVALS':trial?'IMAGINED TRIAL':n===37?'ORIGINAL LAYOUT':final?'IF  /  YOUR TURN':n<=24?'IF  /  PAPER MODEL':'IF  /  PROPOSED MOVE',254,210,310,teal);
      const base=cap===4?120:87,step=cap===4?89:57;
      for(let i=0;i<cap;i++){
        const x=base+i*step;
        if(i>=4&&!trial&&!final){
          for(let k=0;k<4;k++)line([[x-22+k*12,253],[x-17+k*12,253]],coral,3);
        }
        chair(x,297,i<4?teal:orange);
      }
      const ticket=(x,y,j)=>{
        rect(x-17,y-15,34,30,ink,5);
        rect(x-15,y-13,30,26,gold,4);
        txt(j,x,y+1,17,ink,26);
      };
      if(second){
        // Reset the model before replaying the eight requests with different timing.
        // Leave all four chairs visibly empty for 15 frames between groups.
        const elapsed=seconds-82;
        if(elapsed<.5){
          center('Reset the room',423,20,teal);
        }else if(elapsed<2.5){
          const y=278+105*(1-smooth((elapsed-.5)/.65)+smooth((elapsed-1.65)/.85));
          for(let i=0;i<4;i++)ticket(base+i*step,y,i+1);
          center(elapsed<1.65?'First four arrive':'First four leave',423,20,teal);
        }else if(elapsed<3){
          center('All four seats free',423,20,teal);
        }else{
          const y=383-105*smooth((elapsed-3)/1.1);
          for(let i=0;i<4;i++)ticket(base+i*step,y,i+5);
          center(elapsed<4.1?'Next four arrive':'Two separate waves',423,20,teal);
        }
        return;
      }
      const start=n<=21?80:n<=30?108:final?160:120;
      for(let i=0;i<count;i++){
        const x0=85+i*46;
        const q=smooth((seconds-start-i*.07)/1.25);
        const x1=i<cap?base+i*step:254+(i-cap-(count-cap-1)/2)*49;
        ticket(x0+(x1-x0)*q,368+q*(i<cap?-90:0),i+1);
      }
      if(n===25||n===26){
        const x=150+203*(n===25?smooth(t*.4):1);
        line([[129,350],[385,350]],'#c5aa87',4);
        rect(x-56,329,112,42,coral,8);txt('Rehearsal',x,350,18,paper,105);
        txt('Here',142,398,19);txt('Next door',351,398,19);
        center('PROPOSED   /   APPROVAL NEEDED',437,17,coral);
      }else if(trial&&n>=33){
        const lift=smooth(t/1.15);
        rect(75,346,363,93,'#f1d4b0',12);
        txt('Rehearsal',158,390,21,ink,137);
        for(let j=0;j<2;j++){
          const x=300+j*70;
          rect(x-25,364,50,53,coral,7);
          txt('♪',x,389,27,paper);
        }
        if(n===33&&lift<1)rect(234,346,202,Math.max(.1,92*(1-lift)),ink,7);
      }else if(trial){
        rect(75,346,363,93,'#f1d4b0',12);
        txt('Rehearsal',158,390,21,ink,137);
        rect(234,346,202,92,ink,7);
        txt('?',335,392,29,gold);
      }
      else if(n===37)center('Check both activities again',418,20);
      else center(reveal?'Waiting for quiet places':n===29||n===30?'Where does rehearsal go?':'Request tickets',430,20,ink);
    }
    function notebook(){
      tag(n===38?'ALTERNATIVE':n===42?'YOUR RECOMMENDATION':'MATCH THE TIME',254,214,309);
      for(let i=0;i<2;i++){
        const y=293+i*83;
        rect(66,y-32,377,64,i?'#f7d0ac':'#c6ebd6',9);
        txt(i?'Rehearsal':'Reading',137,y,20,ink,135);
        txt(n===38?(i?'Earlier?':'Later?'):n===42?(i?'Access?':'1 waiting'):'Before   /   During',324,y,19,ink,226);
      }
      const x=89+311*smooth(t/3.6);
      line([[85,422],[x,422]],teal,3);
      line([[x,422],[x+23,399]],coral,8);
    }
    function mina(){
      const surprised=[3,4,11,33,34].includes(n);
      const pleased=[2,6,15,17,22,28,31,41,42].includes(n);
      const stamp=n>=31&&n<=34;
      const x=132+wave*3+9*Math.sin(seconds*.79),y=559+3*Math.sin(seconds*2.7)-(surprised?8*Math.sin(Math.PI*p):0);
      rect(42,655,425,26,'#bc6740',10);
      rect(229,502,240,153,'#f2d6a5',14);
      rect(236,509,226,137,paper,10);
      txt(n<=6?'MINA’S QUESTION':n<=18?'EVIDENCE':n===21&&t>=2?'PREVIOUS RUSH':n<31?'MODEL':n<37?'TRIAL':'DECISION',349,536,17,teal,200);
      line([[251,553],[448,553]],'#d9b786',2);
      txt(cue.display,stamp?360:349,580,22,ink,stamp?185:207);
      if(ask){
        for(let i=0;i<4;i++)oval(309+27*i,618,7,7,t>i?coral:'#dec597');
      }else if(stamp){
        txt(n>32?'REVIEW':'SUCCESS?',352,617,17,coral,175);
      }else if(![1,2,8,15,17,21,22,25,26,28].includes(n)){
        const cursor=273+145*smooth(t*.45);
        line([[273,617],[cursor,617]],teal,3);
      }
      // Saffron apron, swept curls, hoop earrings and an expressive face.
      rect(x-54,y+41,112,74,teal,27);
      rect(x-33,y+63,70,53,gold,8);
      for(const d of [-26,26])line([[x+d,y+48],[x+d,y+71]],gold,8);
      txt('MINA',x+2,y+91,15,ink,60);
      rect(x-14,y+28,28,29,skin,8);
      oval(x,y-6,58,56,hair);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/7;
        oval(x-47*Math.cos(a),y-13-41*Math.sin(a),17,17,hair);
      }
      oval(x+2,y+4,45,46,light);
      for(const d of [-44,48]){
        oval(x+d,y+10,9,12,light);
        oval(x+d,y+23,6,9,gold);oval(x+d,y+23,3,6,hair);
      }
      oval(x-18,y-37,29,13,hair);
      line([[x-46,y-32],[x-27,y-49],[x+6,y-54],[x+35,y-45]],orange,6);
      const blink=seconds%3.61<.115;
      for(const j of [0,1]){
        const u=x-15+35*j,v=y+2;
        const lift=surprised?8:ask&&!j?7:0;
        line([[u-10,v-17-lift],[u,v-20-lift],[u+9,v-18-lift]],hair,3);
        if(blink)line([[u-9,v],[u+9,v]],hair,3);
        else{
          oval(u,v,12,surprised?14:10,paper);
          const pupil=u+(ask?0:4);
          oval(pupil,v-2,6,8,hair);oval(pupil+2,v-5,2,2,paper);
        }
      }
      oval(x-26,y+16,7,3,'#e69374');oval(x+30,y+16,7,3,'#e69374');
      if(surprised)oval(x+5,y+29,6,9,hair);
      else line([[x-9,y+26],[x+3,y+(pleased?33:28)],[x+15,y+(ask?22:26)]],hair,3);
      if(ask||surprised)txt(ask?'?':'!',x+66,y-40+wave*5,33,gold,28);
      // A prop changes with the evidence. The stamp stops before touching the page.
      const pencil=n>=35||n===11||n===12;
      const pulling=[1,2,8,15,17,21,22,25,26,28].includes(n);
      const travel=n<=2?smooth((seconds-2)/4):smooth(t/2.5);
      if(pulling){
        line([[249,616],[382,616]],'#bc9b71',5);
        for(let i=0;i<4;i++)oval(249+i*44,616,4,4,ink);
        rect(247+72*travel,604,30,24,teal,7);
      }
      const hx=pulling?259+72*travel:stamp?230:ask?214:pencil?254+17*wave:205+5*wave;
      const hy=pulling?616:stamp?(n===31?602-25*p:n===32?577+12*p:n===33?589-76*p:513+108*p):ask?576+5*wave:pencil?618+2*wave:559+9*wave;
      const elbow=[pulling?(x+40+hx)/2:x+56,642+wave*3];
      line([[x+41,y+58],elbow,[hx,hy]],teal,24);
      line([[x-40,y+58],[x-55,640],[x-32,659]],teal,22);
      oval(x-29,661,12,10,light);
      if(ask&&!stamp){
        for(let i=0;i<4;i++)line([[hx,hy],[hx-14+9*i,hy-19+(i%2)*3]],light,7);
      }else if(stamp){
        rect(hx-8,hy-14,16,39,coral,6);
        rect(hx-24,hy+18,48,13,ink,4);
      }else if(pencil){
        line([[hx-11,hy-20],[hx+19,hy+10]],orange,7);
        line([[hx+19,hy+10],[hx+24,hy+15]],ink,3);
      }else if(!pulling)line([[hx,hy],[hx+5,hy-22]],light,9);
      oval(hx,hy,12,12,light);
      if(pulling)oval(hx,hy,7,7,gold);
    }
  }
  function mixVoice(clips){
    if(!Array.isArray(clips)||clips.length!==cues.length)throw Error('Supply 42 voice slots');
    const mix=new Float32Array(duration*rate);
    for(const [i,slot] of narration.entries()){
      const clip=clips[i];
      if(!slot){
        if(clip!=null)throw Error('Keep hold silent at cue '+(i+1));
        continue;
      }
      if(!(clip instanceof Float32Array)||clip.length>rate*slot.limit)
        throw Error('Check voice format or timing at cue '+slot.cue);
      let peak=0;
      for(const sample of clip){
        if(!Number.isFinite(sample)||Math.abs(sample)>=1)throw Error('Invalid level at cue '+slot.cue);
        peak=Math.max(peak,Math.abs(sample));
      }
      if(peak<=.01)throw Error('Missing speech at cue '+slot.cue);
      mix.set(clip,Math.round(slot.start*rate));
    }
    return mix;
  }
  async function withVoice(visual,clips,media){
    if(typeof root.narratedMaster!=='function'||!media)throw Error('Load narration.js and the production audio tools');
    return root.narratedMaster(media,visual,mixVoice(clips));
  }
  async function renderVisual(logo,progress=()=>{}){
    if(typeof root.packVideo!=='function')throw Error('Load renderer.js first');
    if(!root.VideoEncoder||!root.VideoFrame)throw Error('Use a production origin with WebCodecs and AVC');
    const canvas=document.createElement('canvas');
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d',{alpha:false});
    const samples=[],keys=[],total=duration*fps;
    let avc,failure;
    const encoder=new root.VideoEncoder({
      output(chunk,metadata){
        if(metadata?.decoderConfig?.description)avc=new Uint8Array(metadata.decoderConfig.description);
        if(chunk.type==='key')keys.push(samples.length+1);
        const copy=new Uint8Array(chunk.byteLength);chunk.copyTo(copy);samples.push(copy);
      },
      error(e){failure=e}
    });
    try {
      encoder.configure({codec:'avc1.420028',width,height,framerate:fps,bitrate:2400000,
        hardwareAcceleration:'prefer-software',latencyMode:'realtime',avc:{format:'avc'}});
      for(let i=0;i<total;i++){
        while(encoder.encodeQueueSize>3&&!failure)await new Promise(r=>setTimeout(r,5));
        if(failure)throw failure;
        drawFrame(ctx,i/fps,logo);
        const frame=new root.VideoFrame(canvas,{timestamp:Math.round(i*1e6/fps)});
        try {encoder.encode(frame,{keyFrame:i%(fps*beat)===0})}
        finally {frame.close()}
        if((i+1)%fps===0)progress(i+1,total);
      }
      await encoder.flush();
      if(failure)throw failure;
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete study hall video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }
  root.StudyHallFilm=Object.freeze({
    id,width,height,fps,beat,duration,cues,narration,vtt,transcript,at,drawFrame,renderVisual,mixVoice,withVoice
  });
})(typeof window==='undefined'?globalThis:window);
