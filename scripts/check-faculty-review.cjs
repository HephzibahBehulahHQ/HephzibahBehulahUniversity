// Run from the repository root with node scripts/check-faculty-review.cjs.
// Set HBU_VOICE_DIR to also check rendered 24 kHz mono float stems.
const fs=require('node:fs'),assert=require('node:assert/strict');
require('../proposal/faculty-review.js');
const {timeline,voiceSlots,assemble}=globalThis.FacultyReview;
const films=[
 ['AI104-M3-L1','films/ai104-m3-l1',144,true],
 ['EV201-M1-L1','films/ev201-m1-l1',160,true],
 ['TR104-M2-L1','faculties/tr104-average-film',200,false],
 ['EE101-M1-L2','films/ee101-m1-l2-unit-audit',201,false],
 ['PO205-M2-L1','faculties/po205-rates-film',360,false]
];
for(const [id,path,duration,paired] of films){
 const raw=fs.readFileSync('docs/'+path+'.vtt','utf8');
 const cues=timeline(raw,duration),slots=voiceSlots(cues,paired);
 const stems=slots.map(({text},i)=>{
  if(text==='[Time to think]')return null;
  if(!process.env.HBU_VOICE_DIR)return new Float32Array([.8]);
  const b=fs.readFileSync(require('node:path').join(process.env.HBU_VOICE_DIR,id+(id==='PO205-M2-L1'&&[38,40,66,73,81].includes(i)?'-retimed-':id==='EE101-M1-L2'&&[4,8,27,36].includes(i)?'-pronounced-':'-teacher-')+i+'.pcm'));
  return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))
 });
 const data=assemble(cues,duration,paired,stems);
 assert.equal(data.length,duration*24000);
 assert.throws(()=>timeline(raw,duration-1));
 assert.throws(()=>assemble(cues,duration,paired,stems.slice(1)));
 for(const invalid of [0,1.1,NaN])assert.throws(()=>assemble(cues,duration,paired,[new Float32Array([invalid]),...stems.slice(1)]));
 assert.throws(()=>assemble(cues,duration,paired,[new Float32Array(24000*12),...stems.slice(1)]));
 for(let k=0;k<slots.length;k++){
  const slot=slots[k];
  if(!stems[k])assert(!data.subarray(slot.start*24000,slot.end*24000).some(x=>x));
  if(k&&slots[k-1].end<slot.start)assert(!data.subarray(slots[k-1].end*24000,slot.start*24000).some(x=>x))
 }
 console.log(id,cues.length,'cues',slots.length,'slots',process.env.HBU_VOICE_DIR?'production inputs':'timing fixture')
}
