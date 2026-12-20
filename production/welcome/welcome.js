var duration=132;
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
// Opt in only for a separate YouTube review master. Preserve the campus timing by default.
function youtubeWelcome(episode){
 if(episode.key!=='welcome'||episode.starts.join()!=='0,8,16,24,32,42,51,59,67,75,83,91,99,107,115,124')
   throw Error('Review reveal timing against the new voice cues first');
 return {...episode,cut:'youtube-predictions'};
}
function drawFrame(g,seconds,ep,logo){
 const youtube=ep.cut==='youtube-predictions';
 const i=ep.starts.findLastIndex(t=>t<=seconds), t=seconds-ep.starts[i],d=ep.lengths[i],u=t/d;
 const move=(a,b)=>smooth((t-a)/(b-a)),lerp=(x,y,k)=>x+(y-x)*k;
 const {PI,sin,cos}=Math,navy='#08142b',milk='#fff5dc',gold='#ffd36d',ice='#80f4ec',rose='#ff8e72',ink='#10182e';
 const grad=(x,y,X,Y,...colors)=>{let b=g.createLinearGradient(x,y,X,Y);colors.forEach((v,n)=>b.addColorStop(n/(colors.length-1),v));return b};
 function box(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function disc(x,y,r,c,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,2*PI);g.fillStyle=c;g.fill()}
 function line(ps,c,w=3,fill=false){g.beginPath();for(const [x,y] of ps)g.lineTo(x,y);g.lineCap='round';g.lineJoin='round';if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}}
 function label(text,x,y,size,c=milk,max=1160,font='Arial',weight=700){g.textAlign='center';g.fillStyle=c;g.font=weight+' '+size+'px '+font;g.fillText(text,x,y,max)}
 function local(x,y,s,r,paint){g.save();g.translate(x,y);g.scale(s,s);g.rotate(r);paint();g.restore()}
 function glow(x,y,r,c){const b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,c);b.addColorStop(1,c.slice(0,7)+'00');disc(x,y,r,b)}
 function star(x,y,r,c){line([[x,y-r],[x+r*.23,y-r*.2],[x+r,y],[x+r*.22,y+r*.24],[x,y+r],[x-r*.2,y+r*.2],[x-r,y],[x-r*.23,y-r*.2]],c,0,true)}
 function pip(x,y,s,mood=0,arm=0,r=0){
   local(x,y+5*sin(seconds*4),s,r,()=>{
     let wave=sin(seconds*5);
     glow(0,0,154,'#ffb62048');
     for(let j of [-1,1]){
       let hand=42+wave*6-(j===1?arm:0)*98,reach=j*(91+(j===1?arm*18:0));
       line([[j*38,50],[j*48,92+wave*j*9]],ink,17);
       disc(j*50,92+wave*j*9,21,'#2cb3bc',12);
       line([[j*62,14],[j*79,34],[reach,hand]],ink,18);
       disc(reach,hand,17,ice);disc(reach-5,hand-4,5,milk);
     }
     box(-75,-65,150,144,grad(-42,-65,43,78,'#fff6b8',gold,'#e98224'),56);
     box(-65,-45,130,94,ink,39);
     line([[-4,-53],[13,-90],[-5,-88],[4,-118]],gold,10);star(4,-119,11+wave*3,milk);
     for(const j of [-1,1]){
       let X=j*27;
       if(mood===2)line([[X-11,6],[X,-5],[X+11,6]],ice,6);
       else {disc(X,2,9,milk,Math.abs(sin(seconds*1.52))<.055?2:mood===1?17:12);disc(X+4,3,4,ink)}
       line([[X-9,-22-j*3],[X+10,-22+j*(mood===1?7:2)]],gold,4);
       disc(X*1.52,20,7,'#ff8885',4)
     }
     if(mood===1)disc(0,23,9,rose,11);else line([[-10,22],[0,28+wave*2],[10,22]],milk,4);
     if(mood===1){label('!',77,-62,61,rose)}if(mood===2){star(87,-53,11+wave*3,gold);star(-82,-67,16-wave*4,milk)}
   })
 }
 function town(lit){
   for(let j=-1;j<12;j++){
     let x=j*138-45*u,h=105+72*cos(j*71);
     box(x,504-h,134,h+124,j%2?'#19304b':'#203d56');
     line([[x-8,504-h],[x+65,445-h],[x+141,504-h]],'#142439',0,true);
     for(let k=0;k<3;k++)for(let row=0;row<2;row++)box(x+14+38*k,521-h+row*47,22,32,lit&&(j+row+k)%3?gold:'#0a1c30',4);
   }
   box(0,514,1280,206,grad(0,514,0,720,'#153550',navy));
   for(let j=0;j<21;j++)line([[640+(j-10)*33,514],[640+(j-10)*128,720]],'#34526a',1);
   for(let j=0;j<12;j++){let x=j*120-20,y=142+74*sin(PI*x/1280);line([[x,y],[x+120,142+74*sin(PI*(x+120)/1280)]],ink,5);if(lit)glow(x,y+15,69,'#ffcd6277');disc(x,y+15,11,lit?gold:'#495c71',15)}
 }
 function bread(x,y,s=1){local(x,y,s,-.15,()=>{disc(0,0,58,'#b0602f',30);disc(0,-6,57,grad(0,-36,0,20,'#fff1ae','#f49437'),27);for(let n=-1;n<=1;n++)line([[n*23-7,-23],[n*23+4,-8]],'#ad552b',6)})}
 function coin(x,y,k=1){disc(x,y,27*k,'#aa6420');disc(x,y-4,26*k,gold);label('€',x,y+6,30*k,'#83400c')}
 function card(x,y,w,h,top,bottom,color=gold){box(x-w/2,y-h/2+8,w,h,'#040c2099',18);box(x-w/2,y-h/2,w,h,'#183451',18);box(x-w/2+6,y-h/2+6,w-12,h-12,'#0c2036',14);label(top,x,y-8,26,milk,w-28);label(bottom,x,y+39,38,color,w-22)}
 function person(x,y,s,c,step=0,arm=0,tilt=0){local(x,y,s,tilt,()=>{
   for(let j of [-1,1]){line([[j*9,-55],[j*14+step*j,-26],[j*17+step*j*1.5,0]],ink,14);line([[j*17+step*j*1.5,0],[j*17+step*j*1.5+10,0]],'#3a2326',9)}
   line([[-17,-108],[14,-111],[29,-38],[-30,-38]],c,0,true);
   disc(0,-119,24,'#ad6247');disc(-4,-132,23,'#392334',13);disc(11,-119,3,ink);
   for(let j of [-1,1]){let dx=j*25+arm*44;line([[j*14,-94],[j*24+arm*20,-69],[dx,-53+arm*11]],c,15);disc(dx,-53+arm*11,8,'#da8b5a')}
 })}
 const palette=i===8||i===9?['#17203c','#983f46','#ffbd62']:i>=12?['#040d29','#123363','#ed8459']:['#041029','#0f3550','#116476'];
 g.save();g.scale(g.canvas.width/1280,g.canvas.height/720);box(0,0,1280,720,grad(0,0,220,650,...palette));
 for(let j=0;j<58;j++){let x=(j*237+seconds*4)%1320,y=40+(j*73)%440;disc(x,y,1.3+sin(j+t*1.2),'#f8eaca84')}
 disc(1084,171,67,'#fff0c1');glow(1084,171,165,'#ffcb6850');
 for(let row=0;row<3;row++){
  let ps=[[0,720]];for(let j=-1;j<16;j++)ps.push([j*100-u*(row+1)*20,370+row*65+sin(j*3.4+row)*37+cos(j)*23]);ps.push([1320,720]);line(ps,['#1a3954','#102a48','#081731'][row],0,true)
 }
 if(i===0||i===1||i===12||i===15){
   const on=i!==0||t<2.6;
   town(on);
   if(i===0||i===12){
     box(226,253,828,306,'#101d34',18);line([[185,279],[640,119],[1095,279]],'#203652',0,true);
     label('COMMUNITY SUPPER',640,248,32,on?gold:milk);
     box(490,295,300,262,on?'#ffc766':'#091429');
     let k=i===0?move(3,5):1;for(let j of [-1,1])box(640+j*142*k+(j<0?-151:0),295,151,262,'#376277',8);
     for(const x of [349,930]){box(x-74,319,148,139,on?gold:'#22394c',8);line([[x,320],[x,459]],ink,9);line([[x-74,392],[x+74,392]],ink,9)}
     if(i===12){for(let j=0;j<4;j++)person(394+j*166,535+3*sin(j+t),1.02,[rose,ice,gold,'#e6b1f1'][j],0,.3);box(310,497,670,58,'#b95541',10);for(let n=0;n<5;n++)bread(395+122*n,482-40*(1-move(n*.44,n*.44+1)),.74)}
     pip(90+move(0,6)*(i===0?430:110),435,1.1,on?2:1,move(2,3));
   }else{
     box(155,205,970,260,'#05132bef',36);
     label(i===1?'ONE SPARK   •   FIVE QUESTIONS':'YOUR FIRST QUESTION',640,270,32,ice);
     label('Hephzibah Behulah',640,352,74,milk,910,'Georgia');
     label('U N I V E R S I T Y',640,420,48,gold,875,'Georgia');
     pip(117+u*46,436,.85,2,1,-.12);
     if(i===15){box(301,484,678,72,gold,36);label('Open the campus link below',640,530,32,ink);label('⚡ Elektroniker  |  📈 Trading  |  🤖 AI  |  ✝️ Evangelist  |  🏛️ Politics',640,591,24,milk,1120)}
     else{for(let k=0;k<5;k++)local(390+k*127,530,move(.4+k*.45,1.2+k*.45),0,()=>{disc(0,0,45,ink);label(['⚡','📈','🤖','✝️','🏛️'][k],0,16,43)})}
   }
 }else if(i===2||i===3||i===14){
   // Keep the shared circuit visible for the spoken answer before changing its topology.
   const sharedAnswer=youtube&&i===3&&t<1.6;
   const branched=(i===3&&!sharedAnswer)||i===14;
   const closed=i===2?(youtube||t<5.4):i===3?(youtube?seconds>26.7&&seconds<29.2:t>2.7&&t<5.2):t>4&&t<6;
   const switchX=540, top=267;
   label(branched?'Independent branches':'One shared path',640,169,50,milk);
   box(311,212,850,361,'#09162cef',29);
   for(let j=0;j<17;j++)for(let k=0;k<6;k++)disc(344+j*49,248+k*55,2,'#34516a');
   const wire=(points,on)=>line(points,on?ice:'#7193aa',7);
   const bulb=(x,y,on)=>{if(on)glow(x,y,111,'#ffb526b0');disc(x,y,47,on?gold:'#566d8c');disc(x,y,39,on?'#fff5b4':'#15253f');line([[x-22,y-22],[x+22,y+22]],on?'#c88013':milk,5);line([[x+22,y-22],[x-22,y+22]],on?'#c88013':milk,5)};
   wire([[390,363],[390,top],[switchX,top]],branched||closed);
   wire([[switchX+92,top],[1081,top],[1081,509],[390,509],[390,403]],branched||closed);
   if(branched){wire([[390,325],[465,325],[465,398],[1081,398]],true);bulb(850,398,true)}
   line([[358,363],[422,363]],gold,7);line([[373,401],[407,401]],gold,7);
   label('+',343,360,23,gold);
   for(let x of [switchX,switchX+92])disc(x,top,10,milk);
   line([[switchX,top],[switchX+92,top-(closed?0:42)]],gold,8);
   bulb(850,top,closed);if(!branched)bulb(850,509,closed);
   for(let k=0;k<7;k++){let x=660+((t*83+k*61)%410);if(Math.abs(x-850)>55){if(closed)disc(x,top,6,milk);if(branched)disc(x,398,6,milk)}}
   label(i===14?'AdigunSimulator  •  EE101':closed?'Switch closed':'Switch open',youtube&&!branched?640:730,554,26,milk);
   let approach=i===2?move(2,5.3):i===14?move(1,3.8):move(0,2.4);
   if(youtube&&i===3)approach=1-move(1.1,1.9)+move(1.9,2.7);
   if(approach>.85)line([[370,260],[539,267]],gold,4);pip(165+122*approach,411-95*approach,1-.23*approach,closed?0:branched?2:1,approach,-approach*.16);
 }else if(i===4||i===5){
   label('The €180 flour order',640,174,49,milk);
   const split=i===5?move(1.7,3.2):0;
   for(let j of [-1,1]){if(j===1&&split<.01)continue;let x=642+j*104*split;box(x-91,212,182,98,milk,7);label(split>.01?'€90':'€180',x,278,41,ink)}
   const price=i===5||(!youtube&&t>5.3);
   card(490,429,344,154,'Blue · €2 per payment',price?split>.01?'€4.00':'€2.00':'?',ice);
   card(882,429,344,154,'Green · 2%',price?'€3.60':'?',gold);
   if(i===5){const x=490+392*move(4.2,6);star(x,533,21,gold);coin(x,339+sin(t*3)*6,.8)}
   label('Fictional fees',696,588,23);
   pip(135+44*move(1,3),423,1.07,i===4?1:split>.5?2:0,1);
 }else if(i===6||i===7){
   label('Could you know at 08:00?',640,166,45);
   const x= i===6?1020-410*move(1,4):610+355*move(.3,2.6);
   box(323,416,811,75,navy,36);
   for(let j=0;j<13;j++){const v=364+j*60;disc(v,453,23,'#51617a');line([[v,453],[v+18*cos(t*3),453+18*sin(t*3)]],milk,4)}
   box(393,249,121,176,'#226871',14);label('08:00',454,315,32);label('GATE',454,362,25);
   if(i===6){label('4 / 4',900,285,70,gold);for(let j=0;j<4;j++)star(761+j*65,327,16*move(1+j*.35,2+j*.35),gold)}
   const y=i===6?342:342+121*move(1,2.6);
   const hiddenReceipt=youtube&&i===6;
   local(x,y,1,i===7?.1*sin(t*3):0,()=>{box(-93,-62,186,124,milk,8);
     label(hiddenReceipt?'?':'12:00',0,-11,33,ink);
     label(hiddenReceipt?'RECEIPT':'SALES',0,35,28,'#9b3e31')});
   if(i===7){
     // The rotating receipt reaches y=534. Leave room above the caption band at y=608.
     const badgeY=youtube?542:492;
     let k=move(2.5,4.7);box(810,badgeY,310,youtube?58:61,'#205270',12);
     label('SCORE LATER',965,badgeY+(youtube?38:40),26);
     if(k>0)card(887-161*k,329,218,122,'08:00','Orders',ice);
     line([[523,408],[528+65*move(.3,1.4),278]],gold,10)
   }
   pip(170+65*move(2,4),397,1.15,i===7?2:t<4?0:1,move(2,4));
 }else if(i===8||i===9){
   label('Who acted as a neighbour?',640,165,48);
   label('Luke 10:29–37  ·  Paraphrase',640,209,25,gold);
   line([[772,294],[821,294],[1190,620],[202,620]],'#b36c4b',0,true);
   line([[770,301],[581,443],[256,620]],'#e19957',7);
   box(982,313,190,133,'#a45234');line([[954,314],[1076,240],[1190,314]],'#671f26',0,true);box(1032,346,75,100,ink,8);label('INN',1070,339,24);
   for(let j=0;j<2;j++){let v=i===8?0:move(j*.65,j*.65+1.9);person(573+j*86+v*211,400-106*v,.69-.4*v,['#656080','#3c5a79'][j],sin(t*9)*7)}
   person(630,531,.91,'#b65148',0,0,1.44);
   let k=i===9?move(.9,3.8):0;
   person(247+298*k,489+18*k,1.16,ice,9*sin(t*9)*(1-k),k,.53*k);
   if(k>.85){line([[652,485],[642,525]],milk,18);line([[677,491],[667,530]],milk,12)}
   if(i===9&&t>3.9){person(1109,469,.9,gold);for(let n=0;n<2;n++){let v=move(4+n*.45,5.6+n*.45);coin(623+424*v,427-114*sin(v*PI),.7)}}
   pip(865,419-40*move(3,5),.72,k>.85?0:1,k);
 }else if(i===10||i===11){
   label('One vote makes a law?',640,171,50);
   const v=i===10?0:move(.1,2);
   for(let j=0;j<3;j++){
     let x=456+j*274;const selected=i===11&&t>1+j*2;
     box(x-110,326,220,160,selected?'#ecac52':'#536984',6);
     for(let q=0;q<4;q++)box(x-88+52*q,345,22,121,selected?milk:'#8da3bc');
     line([[x-127,333],[x,251],[x+127,333]],selected?gold:'#677e99',0,true);
     label(['Bundestag','Committees','Bundesrat'][j],x,534,31);
   }
   let k=i===10?move(1,4):1;
   let x=270+k*192+(i===11?274*move(2,3.5)+274*move(4.5,6.1):0);
   local(x,376+13*sin(t*3),1,-.1,()=>{box(-62,-74,124,148,milk,7);label('BILL',0,-15,28,ink);for(let j=0;j<3;j++)line([[-35,6+j*16],[35,6+j*16]],ink,4)});
   pip(154+62*k,419,.94,i===10?1:0,1);
   label(i===10?'Germany · A federal bill':'Simplified roles in federal legislation',717,590,24,gold)
 }else if(i===13){
   label('Choose your first question',640,174,49);
   const labels=['Faculty','Course','Lesson','Practice'];
   for(let j=0;j<4;j++){let x=233+j*274,y=365+sin(j)*35;let on=t>j*1.65;
     if(j<3)line([[x,y],[x+274,365+sin(j+1)*35]],'#79ada9',5);
     disc(x,y,86,on?gold:'#3a566f');label('0'+(j+1),x,y+21,58,on?ink:milk);
     label(labels[j],x,y+139,34,milk)
   }
   const j=move(1,1.6)+move(2.65,3.25)+move(4.3,4.9);
   pip(233+j*274,242+sin(j)*35,.6,2,1)
 }
 // A diagonal wipe between locations runs behind the persistent branding.
 // Keep Pip's hand and the lamps visible through the exact switch action at 00:24.
 const continuousSwitch=youtube&&(i===2||i===3)&&Math.abs(seconds-24)<.33;
 for(const k of [1-u,u])if(!continuousSwitch&&k*d<.32){
   const f=1-k*d/.32;line([[0,720],[0,720-900*f],[1280,720-790*f],[1280,720]],'#06162d',0,true);
 }
 box(0,0,1280,112,grad(0,0,0,112,'#041022ee','#04102200'));
 g.drawImage(logo,37,22,217,217*460/1280);
 box(843,33,403,49,'#071528',13);label('Hephzibah Behulah University',1045,66,24,'#ecd194',380);
 label(ep.tags[i],553,69,26,ice,542);
 const text=ep.captions[i];let lines=[''];g.font='600 27px Arial';
 for(let w of text.split(' ')){let n=lines.length-1,trial=(lines[n]+' '+w).trim();if(g.measureText(trial).width>1095)lines.push(w);else lines[n]=trial}
 box(0,608,1280,112,'#041025');lines.forEach((v,j)=>label(v,640,lines.length===1?672:650+j*34,27,milk,1180,'Arial',600));
 box(0,714,1280*seconds/duration,6,gold);
 g.restore()
}
async function renderShort(episode, logo) {
  const width = 1920, height = 1080, fps = 30;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d',{alpha:false});
  let avc, failure;
  const samples = [], keys = [];
  const encoder = new VideoEncoder({
    output(chunk, metadata) {
      if (metadata.decoderConfig?.description) avc = new Uint8Array(metadata.decoderConfig.description);
      if (chunk.type === 'key') keys.push(samples.length+1);
      const data = new Uint8Array(chunk.byteLength);
      chunk.copyTo(data);
      samples.push(data);
    },
    error(e) { failure = e; }
  });
  encoder.configure({
    codec:'avc1.420028', width, height, framerate:fps, bitrate:2500000,
    hardwareAcceleration:'prefer-software',latencyMode:'realtime',avc:{format:'avc'}
  });
  for (let i=0; i<duration*fps; i++) {
    while(encoder.encodeQueueSize > 3 && !failure) await new Promise(resolve=>setTimeout(resolve,5));
    if (failure) throw failure;
    drawFrame(ctx,i/fps,episode,logo);
    const frame = new VideoFrame(canvas,{timestamp:Math.round(i*1e6/fps)});
    encoder.encode(frame,{keyFrame:i%(fps*4)===0});
    frame.close();
  }
  await encoder.flush();
  encoder.close();
  if (!avc || samples.length!==duration*fps) throw Error('Incomplete AVC stream');
  return packVideo(samples, keys, avc, width, height, fps);
}

