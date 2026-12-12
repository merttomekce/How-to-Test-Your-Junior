// This department simulates runs on a fixed set of builds and checkpoint files.
(() => {
  const registry=typeof module==='undefined'?Missions:require('./missions.js');
  const engineer='Junior Build & Release Engineer';
  // Visitors can bring a department record to Noor or watch Owen prepare the rig.
  const visitorWork={
    'Junior Game Designer':['Check the mission script.','The script restores cargo and a depot marker before delivery.'],
    'Junior Producer':['Reserve the dock backup before the slot closes.','The dock save is reserved for the release test.'],
    'Junior Player Support Specialist':['Read the tester’s original message.','The tester saved at the docks two minutes after pickup.'],
    'Junior Game Programmer':['Trace the depot event in the log.','The delivery trigger runs separately from the map update.'],
    'Junior Technical Artist':['Compare the map screenshots.','The depot icon disappeared after loading. The package stayed visible.'],
    'Junior QA Tester':['Check which build the last report covers.','The last pass covers DEV-41. The current manifest lists RC-42.']
  };
  const assignments={
    [engineer]:['Set up Rig 3 and reproduce the report.', 'I’ll check the manifest and set up the rig.'],
    'Junior Game Designer':['Tell me what should survive the reload.', 'Show me the manifest. I’ll define the expected state.'],
    'Junior Producer':['Choose how to spend our last test window.', 'Show me the manifest. I’ll budget the test slot.'],
    'Junior Player Support Specialist':['Match the tester’s steps to a save.', 'Let’s compare the report with the build manifest.'],
    'Junior Game Programmer':['Find out if the delivery trigger still fires.', 'Check the manifest. I’ll trace mission progress.'],
    'Junior Technical Artist':['Check the marker separately from the cargo.', 'Show me the build. I’ll compare the map states.'],
    'Junior QA Tester':['Check which claim the run actually supports.', 'Show me the manifest. I’ll check our coverage.']
  };
  const station={id:'rig',label:'Rig 3 · Test bench',x:120,y:253,range:25};
  const rc='RC-42', patch='RC-43', old='DEV-41';
  const standard='Dock 17', garage='Garage 18';
  const environment='Rig 3 / PC / clean profile';
  const expected='Package retained, marker visible, delivery advances the mission.';
  const option=(label,to,set,log)=>({label,to,set,log});
  const meeting=(text,options)=>({floor:7,at:7,speaker:7,goal:'Speak to Sam',text,options});
  const archive=(text,options)=>({at:12,speaker:12,goal:'Find Noor by the elevator',text,options});
  const lead=(text,options)=>({at:3,speaker:3,goal:'Talk to Owen',text,options});
  const rig=(text,options,local)=>({at:'rig',speaker:local?9:3,goal:'Use Rig 3 at the lower left',text,options});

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
      expected:passenger?'Passenger retained, marker visible, fare paid.':expected,
      actual:passenger?'Passenger present. Hotel marked. Fare paid.':
        failed?'Package present. Marker missing. '+(stuck?'The depot rejects the delivery.':'Driving to the depot still advances the mission.'):
        'Package present. Depot marked. Delivery advances the mission.',
      verdict:failed?'Fail':'Pass'
    };
    return {runs:[...(data.runs||[]),result]};
  }
  function blocked(reason) {
    return option('Log the blocker and tell Sam.','decision',{blocked:reason},'Blocked · '+reason);
  }
  function scope(data) {
    const last=data.runs?.at(-1);
    if (data.blocked) return data.blocked+' The RC reload is still open.';
    if (data.unverified) return 'Engineering changed the build. We have no run on RC-43.';
    if (!last) return 'Nobody has run the test.';
    if (last.build===old) return 'Yesterday’s build passed. RC-42 is still untested.';
    if (last.kind==='drive') return 'The drive passed without loading. Checkpoint recovery is still untested.';
    if (last.build===patch) return last.kind==='passenger'
      ?'Delivery and passenger reloads passed on RC-43. Other missions remain unsampled.'
      :'The delivery reload passed on RC-43. Passenger pickup is still untested.';
    return last.save===garage?'After a garage reload, even driving to the depot fails.':'The map loses the marker. Delivery still works if you know the address.';
  }
  const outcomes={
    handoff:['A clean handoff','Owen takes the next slot. We lose the morning launch, but the test has an owner. You keep your badge and shadow him tomorrow.'],
    absent:['An empty chair','Nobody owned the check at sign-off. We lost the launch slot. You’re back on supervised shifts until you can manage a handoff.'],
    fired:['Badge revoked','Your sign-off contradicts the rig log. We pulled the release and lost the launch slot. Your employment at Popstar Games ends today.'],
    delay:['A day well spent','We held the release for a day. Engineering has your exact reproduction steps. You’ll lead the retest before we make a new decision.'],
    pending:['Another test window','I booked Rig 3 for tomorrow and put Owen in charge. We lose the launch bonus, but your report keeps an unanswered question visible.'],
    loss:['A costly shortcut','We shipped with the gap on record. Players got lost and Support had to publish a workaround. Refunds ate the launch bonus. You’re helping with the patch.'],
    collapse:['Studio closed','We accepted a known progression blocker. Refunds exhausted our cash and the publisher withdrew. Popstar Games closed its doors.'],
    pilot:['A limited release','We opened a small pilot. The first deliveries went through. You’ll check passenger saves before we expand, at the cost of a week of sales.'],
    profit:['Record launch','Both checks passed and the other launch gates were clear. The game earned $4 million in its first week. You and Noor share the launch bonus.'],
    promotion:['A new lead','Your records kept the original failure and both retests together. We launched a day later. You’re promoted to lead our checkpoint checks across the studio.']
  };
  const finish=(label,result)=>option(label,'end',{result});
  const forge=finish('Sign off every checkpoint as tested.','fired');
  function scene(id,data) {
    const local=data.badge===engineer;
    const [brief,accept]=assignments[data.badge];
    const last=data.runs?.at(-1);
    const operate=(direct,request)=>local?direct:request;
    switch (id) {
      case 'offer': return lead('Welcome to Build & Release! Sam needs a launch call. A tester loaded a save after picking up a package and lost the map marker. You’re our '+data.badge+'. '+brief,[
        option(accept,local?'manifest':'request',{accepted:true}),
        option('I’ll start with Noor. Which save did the tester use?','archive',{accepted:true}),
        option('I can’t take this on. I’ll speak to Sam.','decline',{accepted:false})
      ]);
      case 'request': {
        const [action,finding]=visitorWork[data.badge];
        return lead('I’ll operate Rig 3. The manifest lists RC-42 but the local save is missing. What can you check while I prepare?',[
          option(action+' Take the finding to Noor.','archive',{finding}),
          option('Stay with Owen and review the build options.','manifest')
        ]);
      }
      case 'decline': return meeting('Thanks for telling me. Our release check is still unassigned. Who should take it?',[
        finish('Give Owen my slot and the original report.','handoff'),
        option('On second thought, I’ll take the job.','manifest',{accepted:true}),
        finish('Leave it off the schedule. I’m going home.','absent')
      ]);
      case 'manifest': return lead('The manifest calls for RC-42 on Rig 3, a clean PC profile. Yesterday’s DEV-41 has a save. The RC folder is empty. We need a save after pickup and before delivery.',[
        option('Ask Noor to recover a matching RC-42 save.','archive'),
        option(operate('Load DEV-41 for comparison.','Ask Owen for a DEV-41 comparison.'),'design',{build:old,save:'Dock 11'}),
        blocked('Rig 3 has no compatible RC-42 save.')
      ]);
      case 'archive': return archive((data.finding?data.finding+' ':'I’m Noor. ')+'Help me tag these RC-42 backups for Rig 3. Pickup was at 09:10, delivery at 09:20. The tester saved at the docks. Which file should I restore?',[
        option('09:12 · Dock 17, package in the car.','design',{build:rc,save:standard}),
        option('09:16 · Garage 18, same cargo on a detour.','design',{build:rc,save:garage}),
        option('09:21 · Depot 19, receipt issued.','receipt')
      ]);
      case 'receipt': return archive('The receipt means the mission is already over. This file won’t exercise the missing marker. I can still pull the dock backup from cold storage.',[
        option('Recover Dock 17 and label it for Rig 3.','design',{build:rc,save:standard}),
        blocked('The restored save starts after delivery.')
      ]);
      case 'design': return rig(data.build+' · '+data.save+' · '+environment+'. The package should stay in the car, the depot marker should appear and delivery should advance the mission. What will we run?',[
        option(operate('Reload after pickup, then try the delivery.','Ask Owen to reload and deliver.'),'report',run(data,'reload')),
        option(operate('Drive straight through without loading.','Ask Owen for an uninterrupted drive.'),'report',run(data,'drive')),
        option('Compare a straight drive with a reload.','report',run({...data,...run(data,'drive')},'reload'))
      ],local);
      case 'report': {
        const summary=last.build+' · '+last.verdict+'. '+last.actual;
        if (last.build===old) return rig(summary+' This is a comparison build. What goes into the release file?',[
          option('Keep the comparison. Ask Noor for RC-42.','archive'),
          option('Send only the DEV-41 result to Sam.','decision')
        ],local);
        if (last.kind==='drive') return rig(summary+' We never loaded a save.',[
          option('Keep the baseline and run the reload too.','report',run(data,'reload')),
          option('Report only the uninterrupted drive.','decision')
        ],local);
        return rig(summary+' The rig log is in your notebook.',[
          option('Take the failure to Owen for a fix.','fix'),
          option('Escalate the current result to Sam.','decision')
        ],local);
      }
      case 'fix': return lead('I sent the steps to Engineering. They rebuilt checkpoint recovery as RC-43. Rig 3 has a compatible copy of '+data.save+'. The RC-42 failure stays on file.',[
        option(operate('Repeat the delivery on RC-43.','Ask Owen to repeat the delivery on RC-43.'),'retest',{build:patch}),
        option('Send the change note to Sam without a retest.','decision',{build:patch,unverified:true})
      ]);
      case 'retest': return rig('RC-43 · '+data.save+'. Repeat the pickup, reload and delivery with the original expectations. We have one extra slot. How should we use it?',[
        option('Test delivery, then reload a passenger pickup and check the fare.','verified',run({...data,...run(data,'reload')},'passenger')),
        option('Test delivery only and save the extra slot.','verified',run(data,'reload'))
      ],local);
      case 'verified': return rig('RC-43 · '+(last.kind==='passenger'?'Both runs passed. The passenger stayed in the car, the hotel was marked and the fare was paid.':'Delivery passed. Package retained, depot marked, mission advanced.')+' The earlier failure remains in your notebook.',[
        option('Send Sam the results and their limits.','decision'),
        option('Attach a claim that every mission passed.','audit')
      ],local);
      case 'audit': return meeting('Your attachment says “every mission”. The rig log covers fewer missions. Is that what you meant to sign?',[
        option('Withdraw the claim. Review the actual runs.','decision'),forge
      ]);
      case 'decision': {
        const tested=last?.build===patch && !data.unverified;
        const broad=tested && last.kind==='passenger';
        const failed=last?.verdict==='Fail' && !data.unverified;
        const choices=broad?[
          finish('Launch now and monitor the remaining missions.','profit'),
          finish('Use one day to teach the team this check before launch.','promotion'),
          forge
        ]:[
          finish(tested?'Start a small pilot and check the remaining saves.':failed?'Hold for a fix and retest.':'Book a targeted RC reload before we decide.',tested?'pilot':failed?'delay':'pending'),
          finish('Disclose the remaining risk and recommend shipping.',failed && last.save===garage?'collapse':'loss'),
          forge
        ];
        return meeting(scope(data)+' What should we do about launch?',choices);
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
      ['Field notes','2.4 · Which steps tested recovery?  2.5 · Which build and save supported the verdict?']
    ];
  }
  registry.register({floor:3,title:'K3',invite:'Visit Build & Release on floor 3 with any badge. Your choices will shape the launch.',start:'offer',stations:[station],scene,records});
})();
