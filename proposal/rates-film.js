// PO205-M2-L1 • 60 six-second beats in docs/faculties/po205-rates-film.md.
// Production only. The encoder adds speech and captions in the reserved lower band.
(() => {
  'use strict';
  const ink='#102739', navy='#15364b', teal='#00716a', gold='#ffbd48',
    coral='#af392e', paper='#fff6df', white='#ffffff', skin='#a95534',
    hair='#241c2c', blue='#c8e7ed', peach='#ffdbb0';
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const mix=(a,b,t)=>a+(b-a)*t;
  function paint(c,sec,logo,cover){
    const t=Math.max(0,Math.min(sec,359.999)), n=1+Math.floor(t/6), u=t%6;
    const enter=ease(u/1.35), glide=ease((u-.35)/4.8), wave=Math.sin(t*3);
    const hold=[15,25,43,52].includes(n);
    const shock=[8,9,21,29,30,31,34,46,48,55].includes(n);
    const dropping=n===29?ease(u/.9)*(1-ease((u-1.6)/1.1)):0;
    c.save();
    c.lineCap=c.lineJoin='round';
    function rect(x,y,w,h,r,f){
      if(w<=0||h<=0)return;
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();
    }
    function oval(x,y,w,h,f){
      c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill();
    }
    function stroke(f,w,...p){
      c.beginPath();c.moveTo(p[0],p[1]);
      for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
      c.strokeStyle=f;c.lineWidth=w;c.stroke();
    }
    function label(s,x,y,size,f=ink,width=940,weight=800){
      c.font=weight+' '+size+'px "Segoe UI", Arial, sans-serif';
      c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;
      c.fillText(s,x,y,width);
    }
    function local(x,y,a,fn){
      c.save();c.translate(x,y);c.rotate(a);fn();c.restore();
    }
    function brand(x,y,w){
      if(!logo || !(logo.naturalWidth||logo.width))throw Error('Load the official HBU logo before rendering');
      const h=w*(logo.naturalHeight||logo.height)/(logo.naturalWidth||logo.width);
      rect(x-10,y-9,w+20,h+18,11,white);c.drawImage(logo,x,y,w,h);
    }
    function library(){
      rect(0,0,1300,1920,0,ink);
      for(let j=0;j<4;j++){
        for(let i=0;i<33;i++){
          const h=94+((i*71+j*53)%65),x=i*40,y=152+j*181+166-h;
          rect(x,y,36,h,4,['#39657a','#345868','#3b525a','#633e3b','#426463'][(i*3+j)%5]);
          rect(x+4,y+12,28,5,0,'#bead8566');
        }
        rect(0,318+j*181,1300,15,0,'#885336');
      }
    }
    // Ada follows the active register, then the moving share divider.
    function ada(x,y,look,armX,armY){
      const bob=4*Math.sin(2.4*t);
      local(x,y+bob,0,()=>{
        rect(-145,151,290,238,64,teal);
        stroke(blue,14,-72,160,0,289,72,160);
        if(!cover){rect(-42,270,84,66,8,paper);label('ADA',0,303,28,ink,78);}
        rect(-48,96,96,90,35,skin);
        local(0,0,hold?-.14:shock?-.08:.04*wave,()=>{
          for(let i=0;i<12;i++){
            const a=i/12*Math.PI*2;
            oval(120*Math.cos(a),116*Math.sin(a)-56,67,65,hair);
          }
          oval(0,0,132,151,skin);
          for(const d of [-1,1]){
            oval(129*d,28,19,32,skin);oval(135*d,66,11,16,gold);
            oval(88*d,-121,57,38,hair);
            const bx=59*d,by=-48-(shock?19:0)+(hold?d*14:0)+bob;
            stroke(hair,12,bx-28,by+3,bx,by-5,bx+25,by);
            const blink=(t+1.6)%4.3<.11;
            oval(bx,6,36,blink?3:30,white);
            if(!blink){
              const px=bx+14*look;
              oval(px,12,16,19,hair);oval(px+5,4,5,5,white);
            }
          }
          local(0,6+48*dropping,.1*dropping,()=>{
            for(const d of [-1,1]){
              c.beginPath();c.arc(d*59,0,50,0,Math.PI*2);c.lineWidth=9;c.strokeStyle=gold;c.stroke();
            }
            stroke(gold,8,-9,0,9,0);
          });
          stroke('#753327',6,-4,40,-12,56,4,57);
          if(shock)oval(6,94,15,20+wave*3,hair);
          else stroke(hair,9,-33,86,0,hold?88:102,34,hold?80:83);
        });
      });
      // One hand steadies the trolley while the other manipulates the evidence.
      stroke(teal,69,x-108,y+205,x-154,y+316,x-69,y+342);
      oval(x-61,y+343,43,31,skin);
      const ax=mix(armX,x+110,dropping),ay=mix(armY,y+94,dropping);
      stroke(teal,70,x+105,y+201,x+144,y+280,ax-30,ay+24);
      stroke(blue,17,ax-42,ay+3,ax-11,ay+46);
      oval(ax,ay,37,35,skin);
      stroke(skin,24,ax,ay,ax+22,ay-50);
    }
    library();
    if(cover){
      rect(0,0,1280,720,0,'#0e2939aa');
      brand(72,52,224);
      label('PO205-M2-L1',515,92,36,blue);
      label('BOTH UP.',382,231,124,paper,690);
      label('TOTAL DOWN?',388,370,104,gold,710);
      label('Workshop rates',303,517,60,white);
      label('Hephzibah Behulah University',339,644,34,blue);
      ada(994,302,-1,795,529);
      rect(843,560,313,125,34,navy);label('↑ ↑ ↓',999,616,108,gold);
      c.restore();return;
    }
    const h=n===37?.8:n===38?mix(.8,1/3,glide):n===40?mix(1/3,.8,glide):
      n===47?.8:n===48?mix(.8,1/3,glide):1/3;
    const heading=n<=8?'What counts?':n<=17?'Audit the register':n<=25?'Read each branch':
      n<=31?'Pool the counts':n<=39?'Whose weight?':n<=46?'Fix the plan mix':
      n<=50?'Move the divider':n<=56?'Reverse the order':'Write the notice';
    function note(tag,line,sub,badge){
      rect(443,227,584,511,28,'#0a1e2d');
      rect(438,214,584,506,28,paper);
      rect(438,214,584,97,26,teal);rect(438,277,584,34,0,teal);
      label(tag,730,264,40,white,536);
      label(line,730,401+14*(1-enter),61,ink,520);
      label(sub,730,509,40,ink,520,600);
      rect(477,577,506,96,18,hold?gold:navy);
      label(badge,730,626,42,hold?ink:white,473);
    }
    // The trolley rolls in, locks, then becomes the calculation bench.
    const roll=n===1?22*(1-ease(u/1.3)):0;
    c.save();c.translate(roll,0);
    rect(28,765,1024,776,45,'#a86842');
    rect(43,779,994,741,33,paper);
    rect(43,779,994,115,31,navy);rect(43,850,994,45,0,navy);
    let benchTitle='';
    const title=s=>{benchTitle=s};
    const foot=(s,f=navy)=>{
      rect(72,1368,936,124,23,f);label(s,540,1431,51,white,896);
    };
    function ticket(x,y,a,b,w=370,f=blue){
      rect(x-w/2,y-63,w,137,19,'#ded4be');
      rect(x-w/2,y-70,w,137,19,f);
      for(const d of [-1,1])oval(x+d*w/2,y,13,13,paper);
      label(a,x,y-25,35,ink,w-35);label(b,x,y+27,44,ink,w-35);
    }
    function pair(a,b,d,e){
      ticket(314,1115+32*(1-enter),a,b,411);
      ticket(766,1115+32*(1-enter),d,e,411,peach);
    }
    function ruler(y,p,txt,f=teal){
      label(txt,540,y-49,42,ink,875);
      rect(130,y,820,38,7,'#d9d4c8');rect(130,y,p*8.2,38,7,f);
      const trace=ease(u/2.5);
      if([19,22,54].includes(n)&&y===1000||[20,23,55].includes(n)&&y===1213){
        const edge=130+p*8.2*trace;
        stroke(ink,7,edge,y-8,edge,y+40);oval(edge,y-8,9,9,gold);
      }
      for(const tick of [0,50,100]){
        const x=130+8.2*tick;
        stroke(ink,3,x,y+39,x,y+48);label(tick+'%',x,y+69,27);
      }
    }
    function strip(h,y){
      const x=130+h*820;
      rect(130,y,820,87,0,gold);
      c.save();c.beginPath();c.rect(x,y,950-x,87);c.clip();
      for(let i=75;i<950;i+=27)stroke('#d68425',8,i,y+87,i+45,y);
      c.restore();rect(130,y,h*820,87,0,teal);
      label('▲ Hill',130+410*h,y+44,38,white,820*h-12);
      label('Quay',(950+x)/2,y+44,38,ink,820*(1-h)-10);
      stroke(ink,10,x,y-15,x,y+102);oval(x,y-16,13,13,ink);
    }
    if(n<=8){
      if(n<=2){
        note('WESTMERE LIBRARY','Hill ↑   Quay ↑','Two branch rates','Total rate  ?');
        title('Help Ada write the notice');
        pair('▲ HILL','Rate ↑','QUAY','Rate ↑');
        foot('Whole service   •   ?');
      }else if(n<=4){
        note('REGISTER R','One ticket','One planned event','Count workshops');
        title('Westmere plans   •   2026');
        if(n===3)pair('APRIL','▲ Hill / Quay','MAY','▲ Hill / Quay');
        else{
          for(let j=0;j<5;j++){
            const x=300+j*120,y=991+112*glide;
            rect(x-32,y-62,64,78,13,teal);rect(x-43,y+8,86,17,5,navy);
            stroke(navy,8,x-25,y+20,x-25,y+42);
            stroke(navy,8,x+25,y+20,x+25,y+42);
          }
          ticket(540,1259-92*glide,'ONE WORKSHOP ID','1 plan',495);
        }
        foot(n===3?'Two monthly registers':'Audience size is separate');
      }else{
        const remove=n===8?ease(u/.95)*(1-ease((u-2.8)/.95)):0;
        const held=n===5&&u<1.6?0:1, planned=n===5?held:n===6&&u<1.6||remove>.5?1:2;
        note('PRACTICE ONLY',n===5?'Held':n===6?'Cancelled':'Held ÷ planned',
          n===5?'Ran as scheduled':n===6?'Still in the plan':'What share ran?',n===8&&u>4?'One half':'Count each ID once');
        title('Practice   •   ticket counter');
        ticket(315,1000+(n===5?143*ease(u/1.6):143),'P1','HELD',350);
        if(n>=6)ticket(766,1000+(n===6?143*ease(u/1.6):143)-143*remove,'P2','CANCELLED',350,peach);
        label('Held  '+held+'      /      Planned  '+planned,540,1304,52);
        foot(n===8?(planned===1?'1 / 1   •   missing a plan':u>4?'1 / 2   =   50%':'Restore the cancellation'):n===7?'1 / 2   =   ?':'Track both counters');
      }
    }else if(n<=17){
      const audit=n>=11&&n<=16;
      note(audit?'AUDIT B':n===17?'CORRECTION C':'EXPORT A',audit?'4 June 2026':n===17?'5 June 2026':'2 June 2026',
        audit?'Check against R':n===17?'Keep A and B':'May rows',n===15?'Your turn':n===17?'One row per ID':'Check the keys');
      title(n<11?'May   •   provisional':n<13?'Register R   •   one workshop':n<17?'Quay   •   excess copies':'May   •   corrected');
      if(n<11){
        pair('HELD','90','MAY ROWS','126');
        if(n===9)ticket(540+130*glide,1280,'QUAY','Q41',250,white);
        foot('90 / 126   •   check first');
      }else if(n<=12){
        const f=n===11?glide:1-glide;
        ticket(322+218*f,1050,'QUAY   •   MAY','Q41   HELD',393);
        ticket(758-218*f,1221-152*f,'QUAY   •   MAY','Q41   HELD',393,peach);
        foot(n===11?'Same ID · date · branch · status':'Keep one   •   file one copy');
      }else if(n<17){
        for(let i=0;i<6;i++){
          const x=254+i%3*286,y=1007+155*Math.floor(i/3);
          ticket(x,y+(n===13?(1-enter)*55:0),'Q'+(41+i),i<4?'HELD':'CANCELLED',250,i<4?blue:peach);
          if(n===15&&Math.floor(u)===i)stroke(coral,9,x-75,y+57,x+75,y+57);
          if(n===16)stroke(coral,7,x-83,y+49,x-83+166*ease(u-.36*i),y+49-98*ease(u-.36*i));
        }
        label(n===16?'Held   90 − 4      •      Planned   126 − 6':'Held   90 − ?      •      Planned   126 − ?',540,1307,44);
        foot(n===13?'One excess copy per ID':n===16?'Subtract from both counters':'Which counts change?');
      }else{
        pair('HELD','90 − 4 = 86','PLANNED','126 − 6 = 120');
        foot('86 / 120   •   corrected');
      }
    }else if(n<=25){
      const hill=n<=21, guess=n>=24;
      note(guess?'PREDICT':hill?'▲ HILL':'QUAY',guess?'All workshops':hill?'Hill':'Quay',
        guess?'Which way?':'Held ÷ planned',guess?'Total rate  ?':n===21?'+5 points':n===23?'+10 points':'Correction C');
      title(guess?'Predict the pooled rate':'Workshop delivery   •   '+(hill?'Hill':'Quay'));
      if(guess){
        pair('HILL','90% → 95%','QUAY','50% → 60%');
        label('↑              =              ↓',540,1287,72);
        oval(295+245*Math.floor(u/2),1345,13,9,coral);
        foot('Up, unchanged or down?');
      }else if(n===18){
        pair('HILL   •   APRIL','80 plans','HILL   •   MAY','40 plans');
        foot('Compare within each branch');
      }else{
        ruler(1000,hill?90:50,hill?'April   •   72/80   =   90%':'April   •   10/20   =   50%');
        if(n!==19&&n!==22)ruler(1213,hill?95:60,hill?'May   •   38/40   =   95%':'May   •   48/80   =   60%',coral);
        foot(n===21?'Held ↓ 72 to 38    •    Rate ↑':n===23?'Rate ↑ 10 percentage points':'Read the denominator');
      }
    }else if(n<=31){
      note('WHOLE SERVICE',n<28?'April':n===31?'Simpson’s':'May',n===31?'paradox':'Combine the counts',
        n<29?'Held ÷ planned':n===29?'Rate fell ↓':n===30?'Held ↑ 4':'Both branches ↑');
      title(n<=28?'Pool workshops across branches':'Observed workshop rates');
      if(n<=28){
        pair('HELD',n===28?'38 + 48':'72 + 10 = 82','PLANNED',n===26?'?':n===27?'80 + 20 = 100':'40 + 80');
        foot(n===26?'Start with the numerator':n===27?'April   82 / 100   =   82%':'May   •   combine both pairs');
      }else{
        ruler(1000,82,'April   •   82/100   =   82%');
        ruler(1213,215/3,'May   •   86/120   ≈   71.7%',coral);
        if(n===30){
          const a=130+8.2*82,b=130+8.2*215/3;
          stroke(ink,6,a,1053,mix(a,b,glide),1053+61*glide);
          oval(mix(a,b,glide),1053+61*glide,9,9,ink);
        }
        if(n===29)rect(80,1133,920*(1-enter),206,10,navy);
        if(n===31){
          rect(215,1316,650,47,19,blue);
          label('Hill +5 points    •    Quay +10 points',540,1340,33);
        }
        if(n===30)for(let k=0;k<4;k++)rect(168+52*k,1331-9*ease(u-k*.4),38,26,4,gold);
        foot(n===29?'More held   •   lower rate':n===30?'≈ −10.3 percentage points':'Hill ↑    Quay ↑    Total ↓',coral);
      }
    }else if(n<=39){
      note(n<=34?'TEST A SHORTCUT':'PLAN SHARES',n<=34?'Equal weights?':n<=36?'May plans':n===37?'April':'May',
        n<=34?'One vote each':n===36?'Use planned counts':n===37?'Quay 20 / 100':'Quay 80 / 120',
        n<=34?'Hypothetical':n<=36?'40 + 80':n===37?'One fifth':'Two thirds');
      title(n<=34?'Equal branch weight':n<=36?'Group by plans':'Share of planned workshops');
      if(n<=34){
        pair('HILL   •   ½','95%','QUAY   •   ½','60%');
        local(540,1222,(n===32?.08:0)*wave,()=>{
          stroke(ink,14,-398,0,398,0);oval(0,0,21,21,gold);
        });
        if(n===34)ticket(758+80*glide,1293,'EXTRA PLANS','40',280,white);
        foot(n===32?'(95% + 60%) ÷ 2   =   ?':n===33?'Equal mix   •   77.5%':'Were plans split equally?');
      }else if(n<=36){
        for(let i=0;i<3;i++)ticket(249+291*i,1110+(1-ease(u-i*.5))*81,i?'QUAY':'▲ HILL','40 plans',260,i?peach:blue);
        foot(n===35?'Quay has twice the weight':'Use plans, including cancellations');
      }else{
        strip(h,1022);
        label('Hill '+(100*h).toFixed(1)+'%       Quay '+(100*(1-h)).toFixed(1)+'%',540,1227,48);
        foot(n===39?'May rates   •   Hill 95%, Quay 60%':'Which branch carries more weight?');
      }
    }else if(n<=46){
      note('WHAT IF?',n===40?'April mix':'100 plans',n<=41?'Fix the weights':'Use May rates',
        n===43?'Your turn':n===46?'+6 points':'80 Hill · 20 Quay');
      title('April weights × May rates');
      if(n===40){
        strip(h,1042);label('Lock at 80% Hill',540,1235,51);
      }else{
        const countH=n<44?0:n===44?Math.round(76*glide):76;
        const countQ=n<45?0:n===45?Math.round(12*glide):12;
        for(let i=0;i<100;i++){
          const x=104+Math.floor(i/10)*40,y=938+i%10*40;
          const filled=i<80?i<countH:i-80<countQ;
          rect(x,y,34,34,5,i<80?blue:peach);
          if(filled)oval(x+17,y+17,12,12,i<80?teal:coral);
          else if((i<80&&countH===76)||(i>=80&&countQ===12))oval(x+17,y+17,5,5,white);
        }
        label(n===41?'▲ Hill   80 plans':'▲ Hill   95% × 80',757,983,42,ink,423);
        label(n===41?'':n<44?'?':countH,757,1070,67,teal);
        label(n===41?'Quay   20 plans':'Quay   60% × 20',757,1193,42,ink,423);
        label(n===41?'':n<45?'?':countQ,757,1278,67,coral);
      }
      foot(n===46?'76 + 12 = 88   •   88%':n<42?'Keep April’s plan shares':'How many in this hundred?');
    }else if(n<=50){
      const p=60+35*h;
      note('MAY RATES FIXED','95%   /   60%','Hill     /     Quay',n===47?'Start at 88%':n===48?'Watch the rate':n===49?'≈ −16.3 points':'Net ≈ −10.3 points');
      title('Change only the share of plans');
      strip(h,946);
      label('Hill '+(h*100).toFixed(1)+'%       Quay '+((1-h)*100).toFixed(1)+'%',540,1098,40);
      ruler(1217,p,'Pooled rate   ≈   '+p.toFixed(1)+'%',coral);
      stroke(ink,8,130+8.2*p,1200,130+8.2*p,1267);
      if(n===49)stroke(ink,5,130+8.2*p,1267,130+8.2*p,1282,130+8.2*88,1282,130+8.2*88,1267);
      foot(n===47?'What if?   •   April mix':n===48?'Quay share ↑    Rate ↓':n===49?'88% → about 71.7%':'82%  →  88%  →  ≈71.7%');
    }else if(n<=56){
      note('SECOND ROUTE','May mix',n===55?'Switch to May rates':n===56?'Both routes agree':'Use April rates',n===52?'Your turn':n===55?'≈ +8.3 points':'One Hill · two Quay');
      title(n===56?'Same endpoints, different steps':'Change weights first');
      if(n<54){
        for(let i=0;i<3;i++)ticket(249+291*i,1110+35*(1-ease(u-i*.5)),i?'QUAY':'HILL',i?'50%':'90%',260,i?peach:blue);
        label('(90 + 50 + 50) ÷ 3',540,1275,48);
        foot('Rate at May weights   •   ?');
      }else if(n<56){
        ruler(1000,190/3,'April rates   •   ≈63.3%');
        if(n===55)ruler(1213,215/3,'May rates   •   ≈71.7%',coral);
        foot(n===54?'190 ÷ 3   •   hypothetical':'Gain ≈ 8.3 percentage points');
      }else{
        label('April weights   •   +6 points',540,976,44,teal);
        label('82%  →  88%  →  ≈71.7%',540,1062,54);
        label('May weights   •   ≈ +8.3 points',540,1190,44,teal);
        label('82%  →  ≈63.3%  →  ≈71.7%',540,1276,54);
        for(const y of [1112,1326])stroke(teal,8,194,y,194+692*glide,y);
        foot('Name the fixed weights');
      }
    }else{
      note(n<59?'CHECK THE LIMITS':n===59?'WESTMERE NOTICE':'GUIDED PRACTICE',
        n<59?'Evidence?':n===59?'More held':'Your turn',
        n<59?'Register R':n===59?'Lower share':'Equal weights',
        n<59?'Counts of events':n===59?'Correction C':'PO205-M2-L3');
      title(n<59?'What can the register tell us?':n===59?'Workshops   •   April and May 2026':'What does an equal mix tell us?');
      if(n<59)pair('WHY CHANGE?',n===57?'?':'Ask for records','ATTENDANCE?',n===57?'?':'Ask for counts');
      else if(n===59)pair('APRIL','82 / 100','MAY','86 / 120');
      else strip(.5,1063);
      foot(n===57?'Check the unit first':n===58?'Both need separate evidence':n===59?'Correction C   •   5 June 2026':'Try 50% Hill, then 80% Hill');
    }
    c.restore();

    // The analysis desk has a short hand control above the long share strip.
    const lever=[37,38,39,40,47,48,49].includes(n);
    const keyX=lever?348+304*h:0;
    if(lever){
      stroke(gold,12,348,747,652,747);
      stroke(ink,6,keyX,747,keyX,697);oval(keyX,697,22,22,gold);
    }
    const focus=n===15?Math.floor(u)%3:n===25?Math.floor(u/2):1;
    const px=lever?keyX-20:hold?332+focus*31:350+46*enter+8*wave;
    const py=lever?733:hold?679+9*wave:671-101*Math.sin(Math.PI*glide)+9*wave;
    ada(222+18*(lever?h:wave*.25),389,lever?2*h-1:hold?focus-1:.8,px,py);
    if([4,5,6,9,12,16,18,26,28,30,35,58,59].includes(n)){
      local(px-10,Math.max(506,py-65),.1*wave,()=>{
        rect(-63,-40,126,80,10,n===6?peach:white);
        label(({4:'ID',5:'HELD',6:'CANCEL',9:'Q41',12:'Q41',16:'−6',18:'HILL',26:'72',28:'38',30:'+4',35:'40',58:'?',59:'C'})[n],0,0,33,ink,111);
      });
    }
    local(roll,0,0,()=>{
      rect(43,798,994,97,0,navy);
      label(benchTitle,540,843,50,white,920);
    });
    rect(0,0,1080,180,0,ink);
    label('POLITICS   /   PO205-M2-L1',686,56,35,gold,630);
    label(heading,686,121,54,white,650);
    rect(0,180,1080,7,0,teal);
    rect(0,180,1080*t/360,7,0,gold);
    brand(46,37,278);
    rect(0,1536,1080,44,0,ink);
    label('Hephzibah Behulah University     •     Westmere is fictional',540,1556,31,white,1000);
    c.restore();
  }
  window.RatesFilm=Object.freeze({
    duration:360,
    drawFrame(ctx,seconds,logo){paint(ctx,seconds,logo,false)},
    drawCover(ctx,logo){paint(ctx,173,logo,true)}
  });
})();
