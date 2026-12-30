'use strict';
// node scripts/check-bike-shop-film.cjs
const assert=require('node:assert/strict');
require('../proposal/bike-shop-film.js');
const f=globalThis.BikeShopFilm;
assert.equal(f.id,'TR103-M4-L1');
assert.deepEqual([f.width,f.height,f.duration,f.fps],[1080,1920,150,30]);
assert.equal(f.cues.length,30);
assert.equal((f.vtt.match(/-->/g)||[]).length,28);
const clips=f.narration.map((slot,i)=>{
  const c=f.at(i*5);
  assert.equal(c.number,i+1);
  assert.equal(c.end,(i+1)*5);
  assert(c.lines.every(l=>l.length<=40));
  assert(f.transcript.includes(c.title));
  if(!slot){assert([17,25].includes(i+1));return null}
  assert.equal(slot.text,c.text);
  assert(f.vtt.includes(c.lines.join('\n')));
  assert(f.transcript.includes(c.text));
  return Float32Array.of(.25);
});
assert.equal(f.mixVoice(clips).length,3600000);
const bad=clips.slice();bad[16]=Float32Array.of(.5);
assert.throws(()=>f.mixVoice(bad),/silent/);
bad[16]=null;bad[2]=new Float32Array(115201);
assert.throws(()=>f.mixVoice(bad),/timing/);
assert.match(f.cues[17].text,/Nine out of ten is ninety percent/);
assert.match(f.cues[25].text,/Eight out of ten is eighty percent/);
assert.match(f.cues[26].text,/No early trips/);
const logo={naturalWidth:360,naturalHeight:140};
let marks=0,labels=[],gateFrames=0;
let matrix=[1,0,0,1,0,0];
const stack=[];
const ctx={canvas:{width:1080,height:1920},
  roundRect(x,y,w,h){
    if(w!==94||h!==23)return;
    const [,b,,d,,ty]=matrix;
    for(const u of [x,x+w])for(const v of [y,y+h]){
      assert((b*u+d*v+ty)/2-2>484,'moving barrier enters repair sign');
    }
    gateFrames++;
  },
  drawImage(img,x,y,w,h){assert.equal(img,logo);assert(Math.abs(w/h-360/140)<1e-6);marks++},
  save(){stack.push(matrix.slice())},
  restore(){matrix=stack.pop()},
  translate(x,y){const [a,b,c,d]=matrix;matrix[4]+=a*x+c*y;matrix[5]+=b*x+d*y},
  scale(x,y){matrix[0]*=x;matrix[1]*=x;matrix[2]*=y;matrix[3]*=y},
  rotate(t){
    const [a,b,c,d,x,y]=matrix,k=Math.cos(t),l=Math.sin(t);
    matrix=[a*k+c*l,b*k+d*l,c*k-a*l,d*k-b*l,x,y];
  },
  fillText(s,u,v){
    labels.push(s);
    const [a,b,c,d,e,f]=matrix,x=a*u+c*v+e,y=b*u+d*v+f;
    assert(x>0&&x<ctx.canvas.width&&y>0&&y<ctx.canvas.height,s);
  }
};
for(const key of ['beginPath','clip','fill','stroke','ellipse','moveTo','lineTo','arc','setLineDash'])ctx[key]=()=>{};
for(let i=0;i<4500;i++){
  marks=0;labels=[];
  f.drawFrame(ctx,i/30,logo);
  assert.equal(stack.length,0);
  assert.equal(marks,1);
  assert(labels.includes('HEPHZIBAH BEHULAH UNIVERSITY'));
  assert(labels.includes(f.at(i/30).title));
  for(const l of f.at(i/30).lines)if(l)assert(labels.includes(l));
  if(i===74*30)assert(labels.includes('1 EARLY TRIP'));
  if(i===129*30)assert(labels.includes('8 ÷ 10 = 80%'));
}
assert.equal(gateFrames,9*5*30);
for(const [width,height] of [[1080,1920],[1280,720]]){
  ctx.canvas={width,height};marks=0;labels=[];
  f.drawCover(ctx,logo);
  assert.equal(marks,1);assert(labels.includes('HEPHZIBAH BEHULAH UNIVERSITY'));
}
console.log('TR103-M4-L1 · 4,500 frame calls, marks, captions, silent slots, voice bounds and covers passed');
