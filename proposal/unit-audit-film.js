// EE101-M1-L2 · Original animation for Kit's records office.
// Frame time is absolute. The host supplies the decoded official logo, voice and captions.
(() => {
  'use strict';
  const duration = 201;
  const ink='#0b1c34', midnight='#112947', paper='#fff4d9', teal='#64efda',
    gold='#ffcd68', copper='#ff8769', blue='#284c72', white='#f7fbff';
  const tau=Math.PI*2;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
  const mix=(a,b,u)=>a+(b-a)*u;
  function paint(c,t,logo,cover){
    const W=cover?1280:1080,H=cover?720:1920;
    const phase=(start,end)=>ease((t-start)/(end-start));
    const bump=(start,end)=>Math.sin(Math.PI*phase(start,end));
    function group(x,y,angle,fn,scale=1){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);fn();c.restore();
    }
    function finish(fill,stroke,w){
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
    }
    function box(x,y,w,h,r,fill,stroke,width=4){
      c.beginPath();c.roundRect(x,y,w,h,r);finish(fill,stroke,width);
    }
    function dot(x,y,r,fill,stroke,w=4){
      c.beginPath();c.arc(x,y,r,0,tau);finish(fill,stroke,w);
    }
    function path(points,stroke,w,fill){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      if(fill)c.closePath();finish(fill,stroke,w);
    }
    function label(s,x,y,size,color=white,width=860,weight=750){
      c.font=weight+' '+size+'px "Segoe UI", Arial, sans-serif';
      if(c.measureText(s).width>width)c.font=weight+' '+Math.floor(size*width/c.measureText(s).width)+'px "Segoe UI", Arial, sans-serif';
      c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y);
    }
    function gear(x,y,r,a){
      group(x,y,a,()=>{
        for(let i=0;i<10;i++){
          c.rotate(tau/10);box(-.13*r,-1.12*r,.26*r,.35*r,3,blue);
        }
        dot(0,0,r,blue,ink,4);dot(0,0,r*.78,midnight);
        for(let i=0;i<5;i++){c.rotate(tau/5);path([[0,0],[0,r*.8]],blue,r*.17)}
        dot(0,0,r*.29,gold,ink,4);dot(-r*.06,-r*.06,r*.09,paper);
      });
    }
    function brand(){
      const w=logo.naturalWidth||logo.width,h=logo.naturalHeight||logo.height;
      const s=Math.min(264/w,116/h);
      box(37,48,282,112,16,ink,blue,3);
      c.drawImage(logo,178-w*s/2,104-h*s/2,w*s,h*s);
      label('Hephzibah Behulah University',cover?740:667,74,42,white,cover?778:642);
      label('EE101-M1-L2     /     ELEKTRONIKER',cover?740:667,134,31,teal,624);
    }
    function backdrop(){
      const sky=c.createLinearGradient(0,0,0,H);
      sky.addColorStop(0,'#132f52');sky.addColorStop(.52,'#0e203c');sky.addColorStop(1,'#071323');
      c.fillStyle=sky;c.fillRect(0,0,W,H);
      c.save();c.beginPath();c.rect(0,0,W,cover?720:1560);c.clip();
      for(let x=15;x<W;x+=46)for(let y=210;y<1560;y+=46)dot(x,y,2,'#294462');
      gear(5,cover?430:990,154,t*.12);gear(W-22,cover?680:1260,164,-t*.14);
      gear(232,cover?670:1435,109,t*.21);
      c.restore();
    }
    function glove(x,y,a){
      group(x,y,a,()=>{
        box(-23,-19,44,40,12,teal,ink,6);
        box(-2,-30,45,57,20,paper,ink,6);dot(10,-22,13,paper,ink,5);
        path([[17,4],[32,4]],'#b98e64',3);
      });
    }
    function arm(A,B,C){
      path([A,B,C],ink,34);path([A,B,C],gold,20);
      dot(...B,17,blue,ink,5);dot(...B,6,teal);
    }
    // Kit is a folded paper courier. Its gaze, wrist and pouch are linked to the active station.
    function kit(x,y,size,feeling,reach,handY,lean){
      const happy=feeling==='joy',shock=feeling==='shock',unsure=feeling==='think';
      const bob=6*Math.sin(t*3.1),blink=(!cover&&Math.cos(t*2.52)>.985);
      group(x,y,lean,()=>{
        for(let side of [-1,1]){
          const foot=side*63,dy=side*4*Math.sin(t*4);
          path([[side*47,124],[foot,177+dy],[foot+side*9,205]],ink,31);
          path([[side*47,124],[foot,177+dy],[foot+side*9,205]],blue,16);
          box(foot-37,187+dy,94,42,20,copper,ink,7);
          path([[foot-22,220+dy],[foot+42,220+dy]],paper,5);
        }
        arm([-63,42],[-142,105],[-119,152+bob]);glove(-119,152+bob,1.3);
        arm([72,49],[143,94+handY*.25],[reach,handY]);
        box(-93,-16+bob,186,171,40,teal,ink,8);
        path([[-76,4+bob],[70,134+bob]],ink,24);
        path([[-76,4+bob],[70,134+bob]],'#d87941',13);
        box(-12,72+bob,114,86,16,'#af4b3b',ink,6);
        group(-10,76+bob,-.13-.35*bump(126,132)-.35*bump(192,197),()=>{
          path([[0,0],[108,0],[102,32],[56,49],[1,30]],ink,5,copper);
          dot(56,31,9,gold,ink,4);
        });
        group(0,-95+bob,.032*Math.sin(2*t)+(shock?-.09:unsure?.09:0),()=>{
          path([[-112,55],[-173,72],[-152,98],[-185,119],[-69,110]],ink,7,copper);
          box(-111,76,216,42,21,copper,ink,7);
          path([[-125,-92],[73,-92],[133,-34],[133,62],[96,91],[-104,91],[-132,63],[-132,-75]],ink,8,paper);
          path([[73,-91],[74,-35],[132,-34]],ink,6,'#edb75d');
          path([[-123,-76],[-106,-56],[-70,-56]],'#efbd8b',5);
          for(let side of [-1,1]){
            const u=side*55+6;
            if(blink||happy)path([[u-19,9],[u,blink?9:-6],[u+18,9]],ink,10);
            else{
              dot(u,6,shock?32:25,white,ink,5);
              dot(u+9,4+(handY<0?-5:4),shock?13:15,ink);
              dot(u+14,handY<0?-5:3,5,white);
            }
            const by=shock?-48:unsure&&side===-1?-45:-29;
            path([[u-18,by+side*4],[u+14,by-side*4]],ink,8);
            box(u-20,34,34,12,6,'#ffa58b');
          }
          if(shock)dot(8,52,15,ink);
          else if(unsure)path([[-9,56],[17,51]],ink,7);
          else path([[-18,48],[4,64],[32,46]],ink,7,happy?copper:undefined);
        });
        glove(reach,handY,-.25);
        if(!cover&&(shock||unsure))label(shock?'!':'?',-128,-218+bob,78,gold,78);
        if(happy)for(const d of [-1,1])group(d*141,-164+bob,.25,()=>{
          path([[0,-25],[6,-5],[21,0],[5,6],[0,25],[-6,5],[-21,0],[-5,-6]],null,0,gold);
        });
      },size);
    }
    function stamp(x,y,name,color,angle,s=1){
      group(x,y,angle,()=>{
        box(-31,-69,62,70,20,color,ink,6);box(-61,-93,122,50,24,color,ink,6);
        box(-88,-12,176,90,16,paper,ink,7);box(-85,73,170,15,6,color,ink,4);
        label(name,0,29,60,ink,145);
      },s);
    }
    function ticket(x,y,w,h,title,small='',shade=paper,angle=0){
      group(x,y,angle,()=>{
        box(-w/2,-h/2+8,w,h,16,ink);box(-w/2,-h/2,w,h,16,shade,ink,5);
        for(let sign of [-1,1])dot(sign*w/2,0,10,ink);
        label(title,0,small?-.12*h:0,small?56:60,ink,w-42);
        if(small)label(small,0,h*.25,33,midnight,w-42);
      });
    }
    function belt(x,y,w){
      box(x,y,w,56,28,ink,blue,4);
      for(let i=25;i<w-10;i+=48){
        group(x+i,y+28,t*2,()=>{dot(0,0,16,blue);path([[-9,0],[9,0]],teal,4)});
      }
    }
    function loop(v,r,current,name){
      box(62,323,916,486,40,midnight,'#406387',4);
      label('VIRTUAL LOOP    /    '+name,520,371,32,teal,805);
      const left=249,right=778;
      path([[left,492],[left,434],[right,434],[right,461]],teal,9);
      path([[right,580],[right,617],[left,617],[left,532]],teal,9);
      path([[left-50,492],[left+50,492]],paper,10);
      path([[left-25,532],[left+25,532]],paper,10);
      label('+',left-80,481,40,gold);label('−',left-80,537,40,gold);
      label(v+' V',397,514,59,white,179);
      box(right-27,461,54,119,4,gold,ink,5);
      label(r+' kΩ',622,514,55,white,206);
      for(let i=0;i<3;i++){
        const d=(i/3+t*.19)%1;
        for(let side of [1,-1]){
          const x=513+(d-.5)*422*side,y=side===1?434:617;
          path([[x-12*side,y-13],[x+10*side,y],[x-12*side,y+13]],ink,3,paper);
        }
      }
      if(t<70){
        box(131,669,780,92,25,ink,blue,3);
        label('CURRENT    /    UNIT UNKNOWN',520,715,39,paper,714);
        return;
      }
      const value=current===null?'?':t>=112&&t<114?'↓':Number(current.toFixed(2));
      label('I = '+value+' mA',756,720,47,gold,350);
      box(130,684,411,24,12,ink);
      if(current!==null)box(130,684,411*current/4.5,24,12,teal);
      for(let i=0;i<4;i++){
        path([[130+137*i,705],[130+137*i,719]],white,3);
        label(String(i*1.5),130+137*i,747,32,white,88);
      }
    }
    function sorter(){
      const X=690;
      let emotion='think',reach=175,hand=-68,lean=.05,foot='Predict before the reveal';
      function sign(txt){label(txt,X,941,35,teal,493)}
      function line(txt,y,color=white){label(txt,X,y,49,color,492)}
      function deliver(y=1226){
        const press=bump(y===1226?95:116,y===1226?98:119);
        path([[466,1104+press*56],[680,1104+press*56]],gold,14);
        stamp(X,1104+press*56,'mA',teal,-.04,.78);
      }
      box(401,890,574,535,42,'#27537a',ink,8);
      box(417,908,542,495,31,midnight,'#447096',4);
      belt(419,1335,542);
      for(let y of [931,1380])for(let x of [439,937])dot(x,y,7,gold,ink,3);
      function lever(x,y){
        path([[445,1199],[x,y]],ink,26);
        path([[445,1199],[x,y]],blue,16);
        dot(445,1199,19,ink);dot(445,1199,10,gold);
        dot(x,y,18,gold,ink,5);
      }
      if(t<11){
        const dive=bump(1,5),torn=phase(1,2.4);
        sign('INCOMING REPORT');
        gear(846,1127,83,t*1.6);
        group(642-64*torn,1145+70*dive,-.1*torn,()=>{
          path([[-109,-93],[78,-93],[60,-62],[80,-18],[61,25],[81,65],[68,93],[-109,93]],ink,6,paper);
          label('3',-14,0,124,ink);
        });
        group(786+94*torn,1145+137*torn,torn*.5,()=>{
          path([[-65,-93],[54,-93],[54,93],[-75,93],[-63,65],[-83,25],[-64,-18],[-84,-62]],ink,5,gold);
          label('?',-10,0,79,ink);
        });
        emotion=t<5?'shock':'think';reach=205+40*dive;hand=-65+65*dive;lean=.13*dive;
        foot='One number. Two possible units.';
      }else if(t<29){
        sign('CHOOSE A STAMP');
        const a=t<17?0:Math.sin((t-17)*2.1);
        stamp(562,1195-76*phase(16,18)+26*a,'A',copper,.08*a);
        stamp(818,1195-76*phase(17,19)-26*a,'mA',teal,-.08*a);
        line('3 A    or    3 mA?',1282);hand=-75+26*a;reach=212+16*a;
        foot=t<21?'The unit is part of the reading.':'Which one fits six volts?';
      }else if(t<56){
        sign(t<42?'HYPOTHESIS':'PREDICTED');
        const strike=bump(29,32),reject=phase(51.5,54.2);
        if(t<42){
          lever(467,1099+74*strike);
          path([[468,1099+74*strike],[549,1099+74*strike],[643,1063+74*strike]],gold,12);
          stamp(667,1063+74*strike,'A',copper,-.13+.13*strike,.83);
          ticket(690,1250,440,121,t<36?'3 A × 2 kΩ':t<39?'kilo = × 1,000':'2 kΩ = 2,000 Ω');
          reach=224;hand=-106+77*strike;
          foot='Check the claim with V = I × R';
        }else{
          line('3 A × 2,000 Ω',1024);
          const slide=phase(46,47.2);
          box(458,1114,461,99,15,ink);
          if(t<46)line('How many volts?',1165,gold);
          else{
            ticket(690,1164-38*(1-slide)+24*reject,440,113,'6,000 V','',copper,.09*reject);
            if(reject)path([[500,1130],[500+374*reject,1130+91*reject]],ink,8);
          }
          if(t>=49)line('REJECT   ≠   6 V',1292,copper);
          emotion=t>=46?'shock':'think';lean=-.11*bump(46,50);reach=225;hand=-20+85*reject;
          foot=t<46?'Use amperes and ohms.':'The claim predicts 1,000× too much.';
        }
      }else if(t<81){
        sign(t<67?'DIVISION':'UNIT DRUM');
        line(t<67?'6 V ÷ 2,000 Ω':'1 A = 1,000 mA',1020);
        const turn=phase(68.7,70.3)-phase(75.5,77.7);
        gear(508,1154,55,turn*5);gear(870,1154,55,-turn*5);
        ticket(690,1154,354,125,t<63?'? A':turn<.5?'0.003 A':'3 mA','',paper,.035*Math.sin(turn*tau));
        if(t>=67){
          for(let i=0;i<4;i++)dot(583+i*72,1287,7,blue);
          dot(583+turn*216,1287,13,gold);
        }else line('I = V ÷ R',1285,teal);
        hand=-53+55*Math.sin(turn*tau);reach=222;emotion=t>=70?'joy':'think';
        foot=t>=70?'0.003 A = 3 mA':'Divide first. Convert second.';
      }else if(t<99){
        sign('REVERSE CHECK');
        line('0.003 A × 2,000 Ω',1025);
        const slide=phase(85,92);
        path([[471,1070],[471+431*slide,1070]],gold,7);
        if(t<95)ticket(690,1200,420,163,t<92?'? V':'6 V',t<92?'Does it match?':'Source matches',t<92?paper:teal);
        else{deliver();ticket(690,1271,416,107,'A     3 mA','',teal)}
        emotion=t>=92?'joy':'think';hand=-90+72*bump(95,98);reach=206+20*slide;
        foot=t<92?'Recover the source voltage.':'Record A passes both checks.';
      }else if(t<127){
        sign(t<112?'RECORD B':t<123?'FIXED VOLTAGE':'SAME CURRENT');
        if(t<112){
          const hover=13*Math.sin(t*3);
          path([[463,1093+hover],[615,1093+hover]],gold,14);
          stamp(669,1093+hover,'3 mA',gold,-.05,.95);
          ticket(690,1260,447,120,'Use it again?');
          hand=-108+hover;reach=223;
        }else if(t<120){
          line(t<116?'6 V ÷ 4 kΩ':'6 V ÷ 4 kΩ = 1.5 mA',1004);
          if(t<116)ticket(690,1194,438,143,'R × 2     I ÷ 2');
          else{deliver(1205);ticket(690,1270,441,106,'B     1.5 mA','',teal)}
          emotion=t<116?'shock':'joy';hand=-107+80*bump(116,119);reach=222;
        }else{
          const units=t>=123;
          ticket(690,1078,427,121,units?'0.003 A':'2 kΩ    3 mA');
          ticket(690,1250,427,121,units?'3 mA':'4 kΩ    1.5 mA','',teal);
          hand=-125+145*phase(120,122)-145*phase(123,125);reach=235;
        }
        foot=t<112?'Predict before stamping.':t<123?'Double R at fixed V. Halve I.':'Changing units preserves the value.';
      }else if(t<155){
        sign(t<142?'DUPLICATE?':'RECORD C');
        const reveal=phase(127,131);
        if(t<142){
          ticket(690,1080,415,121,'A     3 mA');
          if(t<131)stamp(690,1247-18*reveal,'mA',gold,.07,.84);
          else ticket(690,1253,415,121,'C     3 mA','',gold,.055*Math.sin(t*2));
          hand=-122+161*reveal;reach=222;lean=.07*Math.sin(t*2);
        }else{
          line('9 V ÷ 3,000 Ω',1025);
          ticket(690,1145,434,125,t<148?'? A':'0.003 A','',paper,.13*(1-phase(142,144)));
          if(t>=148)line('C     3 mA',1284,gold);
          emotion=t>=148?'shock':'think';hand=-72+108*phase(148,151);
        }
        foot=t<142?'Do matching readings prove identity?':'Same current. Different circuits.';
      }else if(t<168){
        sign('POWER   /   P = VI');
        for(let i=0;i<2;i++){
          const y=1018+i*164,start=159+i*3,k=phase(start,start+1.1);
          line((i?'9':'6')+' V × 3 mA',y);
          box(465,y+43,442,72,12,ink);
          if(k)box(465,y+43,(i?432:288)*k,72,12,i?gold:teal);
          if(k>.78)label(i?'27 mW':'18 mW',i?681:609,y+79,43,ink);
        }
        lean=-.14*bump(162,166);emotion=t>=162?'shock':'think';hand=-105+158*phase(161,163);
        foot='Different energy transfer per second.';
      }else if(t<182){
        sign(t<175?'RESTORE THE TAGS':'R = V ÷ I');
        for(let i=0;i<2;i++){
          const v=i?9:6,r=i?3:2,y=1079+i*166;
          ticket(690+28*(1-phase(171+i,172+i)),y,429,139,
            (t<171+i?'?':v)+' V   /   3 mA',t<175+i*2?'R unknown':r+' kΩ',i?gold:paper);
        }
        hand=-129+161*phase(175,178);reach=225;emotion=t>=177?'joy':'think';
        foot='For nonzero current, V and I give R.';
      }else{
        sign(t<193?'YOUR TRIAL LOG':'ASSUMPTIONS');
        if(t<193){
          ticket(690,1071,447,127,'6 V   /   2 kΩ','Predict ___ mA');
          ticket(690,1247,447,127,'6 V   /   4 kΩ','Predict ___ mA');
          hand=-124+154*phase(185,188);reach=226;
        }else{
          const k=phase(193,196);
          path([[469,1172],[916,1172],[916,1315],[469,1315]],ink,6,blue);
          ticket(690,1075+69*k,380,157,'Fixed 6 V','Ideal source',gold,.09*(1-k));
          path([[468,1194],[692,1248],[919,1194],[919,1319],[468,1319]],ink,6,teal);
          label('MODEL ONLY',692,1280,33,ink);
          hand=-125+129*k;reach=225;emotion='joy';
        }
        foot=t<190?'Predict → compare → explain':t<197?'What assumption did you make?':'Simulation only   ·   EE101-M1-L3';
      }
      kit(218,1185,.996,emotion,reach,hand,lean);
      box(81,1460,876,94,28,ink,blue,4);
      label(foot,519,1505,42,paper,815);
    }
    c.save();
    c.lineCap='round';c.lineJoin='round';
    backdrop();
    if(cover){
      kit(265,439,1.14,'shock',175,9,-.08);
      label('3 A or 3 mA?',825,298,108,gold,768);
      stamp(661,519,'A',copper,-.13,1.32);
      stamp(1008,519,'mA',teal,.13,1.32);
    }else{
      const title=t<11?'3 what?':t<29?'Which unit fits?':t<56?'Test the claim':t<81?'Follow the units':
        t<99?'Multiply back':t<127?'What changed?':t<155?'Same circuit?':t<168?'Compare power':t<182?'Find the resistance':'Your virtual lab';
      label(title,519,248,78,paper,887);
      if(t<11){
        const tear=phase(.7,3.8);
        group(510,556,.04*Math.sin(t),()=>{
          path([[-283,-142],[54,-142],[29,-85],[62,-40],[34,0],[64,39],[26,100],[52,142],[-283,142]],ink,8,paper);
          label('3',-114,7,213,ink);
          group(163+103*tear,54*tear,.32*tear,()=>{
            path([[-108,-142],[123,-142],[123,142],[-110,142],[-136,100],[-98,39],[-128,0],[-100,-40],[-133,-85]],ink,8,gold);
            label('?',0,4,162,ink);
          });
        });
        label('KIT’S RECORDS OFFICE',518,779,38,teal);
      }else if(t<99)loop(6,2,t<70?null:3,'A');
      else if(t<123)loop(6,4,t<112?null:mix(3,1.5,phase(112,114)),'B');
      else if(t<127)loop(6,2,3,'A');
      else if(t<142)loop('?', '?',3,'C');
      else if(t<168)loop(9,3,t<148?null:3,'C');
      else if(t<182)loop(t<171?'?':6,t<175?'?':2,3,'A');
      else loop(6,t<186?2:4,null,'LAB');
      sorter();
    }
    brand();c.restore();
  }
  window.UnitAuditFilm={
    duration,
    drawFrame(ctx,seconds,logo){paint(ctx,Math.max(0,Math.min(seconds,duration)),logo,false)},
    drawCover(ctx,logo){paint(ctx,0,logo,true)}
  };
})();
