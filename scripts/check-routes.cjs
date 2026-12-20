async function verifyRoutes(t,width){
 await t.setViewportSize({width,height:820});
 return t.evaluate(()=>{
 const routes=['','welcome','campus-life','faculties','catalogue','dashboard','verify','library','films','support','research','assignment/EE101','practice/EE101','workshop/EE101'];
 for(const f of window.HB_CURRICULUM.faculties){
 routes.push('faculty/'+f.id);
 for(const d of f.departments){
 routes.push('department/'+d.id);
 for(const c of d.courses){
 routes.push('course/'+c.id);
 for(const m of c.modules){
 if(c.id==='EE101')routes.push('assessment/EE101/'+m.id);
 routes.push('module/'+c.id+'/'+m.id);
 for(const l of m.lessons)routes.push('lesson/'+c.id+'/'+l.id)
 }}}}
 const bad=[],links=new Set(),paths=new Set(routes.map(s=>'#/'+s));
 for(const route of routes){
 history.replaceState(null,'','#/'+route);
 try{render();const app=document.querySelector('#app');
 if(!app.querySelector('h1')||app.textContent.includes('That page was not found'))bad.push([route,'missing']);
 if(document.documentElement.scrollWidth>innerWidth+2)bad.push([route,'overflow',document.documentElement.scrollWidth]);
 for(const a of app.querySelectorAll('a[href^="#/"]'))if(!paths.has(a.hash))links.add(a.hash)
 }catch(e){bad.push([route,e.message])}}
 return {routes:routes.length,failed:bad.length,first:bad.slice(0,6),unknown:[...links].slice(0,10)};
 });
}
module.exports = verifyRoutes;
