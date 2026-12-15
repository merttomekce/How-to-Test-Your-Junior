// Pocket Star: iPhone-style smartphone interface for studio exploration and quick status.
const Phone = (() => {
  const $ = id => document.getElementById(id);
  const { people, floors, finds } = Studio;

  const appDefs = [
    { id: 'messages', label: 'Messages', tone: 'green', dock: true,
      icon: '<path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path fill="#31c759" d="M6 10h12v1.6H6zm0 3.2h8v1.6H6z"/>' },
    { id: 'contacts', label: 'Contacts', tone: 'orange',
      icon: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5v.5H5z"/>' },
    { id: 'map', label: 'Floor map', tone: 'sky', dock: true,
      icon: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z"/><path fill="#1e88e5" d="M9 4v13.5m6-11V20" stroke="#1e88e5" stroke-width="1.5"/>' },
    { id: 'gallery', label: 'Gallery', tone: 'rose',
      icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="2" fill="#ff9f43"/><path d="M5 17l4.5-4.5 3.5 3.5 2.5-2.5L19 17Z" fill="#20bf6b"/>' },
    { id: 'collection', label: 'Collection', tone: 'purple',
      icon: '<path d="M12 3 4.5 10 12 21l7.5-11Z"/><path d="M4.5 10h15M12 3v18" stroke="#7d4cdb" stroke-width="1.4"/>' },
    { id: 'awards', label: 'Awards', tone: 'gold',
      icon: '<path d="M7 4h10v5a5 5 0 0 1-10 0Zm-3 1h3v4H5a1.5 1.5 0 0 1-1-1.4Zm13 0h3v2.6A1.5 1.5 0 0 1 19 9h-2Zm-6 9h2v3h3v2H8v-2h3Z"/>' },
    { id: 'id', label: 'Staff ID', tone: 'teal', dock: true,
      icon: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="10" r="2.6" fill="#0d7a77"/><path d="M7.5 16.5c.8-2 2.4-3 4.5-3s3.7 1 4.5 3Z" fill="#0d7a77"/>' },
    { id: 'audio', label: 'Audio', tone: 'indigo',
      icon: '<path d="M10 16.5a2.5 2.5 0 1 1-1.5-2.3V6l9-1.8v8.5a2.5 2.5 0 1 1-1.5-2.3V7.3l-6 1.2Z"/>' },
    { id: 'notes', label: 'Notes', tone: 'amber',
      icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path fill="#d48806" d="M8 8h8v1.6H8zm0 3.5h8v1.6H8zm0 3.5h5v1.6H8z"/>' }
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

  function connect({ state, show, close, chime, refresh, drawMap, awardsList }) {
    let view = 'home';
    let photoFloor = null;
    let directMap = false;

    function syncTitle(title, caption = 'Pocket Star') {
      $('caption').textContent = caption;
      $('heading').textContent = title;
    }

    function dynamicText() {
      const data = state.explore;
      if (!data.reply) return 'Tess · 1 unread';
      if (state.story && !state.story.node.ending) return 'Floor ' + state.story.node.floor + ' · ' + state.story.unit.title;
      if (state.player.seat) return 'Charging · +' + Math.round(state.day.energy) + '%';
      return floors[state.scene.floor] || 'Popstar Street';
    }

    function appBadge(id) {
      const data = state.explore;
      if (id === 'messages' && !data.reply) return '1';
      if (id === 'contacts' && state.met.size) return String(state.met.size);
      if (id === 'collection' && data.found.length) return data.found.length + '/8';
      if (id === 'awards' && data.earned.length) return data.earned.length + '/8';
      return '';
    }

    function renderStatusBar() {
      const bar = el('div', 'phone-status');
      const time = el('span', 'phone-time', Life.timeLabel(state.elapsed));
      const island = el('div', 'phone-island');
      const dot = el('i', !state.explore.reply ? 'ping' : '');
      island.append(dot, el('span', '', dynamicText()));

      const right = el('div', 'phone-indicators');
      const signal = el('span', 'phone-signal');
      signal.textContent = '5G';
      const energy = Math.round(state.day.energy);
      const battery = el('span', 'phone-battery' + (energy < 25 ? ' low' : '') + (state.player.seat ? ' charging' : ''));
      battery.title = 'Energy ' + energy + '%';
      const fill = el('span', 'phone-battery-fill');
      fill.style.width = Math.max(8, Math.min(100, energy)) + '%';
      battery.append(fill);
      right.append(signal, el('span', 'phone-pct', energy + '%'), battery);
      bar.append(time, island, right);
      return bar;
    }

    function renderNav(title, onBack) {
      const nav = el('div', 'phone-nav');
      const backBtn = el('button', 'phone-back', '‹ Back');
      backBtn.type = 'button';
      backBtn.onclick = () => { chime(520); onBack(); };
      const label = el('strong', 'phone-nav-title', title);
      nav.append(backBtn, label);
      return nav;
    }

    function renderHome(screen) {
      syncTitle('Pocket Star');
      const widget = el('div', 'phone-widget');
      const loc = $('location').textContent || floors[state.scene.floor] || 'Studio Street';
      const top = el('div', 'phone-widget-top');
      top.append(el('b', '', loc), el('span', '', state.day.credits + ' cr'));
      const sub = el('div', 'phone-widget-goal', $('goal').textContent || 'Explore Popstar Games');
      widget.append(top, sub);
      screen.append(widget);

      const grid = el('div', 'phone-grid');
      for (const app of appDefs) {
        const btn = el('button', 'phone-app');
        btn.type = 'button';
        const iconWrap = el('span', 'phone-squircle tone-' + app.tone);
        iconWrap.append(svgIcon(app.icon));
        const badge = appBadge(app.id);
        if (badge) iconWrap.append(el('em', 'phone-badge' + (app.id === 'messages' ? ' alert' : ''), badge));
        btn.append(iconWrap, el('span', 'phone-app-label', app.label));
        btn.onclick = () => {
          chime(640);
          view = app.id;
          photoFloor = null;
          render();
        };
        grid.append(btn);
      }
      screen.append(grid);

      const dock = el('div', 'phone-dock');
      for (const id of ['messages', 'map', 'id']) {
        const app = appDefs.find(a => a.id === id);
        const btn = el('button', 'phone-dock-btn');
        btn.type = 'button';
        btn.setAttribute('aria-label', app.label);
        btn.title = app.label;
        const sq = el('span', 'phone-squircle tone-' + app.tone);
        sq.append(svgIcon(app.icon));
        const badge = appBadge(app.id);
        if (badge && id === 'messages') sq.append(el('em', 'phone-badge alert', badge));
        btn.append(sq);
        btn.onclick = () => { chime(640); view = app.id; render(); };
        dock.append(btn);
      }
      const lockBtn = el('button', 'phone-dock-btn');
      lockBtn.type = 'button';
      lockBtn.setAttribute('aria-label', 'Close phone');
      lockBtn.title = 'Close phone';
      const lockSq = el('span', 'phone-squircle tone-dark');
      lockSq.append(svgIcon('<path d="M7 10V7.5a5 5 0 0 1 10 0V10h1.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10Zm2 0h6V7.5a3 3 0 0 0-6 0Z"/>'));
      lockBtn.append(lockSq);
      lockBtn.onclick = () => { chime(440); closeAll(); close(); };
      dock.append(lockBtn);
      screen.append(dock);
    }

    function renderMessages(screen) {
      syncTitle('Messages');
      screen.append(renderNav('Messages', () => { view = 'home'; render(); }));
      const data = state.explore;
      const body = el('div', 'phone-body phone-chat');
      const bubbles = [
        ['Tess', 'I hid a keepsake on each floor. Look for a glint near the furniture. Want a hint?', false]
      ];
      if (data.reply) {
        bubbles.push(
          [state.name || 'You', 'Yes, please!', true],
          ['Tess', 'Start on G. Look just to the right of the reception counter.', false]
        );
      }
      if (state.role) {
        bubbles.push(['Mina', 'Your computer is at the mint nameplate on floor ' + state.role[1] + '.', false]);
      }
      if (state.story && !state.story.node.ending) {
        bubbles.push(['Case · ' + state.story.unit.title, state.story.node.goal + ' (Floor ' + state.story.node.floor + ').', false]);
      }
      if (data.best) {
        bubbles.push(['Star Hopper', 'Your best run today caught ' + data.best + ' stars.', false]);
      }
      for (const [sender, text, mine] of bubbles) {
        const msg = el('div', 'chat-msg' + (mine ? ' mine' : ''));
        msg.append(el('small', 'chat-sender', sender), el('div', 'chat-bubble', text));
        body.append(msg);
      }
      screen.append(body);

      if (!data.reply) {
        const bar = el('div', 'phone-chat-bar');
        const reply = el('button', 'phone-primary', 'Reply to Tess');
        reply.type = 'button';
        reply.onclick = () => {
          chime(720);
          data.reply = true;
          refresh();
          render();
        };
        bar.append(reply);
        screen.append(bar);
      }
    }

    function renderContacts(screen) {
      syncTitle('Contacts');
      screen.append(renderNav('Contacts (' + state.met.size + ')', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-list');
      if (!state.met.size) {
        body.append(el('div', 'phone-empty', 'Introduce yourself to colleagues in the studio to add them to your directory.'));
      } else {
        for (const id of state.met) {
          const [name, role] = people[id];
          const rank = Daily.rank(state.day, id);
          const card = el('div', 'phone-card contact-card');
          const avatar = el('span', 'contact-avatar', name[0]);
          const info = el('div', 'contact-info');
          info.append(el('b', '', name), el('small', '', role));
          const pill = el('span', 'rank-pill rank-' + rank.toLowerCase().split(' ')[0], rank);
          card.append(avatar, info, pill);
          body.append(card);
        }
      }
      screen.append(body);
    }

    function renderMap(screen) {
      const loc = $('location').textContent || 'Floor map';
      syncTitle(loc);
      screen.append(renderNav(loc, () => {
        if (directMap) { closeAll(); close(); }
        else { view = 'home'; render(); }
      }));
      const body = el('div', 'phone-body phone-map-body');
      const canvas = el('canvas', 'phone-map-canvas');
      canvas.width = 560;
      canvas.height = 228;
      drawMap(canvas, state);
      const legend = el('div', 'phone-legend', 'Red · You · Mint · Staff · L · Lift · D · Desk · ★ · Landmark · A · Arcade · + · Device');
      const pin = el('button', 'phone-primary', state.explore.mini ? 'Hide mini map' : 'Pin mini map');
      pin.type = 'button';
      pin.onclick = () => {
        chime(660);
        state.explore.mini = !state.explore.mini;
        closeAll();
        close();
      };
      body.append(canvas, legend, pin);
      screen.append(body);
    }

    function renderGallery(screen) {
      if (photoFloor !== null) {
        const [, , name, crop, description] = Interiors[photoFloor].exhibit;
        syncTitle(name);
        screen.append(renderNav(name, () => { photoFloor = null; render(); }));
        const body = el('div', 'phone-body phone-photo-body');
        const canvas = el('canvas', 'phone-photo-canvas');
        View.detail(canvas, photoFloor, crop);
        body.append(canvas, el('p', 'phone-photo-desc', description));
        screen.append(body);
        return;
      }
      syncTitle('Gallery');
      screen.append(renderNav('Gallery (' + state.day.cards.length + '/8)', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-gallery');
      floors.forEach((floorName, f) => {
        const unlocked = state.day.cards.includes(f);
        if (unlocked) {
          const card = el('button', 'gallery-card unlocked');
          card.type = 'button';
          const thumb = el('canvas', 'gallery-thumb');
          View.detail(thumb, f, Interiors[f].exhibit[3]);
          card.append(thumb, el('b', '', floorName), el('small', '', Interiors[f].exhibit[2]));
          card.onclick = () => { chime(640); photoFloor = f; render(); };
          body.append(card);
        } else {
          const locked = el('div', 'gallery-card locked');
          locked.append(el('span', 'gallery-lock', 'Floor ' + (f || 'G')), el('b', '', floorName), el('small', '', 'Inspect landmark'));
          body.append(locked);
        }
      });
      screen.append(body);
    }

    function renderCollection(screen) {
      syncTitle('Collection');
      const data = state.explore;
      screen.append(renderNav('Collection (' + data.found.length + '/8)', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body');
      const arcadeStat = el('div', 'phone-card', '');
      arcadeStat.append(el('b', '', 'Star Hopper best today'), el('span', 'rank-pill', data.best + ' stars'));
      body.append(arcadeStat);
      const grid = el('div', 'phone-trophy-grid');
      finds.forEach(([, , name], i) => {
        const got = data.found.includes(i);
        const item = el('div', 'trophy-item' + (got ? ' got' : ''));
        item.append(el('span', 'trophy-floor', 'Floor ' + (i || 'G')), el('b', '', got ? name : '???'), el('small', '', got ? 'Collected' : floors[i]));
        grid.append(item);
      });
      body.append(grid);
      screen.append(body);
    }

    function renderAwards(screen) {
      syncTitle('Awards');
      const data = state.explore;
      screen.append(renderNav('Awards (' + data.earned.length + '/' + awardsList.length + ')', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-list');
      const meter = el('div', 'award-meter');
      const fill = el('div', 'award-meter-fill');
      fill.style.width = Math.round(100 * data.earned.length / awardsList.length) + '%';
      meter.append(fill);
      body.append(meter);
      awardsList.forEach(([title, rule], i) => {
        const earned = data.earned.includes(i);
        const card = el('div', 'phone-card award-card' + (earned ? ' earned' : ''));
        card.append(el('span', 'award-star', earned ? '★' : '☆'), (() => {
          const box = el('div', 'contact-info');
          box.append(el('b', '', title), el('small', '', rule));
          return box;
        })());
        body.append(card);
      });
      screen.append(body);
    }

    function renderStaffId(screen) {
      syncTitle('Staff ID');
      screen.append(renderNav('Staff ID & Wallet', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body');
      const badgeCard = el('div', 'id-card');
      const portrait = el('canvas', 'id-portrait');
      Cast.portrait(portrait, state.player.id, true);
      const meta = el('div', 'id-meta');
      meta.append(
        el('small', '', 'POPSTAR GAMES · DAY 01'),
        el('b', '', state.name || 'New hire'),
        el('span', '', state.role ? state.role[0] : 'Visitor (get badge on G)'),
        el('em', '', state.role ? 'Home · Floor ' + state.role[1] + ' (' + floors[state.role[1]] + ')' : 'Reception · Floor G')
      );
      badgeCard.append(portrait, meta);
      body.append(badgeCard);

      const rows = [
        ['Wallet', state.day.credits + ' cr · ' + (state.day.paid ? 'Noon pay received' : '12 cr due at noon')],
        ['Energy', Math.round(state.day.energy) + '% · ' + (state.player.coffee ? Daily.items[state.player.coffee].name + ' in hand' : 'No drink')],
        ['Cookies', state.day.cookies + ' apple cookie' + (state.day.cookies === 1 ? '' : 's')],
        ['Floors visited', state.visited.size + ' / 8']
      ];
      for (const [k, v] of rows) {
        const row = el('div', 'phone-card');
        row.append(el('b', '', k), el('small', '', v));
        body.append(row);
      }
      screen.append(body);
    }

    function renderAudio(screen) {
      syncTitle('Audio');
      screen.append(renderNav('Studio Audio', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-list');
      const settings = Session.settings;
      const mkToggle = (label, key) => {
        const btn = el('button', 'phone-card phone-toggle');
        btn.type = 'button';
        btn.append(el('b', '', label), el('span', 'rank-pill' + (settings[key] ? ' rank-close' : ''), settings[key] ? 'On' : 'Off'));
        btn.onclick = () => {
          settings[key] = !settings[key];
          if (key === 'sound' && settings.sound && !settings.volume) settings.volume = 75;
          Session.saveSettings();
          $('sound').setAttribute('aria-pressed', String(settings.sound && settings.volume > 0));
          Soundscape.stop();
          chime(660);
          render();
        };
        return btn;
      };
      body.append(mkToggle('Master sound', 'sound'), mkToggle('Music', 'music'), mkToggle('Ambient sounds', 'ambience'));
      const trackNote = el('small', 'phone-section-label', 'Background track (' + (state.explore.track === null ? 'Auto · current floor' : floors[state.explore.track]) + ')');
      body.append(trackNote);
      const autoBtn = el('button', 'phone-card' + (state.explore.track === null ? ' active-track' : ''), 'Follow current floor');
      autoBtn.type = 'button';
      autoBtn.onclick = () => { state.explore.track = null; chime(640); refresh(); render(); };
      body.append(autoBtn);
      floors.forEach((name, f) => {
        const tBtn = el('button', 'phone-card' + (state.explore.track === f ? ' active-track' : ''), 'Floor ' + (f || 'G') + ' · ' + name);
        tBtn.type = 'button';
        tBtn.onclick = () => {
          state.explore.track = f;
          settings.music = true;
          Session.saveSettings();
          chime(640);
          refresh();
          render();
        };
        body.append(tBtn);
      });
      screen.append(body);
    }

    function renderNotes(screen) {
      syncTitle('Notes');
      screen.append(renderNav('Desk Notes', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-list');
      const noteCard = el('div', 'phone-card note-block');
      noteCard.append(el('b', '', 'Saved Popstar OS note'), el('p', '', state.explore.note || 'No note saved yet. Write one at your home desk computer.'));
      const printCard = el('div', 'phone-card note-block');
      printCard.append(el('b', '', 'Bag printout'), el('p', '', state.explore.printout || 'Use a printer on floor 2 or 6 after saving a note.'));
      body.append(noteCard, printCard);
      screen.append(body);
    }

    function render() {
      const contents = $('contents');
      contents.replaceChildren();
      const shell = el('div', 'device-shell phone-shell');
      const bezel = el('div', 'phone-bezel');
      const screen = el('div', 'phone-screen');
      screen.append(renderStatusBar());

      if (view === 'home') renderHome(screen);
      else if (view === 'messages') renderMessages(screen);
      else if (view === 'contacts') renderContacts(screen);
      else if (view === 'map') renderMap(screen);
      else if (view === 'gallery') renderGallery(screen);
      else if (view === 'collection') renderCollection(screen);
      else if (view === 'awards') renderAwards(screen);
      else if (view === 'id') renderStaffId(screen);
      else if (view === 'audio') renderAudio(screen);
      else if (view === 'notes') renderNotes(screen);

      const homeBar = el('button', 'phone-home-bar');
      homeBar.type = 'button';
      homeBar.setAttribute('aria-label', view === 'home' ? 'Close phone' : 'Return to home screen');
      homeBar.onclick = () => {
        chime(500);
        if (back()) return;
        close();
      };
      screen.append(homeBar);
      bezel.append(screen);
      shell.append(bezel);
      contents.append(shell);
      $('help').textContent = view === 'home' ? 'Tab / Arrows to choose · Enter to open · P or Esc to close' : 'Esc to go back';
      (contents.querySelector('button:enabled') || $('close')).focus({ preventScroll: true });
    }

    function open() {
      view = 'home';
      photoFloor = null;
      directMap = false;
      show('phone-shell', 9, 'Pocket Star', 'Pocket Star', '');
      render();
    }

    function atlas(parent = 'phone') {
      view = 'map';
      photoFloor = null;
      directMap = !parent;
      show('phone-shell', 9, 'Pocket Star', $('location').textContent || 'Floor map', '');
      render();
    }

    function back() {
      if (photoFloor !== null) {
        photoFloor = null;
        render();
        return true;
      }
      if (view !== 'home' && !directMap) {
        view = 'home';
        render();
        return true;
      }
      return false;
    }

    function closeAll() {
      view = 'home';
      photoFloor = null;
      directMap = false;
    }

    return { open, atlas, back, closeAll };
  }

  return { connect };
})();
