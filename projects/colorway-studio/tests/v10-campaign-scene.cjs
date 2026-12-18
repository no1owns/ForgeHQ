const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1360,height:900},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('#shoe')?.model?.materials?.length>=1,{timeout:45000});
 await page.locator('[data-brand="figma"]').click();
 await page.locator('[data-concept="statement"]').click();
 const checks=await page.evaluate(async()=>{
  const files=['./scenes/winter-snow.jpg','./scenes/winter-light-1k.hdr','./scenes/studio-light-1k.hdr'];
  return Promise.all(files.map(async u=>{const r=await fetch(u);return {url:u,ok:r.ok,bytes:(await r.arrayBuffer()).byteLength};}));
 });
 for(const f of checks)if(!f.ok||f.bytes<100000)throw Error('Missing backdrop or HDRI '+JSON.stringify(f));
 console.log('ASSETS',JSON.stringify(checks));
 await page.locator('#open-mockup').click();
 await page.waitForFunction(()=>document.querySelector('#mockup-image')?.naturalWidth===1800,{timeout:60000}).catch(()=>{});
 const info=await page.evaluate(()=>({
   scene:document.querySelector('#mockup-scene').value,
   note:document.querySelector('#mockup-notice').textContent,
   dimensions:[document.querySelector('#mockup-image').naturalWidth,document.querySelector('#mockup-image').naturalHeight],
   srcLength:document.querySelector('#mockup-image').src.length,
   disabled:document.querySelector('#download-mockup').disabled
 }));
 console.log('WINTER_CAPTURE',JSON.stringify(info));
 if(info.scene!=='winter'||info.disabled||info.dimensions[0]!==1800||info.dimensions[1]!==1200)throw Error('Winter scene capture failed');
 const png=info.srcLength>0?await page.locator('#mockup-image').getAttribute('src'):null;
 if(!png?.startsWith('data:image/png;base64,'))throw Error('No embedded PNG in preview');
 fs.writeFileSync('brandkicks-v10-winter.png',Buffer.from(png.split(',')[1],'base64'));
 await page.screenshot({path:'brandkicks-v10-ui.png',fullPage:true});
 await page.locator('#mockup-scene').selectOption('seamless');
 await page.waitForFunction(()=>{const img=document.getElementById('mockup-image');return img?.dataset.renderedScene==='seamless' && img.naturalWidth===1800 && !document.getElementById('download-mockup').disabled;},null,{timeout:60000});
 const p2=await page.locator('#mockup-image').getAttribute('src');
 if(!p2?.startsWith('data:image/png;base64,')||p2===png)throw Error('Studio scene did not capture a distinct image');
 fs.writeFileSync('brandkicks-v10-seamless.png',Buffer.from(p2.split(',')[1],'base64'));
 console.log('PASS: distinct real 3D winter campaign and studio outputs, export dimensions 1800x1200');
 if(errors.length)throw Error('Browser JavaScript errors '+errors.join('; '));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
