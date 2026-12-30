// TR102-M1-L1 · production source. Load renderer.js and narration.js first.
// Six-second beats. No player, account, publication or network calls on load.
(function(root){
  'use strict';
  const id='TR102-M1-L1',width=1080,height=1920,rate=24000,fps=30,beat=6;
  // Beat title, two English caption lines, console label and value.
  const script=[
    ["Dead air","Our radio club needs to repair","the mixer. Hear that silence?","REPAIR QUOTE","€300"],
    ["The deadline","Help Nia check the repair fund","before year three ends.","DUE","End of year 3"],
    ["Two dials","This fictional studio has two dials.","What does each one measure?","FUND   /   BUDGET","Balance or flow?"],
    ["The balance","One hundred euros sit in the fund","before the first show.","OPENING FUND","€100"],
    ["The annual flow","Each year the club receives","five hundred and fifty euros.","INCOME PER YEAR","€550"],
    ["Running costs","Running the shows costs","five hundred euros each year.","COST PER YEAR","€500"],
    ["Move the fader","How much can Nia move across","after paying those costs?","AVAILABLE","€550 − €500"],
    ["Your prediction","","","YEARLY SURPLUS","?"],
    ["The surplus","Fifty euros. Moving all the income","would count spent money again.","TRANSFER","€50 each year"],
    ["A school rule","The school adds ten percent","of the opening balance each year.","FICTIONAL CREDIT","10% of opening"],
    ["Which comes first?","The credit comes first.","Then Nia slides the surplus across.","YEAR END","Credit → Transfer"],
    ["Keep it simple","Keep the figures fixed. Ignore fees,","taxes and price changes.","MODEL ONLY","No withdrawals"],
    ["Year one","Ten percent of a hundred euros","adds ten euros.","OPENING × 10%","€100 → €10"],
    ["Then transfer","Slide the fifty across once.","We close at one hundred and sixty.","€100 + €10 + €50","€160"],
    ["Roll it forward","That closing balance becomes","the next opening balance.","YEAR TWO START","€160"],
    ["Predict the credit","Will the next credit be ten,","fifteen or sixteen euros?","NEXT CREDIT","€10 / €15 / €16"],
    ["Try it now","","","10% OF €160","?"],
    ["Trace the original","The original hundred earns","another ten euros.","ORIGINAL €100","+ €10"],
    ["Trace the surplus","Last year's fifty adds five euros","to this year's credit.","TRANSFER €50","+ €5"],
    ["Trace the credit","Last year's ten earns one euro.","That's compounding.","OLD CREDIT €10","+ €1"],
    ["Add all three","Our three parts add up","to sixteen euros.","€10 + €5 + €1","€16"],
    ["Close year two","Add fifty to that new balance.","Two hundred and twenty-six euros.","€160 + €16 + €50","€226"],
    ["Year three","Our last credit is twenty-two euros","and sixty cents.","10% OF €226","€22.60"],
    ["Will it work?","Add one last transfer of fifty.","Will the mixer be fixed?","€226 + €22.60 + €50","Enough for €300?"],
    ["Your call","","","REPAIR TARGET","€300"],
    ["Just short","Two hundred and ninety-eight euros","and sixty cents. So close!","FUND AT DEADLINE","€298.60"],
    ["Mind the gap","We're short by one euro","and forty cents.","€300 − €298.60","€1.40 short"],
    ["Check the ledger","The opening fund and three transfers","supply two hundred and fifty euros.","€100 + 3 × €50","€250"],
    ["Credit total","All three credits add forty-eight","euros and sixty cents.","€10 + €16 + €22.60","€48.60"],
    ["A tempting mistake","Did compounding alone","create all that credit?","CREDIT ON CREDIT","€48.60?"],
    ["Change one rule","Stop credits earning credits.","Keep the transfers earning.","COMPARISON","Same cash flow"],
    ["New bases","Use only the original fund","and transfers already received.","CREDIT BASES","€100 / €150 / €200"],
    ["Three credits","Those credits are ten, fifteen","and twenty euros.","€10 + €15 + €20","€45"],
    ["Without compounding","The fund now holds two hundred","and ninety-five euros.","€250 + €45","€295"],
    ["Isolate the effect","The difference is three euros","and sixty cents.","€298.60 − €295","€3.60"],
    ["Why that much?","One euro in year two. Two euros","and sixty cents in year three.","€1 + €2.60","€3.60"],
    ["Back to the studio","Restore compounding.","Now change only the timing.","NEW QUESTION","When is cash ready?"],
    ["Money in advance","Suppose income arrives early","and running costs are set aside.","RESERVE COSTS","€550 − €500"],
    ["Switch the order","Move each fifty before the credit.","Never count it twice.","YEAR START","Transfer → Credit"],
    ["First early transfer","Our first credit now uses","one hundred and fifty euros.","€100 + €50","€150"],
    ["Close year one","Fifteen euros of credit bring us","to one hundred and sixty-five.","€150 + €15","€165"],
    ["Close year two","Transfer first. Add twenty-one euros","and fifty cents in credit.","€165 + €50 + €21.50","€236.50"],
    ["Close year three","Our last credit is twenty-eight","euros and sixty-five cents.","10% OF €286.50","€28.65"],
    ["Across the line","Three hundred and fifteen euros","and fifteen cents. Enough!","€286.50 + €28.65","€315.15"],
    ["Compare both","Both schedules move the same","hundred and fifty euros in total.","TOTAL TRANSFERS","€150 each"],
    ["Timing difference","The early schedule gains sixteen","euros and fifty-five cents.","€315.15 − €298.60","€16.55"],
    ["Find the source","Each transfer earns one extra round.","Earlier credits can earn again.","EXTRA CREDIT","€5 + €5.50 + €6.05"],
    ["Is it feasible?","What if income arrives","only after each year's shows?","EARLY TRANSFER","Possible?"],
    ["Think about timing","","","FUTURE CASH","Available now?"],
    ["Reality check","Then the early transfer needs","another source of money.","NO ADVANCE","Keep year-end timing"],
    ["Zero-rate check","Set the rate to zero.","Should timing still matter here?","CREDIT RATE","0%"],
    ["Remove the credit","Both end at two hundred and fifty.","Only the transfers remain on top.","€100 + 3 × €50","€250 each"],
    ["A different test","Restore ten percent at year end.","Cut yearly costs by one euro.","YEARLY COSTS","€500 → €499"],
    ["Try the ledger","Will fifty-one euros a year","now cover the repair?","NEW SURPLUS","€51 per year"],
    ["Make a prediction","","","YEAR-END TRANSFERS","Enough for €300?"],
    ["Check your reasoning","Each extra euro has a different","number of years to grow.","EXTRA ROUND COUNT","2 / 1 / 0"],
    ["What changed?","Together they add three euros","and thirty-one cents.","€1.21 + €1.10 + €1","€3.31"],
    ["Repair approved","Three hundred and one euros","and ninety-one cents. We're back!","€298.60 + €3.31","€301.91"],
    ["Name your assumptions","Our result depends on the price,","the rate and when money arrives.","FICTIONAL MODEL","No return promised"],
    ["Your turn","Try the chess club assessment.","Which credit earns a credit there?","TR102-M1-L4","Show both years"]
  ];
  const cues=Object.freeze(script.map(([title,a,b],i)=>Object.freeze({
    number:i+1,title,start:i*beat,end:(i+1)*beat,lines:Object.freeze([a,b]),text:(a+' '+b).trim()
  })));
  const duration=cues.length*beat;
  const time=s=>new Date(s*1000).toISOString().slice(11,23);
  const vtt='WEBVTT\n\n'+cues.filter(c=>c.text).map(c=>
    time(c.start)+' --> '+time(c.end)+'\n'+c.lines.join('\n')+'\n').join('\n');
  const transcript='Can we get back on air? · '+id+' · Trading\nSynthetic English teacher · Fictional classroom exercise\n\n'+cues.map(c=>time(c.start).slice(3,8)+' · '+c.title+'\n'+(c.text||'[Six seconds for your decision]')).join('\n\n');
  const narration=cues.map(c=>c.text?Object.freeze({
    cue:c.number,text:c.text,start:c.start+0.1,limit:beat-0.2
  }):null);
  Object.freeze(narration);
  const clamp=x=>Math.max(0,Math.min(x,1));
  function smooth(x){x=clamp(x);return x*x*(3-2*x)}
  function at(seconds) {
    if(!Number.isFinite(seconds)||seconds<0||seconds>=duration) throw RangeError('Outside radio club timeline');
    return cues[Math.floor(seconds/beat)];
  }
  const brandName='Hephzibah Behulah University';
  // Cent ledger. Advance transfers require surplus already available.
  function ledger({early=false,compound=true,cost=500,pct=10}={}){
    const transfer=(550-cost)*100;
    let opening=10000,principal=10000;
    return Array.from({length:3},()=>{
      const base=(compound?opening:principal)+(early?transfer:0);
      const credit=Math.floor((base*pct+50)/100);
      const close=opening+credit+transfer;
      const row={opening,transfer,base,credit,close};
      principal+=transfer;opening=close;return row;
    });
  }
  const ink='#0b1830',dark='#172e47',cyan='#73e9dc',peach='#ffc565',
    red='#ff856f',paper='#fff6df',skin='#a95032',hair='#29162e',sleeve='#7443ae';
  function art(g){
    function box(x,y,w,h,r,c){
      if(w<=0||h<=0)return;
      g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
    }
    function dot(x,y,a,b,c){
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.fill();
    }
    function line(c,w,x,y,...p){
      g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);
      while(p.length)g.lineTo(p.shift(),p.shift());
      g.stroke();
    }
    function text(value,x,y,size,c,max=478){
      g.fillStyle=c;g.font='800 '+size+'px "Segoe UI", Arial, sans-serif';
      g.textAlign='center';g.textBaseline='middle';g.fillText(value,x,y,max);
    }
    function local(x,y,a,fn){
      g.save();g.translate(x,y);g.rotate(a);fn();g.restore();
    }
    function mark(logo){
      const w=logo.naturalWidth||logo.width,h=logo.naturalHeight||logo.height;
      if(!(w>0&&h>0))throw Error('Load official HBU logo');
      box(24,22,157,63,8,'white');g.drawImage(logo,30,54-72*h/w,144,144*h/w);
    }
    function booth(t,on){
      box(0,0,720,960,0,ink);
      for(let j=0;j<21;j++)box(3+j*35,105,24,370,8,j%2?'#362845':'#283150');
      box(17,103,506,361,22,'#06142488');
      for(let i=0;i<34;i++){
        const amp=on?20+15*Math.sin(i+4*t):2;
        line(on?cyan:'#685778',4,33+i*14,401-amp,33+i*14,401+amp);
      }
    }
    // Nia holds one earcup and reaches for the physical fader with her other hand.
    function host(x,y,t,mood,hx,hy){
      const bounce=Math.sin(t*3), surprised=mood==='gap',smile=mood==='win';
      const tilt=mood==='think'?-.14:surprised?.1:.035*bounce;
      local(x,y+3*bounce,0,()=>{
        box(-82,70,164,145,45,sleeve);
        line(peach,8,-32,80,0,116,32,80);
        box(-26,132,52,30,6,paper);text('NIA',0,147,17,ink,43);
        box(-22,38,44,58,14,skin);
        local(0,0,tilt,()=>{
          for(let k=0;k<8;k++)dot(69*Math.cos(k*.785),62*Math.sin(k*.785)-16,36,37,hair);
          dot(-44,-87,45,38,hair);
          dot(0,-11,75,92,peach);
          dot(0,-10,68,85,hair);
          dot(0,3,65,75,skin);
          dot(-33,-56,46,25,hair);
          dot(34,-60,42,18,hair);
          for(const d of [-1,1]){
            box(69*d-14,-19,28,63,12,ink);box(75*d-7,-11,14,47,7,cyan);
            const bx=25*d,by=-20-(surprised?10:0)+(mood==='think'?6*d:0);
            line(hair,5,bx-11,by,bx,by-3,bx+10,by+2);
            const blink=(t+1.3)%4.4<.12;
            dot(bx,6,17,blink?1:15,paper);
            if(!blink){
              const off=(hx-270)*.031;
              dot(bx+off,11,8,10,hair);dot(bx+off+2,7,3,3,'white');
            }
          }
          dot(4,29,6,3,'#793220');
          if(surprised)dot(4,49,10,12,hair);
          else if(smile){dot(3,47,20,12,hair);line('white',5,-11,43,16,43)}
          else line(hair,4,-12,47,2,51,17,mood==='think'?52:43);
        });
      });
      const lift=surprised||smile?16:0;
      line(sleeve,34,x-56,y+112,x-92,y+97,x-84,y+49-lift);
      dot(x-84,y+30-lift,17,22,skin);
      line(skin,8,x-92,y+27-lift,x-94,y+6-lift);
      line(sleeve,36,x+54,y+112,x+87,y+165,hx-12,hy-19);
      line(peach,9,hx-22,hy-12,hx-2,hy-27);
      dot(hx,hy-7,18,18,skin);line(skin,11,hx,hy-10,hx+12,hy+2);
    }
    function mic(x,y,t,on){
      local(x,y,on?.12*Math.sin(6*t):-.12,()=>{
        line(cyan,7,-24,49,24,49);line(cyan,6,0,45,0,19);
        box(-23,-51,46,81,22,on?peach:'#9ac1d7');
        for(let i=0;i<3;i++)line(dark,3,-11,-39+6*i,11,-39+6*i);
        for(const d of [-1,1])dot(d*9,-9,4,5,ink);
        line(ink,3,-8,8,0,on?13:5,8,8);
      });
    }
    return {box,dot,line,text,local,mark,booth,host,mic};
  }

  const euro=c=>'€'+(c%100?(c/100).toFixed(2):c/100);
  function drawFrame(ctx,seconds,logo){
    const cue=at(seconds),n=cue.number,t=seconds,u=t-cue.start,move=smooth((u-.35)/3.7);
    const {box,dot,line,text,mark,booth,host,mic}=art(ctx);
    const hold=!cue.text,win=n===44||n===58,early=n>=39&&n<=49;
    const mode=n>=31&&n<=36?'noCompound':early?'early':n===52?'zero':n>=53&&n<=58?'cut':'base';
    const rows=ledger({early,compound:mode!=='noCompound',pct:mode==='zero'?0:10,cost:mode==='cut'?499:500});
    const mood=hold?'think':win?'win':[1,26,27,30,35,46,50].includes(n)?'gap':'normal';
    ctx.save();ctx.scale(2,2);ctx.lineCap=ctx.lineJoin='round';
    booth(t,n===58);
    box(256,126,244,76,15,win?cyan:dark);
    text(n===60?'CHESS CLUB':n===58?'ON AIR':n===44?'WHAT IF?':'RADIO CLUB',378,163,31,win?ink:paper,220);
    mic(444,290,t,n===58);
    box(253,222,140,132,18,dark);
    text(hold?'PREDICT':'TARGET',323,254,19,cyan,125);
    text(hold?'?':n===60?'€260':'€300',323,308,40,peach,115);
    if(hold)box(270,337,106*(1-u/beat),6,3,peach);
    box(15,426,510,330,21,dark);
    // Fader position controls the movement of the cash, not the credit rate.
    const flow={4:'€100',5:'€550',6:'−€500',9:'€50',13:'+€10',14:'+€50',15:'€160',
      18:'+€10',19:'+€5',20:'+€1',21:'+€16',22:'+€50',23:'+€22.60',24:'+€50',27:'−€1.40',
      28:'€150',29:'+€48.60',33:'+€45',35:'€3.60',36:'+€2.60',38:'−€500',39:'BEFORE',
      40:'€150',41:'+€15',42:'+€21.50',43:'+€28.65',44:'€315.15',46:'€16.55',50:'WAIT',
      52:'€0',53:'−€1',54:'€51',57:'+€3.31',58:'€301.91'}[n];
    const action=!!flow;
    const base=action?move:.42+.08*Math.sin(2*t);
    const hx=hold?228+18*Math.sin(t*2):action?226+122*base:247+70*base;
    box(63,436,416,42,11,ink);
    for(let i=0;i<18;i++)line('#607494',2,96+i*20,446,96+i*20,468);
    line(cyan,7,104,457,hx,457);
    box(hx-25,435,50,44,8,peach);
    line(ink,4,hx-17,457,hx+17,457);
    host(138,241,t,mood,hx,446);
    // Tape passes through the signal path while the corresponding control travels.
    if(action&&n!==58&&n!==39){
      const neg=flow.startsWith('−'),color=neg?red:cyan;
      const x=308+132*(neg?1-move:move);
      box(257,365,236,48,13,ink);
      line(color,4,270,389,477,389);
      box(x-49,368,98,42,10,color);
      text(flow,x,389,22,ink,94);
    }
    if(n===11||n===37||n===39){
      const first=n===39?'MOVE':'CREDIT',second=n===39?'CREDIT':'MOVE';
      box(248,216,149,143,17,dark);
      text('1 · '+first,323,259,21,u<3?peach:paper,137);
      text('2 · '+second,323,308,21,u>=3?peach:paper,137);
    }
    box(26,486,488,111,14,hold?peach:paper);
    const card=script[n-1];
    text(card[3],270,514,23,dark,455);
    const wait=[14,22,26,34,41,44,58].includes(n)&&u<1.4;
    text(wait?'…':card[4],270,560,39,ink,455);

    function cell(x,top,bottom,active){
      box(x-74,612,148,121,15,active?cyan:ink);
      text(top,x,638,19,active?ink:cyan,135);
      text(bottom,x,681,29,active?ink:paper,135);
      line(active?ink:'#5d7285',4,x-46,713,x+46,713);
      if(active)dot(x-46+92*move,713,6,6,ink);
    }
    function trio(labels,values,active=0){
      labels.forEach((v,i)=>cell(108+162*i,v,values[i],active===i+1));
    }
    function years(count,active){
      trio(['YEAR 1','YEAR 2','YEAR 3'],rows.map((r,i)=>i<count&&!(wait&&i===count-1)?euro(r.close):'—'),active);
    }
    if(n<=12){
      trio(['INCOME','COSTS','SURPLUS'],[n>=5?'€550':'?',n>=6?'€500':'?',n>=9?'€50':'?'],n===5?1:n===6?2:n>=7?3:0);
    }else if(n<=17)years(n>=14?1:0,n>=15?2:1);
    else if(n<=21){
      trio(['ORIGINAL','TRANSFER','OLD CREDIT'],['+€10',n>=19?'+€5':'?',n>=20?'+€1':'?'],n-17);
    }else if(n<=30)years(n<26?2:3,n===22?2:3);
    else if(n<=33)trio(['YEAR 1','YEAR 2','YEAR 3'],rows.map(r=>n===31?'?':euro(n===32?r.base:r.credit)),1+Math.floor(u/2));
    else if(n<=36)trio(['STANDARD','NO COMPOUND','GAP'],['€298.60','€295',n>=35?'€3.60':'?'],n===34?2:3);
    else if(n<=40)trio(['INCOME','RESERVE','READY'],['€550','€500','€50'],n===37?0:n===38?2:3);
    else if(n<=44)years(n===41?1:n<44?2:3,n===41?1:n===42?2:3);
    else if(n<=50)trio(['YEAR END','YEAR START','GAP'],['€298.60','€315.15',n>=46?'€16.55':'?'],n===45?1:n===50?1:2);
    else if(n<=52)trio(['OPENING','TRANSFERS','TOTAL'],['€100','€150',n===52?'€250':'?'],3);
    else if(n<=55)trio(['INCOME','COSTS','SURPLUS'],['€550','€499','€51'],3);
    else if(n<=57)trio(['FIRST €1','NEXT €1','LAST €1'],n===56?['2 rounds','1 round','0 rounds']:['€1.21','€1.10','€1'],1+Math.floor(u/2));
    else if(n===58)years(3,3);
    else if(n===59)trio(['PRICE','RATE','TIMING'],['€300','10%','Year end']);
    else trio(['OPENING','RATE','TARGET'],['€200','5%','€260']);
    box(0,760,540,200,0,ink);
    text(hold?'Take a moment to decide.':cue.lines[0],270,795,25,paper,470);
    text(cue.lines[1],270,831,25,paper,470);
    box(34,864,472,4,2,dark);box(34,864,472*t/duration,4,2,peach);
    text(brandName,270,901,22,paper,474);
    box(0,0,540,104,0,ink);mark(logo);
    text('TR102-M1-L1  /  FICTIONAL',350,36,18,cyan,285);
    text(cue.title,351,72,26,paper,299);
    ctx.restore();
  }

  // Draw a 1280 × 720 landscape cover or a portrait poster on the lesson canvas.
  function drawCover(ctx,logo){
    if(ctx.canvas.width===width&&ctx.canvas.height===height){
      drawFrame(ctx,3,logo);
      return;
    }
    const {booth,mark,text,host,mic}=art(ctx);
    ctx.save();ctx.scale(2,2);ctx.lineCap=ctx.lineJoin='round';
    booth(1,false);mark(logo);
    text('TR102-M1-L1',304,56,22,cyan,186);
    text('BACK ON AIR',199,159,49,paper,345);
    text('FOR €300?',196,222,62,peach,342);
    text(brandName,199,319,19,cyan,353);
    host(497,143,1,'gap',573,317);mic(386,247,0,false);
    ctx.restore();
  }
  function mixVoice(clips){
    if(!Array.isArray(clips)||clips.length!==cues.length)throw Error('Supply 60 voice slots');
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
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete radio club video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }
  async function teacher(progress=()=>{}){
    const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm');
    const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'});
    const clips=[];
    for(const slot of narration){
      if(!slot){clips.push(null);continue}
      let clip;
      for(const speed of [1,1.04,1.08]){
        const take=await tts.generate(slot.text,{voice:'af_heart',speed});
        if(take.sampling_rate!==rate)throw Error('Voice rate at '+slot.cue);
        if(take.audio.length>rate*slot.limit)continue;
        let peak=0;
        for(const x of take.audio)peak=Math.max(peak,Math.abs(x));
        if(!Number.isFinite(peak)||peak<=.01)throw Error('Voice level at '+slot.cue);
        clip=take.audio.map(x=>x*.76/peak);
        break;
      }
      if(!clip)throw Error('Retake overlong speech at '+slot.cue);
      clips.push(clip);
      progress(slot.cue,clip.length/rate);
    }
    mixVoice(clips);
    return clips;
  }
  async function master(logo,progress=()=>{}){
    const media=await import('https://cdn.jsdelivr.net/npm/mediabunny@1.66.7/+esm');
    const {registerAacEncoder}=await import('https://cdn.jsdelivr.net/npm/@mediabunny/aac-encoder@1.66.8/+esm');
    registerAacEncoder();
    const clips=await teacher((i,s)=>progress('speech',i,s));
    const visual=await renderVisual(logo,(i,n)=>progress('picture',i,n));
    return withVoice(visual,clips,media);
  }
  root.RadioClubFilm=Object.freeze({
    id,width,height,fps,beat,duration,cues,narration,vtt,transcript,at,ledger,
    drawCover,drawFrame,renderVisual,mixVoice,withVoice,teacher,master
  });
})(typeof window==='undefined'?globalThis:window);
