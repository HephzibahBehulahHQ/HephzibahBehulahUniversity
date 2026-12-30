// TR103-M4-L1 · standalone production source. Load renderer.js and narration.js first.
// Appending this asset to the public campus or adding a watch ID requires release review.
(function(root){
  'use strict';
  const id='TR103-M4-L1',width=1080,height=1920,rate=24000,fps=30,beat=5;
  const script=[
    ["Would you leave home?","Your bike is in the final queue.","Would you leave home to collect it?"],
    ["A tempting message","Jo reads those words","and heads for the repair shop."],
    ["One wasted trip","Her bike still needs a wheel.","Which word made it sound ready?"],
    ["Test the message","This fictional shop wants to test","what riders understand."],
    ["Check the shop log","First, record the true status","of each bike in ten tasks."],
    ["Ask just once","Show each message. Ask what","the rider would do next."],
    ["First answer counts","Record the first decision","without hints or corrections."],
    ["Keep all ten","If someone gives up, keep that","task in the total of ten."],
    ["Set two rules first","Before seeing results, set","two classroom rules."],
    ["Rule one","At least eight decisions must","match the shop records."],
    ["Rule two","Nobody should set off for a bike","that is still under repair."],
    ["A false-ready error","That’s a false-ready error.","Even one means revise."],
    ["Version A","Five bikes are ready. Five riders","correctly choose to travel."],
    ["Four more correct","Four bikes need more work.","Four riders correctly wait."],
    ["The final queue","Task ten is Jo’s message.","She leaves too early."],
    ["Your decision","Nine correct out of ten.","Should we advance or revise?"],
    ["Advance or revise?","",""],
    ["Check both rules","Nine out of ten is ninety percent.","That clears rule one."],
    ["Revise A","One early trip breaks rule two.","Rewrite the message."],
    ["Try clearer wording","Still repairing your bike.","Wait for collection confirmation."],
    ["Version B","Imagine ten comparable tasks","with the new wording."],
    ["Eight correct","Eight decisions match the log.","One rider waits unnecessarily."],
    ["One task abandoned","Another gives up. Nobody","travels too early."],
    ["Count carefully","What fraction is correct?","Does this version pass both rules?"],
    ["Your turn","",""],
    ["Keep the full total","Eight out of ten is eighty percent.","The abandoned task still counts."],
    ["Next supervised test","No early trips. Both rules pass.","Study the two difficulties next."],
    ["Evidence has limits","These small tests cannot prove","the rewrite caused the change."],
    ["A different question","Understanding a message cannot","tell us whether shops will pay."],
    ["Test a new message","Write a clearer message.","How would you test it without hints?"]
  ];
  const cues=Object.freeze(script.map(([title,a,b],i)=>Object.freeze({
    number:i+1,title,start:i*beat,end:(i+1)*beat,lines:Object.freeze([a,b]),text:(a+' '+b).trim()
  })));
  const duration=cues.length*beat;
  const time=s=>new Date(s*1000).toISOString().slice(11,23);
  const vtt='WEBVTT\n\n'+cues.filter(c=>c.text).map(c=>
    time(c.start)+' --> '+time(c.end)+'\n'+c.lines.join('\n')+'\n').join('\n');
  const transcript='Would you leave home? · '+id+' · Trading\nSynthetic English teacher · Fictional classroom exercise\n\n'+cues.map(c=>time(c.start).slice(3,8)+' · '+c.title+'\n'+(c.text||'[Five seconds for your decision]')).join('\n\n');
  const narration=cues.map(c=>c.text?Object.freeze({
    cue:c.number,text:c.text,start:c.start+0.1,limit:beat-0.2
  }):null);
  Object.freeze(narration);
  const clamp=x=>Math.max(0,Math.min(x,1));
  function smooth(x){x=clamp(x);return x*x*(3-2*x)}
  function at(seconds) {
    if(!Number.isFinite(seconds)||seconds<0||seconds>=duration) throw RangeError('Outside bike shop timeline');
    return cues[Math.floor(seconds/beat)];
  }

  const ink='#10293d',cream='#fff4d8',mint='#92e5ca',red='#ff725e',sun='#ffce61',sky='#a2dcd9',dark='#22616a';
  function art(g){
    function box(x,y,w,h,r,color,border=0){
      g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();
      if(border){g.lineWidth=border;g.strokeStyle=ink;g.stroke()}
    }
    function oval(x,y,r,h,color,border=0){
      g.beginPath();g.ellipse(x,y,r,h,0,0,Math.PI*2);g.fillStyle=color;g.fill();
      if(border){g.lineWidth=border;g.strokeStyle=ink;g.stroke()}
    }
    function line(points,color,weight=4){
      g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
      g.strokeStyle=color;g.lineWidth=weight;g.stroke();
    }
    function label(value,x,y,size,color,limit,weight=800){
      g.font=weight+' '+size+'px Arial';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
      g.fillText(value,x,y,limit);
    }
    function wheel(x,y,t){
      oval(x,y,34,34,cream,8);
      for(let j=0;j<10;j++){
        const a=t+j*Math.PI/5;line([[x,y],[x+31*Math.cos(a),y+31*Math.sin(a)]],dark,1.7);
      }
      oval(x,y,6,6,sun,2);
    }
    function shop(t,missing,fix){
      box(-4,330,548,370,0,sky);
      oval(63,392,41,41,sun);
      for(let i=0;i<6;i++){
        const x=i*92,y=452+(i%3)*26;
        box(x,y,87,135,0,i%2?'#7fbdb9':'#79afa9');
        for(let j=0;j<3;j++)box(x+9+24*j,y+10,11,30,3,sky);
      }
      box(246,360,315,262,16,'#eeb879',6);
      box(264,397,243,216,8,dark,5);
      box(278,431,214,177,6,'#174655');
      box(278,357,211,45,9,ink);
      label('CYCLE REPAIRS',383,381,23,cream,188);
      for(let i=0;i<9;i++)box(239+i*33,407,34,36+Math.sin(t*2+i)*1.5,[1,1,13,13],i%2?cream:red,2);
      box(0,605,540,95,0,'#e6c692');
      line([[0,619],[540,619]],ink,4);
      for(let i=0;i<8;i++)line([[i*76,619],[i*76-32,680]],'#bf9769',2);
      // The axle stays visible when the front wheel is missing.
      const x=317,y=558;
      wheel(x,y,0);
      if(!missing)wheel(445,y,0);
      else{
        g.setLineDash([6,8]);oval(445,y,34,34,'#174655',3);g.setLineDash([]);
        g.save();g.translate(446,555);g.rotate(-.43+.4*Math.sin(t*3));
        line([[0,0],[0,-44]],cream,10);
        line([[-9,-53],[-9,-45],[0,-38],[9,-45],[9,-53]],cream,6);g.restore();
      }
      line([[317,558],[351,505],[375,558],[317,558],[351,505],[420,505],[375,558],[351,505]],sun,7);
      line([[445,558],[418,491],[433,482]],red,7);
      line([[336,500],[359,500]],cream,8);oval(375,558,10,10,red,3);
      if(fix>0){
        box(285,449,196,35,10,fix===1?red:mint,3);
        label(fix===1?'IN REPAIR':'READY',382,468,22,ink,172);
      }
    }
    function jo(x,y,t,walk,mood,action,scale=1){
      g.save();g.translate(x,y);g.scale(scale,scale);
      const swing=walk?Math.sin(t*10):0, bob=walk?-Math.abs(swing)*7:Math.sin(t*3)*2;
      oval(0,8,66,9,'#b48661');
      for(const side of [-1,1]){
        const px=side*(15+24*swing),py=-7-Math.max(0,side*Math.cos(t*10))*15*Number(walk);
        line([[side*13,-80+bob],[px*.6+9,-43+bob],[px,py]],ink,21);
        box(px-13,py-5,37,15,7,side===1?red:cream,3);
      }
      g.translate(0,bob);
      box(-53,-132,41,67,13,dark,4);
      box(-35,-147,74,87,20,sun,5);
      line([[-28,-92],[31,-92]],cream,7);
      line([[-23,-131],[-39-17*swing,-102],[-32-26*swing,-81]],ink,22);
      oval(-32-26*swing,-79,10,11,'#a96240',3);
      const a=action==='stop',phone=action==='phone';
      const hx=phone?79:a?87:63+13*swing,hy=phone?-142+3*Math.sin(t*4):a?-129+6*Math.sin(t*4):-89;
      line([[24,-125],[50,-104],[hx,hy]],ink,23);
      line([[24,-125],[50,-104],[hx,hy]],sun,15);
      if(a)for(let k=0;k<4;k++)line([[hx-9+k*6,hy],[hx-12+k*8,hy-19+(k%2)*4]],'#a96240',6);
      if(phone){
        box(hx-9,hy-44,32,55,7,ink);
        box(hx-5,hy-39,24,40,4,mint);
        line([[hx,hy-29],[hx+14,hy-29]],ink,3);line([[hx,hy-21],[hx+10,hy-21]],ink,3);
      }
      oval(hx,hy,12,12,'#b96b48',3);
      g.save();g.translate(0,-195);g.rotate(mood==='think'?-.13+.05*Math.sin(t*3):.035*Math.sin(t*4));
      for(let j=0;j<7;j++)oval(-45+14*Math.cos(j),-10+j*6,18,18,ink);
      oval(0,0,59,61,'#b96b48',5);
      oval(-51,16,12,16,'#d58a60',3);oval(-53,30,5,6,sun,2);
      // Copper helmet, narrow visor and two vents.
      g.beginPath();g.arc(-2,-17,63,Math.PI,Math.PI*2);g.fillStyle=red;g.fill();g.lineWidth=5;g.strokeStyle=ink;g.stroke();
      line([[-60,-21],[69,-21]],ink,13);line([[-60,-24],[67,-24]],cream,6);
      for(let i=0;i<2;i++)line([[-37+i*22,-47],[-30+i*22,-57]],ink,6);
      const shock=mood==='shock',blink=t%3.6<.11;
      for(const ex of [-15,28]){
        if(blink)line([[ex-11,6],[ex+11,6]],ink,4);
        else{
          oval(ex,6,16,shock?21:17,'white',2);
          oval(ex+6,phone?10:4,7,10,ink);oval(ex+8,1,2.4,3,'white');
        }
        line([[ex-9,-14],[ex+8,mood==='think'?-10:-16]],ink,4);
      }
      if(shock)oval(11,38,10,12,ink);
      else line([[-3,34],[10,mood==='happy'?42:32],[25,32]],ink,5);
      if(shock||mood==='think'){
        oval(-41,-1,18,20,shock?sun:mint,3);
        label(shock?'!':'?',-41,1,26,ink,24);
      }
      g.restore();g.restore();
    }
    function brand(logo){
      const f=Math.min(148/logo.naturalWidth,55/logo.naturalHeight);
      const w=f*logo.naturalWidth,h=f*logo.naturalHeight;
      box(26,27,165,66,10,'#fff',2);
      g.drawImage(logo,108-w/2,60-h/2,w,h);
      label('HEPHZIBAH BEHULAH UNIVERSITY',270,900,19,cream,448);
    }
    return {box,oval,line,label,wheel,shop,jo,brand};
  }
  // A fixed ten-place task rail preserves the denominator across the two logs.
  const cards=[
    '“IN THE FINAL QUEUE”','GO NOW?','STILL IN REPAIR','Do riders understand?',
    'SHOP RECORD','“What would you do?”','NO PROMPTS','KEEP ABANDONED TASKS',
    'AGREE BEFORE TESTING','8 OR MORE CORRECT','0 EARLY TRIPS','1 EARLY TRIP → REVISE',
    '','','','','','','','“WAIT FOR CONFIRMATION”','','','','','','','',
    'NO CAUSAL PROOF','WILL SHOPS PAY?','YOUR MESSAGE'
  ];
  const bands=[
    'JO’S PICKUP MESSAGE','HOME   →   REPAIR SHOP','EARLY TRIP','FICTIONAL SHOP',
    '10 TASKS','ONE MESSAGE AT A TIME','FIRST DECISION','DENOMINATOR = 10',
    'CLASSROOM TEST','CORRECT ≥ 8','EARLY TRIPS = 0','BOTH RULES MATTER',
    '5 CORRECT TRIPS','5 TRAVEL + 4 WAIT','1 EARLY TRIP','9 CORRECT   •   1 EARLY','CHECK BOTH RULES',
    '9 ÷ 10 = 90%','1 EARLY   →   REVISE','STILL IN REPAIR','10 NEW TASKS',
    '8 CORRECT   •   1 DELAY','1 GAVE UP   •   0 EARLY','ADVANCE OR REVISE?','COUNT ALL TEN',
    '8 ÷ 10 = 80%','8 CORRECT   •   0 EARLY','TWO SMALL LOGS','A SEPARATE TEST','TR103-M4-L1'
  ];
  function drawFrame(ctx,seconds,logo){
    const cue=at(seconds),n=cue.number,t=seconds-cue.start,p=smooth((t-.3)/3.2);
    if(!logo?.naturalWidth||!logo.naturalHeight)throw Error('Decode official logo first');
    const {box,oval,line,label,shop,jo,brand}=art(ctx);
    ctx.save();ctx.scale(ctx.canvas.width/540,ctx.canvas.height/960);
    ctx.lineJoin=ctx.lineCap='round';
    box(0,0,540,960,0,ink);
    label('TRADING   /   TR103',361,55,23,sun,257);
    label('TESTING ASSUMPTIONS',361,81,16,mint,260);
    label(cue.title,270,150,39,cream,476);
    const bad=[3,11,12,15,16,17,18,19].includes(n);
    const moving=n===2||n===15;
    const wait=n===14||n===20||n===22;
    const happy=[13,14,20,26,27,30].includes(n);
    const x=moving?79+111*p:bad?190:136;
    ctx.save();ctx.beginPath();ctx.roundRect(16,202,508,538,28);ctx.clip();
    shop(seconds,![13,22].includes(n),[13,22].includes(n)?2:[3,11,12,14,15,16,17,18,19,20].includes(n)?1:0);
    jo(x,632,seconds,moving&&p<1&&p>0,bad&&(n!==15||t>2.1)?'shock':happy?'happy':'think',
      wait||n===19?'stop':moving?'walk':'phone',.94);
    // The message travels toward Jo. The same green envelope returns with clearer wording.
    if([1,4,5,6,7,8,20,21,28,29,30].includes(n)){
      const flight=smooth((t-.05)/2.3),mx=226-21*flight,my=355+62*flight-11*Math.sin(flight*Math.PI);
      ctx.save();ctx.translate(mx,my);ctx.rotate(-.25+.35*flight);
      box(-24,-15,48,30,6,n===20?mint:cream,3);
      line([[-22,-13],[0,2],[22,-13]],ink,3);ctx.restore();
    }
    // Decision gate physically interrupts the premature journey.
    if([3,11,12,15,16,17,18,19,20].includes(n)){
      box(274,581,16,55,5,ink);
      ctx.save();ctx.translate(282,588);
      ctx.rotate(n===15?-(1-smooth((t-2.1)/1.1))*1.45:0);
      box(0,-10,94,23,6,cream,4);
      for(let j=0;j<3;j++)line([[9+29*j,8],[21+29*j,-7]],red,9);
      ctx.restore();oval(282,588,13,13,red,4);
    }
    if(n===13||n===27){
      for(let i=0;i<18;i++){
        const dy=(t*90+i*29)%220;
        box(36+(i*81)%455,335+dy,6,11,3,[sun,red,mint][i%3]);
      }
    }
    box(16,202,508,134,0,cream);
    if(cards[n-1]){
      const slide=26*(1-smooth(t/.65));
      box(37+slide,222,466,88,18,bad?red:n===20?mint:sun,4);
      label(cards[n-1],270+slide,269,29,ink,429);
    }else{
      const a=n<20;
      const right=a?(n===13?Math.floor(5*p):n===14?5+Math.floor(4*p):9):
        n===21?0:n===22?Math.floor(8*smooth(t/2.5)):8;
      label(a?'A   /   FIRST DECISIONS':'B   /   FIRST DECISIONS',270,231,20,ink,425);
      for(let i=0;i<10;i++){
        const good=i<right,early=a&&i===9&&(n>15||n===15&&t>2.1);
        const delay=!a&&i===8&&(n>22||n===22&&t>2.65);
        const quit=!a&&i===9&&(n>23||n===23&&t>.6);
        const px=62+i*46;
        box(px-19,258,38,47,10,good?mint:early?red:delay||quit?sun:'#eadcbf',2);
        if(good)line([[px-11,282],[px-3,290],[px+11,272]],ink,5);
        else label(early?'!':delay?'Ⅱ':quit?'–':String(i+1),px,283,early?32:21,ink,30);
      }
    }
    const hold=n===17||n===25;
    box(16,663,508,78,0,bad?red:mint);
    label(bands[n-1],270,698,29,ink,460);
    ctx.restore();
    if(hold){
      for(let j=0;j<5;j++)oval(174+j*48,803,12,12,j<5-Math.floor(t)?sun:dark);
    }else{
      cue.lines.forEach((v,i)=>label(v,270,788+i*39,27,cream,476,700));
    }
    box(46,858,448,5,2,dark);
    box(46,858,Math.max(1,448*seconds/duration),5,2,sun);
    ctx.save();brand(logo);ctx.restore();ctx.restore();
  }

  function drawCover(ctx,logo){
    const {box,label,shop,jo,brand}=art(ctx);
    const wide=ctx.canvas.width>ctx.canvas.height;
    ctx.save();ctx.lineJoin=ctx.lineCap='round';
    if(wide){
      ctx.scale(ctx.canvas.width/1280,ctx.canvas.height/720);
      box(0,0,1280,720,0,ink);
      ctx.save();ctx.translate(590,-310);ctx.scale(1.34,1.34);ctx.beginPath();ctx.roundRect(0,331,536,369,27);ctx.clip();shop(0,true,1);
      jo(118,645,1,false,'shock','phone',1.18);ctx.restore();
      ctx.save();ctx.translate(44,23);ctx.scale(1.24,1.24);
      const f=Math.min(148/logo.naturalWidth,55/logo.naturalHeight);
      box(0,0,166,68,11,'white');ctx.drawImage(logo,83-logo.naturalWidth*f/2,34-logo.naturalHeight*f/2,logo.naturalWidth*f,logo.naturalHeight*f);ctx.restore();
      label('TRADING   /   TR103',301,204,36,mint,502);
      label('WOULD YOU',301,304,82,cream,524);
      label('LEAVE HOME?',301,407,83,sun,543);
      label('9 correct. 1 wasted trip.',301,523,40,cream,510);
      label('HEPHZIBAH BEHULAH UNIVERSITY',640,665,28,cream,1080);
    }else{
      drawFrame(ctx,12.7,logo);
      ctx.scale(ctx.canvas.width/540,ctx.canvas.height/960);
      box(0,109,540,84,0,ink);label('WOULD YOU LEAVE HOME?',270,151,35,sun,492);
      box(18,745,504,128,0,ink);label('9 correct. 1 wasted trip.',270,803,34,cream,465);
    }
    ctx.restore();
  }

  function mixVoice(clips){
    if(!Array.isArray(clips)||clips.length!==cues.length)throw Error('Supply 30 voice slots');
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
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete bike shop video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }
  root.BikeShopFilm=Object.freeze({
    id,width,height,fps,beat,duration,cues,narration,vtt,transcript,at,drawCover,drawFrame,renderVisual,mixVoice,withVoice
  });
})(typeof window==='undefined'?globalThis:window);
