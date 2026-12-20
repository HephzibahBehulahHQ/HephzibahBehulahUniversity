// node scripts/check-public-claims-film.cjs
// Optional actual Chromium canvas sampling: node scripts/check-public-claims-film.cjs --canvas
// No network, speech synthesis, file writes, media publishing or student build changes.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const source=read('proposal/public-claims-film.js');
const script=read('docs/faculties/po105-public-claims-film.md');
const lesson=read('proposal/public-claims.js');
const logo={naturalWidth:480,naturalHeight:220};
const check=(condition,message)=>{if(!condition)throw Error(message)};
function mustFail(fn,pattern){
  try{fn()}catch(e){if(pattern.test(e.message))return;throw e}
  throw Error('Expected failure '+pattern);
}
function profile(){
  const marks={frames:0,logos:0,watermarks:0,depth:0,text:[],geometry:[],draws:0};
  const ctx={
    save(){marks.depth++;marks.frames++;marks.text=[];marks.geometry=[]},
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
      if(name==='ellipse'||name==='roundRect')marks.geometry.push([name,ctx.fillStyle,...args]);
      marks.draws++;
    };
  }
  return {ctx,marks};
}
async function verifyPublicClaimsFilm(){
  const root={};
  new Function('window',source)(root);
  const f=root.PublicClaimsFilm;
  check(f.id==='PO105-M4-L1'&&f.width===1080&&f.height===1920&&f.fps===30,'format');
  check(f.beat===5&&f.duration===360&&f.cues.length===72,'episode duration');
  const rows=script.split('\n').filter(l=>/^\| \d\d ·/.test(l)).map(l=>l.split('|').map(v=>v.trim()));
  const holds=[7,19,29,40,51,60];
  const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  check(rows.length===72&&f.narration.length===72,'script rows');
  const blocks=f.vtt.trim().split('\n\n');
  check(blocks.shift()==='WEBVTT'&&blocks.length===66,'caption count');
  for(let i=0;i<72;i++){
    const c=f.cues[i],row=rows[i],a=clock(i*5),b=clock(i*5+5);
    check(row[1]===String(i+1).padStart(2,'0')+' · '+a+'–'+b,'script time '+i);
    check(c.number===i+1&&c.start===i*5&&c.end===i*5+5&&f.at(c.start)===c&&f.at(c.end-1/30)===c,'beat '+i);
    check((c.lines.join('<br>')||'—')===row[2]&&c.lines.length<=2&&c.lines.every(s=>s.length<=40),'script wording '+i);
    if(holds.includes(i+1)){
      check(!c.text&&f.narration[i]===null,'prediction leaked '+i);
      continue;
    }
    const expected=[String(i+1),'00:'+a+'.000 --> 00:'+b+'.000',...c.lines].join('\n');
    check(blocks.shift()===expected,'VTT cue '+i);
    const slot=f.narration[i];
    check(slot.cue===i+1&&slot.text===c.text&&slot.start===i*5+.1&&slot.limit===4.8,'voice slot '+i);
  }
  check(!blocks.length&&f.transcript.trim().split(/\s+/).length===627,'transcript');
  check(f.transcript.replace(/\s+/g,' ')===f.cues.filter(c=>c.text).map(c=>c.text).join(' '),'transcript order');
  check(lesson.includes('May had 60 enquiries and 36 timely replies')&&lesson.includes('June had 90 enquiries and 45 timely replies'),'ledger');
  check(lesson.includes((f.cues[4].text+' '+f.cues[5].text).split(' Should we print it?')[0].replace('twenty-five percent','25%')),'bulletin');
  check(f.cues[30].display.includes(100*(45-36)/36+'%'),'count growth');
  check(f.cues[45].display.includes(100*(90-60)/60+'%'),'volume growth');
  check(f.cues[42].display==='−'+(36/60*100-45/90*100)+' percentage points','share change');
  mustFail(()=>f.at(360),/Outside/);mustFail(()=>f.at(-1),/Outside/);
  mustFail(()=>f.drawFrame({},0,null),/Decode/);

  const {ctx,marks}=profile();
  const printedAt=new Map([[19,'Enquiries ?'],[20,'Enquiries  3'],[29,'?'],[30,'9 ÷ 36 = ¼'],
    [40,'?'],[41,'50%'],[43,'−10 percentage points'],[52,'June without change unknown'],
    [63,'Share         60% → 50%'],[69,'PRINT'],[72,'Next · PO105-M4-L2']]);
  for(const [number,label] of printedAt){
    f.drawFrame(ctx,(number-1)*5+3,logo);
    check(marks.text.includes(label),'visible answer '+number);
  }
  for(const number of holds){
    f.drawFrame(ctx,(number-1)*5+2,logo);
    check(marks.text.includes('THINK'),'hold '+number);
    if(number===40)check(!marks.text.includes('50%'),'June answer shown early');
  }

  // Geometry checks catch cues that are correct in the caption but wrong on the print bed.
  function sample(number,elapsed){
    f.drawFrame(ctx,(number-1)*5+elapsed,logo);
    return {has:s=>marks.text.includes(s),shapes:marks.geometry};
  }
  for(const time of [0,.5,2.5,4.96]){
    const boxes=sample(29,time).shapes.filter(([kind,,x,,w])=>kind==='roundRect'&&x===301&&w===100);
    check(boxes.length===2&&boxes[0][1]===boxes[1][1],'unequal baseline hints');
    const june=sample(40,time);
    check(june.has('More, fewer or equal?')&&june.has('JUNE   ?')&&!june.has('50%'),'silent June choices');
  }
  for(const [number,answer] of [[20,'3 enquiries · 1 person'],[24,'36 replies'],[25,'45 replies'],
    [37,'60%'],[41,'50%'],[46,'30 ÷ 60 = 50%'],[47,'9 ÷ 36 = 25%']]){
    check(!sample(number,.1).has(answer)&&sample(number,3).has(answer),'reveal timing '+number);
  }
  const grip=(n,t)=>{
    const hand=sample(n,t).shapes.findLast(([kind,color,,,rx])=>kind==='ellipse'&&color==='#ffc75e'&&rx===6);
    check(hand,'missing hand contact '+n);
    return hand.slice(2,4);
  };
  check(grip(26,4)[1]<grip(26,1)[1]&&grip(27,3)[0]<grip(27,0)[0],'nine handoff');
  check(grip(41,1.3)[1]<grip(40,4)[1],'cover lift');
  check(grip(69,4)[1]<grip(69,2)[1],'proof catch');
  const stamp=t=>sample(32,t).shapes.find(([kind,,,y,w,h])=>kind==='roundRect'&&w===44&&h===12)[3];
  check(stamp(.7)>stamp(0)&&stamp(.7)+12<469&&stamp(4)<stamp(.7),'stamp hesitation');
  check(sample(48,1).has('May   60%')&&sample(48,4).has('June   50%'),'rail comparison');
  for(const label of ['Rowan Hall','Other office','APR','MAY','JUN','Check both pre-June trends']){
    check(sample(56,3).has(label),'comparison '+label);
  }
  const cards=sample(68,3);
  check(cards.has('Fictional figures')&&cards.has('Method guidance')&&cards.has('OSR · Sep 2023'),'source roles');
  check(!sample(71,1).has('Cause?')&&sample(71,4).has('Cause?'),'notebook stamps');
  check(sample(72,4.95).has('EDITOR’S NOTEBOOK'),'hold notebook');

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
      const cue=f.cues[Math.floor(frames/150)];
      check(cue.lines.every(line=>marks.text.includes(line)),'burnt captions '+frames);
      check(marks.frames===marks.logos&&marks.frames===marks.watermarks,'missing mark '+frames);
      check(options.keyFrame===(frames%150===0),'cue keyframe');
      this.output({type:options.keyFrame?'key':'delta',byteLength:1,copyTo:a=>{a[0]=1}},
        frames===0?{decoderConfig:{description:new Uint8Array([1])}}:{});
      frames++;
    }
    async flush(){}
    close(){this.state='closed'}
  };
  root.packVideo=(samples,keys,config,w,h,fps)=>{
    check(samples.length===10800&&keys.length===72&&keys[71]===10651&&config.length===1,'mux inputs');
    check(w===1080&&h===1920&&fps===30,'mux dimensions');packed=true;return new Uint8Array([1]);
  };
  const doc={createElement(tag){check(tag==='canvas','canvas');return {getContext:()=>ctx}}};
  new Function('window','document',source)(root,doc);
  const visual=await root.PublicClaimsFilm.renderVisual(logo,(done,total)=>{
    check(total===10800&&done===++progress*30,'progress');
  });
  check(packed&&frames===10800&&closed===frames&&progress===360&&marks.depth===0,'frame count');
  const clips=f.narration.map(c=>c?new Float32Array([.25,-.25]):null);
  const mix=f.mixVoice(clips);
  check(mix.length===8640000,'voice track length');
  for(const [i,c] of f.narration.entries()){
    const start=i*120000;
    check(mix[start+2400]===(c ? .25 : 0),'voice alignment '+i);
    if(!c)check(mix.subarray(start,start+120000).every(v=>v===0),'hold audio '+i);
  }
  mustFail(()=>f.mixVoice([]),/72/);
  for(const [i,bad,reason] of [[6,new Float32Array([.5]),/hold/],[0,null,/format/],
    [0,new Float32Array(115201),/timing/],[0,new Float32Array([0]),/Missing/],
    [0,new Float32Array([NaN]),/Invalid/],[0,new Float32Array([1]),/Invalid/]]){
    const changed=clips.slice();changed[i]=bad;mustFail(()=>f.mixVoice(changed),reason);
  }
  const media={};
  root.narratedMaster=(m,v,a)=>m===media&&v===visual&&a.length===8640000;
  check(await f.withVoice(visual,clips,media),'voice adapter');
  return 'PO105-M4-L1 · 72 beats, 66 VTT cues, 6 silent holds, 10,800 simulated frames, both branding calls and voice adapter passed';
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
      const f=window.PublicClaimsFilm;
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
      // Compare only the actual lettering, immediately before and after the arm is painted.
      // Sample all beats twice a second and every frame during the high reaches.
      const reaching=new Set([26,27,30,31,32,39,40,41,48,69,71]);
      const fill=ctx.fillText.bind(ctx);
      let before,box,frames=0;
      ctx.fillText=(value,x,y,width)=>{
        fill(value,x,y,width);
        if(y!==551||x<=300)return;
        const span=Math.min(width,ctx.measureText(value).width);
        box=[Math.floor(2*x-span),1078,Math.ceil(2*span),48];
        before=ctx.getImageData(...box).data;
      };
      for(let i=0;i<f.duration*f.fps;i++){
        const number=1+Math.floor(i/(f.beat*f.fps));
        if(i%15&&!reaching.has(number))continue;
        before=null;
        f.drawFrame(ctx,i/f.fps,logo);
        if(!before)throw Error('Missing desk readout at frame '+i);
        const after=ctx.getImageData(...box).data;
        let letters=0;
        for(let j=0;j<before.length;j+=4){
          if(before[j]<=150)continue;
          letters++;
          if(before[j]!==after[j]||before[j+1]!==after[j+1]||before[j+2]!==after[j+2])
            throw Error('Obscured readout at cue '+number+', frame '+i);
        }
        if(!letters)throw Error('Blank readout at frame '+i);
        frames++;
      }
      if(frames!==2260)throw Error('Readout coverage '+frames);
      ctx.fillText=fill;
      f.drawFrame(ctx,359.99,logo);
      f.drawFrame(ctx,.25,logo);
      const proof=crop(42,185,420,277);
      f.drawFrame(ctx,204,logo);
      f.drawFrame(ctx,.25,logo);
      if(!same(proof,crop(42,185,420,277)))throw Error('Seek changed the opening proof');
    },logoBytes.toString('base64'));
    return 'PO105-M4-L1 · Chromium canvas and 2,260 readout checks across 72 beats passed';
  }finally{await browser.close()}
}
module.exports={verifyPublicClaimsFilm,verifyCanvas};
if(require.main===module){
  (async()=>{
    console.log(await verifyPublicClaimsFilm());
    if(process.argv.includes('--canvas'))console.log(await verifyCanvas());
  })().catch(error=>{console.error(error);process.exitCode=1});
}
