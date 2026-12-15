// Engineering & Art reviews the checkpoint fix and measures the map under load.
(() => {
  const registry=typeof module==='undefined'?Missions:require('./missions.js');
  const programmer='Junior Game Programmer', artist='Junior Technical Artist';
  const patch='RC-43', revised='RC-44';
  const dock='Dock 17', garage='Garage 18';
  const budgetText='16.7 ms a frame (60 FPS) and the pin within 1 second of loading';
  const stations=[
    // Both stations sit on a floor 5 chair. The player sits down to work at them.
    {id:'review',label:'Code review desk · Git',x:123,y:147,range:23,chair:true},
    {id:'rig',label:'Profiling rig · Unreal Insights',x:450,y:262,range:23,chair:true}
  ];
  const assignments={
    [programmer]:['Review Iris’s change at the coding desk.','I’ll open the change at the coding desk.'],
    [artist]:['Review the change with us, then run the profiling rig.','I’ll start with the change.'],
    'Junior Game Designer':['Does the change follow our checkpoint rule?','I’ll check it against the rule.'],
    'Junior Producer':['How long will the review and the rig take?','I’ll keep an eye on our time.'],
    'Junior Build & Release Engineer':['Is RC-43 ready for Owen to test?','I’ll see what Owen needs.'],
    'Junior Player Support Specialist':['Does the change fix both tickets?','I’ll compare it with the tickets.'],
    'Junior QA Tester':['How do we usually review changes here?','I’ll look at how we review.']
  };
  // Visitors bring one note from their own department to Kai.
  const visitorWork={
    'Junior Game Designer':['check the checkpoint rule','After a load, the box, the pin and the next step must all come back.'],
    'Junior Producer':['check the rig time','The profiling rig and Rig 3 each have one slot before the meeting.'],
    'Junior Build & Release Engineer':['check what RC-43 changed','RC-43 changes only the map code. The delivery code is the same as RC-42.'],
    'Junior Player Support Specialist':['read the two tickets','Kit lost the pin. Ozan lost the pin, and the depot rejected the box.'],
    'Junior QA Tester':['check old review notes','Last month a change was approved in chat. Nobody wrote the finding down.']
  };
  const note='Iris’s note · RC-43: “The map refreshes after the save loads. The pin comes back.”';
  const rule='Checkpoint rule · Steps kept, objective on the map, the mission moves on. For Garage 18: the box stays in the car, the pin is on the map and the depot takes the box.';

  const option=(label,to,set,log)=>({label,to,set,log});
  const finish=(label,result)=>option(label,'end',{result});
  const lead=(text,options)=>({at:5,speaker:5,goal:'Talk to Kai',text,options});
  const iris=(text,options)=>({at:14,speaker:14,goal:'Find Iris by the coding desk',text,options});
  const owen=(text,options)=>({floor:3,at:3,speaker:3,goal:'Ask Owen on floor 3 for a retest',text,options});
  const meeting=(text,options)=>({floor:7,at:7,speaker:7,goal:'Speak to Sam',text,options});
  const desk=(text,options,local)=>({at:'review',speaker:local?9:5,goal:'Use the coding desk at the upper left',text,options});
  const rig=(text,options,local)=>({at:'rig',speaker:local?9:5,goal:'Use the profiling rig at the lower right',text,options});

  // The fix restores the pin. Only RC-44 also restores the delivery step.
  function measure(data) {
    const loads=data.loads==='both'?['normal','rush']:['normal'];
    const rated=data.budget==='set';
    return {perf:[...(data.perf||[]),...loads.map(load=>{
      const rush=load==='rush';
      return {build:patch,save:garage,
        load:rush?'Harbor at rush hour':'Normal traffic',
        frame:rush?'22 ms (about 45 FPS)':'14 ms (about 71 FPS)',
        pin:rush?'2.4 s':'0.3 s',
        verdict:rated?(rush?'Fail · over budget':'Pass'):'No target set'};
    })]};
  }
  function run(build,save,full) {
    const fixed=build===revised;
    return {build,save,
      steps:full?'Load '+save+', drive to the depot and deliver.':'Load '+save+' and check the map.',
      observed:fixed?(full?'The pin is back. The depot takes the box.':'The pin is back.'):
        'The pin is back. '+(save===garage?'The depot rejects the box.':'The depot takes the box.'),
      verdict:fixed||save!==garage?'Pass':'Fail'};
  }
  const ran=(data,runs)=>({runs:[...(data.runs||[]),...runs]});
  const revising=data=>['revise','late'].includes(data.review);
  const known=data=>data.budget==='set' && data.loads==='both';
  const ideal=data=>data.review==='revise' && data.closeRule==='retest' && known(data) && data.functional===true;

  function performance(data) {
    if (!data.perf?.length) return '';
    if (known(data)) return ' At rush hour the map takes 22 ms a frame and the pin 2.4 s. Our budget is 16.7 ms and 1 s.';
    if (data.budget!=='set') return ' Nobody set a frame-time target before the rig run.';
    return ' We only measured normal traffic.';
  }
  function scope(data) {
    if (data.accepted===false) return 'You turned down the review.';
    let text;
    if (data.retest==='both') text='RC-44 passed Dock 17 and Garage 18 on Rig 3. The pin is back and the depot takes the box.';
    else if (data.retest==='pin') text='RC-44 brought the pin back. Nobody drove to the depot.';
    else if (data.retest==='none') text='Iris says RC-44 works on her PC. Owen did not run it.';
    else if (data.functional) text='RC-43 brings the pin back, but the depot still rejects the box from Garage 18.';
    else if (data.review) text='RC-43 was approved. The frames look smooth, but nobody drove to the depot.';
    else text='Nobody has reviewed the change yet.';
    return text+performance(data);
  }

  const outcomes={
    handoff:['A clean handoff','Kai reviews the change today. You will sit with Iris on the next review.'],
    absent:['An unreviewed change','RC-43 went to players without a review. The garage save still failed, and Iris spent launch week fixing it.'],
    fired:['Job lost','Your report did not match the rig logs. Sam stopped the launch, and you lost your job.'],
    delay:['Held for a real fix','We hold the launch. Iris restores the delivery step, and Owen will retest both saves tomorrow.'],
    stuck:['Stuck at the depot','We shipped because the pin was back. Players who saved in the garage could not finish the job, and many asked for a refund.'],
    lag:['Stutter in the harbor','The fix works, but nobody measured the busy harbor. Players reported stutter and a late pin, and reviews called the game choppy.'],
    pending:['One more measurement','Kai measures rush hour tomorrow. We lose a day, but we will launch with numbers instead of a guess.'],
    risk:['A known risk','We launch. Sam accepts the rush-hour stutter, and Kai owns the fix for the first patch.'],
    polish:['One day for the frames','Kai simplifies the pin icon. Rush hour now runs at 15 ms, and we launch a day later with the fix verified.'],
    promotion:['A trusted reviewer','Your finding, its retest and the rig numbers all line up. Kai invites you to explain the finding at the next supervised review.']
  };
  // Some endings read differently when RC-44 exists or rush hour was measured without a target.
  const built=data=>['pin','none'].includes(data.retest);
  const unrated=data=>data.loads==='both' && data.budget!=='set';
  const variants={
    delay:data=>built(data) && ['Held for a real check','We hold the launch. Owen drives RC-44 to the depot with both saves tomorrow.'],
    stuck:data=>built(data) && ['Shipped on a guess','We shipped RC-44 without driving it to the depot. It happened to work, but Sam had no proof, and the next patch went out the same way.'],
    lag:data=>unrated(data) && ['Stutter in the harbor','The fix works. We measured rush hour, but nobody had set a target, so nobody called 22 ms a problem. Players reported stutter and a late pin, and reviews called the game choppy.'],
    promotion:data=>data.hold && ['A trusted reviewer','Your finding, its retest and the rig numbers all line up. Kai gets rush hour down to 15 ms, and we launch a day later. Kai invites you to explain the finding at the next supervised review.'],
    pending:data=>unrated(data) && ['One more rating','Kai writes the target and rates the rush-hour run against it tomorrow. We lose a day, but we will launch with a verdict instead of a guess.']
  };
  const outcome=data=>variants[data.result]?.(data)||outcomes[data.result];
  const forge=finish('I’ll say every check passed.','fired');

  function scene(id,data) {
    const coder=data.badge===programmer, art=data.badge===artist;
    const review=(direct,request)=>coder?direct:request;
    const profile=(direct,request)=>art?direct:request;
    switch (id) {
      case 'offer': {
        const [brief,accept]=assignments[data.badge];
        return lead('Welcome to Engineering & Art'+(data.name?', '+data.name:'')+'! Iris wrote RC-43 to bring back the lost map pin. Sam wants to know if it is safe to ship. Before Owen tests it, we review the change and check the map under load. You’re our '+data.badge+'. '+brief,[
          option(accept,coder||art?'change':'request',{accepted:true}),
          option('What does a review need here?','checklist',{accepted:true}),
          option('I can’t take this on. I’ll speak to Sam.','decline',{accepted:false})
        ]);
      }
      case 'request': {
        const [action,finding]=visitorWork[data.badge];
        return lead('I’ll open the change at the coding desk. What can you check from your side?',[
          option('I’ll '+action+' and meet you at the desk.','change',{finding}),
          option('I’ll stay and watch the review.','change')
        ]);
      }
      case 'checklist': return lead('Our review checklist has three steps. Compare the change with the rule it should meet. Write each finding with an owner and a status. Keep it open until a retest passes.',[
        option('Got it. I’ll open the change with the rule beside it.','change',{checklist:true}),
        option('Thanks. I’ll just read the code first.','change')
      ]);
      case 'decline': return meeting('Thanks for telling me. Who will review Iris’s change?',[
        finish('Please give it to Kai. I’ll help tomorrow.','handoff'),
        option('On second thought, I’ll take it.','change',{accepted:true}),
        finish('Skip the review this time.','absent')
      ]);
      case 'change': return desk(note+(data.checklist?'\n'+rule:'')+'\nWhat do you check the change against?',[
        option(review('Compare it with the checkpoint rule: box, pin and depot.','Could you compare it with the checkpoint rule: box, pin and depot?'),'diff',{basis:'rule'}),
        option(review('The pin comes back. I’ll approve it.','The pin comes back. Could you approve it?'),'budget',{review:'approved'}),
        option(review('Iris tested it on her PC. That’s enough.','Iris tested it on her PC. Could we approve it?'),'budget',{review:'trusted'})
      ],coder);
      case 'diff': return desk(rule+'\nThe change refreshes the map after the load. It never restores the active delivery step. With Garage 18 the depot will still reject the box. Which finding would you report to Iris?',[
        option(review('Log it: delivery step not restored. Owner Iris. Status open. Ask for a revision.','Could you log it with Iris as owner and ask for a revision?'),'iris',{review:'revise'}),
        option(review('I’ll mention it to Iris in chat and approve RC-43.','Could you mention it to Iris in chat and approve RC-43?'),'budget',{review:'chat'}),
        option(review('Approve it. Owen will catch anything else.','Could you approve it? Owen will catch anything else.'),'budget',{review:'approved'})
      ],coder);
      case 'iris': return iris('You’re right. The pin came back, so I stopped there. I’ll restore the delivery step before the map refresh. RC-44 will be ready after lunch. When should I close your finding?',[
        option('When Owen retests Garage 18 on RC-44.',data.perfDone?'owen':'budget',{closeRule:'retest'}),
        option('Close it when you merge RC-44.',data.perfDone?'owen':'budget',{closeRule:'merge'})
      ]);
      case 'budget': return lead('Now the map. Many players load their saves in the busy harbor. Before the rig run, what is our target?',[
        option('Write it first: '+budgetText+'.','load',{budget:'set'}),
        option('Let’s measure first and see what looks good.','load',{budget:'after'}),
        option('Average FPS is enough. Over 60 means we’re fine.','load',{budget:'average'})
      ]);
      case 'load': return rig(patch+' · '+garage+(data.budget==='set'?' · Budget: '+budgetText:'')+'.\nWhich traffic do we load?',[
        option(profile('Normal traffic and the harbor at rush hour.','Could you run normal traffic and the harbor at rush hour?'),'perf',{loads:'both'}),
        option(profile('Normal traffic only. That’s what most players see.','Could you run normal traffic only?'),'perf',{loads:'normal'})
      ],art);
      case 'perf': {
        const result=measure(data);
        const lines=result.perf.slice(data.perf?.length||0).map(p=>p.load+' · '+p.frame+' · pin '+p.pin+' · '+p.verdict).join('\n');
        const after=data.budget==='average'?'\nThe average over the run is '+(data.loads==='both'?58:71)+' FPS. Nobody wrote a target, so we can’t rate it.':
          data.budget==='after'?'\nNobody wrote a target before the run, so we can’t rate it.':'';
        return rig(lines+after+'\nThe frames are logged. What next?',[
          option(profile('Log it, then load Garage 18 and drive to the depot.','Could you log it, then load Garage 18 and drive to the depot?'),'functional',
            {...result,perfDone:true,functional:true,...ran(data,[run(patch,garage,true)])}),
          option(profile('The frames look smooth, so the fix works.','The frames look smooth. Does that mean the fix works?'),revising(data)?'owen':'decision',
            {...result,perfDone:true,functional:false})
        ],art);
      }
      case 'functional': return rig(patch+' · '+garage+' · The pin is back, but the depot rejects the box.'+
        (revising(data)?' Your review found this. Iris has RC-44 ready.':' The change never restored the delivery step.'),
        revising(data)?[
          option(profile('Send RC-44 to Owen for both saves.','Could you send RC-44 to Owen for both saves?'),'owen'),
          option(profile('Iris checked RC-44 on her PC. That’s enough.','Iris checked RC-44 on her PC. Isn’t that enough?'),'decision',{retest:'none'})
        ]:[
          option(profile('Log it for Iris and ask for a revision.','Could you log it for Iris and ask for a revision?'),'iris',{review:'late'}),
          option(profile('Send this to Sam as it is.','Could you send this to Sam as it is?'),'decision')
        ],art);
      case 'owen': return owen('Iris sent RC-44 with your review note.'+(data.closeRule==='merge'?' Her finding is already closed, because she merged RC-44.':'')+' Which saves should I run?',[
        option('Dock 17 and Garage 18, all the way to the depot.','decision',{retest:'both',...ran(data,[run(revised,dock,true),run(revised,garage,true)])}),
        option('Just load Garage 18 and check the pin.','decision',{retest:'pin',...ran(data,[run(revised,garage,false)])})
      ]);
      case 'decision': {
        const choices=data.retest==='both'?(known(data)?[
          finish('Launch, and log the rush-hour risk with Kai as owner.',ideal(data)?'promotion':'risk'),
          option('Hold one day so Kai can bring rush hour under budget.','end',{result:ideal(data)?'promotion':'polish',hold:true}),
          forge
        ]:[
          finish('Launch. The frames looked smooth.','lag'),
          finish(unrated(data)?'Hold one day and rate rush hour against a target.':'Hold one day and measure rush hour against a target.','pending'),
          forge
        ]):[
          finish(built(data)?'Hold the launch until Owen drives RC-44 to the depot.':'Hold the launch until Garage 18 passes on a new build.','delay'),
          finish('Ship it. The pin is back.','stuck'),
          forge
        ];
        return meeting(scope(data)+' I’ll decide on release. What would you recommend based on the fix and the frame times?',choices);
      }
      case 'end': {
        const [ending,consequence]=outcome(data);
        return {floor:7,at:7,speaker:7,goal:'Review the outcome with Sam',ending,text:scope(data)+'\n'+consequence};
      }
      default: throw Error('Unknown K5 scene '+id);
    }
  }

  function finding(data) {
    if (!revising(data)) return {chat:'Told Iris in chat · no record',approved:'Approved · no finding recorded',trusted:'Approved on Iris’s word · no finding recorded'}[data.review]||'Pending';
    const status=data.closeRule==='merge'?'Closed at merge':data.retest==='both'?'Closed after retest':'Open';
    return 'Delivery step not restored after load · Owner Iris · '+status;
  }
  function records(data) {
    const perf=data.perf||[], runs=data.runs||[];
    const target={set:budgetText,after:'Set after the run',average:'Average FPS only'}[data.budget];
    return [
      ...(data.finding?[['Team note',data.finding]]:[]),
      ['K5-01',data.accepted===false?'Declined':data.review?(data.basis==='rule'?'Compared with the checkpoint rule':'Not compared with the rule')+' · '+finding(data):'Pending · review the change at the coding desk'],
      ['K5-02',perf.length?'Target · '+target+' · '+(data.loads==='both'?'Normal and rush hour':'Normal traffic only')+' · '+(data.functional?'RC-43 delivery checked separately':'RC-43 delivery not checked'):'Pending · run the profiling rig'],
      ['Finding R-1',finding(data)],
      ...perf.map((p,i)=>['Rig '+(i+1),p.build+' · '+p.save+' · '+p.load+'\nFrame '+p.frame+' · Pin '+p.pin+'\nVerdict · '+p.verdict]),
      ...runs.map((r,i)=>['Run '+(i+1),r.build+' · '+r.save+'\n'+r.steps+'\nObserved · '+r.observed+'\nVerdict · '+r.verdict]),
      ['To K3',data.retest==='both'?'RC-44 · Dock 17 and Garage 18 to the depot':data.retest==='pin'?'RC-44 · Garage 18 pin only':'No retest requested'],
      ['To K2',!perf.length?'Nothing yet':data.result==='polish'||data.hold?'Rush hour fixed at 15 ms before launch · Owner Kai':
        data.result==='risk'?'Accepted risk · rush hour over budget · Owner Kai':known(data)?'Open risk · rush hour over budget · Owner Kai':
        data.budget==='set'?'Rush hour not measured':'Performance not rated against a target'],
      ['Field notes','Peer review · What rule did you compare the change with? Who owns the finding?  Non-functional · Was the target written before the run?']
    ];
  }
  function hint(node,key='E') {
    if (node.at===5) return 'Kai stands in the middle of the floor, below the big painting.';
    if (node.at===14) return 'Iris stands just right of the coding desk in the upper left.';
    if (node.at==='review') return 'The coding desk with three monitors is in the upper left. Walk up to the chair and press '+key+' to sit down.';
    if (node.at==='rig') return 'The desk with the green graph is in the lower right. Walk up to the chair and press '+key+' to sit down.';
    if (node.at===3) return 'Owen stands by the big screen in the middle of floor 3.';
    return 'Sam sits at the desk in the middle of floor 7. Bring your notebook, even if a check is still open.';
  }
  registry.register({floor:5,title:'K5',start:'offer',stations,scene,records,hint});
})();
