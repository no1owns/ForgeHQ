const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const config=fs.readFileSync(path.join(root,'configurator.js'),'utf8');
const studio=fs.readFileSync(path.join(root,'studio.js'),'utf8');
const render=fs.readFileSync(path.join(root,'studio-render.js'),'utf8');
for(const needle of ['studio-render.js','Leather / 6 color regions','tone-mapping="agx"']){
 if(!html.includes(needle))throw Error('Missing HTML: '+needle);
}
for(const needle of ['white-leather-sneaker-editable.glb','LIFESTYLE_PARTS','Leather quarter','Rubber base']){
 if(!config.includes(needle))throw Error('Missing lifestyle configurator: '+needle);
}
if(studio.includes('ensureEditableRunner'))throw Error('Brand explorer still forces runner');
if(!studio.includes('BrandKicksStudio.capture'))throw Error('Studio renderer not wired');
if(!render.includes('1800')||!render.includes('findContentBounds'))throw Error('High res rendering absent');
function glb(file){
 const b=fs.readFileSync(path.join(root,file));
 if(b.toString('ascii',0,4)!=='glTF'||b.readUInt32LE(8)!==b.length)throw Error('GLB header: '+file);
 const data=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'));
 return data;
}
const runner=glb('running-sneaker-neutral.glb');
const shoe=glb('white-leather-sneaker-editable.glb');
if(runner.materials.length!==8)throw Error('Runner materials expected 8');
if(shoe.materials.length!==6)throw Error('Low-top materials expected 6');
if(shoe.meshes[0].primitives.length!==6)throw Error('Low-top primitives expected 6');
const actual=new Set(shoe.materials.map(m=>m.name));
for(const name of ['Leather toe','Leather quarter','Leather heel','Collar & tongue','Sole edge','Rubber base']){
 if(!actual.has(name))throw Error('Missing zone '+name);
}
for(const m of shoe.materials){
 if(m.pbrMetallicRoughness.metallicFactor!==0)throw Error('Leather/rubber should not be metallic');
}
console.log('PASS: v9: 2 GLBs, 6 lifestyle editable materials, studio capture wiring, and render path');
