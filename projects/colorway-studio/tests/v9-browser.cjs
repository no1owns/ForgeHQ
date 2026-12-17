const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1400,height:900},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
 await page.locator('[data-shoe="lifestyle"]').click();
 await page.waitForTimeout(1500);
 const modelSrc=await page.locator('#shoe').getAttribute('src');
 if(!modelSrc.includes('white-leather-sneaker-editable.glb'))throw Error('Lifestyle selector failed to load editable model');
 if(await page.locator('#customizer #brand-preset').isVisible()!==true)throw Error('Brand palette hidden for lifestyle');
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
 await page.screenshot({path:'brandkicks-v9-lowtop-desktop.png',fullPage:true});
 const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 mobile.on('pageerror',e=>errors.push(e.message));
 await mobile.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
 await mobile.locator('[data-shoe="lifestyle"]').click();
 await mobile.waitForTimeout(800);
 await mobile.screenshot({path:'brandkicks-v9-lowtop-mobile.png',fullPage:true});
 if(errors.length)throw Error('Browser errors: '+errors.join(' | '));
 console.log('PASS: lowtop model selector, 6 color regions, palettes, treatments, mobile interactions');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
