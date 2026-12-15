// Pocket Star v2: iPhone-style smartphone with Lock Screen, expandable Dynamic Island,
// Control Center, synced Apple Music radio, Weather, Calculator, Stopwatch and 4-album Photos.
const Phone = (() => {
  const $ = id => document.getElementById(id);
  const { people, floors, finds } = Studio;

  const appDefs = [
    { id: 'messages', label: 'Messages', tone: 'green',
      icon: '<path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path fill="#31c759" d="M6 10h12v1.6H6zm0 3.2h8v1.6H6z"/>' },
    { id: 'contacts', label: 'Contacts', tone: 'orange',
      icon: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5v.5H5z"/>' },
    { id: 'map', label: 'Floor map', tone: 'sky',
      icon: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20Z"/><path fill="#1e88e5" d="M9 4v13.5m6-11V20" stroke="#1e88e5" stroke-width="1.5"/>' },
    { id: 'gallery', label: 'Gallery', tone: 'rose',
      icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="2" fill="#ff9f43"/><path d="M5 17l4.5-4.5 3.5 3.5 2.5-2.5L19 17Z" fill="#20bf6b"/>' },
    { id: 'audio', label: 'Audio', tone: 'indigo',
      icon: '<path d="M10 16.5a2.5 2.5 0 1 1-1.5-2.3V6l9-1.8v8.5a2.5 2.5 0 1 1-1.5-2.3V7.3l-6 1.2Z"/>' },
    { id: 'weather', label: 'Weather', tone: 'sky',
      icon: '<circle cx="10" cy="9.5" r="3.5" fill="#ffd15c"/><path d="M8 18h9a3 3 0 0 0 .4-5.97A4.5 4.5 0 0 0 8.6 11 3.5 3.5 0 0 0 8 18Z"/>' },
    { id: 'calc', label: 'Calculator', tone: 'dark',
      icon: '<rect x="5" y="3" width="14" height="18" rx="3" fill="#2c2f3e"/><path fill="#ff9f0a" d="M14 9h3v2h-3zm0 3h3v2h-3zm0 3h3v3h-3z"/><path fill="#fff" d="M7 6h10v2H7zm0 3h2v2H7zm3 0h2v2h-2zm-3 3h2v2H7zm3 0h2v2h-2zm-3 3h5v2H7z"/>' },
    { id: 'clock', label: 'Clock', tone: 'dark',
      icon: '<circle cx="12" cy="12" r="8.5" fill="#181b28" stroke="#fff" stroke-width="1.5"/><path d="M12 7v5l3.5 2" fill="none" stroke="#ff9f0a" stroke-width="1.8" stroke-linecap="round"/>' },
    { id: 'id', label: 'Staff ID', tone: 'teal',
      icon: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="10" r="2.6" fill="#0d7a77"/><path d="M7.5 16.5c.8-2 2.4-3 4.5-3s3.7 1 4.5 3Z" fill="#0d7a77"/>' },
    { id: 'collection', label: 'Collection', tone: 'purple',
      icon: '<path d="M12 3 4.5 10 12 21l7.5-11Z"/><path d="M4.5 10h15M12 3v18" stroke="#7d4cdb" stroke-width="1.4"/>' },
    { id: 'awards', label: 'Awards', tone: 'gold',
      icon: '<path d="M7 4h10v5a5 5 0 0 1-10 0Zm-3 1h3v4H5a1.5 1.5 0 0 1-1-1.4Zm13 0h3v2.6A1.5 1.5 0 0 1 19 9h-2Zm-6 9h2v3h3v2H8v-2h3Z"/>' },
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
  function btn(label, className, onclick) {
    const b = el('button', className, label);
    b.type = 'button';
    b.onclick = onclick;
    return b;
  }
  function fmtSec(ms) {
    const s = Math.floor(ms / 1000), m = Math.floor(s / 60), cs = Math.floor((ms % 1000) / 10);
    return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') + '.' + String(cs).padStart(2, '0');
  }

  function connect({ state, show, close, chime, refresh, drawMap, awardsList }) {
    const radio = MediaHub.radio, photos = MediaHub.photos;
    let view = 'home', photoItem = null, album = 'landmarks', directMap = false;
    let locked = false, islandOpen = false, ccOpen = false, active = false, chatThread = 'tess';
    const calc = { display: '0', acc: null, op: null, fresh: true };
    const sw = { running: false, elapsed: 0, start: 0, laps: [], timer: 0 };

    radio.onChange(() => { if (active) render(); });

    function syncTitle(title, caption = 'Pocket Star') {
      $('caption').textContent = caption;
      $('heading').textContent = title;
    }
    function dynamicText() {
      const st = radio.status();
      if (st.playing) return '\u266b ' + st.title;
      if (!state.explore.reply) return 'Tess \u00b7 1 unread';
      if (state.story && !state.story.node.ending) return 'Floor ' + state.story.node.floor + ' \u00b7 ' + state.story.unit.title;
      if (state.player.seat) return 'Charging \u00b7 +' + Math.round(state.day.energy) + '%';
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
      const island = btn('', 'phone-island' + (islandOpen ? ' expanded' : ''), () => {
        chime(560); ccOpen = false; islandOpen = !islandOpen; render();
      });
      island.setAttribute('aria-label', 'Dynamic Island');
      island.append(el('i', radio.isPlaying() ? 'music' : !state.explore.reply ? 'ping' : ''), el('span', '', dynamicText()));

      const right = btn('', 'phone-indicators', () => {
        chime(560); islandOpen = false; ccOpen = !ccOpen; render();
      });
      right.setAttribute('aria-label', 'Open Control Center');
      const energy = Math.round(state.day.energy);
      const battery = el('span', 'phone-battery' + (energy < 25 ? ' low' : '') + (state.player.seat ? ' charging' : ''));
      const fill = el('span', 'phone-battery-fill');
      fill.style.width = Math.max(8, Math.min(100, energy)) + '%';
      battery.append(fill);
      right.append(el('span', 'phone-signal', '5G'), el('span', 'phone-pct', energy + '%'), battery);
      bar.append(time, island, right);
      return bar;
    }

    function renderIslandDrawer() {
      const card = el('div', 'island-drawer');
      const st = radio.status();
      if (st.playing || st.kind) {
        const top = el('div', 'island-top');
        top.append(el('b', '', st.title), el('small', '', st.tag));
        const ctrls = el('div', 'island-ctrls');
        ctrls.append(
          btn('\u23ee', 'island-btn', () => { chime(540); radio.prev(); }),
          btn(st.playing ? '\u23f8' : '\u25b6', 'island-btn main', () => { chime(600); radio.toggle(); }),
          btn('\u23ed', 'island-btn', () => { chime(540); radio.next(); })
        );
        card.append(top, ctrls);
      } else {
        card.append(
          el('b', '', !state.explore.reply ? 'Tess sent a message' : 'Studio Status'),
          el('small', '', !state.explore.reply ? 'I hid a keepsake on each floor. Want a hint?' : ($('goal').textContent || 'Explore Popstar Games')),
          btn('Open Messages', 'phone-primary', () => { islandOpen = false; locked = false; view = 'messages'; render(); })
        );
      }
      return card;
    }

    function renderControlCenter() {
      const cc = el('div', 'cc-panel');
      const settings = Session.settings;
      const st = radio.status();
      const tiles = el('div', 'cc-tiles');
      tiles.append(
        btn('5G\nPopstar', 'cc-tile on', () => { chime(560); }),
        btn((settings.sound ? 'Sound\nOn' : 'Sound\nMuted'), 'cc-tile' + (settings.sound ? ' on' : ''), () => {
          settings.sound = !settings.sound;
          if (settings.sound && !settings.volume) settings.volume = 75;
          Session.saveSettings();
          $('sound').setAttribute('aria-pressed', String(settings.sound && settings.volume > 0));
          Soundscape.stop();
          radio.syncSound();
          chime(640);
          render();
        }),
        btn('Lock\nScreen', 'cc-tile', () => { chime(500); ccOpen = false; locked = true; render(); })
      );
      const media = el('div', 'cc-media');
      media.append(el('b', '', st.title), el('small', '', st.tag));
      const row = el('div', 'island-ctrls');
      row.append(
        btn('\u23ee', 'island-btn', () => { chime(540); radio.prev(); }),
        btn(st.playing ? '\u23f8' : '\u25b6', 'island-btn main', () => { chime(600); radio.toggle(); }),
        btn('\u23ed', 'island-btn', () => { chime(540); radio.next(); })
      );
      media.append(row);

      const toggles = el('div', 'cc-switches');
      const addSwitch = (label, val, fn) => {
        const b = btn('', 'ios-switch-row', fn);
        b.append(el('span', '', label), el('span', 'ios-switch' + (val ? ' on' : '')));
        toggles.append(b);
      };
      addSwitch('Large panel text', settings.large, () => {
        settings.large = !settings.large;
        $('game').classList.toggle('large', settings.large);
        Session.saveSettings(); chime(600); render();
      });
      addSwitch('Reduced motion', settings.reduced, () => {
        settings.reduced = !settings.reduced;
        $('game').classList.toggle('still', settings.reduced);
        Session.saveSettings(); chime(600); render();
      });
      const closeCC = btn('Done', 'phone-primary', () => { chime(520); ccOpen = false; render(); });
      cc.append(tiles, media, toggles, closeCC);
      return cc;
    }

    function renderLockScreen(screen) {
      syncTitle('Lock screen');
      const wrap = el('div', 'lock-screen');
      wrap.append(
        el('div', 'lock-date', 'Day 01 \u00b7 Popstar Games'),
        el('div', 'lock-clock', Life.timeLabel(state.elapsed))
      );
      const notifs = el('div', 'lock-notifs');
      if (!state.explore.reply) {
        notifs.append(el('div', 'lock-notif', 'Messages \u00b7 Tess: I hid a keepsake on each floor. Want a hint?'));
      }
      if (state.story && !state.story.node.ending) {
        notifs.append(el('div', 'lock-notif', state.story.unit.title + ' \u00b7 ' + state.story.node.goal));
      }
      if (radio.isPlaying()) {
        notifs.append(el('div', 'lock-notif', '\u266b Now Playing \u00b7 ' + radio.status().title));
      }
      wrap.append(notifs);
      const bottom = el('div', 'lock-bottom');
      bottom.append(
        btn('Unlock', 'phone-primary lock-unlock', () => { chime(680); locked = false; render(); })
      );
      wrap.append(bottom);
      screen.append(wrap);
    }

    function renderNav(title, onBack) {
      const nav = el('div', 'phone-nav');
      nav.append(btn('\u2039 Back', 'phone-back', () => { chime(520); onBack(); }), el('strong', 'phone-nav-title', title));
      return nav;
    }

    function renderHome(screen) {
      syncTitle('Pocket Star');
      const widget = el('div', 'phone-widget');
      const loc = $('location').textContent || floors[state.scene.floor] || 'Studio Street';
      const top = el('div', 'phone-widget-top');
      top.append(el('b', '', loc), el('span', '', state.day.credits + ' cr'));
      widget.append(top, el('div', 'phone-widget-goal', $('goal').textContent || 'Explore Popstar Games'));
      screen.append(widget);

      const grid = el('div', 'phone-grid');
      for (const app of appDefs) {
        const b = btn('', 'phone-app', () => { chime(640); view = app.id; photoItem = null; render(); });
        const sq = el('span', 'phone-squircle tone-' + app.tone);
        sq.append(svgIcon(app.icon));
        const badge = appBadge(app.id);
        if (badge) sq.append(el('em', 'phone-badge' + (app.id === 'messages' ? ' alert' : ''), badge));
        b.append(sq, el('span', 'phone-app-label', app.label));
        grid.append(b);
      }
      screen.append(grid);

      const dock = el('div', 'phone-dock');
      for (const id of ['messages', 'map', 'audio']) {
        const app = appDefs.find(a => a.id === id);
        const b = btn('', 'phone-dock-btn', () => { chime(640); view = app.id; render(); });
        b.setAttribute('aria-label', app.label);
        b.title = app.label;
        const sq = el('span', 'phone-squircle tone-' + app.tone);
        sq.append(svgIcon(app.icon));
        const badge = appBadge(app.id);
        if (badge && id === 'messages') sq.append(el('em', 'phone-badge alert', badge));
        b.append(sq);
        dock.append(b);
      }
      const lockBtn = btn('', 'phone-dock-btn', () => { chime(440); locked = true; render(); });
      lockBtn.setAttribute('aria-label', 'Lock screen');
      lockBtn.title = 'Lock screen';
      const lockSq = el('span', 'phone-squircle tone-dark');
      lockSq.append(svgIcon('<path d="M7 10V7.5a5 5 0 0 1 10 0V10h1.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10Zm2 0h6V7.5a3 3 0 0 0-6 0Z"/>'));
      lockBtn.append(lockSq);
      dock.append(lockBtn);
      screen.append(dock);
    }

    function renderMessages(screen) {
      syncTitle('Messages');
      screen.append(renderNav('Messages', () => { view = 'home'; render(); }));
      const data = state.explore;
      const threads = {
        tess: { name: 'Tess', msgs: [
          ['Tess', 'I hid a keepsake on each floor. Look for a glint near the furniture. Want a hint?', false],
          ...(data.reply ? [[state.name || 'You', 'Yes, please!', true], ['Tess', 'Start on G. Look just to the right of the reception counter.', false]] : [])
        ]},
        mina: { name: 'Mina', msgs: [
          ['Mina', state.role ? 'Your desk computer is at the mint nameplate on floor ' + state.role[1] + '.' : 'Come see me at the reception desk on G for your staff badge!', false],
          ...(state.role ? [[state.name || 'You', 'Got my ' + state.role[0] + ' badge!', true]] : [])
        ]},
        sam: { name: 'Sam', msgs: [
          ['Sam', 'Playtesters lost the depot pin after loading a checkpoint. Meet me on floor 7 with your evidence.', false],
          ...(state.story ? [[state.name || 'You', 'Currently working on: ' + state.story.node.goal, true]] : [])
        ]},
        rosie: { name: 'Rosie', msgs: [
          ['Rosie', 'Filter coffee is free! Salad 6 cr, Cheese sandwich 7 cr, Apple cookies 2 cr.', false],
          ...(state.meal ? [[state.name || 'You', 'Loved the ' + state.meal.replace(/^a /, '') + '!', true]] : [])
        ]}
      };
      const bar = el('div', 'chat-threads');
      for (const [key, t] of Object.entries(threads)) {
        bar.append(btn(t.name, 'chat-tab' + (chatThread === key ? ' on' : ''), () => { chime(560); chatThread = key; render(); }));
      }
      screen.append(bar);

      const body = el('div', 'phone-body phone-chat');
      for (const [sender, text, mine] of threads[chatThread].msgs) {
        const msg = el('div', 'chat-msg' + (mine ? ' mine' : ''));
        msg.append(el('small', 'chat-sender', sender), el('div', 'chat-bubble', text));
        body.append(msg);
      }
      if (chatThread === 'tess' && data.best) {
        const msg = el('div', 'chat-msg');
        msg.append(el('small', 'chat-sender', 'Star Hopper'), el('div', 'chat-bubble', 'Your best run today caught ' + data.best + ' stars.'));
        body.append(msg);
      }
      screen.append(body);

      if (chatThread === 'tess' && !data.reply) {
        const footer = el('div', 'phone-chat-bar');
        footer.append(btn('Reply to Tess', 'phone-primary', () => {
          chime(720); data.reply = true; refresh(); render();
        }));
        screen.append(footer);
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
          const info = el('div', 'contact-info');
          info.append(el('b', '', name), el('small', '', role));
          card.append(el('span', 'contact-avatar', name[0]), info, el('span', 'rank-pill rank-' + rank.toLowerCase().split(' ')[0], rank));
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
      canvas.width = 560; canvas.height = 228;
      drawMap(canvas, state);
      body.append(canvas, el('div', 'phone-legend', 'Red \u00b7 You \u00b7 Mint \u00b7 Staff \u00b7 L \u00b7 Lift \u00b7 D \u00b7 Desk \u00b7 \u2605 \u00b7 Landmark'),
        btn(state.explore.mini ? 'Hide mini map' : 'Pin mini map', 'phone-primary', () => {
          chime(660); state.explore.mini = !state.explore.mini; closeAll(); close();
        }));
      screen.append(body);
    }

    function renderGallery(screen) {
      if (photoItem) {
        syncTitle(photoItem.title);
        screen.append(renderNav(photoItem.title, () => { photoItem = null; render(); }));
        const body = el('div', 'phone-body phone-photo-body');
        const canvas = el('canvas', 'phone-photo-canvas');
        photos.drawTo(canvas, photoItem, { maxW: 540 });
        body.append(canvas, el('p', 'phone-photo-desc', photoItem.caption),
          btn('Set as Phone wallpaper', 'phone-primary', () => {
            chime(700);
            state.explore.phoneWallpaper = photoItem.id;
            refresh();
            render();
          }));
        screen.append(body);
        return;
      }
      syncTitle('Gallery');
      screen.append(renderNav('Photos', () => { view = 'home'; render(); }));
      const list = photos.albums(state);
      const tabs = el('div', 'chat-threads');
      for (const a of list) {
        tabs.append(btn(a.name.split(' ')[0], 'chat-tab' + (album === a.id ? ' on' : ''), () => { chime(560); album = a.id; render(); }));
      }
      screen.append(tabs);
      const cur = list.find(a => a.id === album) || list[0];
      const body = el('div', 'phone-body phone-gallery');
      for (const it of cur.items) {
        if (it.locked) {
          const lockedCard = el('div', 'gallery-card locked');
          lockedCard.append(el('span', 'gallery-lock', 'Floor ' + (it.floor || 'G')), el('b', '', floors[it.floor]), el('small', '', 'Inspect landmark'));
          body.append(lockedCard);
        } else {
          const card = btn('', 'gallery-card unlocked', () => { chime(640); photoItem = it; render(); });
          const thumb = el('canvas', 'gallery-thumb');
          photos.drawTo(thumb, it, { maxW: 180 });
          const label = it.kind === 'floor' ? floors[it.floor] : it.title;
          const sub = it.kind === 'floor' ? it.title : it.caption;
          card.append(thumb, el('b', '', label), el('small', '', sub));
          body.append(card);
        }
      }
      screen.append(body);
    }

    function renderAudio(screen) {
      syncTitle('Audio');
      screen.append(renderNav('Music & Audio', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-list');
      const st = radio.status();
      const hero = el('div', 'music-hero');
      hero.append(el('small', '', st.playing ? 'NOW PLAYING' : 'POPSTAR RADIO'), el('b', '', st.title), el('span', '', st.tag));
      const ctrls = el('div', 'island-ctrls');
      ctrls.append(
        btn('\u23ee', 'island-btn', () => { chime(540); radio.prev(); }),
        btn(st.playing ? '\u23f8 Pause' : '\u25b6 Play', 'island-btn main', () => { chime(600); radio.toggle(); }),
        btn('\u23ed', 'island-btn', () => { chime(540); radio.next(); })
      );
      hero.append(ctrls);
      body.append(hero);

      body.append(el('small', 'phone-section-label', 'Radio Stations'));
      for (const s of radio.stations) {
        const on = st.kind === 'station' && st.id === s.id && st.playing;
        const row = btn('', 'phone-card' + (on ? ' active-track' : ''), () => { chime(620); radio.playStation(s.id); });
        row.append(el('b', '', s.name), el('small', '', s.tag));
        body.append(row);
      }

      const settings = Session.settings;
      body.append(el('small', 'phone-section-label', 'Studio Audio'));
      const mkToggle = (label, key) => {
        const b = btn('', 'ios-switch-row phone-card', () => {
          settings[key] = !settings[key];
          if (key === 'sound' && settings.sound && !settings.volume) settings.volume = 75;
          Session.saveSettings();
          $('sound').setAttribute('aria-pressed', String(settings.sound && settings.volume > 0));
          Soundscape.stop();
          radio.syncSound();
          chime(660);
          render();
        });
        b.append(el('b', '', label), el('span', 'ios-switch' + (settings[key] ? ' on' : '')));
        return b;
      };
      body.append(mkToggle('Master sound', 'sound'), mkToggle('Floor music', 'music'), mkToggle('Ambient sounds', 'ambience'));
      screen.append(body);
    }

    function renderWeather(screen) {
      syncTitle('Weather');
      screen.append(renderNav('Weather', () => { view = 'home'; render(); }));
      const mins = Life.minutes(state.elapsed);
      const hr = Math.floor(mins / 60);
      const raining = (state.elapsed % 60) > 22 && (state.elapsed % 60) < 46;
      const temp = hr < 11 ? 18 : hr < 15 ? 23 : hr < 18 ? 21 : 17;
      const body = el('div', 'phone-body');
      const hero = el('div', 'weather-hero');
      hero.append(
        el('div', 'weather-city', 'Popstar Harbor'),
        el('div', 'weather-temp', temp + '\u00b0C'),
        el('div', 'weather-cond', raining ? '\ud83c\udf27 Light Coastal Rain' : hr >= 18 ? '\ud83c\udf07 Golden Harbor Dusk' : '\u2600 Clear & Sunny')
      );
      const strip = el('div', 'weather-strip');
      for (let h = 9; h <= 18; h += 2) {
        const cell = el('div', 'weather-hr' + (Math.abs(hr - h) <= 1 ? ' now' : ''));
        cell.append(el('small', '', String(h).padStart(2, '0') + ':00'), el('span', '', h >= 17 ? '\ud83c\udf07' : '\u2600'), el('b', '', (h < 11 ? 18 : h < 15 ? 23 : 19) + '\u00b0'));
        strip.append(cell);
      }
      const note = el('div', 'phone-card', '');
      note.append(el('b', '', 'Harbor advisory'), el('small', '', raining ? 'Passing shower outside Reception.' : 'Great visibility over the city bridge.'));
      body.append(hero, strip, note);
      screen.append(body);
    }

    function calcPress(key) {
      if (/^[0-9]$/.test(key)) {
        calc.display = calc.fresh || calc.display === '0' ? key : (calc.display.length < 10 ? calc.display + key : calc.display);
        calc.fresh = false;
      } else if (key === '.') {
        if (calc.fresh) { calc.display = '0.'; calc.fresh = false; }
        else if (!calc.display.includes('.')) calc.display += '.';
      } else if (key === 'AC') {
        calc.display = '0'; calc.acc = null; calc.op = null; calc.fresh = true;
      } else if (key === '+/-') {
        if (calc.display !== '0') calc.display = calc.display.startsWith('-') ? calc.display.slice(1) : '-' + calc.display;
      } else if (key === '%') {
        calc.display = String(Math.round((Number(calc.display) / 100) * 1e6) / 1e6).slice(0, 10);
      } else {
        const cur = Number(calc.display);
        if (calc.acc != null && calc.op && !calc.fresh) {
          const res = calc.op === '+' ? calc.acc + cur : calc.op === '-' ? calc.acc - cur :
            calc.op === '\u00d7' ? calc.acc * cur : (cur === 0 ? 'Error' : calc.acc / cur);
          calc.display = res === 'Error' ? 'Error' : String(Math.round(res * 1e6) / 1e6).slice(0, 10);
          calc.acc = res === 'Error' ? null : Number(calc.display);
        } else calc.acc = cur;
        calc.op = key === '=' ? null : key;
        calc.fresh = true;
      }
      render();
    }
    function renderCalc(screen) {
      syncTitle('Calculator');
      screen.append(renderNav('Calculator', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body ios-calc-body');
      body.append(el('div', 'ios-calc-disp', calc.display));
      const grid = el('div', 'ios-calc-grid');
      const keys = ['AC', '+/-', '%', '\u00f7', '7', '8', '9', '\u00d7', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='];
      for (const k of keys) {
        const cls = ['\u00f7', '\u00d7', '-', '+', '='].includes(k) ? 'op' : ['AC', '+/-', '%'].includes(k) ? 'fn' : 'num';
        grid.append(btn(k, 'ios-calc-btn ' + cls + (k === '0' ? ' wide' : ''), () => { chime(620); calcPress(k); }));
      }
      body.append(grid);
      screen.append(body);
    }

    function swNow() { return sw.running ? sw.elapsed + (performance.now() - sw.start) : sw.elapsed; }
    function stopSwTick() { clearInterval(sw.timer); sw.timer = 0; }
    function startSwTick() {
      stopSwTick();
      if (!sw.running) return;
      sw.timer = setInterval(() => {
        const node = document.querySelector('#contents .sw-time');
        if (!node || !active || view !== 'clock') { stopSwTick(); return; }
        node.textContent = fmtSec(swNow());
      }, 60);
    }
    function renderClock(screen) {
      syncTitle('Clock');
      screen.append(renderNav('Clock & Stopwatch', () => { stopSwTick(); view = 'home'; render(); }));
      const body = el('div', 'phone-body');
      const world = el('div', 'phone-card');
      world.append(el('b', '', 'Popstar Studio Time'), el('small', '', Life.timeLabel(state.elapsed) + ' \u00b7 Day 01'));
      const swBox = el('div', 'sw-box');
      swBox.append(el('div', 'sw-time', fmtSec(swNow())));
      const ctrls = el('div', 'sw-ctrls');
      ctrls.append(
        btn(sw.running ? 'Stop' : 'Start', 'phone-primary' + (sw.running ? ' danger' : ''), () => {
          chime(640);
          if (sw.running) { sw.elapsed += performance.now() - sw.start; sw.running = false; stopSwTick(); }
          else { sw.start = performance.now(); sw.running = true; }
          render();
        }),
        btn(sw.running ? 'Lap' : 'Reset', 'phone-sec', () => {
          chime(560);
          if (sw.running) sw.laps.unshift(fmtSec(swNow()));
          else { sw.elapsed = 0; sw.laps = []; }
          render();
        })
      );
      swBox.append(ctrls);
      body.append(world, swBox);
      sw.laps.slice(0, 5).forEach((lap, i) => {
        const row = el('div', 'phone-card');
        row.append(el('b', '', 'Lap ' + (sw.laps.length - i)), el('small', '', lap));
        body.append(row);
      });
      screen.append(body);
      if (sw.running) startSwTick();
    }

    function renderCollection(screen) {
      syncTitle('Collection');
      const data = state.explore;
      screen.append(renderNav('Collection (' + data.found.length + '/8)', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body');
      const arcadeStat = el('div', 'phone-card');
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
        const box = el('div', 'contact-info');
        box.append(el('b', '', title), el('small', '', rule));
        card.append(el('span', 'award-star', earned ? '\u2605' : '\u2606'), box);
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
      Cast.portrait(portrait, state.player.id, true, Wardrobe.look(state.day.wardrobe));
      const meta = el('div', 'id-meta');
      meta.append(
        el('small', '', 'POPSTAR GAMES \u00b7 DAY 01'),
        el('b', '', state.name || 'New hire'),
        el('span', '', state.role ? state.role[0] : 'Visitor (get badge on G)'),
        el('em', '', state.role ? 'Home \u00b7 Floor ' + state.role[1] + ' (' + floors[state.role[1]] + ')' : 'Reception \u00b7 Floor G')
      );
      badgeCard.append(portrait, meta);
      body.append(badgeCard);
      for (const [k, v] of [
        ['Wallet', state.day.credits + ' cr \u00b7 ' + (state.day.paid ? 'Noon pay received' : '12 cr due at noon')],
        ['Energy', Math.round(state.day.energy) + '% \u00b7 ' + (state.player.coffee ? Daily.items[state.player.coffee].name + ' in hand' : 'No drink')],
        ['Cookies', state.day.cookies + ' apple cookie' + (state.day.cookies === 1 ? '' : 's')],
        ['Floors visited', state.visited.size + ' / 8']
      ]) {
        const row = el('div', 'phone-card');
        row.append(el('b', '', k), el('small', '', v));
        body.append(row);
      }
      screen.append(body);
    }

    function renderNotes(screen) {
      syncTitle('Notes');
      screen.append(renderNav('Desk Notes', () => { view = 'home'; render(); }));
      const body = el('div', 'phone-body phone-list');
      const n1 = el('div', 'phone-card note-block');
      n1.append(el('b', '', 'Saved Popstar OS note'), el('p', '', state.explore.note || 'No note saved yet. Write one at your home desk computer.'));
      const n2 = el('div', 'phone-card note-block');
      n2.append(el('b', '', 'Bag printout'), el('p', '', state.explore.printout || 'Use a printer on floor 2 or 6 after saving a note.'));
      body.append(n1, n2);
      screen.append(body);
    }

    function render() {
      const contents = $('contents');
      contents.replaceChildren();
      const shell = el('div', 'device-shell phone-shell');
      const bezel = el('div', 'phone-bezel');
      const screen = el('div', 'phone-screen');
      const wall = photos.wallpaperCss(state.explore.phoneWallpaper);
      if (wall) screen.style.background = wall;
      screen.append(renderStatusBar());

      if (locked) renderLockScreen(screen);
      else if (view === 'home') renderHome(screen);
      else if (view === 'messages') renderMessages(screen);
      else if (view === 'contacts') renderContacts(screen);
      else if (view === 'map') renderMap(screen);
      else if (view === 'gallery') renderGallery(screen);
      else if (view === 'audio') renderAudio(screen);
      else if (view === 'weather') renderWeather(screen);
      else if (view === 'calc') renderCalc(screen);
      else if (view === 'clock') renderClock(screen);
      else if (view === 'collection') renderCollection(screen);
      else if (view === 'awards') renderAwards(screen);
      else if (view === 'id') renderStaffId(screen);
      else if (view === 'notes') renderNotes(screen);

      if (islandOpen) screen.append(renderIslandDrawer());
      if (ccOpen) screen.append(renderControlCenter());

      const homeBar = btn('', 'phone-home-bar', () => {
        chime(500);
        if (locked) { locked = false; render(); return; }
        if (back()) return;
        close();
      });
      homeBar.setAttribute('aria-label', view === 'home' ? 'Close phone' : 'Return to home screen');
      screen.append(homeBar);
      bezel.append(screen);
      shell.append(bezel);
      contents.append(shell);
      $('help').textContent = view === 'home' ? 'Select an app \u00b7 P or Esc to close' : 'Esc to go back';
      (contents.querySelector('button:enabled') || $('close')).focus({ preventScroll: true });
    }

    function open() {
      view = 'home'; photoItem = null; directMap = false; locked = false; islandOpen = false; ccOpen = false; active = true;
      show('phone-shell', 9, 'Pocket Star', 'Pocket Star', '');
      render();
    }
    function atlas(parent = 'phone') {
      view = 'map'; photoItem = null; directMap = !parent; locked = false; islandOpen = false; ccOpen = false; active = true;
      show('phone-shell', 9, 'Pocket Star', $('location').textContent || 'Floor map', '');
      render();
    }
    function back() {
      if (ccOpen) { ccOpen = false; render(); return true; }
      if (islandOpen) { islandOpen = false; render(); return true; }
      if (photoItem) { photoItem = null; render(); return true; }
      if (view !== 'home' && !directMap) { stopSwTick(); view = 'home'; render(); return true; }
      return false;
    }
    function closeAll() {
      active = false; view = 'home'; photoItem = null; directMap = false; locked = false; islandOpen = false; ccOpen = false; stopSwTick();
    }
    return { open, atlas, back, closeAll };
  }
  return { connect };
})();
