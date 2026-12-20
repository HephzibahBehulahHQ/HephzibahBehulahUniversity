async function verifyFilmMarks(movie){
 const view=new DataView(movie.buffer,movie.byteOffset,movie.length);
 const prefix=new TextDecoder('latin1').decode(movie.slice(0,32000));
 const pos=name=>{const i=prefix.indexOf(name);if(i<4)throw Error(name);return i};
 const u=i=>view.getUint32(i);
 const config=pos('avcC'),sizes=pos('stsz'),sync=pos('stss');
 const count=u(sizes+12),keys=new Set(Array.from({length:u(sync+8)},(_,i)=>u(sync+12+4*i)));
 let match=[1,1];
 let offset=pos('mdat')+4,decoded=0,first,worst=[0,0],failure;
 const canvas=document.createElement('canvas');canvas.width=300;canvas.height=45;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 const decoder=new VideoDecoder({error:e=>failure=e,output:frame=>{
  try{
   ctx.drawImage(frame,74,114,300,112,0,0,150,28);
   ctx.drawImage(frame,84,1710,600,36,0,28,300,17);
   const pixels=ctx.getImageData(0,0,300,45).data;
   if(!first)first=pixels;
   for(const k of [0,1]){
    let diff=0,n=0,xy=0,xx=0,yy=0;
    for(let i=k?33600:0;i<(k?pixels.length:33600);i+=4){
     if(!k&&i%1200>=600)continue;
     diff+=Math.abs(first[i]-pixels[i]);n++;const x=first[i]-10,y=pixels[i]-10;xx+=x*x;yy+=y*y;xy+=x*y;
    }
    match[k]=Math.min(match[k],xy/Math.sqrt(xx*yy));
    if(diff/n>worst[k]){worst[k]=diff/n;if(k===1)window.worstFrame=[decoded,canvas.toDataURL()]}
   }
   decoded++;
  }finally{frame.close()}
 }});
 decoder.configure({codec:'avc1.420028',description:movie.slice(config+4,config-4+u(config-4))});
 for(let i=0;i<count;i++){
  while(decoder.decodeQueueSize>8&&!failure)await new Promise(r=>setTimeout(r,3));
  if(failure)throw failure;
  const length=u(sizes+16+i*4);
  decoder.decode(new EncodedVideoChunk({type:keys.has(i+1)?'key':'delta',timestamp:Math.round(i*1e6/30),data:movie.subarray(offset,offset+length)}));
  offset+=length;
 }
 await decoder.flush();decoder.close();
 return {count,decoded,worst,match,complete:offset===movie.length&&decoded===3840&&worst.every(x=>x<6)};
}