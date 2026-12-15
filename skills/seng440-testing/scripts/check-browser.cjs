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
  const visitor=process.argv.includes('--visitor');
  const k4=process.argv.includes('--k4');
  const social=process.argv.includes('--social');
  const k5=process.argv.includes('--k5');
  const k6=process.argv.includes('--k6');
  const artist=process.argv.includes('--artist');
  const k2=process.argv.includes('--k2');
  const k1=process.argv.includes('--k1');
  const name=visitor?'Mert':'Esin Şen';
  async function shot(label) {
    if (process.env.K3_SHOTS && !visitor) await page.screenshot({path:path.join(process.env.K3_SHOTS,label+'.png')});
  }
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
  assert.equal(await value('#heading'),'How to Test Your Junior?');
  if (process.argv.includes('--explore')) {
    await require('./check-explore.cjs')({page,press,walk,value});
    assert.deepEqual(errors,[]);
    return;
  }
  if (process.argv.includes('--controls')) {
    await require('./check-controls.cjs')({page,press,walk,value});
    assert.deepEqual(errors,[]);
    return;
  }
  await press('Enter');
  assert(await page.locator('#learn').isHidden());
  assert.equal(await value('#heading'),'Your first day');
  assert.doesNotMatch(await value('#message'),/floor 3/i);
  await shot('First-day');
  if (social) {
    await page.setViewportSize({width:800,height:450});
    await shot('Welcome-compact');
    await page.setViewportSize({width:1280,height:720});
  }
  await press('Escape');
  assert.equal(await value('#heading'),'How to Test Your Junior?');
  await press('Enter');
  await press('Enter');
  assert(await page.locator('#panel').isVisible());
  if (visitor) await page.locator('#man').click();
  await page.locator('#first-name').focus();
  await page.keyboard.type('Wasedhm');
  assert.equal(await page.locator('#first-name').inputValue(),'Wasedhm');
  await page.locator('#first-name').fill(name);
  await press('Enter');
  assert(await page.locator('#panel').isHidden());
  if (process.argv.includes('--shop')) {
    const pick=text=>page.locator('#contents button').filter({hasText:text}).first().click();
    await walk('d',6840);
    await press('Tab');
    assert.equal(await value('#heading'),'Map & notebook');
    assert(await page.locator('#detail').isVisible());
    await press('Tab');
    await press('e');
    assert.equal(await value('#location'),'Hem Club');
    await walk('w',890);
    await press('e');
    const previews=()=>page.evaluate(()=>['detail','sprite-look'].map(id=>document.getElementById(id).toDataURL()));
    assert(await page.locator('#sprite-look').isVisible());
    const original=await previews();
    await pick('Haircuts');
    await pick('Cloud puffs');
    const hair=await previews();
    assert(hair.every((image,i)=>image!==original[i]));
    await pick('Tops');
    assert((await previews()).every((image,i)=>image===hair[i]));
    await pick('Pier knit');
    assert((await previews()).every((image,i)=>image!==hair[i]));
    assert.match(await value('#message'),/Pier knit.*Cloud puffs/);
    assert.match(await value('#contents'),/Buy & wear.*5 cr/s);
    await pick('Reset');
    assert((await previews()).every((image,i)=>image===original[i]));
    assert.equal(await page.evaluate(()=>Session.load().day.credits),24);
    await pick('Sunset Bypass');
    assert.equal(await page.locator('#speaker').evaluate(c=>c.width),300);
    const size=async()=> (await page.locator('#detail').boundingBox()).height;
    const normal=await size();
    await page.locator('#zoom-body').click();
    assert(await size()>normal);
    await press('Escape');
    assert.equal(await size(),normal);
    await page.locator('#zoom-look').click();
    assert.equal(await page.locator('#zoom-look').getAttribute('aria-expanded'),'true');
    await press('Escape');
    assert.equal(await page.locator('#zoom-look').getAttribute('aria-expanded'),'false');
    assert.match(await value('#caption'),/24 CR/i);
    await pick('Buy & wear');
    const outfit=[
      ['Bottoms','Berry pleats'],['Shoes','Rain boots'],['Hats','Left bank'],
      ['Bags','Reef pack'],['Neckwear','Mint wrap'],['Haircuts','Cloud puffs'],
      ['Accessories','Gold hoops'],['Hair color','Lilac'],['Skin tone','Tan']
    ];
    let total=await page.locator('.piece').count();
    for (const [category,item] of outfit) {
      await pick(category);
      total+=await page.locator('.piece').count();
      await pick(item);
      await page.locator('#contents button').nth(-2).click();
    }
    assert.equal(total,91); // The five cuts for the other player stay off this rail.
    assert.equal(await page.locator('#hero').evaluate(c=>c.width),300);
    const variants=await page.evaluate(()=>{
      const canvas=document.createElement('canvas');
      const portraits=new Set();
      for (const id of [16,17]) for (const cut of ['bun','bob','tail','wave']) {
        Cast.portrait(canvas,id,true,Wardrobe.look({worn:{cut,hair:'ice',skin:'tan',coat:'suit'}}));
        portraits.add(canvas.toDataURL());
      }
      return portraits.size;
    });
    assert.equal(variants,8);
    const frames=await page.evaluate(()=>{
      const look=Wardrobe.look(Session.load().day.wardrobe);
      const images=new Set();
      for (const dir of ['down','left','right','up']) {
        for (const step of [0,1,3]) images.add(Cast.sprite(16,dir,step,false,true,false,'',look).toDataURL());
      }
      return images.size;
    });
    assert(frames>=10); // Side profiles can share mirrored stride frames.
    await press('Escape');
    await page.reload();
    await page.evaluate(()=>View.ready);
    await pick('Continue');
    await press('e');
    assert.match(await value('#caption'),/5 CR/i);
    assert.equal(await value('#heading'),'Sunset Bypass');
    for (const [category,item] of outfit) {
      await pick(category);
      assert.equal(await value('#heading'),item);
    }
    await pick('Done');
    await press('b');
    await pick('Wardrobe');
    assert.match(await value('#contents'),/Sunset Bypass · wearing/);
    assert.match(await value('#contents'),/Cloud puffs · wearing/);
    assert(await page.locator('#detail').isVisible());
    await press('b');
    await walk('s',1400);
    await press('e');
    assert.equal(await value('#location'),'Studio Street');
    assert.deepEqual(errors,[]);
    console.log('District map, shop, wallet, free tone, Continue and exit verified.');
    return;
  }
  if (process.argv.includes('--office')) {
    await walk('d',3490);
    await press('e');
    assert.equal(await value('#heading'),'Remy');
    assert.match(await value('#contents'),/Thanks, Remy/);
    await shot('Remy');
    await press('1');
    assert(await page.locator('#panel').isHidden());
    await walk('a',3490);
  }
  await walk('d',1440);
  await walk('w',560);
  assert.equal(await value('#location'),'Reception');
  if (process.argv.includes('--mini')) {
    await press('n');
    const mini=page.locator('#mini');
    const game=page.locator('#game');
    const start=await mini.boundingBox();
    const frame=await game.boundingBox();
    assert(await game.evaluate(el=>el.matches('.low:not(.left)')));
    const margin=frame.width*.02;
    assert(Math.abs(frame.y+frame.height-start.y-start.height-margin)<1);
    assert(Math.abs(frame.x+frame.width-start.x-start.width-margin)<1);
    const touch=await page.locator('#touch').boundingBox();
    if (touch) assert(touch.y+touch.height<=start.y);
    await walk('w',850);
    assert(!await game.evaluate(el=>el.classList.contains('low')));
    assert.deepEqual(await mini.boundingBox(),start);
    await walk('s',850);
    assert(await game.evaluate(el=>el.classList.contains('low')));
    assert.deepEqual(await mini.boundingBox(),start);
    await press('n');
    assert(await mini.isHidden());
    assert.deepEqual(errors,[]);
    console.log('Pinned mini map stayed at bottom right in Reception.');
    return;
  }
  if (social) {
    // Visit the lobby counter, sit with the cup, then return to the starting tile.
    await walk('d',2350);
    assert.match(await value('#prompt'),/Get coffee/);
    await press('e');
    assert.equal(await value('#heading'),'Coffee bar');
    assert.match(await value('#contents'),/Filter coffee.*Espresso.*Latte/s);
    await press('s');
    await press('Enter');
    assert.equal(await value('#money'),'21 cr');
    assert(await page.locator('#sip').isVisible());
    await walk('a',720);
    assert.match(await value('#prompt'),/bench/);
    await press('e');
    await walk('a',480);
    assert.match(await value('#prompt'),/Stand up/);
    assert.match(await value('#energy'),/Resting/);
    await shot('Coffee');
    await press('c');
    assert(await page.locator('#sip').isHidden());
    await press('e');
    assert.match(await value('#prompt'),/bench/);
    await walk('a',1630);
  }
  await walk('w',1140);
  if (social) {
    await walk('a',1110);
    await press('e');
    assert.equal(await value('#heading'),'Tess');
    await press('1');
    assert.equal(await value('#heading'),'Tess');
    assert.match(await value('#message'),/sketchbook/);
    await press('Escape');
    await walk('d',1110);
  }
  await press('e');
  assert.equal(await value('#heading'),'Mina');
  await shot('Mina');
  await press('1');
  assert.equal(await value('#heading'),'Choose your badge');
  function badgeForRoute() {
    if (k6) return visitor?[3,4]:[6,6];
    if (k5) return [artist?5:4,5];
    if (k1) return [0,1];
    if (k2) return visitor?[6,6]:[1,2];
    if (k4) return visitor?[6,6]:[3,4];
    return visitor?[3,4]:[2,3];
  }
  const [badge,home]=badgeForRoute();
  for (let i=0;i<badge;i++) await press('s');
  await press('Enter');
  assert.equal(await value('#heading'),'Mina');
  assert.match(await value('#message'),new RegExp('floor '+home));
  assert.match(await value('#contents'),/Thank you/);
  await press('1');
  assert(await page.locator('#panel').isHidden());

  await walk('s',490);
  if (process.argv.includes('--daily')) {
    await require('./check-daily.cjs')({page,walk,value,press});
    assert.deepEqual(errors,[]);
    return;
  }
  if (process.argv.includes('--office')) {
    await shot('Lobby');
    await walk('a',3030);
    assert.match(await value('#prompt'),/café/);
    await press('e');
    assert.equal(await value('#location'),'Café');
    await walk('a',2190);
    await shot('Cafe');
    await walk('a',950);
    assert.match(await value('#prompt'),/Rosie/);
    await press('e');
    assert.equal(await value('#heading'),'Rosie');
    assert((await value('#message')).includes(name));
    await shot('Rosie');
    await press('3');
    assert.match(await value('#message'),/apple cookies/);
    await press('2');
    await walk('a',1000);
    await walk('w',180);
    assert.match(await value('#prompt'),/lunch/);
    await press('e');
    assert.equal(await value('#heading'),'Rosie');
    await press('e');
    assert.equal(await value('#heading'),name);
    assert.match(await value('#message'),/sandwich/);
    await shot('Lunch');
    await press('e');
    await walk('s',180);
    await walk('d',1000);
    await press('e');
    assert.match(await value('#message'),/like your cheese sandwich/);
    await press('2');
    assert.doesNotMatch(await value('#message'),/\+1 apple cookie/);
    assert.equal(await page.evaluate(()=>Session.load().day.cookies),1);
    await press('1');
    await press('e');
    await press('3');
    await press('Tab');
    assert.match(await value('#contents'),/Rosie/);
    await press('Tab');
    await walk('d',3140);
    await press('e');
    assert.equal(await value('#location'),'Reception');
    await walk('d',6290);
    assert.match(await value('#prompt'),/WC/);
    await press('e');
    assert.equal(await value('#location'),'WC');
    await press('e');
    assert.equal(await value('#location'),'Reception');
    await walk('a',540);
  } else await walk('d',2760);
  await press('e');
  assert.equal(await value('#heading'),'Elevator');
  if (k6) {
    await require('./play-k6.cjs')({page,walk,value,press});
    assert.deepEqual(errors,[]);
    return;
  }
  if (k5) {
    await require('./play-k5.cjs')({page,walk,value,press});
    assert.deepEqual(errors,[]);
    return;
  }
  if (k4) {
    await require('./play-k4.cjs')({page,walk,value,press,name,visitor});
    assert.deepEqual(errors,[]);
    return;
  }
  if (k2) {
    await require('./play-k2.cjs')({page,walk,value,press,name,visitor});
    assert.deepEqual(errors,[]);
    return;
  }
  if (k1) {
    await page.locator('#contents button').nth(1).click({timeout:2000});
    await page.clock.runFor(50);
    assert.equal(await value('#location'),'Game Design');
    await walk('a',3620);
    await walk('w',260);
    await press('e');
    assert.equal(await value('#heading'),'Leo');
    await press('1');
    await require('./play-k1.cjs')({page,walk,value,press,name});
    assert.deepEqual(errors,[]);
    return;
  }
  await press('Escape');
  await press('Enter');
  await press('s');
  await press('s');
  await press('e');
  assert.equal(await value('#location'),'Build & Release');
  assert(await page.locator('#panel').isHidden());
  assert.equal(await value('#goal'),visitor?'Take the elevator to floor 4':'Meet Owen');
  await shot('Arrival');
  if (process.argv.includes('--office')) {
    await require('./check-office.cjs')({walk,press,shot,value,page});
    assert.deepEqual(errors,[]);
    return;
  }
  if (process.argv.includes('--k3')) {
    await walk('a',2420);
    await walk('w',260);
    await press('e');
    assert.equal(await value('#heading'),'Owen');
    assert.match(await value('#message'),/Grand Test Auto.*Jenkins/s);
    await shot('Team');
    await press('1');
    await require('./play-k3.cjs')({page,walk,value,press,name});
    assert.deepEqual(errors,[]);
    return;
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
  await press('h');
  assert.equal(await value('#heading'),'Owen');
  await press('1');
  assert(await page.locator('#speaker').evaluate(c=>c.width===300 && c.offsetWidth>=135));
  await press('Escape');
  if (social) {
    await walk('s',260);
    await walk('a',1130);
    await walk('w',260);
    await press('e');
    assert.equal(await value('#heading'),'Arda');
    await press('2');
    assert.equal(await value('#heading'),'Arda');
    assert.match(await value('#message'),/blue cap/);
    await shot('Arda');
    await press('Escape');
    await walk('s',260);
    await walk('d',1130);
    await walk('w',260);
    assert.match(await value('#goal'),/Owen/);
  }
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
      await press('Escape');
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
  for (const key of ['Escape','s','Enter','s','Enter']) await press(key);
  assert.equal(await value('#heading'),'Your first day');
  await page.locator('#first-name').fill('New player');
  await press('Enter');
  await press('Tab');
  assert.match(await value('#contents'),/Visitor/);
  assert.deepEqual(errors,[]);
  console.log('Street, badge, lift, eight landmarks, team, manager, notebook, exit and reset verified.');
}

async function main() {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    await tour(await browser.newPage({viewport:{width:1280,height:720},hasTouch:process.argv.includes('--touch')}));
  } finally {
    await browser.close();
  }
}
main().catch(error => {console.error(error); process.exitCode=1});
