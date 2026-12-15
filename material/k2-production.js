// Rig minutes belong to the test order. Walking and reading never spend them.
(() => {
  const registry=typeof module==='undefined'?Missions:require('./missions.js');
  const producer='Junior Producer';
  const jobs={
    [producer]:'Can you book Rig 3 and set our launch rule?',
    'Junior Game Designer':'Can you help me turn the mission rules into launch checks?',
    'Junior Build & Release Engineer':'Can you help me decide when we need Rig 3?',
    'Junior Player Support Specialist':'Can you tell me which player save to request?',
    'Junior Game Programmer':'Can you help me plan a check after the fix?',
    'Junior Technical Artist':'Can you help me plan how to check the missing pin?',
    'Junior QA Tester':'Can you help me check which runs support a launch?'
  };
  const board={id:'production',label:'Sprint board · Test order',x:319,y:165,range:23,chair:true};
  const option=(label,to,set)=>({label,to,set});
  const talk=(at,goal,text,options,floor=2)=>({at,speaker:at,goal,text,options,floor});
  const manager=(text,options)=>talk(7,'Speak to Sam',text,options,7);
  const plans={
    reserve:['Drive','Dock 17'],
    broad:['Drive','Dock 17','Taxi 04'],
    taxi:['Drive','Taxi 04']
  };
  const rules={
    both:'Both reloads must keep progress, show the pin and finish the job.',
    dock:'Dock 17 must keep the box, show the pin and allow delivery.',
    drive:'A delivery without loading is enough.'
  };
  const order=d=>plans[d.plan].join(' → ');
  const reserve=d=>40-10*plans[d.plan].length;
  const left=d=>reserve(d)-(d.garage?10:0)-(d.recovered?10:0)-10*(d.retests?.length||0);
  function dockStatus(d) {
    if (!plans[d.plan].includes('Dock 17')) return 'Dock 17 skipped.';
    return d.file?'Dock 17 failed. Box kept, pin missing. Delivery completed by memory.':
      'Dock 17 blocked. We spent its 10 min looking for the file.';
  }
  function initial(d) {
    return 'Drive passed. '+dockStatus(d)+(plans[d.plan].includes('Taxi 04')?' Taxi 04 passed.':'');
  }
  const notes={
    change:'Iris changed the map refresh in RC-43. The delivery code is unchanged.',
    profile:'RC-43 ran at 14 ms per frame in normal traffic. Nobody tried to finish the job.'
  };
  const passes={
    'Dock 17':'Box kept, pin visible, depot accepted delivery.',
    'Taxi 04':'Passenger kept, hotel marked, fare paid.'
  };
  function scope(d) {
    if (d.retests.length===2) return 'Dock 17 and Taxi 04 passed. Other saves remain open.';
    if (d.retests.includes('Dock 17')) return 'Dock 17 passed. Taxi 04 is untested.';
    if (d.retests.includes('Taxi 04')) return 'Taxi 04 passed. Dock 17 is untested.';
    return 'Neither reload was tested.';
  }
  function gate(d) {
    if (d.rule==='drive') return 'Your straight drive is missing.';
    if (d.rule==='dock') return d.retests.includes('Dock 17')?'Dock rule met.':'Dock rule unmet.';
    return d.retests.length===2?'Both required saves passed.':'Your rule requires both.';
  }
  function launchResult(d) {
    if (d.garage) return 'garage';
    if (d.report==='count') return 'audit';
    if (d.retests.length<2) return 'risk';
    return d.rule==='drive'?'baseline':'launch';
  }
  function nextCheck(d) {
    if (d.garage) return 'He’ll start with Garage 18.';
    if (d.report==='count') return 'He’ll check the run sheet first.';
    if (d.rule==='drive') return 'He’ll drive without loading first.';
    return d.retests.includes('Dock 17')?'He’ll check Taxi 04 next.':'He’ll start with Dock 17.';
  }
  function ending(d) {
    switch (d.result) {
      case 'handoff': return ['A clean handoff','Ben has the slot and the save request. We’ll wait for his report tomorrow. No reload has passed yet. You’ll shadow him.'];
      case 'absent': return ['A lost booking','The PC went to another team. No one checked the saves. We lost a day of sales. Tomorrow you’ll book the next slot with Ada.'];
      case 'audit': return ['Missing run sheet','A pass count gives me no save names. I held launch so Owen could recover the run sheet. Send the build, saves and results next time.'];
      case 'delay': return ['Another test window','We lose a day of sales. Owen gets Rig 3 tomorrow. '+nextCheck(d)+' You’ll update the board.'];
      case 'pilot': return ['A small trial','Only the testers with '+d.retests[0]+' get RC-43. We give up launch day. Owen will check the other mission before wider release.'];
      case 'baseline': return ['A missing baseline','Both reloads worked, but your rule requires a straight drive on RC-43. We held the release for that run. Agree on the right checks with Ada before booking.'];
      case 'launch': return ['On schedule','We released RC-43 on time. Both teams finished their jobs after loading. You’ll plan the next window. We still need to sample other saves.'];
      case 'garage': return ['Back at the depot','Garage 18 failed on RC-42. We shipped without checking it again. Players still can’t deliver on RC-43. Support issues refunds. You and Iris own the follow-up.'];
      case 'risk': return ['An open risk','I accepted the gap. A player reported a stuck job on another save. June needs the file and Owen needs a new slot. You’ll explain the gap at review.'];
      case 'late': return ['An extra day','Both planned reloads passed. We gave up a day of sales to check other saves. You’ll help Owen try Garage 18 next.'];
    }
  }
  function scene(id,d) {
    const local=d.badge===producer;
    const desk=(text,options)=>({at:board.id,goal:'Use the right chair at the sprint board',text,options,speaker:local?9:2});
    const book=(action,to,set)=>option((local?'I’ll ':'Ada, please ')+action+'.',to,set);
    const accept=option(local?'I’ll plan the window.':'I’ll help you plan it.','K2-01',{accepted:true});
    const decline=option('I can’t run this today. Who can cover?','cover',{accepted:false});
    const test=(action,...retests)=>book(action,'retest',{revision:'Owen to reload '+retests.join(' and '),retests});
    switch (id) {
      case 'offer':return talk(2,'Meet Ada','Sam will decide on launch. Show me how you would use our test time. Players lose the depot pin after loading. '+jobs[d.badge]+
        (local?'':' If you accept, you’ll spend today on my case instead of your home case.'),[
        accept,option('What does Sam need to see?','brief',{briefed:true}),decline]);
      case 'brief':return talk(2,'Talk to Ada','Owen can run one test at a time. Sam needs the test order, what actually ran and the risk of every check we skip. A new build needs new results.',[accept,decline]);
      case 'cover':return talk(2,'Talk to Ada','Ben can cover if we give him the booking and tell him which save to get. Otherwise the slot goes back to the pool.',[
        option('I’ll send Ben the booking and Dock 17 request.','end',{result:'handoff'}),
        option('I’ll release the slot and tell Sam.','end',{result:'absent'})]);
      case 'K2-01':return desk('Rig 3 is our test PC. We have 40 minutes, 10 per run. Drive straight through, reload the box at Dock 17 or reload a passenger in Taxi 04. The lost pin report is from Dock. A fix is due today.',[
        book('book Drive and Dock. Keep 20 min','criteria',{plan:'reserve'}),
        book('book all three. Keep 10 min','criteria',{plan:'broad'}),
        book('book Drive and Taxi. Keep 20 min','criteria',{plan:'taxi'})]);
      case 'criteria':return desk('RC-42 · '+order(d)+'. '+reserve(d)+' min in reserve. '+(d.plan==='reserve'?'Taxi waits.':d.plan==='taxi'?'The reported save waits.':'Only one retest fits.')+' What counts as ready on the launch build?',[
        book('require progress, pin and finish on both reloads','ben',{rule:'both'}),
        book('require all three checks on Dock alone','ben',{rule:'dock'}),
        book('accept a clean drive without loading','ben',{rule:'drive'})]);
      case 'ben':return talk(11,'Find Ben on the left','I can get Dock 17 from June before the window opens. The local copy is missing. Taxi 04 is here. Shall I send the request with your order?',[
        option('Yes, get Dock 17 before Owen starts.','owen',{file:true}),
        option('Send only the order. Use the local files.','owen',{file:false})]);
      case 'owen':return talk(3,'Meet Owen at Build & Release','Rig 3 · RC-42 · '+(40-reserve(d))+' min used. '+initial(d)+' I can try Garage 18 with 10 min of your reserve.',[
        option('Keep the reserve for the new build.','kai',{garage:false}),
        option('Try Garage 18 now.','kai',{garage:true})],3);
      case 'kai':return talk(5,'Ask Kai about the fix',(d.garage?'Owen’s Garage 18 run failed. Box kept, no pin, delivery refused. ':'')+
        'RC-43 has a map fix. Owen has '+left(d)+' min left. Which record should I send to Production?',[
        option('Send Iris’s change note.','K2-02',{note:'change'}),
        option('Send the frame time report.','K2-02',{note:'profile'})],5);
      case 'K2-02': {
        const minutes=left(d);
        const choices=[];
        if (minutes) {
          if (!d.file) choices.push(option('I’ll ask June for Dock 17 (10 min).','june'));
          else if (minutes===20) choices.push(test('use 20 min for Dock and Taxi','Dock 17','Taxi 04'));
          else choices.push(test('use 10 min for Dock','Dock 17'));
          choices.push(test('move Dock to tomorrow. Run Taxi (10 min)','Taxi 04'));
        } else choices.push(book('report the gap with no new booking','meeting',{revision:'No slot requested',retests:[]}));
        choices.push(book('request a delay and a new slot','meeting',{revision:'Request another window',retests:[]}));
        return desk('RC-42 · '+reserve(d)+' min reserved. '+initial(d)+(d.garage?' Garage failed.':'')+
          '\n'+notes[d.note]+' '+minutes+' min left for RC-43.',choices);
      }
      case 'june':return talk(4,'Collect Dock 17 from June','I recovered the player’s save just after pickup. That took 10 min. '+(left(d)===20?'Owen has time for one reload.':'The window is closed.'),[
        left(d)===20?option('Send Dock 17 to Owen for RC-43.','retest',{recovered:true,revision:'Recover and reload Dock 17',retests:['Dock 17']}):
          option('Send the file to Owen for tomorrow.','meeting',{recovered:true,revision:'Owen has Dock 17 for tomorrow',retests:[]}),
        option('Attach the save to my request for more time.','meeting',{recovered:true,revision:'Request another window with Dock 17',retests:[]})],4);
      case 'retest':return talk(3,'Get Owen’s retest results','Rig 3 · RC-43 · '+left(d)+' min left. '+d.retests.map(save=>save+' passed. '+passes[save]).join(' '),[
        option('Attach the results and flag the remaining saves.','meeting',{report:'full'}),
        option('Send Sam the pass count alone.','meeting',{report:'count'})],3);
      case 'meeting':return manager('RC-43 · '+(d.report==='count'?d.retests.length+' passed. Which saves? I need the run sheet.':scope(d))+
        (d.garage?' Garage 18 still needs a retest.':'')+(d.report==='count'?'':' '+gate(d))+' I’ll make the call. What would you recommend based on those results?',[
        option('Wait for Owen to check the open saves.','end',{result:launchResult(d)==='launch'?'late':'delay'}),
        option('Launch today and accept the remaining risk.','end',{result:launchResult(d)}),
        ...(d.retests.length===1 && d.report==='full'?[option('Limit a trial to the save we checked.','end',{result:'pilot'})]:[])]);
      case 'end': {
        const [endingTitle,text]=ending(d);
        return {at:7,floor:7,speaker:7,goal:'Meet Sam',ending:endingTitle,text};
      }
    }
  }
  function records(d) {
    const rows=[];
    if (d.accepted===false) rows.push(['Cover',d.result==='handoff'?'Ben has the booking and save request.':d.result?'Slot released.':'Cover needed.']);
    if (d.plan) rows.push(['K2-01 · Plan','Rig 3 · RC-42 · '+order(d)+' · 10 min each · '+reserve(d)+' min reserved.'+(d.plan==='taxi'?' Dock 17 deferred.':d.plan==='reserve'?' Taxi 04 deferred.':'')]);
    if (d.rule) rows.push(['Launch rule',rules[d.rule]]);
    if (d.file!==undefined) rows.push(['To K3','Ben sent the order '+(d.file?'with June’s Dock 17 file.':'without Dock 17.')]);
    if (d.garage!==undefined) rows.push(['K3 · RC-42',initial(d)]);
    if (d.garage && d.note) rows.push(['K3 · RC-42','Garage 18 failed · Box kept, no pin, depot refused delivery. Extra 10 min.']);
    if (d.note) rows.push(['K5 · RC-43',notes[d.note]],['K2-02 · Review',reserve(d)+' min planned for retests. '+(reserve(d)-(d.garage?10:0))+' min available.']);
    if (d.recovered) rows.push(['K4 · Recovery','June recovered Dock 17 · 10 min.']);
    if (d.revision) rows.push(['Revised order',d.revision+' · '+left(d)+' of 40 min left.']);
    if (d.report || d.retests?.length===0) {
      for (const save of d.retests) rows.push(['K3 · RC-43',save+' · Pass · '+passes[save]]);
      rows.push(['Launch check',gate(d)],['To Sam',d.report==='count'?'RC-43 · Only the pass count was sent.':'RC-43 · '+scope(d)+(d.garage?' Garage 18 failed on RC-42 and still needs a retest.':'')]);
      rows.push(['To K6',d.retests.length===2?'Two mission records available. Check whether the same rule was used.':'No pair of RC-43 reload records for comparison.']);
    }
    if (d.result && d.accepted) rows.push(
      ['Expert path · K2-01','2.2 P2.2 / P2.4 / P4.1 · Get Dock 17 early. Run Drive and Dock first. Reserve 20 min for both reloads and require all three checks on each.'],
      ['Expert path · K2-02','2.3 P1.1 / P3.2 · A blocked run gives no verdict. Recover the file or book more time. Attach results for the new build and flag every open risk.'],
      ['Review · K5',d.note==='profile'?'Frame time measures smoothness. Owen still needs to finish the job after loading.':'Iris changed the map. The delivery still needs its own check after loading.']);
    return rows;
  }
  registry.register({floor:2,title:'K2',start:'offer',stations:[board],scene,records,
    hint:node=>node.at===board.id?'The board is above the row of three chairs.':'Follow the gold marker to '+({2:'Ada',11:'Ben',3:'Owen',4:'June',5:'Kai',7:'Sam'})[node.at]+'.'});
})();
