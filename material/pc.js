// Popstar OS 98: retro CRT workstation with a draggable multi-window Windows 98 desktop.
const DesktopPC = (() => {
  const $ = id => document.getElementById(id);
  const { floors } = Studio;

  const apps = [
    { id: 'computer', label: 'My Computer', w: 460, h: 290,
      icon: '<rect x="3" y="4" width="18" height="13" fill="#c7d5e0" stroke="#1e2238" stroke-width="1.5"/><rect x="5" y="6" width="14" height="9" fill="#1b6da8"/><rect x="8" y="17" width="8" height="2" fill="#8b95a5"/><rect x="5" y="19" width="14" height="2.2" fill="#b4bcc8" stroke="#1e2238" stroke-width="1"/>' },
    { id: 'vscode', label: 'VS Code', w: 720, h: 410,
      icon: '<path d="M16.8 2.6 9 9.8 4.8 6.6 3 7.5v9l1.8.9L9 14.2l7.8 7.2 3.7-1.8V4.4Z" fill="#2489ca" stroke="#10304f" stroke-width="1"/><path d="M16.8 7 12 12l4.8 5Z" fill="#0b4f87"/>' },
    { id: 'browser', label: 'Popstar Net', w: 620, h: 390,
      icon: '<circle cx="12" cy="12" r="8.5" fill="#4aa8ff" stroke="#1e2238" stroke-width="1.5"/><path d="M4.5 12h15M12 3.5c2.6 2.3 2.6 14.7 0 17M12 3.5c-2.6 2.3-2.6 14.7 0 17" fill="none" stroke="#fff9d6" stroke-width="1.4"/><path d="M5 17c3.5-5 10-8 14.5-9.5" fill="none" stroke="#ffd447" stroke-width="1.8"/>' },
    { id: 'notepad', label: 'Notepad', w: 400, h: 270,
      icon: '<rect x="5" y="3" width="14" height="18" fill="#fffbe6" stroke="#1e2238" stroke-width="1.5"/><rect x="5" y="3" width="14" height="3.5" fill="#4086b5"/><path d="M8 10h8M8 13.5h8M8 17h5" stroke="#36465d" stroke-width="1.5"/>' },
    { id: 'inbox', label: 'Inbox', w: 580, h: 340,
      icon: '<rect x="3" y="5.5" width="18" height="13" fill="#ffe48f" stroke="#1e2238" stroke-width="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5" fill="none" stroke="#1e2238" stroke-width="1.5"/>' },
    { id: 'photos', label: 'Photo viewer', w: 660, h: 420,
      icon: '<rect x="3" y="4" width="18" height="16" fill="#e9f5ff" stroke="#1e2238" stroke-width="1.5"/><circle cx="8" cy="9" r="1.8" fill="#ff9f43"/><path d="M4.5 18 9.5 12l3.5 3.5 2.5-2.5L19.5 18Z" fill="#2d9d6b"/>' },
    { id: 'music', label: 'Winamp', w: 450, h: 400,
      icon: '<rect x="3" y="4" width="18" height="16" fill="#252942" stroke="#121426" stroke-width="1.5"/><rect x="5" y="6" width="14" height="5" fill="#133d38"/><path d="M6.5 9.5V7.5m2.5 2V6.8m2.5 2.7V8m2.5 1.5V6.5m2.5 3V7.6" stroke="#5bf5c8" stroke-width="1.3"/><circle cx="8" cy="15.5" r="2" fill="#f7be4d"/><circle cx="16" cy="15.5" r="2" fill="#f7be4d"/>' },
    { id: 'trash', label: 'Recycle Bin', w: 490, h: 310,
      iconFull: '<path d="M6 7h12l-1.2 13H7.2Z" fill="#bfc8d4" stroke="#1e2238" stroke-width="1.5"/><path d="M5 7h14M9 5h6" stroke="#1e2238" stroke-width="1.6"/><path d="M8.5 6.5c1-2 3-2.5 4.2-.8 1-1.3 2.5-.8 3.2.8Z" fill="#fff4c4" stroke="#1e2238" stroke-width="1"/><path d="M10 10v7m4-7v7" stroke="#536073" stroke-width="1.3"/>',
      iconEmpty: '<path d="M6 7h12l-1.2 13H7.2Z" fill="#d9e0ea" stroke="#1e2238" stroke-width="1.5"/><path d="M5 7h14M9 5h6" stroke="#1e2238" stroke-width="1.6"/><path d="M10 10v7m4-7v7" stroke="#6f7c8f" stroke-width="1.3"/>' },
    { id: 'calc', label: 'Calculator', w: 250, h: 300,
      icon: '<rect x="5" y="3" width="14" height="18" rx="1.5" fill="#d4d8df" stroke="#1e2238" stroke-width="1.5"/><rect x="7" y="5" width="10" height="4" fill="#1c3d2d"/><path d="M7.5 12h2M11 12h2M14.5 12h2M7.5 15h2M11 15h2M14.5 15h2M7.5 18h2M11 18h5.5" stroke="#2c3548" stroke-width="1.6"/>' },
    { id: 'paint', label: 'Paint', w: 540, h: 380,
      icon: '<rect x="3" y="4" width="18" height="15" fill="#fff" stroke="#1e2238" stroke-width="1.5"/><circle cx="8" cy="10" r="2" fill="#e5484d"/><circle cx="13" cy="8.5" r="2" fill="#f7b924"/><circle cx="15.5" cy="13" r="2" fill="#2d9d6b"/><path d="m14 17 5-5 1.5 1.5-5 5Z" fill="#4aa8ff" stroke="#1e2238" stroke-width="1"/>' },
    { id: 'mines', label: 'Minesweeper', w: 300, h: 350,
      icon: '<rect x="3" y="3" width="18" height="18" fill="#c0c0c0" stroke="#1e2238" stroke-width="1.5"/><circle cx="12" cy="12" r="4.5" fill="#1e2238"/><path d="M12 5.5v13M5.5 12h13M7.5 7.5l9 9M16.5 7.5l-9 9" stroke="#1e2238" stroke-width="1.5"/><circle cx="10.5" cy="10.5" r="1.2" fill="#fff"/>' }
  ];

  const titles = {
    computer: 'My Computer', vscode: 'Visual Studio Code \u2014 GrandTestAuto', browser: 'Popstar Net',
    notepad: 'Untitled - Notepad', inbox: 'Studio Mail - Inbox', photos: 'Photo viewer', music: 'Winamp',
    trash: 'Recycle Bin', calc: 'Calculator', paint: 'untitled - Paint', mines: 'Minesweeper'
  };

  const vscFiles = [
    { name: 'mission_checkpoint.cpp', dir: 'src', lines: [
      '// Grand Test Auto \u00b7 Port delivery and checkpoint recovery',
      '#include "mission_state.h"',
      '#include "hud_map.h"',
      '',
      'void OnCheckpointLoaded(const SaveSlot& slot, MissionState& state) {',
      '  state.cargo = slot.savedCargo;       // The box stays in the car',
      '  state.playerPos = slot.playerPos;',
      '',
      '  // BUG (RC-42): the map pin is cleared before the save is restored',
      '  HudMap::ClearObjectivePin();',
      '  HudMap::RefreshObjectivePin(slot.missionId);   // RC-43 fix by Iris',
      '}'],
      output: 'RC-42: Cargo restored, depot pin MISSING.\nRC-43: Cargo restored, depot pin VISIBLE (14 ms normal / 22 ms harbor rush).' },
    { name: 'depot_trigger.cpp', dir: 'src', lines: [
      '// Delivery zone check for Dock 17 and Garage 18',
      'bool TryCompleteDelivery(Player& p, MissionState& state) {',
      '  if (!p.HasCargo("port_box")) return false;',
      '',
      '  // Garage 18 saves after an alternate route flag, so after a reload',
      '  // state.activeStep stays STEP_NONE on RC-42 and RC-43.',
      '  if (state.activeStep != STEP_DELIVER_TO_DEPOT) {',
      '    return false;   // The depot rejects the box',
      '  }',
      '  AwardMissionClear(state);',
      '  return true;',
      '}'],
      output: 'Dock 17: activeStep intact -> depot ACCEPTS the box.\nGarage 18 (RC-43): activeStep == STEP_NONE -> depot REJECTS the box. Needs RC-44.' },
    { name: 'checkpoint_test.cpp', dir: 'tests', lines: [
      '#include "test_harness.h"',
      '',
      'TEST(Checkpoint, PinReturnsAfterLoad) {',
      '  LoadSave("Dock 17");',
      '  EXPECT_TRUE(HudMap::HasObjectivePin());       // fails on RC-42',
      '}',
      '',
      'TEST(Checkpoint, DepotAcceptsBoxAfterLoad) {',
      '  LoadSave("Garage 18");',
      '  DriveToDepot();',
      '  EXPECT_TRUE(MissionState::Delivered());       // fails on RC-43',
      '}',
      '// TODO: add the Taxi 04 passenger reload test'],
      output: 'checkpoint_test: 1 passed, 1 failed\n  FAILED DepotAcceptsBoxAfterLoad (Garage 18, RC-43)' },
    { name: 'README_RC43.md', dir: '', lines: [
      '# RC-43 patch notes (Engineering & Art)',
      '- Restores the objective map pin after a checkpoint load.',
      '- Open question: does Garage 18 restore activeStep?',
      '- Budget: 16.7 ms a frame (60 FPS), pin within 1.0 s.',
      '- Harbor rush hour trace: 22 ms a frame, pin at 2.4 s.'],
      output: 'Checklist: compare the change with the K1 rule (box kept, pin visible, mission advances).' }
  ];
  const vscDiffs = [
    { file: 0, label: 'RC-43 \u00b7 Iris (staged)', rows: [
      ['ctx', '@@ void OnCheckpointLoaded(...) @@'],
      ['ctx', '   state.cargo = slot.savedCargo;'],
      ['ctx', '   HudMap::ClearObjectivePin();'],
      ['add', '+  HudMap::RefreshObjectivePin(slot.missionId);   // restore the map marker'],
      ['ctx', ' }']] },
    { file: 1, label: 'RC-44 idea (unstaged)', rows: [
      ['ctx', '@@ bool TryCompleteDelivery(...) @@'],
      ['ctx', '   if (!p.HasCargo("port_box")) return false;'],
      ['add', '+  RestoreActiveStep(state, slot);          // proposed: keep the delivery step'],
      ['del', '-  if (state.activeStep != STEP_NONE) return false;'],
      ['add', '+  if (state.activeStep != STEP_DELIVER_TO_DEPOT) return false;'],
      ['ctx', '   AwardMissionClear(state);']] }
  ];
  const vscProblems = [
    { file: 1, line: 6, text: 'depot_trigger.cpp:7  activeStep is not restored after a Garage 18 reload' },
    { file: 2, line: 12, text: 'checkpoint_test.cpp:12  Missing test: Taxi 04 passenger reload' }
  ];

  const searchIndex = [
    { keys: ['checkpoint', 'save', 'pin', 'gta', 'bug', 'rc-42', 'rc-43', 'rc-44'], tab: 'wiki',
      title: 'Grand Test Auto \u2014 Checkpoint Regression Tracker', url: 'http://intranet.popstar.local/builds/rc-43',
      desc: 'Playtesters lost the depot pin after reloading Dock 17 and Garage 18. RC-43 restores the pin. Verify delivery completion separately.' },
    { keys: ['tmmi', 'tamar', 'policy', 'audit', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6'], tab: 'wiki',
      title: 'Popstar TMMi v2.0 and TAMAR Pocket Reference', url: 'http://intranet.popstar.local/qa/tmmi-guide',
      desc: 'Level 2: 2.1 Policy, 2.2 Planning, 2.3 Monitoring, 2.4 Execution, 2.5 Environment, 2.6 Habit. Level 3: Support and Engineering.' },
    { keys: ['rosie', 'cookie', 'cafe', 'lunch', 'coffee', 'sandwich', 'salad'], tab: 'news',
      title: 'Rosie\u2019s Caf\u00e9 \u2014 Today\u2019s Menu (Floor G)', url: 'http://intranet.popstar.local/cafe/menu',
      desc: 'Filter coffee is free! Espresso 3 cr, Latte 5 cr, Apple cookie 2 cr, Salad 6 cr, Cheese sandwich 7 cr (includes a cold drink).' },
    { keys: ['garage', 'dock', 'taxi', 'ozan', 'kit'], tab: 'tickets',
      title: 'Zendesk Queue \u2014 SUP-208 and SUP-211', url: 'http://zendesk.popstar.local/queue',
      desc: 'SUP-208 (Kit, Dock 17) delivered from memory. SUP-211 (Ozan, Garage 18) was rejected at the depot gate.' },
    { keys: ['star', 'hopper', 'arcade', 'game', 'score', 'radio', 'music', 'winamp'], tab: 'news',
      title: 'Star Hopper Leaderboard and Popstar Radio', url: 'http://intranet.popstar.local/arcade',
      desc: '12 waves, 3 shields. Catch six stars in one run for an award. Tune Winamp to Neon Coast FM while you play.' }
  ];

  const deletedFiles = [
    { name: 'checkpoint_rule_FINAL_v2_REAL.doc', size: '14 KB', date: '08:42',
      preview: 'Draft: \u201cMissions should probably work after loading.\u201d Rejected by Leo: too vague to pass or fail.' },
    { name: 'RC-41_do_not_ship.zip', size: '418 MB', date: 'Yesterday',
      preview: 'Archived build from before the harbor lighting pass. Missing the checkpoint save manifest.' },
    { name: 'rosie_secret_cookie_recipe.txt', size: '2 KB', date: 'Monday',
      preview: 'Warm spiced apples, brown butter and one extra pinch of cinnamon. Keep it away from Production!' },
    { name: 'retest_not_needed_trust_me.log', size: '1 KB', date: '09:05',
      preview: '\u201cIt compiled on my machine and runs at 71 FPS!\u201d Zoe\u2019s note: never close a ticket without retesting the fix.' }
  ];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function svgIcon(paths) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths;
    return svg;
  }
  function button(label, className, onclick) {
    const b = el('button', className, label);
    b.type = 'button';
    b.onclick = onclick;
    return b;
  }
  function clock(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
    const s = Math.floor(seconds);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function highlight(line) {
    const frag = document.createDocumentFragment();
    const token = /(\/\/.*$)|("[^"]*")|(#\w+)|\b(void|bool|const|if|return|struct|else|auto|int|true|false)\b|\b([A-Z][A-Za-z0-9_]*(?:::[A-Za-z_]+)?)\b|(\b\d+\b)/g;
    let last = 0, m;
    const put = (text, cls) => {
      if (!text) return;
      if (!cls) frag.append(document.createTextNode(text));
      else frag.append(el('span', cls, text));
    };
    while ((m = token.exec(line))) {
      put(line.slice(last, m.index));
      put(m[0], m[1] ? 'tk-com' : m[2] ? 'tk-str' : m[3] ? 'tk-pre' : m[4] ? 'tk-key' : m[5] ? 'tk-type' : 'tk-num');
      last = m.index + m[0].length;
    }
    put(line.slice(last));
    if (!line) frag.append(document.createTextNode(' '));
    return frag;
  }

  function connect({ state, show, close, chime, refresh }) {
    const radio = MediaHub.radio, photos = MediaHub.photos;
    let wins = [], zTop = 10, activeId = null, startOpen = false, active = false;
    let toastMsg = '', noteDraft = null, focusNote = false;
    const vsc = { view: 'explorer', sideOpen: true, open: [0, 1], active: 0, diff: null, panel: 'problems', term: 'Ready. Press Run to execute a check.', query: '' };
    let browserTab = 'search', searchQuery = '', searchResults = searchIndex.slice(0, 3);
    let trashIdx = 0, mailIdx = 0, mailCompose = false;
    const sentMail = [];
    const ph = { album: 'concept', idx: 0, zoom: false, slide: false, filter: 'none', rot: 0 };
    const calc = { display: '0', acc: null, op: null, fresh: true };
    const paint = { color: '#28263f', size: 4, tool: 'brush', data: null };
    const mines = { grid: null, over: false, won: false, flagMode: false };
    let slideTimer = 0, vizId = 0, vizLast = 0;

    radio.onChange(() => { if (active && wins.some(w => w.id === 'music')) render(); });

    const has = id => wins.some(w => w.id === id && !w.min);
    const appOf = id => apps.find(a => a.id === id);
    const reduced = () => $('game').classList.contains('still');
    function syncTitle() {
      $('caption').textContent = 'Popstar OS 98';
      $('heading').textContent = activeId ? titles[activeId] : 'Popstar OS';
    }
    function showToast(message) {
      toastMsg = message;
      render();
      setTimeout(() => {
        if (toastMsg === message) { toastMsg = ''; document.querySelector('.win98-toast')?.remove(); }
      }, 2600);
    }

    // ---------------------------------------------------------- Window manager
    function applyFocus() {
      for (const node of document.querySelectorAll('#contents .win98-window')) {
        const w = wins.find(x => x.id === node.dataset.id);
        if (!w) continue;
        node.style.zIndex = w.z;
        node.classList.toggle('inactive', activeId !== w.id);
        node.classList.toggle('minimized', w.min);
      }
      for (const tab of document.querySelectorAll('#contents .win98-task-tab')) {
        tab.classList.toggle('active', tab.dataset.id === activeId);
      }
    }
    function focusWin(id) {
      const w = wins.find(x => x.id === id);
      if (!w) return;
      w.z = ++zTop;
      w.min = false;
      activeId = id;
      applyFocus();
    }
    function nextActive() {
      const top = wins.filter(w => !w.min).sort((a, b) => b.z - a.z)[0];
      activeId = top ? top.id : null;
    }
    function openApp(id) {
      startOpen = false;
      let w = wins.find(x => x.id === id);
      if (!w) {
        const app = appOf(id), n = wins.length;
        w = { id, x: 12 + n * 26, y: 8 + n * 22, w: app.w, h: app.h, z: 0, min: false, max: false };
        wins.push(w);
        if (id === 'notepad') { noteDraft = state.explore.note; focusNote = true; }
      }
      focusWin(id);
      render();
    }
    function closeWin(id) {
      wins = wins.filter(w => w.id !== id);
      if (id === 'notepad') noteDraft = null;
      if (id === 'photos') { ph.slide = false; clearInterval(slideTimer); }
      if (activeId === id) nextActive();
      render();
    }
    function snapshotFocus() {
      const node = document.activeElement;
      const win = node?.closest?.('#contents .win98-window');
      if (!win) return null;
      const list = [...win.querySelectorAll('button,input,select,textarea')];
      return { id: win.dataset.id, index: list.indexOf(node) };
    }
    function restoreFocus(snap) {
      if (snap && snap.index >= 0) {
        const win = document.querySelector('#contents .win98-window[data-id="' + snap.id + '"]');
        const target = win && [...win.querySelectorAll('button,input,select,textarea')][snap.index];
        if (target) { target.focus({ preventScroll: true }); return; }
      }
      const win = document.querySelector('#contents .win98-window:not(.inactive):not(.minimized)');
      (win?.querySelector('.win98-body button, .win98-body input, .win98-body textarea') || document.querySelector('#contents .win98-icon') || $('close'))
        .focus({ preventScroll: true });
    }
    function clampAll(desktop) {
      const dw = desktop.clientWidth, dh = desktop.clientHeight;
      for (const node of desktop.querySelectorAll('.win98-window')) {
        const w = wins.find(x => x.id === node.dataset.id);
        if (!w || w.max) continue;
        const ww = node.offsetWidth, wh = node.offsetHeight;
        w.x = Math.max(0, Math.min(w.x, dw - ww));
        w.y = Math.max(0, Math.min(w.y, dh - wh));
        node.style.left = w.x + 'px';
        node.style.top = w.y + 'px';
      }
    }
    function drag(bar, node, w) {
      bar.onpointerdown = e => {
        if (e.target.closest('button') || w.max) return;
        focusWin(w.id);
        const sx = e.clientX, sy = e.clientY, ox = w.x, oy = w.y;
        const desk = node.parentElement;
        bar.setPointerCapture(e.pointerId);
        bar.classList.add('dragging');
        bar.onpointermove = ev => {
          w.x = Math.max(0, Math.min(ox + ev.clientX - sx, desk.clientWidth - node.offsetWidth));
          w.y = Math.max(0, Math.min(oy + ev.clientY - sy, desk.clientHeight - node.offsetHeight));
          node.style.left = w.x + 'px';
          node.style.top = w.y + 'px';
        };
        const end = () => { bar.onpointermove = null; bar.onpointerup = null; bar.onlostpointercapture = null; bar.classList.remove('dragging'); };
        bar.onpointerup = end;
        bar.onlostpointercapture = end;
      };
    }
    function resize(handle, node, w) {
      handle.onpointerdown = e => {
        if (w.max) return;
        e.stopPropagation();
        focusWin(w.id);
        const sx = e.clientX, sy = e.clientY, ow = node.offsetWidth, oh = node.offsetHeight;
        const desk = node.parentElement;
        handle.setPointerCapture(e.pointerId);
        handle.onpointermove = ev => {
          w.w = Math.max(240, Math.min(ow + ev.clientX - sx, desk.clientWidth - w.x));
          w.h = Math.max(190, Math.min(oh + ev.clientY - sy, desk.clientHeight - w.y));
          node.style.width = w.w + 'px';
          node.style.height = w.h + 'px';
        };
        const end = () => { handle.onpointermove = null; handle.onpointerup = null; handle.onlostpointercapture = null; };
        handle.onpointerup = end;
        handle.onlostpointercapture = end;
      };
    }
    function buildWindow(w) {
      const app = appOf(w.id);
      const icon = app.icon || (state.explore.trash ? app.iconEmpty : app.iconFull);
      const node = el('section', 'win98-window win-' + w.id + (w.max ? ' maximized' : '') + (activeId === w.id ? '' : ' inactive') + (w.min ? ' minimized' : ''));
      node.dataset.id = w.id;
      node.setAttribute('role', 'group');
      node.setAttribute('aria-label', titles[w.id]);
      node.style.cssText = 'left:' + w.x + 'px;top:' + w.y + 'px;width:' + w.w + 'px;height:' + w.h + 'px;z-index:' + w.z;
      node.onpointerdown = () => { if (activeId !== w.id) focusWin(w.id); };
      const bar = el('div', 'win98-titlebar');
      const left = el('div', 'win98-title-left');
      left.append(svgIcon(icon), el('span', '', titles[w.id]));
      const controls = el('div', 'win98-controls');
      const min = button('_', 'win98-ctrl', () => { chime(460); w.min = true; nextActive(); render(); });
      min.title = 'Minimize';
      min.setAttribute('aria-label', 'Minimize ' + titles[w.id]);
      const max = button(w.max ? '\u2750' : '\u25a1', 'win98-ctrl', () => { chime(500); w.max = !w.max; render(); });
      max.title = w.max ? 'Restore' : 'Maximize';
      max.setAttribute('aria-label', (w.max ? 'Restore ' : 'Maximize ') + titles[w.id]);
      const x = button('\u00d7', 'win98-ctrl close-x', () => { chime(460); closeWin(w.id); });
      x.title = 'Close';
      x.setAttribute('aria-label', 'Close ' + titles[w.id]);
      controls.append(min, max, x);
      bar.append(left, controls);
      bar.ondblclick = e => { if (!e.target.closest('button')) { w.max = !w.max; render(); } };
      drag(bar, node, w);
      const body = el('div', 'win98-body');
      builders[w.id](body);
      const handle = el('div', 'win98-resize');
      handle.setAttribute('aria-hidden', 'true');
      resize(handle, node, w);
      node.append(bar, body, handle);
      return node;
    }

    // ------------------------------------------------------------------- Apps
    function renderComputer(body) {
      const hero = el('div', 'pc-sys-hero');
      const pic = el('canvas', 'pc-sys-avatar');
      Cast.portrait(pic, state.player.id, true, Wardrobe.look(state.day.wardrobe));
      const info = el('div', 'pc-sys-info');
      info.append(
        el('b', '', 'Popstar OS 98 \u00b7 Workstation #' + ((state.role?.[1] || 0) + 104)),
        el('div', '', 'User: ' + (state.name || 'Junior') + ' \u00b7 ' + (state.role ? state.role[0] : 'Visitor')),
        el('div', '', 'Studio clock: ' + Life.timeLabel(state.elapsed) + ' \u00b7 Energy: ' + Math.round(state.day.energy) + '%'),
        el('div', '', 'Active case: ' + (state.story ? state.story.unit.title + ' (' + (state.story.node.ending ? 'Completed' : state.story.node.goal) + ')' : 'None started yet')));
      hero.append(pic, info);
      const drives = el('div', 'pc-drives');
      for (const [name, sub, stat] of [['C:\\POPSTAR_OS', 'System and apps', '68% free'], ['D:\\GTA_BUILDS', 'DEV-41, RC-42, RC-43', '1.4 GB'],
        ['E:\\SAVES', 'Dock 17, Garage 18, Taxi 04', state.explore.found.length + '/8 keepsakes']]) {
        const d = el('div', 'pc-drive');
        d.append(el('b', '', name), el('span', '', sub), el('small', '', stat));
        drives.append(d);
      }
      const wall = el('div', 'pc-wall');
      wall.append(el('b', '', 'Desktop background'));
      const row = el('div', 'pc-wall-row');
      for (const [key, [label]] of Object.entries(photos.presets)) {
        row.append(button(label, 'win98-btn', () => {
          chime(620);
          state.explore.pcWallpaper = 'preset:' + key;
          refresh();
          render();
        }));
      }
      wall.append(row);
      body.append(hero, drives, wall);
    }

    function renderVSCode(body) {
      const shell = el('div', 'vsc-shell');
      const bench = el('div', 'vsc-bench');
      bench.classList.toggle('no-side', !vsc.sideOpen);
      const act = el('div', 'vsc-activity');
      for (const [view, label, glyph, badge] of [['explorer', 'Explorer', '\u2630'], ['search', 'Search', '\u2315'], ['scm', 'Source Control', '\u2442', '2'], ['run', 'Run and Debug', '\u25b7']]) {
        const b = button(glyph, 'vsc-act' + (vsc.view === view && vsc.sideOpen ? ' on' : ''), () => {
          chime(560);
          if (vsc.view === view) vsc.sideOpen = !vsc.sideOpen;
          else { vsc.view = view; vsc.sideOpen = true; }
          render();
        });
        b.title = label;
        b.setAttribute('aria-label', label);
        if (badge) b.append(el('em', 'vsc-badge', badge));
        act.append(b);
      }
      const side = el('div', 'vsc-side');
      const openFile = idx => {
        if (!vsc.open.includes(idx)) vsc.open.push(idx);
        vsc.active = idx;
        vsc.diff = null;
        render();
      };
      if (vsc.view === 'explorer') {
        side.append(el('div', 'vsc-side-title', 'EXPLORER'), el('div', 'vsc-folder', '\u25be GRANDTESTAUTO'));
        vscFiles.forEach((f, i) => {
          const b = button((f.dir ? f.dir + '/' : '') + f.name, 'vsc-file' + (vsc.active === i && vsc.diff == null ? ' on' : ''), () => { chime(600); openFile(i); });
          side.append(b);
        });
      } else if (vsc.view === 'search') {
        side.append(el('div', 'vsc-side-title', 'SEARCH'));
        const input = document.createElement('input');
        input.className = 'vsc-search';
        input.placeholder = 'Search (activeStep, Garage 18...)';
        input.value = vsc.query;
        input.setAttribute('aria-label', 'Search files');
        const results = el('div', 'vsc-results');
        const fill = () => {
          results.replaceChildren();
          const q = vsc.query.trim().toLowerCase();
          if (!q) return;
          let count = 0;
          vscFiles.forEach((f, fi) => f.lines.forEach((line, li) => {
            if (count < 12 && line.toLowerCase().includes(q)) {
              count++;
              const r = button(f.name + ':' + (li + 1) + '  ' + line.trim(), 'vsc-hit', () => { chime(600); openFile(fi); });
              results.append(r);
            }
          }));
          if (!count) results.append(el('div', 'vsc-none', 'No results.'));
        };
        input.oninput = () => { vsc.query = input.value; fill(); };
        fill();
        side.append(input, results);
      } else if (vsc.view === 'scm') {
        side.append(el('div', 'vsc-side-title', 'SOURCE CONTROL'), el('div', 'vsc-folder', 'CHANGES (2)'));
        vscDiffs.forEach((d, i) => {
          const f = vscFiles[d.file];
          const b = button('M  ' + f.name, 'vsc-file' + (vsc.diff === i ? ' on' : ''), () => { chime(600); vsc.diff = i; render(); });
          b.title = d.label;
          side.append(b, el('small', 'vsc-hint', d.label));
        });
      } else {
        side.append(el('div', 'vsc-side-title', 'RUN AND DEBUG'));
        side.append(button('\u25b6 Run Build Check', 'vsc-run', () => {
          chime(587, 784);
          vsc.panel = 'terminal';
          vsc.term = '$ check-build --file ' + vscFiles[vsc.active].name + '\n' + vscFiles[vsc.active].output;
          render();
        }));
        side.append(button('\u25b6 Run Checkpoint Suite', 'vsc-run', () => {
          chime(587, 784);
          vsc.panel = 'terminal';
          vsc.term = '$ ctest -R Checkpoint\n' + vscFiles[2].output;
          render();
        }));
      }

      const editor = el('div', 'vsc-editor');
      const tabs = el('div', 'vsc-tabs');
      for (const idx of vsc.open) {
        const t = el('div', 'vsc-tab' + (vsc.active === idx && vsc.diff == null ? ' on' : ''));
        t.append(button(vscFiles[idx].name, 'vsc-tab-name', () => { chime(600); vsc.active = idx; vsc.diff = null; render(); }),
          (() => {
            const x = button('\u00d7', 'vsc-tab-x', () => {
              vsc.open = vsc.open.filter(n => n !== idx);
              if (!vsc.open.length) vsc.open = [0];
              if (vsc.active === idx) vsc.active = vsc.open[0];
              render();
            });
            x.setAttribute('aria-label', 'Close ' + vscFiles[idx].name);
            return x;
          })());
        tabs.append(t);
      }
      if (vsc.diff != null) tabs.append(el('div', 'vsc-tab on', vscFiles[vscDiffs[vsc.diff].file].name + ' (Working Tree)'));
      const file = vscFiles[vsc.diff != null ? vscDiffs[vsc.diff].file : vsc.active];
      const crumbs = el('div', 'vsc-crumbs', 'grandtestauto  \u203a  ' + (file.dir ? file.dir + '  \u203a  ' : '') + file.name);
      const core = el('div', 'vsc-core');
      const code = el('pre', 'vsc-code');
      if (vsc.diff != null) {
        for (const [kind, text] of vscDiffs[vsc.diff].rows) {
          const row = el('div', 'vsc-line diff-' + kind);
          row.append(el('span', 'vsc-ln', kind === 'add' ? '+' : kind === 'del' ? '\u2212' : ' '), el('code'));
          row.lastChild.append(highlight(text.slice(1)));
          code.append(row);
        }
      } else {
        file.lines.forEach((line, i) => {
          const row = el('div', 'vsc-line' + (/BUG|TODO|rejects|fails/i.test(line) ? ' warn' : ''));
          row.append(el('span', 'vsc-ln', String(i + 1)), el('code'));
          row.lastChild.append(highlight(line));
          code.append(row);
        });
      }
      const mini = el('div', 'vsc-minimap');
      mini.setAttribute('aria-hidden', 'true');
      for (const line of file.lines) {
        const bar = el('i');
        bar.style.width = Math.min(60, 4 + line.length * .7) + 'px';
        bar.className = /\/\//.test(line) ? 'mm-com' : /(void|bool|if|return)/.test(line) ? 'mm-key' : '';
        mini.append(bar);
      }
      core.append(code, mini);

      const panel = el('div', 'vsc-panel');
      const ptabs = el('div', 'vsc-ptabs');
      for (const [id, label] of [['problems', 'PROBLEMS (2)'], ['terminal', 'TERMINAL']]) {
        ptabs.append(button(label, 'vsc-ptab' + (vsc.panel === id ? ' on' : ''), () => { chime(560); vsc.panel = id; render(); }));
      }
      ptabs.append(button('\u25b6 Run Build Check', 'vsc-run small', () => {
        chime(587, 784);
        vsc.panel = 'terminal';
        vsc.term = '$ check-build --file ' + vscFiles[vsc.active].name + '\n' + vscFiles[vsc.active].output;
        render();
      }));
      const pbody = el('div', 'vsc-pbody');
      if (vsc.panel === 'problems') {
        for (const p of vscProblems) pbody.append(button('\u26a0 ' + p.text, 'vsc-problem', () => { chime(600); vsc.active = p.file; if (!vsc.open.includes(p.file)) vsc.open.push(p.file); vsc.diff = null; render(); }));
      } else pbody.append(el('pre', 'vsc-term', vsc.term));
      panel.append(ptabs, pbody);
      editor.append(tabs, crumbs, core, panel);
      bench.append(act, ...(vsc.sideOpen ? [side] : []), editor);

      const status = el('div', 'vsc-status');
      status.append(el('span', '', '\u2387 main*'), el('span', '', '\u26a0 2  \u2715 0'), el('span', 'grow', ''), el('span', '', 'Ln ' + Math.min(file.lines.length, 7) + ', Col 5'), el('span', '', 'C++'), el('span', '', 'UTF-8'));
      shell.append(bench, status);
      body.append(shell);
    }

    function runSearch(query) {
      searchQuery = query;
      const q = query.trim().toLowerCase();
      if (!q) { searchResults = searchIndex.slice(0, 4); return; }
      const matches = searchIndex.filter(item => item.keys.some(k => q.includes(k) || k.includes(q)) ||
        item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q));
      searchResults = matches.length ? matches : [{ title: 'No intranet matches for "' + query.trim() + '"', url: 'http://intranet.popstar.local/search',
        desc: 'Try searching: checkpoint, TMMi, rosie, garage, dock, or star hopper.' }];
    }
    function renderBrowser(body) {
      const urls = { search: 'http://popsearch.popstar.local/', wiki: 'http://wiki.popstar.local/design/checkpoints',
        tickets: 'http://zendesk.popstar.local/queue', news: 'http://intranet.popstar.local/news' };
      const toolbar = el('div', 'net-toolbar');
      toolbar.append(button('\ud83c\udfe0 Home', 'win98-btn', () => { chime(600); browserTab = 'search'; render(); }), el('div', 'net-url', urls[browserTab]));
      const bookmarks = el('div', 'net-bookmarks');
      for (const [key, label] of [['search', 'PopSearch'], ['wiki', 'Design Wiki'], ['tickets', 'Ticket Board'], ['news', 'Studio News']]) {
        bookmarks.append(button(label, 'net-bm' + (browserTab === key ? ' active' : ''), () => { chime(600); browserTab = key; render(); }));
      }
      const page = el('div', 'net-page');
      if (browserTab === 'search') {
        const logo = el('div', 'popsearch-logo');
        [['P', '#4285f4'], ['o', '#ea4335'], ['p', '#fbbc05'], ['S', '#4285f4'], ['e', '#34a853'], ['a', '#ea4335'], ['r', '#4285f4'], ['c', '#fbbc05'], ['h', '#34a853']]
          .forEach(([ch, color]) => { const s = el('span', '', ch); s.style.color = color; logo.append(s); });
        const form = el('form', 'popsearch-form');
        const input = document.createElement('input');
        input.type = 'text';
        input.value = searchQuery;
        input.placeholder = 'Search Popstar intranet (checkpoint, TMMi, rosie, garage...)';
        input.setAttribute('aria-label', 'PopSearch query');
        const go = el('button', 'win98-btn primary', 'Search');
        go.type = 'submit';
        const lucky = button("I'm Feeling Lucky", 'win98-btn', () => {
          chime(660);
          const pick = searchIndex[Math.floor(Math.random() * searchIndex.length)];
          searchQuery = pick.keys[0];
          searchResults = [pick];
          render();
        });
        form.onsubmit = e => { e.preventDefault(); chime(640); runSearch(input.value); render(); };
        const row = el('div', 'popsearch-actions');
        row.append(go, lucky);
        form.append(input, row);
        const chips = el('div', 'popsearch-chips');
        for (const tag of ['checkpoint', 'TMMi', 'rosie', 'garage', 'star']) chips.append(button(tag, 'net-chip', () => { chime(600); runSearch(tag); render(); }));
        const results = el('div', 'net-results');
        for (const r of searchResults) {
          const item = el('div', 'net-result');
          item.append(el('small', '', r.url));
          if (r.tab) item.append(button(r.title, 'net-link', () => { chime(600); browserTab = r.tab; render(); }));
          else item.append(el('b', '', r.title));
          item.append(el('p', '', r.desc));
          results.append(item);
        }
        page.append(logo, form, chips, results);
      } else if (browserTab === 'wiki') {
        page.append(el('h3', 'net-h3', 'Design Wiki \u00b7 Checkpoint Testing (Draft)'),
          el('div', 'net-meta', 'Author: Leo \u00b7 Last edit: 8 months ago \u00b7 Owner: none \u00b7 Views in 3 months: 2'),
          el('blockquote', 'net-quote', '\u201cMissions should work after loading a save. Test it if you have time.\u201d'),
          el('p', '', 'Status: unverified across mission teams. Hotel Run notes still link here instead of listing reload steps.'));
      } else if (browserTab === 'tickets') {
        page.append(el('h3', 'net-h3', 'Player Support \u00b7 Active Save Tickets'),
          el('div', 'net-ticket', 'SUP-208 \u00b7 Kit (RC-42, Dock 17 at 09:12): the pin vanished after the reload, but Kit remembered the depot and finished.'),
          el('div', 'net-ticket', 'SUP-211 \u00b7 Ozan (RC-42, Garage 18 at 09:16): the pin vanished after the reload and the depot refused the box.'));
      } else {
        page.append(el('h3', 'net-h3', 'Popstar Studio Intranet \u00b7 Today'),
          el('div', 'net-ticket', 'Launch window: the RC-42 and RC-43 review is under way before Sam\u2019s meeting on Floor 7.'),
          el('div', 'net-ticket', 'Rosie\u2019s Caf\u00e9: filter coffee is free. Salad 6 cr \u00b7 Cheese sandwich 7 cr \u00b7 Apple cookie 2 cr.'),
          el('div', 'net-ticket', 'Arcade: the best Star Hopper score today is ' + state.explore.best + ' / 12.'));
      }
      body.append(toolbar, bookmarks, page);
    }

    function renderNotepad(body) {
      if (noteDraft == null) noteDraft = state.explore.note;
      const menu = el('div', 'win98-menubar', 'File   Edit   Format   Help');
      const wrap = el('div', 'notepad-wrap');
      const field = document.createElement('textarea');
      field.className = 'notepad-area';
      field.value = noteDraft;
      field.maxLength = 180;
      field.setAttribute('aria-label', 'Desk note');
      field.placeholder = 'Write a note (up to 180 characters) to print on floors 2 and 6...';
      const foot = el('div', 'notepad-foot');
      const counter = el('span', 'notepad-count', field.value.length + ' / 180');
      field.oninput = () => { noteDraft = field.value; counter.textContent = field.value.length + ' / 180'; };
      foot.append(counter, button('Save note', 'win98-btn primary', () => {
        chime(720);
        state.explore.note = field.value.trim();
        refresh();
        closeWin('notepad');
        showToast('Saved! Print it on floor 2 or 6.');
      }));
      wrap.append(field, foot);
      body.append(menu, wrap);
      if (focusNote) { focusNote = false; setTimeout(() => field.focus(), 0); }
    }

    function renderInbox(body) {
      const data = state.explore;
      const messages = [
        { from: 'Tess \u00b7 Studio Coordinator', subject: 'Keepsake scavenger hunt!',
          body: 'I hid a keepsake on each floor. Look for a glint near the furniture. Want a hint?' +
            (data.reply ? '\n\n[You]: Yes, please!\n[Tess]: Start on G. Look just to the right of the reception counter.' : ''), canReply: !data.reply },
        { from: 'Mina \u00b7 Reception', subject: 'Your workstation and badge',
          body: state.role ? 'Welcome! Your computer is at the mint nameplate on floor ' + state.role[1] + ' (' + floors[state.role[1]] + ').' : 'Visit reception on floor G to collect your staff badge.' },
        { from: 'Sam \u00b7 Project Manager', subject: 'Checkpoint recovery check',
          body: 'Players reported losing the map pin after loading a checkpoint. Check your floor\u2019s task and bring your findings to floor 7.' },
        { from: 'Star Hopper Cabinet', subject: 'Daily arcade stats',
          body: data.best ? 'Your best run today caught ' + data.best + ' stars out of 12.' : 'No completed runs yet today. Try the arcade cabinets on floors 1 and 5!' },
        ...sentMail
      ];
      mailIdx = Math.min(mailIdx, messages.length - 1);
      const top = el('div', 'mail-top');
      top.append(button(mailCompose ? '\u2190 Back to Inbox' : '\u2709 New Message', 'win98-btn' + (mailCompose ? '' : ' primary'), () => {
        chime(600); mailCompose = !mailCompose; render();
      }), el('span', 'mail-count', messages.length + ' messages'));
      if (mailCompose) {
        const form = el('form', 'mail-compose');
        const to = document.createElement('select');
        for (const rec of ['Sam (Project Manager)', 'Tess (Studio Coordinator)', 'Mina (Reception)', 'Owen (Build & Release)']) to.add(new Option(rec, rec));
        const subj = document.createElement('input');
        subj.type = 'text'; subj.placeholder = 'Subject...'; subj.required = true; subj.maxLength = 60;
        const msg = document.createElement('textarea');
        msg.rows = 4; msg.placeholder = 'Write your message...'; msg.required = true; msg.maxLength = 240;
        const send = el('button', 'win98-btn primary', 'Send');
        send.type = 'submit';
        form.onsubmit = e => {
          e.preventDefault();
          chime(720);
          sentMail.unshift({ from: 'Sent to ' + to.value, subject: subj.value.trim(), body: msg.value.trim() });
          mailCompose = false;
          mailIdx = 4;
          render();
          showToast('Message sent to ' + to.value.split(' ')[0] + '.');
        };
        form.append(el('label', '', 'To:'), to, el('label', '', 'Subject:'), subj, msg, send);
        body.append(top, form);
        return;
      }
      const split = el('div', 'mail-shell');
      const list = el('div', 'mail-list');
      messages.forEach((m, i) => {
        const row = button('', 'mail-row' + (i === mailIdx ? ' active' : ''), () => { chime(600); mailIdx = i; render(); });
        row.append(el('b', '', m.subject), el('small', '', m.from));
        list.append(row);
      });
      const reader = el('div', 'mail-reader');
      const cur = messages[mailIdx];
      reader.append(el('b', '', cur.subject), el('small', 'mail-from', 'From: ' + cur.from), el('p', '', cur.body));
      if (cur.canReply) reader.append(button('Reply to Tess', 'win98-btn primary', () => { chime(720); data.reply = true; refresh(); render(); }));
      split.append(list, reader);
      body.append(top, split);
    }

    function currentAlbum() {
      const list = photos.albums(state);
      const album = list.find(a => a.id === ph.album) || list[0];
      ph.idx = ((ph.idx % album.items.length) + album.items.length) % album.items.length;
      return { list, album, item: album.items[ph.idx] };
    }
    function renderPhotos(body) {
      const { list, album, item } = currentAlbum();
      const tabs = el('div', 'ph-tabs');
      for (const a of list) tabs.append(button(a.name, 'net-bm' + (a.id === ph.album ? ' active' : ''), () => { chime(600); ph.album = a.id; ph.idx = 0; render(); }));
      const stage = el('div', 'ph-stage' + (ph.zoom ? ' zoom' : ''));
      if (item.locked) {
        stage.append(el('div', 'ph-locked', 'Locked postcard. Visit floor ' + (item.floor || 'G') + ' and inspect the landmark (press E near the star) to unlock it.'));
      } else {
        const canvas = el('canvas', 'pc-photo-canvas filter-' + ph.filter);
        if (ph.rot) canvas.style.transform = 'rotate(' + ph.rot + 'deg)';
        photos.drawTo(canvas, item, { maxW: 760 });
        stage.append(canvas);
      }
      const bar = el('div', 'ph-bar');
      bar.append(button('\u25c0 Prev', 'win98-btn', () => { chime(580); ph.idx--; render(); }),
        button('Next \u25b6', 'win98-btn', () => { chime(580); ph.idx++; render(); }),
        button(ph.slide ? '\u25a0 Stop' : '\u25b6 Slideshow', 'win98-btn', () => {
          if (reduced()) return;
          chime(600);
          ph.slide = !ph.slide;
          clearInterval(slideTimer);
          if (ph.slide) slideTimer = setInterval(() => {
            if (!has('photos') || !ph.slide || !active) { ph.slide = false; clearInterval(slideTimer); return; }
            ph.idx++;
            render();
          }, 3000);
          render();
        }),
        button(ph.zoom ? 'Fit' : 'Zoom 150%', 'win98-btn', () => { chime(560); ph.zoom = !ph.zoom; render(); }),
        button('\u21bb Rotate', 'win98-btn', () => { chime(560); ph.rot = (ph.rot + 90) % 360; render(); }));
      const filters = el('div', 'ph-filters');
      for (const [fKey, fLabel] of [['none', 'Original'], ['crt', 'Retro CRT'], ['noir', 'Noir'], ['sunset', 'Sunset']]) {
        filters.append(button(fLabel, 'net-bm' + (ph.filter === fKey ? ' active' : ''), () => { chime(560); ph.filter = fKey; render(); }));
      }
      const set = el('div', 'ph-set');
      const pcBtn = button('Set as PC wallpaper', 'win98-btn primary', () => {
        chime(700);
        state.explore.pcWallpaper = item.id;
        refresh();
        render();
        showToast('Desktop wallpaper changed.');
      });
      const phoneBtn = button('Set as phone wallpaper', 'win98-btn', () => {
        chime(700);
        state.explore.phoneWallpaper = item.id;
        refresh();
        showToast('Phone wallpaper changed.');
      });
      if (item.locked) { pcBtn.disabled = true; phoneBtn.disabled = true; }
      if (reduced()) bar.children[2].disabled = true;
      set.append(pcBtn, phoneBtn);
      const caption = el('div', 'ph-caption');
      caption.append(el('b', '', item.title + '  (' + (ph.idx + 1) + ' / ' + album.items.length + ')'), el('span', '', item.caption));
      const strip = el('div', 'ph-strip');
      album.items.forEach((it, i) => {
        const t = button('', 'ph-thumb' + (i === ph.idx ? ' on' : ''), () => { chime(560); ph.idx = i; render(); });
        t.setAttribute('aria-label', it.title);
        if (it.locked) t.append(el('span', 'ph-thumb-lock', '\ud83d\udd12'));
        else { const c = el('canvas'); photos.drawTo(c, it, { maxW: 96 }); t.append(c); }
        strip.append(t);
      });
      body.append(tabs, stage, caption, bar, filters, set, strip);
    }

    function stopViz() { cancelAnimationFrame(vizId); vizId = 0; }
    function startViz() {
      stopViz();
      const out = new Float32Array(16);
      const tick = now => {
        const cv = document.querySelector('#contents .wa-spectrum');
        const panel = $('panel');
        if (!cv || !panel.open || panel.dataset.mode !== 'pc-shell') { vizId = 0; return; }
        if (!reduced() || now - vizLast > 250) {
          vizLast = now;
          const st = radio.status();
          const c = cv.getContext('2d');
          c.fillStyle = '#0c1018';
          c.fillRect(0, 0, cv.width, cv.height);
          radio.spectrum(out);
          for (let i = 0; i < 16; i++) {
            const h = Math.round(out[i] * cv.height);
            for (let y = 0; y < h; y += 2) {
              const f = y / cv.height;
              c.fillStyle = f < .5 ? '#33e06a' : f < .8 ? '#e8d33a' : '#ee4b3a';
              c.fillRect(i * 6 + 1, cv.height - y - 2, 4, 1);
            }
          }
          const t = document.querySelector('#contents [data-wa=time]');
          if (t) t.textContent = clock(st.time) + (st.duration ? ' / ' + clock(st.duration) : '');
          const sk = document.querySelector('#contents .wa-seek');
          if (sk) {
            sk.disabled = !st.duration;
            if (st.duration && document.activeElement !== sk) sk.value = Math.round(st.time / st.duration * 1000);
          }
        }
        vizId = requestAnimationFrame(tick);
      };
      vizId = requestAnimationFrame(tick);
    }
    function renderWinamp(body) {
      const st = radio.status();
      const deck = el('div', 'wa-deck');
      const display = el('div', 'wa-display');
      const time = el('div', 'wa-time', clock(st.time) + (st.duration ? ' / ' + clock(st.duration) : ''));
      time.dataset.wa = 'time';
      const info = el('div', 'wa-info');
      info.append(el('div', 'wa-title', (st.playing ? '\u25b6 ' : '\u25a0 ') + st.title), el('div', 'wa-sub', st.tag));
      const canvas = el('canvas', 'wa-spectrum');
      canvas.width = 98;
      canvas.height = 34;
      canvas.setAttribute('aria-label', 'Spectrum analyzer');
      display.append(time, info, canvas);

      const seek = document.createElement('input');
      seek.type = 'range';
      seek.className = 'wa-seek';
      seek.min = 0;
      seek.max = 1000;
      seek.value = st.duration ? Math.round(st.time / st.duration * 1000) : 0;
      seek.disabled = !st.duration;
      seek.setAttribute('aria-label', 'Seek');
      seek.oninput = () => radio.seek(seek.value / 1000);

      const transport = el('div', 'wa-transport');
      for (const [glyph, label, fn] of [['\u23ee', 'Previous', () => radio.prev()], ['\u25b6', 'Play', () => { if (!radio.isPlaying()) radio.toggle(); }],
        ['\u23f8', 'Pause', () => radio.pause()], ['\u25a0', 'Stop', () => radio.stop()], ['\u23ed', 'Next', () => radio.next()]]) {
        const b = button(glyph, 'wa-btn', () => { chime(560); fn(); render(); });
        b.title = label;
        b.setAttribute('aria-label', label);
        transport.append(b);
      }
      const vol = document.createElement('input');
      vol.type = 'range';
      vol.className = 'wa-vol';
      vol.min = 0;
      vol.max = 100;
      vol.value = st.volume;
      vol.setAttribute('aria-label', 'Volume');
      vol.oninput = () => radio.setVolume(Number(vol.value));
      transport.append(vol);

      const modes = el('div', 'wa-modes');
      modes.append(
        button('Shuffle: ' + (st.shuffle ? 'On' : 'Off'), 'wa-mode' + (st.shuffle ? ' on' : ''), () => { chime(560); radio.toggleShuffle(); }),
        button('Repeat: ' + (st.repeat ? 'On' : 'Off'), 'wa-mode' + (st.repeat ? ' on' : ''), () => { chime(560); radio.toggleRepeat(); }),
        ...Object.entries(radio.eqPresets).map(([key, label]) =>
          button('EQ: ' + label, 'wa-mode' + (st.eq === key ? ' on' : ''), () => { chime(560); radio.setEq(key); }))
      );

      const file = document.createElement('input');
      file.type = 'file';
      file.accept = 'audio/*,.mp3,.ogg,.wav,.m4a';
      file.multiple = true;
      file.hidden = true;
      file.onchange = () => {
        const n = radio.addFiles(file.files);
        showToast(n ? n + ' track' + (n > 1 ? 's' : '') + ' loaded from your computer.' : 'No audio files found.');
      };
      const load = button('+ Load MP3', 'wa-load', () => { chime(560); file.click(); });

      const list = el('div', 'wa-list');
      list.setAttribute('role', 'list');
      const row = (label, on, fn) => list.append(button(label, 'wa-row' + (on ? ' on' : ''), () => { chime(620); fn(); }));
      radio.stations.forEach((s, i) => row(String(i + 1).padStart(2, '0') + '. ' + s.name, st.kind === 'station' && st.id === s.id, () => { radio.playStation(s.id); render(); }));
      radio.local.forEach((f, i) => row(String(radio.stations.length + i + 1).padStart(2, '0') + '. ' + f.name, st.kind === 'local' && st.index === i, () => { radio.playLocal(i); render(); }));
      list.append(el('div', 'wa-sep', '\u2014 Studio floor music \u2014'));
      const data = state.explore;
      const floorTrack = track => () => {
        radio.stop();
        data.track = track;
        Session.settings.music = true;
        Session.saveSettings();
        Soundscape.stop();
        refresh();
        render();
      };
      row('Follow current floor' + (!radio.isPlaying() && data.track === null ? '  \u266a' : ''), false, floorTrack(null));
      floors.forEach((name, f) => row('Floor ' + (f || 'G') + ' \u00b7 ' + name + (!radio.isPlaying() && data.track === f ? '  \u266a' : ''), false, floorTrack(f)));
      deck.append(display, seek, transport, modes, load, file, list);
      body.append(deck);
      startViz();
    }

    function renderTrash(body) {
      const empty = !!state.explore.trash;
      const bar = el('div', 'trash-bar');
      bar.append(el('span', '', empty ? '0 objects' : deletedFiles.length + ' objects'),
        button(empty ? 'Restore files' : 'Empty Recycle Bin', 'win98-btn' + (empty ? '' : ' primary'), () => {
          chime(empty ? 620 : 320, empty ? 760 : 220);
          state.explore.trash = !empty;
          refresh();
          render();
        }));
      const list = el('div', 'trash-list');
      if (empty) list.append(el('div', 'pc-empty', 'Recycle Bin is empty. Clean desk, clean test environment!'));
      else deletedFiles.forEach((f, i) => {
        const r = button('', 'trash-row' + (i === trashIdx ? ' active' : ''), () => { chime(600); trashIdx = i; render(); });
        r.append(el('b', '', f.name), el('span', '', f.size), el('small', '', f.date));
        list.append(r);
      });
      body.append(bar, list, el('div', 'trash-preview', empty ? 'No deleted file selected.' : deletedFiles[trashIdx].preview));
    }

    function calcInput(key) {
      if (/^[0-9]$/.test(key)) {
        calc.display = calc.fresh || calc.display === '0' ? key : (calc.display.length < 12 ? calc.display + key : calc.display);
        calc.fresh = false;
      } else if (key === '.') {
        if (calc.fresh) { calc.display = '0.'; calc.fresh = false; }
        else if (!calc.display.includes('.')) calc.display += '.';
      } else if (key === 'C') {
        calc.display = '0'; calc.acc = null; calc.op = null; calc.fresh = true;
      } else if (key === 'CE') {
        calc.display = '0'; calc.fresh = true;
      } else if (key === '\u00b1') {
        if (calc.display !== '0') calc.display = calc.display.startsWith('-') ? calc.display.slice(1) : '-' + calc.display;
      } else {
        const cur = Number(calc.display);
        if (calc.acc != null && calc.op && !calc.fresh) {
          const res = calc.op === '+' ? calc.acc + cur : calc.op === '-' ? calc.acc - cur :
            calc.op === '\u00d7' ? calc.acc * cur : (cur === 0 ? 'Err' : calc.acc / cur);
          calc.display = res === 'Err' ? 'Err' : String(Math.round(res * 1e8) / 1e8).slice(0, 12);
          calc.acc = res === 'Err' ? null : Number(calc.display);
        } else calc.acc = cur;
        calc.op = key === '=' ? null : key;
        calc.fresh = true;
      }
      render();
    }
    function renderCalc(body) {
      const scr = el('div', 'calc-screen', calc.display);
      const grid = el('div', 'calc-grid');
      const keys = ['C', 'CE', '\u00b1', '\u00f7', '7', '8', '9', '\u00d7', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='];
      for (const k of keys) {
        const isOp = ['\u00f7', '\u00d7', '-', '+', '='].includes(k);
        grid.append(button(k, 'win98-btn calc-btn' + (isOp ? ' op' : '') + (k === '0' ? ' wide' : ''), () => { chime(620); calcInput(k); }));
      }
      body.append(scr, grid);
    }

    function renderPaint(body) {
      const palette = ['#28263f', '#ffffff', '#e5484d', '#f7b924', '#31c759', '#38b6ff', '#8b5cf6', '#ff80a8', '#ae7055', '#f59534'];
      const bar = el('div', 'paint-bar');
      for (const c of palette) {
        const sw = button('', 'paint-swatch' + (paint.color === c && paint.tool === 'brush' ? ' on' : ''), () => {
          chime(560); paint.color = c; paint.tool = 'brush'; render();
        });
        sw.style.background = c;
        sw.setAttribute('aria-label', 'Color ' + c);
        bar.append(sw);
      }
      bar.append(
        button('Eraser', 'win98-btn' + (paint.tool === 'eraser' ? ' primary' : ''), () => { chime(560); paint.tool = 'eraser'; render(); }),
        button('Size: ' + paint.size, 'win98-btn', () => { chime(560); paint.size = paint.size === 2 ? 4 : paint.size === 4 ? 8 : 2; render(); }),
        button('Clear', 'win98-btn', () => { chime(440); paint.data = null; render(); }),
        button('Save to Photos', 'win98-btn primary', () => {
          const cv = document.querySelector('#contents .paint-canvas');
          if (!cv) return;
          chime(740);
          photos.addUserPhoto('Studio Sketch #' + (photos.albums(state)[3].items.length - 4), cv.toDataURL('image/png'));
          showToast('Saved to Photo viewer (Team & Caf\u00e9)!');
        })
      );
      const cv = el('canvas', 'paint-canvas');
      cv.width = 320; cv.height = 180;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 320, 180);
      if (paint.data) {
        const img = new Image();
        img.src = paint.data;
        if (img.complete) ctx.drawImage(img, 0, 0);
        else img.onload = () => ctx.drawImage(img, 0, 0);
      }
      let drawing = false, lx = 0, ly = 0;
      const pos = e => {
        const r = cv.getBoundingClientRect();
        return [(e.clientX - r.left) * (320 / r.width), (e.clientY - r.top) * (180 / r.height)];
      };
      cv.onpointerdown = e => {
        drawing = true;
        cv.setPointerCapture(e.pointerId);
        [lx, ly] = pos(e);
        ctx.fillStyle = paint.tool === 'eraser' ? '#ffffff' : paint.color;
        ctx.beginPath(); ctx.arc(lx, ly, paint.size / 2, 0, Math.PI * 2); ctx.fill();
      };
      cv.onpointermove = e => {
        if (!drawing) return;
        const [nx, ny] = pos(e);
        ctx.strokeStyle = paint.tool === 'eraser' ? '#ffffff' : paint.color;
        ctx.lineWidth = paint.size;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(nx, ny); ctx.stroke();
        [lx, ly] = [nx, ny];
      };
      const done = () => { if (drawing) { drawing = false; paint.data = cv.toDataURL('image/png'); } };
      cv.onpointerup = done;
      cv.onlostpointercapture = done;
      body.append(bar, cv);
    }

    function resetMines() {
      const cells = Array.from({ length: 81 }, () => ({ mine: false, rev: false, flag: false, adj: 0 }));
      let placed = 0;
      while (placed < 10) {
        const i = Math.floor(Math.random() * 81);
        if (!cells[i].mine) { cells[i].mine = true; placed++; }
      }
      for (let i = 0; i < 81; i++) {
        if (cells[i].mine) continue;
        const r = Math.floor(i / 9), c = i % 9;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 9 && nc >= 0 && nc < 9 && cells[nr * 9 + nc].mine) cells[i].adj++;
        }
      }
      mines.grid = cells; mines.over = false; mines.won = false;
    }
    function revealCell(i) {
      const cells = mines.grid;
      if (mines.over || mines.won || cells[i].rev || cells[i].flag) return;
      cells[i].rev = true;
      if (cells[i].mine) {
        mines.over = true;
        for (const c of cells) if (c.mine) c.rev = true;
        chime(180, 130);
        return;
      }
      if (cells[i].adj === 0) {
        const queue = [i];
        while (queue.length) {
          const cur = queue.pop(), r = Math.floor(cur / 9), c = cur % 9;
          for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < 9 && nc >= 0 && nc < 9) {
              const ni = nr * 9 + nc;
              if (!cells[ni].rev && !cells[ni].flag && !cells[ni].mine) {
                cells[ni].rev = true;
                if (cells[ni].adj === 0) queue.push(ni);
              }
            }
          }
        }
      }
      if (cells.filter(c => !c.mine && !c.rev).length === 0) { mines.won = true; chime(660, 880); }
      else chime(620);
    }
    function renderMines(body) {
      if (!mines.grid) resetMines();
      const flags = mines.grid.filter(c => c.flag).length;
      const top = el('div', 'mine-top');
      top.append(
        el('span', 'mine-led', String(Math.max(0, 10 - flags)).padStart(3, '0')),
        button(mines.over ? '\ud83d\ude35' : mines.won ? '\ud83d\ude0e' : '\ud83d\ude42', 'win98-btn mine-face', () => { chime(600); resetMines(); render(); }),
        button(mines.flagMode ? '\ud83d\udea9 Flag' : '\u26cf Dig', 'win98-btn' + (mines.flagMode ? ' primary' : ''), () => { chime(560); mines.flagMode = !mines.flagMode; render(); })
      );
      const board = el('div', 'mine-board');
      mines.grid.forEach((cell, i) => {
        const txt = cell.rev ? (cell.mine ? '\ud83d\udca3' : cell.adj ? String(cell.adj) : '') : (cell.flag ? '\ud83d\udea9' : '');
        const b = button(txt, 'mine-cell' + (cell.rev ? ' open' : '') + (cell.rev && cell.mine ? ' boom' : '') + (cell.adj ? ' n' + cell.adj : ''), () => {
          if (mines.flagMode && !cell.rev) { cell.flag = !cell.flag; chime(520); }
          else revealCell(i);
          render();
        });
        b.oncontextmenu = e => {
          e.preventDefault();
          if (!mines.over && !mines.won && !cell.rev) { cell.flag = !cell.flag; chime(520); render(); }
        };
        board.append(b);
      });
      body.append(top, board);
    }

    const builders = { computer: renderComputer, vscode: renderVSCode, browser: renderBrowser, notepad: renderNotepad,
      inbox: renderInbox, photos: renderPhotos, music: renderWinamp, trash: renderTrash,
      calc: renderCalc, paint: renderPaint, mines: renderMines };

    // ---------------------------------------------------------------- Desktop
    function render() {
      const snap = snapshotFocus();
      const contents = $('contents');
      contents.replaceChildren();
      const shell = el('div', 'device-shell pc-shell');
      const crt = el('div', 'crt-frame');
      const bezel = el('div', 'crt-bezel');
      const monitor = el('div', 'crt-screen');
      const desktop = el('div', 'win98-desktop');
      const wall = photos.wallpaperCss(state.explore.pcWallpaper);
      if (wall) desktop.style.background = wall;

      const icons = el('div', 'win98-icons');
      for (const app of apps) {
        const b = button('', 'win98-icon' + (wins.some(w => w.id === app.id) ? ' selected' : ''), () => { chime(640); openApp(app.id); });
        b.append(svgIcon(app.icon || (state.explore.trash ? app.iconEmpty : app.iconFull)), el('span', '', app.label));
        icons.append(b);
      }
      desktop.append(icons);
      for (const w of wins) desktop.append(buildWindow(w));
      if (toastMsg) desktop.append(el('div', 'win98-toast', toastMsg));

      if (startOpen) {
        const menu = el('div', 'win98-start-menu');
        const list = el('div', 'win98-start-list');
        for (const app of apps) {
          const item = button('', 'win98-start-item', () => { chime(640); openApp(app.id); });
          item.append(svgIcon(app.icon || (state.explore.trash ? app.iconEmpty : app.iconFull)), el('span', '', app.label));
          list.append(item);
        }
        menu.append(el('div', 'win98-start-rail', 'POPSTAR 98'), list);
        desktop.append(menu);
      }

      const taskbar = el('div', 'win98-taskbar');
      const startBtn = button('', 'win98-start-btn' + (startOpen ? ' open' : ''), () => { chime(580); startOpen = !startOpen; render(); });
      startBtn.append(svgIcon('<path d="M12 2 14.9 8.6 22 9.3 16.6 14 18.2 21 12 17.3 5.8 21 7.4 14 2 9.3 9.1 8.6Z" fill="#ffcf40" stroke="#1e2238" stroke-width="1.3"/>'), el('span', '', 'Start'));
      const tasks = el('div', 'win98-tasks');
      for (const w of wins) {
        const tab = button(appOf(w.id).label, 'win98-task-tab' + (activeId === w.id && !w.min ? ' active' : ''), () => {
          chime(500);
          if (activeId === w.id && !w.min) { w.min = true; nextActive(); } else focusWin(w.id);
          render();
        });
        tab.dataset.id = w.id;
        tasks.append(tab);
      }
      const tray = el('div', 'win98-tray');
      const playing = radio.isPlaying();
      tray.append(el('span', '', playing ? '\u266b' : Session.settings.sound ? '\ud83d\udd0a' : '\ud83d\udd07'), el('span', '', Life.timeLabel(state.elapsed)));
      taskbar.append(startBtn, tasks, tray);
      monitor.append(desktop, taskbar);
      bezel.append(monitor);

      const chin = el('div', 'crt-chin');
      const power = button('Shut down', 'crt-power', () => { chime(330, 220); closeAll(); close(); });
      const wrap = el('div', 'crt-power-wrap');
      wrap.append(el('span', 'crt-led'), power);
      chin.append(el('div', 'crt-brand', 'POPSTAR CRT-17 \u00b7 TURBO'), wrap);
      crt.append(bezel, chin);
      shell.append(crt);
      contents.append(shell);
      clampAll(desktop);
      syncTitle();
      $('help').textContent = wins.length ? 'Esc closes the front window \u00b7 drag a title bar to move it' : 'Select an icon to open it \u00b7 Esc or Shut down to leave the PC';
      if (!has('music')) stopViz();
      restoreFocus(snap);
    }

    function open() {
      wins = [];
      activeId = null;
      startOpen = false;
      toastMsg = '';
      noteDraft = null;
      active = true;
      show('pc-shell', 9, 'Popstar OS 98', 'Popstar OS', '');
      render();
    }
    function back() {
      if (startOpen) { startOpen = false; render(); return true; }
      const w = wins.find(x => x.id === activeId && !x.min) || wins.filter(x => !x.min).sort((a, b) => b.z - a.z)[0];
      if (w) { closeWin(w.id); return true; }
      if (wins.length) { wins = []; render(); return true; }
      return false;
    }
    function closeAll() {
      wins = [];
      activeId = null;
      startOpen = false;
      active = false;
      noteDraft = null;
      ph.slide = false;
      clearInterval(slideTimer);
      stopViz();
    }
    return { open, back, closeAll };
  }

  return { connect };
})();
