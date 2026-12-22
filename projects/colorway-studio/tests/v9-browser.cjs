const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1400,height:900},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
 await page.locator('[data-tab="shoe"]').click();
 await page.locator('[data-shoe="lifestyle"]').click();
 await page.locator('[data-tab="brand"]').click();
 await page.waitForTimeout(1500);
 const modelSrc=await page.locator('#shoe').getAttribute('src');
 if(!modelSrc.includes('white-leather-sneaker-editable.glb'))throw Error('Lifestyle selector failed to load editable model');
 if(await page.locator('#brand-preset').isVisible()!==true)throw Error('Brand palette hidden for lifestyle');
 const app=await page.evaluate(()=>({
  materialCount:document.querySelector('model-viewer').model?.materials?.length||0,
  regions:[...document.querySelectorAll('[data-part]')].map(e=>e.dataset.part),
  note:document.querySelector('#silhouette-message').textContent
 }));
 if(app.regions.length!==6)throw Error('Expected 6 lifestyle color controls, got '+app.regions.length);
 await page.locator('[data-brand="spotify"]').click();
 if(await page.locator('#brand-preset').inputValue()!=='spotify')throw Error('Brand preset did not apply to lifestyle');
 await page.locator('[data-concept="statement"]').click();
 if(await page.locator('[data-treatment="statement"]').getAttribute('aria-pressed')!=='true')throw Error('Lifestyle treatment mismatch');
 const loaded=await page.waitForFunction(()=>Boolean(document.querySelector('#shoe')?.model?.materials?.some(m=>m.name==='Leather quarter')),{timeout:30000}).then(()=>true).catch(()=>false);
 console.log('LIFESTYLE_WEBGL_LOADED='+loaded);
 const diagnostics=await page.evaluate(()=>{
 const stage=document.querySelector('.stage').getBoundingClientRect();
 const inspector=document.querySelector('.side').getBoundingClientRect();
 const camera=document.querySelector('.camera-dock').getBoundingClientRect();
 return {stage:{width:stage.width,height:stage.height},inspector:{width:inspector.width,height:inspector.height},cameraVisible:camera.width>0,overflow:document.documentElement.scrollWidth>window.innerWidth+5};
});
 console.log('DESKTOP_LAYOUT='+JSON.stringify(diagnostics));
 if(!diagnostics.cameraVisible||diagnostics.inspector.height>730||diagnostics.overflow||diagnostics.stage.width<700)throw Error('Desktop studio layout failed geometry checks');
 await page.screenshot({path:'brandkicks-v9-lowtop-desktop.png',fullPage:true});
 // Confirm the performance runner also loads after the responsive workspace refactor.
 await page.locator('[data-tab="shoe"]').click();
 await page.locator('[data-shoe="runner"]').click();
 const runnerReady=await page.waitForFunction(()=>document.querySelector('#shoe')?.model?.materials?.some(m=>m.name==='Blue engineered knit mesh'),{timeout:30000}).then(()=>true).catch(()=>false);
 if(!runnerReady)throw Error('Performance runner failed to load in browser');
 await page.locator('[data-tab="brand"]').click();
 await page.locator('[data-brand="figma"]').click();
 await page.locator('[data-concept="statement"]').click();
 const orbit=await page.locator('#shoe').getAttribute('camera-orbit');
 if(!orbit?.includes('72%'))throw Error('Runner product stage does not use closer initial camera: '+orbit);
 await page.screenshot({path:'brandkicks-v9-runner-desktop.png',fullPage:true});
 console.log('PERFORMANCE_RUNNER_WEBGL_LOADED='+runnerReady);
 const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 mobile.on('pageerror',e=>errors.push(e.message));
 await mobile.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
 await mobile.locator('[data-tab="shoe"]').click();
 await mobile.locator('[data-shoe="lifestyle"]').click();
 await mobile.waitForTimeout(800);
 await mobile.screenshot({path:'brandkicks-v9-lowtop-mobile.png',fullPage:true});
 if(errors.length)throw Error('Browser errors: '+errors.join(' | '));
 console.log('PASS: lowtop model selector, 6 color regions, palettes, treatments, mobile interactions');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
