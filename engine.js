/* Magggss birthday journey — shared engine */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const params = new URLSearchParams(location.search);
  const KEY = 'magggss-journey-v1';
  const worlds = [];
  let store = load();
  let current = null, cleanup = [], hintIdx = 0, player = null, musicOn = true, ytReady = null;

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { w: {} }; } catch (e) { return { w: {} }; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  if (params.has('reset')) { store = { w: {} }; save(); }

  const DEMO = params.has('demo');
  const PREVIEW = DEMO || params.get('preview') === 'vj1704';
  const NOMUSIC = DEMO || params.has('nomusic');

  function now() { const t = params.get('today'); return t ? new Date(t + 'T00:00:00') : new Date(); }
  function openDate(w) { const [y, m, d] = w.date.split('-').map(Number); return new Date(y, m - 1, d); }
  function dateReached(w) { return now() >= openDate(w); }
  function prevSolved(w) { const i = worlds.indexOf(w); return i === 0 || ws(worlds[i - 1].id).solved; }
  // A world opens only when its date has come AND the world before it is solved.
  function isOpen(w) { return PREVIEW || (dateReached(w) && prevSolved(w)); }
  function ws(id) { return store.w[id] || (store.w[id] = { pieces: {}, data: {}, solved: false }); }
  function fmtDate(w) { return openDate(w).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); }

  /* ---------- map ---------- */
  function renderMap() {
    const tiles = worlds.map((w, i) => {
      const open = isOpen(w), s = ws(w.id);
      const daysTo = Math.ceil((openDate(w) - now()) / 86400000);
      const st = s.solved ? 'Solved ✓' : open ? 'Open, tap to enter'
        : !dateReached(w) ? 'Opens ' + fmtDate(w) + ' · in ' + daysTo + (daysTo === 1 ? ' day' : ' days')
        : 'Solve world ' + i + ' first to open this';
      return `<button type="button" class="tile" data-world="${w.id}" ${open ? '' : 'disabled'} style="border-top:5px solid ${w.tile}">
        <span class="n" style="color:${w.tile}">${i + 1}</span>
        <span class="nm">${w.name}</span><span class="em">${w.emotion}</span>
        <span class="st" style="color:${s.solved || open ? w.tile : '#A9A3BD'}">${st}</span></button>`;
    }).join('');
    const HC = ['#F2B8A2', '#FF7A9C', '#FF4B6E', '#F6B8CF', '#FFD1DC', '#E8578A'];
    const hearts = Array.from({ length: 22 }, (_, i) => {
      const size = 12 + (i * 7) % 22, left = (i * 37) % 100, dur = 9 + (i * 5) % 9, delay = -((i * 3.1) % dur), drift = ((i % 5) - 2) * 18;
      return `<svg class="heart" viewBox="0 0 24 22" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;--drift:${drift}px;opacity:${0.35 + (i % 4) * 0.15}"><path d="M12 21.5C5 16 0 11.6 0 6.5 0 2.9 2.8 0 6.3 0 8.7 0 10.8 1.3 12 3.3 13.2 1.3 15.3 0 17.7 0 21.2 0 24 2.9 24 6.5 24 11.6 19 16 12 21.5z" fill="${HC[i % HC.length]}"/></svg>`;
    }).join('');
    $('#map').innerHTML = `<div class="hearts" aria-hidden="true">${hearts}</div><div class="map-in">
      <p class="kicker">A journey in five worlds</p>
      <h1 class="map-title">For <i>Magggss</i></h1>
      <p class="map-intro">One world opens every week. Each one hides a puzzle. Solve it and you fall deeper into our story. The next world only opens on its day, and only after you've solved the one before it.</p>
      <div class="live" role="timer" aria-label="Time until your birthday">
        <span class="live-k">Your birthday in</span>
        <div class="live-row">${['days', 'hours', 'minutes', 'seconds'].map(u => `<div class="cd"><b id="cd-${u}">00</b><span>${u}</span></div>`).join('')}</div>
        <span class="live-next" id="cd-next"></span>
      </div>
      <div class="tiles">${tiles}</div>
      <p class="map-foot">Tip: turn the sound on. Every world has its own song.<br>Stuck? Each world has three hints, each one a little clearer.</p></div>`;
    $('#map').querySelectorAll('.tile').forEach(b => b.onclick = () => enter(b.dataset.world));
    tickClock();
  }

  /* live countdown on the map, updated every second */
  function tickClock() {
    if (!$('#cd-days')) return;
    const t = now(), bday = new Date(2026, 11, 31);
    let L = Math.max(0, Math.floor((bday - t) / 1000));
    const pad = n => String(n).padStart(2, '0');
    $('#cd-days').textContent = pad(Math.floor(L / 86400));
    $('#cd-hours').textContent = pad(Math.floor(L % 86400 / 3600));
    $('#cd-minutes').textContent = pad(Math.floor(L % 3600 / 60));
    $('#cd-seconds').textContent = pad(L % 60);
    if (L === 0) $('.live-k').textContent = 'Happy birthday, Magggss!';
    const nxt = worlds.find(w => !ws(w.id).solved && !dateReached(w));
    if (nxt) {
      const s = Math.max(0, Math.floor((openDate(nxt) - t) / 1000));
      $('#cd-next').textContent = 'Next world (' + nxt.name + ') in ' + Math.floor(s / 86400) + 'd ' + pad(Math.floor(s % 86400 / 3600)) + 'h ' + pad(Math.floor(s % 3600 / 60)) + 'm ' + pad(s % 60) + 's';
      if (s === 0) renderMap();
    } else $('#cd-next').textContent = '';
  }
  setInterval(() => { if (!$('#map').classList.contains('hidden')) tickClock(); }, 1000);

  /* ---------- world ---------- */
  function themeVars(t) {
    const r = document.documentElement.style;
    Object.entries(t).forEach(([k, v]) => r.setProperty('--' + k, v));
  }
  function enter(id) {
    current = worlds.find(w => w.id === id);
    const s = ws(id); hintIdx = 0;
    themeVars(current.theme);
    $('#map').classList.add('hidden'); $('#world').classList.remove('hidden');
    $('#wname').textContent = current.name; $('#wdate').textContent = 'World ' + (worlds.indexOf(current) + 1) + ' · ' + current.emotion;
    $('#zoomer').classList.remove('zooming'); $('#zoomer').style.transform = '';
    if (current.init) current.init(ctx);
    rerender(); renderTray();
    playSong(current.song);
    if (!s.seen && !DEMO) { s.seen = true; save(); setTimeout(() => toast(current.intro, 5200), 500); }
  }
  function leave() {
    closeModal(); $('#story').classList.add('hidden');
    $('#world').classList.add('hidden'); $('#map').classList.remove('hidden');
    document.documentElement.removeAttribute('style'); current = null; renderMap();
    stopSong();
  }
  function rerender() {
    const s = ws(current.id);
    $('#scene').innerHTML = current.scene(ctx);
    const hs = current.hotspots(ctx);
    $('#hotspots').innerHTML = hs.map(h => {
      const done = h.done && h.done(ctx);
      return `<button type="button" class="hs ${done ? 'done' : ''} ${h.lock ? 'lockhs' : ''}" data-hs="${h.id}" aria-label="${h.label}" title="${h.label}"
        style="left:${h.x / 12.8}%;top:${h.y / 7.2}%;width:${h.w / 12.8}%;height:${h.h / 7.2}%"></button>`;
    }).join('');
    hs.forEach(h => { $(`[data-hs="${h.id}"]`).onclick = () => { if (s.solved && !h.lock) { h.open(ctx); return; } h.lock ? openLock() : h.open(ctx); }; });
  }
  function renderTray() {
    const s = ws(current.id);
    $('#tray').innerHTML = current.pieces.map(p => {
      const v = s.pieces[p.id];
      return `<div class="slot ${v != null ? 'got' : ''}">${p.label}<span class="v">${v != null ? v : '?'}</span></div>`;
    }).join('');
  }

  /* ---------- modal ---------- */
  function modal(html, mount) {
    runCleanup();
    $('#mbody').innerHTML = html; $('#modal').classList.remove('hidden');
    if (mount) mount($('#mbody'));
    const f = $('#mbody').querySelector('button,input'); if (f && !DEMO) f.focus();
  }
  function runCleanup() { cleanup.forEach(f => { try { f(); } catch (e) {} }); cleanup = []; }
  function closeModal() { runCleanup(); $('#modal').classList.add('hidden'); $('#mbody').innerHTML = ''; if (current) rerender(); }
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.classList.contains('mclose')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').classList.contains('hidden')) closeModal(); });

  function toast(t, ms) {
    const el = $('#toast'); el.innerHTML = t; el.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), ms || 3200);
  }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  function award(id, value) {
    const s = ws(current.id);
    if (s.pieces[id] != null) return;
    s.pieces[id] = value; save(); renderTray();
    const p = current.pieces.find(x => x.id === id);
    const all = current.pieces.every(x => s.pieces[x.id] != null);
    toast(all ? 'All four pieces found. Now open the lock.' : 'Piece found: <b>' + (p ? p.label : id) + '</b> → ' + value, 3600);
  }

  /* ---------- lock & solve ---------- */
  function openLock() {
    const L = current.lock, s = ws(current.id);
    if (s.solved) { showStory(); return; }
    if (L.custom) { modal(`<h3>${L.title}</h3><div id="lockc"></div>`, el => L.custom(el.querySelector('#lockc'), ctx)); return; }
    const inputs = L.fields.map((f, i) => `<div><label class="lbl" for="lk${i}">${f.label}</label><input id="lk${i}" data-k="lock-${i}" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="${f.len}" size="${Math.max(4, f.len + 1)}"></div>`).join('');
    modal(`<h3>${L.title}</h3><p>${L.prompt}</p><div class="lockin">${inputs}</div><button type="button" class="go" data-k="lock-go">${L.button || 'Unlock'}</button><div class="msg" aria-live="polite"></div>`, el => {
      const go = () => {
        const vals = L.fields.map((f, i) => el.querySelector('#lk' + i).value.trim());
        if (L.check(vals)) solve();
        else { el.querySelector('.msg').textContent = L.wrong || 'Not quite. Look again.'; shake(el.querySelector('.lockin')); }
      };
      el.querySelector('.go').onclick = go;
      el.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }));
    });
  }
  function solve() {
    const s = ws(current.id); s.solved = true; save();
    closeModal();
    const z = $('#zoomer'); z.style.transformOrigin = (current.zoom.x / 12.8) + '% ' + (current.zoom.y / 7.2) + '%';
    if (current.onSolve) current.onSolve(ctx);
    setTimeout(() => z.classList.add('zooming'), 900);
    setTimeout(showStory, 3300);
  }
  function showStory() {
    const st = current.story, el = $('#story');
    el.innerHTML = `<div class="scard">${st.html || `<div class="k">World ${worlds.indexOf(current) + 1} solved</div><h2>${st.title}</h2><p>${st.text}</p><div class="nx">${st.next}</div>`}
      <button type="button" class="go" data-k="story-back">Back to the map</button></div>`;
    el.classList.remove('hidden');
    el.querySelector('[data-k=story-back]').onclick = leave;
  }

  /* ---------- hints ---------- */
  $('#hintBtn').onclick = () => {
    const h = current.hints[Math.min(hintIdx, current.hints.length - 1)];
    toast('<b>Hint ' + (Math.min(hintIdx, 2) + 1) + ' of 3:</b> ' + h, 7000);
    hintIdx++;
  };
  $('#backBtn').onclick = leave;

  /* ---------- music (YouTube, looping) ---------- */
  function loadYT() {
    if (ytReady) return ytReady;
    ytReady = new Promise(res => {
      window.onYouTubeIframeAPIReady = () => res();
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => res(); document.head.appendChild(s);
    });
    return ytReady;
  }
  /* Audio only: the YouTube player stays off screen, only the sound is used.
     Browsers only allow sound after a tap, so the site opens with a "tap to begin"
     screen; after that every world's song starts by itself and loops. */
  let pendingSong = null;
  function makePlayer(id) {
    return loadYT().then(() => {
      if (!window.YT || !YT.Player) return null;
      if (player) return player;
      return new Promise(res => {
        player = new YT.Player('yt', {
          videoId: id, width: 200, height: 200,
          playerVars: { autoplay: 1, loop: 1, playlist: id, playsinline: 1, rel: 0, controls: 0 },
          events: {
            onReady: e => { e.target.setVolume(80); if (pendingSong) { e.target.loadVideoById(pendingSong); } res(player); },
            onStateChange: e => { if (e.data === 0) { e.target.seekTo(0); e.target.playVideo(); } },
            onError: () => toast('This song can\'t play inside the site. <a href="https://youtu.be/' + (pendingSong || id) + '" target="_blank" rel="noopener">Open it on YouTube</a>', 8000)
          }
        });
      });
    });
  }
  function playSong(id) {
    if (NOMUSIC) { $('#musicBtn').classList.add('hidden'); return; }
    pendingSong = id; musicOn = true; $('#musicBtn').textContent = 'Music: on';
    if (player && player.loadVideoById) { player.loadVideoById(id); return; }
    makePlayer(id);
  }
  function stopSong() { pendingSong = null; if (player && player.pauseVideo) player.pauseVideo(); }
  $('#musicBtn').onclick = () => {
    if (!player || !player.pauseVideo) return;
    musicOn = !musicOn; musicOn ? player.playVideo() : player.pauseVideo();
    $('#musicBtn').textContent = 'Music: ' + (musicOn ? 'on' : 'off');
  };

  /* ---------- small sound helper (music box etc.) ---------- */
  let actx = null;
  function beep(freq, ms) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'triangle'; o.frequency.value = freq; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.18, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + ms / 1000);
      o.start(); o.stop(actx.currentTime + ms / 1000);
    } catch (e) {}
  }

  const ctx = {
    get state() { return ws(current.id); },
    get data() { return ws(current.id).data; },
    save, modal, closeModal, toast, shake, award, rerender, solve, beep,
    has: id => ws(current.id).pieces[id] != null,
    onClose: f => cleanup.push(f)
  };

  window.Engine = {
    add: w => worlds.push(w),
    start() {
      renderMap();
      if (DEMO && window.Demo) { Demo.run(); return; }
      if (NOMUSIC) return;
      // One tap unlocks sound for the whole visit.
      const gate = document.createElement('div');
      gate.id = 'gate';
      gate.innerHTML = '<div><p class="kicker">Sound on, please</p><h1 class="map-title">For <i>Magggss</i></h1><button type="button" class="go" id="gateBtn">Tap to begin</button></div>';
      document.body.appendChild(gate);
      $('#gateBtn').onclick = () => { makePlayer(worlds[0].song).then(p => { if (p && !pendingSong) p.pauseVideo(); }); gate.remove(); };
    },
    enter, leave, worlds, ctx, DEMO
  };
})();
