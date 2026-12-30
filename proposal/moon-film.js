// EE103-M2-L2 · Original artwork for a virtual moon theatre. Absolute frame time in seconds.
(() => {
  'use strict';
  const duration=160;
  function paint(c,t,logo,wide=false,poster=false){
    const W=wide?1280:1080,H=wide?720:1920;
    const dark='#211b43',sea='#5b458c',pale='#fff4db',jade='#65ecd1',amber='#ffbf4a',
      rust='#b34031',ink='#15152f',blush='#ff926a',white='#ffffff',violet='#493f7f';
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
      text('ELEKTRONIKER    /    EE103-M2-L2',wide?756:672,124,31,jade,630);
    }
    const main=(a,b,p)=>Number((a||b)&&!p),other=(a,b,p)=>Number(a||(b&&!p));
    const scans=[[0,0,0],[1,0,1],[1,0,0],[0,0,0]];
    function sky(){
      const g=c.createLinearGradient(0,0,0,H);
      g.addColorStop(0,'#1c1738');g.addColorStop(.51,'#392c6c');g.addColorStop(1,'#111329');
      c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let i=0;i<60;i++){
        const x=i*149%W,y=(i*173)%(wide?480:1260)+181;
        circle(x,y,2+(1+Math.sin(t*1.6+i))*1.6,'#ffeeb991');
      }
      for(let a of [-1,1])layer(a===-1?W:0,0,0,()=>{
        c.scale(a,1);
        for(let i=0;i<4;i++){
          c.beginPath();c.moveTo(0,165);c.lineTo(220-i*46,165);
          c.quadraticCurveTo(150-i*43+4*Math.sin(t),460,30-i*12,650);
          c.lineTo(39-i*12,wide?720:1460);c.lineTo(0,wide?720:1460);
          end(['#a43767','#832357','#6a204c','#451c46'][i]);
        }
      });
    }
    function moon(x,y,r,level){
      layer(x,y,0,()=>{
        if(level){
          const glow=c.createRadialGradient(0,0,r*.5,0,0,r*1.55);
          glow.addColorStop(0,'#ffb83c99');glow.addColorStop(1,'#ffbc4900');
          circle(0,0,r*1.55,glow);
        }
        circle(0,0,r,level?amber:sea,level?pale:'#7168a8',5);
        for(let k=0;k<3;k++)circle(r*[-.51,.21,-.57][k],r*[-.53,.61,-.18][k],r*[.16,.11,.08][k],level?'#ed9343':'#4a3977');
        for(let a of [-1,1]){
          if(level)circle(a*r*.27,-r*.04,r*.075,ink);
          else line([[a*r*.26-r*.08,0],[a*r*.26,r*.04],[a*r*.26+r*.08,0]],pale,5);
        }
        if(level)line([[-r*.19,r*.2],[0,r*.32],[r*.19,r*.2]],ink,6);
      });
    }
    // Pip, a paper owl, pivots a folding pointer between the two rule tracks.
    function pip(x,y,angle,mood,size=1){
      const blink=!wide&&Math.cos(2.24*t)>.987,shock=mood==='!',win=mood==='+';
      layer(x,y+7*Math.sin(t*2.7),.045*Math.sin(t*2),()=>{
        for(let sign of [-1,1])layer(sign*61,143,0,()=>{
          for(let i=-1;i<=1;i++)box(i*23-13,0,27,42,13,amber,ink,4)
        });
        box(-129,-88,258,245,101,'#348c9d',ink,8);
        box(-91,-19,181,160,79,pale,ink,6);
        for(let i=-1;i<=1;i++)line([[i*43-11,109],[i*43,118],[i*43+11,109]],'#d79a5a',6);
        layer(-117,2,.17*Math.cos(3*t),()=>{box(-34,-26,68,135,33,'#176585',ink,6);line([[-14,43],[0,67],[14,43]],jade,6)});
        layer(113,28,angle,()=>{
          line([[44,0],[264,0]],ink,22);line([[44,0],[264,0]],amber,11);
          circle(269,0,17,jade,ink,5);
          box(-33,-36,125,72,35,'#318fa3',ink,7);
          line([[54,-18],[69,0],[54,18]],jade,6);
        });
        layer(0,-95,shock?-.1:win?.08:0,()=>{
          for(let sign of [-1,1])line([[sign*28,-85],[sign*136,-133],[sign*127,-10]],ink,7,'#42b9c3');
          box(-143,-97,286,186,78,'#43aeb6',ink,8);
          for(let a of [-1,1]){
            const u=a*62;
            circle(u,-5,59,pale,ink,6);
            if(win||blink)line([[u-27,-2],[u,blink?-2:-21],[u+27,-2]],dark,9);
            else{circle(u+12,-10+12*Math.sin(angle),shock?28:23,dark);circle(u+20,-19+10*Math.sin(angle),8,white)}
            box(u-22,27,42,12,6,blush);
            line([[u-20,-69-7*a],[u+20,-69+7*a]],ink,7);
          }
          line([[-24,32],[0,12],[25,32],[0,shock?75:57]],ink,5,amber);
          if(shock)text('!',0,-141,74,amber);
        });
        box(-63,40,126,56,22,ink);text('PIP',0,67,37,white,117);
      },size);
    }
    function node(x,y,name,active){
      box(x-68,y-39,136,78,25,active?jade:pale,ink,6);
      text(name,x,y,40,dark,113);
    }
    function track(points,on){
      line(points,'#534779',15);
      if(on){c.save();c.setLineDash([17,16]);c.lineDashOffset=-t*72;line(points,amber,10);c.restore()}
    }
    function stage(){
      box(65,298,924,519,36,ink,'#786cab',6);
      if(t<15){
        text('PAUSE = 1',526,379,50,pale);
        const rise=span(.2,2.4);
        moon(526,575+50*(1-rise),128,rise>.45);
        text('Show = 1 ?',526,754,50,amber);
      }else if(t<40){
        const tags=['A','B','P'],names=['Timetable','Host','Pause'];
        text('ONE INPUT SNAPSHOT',526,363,43,jade);
        tags.forEach((v,i)=>{
          const x=239+i*287,active=(i===0&&t<22)||(i===1&&t>=22&&t<25)||(i===2&&t>=25&&t<30);
          box(x-115,424,230,256,27,active?amber:pale);
          text(v,x,496,75,dark);text(names[i],x,600,40,dark,204);
          if(t>=30)text([1,0,t>=35?1:0][i],x,740,55,jade);
        });
        if(t<30)text('1 = yes      /      0 = no',526,751,42,pale);
      }else if(t<100){
        const alt=t>=50&&t<75||t>=85;
        text(alt?'A OR (B AND NOT P)':'(A OR B) AND NOT P',526,367,53,pale);
        const y=520,lower=675;
        const show=t>=90&&t<100||t>=65&&t<70;
        const move=t>=65&&t<70||t>=75&&t<85||t>=90;
        if(!alt){
          track([[197,y],[400,y],[400,590],[571,590]],move);
          track([[197,lower],[400,lower],[400,590]],false);
          track([[632,505],[632,590]],false);track([[704,590],[822,590]],false);
          node(400,590,'OR',move);node(632,590,'AND',false);
          text('NOT P',632,466,39,blush);
        }else{
          track([[197,y],[672,y],[672,590]],move);
          track([[197,lower],[438,lower],[672,lower],[672,590]],false);
          track([[438,569],[438,638]],false);track([[731,590],[814,590]],show);
          node(438,lower,'AND',false);node(672,590,'OR',show);
          text('NOT P',438,565,38,blush);
        }
        node(166,y,t>=70?'A 1':'A',move);node(166,lower,t>=70?'B 0':'B',false);
        if(t<65||t>=70&&t<80||t>=85&&t<90)text('?',874,590,96,amber);
        else moon(874,590,69,show);
        text(t<65?'Which path checks pause?':t<70?'A bypasses the test':t<80?'P = 1     /     NOT P = 0':t<85?'Required result = 0':t<90?'Host branch = 0':'Alternative result = 1',526,757,42,show?amber:jade);
      }else if(t<135){
        const paused=t>=110;
        text(paused?'PAUSE   1':'PAUSE   0',526,359,48,amber);
        const labels=['A','B','Required','Other'];
        const columns=[186,356,589,821];
        labels.forEach((l,i)=>text(l,columns[i],437,36,pale,201));
        for(let i=0;i<4;i++){
          const a=Math.floor(i/2),b=i%2,p=Number(paused),row=[a,b,main(a,b,p),other(a,b,p)];
          const y=516+80*i;
          const changed=row[2]!==row[3]&&t>=125;
          box(109,y-34,830,68,20,changed?amber:i%2?sea:dark);
          row.forEach((v,j)=>text(j===3&&paused&&t<125?'?':v,columns[j],y,45,changed?ink:white));
          if(changed)text('≠',708,y,38,ink);
        }
      }else{
        const cols=[167,355,505,655,805];
        text('FOUR SCANS',526,349,45,pale);
        const rows=['Scan','A','B','P','Rule','Other'];
        rows.forEach((name,i)=>{
          const y=421+i*66;
          text(name,cols[0],y,37,jade,143);
          scans.forEach(([a,b,p],j)=>{
            const values=[j+1,a,b,p,main(a,b,p),other(a,b,p)];
            const marked=t>=145&&j===1;
            box(cols[j+1]-57,y-29,114,58,14,marked?amber:i===0?sea:dark);
            text(i>=4&&t<145?'?':values[i],cols[j+1],y,37,marked?ink:pale);
          });
        });
      }
    }
    function theatre(){
      const prompt=[12,24,28].includes(beat);
      const lines=[
        ['THE MYSTERY','Pause on','Moon visible?'],['TWO VERSIONS','Same inputs','New grouping'],['YOUR TASK','Find one','counterexample'],
        ['ONE SCAN','Record inputs','Evaluate once'],['REQUESTS','A · timetable','B · host'],['PAUSE FLAG','P = 1','Pause active'],
        ['BRIEF','A or B','Either or both'],['BRIEF','Pause applies','to both requests'],['STEP ONE','A OR B','Combine first'],
        ['STEP TWO','AND NOT P','Test pause'],['OTHER EDIT','B AND NOT P','Branch only'],['TRACE A','Follow the','upper track'],
        ['PREDICT','Does pause','apply to A?'],['OTHER EDIT','A skips','the test'],['SNAPSHOT','A 1    B 0','P 1'],
        ['REQUIRED','1 OR 0','gives 1'],['REQUIRED','1 AND 0','gives 0'],['OTHER EDIT','0 AND 0','gives 0'],
        ['OTHER EDIT','1 OR 0','gives 1'],['COUNTEREXAMPLE','Required   0','Other   1'],['EIGHT ROWS','2 × 2 × 2','Split by P'],
        ['P = 0','Both reduce','to A OR B'],['P = 1','Required','always 0'],['P = 1','Other rule','sometimes 1?'],
        ['PREDICT','What decides','the result?'],['P = 1','Other rule','reduces to A'],['DIFFERENCE','A = P = 1','B = 0 or 1'],
        ['TRANSFER','Compare each','input column'],['PREDICT','Which scan','separates them?'],['SCAN 2','Required   0','Other   1'],
        ['LIMIT','Between scans','Unobserved'],['KEEP THE TRACE','A 1    B 0','P 1']
      ][beat];
      box(442,877,545,479,44,ink,sea,7);
      text(lines[0],717,965,40,jade,451);
      text(lines[1],717,1085,55,pale,453);
      text(lines[2],717,1198,52,amber,450);
      if(prompt)for(let i=0;i<5;i++)circle(557+i*80,1296,16,i<5-tick?amber:sea);
      else if(t>=150&&t<155){
        const x=506+416*span(150,155);
        line([[506,1302],[633,1302],[633,1256],[755,1256],[755,1302],[922,1302]],blush,7);
        circle(x,1302,10,jade);
        for(let p of [506,922])circle(p,1302,15,amber);
      }else{
        const mid=555+321*span(beat*5,beat*5+4.5);
        line([[555,1292],[876,1292]],sea,8);circle(mid,1292,12,jade);
      }
      if(t>=35&&t<100){
        // A stage string links the owl's wand to the bracket carriage.
        const left=201+462*(span(48,50)-span(73,75)+span(83,85));
        const y=846;
        const angle=-.55+.47*span(beat*5+1,beat*5+4)+.045*Math.sin(t*2);
        const x0=188+9*Math.sin(t*1.6)+.76*(113+269*Math.cos(angle));
        const y0=1170+7*Math.sin(t*2.7)+.76*(28+269*Math.sin(angle));
        line([[x0,y0],[387,y0-72],[387,y],[left,y]],jade,6);
        box(left-107,y-24,214,48,15,amber,ink,3);
        text(left>455?'B AND NOT P':'A OR B',left,y,29,ink,198);
      }
      const mood=[0,1,13,18,19,26].includes(beat)?'!':[6,9,16,25,29,31].includes(beat)?'+':'?';
      pip(188+9*Math.sin(t*1.6),1170,-.55+.47*span(beat*5+1,beat*5+4),mood,.76);
      const tag=t<15?'Can the two rules disagree?':t<30?'Snapshot → rule → result':t<40?'Either request, unless paused':t<50?'Group the requests first.':t<65?'Where is the pause condition?':t<70?'Only the host branch checks pause.':t<95?'Same inputs    /    A 1    B 0    P 1':t<100?'One mismatch disproves equivalence.':t<110?'Pause off    /    4 combinations':t<125?'Pause on    /    4 combinations':t<135?'A and P are both true.':t<145?'Write down a scan number.':t<150?'Scan 2    /    the counterexample':t<155?'A snapshot can miss a short event.':'Next    /    EE103-M2-L3';
      box(65,1425,921,117,27,pale);text(tag,525,1482,45,dark,862);
      box(65,1566,918,9,4,sea);box(65,1566,Math.max(1,918*t/duration),9,4,jade);
    }
    c.save();c.lineJoin='round';c.lineCap='round';sky();
    if(wide){
      pip(207,474,.13,'!',1.02);
      text('Pause is on.',820,270,86,pale,749);
      text('Why the moon?',820,380,78,amber,711);
      moon(822,568,112,true);
    }else{
      const head=t<15?'Why is the moon on?':t<30?'Read one snapshot':t<50?'The required rule':t<70?'Move the bracket':t<100?'Follow the same inputs':t<135?'Prove the difference':'Test the trace';
      text(head,525,229,68,pale,899);
      stage();theatre();if(poster)text('Pause is on. Why the moon?',526,1704,60,amber,906);
    }
    brand();c.restore();
  }
  window.MoonFilm=Object.freeze({
    duration,
    drawFrame(ctx,seconds,logo){paint(ctx,Math.min(duration,Math.max(0,seconds)),logo)},
    drawCover(ctx,logo){paint(ctx,0,logo,true)},
    drawPoster(ctx,logo){paint(ctx,2,logo,false,true)}
  });
})();
