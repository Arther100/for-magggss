/* Magggss birthday journey — shared engine */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const params = new URLSearchParams(location.search);
  const MAP_SONG = 'LT9kzvUfvsk'; // countdown / map page song (Vijay, 7 Dec)
  const KEY = 'magggss-journey-v2'; // v2: all progress reset on 5 Dec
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
      // kitchen: stove with a pot and steam
      `<svg viewBox="0 0 52 52"><path d="M18 12 q-3 -5 0 -9 M25 12 q-3 -5 0 -9 M32 12 q-3 -5 0 -9" stroke="#C9C2D6" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/><rect x="12" y="14" width="26" height="12" rx="3" fill="#E8402F"/><rect x="8" y="14" width="34" height="3" rx="1.5" fill="#B8301F"/><rect x="4" y="26" width="44" height="24" rx="4" fill="#F4F2EE"/><rect x="4" y="26" width="44" height="5" fill="#C9C2D6"/><circle cx="14" cy="28.5" r="1.6" fill="#E8402F"/><circle cx="26" cy="28.5" r="1.6" fill="#E8402F"/><circle cx="38" cy="28.5" r="1.6" fill="#E8402F"/><rect x="10" y="34" width="32" height="12" rx="2" fill="#2A2234"/><rect x="14" y="37" width="24" height="6" rx="1" fill="#FF9F43" opacity=".8"/></svg>`,
      // her name
      'NAME',
      // shop: Chapter One
      `<svg viewBox="0 0 64 50"><rect x="6" y="20" width="52" height="28" fill="#E8EEF7"/><path d="M2 8 H62 L57 21 H7Z" fill="#7C5CBF"/><path d="M12 8 L10 21 M22 8 L21 21 M32 8 V21 M42 8 L43 21 M52 8 L54 21" stroke="#F4EFFF" stroke-width="2.5"/><rect x="9" y="25" width="46" height="9" rx="2" fill="#2A2234"/><text x="32" y="31.8" text-anchor="middle" font-family="Georgia,serif" font-size="5.3" font-weight="700" fill="#FFE3A3">CHAPTER ONE</text><rect x="12" y="36" width="11" height="12" fill="#B9A8D6"/><rect x="28" y="36" width="24" height="9" fill="#FFFFFF" opacity=".85"/><path d="M31 40 h8 M42 40 h6" stroke="#B9A8D6" stroke-width="1.5"/></svg>`,
      // shop (CHAR)
      `<svg viewBox="0 0 52 48"><rect x="6" y="18" width="40" height="28" fill="#F6E7EE"/><path d="M2 8 H50 L46 20 H6Z" fill="#EE944C"/><path d="M10 8 L8 20 M18 8 L17 20 M26 8 V20 M34 8 L35 20 M42 8 L44 20" stroke="#FFF3D6" stroke-width="2.5"/><rect x="11" y="24" width="30" height="8" rx="2" fill="#4A3550"/><text x="26" y="30.5" text-anchor="middle" font-family="Georgia,serif" font-size="7" font-weight="700" fill="#FFE3A3">CHAR</text><rect x="12" y="34" width="10" height="12" fill="#C9B6E4"/><rect x="27" y="34" width="13" height="8" fill="#FFFFFF" opacity=".8"/></svg>`
    ];
    const floaters = Array.from({ length: 44 }, (_, i) => {
      const isThing = i % 2 === 1;
      const size = isThing ? 42 + (i * 11) % 24 : 12 + (i * 7) % 20;
      const left = (i * 37 + 5) % 100, dur = (isThing ? 13 : 9) + (i * 5) % 9, delay = -((i * 3.1) % dur), drift = ((i % 5) - 2) * 18;
      const art = isThing ? THINGS[Math.floor(i / 2) % THINGS.length] : heart(HC[i % HC.length]);
      const op = isThing ? 0.75 : 0.35 + (i % 4) * 0.15;
      const y = Math.round(((i * 0.381966 + 0.07) % 1) * 92); // resting height when Reduce Motion is on (golden-ratio spread, never repeats a row)
      // each floater gets its own speed and starting point; the page moves it (see floatLoop)
      const phase = ((i * 0.618) % 1).toFixed(3);
      const data = `data-dur="${dur}" data-phase="${phase}" data-drift="${drift}"`;
      if (art === 'NAME') return `<div class="heart floatname" ${data} style="left:${Math.min(left, 72)}%;font-size:${Math.round(size * 0.6)}px;--y:${y}%">Magggss</div>`;
      return `<div class="heart" ${data} style="left:${left}%;width:${size}px;height:${size}px;--y:${y}%;--op:${op}">${art}</div>`;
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
      ${letterCard()}
      <div class="tiles">${tiles}</div>
      <p class="map-foot">Tip: turn the sound on. Every world has its own song.<br>Stuck? Each world has three hints, each one a little clearer.</p></div>`;
    $('#map').querySelectorAll('.tile').forEach(b => b.onclick = () => enter(b.dataset.world));
    const lb = $('#letterBtn');
    if (lb) lb.onclick = () => letterOpen() ? openLetter() : toast('Not yet! This letter opens at 30 Dec midnight, the moment your birthday begins.', 3800);
    if (letterOpen() && !store.letterSeen && !DEMO) { store.letterSeen = true; save(); setTimeout(openLetter, 1200); }
    tickClock();
  }

  /* ---------- the birthday letter (main page, from 31 Dec) ---------- */
  function letterOpen() { const L = window.LETTER; if (!L) return false; const [y, m, d] = L.opens.split('-').map(Number); return PREVIEW || now() >= new Date(y, m - 1, d); }
  function letterCard() {
    if (!window.LETTER) return '';
    const open = letterOpen();
    return `<button type="button" class="env ${open ? 'open' : ''}" id="letterBtn" aria-label="${open ? 'Open your birthday letter' : 'A sealed letter, opens on your birthday'}">
      <svg viewBox="0 0 120 80" class="env-art" aria-hidden="true"><rect x="2" y="10" width="116" height="68" rx="6" fill="#F4E6D6"/><path d="M2 14 L60 52 L118 14" fill="${open ? '#EAD4BF' : '#E2C9B0'}" stroke="#C9A98A" stroke-width="2"/>
        ${open ? '<path d="M8 12 L60 -14 L112 12" fill="#EAD4BF" stroke="#C9A98A" stroke-width="2"/>' : ''}<circle cx="60" cy="50" r="11" fill="#A63D4F"/><path d="M60 56 c-5 -3 -7 -6 -7 -9 a3.5 3.5 0 0 1 7 -1 a3.5 3.5 0 0 1 7 1 c0 3 -2 6 -7 9z" fill="#F7D9CF"/></svg>
      <span class="env-t"><b>${open ? 'Your birthday letter is here' : 'A letter for you'}</b><span>${open ? 'Tap to open it' : 'Sealed until 30 Dec midnight · 12:00 AM'}</span></span></button>`;
  }
  /* The letter text is locked with a PIN (letter.js holds only the locked data). */
  let letterText = null;
  async function unseal(pin) {
    const S = window.LETTER.sealed, b = x => Uint8Array.from(atob(x), ch => ch.charCodeAt(0));
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b(S.salt), iterations: S.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const out = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(S.iv) }, key, b(S.data));
    return JSON.parse(new TextDecoder().decode(out));
  }
  function letterShell() {
    let el = $('#letter');
    if (!el) { el = document.createElement('div'); el.id = 'letter'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    el.classList.remove('hidden');
    el.onclick = e => { if (e.target === el) el.classList.add('hidden'); };
    return el;
  }
  function openLetter() { letterText ? showLetter(letterText) : askPin(); }
  function askPin() {
    const el = letterShell(); let pin = '';
    el.innerHTML = `<div class="paper pinpad">
      <button type="button" class="lclose" aria-label="Close">×</button>
      <p class="lk">31 December · for you</p>
      <p class="lt">Enter the PIN</p>
      <div class="pdots" aria-live="polite">${'<i></i>'.repeat(4)}</div>
      <p class="pmsg"></p>
      <div class="pkeys">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k => k === '' ? '<span></span>' : `<button type="button" data-p="${k}" aria-label="${k === '⌫' ? 'Delete' : k}">${k}</button>`).join('')}</div></div>`;
    el.querySelector('.lclose').onclick = () => el.classList.add('hidden');
    const dots = [...el.querySelectorAll('.pdots i')], msg = el.querySelector('.pmsg'), pad = el.querySelector('.paper');
    const draw = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
    const press = async k => {
      if (pin.length >= 4 && k !== '⌫') return;
      if (k === '⌫') pin = pin.slice(0, -1); else pin += k;
      msg.textContent = ''; draw();
      if (pin.length === 4) {
        msg.textContent = 'Opening…';
        try { letterText = await unseal(pin); showLetter(letterText); }
        catch (e) { msg.textContent = 'Wrong PIN, try again'; pad.classList.remove('shake'); void pad.offsetWidth; pad.classList.add('shake'); pin = ''; setTimeout(draw, 350); }
      }
    };
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => press(b.dataset.p));
  }
  /* the ending: one "Happy birthday" heart in the middle, pointing to her five names */
  function wishFan(W, step) {
    const spots = [[72, 110], [72, 268], [180, 42], [288, 110], [288, 268]];   // left, left, middle, right, right
    const ends = [[128, 142], [134, 212], [180, 118], [232, 142], [226, 212]];
    const cols = ['#C2547A', '#C9902E', '#A63D4F', '#7A4FA0', '#D2674A'];
    const tilt = [-7, 5, 0, 7, -5];
    const t0 = +step();
    const names = W.names.map((n, i) => {
      const [x, y] = spots[i], d = (t0 + 0.9 + i * 0.5).toFixed(2), big = i === 2;
      return `<line class="fl" x1="${ends[i][0]}" y1="${ends[i][1]}" x2="${x}" y2="${y + (y < 175 ? 14 : -22)}" style="animation-delay:${d}s"/>
        <g class="fn" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) rotate(${tilt[i]})">
          <text class="${big ? 'fbig' : ''}" fill="${cols[i]}" text-anchor="middle">${n}</text></g></g>`;
    }).join('');
    return `<div class="wishfan"><svg viewBox="0 0 360 320" role="img" aria-label="${W.center}, ${W.names.join(', ')}">
      ${names}
      <g class="fh" style="animation-delay:${t0.toFixed(2)}s"><path d="M180 248 C96 196 100 128 148 126 C166 126 177 138 180 147 C183 138 194 126 212 126 C260 128 264 196 180 248Z" fill="#A63D4F"/>
        <text x="180" y="176" text-anchor="middle" class="fht">${W.center.split(' ')[0]}</text>
        <text x="180" y="206" text-anchor="middle" class="fht">${W.center.split(' ').slice(1).join(' ')}</text></g></svg></div>`;
  }
  function showLetter(L) {
    const el = letterShell(); let t = 0.6; const step = () => (t += 0.45).toFixed(2);
    const lines = (arr, gap) => arr.map(l => l ? `<p style="animation-delay:${(t += gap || 0.45).toFixed(2)}s">${l}</p>` : '<p class="gap"></p>').join('');
    el.innerHTML = `<div class="paper">
      <button type="button" class="lclose" aria-label="Close the letter">×</button>
      <p class="lk">31 December · for you</p>
      <p class="lt">This is what I feel</p>
      <div class="poem">${lines(L.lines)}</div>
      ${L.body && L.body.length ? `<div class="poem body">${lines(L.body, 0.18)}</div>` : ''}
      ${L.wish && L.wish.center ? wishFan(L.wish, step) : (Array.isArray(L.wish) ? L.wish : [L.wish]).map(w => typeof w === 'string' ? { t: w } : w).map(w => `<p class="wish${w.right ? ' wr' : ''}" style="animation-delay:${step()}s">${w.t}</p>`).join('')}
      ${L.from ? `<p class="from" style="animation-delay:${step()}s">— ${L.from}</p>` : ''}</div>`;
    el.querySelector('.lclose').onclick = () => el.classList.add('hidden');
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

  /* Floating pictures, moved by the page itself every frame (F-02).
     Position comes from the clock and each item's own phase, so they never line up,
     whatever the browser does with CSS animation delays. */
  // Vijay asked for floating on every phone, so it also floats with Reduce Motion on, just slower.
  const slowMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 1.8 : 1;
  function floatLoop(ts) {
    const map = $('#map');
    if (!map.classList.contains('hidden')) {
      const H = window.innerHeight + 180, t = ts / 1000;
      map.querySelectorAll('.heart').forEach(el => {
        const dur = +el.dataset.dur * slowMotion, ph = +el.dataset.phase, dr = +el.dataset.drift;
        const p = (t / dur + ph) % 1, w = Math.sin(p * Math.PI * 2);
        const fade = p < 0.08 ? p / 0.08 : p > 0.85 ? (1 - p) / 0.15 : 1;
        el.style.transform = `translate3d(${(dr * w).toFixed(1)}px,${(-p * H).toFixed(1)}px,0) rotate(${(w * 8).toFixed(1)}deg)`;
        el.style.opacity = (fade * (+(el.style.getPropertyValue('--op')) || 0.85)).toFixed(2);
      });
    }
    requestAnimationFrame(floatLoop);
  }
  requestAnimationFrame(floatLoop);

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
    playSong(MAP_SONG);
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
  /* Every hint has to be won with a small catch game, one per world. */
  const HINT_GAMES = {
    w1: { what: 'the bug', art: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="9" ry="12" fill="#FF3D81"/><circle cx="20" cy="9" r="5" fill="#FF3D81"/><path d="M11 16 l-7 -4 M11 23 h-8 M11 30 l-7 4 M29 16 l7 -4 M29 23 h8 M29 30 l7 4 M17 5 l-3 -4 M23 5 l3 -4" stroke="#00E5FF" stroke-width="2.4" stroke-linecap="round"/><line x1="20" y1="12" x2="20" y2="34" stroke="#0A1020" stroke-width="2"/></svg>' },
    w2: { what: 'the bird', art: '<svg viewBox="0 0 40 30" shape-rendering="crispEdges"><rect x="6" y="10" width="22" height="14" fill="#FFFFFF"/><rect x="24" y="4" width="10" height="10" fill="#FFFFFF"/><rect x="34" y="8" width="6" height="4" fill="#FFB020"/><rect x="28" y="7" width="3" height="3" fill="#2A1A08"/><rect x="10" y="4" width="10" height="8" fill="#E8E8E8"/></svg>' },
    w3: { what: 'the raindrop', art: '<svg viewBox="0 0 30 40"><path d="M15 2 C24 16 28 22 28 27 a13 13 0 0 1 -26 0 c0 -5 4 -11 13 -25z" fill="#7FA2D6"/><path d="M9 26 a6 6 0 0 0 5 7" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>' },
    w4: { what: 'the balloon', art: '<svg viewBox="0 0 30 46"><ellipse cx="15" cy="15" rx="13" ry="15" fill="#FF4B4B"/><path d="M12 30 l3 4 3-4z" fill="#FF4B4B"/><path d="M15 34 q-4 5 0 11" stroke="#9A8C70" stroke-width="1.5" fill="none"/><ellipse cx="10" cy="10" rx="3" ry="5" fill="#FFFFFF" opacity=".5"/></svg>' },
    w5: { what: 'the pen tool', art: '<svg viewBox="0 0 40 40"><path d="M20 2 L30 22 L20 36 L10 22 Z" fill="#4ADE80" stroke="#0B3D2E" stroke-width="2"/><circle cx="20" cy="22" r="3" fill="#0B3D2E"/><line x1="20" y1="2" x2="20" y2="19" stroke="#0B3D2E" stroke-width="2"/></svg>' }
  };
  function hintList(n) { return current.hints.slice(0, n).map((h, i) => `<p><b>Hint ${i + 1}:</b> ${h}</p>`).join(''); }
  $('#hintBtn').onclick = () => {
    const s = ws(current.id), got = s.hints || 0, g = HINT_GAMES[current.id];
    if (got >= current.hints.length) { modal(`<h3>Your hints</h3>${hintList(got)}`); return; }
    const NEED = 5; let hits = 0;
    modal(`<h3>Hint ${got + 1} of ${current.hints.length}</h3><p>Win it first: catch ${g.what} ${NEED} times.</p>
      <div class="hg-area" id="hga"><button type="button" class="hg-t" data-k="hint-target" aria-label="Catch ${g.what}">${g.art}</button></div>
      <p class="msg" id="hgm">0 of ${NEED}</p>${got ? '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0">' + hintList(got) : ''}`, el => {
      const area = el.querySelector('#hga'), t = el.querySelector('.hg-t');
      const hop = () => { t.style.left = (5 + Math.random() * 78) + '%'; t.style.top = (5 + Math.random() * 70) + '%'; };
      hop(); const iv = setInterval(hop, 950); cleanup.push(() => clearInterval(iv));
      t.onclick = () => {
        hits++; el.querySelector('#hgm').textContent = hits + ' of ' + NEED; beep(520 + hits * 90, 120); hop();
        if (hits >= NEED) {
          clearInterval(iv); s.hints = got + 1; save();
          area.outerHTML = `<div class="hg-win"><b>Hint ${got + 1}:</b> ${current.hints[got]}</div>`;
          el.querySelector('#hgm').textContent = 'You won the hint!';
        }
      };
      area.onclick = e => { if (e.target === area) { el.querySelector('#hgm').textContent = 'Missed! ' + hits + ' of ' + NEED; } };
    });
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
      $('#gateBtn').onclick = () => { playSong(MAP_SONG); gate.remove(); };
    },
    enter, leave, worlds, ctx, DEMO
  };
})();
