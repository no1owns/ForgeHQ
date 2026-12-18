const {chromium}=require('playwright');
const fs=require('fs');
(async()=>{
const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1420,height:900},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>document.querySelector('#shoe')?.model?.materials?.some(m=>m.name==='Knit'),null,{timeout:45000});
const runner=await page.locator('#shoe').evaluate(el=>({url:el.getAttribute('src'),count:el.model.materials.length,knit:el.model.materials.find(m=>m.name==='Knit').pbrMetallicRoughness.baseColorFactor.slice()}));
if(!runner.url.includes('running-brandready.glb')||runner.count!==13)throw Error('New runner not active '+JSON.stringify(runner));
await page.locator('[data-brand="spotify"]').click();
const knitSpotify=await page.locator('#shoe').evaluate(el=>el.model.materials.find(m=>m.name==='Knit').pbrMetallicRoughness.baseColorFactor.slice());
if(JSON.stringify(knitSpotify)===JSON.stringify(runner.knit))throw Error('Runner knit did not change with company brand');
await page.locator('[data-brand="figma"]').click();
await page.screenshot({path:'brandkicks-v10-runner-live.png',fullPage:true});
await page.locator('#open-mockup').click();
const [briefDownload]=await Promise.all([
 page.waitForEvent('download',{timeout:25000}),
 page.locator('#export-render-brief').click()
]);
const brief=JSON.parse(fs.readFileSync(await briefDownload.path(),'utf8'));
if(brief.shoe!=='runner'||brief.palette.length!==3||Object.keys(brief.parts).length!==8||brief.render.engine!=='Blender Cycles')
 throw Error('Render brief failed exact colorway export '+JSON.stringify(brief));
console.log('RENDER_BRIEF_EXPORTED',brief.shoe,brief.brand,brief.scene,brief.parts.upper);
await page.locator('#close-mockup').click();
await page.locator('[data-tab="shoe"]').click();
await page.locator('[data-shoe="lifestyle"]').click();
const lowtopAsset=await page.evaluate(async()=>{const response=await fetch('./candidates/court-brandready.glb',{method:'HEAD'});return {status:response.status,ok:response.ok};});
if(!lowtopAsset.ok)throw Error('Court shoe binary missing from QA snapshot '+JSON.stringify(lowtopAsset));
try {
 await page.waitForFunction(()=>document.querySelector('#shoe')?.model?.materials?.some(m=>m.name==='Leather_White'),null,{timeout:18000});
} catch(e) {
 const debug=await page.evaluate(()=>{
  const v=document.querySelector('#shoe');
  return {src:v.getAttribute('src'),materials:v.model?.materials?.map(m=>m.name)||[],
   status:document.getElementById('material-status')?.textContent,
   silhouette:document.getElementById('silhouette-message')?.textContent,
   selected:[...document.querySelectorAll('[data-shoe]')].map(b=>[b.dataset.shoe,b.getAttribute('aria-pressed')])};
 });
 console.error('COURT_SWITCH_DEBUG',JSON.stringify(debug),'JS_ERRORS',JSON.stringify(errors));
 throw e;
}
if(!(await page.locator('#panel-brand').isVisible()))throw Error('Selecting lowtop does not show Colors editor');
const lowtop=await page.locator('#shoe').evaluate(el=>({url:el.getAttribute('src'),count:el.model.materials.length,leather:el.model.materials.find(m=>m.name==='Leather_White').pbrMetallicRoughness.baseColorFactor.slice()}));
if(!lowtop.url.includes('court-brandready.glb')||lowtop.count!==12)throw Error('New lowtop not active '+JSON.stringify(lowtop));
const parts=await page.locator('.material-editor [data-part]').count();
if(parts!==8)throw Error('Expected 8 visible leather/sole material controls, got '+parts);
await page.locator('[data-brand="spotify"]').click();
const leatherSpotify=await page.locator('#shoe').evaluate(el=>el.model.materials.find(m=>m.name==='Leather_White').pbrMetallicRoughness.baseColorFactor.slice());
if(JSON.stringify(leatherSpotify)===JSON.stringify(lowtop.leather))throw Error('Leather did not recolor on brand selection');
await page.locator('[data-brand="figma"]').click();
await page.screenshot({path:'brandkicks-v10-court-live.png',fullPage:true});
console.log('MATERIAL_CHECK',{runner:runner.count,lowtop:lowtop.count,editableParts:parts,runnerBefore:runner.knit,runnerAfter:knitSpotify,lowtopBefore:lowtop.leather,lowtopAfter:leatherSpotify});
const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
mobile.on('pageerror',e=>errors.push(e.message));
await mobile.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
await mobile.waitForFunction(()=>document.querySelector('#shoe')?.model?.materials?.some(m=>m.name==='Knit'),null,{timeout:45000});
await mobile.screenshot({path:'brandkicks-v10-runner-mobile.png',fullPage:true});
if(errors.length)throw Error('Page JS errors '+errors.join(' | '));
console.log('PASS: both authored sneaker models load, 8 material zones and company colorways change true PBR factors');
await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
