// Private production helper. Load after renderer.js, narration.js and sensor-film.js.
// No generation, downloads or media playback on load. The caller saves selected blobs.
(function(root){
  'use strict';
  function covers(logo){
 const portrait=document.createElement('canvas'),wide=document.createElement('canvas');
 portrait.width=1080;portrait.height=1920;wide.width=1920;wide.height=1080;
 const pc=portrait.getContext('2d'),wc=wide.getContext('2d');
 SensorFilm.drawFrame(pc,1,logo);
 const g=wc.createLinearGradient(0,0,1800,1020);
 g.addColorStop(0,'#051324');g.addColorStop(1,'#18465e');wc.fillStyle=g;wc.fillRect(0,0,1920,1080);
 wc.drawImage(portrait,52,49,965,136,68,82,854,120);
 wc.drawImage(portrait,50,365,980,860,935,136,930,816);
 function label(ctx,t,x,y,font,col,max){
  ctx.fillStyle=col;ctx.font='800 '+font+'px Arial';ctx.textBaseline='middle';ctx.fillText(t,x,y,max)
 }
 label(wc,'THE SENSOR CHALLENGE',102,330,43,'#ffd65c',781);
 label(wc,'Why did the',97,500,130,'#f8f8ed',800);
 label(wc,'voltage drop?',97,651,130,'#55f1cf',805);
 label(wc,'One switch. Two paths.',102,856,56,'#b3cde5',737);
 pc.setTransform(1,0,0,1,0,0);pc.fillStyle='#08172b';pc.fillRect(0,1232,1080,688);
 label(pc,'THE SENSOR CHALLENGE',88,1335,46,'#ffd65c',914);
 label(pc,'One switch.',82,1491,124,'#f6faf1',900);
 label(pc,'Two paths.',82,1636,124,'#55f1cf',900);
 label(pc,'EE101   /   DC CIRCUITS',89,1810,42,'#a8c8dd',855);

    return {portrait,wide};
  }
  async function produce(logo,progress=()=>{}){
    const film=root.SensorFilm;
    const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm');
    const tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm'});
    const clips=[],times=[];
    for(const slot of film.narration){
      if(!slot){clips.push(null);times.push(0);continue}
      progress('voice',slot.cue,film.cues.length);
      const words=slot.text.replaceAll('kilohms','kilo ohms').replaceAll('endpoint','end point');
      const {sampling_rate,audio}=await tts.generate(words,{voice:'af_heart',speed:1});
      const peak=audio.reduce((v,s)=>Math.max(v,Math.abs(s)),0);
      if(sampling_rate!==24000||!Number.isFinite(peak)||peak<.01||audio.length>slot.limit*24000)
        throw Error('Review take '+slot.cue);
      clips.push(audio.map(s=>s*.83/peak));
      times.push(audio.length/24000);
    }
    film.mixVoice(clips);
    const media=await import('https://cdn.jsdelivr.net/npm/mediabunny@1.66.7/+esm');
    const {registerAacEncoder}=await import('https://cdn.jsdelivr.net/npm/@mediabunny/aac-encoder@1.66.8/+esm');
    registerAacEncoder();
    const visual=await film.renderVisual(logo,(f,n)=>progress('frames',f,n));
    const final=await film.withVoice(visual,clips,media);
    return {
      video:new Blob([final],{type:'video/mp4'}),
      captions:new Blob([film.vtt(times)],{type:'text/vtt;charset=utf-8'}),
      transcript:new Blob([film.transcript()],{type:'text/plain;charset=utf-8'}),
      covers:covers(logo),times
    };
  }
  root.SensorProduction=Object.freeze({covers,produce});
})(window);
