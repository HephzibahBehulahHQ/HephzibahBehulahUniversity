// AI102-M2-L1 · production source only. No account, upload or autoplay.
(function(root){
  'use strict';
  const lines=[
    ["Is a zero-minute wait","the same as a missing time?"],
    ["I’m Tess.","Let’s help Dot fix our report."],
    ["Our fictional repair desk","sent seven rows on Monday."],
    ["Each ticket records one request","and its wait for a first reply."],
    ["Look closely.","Ticket three appears twice."],
    ["The retry log confirms","the same record was sent again."],
    ["Keep both in the original file.","Count just one in our analysis."],
    ["What if those copies showed","six and sixteen minutes?"],
    ["[Time to think]"],
    ["Keep both for review.","We can’t guess which time is right."],
    ["Back to our confirmed retry.","Six requests remain."],
    ["Dot’s ticket got an immediate reply.","Zero is a measurement."],
    ["Ticket six has no recorded time.","We call that value null."],
    ["Which ticket belongs","in the average of measured waits?"],
    ["[Time to think]"],
    ["Count Dot’s zero.","Leave the unknown time out."],
    ["Add zero, four, six,","ten and forty minutes."],
    ["Sixty minutes divided by five","gives twelve minutes."],
    ["Check the database.","Count star counts all six rows."],
    ["Count minutes finds five values.","Zero counts too."],
    ["Average minutes uses","those five recorded times."],
    ["To find the missing entry,","test whether minutes is null."],
    ["What if we filled the gap","with another zero?"],
    ["[Time to think]"],
    ["Now sixty divided by six","gives ten minutes."],
    ["That assumes an immediate reply","we never observed."],
    ["Drop the real zero instead,","and only four times remain."],
    ["Sixty divided by four gives fifteen.","Dot deserves to count."],
    ["One last challenge.","What if we kept the retry?"],
    ["[Time to think]"],
    ["Sixty-six divided by six","gives eleven minutes."],
    ["Try lesson three.","Record which rows you counted and why."]
  ];
  const cues=Object.freeze(lines.map((row,i)=>Object.freeze({
    start:i*5,end:i*5+5,lines:Object.freeze(row),text:row.join(' ')
  })));
  const duration=cues.length*5;
  const stamp=t=>'00:'+String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')+'.000';
  const captions=()=>'WEBVTT\n\n'+cues.map((q,i)=>
    (i+1)+'\n'+stamp(q.start)+' --> '+stamp(q.end)+'\n'+q.lines.join('\n')+'\n\n').join('');
  const transcript=()=>cues.map(q=>q.text).join('\n\n');
  // Pass the production Kokoro instance. Audio remains in memory.
  async function narrate(tts,report=()=>{}){
    const sampleRate=24000,mix=new Float32Array(duration*sampleRate),clips=[];
    for(const [i,q] of cues.entries()){
      if(q.text==='[Time to think]'){clips.push(null);continue}
      let accepted=false;
      for(const speed of [1,1.04,1.08]){
        const take=await tts.generate(q.text,{voice:'af_heart',speed});
        const data=take.audio;
        if(take.sampling_rate!==sampleRate||!(data instanceof Float32Array))throw Error('Expected mono 24 kHz speech');
        const peak=data.reduce((a,x)=>Math.max(a,Math.abs(x)),0);
        if(!Number.isFinite(peak)||peak<.03)throw Error('Check voice level at cue '+(i+1));
        if(data.length>4.8*sampleRate)continue;
        const clip=data.map(x=>x*Math.min(1,.84/peak));
        mix.set(clip,q.start*sampleRate+1200);clips.push(clip);
        report({cue:i+1,speed,seconds:clip.length/sampleRate});accepted=true;break;
      }
      if(!accepted)throw Error('Retake needed for cue '+(i+1));
    }
    return {mix,clips,sampleRate};
  }
  const navy='#102945', blue='#21516b', cream='#fff8e6', mint='#53e5c4',
    gold='#ffcf61', orange='#ff9264', lilac='#c6bcff', white='#ffffff';
  const TAU=2*Math.PI;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{const u=clamp(x);return u*u*(3-2*u)};
  function paint(c,seconds,logo,cover){
    const t=Math.max(0,Math.min(seconds,duration-.001));
    const k=1+Math.floor(t/5), u=t%5/5, move=(start,end)=>ease((u-start)/(end-start));
    const wave=Math.sin(t*3), blink=t%3.3<.12;
    const rect=(x,y,w,h,r,color)=>{
      c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
    };
    const oval=(x,y,w,h,color)=>{
      c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill();
    };
    const line=(x,y,a,b,w,color)=>{
      c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();
    };
    const arc=(x,y,r,a,b,w,color)=>{
      c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke();
    };
    function label(str,x,y,size,color=cream,max=950){
      c.font='900 '+size+'px Arial, sans-serif';c.fillStyle=color;
      c.textBaseline='middle';c.textAlign='center';c.fillText(String(str),x,y,max);
    }
    function chip(str,x,y,w,h,bg=gold,fg=navy,size=44){
      rect(x-w/2,y-h/2,w,h,Math.min(h/3,25),bg);
      label(str,x,y+2,size,fg,w-28);
    }
    function transform(x,y,s,a,fn){
      c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore();
    }
    function star(x,y,r,color){
      c.beginPath();for(let i=0;i<10;i++){
        const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.48:r;
        c.lineTo(x+d*Math.cos(a),y+d*Math.sin(a));
      }
      c.closePath();c.fillStyle=color;c.fill();
    }
    function marks(){
      rect(42,27,118,118,25,white);
      const scale=106/Math.max(logo.width,logo.height);
      c.drawImage(logo,101-logo.width*scale/2,86-logo.height*scale/2,logo.width*scale,logo.height*scale);
      label('Hephzibah Behulah University',608,64,43,cream,815);
      label('AI    /    AI102   •   M2   •   L1',608,119,31,mint,795);
    }

    const pause=cues[k-1].text==='[Time to think]';
    function tess(x,y,s,reach){
      const skin='#955139',hair='#2b2136';
      transform(x,y,s,0,()=>{
        oval(0,0,139,17,'#08263e77');
        for(const d of [-1,1]){
          line(55*d,-112,63*d,-22,58,hair);
          rect(62*d-45,-37,91,36,14,cream);
        }
        transform(0,-195+5*wave,1,.022*wave,()=>{
          rect(-106,-107,212,190,57,'#7061b8');
          rect(-64,-60,128,134,26,lilac);
          rect(-43,-9,86,60,15,'#504582');
          line(-22,-47,-22,0,10,gold);line(9,-42,9,0,10,mint);
          line(92,-66,124,3,48,'#7061b8');line(124,3,93,42,37,skin);
          oval(89,44,26,26,skin);
          const ax=-132-15*wave,ay=-21-125*reach;
          line(-84,-55,-112,-24,46,'#7061b8');line(-112,-24,ax,ay,36,skin);
          line(ax,ay,ax-14,ay-45,17,skin);oval(ax,ay,24,26,skin);
          transform(-7,-190,1,-.05+.042*wave,()=>{
            for(let i=0;i<5;i++)oval(99+10*Math.sin(t+i),-80+i*44,33,42,hair);
            oval(105,100,26,19,orange);
            oval(0,-23,130,133,hair);
            oval(108,11,24,29,skin);
            oval(106,45,13,16,gold);
            rect(-111,-114,212,225,87,skin);
            rect(-115,-137,218,58,25,orange);rect(-157,-102,273,35,17,gold);
            for(const d of [-1,1]){
              const px=d*47-12;
              line(px-17,-39,px+19,-42+(pause?d*10:0),9,hair);
              if(blink)line(px-20,2,px+20,2,7,hair);
              else{oval(px,2,31,34,white);oval(px-8,-2,16,20,navy);oval(px-11,-10,5,6,white)}
              arc(px,2,41,0,TAU,6,mint);
            }
            line(-18,1,-6,1,6,mint);
            if(!pause&&u<.86&&!cover)oval(-13,70,26,6+15*Math.abs(Math.sin(t*12)),hair);
            else arc(-12,46,29,.26,2.88,10,cream);
          });
        });
      });
    }
    function dot(x,y,s,mood,point){
      const hop=mood==='joy'?45*Math.abs(Math.sin(t*4)):0;
      oval(x,y,120*s,18*s,'#08263e77');
      transform(x,y-hop*s,s,0,()=>{
        for(const d of [-1,1]){
          line(54*d,-103,57*d+wave*8,-23,28,navy);
          rect(57*d-32+wave*8,-40,78,39,18,gold);
        }
        transform(0,-237+wave*5,1,mood==='think'?-.11:.055*wave,()=>{
          for(const d of [-1,1]){
            const hx=d*(147+8*wave),hy=d>0&&point?-122+20*wave:mood==='joy'?-92:72+25*wave*d;
            line(93*d,4,hx,hy,24,navy);
            oval(hx,hy,27,27,cream);
            if(hy<0)line(hx,hy,hx+d*8,hy-37,16,cream);
          }
          rect(-116,-163,232,333,32,navy);rect(-107,-154,214,315,24,mint);
          rect(-94,-142,188,61,17,navy);label('TICKET 1',0,-110,35,cream,172);
          for(let j=0;j<7;j++)rect(-96+j*29,75,16,5,2,blue);
          label('0 min',0,119,51,navy);
          for(const d of [-1,1]){
            const px=45*d;
            line(px-19,-46+(mood==='think'?d*13:0),px+16,-50,9,navy);
            if(blink)line(px-19,-6,px+17,-6,8,navy);
            else{
              oval(px,-5,31,37,white);
              if(mood==='joy')star(px,-5,25,'#d85224');
              else{oval(px+5,-10,15,mood==='oops'?22:16,navy);oval(px+8,-17,5,5,white)}
            }
          }
          if(mood==='oops')oval(0,49,15,20,navy);
          else if(mood==='think')line(-12,49,20,53,8,navy);
          else arc(0,27,31,.37,2.77,9,navy);
        });
      });
    }
    function gear(x,y,angle){
      transform(x,y,1,angle,()=>{
        for(let i=0;i<12;i++){
          c.rotate(TAU/12);rect(-13,-97,26,53,6,blue);
        }
        arc(0,0,60,0,TAU,40,blue);
      });
    }
    c.save();c.lineCap='round';c.lineJoin='round';
    rect(0,0,1280,1920,0,navy);
    if(cover){
      gear(1130,241,.22);gear(120,276,.16);
      marks();label('Does zero count?',640,203,76,cream,709);
      dot(200,675,.94,'oops',false);tess(1105,695,.78,.77);
      chip('0',494,445,216,198,mint,navy,156);
      chip('NULL',778,445,253,198,orange,navy,78);
      label('The repair desk mystery',644,635,49,cream,564);
      c.restore();return;
    }
    const headings=[
      'Does zero count?', 'Meet the repair team', 'Monday’s export', 'A row tells a story',
      'A second ticket three?', 'Check the retry log', 'Preserve the original', 'What if they disagree?',
      'Which time is right?', 'Hold both for review','Count requests once','An immediate reply',
      'No time on file','Which time counts?', 'Make your prediction','Keep the measured zero',
      'Add the measured waits','Mean observed wait','Count all the rows','Count known times',
      'Average the observations','Find the gap','What if we filled it?', 'Predict the mean',
      'A different denominator','An invented reply','What if we dropped zero?', 'Four measurements left',
      'What if we kept the retry?', 'Predict the new mean','The retry changes the mean','Write a cleaning log'
    ];
    marks();
    rect(0,172,1080,1390,0,'#376b7c');
    for(let i=0;i<6;i++)gear(i*210,360+(i%2)*650,(i%2?1:-1)*t*.25);
    rect(0,1370,1080,192,0,'#d79560');
    for(let i=0;i<8;i++)line(i*170,1370,i*170-77,1562,7,'#ad684b');
    label(headings[k-1],540,244,64,cream,997);
    rect(52,322,976,692,42,'#10294588');
    rect(52,306,976,692,42,navy);
    // The intake cards move along the belt in request order. NULL is never a measured zero.
    const raw=[0,4,6,6,10,40,null],ids=[1,2,3,3,4,5,6];
    function belt(y){
      rect(95,y-34,890,69,32,blue);
      for(let j=0;j<12;j++){
        const x=139+72*j;
        oval(x,y,24,24,navy);
        line(x-13*Math.cos(t*2),y-13*Math.sin(t*2),x+13*Math.cos(t*2),y+13*Math.sin(t*2),7,mint);
      }
    }
    function card(x,y,id,val,scale=1,bg=cream){
      transform(x,y,scale,0,()=>{
        rect(-55,-86,110,172,16,bg);
        label('#'+id,0,-47,39,navy,94);
        line(-39,-17,39,-17,5,navy);
        label(val===null?'NULL':val,0,31,val===null?33:51,navy,99);
      });
    }
    function ledger(kept,highlight,drop=-1,fill=false){
      const arr=kept?[0,1,2,3,4,5,6]:[0,1,2,4,5,6];
      belt(695);
      arr.forEach((j,i)=>{
        const h=highlight(j),f=move(.1,.64);
        const x=540+(i-(arr.length-1)/2)*(kept?125:142);
        let y=571-(h?27+8*wave:0);
        if(k===3&&u<.07*i+.05)return;
        if(j===drop)y-=15*f;
        card(x,y,ids[j],j===6&&fill?0:raw[j],1,h?gold:j===6?orange:cream);
        if(j===drop&&f>.5)line(x-48,y+72,x+48,y-71,10,'#b03932');
      });
    }
    function compare(x,y,a,b){
      const f=move(.05,.46);
      card(x-201,y-24*f,3,a,1.7,mint);
      card(x+201,y+24*f,3,b,1.7,orange);
      label(a===b?'=':'≠',x,y,111,cream);
    }
    function equation(top,bottom,color=gold){
      label(top,540,532,83,cream,831);
      chip(bottom,540,773,774,145,color,navy,76);
    }
    let note='',answer='',mood=pause?'think':'smile',point=false;
    const sign=(top,bot)=>{note=top;answer=bot};
    if(k<=2||k>=12&&k<=16||k===23||k===24||k===26){
      const swap=k===23||k===24||k===26;
      const showZero=k===24||k===23&&u>.45||k===26&&u<.66;
      if(k===2){
        label('FICTIONAL REPAIR DESK',540,417,56,gold,831);
        belt(813);
        const x=230+600*move(.08,.81);
        card(x,688,1,0,1.1,mint);
        sign('Help Dot','Fix the report');
      }else{
        const chosen=k===16,highlight=k===12||chosen;
        card(294,579-(highlight?36+11*wave:0),1,0,2.1,mint);
        card(786,579-(k===13?36+11*wave:0),6,showZero?0:null,2.1,orange);
        label(k===1?'?':swap?'→':'and',540,574,k===1||swap?107:53,cream);
        label(k===1?'Zero':swap?'Measured zero':chosen?'Measured':'Immediate',294,912,44,mint,405);
        label(swap?(showZero?'Invented zero':'Missing'):chosen?'Omit from mean':'Unknown',786,912,43,orange,407);
        if(k===1){sign('One question','0 or NULL?');mood='oops'}
        if(k===12){sign('Ticket 1','0 minutes');mood='joy';point=true}
        if(k===13){sign('Ticket 6','Time missing');mood='oops'}
        if(k===14||k===15){sign('Timed requests','1, 6 or both?');mood='think'}
        if(k===16){sign('Count ticket 1','Keep zero');mood='joy';point=true}
        if(k===23||k===24){sign('Test a change','New mean?');mood='think'}
        if(k===26){sign('No evidence','Undo the fill');mood='oops'}
      }
    }else if(k===6||k>=8&&k<=10){
      compare(540,586,6,k===6?6:16);
      const what=k===6?'Retry confirmed':k===10?'Resolve the conflict':'Hypothetical conflict';
      chip(what,540,886,750,101,k===6?mint:orange,navy,54);
      sign(k===6?'Same event':'Two values',k===6?'Keep one':k===10?'Check source':'Your call');
      mood=k===6?'joy':k===10?'smile':'think';point=k===10;
    }else if(k===18||k===25||k===28||k===31){
      const [top,bottom,caption,feeling]=({
        18:['60 ÷ 5','12 minutes','Observed mean','joy'],
        25:['60 ÷ 6','10 minutes','Assumed zero','oops'],
        28:['60 ÷ 4','15 minutes','Zero removed','oops'],
        31:['66 ÷ 6','11 minutes','Retry counted','oops']
      })[k];
      label(k===31?'60 + 6 = 66 minutes':'Total recorded time · 60 min',540,394,45,mint,861);
      equation(top,u>.32?bottom:'?',k===18?mint:orange);
      sign(caption,k===18?'Report this':'Biased here');mood=feeling;point=k===18;
    }else if(k===32){
      label('REPAIR DESK   /   R1',540,411,53,gold,857);
      ['7 rows → 6 requests','5 waits → 12 min mean','1 time still unknown'].forEach((v,j)=>{
        const f=move(.02+j*.16,.3+j*.16);
        if(f)transform(540,549+145*j,f,0,()=>chip(v,0,0,790,113,j===1?mint:cream,navy,53));
      });
      sign('AI102 · M2','Lesson 3');mood='joy';point=true;
    }else{
      const kept=k<=7||k===29||k===30;
      const focus=j=>k===4?j===0:k===5||k===7||k===29||k===30?j===2||j===3:
        k===17?j!==6:k===19?true:k===20||k===21?j!==6:k===22?j===6:k===27?j===0:false;
      const top=k===19?'COUNT(*)':k===20?'COUNT(minutes)':k===21?'AVG(minutes)':k===22?'minutes IS NULL':'Ticket number / wait in minutes';
      label(top,540,381,49,mint,888);
      ledger(kept,focus,k===7?3:k===27?0:-1);
      const info={
        3:['R1 · fictional intake','Raw extract','7 rows'],
        4:['One request per ticket','First reply','Wait in min'],
        5:['Check both copies','Ticket 3','Repeated?'],
        7:['Exclude one copy from analysis','Original · 7','Working · 6'],
        11:['Six distinct requests','Retry removed','6 tickets'],
        17:['0 + 4 + 6 + 10 + 40 = 60','5 values','60 minutes'],
        19:['All six tickets','COUNT(*)','6 rows'],
        20:['Count zero, skip NULL','Known waits','5 values'],
        21:['60 ÷ 5 = 12 minutes','AVG(minutes)','12 minutes'],
        22:['Only ticket 6','Find NULL','1 missing'],
        27:['Mistake · dropping the real zero','Timed values','Only 4 left'],
        29:['Keep the retry, omit NULL','Extra copy','New mean?'],
        30:['Keep the retry, omit NULL','Extra copy','New mean?']
      }[k];
      label(info[0],540,868,56,cream,858);sign(info[1],info[2]);
      if([5,27].includes(k))mood='oops';
      if([7,17,20,21,22].includes(k))point=true;
      if(k===29)mood='think';
    }
    // Dot pushes the zero token back into the measured tray. Tess reroutes
    // the unmeasured token to the outstanding log instead of guessing its value.
    if(k===16||k===12||k===13||k===26){
      const left=k===16||k===12;
      const f=move(.05,.81),tx=left?294:786,ty=left?767:802;
      const x=left?336:768,y=left?1095:1150;
      if(f>.9)star(tx,ty,44,orange);
      const py=y+(ty-y)*f;
      const px=x+(tx-x)*f+(left?1:-1)*211*Math.sin(f*Math.PI);
      oval(px,py,36,36,cream);
      label(left?'0':'?',px,py,53,navy);
    }
    const hop=Math.sin(t*2);
    dot(184+13*hop,1443,.95,mood,point);
    tess(899-7*hop,1441,.79,.41+.3*wave);
    rect(379,1096,340,248,35,navy);
    label(note,549,1163,43,cream,314);
    chip(answer,549,1262,307,94,pause?gold:mint,navy,44);
    if(pause)rect(387,1360,319*(1-u),15,7,gold);
    rect(0,1471,1080,449,0,navy);
    label('DOT',183,1522,40,mint);
    label('REPAIR DESK   /   R1',540,1522,32,cream,534);
    label('TESS',897,1522,40,gold);
    c.restore();
  }
  root.RepairFilm=Object.freeze({
    lesson:'AI102-M2-L1',duration,cues,captions,transcript,narrate,
    drawFrame(ctx,seconds,logo){paint(ctx,seconds,logo,false)},
    drawCover(ctx,logo){paint(ctx,3,logo,true)}
  });
})(typeof window==='undefined'?globalThis:window);
