const assert = require('node:assert/strict');

module.exports = async function playK6({page,walk,value,press}) {
  page.setDefaultTimeout(4000);
  const find = selector=>page.locator(selector);
  await find('#contents button').nth(6).click();
  await page.clock.runFor(50);
  await walk('a',4050);
  await walk('w',260);
  await press('e');
  assert.equal(await value('#heading'),'Zoe');
  await press('1');
  await press('1');
  await walk('s',260);
  await walk('d',3150);
  await walk('w',340);
  await press('e');
  await find('.reason').pressSequentially('Evidence for my file');
  await press('Escape');
  await press('e');
  assert.equal(await find('.reason').inputValue(),'Evidence for my file');
  await find('.request').click();
  for (let i=0;i<8;i++) {
    await find('.files nav button').nth(i).click();
    await find('.document fieldset button').nth([2,5,7].includes(i)?0:2).click();
    await find('.reason').fill('Observation '+(i+1));
  }
  await find('.review').click();
  await find('.finding').fill('Two missions sampled');
  await find('.desk-foot .advance:visible').click();
  const next = ()=>find('.assessment .advance').click();
  for (const id of [6,3,1,7]) {
    await find('[name=evidence]').selectOption('E6-'+id);
    await find('.assessment fieldset label').last().click();
    await find('[name=reason]').fill('Request a broader sample');
    await next();
  }
  await find('[name=level]').selectOption('NR');
  await find('[name=limit]').fill('Four areas outside scope');
  await next();
  await find('[name=template]').selectOption('logs');
  await find('[name=target]').fill('95');
  await find('[name=empty]').selectOption({index:2});
  await next();
  await next();
  assert.equal(await value('#goal'),'Take the elevator to floor 7');
  await page.reload();
  await page.evaluate(()=>View.ready);
  await page.clock.runFor(100);
  await find('#contents button').filter({hasText:'Continue'}).click();
  await press('Tab');
  const notebook = await value('#contents');
  for (const text of ['Two missions sampled','Observation 8','95%','100/100']) assert(notebook.includes(text),text);
  await press('Tab');
  await walk('s',340);
  await walk('d',900);
  await press('e');
  await find('#contents button').nth(7).click();
  await walk('a',2530);
  await walk('w',600);
  await press('e');
  assert.equal(await value('#heading'),'Evidence review filed');
  console.log('K6 worksheet, Esc, saved report, Continue, notebook and Sam passed.');
};
