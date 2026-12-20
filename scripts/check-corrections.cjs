async function verifyCorrections(t){
 const go=async sub=>{await t.evaluate(sub=>location.hash='/lesson/EE101/'+sub,sub)};
 await go('EE101-M2-L3');await t.locator('#prediction').waitFor();
 if(!await t.locator('.lesson h1').evaluate(h=>h===document.activeElement))throw Error('focus');
 for(const [id,value] of [['#vin','5'],['#r1','1000000'],['#r2','1'],['#prediction','0']])await t.locator(id).fill(value);
 await t.locator('#calculate').click();await t.locator('#capture').click();
 for(const target of ['#calculated','.ee-reading']){
 const text=await t.locator(target).first().innerText();
 if(!text.includes('0.000005 V'))throw Error(text);
 }
 await go('EE101-M4-L3');await t.locator('#guess').waitFor();
 if(await t.locator('#exp-diagram svg').count())throw Error('early answer');
 await t.locator('#guess').fill('3.28');await t.locator('#guess').press('Enter');
 await t.locator('#exp-diagram svg').waitFor();
 await t.locator('#guess').fill('3.2');
 if(await t.locator('#exp-diagram svg').count())throw Error('stale answer');
 return 'passed';
}
module.exports = verifyCorrections;
