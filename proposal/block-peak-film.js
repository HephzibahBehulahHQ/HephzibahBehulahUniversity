// EE104-M3-L2 · Original artwork for a virtual studio schedule. Absolute frame time in seconds.
(() => {
  'use strict';
  const duration=160;
  function paint(c,t,logo,wide=false,poster=false){
    const W=wide?1280:1080,H=wide?720:1920;
    const dark='#102941',sea='#1c5375',pale='#fff4db',jade='#65ecd1',amber='#ffbf4a',
      rust='#b34031',ink='#0b182c',blush='#ff926a',white='#ffffff',violet='#493f7f';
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
      text('ELEKTRONIKER    /    EE104-M3-L2',wide?756:672,124,31,jade,630);
    }
    const coral='#ff8d75',ice='#9edafa';
    const progress=(a,b)=>a+(b-a)*smooth(tick/4.7);
    function scene(){
      const sky=c.createLinearGradient(0,0,0,H);
      sky.addColorStop(0,dark);sky.addColorStop(.58,'#296987');sky.addColorStop(1,ink);
      c.fillStyle=sky;c.fillRect(0,0,W,H);
      c.save();c.beginPath();c.rect(0,180,W,wide?535:1395);c.clip();
      const y=wide?675:1517;
      for(let i=0;i<11;i++){
        const x=i*123-30,h=230+(i*225)%276;
        box(x,y-h,108,h,7,sea,ink,3);
        for(let k=0;k<3;k++)for(let j=0;j<4;j++)box(x+14+30*k,y-h+20+46*j,18,26,2,(i+j+k)%4?'#103554':'#ffd46c',null);
      }
      box(0,y-58,W,146,0,ink);
      for(let i=0;i<20;i++)line([[i*80,y],[i*80-50,y+71]],sea,4);
      c.restore();
    }
    function mina(x,y,r,scale,feeling,grip){
      const happy=feeling==='joy',surprise=feeling==='!',curious=feeling==='?',blink=!wide&&Math.sin(t*2.87)>.988;
      layer(x,y,r,()=>{
        // A curled paper tail follows Mina's weight shift.
        layer(-74,94,.12*Math.sin(t*3),()=>{
          c.beginPath();c.moveTo(32,28);c.bezierCurveTo(-164,47,-163,-170,-75,-169);
          c.bezierCurveTo(25,-183,4,-78,-44,-85);
          c.strokeStyle=ink;c.lineWidth=83;c.stroke();c.strokeStyle=coral;c.lineWidth=65;c.stroke();
          circle(-57,-95,35,pale,ink,5);
        });
        for(const a of [-1,1]){
          line([[a*41,123],[a*61,184]],ink,49);
          box(a*62-32,168+4*a*Math.sin(t*3),97,47,19,pale,ink,7);
        }
        box(-86,-23,174,179,43,jade,ink,8);
        box(-53,54,112,62,18,ink);text('MINA',4,84,29,pale,93);
        const arm=(side,u,v)=>{
          const p=[[side*70,23],[side*121,52+v*.45],[u,v]];
          line(p,ink,42);line(p,coral,26);circle(u,v,25,pale,ink,7);
        };
        arm(-1,-93,110);arm(1,174,grip);
        layer(4,-96+4*Math.sin(t*3),curious?.08:surprise?-.075:.02*Math.sin(t),()=>{
          for(const d of [-1,1]){
            circle(87*d,-93,48,coral,ink,9);circle(87*d,-93,28,'#b64449');
          }
          box(-122,-106,244,204,85,coral,ink,8);
          for(const d of [-1,1])circle(52*d,25,60,pale);
          box(-47,36,95,58,27,pale);
          for(const side of [-1,1]){
            const u=side*49+9;
            circle(u,-5,39,white,ink,5);
            if(happy||blink)line([[u-21,2],[u,-11],[u+18,2]],dark,9);
            else{circle(u+10,-12+grip*.035,surprise?14:20,dark);circle(u+13,-19+grip*.035,6,white)}
            const b=surprise?-63:-50;
            line([[u-17,b-4*side],[u+13,b+5*side]],dark,7);
            box(u-19,40,34,11,5,'#ffb088');
          }
          box(-6,18,34,19,10,ink);
          if(surprise)circle(12,61,14,ink);
          else if(curious)line([[-2,62],[24,56]],dark,6);
          else line([[-9,52],[10,70],[31,52]],ink,6,blush);
          if(curious||surprise)text(feeling,0,-151,72,amber,68);
        });
      },scale);
    }
    function axes(){
      const left=184,base=862,unit=120,scale=7.5;
      box(59,300,935,679,40,ink,sea,6);
      for(let n=0;n<=60;n+=12){
        const y=base-scale*n;
        line([[left,y],[left+720,y]],'#375073',3);
        text(n,121,y,31,pale,65);
      }
      text('kW',124,350,34,jade,76);
      for(let i=0;i<=6;i++){
        const x=left+unit*i;
        line([[x,407],[x,base+9]],'#314762',3);
        text((8+i).toString().padStart(2,'0'),x,909,30,pale,82);
      }
      text('Time of day',555,951,29,ice);
      const atom=(start,width,power,shade,caption,flag)=>{
        const x=left+start*unit,w=width*unit,h=scale*power;
        box(x+2,base-h,w-4,h,4,shade);
        if(flag){c.save();c.beginPath();c.rect(x+3,base-h,w-6,h);c.clip();
          for(let i=-h;i<w;i+=28)line([[x+i,base],[x+i+h,base-h]],'#ffffff55',7);c.restore()}
        if(caption)text(caption,x+w/2,base-h/2+(power===48?40:0),47,ink,w-16);
      };
      const a=t<80,b=t>=105&&t<137,detail=t>=137&&t<150;
      text(t<80?'A    /    STUDIO PLAN':t<105?'MOVE THE AREA':b?'B    /    REVISED PLAN':detail?'B    /    HOURLY DETAIL':'C    /    FLAT PROFILE',559,354,39,jade,717);
      if(t>=150){
        atom(0,6,28,jade,'28 kW',false);
        text('6 hours',542,589,48,pale);
      }else{
        atom(0,1,24,ice,'24',beat===10);
        if(detail){
          atom(1,1,60,coral,'60',true);atom(2,1,12,amber,'12',false);
          c.save();c.setLineDash([9,11]);line([[304,592],[544,592]],white,6);c.restore();
          text('36 mean',658,590,34,pale,206);
        }else if(a||b)atom(1,2,a?48:36,amber,a?'48':'36',beat===11);
        else atom(1,2,36,amber,'36',false);
        atom(3,3,a||t<105?16:24,jade,a||t<105?'16':'24',beat===12);
        if(t>=80&&t<105){
          // Preserve the 24 kWh area at every fractional frame during the handoff.
          const u=span(81,88),v=span(100,104),w=240+120*v,h=21600/w;
          const x=304+240*u,y=502-70*u+250*v;
          box(x,y,w,h,4,coral,ink,4);
          text(t<85?'−12 kW':t<100?'24 kWh':'+8 kW',x+w/2,y+h/2,37,ink,w-20);
          if(t>86&&t<100){
            line([[547,687],[895,687]],pale,5);
            for(let i=0;i<=3;i++)line([[547+i*116,675],[547+i*116,701]],pale,5);
            text('3 hours',723,640,43,pale);
          }
        }
      }
      if(t<20){const x=left+720*span(5,19);line([[x,401],[x,base]],pale,5);circle(x,base,11,coral,ink,3);}
      if((t>=20&&t<25)||(t>=50&&t<65)){
        const windows=[[0,1],[1,2],[3,3]],j=t<25?Math.min(2,Math.floor(tick/1.667)):beat-10;
        const [i,width]=windows[j],x=left+i*unit,y=base-([24,48,16][j]*scale)-44;
        text(width+' h',x+width*unit/2,y,38,pale,width*unit-5);
      }
      if(t>=70&&t<80||t>=110&&t<130){
        const x=left+720*span(t<80?70:110,t<80?71:111);
        c.save();c.setLineDash([15,10]);line([[left,base-210],[x,base-210]],white,5);c.restore();
        box(735,base-258,158,43,12,dark);text('Mean 28',814,base-236,29,white);
      }
    }
    function ledger(){
      const entries=[
        ['A studio move','48 → 36 kW','Peak falls'],['Question','Less energy?','Check the area'],
        ['Six hours','08 to 14','One campus'],['Read the axes','Height · kW','Width · h'],
        ['Unequal blocks','1 + 2 + 3','6 hours'],['Block means','24   48   16','kilowatts'],
        ['Predict','Mean of three?','Is that fair?'],['Time to think','Which weight','is missing?'],
        ['Wrong weights','88 ÷ 3 ≈ 29.33','Treats rows alike'],['Energy','kW × h','Area in kWh'],
        ['First block','24 × 1','24 kWh'],['Second block','48 × 2','96 kWh'],
        ['Last block','16 × 3','48 kWh'],['Total energy','24 + 96 + 48','168 kWh'],
        ['Mean power','168 kWh ÷ 6 h','28 kW'],['Rearrange','Keep the area','Change the timing'],
        ['Earlier block','12 kW × 2 h','24 kWh moved'],['Later block','24 kWh ÷ 3 h','? kW added'],
        ['Predict','Three hours','How much each?'],['Time to think','24 kWh ÷ 3 h','? kW'],
        ['Add it back','8 kW × 3 h','24 kWh restored'],['Revised energy','24 + 72 + 72','168 kWh'],
        ['Peak reduction','12 ÷ 48','25%'],['Block load factor','Mean ÷ peak','28 ÷ 36'],
        ['Same time base','A   28/48 ≈ 58%','B   28/36 ≈ 78%'],['Challenge','Every hour','at most 36 kW?'],
        ['Time to think','What could','the mean hide?'],['Zoom in','09 to 11','Two hours'],
        ['Counterexample','(60 + 12) ÷ 2','36 kW'],['Two resolutions','60 kW hourly','36 kW block'],
        ['Your turn','28 kW × 6 h','Energy? Peak?'],['Check','168 kWh','28 kW peak']
      ];
      const [tag,a,b]=entries[beat],hold=[7,19,26].includes(beat);
      box(459,1015,527,384,32,ink,sea,6);
      text(tag,724,1083,39,jade,473);
      text(a,724,1176,53,pale,464);
      text(b,724,1264,50,amber,467);
      if(hold)for(let i=0;i<5;i++)circle(557+82*i,1346,17,i<5-tick?amber:sea);
      else{
        line([[544,1347],[903,1347]],sea,8);
        circle(progress(544,903),1347,14,jade);
      }
      const lift=wave(79,89)+wave(99,105);
      const grip=-33-62*lift+20*Math.sin(t*2.7);
      const mood=[0,8,16,27,28].includes(beat)?'!':hold||[1,6,18,25,30].includes(beat)?'?':'joy';
      const x=238+20*Math.sin(t*1.3),y=1230-10*lift;
      if(t>=75&&t<105){
        // A stage hoist links Mina's paw to the transferable area.
        const u=span(81,88),v=span(100,104);
        const mid=424+240*u+60*v;
        line([[x+140,y+grip*.8],[x+140,986],[52,986],[52,278],[mid,278],[mid,301]],pale,5);
        if(t>=80){line([[mid,393],[mid,502-70*u+250*v]],pale,5);circle(mid,502-70*u+250*v,8,amber,ink,3)}
        for(let pt of [[52,986],[52,278],[mid,278]])circle(...pt,12,amber,ink,3);
      }
      mina(x,y,0,.81,mood,grip);
      const banner=t<20?'Fictional campus    /    block averages':t<40?'Width matters as much as height.':t<65?'Each rectangle measures energy.':t<75?'Divide energy by elapsed time.':t<105?'Move 24 kWh without losing area.':t<125?'Energy unchanged. Peak reduced.':t<150?'Report the averaging interval.':'Next    /    EE104-M3-L3';
      box(66,1454,919,103,23,pale);text(banner,525,1505,45,ink,864);
    }
    c.save();c.lineJoin='round';c.lineCap='round';scene();
    if(wide){
      mina(267,472,.06,1.04,'!',-80);
      box(458,204,751,242,42,dark);text('Lower peak.',824,268,88,pale,742);text('Less energy?',824,375,87,amber,712);
      for(const [x,w,h,col] of [[535,105,95,ice],[646,210,210,coral],[862,305,65,jade]])box(x,648-h,w,h,7,col);
    }else{
      const head=t<10?'Lower peak. Less energy?':t<30?'Read the six hours':t<45?'Which average?':t<75?'Count the area':t<105?'Move the session':t<125?'Compare the schedules':t<150?'A hidden peak?':'Test a flat profile';
      text(head,525,222,65,pale,912);axes();ledger();
      if(poster)text('Lower peak. Less energy?',526,1704,64,amber,916);
    }
    brand();c.restore();
  }
  window.BlockPeakFilm=Object.freeze({
    duration,
    drawFrame(ctx,seconds,logo){paint(ctx,Math.min(duration,Math.max(0,seconds)),logo)},
    drawCover(ctx,logo){paint(ctx,0,logo,true)},
    drawPoster(ctx,logo){paint(ctx,102,logo,false,true)}
  });
})();
