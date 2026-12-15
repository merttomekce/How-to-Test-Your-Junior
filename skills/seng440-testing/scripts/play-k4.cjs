const assert=require('node:assert/strict');

module.exports=async function play({page,walk,value,press,name,visitor}) {
  let x;
  async function lift(floor) {
    assert.equal(await value('#heading'),'Elevator');
    await page.locator('#contents button').nth(floor).click({timeout:2000});
    await page.clock.runFor(64);
    assert(await page.locator('#panel').isHidden());
    x=498;
  }
  // Walk the horizontal aisle, approach a target and return to the aisle.
  async function visit(to,offset,speaker,answers) {
    if (x!==to) await walk(x>to?'a':'d',Math.round(Math.abs(x-to)*1000/85));
    x=to;
    if (offset) await walk(offset<0?'w':'s',Math.abs(offset));
    await press('e');
    assert.equal(await value('#heading'),speaker);
    if (speaker==='Ken') {
      await press('1');
      const question=await value('#message');
      assert.match(question,/close the ticket/);
      if (visitor) await press('Escape');
      else {
        await page.reload();
        await page.evaluate(()=>View.ready);
        await page.clock.runFor(50);
        assert.match(await value('#contents'),/Continue/);
        await press('Enter');
        assert.equal(await value('#location'),'Player Support');
      }
      await walk('d',350);
      await walk('a',350);
      await press('e');
      assert.equal(await value('#message'),question);
    }
    if (to===390) {
      assert.match(await value('#caption'),visitor?/Support Lead \/ K4/i:/Support desk \/ K4/i);
      assert.match(await value('#message'),/SUP-208.*SUP-211/s);
    }
    for (const key of answers) await press(key);
    if (offset && speaker!=='Sam') await walk(offset<0?'s':'w',Math.abs(offset));
  }
  async function changeFloor(floor) {
    await visit(498,0,'Elevator','');
    await lift(floor);
  }
  await lift(4);
  await page.setViewportSize({width:800,height:450});
  await press('h');
  assert.match(await value('#contents'),/Process and integration/i);
  await press('Escape');
  await page.setViewportSize({width:1280,height:720});
  await visit(146,-260,'June',visitor?'111':'11');
  const goal=await value('#goal');
  await page.locator('#learn').click();
  assert.match(await value('#contents'),/Ken’s first report/);
  await press('h');
  assert.equal(await value('#goal'),goal);
  await visit(390,310,visitor?'June':name,visitor?'11':'12');
  await visit(146,-260,'June','1');
  await changeFloor(3);
  await visit(292,-260,'Owen','1');
  await changeFloor(4);
  await visit(316,-260,'Dev','1');
  await visit(65,-260,'Ken','1');
  await visit(316,-260,'Dev','1');
  await changeFloor(3);
  await visit(292,-260,'Owen','1');
  await changeFloor(7);
  await visit(283,-600,'Sam',visitor?'2':'1');
  const ending=visitor?'Stuck at the depot':'A useful checklist';
  assert.equal(await value('#heading'),ending);
  await press('Enter');
  const notes=await value('#contents');
  for (const row of ['K4-01','K4-02','SUP-208','SUP-211','To K3','To K5','To K6','RC-42','RC-43']) assert(notes.includes(row),row);
  assert.equal((notes.match(/Log \d+/g)||[]).length,visitor?2:4);
  assert.match(notes,visitor?/Merged into SUP-208/:/Closed after retest/);
  await press('Escape');
  await press('e');
  await press('s');
  await press('Enter');
  assert.equal(await value('#heading'),'Your first day');
  await page.locator('#first-name').fill('Replay');
  await press('Enter');
  await press('Tab');
  assert.match(await value('#contents'),/No records yet/);
  assert.doesNotMatch(await value('#contents'),/SUP-208|K4-01/);
  console.log('K4 browser route passed through '+ending+' and replay.');
};
