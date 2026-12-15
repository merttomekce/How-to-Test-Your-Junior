// Support follows two playtester tickets from the first report to a verified closure.
(() => {
  const registry=typeof module==='undefined'?Missions:require('./missions.js');
  const support='Junior Player Support Specialist';
  const rc='RC-42', patch='RC-43';
  const dock='Dock 17', garage='Garage 18';
  const station={id:'desk',label:'Support desk · Zendesk',x:390,y:250,range:25};
  const assignments={
    [support]:['Read the two new tickets at the support desk.','I’ll open the tickets at the desk.'],
    'Junior Game Designer':['What should a player see after loading?','I’ll check what the tickets should tell us.'],
    'Junior Producer':['How much time can Support spend on this?','I’ll keep an eye on our time.'],
    'Junior Build & Release Engineer':['Can these tickets give Owen a save to load?','I’ll find what Owen needs.'],
    'Junior Game Programmer':['Is this one bug or two?','I’ll compare the two reports.'],
    'Junior Technical Artist':['Check what the testers saw on the map.','I’ll compare their screenshots.'],
    'Junior QA Tester':['What happened to tickets like these before?','I’ll look at our old tickets.']
  };
  // Visitors bring one note from their own department to the desk.
  const visitorWork={
    'Junior Game Designer':['check the mission rule','The rule says the box, the pin and the next step must all come back.'],
    'Junior Producer':['check today’s test slots','Rig 3 has two slots left today.'],
    'Junior Build & Release Engineer':['check which build the testers had','Both testers downloaded RC-42 last night.'],
    'Junior Game Programmer':['ask Iris how the delivery is saved','The pin and the delivery use different code.'],
    'Junior Technical Artist':['compare the testers’ screenshots','Both maps show no depot pin. The box icon is still there.'],
    'Junior QA Tester':['check old save tickets','Last month a save ticket was closed without a retest.']
  };
  const tickets='SUP-208 · Kit: “The map pin vanished after I loaded my save. I remembered the depot, drove there and finished the job.”\n'+
    'SUP-211 · Ozan: “No pin after loading. I drove to the depot and nothing happened. I can’t finish the job.”';
  const replies='SUP-208 · Kit: RC-42, Dock 17 at 09:12. No pin after loading. Kit drove to the depot and finished.\n'+
    'SUP-211 · Ozan: RC-42, Garage 18 at 09:16. No pin after loading. The depot did not take the box.';
  const option=(label,to,set,log)=>({label,to,set,log});
  const finish=(label,result)=>option(label,'end',{result});
  const lead=(text,options)=>({at:4,speaker:4,goal:'Talk to June',text,options});
  const trainer=(text,options)=>({at:13,speaker:13,goal:'Find Dev in the middle of the floor',text,options});
  const trainee=(text,options)=>({at:31,speaker:31,goal:'Talk to Ken by the bookshelf',text,options});
  const owen=(text,options,goal)=>({floor:3,at:3,speaker:3,goal,text,options});
  const meeting=(text,options)=>({floor:7,at:7,speaker:7,goal:'Speak to Sam',text,options});
  const desk=(text,options,local)=>({at:'desk',speaker:local?9:4,goal:'Use the support desk at the lower right',text,options});

  // Merging keeps only Kit’s ticket. Closing SUP-208 leaves only Ozan’s.
  const saves=data=>data.link==='merged'?[dock]:data.link==='closed'?[garage]:[dock,garage];
  const fixed=data=>data.owner==='clear';
  const symptoms=data=>data.link==='merged'?'Missing pin':'Missing pin · Depot rejects the box';
  function run(build,save,full) {
    const failed=build===rc;
    return {build,save,
      steps:full?'Load '+save+', drive to the depot and deliver.':'Load '+save+' and check the map.',
      observed:failed?'No pin. '+(save===garage?'The depot rejects the box.':'The depot accepts the box.'):
        full?'The pin is back. The depot takes the box.':'The pin is back.',
      verdict:failed?'Fail':'Pass'};
  }
  const logged=(data,build,full)=>({logs:[...(data.logs||[]),...saves(data).map(save=>run(build,save,full))]});
  const retested=(data,kind,full)=>({retest:kind,...logged(data,patch,full)});

  function scope(data) {
    if (data.accepted===false) return 'You turned down the tickets.';
    if (data.blocked) return 'The tickets have no build or save. Owen could not reproduce the bug.';
    if (!data.logs?.length) return 'Nobody has read the tickets yet.';
    if (!fixed(data)) return 'Nobody owns the fix. RC-42 still loses the pin.';
    const text={
      both:'RC-43 passed Dock 17 and Garage 18. The pin is back and the depot takes the box. We did not test other jobs.',
      garage:'RC-43 passed Garage 18. Kit completed the job from memory. We closed SUP-208 without checking Dock 17.',
      dock:'RC-43 brought the pin back from Dock 17. The ticket never mentioned the depot problem from Garage 18.',
      pin:'The pin is back on RC-43. Nobody drove to the depot.',
      none:'RC-43 has a fix, but nobody ran the same saves on it.'
    }[data.retest]||'Owen reproduced the bug on RC-42. Nobody has tested a fix yet.';
    const rule={merged:' Support closed the remaining tickets at merge, before Owen could verify the fix.',
      silence:' Player silence tells us nothing about the fix.'}[data.closeRule]||'';
    return text+(data.retest?rule:'');
  }
  function status(data) {
    if (data.blocked) return 'blocked';
    if (!fixed(data)) return 'nofix';
    return data.retest==='both'?'verified':'partial';
  }
  const mentor=data=>data.link==='split' && data.template==='full' && data.retestBy==='support' &&
    data.closeRule==='retest' && data.trainingRecord===true;

  const outcomes={
    handoff:['A clean handoff','June takes both tickets today. You will sit with her on the next call.'],
    ignored:['Unanswered tickets','Nobody answered Kit and Ozan. They posted about the bug online, and we spent a day answering questions.'],
    blocked:['An honest gap','We still need the build and the save. Sam books Rig 3 for tomorrow, and Support will ask the testers first.'],
    unowned:['Nobody’s bug','The bug had no owner, so no one fixed it. Sam names Iris today. Launch moves by a day.'],
    pending:['One more check','Owen will run the missing checks tomorrow. We lose a day, but we know exactly what is left.'],
    reopened:['The ticket came back','We closed the case with checks missing. A week after launch, players reported the problem again. Support reopened the case.'],
    shipped:['Stuck at the depot','We closed the tickets and launched. Players who saved in the garage could not finish the job, and many asked for their money back.'],
    verified:['Closed with proof','Owen ran the same saves on RC-43 and both problems are gone. We launch, and Kit and Ozan get a thank-you.'],
    mentor:['A useful checklist','Your checklist is on the handoff board, and Ken filed a complete report on his first day. June will demonstrate it in training and review your notes with you.'],
    fired:['Job lost','Your report did not match the rig log. Sam stopped the launch, and you lost your job.']
  };

  function scene(id,data) {
    const local=data.badge===support;
    const operate=(direct,request)=>local?direct:request;
    switch (id) {
      case 'offer': {
        const [brief,accept]=assignments[data.badge];
        return lead('Welcome to Support'+(data.name?', '+data.name:'')+'! Sam needs to know if players can finish the port job after loading a save. Two testers wrote in last night. Both lost the map pin. You’re our '+data.badge+'. '+brief,[
          option(accept,local?'inbox':'request',{accepted:true}),
          option('Who usually handles these?','advice',{accepted:true}),
          option('I can’t take this on. I’ll speak to Sam.','decline',{accepted:false})
        ]);
      }
      case 'request': {
        const [action,finding]=visitorWork[data.badge];
        return lead('I’ll open the tickets at the desk. What can you check from your side while I read them?',[
          option('I’ll '+action+' and meet you at the desk.','inbox',{finding}),
          option('I’ll stay and watch you read them.','inbox')
        ]);
      }
      case 'advice': return trainer('Ask for three things: the build, the save and what they did after loading. A video shows the problem, but not the build.',[
        option('Got it. We’ll ask both testers for all of that.','details',{asked:'full'}),
        option('Thanks. I’ll read the tickets first.','inbox')
      ]);
      case 'decline': return meeting('Thanks for telling me. Who will look after the tickets?',[
        finish('Please give them to June. I’ll help her tomorrow.','handoff'),
        option('On second thought, I’ll take them.','inbox',{accepted:true}),
        finish('Leave them in the inbox for now.','ignored')
      ]);
      case 'inbox': return desk(tickets+'\nNeither ticket lists a build or a save. What do you ask?',[
        option(operate('Ask both testers for the build, mission, save and steps after loading.','Could you ask both testers for the build, mission, save and steps after loading?'),'details',{asked:'full'}),
        option(operate('Ask both for a short video.','Could you ask both for a short video?'),'details',{asked:'video'}),
        option(operate('Same report twice. Merge them and send them on.','It’s the same report twice. Could you merge them and send them on?'),'owner',{asked:'none',link:'merged'})
      ],local);
      case 'details': return desk((data.asked==='full'?replies:
        'Kit’s video shows no pin, then a delivery. Ozan’s video ends at the depot gate. Neither video shows the build or the save.')+'\nHow do we file them?',[
        option(operate('Merge SUP-211 into SUP-208. It’s the same missing pin.','Could you merge SUP-211 into SUP-208? It’s the same missing pin.'),'owner',{link:'merged'}),
        option(operate('Link them to one bug, but keep both symptoms.','Could you link them to one bug, but keep both symptoms?'),'owner',{link:'split'}),
        option(operate('Close SUP-208. Kit found a way to finish.','Could you close SUP-208? Kit found a way to finish.'),'owner',{link:'closed'})
      ],local);
      case 'owner': return lead((data.link==='closed'?'Kit remembered the depot, but the pin was still missing. ':
        data.link==='merged'?'Ozan could not deliver the box. That detail is missing from the merged ticket. ':'')+
        'Sam wants a name next to each step. Who does what?',[
        option('Iris fixes it, Owen retests and we keep the tickets. Sam is our escalation contact.','repro',{owner:'clear'}),
        option('Everyone can take a look. We’ll talk tomorrow.','repro',{owner:'team'}),
        option('Send it all to Sam. Sam can decide.','escalation')
      ]);
      case 'escalation': return lead('Sam is who we call when we’re stuck. Sam doesn’t fix the map. Who owns each step?',[
        option('Then Iris fixes it, Owen retests and we keep the tickets.','repro',{owner:'clear'}),
        option('I’d still like Sam to decide.','repro',{owner:'sam'})
      ]);
      case 'repro': {
        const goal='Bring the tickets to Owen';
        if (data.asked!=='full') return owen('The tickets show a missing pin, but no build or save. Rig 3 can’t start without them.',[
          option('I’ll ask Kit and Ozan for the build and save.','followup'),
          option('Record it as blocked. I’ll tell Sam.','decision',{blocked:'The tickets have no build or save.'},'Blocked · The tickets have no build or save.')
        ],goal);
        const results=saves(data).map(save=>rc+' · '+save+' · '+run(rc,save,true).observed).join('\n');
        const notes=(data.link==='merged'?'\nYour ticket doesn’t mention the depot.':'')+
          (fixed(data)?'':'\nWho’s fixing this? Nobody told Engineering.');
        return owen(results+notes,[
          option('Thanks, Owen. I’ll train Ken on this case while we wait.','training',logged(data,rc,true)),
          option('I’ll take this straight to Sam.','decision',logged(data,rc,true))
        ],goal);
      }
      case 'followup': return desk(replies+'\nHow do we send them to Owen?',[
        option(operate('Send the details to Owen.','Could you send the details to Owen?'),'repro',{asked:'full',late:true}),
        data.link==='split'
          ?option(operate('Send them and flag Ozan’s ticket as a blocker.','Could you send them and flag Ozan’s ticket as a blocker?'),'repro',{asked:'full',late:true,blocker:true})
          :option(operate('Split the symptoms first, then send them.','Could you split the symptoms first, then send them?'),'repro',{asked:'full',late:true,link:'split'})
      ],local);
      case 'training': return trainer('Ken starts today. Let’s use an old ticket, SUP-199: “My car is on a roof.” What should Ken always write down?',[
        option('The build, mission, save, steps after loading, what they expected and what they saw.','teach-retest',{template:'full'}),
        option('A screenshot and the player’s own words.','teach-retest',{template:'thin'}),
        option('Just an OBS video. It shows everything.','teach-retest',{template:'video'})
      ]);
      case 'teach-retest': return trainee('Say Iris fixes the car. Who asks for a retest?',[
        option('We do. We ask Owen to run the same save on the new build.','teach-close',{retestBy:'support'}),
        option('Iris can check it on her own PC.','teach-close',{retestBy:'eng'}),
        option('The player can try again after launch.','teach-close',{retestBy:'player'})
      ]);
      case 'teach-close': return trainee('And when can I close the ticket?',[
        option('When the same steps pass on the new build.','practice',{closeRule:'retest'}),
        option('When Iris merges the fix.','practice',{closeRule:'merged'}),
        option('When the player stops writing to us.','practice',{closeRule:'silence'})
      ]);
      case 'practice': {
        const report={
          full:'RC-42 · Taxi job · Taxi 04 · loaded after pickup · expected the hotel pin · saw no pin.',
          thin:'a photo and “Pin gone??”. No build, no save.',
          video:'a two-minute video. We can see the problem, but not the build or the save.'
        }[data.template];
        const complete=data.template==='full';
        return trainer('Ken filed his first report: '+report+'\nCan Owen repeat it? What should we record?',[
          option(complete?'Yes. Log Ken’s training and share the checklist.':
            'No. Log the training and ask Ken for the build and save.','retest',{trainingRecord:true}),
          option('No need. Ken will remember.','retest',{trainingRecord:false})
        ]);
      }
      case 'retest': {
        const goal='Ask Owen about RC-43';
        if (!fixed(data)) return owen('Nobody gave the bug to Engineering, so there’s no new build. RC-42 still loses the pin.',[
          option('I’ll ask Sam to name an owner.','decision'),
          option('I’ll mark the tickets as waiting.','decision',{waiting:true})
        ],goal);
        const kind={split:'both',merged:'dock',closed:'garage'}[data.link];
        const list=saves(data);
        if (data.retestBy==='support') return owen('RC-43 is here, and you asked for the retest. Which steps should I run?',[
          option('Run '+list.join(' and ')+' again, all the way to the depot.','decision',retested(data,kind,true)),
          option('Just check that the pin is back.','decision',retested(data,'pin',false))
        ],goal);
        const engineering=data.retestBy==='eng';
        return owen(engineering?'Iris says RC-43 works on her PC. Nobody asked me to test it.':'You want players to test RC-43 after launch? Nobody asked me.',[
          option('I’m asking now. Please run the same saves.','decision',retested(data,kind,true)),
          option(engineering?'Iris checked it. That’s enough.':'Yes. We’ll wait for players.','decision',{retest:'none'})
        ],goal);
      }
      case 'decision': {
        const ask=scope(data)+' June owns the tickets. What would you suggest to her based on the retest evidence?';
        switch (status(data)) {
          case 'blocked': return meeting(ask,[
            finish('Keep them open. We need the build and the save.','blocked'),
            finish('Close them. We couldn’t reproduce it.','shipped'),
            finish('I’ll say Owen reproduced and fixed it.','fired')
          ]);
          case 'nofix': return meeting(ask,[
            finish('Please name Iris as the owner. Keep the tickets open.','unowned'),
            finish('Close them. Someone will fix it.','shipped'),
            finish('I’ll say Iris already fixed it.','fired')
          ]);
          case 'verified': return meeting(ask,[
            finish('Close the tickets and tell Kit and Ozan.',mentor(data)?'mentor':'verified'),
            finish('Close them and tell players every mission is fixed.','reopened')
          ]);
          default: return meeting(ask,[
            finish(data.closeRule==='merged'?'Reopen the case until Owen checks every save.':
              data.link==='closed'?'Reopen Kit’s ticket and check Dock 17.':'Keep them open. We haven’t checked every save.','pending'),
            finish('Close the tickets now.',data.link==='merged'?'shipped':'reopened'),
            finish('I’ll say every save passed a retest.','fired')
          ]);
        }
      }
      case 'end': {
        const [ending,standard]=outcomes[data.result];
        const consequence=data.result==='reopened' && data.retest==='both'
          ?'We promised a fix for every mission. Support reopened the case to check the other missions. Both port saves still pass.'
          :standard;
        return {floor:7,at:7,speaker:7,goal:'Review the outcome with Sam',ending,text:scope(data)+'\n'+consequence};
      }
      default: throw Error('Unknown K4 scene '+id);
    }
  }

  function ticket(data,kit) {
    if (kit && data.link==='closed') return data.result==='pending'?'Reopened · Dock 17 unchecked':'Closed without a fix';
    if (!kit && data.link==='merged') return 'Merged into SUP-208';
    const early=data.closeRule==='merged' && data.retest;
    if (data.result==='reopened') {
      const reason=data.retest==='both'?'Other missions unchecked':'Incomplete retest';
      return (early?'Closed at merge · ':'')+'Reopened · '+reason;
    }
    if (early) return data.result==='pending'?'Reopened until every save passes':'Closed at merge';
    if (['verified','mentor'].includes(data.result)) return 'Closed after retest';
    if (data.result==='shipped') return 'Closed without a full retest';
    if (!kit && data.blocker) return 'Open · Blocker';
    return data.waiting?'Waiting for an owner':'Open';
  }
  function triage(data) {
    if (data.accepted===false) return 'Declined';
    if (data.blocked) return 'Blocked · '+data.blocked;
    if (!data.link) return 'Pending · read the tickets at the desk';
    const asked={full:'Build, save and steps',video:'Videos only',none:'No questions asked'}[data.asked];
    const filed={split:'One bug, two symptoms',merged:'Merged into one ticket',closed:'Initially closed SUP-208 and kept SUP-211'}[data.link];
    const owner={clear:'Iris fixes · Owen retests · Support owns · Sam escalates',team:'No owner named',sam:'Sent to Sam'}[data.owner]||'Owner pending';
    return asked+(data.late?' (late)':'')+' · '+filed+' · '+owner;
  }
  function training(data) {
    if (!data.template) return data.result?'Skipped · Ken was not trained':'Pending · teach Ken the handoff';
    const template={full:'Full template',thin:'Screenshot and words',video:'Video only'}[data.template];
    const retest={support:'Support requests the retest',eng:'Engineering checks its own PC',player:'Players retest after launch'}[data.retestBy]||'Retest owner pending';
    const close={retest:'Close after retest',merged:'Close at merge',silence:'Close when players stop writing'}[data.closeRule]||'Close rule pending';
    const record=data.trainingRecord===undefined?'Record pending':data.trainingRecord?'Training logged':'No training record';
    return template+' · '+retest+' · '+close+' · '+record;
  }
  function followUp(data) {
    const by=['both','dock','garage','pin'].includes(data.retest)?'Support asks Owen':
      data.retest==='none' && data.retestBy==='eng'?'Iris checked her own PC':'No retest requested';
    const done={both:'Dock 17 and Garage 18',dock:'Dock 17',garage:'Garage 18',pin:'Pin only'}[data.retest];
    return by+' · '+(done?'RC-43 retest · '+done:'No retest yet')+' · '+(data.trainingRecord?'Training logged':'No training record');
  }
  function records(data) {
    const known=data.asked==='full';
    const logs=data.logs||[];
    return [
      ...(data.finding?[['Team note',data.finding]]:[]),
      ['K4-01',triage(data)],
      ['K4-02',training(data)],
      ['SUP-208','Kit'+(known?' · RC-42 · Dock 17':'')+' · '+ticket(data,true)],
      ['SUP-211','Ozan'+(known?' · RC-42 · Garage 18':'')+' · '+ticket(data,false)],
      ...(data.owner?[
        ['To K3',known?'Steps and saves for Owen · '+saves(data).join(' / '):'No build or save to load'],
        ['To K5',fixed(data)?'Iris · '+symptoms(data):'Not sent · no owner named'],
        ['To K6',followUp(data)]
      ]:[]),
      ...logs.map((log,i)=>['Log '+(i+1),log.build+' · '+log.save+'\n'+log.steps+'\nObserved · '+log.observed+'\nVerdict · '+log.verdict]),
      ['Field notes','Test Organization · Who owns each step?  Training · Can Ken file a complete report on his own?'],
      ...(data.link==='closed'?[['SUP-208 review','Kit remembered the address. The missing pin still needs a check.']]:[]),
      ...(data.closeRule==='merged'?[['Closure review','A merge changes the build. Repeat the same delivery before closing.']]:[]),
      ...(data.trainingRecord!==undefined?[['Training review',data.template==='full'?'Ken included the build, save and expected result. Owen can repeat the run.':'Ken left out the build and save. Owen cannot repeat the run.']]:[])
    ];
  }
  function hint(node) {
    if (node.at===4) return 'June stands near the desks on the left.';
    if (node.at===13) return 'Dev stands in the middle of the floor.';
    if (node.at===31) return 'Ken sits by the bookshelf on the left.';
    if (node.at==='desk') return 'The support desk with the letter tray is in the lower right, below the elevator.';
    if (node.at===3) return 'Owen stands by the big screen in the middle of floor 3.';
    return 'Sam sits at the desk in the middle of floor 7. Bring your notebook, even if a check is still open.';
  }
  registry.register({floor:4,title:'K4',start:'offer',stations:[station],scene,records,hint});
})();
