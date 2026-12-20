// AI103-M3-L1 production source. Load renderer.js and narration.js before exporting.
// The campus assets and student progress records are independent of this review file.
(function(root){
  'use strict';
  const id='AI103-M3-L1', width=1080, height=1920, fps=30, beat=5, rate=24000;
  const training=[4,0,3,1,2], validation=[[1,0],[3,2],[2,0]], test=[[2,1],[4,2],[1,0]];
  const warning=count=>count<=2;
  const correct=(rows,rule)=>rows.filter(([start,end])=>rule(start)===(end===0)).length;
  const baseline=()=>training.filter(n=>n===0).length>training.length/2;
  const selected=correct(validation,warning)>correct(validation,baseline)?warning:baseline;
  const sections=['East Gate','The wrong shortcut','Training','Validation','Freeze the rule','Test','A new decision'];
  const words=[
    "Meet Nia, the bike dispatcher at East Gate.",
    "Can she warn riders before the rack runs empty?",
    "At eight, she counts the bikes available.",
    "She predicts whether any will remain at nine.",
    "Zero means empty. Even one means bikes left.",
    "Imagine eleven mornings with no delivery van.",
    "Her first idea? Try ten rules. Keep the winner.",
    "But if she scores it on those same mornings?",
    "A lucky fit could look like a reliable forecast.",
    "Give three envelopes three different jobs.",
    "Train on days one through five. Read the nine o’clock counts.",
    "Four, zero, three, one and two.",
    "Which outcome happened most often?",
    "",
    "Four mornings had bikes left. That’s our baseline prediction.",
    "Nia’s second rule warns at two bikes or fewer.",
    "Compare correct calls. A tie keeps the simpler baseline.",
    "Now open validation. Days six to eight.",
    "One becomes zero. Three becomes two. Two becomes zero.",
    "The baseline gets only the middle morning right.",
    "The warning rule gets all three right. Choose it.",
    "Would you advertise perfect accuracy?",
    "",
    "No. Those scores helped choose the rule.",
    "Lock the rule before opening the final envelope.",
    "Days nine to eleven start with two, four and one.",
    "Make your three predictions before nine o’clock.",
    "",
    "Empty, bikes left, empty. Now check the outcomes.",
    "One, two and zero bikes remain.",
    "Day nine was a false alarm. One bike remained.",
    "Two correct out of three. Report that test score separately.",
    "One mistake changes accuracy by a third here.",
    "What if Nia lowers the cutoff after seeing this?",
    "Those mornings helped redesign it. Reserve fresh, later mornings.",
    "In the worked case, explain why the scores differ."
];
  function linesFor(text){
    const lines=[];
    for(const word of text.split(' ')){
      if(!word)continue;
      if(!lines.length||lines.at(-1).length+word.length>31)lines.push(word);
      else lines[lines.length-1]+=' '+word;
    }
    return Object.freeze(lines);
  }
  const cues=words.map((text,i)=>Object.freeze({
    number:i+1,start:i*beat,end:(i+1)*beat,text,lines:linesFor(text),
    title:sections[[6,10,15,21,25,32,36].findIndex(x=>i<x)]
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
    if(!Number.isFinite(seconds)||seconds<0||seconds>=duration) throw RangeError('Outside East Gate timeline');
    return cues[Math.floor(seconds/beat)];
  }

  const ink='#10283b',teal='#087568',mint='#84f1ce',coral='#bb3e32',sun='#ffbd45',paper='#fff4dd',snow='#fffef6';
  function tools(g){
    const box=(x,y,w,h,c,r=8)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()};
    const dot=(x,y,r,c,h=r)=>{g.beginPath();g.ellipse(x,y,r,h,0,0,Math.PI*2);g.fillStyle=c;g.fill()};
    const path=(p,c,w=3,fill=false)=>{g.beginPath();for(const point of p)g.lineTo(...point);g.lineWidth=w;g.strokeStyle=g.fillStyle=c;g.lineJoin=g.lineCap='round';if(fill)g.fill();else g.stroke()};
    const text=(s,x,y,size,c=ink,max=485,weight=800)=>{g.textAlign='center';g.fillStyle=c;g.font=weight+' '+size+'px Arial';g.fillText(String(s),x,y,max)};
    const local=(x,y,z,angle,paint)=>{g.save();g.translate(x,y);g.scale(z,z);g.rotate(angle);paint();g.restore()};
    return {box,dot,path,text,local};
  }
  function bike(g,x,y,z,turn,paint){
    const {dot,path,local}=tools(g);
    local(x,y,z,0,()=>{
      for(const wheel of [-28,28]){
        dot(wheel,0,17,ink);dot(wheel,0,13,snow);
        for(let i=0;i<4;i++){const a=i*Math.PI/4+turn,dx=13*Math.cos(a),dy=13*Math.sin(a);
          path([[wheel-dx,-dy],[wheel+dx,dy]],'#76989c',1)}
        dot(wheel,0,3,ink);
      }
      path([[-28,0],[-13,-22],[0,0],[-28,0]],paint,4);
      path([[-13,-22],[18,-22],[0,0],[18,-22],[28,0]],paint,4);
      path([[-17,-29],[-12,-22]],ink);path([[-23,-30],[-11,-30]],ink,5);
      path([[19,-22],[15,-35],[26,-35]],ink,4);dot(0,0,5,ink);
    });
  }
  function nia(g,x,y,z,seconds,mood,reach){
    const {box,dot,path,text,local}=tools(g);
    const bob=Math.sin(seconds*3.1),ask=mood==='think',shock=mood==='surprise',smile=mood==='joy';
    local(x,y,z,0,()=>{
      dot(-45,-37,32,'#33213a');dot(37,-38,30,'#33213a');
      box(-44,40,88,84,teal,26);box(-27,54,10,63,mint,4);box(17,54,10,63,mint,4);
      path([[-31,60],[-57,86],[-34,99]],teal,19);dot(-30,100,11,'#aa553b');
      const hx=56+51*reach,hy=(ask?29:76)+reach*14+bob*3;
      path([[35,58],[56,89],[hx,hy]],teal,20);
      path([[hx,hy],[hx+7,hy-19]],'#ad5437',8);dot(hx,hy,11,'#c46742');
      local(0,bob*2,1,ask?-.12:shock?.08:0,()=>{
        dot(0,-3,58,'#33213a');dot(2,2,52,'#ae583a');
        for(const j of [-1,1]){
          dot(j*53,8,9,'#b55f40');dot(j*52,19,4,sun);
          dot(j*20,3,14,snow,shock?18:13);
          if(smile||Math.sin(seconds*2.7)>.995)path([[j*20-9,3],[j*20,-3],[j*20+9,3]],ink,4);
          else {dot(j*20+4,3,8,ink,shock?11:9);dot(j*20+6,0,3,snow)}
          path([[j*12,-15-(shock?5:0)],[j*25,-19-(ask&&j>0?6:0)]],ink,4);
          dot(j*35,21,8,'#e98364',4);
        }
        if(shock)dot(4,30,8,ink,10);
        else if(smile){dot(3,30,15,ink,10);box(-8,23,22,6,snow,3)}
        else path([[-7,29],[3,ask?28:34],[14,26]],ink,4);
        dot(0,-36,57,sun,31);box(-60,-32,122,12,'#ffc85c',6);box(-8,-65,15,37,ink,6);
        box(-48,-34,110,7,'#f99334',3);
        if(ask||shock||smile)text(ask?'?':shock?'!':'✦',71,-30+5*bob,42,shock?coral:ink);
      });
    });
  }
  function street(g,s,n,t){
    const {box,dot,path,text}=tools(g);
    box(0,83,540,277,'#91dce7',0);dot(452,153,51,'#ffe184');
    for(let i=0;i<3;i++){let x=(i*250+s*7)%730-90;dot(x,113,36,snow,7);dot(x+9,109,15,snow,10)}
    for(let j=0;j<11;j++){const h=60+(j*47)%74;
      box(53*j,276-h,49,h,'#719ea6',2);
      for(let k=0;k<3;k++)box(53*j+6+13*k,290-h,7,9,'#badce0',1)}
    box(0,266,540,94,'#eed2a0',0);box(0,299,540,61,'#cc9f76',0);
    box(181,131,331,42,ink,20);text('EAST GATE   /   BIKE HIRE',346,159,18,snow,300);
    path([[229,284],[229,221],[480,221],[480,284]],'#385463',6);
    for(let k=0;k<4;k++)path([[265+k*65,224],[265+k*65,285]],'#385463',4);
    let count=n===1?4:n===2?0:n===3?3:n===4?1:n===5?0:3;
    if(n===6)count=1;
    let label=n<7?'No van deliveries':n<11?'Earlier  →  Later':n<16?'01   TRAIN':n<25?'02   VALIDATE':'03   TEST';
    if(n>=19&&n<=24||n>=26&&n<=30){
      const late=n>=26;
      const j=Math.min(2,Math.floor(t/1.67));
      const row=(late?test:validation)[j];
      const reveal=n===30;
      count=row[reveal?1:0];
      label='Day '+(j+(late?9:6))+'   /   '+(reveal?'09:00':'08:00')+'    •    '+count+' bikes';
      if(count===1)label=label.slice(0,-1);
    }
    if(n>=31&&n<=33){count=1;label='Day 9   /   09:00   •   1 bike'}
    if(n>=34)count=2;
    const prev=n===2?4:n===3?0:n===4?3:n===5?1:count;
    for(let i=0;i<Math.max(count,prev);i++){
      const target=244+i*71;
      const travel=i>=count?smooth((t-i*.45)/2.2):i>=prev?1-smooth((t-i*.4)/2):0;
      bike(g,target+travel*355,268+5*(i%2),.73,travel*17,i%2?teal:coral);
    }
    const asking=[2,8,13,14,22,23,27,28,34].includes(n);
    const mood=asking?'think':[5,9,24,31].includes(n)?'surprise':[15,21,25,32,36].includes(n)?'joy':'focus';
    const reach=asking?0:smooth(t/1.8)*(1-smooth((t-3.6)/1.2));
    const x=83+10*Math.sin(s*.53);
    const pulling=[11,18,25,30,31,35].includes(n);
    if(pulling){
      const hx=x+.99*(56+51*reach),hy=224+.99*(76+reach*14+Math.sin(s*3.1)*3);
      path([[172,345],[hx,hy]],ink,8);
      path([[172,345],[172,365],[270,365]],teal,4);
      dot(172,345,9,ink);dot(hx,hy,16,coral);
    }
    nia(g,x,224,.99,s,mood,reach);
    box(217,302,301,40,ink,10);text(label,367,329,19,mint,282);
  }
  function board(g,n,t){
    const {box,dot,path,text,local}=tools(g);
    const hold=[14,23,28].includes(n);
    const phase=smooth(t/1.8);
    function title(s){text(s,270,411,28,ink,470)}
    function foot(s){text(s,270,682,21,teal,465)}
    function chip(x,y,w,label,color=ink,size=22){
      box(x-w/2,y-27,w,47,color,12);text(label,x,y+5,size,snow,w-14);
    }
    function envelope(x,y,label,days,color,k){
      local(x,y,1,0,()=>{
        box(-66,-30,132,88,color,10);
        path([[-65,-26],[0,16-87*k],[65,-26]],color,2,true);
        box(-57,-20-33*k,114,64,snow,6);
        path([[-66,-25],[0,21],[66,-25],[66,56],[-66,56]],color,1,true);
        text(label,0,44,17,snow,121);
        if(k===0)dot(0,13,9,sun);
        if(k>.95)text(label==='Train'?'09:00':label==='Validate'?'1  3  2':'2  4  1',0,-27,15);
        text(days,0,-80,18,ink,127);
      });
    }
    if(n<=6){
      title(['','Can Nia predict an empty rack?','What will riders find?','Count before you predict','Check one hour later','What counts as empty?','One morning, one record'][n]);
      for(let j=0;j<2;j++){
        const x=135+j*270,y=520;
        dot(x,y,70,j?teal:ink);dot(x,y,59,snow);
        for(let i=0;i<12;i++){const a=i*Math.PI/6;dot(x+50*Math.cos(a),y+50*Math.sin(a),2,ink)}
        const a=(8+j)*Math.PI/6;
        path([[x+33*Math.sin(a),y-33*Math.cos(a)],[x,y],[x,y-41]],ink,5);
        dot(x,y,6,coral);text(j?'09:00':'08:00',x,621,25,ink);
      }
      path([[212,520],[328,520],[315,510]],teal,4);dot(219+96*phase,520,8,coral);
      foot(['','East Gate · 11 fictional mornings','A one-hour forecast','Input · bikes at eight','Outcome · bikes at nine','0 = Empty   /   1 or more = Bikes left','Keep the dates in order'][n]);
    }else if(n<=9){
      title(n===7?'Ten rules compete':n===8?'Score the winner again?':'The winner’s advantage');
      for(let i=0;i<10;i++){
        const x=86+i%5*92,y=475+Math.floor(i/5)*80;
        const chosen=i===6&&n>6&&(n>7||t>3.1);
        chip(x,y+6*Math.sin(t*2+i),76,'R'+(i+1),chosen?coral:ink);
      }
      box(38,600,464,38,'#f8cb67',16);text('Same ten mornings',270,627,21);
      foot(n===7?'A proposed shortcut':n===8?'Which days are still unseen?':'Selection can reward luck');
    }else if(n===10||n===11||n===18||n===25||n>=34){
      title(n===10?'Split by time':n===11?'Fit a baseline':n===18?'Compare candidates':n===25?'Freeze the rule':n===34?'Lower the cutoff?':n===35?'Start a fresh test':'Your turn at East Gate');
      const open=n===10?0:n===11?1:n===18?2:n===25?0:n===35?0:3;
      ['Train','Validate','Test'].forEach((label,j)=>{
        const x=108+j*162;
        envelope(x,538,label,['Days 1–5','Days 6–8','Days 9–11'][j],[teal,ink,coral][j],open===j+1?phase:0);
      });
      if(n===25){const y=457+58*phase;box(410,y,43,38,sun);dot(431,y+15,5,ink);path([[431,y+15],[431,y+26]],ink,4)}
      foot(n===10?'Fit  →  choose  →  check':n===11?'Count the outcomes at nine':n===18?'Use days 6–8 to choose':n===25?'Warn at 2 or fewer':n===34?'Day 9 would shape the revision':n===35?'Reserve new dates after day 11':'AI103-M3-L2 · Explain the scores');
    }else if(n<=15){
      title(n===12?'Bikes left at nine':'Which label wins?');
      training.forEach((value,i)=>{
        const x=82+94*i;
        text('Day '+(i+1),x,471,17,ink,77);
        const shown=n>12||t>=.48*i;
        if(shown){
          box(x-36,493,72,76,value?teal:coral);
          text(value,x,546,42,snow);
          text(value?'Left':'Empty',x,595,18,ink,78);
        }
      });
      if(n===15)chip(270,634,250,'4 of 5 · Bikes left',teal);
      foot(n===15?'Predict Bikes left every day':'One vote per morning');
    }else if(n===16||n===17){
      title(n===16?'Try a threshold':'Score by accuracy');
      for(let j=0;j<5;j++){
        const x=80+95*j;
        dot(x,512,35,warning(j)?coral:teal);text(j,x,524,30,snow);
        text(warning(j)?'Empty':'Left',x,589,19,ink,80);
      }
      const m=Math.min(4,Math.floor(t));
      path([[80+95*m,444],[70+95*m,460],[90+95*m,460]],ink,1,true);
      foot(n===16?'Bikes at 08:00  →  call for 09:00':'Tie? Keep the constant baseline');
    }else{
      const blind=n>=26;
      const rows=blind?test:validation;
      const calls=blind?selected:n===20?baseline:warning;
      const showCall=n===20||n===21||n===22||n===23||n===24||n>=29;
      const showResult=!blind||n>=30;
      title(n===19?'Read the validation rows':n===20?'Always predict Bikes left':n===21?'Warn at two or fewer':n===22||n===23?'Perfect next week?':n===24?'Chosen on these days':n<=28?'Predict before opening':n===29?'Nia’s frozen calls':n===30?'Check the outcomes':n===31?'False alarm on day 9':n===32?'Report separately':'Only three test days');
      ['Day','08:00','Call','09:00'].forEach((v,i)=>text(v,[73,175,290,433][i],459,19));
      rows.forEach(([start,end],j)=>{
        const y=504+j*55;
        const reveal=(n!==19&&n!==30)||t>=.2+j*1.67;
        const good=calls(start)===(end===0);
        const shown=showResult&&reveal;
        box(33,y-30,474,48,shown&&showCall?(good?'#b8efd4':'#ffc1af'):'#e2e8e4');
        text(j+(blind?9:6),73,y+2,23);
        if(n!==19||reveal)text(start,175,y+2,25);
        if(j===(n>=31?0:Math.min(2,Math.floor(t/1.67))))path([[16,y-16],[29,y-6],[16,y+4]],coral,1,true);
        if(showCall&&(n!==29||t>.18+j*.8))text(calls(start)?'Empty':'Bikes left',290,y+2,19,ink,126);
        else text('?',290,y+2,22);
        text(shown?end:'?',433,y+2,24);
        if(shown&&showCall)text(good?'✓':'×',479,y+2,23,good?teal:coral);
      });
      const score=correct(rows,calls);
      foot(n===19?'Zero at nine means Empty':n===20?'Baseline · '+score+'/3 correct':n===21?'Warning · '+score+'/3 correct':n<=23?'Validation · 3/3':n===24?'Choosing affects the score':n<=28?'Warn at 2 or fewer':n===29?'Calls locked · no peeking':n===30?'Compare each call':n===31?'Warned Empty · 1 remained':n===32?'Validation 3/3   •   Test '+score+'/3':'One call = ⅓ of this score');
    }
    if(hold){
      box(80,699,380,8,'#c7cdbc');box(80,699,Math.max(1,380*(1-t/beat)),8,teal);
    }
  }
  function drawFrame(g,s,logo){
    const cue=at(s),t=s-cue.start;
    const {box,text}=tools(g);
    g.save();g.scale(g.canvas.width/540,g.canvas.height/960);
    box(0,0,540,960,ink,0);
    street(g,s,cue.number,t);
    box(12,367,516,358,paper,23);
    board(g,cue.number,t);
    g.drawImage(logo,15,12,153,153*460/1280);
    text('Hephzibah Behulah University',350,41,20,snow,326);
    text('AI   /   MACHINE LEARNING',350,64,15,mint,300);
    box(16,744,508,140,'#071c2b',18);
    const words=cue.text?cue.lines:['Your turn','Make a prediction.'];
    words.forEach((line,i)=>text(line,270,823+(i-(words.length-1)/2)*33,23,snow,477,700));
    text(id+'    /    '+cue.title,270,918,17,mint);
    box(22,937,496,6,'#355066',3);box(22,937,Math.max(1,496*s/duration),6,sun,3);
    g.restore();
  }
  function drawCover(g,logo){
    const vertical=g.canvas.height>g.canvas.width;
    const {box,text,dot}=tools(g);
    g.save();g.scale(g.canvas.width/(vertical?540:960),g.canvas.height/(vertical?960:540));
    box(0,0,960,960,ink,0);
    dot(vertical?310:730,vertical?613:300,vertical?233:210,sun);
    if(vertical){
      g.drawImage(logo,30,22,190,190*460/1280);
      text('Hephzibah Behulah University',270,140,21,mint);
      text('A PERFECT',270,230,71,snow);text('FORECAST?',270,315,72,snow);
      nia(g,197,598,2.4,1,'surprise',.6);bike(g,378,753,2.8,.5,coral);
      text('AI103-M3-L1   /   EAST GATE',270,919,23,mint);
    }else{
      g.drawImage(logo,45,38,195,195*460/1280);
      text('A PERFECT',255,234,70,snow);text('FORECAST?',255,313,72,snow);
      text('AI103-M3-L1   /   EAST GATE',250,375,23,mint);
      text('Hephzibah Behulah University',249,488,23,snow);
      nia(g,668,252,1.94,1,'surprise',.55);bike(g,820,397,2.55,.3,coral);
    }
    g.restore();
  }
  function mixVoice(clips){
    if(!Array.isArray(clips)||clips.length!==cues.length)throw Error('Supply 36 voice slots');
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
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete East Gate video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }
  root.EastGateFilm=Object.freeze({
    id,drawCover,width,height,fps,beat,duration,cues,narration,vtt,transcript,at,drawFrame,renderVisual,mixVoice,withVoice
  });
})(typeof window==='undefined'?globalThis:window);
