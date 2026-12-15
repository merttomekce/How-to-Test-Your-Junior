// Shared media for the phone and desktop PC: real looping .wav radio tracks,
// local MP3/OGG playback with live FFT spectrum, and 4-album photo/wallpaper hub.
const MediaHub = (() => {
  // ---------------------------------------------------------------- Radio
  const radio = (() => {
    const stations = [
      { id: 'vice', name: '1986 Neon Coast FM', tag: '80s Miami synthwave', bpm: 118, src: 'audio/neon-coast-1986.wav' },
      { id: 'sa', name: '1992 West Grove Radio', tag: 'West Coast G-funk', bpm: 94, src: 'audio/west-grove-1992.wav' },
      { id: 'iv', name: '2008 Liberty Night FM', tag: 'Dark city hip-hop', bpm: 88, src: 'audio/liberty-night-2008.wav' },
      { id: 'vi', name: '2026 Leonida Sunset FM', tag: 'Neon synthpop', bpm: 122, src: 'audio/leonida-sunset-2026.wav' },
      { id: 'lofi', name: 'Popstar Lo-Fi Chill', tag: 'Studio study beats', bpm: 82, src: 'audio/popstar-lofi.wav' }
    ];
    const eqPresets = { flat: 'Flat', bass: 'Bass Boost', bright: '80s Bright' };
    const listeners = new Set();
    const local = [];
    const bins = new Uint8Array(128);
    let ctx, master, lowEq, highEq, analyser, element, source;
    let current = null; // {kind:'station',id} | {kind:'local',index}
    let playing = false, volume = 72, eq = 'flat', shuffle = false, repeat = true;

    function emit() { for (const fn of listeners) fn(); }
    function settings() { return typeof Session !== 'undefined' ? Session.settings : { sound: true, volume: 100 }; }
    function level() {
      const s = settings();
      return s.sound && s.volume > 0 ? (volume / 100) * (s.volume / 100) : 0;
    }
    function applyEq() {
      if (!lowEq || !highEq) return;
      lowEq.gain.value = eq === 'bass' ? 7 : eq === 'bright' ? -2 : 0;
      highEq.gain.value = eq === 'bright' ? 7 : eq === 'bass' ? -1 : 0;
    }
    function ensureAudio() {
      if (element) return;
      element = new Audio();
      element.preload = 'auto';
      element.onended = () => {
        if (repeat && current?.kind === 'local') { element.currentTime = 0; element.play().catch(() => {}); }
        else next();
      };
      element.onloadedmetadata = () => emit();
      element.ondurationchange = () => emit();
      element.ontimeupdate = () => {};
      // On file:// origins, createMediaElementSource can be muted by CORS; route WebAudio only over http(s):.
      if (location.protocol !== 'file:' && (window.AudioContext || window.webkitAudioContext)) {
        try {
          ctx = new (window.AudioContext || window.webkitAudioContext)();
          source = ctx.createMediaElementSource(element);
          lowEq = ctx.createBiquadFilter();
          lowEq.type = 'lowshelf';
          lowEq.frequency.value = 180;
          highEq = ctx.createBiquadFilter();
          highEq.type = 'highshelf';
          highEq.frequency.value = 3200;
          analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = .76;
          master = ctx.createGain();
          source.connect(lowEq).connect(highEq).connect(analyser).connect(master).connect(ctx.destination);
          applyEq();
        } catch { ctx = null; analyser = null; master = null; }
      }
      syncSound();
    }
    function syncSound() {
      const v = level();
      if (master) master.gain.value = v;
      if (element) element.volume = master ? 1 : v;
    }
    function startSrc(src, loop) {
      ensureAudio();
      if (ctx && ctx.state === 'suspended') ctx.resume();
      syncSound();
      element.loop = loop;
      element.src = src;
      playing = true;
      element.play().catch(() => { playing = false; emit(); });
      emit();
    }
    function playStation(id) {
      const st = stations.find(s => s.id === id);
      if (!st) return false;
      current = { kind: 'station', id };
      startSrc(st.src, true);
      return true;
    }
    function playLocal(index) {
      const f = local[index];
      if (!f) return false;
      current = { kind: 'local', index };
      startSrc(f.url, repeat);
      return true;
    }
    function all() {
      return [...stations.map(s => ({ kind: 'station', id: s.id })), ...local.map((_, index) => ({ kind: 'local', index }))];
    }
    function go(entry) {
      if (!entry) return false;
      return entry.kind === 'station' ? playStation(entry.id) : playLocal(entry.index);
    }
    function position() {
      const list = all();
      return list.findIndex(e => current && e.kind === current.kind && e.id === current.id && e.index === current.index);
    }
    function next() {
      const list = all();
      if (shuffle && list.length > 1) {
        const at = position();
        let pick = at;
        while (pick === at) pick = Math.floor(Math.random() * list.length);
        return go(list[pick]);
      }
      return go(list[(position() + 1 + list.length) % list.length]);
    }
    function prev() {
      const list = all();
      return go(list[(position() - 1 + list.length) % list.length]);
    }
    function pause() {
      if (!playing) return;
      if (element) element.pause();
      playing = false;
      emit();
    }
    function toggle() {
      if (playing) return pause();
      if (!current) return playStation(stations[0].id);
      ensureAudio();
      if (ctx && ctx.state === 'suspended') ctx.resume();
      syncSound();
      playing = true;
      element.play().catch(() => { playing = false; emit(); });
      emit();
    }
    function stop() {
      if (!element && !playing) return;
      if (element) { element.pause(); element.currentTime = 0; }
      playing = false;
      emit();
    }
    function setVolume(v) {
      volume = Math.max(0, Math.min(100, Math.round(v)));
      syncSound();
    }
    function setEq(preset) {
      if (!Object.hasOwn(eqPresets, preset)) return;
      eq = preset;
      applyEq();
      emit();
    }
    function toggleShuffle() { shuffle = !shuffle; emit(); }
    function toggleRepeat() {
      repeat = !repeat;
      if (element && current?.kind === 'local') element.loop = repeat;
      emit();
    }
    function seek(fraction) {
      if (Number.isFinite(element?.duration) && element.duration > 0) element.currentTime = element.duration * Math.max(0, Math.min(1, fraction));
    }
    function addFiles(files) {
      let added = 0, first = -1;
      for (const file of files || []) {
        if (!/^audio\//.test(file.type) && !/\.(mp3|ogg|wav|m4a|flac)$/i.test(file.name)) continue;
        if (first < 0) first = local.length;
        local.push({ name: file.name.replace(/\.[^.]+$/, ''), url: URL.createObjectURL(file) });
        added++;
      }
      if (added) playLocal(first);
      return added;
    }
    function status() {
      const st = current?.kind === 'station' ? stations.find(s => s.id === current.id) : null;
      const file = current?.kind === 'local' ? local[current.index] : null;
      return {
        playing, kind: current?.kind || null, id: current?.id || null, index: current?.index ?? -1,
        title: st ? st.name : file ? file.name : 'Popstar Radio',
        tag: st ? st.tag : file ? 'Local audio' : 'Choose a station or load MP3',
        time: Number.isFinite(element?.currentTime) ? element.currentTime : 0,
        duration: Number.isFinite(element?.duration) ? element.duration : 0,
        volume, eq, shuffle, repeat
      };
    }
    function spectrum(out) {
      out.fill(0);
      if (!playing) return out;
      if (analyser) {
        analyser.getByteFrequencyData(bins);
        const width = Math.floor(bins.length / out.length);
        let energy = 0;
        for (let b = 0; b < out.length; b++) {
          let sum = 0;
          for (let i = 0; i < width; i++) sum += bins[b * width + i];
          out[b] = Math.min(1, sum / width / 180);
          energy += out[b];
        }
        if (energy > .05) return out;
      }
      // Beat-synced fallback for file:// or initial buffer warm-up.
      const st = stations.find(s => s.id === current?.id);
      const t = (element?.currentTime || 0) * ((st?.bpm || 105) / 60);
      for (let b = 0; b < out.length; b++) {
        out[b] = Math.max(.12, Math.min(1, .35 + .45 * Math.abs(Math.sin(t * 3.14 + b * .42)) * (1 - b * .035)));
      }
      return out;
    }
    return {
      stations, local, eqPresets, playStation, playLocal, toggle, pause, stop, next, prev,
      setVolume, setEq, toggleShuffle, toggleRepeat, seek, addFiles, status, spectrum, syncSound,
      isPlaying: () => playing,
      onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
    };
  })();

  // --------------------------------------------------------------- Photos
  const photos = (() => {
    const images = new Map();
    const userPhotos = [];
    const presets = {
      teal: ['Win98 Teal', '#008080'],
      sunset: ['Vice Sunset', 'linear-gradient(160deg,#ff9a56,#d9486e 55%,#3b2a6b)'],
      midnight: ['Midnight City', 'linear-gradient(160deg,#1a2a6c,#0d0f2a)'],
      harbor: ['Popstar Harbor', 'linear-gradient(180deg,#f7b267,#e4572e 40%,#1d5a8c 41%,#0f2f4f)']
    };
    const concept = [
      ['street2', 'Studio Street at Dawn', 'The glass doors and bus stop outside Popstar Games.'],
      ['lobby2', 'Reception Lobby', 'Mina\u2019s desk, the directory and the studio caf\u00e9 entrance.'],
      ['f1', 'Floor 1 \u00b7 Game Design', 'The city model, drafting nook and playtest corner.'],
      ['f2', 'Floor 2 \u00b7 Production', 'The sprint board, planning chairs and countdown clock.'],
      ['f3', 'Floor 3 \u00b7 Build & Release', 'Server racks, build command desk and Rig 3.'],
      ['f4', 'Floor 4 \u00b7 Player Support', 'Headset booths, recording booth and ticket counter.'],
      ['f5', 'Floor 5 \u00b7 Engineering & Art', 'Coding desk, concept painting and profiling rig.'],
      ['f6', 'Floor 6 \u00b7 Quality Assessment', 'The evidence wall and interview desk.'],
      ['f7', 'Floor 7 \u00b7 Manager\u2019s Office', 'The harbor view and the release meeting room.'],
      ['break', 'Caf\u00e9 and Restrooms', 'Rosie\u2019s counter, tables and the hallway sink.']
    ].map(([key, title, caption]) => ({ id: 'img:art/scenes/' + key + '.png', album: 'concept', kind: 'image', src: 'art/scenes/' + key + '.png', title, caption }));
    const team = [
      ['art/rosie.png', 'Rosie, Caf\u00e9 Cook', 'Apple cookies baked this morning.'],
      ['art/street.png', 'First Sketch of the Street', 'An earlier reference painting of the entrance.'],
      ['art/lobby.png', 'First Sketch of the Lobby', 'The reception area before the pixel pass.'],
      ['art/office.png', 'First Sketch of the Office', 'A reference painting of a department floor.'],
      ['art/portraits.png', 'Cast Portraits', 'Sixteen faces in people ID order.']
    ].map(([src, title, caption]) => ({ id: 'img:' + src, album: 'team', kind: 'image', src, title, caption }));
    const bugs = [
      { id: 'bug:dock17', album: 'bugs', kind: 'bug', title: 'SUP-208 \u00b7 Dock 17 (RC-42)', caption: 'After loading the save the map pin is gone, but the depot still accepts the box.' },
      { id: 'bug:garage18', album: 'bugs', kind: 'bug', title: 'SUP-211 \u00b7 Garage 18 (RC-42)', caption: 'The map pin is gone and the depot gate rejects the box.' },
      { id: 'bug:profiler', album: 'bugs', kind: 'bug', title: 'Harbor Rush Hour \u00b7 Profiler (RC-43)', caption: 'Normal traffic holds 14 ms a frame. Rush hour reaches 22 ms against a 16.7 ms budget.' }
    ];
    const urls = new Map();

    function landmarks(state) {
      return Interiors.map((room, f) => ({
        id: 'floor:' + f, album: 'landmarks', kind: 'floor', floor: f, crop: room.exhibit[3],
        title: room.exhibit[2], caption: room.exhibit[4], locked: !(state?.day.cards.includes(f))
      }));
    }
    function albums(state) {
      return [
        { id: 'landmarks', name: 'Studio Landmarks', items: landmarks(state) },
        { id: 'concept', name: 'Concept Art', items: concept },
        { id: 'bugs', name: 'GTA Bug Captures', items: bugs },
        { id: 'team', name: 'Team & Caf\u00e9', items: [...team, ...userPhotos] }
      ];
    }
    function addUserPhoto(title, dataUrl) {
      const id = 'user:' + (userPhotos.length + 1);
      const item = { id, album: 'team', kind: 'image', src: dataUrl, title, caption: 'Created in Popstar Paint.' };
      userPhotos.push(item);
      urls.set(id, dataUrl);
      return item;
    }
    function find(id) {
      return albums(null).flatMap(a => a.items).find(item => item.id === id) || null;
    }
    function loadImage(src) {
      if (!images.has(src)) {
        const img = new Image();
        img.src = src;
        images.set(src, img.decode ? img.decode().then(() => img).catch(() => img) : Promise.resolve(img));
      }
      return images.get(src);
    }

    function drawBug(c, kind, w, h) {
      c.save();
      c.scale(w / 480, h / 270);
      const rect = (x, y, rw, rh, color) => { c.fillStyle = color; c.fillRect(x, y, rw, rh); };
      const text = (s, x, y, size, color, align = 'left') => {
        c.fillStyle = color; c.font = 'bold ' + size + 'px monospace'; c.textAlign = align; c.fillText(s, x, y);
      };
      if (kind === 'profiler') {
        rect(0, 0, 480, 270, '#14172a');
        rect(0, 0, 480, 26, '#252a47');
        text('Unreal Insights \u00b7 Frame time \u00b7 RC-43 \u00b7 Harbor', 10, 17, 12, '#cfe0ff');
        for (let i = 0; i < 5; i++) rect(40, 50 + i * 40, 410, 1, '#2d3355');
        const y = ms => 220 - ms * 7.2;
        rect(40, y(16.7), 410, 2, '#ffd15c');
        text('budget 16.7 ms', 340, y(16.7) - 5, 11, '#ffd15c');
        c.lineWidth = 2;
        for (const [color, base, amp, label, ly] of [['#5bf5c8', 14, 1.1, 'Normal traffic 14 ms', 62], ['#ff6b6b', 22, 2.4, 'Rush hour 22 ms \u00b7 OVER BUDGET', 82]]) {
          c.strokeStyle = color; c.beginPath();
          for (let x = 0; x <= 410; x += 6) {
            const v = base + Math.sin(x / 17 + base) * amp + Math.sin(x / 5) * amp * .4;
            x ? c.lineTo(40 + x, y(v)) : c.moveTo(40 + x, y(v));
          }
          c.stroke();
          text(label, 50, ly, 12, color);
        }
        text('Pin visible after 0.3 s (normal) \u00b7 2.4 s (rush)', 40, 252, 12, '#a9b8e6');
      } else {
        const garage = kind === 'garage18';
        const sky = c.createLinearGradient(0, 0, 0, 150);
        sky.addColorStop(0, '#2c3c7a'); sky.addColorStop(1, garage ? '#c9754c' : '#f0a15d');
        c.fillStyle = sky; c.fillRect(0, 0, 480, 160);
        for (let i = 0; i < 12; i++) rect(i * 42 - 8, 60 + (i * 37) % 40, 34, 100 - (i * 37) % 40, i % 2 ? '#2a2f55' : '#363c68');
        rect(0, 160, 480, 110, '#3b3d4d');
        for (let i = 0; i < 8; i++) rect(i * 64 + 10, 214, 34, 5, '#e9e4c2');
        if (garage) {
          rect(250, 70, 190, 100, '#555a73'); rect(262, 92, 166, 78, '#2b2e44');
          for (let i = 0; i < 6; i++) rect(262, 98 + i * 12, 166, 3, '#444964');
          rect(265, 20, 170, 28, '#d0373f'); text('DELIVERY REJECTED', 350, 40, 15, '#fff', 'center');
          text('GARAGE 18', 350, 66, 12, '#ffe9a6', 'center');
        } else {
          rect(300, 118, 150, 42, '#1d5a8c'); rect(300, 150, 150, 10, '#12385c');
          rect(330, 96, 8, 24, '#e5e0c8'); rect(380, 90, 8, 30, '#e5e0c8');
          text('DOCK 17', 375, 84, 12, '#ffe9a6', 'center');
        }
        rect(70, 188, 90, 30, '#e25d4a'); rect(86, 174, 56, 20, '#d04c3b'); rect(96, 178, 36, 12, '#9ed7ee');
        rect(80, 214, 18, 14, '#14151f'); rect(130, 214, 18, 14, '#14151f');
        rect(100, 160, 18, 14, '#c58b45');
        rect(10, 10, 100, 100, '#101424d9'); c.strokeStyle = '#8fa5e8'; c.strokeRect(10, 10, 100, 100);
        c.strokeStyle = '#4a5486'; c.beginPath(); c.moveTo(20, 80); c.lineTo(70, 50); c.lineTo(100, 70); c.stroke();
        rect(58, 68, 8, 8, '#ff5c5c');
        text('?', 80, 40, 26, '#ffd15c', 'center');
        text('PIN MISSING', 60, 104, 10, '#ff9d9d', 'center');
        rect(0, 244, 480, 26, '#0b0d18cc');
        text('RC-42 \u00b7 SAVE ' + (garage ? 'GARAGE 18 \u00b7 09:16' : 'DOCK 17 \u00b7 09:12') + ' \u00b7 DELIVER THE BOX', 12, 262, 12, '#fff3c4');
      }
      c.restore();
    }

    function drawTo(canvas, item, opts = {}, done) {
      const maxW = opts.maxW || 640;
      if (item.kind === 'floor') {
        View.detail(canvas, item.floor, item.crop);
        if (done) done();
      } else if (item.kind === 'bug') {
        canvas.width = maxW; canvas.height = Math.round(maxW * 9 / 16);
        drawBug(canvas.getContext('2d'), item.id.slice(4), canvas.width, canvas.height);
        if (done) done();
      } else {
        loadImage(item.src).then(img => {
          const scale = Math.min(1, maxW / (img.naturalWidth || maxW));
          canvas.width = Math.max(1, Math.round((img.naturalWidth || maxW) * scale));
          canvas.height = Math.max(1, Math.round((img.naturalHeight || maxW * .56) * scale));
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          if (done) done();
        });
      }
    }
    function valid(id) {
      return typeof id === 'string' && /^(preset|img|bug|floor|user):[A-Za-z0-9_\/.\-]+$/.test(id) && id.length < 80;
    }
    function wallpaperCss(id) {
      if (!valid(id)) return '';
      if (id.startsWith('preset:')) return presets[id.slice(7)]?.[1] || '';
      if (id.startsWith('img:')) return find(id) ? 'url("' + id.slice(4) + '") center/cover no-repeat' : '';
      if (id.startsWith('user:')) return urls.has(id) ? 'url("' + urls.get(id) + '") center/cover no-repeat' : '';
      if (!urls.has(id)) {
        const item = id.startsWith('floor:') ? landmarks(null)[Number(id.slice(6))] : find(id);
        if (!item) return '';
        const canvas = document.createElement('canvas');
        drawTo(canvas, item, { maxW: 640 });
        urls.set(id, canvas.toDataURL('image/png'));
      }
      return 'url("' + urls.get(id) + '") center/cover no-repeat';
    }
    return { presets, albums, addUserPhoto, find, drawTo, valid, wallpaperCss };
  })();

  return { radio, photos };
})();
