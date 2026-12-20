// Run from the repository root with a Playwright browser, built campus URL
// and PGlite constructor. Never supply an existing database or student file.
const journey = require('./check-ee101-portfolio-journey.cjs');
const {readFile} = require('node:fs/promises');
const {join} = require('node:path');

async function collectDrafts(browser, campusURL) {
  const campus = new URL(campusURL);
  campus.hash = '#/portfolio/EE101';
  const context = await browser.newContext({acceptDownloads:true,serviceWorkers:'block'});
  try {
    await context.route('**/*',route=>{
      const req=route.request();
      return ['GET','HEAD'].includes(req.method()) && new URL(req.url()).origin===campus.origin
        ?route.continue():route.abort();
    });
    const page = await context.newPage();
    const drafts = [];
    page.on('download',d=>{
      if(d.suggestedFilename()==='EE101-portfolio-v1.json')drafts.push(d);
    });
    await page.goto(campus.href,{waitUntil:'domcontentloaded'});
    await journey(page);
    return await Promise.all(drafts.map(async d=>{
      const chunks=[];
      for await(const part of await d.createReadStream())chunks.push(part);
      return Buffer.concat(chunks).toString('utf8');
    }));
  } finally {await context.close()}
}

async function verifyPortfolioReceipts(db,versions){
  const assert=(ok,label)=>{if(!ok)throw Error('EE101 receipt · '+label)};
  assert(versions.length===2,'two device drafts');
  await db.exec('begin; set constraints all deferred;');
  try{
    const {rows:[{id}]}=await db.query('select gen_random_uuid() as id');
    await db.query("insert into hephzibah_university.memberships(member_id,auth_user_id,state) values($1,$1,'active')",[id]);
    await db.query("insert into hephzibah_university.enrolments(member_id,course_id,state) values($1,'EE101','active')",[id]);
    await db.exec('set local role service_role');
    const receipt=async(n,payload=null)=>(await db.query('select hephzibah_university.ee101_portfolio_receipt($1::uuid,$2::integer,$3::jsonb) as r',[id,n,payload])).rows[0].r;
    const [original,revision]=versions;
    const first=await receipt(1,original);
    assert(first.status==='ok'&&first.receipt,'first version '+first.status);
    assert((await receipt(1,original)).receipt===first.receipt,'retry receipt');
    assert((await receipt(1,revision)).status==='conflict','overwrite blocked');
    const second=await receipt(2,revision);
    assert(second.status==='ok'&&second.receipt&&second.receipt!==first.receipt,'second version '+second.status);
    for(const [index,text] of versions.entries()){
      const stored=await receipt(index+1);
      const eq=await db.query('select $1::jsonb = $2::jsonb as same',[text,JSON.stringify(stored.evidence)]);
      assert(eq.rows[0].same,'exact evidence '+(index+1));
      assert(stored.evidence.divider.readings.length===index+2,'trial count');
    }
    assert((await receipt(null)).receipt===second.receipt,'latest receipt');
  }finally{await db.exec('rollback')}
  const check=await db.query('select count(*) as n from hephzibah_university.ee101_portfolio_attempts');
  assert(Number(check.rows[0].n)===0,'attempt rollback');
  return 'Two device exports, retry, overwrite rejection, historical and latest receipts passed';
}

async function verifyDeviceReceipts(browser,campusURL,PGlite){
  const {files,verifyPortfolioSQL}=await import('./check-ee101-portfolio-sql.mjs');
  const sources={};
  for(const name of files)sources[name]=await readFile(join(__dirname,'..','database',name),'utf8');
  const drafts=await collectDrafts(browser,campusURL);
  let result;
  await verifyPortfolioSQL(PGlite,sources,async db=>{
    result=await verifyPortfolioReceipts(db,drafts);
  });
  if(!result)throw Error('Missing device check');
  return result;
}
module.exports=verifyDeviceReceipts;
