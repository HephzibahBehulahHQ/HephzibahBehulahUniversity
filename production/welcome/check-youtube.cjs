// Run node production/welcome/check-youtube.cjs. Drawing commands only, no encoding.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const scene={};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'welcome.js'),'utf8'),scene);
const original=require('./episode.json');
const cut=scene.youtubeWelcome(original);
function check(ok,message){if(!ok)throw Error(message)}
check(!original.cut && cut!==original && cut.captions===original.captions && cut.starts===original.starts,'Do not mutate the campus episode');
let rejected=false;
try{scene.youtubeWelcome({...original,starts:[0,12]})}catch{rejected=true}
check(rejected,'Changed voice cues require review');
const noop=()=>{},gradient=()=>({addColorStop:noop}),logo={};
let words,lamps,marks,switchX,centreY,angle,receiptEdge,badge,baseline,captionY;
const ctx={
 canvas:{width:1920,height:1080},createLinearGradient:gradient,createRadialGradient:gradient,
 save:noop,restore:noop,scale:noop,rotate(r){angle=r},translate(x,y){centreY=y},beginPath:noop,
 lineTo:noop,roundRect(x,y,w,h){
   if(x===-93&&y===-62)receiptEdge=centreY+Math.abs(w/2*Math.sin(angle))+Math.abs(h/2*Math.cos(angle));
   if(x===810&&w===310)badge={top:y,bottom:y+h};
   if(x===0&&w===1280&&h===112)captionY=y;
 },stroke:noop,fill(){if(this.lamp){lamps.push([this.lamp,this.fillStyle]);this.lamp=null}},
 measureText:s=>({width:s.length*14}),fillText(s,x,y){if(s==='SCORE LATER')baseline=y;words.push(s);if(s.startsWith('Switch '))switchX=x},
 drawImage:img=>{if(img===logo)marks++},
 ellipse(x,y,r){if(x===850&&r===39)this.lamp=y}
};
function sample(ep,frame){
 words=[];lamps=[];marks=0;receiptEdge=badge=baseline=captionY=null;
 const time=frame/30;
 scene.drawFrame(ctx,time,ep,logo);
 check(marks===1&&words.includes('Hephzibah Behulah University'),'Branding '+frame);
 const i=ep.starts.findLastIndex(t=>t<=time);
 check(words.join(' ').includes(ep.captions[i]),'Caption '+frame);
}
function circuit(branch,closed,frame){
 check(words.includes(branch?'Independent branches':'One shared path')&&words.includes(closed?'Switch closed':'Switch open'),'Circuit label '+frame);
 lamps.sort((a,b)=>a[0]-b[0]);
 const on='#fff5b4',off='#15253f';
 check(lamps.length===2&&lamps[0][0]===267&&lamps[0][1]===(closed?on:off)&&
   lamps[1][0]===(branch?398:509)&&lamps[1][1]===(branch||closed?on:off),'Lamp states '+frame);
}
check(scene.duration===132,'Unexpected timeline');
for(let frame=0;frame<3960;frame++){
 sample(cut,frame);
 if(frame>=480&&frame<768)check(switchX===640,'Switch label clear of lamp '+frame);
 if(frame>=480&&frame<960)circuit(frame>=768,frame<720||(frame>801&&frame<876),frame);
 if(frame>=960&&frame<1260)check(words.filter(x=>x==='?').length===2&&!words.includes('€3.60')&&!words.includes('€2.00'),'Early fee answer '+frame);
 if(frame===1275||frame===1410)check(words.includes('€3.60')&&words.includes(frame===1275?'€2.00':'€4.00'),'Invoice '+frame);
 if(frame>=1530&&frame<1770)check(words.includes('RECEIPT')&&!words.includes('12:00')&&!words.includes('SALES'),'Leaked receipt '+frame);
 if(frame>=1770&&frame<2010){
   check(words.includes('12:00')&&words.includes('SALES'),'Receipt reveal '+frame);
   check(badge&&receiptEdge>0&&badge.top-receiptEdge>=8&&captionY-badge.bottom>=8,'Receipt or caption collision '+frame);
   check(baseline-badge.top>=26&&badge.bottom-baseline>=10,'Score label outside badge '+frame);
   sample(original,frame);
   check(badge.top===492&&badge.bottom===553&&baseline===532,'Campus badge moved '+frame);
 }
}
for(const [sec,branch,closed] of [[19,false,true],[23,false,false],[24.5,true,false],[28,true,true],[30,true,false]]){
 sample(original,sec*30);circuit(branch,closed,sec*30);
}
sample(original,39*30);check(words.includes('€3.60'),'Campus fee timing changed');
sample(original,54*30);check(words.includes('12:00'),'Campus receipt timing changed');
console.log('Welcome · 3,960 source frames, branding, caption text, three predictions, 240 badge positions and campus controls passed');
