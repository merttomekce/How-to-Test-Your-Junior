const assert = require('node:assert/strict');
const path = require('node:path');

// Plays the Junior Game Designer through K1 to the habit ending. One pixel takes about 11.8 ms at 85 px/s.
module.exports = async function play({page,walk,value,press,name:junior}) {
  const ms=px=>Math.round(px*1000/85);
  const shot=async name=>{
    if (process.env.K3_SHOTS) await page.screenshot({path:path.join(process.env.K3_SHOTS,name+'.png')});
  };
  const choose=async (heading,n)=>{
    assert.equal(await value('#heading'),heading);
    for (let i=1;i<n;i++) await press('s');
    await press('e');
  };
  const hidden=async()=>assert(await page.locator('#panel').isHidden());
  async function lift(floor){
    await press('e');
    assert.equal(await value('#heading'),'Elevator');
    await page.locator('#contents button').nth(floor).click({timeout:2000});
    await page.clock.runFor(50);
  }

  assert.equal(await value('#heading'),'Leo');
  assert.match(await value('#message'),/refund requests/);
  assert.doesNotMatch(await value('#message'),/If you accept, you will spend today on Leo’s case/);
  await shot('K1-Leo');
  await choose('Leo',1);
  await hidden();
  assert.match(await value('#goal'),/design desk/);

  // While K1 is active Leo must not offer the city-model tour over it.
  await walk('s',ms(25));
  await walk('w',ms(25));
  assert.match(await value('#prompt'),/Leo/);
  await press('e');
  assert.equal(await value('#heading'),'Leo');
  assert.doesNotMatch(await value('#contents'),/Do you have a job for me/);
  assert.doesNotMatch(await value('#message'),/second way to the port/);
  await shot('K1-Leo-During');
  await press('Escape');
  await hidden();

  // Leo stands in the way, so step left before walking up to the drafting table.
  await walk('a',ms(70));
  await walk('w',ms(38));
  await walk('a',ms(65));
  assert.match(await value('#prompt'),/Design desk/);
  await press('e');
  assert.match(await value('#message'),/test goal/);
  assert.match(await value('#caption'),/^design desk \/ k1$/i);
  await choose(junior,2);
  assert.match(await value('#message'),/answers Sam’s email.*old wiki page/s);
  await shot('K1-Desk');
  await page.setViewportSize({width:800,height:450});
  await shot('K1-Wiki');
  assert(await page.locator('#panel').evaluate(p=>p.scrollWidth<=p.clientWidth && p.scrollHeight<=p.clientHeight),'Panel overflows at 800 × 450');
  await page.setViewportSize({width:1280,height:720});
  await choose(junior,3);
  await hidden();

  await walk('d',ms(65));
  await walk('s',ms(48));
  await walk('d',ms(290));
  await walk('w',ms(10));
  assert.match(await value('#prompt'),/Pia/);
  await press('e');
  assert.equal(await value('#heading'),'Pia');
  const pending=await value('#message');
  assert.match(pending,/Three checks/);
  // Leaving and returning keeps the same question open.
  await press('Escape');
  await hidden();
  await press('e');
  assert.equal(await value('#message'),pending);
  await choose('Pia',3);
  assert.match(await value('#message'),/written down now/);
  await choose('Pia',3);
  await hidden();

  await walk('a',ms(61));
  assert.match(await value('#prompt'),/Jay/);
  await press('e');
  assert.equal(await value('#heading'),'Jay');
  assert.match(await value('#message'),/Checkpoints: see Design wiki/);
  assert.match(await value('#message'),/Pass\n2\. Drive to the hotel: Pass\n3\./);
  await shot('K1-Notes');
  await page.setViewportSize({width:800,height:450});
  assert(await page.locator('#panel').evaluate(p=>p.scrollWidth<=p.clientWidth && p.scrollHeight<=p.clientHeight),'Panel overflows at 800 × 450');
  await page.setViewportSize({width:1280,height:720});
  await choose('Jay',2);
  await hidden();
  assert.equal(await value('#goal'),'Take the elevator to floor 7');

  await walk('s',ms(22));
  await walk('d',ms(149));
  await lift(7);
  await walk('a',2530);
  await walk('w',600);
  await press('e');
  assert.equal(await value('#heading'),'Sam');
  assert.match(await value('#message'),/three checks.*Pia owns it.*gap is logged.*ready for every mission team/s);
  await choose('Sam',1);
  assert.equal(await value('#heading'),'A rule that sticks');
  await shot('K1-Ending');
  await choose('A rule that sticks',1);
  await shot('K1-Notebook');
  const log=await value('#contents');
  for (const word of ['Expert path','2.1 P1.1','2.6 P2.4 Monitor implementation · subpractices 1–3','E4 · Taxi test notes']) assert(log.includes(word),'Notebook lacks '+word);
  console.log('K1 browser route passed through the desk, Pia, Jay’s notes, Esc resume and a rule that sticks.');
};
