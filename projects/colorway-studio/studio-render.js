/* BrandKicks v9: high-resolution physically-inspired studio compositing.
 * Preserves the exact live material colors of the selected 3D model.
 * This is an enhanced PBR 3D render, NOT generative photorealistic photography.
 */
(()=>{
'use strict';
const settings={
 seamless:{top:'#F7F6F3',bottom:'#D8D5CD',floor:'#D0CDC6',ink:'#333430',exposure:1.07,shadow:1.05,softness:.85,environment:'./scenes/studio-light-1k.hdr'},
 editorial:{top:'#E9E0D4',bottom:'#B1A99A',floor:'#AFA493',ink:'#2B2A27',exposure:1.1,shadow:1.15,softness:.7,environment:'./scenes/studio-light-1k.hdr'},
 contrast:{top:'#5C5D5A',bottom:'#171A19',floor:'#202422',ink:'#F6F5F1',exposure:.87,shadow:1.65,softness:.44,environment:'./scenes/studio-light-1k.hdr'},
 winter:{top:'#EDEEF0',bottom:'#BBC6D0',floor:'#D5D9DC',ink:'#303A40',exposure:1.05,shadow:1.05,softness:.84,environment:'./scenes/winter-light-1k.hdr',photo:'./scenes/winter-snow.jpg'}
};
const sleepFrames=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
const PHOTO_CACHE=new Map();
async function photoFor(look) {
 if(!look.photo)return null;
 if(!PHOTO_CACHE.has(look.photo)){
  PHOTO_CACHE.set(look.photo,new Promise((resolve,reject)=>{
   const img=new Image();
   img.onload=()=>resolve(img);
   img.onerror=()=>reject(new Error('Campaign photograph unavailable'));
   img.src=look.photo;
  }));
 }
 return PHOTO_CACHE.get(look.photo);
}
function drawImageCover(ctx,img,w,h){
 const r=Math.max(w/img.naturalWidth,h/img.naturalHeight);
 const iw=img.naturalWidth*r,ih=img.naturalHeight*r;
 ctx.drawImage(img,(w-iw)/2,(h-ih)/2,iw,ih);
}

function imageFrom(data){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Unable to decode the 3D render'));img.src=data;});}
function rounded(x){return Math.round(x);}
function findContentBounds(image) {
 const small=document.createElement('canvas');
 small.width=300;small.height=200;
 const ctx=small.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(image,0,0,300,200);
 const pixels=ctx.getImageData(0,0,300,200).data;
 let left=300,top=200,right=0,bottom=0,opaque=0;
 for(let y=0;y<200;y+=2)for(let x=0;x<300;x+=2){
  const i=(y*300+x)*4;
  if(pixels[i+3]>42){left=Math.min(x,left);top=Math.min(y,top);right=Math.max(x,right);bottom=Math.max(y,bottom);opaque++;}
 }
 if(!opaque)throw new Error('3D capture returned an empty frame; confirm the shoe is visible and retry');
 if(opaque>13500)return {x:0,y:0,w:image.width,h:image.height,transparent:false};
 const sx=image.width/300,sy=image.height/200;
 return {x:Math.max(0,Math.floor((left-5)*sx)),y:Math.max(0,Math.floor((top-5)*sy)),
   w:Math.min(image.width,Math.ceil((right-left+10)*sx)),h:Math.min(image.height,Math.ceil((bottom-top+10)*sy)),transparent:true};
}
async function captureLarge(viewer,look) {
 if(!viewer.model?.materials?.length)throw new Error('3D model is not loaded');
 const saved={width:viewer.style.width,height:viewer.style.height,position:viewer.style.position,
   left:viewer.style.left,top:viewer.style.top,zIndex:viewer.style.zIndex,
   exposure:viewer.getAttribute('exposure'),shadow:viewer.getAttribute('shadow-intensity'),
   softness:viewer.getAttribute('shadow-softness'),tone:viewer.getAttribute('tone-mapping'),
   environment:viewer.getAttribute('environment-image'), background:viewer.style.background};
 try{
  viewer.style.position='absolute';viewer.style.left='0';viewer.style.top='0';
  viewer.style.width='1600px';viewer.style.height='1050px';
  viewer.setAttribute('environment-image',look.environment||'neutral');
  viewer.style.background='transparent';
  viewer.setAttribute('tone-mapping','agx');
  viewer.setAttribute('exposure',String(look.exposure));
  // Remove the viewer's ground-plane shadow from the transparent product
  // capture. The campaign scene adds a properly positioned shadow later.
  viewer.setAttribute('shadow-intensity','0');
  viewer.setAttribute('shadow-softness',String(look.softness));
  await sleepFrames();
  await new Promise(r=>setTimeout(r,160));
  const png=await Promise.resolve(viewer.toDataURL?.('image/png'));
  if(typeof png!=='string'||!png.startsWith('data:image/png'))throw new Error('3D capture unavailable');
  return imageFrom(png);
 } finally {
  Object.assign(viewer.style,{width:saved.width,height:saved.height,position:saved.position,
   left:saved.left,top:saved.top,zIndex:saved.zIndex,background:saved.background});
  for(const [attr,val] of [['exposure',saved.exposure],['shadow-intensity',saved.shadow],
    ['shadow-softness',saved.softness],['tone-mapping',saved.tone],['environment-image',saved.environment]]) {
    if(val===null)viewer.removeAttribute(attr);else viewer.setAttribute(attr,val);
  }
 }
}
async function drawStudio(image,scene,label) {
 const look=settings[scene]||settings.seamless;
 const canvas=document.createElement('canvas');canvas.width=1800;canvas.height=1200;
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)throw new Error('Canvas unavailable');
 const W=1800,H=1200,horizon=820;
 const photographicBackground=await photoFor(look);
 if(photographicBackground){
  drawImageCover(ctx,photographicBackground,W,H);
  // A subtle photographic white balance to match the overcast winter HDRI.
  ctx.fillStyle='rgba(219,226,231,.08)';ctx.fillRect(0,0,W,H);
 } else {
 const wall=ctx.createLinearGradient(0,0,0,H);
 wall.addColorStop(0,look.top);wall.addColorStop(.7,look.top);wall.addColorStop(1,look.bottom);
 ctx.fillStyle=wall;ctx.fillRect(0,0,W,H);
 const glow=ctx.createRadialGradient(805,360,15,850,435,1080);
 glow.addColorStop(0,'rgba(255,255,255,.32)');glow.addColorStop(1,'rgba(255,255,255,0)');
 ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
 const floor=ctx.createLinearGradient(0,horizon,0,H);
 floor.addColorStop(0,look.floor);floor.addColorStop(1,look.bottom);
 ctx.globalAlpha=scene==='contrast'?.37:.21;ctx.fillStyle=floor;ctx.fillRect(0,horizon,W,H-horizon);ctx.globalAlpha=1;
 }
 const bounds=findContentBounds(image);
 const maxW=scene==='winter'?1470:1560,maxH=scene==='winter'?850:920;
 const scale=Math.min(maxW/bounds.w,maxH/bounds.h);
 const width=rounded(bounds.w*scale),height=rounded(bounds.h*scale);
 const targetX=rounded((W-width)/2),targetY=rounded((scene==='winter'?1002:960)-height);
 const contactY=targetY+height-9;
 // Light scattering beneath the product, plus two gradual floor-contact shadows.
 ctx.save();
 ctx.translate(W/2,contactY);ctx.scale(1,scene==='winter'?.115:.17);
 const shadow=ctx.createRadialGradient(0,0,70,0,0,570);
 shadow.addColorStop(0,scene==='winter'?'rgba(50,61,74,.27)':'rgba(24,24,24,.34)');shadow.addColorStop(.52,scene==='winter'?'rgba(50,61,74,.10)':'rgba(24,24,24,.18)');shadow.addColorStop(1,'rgba(24,24,24,0)');
 ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(0,0,570,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.save();ctx.shadowColor=scene==='winter'?'rgba(39,51,61,.13)':'rgba(28,26,22,.15)';ctx.shadowBlur=scene==='winter'?14:34;ctx.shadowOffsetY=scene==='winter'?7:25;
 if(scene==='winter')ctx.filter='contrast(1.01) saturate(.94)';
 ctx.drawImage(image,bounds.x,bounds.y,bounds.w,bounds.h,targetX,targetY,width,height);ctx.restore();
 // Camera-like vignette, restrained on the photographic winter scene.
 const vignette=ctx.createRadialGradient(W/2,H*.42,250,W/2,H*.50,1280);
 vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,scene==='winter'?'rgba(0,0,0,.06)':'rgba(0,0,0,.11)');
 ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 // Very subtle image grain for consistent printed/editorial look.
 let seed=17;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 ctx.fillStyle=scene==='contrast'?'rgba(255,255,255,.025)':'rgba(31,31,31,.02)';
 for(let i=0;i<7800;i++)ctx.fillRect(rand()*W,rand()*H,1.3,1.3);
 ctx.font='600 24px Arial,sans-serif';ctx.fillStyle=look.ink;ctx.fillText('BRANDKICKS  /  FOOTWEAR STUDIO',64,79);
 ctx.font='20px Arial,sans-serif';ctx.fillText(label,64,1133);
 ctx.textAlign='right';ctx.fillText('CONCEPT STUDY  ·  NOT MANUFACTURED',W-64,1133);ctx.textAlign='left';
 return canvas.toDataURL('image/png');
}
window.BrandKicksStudio={
 async capture({viewer,scene='seamless',label='Custom colorway'}){
  const image=await captureLarge(viewer,settings[scene]||settings.seamless);
  return drawStudio(image,scene,label);
 },
 version:'v10-photographic-scene'
};
})();
