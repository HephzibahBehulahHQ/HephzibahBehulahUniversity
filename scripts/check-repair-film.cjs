'use strict';
// node scripts/check-repair-film.cjs · no network, accounts or output files
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8').replace(/\r/g,'');
require('../proposal/repair-film.js');
const film=globalThis.RepairFilm;
assert.equal(film.lesson,'AI102-M2-L1');
assert.equal(film.duration,160);
assert.equal(film.cues.length,32);
assert.equal(film.captions(),read('docs/films/ai102-m2-l1.vtt'));
assert.ok(read('docs/films/ai102-m2-l1.md').includes(film.transcript()));
assert.deepEqual(film.cues.filter(q=>q.text==='[Time to think]').map(q=>q.start),[40,70,115,145]);
for(const [i,q] of film.cues.entries()){
  assert.equal(q.start,i*5);assert.equal(q.end,q.start+5);
  assert.ok(q.lines.length>0&&q.lines.length<=2&&q.lines.every(s=>s.trim()&&s.length<=42));
}
const source=read('proposal/ai102.js');
const raw=[[1,'A',0],[2,'A',4],[3,'B',6],[3,'B',6],[4,'B',10],[5,'C',40],[6,'A',null]];
assert.ok(source.includes(JSON.stringify(raw).replace(/"/g,"'")),'Recheck R1 against the teaching source');
const cleaned=[...new Map(raw.map(([id,,v])=>[id,v])).values()];
const valid=cleaned.filter(v=>v!==null);
const mean=a=>a.reduce((s,n)=>s+n,0)/a.length;
assert.deepEqual([raw.length,cleaned.length,valid.length],[7,6,5]);
assert.deepEqual([mean(valid),mean(cleaned.map(Number)),mean(valid.filter(v=>v!==0)),mean(raw.map(a=>a[2]).filter(v=>v!==null))],[12,10,15,11]);
const logo={width:1920,height:690};
const expected=new Map([[11,'6 tickets'],[18,'12 minutes'],[19,'6 rows'],[20,'5 values'],
  [21,'12 minutes'],[22,'1 missing'],[25,'10 minutes'],[28,'15 minutes'],[31,'11 minutes'],[32,'Lesson 3']]);
function inspect(t,cover=false){
  let depth=0,images=0;
  const labels=[];
  const ctx={save(){depth++},restore(){depth--;assert.ok(depth>=0)},
    drawImage(img,x,y,w,h){assert.equal(img,logo);assert.ok(Math.abs(w/h-logo.width/logo.height)<1e-8);images++},
    fillText(s){labels.push(String(s))}};
  for(const name of ['beginPath','roundRect','fill','ellipse','moveTo','lineTo','stroke','arc','translate','rotate','scale','closePath'])
    ctx[name]=(...numbers)=>assert.ok(numbers.every(Number.isFinite));
  if(cover)film.drawCover(ctx,logo);else film.drawFrame(ctx,t,logo);
  assert.equal(depth,0);assert.equal(images,1);
  assert.ok(labels.includes('Hephzibah Behulah University'));
  return labels;
}
for(let i=0;i<32;i++){
  for(const offset of [0,.5,1.9,3.8,4.99]){
    const labels=inspect(i*5+offset);
    if(offset===3.8&&expected.has(i+1))assert.ok(labels.includes(expected.get(i+1)),'Inspect cue '+(i+1));
  }
}
assert.ok(inspect(0,true).includes('Does zero count?'));
(async()=>{
  const mock={generate:async()=>({sampling_rate:24000,audio:new Float32Array([0.6])})};
  const {mix,clips}=await film.narrate(mock);
  assert.equal(mix.length,160*24000);assert.equal(clips.length,32);
  film.cues.forEach((q,i)=>{
    const start=q.start*24000;
    if(q.text==='[Time to think]'){
      assert.equal(clips[i],null);assert.ok(mix.subarray(start,start+120000).every(v=>v===0));
    }else assert.ok(mix[start+1200]>.5);
  });
  await assert.rejects(film.narrate({generate:async()=>({sampling_rate:24000,audio:new Float32Array([0])})}),/voice level/);
  console.log('AI102-M2-L1 · 32 cues, 160 sampled frames, cover, R1 arithmetic and synthetic timing checks passed.');
})().catch(err=>{console.error(err);process.exitCode=1});
