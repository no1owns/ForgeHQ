/* BrandKicks | refined product workspace, without replacing functional configurator controls.
 * Creates a compact, single-panel inspector by moving live DOM controls.
 * All existing event handlers stay attached to their original elements.
 */
(()=>{
 'use strict';
 const aside=document.querySelector('.side');
 const stage=document.querySelector('.stage');
 const custom=document.querySelector('#customizer');
 if(!aside||!stage||!custom)return;
 const silhouette=document.querySelector('#silhouette-controls');
 const angles=document.querySelector('#views')?.closest('.panel');
 const asset=aside.querySelectorAll(':scope > .panel');
 const assetPanel=[...asset].find(p=>p.textContent.includes('Footwear asset'));
 const palette=custom.querySelectorAll(':scope > .custom-panel')[0];
 const treatment=custom.querySelectorAll(':scope > .custom-panel')[1];
 const advanced=custom.querySelector('.advanced-controls');
 const tabs=document.createElement('div');
 tabs.className='workspace-tabs';
 tabs.setAttribute('role','tablist');
 tabs.setAttribute('aria-label','Customize the sneaker');
 const viewNames=[
  {id:'shoe',label:'Shoe',icon:'01'},
  {id:'brand',label:'Colors',icon:'02'},
  {id:'detail',label:'Details',icon:'03'}
 ];
 const panels={};
 const header=document.createElement('div');header.className='inspector-head';
 header.innerHTML='<div><span class="inspector-eyebrow">THE EDITING ROOM</span><strong>Make it your own.</strong></div><span class="studio-step">02 / DESIGN</span>';
 aside.prepend(header);
 viewNames.forEach(tab=>{
  const btn=document.createElement('button');
  btn.type='button';btn.className='workspace-tab';
  btn.id='tab-'+tab.id;btn.dataset.tab=tab.id;
  btn.setAttribute('role','tab');
  btn.setAttribute('aria-controls','panel-'+tab.id);
  btn.innerHTML='<span class="workspace-tab-number">'+tab.icon+'</span>'+tab.label;
  tabs.appendChild(btn);
  const panel=document.createElement('section');
  panel.id='panel-'+tab.id;panel.className='workspace-panel';
  panel.setAttribute('role','tabpanel');
  panel.setAttribute('aria-labelledby',btn.id);
  panels[tab.id]=panel;
 });
 header.after(tabs);
 tabs.after(panels.shoe);
 panels.shoe.after(panels.brand);
 panels.brand.after(panels.detail);
 // Preserve the existing JS listeners by moving, not cloning, the nodes.
 if(silhouette)panels.shoe.appendChild(silhouette);
 if(palette)panels.brand.appendChild(palette);
 if(treatment)panels.brand.appendChild(treatment);
 if(advanced)panels.detail.appendChild(advanced);
 // Make direct material colors discoverable next to the brand palette.
 // Previously the low-top's six part colors were hidden two levels deep.
 const materials=advanced?.querySelector('#part-editor')?.closest('.panel');
 const materialDisclosure=document.createElement('details');
 materialDisclosure.className='material-editor';
 const materialSummary=document.createElement('summary');
 materialSummary.textContent='Customize individual shoe colors';
 materialDisclosure.appendChild(materialSummary);
 if(materials){materialDisclosure.appendChild(materials);panels.brand.appendChild(materialDisclosure);}

 // Bring the camera into the large viewing stage rather than leaving it
 // beneath the stacked sidebar cards.
 if(angles){
  const dock=document.createElement('div');
  dock.className='camera-dock';
  dock.setAttribute('aria-label','3D shoe camera controls');
  const views=angles.querySelector('#views');
  if(views){views.classList.add('camera-view-buttons');dock.appendChild(views);}
  const reset=angles.querySelector('#reset');
  if(reset){reset.classList.add('camera-reset');reset.textContent='Reset';dock.appendChild(reset);}
  const zoom=angles.querySelector('#zoom');
  const zoomControl=angles.querySelector('.control');
  if(zoomControl&&zoom){
   const wrap=document.createElement('div');wrap.className='camera-zoom';
   wrap.appendChild(zoomControl);wrap.appendChild(zoom);dock.appendChild(wrap);
  }
  stage.parentElement.appendChild(dock);
  angles.remove();
 }
 if(assetPanel){
   const disclosure=document.createElement('details');
   disclosure.className='model-info';
   disclosure.innerHTML='<summary>Model and material specifications</summary>';
   disclosure.appendChild(assetPanel);
   panels.detail.appendChild(disclosure);
 }
 function activate(tab){
  for(const {id} of viewNames){
   const selected=id===tab;
   const btn=aside.querySelector('#tab-'+id);
   btn.classList.toggle('active',selected);
   btn.setAttribute('aria-selected',String(selected));
   btn.tabIndex=selected?0:-1;
   panels[id].hidden=!selected;
  }
 }
 tabs.addEventListener('click',e=>{
  const btn=e.target.closest('[data-tab]');if(btn)activate(btn.dataset.tab);
 });
 tabs.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const items=[...tabs.querySelectorAll('[role="tab"]')];
  const current=items.findIndex(x=>x.classList.contains('active'));
  const next=e.key==='Home'?0:e.key==='End'?items.length-1:(current+(e.key==='ArrowLeft'?-1:1)+items.length)%items.length;
  items[next].click();items[next].focus();
 });
 // Selecting the current model must remain easy, but the rest of the
 // interface is one compact work area.
 activate('brand');
 if(silhouette){
  silhouette.addEventListener('click',event=>{
   const choice=event.target.closest('[data-shoe]');
   if(!choice)return;
   // Selecting either shoe should immediately reveal its real color controls.
   activate('brand');
   if(materials){
    materialDisclosure.open=true;
    const isLowtop=choice.dataset.shoe==='lifestyle';
    materialSummary.textContent=isLowtop?'Edit low-top colors · 6 regions':'Edit runner colors · 8 regions';
   }
  });
 }
 // Guide discoverability of the precise region editor.
 const detailsButton=document.createElement('button');
 detailsButton.className='quick-detail-link';
 detailsButton.type='button';
 detailsButton.textContent='Edit individual shoe colors';
 detailsButton.addEventListener('click',()=>{
  activate('brand');
  if(materials)materialDisclosure.open=true;
 });
 panels.brand.appendChild(detailsButton);
 const styleNote=document.createElement('div');
 styleNote.className='studio-material-note';
 styleNote.innerHTML='<span class="note-dot" aria-hidden="true"></span><span>Material-aware colorways. Rotate the shoe to inspect every side.</span>';
 panels.brand.appendChild(styleNote);
 const modelViewer=document.querySelector('#shoe');
 if(modelViewer){
  // Previous radius 95% visually shrunk the product. 72% is still broad
  // enough to frame two shoes while increasing editorial stage presence.
  modelViewer.setAttribute('camera-orbit',window.matchMedia('(max-width:600px)').matches?'38deg 72deg 90%':'38deg 72deg 72%');
  modelViewer.setAttribute('min-camera-orbit','auto 8deg 45%');
  modelViewer.setAttribute('max-camera-orbit','auto 165deg 155%');
  modelViewer.setAttribute('field-of-view','27deg');
 }
 const accent=document.createElement('div');accent.className='stage-edition';
 accent.textContent='BRANDKICKS  /  DESIGN STUDY 001';
 stage.appendChild(accent);
})();
