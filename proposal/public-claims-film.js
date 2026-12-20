// PO105-M4-L1 · production-only Canvas source. See docs/faculties/po105-public-claims-film.md.
// Load after renderer.js on a clean production origin. Does not mutate stories or global timings.
// PublicClaimsFilm.drawFrame(ctx, seconds, decodedLogo) previews a 1080 × 1920 frame.
// renderVisual(logo) returns a silent review MP4 only. Never publish without the narration gate.
// For final audio, supply one licensed mono 24 kHz Float32Array per spoken slot and null for holds.
// Load narration.js and pass the production MediaBunny module with its AAC encoder registered
// to withVoice(visual, clips, media). Verify the decoded mix, both brands and all cues after muxing.
(function(root) {
  'use strict';
  const id='PO105-M4-L1', fps=30, width=1080, height=1920, beat=5, rate=24000;
  // Heading, desk readout, then zero to two caption lines. One-based cue IDs match the script.
  const cues=[
    ["Did the share rise?","11:59 · Hold that proof!","Tola has one minute left","before the bulletin goes to print."],
    ["Check the number","25% · of what?","She spots a number","that could change the whole headline."],
    ["Rowan Hall","Fictional council","Join her at Rowan Hall,","a fictional English council."],
    ["July 2026","Read Bulletin A","It’s July twenty twenty-six.","Here’s the claim she must check."],
    ["Underline the claim","The share?","“Our new rota raised","the share of booking enquiries"],
    ["Print this headline?","Check the percentage","answered on time by twenty-five","percent.” Should we print it?"],
    ["Print or check?","Choose now"],
    ["Pause the press","Three checks","Tola puts the press on hold.","Let’s check three things."],
    ["What quantity?","Share of enquiries","First, what did they measure?","Circle the word “share”."],
    ["Which months?","Baseline?","Which months are we comparing?","Find the baseline."],
    ["What caused it?","Rota?","Third, did the rota cause the change?","Park that question."],
    ["Follow the evidence","Find each source","We’ll need evidence","for each part of the sentence."],
    ["Check the record","Ledger B · v1","Here’s Ledger B, version one.","Keep that label in your notes."],
    ["Before and after","1 June · new rota","The rota changed on June first.","May is our baseline."],
    ["What counts as timely?","First reply","A timely first reply arrives","within two working days."],
    ["Whose target?","This office only","That’s this office’s target.","Every deadline has passed."],
    ["One sender","Illustration only","Now one resident sends","three different booking enquiries."],
    ["Count each kind","People or enquiries?","Count the enquiries.","How many different people sent them?"],
    ["Your prediction","How many of each?"],
    ["Count them separately","3 enquiries · 1 person","Three enquiries. One resident.","Watch the two counters."],
    ["One entry per enquiry","Repeat senders","The ledger counts each enquiry once,","even for repeat senders."],
    ["Who got a reply?","People unknown","We can’t tell how many residents","received replies."],
    ["Count timely replies","Select COUNT","Let’s count the timely replies first.","Pull the count lever."],
    ["May · timely replies","36 replies","In May, thirty-six enquiries","got timely first replies."],
    ["June · timely replies","45 replies","In June, forty-five did.","Tola lines up matching pairs."],
    ["Match the pairs","45 − 36 = 9","Take thirty-six from forty-five.","Nine replies remain."],
    ["Relative growth","Change ÷ baseline","To measure relative growth,","divide by the starting count."],
    ["Which baseline?","36 or 45?","Which number belongs underneath,","thirty-six or forty-five?"],
    ["Choose a number","Use the earlier month"],
    ["Start with May","9 ÷ 36 = ¼","Use May’s thirty-six.","Nine divided by thirty-six is a quarter."],
    ["Found the number!","Count up 25%","A quarter is twenty-five percent.","Tola’s found the number!"],
    ["Check the wording","Was it a count?","Wait. Was the bulletin talking","about a count or a share?"],
    ["Count or share?","Out of how many?","A count tells us how many.","A share asks, out of how many?"],
    ["Change the measure","Select SHARE","Switch to share. Bring in","all enquiries for each month."],
    ["Match each month","Timely ÷ all","Keep the timely replies on top.","Check the month labels."],
    ["Start with May","36 out of 60","In May, thirty-six out of sixty","got timely replies."],
    ["Fill the May strip","6 out of 10","That’s sixty percent.","Mark six parts out of ten."],
    ["Now June","45 out of 90","June had forty-five timely replies","out of ninety enquiries."],
    ["Predict June’s share","More, fewer or equal?","Will June fill more cells than May,","fewer, or the same?"],
    ["Which way?","Compare the fractions"],
    ["Reveal June","5 out of 10","Forty-five is half of ninety.","June fills five cells."],
    ["Compare both shares","60% → 50%","That’s fifty percent.","May was sixty percent."],
    ["Measure the gap","−10 percentage points","The share fell","by ten percentage points."],
    ["More replies, smaller share?","Look at the totals","How could more replies arrive on time","while the share fell?"],
    ["All enquiries","90 − 60 = 30","We had sixty enquiries in May","and ninety in June. Up thirty."],
    ["Growth in volume","30 ÷ 60 = 50%","Thirty divided by sixty is a half.","Volume grew fifty percent."],
    ["Growth in timely replies","9 ÷ 36 = 25%","Timely replies grew only","twenty-five percent."],
    ["The denominator grew faster","Share falls","The total grew faster.","That’s why the fraction got smaller."],
    ["What about the rota?","Check cause","Tola can fix the comparison.","What about the rota?"],
    ["Timing alone?","1 June","It started in June.","Does that prove it caused the fall?"],
    ["Does timing prove cause?","Decide now"],
    ["The missing comparison","Unknown","No. We don’t know","how June would have gone without it."],
    ["Another explanation?","Case complexity?","Maybe cases grew more complex.","How could we check?"],
    ["What changed?","Check workload","Compare workloads and staffing","across several months."],
    ["Find a comparison","Similar office","Find a similar office","that kept its old rota."],
    ["Check earlier trends","Before 1 June","Check whether","their earlier trends were similar, too."],
    ["What caused the fall?","Effect unknown","This ledger alone","cannot settle what caused the change."],
    ["Write a headline","Use both measures","Your turn as editor.","Write a headline using both measures."],
    ["Use May and June","Leave out guesses","Use May and June.","Leave out any unsupported explanation."],
    ["Your turn","Pause to write"],
    ["Check the unit","Enquiries","Check your wording.","Does it say who or what you counted?"],
    ["Correct the count","36 → 45","Here’s one version.","“Timely replies rose from thirty-six"],
    ["Correct the share","60% → 50%","to forty-five, but their share","fell from sixty to fifty percent.”"],
    ["Qualify the claim","Cause unknown","Add a note. “We can’t isolate","the effect of the rota.”"],
    ["Leave a source trail","Ledger B · v1","Could a reader reproduce your check?","Give them the ledger version."],
    ["Give the definition","2 working days","Include both months and totals.","Give the two-working-day target."],
    ["Show the context","OSR · Sep 2023","The UK statistics regulator","asks us to show sources and context."],
    ["Separate the sources","Fictional figures","The data are fictional.","You can use this method elsewhere."],
    ["Ready to print","Corrected proof","Tola releases the press.","Now the headline fits the evidence."],
    ["Keep your headline","PO105-M4-L1","Now open the campus lesson.","Keep your headline in your notes."],
    ["Show your working","Count · share · cause","Record the figures you divided","and the claim you couldn’t verify."],
    ["Can a reader repeat it?","Next · PO105-M4-L2","Then try the worked case.","Can someone else repeat your check?"]
  ].map(([title,display,...lines],i)=>Object.freeze({
    number:i+1, start:i*beat, end:(i+1)*beat, title, display,
    lines:Object.freeze(lines), text:lines.join(' ')
  }));
  Object.freeze(cues);
  const duration=cues.length*beat;
  const time=s=>new Date(s*1000).toISOString().slice(11,23);
  const vtt='WEBVTT\n\n'+cues.filter(c=>c.text).map(c=>
    c.number+'\n'+time(c.start)+' --> '+time(c.end)+'\n'+c.lines.join('\n')+'\n').join('\n');
  const transcript=cues.map(c=>c.text||'\n\n').join(' ').replace(/ *\n\n */g,'\n\n');
  const narration=cues.map(c=>c.text?Object.freeze({
    cue:c.number,text:c.text,start:c.start+0.1,limit:beat-0.2
  }):null);
  Object.freeze(narration);
  const clamp=x=>Math.max(0,Math.min(x,1));
  function smooth(x){x=clamp(x);return x*x*(3-2*x)}
  function at(seconds) {
    if(!Number.isFinite(seconds)||seconds<0||seconds>=duration) throw RangeError('Outside newsroom timeline');
    return cues[Math.floor(seconds/beat)];
  }

  function drawFrame(ctx,seconds,logo) {
    const cue=at(seconds), n=cue.number, t=seconds-cue.start;
    if(!(logo?.naturalWidth>0&&logo.naturalHeight>0))throw Error('Decode assets/hb-official.jpg first');
    const ink='#112638', deep='#081a2b', paper='#fff6df', gold='#ffc75e', teal='#00716a';
    const mint='#70e6c6', coral='#ae3932', copper='#ce592c', skin='#93502f', bright='#bd7046';
    const p=smooth(t/1.3), wave=Math.sin(seconds*3.4), hold=!cue.text;
    const rect=(x,y,w,h,color,r=8)=>{
      ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
    };
    const oval=(x,y,rx,ry,c)=>{
      ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
    };
    const line=(pts,c,w=3)=>{
      ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
      pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
    };
    const txt=(s,x,y,size,c=ink,max=400,weight=700)=>{
      ctx.fillStyle=c;ctx.font=weight+' '+size+'px Arial, sans-serif';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(s),x,y,max);
    };
    const center=(s,y,size=23,c=ink)=>txt(s,254,y,size,c,389);
    const tick=(x,y,w,c)=>line([[x-w,y],[x-w*.25,y+w*.65],[x+w,y-w*.78]],c,w*.42);
    function envelope(x,y,w,active=false){
      const h=w*.68;
      rect(x-w/2,y-h/2,w,h,active?teal:'#efbd5e',w*.1);
      line([[x-w*.43,y-h*.33],[x,y+h*.06],[x+w*.43,y-h*.33]],active?paper:ink,Math.max(1,w*.052));
    }
    function conveyor(x,y,x2,y2,f,c=teal) {
      line([[x,y],[x2,y2]],'#a4b7aa',3);
      for(let j=0;j<3;j++){
        const a=(f+j/3)%1;
        oval(x+(x2-x)*a,y+(y2-y)*a,4,4,c);
      }
    }
    function tag(s,x,y,w,c=ink,fg=paper,size=19){
      rect(x-w/2,y-18,w,36,c,7);txt(s,x,y+1,size,fg,w-12);
    }

    ctx.save();
    try {
      ctx.setTransform(2,0,0,2,0,0);
      ctx.lineCap='round';ctx.lineJoin='round';
      rect(0,0,540,960,deep,0);
      for(let k=0;k<12;k++)line([[0,315+k*58],[540,160+k*58]],'#102c40',2);
      rect(27,42,455,71,ink,14);
      txt('ROWAN HALL  /  FICTIONAL',341,65,16,mint,246);
      txt('ENGLAND   •   JUL 2026',341,90,16,paper,240);
      center(cue.title,148,27,paper);
      rect(33,183,445,304,'#6f3a29',22);
      rect(33,175,445,304,'#efaa56',22);
      rect(41,183,429,288,paper,17);
      for(const x of [54,456])for(const y of [195,457])oval(x,y,3,3,'#a88051');

      // One print bed. The timeline changes what the editor can see, not the underlying ledger.
      if(n<=7) proof();
      else if(n<=12) slots();
      else if(n<=16) source();
      else if(n<=22) sender();
      else if(n<=26) trays();
      else if(n<=32) baseline();
      else if(n<=44) fractions();
      else if(n<=48) growth();
      else if(n<=57) cause();
      else correction();

      desk();
      editor();
      if(cue.lines.length){
        rect(29,698,451,94,'#091625',13);
        cue.lines.forEach((s,i)=>center(s,cue.lines.length===1?746:728+i*34,22,paper));
      }else{
        tag('THINK',254,722,116,gold,ink);
        for(let i=0;i<5;i++)oval(194+30*i,765,8,8,t<i+1?mint:'#456079');
      }
      // Fixed branding is composited last on every frame, including the holds.
      const fit=Math.min(153/logo.naturalWidth,55/logo.naturalHeight);
      const w=logo.naturalWidth*fit,h=logo.naturalHeight*fit;
      ctx.drawImage(logo,121-w/2,77-h/2,w,h);
      rect(27,817,455,49,ink,9);
      txt('HEPHZIBAH BEHULAH UNIVERSITY',254,842,18,gold,409);
      txt(id+'    /    '+String(n).padStart(2,'0')+' of 72',254,888,15,mint,330);
    } finally {ctx.restore()}

    function proof(){
      if(n<=3){
        const x=254+((n===1)?(1-p)*85:0);
        oval(x,278,70,70,ink);oval(x,278,63,63,paper);
        for(let i=0;i<12;i++){
          const a=Math.PI*i/6;oval(x+Math.sin(a)*55,278-Math.cos(a)*55,2.4,2.4,ink);
        }
        line([[x-4,249],[x,278],[x-6,229]],ink,5);
        const a=seconds*.105;
        line([[x,278],[x+49*Math.sin(a),278-49*Math.cos(a)]],coral,3);
        oval(x,278,5,5,coral);
        if(n===2)tag('25% ?',357,313-13*p,118,coral,paper,24);
        tag(n===3?'ROWAN HALL':'11:59',254,382,212,ink,gold,23);
        center(n===3?'An invented English council':'One minute to print',431,19);
      }else{
        tag('BULLETIN A   /   JUL 2026',254,225,314,ink,paper,18);
        center('“Our new rota raised the share',284,22);
        center('of booking enquiries',317,22);
        if(n>=6){
          center('answered on time by 25%.”',352,22);
          line([[332,370],[332+61*(n===6?p:1),370]],coral,4);
        }
        tag(n>=6?'PRINT   /   CHECK ?':'UNVERIFIED CLAIM',254,419,272,coral,paper);
      }
    }
    function slots(){
      ['QUANTITY','DATES','CAUSE'].forEach((s,i)=>{
        const y=243+i*78,active=n>=9+i;
        tag(s,140,y,145,ink,gold,17);
        if(active){
          conveyor(216,y,267,y,t*.32);
          tag(['Share','Which months?','New rota?'][i],358,y,165,teal,paper,18);
          if(n===9+i)line([[284,y+25],[284+145*p,y+25]],coral,4);
        }else txt('?',353,y,32,coral);
      });
    }
    function source(){
      tag('LEDGER B   /   VERSION 1',254,222,305,ink,gold);
      for(const [x,month,desc] of [[160,'MAY','Baseline'],[347,'JUNE','Rota from 1 June']]){
        const y=286+((n===13)?(1-p)*45:0);
        rect(x-79,y-30,158,103,'#f3d9a8');
        tag(month,x,y-12,158,teal,paper,18);
        txt(n===13?'2026':desc,x,y+36,18,ink,147);
      }
      if(n>=15){
        for(let i=0;i<2;i++){
          rect(83+i*54,391,45,43,ink);
          if(n===16||p>i*.48)tick(105+i*54,413,10,mint);
        }
        txt(n===15?'First reply ≤ 2 workdays':'Deadlines passed',321,413,19,ink,250);
      }else center('May and June 2026',417,21);
    }
    function sender(){
      if(n>=21){
        tag('LEDGER B   /   v1',254,223,248,ink,gold);
        for(let i=0;i<4;i++){
          const y=280+38*i;
          envelope(93,y,35,true);conveyor(123,y,292,y,seconds*.3);
          tag('1 entry',360,y,117,teal,paper,17);
        }
        center(n===21?'One row per enquiry':'Distinct residents unknown',437,20);
        return;
      }
      tag('ILLUSTRATION ONLY',254,221,265,ink,gold);
      oval(113,308,22,22,teal);rect(81,335,64,28,teal,14);
      for(let j=0;j<3;j++){
        const a=n===17?smooth(t*.72-j*.69):1;
        const x=145+235*a,y=320+(j-1)*50*a;
        line([[148,320],[x,y]],'#d9b784',2);envelope(x,y,56);
      }
      tag(n<20?'People ?':'People  1',147,418,171,ink,paper);
      tag(n<20?'Enquiries ?':'Enquiries  '+senderCount(),350,418,183,teal,paper);
    }
    // Each readout waits for its own counter, tray, strip or rail to finish.
    function readout(){
      if(n===20&&senderCount()<3)return senderCount()===1?'1 enquiry so far':'2 enquiries so far';
      if(n===24||n===25)return trayCount(n===24?36:45)+' replies';
      if(n===37&&stripCount(false)<6)return 'Counting May…';
      if(n===41&&stripCount(true)<5)return 'Revealing June…';
      if(n===40)return 'More, fewer or equal?';
      if((n===46||n===47)&&p<1)return 'Measuring growth…';
      return cue.display;
    }
    function senderCount(){return Math.min(3,1+Math.floor(t*1.6))}
    function trayCount(total){return Math.round(total*smooth(t/2.5))}
    function stripCount(june){
      const reveal=june?41:37,fill=june?5:6;
      if(n!==reveal)return n<reveal?0:fill;
      return Math.min(fill,Math.floor(Math.max(0,t-(june?1.1:0))/.28));
    }
    // A brass pull tab connects Tola's hand to the moving part on the print bed.
    function action(){
      switch(n){
        case 26:return [244,535-54*smooth((t-1.6)/1.8)];
        case 27:return [244-24*smooth(t/2),481+40*smooth(t/2)];
        case 30:return [220+30*p,508-32*p];
        case 39:case 40:return [241,489];
        case 41:return [241,489-43*smooth(t/1.1)];
        case 48:return [239,475+47*smooth(t/2.6)];
        case 69:
          // Clear the display horizontally before lifting the proof.
          if(t>1.3)return [295-56*smooth((t-1.3)/.33),
            596-112*smooth((t-1.48)/.42)-38*smooth((t-1.9)/1.4)];
          break;
        case 71:return [229,481+12*Math.sin(2*Math.PI*t/1.5)];
      }
      return null;
    }
    function connect(x,y){
      const hand=action();
      if(!hand)return;
      line([[x,y],hand],ink,7);
      line([[x,y],hand],gold,3);
      oval(x,y,6,6,ink);oval(x,y,3,3,gold);
    }
    function trays(){
      const count=(x,label,total,first)=>{
        const num=n<first?0:n===first?trayCount(total):total;
        tag(label,x,216,156,ink,paper);
        for(let j=0;j<num;j++){
          const extra=j>=36&&n===26;
          const cx=x+(j%6-2.5)*25,cy=255+Math.floor(j/6)*20;
          const move=extra?smooth((t-1.6)/1.8):0;
          const tx=244+((j-36)%3-1)*21,ty=397+Math.floor((j-36)/3)*16;
          envelope(cx+(tx-cx)*move,cy+(ty-cy)*move,21,!extra);
        }
        txt(n<first?'…':num,x,429,31,teal);
      };
      count(151,'MAY',36,24);count(354,'JUNE',45,25);
      if(n===26){
        const move=smooth((t-1.6)/1.8);
        const x=354-110*move,y=375+17*move;
        const w=78-43*move;
        line([[x-w,y],[x-w,y+46],[x+w,y+46],[x+w,y]],coral,3);
        txt('+9',x-100*(1-move),y-15,21,coral);connect(x,y+46);
      }
    }
    function baseline(){
      tag('CHANGE IN COUNT',254,220,263,ink,gold);
      const handoff=n===27?smooth(t/2):1;
      const x=244-82*handoff,y=413-132*handoff;
      if(n===27){
        for(let j=0;j<9;j++){
          if(handoff<.7)envelope(x+(j%3-1)*21,y+(Math.floor(j/3)-1)*16,21);
        }
        if(handoff<1)connect(x,y+25);
      }
      if(handoff>=.7)tag('9',x,y,87,teal,paper,30);
      if(handoff===1){
        line([[93,312],[230,312]],ink,4);
        txt(n<30?'?':'36',162,343,34,teal);
      }
      if(n<30){
        // Identical options throughout the silent prediction.
        tag('36',351,277,100,ink,paper,26);
        tag('45',351,349,100,ink,paper,26);
        if(n!==27||handoff===1)center('Which count came first?',414,20);
      }else{
        const phase=n===30?smooth(t/2):1;
        for(let i=0;i<4;i++){
          const a=Math.PI*(i*.5+phase*.5);
          const cx=340+44*Math.cos(a),cy=296+44*Math.sin(a);
          rect(cx-21,cy-21,42,42,i===0?teal:'#efcf94',9);
          txt('9',cx,cy,22,i===0?paper:ink);
        }
        tag(n===30?'9 ÷ 36 = ¼':n===31?'COUNT   +25%':'SHARE   ?',254,382,240,n===32?coral:ink,paper,23);
        if(n===30)connect(250,429);
        if(n===31||n===32){
          rect(165,469,124,11,paper,3);
          line([[179,474],[269,474]],coral,2);
        }
      }
    }
    function fractions(){
      for(const [j,x] of [149,358].entries()){
        const joined=n>=34,den=j?90:60,num=j?45:36;
        tag(j?'JUNE':'MAY',x,218,172,ink,paper);
        txt(num,x,267,36,teal);
        if(joined){
          const a=n===34?p:1;
          line([[x-55*a,293],[x+55*a,293]],ink,4);
          txt(n>=(j?38:36)?den:'?',x,321,30,ink);
          if(n===34||n===35){
            const u=clamp((seconds-165)/3);
            // The totals inlet feeds the denominator rather than adding to timely replies.
            line([[x-77,394],[x-77,317],[x-41,317]],teal,3);
            const travel=113*u;
            envelope(x-77+Math.max(0,travel-77),394-Math.min(77,travel),28);
          }
          conveyor(x-79,303+42*(1-a),x-50,316,seconds*.37);
        }
        if(n>=37){
          const fill=j?5:6,shown=stripCount(Boolean(j));
          for(let k=0;k<10;k++){
            const cx=x-81+k*18;
            const on=k<shown;
            rect(cx-8,367,16,30,on&&k<fill?teal:'#dac89d',3);
            if(on&&k<fill)tick(cx,382,4,paper);
          }
          if(j&&n>=39&&n<=41){
            const lift=n===41?smooth(t/1.1):0;
            const bottom=402-43*lift;
            if(bottom>359)rect(267,359,182,bottom-359,ink,5);
            if(lift<.45)txt('JUNE   ?',358,380,17,gold);
            line([[267,bottom],[449,bottom]],gold,4);
            connect(267,bottom);
          }
          if(shown===fill){
            txt(fill*10+'%',x,430,29,teal);
          }else txt('?',x,430,29,coral);
        }
      }
      if(n<=36)center(n===33?'How many?':'Timely ÷ all enquiries',436,22);
      if(n>=43){
        const x=149-81+5*18;
        line([[x-7,360],[x-7,353],[x+7,353],[x+7,360]],coral,3);
        txt('−10 pp',252,430,17,coral,77);
      }
    }
    function growth(){
      if(n===48){
        // Feed the two changes into one equal-scale share strip. The moving sixth cell
        // belongs to the May comparison until the June position locks into place.
        const m=smooth(t/2.6);
        for(let i=0;i<2;i++){
          const x=i?354:151;
          tag(i?'All enquiries':'Timely replies',x,226,179,ink,paper,18);
          const cx=x+(254-x)*m,cy=273+49*m;
          line([[x,272],[254,322]],'#b0996e',5);
          txt(i?'60 → 90':'36 → 45',x,260,18,ink);
          if(m<.81)tag(i?'+50%':'+25%',cx,cy+18,75,i?ink:teal,paper,17);
        }
        if(m>=.81)tag('TIMELY ÷ ALL',254,319,197,teal,paper);
        for(let k=0;k<10;k++){
          const cx=101+k*34;
          rect(cx-14,354,28,37,'#dac89d');
          const h=k<5?37:k===5?37*(1-smooth((t-2.6)/1.2)):0;
          if(h>0)rect(cx-14,391-h,28,h,teal,4);
          if(h>25)tick(cx,373,7,paper);
        }
        center(t<2.6?'May   60%':t<3.8?'Comparing June…':'June   50%',421,20);
        connect(239,446);
        return;
      }
      tag('RELATIVE TO MAY',254,222,257,ink,paper);
      for(let i=0;i<2;i++){
        const y=268+i*87,num=i?25:50;
        txt(i?'Timely replies   36 → 45':'All enquiries   60 → 90',226,y,20);
        rect(76,y+20,253,26,'#e1caa0');
        const a=n>46+i?1:n===46+i?p:0;
        if(a>0)rect(76,y+20,5*num*a,26,i?teal:ink);
        txt(a===1?'+'+num+'%':'?',392,y+33,23,i?teal:ink);
      }
      center('Growth from each baseline',439,20);
    }
    function cause(){
      tag('1 JUNE   /   NEW ROTA',254,225,287,ink,gold);
      if(n<=52){
        line([[254,247],[254,273]],teal,4);
        txt('?',254,304+wave*3,40,coral);
        tag('Share falls 10 points',254,361,301,teal,paper,21);
        center(n===52?'June without change unknown':'Does timing prove cause?',424,20);
      }else if(n===53){
        for(let i=0;i<4;i++)envelope(141+i*7,337-i*9*smooth(t/2),76);
        rect(279,272,132,100,ink,8);
        txt('STAFF HOURS',345,295,15,gold,119);
        for(let i=0;i<3;i++)line([[294,315+18*i],[394,315+18*i]],paper,3);
        center('Possible explanations only',419,20);
      }else{
        const align=n>=57?1:n===56?smooth(t/1.6):0;
        const second=n===55?smooth(t/2):1;
        const xs=[229,302,392];
        for(let k=0;k<3;k++)txt(['APR','MAY','JUN'][k],xs[k],277,16,ink);
        for(let i=0;i<(n===54?1:2);i++){
          const y=i?375+31*(1-second):320, offset=i?20*(1-align):0;
          txt(i?'Other office':'Rowan Hall',124,y,17,ink,116);
          const slide=i?12*(1-second):0;
          line([[207+offset+slide,y],[417+offset,y]],'#bc9c69',3);
          for(let k=0;k<3;k++){
            const cx=xs[k]+offset+slide;
            if(cx<=430)tag(k===2?(i?'Same':'New'):'?',cx,y,k===2?65:46,ink,paper,16);
          }
        }
        if(n>=56){
          const x=198+139*align;
          line([[198,294],[198,288],[x,288],[x,294]],coral,3);
          line([[198,400],[198,406],[x,406],[x,400]],coral,3);
        }
        center(['Seek workload and staffing records','Compare rota policies in June','Check both pre-June trends','Effect remains unknown'][n-54],435,18,n===57?coral:ink);
      }
    }
    function correction(){
      if(n>=70){
        const lift=n===70?(1-smooth(t/1.5))*17:0;
        rect(74,203+lift,355,231,'#e6cc98',12);
        rect(83,196+lift,352,231,paper,12);
        for(let k=0;k<6;k++)rect(69,217+lift+34*k,27,9,ink,4);
        tag('EDITOR’S NOTEBOOK',259,226+lift,265,ink,paper,18);
        if(n===70){
          txt('PO105-M4-L1',261,280+lift,21,teal);
          txt('Keep your headline',261,329+lift,24);
          txt('in your own notes.',261,362+lift,24);
        }else{
          const notes=[['Quantity','36/60 → 45/90'],['Dates','May → June'],['Cause?','Unknown']];
          notes.forEach(([label,value],i)=>{
            const y=277+i*53;
            line([[112,y+23],[419,y+23]],'#ccb98e',2);
            if(n===72||t>=.37+i*1.5){
              tag(label,173,y,120,teal,paper,17);
              txt(value,329,y,19,ink,167);
            }
          });
          if(n===71)connect(229,428);
          else txt('Next · PO105-M4-L2',255,448,18,teal);
        }
        return;
      }
      const lift=n===69?smooth((t-1.9)/1.4):1;
      const offset=38*(1-lift);
      if(n===69){
        rect(64,196+offset,376,229,paper,3);
        line([[64,196+offset],[64,425+offset],[440,425+offset]],'#b78a5d',3);
        if(t>=1.9)connect(239,425+offset);
        oval(421,222,21,21,ink);
        line([[421,205],[421,222],[421+13*Math.sin(t*1.5),222-13*Math.cos(t*1.5)]],gold,3);
      }
      tag(n<62?'WRITE YOUR HEADLINE':'CORRECTED PROOF',254,221+offset,286,n<62?ink:teal,paper,18);
      center('MAY      →      JUNE',264+offset,18);
      if(n<62){
        center('36 / 60             45 / 90',311,26);
        center(n===61?'Unit · enquiries':'Count ___    Share ___',362,23);
        center('What remains unknown?',423,19,coral);
      }else{
        center('Timely replies     36 → 45',302+offset,23);
        if(n>=63)center('Share         60% → 50%',339+offset,23);
        if(n>=64)center('Rota effect unknown',374+offset,20,coral);
        if(n===67||n===68){
          const slide=n===67?17*(1-p):0;
          tag('Ledger B · v1',153,417,178,teal,paper,18);
          tag('OSR · Sep 2023',351,417+slide,180,ink,paper,18);
          txt('Fictional figures',153,450,16,teal);
          if(slide<4)txt('Method guidance',351,450,16,ink);
        }else if(n>=65)center('Ledger B v1 · 36/60 and 45/90',405+offset,18);
      }
    }
    function desk(){
      rect(44,614,426,65,'#663929',13);
      rect(42,610,428,12,'#dc8750',5);
      rect(221,506,248,157,'#142d40',14);
      rect(228,512,234,143,'#25465a',11);
      rect(236,521,218,58,deep,8);
      // Reserve a gutter for the sleeve for the whole gesture, including the silent hold.
      const reaching=Boolean(action())||n===31||n===32||n===69;
      txt(readout(),reaching?355:345,551,21,gold,reaching?180:203);
      const mode=n<8?'PRESS':n<23?'HOLD':n<=33?'COUNT':n<=48?'SHARE':n<58?'CHECK':n<69?'EDIT':'PRINT';
      tag(mode,377,619,131,n>=69?mint:ink,n>=69?ink:paper,18);
      const [x,y]=lever();
      oval(276,629,17,17,deep);
      line([[276,629],[x,y]],paper,7);
      oval(x,y,15,15,ink);oval(x,y,11,11,n>=69?mint:gold);
    }
    function lever(){
      const state=n<8?1:n===8?1-p:n<23?0:n===23?p:n<34?1:n===34?1-p:n<69?0:n===69?p:1;
      return [257+38*state,596-6*Math.sin(state*Math.PI)];
    }
    function editor(){
      const handle=action();
      const pull=!handle&&[8,23,34,69].includes(n);
      const pointing=!handle&&[9,10,11,14,20,25,36,37,38,43,52,55,62,63,64,70,72].includes(n);
      const stamp=n===31||n===32, writing=n>=58&&n<=61;
      const startled=[2,26,32,41,44,50].includes(n), smile=[20,30,31,42,62,63,69,70,72].includes(n);
      const lean=handle||stamp?13:pull?12*Math.sin(Math.PI*clamp(t/2)):pointing?7:0;
      const x=126+lean+2*wave, y=551+2*Math.sin(seconds*2.7)-(startled?7*Math.sin(Math.PI*p):0);
      // Copper blazer, lapels, collar, notebook and bent left elbow.
      line([[x-36,y+54],[x-57,643],[x-7,655]],'#88371f',32);
      rect(x-49,y+43,102,77,copper,26);
      line([[x-14,y+50],[x+2,y+80],[x+19,y+50]],paper,9);
      rect(x-34,639,90,35,paper,4);txt('TOLA',x+11,657,17,ink,75);
      oval(x-31,648,13,11,bright);
      rect(x-16,y+25,32,34,skin);
      // Rounded hair silhouette, bun, tucked pencil and copper headband.
      oval(x-41,y-35,31,31,'#362235');
      oval(x-7,y-7,59,61,'#20192d');
      line([[x-37,y+1],[x-61,y-32]],gold,6);
      line([[x-61,y-32],[x-65,y-37]],paper,4);
      oval(x-41,y+8,13,15,skin);oval(x-44,y+19,5,6,gold);
      oval(x+5,y+2,46,49,bright);
      oval(x-16,y-38,35,16,'#20192d');
      line([[x-49,y-29],[x-25,y-48],[x+6,y-54],[x+32,y-46]],gold,5);
      // Eye direction follows the machine and then turns to the viewer during predictions.
      const blink=(seconds%3.73)<.105&&!hold;
      const gaze=hold?0:n===32?4-8*p:n===44?5*Math.sin(t*4):pointing?2:4;
      for(let eye=0;eye<2;eye++){
        const u=x-14+eye*39,v=y;
        rect(u-19,v-15,37,31,ink,9);rect(u-15,v-11,29,23,paper,6);
        if(blink)line([[u-7,v],[u+7,v]],ink,3);
        else{
          oval(u+gaze,v-(pointing?4:0),5,startled?9:7,ink);
          oval(u+gaze+1,v-(pointing?6:2),1.6,1.6,paper);
        }
        const lift=startled?6:hold&&eye===0?5:0;
        line([[u-10,v-21-lift],[u,v-24-lift],[u+10,v-21-lift]],ink,3);
      }
      line([[x+2,y],[x+8,y]],ink,4);
      if(startled)oval(x+11,y+29,6,9,ink);
      else line([[x-1,y+27],[x+10,y+(smile?34:27)],[x+22,y+(hold?24:27)]],ink,3);
      if((startled||hold)&&!handle)txt(hold||n===44?'?':'!',x-70,y-38+wave*3,31,gold,27);
      if(smile)for(let k=0;k<2;k++){
        const a=x-55-12*k,b=y+25+k*9+wave*2;
        line([[a-4,b],[a+4,b]],mint,2);line([[a,b-4],[a,b+4]],mint,2);
      }
      // The wrist follows the actual knob during lever changes. A hinged arm follows the wrist.
      let hx=205+5*wave,hy=590+4*wave;
      if(handle)[hx,hy]=handle;
      else if(pull)[hx,hy]=lever();
      else if(pointing){hx=207+8*p;hy=514-10*p}
      else if(stamp){hx=221;hy=n===31?547-123*smooth(t/2.5):424+14*smooth(t/.65)-12*smooth((t-1.6)/1.8)}
      else if(writing){hx=207+8*wave;hy=570+wave*5}
      else if(hold){hx=188;hy=578}
      const sx=x+37,sy=y+(handle||stamp?42:59),dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy);
      const bend=Math.min(43,Math.sqrt(Math.max(0,69*69-d*d/4)));
      const elbow=[(sx+hx)/2-dy*bend/d,(sy+hy)/2+dx*bend/d];
      line([[sx,sy],elbow],'#a94224',28);line([elbow,[hx,hy]],copper,23);
      if(pointing)line([[hx,hy],[hx+10,hy-19]],bright,9);
      if(stamp){rect(hx-7,hy-20,14,34,gold,4);rect(hx-22,hy+11,44,12,coral,3)}
      if(writing){line([[hx-9,hy-19],[hx+14,hy+27]],gold,6);line([[hx+14,hy+27],[hx+16,hy+32]],paper,3)}
      oval(hx,hy,12,12,bright);oval(hx+5,hy-7,7,6,bright);
      if(pull||handle)oval(hx,hy,6,6,gold);
    }
  }

  // Reject missing, clipped, silent and overlong takes. Never stretch a line into a hold.
  function mixVoice(clips){
    if(!Array.isArray(clips)||clips.length!==cues.length)throw Error('Supply 72 voice slots');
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
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete newsroom video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }
  root.PublicClaimsFilm=Object.freeze({
    id,width,height,fps,beat,duration,cues,narration,vtt,transcript,at,drawFrame,renderVisual,mixVoice,withVoice
  });
})(typeof window==='undefined'?globalThis:window);