// Single AVC track, constant frame rate, no B-frames. Put metadata before the first sample.
function packVideo(samples, keys, avc, width, height, fps) {
  const join = (...parts) => {
    const data = new Uint8Array(parts.reduce((n,p)=>n+p.length,0));
    let offset = 0;
    for (const part of parts) { data.set(part,offset); offset+=part.length; }
    return data;
  };
  const zeros = n=>new Uint8Array(n);
  const u32 = n=>new Uint8Array([n>>>24,n>>>16,n>>>8,n]);
  const u16 = n=>new Uint8Array([n>>>8,n]);
  const str = text=>new TextEncoder().encode(text);
  const box = (name,...body)=>join(u32(8+body.reduce((n,p)=>n+p.length,0)),str(name),...body);
  const full = (name,flags,...body)=>box(name,u32(flags),...body);
  const matrix = join(u32(65536),zeros(12),u32(65536),zeros(12),u32(1073741824));
  const count = samples.length;
  const ftyp = box('ftyp',str('isom'),u32(512),str('isomiso2avc1mp41'));
  const time = join(zeros(8),u32(fps),u32(count));
  const mvhd = full('mvhd',0,time,u32(65536),u16(256),zeros(10),matrix,zeros(24),u32(2));
  const tkhd = full('tkhd',7,zeros(8),u32(1),zeros(4),u32(count),zeros(16),matrix,u32(width*65536),u32(height*65536));
  const mdhd = full('mdhd',0,time,u16(0x15c7),u16(0));
  const hdlr = full('hdlr',0,u32(0),str('vide'),zeros(12),str('HB University'),zeros(1));
  const dinf = box('dinf',full('dref',0,u32(1),full('url ',1)));
  const entry = box('avc1',zeros(6),u16(1),zeros(16),u16(width),u16(height),
    u32(72*65536),u32(72*65536),u32(0),u16(1),zeros(32),u16(24),u16(65535),box('avcC',avc));
  function movie(offset) {
    const table = box('stbl',
      full('stsd',0,u32(1),entry),
      full('stts',0,u32(1),u32(count),u32(1)),
      full('stss',0,u32(keys.length),...keys.map(u32)),
      full('stsc',0,u32(1),u32(1),u32(count),u32(1)),
      full('stsz',0,u32(0),u32(count),...samples.map(s=>u32(s.length))),
      full('stco',0,u32(1),u32(offset)));
    const minf = box('minf',full('vmhd',1,zeros(8)),dinf,table);
    return box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,minf)));
  }
  return join(ftyp,movie(ftyp.length+movie(0).length+8),box('mdat',...samples));
}
function drawCover(g,ep,logo){let seconds=8;
 const i=ep.starts.findLastIndex(t=>t<=seconds), t=seconds-ep.starts[i],d=ep.lengths[i],u=t/d;
 const move=(a,b)=>smooth((t-a)/(b-a)),lerp=(x,y,k)=>x+(y-x)*k;
 const {PI,sin,cos}=Math,navy='#08142b',milk='#fff5dc',gold='#ffd36d',ice='#80f4ec',rose='#ff8e72',ink='#10182e';
 const grad=(x,y,X,Y,...colors)=>{let b=g.createLinearGradient(x,y,X,Y);colors.forEach((v,n)=>b.addColorStop(n/(colors.length-1),v));return b};
 function box(x,y,w,h,c,r=0){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function disc(x,y,r,c,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,2*PI);g.fillStyle=c;g.fill()}
 function line(ps,c,w=3,fill=false){g.beginPath();for(const [x,y] of ps)g.lineTo(x,y);g.lineCap='round';g.lineJoin='round';if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}}
 function label(text,x,y,size,c=milk,max=1160,font='Arial',weight=700){g.textAlign='center';g.fillStyle=c;g.font=weight+' '+size+'px '+font;g.fillText(text,x,y,max)}
 function local(x,y,s,r,paint){g.save();g.translate(x,y);g.scale(s,s);g.rotate(r);paint();g.restore()}
 function glow(x,y,r,c){const b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,c);b.addColorStop(1,c.slice(0,7)+'00');disc(x,y,r,b)}
 function star(x,y,r,c){line([[x,y-r],[x+r*.23,y-r*.2],[x+r,y],[x+r*.22,y+r*.24],[x,y+r],[x-r*.2,y+r*.2],[x-r,y],[x-r*.23,y-r*.2]],c,0,true)}
 function pip(x,y,s,mood=0,arm=0,r=0){
   local(x,y+5*sin(seconds*4),s,r,()=>{
     let wave=sin(seconds*5);
     glow(0,0,154,'#ffb62048');
     for(let j of [-1,1]){
       let hand=42+wave*6-(j===1?arm:0)*98,reach=j*(91+(j===1?arm*18:0));
       line([[j*38,50],[j*48,92+wave*j*9]],ink,17);
       disc(j*50,92+wave*j*9,21,'#2cb3bc',12);
       line([[j*62,14],[j*79,34],[reach,hand]],ink,18);
       disc(reach,hand,17,ice);disc(reach-5,hand-4,5,milk);
     }
     box(-75,-65,150,144,grad(-42,-65,43,78,'#fff6b8',gold,'#e98224'),56);
     box(-65,-45,130,94,ink,39);
     line([[-4,-53],[13,-90],[-5,-88],[4,-118]],gold,10);star(4,-119,11+wave*3,milk);
     for(const j of [-1,1]){
       let X=j*27;
       if(mood===2)line([[X-11,6],[X,-5],[X+11,6]],ice,6);
       else {disc(X,2,9,milk,Math.abs(sin(seconds*1.52))<.055?2:mood===1?17:12);disc(X+4,3,4,ink)}
       line([[X-9,-22-j*3],[X+10,-22+j*(mood===1?7:2)]],gold,4);
       disc(X*1.52,20,7,'#ff8885',4)
     }
     if(mood===1)disc(0,23,9,rose,11);else line([[-10,22],[0,28+wave*2],[10,22]],milk,4);
     if(mood===1){label('!',77,-62,61,rose)}if(mood===2){star(87,-53,11+wave*3,gold);star(-82,-67,16-wave*4,milk)}
   })
 }
 function town(lit){
   for(let j=-1;j<12;j++){
     let x=j*138-45*u,h=105+72*cos(j*71);
     box(x,504-h,134,h+124,j%2?'#19304b':'#203d56');
     line([[x-8,504-h],[x+65,445-h],[x+141,504-h]],'#142439',0,true);
     for(let k=0;k<3;k++)for(let row=0;row<2;row++)box(x+14+38*k,521-h+row*47,22,32,lit&&(j+row+k)%3?gold:'#0a1c30',4);
   }
   box(0,514,1280,206,grad(0,514,0,720,'#153550',navy));
   for(let j=0;j<21;j++)line([[640+(j-10)*33,514],[640+(j-10)*128,720]],'#34526a',1);
   for(let j=0;j<12;j++){let x=j*120-20,y=142+74*sin(PI*x/1280);line([[x,y],[x+120,142+74*sin(PI*(x+120)/1280)]],ink,5);if(lit)glow(x,y+15,69,'#ffcd6277');disc(x,y+15,11,lit?gold:'#495c71',15)}
 }
 function bread(x,y,s=1){local(x,y,s,-.15,()=>{disc(0,0,58,'#b0602f',30);disc(0,-6,57,grad(0,-36,0,20,'#fff1ae','#f49437'),27);for(let n=-1;n<=1;n++)line([[n*23-7,-23],[n*23+4,-8]],'#ad552b',6)})}
 function coin(x,y,k=1){disc(x,y,27*k,'#aa6420');disc(x,y-4,26*k,gold);label('€',x,y+6,30*k,'#83400c')}
 function card(x,y,w,h,top,bottom,color=gold){box(x-w/2,y-h/2+8,w,h,'#040c2099',18);box(x-w/2,y-h/2,w,h,'#183451',18);box(x-w/2+6,y-h/2+6,w-12,h-12,'#0c2036',14);label(top,x,y-8,26,milk,w-28);label(bottom,x,y+39,38,color,w-22)}
 function person(x,y,s,c,step=0,arm=0,tilt=0){local(x,y,s,tilt,()=>{
   for(let j of [-1,1]){line([[j*9,-55],[j*14+step*j,-26],[j*17+step*j*1.5,0]],ink,14);line([[j*17+step*j*1.5,0],[j*17+step*j*1.5+10,0]],'#3a2326',9)}
   line([[-17,-108],[14,-111],[29,-38],[-30,-38]],c,0,true);
   disc(0,-119,24,'#ad6247');disc(-4,-132,23,'#392334',13);disc(11,-119,3,ink);
   for(let j of [-1,1]){let dx=j*25+arm*44;line([[j*14,-94],[j*24+arm*20,-69],[dx,-53+arm*11]],c,15);disc(dx,-53+arm*11,8,'#da8b5a')}
 })}
 const palette=i===8||i===9?['#17203c','#983f46','#ffbd62']:i>=12?['#040d29','#123363','#ed8459']:['#041029','#0f3550','#116476'];
 g.save();g.scale(g.canvas.width/1280,g.canvas.height/720);box(0,0,1280,720,grad(0,0,220,650,...palette));
 for(let j=0;j<58;j++){let x=(j*237+seconds*4)%1320,y=40+(j*73)%440;disc(x,y,1.3+sin(j+t*1.2),'#f8eaca84')}
 disc(1084,171,67,'#fff0c1');glow(1084,171,165,'#ffcb6850');
 for(let row=0;row<3;row++){
  let ps=[[0,720]];for(let j=-1;j<16;j++)ps.push([j*100-u*(row+1)*20,370+row*65+sin(j*3.4+row)*37+cos(j)*23]);ps.push([1320,720]);line(ps,['#1a3954','#102a48','#081731'][row],0,true)
 }
