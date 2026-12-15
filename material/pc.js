// Popstar OS 98: Retro CRT workstation & Windows 95/98-style desktop environment.
const DesktopPC = (() => {
  const $ = id => document.getElementById(id);
  const { floors } = Studio;

  const desktopApps = [
    { id: 'computer', label: 'My Computer',
      icon: '<rect x="3" y="4" width="18" height="13" fill="#c7d5e0" stroke="#1e2238" stroke-width="1.5"/><rect x="5" y="6" width="14" height="9" fill="#1b6da8"/><rect x="8" y="17" width="8" height="2" fill="#8b95a5"/><rect x="5" y="19" width="14" height="2.2" fill="#b4bcc8" stroke="#1e2238" stroke-width="1"/>' },
    { id: 'code', label: 'Code Studio',
      icon: '<rect x="3" y="3" width="18" height="18" rx="2.5" fill="#1e2438" stroke="#141828" stroke-width="1.4"/><path d="M15 6.5 9.5 12 15 17.5l3-1.6V8.1ZM6.5 9.2 9.2 12l-2.7 2.8-1.5-1.1L7 12 5 10.3Z" fill="#38b6ff"/>' },
    { id: 'browser', label: 'Popstar Net',
      icon: '<circle cx="12" cy="12" r="8.5" fill="#4aa8ff" stroke="#1e2238" stroke-width="1.5"/><path d="M4.5 12h15M12 3.5c2.6 2.3 2.6 14.7 0 17M12 3.5c-2.6 2.3-2.6 14.7 0 17" fill="none" stroke="#fff9d6" stroke-width="1.4"/><path d="M5 17c3.5-5 10-8 14.5-9.5" fill="none" stroke="#ffd447" stroke-width="1.8"/>' },
    { id: 'notepad', label: 'Notepad',
      icon: '<rect x="5" y="3" width="14" height="18" fill="#fffbe6" stroke="#1e2238" stroke-width="1.5"/><rect x="5" y="3" width="14" height="3.5" fill="#4086b5"/><path d="M8 10h8M8 13.5h8M8 17h5" stroke="#36465d" stroke-width="1.5"/>' },
    { id: 'inbox', label: 'Inbox',
      icon: '<rect x="3" y="5.5" width="18" height="13" fill="#ffe48f" stroke="#1e2238" stroke-width="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5" fill="none" stroke="#1e2238" stroke-width="1.5"/>' },
    { id: 'photos', label: 'Photo viewer',
      icon: '<rect x="3" y="4" width="18" height="16" fill="#e9f5ff" stroke="#1e2238" stroke-width="1.5"/><circle cx="8" cy="9" r="1.8" fill="#ff9f43"/><path d="M4.5 18 9.5 12l3.5 3.5 2.5-2.5L19.5 18Z" fill="#2d9d6b"/>' },
    { id: 'music', label: 'Music player',
      icon: '<rect x="3" y="4" width="18" height="16" fill="#252942" stroke="#121426" stroke-width="1.5"/><rect x="5" y="6" width="14" height="5" fill="#133d38"/><path d="M6.5 9.5V7.5m2.5 2V6.8m2.5 2.7V8m2.5 1.5V6.5m2.5 3V7.6" stroke="#5bf5c8" stroke-width="1.3"/><circle cx="8" cy="15.5" r="2" fill="#f7be4d"/><circle cx="16" cy="15.5" r="2" fill="#f7be4d"/>' },
    { id: 'trash', label: 'Recycle Bin',
      iconFull: '<path d="M6 7h12l-1.2 13H7.2Z" fill="#bfc8d4" stroke="#1e2238" stroke-width="1.5"/><path d="M5 7h14M9 5h6" stroke="#1e2238" stroke-width="1.6"/><path d="M8.5 6.5c1-2 3-2.5 4.2-.8 1-1.3 2.5-.8 3.2.8Z" fill="#fff4c4" stroke="#1e2238" stroke-width="1"/><path d="M10 10v7m4-7v7" stroke="#536073" stroke-width="1.3"/>',
      iconEmpty: '<path d="M6 7h12l-1.2 13H7.2Z" fill="#d9e0ea" stroke="#1e2238" stroke-width="1.5"/><path d="M5 7h14M9 5h6" stroke="#1e2238" stroke-width="1.6"/><path d="M10 10v7m4-7v7" stroke="#6f7c8f" stroke-width="1.3"/>' }
  ];

  const codeFiles = [
    {
      name: 'src/mission_checkpoint.cpp',
      lines: [
        '// Grand Test Auto · Port Delivery & Checkpoint Recovery',
        '#include "mission_state.h"',
        '#include "hud_map.h"',
        '',
        'void OnCheckpointLoaded(const SaveSlot& slot, MissionState& state) {',
        '  state.cargo = slot.savedCargo;       // Box stays in the car',
        '  state.playerPos = slot.playerPos;',
        '',
        '  // BUG (RC-42): map pin cleared before save restore',
        '  HudMap::ClearObjectivePin();',
        '#if BUILD_VERSION >= 43',
        '  // RC-43 fix by Iris: refreshes map marker after load',
        '  HudMap::RefreshObjectivePin(slot.missionId);',
        '#endif',
        '}'
      ],
      output: 'RC-42: Cargo restored, depot pin MISSING.\nRC-43: Cargo restored, depot pin VISIBLE (14 ms normal / 22 ms harbor rush).'
    },
    {
      name: 'src/depot_trigger.cpp',
      lines: [
        '// Delivery zone check for Dock 17 & Garage 18',
        'bool TryCompleteDelivery(Player& p, MissionState& state) {',
        '  if (!p.HasCargo("port_box")) return false;',
        '',
        '  // Garage 18 saved after an alternate route flag:',
        '  // state.activeStep remains STEP_NONE after reload on RC-42/RC-43!',
        '  if (state.activeStep != STEP_DELIVER_TO_DEPOT) {',
        '    return false; // Depot rejects the box!',
        '  }',
        '  AwardMissionClear(state);',
        '  return true;',
        '}'
      ],
      output: 'Dock 17: activeStep intact -> Depot ACCEPTS box.\nGarage 18 (RC-43): activeStep == STEP_NONE -> Depot REJECTS box! Needs RC-44.'
    },
    {
      name: 'README_RC43.md',
      lines: [
        '# RC-43 Patch Notes (Engineering & Art)',
        '- Restores objective map pin after checkpoint load.',
        '- Known open question: does Garage 18 restore activeStep?',
        '- Profiling budget: 16.7 ms/frame (60 FPS), pin < 1.0 s.',
        '- Harbor rush hour trace: 22 ms/frame, pin at 2.4 s.'
      ],
      output: 'Checklist: Compare change against K1 rule (box kept, pin visible, mission advances).'
    }
  ];

  const searchIndex = [
    { keys: ['checkpoint', 'save', 'pin', 'gta', 'bug', 'rc-42', 'rc-43', 'rc-44'],
      title: 'Grand Test Auto — Checkpoint Regression Tracker',
      url: 'http://intranet.popstar.local/builds/rc-43',
      desc: 'Playtesters lost the depot pin after reloading Dock 17 & Garage 18. RC-43 restores the pin; verify delivery completion separately.' },
    { keys: ['tmmi', 'tamar', 'policy', 'audit', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6'],
      title: 'Popstar TMMi v2.0 & TAMAR Pocket Reference',
      url: 'http://intranet.popstar.local/qa/tmmi-guide',
      desc: 'Level 2: 2.1 Policy, 2.2 Planning, 2.3 Monitoring, 2.4 Execution, 2.5 Environment, 2.6 Habit. Level 3: Support & Engineering.' },
    { keys: ['rosie', 'cookie', 'cafe', 'lunch', 'coffee', 'sandwich', 'salad'],
      title: "Rosie's Café — Today's Menu (Floor G)",
      url: 'http://intranet.popstar.local/cafe/menu',
      desc: 'Filter coffee is free! Espresso 3 cr, Latte 5 cr, Apple cookie 2 cr, Salad 6 cr, Cheese sandwich 7 cr (includes cold drink).' },
    { keys: ['garage', 'dock', 'taxi', 'ozan', 'kit'],
      title: 'Zendesk Queue — SUP-208 & SUP-211',
      url: 'http://intranet.popstar.local/support/tickets',
      desc: 'SUP-208 (Kit · Dock 17) delivered by memory. SUP-211 (Ozan · Garage 18) was rejected at the depot gate.' },
    { keys: ['star', 'hopper', 'arcade', 'game', 'score'],
      title: 'Star Hopper Cabinet Leaderboard (Floors 1 & 5)',
      url: 'http://intranet.popstar.local/arcade/star-hopper',
      desc: '12 waves, 3 shields. Catch gold stars, dodge purple rocks. Catch 6+ stars in one run to earn the Wish Upon a Star award.' }
  ];

  const deletedFiles = [
    { name: 'checkpoint_rule_FINAL_v2_REAL.doc', size: '14 KB', date: '08:42',
      preview: 'Draft note: "Missions should probably work after loading." — Rejected by Leo: too vague to pass or fail.' },
    { name: 'RC-41_do_not_ship.zip', size: '418 MB', date: 'Yesterday',
      preview: 'Archived dev build before the harbor bridge lighting pass. Missing checkpoint save manifest.' },
    { name: 'rosie_secret_cookie_recipe.txt', size: '2 KB', date: 'Monday',
      preview: 'Warm spiced apples, brown butter, and one extra pinch of cinnamon. Keep away from Production!' },
    { name: 'retest_not_needed_trust_me.log', size: '1 KB', date: '09:05',
      preview: 'Comment: "It compiled on my machine and runs at 71 FPS!" — Note from Zoe: Never close a ticket without retesting the fix.' }
  ];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function svgIcon(paths, box = '0 0 24 24') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', box);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths;
    return svg;
  }

  function connect({ state, show, close, chime, refresh }) {
    let openWin = null;
    let startOpen = false;
    let codeFile = 0;
    let terminalMsg = 'Ready. Select "Run Build Check" to inspect RC-42 / RC-43 behavior.';
    let browserTab = 'search';
    let searchQuery = '';
    let searchResults = searchIndex.slice(0, 3);
    let trashIdx = 0;
    let mailIdx = 0;
    let photoIdx = 0;
    let noteFeedback = '';

    function syncTitle(title) {
      $('caption').textContent = 'Popstar OS 98';
      $('heading').textContent = title;
    }

    function openApp(id) {
      startOpen = false;
      openWin = id;
      noteFeedback = '';
      if (id === 'photos') photoIdx = 0;
      render();
    }

    function renderWindow(appId, title, iconPaths, bodyBuilder) {
      const win = el('section', 'win98-window win-' + appId);
      const bar = el('div', 'win98-titlebar');
      const left = el('div', 'win98-title-left');
      left.append(svgIcon(iconPaths), el('span', '', title));
      const controls = el('div', 'win98-controls');
      const minBtn = el('button', 'win98-ctrl', '_');
      minBtn.type = 'button';
      minBtn.title = 'Minimize';
      minBtn.onclick = () => { chime(460); openWin = null; render(); };
      const closeBtn = el('button', 'win98-ctrl close-x', '×');
      closeBtn.type = 'button';
      closeBtn.title = 'Close window';
      closeBtn.onclick = () => { chime(460); openWin = null; render(); };
      controls.append(minBtn, closeBtn);
      bar.append(left, controls);

      const content = el('div', 'win98-body');
      bodyBuilder(content);
      win.append(bar, content);
      return win;
    }

    function renderComputer(body) {
      const hero = el('div', 'pc-sys-hero');
      const pic = el('canvas', 'pc-sys-avatar');
      Cast.portrait(pic, state.player.id, true);
      const info = el('div', 'pc-sys-info');
      info.append(
        el('b', '', 'Popstar OS 98 · Workstation #' + ((state.role?.[1] || 0) + 104)),
        el('div', '', 'User: ' + (state.name || 'Junior') + ' · ' + (state.role ? state.role[0] : 'Visitor')),
        el('div', '', 'Studio Clock: ' + Life.timeLabel(state.elapsed) + ' · Energy: ' + Math.round(state.day.energy) + '%'),
        el('div', '', 'Active Case: ' + (state.story ? state.story.unit.title + ' (' + (state.story.node.ending ? 'Completed' : state.story.node.goal) + ')' : 'None started yet'))
      );
      hero.append(pic, info);

      const drives = el('div', 'pc-drives');
      const driveList = [
        ['C:\\POPSTAR_OS', 'System & Apps', '68% free'],
        ['D:\\GTA_BUILDS', 'DEV-41, RC-42, RC-43', '1.4 GB'],
        ['E:\\SAVES', 'Dock 17, Garage 18, Taxi 04', state.explore.found.length + '/8 keepsakes']
      ];
      for (const [name, sub, stat] of driveList) {
        const d = el('div', 'pc-drive');
        d.append(el('b', '', name), el('span', '', sub), el('small', '', stat));
        drives.append(d);
      }
      body.append(hero, drives);
    }

    function renderCodeStudio(body) {
      const ide = el('div', 'ide-shell');
      const sidebar = el('div', 'ide-sidebar');
      sidebar.append(el('div', 'ide-side-title', 'EXPLORER · GTA'));
      codeFiles.forEach((f, idx) => {
        const b = el('button', 'ide-file' + (idx === codeFile ? ' active' : ''), f.name);
        b.type = 'button';
        b.onclick = () => { chime(600); codeFile = idx; render(); };
        sidebar.append(b);
      });

      const main = el('div', 'ide-main');
      const current = codeFiles[codeFile];
      const editor = el('pre', 'ide-code');
      current.lines.forEach((line, idx) => {
        const row = el('div', 'ide-line' + (/BUG|TODO|false|REJECTS/i.test(line) ? ' warn' : ''));
        row.append(el('span', 'ide-ln', String(idx + 1)), el('code', '', line || ' '));
        editor.append(row);
      });

      const term = el('div', 'ide-terminal');
      const termBar = el('div', 'ide-term-bar');
      termBar.append(el('span', '', 'TERMINAL · Rig Check'));
      const runBtn = el('button', 'ide-run', '▶ Run Build Check');
      runBtn.type = 'button';
      runBtn.onclick = () => {
        chime(587, 784);
        terminalMsg = '$ check-build --file ' + current.name + '\n' + current.output;
        render();
      };
      termBar.append(runBtn);
      const out = el('pre', 'ide-term-out', terminalMsg);
      term.append(termBar, out);
      main.append(editor, term);
      ide.append(sidebar, main);
      body.append(ide);
    }

    function runSearch(query) {
      searchQuery = query;
      const q = query.trim().toLowerCase();
      if (!q) {
        searchResults = searchIndex.slice(0, 4);
        return;
      }
      const matches = searchIndex.filter(item =>
        item.keys.some(k => q.includes(k) || k.includes(q)) ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
      );
      searchResults = matches.length ? matches : [{
        title: 'No intranet matches for "' + query.trim() + '"',
        url: 'http://intranet.popstar.local/search',
        desc: 'Try searching: checkpoint, TMMi, rosie, garage, dock, or star hopper.'
      }];
    }

    function renderBrowser(body) {
      const urls = {
        search: 'http://popsearch.popstar.local/',
        wiki: 'http://wiki.popstar.local/design/checkpoints',
        tickets: 'http://zendesk.popstar.local/queue',
        news: 'http://intranet.popstar.local/news'
      };
      const toolbar = el('div', 'net-toolbar');
      const homeBtn = el('button', 'win98-btn', '🏠 Home');
      homeBtn.type = 'button';
      homeBtn.onclick = () => { chime(600); browserTab = 'search'; render(); };
      const addr = el('div', 'net-url', urls[browserTab]);
      toolbar.append(homeBtn, addr);

      const bookmarks = el('div', 'net-bookmarks');
      for (const [key, label] of [['search', 'PopSearch'], ['wiki', 'Design Wiki'], ['tickets', 'Ticket Board'], ['news', 'Studio News']]) {
        const bm = el('button', 'net-bm' + (browserTab === key ? ' active' : ''), label);
        bm.type = 'button';
        bm.onclick = () => { chime(600); browserTab = key; render(); };
        bookmarks.append(bm);
      }

      const page = el('div', 'net-page');
      if (browserTab === 'search') {
        const logo = el('div', 'popsearch-logo');
        [['P', '#4285f4'], ['o', '#ea4335'], ['p', '#fbbc05'], ['S', '#4285f4'], ['e', '#34a853'], ['a', '#ea4335'], ['r', '#4285f4'], ['c', '#fbbc05'], ['h', '#34a853']]
          .forEach(([ch, color]) => {
            const s = el('span', '', ch);
            s.style.color = color;
            logo.append(s);
          });
        const form = el('form', 'popsearch-form');
        const input = document.createElement('input');
        input.type = 'text';
        input.value = searchQuery;
        input.placeholder = 'Search Popstar intranet (checkpoint, TMMi, rosie, garage...)';
        input.setAttribute('aria-label', 'PopSearch query');
        const go = el('button', 'win98-btn primary', 'Search');
        go.type = 'submit';
        const lucky = el('button', 'win98-btn', "I'm Feeling Lucky");
        lucky.type = 'button';
        lucky.onclick = () => {
          chime(660);
          const pick = searchIndex[Math.floor(Math.random() * searchIndex.length)];
          searchQuery = pick.keys[0];
          searchResults = [pick];
          render();
        };
        form.onsubmit = e => {
          e.preventDefault();
          chime(640);
          runSearch(input.value);
          render();
        };
        const btnRow = el('div', 'popsearch-actions');
        btnRow.append(go, lucky);
        form.append(input, btnRow);

        const chips = el('div', 'popsearch-chips');
        for (const tag of ['checkpoint', 'TMMi', 'rosie', 'garage', 'star']) {
          const c = el('button', 'net-chip', tag);
          c.type = 'button';
          c.onclick = () => { chime(600); runSearch(tag); render(); };
          chips.append(c);
        }

        const results = el('div', 'net-results');
        for (const r of searchResults) {
          const item = el('div', 'net-result');
          item.append(el('small', '', r.url), el('b', '', r.title), el('p', '', r.desc));
          results.append(item);
        }
        page.append(logo, form, chips, results);
      } else if (browserTab === 'wiki') {
        page.append(
          el('h3', 'net-h3', 'Design Wiki · Checkpoint Testing (Draft)'),
          el('div', 'net-meta', 'Author: Leo · Last edit: 8 months ago · Owner: none · Views in 3 months: 2'),
          el('blockquote', 'net-quote', '“Missions should work after loading a save. Test it if you have time.”'),
          el('p', '', 'Status: Unverified across mission teams. Hotel Run notes still link here instead of listing reload steps.')
        );
      } else if (browserTab === 'tickets') {
        page.append(
          el('h3', 'net-h3', 'Player Support · Active Save Tickets'),
          el('div', 'net-ticket', 'SUP-208 · Kit (RC-42, Dock 17 at 09:12) — Pin vanished after reload, but Kit remembered the depot and finished.'),
          el('div', 'net-ticket', 'SUP-211 · Ozan (RC-42, Garage 18 at 09:16) — Pin vanished after reload, and the depot refused the box.')
        );
      } else {
        page.append(
          el('h3', 'net-h3', 'Popstar Studio Intranet · Today'),
          el('div', 'net-ticket', 'Launch Window: Grand Test Auto RC-42 / RC-43 review is underway before Sam’s Floor 7 meeting.'),
          el('div', 'net-ticket', "Rosie's Café: Filter coffee is free. Salad 6 cr · Cheese sandwich 7 cr · Apple cookie 2 cr."),
          el('div', 'net-ticket', 'Arcade: Star Hopper best score today is ' + state.explore.best + ' / 12.')
        );
      }
      body.append(toolbar, bookmarks, page);
    }

    function renderNotepad(body) {
      const menu = el('div', 'win98-menubar', 'File   Edit   Format   Help');
      const wrap = el('div', 'notepad-wrap');
      const field = document.createElement('textarea');
      field.className = 'notepad-area';
      field.value = state.explore.note;
      field.maxLength = 180;
      field.rows = 6;
      field.setAttribute('aria-label', 'Desk note');
      field.placeholder = 'Write a note (up to 180 chars) to print on Floors 2 and 6...';

      const foot = el('div', 'notepad-foot');
      const counter = el('span', 'notepad-count', field.value.length + ' / 180');
      field.oninput = () => { counter.textContent = field.value.length + ' / 180'; };
      const saveBtn = el('button', 'win98-btn primary', 'Save note');
      saveBtn.type = 'button';
      saveBtn.onclick = () => {
        chime(720);
        state.explore.note = field.value.trim();
        noteFeedback = 'Saved! Print it on Floor 2 or 6.';
        refresh();
        openWin = null;
        render();
      };
      foot.append(counter, saveBtn);
      wrap.append(field, foot);
      body.append(menu, wrap);
      setTimeout(() => field.focus(), 0);
    }

    function renderInbox(body) {
      const data = state.explore;
      const messages = [
        { from: 'Tess · Studio Coordinator', subject: 'Keepsake scavenger hunt!',
          body: 'I hid a keepsake on each floor. Look for a glint near the furniture. Want a hint?' +
            (data.reply ? '\n\n[You]: Yes, please!\n[Tess]: Start on G. Look just to the right of the reception counter.' : ''),
          canReply: !data.reply },
        { from: 'Mina · Reception', subject: 'Your workstation & badge',
          body: state.role ? 'Welcome! Your computer is at the mint nameplate on floor ' + state.role[1] + ' (' + floors[state.role[1]] + ').' : 'Visit reception on Floor G to print your staff badge.' },
        { from: 'Sam · Project Manager', subject: 'Checkpoint recovery check',
          body: 'Players reported losing the map pin after loading a checkpoint save. Check your floor’s task and bring your findings to Floor 7.' },
        { from: 'Star Hopper Cabinet', subject: 'Daily arcade stats',
          body: data.best ? 'Your best run today caught ' + data.best + ' stars out of 12.' : 'No completed runs yet today. Try the arcade cabinets on Floors 1 and 5!' }
      ];
      mailIdx = Math.min(mailIdx, messages.length - 1);
      const split = el('div', 'mail-shell');
      const list = el('div', 'mail-list');
      messages.forEach((m, i) => {
        const row = el('button', 'mail-row' + (i === mailIdx ? ' active' : ''));
        row.type = 'button';
        row.append(el('b', '', m.subject), el('small', '', m.from));
        row.onclick = () => { chime(600); mailIdx = i; render(); };
        list.append(row);
      });
      const reader = el('div', 'mail-reader');
      const cur = messages[mailIdx];
      reader.append(el('b', '', cur.subject), el('small', 'mail-from', 'From: ' + cur.from), el('p', '', cur.body));
      if (cur.canReply) {
        const replyBtn = el('button', 'win98-btn primary', 'Reply to Tess');
        replyBtn.type = 'button';
        replyBtn.onclick = () => { chime(720); data.reply = true; refresh(); render(); };
        reader.append(replyBtn);
      }
      split.append(list, reader);
      body.append(split);
    }

    function renderPhotos(body) {
      const cards = state.day.cards;
      if (!cards.length) {
        body.append(el('div', 'pc-empty', 'No postcards collected yet. Inspect a landmark (press E near ★) on any floor to unlock it here!'));
        return;
      }
      photoIdx = ((photoIdx % cards.length) + cards.length) % cards.length;
      const floor = cards[photoIdx];
      const [, , name, crop, description] = Interiors[floor].exhibit;
      syncTitle(name);
      const bar = el('div', 'photo-bar');
      const prev = el('button', 'win98-btn', '◀ Prev');
      prev.type = 'button';
      prev.onclick = () => { chime(580); photoIdx--; render(); };
      const next = el('button', 'win98-btn', 'Next ▶');
      next.type = 'button';
      next.onclick = () => { chime(580); photoIdx++; render(); };
      bar.append(prev, el('span', '', (photoIdx + 1) + ' / ' + cards.length + ' · ' + floors[floor] + ' — ' + name), next);
      const canvas = el('canvas', 'pc-photo-canvas');
      View.detail(canvas, floor, crop);
      body.append(bar, canvas, el('p', 'pc-photo-desc', description));
    }

    function renderMusic(body) {
      const data = state.explore;
      const player = el('div', 'winpop-shell');
      const lcd = el('div', 'winpop-lcd');
      const trackName = data.track === null ? 'AUTO · ' + (floors[state.scene.floor] || 'Street') : 'FLR ' + (data.track || 'G') + ' · ' + floors[data.track];
      const playing = Session.settings.sound && Session.settings.music;
      const eq = el('div', 'winpop-eq' + (playing ? ' active' : ''));
      for (let i = 0; i < 8; i++) eq.append(el('span'));
      lcd.append(el('div', 'winpop-title', 'WINPOP AUDIO 2.98'), el('div', 'winpop-track', trackName), eq);

      const list = el('div', 'winpop-list');
      const setTrack = track => {
        data.track = track;
        Session.settings.music = true;
        Session.saveSettings();
        Soundscape.stop();
        chime(640);
        refresh();
        render();
      };
      const autoBtn = el('button', 'winpop-row' + (data.track === null ? ' active' : ''), '00. Follow current floor');
      autoBtn.type = 'button';
      autoBtn.onclick = () => setTrack(null);
      list.append(autoBtn);
      floors.forEach((name, f) => {
        const btn = el('button', 'winpop-row' + (data.track === f ? ' active' : ''), '0' + (f + 1) + '. ' + name + ' Motif');
        btn.type = 'button';
        btn.onclick = () => setTrack(f);
        list.append(btn);
      });
      player.append(lcd, list);
      body.append(player);
    }

    function renderTrash(body) {
      const empty = !!state.explore.trash;
      const bar = el('div', 'trash-bar');
      const action = el('button', 'win98-btn' + (empty ? '' : ' primary'), empty ? 'Restore files' : 'Empty Recycle Bin');
      action.type = 'button';
      action.onclick = () => {
        chime(empty ? 620 : 320, empty ? 760 : 220);
        state.explore.trash = !empty;
        refresh();
        render();
      };
      bar.append(el('span', '', empty ? '0 objects' : deletedFiles.length + ' objects'), action);

      const list = el('div', 'trash-list');
      if (empty) {
        list.append(el('div', 'pc-empty', 'Recycle Bin is empty. Clean desk, clean test environment!'));
      } else {
        deletedFiles.forEach((f, i) => {
          const row = el('button', 'trash-row' + (i === trashIdx ? ' active' : ''));
          row.type = 'button';
          row.append(el('b', '', f.name), el('span', '', f.size), el('small', '', f.date));
          row.onclick = () => { chime(600); trashIdx = i; render(); };
          list.append(row);
        });
      }
      const preview = el('div', 'trash-preview', empty ? 'No deleted file selected.' : deletedFiles[trashIdx].preview);
      body.append(bar, list, preview);
    }

    function renderActiveWindow() {
      const app = desktopApps.find(a => a.id === openWin);
      if (!app) return null;
      const icon = app.icon || (state.explore.trash ? app.iconEmpty : app.iconFull);
      const titles = {
        computer: 'My Computer',
        code: 'Code Studio — Popstar GTA',
        browser: 'Popstar Net',
        notepad: 'Untitled - Notepad',
        inbox: 'Studio Mail - Inbox',
        photos: 'Photo viewer',
        music: 'WinPop Audio Player',
        trash: 'Recycle Bin'
      };
      syncTitle(titles[openWin]);
      const builders = {
        computer: renderComputer,
        code: renderCodeStudio,
        browser: renderBrowser,
        notepad: renderNotepad,
        inbox: renderInbox,
        photos: renderPhotos,
        music: renderMusic,
        trash: renderTrash
      };
      return renderWindow(openWin, titles[openWin], icon, builders[openWin]);
    }

    function render() {
      const contents = $('contents');
      contents.replaceChildren();
      const shell = el('div', 'device-shell pc-shell');
      const crt = el('div', 'crt-frame');
      const bezel = el('div', 'crt-bezel');
      const monitor = el('div', 'crt-screen');
      const desktop = el('div', 'win98-desktop');

      const icons = el('div', 'win98-icons');
      for (const app of desktopApps) {
        const btn = el('button', 'win98-icon' + (openWin === app.id ? ' selected' : ''));
        btn.type = 'button';
        const svg = app.id === 'trash' ? (state.explore.trash ? app.iconEmpty : app.iconFull) : app.icon;
        btn.append(svgIcon(svg), el('span', '', app.label));
        btn.onclick = () => { chime(640); openApp(app.id); };
        icons.append(btn);
      }
      desktop.append(icons);

      if (noteFeedback && !openWin) {
        desktop.append(el('div', 'win98-toast', noteFeedback));
      }

      if (openWin) {
        const win = renderActiveWindow();
        if (win) desktop.append(win);
      } else {
        syncTitle('Popstar OS');
      }

      if (startOpen) {
        const menu = el('div', 'win98-start-menu');
        const rail = el('div', 'win98-start-rail', 'POPSTAR 98');
        const list = el('div', 'win98-start-list');
        for (const app of desktopApps) {
          const item = el('button', 'win98-start-item');
          item.type = 'button';
          const svg = app.id === 'trash' ? (state.explore.trash ? app.iconEmpty : app.iconFull) : app.icon;
          item.append(svgIcon(svg), el('span', '', app.label));
          item.onclick = () => { chime(640); openApp(app.id); };
          list.append(item);
        }
        menu.append(rail, list);
        desktop.append(menu);
      }

      const taskbar = el('div', 'win98-taskbar');
      const startBtn = el('button', 'win98-start-btn' + (startOpen ? ' open' : ''));
      startBtn.type = 'button';
      startBtn.append(svgIcon('<path d="M12 2 14.9 8.6 22 9.3 16.6 14 18.2 21 12 17.3 5.8 21 7.4 14 2 9.3 9.1 8.6Z" fill="#ffcf40" stroke="#1e2238" stroke-width="1.3"/>'), el('span', '', 'Start'));
      startBtn.onclick = () => { chime(580); startOpen = !startOpen; render(); };

      const tasks = el('div', 'win98-tasks');
      if (openWin) {
        const app = desktopApps.find(a => a.id === openWin);
        const tab = el('button', 'win98-task-tab active', app.label);
        tab.type = 'button';
        tab.onclick = () => { chime(500); openWin = null; render(); };
        tasks.append(tab);
      }

      const tray = el('div', 'win98-tray');
      tray.append(
        el('span', '', Session.settings.sound ? '🔊' : '🔇'),
        el('span', '', Life.timeLabel(state.elapsed))
      );
      taskbar.append(startBtn, tasks, tray);

      monitor.append(desktop, taskbar);
      bezel.append(monitor);

      const chin = el('div', 'crt-chin');
      const brand = el('div', 'crt-brand', 'POPSTAR CRT-17 · TURBO');
      const controls = el('div', 'crt-power-wrap');
      const led = el('span', 'crt-led');
      const power = el('button', 'crt-power', 'Shut down');
      power.type = 'button';
      power.onclick = () => { chime(330, 220); closeAll(); close(); };
      controls.append(led, power);
      chin.append(brand, controls);

      crt.append(bezel, chin);
      shell.append(crt);
      contents.append(shell);

      $('help').textContent = openWin ? 'Esc to return to desktop' : 'Select an icon to open · Esc or Shut down to leave PC';
      if (openWin !== 'notepad' && openWin !== 'browser') {
        (contents.querySelector('.win98-window button, .win98-icon') || $('close')).focus({ preventScroll: true });
      }
    }

    function open() {
      openWin = null;
      startOpen = false;
      noteFeedback = '';
      show('pc-shell', 9, 'Popstar OS 98', 'Popstar OS', '');
      render();
    }

    function back() {
      if (startOpen) {
        startOpen = false;
        render();
        return true;
      }
      if (openWin) {
        openWin = null;
        render();
        return true;
      }
      return false;
    }

    function closeAll() {
      openWin = null;
      startOpen = false;
    }

    return { open, back, closeAll };
  }

  return { connect };
})();
