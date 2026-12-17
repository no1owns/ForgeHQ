/* BrandKicks leather color pipeline.
 * Edit the ORIGINAL one-material shoe through feathered UV atlas masks.
 * The old mesh-splitting method created jagged, overlapping colored faces.
 */
(()=>{
'use strict';
const files=['lowtop-original-albedo.jpg','lowtop-color-mask-0.png','lowtop-color-mask-1.png'];
const loadImage=src=>new Promise((resolve,reject)=>{
 const img=new Image();
 img.onload=()=>resolve(img);
 img.onerror=()=>reject(new Error('Failed to load lowtop atlas '+src));
 img.src='./'+src;
});
const assets=Promise.all(files.map(loadImage));
let generation=0;
const toRGB=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
function imageData(img,w,h){
 const c=document.createElement('canvas');
 c.width=w;c.height=h;
 const ctx=c.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0,w,h);
 return ctx.getImageData(0,0,w,h);
}
async function createColorway(colors,enabled){
 const imgs=await assets;
 const w=imgs[0].naturalWidth,h=imgs[0].naturalHeight;
 const base=imageData(imgs[0],w,h);
 const maskA=imageData(imgs[1],w,h).data;
 const maskB=imageData(imgs[2],w,h).data;
 const selected=['upper','overlay','heel','laces','midsole','outsole']
   .map(key=>toRGB(/^#[\da-f]{6}$/i.test(colors?.[key]||'')?colors[key]:'#F7F4EE'));
 const src=base.data;
 if(enabled){
  for(let i=0;i<src.length;i+=4){
   const weights=[maskA[i],maskA[i+1],maskA[i+2],maskB[i],maskB[i+1],maskB[i+2]];
   const sum=weights.reduce((a,b)=>a+b,0);
   if(sum<8)continue;
   const coverage=Math.min(1,sum/240);
   for(let c=0;c<3;c++){
    let pigment=0;
    for(let k=0;k<6;k++)pigment+=selected[k][c]*weights[k];
    pigment/=sum;
    const albedo=src[i+c]/235;
    const tinted=Math.max(0,Math.min(255,pigment*albedo));
    src[i+c]=Math.round(src[i+c]*(1-coverage)+tinted*coverage);
   }
  }
 }
 const canvas=document.createElement('canvas');
 canvas.width=w;canvas.height=h;
 canvas.getContext('2d').putImageData(base,0,0);
 return canvas.toDataURL('image/png');
}
async function apply({viewer,colors,enabled=true}){
 const token=++generation;
 try{
  if(!viewer?.model?.materials?.length)return false;
  const material=viewer.model.materials[0];
  const png=await createColorway(colors,enabled);
  if(token!==generation||!viewer.model?.materials?.includes(material))return false;
  const texture=await viewer.createTexture(png);
  if(token!==generation||!viewer.model?.materials?.includes(material))return false;
  const surface=material.pbrMetallicRoughness;
  surface.setBaseColorFactor('#FFFFFF');
  surface.setMetallicFactor(0);
  surface.setRoughnessFactor(.76);
  if(!surface.baseColorTexture)throw new Error('GLB has no base-color texture binding');
  surface.baseColorTexture.setTexture(texture);
  document.getElementById('material-status').textContent='Six shoe zones recolored through a continuous texture. Stitching and normals preserved.';
  return true;
 }catch(e){
  document.getElementById('material-status').textContent='Color texture could not be applied: '+e.message;
  return false;
 }
}
window.BrandKicksLowtop={apply,assets,method:'feathered-UV-albedo'};
})();
