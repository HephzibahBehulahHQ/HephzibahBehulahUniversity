// node scripts/check-east-gate-film.cjs
'use strict';
require('../proposal/east-gate-film.js');
const f=globalThis.EastGateFilm;
function check(ok,msg){if(!ok)throw Error(msg)}
check(f.id==='AI103-M3-L1'&&f.duration===180&&f.fps===30&&f.width===1080&&f.height===1920,'Timeline');
check(f.cues.length===36&&f.vtt.match(/-->/g).length===33,'Captions');
const holds=[65,110,135];
const clips=f.narration.map((slot,i)=>{
  const c=f.cues[i];
  check(c.start===i*5&&c.end===i*5+5&&c.lines.length<=3,'Cue '+i);
  if(holds.includes(c.start)){check(!slot&&!c.text,'Thinking pause');return null}
  check(slot.text===c.text&&slot.start===c.start+.1&&slot.limit===4.8,'Speech slot');
  check(f.vtt.includes(c.lines.join('\n'))&&f.transcript.includes(c.text),'Text alternatives');
  return new Float32Array([.6]);
});
const mix=f.mixVoice(clips);
check(mix.length===180*24000&&holds.every(t=>mix.subarray(t*24000,(t+5)*24000).every(x=>!x)),'Voice timing');
for(const [i,take] of [[0,new Float32Array(115201)],[13,new Float32Array([.3])],[1,new Float32Array(5)]]){
 const copy=clips.slice();copy[i]=take;
 let refused=false;try{f.mixVoice(copy)}catch{refused=true}check(refused,'Invalid clip');
}
let words,marks;
const noop=()=>{},logo={};
const ctx={canvas:{width:1080,height:1920},roundRect:noop,beginPath:noop,fill:noop,ellipse:noop,
  stroke:noop,lineTo:noop,save:noop,restore:noop,translate:noop,rotate:noop,scale:noop,
  drawImage:x=>{if(x===logo)marks++},fillText:s=>words.push(s)};
for(let i=0;i<5400;i++){
 words=[];marks=0;
 const t=i/30;
 f.drawFrame(ctx,t,logo);
 check(marks===1&&words.includes('Hephzibah Behulah University')&&words.some(s=>s.includes(f.id)),'Branding at '+i);
 check(f.at(t).lines.every(x=>words.includes(x)),'Caption at '+i);
 if(t>=125&&t<140)check(words.slice(words.indexOf('09:00')+1).filter(x=>x==='?').length===6,'Premature answer');
 if(t>=140&&t<145)check(!words.includes('✓')&&!words.includes('×'),'Premature marking');
 if(t===143)check(words.join('|').includes('9|2|Empty|?|10|4|Bikes left|?|11|1|Empty|?'),'Frozen calls');
 if(t===149)check(words.join('|').includes('9|2|Empty|1|×|10|4|Bikes left|2|✓|11|1|Empty|0|✓'),'Check against observed mornings');
 if(t===98)check(words.includes('Baseline · 1/3 correct'),'Validation baseline');
 if(t===102)check(words.includes('Warning · 3/3 correct'),'Selected rule');
 if(t===158)check(words.includes('Validation 3/3   •   Test 2/3'),'Separate scores');
}
for(const [width,height] of [[1080,1920],[1280,720]]){
  ctx.canvas={width,height};marks=0;words=[];f.drawCover(ctx,logo);
  check(marks===1&&words.includes('Hephzibah Behulah University')&&words.includes('FORECAST?'),'Cover');
}
console.log('East Gate passed 5,400 frames, 33 voice and caption slots, three holds, validation/test results and two covers');
