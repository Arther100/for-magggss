/* World 1 — The Programmer's Terminal · strangers · answer 1704 */
(function () {
  const FILES = {
    days: { x: 345, y: 108, name: 'days.json', time: '21:13' },
    notes: { x: 430, y: 108, name: 'notes.txt', time: '20:58' },
    color: { x: 345, y: 208, name: 'color.css', time: '21:07' },
    led: { x: 430, y: 208, name: 'led.log', time: '21:04' },
    loop: { x: 345, y: 308, name: 'loop.js', time: '21:09' },
    trash: { x: 430, y: 308, name: 'trash', time: '' }
  };
  function icon(k, ctx) {
    const f = FILES[k], got = ctx.has(k);
    const glyph = k === 'trash'
      ? `<path d="M${f.x + 18} ${f.y + 14}h28M${f.x + 22} ${f.y + 14}v-4h20v4M${f.x + 20} ${f.y + 18}l3 30h18l3-30" fill="none" stroke="#7C8DB5" stroke-width="3"/>`
      : `<path d="M${f.x + 16} ${f.y + 4}h22l10 10v38H${f.x + 16}z" fill="${got ? '#00E5FF' : '#1F3156'}" stroke="#00E5FF" stroke-width="2"/><path d="M${f.x + 38} ${f.y + 4}v10h10" fill="none" stroke="#00E5FF" stroke-width="2"/>
         <text x="${f.x + 32}" y="${f.y + 38}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="${got ? '#0A1020' : '#00E5FF'}">${f.name.split('.')[1]}</text>`;
    return `${glyph}<text x="${f.x + 32}" y="${f.y + 66}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#DDE7FF">${f.name}</text>
      <text x="${f.x + 32}" y="${f.y + 80}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#7C8DB5">${f.time}</text>`;
  }
  const rain = Array.from({ length: 16 }, (_, i) => {
    const x = 20 + i * 80, d = (i * 0.7) % 5;
    const chars = '01ﾊﾐﾋｰ<>{}/;=#'.split('');
    const col = Array.from({ length: 9 }, (_, j) => `<text x="${x}" y="${j * 22}" font-family="JetBrains Mono,monospace" font-size="16" fill="#00E5FF" opacity="${0.05 + j * 0.03}">${chars[(i * 3 + j) % chars.length]}</text>`).join('');
    return `<g class="fall" style="animation-delay:-${d}s;animation-duration:${6 + (i % 4)}s">${col}</g>`;
  }).join('');

  Engine.add({
    id: 'w1', name: 'The Programmer\'s Terminal', emotion: 'Getting to know each other as strangers',
    date: '2026-12-08', song: '6MU6JzA9BnE', tile: '#00E5FF',
    theme: { bg: '#0A1020', fg: '#DDE7FF', panel: '#111B33', line: '#2A3D66', accent: '#00E5FF', onaccent: '#0A1020', font: "'JetBrains Mono',ui-monospace,monospace", radius: '8px' },
    intro: 'A computer from long ago. Something important was deleted from it. Click around the screen.',
    pieces: [
      { id: 'led', label: 'led.log' }, { id: 'color', label: 'color.css' },
      { id: 'loop', label: 'loop.js' }, { id: 'days', label: 'days.json' }
    ],
    scene(ctx) {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <rect width="1280" height="720" fill="#0A1020"/>${rain}
        <rect x="0" y="560" width="1280" height="160" fill="#141E38"/><rect x="0" y="560" width="1280" height="6" fill="#1F3156"/>
        <g class="flick"><path d="M70 560 L110 380 L190 380" fill="none" stroke="#3A4A70" stroke-width="8"/><path d="M160 360 h90 l-20 40 h-50z" fill="#FF3D81"/><path d="M180 400 L130 560 L290 560 L240 400z" fill="#FF3D81" opacity="0.07"/></g>
        <rect x="300" y="60" width="680" height="440" rx="18" fill="#1B2A4A"/>
        <rect x="320" y="80" width="640" height="400" rx="6" fill="#0D1530"/>
        <rect x="600" y="500" width="80" height="50" fill="#1B2A4A"/><rect x="540" y="548" width="200" height="14" rx="6" fill="#1B2A4A"/>
        ${Object.keys(FILES).map(k => icon(k, ctx)).join('')}
        <rect x="530" y="100" width="410" height="360" rx="8" fill="#060B1A" stroke="#1F3156"/>
        <rect x="530" y="100" width="410" height="26" rx="8" fill="#1F3156"/>
        <circle cx="548" cy="113" r="5" fill="#FF3D81"/><circle cx="566" cy="113" r="5" fill="#FFC857"/><circle cx="584" cy="113" r="5" fill="#00E5FF"/>
        <text x="735" y="118" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="#7C8DB5">terminal</text>
        <g font-family="JetBrains Mono,monospace" font-size="15">
          <text x="548" y="160" fill="#00E5FF">$ restore --date ????</text>
          <text x="548" y="190" fill="#FF3D81">ERROR: date_we_got_closer</text>
          <text x="548" y="210" fill="#FF3D81">       not found</text>
          <text x="548" y="248" fill="#DDE7FF">4 fragments are scattered</text>
          <text x="548" y="268" fill="#DDE7FF">on this desktop.</text>
          <text x="548" y="306" fill="#DDE7FF">Fragments only make sense</text>
          <text x="548" y="326" fill="#DDE7FF">in the order they were made.</text>
          <text x="548" y="364" fill="#7C8DB5">// hello, stranger.</text>
          <text x="548" y="420" fill="#00E5FF">$</text>
        </g>
        <rect x="566" y="406" width="11" height="18" fill="#00E5FF" class="blink"/>
        <rect x="1010" y="230" width="110" height="330" rx="10" fill="#1B2A4A"/>
        <text x="1065" y="262" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#7C8DB5">STATUS</text>
        ${[0, 0, 0, 1].map((v, i) => `<circle cx="${1035 + i * 20}" cy="290" r="7" fill="${v ? '#FF3D81' : '#2A3D66'}" ${v ? 'class="glow"' : ''}/>`).join('')}
        <rect x="1030" y="330" width="70" height="6" rx="3" fill="#2A3D66"/><rect x="1030" y="346" width="70" height="6" rx="3" fill="#2A3D66"/>
        <circle cx="1065" cy="500" r="16" fill="none" stroke="#2A3D66" stroke-width="4"/>
        <rect x="430" y="590" width="420" height="50" rx="8" fill="#1B2A4A"/>
        ${Array.from({ length: 24 }, (_, i) => `<rect x="${442 + (i % 12) * 33}" y="${598 + Math.floor(i / 12) * 20}" width="26" height="14" rx="3" fill="#2A3D66"/>`).join('')}
        <rect x="900" y="586" width="56" height="56" rx="8" fill="#FF3D81" opacity="0.85"/><rect x="954" y="598" width="16" height="26" rx="8" fill="none" stroke="#FF3D81" stroke-width="6"/>
        <circle cx="918" cy="578" r="5" fill="#9AA8C8" class="rise"/><circle cx="932" cy="578" r="6" fill="#9AA8C8" class="rise" style="animation-delay:1.2s"/>
      </svg>`;
    },
    hotspots(ctx) {
      const f = (k, label, open) => ({ id: k, label, x: FILES[k].x + 6, y: FILES[k].y - 2, w: 54, h: 88, open, done: c => c.has(k) });
      return [
        f('led', 'led.log', openLed), f('color', 'color.css', openColor), f('loop', 'loop.js', openLoop), f('days', 'days.json', openDays),
        f('notes', 'notes.txt', c => c.modal(`<h3>notes.txt</h3><pre>todo:\n- buy milk\n- reply to that stranger\n- stop overthinking\n\n(nothing to restore here)</pre>`)),
        f('trash', 'Trash', c => c.modal(`<h3>Trash</h3><p>The trash is empty.</p><p>Some things are worth keeping.</p>`)),
        { id: 'tower', label: 'Computer tower', x: 1005, y: 225, w: 120, h: 340, open: c => c.toast('The status lights never change. Off, off, off, on.') },
        { id: 'term', label: 'Terminal: restore the date', x: 530, y: 100, w: 410, h: 360, lock: true }
      ];
    },
    lock: {
      title: '$ restore --date', prompt: 'Type the missing date. Four digits, from the four fragments, in the order they were made.',
      fields: [{ label: 'date', len: 4 }], button: 'Run',
      check: v => v[0].replace(/\D/g, '') === '1704',
      wrong: 'ERROR: that date does not exist in our story. Check the times under the files.'
    },
    hints: [
      'Every file on the desktop has a time under its name. Only four of them matter, and their times tell you the order.',
      'led.log speaks binary: 0001 in binary is 1. color.css, loop.js and days.json each give one more digit.',
      'In time order: led.log 21:04 → 1, color.css 21:07 → 7, loop.js 21:09 → 0, days.json 21:13 → 4. Type 1704 in the terminal.'
    ],
    zoom: { x: 571, y: 415 },
    story: {
      title: 'Strangers, then 17 April',
      text: 'We started as two strangers typing "hello". Then came 17 April, my birthday, and after that day we were never strangers again.',
      next: 'Next world opens on <b>14 Dec</b>: a sandy world where a house is missing its name.'
    }
  });

  function openLed(ctx) {
    const st = [0, 0, 0, 0];
    ctx.modal(`<h3>led.log</h3><pre>21:04  boot... ok
21:04  status lights: written in binary
21:04  set the 4 switches to match them</pre>
      <p>Left to right, match the lights on the computer tower.</p>
      <div class="row" id="sw">${st.map((v, i) => `<button type="button" class="opt" data-k="sw-${i}" aria-pressed="false">off</button>`).join('')}</div>
      <button type="button" class="go" data-k="led-go">Write to log</button><div class="msg"></div>`, el => {
      el.querySelectorAll('#sw button').forEach((b, i) => b.onclick = () => { st[i] ^= 1; b.textContent = st[i] ? 'on' : 'off'; b.classList.toggle('sel', !!st[i]); b.setAttribute('aria-pressed', !!st[i]); });
      el.querySelector('.go').onclick = () => {
        if (st.join('') === '0001') { el.querySelector('.msg').textContent = 'Fragment saved: 0001 (binary)'; ctx.award('led', '0001₂ · 21:04'); }
        else { el.querySelector('.msg').textContent = 'Checksum failed. Look at the tower again.'; ctx.shake(el.querySelector('#sw')); }
      };
    });
  }
  function openColor(ctx) {
    const hex = '0123456789ABCDEF';
    ctx.modal(`<h3>color.css</h3><pre>/* 21:07 */
:root {
  --glitch: #<span id="gl"></span>;
}</pre><p>The colour is glitching. Only one character never changes. Tap it.</p>
      <div class="row" id="chars"></div><div class="msg"></div>`, el => {
      const box = el.querySelector('#chars'), gl = el.querySelector('#gl');
      box.innerHTML = [0, 1, 2, 3, 4, 5].map(i => `<button type="button" class="opt" data-k="c${i}" style="min-width:52px;font-size:22px">?</button>`).join('');
      const btns = [...box.children];
      const tick = () => { const s = btns.map((b, i) => { const c = i === 1 ? '7' : hex[Math.floor(Math.random() * 16)]; b.textContent = c; return c; }); gl.textContent = s.join(''); };
      tick(); const t = setInterval(tick, 260); ctx.onClose(() => clearInterval(t));
      btns.forEach((b, i) => b.onclick = () => {
        if (i === 1) { el.querySelector('.msg').textContent = 'Steady. Fragment saved: 7'; ctx.award('color', '7 · 21:07'); }
        else { el.querySelector('.msg').textContent = 'That one keeps changing. Watch longer.'; ctx.shake(box); }
      });
    });
  }
  function openLoop(ctx) {
    ctx.modal(`<h3>loop.js</h3><pre>// 21:09
let n = 12;
while (n > 0) {
  n = n - 3;
}
console.log(n);</pre><p>Run it in your head. What gets printed?</p>
      <div class="row">${[3, 0, -3, 1].map(v => `<button type="button" class="opt" data-k="out${v}">${v}</button>`).join('')}</div><div class="msg"></div>`, el => {
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (b.textContent === '0') { el.querySelector('.msg').textContent = '> 0   Fragment saved.'; ctx.award('loop', '0 · 21:09'); }
        else { el.querySelector('.msg').textContent = 'Not what it prints. Count each loop: 12, 9, 6…'; ctx.shake(b); }
      });
    });
  }
  function openDays(ctx) {
    const arr = [9, 2, 6, 4, 1];
    ctx.modal(`<h3>days.json</h3><pre>// 21:13
const days = [9, 2, 6, 4, 1];
const fragment = days[3];</pre><p>Programmers count from zero. Tap the value <code>fragment</code> holds.</p>
      <div class="row">${arr.map((v, i) => `<button type="button" class="opt" data-k="day${i}">${v}</button>`).join('')}</div><div class="msg"></div>`, el => {
      el.querySelectorAll('.opt').forEach((b, i) => b.onclick = () => {
        if (i === 3) { el.querySelector('.msg').textContent = 'days[3] = 4. Fragment saved.'; ctx.award('days', '4 · 21:13'); }
        else { el.querySelector('.msg').textContent = i === 2 ? 'Close! That is the 3rd item, but code starts counting at 0.' : 'Not that one.'; ctx.shake(b); }
      });
    });
  }
})();