town(true);
box(0,0,1280,720,grad(0,0,1180,0,'#02091afb','#031126cf','#03112600'));
glow(966,360,382,'#ffc5546b');pip(956,365,2.38,2,.98,.12);
g.drawImage(logo,69,55,272,98);
label('ONE SPARK.',392,306,105,milk,653,'Arial',900);label('FIVE QUESTIONS.',398,415,86,gold,655,'Arial',900);
label('Hephzibah Behulah University',390,510,42,milk,638,'Georgia');
box(78,554,263,60,gold,9);label('WELCOME TO HBU',209,593,24,ink);
g.restore()}
function score(speech,starts){
 const sr=24000,out=new Float32Array(132*sr);
 const chords=[[146.83,220,293.66,349.23],[116.54,174.61,233.08,293.66],[130.81,196,261.63,329.63],[110,164.81,220,329.63]];
 function note(t,f,len,vol,soft=false){
   for(let n=0;n<sr*len&&Math.round(t*sr)+n<out.length;n++){
     let s=n/sr,ph=s*f*Math.PI*2;
     const env=soft?Math.sin(s/len*Math.PI)**2:Math.min(1,s*100)*Math.exp(-5*s/len)*(1-s/len);
     out[Math.round(t*sr)+n]+=vol*env*(Math.sin(ph)+.25*Math.sin(ph*2.002)+.085*Math.sin(ph*3));
   }
 }
 for(let bar=0;bar<33;bar++){
   let chord=chords[bar===32?0:bar%4];
   chord.forEach((f,j)=>note(bar*4,f*.5,4,.015,true));
   [0,2,1,3,2,1,3,2].forEach((j,k)=>{if(bar===32&&k>2)return;note(bar*4+k*.5,chord[j]*(k%3===0?2:1),1.9,k%2?.014:.026)});
 }
 for(let [i,time] of starts.entries()){
   note(time,587.33,1.3,.035);note(time+.09,880,1.1,.017);
   let v=speech[i];if(v.length>(starts[i+1]??132)*sr-time*sr-6000)throw Error('voice overlap '+i);
   for(let n=0;n<v.length;n++)out[time*sr+4800+n]+=.9*v[n];
 }
 for(let n=0;n<out.length;n++)out[n]=Math.max(-.99,Math.min(.99,out[n]))*Math.min(1,(out.length-n)/24000);
 return out
}
async function narratedMaster(m,video,voice) {
  const input=new m.Input({source:new m.BufferSource(video),formats:[m.MP4]});
  const track=await input.getPrimaryVideoTrack();
  const sink=new m.EncodedPacketSink(track);
  const target=new m.BufferTarget();
  const output=new m.Output({format:new m.Mp4OutputFormat({fastStart:'in-memory'}),target});
  const frames=new m.EncodedVideoPacketSource('avc');
  const sound=new m.AudioBufferSource({codec:'aac',bitrate:96000});
  output.addVideoTrack(frames,{frameRate:30});
  output.addAudioTrack(sound);
  await output.start();
  const cfg=await track.getDecoderConfig();
  const buffer=new AudioBuffer({length:voice.length,sampleRate:24000,numberOfChannels:1});
  buffer.copyToChannel(voice,0);
  await Promise.all([sound.add(buffer),(async()=>{
    for await(const packet of sink.packets())await frames.add(packet,{decoderConfig:cfg});
  })()]);
  await output.finalize();
  return new Uint8Array(target.buffer);
}