// node scripts/check-radio-club-film.cjs
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
function verify(source,study,captions){
  const window={};
  const env={window,Float32Array};
  vm.runInNewContext(source,env);
  vm.runInNewContext(study,env);
  const f=window.RadioClubFilm;
  assert.equal(f.id,'TR102-M1-L1');
  assert.equal(f.duration,360);
  assert.equal(f.cues.length,60);
  assert.equal(f.narration.filter(Boolean).length,55);
  assert.equal(f.vtt,captions);
  for(const [i,c] of f.cues.entries()){
    assert.equal(f.at(i*6).number,i+1);
    assert.equal(f.at(i*6+5.999).number,i+1);
    assert.equal(c.end-c.start,6);
    assert.equal(c.text==='',[8,17,25,49,55].includes(i+1));
    if(c.text){
      assert.equal(c.text,f.narration[i].text);
      assert.ok(c.lines.every(l=>l.length<=36));
      assert.ok(f.transcript.includes(c.text));
    }
  }
  assert.throws(()=>f.at(360));
  assert.throws(()=>f.mixVoice([]));
  const probes=f.narration.map(c=>c?Float32Array.of(.2):null);
  const mix=f.mixVoice(probes);
  assert.equal(mix.length,360*24000);
  assert.ok(mix[2400]>.19);
  assert.equal(mix[42*24000+2400],0);
  probes[7]=Float32Array.of(.2);
  assert.throws(()=>f.mixVoice(probes),/silent/);
  probes[7]=null;
  probes[0]=new Float32Array(6*24000);
  assert.throws(()=>f.mixVoice(probes),/timing/);
  probes[0]=Float32Array.of(0);
  assert.throws(()=>f.mixVoice(probes),/Missing speech/);
  probes[0]=Float32Array.of(1);
  assert.throws(()=>f.mixVoice(probes),/Invalid level/);

  const close=options=>Array.from(f.ledger(options),r=>r.close);
  assert.deepEqual(close({}),[16000,22600,29860]);
  assert.deepEqual(close({early:true}),[16500,23650,31515]);
  assert.deepEqual(close({compound:false}),[16000,22500,29500]);
  assert.deepEqual(close({cost:499}),[16100,22810,30191]);
  assert.deepEqual(close({pct:0}),close({pct:0,early:true}));
  assert.equal(close({pct:0})[2],25000);
  assert.equal(close({early:true})[2]-close({})[2],500+550+605);
  const b=window.BudgetStudy;
  for(const amount of ['€300','€550','€500','€100'])assert.ok(b.layout(1).includes(amount));
  for(const amount of ['€298.60','€295','€3.60','€315.15','€16.55'])assert.ok(b.layout(2).includes(amount));
  assert.ok(b.layout(3).includes('€499'));
  for(const amount of ['€200','€320','€300','€260','5%'])assert.ok(b.layout(4).includes(amount));

  const logo={width:1280,height:460};
  const ctx={canvas:{width:1080,height:1920}};
  for(const name of ['save','restore','translate','rotate','scale','beginPath','roundRect','fill','ellipse','moveTo','lineTo','stroke'])ctx[name]=()=>{};
  let marks,labels;
  ctx.drawImage=(img,x,y,w,h)=>{assert.equal(img,logo);assert.ok(Math.abs(w/h-1280/460)<1e-8);marks++};
  ctx.fillText=s=>labels.push(s);
  function frame(t){
    marks=0;labels=[];
    f.drawFrame(ctx,t,logo);
    assert.equal(marks,1);
    assert.ok(labels.includes('Hephzibah Behulah University'));
    return labels;
  }
  for(let i=0;i<360*30;i++)frame(i/30);
  for(const [t,value] of [[45,'€50'],[99,'€16'],[147,'€298.60'],[291,'WAIT'],[327,'€301.91']]){
    assert.ok(!frame(t).includes(value),'premature reveal at '+t);
  }
  for(const [t,value] of [[154,'€298.60'],[208,'€295'],[263,'€315.15'],[345,'€301.91'],[359,'€260']]){
    assert.ok(frame(t).includes(value),'missing value at '+t);
  }
  assert.ok(!frame(359).includes('€300'));
  console.log('TR102-M1-L1 · 60 beats, 55 voice windows, 5 holds, 10800 drawing calls, ledger and course checks passed');
}
if(require.main===module)verify(...['proposal/radio-club-film.js','proposal/budget.js','docs/faculties/tr102-radio-club.vtt'].map(file=>fs.readFileSync(path.join(root,file),'utf8')));
module.exports=verify;
