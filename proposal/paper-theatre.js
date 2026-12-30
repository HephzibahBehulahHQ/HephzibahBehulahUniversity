// Two original HBU paper theatre films. Draw into a 1080 x 1920 canvas.
// The production player adds the timed subtitles below the desk.
(function(root){
'use strict';
const ai=[
 ['A perfect score?','What happened to the answers?'],
 ['Four requests','East Library  /  evidence audit'],
 ['Regular hours','R1   •   Weekdays in April'],
 ['One exception','R2   •   Wednesday 16 April'],
 ['The return desk','R3   •   Staffed service'],
 ['When do we close?','Ticket 1   /   16 April'],
 ['Return at five?','Ticket 2   /   16 April'],
 ['The missed notice','Ticket 2   /   Evidence audit'],
 ['An outside slot?','Ticket 3   /   Two possible worlds'],
 ['When do we open?','Ticket 4   /   Check the exception'],
 ['Your turn','Count every definite answer'],
 ['Coverage','All questions in the denominator'],
 ['Grounded precision','Only definite answers count here'],
 ['A tempting fix','Watch what happens to coverage'],
 ['Did service improve?','Score the decisions independently'],
 ['Try Thursday','17 April   /   East staffed desk']
];
const ev=[
 ['Did the poem','promise Friday?'],
 ['Read all six verses','Psalm 1   /   A close reading'],
 ['Three actions','Verse 1   /   Parallel clauses'],
 ['A fixed sequence?','Verse 1   /   Test a reading'],
 ['What changes?','Verse 2   /   A positive practice'],
 ['Like a planted tree','Verse 3   /   Trace the comparison'],
 ['Which belongs?','Verse 3   /   Sort the evidence'],
 ['A reader’s addition','Verse 3   /   Scope'],
 ['The difficult line','Verse 3   /   Listen to the ending'],
 ['How specific?','Verse 3   /   The limits of a claim'],
 ['Two images','Verse 4   /   Trace the contrast'],
 ['Two ways','Verses 5–6   /   Read to the end'],
 ['Wisdom instruction','A working interpretation'],
 ['Friday is my goal','Distinguish two kinds of claim'],
 ['Your reading','Build a defensible argument'],
 ['Test your claim','Psalm 1   /   Return to the text']
];
const navy='#101d31', ink='#142339',gold='#ffd27b',paper='#fff2d6',teal='#65e4d1',orange='#ff9774';
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
function movie(bible){
 const beat=bible?10:9, duration=16*beat, id=bible?'EV201-M1-L1':'AI104-M3-L1';
 function drawFrame(c,t,logo,cover=false){
  const scene=Math.min(15,Math.floor(t/beat)),p=t%beat/beat,move=ease((p-.18)*2.6),wave=Math.sin(t*2.7),reveal=ease(p*5);
  const [title,sub]=(bible?ev:ai)[scene],accent=bible?gold:teal;
  function block(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function line(x,y,X,Y,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
  function word(s,x,y,size,col=paper,weight=750,max=460){
   c.fillStyle=col;c.font=weight+' '+size+'px "Segoe UI",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,max)
  }
  function card(x,y,w,h,col=paper){block(x-w/2+3,y-h/2+6,w,h,10,'#0004');block(x-w/2,y-h/2,w,h,10,col)}
  function tab(s,x,y,w,col=paper,size=19){card(x,y,w,45,col);word(s,x,y,size,ink,800,w-16)}
  function book(x,y,k){
   c.save();c.translate(x,y);c.scale(k,k);
   for(let j of [-1,1]){c.save();c.scale(j,1);c.rotate(-.08);block(0,-29,95,67,6,'#ad623e');block(0,-36,92,67,4,paper);for(let n=0;n<5;n++)line(10,-22+n*10,80,-22+n*10,2,'#ac8d67');c.restore()}c.restore()
  }
  function actor(x,y,other){
   const robot=other&&!bible, skin=other?'#c88057':bible?'#ae6242':'#88442e',j=other?-1:1,coat=other?(bible?'#2a827d':'#ed9742'):(bible?'#c04d38':'#187886');
   const surprise=[0,3,7,8,13].includes(scene)&&p>.25&&p<.78,blink=t%3.8<.13;
   c.save();c.translate(x,y+(robot?5:1.6)*wave);c.scale(j,1);
   block(-47,25,94,105,24,coat);block(-13,10,26,34,10,skin);
   line(-31,53,-52,92,23,coat);line(-52,92,-22,105,18,skin);
   const lift=(.5+.5*Math.sin(t*2.4+(other?2:0)))*.28+.67*ease(p*6)*ease((1-p)*5);
   line(33,50,68,70-50*lift,23,coat);line(68,70-50*lift,91,92-111*lift,16,robot?teal:skin);
   dot(91,92-111*lift,10,robot?teal:skin);line(91,92-111*lift,97,82-116*lift,7,robot?teal:skin);
   c.rotate((other?-.08:.04)+.06*wave);
   if(robot){
    line(0,-39,8,-66,5,gold);dot(8,-66,7,teal);block(-48,-47,96,81,27,gold);block(-41,-39,82,65,21,ink);
   }else{
    dot(-5,-16,48,'#281b28');if(!other)dot(-27,-56,26,'#281b28');
    dot(-40,-1,9,skin);block(-36,-49,77,83,31,skin);
    for(let i=0;i<6;i++)dot(-32+i*13,-41-Math.sin(i*.62)*10,13,'#281b28');
    dot(-36,10,4,gold);
    if(other)block(-24,17,55,18,9,'#43252a');
   }
   for(let e of [-13,21]){
    if(!blink){dot(e,-5,7,robot?teal:paper);dot(e+2,-7,4,navy);dot(e+3,-9,1.3,paper)}else line(e-6,-4,e+6,-4,3,navy);
    line(e-7,-19-(surprise?5:0),e+6,-20+(surprise?2:0),3,robot?gold:'#311b1c');
   }
   if(surprise){dot(5,13,6,robot?teal:ink);word('!',57,-41+3*wave,33,gold)}
   else {line(-4,10,4,14,3,paper);line(4,14,14,9,3,paper)}
   c.restore()
  }
  function trophy(x,y,k){
   c.save();c.translate(x,y);c.scale(k,k);
   for(let j of [-1,1]){dot(j*49,-22,30,gold);dot(j*49,-22,21,navy)}
   block(-9,0,18,65,4,gold);block(-47,-58,94,95,40,'#edab44');block(-52,-60,104,15,7,gold);
   block(-34,55,68,14,4,orange);word('★',0,-10,42,ink);c.restore()
  }
  function clock(x,y,hour,r){
   dot(x,y,r+5,gold);dot(x,y,r,paper);
   for(let n=0;n<12;n++)dot(x+(r-9)*Math.sin(n*Math.PI/6),y-(r-9)*Math.cos(n*Math.PI/6),2,ink);
   let a=hour*Math.PI/6;line(x,y,x+Math.sin(a)*r*.55,y-Math.cos(a)*r*.55,6,ink);line(x,y,x,y-r*.74,3,ink);dot(x,y,5,'#dc623a')
  }
  function tree(x,y,k){
   c.save();c.translate(x,y);c.scale(k,k);
   for(let a=0;a<3;a++)line(-94,56+a*10,100,56+a*10,5,'#53b6ca');
   for(let j of [-1,1]){line(0,30,j*40,52,6,'#cb764e');line(0,10,j*42,-45,10,'#b1633e')}
   line(0,40,0,-74,15,'#cb764e');
   c.rotate(wave*.025);
   for(let j=0;j<7;j++){let x=Math.cos(j*1.1)*46,y=-69+Math.sin(j*1.1)*30;dot(x,y,37,j%2?'#2a9279':'#58b582');dot(x+10,y-3,6,gold)}
   c.restore()
  }
  c.save();if(!cover)c.scale(2,2);
  let sky=c.createLinearGradient(0,0,0,960);sky.addColorStop(0,bible?'#241939':'#0a1c38');sky.addColorStop(.63,bible?'#b76337':'#2e727f');sky.addColorStop(1,navy);block(0,0,540,960,0,sky);
  for(let j=0;j<2;j++)for(let r=0;r<6;r++){
   const x=j*434,y=165+r*95;block(x,y,106,88,0,'#1b2435');
   for(let k=0;k<8;k++){let h=44+((k*17+r*21)%32);block(x+13*k,y+82-h,11,h,2,['#6d4041','#365469','#ab7346','#16696b'][(k+r+j)%4]);block(x+13*k,y+88-h,11,3,0,'#ffe5ac66')}
   block(x,y+83,106,7,0,'#754332')
  }
  for(let n=0;n<26;n++)dot((17+n*79+t*4)%540,145+(n*53+600-t*2%600)%600,1+n%2,'#ffe09677');
  block(26,158,488,365,23,'#0004');block(26,152,488,365,23,'#c6864a');block(31,157,478,355,20,navy);
  if(!cover){
   c.drawImage(logo,13,23,106,38);word('HEPHZIBAH BEHULAH UNIVERSITY',311,35,15,paper,800);word(id+'    /    '+(bible?'BIBLICAL STUDIES':'ARTIFICIAL INTELLIGENCE'),311,55,12,accent);
   word(title,270,111,36,paper,850);word(sub,270,192,22,accent,700,432)
  }
  c.save();c.translate(0,12*(1-reveal));c.globalAlpha=.35+.65*reveal;
  if(!bible){
   if(scene===0){trophy(270,315-20*move,1);tab('100%  /  of what?',270,435,260,gold,24)}
   if(scene===1){clock(270+30*Math.sin(t*3)*(1-move),290,10,49);for(let n=0;n<4;n++)tab('#'+(n+1),125+97*n,405-20*ease(p*6-n),80,teal)}
   if([2,3,7,9,15].includes(scene)){
    const early=scene===3||scene===7,open=scene===9;
    clock(157,318,open?9:early?18-4*move:scene===15?17:18,68);
    word(open?'OPEN':scene===15?'THURSDAY':'CLOSE',369,275,17,accent);
    word(open?'09:00':scene===15?'17:00':early&&move>.45?'14:00':'18:00',369,325,41);
    tab(['','', 'R1   /   09:00 – 18:00','R2   /   closes at 14:00','','','','17:00 is 3 hours late','','R2 keeps opening time','','','','','','Which records apply?'][scene],270,439,372,early?gold:teal,22)
   }
   if(scene===4||scene===6){
    block(108,235,190,152,5,'#558b96');block(118,245,170,142,1,'#06203c');
    const x=scene===4?209:412-89*move;
    block(x-50,319,100,66,3,'#9b5335');block(x-59,310,118,16,5,gold);word('DESK',x,349,17);
    block(118,245,170,142*(scene===4?move:1),2,'#ac593e');if(scene===6||move>.78)word('CLOSED',203,281,22);
    tab(scene===4?'Desk follows room hours':'17:00  /  Assistant says yes',270,444,377,scene===4?teal:orange)
   }
   if(scene===5){tab('R2   /   closes at 14:00',270,264,362,gold);word('14:00',270,345,57);tab('✓   Supported',270+80*(1-move),437,263,teal,24)}
   if(scene===8){
    for(let i=0;i<2;i++){let x=160+220*i;card(x,311,172,140,'#d68c68');for(let j=0;j<4;j++)line(x-80,270+j*28,x+80,270+j*28,2,'#814a39');if(!i)block(x-51,299,102,19,6,navy);word(i?'No slot':'Slot',x,408,20)}
    word('R3 leaves this open',270,467,24,teal)
   }
   if(scene>=10&&scene<=14){
    let shift=scene===13?move:scene===14?1:0;
    for(let i=0;i<4;i++){if(i===1&&scene===13&&p>.06&&move<1)continue;let x=120+100*i,y=279+(i>=2?59:i===1?59*shift:0)-((scene===11&&i<2)||(scene===12&&i===0)?15*move:0);card(x,y,82,72,i===0?teal:i===1&&shift<.5?orange:paper);word('#'+(i+1),x,y-11,19,ink);word(i>=2||i===1&&shift>=.5?'Decline':'Answer',x,y+13,13,ink)}
    const labels=['Which gave an answer?','2 / 4   =   50%','1 / 2   =   50%',shift>.5?'1 / 1   =   100%':'1 / 2   =   50%','Still 2 correct decisions'];
    word(labels[scene-10],270,425,28,gold);
    word(['Count the incorrect one too','Definite answers / all requests','Supported / definite answers',shift>.5?'Coverage falls to 1 / 4':'Coverage is 2 / 4','Fix tickets 2 and 4'][scene-10],270,466,18,teal)
   }
  }else{
   if([0,5,10,13].includes(scene)){
    tree(183,360,.96);if(scene===10){for(let i=0;i<19;i++){let x=280+(i*49+t*50)%200,y=260+i*9+wave*17;line(x,y,x+8,y-5,3,gold)}word('Chaff',387,454,21)}
    else if(scene===5){word('Water',379,278,23);word('Fruit in season',379,334,23,gold);word('Leaf',379,390,23)}
    else{let x=scene===13?241+141*move:384;card(x,327+wave*5,163,122);word('FRIDAY',x,305+wave*5,26,ink);word(scene===0?'?':'My plan',x,350+wave*5,30,'#a03729');word(scene===0?'Where is the date?':'A goal I chose',270,470,21,gold)}
   }
   if(scene===1||scene===12){for(let i=0;i<6;i++){let x=105+66*i;card(x,312+31*(1-ease(p*9-i)),58,116,(i===0||i===5)?gold:paper);word(i+1,x,310+31*(1-ease(p*9-i)),25,ink)}word('Opening   →   Two ways   →   Ending',270,437,20,teal)}
   if(scene===2||scene===3){
    for(let i=0;i<3;i++){const x=138+132*i;card(x,321+17*(1-move)*i,116,132,paper);if(i===2){line(x-19,280,x-19,333,6,ink);line(x-19,311,x+18,311,6,ink);line(x+18,311,x+18,333,6,ink)}else{dot(x,279,9,ink);line(x,292,x,313,6,ink);for(let j of [-1,1]){line(x,311,x+j*(i?5:19),334,5,ink);line(x,296,x+j*13,307,4,ink)}}word(['Walk','Stand','Sit'][i],x,365,19,ink)}
    word(scene===2?'Notice the changing verbs':'Parallel refusals',270,454,23,teal)
   }
   if(scene===4){dot(140+260*move,264-27*Math.sin(move*Math.PI),29,gold);if(move>.53)dot(151+260*move,255-27*Math.sin(move*Math.PI),27,navy);book(270,374,1.3);word('Reflection by day and night',270,465,22)}
   if(scene===6||scene===7){
    if(scene===7){word('TEXT',161,256,17,teal);word('INFERENCE',375,256,17,gold)}else word('Which detail comes from Mara?',270,249,21,gold);
    for(let i=0;i<3;i++){let u=scene===7?move:0;tab(['Water','Seasonal fruit','Leaf'][i],161+(i===1?209:0)*(1-u),310+i*60+(i===1?-60*(1-u):0),176,paper,17)}
    if(scene!==7||move===1)tab('Deadline?',370,430-100*(scene===7?move:0),176,scene===7&&move>.45?gold:paper,18)
   }
   if(scene===8||scene===9){book(270,306,1.3);tab('Prosperity',270,385,320,gold,24);word(scene===8?'Account for the whole verse':'Project?   Price?   Deadline?',270,459,22)}
   if(scene===11){for(let j of [-1,1]){line(270,447,270+135*j*move,447-136*move,12,j===1?gold:teal);tab(j===1?'Judgment':'Community',270+112*j,268,192,j===1?gold:teal)}word('Two ways',270,475,18)}
   if(scene===14||scene===15){for(let i=0;i<(scene===15?3:2);i++)tab(['1    Observation','2    Interpretation','3    Challenge'][i],270+30*(1-ease(p*6-i)),275+i*78,313,[paper,teal,gold][i],22);word('Which words support your claim?',270,479,18)}
  }
  c.restore();
  const handling=scene===0||scene===13||scene===14;
  actor(136+10*wave+(handling?24:0),621,false);actor(405-9*wave-(handling?24:0),622,true);
  if(!bible&&scene>=10&&scene<=14){
   // A hand carries the changed ticket from the desk into the refusal group.
   if(scene===13&&move<1){
    const u=ease((p-.06)*2);
    c.save();c.translate(313-93*u,599-261*u);c.rotate(.22*Math.sin(Math.PI*u));
    tab('#2',0,0,66,orange,19);c.restore();
   }
  }
  if(bible&&scene===7){
   const u=ease((p-.06)*2);
   if(u<1)tab('Friday',211+159*u,595-265*u,96,gold,17)
  }
  block(0,716,540,80,4,'#814a35');block(0,716,540,10,4,'#d29560');
  if(bible)book(270,717,.79);else if([0,13,14].includes(scene))trophy(267,681-40*(scene===14?1-move:move),.62);
  else{card(270,691+wave*4,118,69,paper);word(scene<5?'EAST':'AUDIT',270,689+wave*4,17,ink)}
  block(0,754,540,206,0,navy);
  word('HBU    /    '+(bible?'EVANGELIST':'AI'),118,936,14,gold);
  word('Hephzibah Behulah University',390,936,13,paper);
  block(26,773,488,3,1,'#314055');block(26,773,488*t/duration,3,1,accent);
  c.restore()
 }
 function drawCover(c,logo){
  c.save();c.fillStyle=navy;c.fillRect(0,0,1280,720);c.scale(1.05,1.05);c.translate(340,-197);drawFrame(c,5,logo,true);c.restore();
  c.fillStyle=navy;c.fillRect(0,542,1280,178);c.fillStyle=gold;c.font='900 89px Segoe UI';c.textAlign='center';c.fillText(bible?'PSALM 1  /  FRIDAY?':'100% RIGHT?',640,661);
  c.drawImage(logo,46,65,257,92);c.fillStyle=paper;c.font='800 52px Segoe UI';c.fillText(bible?'THE POEM':'AI AUDIT',171,291);c.fillText(bible?'A DATE?':'1 OF 1',1114,291)
 }
 return Object.freeze({duration,id,drawFrame,drawCover})
}
root.LibraryFilm=movie(false);root.PsalmFilm=movie(true)
})(window);
