const assert = require('node:assert/strict');
const path = require('node:path');

module.exports = async function play({page,walk,value,press,name:junior}) {
  const shot=async name=>{
    if (process.env.K3_SHOTS) await page.screenshot({path:path.join(process.env.K3_SHOTS,name+'.png')});
  };
  const choose=async (name,n)=>{
    assert.equal(await value('#heading'),name);
    for (let i=1;i<n;i++) await press('s');
    await press('e');
  };
  const visitor=process.argv.includes('--visitor');
  if (!visitor) await shot('K3-Owen');
  await page.setViewportSize({width:800,height:450});
  assert(await page.locator('#panel').evaluate(p=>p.scrollWidth<=p.clientWidth && p.scrollHeight<=p.clientHeight));
  if (!visitor) await shot('K3-Compact');
  await page.setViewportSize({width:1280,height:720});
  await press('1');
  assert.equal(await value('#heading'),'Owen');
  await choose('Owen',1);
  assert(await page.locator('#panel').isHidden());
  await walk('s',260);
  await walk('d',2420);
  if (visitor) {
    await walk('a',1040);
    await walk('w',260);
    await press('e');
    assert.match(await value('#message'),/two minutes after pickup/);
    await choose('Noor',2);
    await walk('s',260);
    await walk('a',3400);
    await walk('s',390);
    await press('e');
    await choose('Owen',1);
    assert.match(await value('#message'),/rejects/);
    await choose('Owen',2);
    await walk('w',390);
    await walk('d',4460);
    await visitSam();
    await choose('Sam',2);
    assert.equal(await value('#heading'),'Studio closed');
    console.log('K3 Support visitor route passed through garage failure and studio closure.');
    return;
  }
  await page.clock.runFor(80);
  assert.match(await value('#goal'),/Noor/);
  await shot('K3-Floor');
  await press('h');
  await shot('K3-Guide');
  await press('Escape');
  // A visit to Sam before collecting the save must leave the task open.
  async function lift(floor){
    await press('e');
    assert.equal(await value('#heading'),'Elevator');
    await page.locator('#contents button').nth(floor).click({timeout:2000});
    await page.clock.runFor(50);
  }
  async function visitSam(){
    await lift(7);
    await walk('a',2530);
    await walk('w',600);
    await press('e');
    assert.equal(await value('#heading'),'Sam');
  }
  await visitSam();
  assert.match(await value('#message'),/Noor/);
  await press('Escape');
  await walk('s',600);
  await walk('d',2530);
  await lift(3);
  await walk('a',1040);
  await walk('w',260);
  await press('e');
  await shot('K3-Noor');
  await press('Escape');
  await press('e');
  await choose('Noor',1);
  await page.clock.runFor(80);
  await shot('K3-Bench');
  await walk('s',260);
  await walk('a',3400);
  await walk('s',390);
  await press('e');
  await choose(junior,3);
  assert.match(await value('#message'),/Marker missing/);
  await choose(junior,1);
  await walk('w',390);
  await walk('d',2020);
  await walk('w',260);
  await press('e');
  await choose('Owen',1);
  await walk('s',260);
  await walk('a',2020);
  await walk('s',390);
  await press('e');
  await choose(junior,1);
  await choose(junior,1);
  await press('Tab');
  const log=await value('#contents');
  for (const word of ['Run 4','RC-42','RC-43','Marker missing','Fare paid']) assert(log.includes(word));
  await press('Tab');
  await walk('w',390);
  await walk('d',4460);
  await visitSam();
  await choose('Sam',2);
  assert.equal(await value('#heading'),'A new lead');
  await shot('K3-Ending');
  await choose('A new lead',2);
  assert.equal(await value('#heading'),'Your first day');
  await page.locator('#first-name').fill('New player');
  await press('Enter');
  await press('Tab');
  assert.doesNotMatch(await value('#contents'),/RC-42|Noor/);
  assert.match(await value('#contents'),/Visitor/);
  console.log('K3 browser route passed through early meeting, archive, rig, fix, two retests, promotion and replay.');
};
