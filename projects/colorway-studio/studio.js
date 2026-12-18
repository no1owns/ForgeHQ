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
function setConcept(id){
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
let capturing=false;
async function capture(){
 if(capturing)return;
 capturing=true;
 const requestedScene=scene.value;
 info.textContent='Rendering footwear with studio lighting, material textures and floor shadows…';
 download.disabled=true;
 try{
  if(!window.BrandKicksStudio)throw new Error('Studio renderer unavailable');
  const data=await window.BrandKicksStudio.capture({
   viewer,scene:requestedScene,label:$('#mockup-title').textContent
  });
  photoUri=data;
  photo.src=data;
  photo.dataset.renderedScene=requestedScene;
  info.textContent='1800 × 1200 concept composite of your live 3D colorway. Photographic scene and HDRI lighting; not a physical product photograph.';
  download.disabled=false;
 }catch(e){
  photoUri='';
  download.disabled=true;
  info.textContent='Unable to capture a high-resolution studio render ('+e.message+'). You can still customize the 3D sneaker.';
 }finally{
  capturing=false;
  if(scene.value!==requestedScene)capture();
 }
}
mockupButton.addEventListener('click',async()=>{
 if(mockupButton.disabled)return;
 modal.setAttribute('aria-hidden','false');
 document.body.style.overflow='hidden';
 scene.value='winter';
 $('#mockup-stage').dataset.scene='winter';
 const brand=brands.find(b=>b.id===activeBrand)?.name||'Custom';
 $('#mockup-title').textContent=brand+' / '+concepts.find(c=>c.id===activeConcept).name;
 await capture();
 close.focus();
});
scene.addEventListener('change',()=>{$('#mockup-stage').dataset.scene=scene.value;capture();});
document.getElementById('recapture-mockup').addEventListener('click',capture);
download.addEventListener('click',()=>{
 if(!photoUri)return;
 const a=document.createElement('a');
 a.download='brandkicks-'+activeBrand+'-'+activeConcept+'-'+scene.value+'.png';
 a.href=photoUri;a.click();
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
