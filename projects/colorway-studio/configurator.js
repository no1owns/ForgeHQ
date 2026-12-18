/* Colorway Studio v6: named material editor and brand palettes.
   Uses model-viewer's public scene graph API; the underlying CC0 GLB remains unchanged. */
(() => {
  'use strict';
  const viewer = document.getElementById('shoe');
  const root = document.getElementById('customizer');
  const $ = (selector, within = document) => within.querySelector(selector);
  const PARTS = [
    {key:'upper',name:'Engineered knit',matches:['Knit','Knit_Dark']},
    {key:'overlay',name:'Technical overlays',matches:['Film','Film_Dark']},
    {key:'heel',name:'Heel shell',matches:['Shell']},
    {key:'laces',name:'Laces',matches:['Lace']},
    {key:'midsole',name:'Cushioned foam',matches:['Foam']},
    {key:'outsole',name:'Rubber tread',matches:['Rubber_Tread']},
    {key:'lining',name:'Interior and lining',matches:['Lining','Insole','Dark']},
    {key:'eyelets',name:'Accent and hardware',matches:['Accent','Aglet']}
  ];
  const LIFESTYLE_PARTS = [
    {key:'upper',name:'Main leather panels',matches:['Leather_White']},
    {key:'overlay',name:'Contrasting leather panels',matches:['Leather_Grey']},
    {key:'heel',name:'Heel and side accent',matches:['Leather_Green']},
    {key:'laces',name:'Cotton laces',matches:['Lace_White']},
    {key:'midsole',name:'Rubber cupsole',matches:['Cupsole']},
    {key:'outsole',name:'Sole tread',matches:['Gum_Tread']},
    {key:'lining',name:'Interior and insole',matches:['Lining','Lining_White','Insole']},
    {key:'eyelets',name:'Thread and hardware',matches:['Aglet','Thread','Dark']}
  ];
  const currentParts = () => state.shoe==='lifestyle' ? LIFESTYLE_PARTS : PARTS;
  // Publicly recognizable color references, used as illustrative concepts.
  // Not official merchandise, partnerships or verified brand-system exports.
  const BRANDS = [
    {id:'custom',name:'Your brand',colors:['#294A6D','#E9EDE7','#E2A84E']},
    {id:'slack',name:'Slack',colors:['#4A154B','#36C5F0','#ECB22E']},
    {id:'spotify',name:'Spotify',colors:['#1ED760','#191414','#FFFFFF']},
    {id:'figma',name:'Figma',colors:['#F24E1E','#0ACF83','#1ABCFE']},
    {id:'adobe',name:'Adobe',colors:['#EB1000','#171717','#FFFFFF']},
    {id:'stripe',name:'Stripe',colors:['#635BFF','#0A2540','#F6F9FC']},
    {id:'notion',name:'Notion',colors:['#1B1B1B','#F7F7F5','#C7C4BB']},
    {id:'salesforce',name:'Salesforce',colors:['#0176D3','#D8EDFF','#032D60']},
    {id:'nike',name:'Nike · palette study',colors:['#111111','#FFFFFF','#F15A24']},
    {id:'adidas',name:'Adidas · palette study',colors:['#000000','#FFFFFF','#777777']}
  ];
  const TREATMENTS = [
    {id:'balanced',label:'Balanced',description:'Brand upper with quieter supporting materials.'},
    {id:'statement',label:'Statement',description:'Accent-led color blocking with strong contrast.'},
    {id:'tonal',label:'Tonal',description:'Restrained, single-family treatment with subtle variation.'}
  ];
  const state = {brand:'custom',treatment:'balanced',palette:BRANDS[0].colors.slice(),partOverrides:{},finish:'studio',colorsEnabled:true,loaded:false,originals:new Map(),textureMode:'neutral',shoe:'runner'};
  const saved = () => {
    try {localStorage.setItem('colorway-studio-v6', JSON.stringify({
      brand:state.brand,treatment:state.treatment,palette:state.palette,
      partOverrides:state.partOverrides,finish:state.finish,colorsEnabled:state.colorsEnabled
    }));} catch (_) {}
  };
  const safeColor = s => /^#[0-9a-f]{6}$/i.test(s || '');
  const hexRgb = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255);
  function mix(a,b,n) {
    const x=hexRgb(a),y=hexRgb(b);
    return '#'+x.map((v,i)=>Math.round((v*(1-n)+y[i]*n)*255).toString(16).padStart(2,'0')).join('').toUpperCase();
  }
  const colorToString = hex => hex.toUpperCase();
  function recipe() {
    const [p,s,a] = state.palette;
    const dark = mix(p,'#0D1214',0.74);
    if(state.treatment==='statement') return {upper:p,overlay:a,heel:s,laces:'#F8F7F2',midsole:'#F1F2EE',outsole:dark,lining:dark,eyelets:a};
    if(state.treatment==='tonal') return {upper:p,overlay:mix(p,'#FFFFFF',0.32),heel:mix(p,'#0A0A0A',0.20),laces:mix(p,'#FFFFFF',0.64),midsole:mix(p,'#FFFFFF',0.79),outsole:dark,lining:dark,eyelets:mix(p,'#FFFFFF',0.24)};
    return {upper:p,overlay:s,heel:a,laces:'#F8F7F2',midsole:'#EFF0ED',outsole:'#242A2B',lining:'#26272C',eyelets:s};
  }
  function config() {return {...recipe(),...state.partOverrides};}
  const escapes = v => String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  root.innerHTML = `
    <section class="panel custom-panel">
      <h2>Company brand palette</h2>
      <label class="micro-label" for="brand-preset">Choose a brand reference</label>
      <select id="brand-preset" class="select-field" aria-label="Company brand palette">
        ${BRANDS.map(b=>`<option value="${b.id}">${escapes(b.name)}</option>`).join('')}
      </select>
      <div id="palette" class="palette-editor"></div>
      <p class="disclaimer">Brand color references for concept exploration only. No affiliation or endorsement.</p>
    </section>
    <section class="panel custom-panel">
      <h2>Design treatment</h2>
      <div id="treatments" class="treatments" role="group" aria-label="Colorway design treatment">
        ${TREATMENTS.map(t=>`<button type="button" data-treatment="${t.id}" title="${t.description}">${t.label}</button>`).join('')}
      </div>
      <p id="treatment-desc" class="help"></p>
      <label class="toggle-label"><input type="checkbox" id="enable-colors" checked> Apply colorway to shoe</label>
    </section>
    <section class="panel custom-panel">
      <h2>Fine-tune materials</h2>
      <p class="help" id="part-help">Adjust the real GLB material regions. Lifestyle sections are approximate geometric partitions rather than original leather pattern pieces.</p>
      <div id="part-editor" class="part-editor"></div>
      <button type="button" class="wide" id="reset-parts">Reset individual edits</button>
      <p id="material-status" class="micro-note" role="status">Waiting for the 3D materials…</p>
    </section>
    <section class="panel custom-panel">
      <h2>Texture fidelity</h2>
      <p class="help">The neutralized texture set allows bright brand colors to retain knit and leather-like surface detail without inheriting the blue original base texture.</p>
      <div class="treatments" id="texture-modes" role="group" aria-label="Texture comparison">
        <button type="button" data-texture="neutral" class="active" aria-pressed="true">Brand-ready</button>
        <button type="button" data-texture="original" aria-pressed="false">Original scan</button>
      </div>
      <p id="texture-status" class="micro-note" role="status">Checking brand-ready texture asset…</p>
    </section>
    <section class="panel custom-panel">
      <h2>Studio finish</h2>
      <div class="treatments" id="finishes" role="group" aria-label="Studio lighting">
        <button type="button" data-finish="studio">Soft studio</button>
        <button type="button" data-finish="dramatic">Contrast</button>
        <button type="button" data-finish="daylight">Daylight</button>
      </div>
      <p class="help">Lighting changes the presentation, not the shoe geometry.</p>
    </section>`;
  const paletteNode=$('#palette'),partNode=$('#part-editor'),status=$('#material-status');
  function paintPalette() {
    paletteNode.innerHTML=['Primary','Secondary','Accent'].map((role,i)=>`
      <label class="color-row"><span>${role}</span>
        <input type="color" data-palette="${i}" value="${state.palette[i]}" aria-label="${role} palette color">
        <input type="text" inputmode="text" maxlength="7" data-hex="${i}" value="${state.palette[i]}" aria-label="${role} hex color" spellcheck="false">
      </label>`).join('');
  }
  function paintParts() {
    const colors=config();
    partNode.innerHTML=currentParts().map(part=>`
      <label class="color-row"><span>${part.name}</span>
        <input type="color" data-part="${part.key}" value="${colors[part.key]}" aria-label="${part.name} color">
        <code>${colors[part.key]}</code>
      </label>`).join('');
  }
  function syncButtons() {
    $('#brand-preset').value=state.brand;
    document.querySelectorAll('[data-treatment]').forEach(el=>{const active=el.dataset.treatment===state.treatment;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});
    $('#treatment-desc').textContent=TREATMENTS.find(t=>t.id===state.treatment).description;
    document.querySelectorAll('[data-finish]').forEach(el=>{const active=el.dataset.finish===state.finish;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});
    $('#enable-colors').checked=state.colorsEnabled;
    document.querySelectorAll('[data-texture]').forEach(el=>{const active=el.dataset.texture===state.textureMode;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});
  }
  function captureOriginals() {
    if(!viewer.model?.materials?.length)return false;
    state.originals.clear();
    currentParts().forEach(p=>{
      const group=viewer.model.materials.filter(m=>p.matches.includes(m.name)).map(material=>{
        const mr=material.pbrMetallicRoughness;
        return {material,color:mr.baseColorFactor.slice(),roughness:mr.roughnessFactor,metallic:mr.metallicFactor};
      });
      if(group.length)state.originals.set(p.key,group);
    });
    state.loaded=state.originals.size===currentParts().length;
    status.textContent=state.loaded
      ?'All '+currentParts().length+' individually editable footwear zones are ready. Authored geometry and PBR detail retained.'
      :'Mapped '+state.originals.size+' of '+currentParts().length+' color zones. Please inspect the model.';
    return state.loaded;
  }
  function applyFinish() {
    const defs={studio:{exposure:1.05,shadow:1.15,softness:0.85},dramatic:{exposure:0.88,shadow:1.8,softness:0.35},daylight:{exposure:1.35,shadow:0.8,softness:1}};
    const f=defs[state.finish];
    viewer.setAttribute('exposure',String(f.exposure));
    viewer.setAttribute('shadow-intensity',String(f.shadow));
    viewer.setAttribute('shadow-softness',String(f.softness));
    document.querySelector('.stage').dataset.finish=state.finish;
  }
  function updateMaterials() {
    if(!state.loaded && !captureOriginals())return;
    const colorways=config();
    const runnerResponse={upper:.88,overlay:.46,heel:.54,laces:.87,midsole:.89,outsole:.95,lining:.94,eyelets:.51};
    const courtResponse={upper:.69,overlay:.73,heel:.69,laces:.91,midsole:.82,outsole:.97,lining:.92,eyelets:.7};
    currentParts().forEach(part=>{
      const group=state.originals.get(part.key);
      if(!group)return;
      for(const original of group){
        const mr=original.material.pbrMetallicRoughness;
        if(state.colorsEnabled)mr.setBaseColorFactor(colorways[part.key]);
        else mr.setBaseColorFactor(original.color);
        const target=(state.shoe==='lifestyle'?courtResponse:runnerResponse)[part.key]||original.roughness;
        const bias=state.finish==='dramatic'?-.03:state.finish==='daylight'?.03:0;
        mr.setRoughnessFactor(Math.max(.33,Math.min(1,target+bias)));
        if(typeof mr.setMetallicFactor==='function')mr.setMetallicFactor(original.material.name==='Aglet'?.18:0);
      }
    });
    applyFinish();
  }
  function redraw() {paintPalette();paintParts();syncButtons();updateMaterials();saved();}
  const silhouette=$('#silhouette-controls');
  const silhouetteNote=$('#silhouette-message');
  async function switchShoe(next){
    if(next===state.shoe)return;
    if(next==='lifestyle'){
      try{
        const asset=await fetch('./white-leather-sneaker-editable.glb',{method:'HEAD',cache:'no-store'});
        if(!asset.ok)throw new Error('Asset unavailable');
      }catch(e){silhouetteNote.textContent='Lifestyle sneaker is still being provisioned. Performance runner remains active.';return;}
    }
    state.shoe=next;
    state.originals.clear();state.loaded=false;
    silhouette.querySelectorAll('[data-shoe]').forEach(btn=>{
      const active=btn.dataset.shoe===next;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));
    });
    const inspecting=next==='lifestyle';
    document.querySelectorAll('#customizer .custom-panel').forEach(p=>{p.hidden=false;});
    document.querySelectorAll('#texture-modes button').forEach(b=>{b.disabled=inspecting;});
    document.getElementById('texture-status').textContent=inspecting?'Lifestyle model: original leather texture retained. Neutral runner mode is not applicable.':'Choose the neutral brand-ready texture or original scan.';
    state.partOverrides={};
    document.querySelector('.stage').dataset.style=next;
    silhouetteNote.textContent=inspecting
      ? 'Court sneaker with eight authored material zones, including leather panels, stitching, laces, and rubber.'
      : 'Running sneaker with eight named knit, overlay, foam, rubber, lace and hardware color zones.';
    if(inspecting) {
      viewer.setAttribute('alt','An unbranded low-top leather sneaker with stitched overlays and a rubber cupsole.');
      viewer.setAttribute('src','./white-leather-sneaker-editable.glb');
    } else {
      viewer.setAttribute('alt','A generic technical running sneaker with individually editable material zones.');
      viewer.setAttribute('src','./candidates/running-brandready.glb');
    }
  }
  silhouette.addEventListener('click',e=>{const b=e.target.closest('[data-shoe]');if(b)switchShoe(b.dataset.shoe);});
  $('#brand-preset').addEventListener('change',e=>{
    const found=BRANDS.find(b=>b.id===e.target.value);if(!found)return;
    state.brand=found.id;state.palette=found.colors.slice();state.partOverrides={};redraw();
  });
  paletteNode.addEventListener('change',e=>{
    const index=e.target.dataset.palette ?? e.target.dataset.hex;
    if(index===undefined)return;
    const val=e.target.value.toUpperCase();
    if(!safeColor(val))return;
    state.palette[Number(index)]=val;state.brand='custom';state.partOverrides={};redraw();
  });
  $('#treatments').addEventListener('click',e=>{
    const b=e.target.closest('[data-treatment]');if(!b)return;
    state.treatment=b.dataset.treatment;state.partOverrides={};redraw();
  });
  partNode.addEventListener('change',e=>{
    const part=e.target.dataset.part;
    if(!part||!safeColor(e.target.value))return;
    state.partOverrides[part]=e.target.value.toUpperCase();
    paintParts();updateMaterials();saved();
  });
  $('#reset-parts').addEventListener('click',()=>{state.partOverrides={};redraw();});
  $('#enable-colors').addEventListener('change',e=>{state.colorsEnabled=e.target.checked;updateMaterials();saved();});
  $('#finishes').addEventListener('click',e=>{
    const b=e.target.closest('[data-finish]');if(!b)return;
    state.finish=b.dataset.finish;syncButtons();updateMaterials();saved();
  });
  try{
    const prev=JSON.parse(localStorage.getItem('colorway-studio-v6')||'null');
    if(prev && Array.isArray(prev.palette) && prev.palette.length===3 && prev.palette.every(safeColor)){
      Object.assign(state,{brand:BRANDS.some(b=>b.id===prev.brand)?prev.brand:'custom',
        palette:prev.palette,treatment:TREATMENTS.some(t=>t.id===prev.treatment)?prev.treatment:'balanced',
        finish:['studio','dramatic','daylight'].includes(prev.finish)?prev.finish:'studio',
        colorsEnabled:prev.colorsEnabled!==false});
      if(prev.partOverrides && typeof prev.partOverrides==='object'){
        state.partOverrides=Object.fromEntries(Object.entries(prev.partOverrides).filter(([k,v])=>PARTS.some(p=>p.key===k)&&safeColor(v)));
      }
    }
  }catch(_){}
  viewer.addEventListener('load',()=>{state.originals.clear();state.loaded=false;captureOriginals();redraw();});
  const textureNote=$('#texture-status');
  const texturePanel=$('#texture-modes')?.closest('.custom-panel');
  if(texturePanel)texturePanel.hidden=true;
  textureNote.textContent='Brand-ready diffuse maps keep the knitted weave and leather grain.';
  // Legacy texture mode buttons are hidden: both v10 models have a single
  // dedicated detail-preserving colorway asset, not the old blue scan.
  viewer.setAttribute('src','./candidates/running-brandready.glb');
  // If load completed before this script ran, model-viewer exposes its scene graph.
  if(viewer.model?.materials?.length)captureOriginals();
  redraw();
})();
