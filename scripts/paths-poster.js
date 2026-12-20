function pathsPoster(logo){
  const c=document.createElement('canvas');c.width=1080;c.height=1920;
  const g=c.getContext('2d');g.scale(2,2);
  const bg=g.createRadialGradient(284,455,40,265,430,530);
  bg.addColorStop(0,'#a5465d');bg.addColorStop(.58,'#44264d');bg.addColorStop(1,'#030e21');
  g.fillStyle=bg;g.fillRect(0,0,540,960);
  for(let i=0;i<80;i++){
    const x=(i*173)%540,y=(i*397)%960;
    g.strokeStyle='#66edeb25';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+60,y-60);g.lineTo(x+95,y-60);g.stroke();
  }
  g.drawImage(logo,30,35,180,180*logo.naturalHeight/logo.naturalWidth);
  function type(text,y,size,color='#f5fbff'){
    g.fillStyle=color;g.textAlign='center';g.font='900 '+size+'px Arial';g.fillText(text,270,y,470);
  }
  g.fillStyle='#ffdc78';g.font='bold 17px Arial';g.fillText('EE101   /   03',380,80);
  type('SAME PARTS.',188,58);
  type('4.5× THE',269,82,'#ffdb75');
  type('CURRENT?',351,84,'#ffdb75');
  g.save();g.translate(270,540);g.rotate(.08);g.translate(-270,-540);
  const box=(x,y,w,h,r,color)=>{g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  g.shadowColor='#041328';g.shadowBlur=40;g.shadowOffsetY=20;
  box(63,407,414,253,38,'#ee9133');g.shadowBlur=g.shadowOffsetY=0;
  box(63,395,414,253,38,'#ffd163');box(80,410,380,221,24,'#0d2136');
  type('D C    /    A M M E T E R',455,17,'#90d7dc');
  type('9 mA',558,95,'#ffc8cf');
  for(let i=0;i<20;i++)box(107+i*16.5,585,12,18,2,i<20?'#71efda':'#365164');
  g.restore();
  type('2 mA  →  9 mA',762,48);
  type('SERIES OR PARALLEL?',811,29,'#80f4df');
  type('HEPHZIBAH BEHULAH UNIVERSITY',904,18,'#ffdb75');
  return c;
}