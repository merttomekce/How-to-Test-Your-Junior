// Optional integration check. Requires Playwright and Chrome on the test machine.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

async function tour(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.install({ time:new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
  const entry = process.argv[2] || path.resolve(__dirname,'../../../material/index.html');
  await page.goto(pathToFileURL(entry).href);
  await page.evaluate(() => View.ready);
  const press = key => page.keyboard.press(key);
  const value = selector => page.locator(selector).innerText();
  async function walk(key,ms) {
    await page.keyboard.down(key);
    await page.clock.runFor(ms);
    await page.keyboard.up(key);
    await page.clock.runFor(32);
  }

  // Approach each landmark from the elevator along the open aisle.
  async function inspect(floor) {
    const [x,y,title] = await page.evaluate(n=>Interiors[n].exhibit,floor);
    const across = Math.round((498-x)/85*1000);
    const offset = Math.round((Math.abs(212-y)-12)/85*1000);
    await walk('a',across);
    await walk(y<212?'w':'s',offset);
    await press('e');
    assert.equal(await value('#heading'),title);
    assert(await page.locator('#detail').isVisible());
    await press('Escape');
    await walk(y<212?'s':'w',offset);
    await walk('d',across);
  }

  await page.clock.runFor(100);
  assert(await page.locator('#learn').isHidden());
  assert.equal(await value('#heading'),'Your first day');
  await walk('d',400);
  assert(await page.locator('#panel').isVisible());
  await press('Enter');
  assert(await page.locator('#panel').isHidden());
  await walk('d',1440);
  await walk('w',560);
  assert.equal(await value('#location'),'Reception');
  await walk('w',1140);
  await press('e');
  assert.equal(await value('#heading'),'Choose your badge');
  await press('s');
  await press('s');
  if (process.argv.includes('--visitor')) await press('s');
  await press('Enter');
  await press('e');

  await walk('s',490);
  await walk('d',2760);
  await press('e');
  assert.equal(await value('#heading'),'Elevator');
  await press('Escape');
  await press('Enter');
  await press('s');
  await press('s');
  await press('e');
  assert.equal(await value('#location'),'Build & Release');
  if (process.argv.includes('--k3')) {
    await require('./play-k3.cjs')({page,walk,value,press});
    assert.deepEqual(errors,[]);
    return;
  }
  if (await page.locator('[data-mode=mission][open]').count()) {
    assert.equal(await value('#heading'),'Owen');
    await press('h');
    assert.equal(await value('#heading'),'Owen');
    await press('Escape');
  }
  const goal=await value('#goal');
  await press('?');
  assert.match(await value('#contents'),/Test Environment/);
  await press('h');
  assert.equal(await value('#goal'),goal);
  await inspect(3);

  await walk('a',2420);
  await walk('w',260);
  await press('e');
  assert.equal(await value('#heading'),'Owen');
  assert(await page.locator('#speaker').evaluate(c=>c.width===300 && c.offsetWidth>=135));
  await press('Escape');
  await press('Tab');
  assert.match(await value('#contents'),/Owen/);
  await press('Tab');
  await walk('s',270);
  await walk('d',2480);
  for (const floor of [1,2,4,5,6,7,0]) {
    await press('Enter');
    assert.equal(await value('#heading'),'Elevator');
    await page.locator('#contents button').nth(floor).click({timeout:2000});
    await page.clock.runFor(50);
    assert.equal(await value('#floor'),'FLOOR '+(floor||'G'));
    assert.equal(await page.locator('#learn').isVisible(),floor>0 && floor<7);
    if (floor>0 && floor<7) {
      await page.locator('#learn').click({timeout:2000});
      assert.equal(await value('#heading'),await page.evaluate(n=>Learning[n][1],floor));
      await press('Escape');
    }
    await inspect(floor);
    if (floor===7) {
      await walk('a',2530);
      await walk('w',600);
      await press('e');
      assert.equal(await value('#heading'),'Sam');
      assert(await page.locator('#detail').isHidden());
      await press('Enter');
      await walk('s',600);
      await walk('d',2530);
    }
  }
  await press('Tab');
  assert.match(await value('#contents'),/8 \/ 8/);
  await press('Tab');

  await walk('a',2560);
  await walk('s',1200);
  assert.equal(await value('#location'),'Studio Street');
  for (const key of ['Escape','s','Enter','s','Enter','Tab']) await press(key);
  assert.match(await value('#contents'),/Visitor/);
  assert.deepEqual(errors,[]);
  console.log('Street, badge, lift, eight landmarks, team, manager, notebook, exit and reset verified.');
}

async function main() {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    await tour(await browser.newPage({viewport:{width:1280,height:720}}));
  } finally {
    await browser.close();
  }
}
main().catch(error => {console.error(error); process.exitCode=1});
