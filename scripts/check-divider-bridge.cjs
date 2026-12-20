async function verifyBridge(t){
 const p=await t.context().newPage();
 try{
 await p.addInitScript(()=>{delete window.showSaveFilePicker});
 await t.evaluate(()=>location.hash='/lesson/EE101/EE101-M2-L3');
 await t.locator('#prediction').fill('3.33');
 await t.locator('#calculate').click();
 await t.locator('#capture').click();
 const initialDownload=t.waitForEvent('download');await t.locator('#native-save').click();
 const read=async item=>{let chunks=[];for await(const chunk of await item.createReadStream())chunks.push(chunk);return Buffer.concat(chunks)};
 const original=await read(await initialDownload);
 const put=(element,buffer)=>element.setInputFiles({name:'EE101.adigun.json',mimeType:'application/json',buffer});
 await p.goto('https://adigunsimulator.hephzibahbehulah.com/#studio',{waitUntil:'domcontentloaded'});
 p.on('dialog',d=>d.accept());
 await put(p.locator('#import-file'),original);
 await p.getByText('EE101 • Divider',{exact:true}).first().waitFor();
 await p.locator('#run-simulation').click();
 await p.getByText('3.33333 V',{exact:true}).first().waitFor();
 const summary=await p.locator('body').innerText();
 if(!summary.includes('Warnings (0)')||!summary.includes('Errors (0)'))throw Error('wiring');
 await p.getByText('Simulation completed',{exact:true}).first().waitFor();await p.getByRole('button',{name:'R2 Resistor'}).click();await p.locator('#property-value').fill('4000 Ω');await p.locator('#property-value').press('Tab');await p.locator('#run-simulation').click();await p.getByText('Simulation completed',{exact:true}).first().waitFor();await p.getByText('4 V',{exact:true}).first().waitFor();await p.getByText('Simulation completed',{exact:true}).first().waitFor();await p.getByText('File',{exact:true}).first().click();let dl=p.waitForEvent('download',{timeout:6000});await p.getByText('Save as file…',{exact:true}).click();await p.getByText('Save to selected destination',{exact:true}).click();let saved=await dl;const body=await read(saved);const result=JSON.parse(body.toString());
 await put(t.locator('#native-file'),body);
 await t.getByText(/Loaded 5 V/).first().waitFor();
 if(await t.locator('#r2').inputValue()!=='4000')throw Error('Studio edit lost');
 await p.reload({waitUntil:'domcontentloaded'});
 await put(p.locator('#import-file'),body);
 await p.getByText('EE101 • Divider',{exact:true}).first().waitFor();
 await p.locator('#run-simulation').click();
 await p.getByText('4 V',{exact:true}).first().waitFor();
 if(!await t.locator('#native-save').isDisabled())throw Error('stale export');
 
 await put(t.locator('#native-file'),Buffer.from(JSON.stringify(result)));
 await t.getByText(/4000 Ω/).first().waitFor();
 await t.locator('#prediction').fill('4');await t.locator('#calculate').click();
 if(!(await t.locator('#calculated').innerText()).includes('4.0000 V'))throw Error('comparison');
 result.breadboard.jumpers=[];
 await put(t.locator('#native-file'),Buffer.from(JSON.stringify(result)));
 await t.getByText(/Inputs unchanged/).first().waitFor();
 if(await t.locator('#r2').inputValue()!=='4000')throw Error('invalid import');
 return 'Native divider opened, solved, saved and read back. Edited values and invalid wiring checked.';
 }finally{await p.close()}
}
module.exports = verifyBridge;
