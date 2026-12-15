// Fixed case packet. Source IDs and the selected route are documented in okf/k6.md.
const K6 = (() => {
  const files = [
    {id:'E6-1', title:'Checkpoint rule', source:'K5 · Review standard', build:'All builds', mission:'Port delivery',
      text:'After a reload, the box should stay in the car, the map should show the depot and the depot should accept the box.'},
    {id:'E6-2', title:'Hotel Run checklist', source:'K1 · Taxi team', build:'RC-42', mission:'Passenger pickup',
      text:'Pick up passenger — Pass. Drive to the hotel — Pass. Fare paid — Pass. Checkpoints — See Design wiki.'},
    {id:'E6-3', title:'Dock 17 test log', source:'K3 · Rig 3', build:'RC-42', mission:'Port delivery',
      text:'Picked up the box, reloaded Dock 17 and drove to the depot. The package stayed in the car. The pin was missing. The driver knew the address and completed the delivery.'},
    {id:'E6-4', title:'Ticket SUP-211', source:'K4 · Player Support', build:'RC-42', mission:'Port delivery',
      text:'A player loaded Garage 18 from 09:16. The map had no pin. The player drove to the depot, but it would not take the box.'},
    {id:'E6-5', title:'Change note', source:'K5 · Engineering', build:'RC-43', mission:'Port delivery',
      text:'Iris reports that the map now refreshes after the save loads and the pin comes back.'},
    {id:'E6-6', title:'Garage 18 retest', source:'K5 · Functional check', build:'RC-43', mission:'Port delivery',
      text:'After loading Garage 18, the driver could see the depot pin again. At the depot, the delivery still failed. The depot rejected the box.'},
    {id:'E6-7', title:'Closure history', source:'K4 · QA archive', build:'Last month', mission:'Save tickets',
      text:'The QA team found a save ticket that Support closed last month without a retest.'},
    {id:'E6-8', title:'Taxi 04 test log', source:'K3 · Rig 3 via Emre', build:'RC-43', mission:'Passenger pickup',
      text:'Picked up a passenger, reloaded Taxi 04 and drove to the hotel. The passenger stayed in the car, the hotel was marked and the fare was paid.'}
  ];
  const initial = files.slice(0,-1);
  const claim = 'We test checkpoint recovery in every mission.';
  const labels = ['Supports','Contradicts','Inconclusive'];
  const scopes = ['RC-42 and RC-43','RC-42','RC-43'];
  // Coaching prompts for the selected interpretation. These do not award points.
  const prompts = {
    'E6-1': {
      Supports:'The rule describes expected behaviour. Which log shows someone ran the check?',
      Contradicts:'Where does this rule say a team skipped the check?',
      Inconclusive:'A rule sets expectations. Look for a run that records what happened.'
    },
    'E6-2': {
      Supports:'All three steps passed. Which step involved reloading a save?',
      Contradicts:'Does a missing checklist entry prove the team skipped the test?',
      Inconclusive:'The wiki link leaves the reload unverified. Look for a matching passenger log.'
    },
    'E6-3': {
      Supports:'The driver reloaded Dock 17. Limit your finding to this delivery run.',
      Contradicts:'The pin failed. Did the team still perform the reload test?',
      Inconclusive:'The log names the save and observations. What can it establish for delivery alone?'
    },
    'E6-4': {
      Supports:'A player reported this. Where is the studio’s own test record?',
      Contradicts:'A failed delivery tells us about the game. Does it show the team skipped testing?',
      Inconclusive:'A player report gives us steps to check. Look for an internal run on the same build.'
    },
    'E6-5': {
      Supports:'Iris describes a change. Which record shows someone tested it?',
      Contradicts:'Does the change note say anyone skipped a reload check?',
      Inconclusive:'Compare the change note with the Garage 18 retest to see what was checked.'
    },
    'E6-6': {
      Supports:'The retest records a reload and a depot check. Which mission does it cover?',
      Contradicts:'The depot rejected the box. Does a failed test mean nobody ran it?',
      Inconclusive:'The pin and depot outcomes are recorded. What do they tell you about test execution?'
    },
    'E6-7': {
      Supports:'The ticket closed without a retest. What evidence is there of an earlier test?',
      Contradicts:'A retest was skipped. Can you connect that ticket to an untested mission in scope?',
      Inconclusive:'The missing retest raises a follow-up issue. The ticket names no build or mission.'
    },
    'E6-8': {
      Supports:'Taxi 04 documents one passenger reload. Keep the build and mission in your reason.',
      Contradicts:'The passenger stayed and the fare was paid after reloading. Which check was skipped?',
      Inconclusive:'What does this run establish about passenger pickup on RC-43 alone?'
    }
  };
  function outsideScope(file,scope) {
    return scope!==scopes[0] && scopes.includes(file.build) && file.build!==scope;
  }
  function feedback(file,scope,label) {
    if (outsideScope(file,scope)) {
      return label==='Inconclusive'
        ? 'This record is outside your scope. Cite the build mismatch in your reason.'
        : 'This record covers '+file.build+'. Can it establish what happened on '+scope+'?';
    }
    return prompts[file.id][label];
  }
  const practices = [
    {id:'2.4 P3.2',title:'Execute test cases',question:'Which recovery steps did the tester actually perform?'},
    {id:'2.4 P3.4',title:'Establish test log',question:'Can you reconstruct the run from its build, steps and observations?'},
    {id:'2.6 P2.1',title:'Maintain test processes',question:'How clearly do the shared rules define what each team should do?'},
    {id:'2.6 P2.4',title:'Monitor implementation',question:'Who checked whether teams followed the process and tracked gaps to closure?'}
  ];
  const ratings = {
    N:['Not achieved','0–25%','What shows a substantial weakness? Missing data alone may warrant NR.'],
    P:['Partially achieved','>25–60%','Describe what was implemented and which serious gaps remain.'],
    L:['Largely achieved','>60–85%','What shows consistent use despite the remaining weaknesses?'],
    F:['Fully achieved','>85–100%','Check for weaknesses across the sample. A passing run alone cannot establish this rating.'],
    NR:['Not rated','Evidence gap','Name the missing or conflicting evidence and the record you need next.']
  };
  const planFields = {
    gap:'Evidence gap',action:'Improvement',owner:'Owner',numerator:'Count',denominator:'Total',
    target:'Target (%)',source:'Data source',review:'Review point',empty:'If total is zero'
  };
  const fallback = [
    'Record 0% adoption',
    'Mark the metric unavailable and collect a new sample',
    'Carry forward the previous percentage'
  ];
  // Draft classroom rubric. Each record is judged for its own mission and build.
  // The proposed TAMAR grades and free-text reasoning require human review.
  const directSources = {
    '2.4 P3.2':['E6-3','E6-6','E6-8'],
    '2.4 P3.4':['E6-2','E6-3','E6-6','E6-8'],
    '2.6 P2.1':['E6-1','E6-2'],
    '2.6 P2.4':['E6-7']
  };
  function learningScore(report) {
    const {assessment,scope,rows} = report;
    const packet = report.requested ? files : initial;
    const misses = packet.filter(file=>{
      const execution = directSources['2.4 P3.2'].includes(file.id);
      const expected = execution && !outsideScope(file,scope) ? 'Supports' : 'Inconclusive';
      return rows[file.id].label!==expected;
    });
    const weak = practices.filter(({id})=>{
      const rating = assessment.ratings[id];
      const source = packet.find(file=>file.id===rating.evidence);
      return !directSources[id].includes(source.id) || outsideScope(source,scope);
    });
    const firstNR = assessment.firstLevel==='NR';
    const resample = assessment.plan.empty===fallback[1];
    const parts = [
      ['Evidence',Math.round(40*(packet.length-misses.length)/packet.length),40,
        misses.length?'Revisit '+misses.map(file=>file.id).join(', ')+'. Look for a documented studio reload within scope. A failed run still counts as a test.':'Your labels distinguish recorded checks from indirect evidence.'],
      ['Practice citations',32-8*weak.length,32,
        weak.length?'Recheck '+weak.map(item=>item.id).join(', ')+'. Use a relevant log for execution, a standard for process definition and follow-up records for monitoring.':'Each practice cites a relevant source in scope.'],
      ['First Level 2 decision',firstNR?14:0,14,
        firstNR?'You identified the coverage gap immediately.':'You revised your decision. Four areas were outside scope, so the overall level remains NR.'],
      ['Empty sample',resample?14:0,14,
        resample?'You left the rate open and planned another sample.':'With no eligible items, a percentage is undefined. Collect a new sample.']
    ];
    return {total:parts.reduce((sum,part)=>sum+part[1],0),parts};
  }
  function validText(value) {
    return typeof value==='string' && value.trim().length>0;
  }
  function assessmentRecords({assessment}) {
    const plan = assessment.plan;
    return [
      ...practices.map(({id,title})=>{
        const item = assessment.ratings[id];
        return [id+' · '+title,item.grade+' · '+item.evidence+' — '+item.reason];
      }),
      ['Level 2 · NR',assessment.limit],
      ['K6-02 · '+plan.owner,plan.gap+' — '+plan.action],
      ['Adoption target',plan.target+'% · '+plan.numerator+' / '+plan.denominator+' × 100'],
      ['Review',plan.review+' · '+plan.source+' · If total is zero: '+plan.empty]
    ];
  }
  function validate(report) {
    if (!report || !scopes.includes(report.scope) || typeof report.finding!=='string' || !report.finding.trim()) return;
    const packet = report.requested ? files : initial;
    if (!packet.every(file=>{
      const row = report.rows?.[file.id];
      return row?.scope===report.scope && labels.includes(row.label) && typeof row.reason==='string' && row.reason.trim();
    })) return;
    const assessment = report.assessment;
    if (assessment?.level!=='NR' || !validText(assessment.limit)) return;
    if (!['achieved','failed','NR'].includes(assessment.firstLevel)) return;
    if (!practices.every(({id})=>{
      const item = assessment.ratings?.[id];
      return item && Object.hasOwn(ratings,item.grade) && validText(item.reason) &&
        packet.some(file=>file.id===item.evidence && (item.grade==='NR' || !outsideScope(file,report.scope)));
    })) return;
    const plan = assessment.plan;
    if (!Object.keys(planFields).every(key=>validText(plan?.[key]))) return;
    if (!fallback.includes(plan.empty)) return;
    if (!(Number(plan.target)>0 && Number(plan.target)<=100)) return;
    return {report:structuredClone(report)};
  }
  function records({report,declined}) {
    if (!report) return [['K6-01',declined?'Handed to Zoe':'Pending · '+claim]];
    const packet = report.requested ? files : initial;
    const score = learningScore(report);
    return [
      ['K6-01 · '+report.scope,report.finding],
      ['Passenger follow-up',report.requested?'Emre supplied Taxi 04.':'RC-43 passenger log not requested.'],
      ...packet.map(file=>{
        const row = report.rows[file.id];
        return [file.id+' · '+file.title,file.build+' · '+row.label+' — '+row.reason];
      }),
      ...assessmentRecords(report),
      ['Learning score',score.total+'/100 · Practice exercise'],
      ...score.parts.map(([title,points,max,why])=>[title+' · '+points+'/'+max,why])
    ];
  }
  function scene(id,data) {
    const qa = data.badge==='Junior QA Tester';
    if (id==='offer') return {
      at:6,speaker:6,goal:'Talk to Zoe',
      text:'Welcome to Quality Assessment'+(data.name?', '+data.name:'')+'! Sam wants to know how consistently we test saves. '+claim+' What can the records actually prove? Review them with Emre. I’ll check your assessment.'+(qa?'':' If you accept, you’ll spend today on my case instead of your home case.'),
      options:[
        {label:qa?'I’ll audit the records with Emre.':'I’ll ask Emre to open the case files.',to:'desk'},
        {label:'Please take this one, Zoe. I’ll check in with Sam.',to:'sam',set:{declined:true}}
      ]
    };
    if (id==='desk') return {
      at:15,speaker:15,goal:'Open the evidence files with Emre',text:claim,worksheet:true,
      options:[{label:'Submit my assessment and improvement plan',to:'sam',validate}]
    };
    const report = data.report;
    const plan = report?.assessment.plan;
    return {at:7,floor:7,speaker:7,goal:'Meet Sam on floor 7',
      ending:report?'Evidence review filed':'Review handed to Zoe',
      text:report?'Learning score: '+learningScore(report).total+'/100. Open the notebook for feedback. Your review covers '+report.scope+'. '+(report.requested?'Emre supplied the passenger log.':'The RC-43 passenger log is still open.')+
        ' Level 2 remains unrated. Your finding: '+report.finding+
        '\n'+plan.owner+' will follow up: '+plan.action+' Target: '+plan.target+'% · '+plan.review+'.':
        'Zoe will review the records. We still need evidence before we can describe how consistently teams test saves.'};
  }
  function hint(node) {
    if (node.at===6) return 'Zoe stands near the desks on the left of floor 6.';
    if (node.at===15) return 'Emre stands near the right side of floor 6, past the evidence wall.';
    return 'Sam sits at the desk in the middle of floor 7. Bring your notebook.';
  }
  const unit = {floor:6,title:'K6',start:'offer',scene,records,hint,score:report=>learningScore(report).total};
  if (typeof Missions!=='undefined') Missions.register(unit);
  else if (typeof module!=='undefined') require('./missions.js').register(unit);
  return {files,initial,claim,labels,scopes,validate,feedback,outsideScope,practices,ratings,planFields,assessmentRecords,fallback,learningScore};
})();
