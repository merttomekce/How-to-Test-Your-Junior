const assert=require('node:assert/strict');

// Start at the reception lift. Walk the aisle and use the same chair as a player.
module.exports=async function play({page,walk,value,press,name,visitor}) {
  const garage=process.argv.includes('--garage');
  let x;
  const hidden=async()=>assert(await page.locator('#panel').isHidden());
  async function visit(to,speaker,up=260) {
    if (x!==to) await walk(x>to?'a':'d',Math.round(Math.abs(x-to)*1000/85));
    x=to;
    if (up) await walk('w',up);
    await press('e');
    assert.equal(await value('#heading'),speaker);
  }
  async function answer(keys,up=260) {
    for (const key of keys) await press(key);
    await hidden();
    await walk('s',up);
  }
  async function lift(floor) {
    if (x) await visit(498,'Elevator',0);
    await page.locator('#contents button').nth(floor).click({timeout:2000});
    await page.clock.runFor(64);
    await hidden();
    x=498;
  }
  async function fits() {
    assert(await page.locator('#panel').evaluate(p=>p.scrollWidth<=p.clientWidth && p.scrollHeight<=p.clientHeight),
      'Panel overflows at '+await value('#heading')+' / '+await value('#message'));
  }
  await lift(2);
  await page.setViewportSize({width:800,height:450});
  await press('h');
  assert.match(await value('#contents'),/Test Planning.*Monitoring and Control/s);
  await press('Escape');
  await visit(374,'Ada');
  await press('1');
  assert.equal((await value('#message')).includes('home case'),visitor);
  await fits();
  await answer('1');
  const operator=visitor?'Ada':name;
  await visit(319,operator,395);
  assert.match(await value('#message'),/40 min/);
  await fits();
  await press(garage?'2':'1');
  const pending=await value('#message');
  assert.match(pending,garage?/10 min in reserve/:/20 min in reserve/);
  if (visitor) await press('Escape');
  else {
    await page.reload();
    await page.evaluate(()=>View.ready);
    await page.clock.runFor(64);
    assert.match(await value('#contents'),/Continue/);
    await press('Enter');
  }
  await press('e');
  assert.equal(await value('#message'),pending);
  await answer('1',395);
  await visit(114,'Ben');
  await answer(visitor?'2':'1');
  if (visitor) {
    await lift(7);
    await visit(283,'Sam',600);
    assert.match(await value('#message'),/results first.*floor 3/);
    await answer('1',600);
  }
  await lift(3);
  await visit(292,'Owen');
  assert.match(await value('#message'),visitor?/Dock 17 blocked/:/Dock 17 failed/);
  await answer(garage?'2':'1');
  await lift(5);
  await visit(347,'Kai');
  await answer(visitor?'2':'1');
  await lift(2);
  await visit(319,operator,395);
  assert.match(await value('#message'),garage?/Garage failed.* 0 min left for RC-43/s:/20 min left for RC-43/);
  await fits();
  await answer('1',395);
  if (visitor) {
    await lift(4);
    await visit(146,'June');
    await answer('1');
  }
  if (!garage) {
    await lift(3);
    await visit(292,'Owen');
    assert.match(await value('#message'),/RC-43.*Dock 17 passed/s);
    await answer('1');
  }
  await press('Tab');
  assert.doesNotMatch(await value('#contents'),/Expert path/);
  await press('Tab');
  await lift(7);
  await visit(283,'Sam',600);
  await fits();
  await press(visitor?'3':'2');
  const ending=garage?'Back at the depot':visitor?'A small trial':'On schedule';
  assert.equal(await value('#heading'),ending);
  await press('Enter');
  const notes=await value('#contents');
  for (const row of ['K2-01','K2-02','RC-42','RC-43','To Sam','Expert path']) assert(notes.includes(row),row);
  assert.match(notes,garage?/Garage 18 failed.*Neither reload was tested/s:visitor?/Dock 17 blocked.*June recovered.*Taxi 04 is untested/s:/Dock 17 failed.*Taxi 04 · Pass/s);
  await press('Escape');
  await press('e');
  await press('s');
  await press('Enter');
  assert.equal(await value('#heading'),'Your first day');
  await page.locator('#first-name').fill('Replay');
  await press('Enter');
  await press('Tab');
  assert.doesNotMatch(await value('#contents'),/K2-01|Dock 17/);
  console.log('K2 browser route passed through '+ending+' and replay.');
};
