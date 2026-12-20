// EE102-M1-L2 · Original artwork for a virtual exhibition. Absolute frame time in seconds.
(() => {
  'use strict';
  const duration=160;
  function paint(c,t,logo,wide=false,poster=false){
    const W=wide?1280:1080,H=wide?720:1920;
    const dark='#112b38',sea='#14566a',pale='#fff4db',jade='#65ecd1',amber='#ffbf4a',
      rust='#b34031',ink='#09202a',blush='#ff926a',white='#ffffff',violet='#493f7f';
    const beat=Math.min(31,Math.floor(t/5)),tick=t-beat*5;
    const smooth=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)};
    const span=(a,b)=>smooth((t-a)/(b-a));
    const wave=(a,b)=>Math.sin(Math.PI*span(a,b));
    function layer(x,y,r,fn,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);fn();c.restore()}
    function end(fill,edge,w){
      if(fill){c.fillStyle=fill;c.fill()}
      if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
    }
    function box(x,y,w,h,r,fill,edge,b=5){c.beginPath();c.roundRect(x,y,w,h,r);end(fill,edge,b)}
    function circle(x,y,r,fill,edge,w=5){c.beginPath();c.arc(x,y,r,0,Math.PI*2);end(fill,edge,w)}
    function line(p,color,width,fill){
      c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      if(fill)c.closePath();end(fill,color,width);
    }
    function text(v,x,y,px,col=dark,max=865,weight=750){
      const size=n=>c.font=weight+' '+n+'px "Segoe UI", Arial, sans-serif';
      size(px);if(c.measureText(v).width>max)size(Math.floor(px*max/c.measureText(v).width));
      c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(v,x,y);
    }
    function brand(){
      const w=logo.naturalWidth||logo.width,h=logo.naturalHeight||logo.height,s=Math.min(262/w,112/h);
      box(41,40,278,112,16,ink,sea,3);c.drawImage(logo,180-w*s/2,96-h*s/2,w*s,h*s);
      text('Hephzibah Behulah University',wide?756:672,67,42,pale,wide?820:636);
      text('ELEKTRONIKER    /    EE102-M1-L2',wide?756:672,124,31,jade,630);
    }
    function room(){
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,'#123645');g.addColorStop(.55,'#1c6266');g.addColorStop(1,'#0a1a2e');
      c.fillStyle=g;c.fillRect(0,0,W,H);
      c.save();c.beginPath();c.rect(0,180,W,wide?540:1380);c.clip();
      for(let x=-110;x<W;x+=320){
        box(x,375,284,1010,140,'#265e64','#46817e',6);
        box(x+19,394,246,981,123,'#184650','#276d71',4);
        line([[x+142,398],[x+142,1300]],'#357276',4);
        for(let y=553;y<1370;y+=176)line([[x+20,y],[x+264,y]],'#357276',5);
      }
      for(let i=0;i<34;i++){
        const x=(i*167+Math.sin(.6*t+i)*16+W)%W,y=(i*277+32*t)%1300+202;
        circle(x,y,3+i%3,'#ffecb739');
      }
      box(0,1400,W,170,0,ink);
      for(let i=0;i<8;i++)line([[i*154,1400],[i*204-180,1560]],sea,4);
      c.restore();
    }
    function mark(tag,x,y,s=1,active=false){
      layer(x,y,0,()=>{
        if(active)circle(0,0,82+5*Math.sin(t*5),amber,dark,5);
        if(tag==='A1')line([[0,-57],[-62,45],[62,45]],dark,8,jade);
        else circle(0,0,51,tag==='?'?'#c2d5d9':pale,dark,7);
        text(tag,0,tag==='A1'?15:0,44,dark,82,850);
      },s);
    }
    function paw(x,y){
      circle(x,y,32,pale,ink,7);
      line([[x-12,y+9],[x-8,y+21]],'#bd825b',5);
      line([[x+4,y+8],[x+10,y+20]],'#bd825b',5);
    }
    // Tess carries the loupe and follows each paper tag with her eyes.
    function tess(x,y,scale,mood,lift,tilt){
      const surprised=mood==='!',happy=mood==='yes',thinking=mood==='?',blink=Math.cos(t*2.08)>.983;
      const bob=6*Math.sin(t*2.75);
      layer(x,y,tilt,()=>{
        c.beginPath();c.moveTo(-44,112);c.quadraticCurveTo(-153,192,-173,39+19*Math.sin(2*t));
        c.strokeStyle=ink;c.lineWidth=57;c.stroke();c.strokeStyle=amber;c.lineWidth=41;c.stroke();
        circle(-173,39+19*Math.sin(2*t),23,dark);
        for(let a of [-1,1]){
          line([[a*54,106],[a*65,183]],ink,46);
          box(a*62-38,160+5*Math.sin(4*t)*a,99,48,21,blush,ink,8);
        }
        box(-96,-12+bob,194,163,54,violet,ink,8);
        pathArm(-68,34,-128,82,-93,113);paw(-93,113);
        box(-36,46,99,69,12,pale,ink,5);text('TESS',14,80,30,ink,84);
        pathArm(82,28,149,67+lift*.36,202,lift);
        line([[202,lift],[249,lift-86]],ink,30);line([[202,lift],[249,lift-86]],amber,16);
        circle(265,lift-112,64,'#94f8ea44',ink,18);circle(265,lift-112,64,null,jade,9);
        line([[229,lift-119],[239,lift-140],[254,lift-147]],white,7);paw(202,lift);
        layer(0,-100+bob,.045*Math.sin(t*2)+(thinking?.07:surprised?-.07:0),()=>{
          for(let a of [-1,1]){
            line([[a*54,-71],[a*113,-153],[a*128,-6]],ink,8,amber);
            line([[a*71,-72],[a*107,-119],[a*111,-34]],ink,4,blush);
            line([[a*113,-153],[a*117,-173]],ink,9);
          }
          box(-137,-91,274,197,84,amber,ink,8);
          for(let a of [-1,1]){
            const u=56*a+8;
            line([[a*124,-22],[a*105,-12],[a*127,-6]],ink,7);
            line([[a*119,39],[a*152,32]],ink,6);line([[a*116,53],[a*151,61]],ink,6);
            circle(u,39,39,pale);box(u-21,31,42,12,6,blush);
            if(happy||blink)line([[u-21,8],[u,blink?8:-10],[u+18,7]],ink,9);
            else{
              circle(u,-5,surprised?35:30,white,ink,5);
              circle(u+11,-6+lift/14,surprised?12:17,ink);circle(u+14,-12+lift/14,5,white);
            }
            const by=surprised?-62:thinking&&a===-1?-59:-45;
            line([[u-17,by+a*6],[u+14,by-a*7]],ink,7);
          }
          line([[-10,27],[21,27],[5,40]],ink,4,ink);
          if(surprised)circle(4,67,15,ink);
          else if(thinking)line([[-11,61],[19,56]],ink,8);
          else line([[-17,56],[4,72],[28,55]],ink,7,blush);
          if(surprised||thinking)text(mood,-2,-149,76,pale,84);
        });
      },scale);
    }
    function pathArm(x,y,a,b,u,v){
      line([[x,y],[a,b],[u,v]],ink,47);line([[x,y],[a,b],[u,v]],amber,32);
    }
    function plan(){
      const third=t<40&&t>=10?'B1':t<8?'?':t<105?'B1':t<115?(t<110?'B1':'B2'):t<125?'B1':t<130?'B2':'B3';
      const second=t>=105&&t<110?'B2':'B1';
      box(62,302,928,522,38,ink);
      box(62,292,928,520,38,pale,ink,7);
      box(81,309,891,81,20,dark);
      text('GALLERY G     /     ISSUE R2',528,348,42,jade,802);
      text('PLAN',174,462,33,sea,145);text('LIST',174,697,33,sea,145);
      const tags=['A1',second,third];
      const focus=t<40?-1:t<50?Math.floor((t-40)/2.5)%3:t<55?1:t<65?-1:t<80?Math.floor((t-65)/5):t<100?-1:t<105?2:t<115?1:t<120?-1:2;
      for(let i=0;i<3;i++){
        const x=354+i*228;
        const here=focus===i||t>=50&&t<55&&i===2;
        box(x-101,405,202,180,16,here?'#ffe2a0':'#e0e5d7',dark,4);
        text(['LOBBY','WEST','EAST'][i],x,435,28,dark,165);
        if(t>=125&&t<130&&i>0)text('✓',x+74,436,30,sea);
        const jolt=wave(105,106)+wave(110,111)+wave(115,116)+wave(125,126)+wave(130,131);
        mark(tags[i],x,514-(i===0?0:15*jolt),.92,here&&i>0&&t>49&&t<55);
        mark(['A1','B1','B2'][i],x,696,.88,t>=65&&t<80&&here);
      }
      line([[96,609],[957,609]],'#92aaa6',3);
      if(t>=40&&t<50){
        const x=354+456*span(40,47);
        circle(x,502,78,'#ddfff71a',sea,9);line([[x-53,561],[x-85,593]],sea,14);
      }
      if(t>=50&&t<55||t>=100&&t<105||t>=145&&t<155){
        const z=span(t<55?50:t<105?100:145,t<55?52:t<105?102:147);
        c.save();c.setLineDash([12,10]);c.lineDashOffset=-t*35;
        line([[809,576],[809,577+54*z]],rust,9);c.restore();
        text('×',863,611,57,rust);
      }
      if(t<10){
        const h=1-span(6,9);
        if(h>0){c.save();c.globalAlpha=h;box(246,403,706,361,24,dark);text('3 marks',599,488,85,pale);text('3 records',599,653,85,jade);c.restore()}
      }
    }
    function instrument(){
      const pad=(s,y,sz=47,color=pale)=>text(s,705,y,sz,color,469);
      box(442,875,547,505,42,ink,'#378484',6);
      box(463,894,505,461,30,dark);
      for(const x of [477,952])for(const y of [911,1334])circle(x,y,6,amber);
      const prompt=beat===9||beat===19||beat===28;
      if(prompt){
        pad('YOUR CALL',965,38,jade);pad(beat===9?'Repeated tag?':beat===19?'Two edits?':'Which rows?',1095,57);
        for(let i=0;i<5;i++)circle(557+i*74,1245,19,i<5-tick?amber:sea);
      }else if(t<25){
        pad(t<10?'ARCHIVE CHECK':'DOCUMENT PAIR',956,34,jade);
        const d=110*(1-span(10,18));
        for(let i=0;i<2;i++){
          const y=1070+i*149;
          box(513+d*(1-i),y-58,384-d*(1-i),116,18,i?jade:pale);
          text(t<10?(i?'List   3':'Plan   3'):(i?'List    G / R2':'Plan   G / R2'),705+d*(1-i)/2,y,47,dark,350-d*(1-i));
        }
      }else if(t<40){
        pad('LOCAL LEGEND',956,40,jade);
        mark('A1',563,1077,.8);text('Display',772,1078,51,pale,251);
        mark('B1',563,1237,.8);text('Sensor',772,1238,51,pale,251);
      }else if(t<60){
        pad('FOLLOW THE TAG',954,38,jade);
        pad(t<50?'West     East':'B1     B1',1075,59);
        pad(t<50?'One each?':'B2 missing',1234,53,amber);
      }else if(t<100||t>=145){
        const transfer=t>=145;
        const rows=transfer?[['B1','1 − 1','0'],['B2','0 − 1','−1'],['B3','1 − 0','+1']]:[['A1','1 − 1','0'],['B1','2 − 1','+1'],['B2','0 − 1','−1']];
        pad('PLAN  −  LIST',946,38,jade);
        rows.forEach(([name,eq,d],i)=>{
          const y=1041+108*i,u=transfer?span(145+i*.65,145.6+i*.65):span(65+5*i,66+5*i);
          const highlight=u>0&&i!==0;
          box(500,y-42,419,84,17,highlight?amber:pale);
          text(name,553,y,42,dark,85);
          text(eq,699,y,44,dark,151);
          text(u>.4?d:'?',847,y,44,dark,99);
          if(u>0&&u<1)circle(805+50*u,y+34,8,rust);
        });
      }else if(t<120){
        pad(t<105?'EDIT HYPOTHESIS':'TWO POSSIBILITIES',955,37,jade);
        const shift=span(104,106)-span(109,111);
        mark('B1',578+260*shift,1100,.91);
        mark('B2',838-260*shift,1100+70*Math.sin(shift*Math.PI),.91);
        pad(t<105?'One change?':t<115?'Both counts fit':'Location unknown',1255,46,amber);
      }else if(t<130){
        pad('NEW EVIDENCE',955,37,jade);
        box(516,1010,380,261,19,pale);
        text('Zone register',704,1059,38,sea,341);
        text('West    B1',704,1134,47,dark);text('East    B2',704,1210,47,rust);
        line([[574,1244],[574+264*span(121,125),1244]],rust,6);
      }else{
        pad('TRANSFER CASE',954,38,jade);
        pad('East',1073,52);mark('B3',705,1234,.95,true);
      }
    }
    c.save();c.lineJoin='round';c.lineCap='round';room();
    if(wide){
      tess(252,467,1,'!',-9,-.04);
      text('Three marks.',825,280,89,pale,733);
      text('One missing?',825,401,89,amber,733);
      ['A1','B1','B1'].forEach((a,i)=>mark(a,602+228*i,563,1.14));
    }else{
      const head=t<10?'Three marks. One missing?':t<25?'Same issue?':t<40?'Shape or identity?':t<60?'Follow each name':t<80?'Count the differences':t<90?'Why zero can mislead':t<105?'How many edits?':t<120?'Which room?':t<130?'Verify the location':t<145?'Try a new tag':'Check both directions';
      text(head,525,226,66,pale,908);
      plan();instrument();
      const shock=[0,1,10,14,15,16,22,29].includes(beat);
      const joy=[4,5,13,20,25,31].includes(beat);
      const reach=t>=65&&t<80?-83+118*span(69,70)+104*span(74,75):t>=120&&t<130?17+69*span(123,125):-60+95*Math.sin(1.6*t);
      const stride=17*Math.sin(t*1.35);
      tess(226+stride,1170+7*Math.sin(t*3),.92,shock?'!':joy?'yes':'?',reach,.05*Math.cos(t*2)-.08*(wave(49,52)+wave(78,82)));
      const banner=[
        'Three marks. Three records.','Check identities before totals.',
        'One mark per listed object','Match gallery and revision.',
        'G = G     •     R2 = R2','Our classroom symbols only',
        'Shape = kind     •     Tag = identity','A1    /    B1    /    B2',
        'Scan from west to east.','Which tag occurs twice?',
        'B1 repeated     •     B2 missing','Compare each distinct name.',
        'Difference = plan count − list count','A1 agrees.',
        'B1 has one extra mark.','B2 is missing a mark.',
        '0 + 1 − 1 = 0','Count nonzero rows instead.',
        'Two unequal counts','How many edits could explain it?',
        'One label can affect two counts.','Do the counts identify the room?',
        'Both plans match the list.','Leave the issue open.',
        'Illustrative register only','Verify the tag and its room.',
        'East now reads B3.','Include every distinct name.',
        'Which names disagree?','B2 absent     •     B3 extra',
        'Check the plan and the list.','Next    /    EE102-M1-L3'
      ];
      box(65,1432,918,111,27,pale);text(banner[beat],524,1485,45,dark,862);
      box(65,1566,918,9,4,sea);box(65,1566,Math.max(1,918*t/duration),9,4,jade);
      if(poster)text('Three marks. One missing?',523,1704,65,amber,923);
    }
    brand();c.restore();
  }
  window.GalleryFilm=Object.freeze({
    duration,
    drawFrame(ctx,seconds,logo){paint(ctx,Math.min(duration,Math.max(0,seconds)),logo)},
    drawCover(ctx,logo){paint(ctx,0,logo,true)},
    drawPoster(ctx,logo){paint(ctx,43,logo,false,true)}
  });
})();
