// Only student-facing pilot assets belong in the static site.
function campusFiles(html, js) {
  const assets = ['campus.css','pilot.css','curriculum-data.js','stories.js','ee101.js','cinema.js','assets/hb-official.jpg','assets/pilot-frames.jpg'];
  for (const key of ['divider','fees','leakage','neighbour','square','family']) {
    for(const extension of ['mp4','jpg','vtt']) assets.push('films/'+key+'.'+extension);
  }
  const index = html.replace('../README.md','#/faculties').replace('>Plan</a>','>Faculties</a>')
    .replace('href="index.html">Original Studio','href="#/films">Animations');
  const campus = js.replace(/<a class="card" href="\.\.\/docs\/YOUTUBE[^]*?<\/a>/,
    '<a class="card" href="#/films"><h2>Animation library</h2><p>Six animated practice lessons with captions and transcripts.</p></a>')
    .replace('../docs/ARCHITECTURE.md','#/support').replace('Read account & storage rules','Visit student support')
    .replace("modal.showModal()","modal.querySelector('a')?.addEventListener('click',()=>modal.close());modal.showModal()");
  if ([index,campus].some(file=>file.includes('../'))) throw Error('Review internal links');
  return {assets,index,campus};
}
if (require.main===module) {
  const fs=require('node:fs');
  const read=k=>fs.readFileSync('proposal/'+k,'utf8');
  const {assets,index,campus}=campusFiles(read('campus.html'),read('campus.js'));
  // Build into a fresh output directory to avoid shipping stale files.
  fs.mkdirSync('public-campus');
  for(const dir of ['assets','films'])fs.mkdirSync('public-campus/'+dir);
  for(const file of assets)fs.copyFileSync('proposal/'+file,'public-campus/'+file);
  fs.writeFileSync('public-campus/index.html',index);
  fs.writeFileSync('public-campus/campus.js',campus);
}
