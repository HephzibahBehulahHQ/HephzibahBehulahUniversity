'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {lessons,lists,channel}=require('./check-classroom-links.cjs');
const owner='UCmeYrGHoxEQHF2WBtL4x88w';
function check(documents){
  const valid=new Set([channel,'https://www.youtube.com/channel/'+owner,
    ...Object.values(lists).map(id=>'https://www.youtube.com/playlist?list='+id),
    ...lessons.map(row=>'https://www.youtube.com/watch?v='+row[3])]);
  let count=0;
  if(!documents['AGENTS.md']?.includes('channel ID is '+owner+'.')||
     !documents['docs/YOUTUBE-PUBLISHING.md']?.includes(owner))throw Error('Check the University owner ID');
  for(const [name,source] of Object.entries(documents)){
    const urls=source.match(/https?:\/\/(?:www\.)?(?:youtube\.com\/(?:@|channel\/|watch\?|shorts\/|playlist\?)|youtu\.be\/)[^\s)<>"\x60]+/gi)||[];
    for(let url of urls){
      url=url.replace(/[.,;]+$/,'');
      if(!valid.has(url))throw Error(name+' has an unmapped classroom destination: '+url);
      count++;
    }
  }
  return count;
}
module.exports=check;
if(require.main===module){
  const root=path.join(__dirname,'..');
  const docs={};
  function scan(dir){
    for(const entry of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
      const key=dir+'/'+entry.name;
      if(entry.isDirectory())scan(key);
      if(entry.isFile()&&key.endsWith('.md'))docs[key]=fs.readFileSync(path.join(root,key),'utf8');
    }
  }
  scan('docs');
  for(const file of ['AGENTS.md','README.md'])docs[file]=fs.readFileSync(path.join(root,file),'utf8');
  console.log(check(docs)+' classroom URLs checked against the University map');
}
