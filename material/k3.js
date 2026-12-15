// This department simulates runs on a fixed set of builds and checkpoint files.
(() => {
  const registry=typeof module==='undefined'?Missions:require('./missions.js');
  const engineer='Junior Build & Release Engineer';
  // Visitors can bring a department record to Noor or watch Owen prepare the rig.
  const visitorWork={
    'Junior Game Designer':['Check the mission script.','The package and the map pin should both come back.'],
    'Junior Producer':['Save time for the file from the port.','We have time to test the port save.'],
    'Junior Player Support Specialist':['Read the tester’s original message.','The tester saved at the docks two minutes after pickup.'],
    'Junior Game Programmer':['Check the delivery code.','The map and the delivery use different code.'],
    'Junior Technical Artist':['Compare the map screenshots.','The depot icon disappeared after loading. The package stayed visible.'],
    'Junior QA Tester':['Check which build the last report covers.','DEV-41 passed. We need to test RC-42 now.']
  };
  const assignments={
    [engineer]:['Rig 3 is our test PC. Can you repeat the player’s steps?', 'I’ll check the version and set up the PC.'],
    'Junior Game Designer':['What should we see after we load the save?', 'I’ll list what we should see.'],
    'Junior Producer':['Which test should we do first?', 'I’ll plan our test time.'],
    'Junior Player Support Specialist':['Match the tester’s steps to a save.', 'Let’s check the version in the report.'],
    'Junior Game Programmer':['Can the player still finish the job?', 'I’ll check the delivery code.'],
    'Junior Technical Artist':['Check the map pin and the package.', 'I’ll compare the two maps.'],
    'Junior QA Tester':['What does this test tell us?', 'I’ll see what we tested.']
  };
  const station={id:'rig',label:'Rig 3 · Test bench',x:120,y:253,range:25};
  const rc='RC-42', patch='RC-43', old='DEV-41';
  const standard='Dock 17', garage='Garage 18';
  const environment='Rig 3 / PC / clean profile';
  const expected='The package stays in the car. The map pin is there. The job moves on.';
  const option=(label,to,set,log)=>({label,to,set,log});
  const meeting=(text,options)=>({floor:7,at:7,speaker:7,goal:'Speak to Sam',text,options});
  const archive=(text,options)=>({at:12,speaker:12,goal:'Find Noor by the elevator',text,options});
  const lead=(text,options)=>({at:3,speaker:3,goal:'Talk to Owen',text,options});
  const rig=(text,options,local)=>({at:'rig',speaker:local?9:3,goal:'Use Rig 3, the test PC at lower left',text,options});

  function run(data,kind) {
    const {build,save}=data;
    const passenger=kind==='passenger', baseline=kind==='drive';
    const failed=build===rc && !baseline;
    const stuck=failed && save===garage;
    const result={
      build,environment,kind,
      save:passenger?'Taxi 04':baseline?'Fresh start':save,
      steps:passenger?'Pick up passenger, reload, drive to the hotel.':
        baseline?'Pick up package and deliver without loading.':'Pick up package, reload, drive to the depot and deliver.',
      expected:passenger?'The passenger stays in the car. We see the pin and get paid.':expected,
      actual:passenger?'Passenger present. Hotel marked. Fare paid.':
        failed?'Package present. Marker missing. '+(stuck?'The depot rejects the delivery.':'We drive to the depot and finish the job.'):
        'The package and pin are there. The job is done.',
      verdict:failed?'Fail':'Pass'
    };
    return {runs:[...(data.runs||[]),result]};
  }
  function blocked(reason) {
    return option('I’ll tell Sam why we can’t test.','decision',{blocked:reason},'Blocked · '+reason);
  }
  function scope(data) {
    const last=data.runs?.at(-1);
    if (data.blocked) return data.blocked+' We still need to test the save.';
    if (data.unverified) return 'We have a new version. We did not test RC-43.';
    if (!last) return 'Nobody has run the test.';
    if (last.build===old) return 'Yesterday’s build passed. RC-42 is still untested.';
    if (last.kind==='drive') return 'The drive went well. We did not load a save.';
    if (last.build===patch) return last.kind==='passenger'
      ?'Both saves worked on RC-43. We did not test other jobs.'
      :'The package save worked on RC-43. We did not test the taxi job.';
    return last.save===garage?'After a garage reload, even driving to the depot fails.':'The map loses the marker. Delivery still works if you know the address.';
  }
  const outcomes={
    handoff:['A clean handoff','Owen will do the test. We need more time. You can watch him work tomorrow.'],
    absent:['An empty chair','No one did the test. We lost a day. For now, you must work with a team leader.'],
    fired:['Job lost','You said you tested every save. The records show you did not. We stopped the launch. You lost your job.'],
    delay:['A day well spent','We waited a day. The team used your steps to find the bug. You will test the fix.'],
    pending:['Another test window','Owen will test tomorrow. We lose our bonus, but we know what we still need to check.'],
    loss:['A costly shortcut','We sold the game too soon. Players got lost and wanted their money back. We lost our bonus. You will help fix the bug.'],
    collapse:['Studio closed','We knew players could not finish the job. We sold the game anyway. Too many people asked for their money back. We ran out of money and closed the studio.'],
    pilot:['A limited release','A small group tried the game. They finished the job. You will check taxi saves next. We lost a week of sales.'],
    profit:['Record launch','The tests passed. We made $4 million in one week. You and Noor get a bonus.'],
    promotion:['A repeatable test','Your notes show the bug and both new tests. We sold the game a day later. Owen will use your notes to demonstrate the test. You’ll walk through it together.']
  };
  const finish=(label,result)=>option(label,'end',{result});
  const forge=finish('I’ll say we tested every save.','fired');
  function scene(id,data) {
    const local=data.badge===engineer;
    const [brief,accept]=assignments[data.badge];
    const last=data.runs?.at(-1);
    const operate=(direct,request)=>local?direct:request;
    switch (id) {
      case 'offer': return lead('Welcome to Build & Release'+(data.name?', '+data.name:'')+'! Sam wants to know if the game is ready. A player took a package and loaded a save. The map pin was gone! You’re our '+data.badge+'. '+brief,[
        option(accept,local?'manifest':'request',{accepted:true}),
        option('I’ll start with Noor. Which save did the tester use?','archive',{accepted:true}),
        option('I can’t take this on. I’ll speak to Sam.','decline',{accepted:false})
      ]);
      case 'request': {
        const [action,finding]=visitorWork[data.badge];
        return lead('I’ll use our test PC, Rig 3. RC-42 is the version planned for release. We can’t find the save. What can you check while I prepare?',[
          option('I’ll '+action[0].toLowerCase()+action.slice(1)+' I’ll bring the details to Noor.','archive',{finding}),
          option('I’ll stay here. Can we review the build options?','manifest')
        ]);
      }
      case 'decline': return meeting('Thanks for telling me. Who can do the test?',[
        finish('Please give Owen my time and the report.','handoff'),
        option('On second thought, I’ll take the job.','manifest',{accepted:true}),
        finish('Leave it off the schedule. I’m going home.','absent')
      ]);
      case 'manifest': return lead('First match the game version and save. RC-42 is our release candidate. Our test PC (Rig 3) only has a save for DEV-41, an older version. Which file could reproduce the lost pin after pickup?',[
        option('Thanks, Owen. I’ll ask Noor for an RC-42 save.','archive'),
        option(operate('I’ll load DEV-41 for comparison.','Could you run a DEV-41 comparison?'),'design',{build:old,save:'Dock 11'}),
        blocked('Rig 3 has no save for RC-42.')
      ]);
      case 'archive': return archive((data.finding?data.finding+' ':'I’m Noor. ')+'RC-42 is the version we plan to release. Help me pick a save for it. The player got the box at 09:10 and gave it to the customer at 09:20. They saved at the docks. Which file do we need?',[
        option('Dock 17 at 09:12, please. The package is in the car.','design',{build:rc,save:standard}),
        option('Let’s try Garage 18 at 09:16. Same cargo, different route.','design',{build:rc,save:garage}),
        option('Could we use Depot 19 at 09:21, after the receipt?','receipt')
      ]);
      case 'receipt': return archive('The player already gave the box to the customer. This save is too late. I can get the earlier save from the docks.',[
        option('Recover Dock 17 and label it for Rig 3.','design',{build:rc,save:standard}),
        blocked('The restored save starts after delivery.')
      ]);
      case 'design': return rig(data.build+' · '+data.save+' · '+environment+'. After loading, expect the box in the car, a visible map pin and a successful delivery. Which steps would check that?',[
        option(operate('Reload after pickup, then try the delivery.','Could you reload after pickup and try the delivery?'),'report',run(data,'reload')),
        option(operate('Drive straight through without loading.','Can we drive without loading a save?'),'report',run(data,'drive')),
        option('Compare a straight drive with a reload.','report',run({...data,...run(data,'drive')},'reload'))
      ],local);
      case 'report': {
        const summary=last.build+' · '+last.verdict+'. '+last.actual;
        if (last.build===old) return rig(summary+' This is a comparison build. What goes into the release file?',[
          option('Keep the comparison. Ask Noor for RC-42.','archive'),
          option('Send only the DEV-41 result to Sam.','decision')
        ],local);
        if (last.kind==='drive') return rig(summary+' We never loaded a save.',[
          option('Keep this result. Now load the save.','report',run(data,'reload')),
          option('Report only the drive.','decision')
        ],local);
        return rig(summary+' The rig log is in your notebook.',[
          option(operate('Take the failure to Owen for a fix.','Can you ask Engineering for a fix? I’ll meet you at your desk.'),'fix'),
          option('I’ll take this result straight to Sam.','decision')
        ],local);
      }
      case 'fix': return lead('RC-43 is the new version with a proposed fix. How would you check it? Rig 3 has a new copy of '+data.save+'. We kept the old test result.',[
        option(operate('Thanks! I’ll repeat the delivery on RC-43.','Could you repeat the delivery on RC-43?'),'retest',{build:patch}),
        option('I’ll send the change note to Sam without a retest.','decision',{build:patch,unverified:true})
      ]);
      case 'retest': return rig('RC-43 · '+data.save+'. Try the same steps again. We have time for one more test. What should we do?',[
        option('Test the package. Then load a taxi save and check the payment.','verified',run({...data,...run(data,'reload')},'passenger')),
        option('Test delivery only and save the extra slot.','verified',run(data,'reload'))
      ],local);
      case 'verified': return rig('RC-43 · '+(last.kind==='passenger'?'Both runs passed. The passenger stayed in the car, the hotel was marked and the fare was paid.':'The package and map pin came back. The player finished the job.')+' The earlier failure remains in your notebook.',[
        option('Send Sam the results and their limits.','decision'),
        option('Attach a claim that every mission passed.','audit')
      ],local);
      case 'audit': return meeting('Your report says “every job”. We only tested a few. Do you want to change it?',[
        option('Yes. Let’s check our results.','decision'),forge
      ]);
      case 'decision': {
        const tested=last?.build===patch && !data.unverified;
        const broad=tested && last.kind==='passenger';
        const failed=last?.verdict==='Fail' && !data.unverified;
        const choices=broad?[
          finish('Sell the game now. Check the other jobs later.','profit'),
          finish('Use one day to teach the team this check before launch.','promotion'),
          forge
        ]:[
          finish(tested?'Let a small group play first. Check more saves.':failed?'Hold for a fix and retest.':'Let’s test the save on the new version first.',tested?'pilot':failed?'delay':'pending'),
          finish('I know there’s a risk. I think we should ship.',failed && last.save===garage?'collapse':'loss'),
          forge
        ];
        return meeting(scope(data)+' I’ll make the release decision. What would you recommend based on these runs?',choices);
      }
      case 'end': {
        const [ending,consequence]=outcomes[data.result];
        return {floor:7,at:7,speaker:7,goal:'Review the outcome with Sam',ending,text:scope(data)+'\n'+consequence};
      }
      default: throw Error('Unknown K3 scene '+id);
    }
  }

  function records(data) {
    const runs=data.runs||[];
    return [
      ...(data.finding?[['Team note',data.finding]]:[]),
      ['K3-01',data.blocked?'Blocked · '+data.blocked:data.build?environment+' · '+data.build+' · '+data.save:data.accepted===false?'Declined':'Pending · prepare Rig 3'],
      ['K3-02',runs.length?'Completed · '+runs.map(r=>r.kind).join(' / '):'Pending · design a check'],
      ['K3-03',scope(data)],
      ...runs.map((r,i)=>['Run '+(i+1),r.build+' · '+r.environment+' · '+r.save+'\n'+r.steps+'\nExpected · '+r.expected+'\nObserved · '+r.actual+'\nVerdict · '+r.verdict]),
      ['Field notes','2.4 · Did we load a save?  2.5 · Which version and save did we use?']
    ];
  }
  function hint(node,key='E') {
    if (node.at===12) return 'She keeps the saves to the left of the lift. Check the time between pickup and delivery.';
    if (node.at===3) return 'Look for the blue cap by the big screen in the middle.';
    if (node.at==='rig') return 'Find the two monitors by the bottom wall. Stand between the chairs and press '+key+' near the gold marker.';
    return 'Sam sits at the desk in the middle. Bring your notebook, even if you couldn’t finish a test.';
  }
  registry.register({floor:3,title:'K3',start:'offer',stations:[station],scene,records,hint});
})();
