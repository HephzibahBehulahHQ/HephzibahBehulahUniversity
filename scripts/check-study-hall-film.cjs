// node scripts/check-study-hall-film.cjs
// Optional actual Chromium canvas sampling: node scripts/check-study-hall-film.cjs --canvas
// No network, speech synthesis, file writes, media publishing or student build changes.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const source=read('proposal/study-hall-film.js');
const script=read('docs/faculties/ev104-study-hall-film.md');
const lesson=read('proposal/needs-study.js');
const logo={naturalWidth:480,naturalHeight:220};
const check=(condition,message)=>{if(!condition)throw Error(message)};
function mustFail(fn,pattern){
  try{fn()}catch(e){if(pattern.test(e.message))return;throw e}
  throw Error('Expected failure '+pattern);
}
function profile(){
  const marks={frames:0,logos:0,watermarks:0,depth:0,text:[],draws:0};
  const ctx={
    save(){marks.depth++;marks.frames++;marks.text=[]},
    restore(){marks.depth--;check(marks.depth===0,'unbalanced context')},
    drawImage(image,x,y,w,h){
      check(image===logo&&Math.abs(w/h-logo.naturalWidth/logo.naturalHeight)<1e-8,'logo ratio');
      check(x>=30&&x+w<210&&y>=42&&y+h<=113,'logo outside header');marks.logos++;
    },
    fillText(value,x,y,size){
      check(x>=0&&x<540&&y>=0&&y<960&&size>0,'text out of bounds');
      if(value==='HEPHZIBAH BEHULAH UNIVERSITY'){
        check(y===842,'watermark position');marks.watermarks++;
      }
      marks.text.push(value);
    }
  };
  for(const name of ['setTransform','beginPath','roundRect','fill','ellipse','moveTo','lineTo','stroke']){
    ctx[name]=(...args)=>{
      check(args.every(Number.isFinite),'nonfinite drawing instruction '+name);
      if(name==='ellipse'||name==='roundRect')check(args[2]>0&&args[3]>0,'invalid geometry');
      marks.draws++;
    };
  }
  return {ctx,marks};
}
async function verifyStudyHallFilm(){
  const root={};
  new Function('window',source)(root);
  const f=root.StudyHallFilm;
  check(f.id==='EV104-M2-L1'&&f.width===1080&&f.height===1920&&f.fps===30,'format');
  check(f.beat===4&&f.duration===168&&f.cues.length===42,'episode duration');
  check(f.vtt===read('docs/faculties/ev104-study-hall.draft.vtt').replace(/\r\n/g,'\n'),'caption parity');
  check(f.transcript===script.split(/\r?\n/).filter(s=>s.startsWith('> ')).map(s=>s.slice(2)).join(' '),'spoken transcript');
  for(const [i,c] of f.cues.entries()){
    check(c.number===i+1&&c.start===i*4&&c.end===i*4+4&&f.at(c.start)===c&&f.at(c.end-1/30)===c,'beat '+i);
    check(c.lines.length<=2&&c.lines.every(s=>s.length<=36),'caption fit '+i);
    const slot=f.narration[i];
    check(slot.cue===i+1&&slot.text===c.text&&slot.start===i*4+.1&&slot.limit===3.8,'voice slot '+i);
  }
  check(lesson.includes('Twenty adults visited on Tuesday')&&lesson.includes('Twelve returned a card')&&
    lesson.includes('Four quiet seats')&&lesson.includes('Seven requests arrive together'),'lesson facts');
  mustFail(()=>f.at(168),/Outside/);mustFail(()=>f.at(-1),/Outside/);
  mustFail(()=>f.drawFrame({},0,null),/Decode/);
  const {ctx,marks}=profile();
  const printedAt=new Map([[14,'Of which group?'],[15,'8 of 12 replies'],[17,'12 of 20 = 60%'],
    [20,'How many wait?'],[21,'4 would wait'],[22,'Two waves • 0 wait'],[27,'How many wait?'],
    [28,'2 would wait'],[32,'1 spare • Success?'],[33,'2 lose access'],[40,'How many wait?'],[41,'1 would wait']]);
  for(const [number,label] of printedAt){
    f.drawFrame(ctx,(number-1)*4+3,logo);
    check(marks.text.includes(label),'visible question or answer '+number);
    if([20,27,40].includes(number))check(!marks.text.some(s=>/^\d+ would wait$/.test(s)),'early answer');
  }
  // Read the numbers actually painted in the model. The same eight requests
  // must disappear between scenarios, then arrive in two disjoint groups.
  for(let frame=81*f.fps+24;frame<96*f.fps;frame++){
    f.drawFrame(ctx,frame/f.fps,logo);
    const tickets=marks.text.filter(s=>/^[1-8]$/.test(s)).join('');
    const offset=frame-82*f.fps;
    const expected=offset<0?'12345678':offset<15?'':offset<75?'1234':offset<90?'':'5678';
    check(tickets===expected,'Ticket reset at frame '+frame+' expected ['+expected+'] got ['+tickets+']');
    if(offset>=0)check(marks.text.includes('IF  /  SEPARATE ARRIVALS'),'Scenario label '+frame);
    if(offset>=0&&offset<60)check(marks.text.includes('PREVIOUS RUSH'),'Old result needs context');
  }
  // Exercise every frame and its caption using a simulated codec. This does not inspect decoded pixels.
  let frames=0,closed=0,progress=0,packed=false;
  root.VideoFrame=class {
    constructor(canvas,options){
      check(canvas.width===1080&&canvas.height===1920,'canvas size');
      check(options.timestamp===Math.round(frames*1e6/30),'video time');
    }
    close(){closed++}
  };
  root.VideoEncoder=class {
    constructor({output}){this.output=output;this.encodeQueueSize=0;this.state='unconfigured'}
    configure(c){check(c.framerate===30&&c.avc.format==='avc','encoder');this.state='configured'}
    encode(frame,options){
      const cue=f.cues[Math.floor(frames/120)];
      check(cue.lines.every(line=>marks.text.includes(line)),'burnt captions '+frames);
      check(marks.frames===marks.logos&&marks.frames===marks.watermarks,'missing mark '+frames);
      check(options.keyFrame===(frames%120===0),'cue keyframe');
      this.output({type:options.keyFrame?'key':'delta',byteLength:1,copyTo:a=>{a[0]=1}},
        frames===0?{decoderConfig:{description:new Uint8Array([1])}}:{});
      frames++;
    }
    async flush(){}
    close(){this.state='closed'}
  };
  root.packVideo=(samples,keys,config,w,h,fps)=>{
    check(samples.length===5040&&keys.length===42&&keys[41]===4921&&config.length===1,'mux inputs');
    check(w===1080&&h===1920&&fps===30,'mux dimensions');packed=true;return new Uint8Array([1]);
  };
  const doc={createElement(tag){check(tag==='canvas','canvas');return {getContext:()=>ctx}}};
  new Function('window','document',source)(root,doc);
  const visual=await root.StudyHallFilm.renderVisual(logo,(done,total)=>{
    check(total===5040&&done===++progress*30,'progress');
  });
  check(packed&&frames===5040&&closed===frames&&progress===168&&marks.depth===0,'frame count');
  const clips=f.narration.map(c=>c?new Float32Array([.25,-.25]):null);
  const mix=f.mixVoice(clips);
  check(mix.length===4032000,'voice track length');
  for(const [i,c] of f.narration.entries()){
    const start=i*96000;
    check(mix[start+2400]===(c ? .25 : 0),'voice alignment '+i);
    check(mix[start+95999]===0,'end guard '+i);
  }
  mustFail(()=>f.mixVoice([]),/42/);
  for(const [i,bad,reason] of [[0,null,/format/],
    [0,new Float32Array(91201),/timing/],[0,new Float32Array([0]),/Missing/],
    [0,new Float32Array([NaN]),/Invalid/],[0,new Float32Array([1]),/Invalid/]]){
    const changed=clips.slice();changed[i]=bad;mustFail(()=>f.mixVoice(changed),reason);
  }
  const media={};
  root.narratedMaster=(m,v,a)=>m===media&&v===visual&&a.length===4032000;
  check(await f.withVoice(visual,clips,media),'voice adapter');
  return 'EV104-M2-L1 · 42 beats, 42 VTT cues, 5,040 simulated frames, both branding calls and voice adapter passed';
}

