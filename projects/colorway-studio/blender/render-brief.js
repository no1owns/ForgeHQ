/* Portable offline Cycles rendering handoff.
 * GitHub Pages cannot itself run a path-tracer. Export the exact selected
 * shoe, company palette and part colors for the supported Blender workflow.
 */
(() => {
 'use strict';
 const modal=document.getElementById('mockup-panel');
 const actions=modal?.querySelector('.mockup-actions');
 if(!actions)return;
 const exportButton=document.createElement('button');
 exportButton.type='button';
 exportButton.id='export-render-brief';
 exportButton.textContent='Export Cycles brief';
 exportButton.title='Download the exact shoe colors and scene settings for Blender Cycles';
 actions.appendChild(exportButton);
 const info=document.createElement('p');
 info.className='cycles-render-explainer';
 info.textContent='For a physically rendered snow or studio image, export a render brief. GitHub Pages cannot run Blender locally. The downloadable brief can be rendered in the ForgeHQ Cycles workflow.';
 modal.querySelector('.mockup-caption')?.appendChild(info);
 function current(){
  const selected=document.querySelector('[data-shoe][aria-pressed="true"]');
  const shoe=selected?.dataset.shoe==='lifestyle'?'lifestyle':'runner';
  const brand=document.getElementById('brand-preset')?.value||'custom';
  const treatment=document.querySelector('[data-treatment][aria-pressed="true"]')?.dataset.treatment||'balanced';
  const palette=[...document.querySelectorAll('[data-palette]')].sort((a,b)=>Number(a.dataset.palette)-Number(b.dataset.palette)).map(i=>i.value.toUpperCase());
  const parts=Object.fromEntries([...document.querySelectorAll('[data-part]')].map(input=>[input.dataset.part,input.value.toUpperCase()]));
  return {
   schemaVersion:1,
   product:'BrandKicks',
   shoe,
   scene:document.getElementById('mockup-scene')?.value==='winter'?'winter':'studio',
   brand,
   treatment,
   palette,
   parts,
   render:{engine:'Blender Cycles',resolution:[1800,1200],samples:96},
   note:'Uses real authored shoe geometry. Realistic contact is rendered in Blender, not composited from an unrelated shoe photo.'
  };
 }
 exportButton.addEventListener('click',()=>{
  const spec=current();
  const json=JSON.stringify(spec,null,2);
  const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='brandkicks-'+spec.shoe+'-'+spec.brand+'-cycles.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
 });
})();
