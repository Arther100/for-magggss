/* World 4 — The Toy Room · becoming a family · answer KITCHEN WITH WEED */
(function () {
  const KEYS = { r: ['#FF4B4B', 523], b: ['#2F80ED', 659], y: ['#FFC93C', 784], p: ['#B57BFF', 880] };
  const SONG = ['r', 'b', 'y', 'b', 'r'];
  const TRAIN = ['Q', 'W*', 'Z', 'O', 'I*', 'P', 'L', 'T*', 'X', 'Q', 'H*', 'Z', 'O'];
  const D = ctx => { const d = ctx.data; d.caught = d.caught || []; return d; };

  Engine.add({
    id: 'w4', name: 'The Toy Room', emotion: 'Becoming a family',
    date: '2026-12-26', song: 'gV7dwGnWspE', tile: '#FF7A7A',
    theme: { bg: '#FFF3D6', fg: '#3A2A1A', panel: '#FFFFFF', line: '#F2C894', accent: '#E8402F', onaccent: '#FFFFFF', font: "'Baloo 2','Trebuchet MS',sans-serif", radius: '26px' },
    intro: 'A toy room where we play house. The oven wants three words. Everything in this room helps.',
    pieces: [{ id: 'cards', label: 'fridge' }, { id: 'music', label: 'music box' }, { id: 'train', label: 'train' }, { id: 'house', label: 'doll house' }],
    scene(ctx) {
      const solved = ctx.state.solved;
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <rect width="1280" height="720" fill="#FFF3D6"/>
        ${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 131) % 1280}" cy="${(i * 47) % 520}" r="4" fill="#FFD7A8"/>`).join('')}
        <rect y="540" width="1280" height="180" fill="#FFD7A8"/>
        ${Array.from({ length: 16 }, (_, i) => `<rect x="${380 + (i % 8) * 40}" y="${570 + Math.floor(i / 8) * 30}" width="40" height="30" fill="${(i + Math.floor(i / 8)) % 2 ? '#FFC93C' : '#FFE7A0'}"/>`).join('')}
        <g class="bob"><line x1="560" y1="130" x2="560" y2="250" stroke="#9A8C70" stroke-width="2"/><ellipse cx="560" cy="100" rx="34" ry="40" fill="#FF4B4B"/><path d="M552 140 l8 10 8-10z" fill="#FF4B4B"/></g>
        <rect x="80" y="290" width="340" height="14" rx="6" fill="#C48A50"/>
        <g><rect x="110" y="220" width="140" height="70" rx="12" fill="#B57BFF"/><rect x="110" y="212" width="140" height="18" rx="9" fill="#9C5FF0"/>
          <circle cx="180" cy="256" r="16" fill="#FFE7A0"/><path d="M250 256 h22 M272 256 v-16" stroke="#3A2A1A" stroke-width="6" stroke-linecap="round"/>
          <text x="180" y="262" text-anchor="middle" font-size="16" fill="#9C5FF0">♪</text>
          <g class="bob"><text x="214" y="200" font-size="22" fill="#9C5FF0">♪</text></g></g>
        <g class="wob"><rect x="300" y="234" width="56" height="56" rx="10" fill="#FF4B4B"/><text x="328" y="276" text-anchor="middle" font-family="Arial" font-size="34" font-weight="700" fill="#fff">A</text></g>
        <g class="wob" style="animation-delay:.6s"><rect x="364" y="244" width="46" height="46" rx="8" fill="#2F80ED"/><text x="387" y="278" text-anchor="middle" font-family="Arial" font-size="28" font-weight="700" fill="#fff">B</text></g>
        <g><polygon points="60,420 200,330 340,420" fill="#FF4B4B"/><rect x="70" y="420" width="260" height="180" fill="#FFFFFF" stroke="#E8C490" stroke-width="4"/>
          <line x1="200" y1="420" x2="200" y2="600" stroke="#E8C490" stroke-width="4"/><line x1="70" y1="510" x2="200" y2="510" stroke="#E8C490" stroke-width="4"/>
          <rect x="90" y="440" width="40" height="24" fill="#FFC93C"/><rect x="215" y="530" width="100" height="70" fill="#FFE7A0"/>
          <rect x="250" y="470" width="24" height="28" rx="4" fill="#C48A50"/><path d="M262 470 q-14 -20 0 -34 q14 14 0 34" fill="#FF9F43"/>
          <circle cx="110" cy="560" r="10" fill="#E8A07A"/><rect x="100" y="570" width="20" height="26" rx="6" fill="#2F80ED"/>
          <circle cx="150" cy="566" r="8" fill="#E8A07A"/><rect x="142" y="574" width="16" height="20" rx="5" fill="#FFC93C"/>
          <circle cx="240" cy="452" r="10" fill="#E8A07A"/><rect x="230" y="462" width="20" height="26" rx="6" fill="#FF4B4B"/></g>
        <rect x="700" y="230" width="110" height="330" rx="16" fill="#FFFFFF" stroke="#E8C490" stroke-width="4"/><line x1="700" y1="340" x2="810" y2="340" stroke="#E8C490" stroke-width="4"/>
        <rect x="716" y="360" width="34" height="44" fill="#FFF7E0" stroke="#E8C490"/><rect x="756" y="370" width="38" height="50" fill="#FFF7E0" stroke="#E8C490"/><rect x="722" y="420" width="44" height="40" fill="#FFF7E0" stroke="#E8C490"/>
        <circle cx="733" cy="362" r="9" fill="#2F80ED"/><circle cx="775" cy="372" r="14" fill="#FF4B4B"/><circle cx="744" cy="422" r="5" fill="#FFC93C"/>
        <rect x="830" y="300" width="350" height="260" rx="18" fill="#2F80ED"/>
        <circle cx="870" cy="330" r="14" fill="#FF4B4B"/><circle cx="920" cy="330" r="14" fill="#FF4B4B"/><circle cx="1110" cy="326" r="7" fill="#fff"/><circle cx="1136" cy="326" r="7" fill="#fff"/>
        <rect x="860" y="370" width="290" height="160" rx="14" fill="#FFC93C"/>
        <rect x="884" y="394" width="242" height="112" rx="10" fill="${solved ? '#FF9F43' : '#FFF3D6'}"/>
        ${[0, 1, 2].map(i => `<rect x="${898 + i * 76}" y="430" width="66" height="40" rx="8" fill="#fff" stroke="#E8C490" stroke-width="3"/><text x="${931 + i * 76}" y="457" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#3A2A1A">${solved ? ['KITCHEN', 'WITH', 'WEED'][i] : '?'}</text>`).join('')}
        <path d="M0 655 H1280" stroke="#C48A50" stroke-width="6"/><path d="M0 675 H1280" stroke="#C48A50" stroke-width="6"/>
        <g class="choo"><rect x="0" y="610" width="70" height="50" rx="10" fill="#FF4B4B"/><rect x="40" y="590" width="22" height="24" fill="#3A2A1A"/>
          <rect x="80" y="622" width="50" height="38" rx="8" fill="#FFC93C"/><rect x="140" y="622" width="50" height="38" rx="8" fill="#9A9A9A"/><rect x="200" y="622" width="50" height="38" rx="8" fill="#FFC93C"/>
          ${[20, 55, 105, 165, 225].map(x => `<circle cx="${x}" cy="664" r="9" fill="#3A2A1A"/>`).join('')}</g>
      </svg>`;
    },
    hotspots(ctx) {
      return [
        { id: 'fridge', label: 'Fridge with magnets', x: 700, y: 230, w: 110, h: 330, open: openFridge, done: c => c.has('cards') },
        { id: 'musicbox', label: 'Music box', x: 104, y: 206, w: 176, h: 92, open: openMusic, done: c => c.has('music') },
        { id: 'trainhs', label: 'Toy train', x: 0, y: 585, w: 1280, h: 95, open: openTrain, done: c => c.has('train') },
        { id: 'dollhouse', label: 'Doll house', x: 60, y: 380, w: 280, h: 222, open: openHouse, done: c => c.has('house') },
        { id: 'oven', label: 'Toy oven: three words', x: 860, y: 370, w: 290, h: 160, lock: true }
      ];
    },
    lock: {
      title: 'The toy oven', prompt: 'Three slots, three words. Our most awaited moment.',
      fields: [{ label: 'word 1', len: 7 }, { label: 'word 2', len: 4 }, { label: 'word 3', len: 4 }], button: 'Bake',
      check: v => v.map(x => x.toLowerCase()).join(' ') === 'kitchen with weed',
      wrong: 'The oven goes "ding"… and nothing happens. Unscramble the letters again.'
    },
    hints: [
      'The fridge cards are held down by magnets. Free them in size order, smallest first.',
      'Wind the music box and copy its colours. On the train catch only the gold blocks. In the doll house, each figure says where it belongs.',
      'Unscramble: HNETICK → KITCHEN, TIWH → WITH, DEEW → WEED. The oven wants KITCHEN WITH WEED.'
    ],
    zoom: { x: 1005, y: 450 },
    story: {
      title: 'Then we became a family',
      text: 'Toy kitchens, real dreams. We started planning a home together, and one moment we waited for more than any other.',
      next: 'The last world opens on <b>29 Dec</b>, two days before your birthday. It\'s green. Something in it is missing.'
    }
  });

  function cardsHtml() {
    return `<ul style="font-size:20px;line-height:1.6;margin:12px 0 0;padding-left:20px">
      <li>Word 1: 7 letters, starts with K</li><li>Word 2: 4 letters, starts with W</li><li>Word 3: 4 letters, starts with W</li></ul>`;
  }
  function openFridge(ctx) {
    if (ctx.has('cards')) { ctx.modal('<h3>Recipe cards</h3>' + cardsHtml()); return; }
    const sizes = [{ s: 2, r: 30, c: '#FF4B4B' }, { s: 3, r: 40, c: '#2F80ED' }, { s: 1, r: 18, c: '#FFC93C' }];
    let next = 1;
    ctx.modal(`<h3>Fridge magnets</h3><p>Three recipe cards are pinned down. Pull the magnets off in size order, smallest first.</p>
      <div class="row">${sizes.map(m => `<button type="button" class="opt" data-k="mag-${m.s}" data-s="${m.s}" aria-label="Magnet" style="background:transparent;padding:6px"><svg width="${m.r * 2 + 4}" height="${m.r * 2 + 4}" aria-hidden="true"><circle cx="${m.r + 2}" cy="${m.r + 2}" r="${m.r}" fill="${m.c}"/></svg></button>`).join('')}</div>
      <div id="cards"></div><div class="msg"></div>`, el => {
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (+b.dataset.s === next) { b.disabled = true; next++; if (next === 4) { el.querySelector('#cards').innerHTML = cardsHtml(); ctx.award('cards', '7 · 4 · 4'); } }
        else { next = 1; el.querySelectorAll('.opt').forEach(x => x.disabled = false); el.querySelector('.msg').textContent = 'They snap back! Smallest first.'; ctx.shake(el.querySelector('.row')); }
      });
    });
  }
  function openMusic(ctx) {
    if (ctx.has('music')) { ctx.modal('<h3>Music box</h3><p>Inside, letter blocks: <b style="font-size:26px;letter-spacing:.2em">H N E T I C K</b></p>'); return; }
    let input = [], playing = false;
    ctx.modal(`<h3>Music box</h3><p>Wind it up, listen and watch. Then play the same colours back.</p>
      <button type="button" class="go" data-k="wind" style="margin:0 0 14px">Wind it up</button>
      <div class="row">${Object.keys(KEYS).map(k => `<button type="button" class="opt" data-k="key-${k}" data-key="${k}" aria-label="${k} key" style="width:70px;height:70px;background:${KEYS[k][0]};border:4px solid transparent"></button>`).join('')}</div>
      <div class="msg"></div>`, el => {
      const flash = k => { const b = el.querySelector(`[data-key=${k}]`); if (!b) return; ctx.beep(KEYS[k][1], 380); b.style.borderColor = '#3A2A1A'; b.style.transform = 'scale(1.12)'; setTimeout(() => { b.style.borderColor = 'transparent'; b.style.transform = ''; }, 380); };
      el.querySelector('[data-k=wind]').onclick = () => {
        if (playing) return; playing = true; input = []; el.querySelector('.msg').textContent = 'Listen…';
        SONG.forEach((k, i) => setTimeout(() => flash(k), 600 + i * 620));
        setTimeout(() => { playing = false; el.querySelector('.msg').textContent = 'Your turn.'; }, 600 + SONG.length * 620);
      };
      el.querySelectorAll('[data-key]').forEach(b => b.onclick = () => {
        if (playing) return; const k = b.dataset.key; flash(k); input.push(k);
        if (SONG[input.length - 1] !== k) { input = []; el.querySelector('.msg').textContent = 'Wrong note. Wind it up and listen again.'; ctx.shake(el.querySelector('.row')); return; }
        if (input.length === SONG.length) { el.querySelector('.msg').innerHTML = 'The lid pops open: <b style="letter-spacing:.2em">H N E T I C K</b>'; ctx.award('music', 'HNETICK'); }
      });
    });
  }
  function openTrain(ctx) {
    const d = D(ctx);
    if (ctx.has('train')) { ctx.modal('<h3>Toy train</h3><p>You caught the gold blocks: <b style="letter-spacing:.2em">' + d.caught.join(' ') + '</b></p>'); return; }
    let off = 0;
    ctx.modal(`<h3>Toy train</h3><p>The train keeps going round. Catch only the <b>gold</b> blocks as they pass.</p>
      <div id="wag" class="row" style="flex-wrap:nowrap;overflow:hidden;padding:10px;border-radius:16px;background:#FFF3D6"></div>
      <p>Caught: <b id="ct" style="letter-spacing:.2em">${d.caught.join(' ') || '—'}</b></p><div class="msg"></div>`, el => {
      const draw = () => {
        el.querySelector('#wag').innerHTML = Array.from({ length: 5 }, (_, i) => {
          const raw = TRAIN[(off + i) % TRAIN.length], gold = raw.endsWith('*'), l = raw[0];
          const got = gold && d.caught.includes(l);
          return `<button type="button" class="opt" data-k="wagon" data-gold="${gold && !got ? 1 : 0}" data-letter="${l}" style="width:70px;height:70px;font-size:28px;background:${got ? '#EEE' : gold ? '#FFC93C' : '#9A9A9A'};color:#3A2A1A">${got ? '' : l}</button>`;
        }).join('');
        el.querySelectorAll('[data-k=wagon]').forEach(b => b.onclick = () => {
          if (b.dataset.gold === '1') {
            d.caught.push(b.dataset.letter); ctx.save(); el.querySelector('#ct').textContent = d.caught.join(' ');
            if (d.caught.length === 4) { el.querySelector('.msg').textContent = 'All gold blocks caught!'; ctx.award('train', d.caught.join('')); }
            draw();
          } else if (b.textContent) { el.querySelector('.msg').textContent = 'That\'s a grey block. Only gold ones.'; }
        });
      };
      draw(); const t = setInterval(() => { off = (off + 1) % TRAIN.length; draw(); }, 1100); ctx.onClose(() => clearInterval(t));
    });
  }
  function openHouse(ctx) {
    if (ctx.has('house')) { ctx.modal(houseDone()); return; }
    const FIG = [{ id: 'dad', n: 'Dad', say: 'I\'m always wherever the food is.', room: 'kitchen' }, { id: 'kid', n: 'Kid', say: 'I\'m always with somebody.', room: 'living' }, { id: 'mom', n: 'Mom', say: 'I\'m outside with the plants.', room: 'garden' }];
    const ROOMS = [{ id: 'garden', n: 'Garden' }, { id: 'kitchen', n: 'Kitchen' }, { id: 'living', n: 'Living room' }];
    const place = {}; let sel = null;
    ctx.modal(`<h3>Doll house</h3><p>Tap a figure to hear it, then tap the room it belongs in.</p>
      <div class="row" id="figs">${FIG.map(f => `<button type="button" class="opt" data-k="fig-${f.id}" data-f="${f.id}">${f.n}</button>`).join('')}</div>
      <p id="say" style="font-size:22px;min-height:34px"></p>
      <div class="row" id="rooms">${ROOMS.map(r => `<button type="button" class="opt" data-k="room-${r.id}" data-r="${r.id}" style="min-width:150px;min-height:70px">${r.n}<br><small></small></button>`).join('')}</div>
      <button type="button" class="go" data-k="house-go">Check the house</button><div class="msg"></div>`, el => {
      el.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { sel = b.dataset.f; el.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('sel', x === b)); el.querySelector('#say').textContent = '"' + FIG.find(f => f.id === sel).say + '"'; });
      el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        if (!sel) { el.querySelector('.msg').textContent = 'Pick a figure first.'; return; }
        Object.keys(place).forEach(k => { if (place[k] === sel) delete place[k]; }); place[b.dataset.r] = sel;
        el.querySelectorAll('[data-r]').forEach(x => x.querySelector('small').textContent = place[x.dataset.r] ? FIG.find(f => f.id === place[x.dataset.r]).n : '');
      });
      el.querySelector('.go').onclick = () => {
        if (FIG.every(f => place[f.room] === f.id)) { el.innerHTML = houseDone(); ctx.award('house', 'DEEW · rooms 1-2-3'); }
        else { el.querySelector('.msg').textContent = 'Someone is in the wrong room.'; ctx.shake(el.querySelector('#rooms')); }
      };
    });
  }
  function houseDone() {
    return `<h3>Doll house</h3><p>Everyone is home. Little plates light up in each room:</p>
      <ul style="font-size:20px;line-height:1.7"><li>Kitchen: <b>word 1</b></li><li>Living room (always with somebody): <b>word 2</b></li><li>Garden: <b>word 3</b> · blocks <b style="letter-spacing:.2em">D E E W</b></li></ul>`;
  }
})();