async function verifyCanvas(){
  const {chromium}=require('playwright-core');
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try{
    const page=await browser.newPage();
    await page.addScriptTag({content:source});
    const logoBytes=fs.readFileSync(path.join(__dirname,'..','proposal/assets/hb-official.jpg'));
    await page.evaluate(async data=>{
      const logo=new Image();
      logo.src='data:image/jpeg;base64,'+data;
      await logo.decode();
      const f=window.StudyHallFilm;
      const canvas=document.createElement('canvas');
      canvas.width=f.width;canvas.height=f.height;
      const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
      const crop=(x,y,w,h)=>ctx.getImageData(2*x,2*y,2*w,2*h).data;
      const same=(a,b)=>a.every((v,i)=>v===b[i]);
      f.drawFrame(ctx,0,logo);
      const mark=crop(28,818,452,46),brand=crop(36,46,170,62);
      for(const pixels of [mark,brand]){
        if(!pixels.some((v,i)=>i%4!==3&&v>175))throw Error('Empty branding');
      }
      for(const c of f.cues){
        f.drawFrame(ctx,c.start+.25,logo);
        const first=crop(45,481,170,193);
        f.drawFrame(ctx,c.start+2.25,logo);
        if(same(first,crop(45,481,170,193)))throw Error('Character frozen at '+c.number);
        if(!same(mark,crop(28,818,452,46))||!same(brand,crop(36,46,170,62)))throw Error('Branding changed at '+c.number);
        if(c.text&&!crop(50,710,405,69).some((v,i)=>i%4===0&&v>205))throw Error('No visible captions at '+c.number);
      }
      // Both resets must show the bare chairs, including after a backward seek.
      const seats=time=>{f.drawFrame(ctx,time,logo);return crop(62,243,382,160)};
      const empty=seats(82.25);
      for(const time of [81.95,83.4,86.5]){
        if(same(empty,seats(time)))throw Error('Missing tickets at '+time);
      }
      for(const time of [84.5,84.75,85-1/30,82]){
        if(!same(empty,seats(time)))throw Error('Seats not cleared at '+time);
      }
      f.drawFrame(ctx,167.99,logo);
      f.drawFrame(ctx,.25,logo);
      const proof=crop(42,185,420,277);
      f.drawFrame(ctx,129,logo);
      f.drawFrame(ctx,.25,logo);
      if(!same(proof,crop(42,185,420,277)))throw Error('Seek changed the opening proof');
    },logoBytes.toString('base64'));
    return 'EV104-M2-L1 · Chromium canvas samples across all 42 beats passed';
  }finally{await browser.close()}
}
module.exports={verifyStudyHallFilm,verifyCanvas};
if(require.main===module){
  (async()=>{
    console.log(await verifyStudyHallFilm());
    if(process.argv.includes('--canvas'))console.log(await verifyCanvas());
  })().catch(error=>{console.error(error);process.exitCode=1});
}
