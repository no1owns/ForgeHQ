const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1340,height:900}});
 const errs=[];page.on('pageerror',e=>errs.push(e.message));
 await page.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
 await page.locator('[data-tab="shoe"]').click();
 await page.locator('[data-shoe="lifestyle"]').click();
 await page.waitForFunction(()=>document.querySelector('#shoe')?.model?.materials?.length===1,{timeout:30000});
 if(!(await page.locator('#panel-brand').isVisible()))throw Error('Colors panel not visible after shoe switch');
 if(await page.locator('.material-editor [data-part]').count()!==6)throw Error('Six color controls not present');
 await page.locator('[data-brand="figma"]').click();
 await page.waitForFunction(()=>document.querySelector('#material-status')?.textContent.includes('continuous texture'),{timeout:50000});
 await page.waitForTimeout(1500);
 const before=await page.locator('#shoe').evaluate(v=>v.toDataURL('image/png'));
 if(before.length<4000)throw Error('Figma render empty');
 await page.screenshot({path:'brandkicks-mask-figma.png',fullPage:true});
 await page.locator('[data-brand="spotify"]').click();
 await page.waitForTimeout(5000);
 const after=await page.locator('#shoe').evaluate(v=>v.toDataURL('image/png'));
 await page.screenshot({path:'brandkicks-mask-spotify.png',fullPage:true});
 if(before===after)throw Error('Brand change did not modify 3D render');
 const materialInfo=await page.locator('#shoe').evaluate(v=>({
  materials:v.model.materials.length,
  factor:v.model.materials[0].pbrMetallicRoughness.baseColorFactor,
  hasTexture:!!v.model.materials[0].pbrMetallicRoughness.baseColorTexture?.texture,
  status:document.querySelector('#material-status').textContent,
  model:v.getAttribute('src')
 }));
 console.log('MATERIAL_RENDER',JSON.stringify(materialInfo),'frameDiff',before.length,after.length);
 if(!materialInfo.hasTexture||!materialInfo.model.includes('white-leather-sneaker.glb'))throw Error('Original GLB texture recolor not active');
 if(errs.length)throw Error('Page exception '+errs.join('; '));
 console.log('PASS lowtop original mesh, 6 visible color controls, UV texture swaps, two visibly distinct screenshot renders');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
