async function renderVisual(movie,logo,cues,progress=()=>{}){
    const root=window,width=1080,height=1920,fps=30,beat=3,duration=movie.duration;
    function drawFrame(ctx,t,logo){
      ctx.save();movie.drawFrame(ctx,t,logo);ctx.restore();
      const cue=cues.find(v=>t>=v.start&&t<v.end);
      if(!cue)return;
      ctx.save();ctx.fillStyle='#fff9eb';ctx.font='650 43px Segoe UI';ctx.textAlign='center';ctx.textBaseline='middle';
      cue.lines.forEach((s,j)=>ctx.fillText(s,540,1700+57*(j-(cue.lines.length-1)/2),980));ctx.restore()
    }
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
      if(!avc||keys[0]!==1||samples.length!==total)throw Error('Incomplete lesson video');
      return root.packVideo(samples,keys,avc,width,height,fps);
    } finally {if(encoder.state!=='closed')encoder.close()}
  }

async function encodeReview(movie,logo,cues,voice,media,progress){
 if(voice.length!==movie.duration*24000)throw Error('Audio length');
 if(cues.some((x,i)=>x.start<0||x.end>movie.duration||x.end<=x.start||(i&&cues[i-1].end>x.start)))throw Error('Cue timing');
 const visual=await renderVisual(movie,logo,cues,progress);
 return narratedMaster(media,visual,voice);
}
