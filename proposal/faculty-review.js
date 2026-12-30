// Internal review only. Use with renderer.js, narration.js, faculty-encode.js
// and the matching lesson source. This helper never publishes or uploads.
(function(root){
 'use strict';
 function timeline(text,duration){
  const blocks=text.replace(/\r/g,'').trim().split(/\n\n+/);
  if(blocks.shift()!=='WEBVTT')throw Error('Missing WEBVTT');
  function seconds(s){
   if(!/^\d\d:[0-5]\d:[0-5]\d\.\d{3}$/.test(s))throw Error('Bad time '+s);
   return s.split(':').reduce((value,x)=>value*60+Number(x),0)
  }
  let previous=0;
  const cues=blocks.map((block,i)=>{
   const lines=block.split('\n');
   if(/^\d+$/.test(lines[0]))lines.shift();
   const pair=lines.shift().split(' --> ');
   if(pair.length!==2)throw Error('Expected start and end at '+i);
   const [start,end]=pair.map(seconds);
   if(start<previous||start>=end||end>duration||!lines.length||lines.length>2||lines.some(s=>!s.trim()||s.length>42))throw Error('Inspect cue '+i);
   previous=end;
   return {start,end,lines}
  });
  if(!cues.length||duration<120||previous!==duration)throw Error('Check run time and ending');
  return cues
 }
 function voiceSlots(cues,paired){
  if(paired&&cues.length%2)throw Error('Unpaired caption');
  if(!paired)return cues.map(c=>({...c,text:c.lines.join(' ')}));
  return cues.filter((c,i)=>i%2===0).map((c,i)=>{
   const next=cues[2*i+1];
   if(c.end!==next.start)throw Error('Do not narrate across a pause');
   return {start:c.start,end:next.end,text:[...c.lines,...next.lines].join(' ')}
  })
 }
 function assemble(cues,duration,paired,clips){
  const slots=voiceSlots(cues,paired);
  if(slots.length!==clips.length)throw Error('Expected '+slots.length+' audio slots');
  const mix=new Float32Array(24000*duration);
  slots.forEach(({text,start,end},i)=>{
   const data=clips[i];
   if(text==='[Time to think]'){
    if(data!=null)throw Error('Keep prediction pause silent');
    return
   }
   const offset=paired?2400:1200;
   if(!(data instanceof Float32Array)||!data.length||data.length+offset>Math.round((end-start)*24000))throw Error('Check voice length '+i);
   const peak=data.reduce((a,x)=>Math.max(a,Math.abs(x)),0);
   if(!Number.isFinite(peak)||peak<.03||peak>.9)throw Error('Check voice level '+i);
   mix.set(data,Math.round(start*24000)+offset)
  });
  return mix
 }
 root.FacultyReview=Object.freeze({timeline,voiceSlots,assemble})
})(typeof window==='undefined'?globalThis:window);
