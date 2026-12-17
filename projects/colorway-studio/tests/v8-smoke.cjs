/* Browser QA for BrandKicks v8 (run against a local HTTP server).
   Requires: npm install --no-save playwright; npx playwright install chromium */
const { chromium } = require('playwright');
const fs = require('fs');
(async()=>{
  const browser=await chromium.launch({headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage({viewport:{width:1400,height:900},deviceScaleFactor:1});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
  await page.locator('.brand-card').first().waitFor({timeout:25000});
  if(await page.locator('.brand-card').count()<8)throw new Error('Brand explorer lacks presets');
  await page.locator('[data-brand="spotify"]').click();
  if(await page.locator('#brand-preset').inputValue()!=='spotify')throw new Error('Brand preset did not sync');
  await page.locator('[data-concept="statement"]').click();
  if(await page.locator('[data-treatment="statement"]').getAttribute('aria-pressed')!=='true')throw new Error('Concept did not sync to colorway recipe');
  await page.screenshot({path:'brandkicks-v8-desktop.png',fullPage:true});
  const loaded=await page.locator('#status').evaluate(el=>el.hidden).catch(()=>false);
  const shoeAvailable=await page.locator('#shoe').evaluate(el=>Boolean(el.model?.materials?.length)).catch(()=>false);
  if(!loaded||!shoeAvailable)console.warn('3D model not confirmed loaded in CI browser, visual QA remains outstanding');
  if(errors.length)throw new Error('Desktop JS errors: '+errors.join(' | '));
  const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  mobile.on('pageerror',e=>errors.push(e.message));
  await mobile.goto('http://127.0.0.1:8088/projects/colorway-studio/',{waitUntil:'domcontentloaded'});
  await mobile.locator('[data-brand="figma"]').waitFor({timeout:25000});
  await mobile.screenshot({path:'brandkicks-v8-mobile.png',fullPage:true});
  if(errors.length)throw new Error('JS errors: '+errors.join(' | '));
  console.log('PASS: brand selection, colorway treatments, desktop and mobile DOM. 3D ready: '+(loaded&&shoeAvailable));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
