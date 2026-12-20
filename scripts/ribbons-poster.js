function ribbonPoster(logo,ep){
  const c=document.createElement('canvas');c.width=1080;c.height=1920;
  const g=c.getContext('2d');g.scale(2,2);
  const bg=g.createRadialGradient(284,455,40,265,430,530);
  bg.addColorStop(0,'#396dbd');bg.addColorStop(.58,'#13234f');bg.addColorStop(1,'#030e21');
  g.fillStyle=bg;g.fillRect(0,0,540,960);
  for(let i=0;i<80;i++){
    const x=(i*173)%540,y=(i*397)%960;
    g.strokeStyle='#66edeb25';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+60,y-60);g.lineTo(x+95,y-60);g.stroke();
  }
  g.drawImage(logo,30,35,180,180*logo.naturalHeight/logo.naturalWidth);
  function type(text,y,size,color='#f5fbff'){
    g.fillStyle=color;g.textAlign='center';g.font='900 '+size+'px Arial';g.fillText(text,270,y,470);
  }
  g.fillStyle='#ffdc78';g.font='bold 17px Arial';g.fillText('EE101   /   04',380,80);
  type("CAN BOTH",210,75);
  type("BE RIGHT?",290,77,"#ffdc78");
  const frame=document.createElement("canvas");frame.width=1080;frame.height=1920;
  drawFrame(frame.getContext('2d'),75,ep,logo);
  g.save();g.beginPath();g.roundRect(25,327,490,387,30);g.clip();
  g.drawImage(frame,57,466,885,700,25,327,490,387);g.restore();
  type("4.00 V   vs   4.10 V",790,43,"#63f6da");
  type("PIP  +  ZURI",846,24);
  type("HEPHZIBAH BEHULAH UNIVERSITY",917,18,"#ffdc78");
  return c;
}