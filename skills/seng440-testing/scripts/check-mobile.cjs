// Exercise hosted loading and real touch events without publishing or starting a server.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');

async function check(browser) {
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.setDefaultTimeout(4500);
  let missing='f7.png';
  const origin='https://studio.test/';
  await page.route(origin+'**',route=>{
    const file=route.request().url().slice(origin.length)||'index.html';
    requests.push(file);
    if (file.endsWith(missing)) return route.abort();
    return route.fulfill({path:path.resolve(__dirname,'../../../material',file)});
  });
  await page.clock.install({time:new Date('2026-01-01T09:00:00Z')});
  await page.clock.pauseAt(new Date('2026-01-01T09:00:01Z'));
  await page.goto(origin);
  const tap=selector=>page.locator(selector).tap();
  const pick=text=>page.locator('#contents button').filter({hasText:text}).first().tap();
  const box=selector=>page.locator(selector).boundingBox();
  const location=()=>page.locator('#location').innerText();
  const cdp=await page.context().newCDPSession(page);
  const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y}]});
  const steer=async (key,ms,start=true)=>{
    const b=await box('[data-key=Arrow'+key+']');
    await touch(start?'touchStart':'touchMove',b.x+b.width/2,b.y+b.height/2);
    await page.clock.runFor(ms);
  };
  await pick('New game');
  await page.locator('#first-name').fill('May');
  await tap('#profile button');
  assert(!requests.some(file=>/pixel\/(lobby2|f\d|hem-club|cafe)\.png/.test(file)));
  assert.equal((await box('#world')).width,390);
  assert((await box('#run')).x>(await box('#touch')).width);
  await tap('#run');
  await steer('Right',900);
  await steer('Up',400,false);
  await touch('touchEnd');
  await page.locator('#loading').waitFor({state:'hidden'});
  await page.clock.runFor(100);
  assert.equal(await location(),'Reception');
  assert(requests.includes('art/pixel/lobby2.png'));
  await steer('Up',680);
  await touch('touchCancel');
  await page.clock.runFor(100);
  assert.equal(await page.locator('.pressed').count(),0);
  await tap('#prompt');
  await tap('#contents button:first-child');
  await pick('Build & Release Engineer');
  await pick('Thank you');
  await tap('#bag');
  await pick('Wardrobe');
  assert.match(await page.locator('#contents').innerText(),/No purchases/);
  await tap('#close');
  await page.setViewportSize({width:844,height:390});
  await page.clock.runFor(100);
  assert.equal(await page.locator('#world').evaluate(c=>c.width),1536);
  await steer('Down',310);
  await touch('touchEnd');
  await steer('Right',1730);
  await touch('touchEnd');
  await tap('#prompt');
  await pick('Manager');
  await page.getByText('Could not load this room.',{exact:false}).waitFor();
  assert(await page.locator('#loading button').isVisible());
  await page.setViewportSize({width:390,height:844});
  // Seed after the previous scene has finished its pagehide autosave.
  await page.addInitScript(()=>{
    if (sessionStorage.getItem('visited-shop')) return;
    sessionStorage.setItem('visited-shop','yes');
    localStorage.setItem('popstar.day.v1',JSON.stringify({
      name:'May',id:17,floor:-1,room:'shop',origin:{x:740,y:212},x:139,y:225,badge:-1,seat:-1
    }));
  });
  await page.reload();
  await page.evaluate(()=>View.ready);
  await pick('Continue');
  await page.clock.runFor(150);
  await page.locator('#loading').waitFor({state:'hidden'});
  await tap('#prompt');
  assert.match(await page.locator('#caption').innerText(),/shoes/i);
  await pick('Haircuts');
  await pick('Short circuit');
  await pick('Tops');
  await pick('Cabin flannel');
  assert.match(await page.locator('#message').innerText(),/Cabin flannel.*Short circuit/);
  const full=await box('#detail'),sprites=await box('#sprite-look');
  assert(full.width>60 && full.x+full.width<=sprites.x && sprites.width>130);
  await tap('#zoom-body');
  assert((await box('#detail')).height>full.height);
  await tap('#zoom-body');
  await pick('Buy & wear');
  assert.equal(await page.evaluate(()=>Session.load().day.wardrobe.worn.cut),'crop');
  missing='studio-street.png';
  await page.reload();
  await page.getByText('The studio could not load.',{exact:false}).waitFor();
  missing='portraits-data.js';
  await tap('#loading button');
  await page.getByText('Continue',{exact:false}).first().waitFor();
  assert.deepEqual(errors,[]);
  console.log('Mobile startup, touch run, drag, cancel, badge, bag, rotation, elevator, fitting room and missing-art recovery passed.');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {await check(browser)} finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
