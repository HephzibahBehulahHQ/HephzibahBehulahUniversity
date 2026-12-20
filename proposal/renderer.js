// Original vector artwork. A 540 × 960 grid scales to the 1080 × 1920 master.
const sceneSeconds = 8;
const duration = 128;
function drawFrame(ctx, seconds, episode, logo) {
  const phase = Math.min(episode.scenes.length - 1, Math.floor(seconds/sceneSeconds));
  const [title, caption] = episode.scenes[phase];
  const elapsed = seconds-phase*sceneSeconds;
  const t = Math.min(1,elapsed/3);
  const ease = t*t*(3-2*t);
  const gold = '#ffdb91', aqua = '#6de9df', paper = '#edf7fc', muted = '#abc3d4';
  const ink = '#091521', grey = '#3e5366', accent = episode.accent;
  const line = (points, color, width = 2) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    ctx.stroke();
  };
  const dot = (x,y,r,color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  };
  const rect = (x,y,w,h,color,r=8) => {
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fill();
  };
  const label = (value,x,y,size,color=paper,bold=false,align='left',max=440) => {
    ctx.fillStyle=color;
    ctx.textAlign=align;
    ctx.font=(bold?'bold ':'') + size + 'px Arial, sans-serif';
    ctx.fillText(value,x,y,max);
  };
  const center = (value,y,size=23,color=paper)=>label(value,254,y,size,color,true,'center',407);
  function paragraph(text, x, y, width, size, leading) {
    ctx.font = size+'px Arial, sans-serif';
    let row='';
    for (const word of text.split(' ')) {
      if (ctx.measureText(row+word).width > width) {
        label(row,x,y,size);
        y+=leading;
        row='';
      }
      row+=word+' ';
    }
    label(row,x,y,size);
    if (y>849) throw Error('Caption wraps into watermark area: '+title);
  }
  function pathMarker(points,progress,color) {
    const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]));
    let distance=progress*lengths.reduce((a,b)=>a+b,0);
    for(let i=0;i<lengths.length;i++){
      if(distance<=lengths[i]){
        const f=distance/lengths[i];
        const [x,y]=points[i], [u,v]=points[i+1];
        const cx=x+(u-x)*f,cy=y+(v-y)*f;
        dot(cx,cy,12,color+'33');dot(cx,cy,6,color);dot(cx,cy,2.4,ink);
        break;
      }
      distance-=lengths[i];
    }
  }
  function person(x,y,color,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    line([[-9,19],[-13,39]],color,7);line([[9,19],[13,39]],color,7);
    rect(-17,-13,34,41,color,12);
    dot(0,-29,16,color);dot(-5,-30,2,ink);dot(5,-30,2,ink);
    ctx.restore();
  }

  ctx.save();
  ctx.scale(ctx.canvas.width/540,ctx.canvas.height/960);
  ctx.lineJoin=ctx.lineCap='round';
  rect(0,0,540,960,ink,0);
  const bg=ctx.createRadialGradient(253,427,25,253,427,298);
  bg.addColorStop(0,'#183447');bg.addColorStop(1,ink);
  rect(0,190,540,490,bg,0);
  for(let i=40;i<=470;i+=20) for(let j=230;j<=630;j+=20) dot(i,j,.82,'#315164');
  label(episode.brand.toUpperCase(),455,78,18,accent,true,'right');
  label(episode.id,455,104,15,muted,true,'right');
  line([[42,133],[455,133]],grey);
  line([[42,133],[42+413*seconds/duration,133]],accent,3);
  label(title,40,186,32,paper,true,'left',421);
  label(episode.credit.toUpperCase(),42,218,14,muted,true,'left',413);

  function circuit() {
    const equal=phase===10||phase===11;
    const trial=phase===12||phase===13;
    const nodes=[[102,385],[102,273],[273,273],[273,325]];
    const middle=[[273,389],[273,475]];
    const tail=[[273,539],[273,586],[102,586],[102,471]];
    const active=phase===2||phase===3||phase===5;
    for(const segment of [nodes,middle,tail])line(segment,active?aqua:muted,3);
    line([[273,586],[273,603]],muted,3);
    for(let i=0;i<3;i++)line([[252+i*7,603+i*7],[294-i*7,603+i*7]],muted,3);
    dot(102,428,43,ink);
    ctx.strokeStyle=paper;ctx.lineWidth=3;ctx.stroke();
    label('+',102,411,19,aqua,true,'center');
    label('5 V',102,436,22,paper,true,'center');
    label('−',102,459,18,paper,true,'center');
    const parts=[];
    for(const [i,y] of [325,475].entries()){
      const color=i?gold:aqua;
      const points=[[273,y]];
      for(let k=0;k<6;k++)points.push([273+(k%2?14:-14),y+7+k*10]);
      points.push([273,y+64]);parts.push(points);
      if ((phase===6&&i===1)||(phase===7&&!i)) line(points,color+'44',11);
      line(points,color,4);
      label(i?'R₂':'R₁',234,y+40,23,color,true,'right');
      label(i?(equal?'1 kΩ':trial?'4 kΩ':'2 kΩ'):'1 kΩ',308,y+39,22,paper,true);
    }
    if(active) {
      const loop=nodes.concat(parts[0].slice(1),middle.slice(1),parts[1].slice(1),tail.slice(1));
      for(let k=0;k<4;k++)pathMarker(loop,(seconds/5+k/4)%1,gold);
      line([[170,266],[181,273],[170,280]],gold,3);
      label('I',175,258,17,gold,true);
    }
    line([[273,427],[425,427]],gold,3);
    dot(273,427,6,gold);dot(425,427,7,gold);dot(425,427,4,ink);
    const reading=(phase>=6&&phase<=9)||phase===14?'3.33 V':phase===11?'2.50 V':phase===13?'4.00 V':'Vout ?';
    label(reading,355,412,21,gold,true);
    label('0 V',298,604,18,muted);
    if(phase===1 || phase===6){
      line([[412,446],[422,446],[422,572],[412,572]],gold);
      label('+',400,454,18,gold,true);label('−',400,578,18,gold,true);
    }
    if(phase===14&&elapsed>2){
      line([[393,427],[393,480],[379,492],[407,507],[379,522],[393,535],[393,586],[273,586]],gold,3);
      label('2 kΩ',405,515,15,gold,true);
      rect(335,385,110,33,ink);
      label('2.50 V',355,411,21,gold,true);
    }
    if([6,7,8,9,11,13,14].includes(phase)){
      const share=equal || (phase===14 && elapsed>2) ? 0.5 : trial ? 0.2 : 1/3;
      rect(45,640,405,9,gold);rect(45,640,405*share,9,aqua);
      label('R₁',45,670,15,aqua,true);label('Output',450,670,15,gold,true,'right');
    }else if(phase===4||phase===5){
      center(phase===4?'1 kΩ + 2 kΩ = 3 kΩ':'5 V ÷ 3 kΩ ≈ 1.667 mA',661,22);
    }
  }

  const pulse = (Math.sin(seconds*3)+1)/2;
  function fees(){
    const many=phase===12||phase===13;
    const cost=phase===15?60:phase<7?20:phase<9?100:200;
    center(many?'10 × €20':'Payment   €'+cost,292,30);
    const blue='#74baff',green='#88e89e';
    [many?20:2,cost*.02].forEach((value,i)=>{
      const y=345+i*126, color=i?green:blue;
      label(i?'Green   2%':'Blue   €2',62,y,22,color,true);
      label(phase===15||t<1?'?':'€'+value.toFixed(2),448,y,23,paper,true,'right');
      rect(62,y+19,385,40,grey);
      rect(62,y+19,385*value/(many?20:4)*ease,40,color);
      dot(62+385*value/(many?20:4)*ease,y+39,6+3*pulse,ink);
    });
    center(phase===15?'Which costs less?':many?'Fees for ten payments':phase===11?'Try ten payments next':'Fees for one payment',622,21,gold);
  }
  function leakage(){
    const reveal=phase>=3&&phase<=8;
    const timeline=[[70,288],[432,288]];
    line(timeline,grey,5);pathMarker(timeline,(seconds%4)/4,gold);
    label('Checkout',64,265,18,aqua,true);label('Return',438,265,18,gold,true,'right');
    center(reveal?'Input includes future data':phase>=10?'Labels kept separately':'Due on day 10',348,21);
    [8,12,10,13].forEach((day,i)=>{
      const y=370+i*57;
      const active=phase===4?i===0:phase===5?i===1:phase===6?i>=2:true;
      rect(60,y,386,48,active?'#20435a':ink);
      label('Loan '+ 'ABCD'[i],75,y+31,18,paper,true);
      if(phase>=11)label('On time',181,y+31,17,aqua);
      if(reveal||phase>=10){
        label('Day '+day,411-ease*95,y+31,17,gold,true,'center');
        if(t===1)label(day>10?'Late':'On time',437,y+31,16,paper,false,'right');
      }else label('?',380,y+31,21,gold,true);
    });
    center(phase===7?'4 / 4   ·   Leakage':phase===12?'2 / 4   ·   Baseline':phase>=11?'Guess                   Actual':'Known at checkout?',644,20,aqua);
  }
  function neighbour(){
    const route=[[72,300],[155,337],[219,443],[281,501],[425,592]];
    line(route,'#775638',40);line(route,'#cfb37c',30);
    label('Jerusalem',60,266,17,gold,true);
    label('Jericho',449,643,17,gold,true,'right');
    const pass=phase===3||phase===4||phase===13;
    const travel=phase===8?ease:phase===9||phase===10?1:0;
    const x=219+147*travel, y=440+88*travel;
    if(phase>=8&&phase<=10){
      rect(335,361,96,81,gold);line([[324,360],[383,315],[443,360]],accent,12);
      label('INN',383,412,21,ink,true,'center');
    }
    if(phase<2)person(72+147*ease,300+140*ease,aqua,.82);
    else person(x,y,aqua,.8);
    if(phase>=3){
      const f=elapsed/8;
      if(pass)person(95+307*f,296+269*f-104*Math.sin(f*Math.PI),gold,.82);
      else person(x-55-(phase===5||phase===6?78*(1-ease):0),y-6*pulse,gold,.82);
      if(phase===7){rect(x-14,y,28,8,paper);rect(x-4,y-10,8,28,paper)}
      if(phase===10)for(let i=0;i<2;i++)dot(271+92*ease+i*24,460-15*pulse,10,gold);
    }
    center(['','Traveller','Traveller','Priest','Levite','Samaritan','Approach','Care','To the inn','At the inn','Two denarii'][phase]||'Who showed mercy?',676,20);
  }
  function square(){
    const stops=['Draft','Bundestag','Committee','Bundestag','Bundesrat','Publication'];
    const index=[0,1,0,1,1,2,2,3,3,4,4,4,5,5,0,2][phase];
    for(let i=0;i<6;i++){
      const y=256+60*i;
      rect(64,y,371,45,index===i?accent:'#22394c');
      label(stops[i],89,y+30,20,index===i?ink:paper,true);
    }
    const y=253+60*index-16*(1-ease);
    rect(355+12*pulse,y,41,52,paper,3);
    for(let i=0;i<4;i++)line([[363+12*pulse,y+11+i*9],[386+12*pulse,y+11+i*9]],ink);
    center(phase===11?'Mediation possible':phase===10?'Consent or objection?':phase===13?'Check the effective date':'Simplified legislative path',651,21,gold);
  }
  function family(){
    person(130,343,aqua,1.35);person(377,343,gold,1.35);
    label('Ayo',130,263,19,aqua,true,'center');label('Tola',377,263,19,gold,true,'center');
    rect(62,419,385,152,'#785238');rect(65,418,379,142,'#ae805e');
    if(phase===2||phase===3)line([[255,418],[255,560]],paper,4);
    if(phase!==3){
      rect(87,440,121,90,paper);
      for(let j=0;j<4;j++)line([[100,458+j*16],[105+85*ease,458+j*16]],grey);
    }
    const width=phase===3?148+182*ease:153;
    const start=417-width;
    line([[start,508],[417,508]],ink,7);
    for(let j=0;j<4;j++){
      const x=start+j*width/4;
      line([[x,508],[x+width/8,461],[x+width/4,508]],gold,5);
    }
    const turn=phase%2===0;
    pathMarker(turn?[[176,322],[326,322]]:[[326,322],[176,322]],(elapsed%4)/4,turn?aqua:gold);
    center(phase<4?'One shared table':phase<7?'Space for the test':phase<9?'Quiet to rehearse':phase<12?'Quiet now • space later':'Check the agreement',628,23);
  }
  function loop(){
    const changed=phase>=10 || phase===0;
    const volts=phase===15?12:6, resistance=changed?4:2;
    const current=volts/resistance;
    const quiz=phase===9 || phase===14;
    const track=[[105,364],[105,282],[370,282],[370,352]];
    for(let i=0;i<8;i++)track.push([370+(i%2?14:-14),360+i*10]);
    track.push([370,438],[370,512],[105,512],[105,444]);
    line(track,grey,9);line(track,aqua,3);
    const step=seconds*(current/12);
    for(let i=0;i<9;i++)pathMarker(track,(step+i/9)%1,gold);
    line([[161,273],[175,282],[161,291]],gold,4);
    line([[211,503],[197,512],[211,521]],gold,4);
    dot(105,404,40,ink);ctx.strokeStyle=paper;ctx.lineWidth=3;ctx.stroke();
    label('+',105,388,18,aqua,true,'center');
    label(phase===14?'? V':volts+' V',105,412,21,paper,true,'center');
    label('−',105,434,18,paper,true,'center');
    label(resistance+' kΩ',405,404,20,accent,true);
    if(phase===11||phase===13){
      for(let i=0;i<3;i++){
        const w=(seconds*.65+i/3)%1;
        line([[330,410-w*75],[325,400-w*75],[333,390-w*75]],'rgba(255,176,83,'+(1-w)+')',3);
      }
    }
    const below=phase===4&&elapsed>4;
    dot(260,below?512:282,27,ink);ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.stroke();
    label('A',260,below?520:290,22,gold,true,'center');
    rect(160,333,155,128,'#05121d',18);
    label('CURRENT',237,361,14,muted,true,'center');
    const dial=phase===10?3-1.5*ease:phase===15?1.5+1.5*ease:current;
    label(quiz?'? mA':phase===6?'0.003 A':(dial===Math.floor(dial)?dial:dial.toFixed(1))+' mA',237,409,30,gold,true,'center');
    rect(177,429,120,8,grey,4);rect(177,429,120*dial/3,8,gold,4);
    const message=['3 mA   →   1.5 mA','6 V   •   2 kΩ','+   →   R   →   −','V = J/C     •     A = C/s','Same loop, same reading','2 kΩ = 2,000 Ω','I = V / R','0.003 A = 3 mA','3 A × 2,000 Ω = 6,000 V','2 kΩ   →   4 kΩ','6 V / 4 kΩ = 1.5 mA','1.5 mC each second','1.5 mA × 4 kΩ = 6 V','18 mW   →   9 mW','3 mA × 4 kΩ = ?','12 V / 4 kΩ = 3 mA'][phase];
    rect(46,567,414,88,'#102d40',15);
    center(message,608,24,phase===8?'#ffb299':paper);
    center(quiz?'Pause and predict':phase===8?'Wrong current for this source':'Ideal source · single resistor',637,16,muted);
  }
  function paths(){
    const parallel=phase>=6,open=phase===14;
    const top=292,bottom=565;
    const wire=(points,color=aqua)=>line(points,color,3);
    const move=(points,count,rate)=>{
      for(let k=0;k<count;k++)pathMarker(points,(seconds*rate+k/count)%1,gold);
    };
    const zig=(x,y)=>[[x,y],...Array.from({length:6},(_,k)=>[x+(k%2?12:-12),y+7+k*10]),[x,y+64]];
    const feed=[[91,385],[91,top],[229,top]],back=[[229,bottom],[91,bottom],[91,471]];
    wire(feed);wire(back);
    dot(91,428,43,ink);ctx.strokeStyle=paper;ctx.lineWidth=3;ctx.stroke();
    for(const [s,y] of [['+',411],['6 V',436],['−',460]])label(s,91,y,20,paper,true,'center');
    wire([[137,285],[147,292],[137,299]],gold);
    const supply=parallel?(open?6:9):2;
    move(feed,3,supply/30);move(back,3,supply/30);
    if(!parallel){
      const path=[[229,top],[285,top],...zig(285,334),...zig(285,453),[285,bottom],[229,bottom]];
      wire(path);move(path,5,.11);
      label('1 kΩ',317,374,21,paper,true);
      label('2 kΩ',317,493,21,paper,true);
      if(phase===5){label('2 V',224,374,21,gold,true,'right');label('4 V',224,493,21,gold,true,'right')}
      if(phase===2||phase===4){label('2 mA',212,433,21,gold,true,'right');wire([[279,419],[285,429],[291,419]],gold)}
    }else{
      const first=[[229,top],...zig(229,397),[229,bottom]];
      const second=[[229,top],[384,top],[384,342]];
      const tail=[[384,373],...zig(384,397),[384,bottom],[229,bottom]];
      wire(first);wire(second);wire(tail,open?grey:aqua);
      wire([[384,342],[open?409:384,373]],open?gold:aqua);
      for(const y of [342,373])dot(384,y,4,paper);
      for(const y of [top,bottom])dot(229,y,6,paper);
      move(first,4,.27);
      if(!open)move([...second,...tail],7,.077);
      label('1 kΩ',206,434,19,paper,true,'right');
      label('2 kΩ',425,434,17,open?muted:paper,true,'center');
      if(phase>=8){
        label('6 mA',211,511,21,gold,true,'right');
        label(phase===8?'? mA':open?'0 mA':'3 mA',364,511,21,gold,true,'right');
      }
      if(phase===7)center('6 V across each path',539,18,gold);
    }
    const tag=['A: 2 mA     B: 9 mA','Box A · series','One loop · one current','1 kΩ + 2 kΩ = 3 kΩ','6 V / 3 kΩ = 2 mA','2 V + 4 V = 6 V','Box B · parallel','Same voltage','6 V / 1 kΩ = 6 mA','6 V / 2 kΩ = 3 mA','6 mA + 3 mA = 9 mA','6 V / 9 mA ≈ 667 Ω','9 mA / 2 mA = 4.5','Open the right path?','Only 6 mA remains','Two paths · 9 mA'][phase];
    center(tag,629,23,gold);
    rect(58,649,392,9,grey);rect(58,649,392*supply/9,9,aqua);
    label('Source current',58,677,14,muted,true);
    label(supply+' mA',450,677,15,paper,true,'right');
  }
  function meter(){
    const second=phase>=11&&phase<15;
    const value=phase===15?4:second?3.2:3.32;
    const margin=value*.005+.02;
    const goldLine=phase===2?3.31+Math.min(2,Math.floor(elapsed/2))*.01:value;
    const shown=goldLine.toFixed(2);
    rect(77,253,352,165,'#edae53',26);rect(88,264,330,143,'#112439',21);
    rect(108,281,290,83,'#bce3bf',14);
    label(shown+' V',253,343,60,'#0e332e',true,'center');
    dot(123,387,5+2*pulse,aqua);
    center('DC    /    0.01 V per count',394,17,paper);
    if(phase===2||phase===5)line([[253,353],[281,353]],'#be4430',4);
    if(phase===15){
      center('4.00 V × 0.005',476,26,gold);
      center('+ 2 × 0.01 V',525,26,aqua);
      center('How wide is each side?',617,22,paper);
      return;
    }
    const scale=v=>58+(v-3.15)/.23*389;
    const mid=scale(goldLine),ref=scale(10/3);
    const interval=(phase>=7&&phase<=10)||phase>=13;
    if(interval){
      const lo=scale(value-margin),hi=scale(value+margin);
      const left=phase===7||phase===13?mid+(lo-mid)*ease:lo;
      const right=phase===7?mid:phase===8||phase===13?mid+(hi-mid)*ease:hi;
      rect(left,491,right-left,36,'#48dcce55',3);
      for(const x of [left,right])line([[x,485],[x,532]],aqua,3);
    }
    line([[58,510],[447,510]],muted,2);
    for(let i=0;i<=23;i++){
      const v=3.15+i/100,x=scale(v);
      line([[x,510],[x,i%5===0?530:520]],paper,1);
      if(i%5===0)label(v.toFixed(2),x,555,15,muted,true,'center');
    }
    if(phase<=1||phase===9||phase===10||phase===14){
      line([[ref,455],[ref,532]],gold,3);
      label('10/3 V',ref,449,17,gold,true,'center');
    }
    dot(mid,510,8+pulse*3,aqua);dot(mid,510,4,ink);
    const lines=['Reading or reference?','10/3 V ≈ 3.33333 V','One step = 0.01 V','± (0.5% of reading + 2 counts)','3.32 × 0.005 = 0.0166 V','2 × 0.01 V = 0.02 V','0.0166 + 0.02 = 0.0366 V','3.32 − 0.0366 = 3.2834 V','3.32 + 0.0366 = 3.3566 V','Inside the interval','Repeatable ≠ unbiased','Which term changes?','0.016 + 0.02 = 0.036 V','3.164 V to 3.236 V','Outside the interval'];
    center(lines[phase],609,23,phase===14?'#ffad94':paper);
    center('Reading',659,17,aqua);
    dot(201,653,5,aqua);
    if(phase===4||phase===5||phase===6||phase===12){
      const first=phase===5?0:312*.005*value/.04;
      const last=phase===4?0:156;
      rect(94,460,312,9,grey,3);
      rect(94,460,first*ease,9,gold,3);rect(94+first*ease,460,last*ease,9,aqua,3);
    }
  }
  function ribbons(){
    const coral='#ff8d78', mint='#53f6d2', blush='#fc6680', white='#f4ffff', deep='#061621';
    const ramp=(a,b)=>{const u=Math.max(0,Math.min(1,(elapsed-a)/(b-a)));return u*u*(3-2*u)};
    const travel=phase<11?0:phase===11?ramp(1,5):phase===15?1-ramp(0,2):1;
    const px=v=>247+(v-4.05)*1820;
    const A=px(4),B=px(4.10-.05*travel);
    const reach=phase<4?0:phase===4?ramp(1,5):1;
    const stretch=phase<8?0:phase===8?ramp(.6,4.4):phase<11?1:phase===11?1-ramp(0,1):phase===12?ramp(6,8):phase===13||phase===14?1:phase===15?1:0;
    const lo=B-1820*(.0405-.00025*travel)*stretch, hi=A+1820*.04*reach;
    const hop=Math.sin(seconds*4);
    const shocked=phase===9||phase===10;
    const happy=phase===13||phase===14;
    const nameTag=(x,y,text,color,w)=>{rect(x-w/2,y-19,w,31,deep,13);label(text,x,y+3,17,color,true,'center',w-8)};
    function bot(x,y,c,name,value,flip){
      const look=flip?-1:1, excited=shocked||happy, bob=hop*3*look;
      ctx.save();ctx.translate(x,y+bob);ctx.rotate((excited?.06:.025)*Math.sin(seconds*3)*look);
      const stroke=(pts,clr,w)=>line(pts,clr,w);
      for(const k of [-1,1]){
        const wave=excited||phase===7||phase===15||phase===0;
        const h=wave?-33+11*hop:18+4*hop;
        stroke([[k*42,8],[k*58,10],[k*66,h]],c,9);dot(k*66,h,9,white);
        stroke([[k*20,42],[k*22,55-bob]],grey,10);rect(k*22-12,49-bob,24,12,c,6);
      }
      stroke([[0,-46],[6*hop,-65]],grey,5);dot(6*hop,-66,10,c+'44');dot(6*hop,-66,6,c);
      rect(-48,-54,96,103,c,22);rect(-43,-50,86,8,'#ffffff55',5);rect(-42,-39,84,53,deep,17);
      for(const k of [-1,1]){
        let xx=k*18;
        if(happy)stroke([[xx-7,-11],[xx,-19],[xx+7,-11]],white,4);
        else if((seconds+(flip?1.5:0))%3.1<.14)stroke([[xx-6,-15],[xx+6,-15]],white,3);
        else {dot(xx,-17,shocked?11:9,white);dot(xx+look*2,-16,shocked?4:6,deep);dot(xx+look*2-2,-19,2,white)}
        dot(k*30,0,4,blush);
      }
      if(shocked||phase===7)dot(0,0,6,white);
      else {ctx.beginPath();ctx.arc(0,-3,happy?10:7,0,Math.PI);ctx.strokeStyle=white;ctx.lineWidth=3;ctx.stroke();if(happy)ctx.fillStyle=blush;if(happy)ctx.fill()}
      label(value,0,38,19,ink,true,'center',81);ctx.restore();
      nameTag(x,y-92,name,c,72);
    }
    const p=phase===2?Math.min(2,Math.floor(elapsed/2.1)):0;
    const bx=350-52*travel;
    bot(135+18*p,363,mint,'PIP','4.00 V',false);
    bot(bx,363,coral,'ZURI',travel>=.5?'4.05 V':'4.10 V',true);
    if(phase===7||phase===9||phase===10||phase===15)label(shocked?'!':'?',244,326+6*hop,46,gold,true,'center');
    if(happy)for(let i=0;i<8;i++){const u=(seconds*.45+i*.213)%1;label('✦',64+i*52,428-180*u,12+u*7,i%2?gold:mint,true)}
    if(phase===2)for(let i=1;i<=2;i++)dot(135+i*18,438,6,i<=p?mint:grey);
    if(phase>2){
      line([[135,430],[A,475]],mint,2);line([[bx,430],[B,510]],coral,2);
    }
    rect(43,459,412,109,deep,17);
    for(let i=-5;i<=15;i++){
      const x=px(4+i*.01);line([[x,520],[x,i%5?526:534]],muted,1);
      if(i%5===0)label((4+i*.01).toFixed(2),x,554,14,muted,true,'center');
    }
    const tape=(x,l,r,y,c)=>{line([[l,y],[r,y]],c,13);for(let z of [l,r])line([[z,y-9],[z,y+9]],white,2);dot(x,y,9,c);dot(x,y,4,ink)};
    tape(A,A-(hi-A),hi,477,mint);tape(B,lo,B+B-lo,505,coral);
    if(shocked||phase===8&&elapsed>4.5||phase===15&&elapsed>2){
      rect(hi,465,lo-hi,53,'#ff577d55',2);line([[hi,488],[lo,488]],gold,3);
    }
    if(happy){rect(lo,465,hi-lo,54,'#ffe69266',2);if(phase===14){let x=px(4.02);line([[x,446],[x,523]],gold,3);dot(x,446,6,gold)}}
    const notes=[
      ['Same voltage?','Compare the readings'],['± (0.5% × reading + 2 counts)','Display step   0.01 V'],[p+' × 0.01 V', ['Ready…','0.01 V','0.02 V'][p]],
      ['0.005 × 4.00 V = 0.020 V','0.020 + 0.020 = 0.040 V'],['4.00 V ± 0.040 V','3.960 V   to   4.040 V'],['0.005 × 4.10 V','0.0205 V'],['0.0205 V + 0.020 V','± 0.0405 V'],['Will they meet?',String(Math.max(1,8-Math.floor(elapsed)))],
      ['4.10 − 0.0405 = 4.0595 V','Pip stops at 4.0400 V'],['4.0595 − 4.0400','Gap   0.0195 V'],['Check the assumptions','Steady input?  Correct limits?'],['Trial 2','Zuri moves to 4.05 V'],['0.005 × 4.05 + 0.020','± 0.04025 V'],['Shared interval','4.00975 V   to   4.040 V'],['4.02 V fits both','0.020 ≤ 0.040    •    0.030 ≤ 0.04025'],['First trial','4.0595 V − 4.0400 V = ?']
    ][phase];
    center(notes[0],607,23,paper);center(notes[1],647,24,gold);
  }
  const render = {ribbons,meter,paths,loop,divider:circuit, fees, leakage, neighbour, square, family};
  render[episode.key]();
  paragraph(caption,42,714,419,21,28);
  // Burn in both marks on every frame, after all scene artwork.
  const logoWidth=150;
  ctx.drawImage(logo,37,57,logoWidth,logoWidth*logo.naturalHeight/logo.naturalWidth);
  label('HEPHZIBAH BEHULAH UNIVERSITY',42,870,16,gold,true);
  label(String(phase+1).padStart(2,'0')+' / 16',456,870,15,muted,true,'right');
  ctx.restore();
}

async function renderShort(episode, logo) {
  const width = 1080, height = 1920, fps = 30;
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
    codec:'avc1.420028', width, height, framerate:fps, bitrate:['ribbons','meter','paths','loop'].includes(episode.key)?1600000:540000,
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