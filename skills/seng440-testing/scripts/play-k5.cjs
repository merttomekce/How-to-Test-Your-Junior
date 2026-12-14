const assert=require('node:assert/strict');

module.exports=async function playK5({page,walk,value,press}) {
  async function ride(floor) {
    assert.equal(await value('#heading'),'Elevator');
    await page.locator('#contents button').nth(floor).click({timeout:2000});
    await page.clock.runFor(64);
  }
  async function pick(pattern) {
    const options=page.locator('#contents button');
    const labels=await options.allTextContents();
    const i=labels.findIndex(label=>pattern.test(label));
    assert(i>=0,pattern+' missing from '+labels+' near '+await value('#prompt'));
    await options.nth(i).click({timeout:2000});
    await page.clock.runFor(64);
  }
  await ride(5);
  await walk('a',1776);
  await walk('w',256);
  await press('e');
  assert.equal(await value('#heading'),'Kai');
  await press('1');
  await pick(/open the change|start with the change/i);
  await walk('s',256);
  await walk('a',2640);
  await walk('w',608);
  await press('e');
  await pick(/checkpoint rule/i);
  // Work chairs are temporary. Continue should let us reopen the pending review.
  await page.clock.runFor(900);
  await page.reload();
  await page.evaluate(()=>View.ready);
  await pick(/Continue/);
  assert.match(await value('#prompt'),/Code review/i);
  await press('e');
  await pick(/Log it: delivery|log it with Iris/i);
  await walk('s',608);
  await walk('d',848);
  await walk('w',256);
  await press('e');
  await pick(/When Owen retests/i);
  await walk('s',256);
  await walk('d',1792);
  await walk('w',256);
  await press('e');
  await pick(/Write it first/i);
  await walk('s',256);
  await walk('d',1216);
  await walk('s',480);
  await press('e');
  await pick(/rush hour/i);
  await pick(/drive to the depot/i);
  await pick(/send RC-44/i);
  await walk('w',480);
  await walk('d',560);
  await press('e');
  await ride(3);
  await walk('a',2416);
  await walk('w',256);
  await press('e');
  await pick(/Dock 17 and Garage 18/i);
  await walk('s',256);
  await walk('d',2416);
  await press('e');
  await ride(7);
  await walk('a',2528);
  await walk('w',608);
  await press('e');
  await pick(/Hold one day so Kai/i);
  assert.equal(await value('#heading'),'A trusted reviewer');
  console.log('K5 passed through review, reload, rig, retest and release meeting.');
};
