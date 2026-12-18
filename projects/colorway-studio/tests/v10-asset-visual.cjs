const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8088/projects/colorway-studio/asset-review.html',{waitUntil:'domcontentloaded'});
 for(const [id,expected] of [['runner-review',13],['court-review',12]]){
  await page.waitForFunction(([id,expected])=>document.getElementById(id)?.model?.materials?.length===expected,[id,expected],null,{timeout:30000});
  const materials=await page.locator('#'+id).evaluate(el=>el.model.materials.map(m=>m.name));
  console.log('VIEWER_READY',id,materials.join(','));
 }
 await page.screenshot({path:'brandkicks-v10-candidates-desktop.png',fullPage:true});
 const viewport=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 viewport.on('pageerror',e=>errors.push(e.message));
 await viewport.goto('http://127.0.0.1:8088/projects/colorway-studio/asset-review.html',{waitUntil:'domcontentloaded'});
 await viewport.waitForFunction(()=>document.getElementById('runner-review')?.model?.materials?.length===13,{timeout:30000});
 await viewport.screenshot({path:'brandkicks-v10-candidates-mobile.png',fullPage:true});
 if(errors.length)throw Error(errors.join('; '));
 console.log('PASS: two 3D candidate GLBs rendered on desktop and mobile');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
