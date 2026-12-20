(() => {
  'use strict';
  const f=window.StudyHallFilm;
  const $=id=>document.getElementById(id);
  const ctx=document.querySelector('canvas').getContext('2d');
  const player=document.querySelector('video');
  const logo=new Image(), clips=f.cues.map(()=>null);
  const say=text=>{$('message').textContent=text};
  let voice,stop=false,frame=0,audio,sound,media,busy=false;
  const sources=f.cues.map(()=>''),rate=24000;
  if(f.duration!==168||f.beat!==4||f.cues.length!==42||
     f.narration.some((slot,i)=>!slot||slot.start!==i*4+.1||slot.limit!==3.8))throw Error('Check EV104 timing');
  function lock(value){
    busy=value;
    for(const id of ['speak','cue','play','take'])$(id).disabled=value;
    $('progress').value=clips.filter(Boolean).length;
    $('render').disabled=value||clips.includes(null);
    $('speak').disabled=value||!clips.includes(null);
  }
  function invalidate(){
    player.pause();
    player.removeAttribute('src');player.replaceChildren();player.load();
    for(const item of $('review').querySelectorAll('a'))URL.revokeObjectURL(item.href);
    $('review').replaceChildren();
  }
  function levels(data,cue){
    if(!(data instanceof Float32Array)||data.length>rate*3.8)throw Error('Cue '+cue+' exceeds 3.8 seconds. Supply a shorter take.');
    let peak=0;
    for(const sample of data)peak=Math.max(peak,Math.abs(sample));
    if(!Number.isFinite(peak)||peak<=.01)throw Error('Invalid voice level at cue '+cue);
    const gain=Math.min(1,.85/peak);
    return data.map(x=>x*gain);
  }
  function readTake(buffer,cue){
    const view=new DataView(buffer);
    const id=offset=>String.fromCharCode(...new Uint8Array(buffer,offset,4));
    const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true);
    if(buffer.byteLength<44||id(0)!=='RIFF'||id(8)!=='WAVE'||u32(4)+8!==buffer.byteLength)throw Error('Choose a complete WAV take.');
    let pcm;
    for(let i=12;i+8<=buffer.byteLength;){
      const size=u32(i+4),start=i+8;
      if(start+size>buffer.byteLength)throw Error('Incomplete WAV chunk.');
      if(id(i)==='fmt '){
        if(size<16||u16(start)!==1||u16(start+2)!==1||u32(start+4)!==rate||u16(start+12)!==2||u16(start+14)!==16)
          throw Error('Expected mono 24 kHz 16-bit PCM.');
      }else if(id(i)==='data'){
        if(pcm||size%2||size>rate*3.8*2)throw Error('Supply one complete take up to 3.8 seconds.');
        pcm=Float32Array.from({length:size/2},(_,j)=>view.getInt16(start+j*2,true)/32768);
      }
      i=start+size+(size%2);
    }
    if(!pcm||id(12)!=='fmt ')throw Error('Missing PCM format or audio.');
    return levels(pcm,cue);
  }
  $('take').onchange=async()=>{
    const file=$('take').files[0],cue=choose().number;
    if(!file||busy)return;
    pause();lock(true);
    try{
      if(file.size>1024*1024)throw Error('Choose a single short WAV take under 1 MiB.');
      const clip=readTake(await file.arrayBuffer(),cue);
      invalidate();clips[cue-1]=clip;sources[cue-1]='Imported WAV';
      show();say('Replacement loaded for cue '+cue+'. Replay to check.');
    }catch(error){say(String(error))}
    finally{$('take').value='';lock(false)}
  };
  async function inspect(movie,m){
    const input=new m.Input({source:new m.BufferSource(movie),formats:[m.MP4]});
    try{
      const v=await input.getPrimaryVideoTrack(),a=await input.getPrimaryAudioTrack();
      if(!v||!a||await v.getCodec()!=='avc'||await a.getCodec()!=='aac'||
         await v.getDisplayWidth()!==1080||await v.getDisplayHeight()!==1920)
        throw Error('Expected portrait AVC with AAC narration.');
      const videoTime=await v.computeDuration(),audioTime=await a.computeDuration();
      // AAC frames contain 1024 samples. The last packet may include encoder padding.
      if(!(Math.abs(videoTime-168)<.001&&audioTime>=167.999&&audioTime<=168+1024/rate))
        throw Error('Check review timing. Expected 168 seconds.');
      const heard=new Set();
      for await(const packet of new m.AudioBufferSink(a).buffers()){
        const samples=packet.buffer.getChannelData(0);
        const first=packet.timestamp;
        for(let i=0;i<samples.length;i++){
          if(Math.abs(samples[i])<.005)continue;
          const time=first+i/packet.buffer.sampleRate;
          const cue=Math.floor(time/4);
          if(time>=cue*4+.05&&time<cue*4+3.95)heard.add(cue);
        }
      }
      for(const cue of f.cues)if(!heard.has(cue.number-1))
        throw Error('No decoded voice signal in cue '+cue.number);
    }finally{input.dispose()}
  }
  const choose=()=>f.cues[$('cue').selectedIndex];
  function pause(){
    cancelAnimationFrame(frame);
    if(sound){sound.stop();sound=null}
    player.pause();
  }
  function show(){
    pause();
    const c=choose();
    player.hidden=true;
    ctx.canvas.hidden=false;
    f.drawFrame(ctx,c.start+2.25,logo);
    $('words').textContent=c.text+' · '+(sources[c.number-1]||'Awaiting take');
  }
  function link(name,data,type,container='files'){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([data],{type}));
    a.download=f.id+'-'+name;
    a.textContent='Save '+name;
    $(container).append(a,' ');
    return a.href;
  }
  async function generate(slot){
    for(const speed of [1,1.04,1.08]){
      const take=await voice.generate(slot.text,{voice:'af_heart',speed});
      if(take.sampling_rate!==24000)throw Error('Expected mono audio at 24 kHz');
      if(take.audio.length>24000*slot.limit)continue;
      const result=levels(take.audio,slot.cue);
      sources[slot.cue-1]='Synthetic Kokoro af_heart × '+speed;
      return result;
    }
    throw Error('Revise the script and caption for cue '+slot.cue+'. No words have been cut.');
  }
  $('speak').onclick=async()=>{
    pause();lock(true);stop=false;
    $('stop').disabled=false;
    $('speak').disabled=true;
    try{
      if(!voice){
        say('Loading the English teacher voice…');
        const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm');
        voice=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'});
      }
      for(const slot of f.narration){
        if(!slot||clips[slot.cue-1])continue;
        if(stop){say('Paused. Generate again to resume.');return}
        say('Narrating scene '+slot.cue+' of '+f.cues.length);
        clips[slot.cue-1]=await generate(slot);
        $('progress').value=clips.filter(Boolean).length;
        await new Promise(resolve=>setTimeout(resolve,30));
      }
      f.mixVoice(clips);
      say('Narration ready. Replay scenes to check the voice against the action.');
    }catch(error){say(String(error))}
    finally{$('stop').disabled=true;lock(false);show()}
  };
  $('stop').onclick=()=>{stop=true};
  $('play').onclick=async()=>{
    show();
    const c=choose(),clip=clips[c.number-1];
    if(clip){
      audio??=new AudioContext();
      await audio.resume();
      if(c!==choose())return;
      sound=audio.createBufferSource();
      sound.buffer=audio.createBuffer(1,clip.length,24000);
      sound.buffer.copyToChannel(clip,0);
      sound.connect(audio.destination);
      sound.start(audio.currentTime+.1);
    }
    const start=performance.now();
    function draw(now){
      const seconds=c.start+(now-start)/1000;
      if(seconds>=c.end)return;
      f.drawFrame(ctx,Math.max(c.start,seconds),logo);
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  };
  $('render').onclick=async()=>{
    pause();
    lock(true);invalidate();show();
    try{
      f.mixVoice(clips);
      if(!media){
        const m=await import('https://cdn.jsdelivr.net/npm/mediabunny@1.66.7/+esm');
        const {registerAacEncoder}=await import('https://cdn.jsdelivr.net/npm/@mediabunny/aac-encoder@1.66.8/+esm');
        registerAacEncoder();
        media=m;
      }
      const visual=await f.renderVisual(logo,(n,total)=>say('Rendering frame '+n+' of '+total));
      say('Combining narration and animation…');
      const movie=await f.withVoice(visual,clips,media);
      await inspect(movie,media);
      player.src=link('review.mp4',movie,'video/mp4','review');
      link('takes.txt',sources.map((s,i)=>(i+1)+' · '+s+' · '+(clips[i].length/rate).toFixed(3)+' s').join('\n'),'text/plain','review');
      const track=document.createElement('track');
      track.kind='captions';track.srclang='en';track.label='English';
      track.src=$('files').querySelector('a[download$=".vtt"]').href;
      player.append(track);
      ctx.canvas.hidden=true;
      player.hidden=false;
      lock(false);
      say('Review the entire narrated film before publication.');
    }catch(error){say(String(error));lock(false)}
  };
  for(const cue of f.cues)$('cue').add(new Option(cue.number+' · '+new Date(cue.start*1000).toISOString().slice(14,19)+' · '+cue.title));
  $('text').textContent=f.transcript;
  $('cue').disabled=true;
  logo.src='assets/hb-official.jpg';
  logo.decode().then(()=>{
    show();
    $('cue').onchange=show;
    lock(false);
    link('captions.vtt',f.vtt,'text/vtt');
    link('transcript.txt',f.transcript,'text/plain');
    say('Inspect the scenes or generate speech for review.');
  }).catch(error=>say(String(error)));
})();