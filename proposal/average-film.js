// TR104-M2-L1 · Harbour Yard. Coordinates are master pixels.
// The caller owns narration, caption compositing and export. Seekable, no time state.
(function () {
  'use strict';
  const duration = 200;
  const navy='#102945', blue='#1b4860', cream='#fff7e2', mint='#5de7ca',
    gold='#ffcb55', orange='#ff8546', plum='#8c4285', white='#ffffff';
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
      label('TRADING    /    TR104   •   M2   •   L1',608,119,31,mint,795);
    }
    function harbour(){
      const sky=c.createLinearGradient(0,150,0,1430);
      sky.addColorStop(0,'#ffd392');sky.addColorStop(.58,'#ff9870');sky.addColorStop(.581,'#498b99');sky.addColorStop(1,'#214765');
      rect(0,0,1280,1920,0,sky);
      oval(945,693,210,210,'#ffdf95');
      for(let j=0;j<3;j++){
        const x=75+j*419,y=845+13*Math.sin(t*1.6+j);
        line(x,y,x,y-297,10,navy);
        c.beginPath();c.moveTo(x+12,y-289);c.lineTo(x+143,y-26);c.lineTo(x+12,y-26);c.fillStyle=cream;c.fill();
        rect(x-63,y,235,49,22,navy);
      }
      for(let j=0;j<32;j++)rect(j*83%1190-50+24*Math.sin(j+t),927+(j*67)%382,87,7,4,'#a4d5ca');
      rect(0,1360,1080,217,0,'#c78562');
      for(let j=0;j<9;j++)line(540,1270,j*210-300,1577,6,'#a26954');
      rect(0,0,1280,166,0,navy);
    }
    // Both figures face the teaching prop. Drawing the hands separately lets
    // them lift a card, stretch towards the raised bar or catch the tokens.
    function actor(jo,x,y,s,pose,reach=0,look=0){
      const skin=jo?'#a95334':'#724033',shirt=jo?'#208b85':plum;
      const jump=pose==='joy'?22*Math.abs(Math.sin(t*4)):0;
      oval(x,y+4,105*s,18*s,'#152c4666');
      transform(x,y-jump*s,s,0,()=>{
        if(!jo)c.scale(-1,1);
        for(const d of [-1,1]){
          const dx=40*d+wave*6,foot=dx+d*(10+jump);
          line(dx,-83,foot,-16,34,navy);rect(foot-20,-28,59,32,14,cream);
          line(foot-12,-6,foot+30,-6,6,orange);
        }
        const by=-153+wave*4;
        rect(-71,by-57,142,146,47,shirt);
        rect(-64,by+53,128,12,6,jo?mint:gold);
        if(jo)star(0,by+17,28,gold);
        else line(0,by-3,0,by+61,6,cream);
        for(const d of [-1,1]){
          const a=d===1?reach:pose==='joy'?.81:.09+.05*wave;
          const hx=d*(97+45*Math.sin(a*Math.PI)),hy=by+58-205*a+wave*9;
          line(d*54,by-15,d*93,by+12-65*a,39,shirt);
          line(d*93,by+12-65*a,hx,hy,31,skin);
          if(jo&&d===1&&!cover){
            // Jo physically traces the row headers, then nets the qualifying scores.
            if(k>=15&&k<=23){
              const row=k<=17?Math.min(4,Math.floor(u*6)):k===18||k===20||k===23?2+Math.min(2,Math.floor(3*u)):k===21&&u>.5?3:Math.min(1,Math.floor(2*u));
              const tipX=(150-x)/s,tipY=(513+111*row-y+jump*s)/s;
              line(hx,hy,tipX+8,(1021-y+jump*s)/s,9,gold);
              line(tipX+8,(1021-y+jump*s)/s,tipX,tipY,9,gold);star(tipX,tipY,23,gold);
            }
            if(k===32){
              const tx=(121+23*wave-x)/s,ty=(766-302*move(.1,.89)-y+jump*s)/s;
              line(hx,hy,tx,ty,12,orange);
            }
          }
          if(!jo&&d===1&&!cover&&k>=26&&k<=28){
            const dy=950-(k===26?4:k===27?4+move(.12,.52):5)*86;
            const tx=(x-929)/s,ty=(dy-y)/s;
            line(hx,hy,tx,ty,10,orange);oval(tx,ty,16,16,gold);
          }
          if(jo)oval(hx*.94,hy+(a>.4?15:-15),21,13,orange);
          oval(hx,hy,23,24,skin);
          if(a>.45)line(hx+4,hy,hx+7,hy-34,14,skin);
        }
        transform(0,by-120,1,(pose==='hmm'?-.15:.034)*Math.cos(t*2),()=>{
          if(!jo)oval(-53,-72,53,51,'#213d5d');
          oval(-6,-18,111,105,'#305373');oval(-6,-18,108,102,navy);
          oval(-93,8,21,24,skin);oval(94,8,19,22,skin);
          rect(-88,-78,181,168,67,skin);
          if(jo){
            for(let i=0;i<5;i++)oval(-69+i*32,-78-Math.sin(i)*10,35,29,navy);
            c.beginPath();c.moveTo(-37,-67);c.lineTo(22,-28);c.lineTo(47,-79);c.fillStyle=navy;c.fill();
            rect(-100,-61,32,61,14,navy);
          }else{
            oval(-54,-61,49,34,navy);oval(40,-69,55,26,navy);
            oval(-93,30,9,13,gold);line(-79,-76,-35,-93,9,gold);
          }
          for(const d of [-1,1]){
            const ex=d*37+7,ey=7,raise=pose==='oops'||(pose==='hmm'&&d>0);
            line(ex-19,-23-(raise?16:0),ex+16,-28-(raise?8:0),8,navy);
            if(blink)line(ex-19,ey,ex+18,ey,7,navy);
            else{
              oval(ex,ey,24,raise?31:26,white);
              if(pose==='joy')star(ex,ey,20,'#e76916');
              else{oval(ex+look,ey-5,12,16,navy);oval(ex+look+4,ey-11,4,5,white)}
            }
            if(!jo)arc(ex,ey,30,0,TAU,5,gold);
          }
          if(!jo)line(0,5,14,5,5,gold);
          if(pose==='oops')oval(6,57,15,19,navy);
          else if(pose==='hmm')line(-8,53,23,58,8,navy);
          else if(!jo&&![10,25,31].includes(k)&&!cover&&u<.91)
            oval(8,56,21,6+12*Math.abs(Math.sin(t*13)),navy);
          else arc(6,37,29,.26,2.88,10,cream);
          if(pose==='joy')star(-113,-72+wave*8,23,gold);
        });
      });
    }
    function token(x,y,value,r=55,bg=gold){
      oval(x,y+6,r,r,'#0c2036');oval(x,y,r,r,bg);
      arc(x,y,r-7,0,TAU,4,cream);label(value,x,y+2,r*1.05,navy,r*1.6);
    }
    c.save();c.lineCap='round';c.lineJoin='round';
    if(cover){
      rect(0,0,1280,720,0,navy);
      oval(1120,465,362,363,blue);oval(97,578,300,300,blue);
      marks();label('Where’s the four?',637,239,94,cream,970);
      actor(true,170,689,1.08,'oops',.68,6);
      actor(false,1100,695,1.08,'hmm',.78,6);
      chip('ATTACK',476,354,260,76,mint);chip('ATTACK',800,354,260,76,mint);
      [0,5,10].forEach((n,j)=>token(410+226*j,536,n,83,cream));
      transform(754,637,1,-.18,()=>chip('4',0,0,126,126,orange,navy,104));
      c.restore();return;
    }
    harbour();marks();
    const headings=[
      'Can you score the average?', 'Welcome to Harbour Yard', 'Two possessions', 'The safe move',
      'The attack', 'Five equal slots', 'Independent attempts', 'Two safe moves',
      'One attack, on average?', 'What’s your prediction?', 'Weight by probability', 'Add the means',
      'Where’s the four?', 'Count every possible pair', 'First attack · rows', 'Second attack · columns',
      'Every pair has a chance', 'Both miss', 'First hit only', 'Second hit only',
      'Exactly one hit', 'Two hits', 'Check the whole court', 'Target of four',
      'Which pair would you pick?', 'Safe twice qualifies', 'The target moves!', 'Try one of each',
      'One safe, one attack', 'At least five', 'Which tiles qualify?', 'Catch all qualifying tiles',
      'Compare the three pairs', 'The best choice changes', 'What if results are linked?', 'One shared result',
      'The mean stays the same', 'Reset the drill', 'At least seven', 'Test your prediction'
    ];
    label(headings[k-1],540,244,68,navy,996);
    rect(53,322,974,748,52,'#0e243e55');rect(53,308,974,748,52,navy);
    const prompt=[10,25,31].includes(k);
    let note='',answer='',pose=prompt?'hmm':'smile',coach='smile';
    let hand=.25+.18*wave,teach=.64+.17*wave;
    function wheel(x,y,r,turn){
      oval(x,y,r+12,r+12,cream);
      transform(x,y,1,turn,()=>{
        for(let i=0;i<5;i++){
          const a=i*TAU/5-Math.PI/2;
          c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a-Math.PI/5,a+Math.PI/5);
          c.closePath();c.fillStyle=i<2?mint:blue;c.fill();c.strokeStyle=navy;c.lineWidth=7;c.stroke();
          const sx=Math.cos(a)*r*.65,sy=Math.sin(a)*r*.65;
          if(i<2)star(sx,sy,r*.205,navy);else arc(sx,sy,r*.145,0,TAU,8,cream);
        }
      });
      oval(x,y,27,27,gold);
    }
    function pairCards(left,right){
      chip(left,322,403,374,95,mint,navy,52);chip(right,758,403,374,95,gold,navy,52);
    }
    function scoreBar(goal,points){
      const base=950;
      for(let j=0;j<points;j++){
        const f=k===26?move(.08+j*.105,.25+j*.105):1;
        if(f)rect(235,base-86*(j+f),300,86*f- Math.min(7,86*f),13,mint);
      }
      const y=base-goal*86;
      line(143,y,923,y,8,gold);chip('≥ '+Math.round(goal),768,y,222,89,gold,navy,64);
      if(k!==26||u>.62)label(points+' pts',385,base-48,46,navy);
    }
    const compare=(target,show)=>{
      chip('TARGET   ≥ '+target,540,417,600,109,cream,navy,56);
      ['Safe twice','One of each','Attack twice'].forEach((v,i)=>{
        const success=target===4?i===0:i===2, y=597+146*i;
        const bg=show&&success?mint:blue;
        rect(135,y-58,810,116,22,bg);
        const fg=bg===mint?navy:cream;
        label(v,391,y,51,fg,460);
        label(show?[(target===4?100:0)+'%','40%','64%'][i]:'?',780,y,58,fg,208);
      });
    };
    function grid(){
      const startX=390,startY=513,step=111;
      const score=(r,j)=>(Number(r<2)+Number(j<2))*5;
      for(let i=0;i<5;i++){
        const v=i<2?'H'+(i+1):'M'+(i-1),bg=i<2?mint:cream;
        if(k>15||(k===15&&u>.08+i*.13))chip(v,258,startY+i*step,99,88,bg,navy,41);
        if(k>16||(k===16&&u>.08+i*.13))chip(v,startX+i*step,397,99,88,bg,navy,41);
      }
      for(let r=0;r<5;r++)for(let j=0;j<5;j++){
        const x=startX+j*step,y=startY+r*step,value=score(r,j);
        const reveal=value===0?18:value===10?22:r<2?19:20;
        const prog=k===14?move(.028*(r*5+j),.27+.028*(r*5+j)):1;
        if(!prog)continue;
        const known=k>reveal||(k===reveal&&u>.08+.066*(r+j));
        const active=known&&(k===reveal||(k===21&&value===5)||(k===23&&!value)||
          (k===32&&value>0&&u>(value===10?.55:.04)+.034*(r+j)));
        const bg=active?gold:known&&k<30?value===0?cream:value===10?orange:mint:blue;
        transform(x,y,prog,0,()=>{
          rect(-50,-50,100,100,15,bg);
          if(known)label(value,0,4,50,bg===blue?cream:navy);
          if(k===17&&u>.1+r*.14)oval(0,0,12,12,mint);
        });
      }
      if(k===16||k===17){
        const i=Math.min(4,Math.floor(u*6));
        line(startX+i*step,466,startX+i*step,453,12,gold);
      }
      if(k===32){
        const f=move(.1,.89),x=121+23*wave,y=766-302*f;
        arc(x,y,47,0,TAU,9,cream);
        for(let i=-1;i<=1;i++)line(x+i*34,y+33,x,y+88,5,cream);
      }
    }
    if(k<=3){
      if(k===1){
        const f=move(.05,.89);
        chip('AVERAGE',540,933,600,110,mint,navy,74);
        arc(540,603,225,0,Math.PI,12,gold);line(315,603,765,603,12,gold);
        transform(465+150*f,445+348*f,1,.65*f,()=>chip('4',0,0,140,140,orange,navy,97));
        pose=f>.45?'oops':'hmm';note='Mean score';answer='4 points';
      }else if(k===2){
        chip('HARBOUR YARD',540,428,729,103,gold,navy,66);
        for(let j=0;j<2;j++){
          const x=238+j*373,top=858-262*move(.04+j*.14,.55+j*.14);
          line(x,top,x,962,16,cream);
          chip(j+1,x+119,top+77,223,160,j?mint:orange,navy,90);
        }
        hand=.87;pose='joy';
        note='Jo + Nia';answer='Fictional drill';
      }else{
        [1,2].forEach((n,i)=>{
          const x=310+i*460,y=670-78*move(.08+i*.24,.34+i*.24);
          rect(x-177,y-162,354,324,37,i?gold:mint);label(n,x,y,137,navy);
          if(u>.63)chip('LOCKED',x,875,346,90,blue,cream,45);
        });
        note='Fixed choices';answer='Pick both now';hand=move(.29,.64);
      }
    }else if(k===4||k===5){
      const attack=k===5;
      chip(attack?'ATTACK':'SAFE',540,428,510,106,attack?gold:mint,navy,64);
      for(const d of attack?[-1,1]:[0]){
        const x=540+240*d,f=move(.09,.72),bg=d===1?cream:mint;
        line(540,568,x,792,19,blue);
        if(!attack||f>.31)token(540+(x-540)*f,568+224*f-74*Math.sin(f*Math.PI),d===1?'○':'★',55,bg);
        chip(d===1?'MISS   0':attack?'HIT   +5':'+2 POINTS',x,933,380,106,bg,navy,56);
      }
      pose=attack?'hmm':'joy';hand=move(.1,.64);note=attack?'Two outcomes':'Guaranteed';answer=attack?'5 or 0':'2 points';
    }else if(k===6||k===7||k===9||k===10||k===11||k===12){
      const twin=k===7||k===12;
      if(twin){
        wheel(306,668,174,t*.64);wheel(774,668,174,-t*.47);
        pairCards(k===7?(u<.5?'FIRST HIT':'FIRST MISS'):'MEAN 2',k===7?'NEXT 40%':'MEAN 2');
        label(k===7?'Second chance stays 2 in 5':'2 + 2 = 4',540,933,62,mint,858);
        note=k===7?'Independent':'Two attacks';answer=k===7?'Still 40%':'Mean 4';
      }else{
        wheel(540,618,213,t*.5);
        chip('★  HIT',217,591,226,91,mint,navy,39);chip('○  MISS',866,591,225,91,cream,navy,39);
        label(k===11?'5 × 0.4 + 0 × 0.6 = 2':'2 hits in 5 equal slots',540,944,61,cream,837);
        note=k===6?'Hit chance':'Mean points';answer=k===6?'40%':k===11?'2 points':'?';
        if(k===9||k===10){pose='hmm';hand=.77+.14*wave}
        if(k===11)pose='joy';
      }
    }else if(k===8){
      pairCards('SAFE','SAFE');
      for(let i=0;i<4;i++)token(285+170*i,724-144*(1-move(.11*i,.35+.11*i)),1,66,mint);
      label('2 + 2 = 4',540,924,72,gold);note='Every time';answer='4 points';
    }else if(k===13){
      pairCards('ATTACK','ATTACK');
      [0,5,10].forEach((n,i)=>token(258+i*282,668,n,101,cream));
      const f=move(.05,.6);
      transform(340+390*f,931-57*Math.sin(Math.PI*f),1,.25*wave,()=>chip('4',0,0,137,137,orange,navy,97));
      note='Possible scores';answer='0, 5 or 10';pose='oops';hand=.84;
    }else if((k>=14&&k<=23)||(k>=30&&k<=32)){
      grid();
      [note,answer]=({
        14:['Two attacks','5 × 5'],15:['H = hit','M = miss'],16:['H = hit','M = miss'],
        17:['Each tile','1 / 25'],18:['Zero points','9 pairs'],19:['Five points','6 pairs'],20:['Five points','6 more'],
        21:['12 / 25','48%'],22:['4 / 25','16%'],23:['9 / 25','36%'],
        30:['Score ≥ 5','Which tiles?'],31:['Score ≥ 5','?'],32:['Fives + tens',u<.55?'12 fives':'12 + 4']
      })[k];
      hand=.55+.07*wave;
      if(k===18||k===20)pose='oops';
      if(k===32||k===22)pose='joy';
      if(k===32)hand=.59;
    }else if(k===26||k===27||k===28){
      pairCards('SAFE',k===28?'ATTACK':'SAFE');
      const target=k===26?4:k===27?4+move(.12,.52):5;
      scoreBar(target,k===28?2:4);teach=.54;
      note=k===28?'One of each':'Safe twice';
      answer=k===28?'What now?':target>4?'Too short':k===26&&u<.6?'Counting…':'100%';
      pose=k===28?'hmm':target>4?'oops':u>.5?'joy':'smile';hand=k===27?.94:.66;
    }else if(k===29){
      pairCards('SAFE','ATTACK');
      const f=move(.1,.45);
      for(const d of [-1,1]){
        const x=540+224*d;
        line(540,551,540+224*d*f,551+163*f,14,blue);
        if(f>.8)chip(d<0?'2 + 5 = 7':'2 + 0 = 2',x,745,406,117,d<0?mint:cream,navy,56);
        if(f===1)label(d<0?'QUALIFIES':'SHORT',x,932,44,d<0?mint:cream);
      }
      note='At least 5';answer='40%';pose='smile';
    }else if(k>=35&&k<=38){
      const linked=k===35?move(.04,.44):k===38?1-move(.02,.33):1;
      const a=t*.78,b=a+(1-linked)*2.65;
      wheel(294,627,175,a);wheel(786,627,175,b);
      if(linked)line(294,627,294+492*linked,627,27,gold);
      chip(k===38?'INDEPENDENT':'SHARED RESULT',540,389,729,82,cream,navy,44);
      if(k===35){note='One axle';answer='Both turn';pose='hmm';label('Two hits or two misses',540,928,57,mint)}
      if(k===36){
        chip('10 pts · 40%',319,923,409,107,mint);chip('0 pts · 60%',761,923,409,107,cream);
        note='Exactly five';answer='0%';pose='oops';
      }
      if(k===37){
        label('Chance of ten points',540,875,48,cream);
        label('16%  →  40%',540,971,69,gold);
        note='10 × 0.4';answer='Mean 4';pose='joy';
      }
      if(k===38){
        note='Each attack';answer='40%';
        line(210,917,869,917,20,blue);line(210,917,474,917,20,mint);token(474,917,'40%',67);
      }
    }else if(k===40){
      rect(170,388,740,584,37,cream);
      for(let j=0;j<7;j++)rect(227+j*103,362,26,68,13,orange);
      label('My prediction',540,511,60,navy);
      label('Chance of at least 7',540,652,57,navy,680);
      const x=233+602*move(.1,.78);
      line(233,711,x,711,10,orange);line(x,711,x+84,576,24,gold);
      label('Explain your choice',540,863,52,blue);
      note='Lesson 3';answer='Try the explorer';hand=.83;pose='joy';
    }else{
      const target=k===39?7:k===33||(k===34&&u>.46)?5:4;
      const show=k===33||k===34;
      compare(target,show);
      note=show?'Best chance':k===39?'40% per attack':'Fixed choices';
      answer=show?(target===4?'Safe twice':'Attack twice'):'Your pick?';
      pose=show?'joy':'hmm';hand=.61+.17*wave;
    }
    const bob=Math.sin(t*2.7);
    actor(true,147+9*bob,1453,.9,pose,hand,6);
    actor(false,930-9*bob,1453,.9,coach,teach,6);
    rect(307,1126,466,263,38,navy);
    label(note,540,1196,45,cream,418);
    chip(answer,540,1305,418,107,prompt?gold:mint,navy,55);
    if(prompt)rect(331,1414,418*(1-u),15,7,gold);
    rect(0,1473,1080,447,0,navy);
    label('JO',149,1520,37,gold);
    label('NIA',930,1520,37,mint);
    label(k>=38?'TR104   /   M2   /   L3':'HARBOUR YARD',540,1520,32,cream);
    c.restore();
  }
  window.AverageFilm=Object.freeze({
    duration,
    drawFrame(ctx,seconds,logo){paint(ctx,seconds,logo,false)},
    drawCover(ctx,logo){paint(ctx,3,logo,true)}
  });
})();
