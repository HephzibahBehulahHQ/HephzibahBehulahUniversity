function campusLife(g,sec,ep,logo){
 const {sin,cos,PI,abs}=Math,W=1672,H=941,phase=ep.starts.findLastIndex(x=>sec>=x),t=sec-ep.starts[phase],dur=ep.lengths[phase];
 const mix=(a,b,k)=>a+(b-a)*k;
 const box=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 const dot=(x,y,a,b,c)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,2*PI);g.fillStyle=c;g.fill()};
 const path=(p,c,w)=>{g.beginPath();for(let [x,y] of p)g.lineTo(x,y);if(w){g.lineJoin=g.lineCap='round';g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};
 const paint=(x,y,s,a,f)=>{g.save();g.translate(x,y);g.scale(s,s);g.rotate(a);f();g.restore()};
 const txt=(s,x,y,sz,c='#fff6df',max=900)=>{g.font='bold '+sz+'px Arial';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y,max)};
 const ink='#161929',cream='#fff0c8',aqua='#77dcca',orange='#ed7545',sun='#ffc851';
 const color=(x,y,yy,a,b)=>{let l=g.createLinearGradient(x,y,x,yy);l.addColorStop(0,a);l.addColorStop(1,b);return l};
 function walker(x,y,s,k,c){
  paint(x,y,s,0,()=>{
   path([[0,0],[12,-2],[39,13],[25,12]],'#1b152f62');
   for(let j of [-1,1])path([[0,-10],[3*j*sin(k),-4],[5*j*sin(k),-Math.max(0,2*j*cos(k))]],ink,2.4);
   box(-3,-19,7,10,c,2);dot(0,-21,3.2,3.6,'#392528');
   path([[-3,-17],[-4,-13],[-5+4*sin(k),-10]],c,1.8);
  })
 }
 function aerial(){
  g.drawImage(scenery[0],0,0,W,H);
  // Project a flying flock at varying depths, keeping the skyline stationary.
  for(let j=0;j<20;j++){
    const z=1550-((sec*64+j*75)%1480);
    const x=815+(Math.sin(j*61)*530+(sec%150-14)*36)*760/z,y=321-(174+100*sin(j*91))*730/z;
    const flap=sin(j+sec*(4+j%4*.25))*6;
    if(x<-40||x>1720||y<0)continue;
    paint(x,y,820/z,.13*sin(j+sec),()=>{
      for(let d of [-1,1])path([[0,0],[d*7,-2+flap*.6],[d*14,flap*1.25],[d*7,flap*.6],[0,2]],'#282129');
      dot(0,1,1.6,3,'#211d26')
    })
  }
  for(let j=0;j<65;j++){
   let f=(j*.618+sec*.016*(j%2?1:-1)+4)%1,x=852+(j%3?1:-1)*(104+f*128+sin(j*3.1)*(17+f*43));
   walker(x,465+453*f,.19+f*.79,sec*6+j,[cream,orange,ink,'#477599','#ab3b27'][j%5])
  }
  for(let j=0;j<90;j++){
   let p=(j*.728+sec*.042)%1,x=853+sin(j*1.7)*(32+33*p);
   dot(x,483+p*421,(1.8+1.6*sin(j+sec*3))*(1+p),.65,'#fff6d284')
  }
  for(let j=0;j<8;j++){
    let x=185+74*sin(sec*.36+j*.74)+j*12,y=623+j*7+18*cos(sec*.4+j);
    walker(x,y,.37,sec*10+j,j%2?orange:cream)
  }
  // Arcing fountain jets in the central reflecting pool
  for(let j=0;j<4;j++){
    const cy=583+85*j;
    for(let n=0;n<36;n++){
      const v=(sec*1.25+n/36)%1;
      for(let d of [-1,1]){let dx=d*(15+j*6)*v,dy=-4*v*(1-v)*(22+j*6);dot(852+dx,cy+dy,.8+j*.14,1.3,'#e2feffb5')}
    }
  }
  const p=sec%30;
  if(p<15)for(let j of [-1,1]){
    let f=(p+j*.9+20)%16/16,x=835+j*(100+f*550),y=84+524*f;
    paint(x,y,.5+1.55*f,.2*j,()=>{
      const k=sin(sec*3.7+j)*20;
      for(let m of [-1,1]){
       path([[0,1],[14*m,-12+k*.6],[39*m,1+k],[18*m,-5+k*.55],[2*m,7]],'#3c3540');
       path([[0,1],[14*m,-12+k*.6],[34*m,k],[12*m,-7+k*.6]],'#fbe5be')
      }
      dot(0,4,4,9,'#feeee0')
    })
  }
 }
 function actor(x,y,s,person,walk,gesture,face=1){
  const skin=person===0?'#874326':person===1?'#ca794f':'#9e5639',shirt=[aqua,orange,'#465888'][person];
  let stride=walk?sin(sec*6+person*PI*.7):0,bounce=walk?abs(cos(sec*6))*5:sin(sec*2)*2;
  dot(x,y+3,72*s,10*s,'#130d2949');
  paint(x,y,s,0,()=>{
   g.scale(face,1);
   for(let j of [-1,1]){
    let a=j*stride,dx=23*j+62*a;
    path([[21*j,-148+bounce],[20*j+40*a+18,-74+abs(stride)*11],[dx,-12-(walk?Math.max(0,-a)*18:0)]],j===1?'#253656':'#1a263e',28);
    box(dx-14,-17-(walk?Math.max(0,-a)*18:0),48,16,cream,8)
   }
   g.translate(0,bounce);
   if(walk)box(-66,-259,60,106,'#522e47',18);
   box(-44,-265,91,137,color(0,-240,-122,shirt,'#273451'),27);
   box(-12,-287,32,36,skin,11);
   const hair=person===1?'#522924':'#26182c';
   paint(5,-310,1,.08*sin(sec*2+person),()=>{
    dot(-3,-14,48,50,hair);if(person===0){dot(-21,-53,33,27,hair);for(let n=0;n<10;n++)dot(-27+26*cos(n),-48+16*sin(n),16,16,hair)}
    dot(7,2,41,46,skin);dot(-32,5,11,11,skin);
    path([[-36,-2],[-46,-32],[-22,-51],[18,-56],[45,-31],[11,-36],[-11,-14],[-27,-21],[-26,4]],hair);
    for(let j of [0,1]){
     let x=6+j*29;
     dot(x,0,7,abs(sin(sec*1.9+person))<.055?1:9,cream);dot(x+2,1,4,5,ink);
     path([[x-8,-14],[x+5,-17+3*sin(sec*2)]],ink,3)
    }
    if(person===2){for(let j of [6,35]){g.strokeStyle=ink;g.lineWidth=3;g.beginPath();g.arc(j,0,13,0,2*PI);g.stroke()}}
    if(phase===12&&t<3)dot(20,25,7,10,ink);else path([[8,21],[16,26+sin(sec*5)*3],[27,21]],cream,3)
   });
   for(let j of [1,-1]){
    let handX=22*j+49-j*stride*52,handY=-142+j*stride*15;
    if(gesture&&j===1){handX=125+11*sin(sec*2);handY=-234-gesture*49+16*sin(sec*2)}
    let ex=j*46+13-j*stride*20,ey=-188;
    if(gesture&&j===1){ex=78;ey=-219-gesture*8}
    path([[j*35,-235],[ex,ey],[handX,handY]],skin,21);
    path([[j*35,-235],[ex,ey]],shirt,30);
    dot(handX,handY,13,12,skin);
   }
  })
 }
 function ball(x,y,r,spin){
  paint(x,y,r/36,spin,()=>{dot(0,0,36,36,cream);for(let j=0;j<5;j++){let a=j*2*PI/5;dot(31*cos(a),31*sin(a),5,5,ink);path([[10*cos(a),10*sin(a)],[31*cos(a),31*sin(a)]],ink,1.5)}
   path(Array.from({length:5},(_,i)=>[14*cos(i*PI*.4),14*sin(i*PI*.4)]),ink)})
 }
 function classroom(){
 const cour=phase===2||phase===3,library=[4,5,8,9].includes(phase),pitch=phase===6||phase===7;
 let x=library||(!cour&&!pitch)?836:0,y=pitch||(!cour&&!library)?471:0;
 g.drawImage(scenery[1],x+3,y+3,830,464,0,0,W,H);
 if(cour){
  for(let n=0;n<16;n++){let f=(n*.67+sec*.04)%1;walker(587+(n%6)*99+f*72,613+190*f,2.4+3*f,sec*6+n,[aqua,cream,ink][n%3])}
  let walk=(sec-ep.starts[2])/(ep.starts[4]-ep.starts[2]);
  actor(45+1350*walk,826,1.31,1,true,0);
  actor(248+1350*walk,886,1.46,0,true,phase===3?1:0);
  for(let j=0;j<26;j++){let p=(j*.16+sec*.116)%1;paint(((j*73+sec*43)%1820)-80+38*sin(p*9),950*p,.4+p,sec+j,()=>dot(0,0,10,3,j%2?'#e78221':'#a73e10'))}
 }else if(library){
   actor(453,904,1.8,0,false,0);actor(1214,903,1.8,1,false,.3,-1);
   box(145,664,1382,53,'#552416',6);path([[145,666],[288,584],[1383,584],[1527,666]],'#b6713b');
   for(let p of [195,1437])box(p,711,39,230,'#542915');
   if(phase===4||phase===5){
    for(let n=0;n<4;n++)box(297+n*6,636-29*n,203,26,['#386969','#a14b32','#6c4254','#184d5d'][n],5);
    for(let j of [-1,1])paint(815,613,1,j*.13,()=>{box(j===1?0:-220,-167,220,174,'#7c3026',7);box(j===1?0:-210,-176,210,171,cream,6);
      if(phase===5){txt(j===1?'Leo':'Ada',j*105,-117,32,ink);txt(j===1?'s=8, f=4':'s=6, f=2',j*105,-48,32,ink)}
      else {for(let n=0;n<5;n++)path([[j*35,-142+n*25],[j*184,-142+n*25]],'#865f42',5)}});
    if(phase===4)paint(815,614,1,0,()=>{let x=202*cos(t*1.1);path([[0,0],[x,-50*abs(sin(t*1.1))],[x,-165-32*abs(sin(t*1.1))],[0,-174]],'#fff9e6')})
   }else{
     box(553,285,562,342,ink,18);box(530,623,608,22,'#acb7bd',9);
     if(phase===8){
       g.drawImage(scenery[1],3,474,830,464,568,300,532,296);
       const k=Math.min(1,t/4.5);ball(630+405*k,524-69*sin(PI*k),15,12*k);
       box(587,565,483,7,'#eee');box(587,565,k*402,7,'#e63035');
       box(788,406,90,58,'#e53037',14);if(t<4.5)path([[821,418],[821,452],[850,436]],'#fff');else for(let j of [-1,1])box(829+j*10,419,8,30,'white')
     }else{
       box(567,302,534,305,'#e9f4f3',8);box(598,328,466,54,'white',20);
       txt('Prior model'.slice(0,Math.floor(t*8)),794,365,31,ink);
       for(let j=0;j<3;j++)if(t>2+j*1.4)txt(['pₐ ~ Beta(1, 1)','pₗ ~ Beta(1, 1)','Independent priors'][j],804,433+j*59,32,'#105455');
       dot(1026,356,13,13,ink);dot(1026,356,9,9,cream);path([[1036,367],[1047,378]],ink,5)
     }
   }
 }else if(pitch){
   const f=Math.min(1,t/4.5),miss=phase===7;
   let a=miss?1-f:f;const px=miss?1280-1320*f:358+922*a;
   actor(293,799,1.04,0,f<.25,miss&&f===1?1:0);
   actor(1360,790,1.07,1,f>.8,0,-1);
   dot(px,791+(miss?78*f:0),35,8,'#25163780');ball(px,762-(miss?-78*f:0)-abs(sin(f*PI*2))*95*(1-f),29,px/31);
   if(t>4.65){box(625,196,420,102,'#09162ae0',18);txt(miss?'Miss   L(p) ∝ 1 − p':'Pass   L(p) ∝ p',835,262,36,cream)}
 }else{
   actor(374,831,1.43,2,false,1);
   const A=x=>252*x**6*(1-x)**2,L=x=>6435*x**8*(1-x)**4;
   const C=x=>6435*(x**9/9-4*x**10/10+6*x**11/11-4*x**12/12+x**13/13);
   const teal='#64efdf',amber='#ffca6b',title=['Bayesian updating','Posterior densities','Probability of superiority','Weight by Leo’s CDF','Posterior comparison'][phase-10];
   box(575,175,870,429,'#092922f2',16);txt(title,1010,222,41,cream,815);
   const X=x=>660+700*x,Y=y=>466-50*y;
   for(let j=0;j<=4;j++){let x=X(j/4);path([[x,295],[x,466]],'#33615b',2);txt(['0','0.25','0.50','0.75','1'][j],x,494,21,cream)}
   path([[660,286],[660,466],[1360,466]],cream,3);
   let k=Math.min(1,t/3.3);
   function graph(fn,end,color,fill=false){
     const pts=Array.from({length:201},(_,i)=>[X(end*i/200),Y(fn(end*i/200))]);
     if(fill)path([[X(0),466],...pts,[X(end),466]],color);
     else path(pts,color,5);
   }
   if(phase===10){graph(()=>1,1,'#a5aead');txt('Prior   Beta(1, 1)',820,266,27,cream)}
   if(phase>=13){graph(x=>A(x)*C(x),k,'#ffd56c80',true);graph(x=>A(x)*C(x),k,amber)}
   graph(A,phase===10?k:1,teal);
   if(phase===11||phase===12)graph(L,phase===11?k:1,amber);
   txt('Ada   Beta(7, 3)',phase===10?1180:825,266,28,teal);
   if(phase>10)txt(phase<13?'Leo   Beta(9, 5)':'fₐ(x) × Fₗ(x)',1190,266,28,amber);
   if(phase===12){let x=.63+.16*sin(t*1.35);graph(L,x,'#ffb74e52',true);path([[X(x),292],[X(x),466]],cream,3)}
   if(phase===13)path([[X(k),302],[X(k),466]],cream,2);
   txt(['Beta(α + s, β + f) = Beta(7, 3)','p = pass completion probability','P(pₐ > pₗ | data) = ?','∫₀¹ fₐ(x) Fₗ(x) dx',t<3?'∫₀¹ fₐ(x) Fₗ(x) dx':'P(pₐ > pₗ | data) ≈ 0.628'][phase-10],1010,563,39,sun,816);
   if(phase===12){actor(1276,1124,1.32,1,false,0,-1);actor(734,1138,1.42,0,false,1)}
 }
 }
 g.save();g.scale(g.canvas.width/W,g.canvas.height/H);
 if(phase<2||phase===15)aerial();else classroom();
 if((sec>=4&&sec<17)||(sec>=122&&sec<131)){
  const end=sec>=122,start=end?122:4,len=end?9:13;
  const seconds=sec-start,alpha=Math.min(1,seconds/1.1,(len-seconds)/1.1);
  g.save();g.globalAlpha=alpha;
  const panels=end?[3,4,5]:[0,1,2],labels=['Electronics','Programming & AI','Cybersecurity','Economics','Biblical studies','Public policy'];
  for(let n of panels){
   const j=n%3,X=j*W/3;
   const cropWidth=465/941*W/3;
   const focus=[.34,.42,.71,.40,.39,.39][n];
   const offset=Math.min(W/3-cropWidth-3,Math.max(3,focus*W/3-cropWidth/2));
   g.drawImage(scenery[2],X+offset,end?473:2,cropWidth,465,X,0,W/3,H);
   const v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'#0611249c');v.addColorStop(.38,'#06112408');v.addColorStop(1,'#031022f5');
   box(X,0,W/3,H,v);
   const q=Math.min(1,Math.max(0,(seconds-.45-j*.45)/1.3));
   box(X+65,712,425*q,4,sun);
   if(q>0){g.save();g.globalAlpha*=q;txt(labels[n],X+278,682+18*(1-q),42,cream,515);g.restore()}
   if(n===0){const points=Array.from({length:180},(_,i)=>[X+80+i*2.2,795+36*sin(.092*i-sec*3)]);path(points,aqua,4)}
   if(n===1){txt('model.predict(X_test)'.slice(0,Math.floor(seconds*5)),X+278,805,32,aqua)}
   if(n===2){for(let i=0;i<5;i++){let x=X+100+i*88,y=786+22*cos(i*2);path([[x,y],[X+278,843]],'#8beaffb0',3);dot(x,y,7+2*sin(sec*3+i),7+2*sin(sec*3+i),aqua)}dot(X+278,843,10,10,sun)}
   if(n===3){for(let i=0;i<12;i++){let h=(28+i*5+12*cos(i*3))*Math.min(1,Math.max(0,seconds-i*.17));box(X+100+i*30,837-h,19,h,aqua)}}
   if(n===4)txt('Luke 10   •   Text and context',X+278,805,28,aqua);
   if(n===5)txt('Evidence   →   Debate   →   Vote',X+278,805,28,aqua);
   if(j)box(X-2,0,4,H,'#031022');
  }g.restore()
 }
 let cut=Math.max(0,1-Math.min(t,dur-t)/.38);
 if(phase===0||phase===1&&t<1||phase===15&&t>dur-1)cut=0;
 if(cut>0)box(0,0,W,H,'rgba(3,14,30,'+cut+')');
 g.drawImage(logo,32,25,196,196*460/1280);
 box(1217,30,421,49,'#061322bf',12);txt('Hephzibah Behulah University',1428,63,25,cream,403);
 g.restore()
}
function score(speech,starts){
 const sr=24000,out=new Float32Array(132*sr);
 const chords=[[146.83,220,293.66,349.23],[116.54,174.61,233.08,293.66],[130.81,196,261.63,329.63],[110,164.81,220,329.63]];
 function note(t,f,len,vol,soft=false){
   for(let n=0;n<sr*len&&Math.round(t*sr)+n<out.length;n++){
     let s=n/sr,ph=s*f*Math.PI*2;
     const env=soft?Math.sin(s/len*Math.PI)**2:Math.min(1,s*100)*Math.exp(-5*s/len)*(1-s/len);
     out[Math.round(t*sr)+n]+=vol*env*(Math.sin(ph)+.25*Math.sin(ph*2.002)+.085*Math.sin(ph*3));
   }
 }
 for(let bar=0;bar<33;bar++){
   let chord=chords[bar===32?0:bar%4];
   chord.forEach((f,j)=>note(bar*4,f*.5,4,.015,true));
   [0,2,1,3,2,1,3,2].forEach((j,k)=>{if(bar===32&&k>2)return;note(bar*4+k*.5,chord[j]*(k%3===0?2:1),1.9,k%2?.014:.026)});
 }
 for(let [i,time] of starts.entries()){
   note(time,587.33,1.3,.035);note(time+.09,880,1.1,.017);
   let v=speech[i];if(v.length>(starts[i+1]??132)*sr-time*sr-6000)throw Error('voice overlap '+i);
   for(let n=0;n<v.length;n++)out[time*sr+4800+n]+=.9*v[n];
 }
 for(let n=0;n<out.length;n++)out[n]=Math.max(-.99,Math.min(.99,out[n]))*Math.min(1,(out.length-n)/24000);
 return out
}