/* BrandKicks v8: Visual brand explorer, curated concepts, and post-colorway studio capture. */
(() => {
'use strict';
const $=s=>document.querySelector(s);
const viewer=$('#shoe');
const custom=$('#customizer');
const preset=$('#brand-preset');
const status=$('#material-status');
const brandGallery=$('#brand-list');
const conceptGallery=$('#concept-list');
const mockupButton=$('#open-mockup');
const modal=$('#mockup-panel');
const photo=$('#mockup-image');
const info=$('#mockup-notice');
const close=$('#close-mockup');
const scene=$('#mockup-scene');
const download=$('#download-mockup');
const brands=[
 {id:'figma',name:'Figma',colors:['#F24E1E','#0ACF83','#1ABCFE']},
 {id:'spotify',name:'Spotify',colors:['#1ED760','#191414','#FFFFFF']},
 {id:'slack',name:'Slack',colors:['#4A154B','#36C5F0','#ECB22E']},
 {id:'stripe',name:'Stripe',colors:['#635BFF','#0A2540','#F6F9FC']},
 {id:'adobe',name:'Adobe',colors:['#EB1000','#171717','#FFFFFF']},
 {id:'notion',name:'Notion',colors:['#1B1B1B','#F7F7F5','#C7C4BB']},
 {id:'salesforce',name:'Salesforce',colors:['#0176D3','#D8EDFF','#032D60']},
 {id:'custom',name:'Your brand',colors:['#294A6D','#E9EDE7','#E2A84E']}
];
const concepts=[
 {id:'balanced',name:'Signature',subtitle:'Core identity, naturally applied.'},
 {id:'tonal',name:'Understated',subtitle:'Subtle tonal variation.'},
 {id:'statement',name:'Expressive',subtitle:'Higher contrast and accents.'}
];
let activeBrand='figma',activeConcept='balanced',conceptApplied=false,renderReady=false,photoUri='';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function drawBrands(){
 brandGallery.innerHTML=brands.map(b=>'<button class="brand-card'+(b.id===activeBrand?' active':'')+'" type="button" data-brand="'+b.id+'" aria-pressed="'+(b.id===activeBrand)+'"><span>'+escape(b.name)+'</span><div class="brand-pips">'+b.colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</div></button>').join('');
}
function currentColors(){
 const fields=[...document.querySelectorAll('[data-palette]')];
 const values=fields.map(i=>i.value?.toUpperCase());
 return values.length===3&&values.every(v=>/^#[0-9A-F]{6}$/.test(v))?values:(brands.find(b=>b.id===activeBrand)||brands[0]).colors;
}
function drawConcepts(){
 const p=currentColors();
 conceptGallery.innerHTML=concepts.map((c,i)=>{
  const colors=i===0?[p[0],p[1],p[2]]:i===1?[p[0],p[0],p[1]]:[p[2],p[0],p[1]];
  return '<button type="button" class="concept'+(c.id===activeConcept?' active':'')+'" data-concept="'+c.id+'" aria-pressed="'+(c.id===activeConcept)+'"><div><strong>'+c.name+'</strong><small>'+c.subtitle+'</small></div><div class="concept-palette">'+colors.map(v=>'<i style="background:'+v+'"></i>').join('')+'</div></button>';
 }).join('');
}
function sendSelect(select,value){
 if(!select)return false;
 select.value=value;
 select.dispatchEvent(new Event('change',{bubbles:true}));
 return select.value===value;
}
function ensureEditableRunner(){
 const selected=document.querySelector('#silhouette-controls [data-shoe="lifestyle"]');
 if(selected?.classList.contains('active')){
   document.querySelector('#silhouette-controls [data-shoe="runner"]')?.click();
   document.getElementById('explorer-state').textContent='Switched to editable performance runner to apply this brand colorway.';
 }
}
function setConcept(id){
 ensureEditableRunner();
 const button=document.querySelector('[data-treatment="'+id+'"]');
 if(!button)return;
 button.click();
 activeConcept=id;
 conceptApplied=true;
 drawConcepts();
 setMockupAvailability();
 document.getElementById('explorer-state').textContent='Applied '+concepts.find(c=>c.id===id).name+' colorway';
}
function setBrand(id){
 ensureEditableRunner();
 const brand=brands.find(b=>b.id===id);
 if(!brand)return;
 activeBrand=id;
 sendSelect(preset,id);
 activeConcept='balanced';
 drawBrands();
 setConcept(activeConcept);
}
function setMockupAvailability(){
 const shoeReady=renderReady&&Boolean(viewer.model?.materials?.length);
 mockupButton.disabled=!shoeReady||!conceptApplied;
 mockupButton.title=!conceptApplied?'Apply a colorway before opening the studio':!shoeReady?'Waiting for 3D sneaker to render':'Create a studio mockup of your colorway';
}
brandGallery.addEventListener('click',e=>{
 const b=e.target.closest('[data-brand]');
 if(b)setBrand(b.dataset.brand);
});
conceptGallery.addEventListener('click',e=>{
 const b=e.target.closest('[data-concept]');
 if(b)setConcept(b.dataset.concept);
});
preset?.addEventListener('change',()=>{const id=preset.value;activeBrand=id;drawBrands();drawConcepts();});
document.getElementById('palette')?.addEventListener('change',()=>{activeBrand='custom';drawBrands();drawConcepts();});
viewer.addEventListener('load',()=>{
 renderReady=true;
 setMockupAvailability();
});
viewer.addEventListener('error',()=>{renderReady=false;setMockupAvailability();});
function closeMockup(){
 modal.setAttribute('aria-hidden','true');
 document.body.style.overflow='';
 mockupButton.focus();
}
close.addEventListener('click',closeMockup);
modal.addEventListener('click',e=>{if(e.target===modal)closeMockup();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.getAttribute('aria-hidden')==='false')closeMockup();});
function adjustLighting(){
 const style=scene.value;
 const stages={seamless:{exposure:1.15,shadow:1.1,soft:0.85},editorial:{exposure:1.3,shadow:1.4,soft:0.6},contrast:{exposure:0.9,shadow:1.8,soft:0.36}};
 const s=stages[style];
 $('#mockup-stage').dataset.scene=style;
 viewer.setAttribute('exposure',s.exposure);
 viewer.setAttribute('shadow-intensity',s.shadow);
 viewer.setAttribute('shadow-softness',s.soft);
}
function readScreenshot(){
 const result=viewer.toDataURL?.('image/png');
 return Promise.resolve(result);
}
async function capture(){
 info.textContent='Capturing the current 3D product view…';
 try{
  const data=await readScreenshot();
  if(typeof data!=='string'||!data.startsWith('data:image/'))throw new Error('No image data returned from renderer');
  photoUri=data;
  photo.src=data;
  info.textContent='Studio composite of the actual 3D shoe. Not a generated product photograph.';
  download.disabled=false;
 }catch(e){
  photoUri='';
  download.disabled=true;
  info.textContent='Image capture is not supported in this browser. The colorway remains editable in the 3D viewer.';
 }
}
mockupButton.addEventListener('click',async()=>{
 if(mockupButton.disabled)return;
 modal.setAttribute('aria-hidden','false');
 document.body.style.overflow='hidden';
 scene.value='seamless';
 $('#mockup-stage').dataset.scene='seamless';
 const brand=brands.find(b=>b.id===activeBrand)?.name||'Custom';
 $('#mockup-title').textContent=brand+' / '+concepts.find(c=>c.id===activeConcept).name;
 await capture();
 close.focus();
});
scene.addEventListener('change',()=>{$('#mockup-stage').dataset.scene=scene.value;});
document.getElementById('recapture-mockup').addEventListener('click',capture);
download.addEventListener('click',async()=>{
 if(!photoUri)return;
 // Compose the actual rendered sneaker image with a chosen neutral studio background.
 const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1000;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const gradient=ctx.createRadialGradient(800,360,80,800,420,1100);
 const setups={
  seamless:['#FFFFFF','#D9D5CD'],editorial:['#F1EBDD','#B9AA95'],contrast:['#85827D','#1C1E1C']
 };
 const stops=setups[scene.value]||setups.seamless;
 gradient.addColorStop(0,stops[0]);gradient.addColorStop(1,stops[1]);
 ctx.fillStyle=gradient;ctx.fillRect(0,0,1600,1000);
 const img=new Image();img.src=photoUri;
 await new Promise((resolve,reject)=>{if(img.complete)return resolve();img.onload=resolve;img.onerror=reject;});
 const scale=Math.min(1450/img.width,840/img.height);
 const w=img.width*scale,h=img.height*scale;
 ctx.drawImage(img,(1600-w)/2,(930-h)/2,w,h);
 ctx.font='bold 30px Arial';ctx.fillStyle=scene.value==='contrast'?'#FFFFFF':'#282925';
 ctx.fillText('BRANDKICKS / STUDIO STUDY',42,70);
 ctx.font='20px Arial';ctx.fillText($('#mockup-title').textContent,42,953);
 const link=document.createElement('a');
 link.download='brandkicks-'+activeBrand+'-'+activeConcept+'.png';
 link.href=canvas.toDataURL('image/png');link.click();
});
// Keep the first screen focused on selecting brands; tuck technical controls away.
const sections=[...document.querySelectorAll('#customizer .custom-panel')];
if(sections.length>=5){
 const advanced=document.createElement('details');
 advanced.className='advanced-controls';
 const summary=document.createElement('summary');
 summary.textContent='Materials, textures and studio controls';
 advanced.appendChild(summary);
 sections.slice(2).forEach(el=>advanced.appendChild(el));
 custom.appendChild(advanced);
}
setBrand('figma');
if(viewer.model?.materials?.length){renderReady=true;setMockupAvailability();}
})();
