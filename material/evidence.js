const EvidenceDesk = (() => {
  const desks = new WeakMap();
  function shortcuts(textarea,choices) {
    const select = document.createElement('select');
    select.className = 'quick-note';
    select.setAttribute('aria-label','Choose a starting point for '+textarea.parentElement.textContent.trim());
    select.add(new Option('Use a short answer or write your own…',''));
    for (const text of choices) select.add(new Option(text,text));
    select.onchange = ()=>{
      if (!select.value) return;
      textarea.value = select.value;
      textarea.dispatchEvent(new Event('input'));
      select.value = '';
      textarea.focus();
    };
    textarea.parentElement.before(select);
    textarea.rows = 1;
  }
  function create(submit,onAssess) {
    const root = document.createElement('section');
    root.className = 'evidence-desk';
    root.innerHTML = `
      <div class="desk-bar">
        <div>Evidence desk</div>
        <button class="brief-toggle" aria-expanded="false" aria-controls="briefing">How to assess</button>
        <span>Quality Assessment · K6</span>
      </div>
      <div id="briefing" hidden>
        <b>Assessment plan · TAMAR §3.2</b>
        Sam needs one process improvement before release. As junior QA, choose which builds to sample.
        Compare delivery and passenger pickup. Ask Emre for a missing record or report the gap.
        A checkpoint is a saved point that a player can reload. RC identifies a release candidate.
        <b>Execution · 2.4 G3</b>
        Check what ran and what the log records. Supports means a documented check for the sampled mission.
        Contradicts needs evidence of a skipped check. Use Inconclusive when the record cannot settle the question.
        <b>Implementation · 2.6 G2</b>
        Compare the written process with evidence that teams use it and follow up.
        Propose ratings, explain coverage limits and give Sam a measurable action.
        Allow about nine minutes. This practice exercise uses a fixed sample and gives feedback as you work.
      </div>
      <div class="desk-brief">
        <div class="zoe"></div>
        <div><b>Zoe · QA Lead</b><div class="claim"></div></div>
        <label>Build scope<select class="scope"></select></label>
      </div>
      <div class="desk-grid">
        <div class="files">
          <div class="file-count">Case files <output></output></div>
          <nav aria-label="Case files"></nav>
          <button class="request">+ Ask Emre for Taxi 04</button>
        </div>
        <section class="document">
          <div class="source"></div>
          <h2 tabindex="-1"></h2>
          <div class="excerpt"></div>
          <fieldset><legend>How does this record affect Zoe’s claim?</legend></fieldset>
          <label>What does this record show or leave open?
            <textarea class="reason" rows="2" maxlength="240" placeholder="Cite a detail from the record…"></textarea>
          </label>
        </section>
        <section class="summary" hidden>
          <h2 tabindex="-1">Evidence review</h2>
          <div class="findings"></div>
          <label>What can Sam conclude about the two missions?
            <textarea class="finding" rows="3" maxlength="360" placeholder="Explain the limits of the sample and any follow-up…"></textarea>
          </label>
        </section>
      </div>
      <div class="desk-foot">
        <button class="review">Review notes</button>
        <span role="status"></span>
        <button class="advance"></button>
      </div>`;
    const get = selector=>root.querySelector(selector);
    const toggle = get('.brief-toggle');
    toggle.onclick = ()=>{
      const brief = get('#briefing');
      brief.hidden = !brief.hidden;
      toggle.setAttribute('aria-expanded',String(!brief.hidden));
    };
    const scope = get('.scope');
    const reason = get('.reason');
    const finding = get('.finding');
    shortcuts(reason,[
      'The log records a reload and its outcome.',
      'The checklist refers to a rule but omits the reload.',
      'This describes intended behavior, not an observed test.',
      'The player reports a symptom. I need the studio log.',
      'This ticket lacks a retest and a build ID.',
      'The build falls outside my sample.'
    ]);
    shortcuts(finding,[
      'The sample covers delivery only. Verify passenger pickup separately.',
      'Both missions have a recorded reload. Other missions remain unverified.',
      'The records leave gaps. Request matching logs for the selected builds.'
    ]);
    const status = get('[role=status]');
    const advance = get('.advance');
    const request = get('.request');
    const review = get('.review');
    const rows = {};
    let packet = K6.initial;
    let selected = packet[0];
    let assessment;
    get('.claim').textContent = '“'+K6.claim+'”';
    for (const build of K6.scopes) scope.add(new Option(build,build));
    for (const file of K6.files) rows[file.id] = {label:'',reason:''};
    for (const label of K6.labels) {
      const choice = document.createElement('button');
      choice.textContent = label;
      choice.onclick = ()=>{
        rows[selected.id].label = label;
        rows[selected.id].scope = scope.value;
        refresh();
      };
      get('fieldset').append(choice);
    }
    function complete(file) {
      const row = rows[file.id];
      return row.scope===scope.value && row.label && row.reason.trim();
    }
    function refresh() {
      const count = packet.filter(complete).length;
      get('output').textContent = count+' / '+packet.length;
      for (const [index,button] of [...get('nav').children].entries()) {
        const file = packet[index];
        button.setAttribute('aria-current',String(file===selected));
        button.firstChild.textContent = complete(file)?'✓':file.id.slice(3);
      }
      if (selected) {
        const row = rows[selected.id];
        const activeLabel = row.scope===scope.value ? row.label : '';
        for (const button of get('fieldset').querySelectorAll('button')) {
          button.setAttribute('aria-pressed',String(activeLabel===button.textContent));
        }
        if (activeLabel) {
          status.textContent = 'Emre · '+K6.feedback(selected,scope.value,row.label);
        } else {
          status.textContent = K6.outsideScope(selected,scope.value)
            ? 'Outside this build scope. Explain the limit.' : '';
        }
        advance.textContent = count===packet.length?'Review notes →':'Next file →';
      } else {
        status.textContent = packet===K6.files?'Taxi 04 attached.':'Taxi 04 not requested. Gap recorded.';
        advance.textContent = 'Rate practices →';
      }
    }
    function openFile(file,focus=true) {
      selected = file;
      get('.document').hidden = false;
      get('.summary').hidden = true;
      review.textContent = 'Review notes';
      get('.source').textContent = [file.id,file.source,file.build].join(' · ');
      const heading = get('.document h2');
      heading.textContent = file.title;
      get('.excerpt').textContent = file.mission+' — '+file.text;
      reason.value = rows[file.id].reason;
      if (focus) heading.focus();
      refresh();
    }
    function addFile(file) {
      const button = document.createElement('button');
      const number = document.createElement('span');
      button.append(number,file.title);
      button.onclick = ()=>openFile(file);
      get('nav').append(button);
    }
    function summary() {
      selected = null;
      get('.document').hidden = true;
      get('.summary').hidden = false;
      review.textContent = 'Back to files';
      const list = get('.findings');
      list.replaceChildren();
      for (const file of packet) {
        const row = rows[file.id];
        const entry = document.createElement('div');
        const title = document.createElement('b');
        title.textContent = file.id+' · '+file.title+' · '+file.build;
        entry.append(title,complete(file)?row.label+' — '+row.reason:'Needs a classification and reason');
        list.append(entry);
      }
      get('.summary h2').focus();
      refresh();
    }
    request.onclick = ()=>{
      packet = K6.files;
      const taxi = packet.at(-1);
      addFile(taxi);
      request.hidden = true;
      openFile(taxi);
    };
    reason.oninput = ()=>{
      const wasComplete = Boolean(complete(selected));
      rows[selected.id].reason = reason.value;
      if (wasComplete!==Boolean(complete(selected))) refresh();
    };
    scope.onchange = ()=>{
      openFile(packet[0]);
      status.textContent = 'Scope changed. Recheck your labels and conclusion.';
    };
    review.onclick = ()=>selected?summary():openFile(packet[0]);
    advance.onclick = ()=>{
      if (selected) {
        if (!complete(selected)) {
          status.textContent = 'Choose a label and add a reason.';
          return;
        }
        const next = packet.slice(packet.indexOf(selected)+1).find(file=>!complete(file)) || packet.find(file=>!complete(file));
        return next?openFile(next):summary();
      }
      const missing = packet.find(file=>!complete(file));
      if (missing) {
        openFile(missing);
        status.textContent = 'Complete this record first.';
        return;
      }
      if (!finding.value.trim()) {
        status.textContent = 'Add your conclusion for Sam.';
        return finding.focus();
      }
      const report = {scope:scope.value,requested:packet===K6.files,finding:finding.value.trim(),
        rows:Object.fromEntries(packet.map(file=>[file.id,rows[file.id]]))};
      if (!assessment) {
        assessment = createAssessment(root,submit,()=>{
          root.classList.remove('assessing');
          summary();
        });
      }
      onAssess?.();
      root.classList.add('assessing');
      assessment(report,packet);
    };
    packet.forEach(addFile);
    openFile(selected,false);
    return root;
  }
  function createAssessment(root,submit,backToFiles) {
    const form = document.createElement('form');
    form.className = 'assessment';
    form.innerHTML = `
      <div class="desk-bar"><div>Rating &amp; improvement</div><span>K6-02</span></div>
      <div class="assessment-body">
        <div class="source"></div>
        <h2 tabindex="-1"></h2>
        <section class="practice">
          <div class="question"></div>
          <label>Evidence to cite<select name="evidence" required></select></label>
          <div class="citation"></div>
          <fieldset><legend>Practice achievement · TAMAR 2.0, Table 3.1</legend></fieldset>
          <label>Why does this record justify your rating?
            <textarea name="reason" maxlength="300" rows="2" required></textarea>
          </label>
        </section>
        <section class="level">
          <div class="coverage"></div>
          <label>Does the sample establish Level 2?
            <select name="level" required>
              <option value="">Choose a conclusion</option>
              <option value="achieved">Yes, Level 2 achieved</option>
              <option value="failed">No, Level 2 failed</option>
              <option value="NR">NR · Insufficient coverage to rate Level 2</option>
            </select>
          </label>
          <label>Which area limits your conclusion? What evidence would you request?
            <textarea name="limit" maxlength="300" rows="3" required></textarea>
          </label>
        </section>
        <section class="plan">
          <div>Track adoption at the next release. Calculate the percentage as count ÷ total × 100.</div>
          <label>Start with a plan
            <select name="template">
              <option value="">Build my own</option>
              <option value="logs">Checkpoint log coverage</option>
              <option value="tickets">Retest before ticket closure</option>
              <option value="reviews">Process review coverage</option>
            </select>
          </label>
          <div class="plan-fields"></div>
        </section>
        <section class="preview"></section>
      </div>
      <div class="desk-foot">
        <button type="button" class="back">Back</button>
        <span role="status"></span>
        <button class="advance" type="submit">Continue →</button>
      </div>`;
    root.append(form);
    const get = selector=>form.querySelector(selector);
    const field = name=>form.elements.namedItem(name);
    shortcuts(field('reason'),[
      'The log shows execution for one mission only.',
      'The record omits details needed to reconstruct the test.',
      'The rule is documented, but wider adoption is uncertain.',
      'Follow-up is inconsistent. I need closure records.',
      'I need more representative evidence before assigning a rating.'
    ]);
    shortcuts(field('limit'),[
      'Planning is outside scope. Request the release test plan and resource estimates.',
      'Monitoring is outside scope. Request progress reports and corrective actions.',
      'Environment coverage is missing. Request setup and readiness records.'
    ]);
    const status = get('[role=status]');
    const heading = get('h2');
    const advance = get('.advance');
    const back = get('.back');
    const sections = [...form.querySelectorAll('section')];
    const count = K6.practices.length;
    const draft = {ratings:{},plan:{}};
    let step = 0;
    let report,packet,previousPacket;
    let filed = false;
    function note(message) {
      status.textContent = 'Emre · '+message;
    }
    for (const [grade,[name,band]] of Object.entries(K6.ratings)) {
      const label = document.createElement('label');
      label.innerHTML = `<input type="radio" name="grade" required value="${grade}">
        <b>${grade}</b><span>${name}</span><small>${band}</small>`;
      label.onchange = ()=>cite();
      get('fieldset').append(label);
    }
    const areas = ['Test Policy and Strategy','Test Planning','Test Monitoring and Control',
      'Test Design and Execution','Test Environment','Implementation and Habit'];
    areas.forEach((name,index)=>{
      const area = document.createElement('div');
      const sampled = index===3 || index===5;
      area.textContent = '2.'+(index+1)+' '+name;
      const coverage = document.createElement('b');
      coverage.textContent = sampled?'Sampled':'Outside scope';
      area.append(coverage);
      get('.coverage').append(area);
    });
    const templates = {
      logs:['Missing reload records','Log reload steps and outcomes','Zoe','Missions with a reload log','Missions with checkpoints','Test logs'],
      tickets:['Unverified closure','Require a retest before closing','June','Closed tickets with retests','Closed save tickets','Support register'],
      reviews:['Unknown process adoption','Review each team’s test records','Emre','Teams with a documented review','Teams in scope','Review register']
    };
    field('template').onchange = ()=>{
      const preset = templates[field('template').value];
      if (!preset) return;
      const [gap,action,owner,numerator,denominator,source] = preset;
      const values = {gap,action,owner,numerator,denominator,source,review:'Next release review'};
      for (const [key,value] of Object.entries(values)) field(key).value = value;
      field('target').focus();
    };
    for (const [key,title] of Object.entries(K6.planFields)) {
      const label = document.createElement('label');
      label.textContent = title;
      const input = document.createElement(key==='empty'?'select':'input');
      input.name = key;
      input.required = true;
      if (key==='empty') {
        input.add(new Option('Choose how to handle an empty sample',''));
        for (const value of K6.fallback) input.add(new Option(value,value));
      } else input.maxLength = 160;
      if (key==='target') Object.assign(input,{type:'number',min:'0.01',max:'100',step:'0.01'});
      label.append(input);
      get('.plan-fields').append(label);
    }
    function cite() {
      const file = packet.find(item=>item.id===field('evidence').value);
      const row = file && report.rows[file.id];
      get('.citation').textContent = file
        ? file.text+'\nYour note · '+row.label+' — '+row.reason
        : 'Choose a record from your evidence review.';
      if (file && K6.outsideScope(file,report.scope)) {
        note('This build is outside your sample. Cite an in-scope record or explain why the practice remains NR.');
      } else {
        note(K6.ratings[field('grade').value]?.[2] || 'Judge the practice. The share of passing tests is a different measure.');
      }
    }
    field('evidence').onchange = cite;
    function levelHint() {
      const decision = field('level').value;
      note({
        achieved:'Four areas are outside scope. A few strong ratings cannot establish the whole level.',
        failed:'Missing coverage leaves the result open. What would demonstrate weak implementation?',
        NR:'An unrated area leaves the level unrated. Identify what is missing from this sample.'
      }[decision] || 'Check all six process areas before drawing a conclusion.');
    }
    field('level').onchange = levelHint;
    function saveDraft() {
      if (step<count) {
        const id = K6.practices[step].id;
        draft.ratings[id] = {grade:field('grade').value,evidence:field('evidence').value,reason:field('reason').value.trim()};
      } else if (step===count) {
        draft.level = field('level').value;
        draft.limit = field('limit').value.trim();
      } else if (step===count+1) {
        for (const key of Object.keys(K6.planFields)) draft.plan[key] = field(key).value.trim();
      }
    }
    function showStep() {
      const page = Math.max(0,step-count+1);
      sections.forEach((section,index)=>{
        section.hidden = index!==page;
        for (const input of section.querySelectorAll('input,textarea,select')) input.disabled = section.hidden;
      });
      get('.source').textContent = report.scope+' · Step '+(step+1)+' of '+(count+3);
      back.textContent = step===0?'Edit evidence':'Back';
      advance.textContent = 'Continue →';
      if (step<count) {
        const practice = K6.practices[step];
        const item = draft.ratings[practice.id];
        heading.textContent = practice.id+' · '+practice.title;
        get('.question').textContent = practice.question;
        field('evidence').value = item?.evidence || '';
        field('reason').value = item?.reason || '';
        for (const radio of field('grade')) radio.checked = radio.value===item?.grade;
        cite();
      } else if (step===count) {
        heading.textContent = 'Level 2 coverage';
        levelHint();
      } else if (step===count+1) {
        heading.textContent = 'Next release · Improvement plan';
        advance.textContent = 'Preview report →';
        note('Name a gap in your review. Who will check the change, when and against which records?');
      } else {
        heading.textContent = 'Practice assessment · Indicative findings';
        const preview = get('.preview');
        preview.replaceChildren();
        for (const [title,value] of [['Evidence review',report.finding],...K6.assessmentRecords(report)]) {
          const row = document.createElement('div');
          const label = document.createElement('b');
          label.textContent = title;
          row.append(label,value);
          preview.append(row);
        }
        advance.textContent = submit?'Send to Sam':'File report';
        note('Check the citations and the adoption target before filing.');
      }
      heading.focus({preventScroll:true});
      get('.assessment-body').scrollTop = 0;
      (root.closest('dialog') || document.scrollingElement).scrollTop = 0;
    }
    back.onclick = ()=>{
      saveDraft();
      if (!step) return backToFiles();
      step--;
      showStep();
    };
    form.onsubmit = event=>{
      event.preventDefault();
      if (filed) return location.reload();
      for (const input of form.querySelectorAll('textarea:enabled,input[type=text]:enabled,input:not([type]):enabled')) {
        if (!input.value.trim()) {
          note('Please complete the highlighted field.');
          return input.focus();
        }
      }
      saveDraft();
      if (step<count) {
        const rating = draft.ratings[K6.practices[step].id];
        const evidence = packet.find(file=>file.id===rating.evidence);
        if (rating.grade!=='NR' && K6.outsideScope(evidence,report.scope)) {
          cite();
          return field('evidence').focus();
        }
      }
      if (step===count) {
        draft.firstLevel ??= draft.level;
        if (draft.level!=='NR') {
          levelHint();
          return field('level').focus();
        }
      }
      if (step<count+2) {
        step++;
        return showStep();
      }
      if (!K6.validate(report)) return note('Review the fields before filing.');
      if (submit) return submit(report);
      const score = K6.learningScore(report);
      heading.textContent = 'Learning score · '+score.total+'/100';
      const results = document.createElement('section');
      results.className = 'score-card';
      for (const [title,points,max,why] of score.parts) {
        const entry = document.createElement('div');
        const label = document.createElement('b');
        label.textContent = title+' · '+points+'/'+max;
        entry.append(label,why);
        results.append(entry);
      }
      get('.preview').prepend(results);
      get('.preview').scrollTop = 0;
      get('.assessment-body').scrollTop = 0;
      heading.focus();
      filed = true;
      back.hidden = true;
      status.textContent = 'Report filed.';
      advance.textContent = 'Start again';
    };
    return (review,files)=>{
      const snapshot = JSON.stringify(review);
      if (previousPacket && previousPacket!==snapshot) {
        for (const item of Object.values(draft.ratings)) {
          item.grade = '';
          const cited = files.find(f=>f.id===item.evidence);
          if (item.evidence && (!cited || K6.outsideScope(cited, review.scope))) item.evidence = '';
        }
        draft.level = '';
        draft.firstLevel = undefined;
        field('level').value = '';
      }
      previousPacket = snapshot;
      report = {...review,assessment:draft};
      packet = files;
      const select = field('evidence');
      select.replaceChildren(new Option('Choose a record',''));
      for (const file of files) select.add(new Option(file.id+' · '+file.title+' · '+file.build,file.id));
      step = 0;
      showStep();
    };
  }
  function open(panel,story,submit) {
    if (!desks.has(story)) desks.set(story,create(submit,()=>{story.assessing=true}));
    const desk = desks.get(story);
    panel.querySelector('.evidence-desk')?.remove();
    panel.append(desk);
    desk.querySelector(desk.classList.contains('assessing')?'.assessment h2':'.scope').focus({preventScroll:true});
  }
  document.getElementById('standalone')?.append(create());
  return {open};
})();
