// EE101 sensor challenge. Production-only browser source. Load renderer.js and
// narration.js, then this file on a secure private origin. See the production notes.
(function(root){
  'use strict';
  const id='EE101-sensor',width=1080,height=1920,fps=30,beat=5,rate=24000;
  const cues=Object.freeze([
  "Bee has a puzzle. Her sensor just lowered the voltage.",
  "Can you help her find out why?",
  "Let's rewind our simulation. The sensor switch is open.",
  "Nine volts drive one path through both resistors.",
  "Three plus six makes nine kilohms in series.",
  "Divide nine volts by nine kilohms. One milliamp.",
  "Bee measures from the junction to the return.",
  "One milliamp through six kilohms gives six volts.",
  "Now Bee will close the sensor switch.",
  "Predict the output. Higher, lower, or still six volts?",
  "",
  "Watch! A second path opens up for current.",
  "Both lower branches share the same two nodes.",
  "Two equal paths double the conductance.",
  "So six kilohms in parallel with six gives three.",
  "Now each section gets half the supply.",
  "That's four point five volts across the sensor.",
  "The output fell. What happened to the source current?",
  "",
  "Total resistance fell from nine to six kilohms.",
  "Nine divided by six gives one point five milliamps.",
  "Half goes each way. Both currents rejoin below.",
  "Bee reads four point four eight volts. Close enough?",
  "Assume our virtual meter draws no current.",
  "Its limit includes half a percent of the display.",
  "That gives zero point zero two two four volts.",
  "Two counts add another two hundredths of a volt.",
  "The total is zero point zero four two four volts.",
  "Subtract and add that limit to the displayed value.",
  "Does the interval include our prediction?",
  "",
  "Yes. Four point five volts sits inside the interval.",
  "One compatible reading can still hide a systematic offset.",
  "Try a new display. Four point four zero volts.",
  "Would the same prediction still fit? Recalculate the limit.",
  "",
  "The upper endpoint is four point four four two volts.",
  "That's below our prediction. Check the model assumptions.",
  "Which resistance changed? Did the source stay at nine volts?",
  "Help Bee write her conclusion. State one limitation."
]);
  const panels=[["Why did it drop?","SWITCH CLOSED","Output dropped ↓"],
    ["A sensor mystery","ONE CHANGE","What would you test?"],
    ["Rewind the circuit","OPEN SWITCH","Sensor disconnected"],
    ["Follow the current","CONVENTIONAL CURRENT","+9 V to 0 V"],
    ["One series path","TOTAL RESISTANCE","3 + 6 = 9 kΩ"],
    ["Source current","OHM’S LAW","9 V ÷ 9 kΩ = 1 mA"],
    ["Which two nodes?","MEASURE ACROSS R₂","Junction to return"],
    ["Before the sensor","LOWER VOLTAGE","1 mA × 6 kΩ = 6 V"],
    ["A second branch","NEXT MOVE","Close the switch"],
    ["Predict the output","THINK FIRST","↑ Higher     ↓ Lower     = Same"],
    ["Choose a direction","YOUR TURN","Compare with 6 V"],
    ["Follow the split","SWITCH CLOSED","Two conducting paths"],
    ["Which nodes match?","PARALLEL","Same voltage across both"],
    ["Two ways through","CONDUCTANCE","G = 1/R + 1/R = 2/R"],
    ["One equivalent","LOWER SECTION","6 kΩ ∥ 6 kΩ = 3 kΩ"],
    ["Equal sections","VOLTAGE SHARE","3 ÷ (3 + 3) = ½"],
    ["Lower than before!","LOADED OUTPUT","9 V × ½ = 4.50 V"],
    ["Now predict current","SOURCE CURRENT","Higher, lower or equal?"],
    ["Trace the network","YOUR TURN","Compare with 1 mA"],
    ["Less resistance","TOTAL RESISTANCE","3 + 3 = 6 kΩ"],
    ["More source current","OHM’S LAW","9 V ÷ 6 kΩ = 1.5 mA"],
    ["Charge balances","NODE CURRENT","0.75 + 0.75 = 1.5 mA"],
    ["Is it close enough?","LOADED PREDICTION","4.50 V"],
    ["A virtual meter","ASSUMPTION","No extra loading"],
    ["Read the fine print","FICTIONAL METER RULE","±(0.5% of display + 2 counts)"],
    ["First term","HALF A PERCENT","0.005 × 4.48 V = 0.0224 V"],
    ["Now add two counts","RESOLUTION  •  0.01 V","2 × 0.01 V = 0.02 V"],
    ["Keep both terms","LIMIT MAGNITUDE","0.0224 + 0.02 = 0.0424 V"],
    ["Find both endpoints","DISPLAY ± LIMIT","4.48 V ± 0.0424 V"],
    ["Compare the values","PREDICTION","Where does 4.50 V fall?"],
    ["Inside or outside?","YOUR TURN","Test both endpoints"],
    ["Inside the interval","COMPATIBLE","0.02 V < 0.0424 V"],
    ["Could it be biased?","A POSSIBLE OFFSET","−0.02 V still fits"],
    ["Change the display","SAME CIRCUIT","New display, new limit"],
    ["Try it yourself","CHECK AGAIN","0.005 × 4.40 V + 0.02 V"],
    ["Does it still fit?","YOUR TURN","Find the upper endpoint"],
    ["Now compare","UPPER ENDPOINT","4.40 V + 0.042 V = 4.442 V"],
    ["Outside the interval","INCOMPATIBLE","4.50 V > 4.442 V"],
    ["Revisit the model","CHECK ASSUMPTIONS","Source • load • meter"],
    ["Your lab conclusion","EE101  /  SENSOR PRACTICE","Claim + evidence + limit"]];
  const duration=cues.length*beat;
  const narration=cues.map((text,i)=>text?{text,start:i*beat+.1,cue:i+1,limit:4.75}:null);
  const stamp=t=>new Date(t*1000).toISOString().slice(11,23);
  function vtt(times=[]){
    return 'WEBVTT\n\n'+narration.map((n,i)=>n?stamp(n.start)+' --> '+
      stamp(n.start+Math.min(4.8,Math.max(2.2,(times[i]||4.65)+.15)))+'\n'+n.text+'\n\n':'').join('');
  }
  function transcript(){
    return ['Hephzibah Behulah University','Elektroniker · EE101 · Why did the voltage drop?',
      'Synthetic English teacher · Private review · Ideal DC simulation','',
      ...cues.map((line,i)=>stamp(i*beat).slice(3,8)+'  '+panels[i][0]+'\n'+
        (line||'[Pause for your prediction]')+'\nOn screen — '+panels[i][2]+'\n'),
      'Practice at #/practice/EE101. State both endpoints, compare the loaded prediction and name one limitation.'].join('\n');
  }
  function drawFrame(ctx,seconds,logo){
    if(!logo?.naturalWidth)throw Error('Load the official University logo first');
    const t=Math.max(0,Math.min(duration-1/fps,seconds));
    const i=Math.floor(t/beat),u=t/beat-i,p=Math.min(1,u*2.7),ease=x=>x*x*(3-2*x);
    const [title,topic,equation]=panels[i],c=ctx;
    const night='#08172b',slate='#122d43',wire='#548098',mint='#55f1cf',peach='#ff9f75',gold='#ffd65c',white='#f6faf1',ice='#a8c8dd';
    const pi=Math.PI,sin=Math.sin,cos=Math.cos,lerp=(a,b,q)=>a+(b-a)*q;
    c.save();c.setTransform(2,0,0,2,0,0);c.lineCap='round';c.lineJoin='round';
    function rect(x,y,w,h,r,fill,edge,weight=2){
      c.beginPath();c.roundRect(x,y,w,h,r);
      if(fill){c.fillStyle=fill;c.fill()}
      if(edge){c.strokeStyle=edge;c.lineWidth=weight;c.stroke()}
    }
    function oval(x,y,rx,ry,col,angle=0){
      c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*pi);c.fillStyle=col;c.fill();
    }
    function line(points,col,w=3){
      c.beginPath();for(const [j,[x,y]] of points.entries())j?c.lineTo(x,y):c.moveTo(x,y);
      c.lineWidth=w;c.strokeStyle=col;c.stroke()
    }
    function text(s,x,y,size,col=white,max=460,weight=700){
      c.font=weight+' '+size+'px Arial, sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';
      c.fillText(s,x,y,max)
    }
    function ring(x,y,r,col,a,b,w){
      c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke()
    }
    const glow=c.createRadialGradient(265,280,8,265,280,635);
    glow.addColorStop(0,'#1c4963');glow.addColorStop(1,'#051326');
    rect(0,0,540,960,0,glow);
    for(let n=0;n<80;n++)oval(12+n*47%518,8+n*71%900,1,1,'#ffffff15');
    rect(28,28,119,61,11,'#ffffff');
    const k=Math.min(107/logo.naturalWidth,52/logo.naturalHeight);
    const lw=logo.naturalWidth*k,lh=logo.naturalHeight*k;
    c.drawImage(logo,87.5-lw/2,58.5-lh/2,lw,lh);
    text('Hephzibah Behulah University',326,49,21,white,322);
    text('ELEKTRONIKER    /    EE101',323,76,15,mint,314,700);
    text(title,270,135,40,white,476,800);
    rect(27,185,486,423,26,night,'#396883');
    for(let x=45;x<505;x+=18)for(let y=204;y<598;y+=18)oval(x,y,1,1,'#33537066');
    function bee(x,y,scale,mood,point,lean=0){
      c.save();c.translate(x,y+3*sin(6*t));c.rotate(lean+.04*sin(t*4));c.scale(scale,scale);
      for(const d of [-1,1]){
        const flap=.58+.44*sin(27*t);
        oval(30*d,-2,16,31,'#afedff',d*flap);
        oval(30*d,0,11,26,'#60bed8',d*flap);
        line([[d*11,25],[d*16,37+3*sin(8*t+d)]],night,8);
        oval(17*d,39+3*sin(8*t+d),8,5,peach);
      }
      oval(0,13,26,28,night);oval(0,13,23,25,gold);
      rect(-23,17,46,8,4,night);
      for(const d of [-1,1]){
        line([[d*9,-34],[d*17,-53],[d*24,-55+3*sin(5*t)]],ice,3);
        oval(d*24,-55+3*sin(5*t),5,5,mint);
      }
      oval(0,-12,39,35,night);oval(0,-12,36,32,'#ffb239');oval(0,-15,34,29,gold);
      rect(-31,-32,62,34,15,night,white,2);
      for(const d of [-1,1]){
        const ex=14*d;
        if(mood==='joy')line([[ex-6,-12],[ex,-20],[ex+6,-12]],mint,4);
        else if(sin(t*2.6)>.987)line([[ex-5,-15],[ex+5,-15]],white,3);
        else{
          oval(ex,-15,8,mood==='wow'?13:10,white);
          oval(ex+Math.sign(point)*2,-14,4,6,night);oval(ex+2,-17,1.8,2,white);
        }
        oval(d*23,5,6,3,'#ec7550');
      }
      if(mood==='wow')oval(0,7,5,6,night);
      else ring(0,3,8,night,.17*pi,.83*pi,3);
      if(mood==='hmm')text('?',34,-49,30,peach,25);
      if(mood==='joy')for(let j=0;j<3;j++)text('✦',-49+12*j,-42-8*j+4*sin(5*t+j),16,gold);
      const hand=point*(49+7*sin(4*t));
      line([[point*21,18],[point*32,23],[hand,7]],ice,5);
      oval(hand,7,8,8,white);
      line([[hand,7],[hand+point*14,-6]],white,6);c.restore();
    }
    function flow(x,y,X,Y,col,speed=1){
      line([[x,y],[X,Y]],col,4);
      const dist=Math.hypot(X-x,Y-y),n=Math.max(1,Math.floor(dist/42));
      for(let j=0;j<n;j++){
        const a=((j+t*speed*1.5)%n)/n;
        c.save();c.translate(lerp(x,X,a),lerp(y,Y,a));c.rotate(Math.atan2(Y-y,X-x));
        line([[-5,-4],[0,0],[-5,4]],white,2);c.restore()
      }
    }
    function resistor(x,y,label,vertical,col){
      c.save();c.translate(x,y);if(vertical)c.rotate(pi/2);
      rect(-40,-15,80,30,5,night,col,3);c.restore();
      text(label,x+(vertical?-44:0),y+(vertical?0:-38),19,col,75);
    }
    function circuit(){
      const z=i===2?1-ease(p):i===11?ease(p):i<2||i>11?1:0;
      const on=z===1,speed=on?1.5:1;
      const lcol=on?gold:wire;
      const showI=i>=20&&i<=21;
      const top=257,bot=534,J=284,S=429;
      flow(78,top,J,top,mint,speed);
      flow(J,top,J,bot,mint,on?.75:1);
      flow(J,bot,78,bot,mint,speed);
      function branch(a,b,d,e){if(on)flow(a,b,d,e,gold,.75);else line([[a,b],[d,e]],wire,4)}
      branch(J,top,S,top);branch(S,top,S,303);branch(S,365,S,bot);branch(S,bot,J,bot);
      const angle=(1-z)*.85;
      line([[S,365],[S-62*sin(angle),365-62*cos(angle)]],on?gold:peach,7);
      for(const y of [365,303]){oval(S,y,8,8,night);oval(S,y,5,5,white)}
      for(const y of [top,bot]){oval(J,y,9,9,mint);oval(78,y,7,7,white)}
      resistor(176,top,'3 kΩ',false,mint);
      resistor(J,429,'6 kΩ',true,mint);resistor(S,429,'6 kΩ',true,lcol===gold?gold:ice);
      text('+9 V',76,219,21,white,65);text('0 V',76,566,21,white,64);
      text('Output',J,219,19,mint,86);text('Sensor',S-51,491,18,on?gold:ice,92);
      text('Return',J,566,18,ice,104);
      if(i===12||i===13)for(const y of [top,bot]){line([[J,y],[S,y]],'#ffd65c44',17);ring(J,y,13+7*sin(t*6),gold,0,2*pi,2)}
      if(i===6||i===7||i===16){
        line([[J,top],[182,309],[182,346]],peach,2);
        line([[J,bot],[182,502],[182,480]],ice,2);
        rect(144,346,68,134,14,slate,ice);
        text('+',181,365,22,peach);text('−',181,458,22,ice);
        text(i===6?'V':i===7?'6 V':'4.5 V',181,411,21,white,60);
      }
      if(showI){
        rect(76,284,148,32,12,slate);text('1.50 mA',150,300,21,mint);
        if(i===21)for(const [x,col] of [[255,mint],[413,gold]]){
          rect(x-50,372,100,31,9,slate);text('0.75 mA',x,388,18,col)
        }
      }
      const bx=[127,121,334,116,163,120,89,86,315,335,335,335,121,148,157,127,82,117,129,130,128,135];
      const by=[380,395,335,336,329,369,390,409,333,333,333,333,374,371,376,379,424,368,369,380,404,425];
      const q=ease(Math.min(1,u*2)),x=lerp(bx[Math.max(0,i-1)],bx[i],q),y=lerp(by[Math.max(0,i-1)],by[i],q);
      const arm=i===11?22*sin(pi*p):0;
      if(i===3)line([[x,y-39],[78+182*p,top+9]],'#ffffff66',2);
      if(i===8||i===11)line([[x+29,y],[S-62*sin(angle),365-62*cos(angle)]],white,4);
      bee(x+arm,y,i===6||i===7||i===16?.77:.95,[0,16,20].includes(i)?'wow':[1,9,10,17,18].includes(i)?'hmm':[7,11,21].includes(i)?'joy':'calm',1);
      if(i===0||i===1){
        rect(61,469,154,40,13,'#4e2833');text('V OUT   ↓',138,490,25,peach)
      }
    }
    function meter(){
      const changed=i>=33,inside=i===31||i===32,outside=i>=36;
      const reading=changed?4.40:4.48,limit=changed?.042:.0424;
      const X=v=>70+400*(v-4.34)/.20;
      const y=476;
      const aim=X(4.5),display=X(reading);
      const accent=outside?peach:mint;
      rect(62,222,416,147,20,slate,'#66859b',3);
      rect(78,241,231,110,12,'#06172a');
      text('VIRTUAL METER',193,265,16,ice,198);
      text(reading.toFixed(2)+' V',193,313,48,white,206);
      const dial=i===33?lerp(.6,.11,ease(p)):changed?.11:.6;
      ring(389,302,43,wire,-pi*.95,-.05*pi,10);
      ring(389,302,43,accent,-pi*.95,(-.95+.9*dial)*pi,10);
      const a=(-.95+.9*dial)*pi;
      line([[389,302],[389+38*cos(a),302+38*sin(a)]],gold,5);oval(389,302,8,8,white);
      text('DC  •  V',389,333,17,ice);
      if(i<28){
        const pct=i>=25,counts=i>=26;
        text(i===22?'4.50 V predicted':i===23?'Input current  0 A':'Build the limit',324,412,24,white,274);
        if(i<24){
          line([[203,y],[455,y]],wire,5);
          for(let j=0;j<=4;j++){line([[203+63*j,y-9],[203+63*j,y+9]],ice,2)}
          const px=203+126*ease(p);oval(px,y,9,9,mint);oval(455,y,9,9,gold);
          text('4.48 V',330,522,20,mint);text('4.50 V',453,522,19,gold,76);
        }else{
          const length=(pct?127:95)*(i===25?ease(p):1);
          rect(197,455,258,41,12,'#243d56');
          rect(197,455,Math.max(1,length),41,9,mint);
          if(counts)rect(326,455,Math.max(1,116*(i===26?ease(p):1)),41,9,gold);
          text(pct?'0.0224 V':'0.5%',259,525,19,mint);
          text(counts?'0.02 V':'+ 2 counts',394,525,19,gold);
        }
        bee(112+24*sin(2.4*t),470,.97,i===22?'wow':i===27?'joy':'calm',1);
      }else{
        const reveal=i===28?ease(p):i===36?ease(p):1;
        const lo=X(reading-limit*reveal),hi=X(reading+limit*reveal);
        line([[70,y],[470,y]],wire,4);
        for(let j=0;j<=20;j++)line([[70+j*20,y-6],[70+j*20,y+6]],ice,2);
        for(const [x,v] of [[70,'4.34'],[470,'4.54 V']])text(v,x,y+32,16,ice,72);
        const shown=!changed||outside;
        if(shown){
          rect(lo,y-10,Math.max(1,hi-lo),20,6,'#38cdba88');
          for(const x of [lo,hi])line([[x,y-14],[x,y+14]],mint,4);
          if(reveal>=.99){
            const labelX=changed?hi:hi-112;
            line([[labelX,448],[hi,457]],mint,1.8);
            text((reading+limit).toFixed(changed?3:4)+' V',labelX,431,20,mint,110);
            text((reading-limit).toFixed(changed?3:4)+' V',lo+(changed?25:0),549,20,mint,117);
          }
        }
        oval(display,y,7,7,white);
        if(i>=29){
          const yy=i===31?lerp(410,469,ease(p)):i===36?lerp(410,469,ease(p)):i>=31&&i<=32||outside?469:410;
          if(inside||outside)line([[aim,yy],[aim,530]],gold,3);
          oval(aim,yy,9,9,gold);text('4.50 V',aim,551,21,gold,106);
        }
        if(i===32)line([[display,y+32],[display,y+21],[aim,y+21],[aim,y+32]],peach,3);
        const pos=i===28?110:i<33?106:145;
        bee(pos+16*sin(t*2),412,.79,inside?'joy':outside?'wow':'hmm',1);
      }
    }
    if(i<22)circuit();else meter();
    rect(28,627,484,112,21,slate,'#395e74');
    text(topic,270,656,17,gold,442);
    text(equation,270,700,31,white,439);
    const cue=cues[i];
    if(cue){
      const lines=[''];
      c.font='600 25px Arial, sans-serif';
      for(const token of cue.split(' ')){
        if(c.measureText((lines.at(-1)+' '+token).trim()).width>445)lines.push('');
        lines[lines.length-1]=(lines.at(-1)+' '+token).trim();
      }
      lines.forEach((s,j)=>text(s,270,809+(j-(lines.length-1)/2)*33,25,white,454,600));
    }else{
      for(let j=0;j<5;j++)oval(194+38*j,807,j===Math.floor(5*u)?11:7,7,j>=5*u-1?gold:wire);
      text('Think it through',270,852,21,ice)
    }
    rect(39,889,462,5,3,'#25445b');rect(39,889,Math.max(1,462*t/duration),5,3,mint);
    text('EE101   /   SENSOR CHALLENGE',270,914,15,ice,410);
    c.restore()
  }
  // Reject missing, clipped, silent and overlong takes. Never stretch a line into a hold.
  function mixVoice(clips){
    if(!Array.isArray(clips)||clips.length!==cues.length)throw Error('Supply 40 voice slots');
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
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete sensor video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }
  root.SensorFilm=Object.freeze({id,width,height,fps,beat,duration,cues,panels,narration,vtt,transcript,drawFrame,renderVisual,mixVoice,withVoice});
})(typeof window==='undefined'?globalThis:window);
