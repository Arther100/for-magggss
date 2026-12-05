/* World 2 — The Block Builder · friendship / adviser · answer MAGGGSS */
(function () {
  const ORES = [{ id: 'o1', x: 40, y: 400, l: 'G' }, { id: 'o2', x: 80, y: 440, l: 'S' }, { id: 'o3', x: 120, y: 400, l: 'E' }];
  const CRACKS = [{ id: 'c1', x: 200, l: 'A' }, { id: 'c2', x: 280, l: 'G' }, { id: 'c3', x: 1000, l: 'I' }, { id: 'c4', x: 1080, l: '' }];
  const NOTES = [
    { id: 'n1', x: 516, y: 452, t: 'Drink water. You always forget.' },
    { id: 'n2', x: 68, y: 330, t: 'Text me when you reach home. Every time.' },
    { id: 'n3', x: 1186, y: 492, t: 'Don\'t overthink it. You are better than you think.' }
  ];
  const D = ctx => {
    const d = ctx.data;
    d.ores = d.ores || {}; d.dug = d.dug || {}; d.notes = d.notes || {}; d.inv = d.inv || [];
    return d;
  };
  const blk = (x, y, c, s) => `<rect x="${x}" y="${y}" width="40" height="40" fill="${c}" stroke="${s || '#00000022'}" stroke-width="2"/>`;

  Engine.add({
    id: 'w2', name: 'The Block Builder', emotion: 'Building a friendship, me as your adviser',
    date: '2026-12-14', song: 'Fa9Q5SFGQDA', tile: '#FFD23F',
    theme: { bg: '#7EC8FF', fg: '#FFF6D6', panel: '#4A3018', line: '#8B5A2B', accent: '#FFD23F', onaccent: '#2A1A08', font: "'Silkscreen','Courier New',monospace", radius: '4px' },
    intro: 'A sandy world. The house is finished, but its name sign is empty. Find the letters. Not every letter belongs.',
    pieces: [{ id: 'notes', label: 'advice' }, { id: 'night', label: 'night' }, { id: 'dig', label: 'dig' }, { id: 'chest', label: 'chest' }],
    scene(ctx) {
      const d = D(ctx), n = !!d.night;
      let s = `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
        <rect width="1280" height="720" fill="${n ? '#1B1F4A' : '#7EC8FF'}"/>`;
      if (n) s += Array.from({ length: 40 }, (_, i) => `<rect x="${(i * 157) % 1280}" y="${(i * 61) % 300}" width="4" height="4" fill="#fff" class="tw" style="animation-delay:${(i % 7) * .4}s"/>`).join('');
      else s += `<g class="drift"><rect x="40" y="90" width="120" height="30" fill="#fff"/><rect x="70" y="70" width="60" height="20" fill="#fff"/></g>
        <g class="drift" style="animation-duration:120s;animation-delay:-50s"><rect x="0" y="160" width="160" height="30" fill="#fff"/></g>`;
      s += n ? `<rect x="1120" y="60" width="64" height="64" fill="#E8EEF7"/><rect x="1132" y="72" width="14" height="14" fill="#C9D2E0"/><rect x="1160" y="98" width="10" height="10" fill="#C9D2E0"/>`
        : `<rect x="1120" y="60" width="64" height="64" fill="#FFD23F"/><rect x="1132" y="72" width="40" height="40" fill="#FFE680"/>`;
      // cliff
      for (let x = 0; x < 160; x += 40) for (let y = 360; y < 520; y += 40) s += blk(x, y, '#7C7F86');
      ORES.forEach(o => { if (!d.ores[o.id]) s += n ? `<g class="glow">${blk(o.x, o.y, '#5C5F8A')}<text x="${o.x + 20}" y="${o.y + 29}" text-anchor="middle" font-family="Silkscreen,monospace" font-size="22" fill="#FFE680">${o.l}</text></g>` : `<rect x="${o.x + 14}" y="${o.y + 14}" width="6" height="6" fill="#9A9DA4"/>`; });
      // ground
      for (let x = 0; x < 1280; x += 40) { s += blk(x, 520, '#E8D08A'); for (let y = 560; y < 720; y += 40) s += blk(x, y, y < 640 ? '#C9A86A' : '#8B5A2B'); }
      CRACKS.forEach(c => {
        const k = d.dug[c.id] || 0;
        if (k >= 3) s += `<rect x="${c.x}" y="520" width="40" height="40" fill="#5A3A1A"/>`;
        else s += `<path d="M${c.x + 8} ${528} l10 10 -6 8 12 10 M${c.x + 30} 526 l-6 12 8 6" stroke="#8B6A3A" stroke-width="3" fill="none"/>${k ? `<path d="M${c.x + 4} 552 l14 -8 10 8" stroke="#5A3A1A" stroke-width="${k * 2}" fill="none"/>` : ''}`;
      });
      // house
      for (let x = 480; x < 800; x += 40) for (let y = 360; y < 520; y += 40) s += blk(x, y, '#C9965A');
      for (let i = 0; i < 4; i++) for (let x = 440 + i * 40; x < 840 - i * 40; x += 40) s += blk(x, 320 - i * 40, '#B5523B');
      s += `<rect x="620" y="440" width="40" height="80" fill="#6B4423"/><rect x="650" y="476" width="6" height="6" fill="#FFD23F"/>
        <rect x="520" y="380" width="40" height="40" fill="${n ? '#FFD27A' : '#BFE6FF'}"/><rect x="720" y="380" width="40" height="40" fill="${n ? '#FFD27A' : '#BFE6FF'}"/>
        <rect x="584" y="398" width="112" height="34" fill="#D9B26F" stroke="#6B4423" stroke-width="4"/>
        <text x="640" y="422" text-anchor="middle" font-family="Silkscreen,monospace" font-size="15" fill="#4A2A10">${ctx.state.solved ? 'MAGGGSS' : '_ _ _ _ _ _ _'}</text>`;
      // chest + crafting table
      s += `<rect x="400" y="480" width="40" height="40" fill="#8B5A2B" stroke="#4A3018" stroke-width="3"/><rect x="400" y="494" width="40" height="4" fill="#4A3018"/><rect x="416" y="490" width="8" height="12" fill="#FFD23F"/>
        <rect x="860" y="480" width="40" height="40" fill="#A0703A" stroke="#4A3018" stroke-width="3"/><path d="M860 493h40M860 506h40M873 480v40M886 480v40" stroke="#4A3018" stroke-width="2"/>`;
      // dead bush decor
      s += `<path d="M1180 520 l-10 -24 M1180 520 l8 -30 M1180 520 l18 -18" stroke="#8B5A2B" stroke-width="4"/>`;
      NOTES.forEach(o => { s += `<rect x="${o.x}" y="${o.y}" width="24" height="24" fill="${d.notes[o.id] ? '#E8E0C8' : '#FFFFFF'}" stroke="#8B5A2B" stroke-width="2"/><path d="M${o.x + 5} ${o.y + 8}h14M${o.x + 5} ${o.y + 14}h10" stroke="#8B5A2B" stroke-width="2"/>`; });
      // little blocky bird
      if (!n) s += `<g class="bob"><rect x="960" y="250" width="20" height="12" fill="#fff"/><rect x="980" y="246" width="8" height="8" fill="#fff"/><rect x="988" y="250" width="6" height="4" fill="#FFB020"/></g>`;
      return s + '</svg>';
    },
    hotspots(ctx) {
      const d = D(ctx), out = [];
      out.push({ id: 'sky', label: d.night ? 'The moon' : 'The sun', x: 1110, y: 50, w: 84, h: 84, open: c => { D(c).night = !D(c).night; c.save(); c.rerender(); } });
      if (d.night) ORES.forEach(o => { if (!d.ores[o.id]) out.push({ id: o.id, label: 'Glowing block ' + o.l, x: o.x, y: o.y, w: 40, h: 40, open: c => mine(c, o) }); });
      CRACKS.forEach(cr => { if ((d.dug[cr.id] || 0) < 3) out.push({ id: cr.id, label: 'Cracked sand', x: cr.x, y: 520, w: 40, h: 40, open: c => dig(c, cr) }); });
      NOTES.forEach(o => out.push({ id: o.id, label: 'Paper note', x: o.x - 8, y: o.y - 8, w: 40, h: 40, open: c => readNote(c, o), done: c => !!D(c).notes[o.id] }));
      out.push({ id: 'chest', label: 'Chest', x: 396, y: 476, w: 48, h: 48, open: openChest, done: c => c.has('chest') });
      out.push({ id: 'craft', label: 'Crafting table: make the sign', x: 856, y: 476, w: 48, h: 48, lock: true });
      out.push({ id: 'sign', label: 'The empty name sign', x: 580, y: 394, w: 120, h: 42, lock: true });
      return out;
    },
    lock: { title: 'Crafting table', custom: craftSign },
    hints: [
      'Not everything shows in daylight. The sun is not just decoration.',
      'Cracked sand can be dug: tap it a few times. The chest code is the number of advice notes hidden in this world.',
      'The sign needs 1 · 1 · 3 · 2 blocks: M, A, G G G, S S. Ignore E, I and the extra A. It reads MAGGGSS.'
    ],
    zoom: { x: 640, y: 415 },
    story: {
      title: 'Friends first. Your adviser.',
      text: 'Before anything else, I was the friend you came to for advice. Block by block, we built something neither of us planned.',
      next: 'Next world opens on <b>20 Dec</b>: a rainy street. One shop remembers us.'
    }
  });

  function addLetters(ctx, ls) { const d = D(ctx); ls.forEach(l => l && d.inv.push(l)); ctx.save(); }
  function mine(ctx, o) {
    const d = D(ctx); d.ores[o.id] = true; addLetters(ctx, [o.l]); ctx.toast('You mined a glowing block: ' + o.l);
    if (ORES.every(x => d.ores[x.id])) ctx.award('night', 'G S E'); ctx.rerender();
  }
  function dig(ctx, cr) {
    const d = D(ctx); d.dug[cr.id] = (d.dug[cr.id] || 0) + 1;
    if (d.dug[cr.id] === 3) { if (cr.l) { addLetters(ctx, [cr.l]); ctx.toast('Under the sand: ' + cr.l); } else ctx.toast('Just sand down here.'); }
    ctx.save();
    if (CRACKS.every(x => (d.dug[x.id] || 0) >= 3)) ctx.award('dig', 'A G I');
    ctx.rerender();
  }
  function readNote(ctx, o) {
    const d = D(ctx); d.notes[o.id] = true; ctx.save();
    const n = NOTES.filter(x => d.notes[x.id]).length;
    ctx.modal(`<h3>Advice note</h3><p style="font-family:Caveat,cursive;font-size:30px;line-height:1.2">"${o.t}"</p><p>Notes found: ${n} of ?</p>`);
    if (n === 3) ctx.award('notes', 'chest code 3');
  }
  function openChest(ctx) {
    if (ctx.has('chest')) { ctx.toast('The chest is empty now.'); return; }
    let v = 0;
    ctx.modal(`<h3>Chest</h3><p>A dial lock with one number. Scratched on the lid: <i>"as many times as I gave you advice"</i>.</p>
      <div class="row"><button type="button" class="opt" data-k="dial-down" aria-label="Lower">−</button><span id="dv" style="font-size:40px;min-width:50px;text-align:center">0</span><button type="button" class="opt" data-k="dial-up" aria-label="Higher">+</button></div>
      <button type="button" class="go" data-k="chest-go">Open</button><div class="msg"></div>`, el => {
      const show = () => el.querySelector('#dv').textContent = v;
      el.querySelector('[data-k=dial-up]').onclick = () => { v = (v + 1) % 10; show(); };
      el.querySelector('[data-k=dial-down]').onclick = () => { v = (v + 9) % 10; show(); };
      el.querySelector('.go').onclick = () => {
        if (v === 3) { addLetters(ctx, ['M', 'G', 'S', 'A']); el.querySelector('.msg').textContent = 'Click! Inside: M, G, S, A'; ctx.award('chest', 'M G S A'); }
        else { el.querySelector('.msg').textContent = 'Locked. How many notes are hidden around here?'; ctx.shake(el.querySelector('.row')); }
      };
    });
  }
  function craftSign(el, ctx) {
    const d = D(ctx), used = new Set(), slots = [];
    el.innerHTML = `<p>Recipe for a name sign: <b>7 blocks · 1 · 1 · 3 · 2</b><br>Tap your letters to place them. Tap a slot to take it back.</p>
      <div class="row" id="slots" style="gap:6px"></div>
      <p style="margin:14px 0 6px">Your letters:</p><div class="row" id="inv" style="gap:6px"></div>
      <button type="button" class="go" data-k="sign-go">Hang the sign</button><div class="msg"></div>`;
    const draw = () => {
      el.querySelector('#slots').innerHTML = Array.from({ length: 7 }, (_, i) => `<button type="button" class="opt" data-k="slot-${i}" style="width:48px;min-width:48px;font-size:20px">${slots[i] != null ? d.inv[slots[i]] : '·'}</button>`).join('');
      el.querySelector('#inv').innerHTML = d.inv.length ? d.inv.map((l, i) => `<button type="button" class="opt" data-k="inv-${l}" data-i="${i}" ${used.has(i) ? 'disabled' : ''} style="width:48px;min-width:48px;font-size:20px">${l}</button>`).join('') : '<span>None yet. Explore the world.</span>';
      el.querySelectorAll('#inv .opt').forEach(b => b.onclick = () => { const i = +b.dataset.i; const free = [...Array(7).keys()].find(k => slots[k] == null); if (free == null) return; slots[free] = i; used.add(i); draw(); });
      el.querySelectorAll('#slots .opt').forEach((b, k) => b.onclick = () => { if (slots[k] != null) { used.delete(slots[k]); slots[k] = null; draw(); } });
    };
    draw();
    el.querySelector('.go').onclick = () => {
      const word = Array.from({ length: 7 }, (_, i) => slots[i] != null ? d.inv[slots[i]] : '').join('');
      if (word === 'MAGGGSS') ctx.solve();
      else { el.querySelector('.msg').textContent = word.length < 7 ? 'The sign needs all 7 blocks.' : 'That isn\'t how I spell you.'; ctx.shake(el.querySelector('#slots')); }
    };
  }
})();
