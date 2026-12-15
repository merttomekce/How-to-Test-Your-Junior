const assert=require('node:assert/strict');

module.exports=async function explore({page,press,value}) {
  const pick=text=>page.locator('#contents button').filter({hasText:text}).click({timeout:2500});
  const wait=ms=>page.clock.runFor(ms);
  // Seed only this isolated test browser. Start with a pre-exploration save.
  await page.addInitScript(()=>{
    const next=sessionStorage.getItem('test-spawn');
    if (next) {
      localStorage.setItem('popstar.day.v1',next);
      sessionStorage.removeItem('test-spawn');
    }
  });
  async function enter(floor,x,y) {
    if (floor!=null) await page.evaluate(({floor,x,y})=>{
      const previous=JSON.parse(localStorage.getItem('popstar.day.v1'))||{};
      sessionStorage.setItem('test-spawn',JSON.stringify({...previous,name:'Ada',id:16,badge:3,
        floor,x,y,seat:-1,visited:[0,floor],met:[0,4],day:{cards:[4]}}));
    },{floor,x,y});
    await page.reload();
    await page.evaluate(()=>View.ready);
    await wait(100);
    await pick('Continue');
    await wait(100);
  }
  await page.setViewportSize({width:800,height:450});
  await enter(4,194,163);
  await press('p');
  await pick('Messages');
  await pick('Reply to Tess');
  assert.match(await value('#contents'),/reception counter/);
  await press('Escape');
  await pick('Contacts');
  assert.match(await value('#contents'),/June/);
  await press('Escape');
  await pick('Gallery');
  await page.locator('.gallery-card').filter({hasText:'Player Support'}).click({timeout:2500});
  assert.equal(await value('#heading'),'Recording booth');
  await press('Escape');
  await press('Escape');
  await pick('Floor map');
  await pick('Pin mini map');
  await wait(100);
  assert(await page.locator('#mini').isVisible());
  assert.equal(await value('#mini span'),'Player Support');
  await press('n');
  assert(await page.locator('#mini').isHidden());
  await press('e');
  await pick('Use computer');
  await pick('Notepad');
  await page.keyboard.type('Meet me at the coffee bar!');
  await pick('Save note');
  await pick('Shut down');
  await enter(2,320,273);
  await press('e');
  assert.match(await value('#message'),/Meet me at the coffee bar!/);
  await pick('Print a copy');
  await wait(100);
  await press('b');
  await pick('Keepsakes');
  assert.match(await value('#contents'),/Printout.*Meet me/s);
  await press('Escape');
  await enter(4,260,160);
  assert.match(await value('#prompt'),/Pick up/);
  await press('e');
  await press('Escape');
  await enter();
  await press('p');
  await pick('Collection');
  assert.match(await value('#contents'),/Headset figurine/);
  await press('Escape');
  await pick('Awards');
  assert.match(await value('#contents'),/★\s*First draft/);
  await press('Escape');
  await press('Escape');
  await enter(4,319,273);
  await press('e');
  await pick('Drink water');
  await press('e');
  assert.match(await value('#message'),/used today/);
  await press('Escape');
  await enter(3,445,237);
  await press('e');
  assert.deepEqual(await page.evaluate(()=>Session.load().explore.lights),[3]);
  await enter(3,482,227);
  await press('e');
  assert.equal(await value('#heading'),'Coffee bar');
  await press('Escape');
  await enter(7,260,273);
  await press('e');
  await pick('City model');
  assert(await page.locator('#detail').isVisible());
  await press('Escape');
  await press('Escape');
  await enter(5,288,273);
  await press('e');
  await pick('Player Support');
  await wait(850);
  assert.equal(await page.evaluate(()=>Session.load().explore.track),4);
  await enter(1,47,230);
  await press('e');
  await pick('Start run');
  await press('Space');
  await wait(1800);
  assert.match(await value('#message'),/Wave 1\/12/);
  await press('Space');
  let lane=1;
  for (let wave=1;wave<=12;wave++) {
    await wait(60);
    const goal=await page.locator('#detail').evaluate(canvas=>{
      const ctx=canvas.getContext('2d');
      return [40,120,200].findIndex(x=>{
        const pixels=ctx.getImageData(x,0,1,80).data;
        for(let i=0;i<pixels.length;i+=4) if(pixels[i]===255 && pixels[i+1]>190) return true;
        return false;
      });
    });
    assert(goal>=0);
    while (lane!==goal) {
      await press(goal>lane?'ArrowRight':'ArrowLeft');
      lane+=Math.sign(goal-lane);
    }
    await wait(Math.round(1570-wave*55)-60);
  }
  await wait(50);
  assert.match(await value('#message'),/12 \/ 12/);
  await pick('Play again');
  await press('Escape');
  await enter(5,53,236);
  await press('e');
  assert.match(await value('#message'),/Best today · 12/);
  console.log('Phone, map, old saves, desktop, devices, collection, awards and both arcade cabinets passed.');
};
