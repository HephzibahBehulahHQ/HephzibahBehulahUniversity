(() => {
  'use strict';
  const f=window.PublicClaimsFilm;
  const $=id=>document.getElementById(id);
  const ctx=document.querySelector('canvas').getContext('2d');
  const player=document.querySelector('video');
  const logo=new Image(), clips=f.cues.map(()=>null);
  const say=text=>{$('message').textContent=text};
  let voice,stop=false,frame=0,audio,sound,media;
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
    $('words').textContent=c.text||'Silent pause for the learner';
  }
  function link(name,data,type){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([data],{type}));
    a.download=f.id+'-'+name;
    a.textContent='Save '+name;
    $('files').append(a,' ');
    return a.href;
  }
  async function generate(slot){
    for(const speed of [1,1.04,1.08]){
      const take=await voice.generate(slot.text,{voice:'af_heart',speed});
      if(take.sampling_rate!==24000)throw Error('Expected mono audio at 24 kHz');
      if(take.audio.length>24000*slot.limit)continue;
      let peak=0;
      for(const x of take.audio)peak=Math.max(peak,Math.abs(x));
      if(!Number.isFinite(peak)||peak<=.01)throw Error('Invalid voice level at cue '+slot.cue);
      const gain=Math.min(1,.85/peak);
      return take.audio.map(x=>x*gain);
    }
    throw Error('Revise the script and caption for cue '+slot.cue+'. No words have been cut.');
  }
  $('speak').onclick=async()=>{
    stop=false;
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
      $('render').disabled=false;
      say('Narration ready. Replay scenes to check the voice against the action.');
    }catch(error){say(String(error))}
    finally{$('stop').disabled=true;$('speak').disabled=!$('render').disabled}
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
    $('render').disabled=$('cue').disabled=$('play').disabled=true;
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
      player.src=link('review.mp4',movie,'video/mp4');
      const track=document.createElement('track');
      track.kind='captions';track.srclang='en';track.label='English';
      track.src=link('captions.vtt',f.vtt,'text/vtt');
      player.append(track);
      ctx.canvas.hidden=true;
      player.hidden=false;
      $('play').disabled=true;
      $('cue').disabled=true;
      say('Review the entire narrated film before publication.');
    }catch(error){say(String(error));$('render').disabled=$('cue').disabled=$('play').disabled=false}
  };
  for(const cue of f.cues)$('cue').add(new Option(cue.number+' · '+cue.title));
  $('text').textContent=f.transcript;
  $('cue').disabled=true;
  logo.src='assets/hb-official.jpg';
  logo.decode().then(()=>{
    show();
    $('cue').onchange=show;
    $('cue').disabled=$('play').disabled=$('speak').disabled=false;
    link('transcript.txt',f.transcript,'text/plain');
    say('Inspect the scenes or generate speech for review.');
  }).catch(error=>say(String(error)));
})();