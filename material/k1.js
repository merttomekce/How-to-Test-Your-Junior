// Floor 1 turns Sam's request into a checkpoint test goal and rule, then checks a second team uses it.
(() => {
  const registry=typeof module==='undefined'?Missions:require('./missions.js');
  const designer='Junior Game Designer';
  const assignments={
    [designer]:['Can you write the rule with me?','I’ll write it at the design desk.'],
    'Junior Producer':['How much test time will the rule need?','I’ll help you keep it short.'],
    'Junior Build & Release Engineer':['Which checks can Rig 3 run after loading?','I’ll make sure every check can be tested.'],
    'Junior Player Support Specialist':['What do players report after loading a save?','I’ll bring what players tell us.'],
    'Junior Game Programmer':['Which part of the save should the rule check?','I’ll check what the code restores.'],
    'Junior Technical Artist':['What should a player see after loading?','I’ll check what the screen should show.'],
    'Junior QA Tester':['How should we review this rule?','I’ll help you review it.']
  };
  const station={id:'desk',label:'Design desk',x:55,y:150,range:22};
  const evidence={
    E1:'“Last month, 1 in 20 refund requests said: ‘I loaded my save and couldn’t finish the job.’ I don’t want that at launch.” — Sam',
    E2:'“Missions should work after loading a save. Test it if you have time.”\nAuthor: Leo · Last edit: 8 months ago · Owner: none · Reviewed by: none · Views in 3 months: 2',
    E4:'Hotel Run · RC-42 · own template\n1. Pick up passenger: Pass\n2. Drive to the hotel: Pass\n3. Fare paid: Pass\nCheckpoints: see Design wiki.'
  };
  const goals={
    bugfree:'Ship a bug-free game.',
    stuck:'No player gets stuck after loading a checkpoint.',
    every:'Test every mission before launch.',
    none:'No goal. The old wiki page was published as it was.'
  };
  const rules={
    vague:'Missions should work after loading.',
    delivery:'The delivery must complete after loading.',
    three:'Three checks: steps kept, objective on the map, the mission moves on.'
  };
  const habits={
    reminder:'Post a reminder in the team chat.',
    wiki:'Update the wiki page. Teams can find it.',
    checklist:'Put it in every mission’s test template. You own it, Pia, and check one team’s notes each sprint.'
  };
  // Each reaction is the feedback for the previous choice.
  const goalReaction={
    stuck:'That goal answers Sam’s email, and a test can show it.',
    bugfree:'No test can prove a game is bug-free. Sam asked about stuck players.',
    every:'That says what we will do, not what we want to learn. Sam asked about stuck players.'
  };
  const ruleReaction={
    three:'Three checks we can each mark pass or fail. Good.',
    delivery:'Careful. Yesterday’s build passes that rule, and the map pin was missing.',
    vague:'“Should work” could mean anything. Two teams will test it two ways.'
  };
  const habitReaction={
    checklist:'Done. It’s in the template, and I’ll check one team each sprint.',
    wiki:'Done. The page is updated.',
    reminder:'Posted. Three people liked it already.'
  };
  const outcomes={
    habit:['A rule that sticks','Every mission team now runs the checkpoint steps from its test notes. Pia found and closed two more gaps this month. Sam asked you to review the next team with her.'],
    paper:['A rule on paper','Sam told every team the rule was ready. Two weeks after launch, Hotel Run players lost the map pin after loading. Jay’s notes still said “Checkpoints: see Design wiki.”'],
    quiet:['A rule on paper','You fixed the taxi notes, but nobody checked the other teams. Two weeks after launch, the bike courier mission lost its map pin after loading.'],
    reminder:['A forgotten reminder','Your message got three likes. Two weeks later nobody remembered it. The same bug came back in the bike courier mission.'],
    vague:['A rule nobody can check','Each team read the rule differently. One team only checked the delivery, so a missing map pin passed again. Sam asked you and Leo to rewrite the goal.'],
    fired:['Job lost','You told Sam every team used the rule. You had seen the taxi notes. Jay showed Sam the same page. You lost your job.'],
    handoff:['A clean handoff','Leo will write the rule. You can review it with him tomorrow.'],
    absent:['An empty chair','No one wrote the rule. Every team kept testing its own way. For now, you must work with a team leader.']
  };
  const option=(label,to,set,log)=>({label,to,set,log});
  const lead=(text,options)=>({at:1,speaker:1,goal:'Talk to Leo below the city model',text,options});
  const pia=(text,options)=>({at:10,speaker:10,goal:'Find Pia by the bookshelves',text,options});
  const jay=(text,options)=>({at:25,speaker:25,goal:'Find Jay right of the city model',text,options});
  const desk=(text,options,local)=>({at:'desk',speaker:local?9:1,goal:'Use the design desk at the top left',text,options});
  const meeting=(text,options)=>({floor:7,at:7,speaker:7,goal:'Speak to Sam',text,options});
  const see=(data,id)=>({seen:{...data.seen,[id]:true}});

  function outcome(d) {
    if (d.claimAll && d.seen?.E4) return 'fired';
    if (d.goal!=='stuck' || d.rule!=='three') return 'vague';
    if (d.habit==='reminder') return 'reminder';
    if (d.habit==='wiki' || d.verified!=='records' || d.gap!=='logged' || d.claimAll) return 'paper';
    return 'habit';
  }
  function taxi(data) {
    if (data.verified==='records') return {
      logged:'The taxi team’s gap is logged with Pia.',
      quiet:'The taxi notes were fixed without a record.',
      hidden:'The taxi notes have no checkpoint step.'
    }[data.gap]||'The taxi notes have no checkpoint step.';
    if (data.verified==='word') return 'Jay says his team checks it.';
    return 'Nobody checked the taxi team.';
  }
  function scope(data) {
    if (!data.rule) return 'Nobody has written the rule.';
    return {three:'The rule has three checks.',delivery:'The rule only checks the delivery.',vague:'The rule says missions “should work”.'}[data.rule]+' '+
      (data.habit==='checklist'?'Pia owns it.':'Nobody owns it.')+' '+taxi(data);
  }
  function finish(data,label,patch) {
    return option(label,'end',{...patch,result:outcome({...data,...patch})});
  }

  function scene(id,data) {
    const local=data.badge===designer;
    const [brief,accept]=assignments[data.badge];
    switch (id) {
      case 'offer': return lead('Welcome to Game Design'+(data.name?', '+data.name:'')+'! Sam sent this to every mission team:\n'+evidence.E1+'\nHe wants one checkpoint rule all teams can use. You’re our '+data.badge+'. '+brief+(local?'':' If you accept, you will spend today on Leo’s case, not your own department’s case.'),[
        option(accept,'goal',{accepted:true}),
        option('I’ll ask Pia what we already have.','draft',{accepted:true,...see(data,'E2')}),
        option('I can’t take this on. I’ll speak to Sam.','decline',{accepted:false})
      ]);
      case 'draft': return pia('I’m Pia. This is all we have on the design wiki:\n'+evidence.E2+'\nWhere do we start?',[
        option('Let’s set the test goal first.','goal',see(data,'E2')),
        option('Can we just publish this page as the rule?','habit',{...see(data,'E2'),goal:'none',rule:'vague'})
      ]);
      case 'decline': return meeting('Thanks for telling me. Who will write the rule?',[
        option('Please give Leo my time. He can write it.','end',{result:'handoff'}),
        option('On second thought, I’ll write it.','goal',{accepted:true}),
        option('Leave it off the schedule. I’m going home.','end',{result:'absent'})
      ]);
      case 'goal': return desk((local?'':'I’ll write it here. ')+'Sam’s email is pinned above the desk. What is our test goal?',
        Object.entries(goals).filter(([key])=>key!=='none').map(([key,label])=>option(label,'rule',{...see(data,'E2'),goal:key},'Goal · '+label)),local);
      case 'rule': return desk(goalReaction[data.goal]+' The old wiki page says:\n'+evidence.E2+'\nWhich rule goes on the page?',
        Object.entries(rules).map(([key,label])=>option(label,'habit',{...see(data,'E2'),rule:key},'Rule · '+label)),local);
      case 'habit': return pia(ruleReaction[data.rule]+' How do we make every team use it?',
        Object.entries(habits).map(([key,label])=>option(label,'claim',{habit:key},'Habit · '+label)));
      case 'claim': return pia(habitReaction[data.habit]+' It’s written down now, so Jay’s taxi team follows it too.',[
        option('Great. I’ll tell Sam it’s ready.','decision',{verified:'claim'}),
        option('I’ll ask Jay how his team tests checkpoints.','jay'),
        option('Let’s look at the taxi team’s test notes.','notes',{...see(data,'E4'),verified:'records'})
      ]);
      case 'jay': return jay('Checkpoints? Sure, we always check them!',[
        option('Good to hear. I’ll tell Sam.','decision',{verified:'word'}),
        option('Can I see your Hotel Run notes?','notes',{...see(data,'E4'),verified:'records'})
      ]);
      case 'notes': return jay('Here are our notes:\n'+evidence.E4+'\nOh. We talked about it, but we never wrote it down. What now?',[
        option('Let’s add the steps to your notes now. No need to bother Sam.','decision',{gap:'quiet'}),
        option('I’ll log the gap and give it to Pia. Sam should know.','decision',{gap:'logged'}),
        option('It’s only one team. I’ll leave it out.','decision',{gap:'hidden'})
      ]);
      case 'decision': return meeting(scope(data)+' I’ll decide on rollout. What evidence suggests the rule is ready for every mission team?',[
        finish(data,data.gap!=='logged'?'Roll it out to every team.':data.habit==='checklist'?
          'Roll it out. Pia owns it, and the taxi team’s gap is with her.':'Roll it out. The taxi team’s gap is with Pia.',{claimAll:false}),
        finish(data,'Yes, every team already uses it.',{claimAll:true})
      ]);
      case 'end': {
        const key=data.result==='paper' && data.gap==='quiet'?'quiet':data.result;
        const [ending,consequence]=outcomes[key];
        return {floor:7,at:7,speaker:7,goal:'Review the outcome with Sam',ending,text:scope(data)+'\n'+consequence};
      }
      default: throw Error('Unknown K1 scene '+id);
    }
  }

  function records(data) {
    const seen=data.seen||{};
    const rows=[
      ['E1 · Sam’s email',evidence.E1],
      ...(seen.E2?[['E2 · Design wiki',evidence.E2]]:[]),
      ...(seen.E4?[['E4 · Taxi test notes',evidence.E4]]:[]),
      ['K1-01',data.goal?'Goal · '+goals[data.goal]+'\nRule · '+(data.rule?rules[data.rule]:'Pending · write the rule'):
        data.accepted===false?'Declined':'Pending · set the test goal at the design desk'],
      ['K1-02',data.habit?'Habit · '+habits[data.habit]+'\nTaxi team · '+taxi(data):'Pending · make the rule stick with Pia']
    ];
    if (data.result) rows.push(
      ['Expert path · Test goal','You chose · '+(goals[data.goal]||'No goal')+'\nExpert · '+goals.stuck+
        '\nWhy · A test goal comes from the business need and must be something a test can show.\n2.1 P1.1 Define test goals · pp. 28–29'],
      ['Expert path · Rule','You chose · '+(rules[data.rule]||'No rule')+'\nExpert · '+rules.three+
        '\nWhy · Each check passes or fails on its own, so a missing map pin cannot hide behind a finished delivery.\n2.1 P1.2 Define test policy · p. 29'],
      ['Expert path · Habit','You chose · '+(habits[data.habit]||'No plan')+'\nExpert · '+habits.checklist+
        '\nWhy · A rule becomes a habit when it is part of the process, has an owner and someone checks its use.\n2.6 P2.1 Develop and maintain test processes · pp. 68–69 · 2.6 P1.3 Assign authority for test process improvement · p. 68'],
      ['Expert path · Proof of use','You chose · '+taxi(data)+'\nExpert · Read the taxi team’s notes, log the gap and give it to the owner.'+
        '\nWhy · A rule on the wiki is not proof that teams use it. Only their records are.\n2.6 P2.4 Monitor implementation · subpractices 1–3 · pp. 69–70']
    );
    rows.push(['Field notes','2.1 · Does the goal answer Sam’s need?  2.6 · Who owns the rule, and where is the proof teams use it?']);
    return rows;
  }
  function hint(node,key='E') {
    if (node.at===10) return 'Pia stands by the bookshelves near the elevator.';
    if (node.at===25) return 'Jay works to the right of the city model.';
    if (node.at==='desk') return 'The drafting table is at the top left. Stand in front of it and press '+key+' near the gold marker.';
    if (node.at===1) return 'Leo stands below the city model.';
    return 'Sam sits at the desk in the middle of floor 7. Bring your notebook.';
  }
  registry.register({floor:1,title:'K1',start:'offer',stations:[station],scene,records,hint});
})();
