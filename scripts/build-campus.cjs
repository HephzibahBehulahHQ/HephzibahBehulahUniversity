// Only student-facing assets belong in the static site.
function campusFiles(html, js) {
  const assets = ['degree-prospectus.js','production-catalogue.js','production-catalogue-ui.js','tr202.js','ev205.js','tr205.js','ee205.js','ai204.js','ev204.js','tr204.js','ee204.js','ai203.js','ev203.js','tr203.js','ee203.js','ai202.js','tr201.js','ev202.js','ee202.js','po205.js','tr104.js','ee104.js','ai104.js','ev201.js','tr105.js','ee105.js','ai102.js','ee101-parallel.js','ee101-portfolio.js','legal-sources.js','rights.js','transparency.js','public-claims.js','ev102-questions.js','ev102-traditions.js','ev102-ethics.js','ev102-disagreement.js','ee102-m1.js','ee102-m2.js','ee102-m3.js','ee102-m4.js','ev103-communities.js','ev103-councils.js','ev103-reform.js','ev103-histories.js','policy-problem.js','stakeholders.js','policy-options.js','implementation.js','ee103-m1.js','ee103-m2.js','ee103-m3.js','ee103-m4.js','ev105-worship.js','ev105-rights.js','ev105-access.js','ev105-consent.js','public-value.js','evaluation-design.js','distribution.js','policy-audit.js','ai201-contracts.js','ai201-validation.js','ai201-versions.js','ai201-integration.js','states.js','diplomacy.js','interdependence.js','cooperation.js','human-security.js','development.js','negotiation.js','reform.js','python-values.js','python-loops.js','python-functions.js','python-files.js','tr101-scarcity.js','tr101-supply.js','tr101-inflation.js','tr101-indicators.js','tr103-users.js','tr103-value.js','tr103-costs.js','tr103-assumptions.js','electoral-systems.js','powers.js','institutional-checks.js','comparative-case.js','liberty.js','legitimacy.js','justice.js','arguments.js','pluralism.js','representation.js','leadership.js','deliberation.js','films/welcome.mp4','assets/welcome-cover.jpg','films/welcome.vtt','assets/cinema/chicago-aerial.mp4','assets/cinema/chicago-aerial.jpg','assets/cinema/energy-city-artwork.mp4','assets/cinema/energy-city-artwork.jpg','assets/fonts/Rajdhani-SemiBold.ttf','assets/fonts/Rajdhani-OFL.txt','assets/cinema/campus-life.png','gate.js','portal.js','assets/cinema/campus-life.vtt','assets/cinema/campus-life.mp4','ev-fourth.js','rms-study.js','citizenship.js','needs-study.js','phase-study.js','branches.js','safeguarding-study.js','filter-study.js','public-services.js','referral-study.js','sampling-study.js','accountability.js','neighbour.js','ai-intro.js','budget.js','listening.js','ai-second.js','diversification.js','trading-fourth.js','ai-third.js','ev-first.js','ev-second.js','ai-evaluation.js','trading.js','load-case.js','study-plan.js','campus.css','account.js','module-study.js','sensor.js','pilot.css','curriculum-data.js','stories.js','ee101.js','foundations.js','cinema.js','assets/HBU-logo.png','assets/hb-official.jpg','assets/pilot-frames.jpg','assets/EE101.png','manifest.webmanifest','app-icon-192.png','app-icon-512.png','robots.txt','sitemap.xml'];
  for (const key of ['loop','divider','paths','meter','ribbons','fees','leakage','neighbour','square','family']) {
    assets.push('assets/'+key+'.png');
    for(const extension of ['mp4','jpg','vtt']) assets.push('films/'+key+'.'+extension);
  }
  const index = html.replace('../README.md','#/faculties').replace('>Plan</a>','>Faculties</a>')
    .replace('href="index.html">Original Studio','href="#/films">Animations');
  const campus = js;
  if ([index,campus].some(file=>file.includes('../'))) throw Error('Review internal links');
  return {assets,index,campus};
}
module.exports = {campusFiles};
if (require.main===module) {
  const fs=require('node:fs');
  const prospectus=JSON.parse(fs.readFileSync('curriculum/degree-prospectus.json','utf8'));
  fs.writeFileSync('proposal/degree-prospectus.js','window.HBU_DEGREE_PROSPECTUS='+JSON.stringify(prospectus)+';\n');
  const read=k=>fs.readFileSync('proposal/'+k,'utf8');
  const {assets,index,campus}=campusFiles(read('campus.html'),read('campus.js'));
  // Build into a fresh output directory to avoid shipping stale files.
  fs.mkdirSync('public-campus');
  for(const dir of ['assets','films','assets/cinema','assets/fonts','hbu'])fs.mkdirSync('public-campus/'+dir);
  for(const file of assets)fs.copyFileSync('proposal/'+file,'public-campus/'+file);
  fs.writeFileSync('public-campus/index.html',index);
  fs.writeFileSync('public-campus/hbu/index.html',index);
  fs.writeFileSync('public-campus/campus.js',campus);
}
