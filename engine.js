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
    const heart = c => `<svg viewBox="0 0 24 22"><path d="M12 21.5C5 16 0 11.6 0 6.5 0 2.9 2.8 0 6.3 0 8.7 0 10.8 1.3 12 3.3 13.2 1.3 15.3 0 17.7 0 21.2 0 24 2.9 24 6.5 24 11.6 19 16 12 21.5z" fill="${c}"/></svg>`;
    // little things from our story, drawn as tiny pictures
    const THINGS = [
      // burger
      `<svg viewBox="0 0 48 44"><path d="M4 20 C4 6 44 6 44 20Z" fill="#F2A541"/><circle cx="16" cy="13" r="1.4" fill="#FFF3D6"/><circle cx="24" cy="10" r="1.4" fill="#FFF3D6"/><circle cx="32" cy="13" r="1.4" fill="#FFF3D6"/><path d="M3 22 h42 l-4 4 -4 -3 -4 3 -4 -3 -4 3 -4 -3 -4 3 -4 -3 -4 3z" fill="#7BC86C"/><rect x="5" y="25" width="38" height="6" rx="3" fill="#7A3E1D"/><rect x="4" y="31" width="40" height="3" fill="#FFC93C"/><path d="M5 34 h38 a4 4 0 0 1 -4 6 h-30 a4 4 0 0 1 -4 -6z" fill="#E8913A"/></svg>`,
      // Nano car
      `<svg viewBox="0 0 56 40"><path d="M6 28 V22 C6 14 12 6 24 6 H32 C42 6 48 14 50 22 V28 Z" fill="#FFC93C"/><path d="M16 20 C17 13 21 10 26 10 V20Z" fill="#BFE6FF"/><path d="M30 10 C36 10 41 13 43 20 H30Z" fill="#BFE6FF"/><rect x="4" y="26" width="48" height="6" rx="3" fill="#E8A92E"/><circle cx="15" cy="32" r="6" fill="#2A2234"/><circle cx="15" cy="32" r="2.5" fill="#C9C2D6"/><circle cx="42" cy="32" r="6" fill="#2A2234"/><circle cx="42" cy="32" r="2.5" fill="#C9C2D6"/><circle cx="50" cy="24" r="2" fill="#FFF3D6"/></svg>`,
      // polar bear
      `<svg viewBox="0 0 48 44"><circle cx="11" cy="10" r="7" fill="#F4F7FB"/><circle cx="37" cy="10" r="7" fill="#F4F7FB"/><circle cx="11" cy="10" r="3" fill="#D9E2EE"/><circle cx="37" cy="10" r="3" fill="#D9E2EE"/><ellipse cx="24" cy="25" rx="19" ry="17" fill="#F4F7FB"/><ellipse cx="24" cy="31" rx="9" ry="7" fill="#E3EAF3"/><circle cx="17" cy="22" r="2.2" fill="#1C1A26"/><circle cx="31" cy="22" r="2.2" fill="#1C1A26"/><ellipse cx="24" cy="28" rx="3.4" ry="2.4" fill="#1C1A26"/><path d="M21 33 q3 3 6 0" stroke="#1C1A26" stroke-width="1.5" fill="none"/><circle cx="13" cy="28" r="2.5" fill="#FFB4C2" opacity=".7"/><circle cx="35" cy="28" r="2.5" fill="#FFB4C2" opacity=".7"/></svg>`,
      // ice cream
      `<svg viewBox="0 0 36 52"><path d="M7 22 L18 50 L29 22Z" fill="#E8A65A"/><path d="M10 26 L26 26 M12 32 L24 32 M14 38 L22 38 M12 24 L20 44 M24 24 L16 44" stroke="#C47F3A" stroke-width="1.2"/><circle cx="18" cy="16" r="11" fill="#FFB4C2"/><circle cx="10" cy="20" r="6" fill="#FFB4C2"/><circle cx="26" cy="20" r="6" fill="#FFB4C2"/><path d="M8 19 q2 4 4 0 q2 4 4 0 q2 4 4 0 q2 4 4 0 q2 4 4 0" stroke="#F58FA8" stroke-width="2" fill="none"/><circle cx="18" cy="4" r="3.5" fill="#E8402F"/><path d="M18 1 q2 -3 5 -2" stroke="#3E7A3A" stroke-width="1.2" fill="none"/></svg>`,
      // cigarette with smoke
      `<svg viewBox="0 0 60 40"><path d="M44 22 q-4 -6 0 -11 q4 -5 0 -10" stroke="#C9C2D6" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/><path d="M50 21 q-3 -5 1 -9 q3 -4 0 -8" stroke="#C9C2D6" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".55"/><rect x="2" y="24" width="18" height="9" rx="2" fill="#E8A65A"/><circle cx="7" cy="27" r="1" fill="#C47F3A"/><circle cx="13" cy="30" r="1" fill="#C47F3A"/><rect x="20" y="24" width="30" height="9" fill="#F4F2EE"/><rect x="50" y="24" width="5" height="9" fill="#8A8494"/><rect x="54" y="24" width="4" height="9" rx="1.5" fill="#FF6B3D"/><circle cx="57" cy="28.5" r="2" fill="#FFC93C"/></svg>`,
      // beer mug
      `<svg viewBox="0 0 48 52"><path d="M36 18 h5 a6 6 0 0 1 6 6 v10 a6 6 0 0 1 -6 6 h-5" fill="none" stroke="#E8F0F7" stroke-width="4"/><rect x="6" y="14" width="32" height="34" rx="5" fill="#F2B233"/><rect x="6" y="14" width="32" height="34" rx="5" fill="none" stroke="#E8F0F7" stroke-width="3"/><circle cx="14" cy="34" r="1.6" fill="#FFE58A"/><circle cx="22" cy="40" r="1.4" fill="#FFE58A"/><circle cx="28" cy="30" r="1.8" fill="#FFE58A"/><path d="M4 16 c0 -8 6 -12 12 -10 c3 -6 12 -6 15 0 c6 -2 11 3 9 10 z" fill="#FFFFFF"/><circle cx="12" cy="8" r="4" fill="#FFFFFF"/></svg>`,
      // wine glass
      `<svg viewBox="0 0 36 56"><path d="M6 4 h24 c1 14 -3 22 -12 24 c-9 -2 -13 -10 -12 -24z" fill="#F4F7FB" opacity=".35"/><path d="M7.4 12 h21.2 c-0.6 9 -4 14 -10.6 15.6 c-6.6 -1.6 -10 -6.6 -10.6 -15.6z" fill="#B3123E"/><path d="M6 4 h24 c1 14 -3 22 -12 24 c-9 -2 -13 -10 -12 -24z" fill="none" stroke="#E8F0F7" stroke-width="2"/><rect x="16.8" y="28" width="2.4" height="20" fill="#E8F0F7"/><ellipse cx="18" cy="50" rx="10" ry="3" fill="#E8F0F7"/><path d="M11 8 q-1 6 1 10" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".7"/></svg>`,
      // shop (CHAR)
      `<svg viewBox="0 0 52 48"><rect x="6" y="18" width="40" height="28" fill="#F6E7EE"/><path d="M2 8 H50 L46 20 H6Z" fill="#EE944C"/><path d="M10 8 L8 20 M18 8 L17 20 M26 8 V20 M34 8 L35 20 M42 8 L44 20" stroke="#FFF3D6" stroke-width="2.5"/><rect x="11" y="24" width="30" height="8" rx="2" fill="#4A3550"/><text x="26" y="30.5" text-anchor="middle" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#FFE3A3">CHAR</text><rect x="12" y="34" width="10" height="12" fill="#C9B6E4"/><rect x="27" y="34" width="13" height="8" fill="#FFFFFF" opacity=".8"/></svg>`
    ];
    const floaters = Array.from({ length: 36 }, (_, i) => {
      const isThing = i % 2 === 1;
      const size = isThing ? 42 + (i * 11) % 24 : 12 + (i * 7) % 20;
      const left = (i * 37 + 5) % 100, dur = (isThing ? 13 : 9) + (i * 5) % 9, delay = -((i * 3.1) % dur), drift = ((i % 5) - 2) * 18;
      const art = isThing ? THINGS[Math.floor(i / 2) % THINGS.length] : heart(HC[i % HC.length]);
      const op = isThing ? 0.75 : 0.35 + (i % 4) * 0.15;
      const y = (i * 47 + 13) % 94; // resting height when the phone has animations turned off
      return `<div class="heart" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;--drift:${drift}px;--y:${y}%;opacity:${op}">${art}</div>`;
    }).join('');
    const hearts = floaters;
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
