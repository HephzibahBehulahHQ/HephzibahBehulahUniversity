async function verifyTranscriptNavigation(page,base,lessons){
  const root=new URL('/',base).href;
  const pages=lessons.map(([,id])=>['lesson/'+id.split('-')[0]+'/'+id,Array.from({length:16},(_,i)=>8*i)]);
  pages.push(['welcome',[0,8,16,24,32,42,51,59,67,75,83,91,99,107,115,124]]);
  let checked=0;
  for(const width of [320,1440]){
    await page.setViewportSize({width,height:width===320?568:900});
    for(const [path,times] of pages){
      await page.goto(root+'#/'+path,{waitUntil:'domcontentloaded'});
      const video=page.locator('main video[controls]').first();
      await video.waitFor({timeout:6000});
      const buttons=page.locator('main .transcript-seek');
      if(await buttons.count()!==times.length)throw Error(path+' button count '+await buttons.count());
      if(!await buttons.first().isVisible())await page.getByText('Read the timed transcript',{exact:true}).first().click();
      if(!await buttons.evaluateAll((items,times)=>items.every((b,i)=>{
        const [m,s]=b.innerText.trim().split(/\s/)[0].split(':').map(Number);
        return (m*60+s===times[i])&&b.getBoundingClientRect().right<=innerWidth+1&&b.clientWidth>=40&&b.scrollWidth<=b.clientWidth+1;
      }),times))throw Error(path+' transcript timing or overflow '+width);
      for(const i of [0,7,15]){
        const button=buttons.nth(i);
        await button.focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction(seconds=>{
          const v=document.querySelector('main video[controls]');
          return document.activeElement===v&&v.paused&&v.readyState>=1&&Math.abs(v.currentTime-seconds)<0.15
        },times[i],{timeout:6000}).catch(()=>{throw Error(path+' scene '+i+' focus or seek')});
        checked++;
      }
    }
  }
  return checked+' keyboard jumps and all 16 timestamps on ten lessons and welcome at both widths passed';
}
module.exports=verifyTranscriptNavigation;
