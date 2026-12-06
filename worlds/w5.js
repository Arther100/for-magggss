/* World 5 — The Designer's Artboard · the little gap · answer 3112 → 1·12·2027 */
(function () {
  const LAYERS = ['background', 'grid', 'gap', 'circle', 'square', 'triangle', 'star', 'note', 'digit-circle', 'digit-square', 'old-draft', 'guides'];
  const HIDDEN0 = ['note', 'digit-circle', 'digit-square', 'old-draft', 'guides'];
  const GAPCOL = '#22A06B';
  const SWATCHES = ['#1F8A5B', '#2BB673', '#178F5C', '#22A06B', '#26A269', '#1E9E60'];
  const D = ctx => {
    const d = ctx.data;
    if (!d.layers) { d.layers = {}; LAYERS.forEach(l => d.layers[l] = !HIDDEN0.includes(l)); }
    if (d.op == null) d.op = 0;
    return d;
  };
  const star = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; return (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1); }).join(' ');
  const digit = (x, y, t, c, s) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Space Grotesk,Arial" font-weight="700" font-size="${s || 40}" fill="${c || '#0B3D2E'}">${t}</text>`;

  Engine.add({
    id: 'w5', name: 'The Designer\'s Artboard', emotion: 'Some little gap, then home',
    date: '2026-12-29', song: 'fLnMzPk_p_M', tile: '#4ADE80',
    theme: { bg: '#0B3D2E', fg: '#E8FFF0', panel: '#0F4A38', line: '#1F8A5B', accent: '#4ADE80', onaccent: '#0B3D2E', font: "'Space Grotesk',Inter,sans-serif", radius: '14px' },
    intro: 'Two days to your birthday. The last world is green. The design is almost finished. Only one gap is left.',
    pieces: [{ id: 'layers', label: 'layers' }, { id: 'opacity', label: 'opacity' }, { id: 'swatch', label: 'swatch' }, { id: 'align', label: 'gap' }],
    scene(ctx) {
      const d = D(ctx), L = d.layers, aligned = ctx.has('align'), solved = ctx.state.solved;
      let s = `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <rect width="1280" height="720" fill="#0B3D2E"/>
        <rect width="1280" height="50" fill="#0F4A38"/>
        <circle cx="24" cy="25" r="6" fill="#4ADE80"/><circle cx="44" cy="25" r="6" fill="#D9F99D"/><circle cx="64" cy="25" r="6" fill="#1F8A5B"/>
        <text x="560" y="31" text-anchor="middle" font-family="Space Grotesk,Arial" font-size="16" fill="#B6E8C9">magggss-final.design</text>
        <rect x="1130" y="9" width="130" height="32" rx="8" fill="#4ADE80"/><text x="1195" y="31" text-anchor="middle" font-family="Space Grotesk,Arial" font-weight="700" font-size="15" fill="#0B3D2E">Export</text>
        <rect x="0" y="50" width="70" height="670" fill="#0F4A38"/>
        ${[0, 1, 2, 3, 4].map(i => `<rect x="17" y="${74 + i * 56}" width="36" height="36" rx="8" fill="${i === 0 ? '#1F8A5B' : '#14523E'}"/>`).join('')}
        <path d="M27 84 l14 10 -8 2 -3 8z" fill="#E8FFF0"/>
        <rect x="110" y="80" width="790" height="580" rx="4" fill="${L.background ? '#F2FFF6' : '#E6F0EA'}"/>`;
      if (L.grid) s += Array.from({ length: 13 }, (_, i) => `<line x1="${110 + i * 66}" y1="80" x2="${110 + i * 66}" y2="660" stroke="#1F8A5B" stroke-opacity=".1"/>`).join('') + Array.from({ length: 9 }, (_, i) => `<line x1="110" y1="${80 + i * 72}" x2="900" y2="${80 + i * 72}" stroke="#1F8A5B" stroke-opacity=".1"/>`).join('');
      if (L.guides) s += `<line x1="505" y1="80" x2="505" y2="660" stroke="#FF4FA0" stroke-dasharray="6 6"/><line x1="110" y1="360" x2="900" y2="360" stroke="#FF4FA0" stroke-dasharray="6 6"/>`;
      s += `<path d="M150 640 C 300 560, 420 660, 560 600 S 820 560, 880 620" fill="none" stroke="#4ADE80" stroke-width="4" class="draw" opacity=".7"/>`;
      // the gap with its silhouette order
      if (L.gap) {
        s += `<rect x="350" y="290" width="320" height="140" rx="10" fill="${aligned ? '#D9F99D' : 'none'}" stroke="${GAPCOL}" stroke-width="3" stroke-dasharray="10 7"/>`;
        if (aligned) s += `<circle cx="400" cy="360" r="30" fill="#1F8A5B"/>${digit(400, 360, '3', '#F2FFF6')}<rect x="445" y="330" width="60" height="60" rx="4" fill="#4ADE80"/>${digit(475, 360, '1')}<polygon points="560,328 594,390 526,390" fill="#0B3D2E"/>${digit(560, 370, '1', '#F2FFF6', 30)}<polygon points="${star(625, 360, 34)}" fill="#D9F99D" stroke="#0B3D2E" stroke-width="2"/>${digit(625, 362, '2', '#0B3D2E', 26)}`;
        else s += `<circle cx="400" cy="360" r="26" fill="none" stroke="${GAPCOL}" stroke-opacity=".5"/><rect x="449" y="334" width="52" height="52" fill="none" stroke="${GAPCOL}" stroke-opacity=".5"/><polygon points="560,334 588,386 532,386" fill="none" stroke="${GAPCOL}" stroke-opacity=".5"/><polygon points="${star(625, 360, 28)}" fill="none" stroke="${GAPCOL}" stroke-opacity=".5"/>`;
        if (solved) s += `<text x="510" y="470" text-anchor="middle" font-family="Space Grotesk,Arial" font-size="22" fill="#0B3D2E">1 · 12 · 2027</text>`;
      }
      // loose shapes
      if (!aligned) {
        if (L.circle) s += `<g class="bob"><circle cx="230" cy="190" r="44" fill="#1F8A5B"/>${L['digit-circle'] ? digit(230, 190, '3', '#F2FFF6') : ''}</g>`;
        if (L.square) s += `<rect x="740" y="470" width="90" height="90" rx="6" fill="#4ADE80"/>${L['digit-square'] ? digit(785, 515, '1') : ''}`;
        if (L.triangle) s += `<rect x="186" y="456" width="108" height="100" fill="none" stroke="#1F8A5B" stroke-dasharray="3 4"/><g opacity="${d.op / 100}"><polygon points="240,462 290,550 190,550" fill="#0B3D2E"/>${digit(240, 522, '1', '#F2FFF6', 32)}</g>`;
        if (L.star) s += `<g class="bob" style="animation-delay:.8s"><polygon points="${star(780, 180, 50)}" fill="#D9F99D" stroke="#0B3D2E" stroke-width="2"/>${ctx.has('swatch') ? digit(780, 184, '2', '#0B3D2E', 30) : ''}</g>`;
      }
      if (L.note) s += `<text x="520" y="140" text-anchor="middle" font-family="Caveat,cursive" font-size="30" fill="#1F8A5B">keep looking :)</text>`;
      if (L['old-draft']) s += `<text x="520" y="240" text-anchor="middle" font-family="Space Grotesk,Arial" font-size="20" fill="#9AB8A8" text-decoration="line-through">old draft: 2512</text>`;
      // swatches
      s += SWATCHES.map((c, i) => `<rect x="${140 + i * 44}" y="596" width="34" height="34" rx="6" fill="${c}" stroke="#0B3D2E" stroke-opacity=".3"/>`).join('');
      // layers panel
      s += `<rect x="930" y="70" width="330" height="600" rx="12" fill="#0F4A38"/><text x="954" y="104" font-family="Space Grotesk,Arial" font-weight="700" font-size="17" fill="#E8FFF0">Layers</text>`;
      s += LAYERS.map((l, i) => `<rect x="946" y="${122 + i * 44}" width="298" height="36" rx="6" fill="${d.layers[l] ? '#14523E' : '#0B3D2E'}"/>
        <circle cx="968" cy="${140 + i * 44}" r="7" fill="${d.layers[l] ? '#4ADE80' : 'none'}" stroke="#4ADE80" stroke-width="2"/>
        <text x="988" y="${145 + i * 44}" font-family="Space Grotesk,Arial" font-size="14" fill="${d.layers[l] ? '#E8FFF0' : '#7FA894'}">${l}</text>`).join('');
      return s + '</svg>';
    },
    hotspots(ctx) {
      const d = D(ctx), out = [
        { id: 'layerspanel', label: 'Layers panel', x: 930, y: 70, w: 330, h: 600, open: openLayers, done: c => c.has('layers') },
        { id: 'swatches', label: 'Colour swatches', x: 134, y: 590, w: 274, h: 46, open: openSwatch, done: c => c.has('swatch') },
        { id: 'gap', label: 'The empty gap', x: 350, y: 290, w: 320, h: 140, open: openAlign, done: c => c.has('align') },
        { id: 'export', label: 'Export: finish the design', x: 1126, y: 6, w: 138, h: 38, lock: true }
      ];
      if (d.layers.triangle && !ctx.has('align')) out.push({ id: 'ghost', label: 'An invisible shape', x: 182, y: 452, w: 116, h: 108, open: openOpacity, done: c => c.has('opacity') });
      return out;
    },
    lock: {
      title: 'Export', prompt: 'This design can only be exported with a date. Read the gap as a date.',
      fields: [{ label: 'day (DD)', len: 2 }, { label: 'month (MM)', len: 2 }], button: 'Export',
      check: v => +v[0] === 31 && +v[1] === 12,
      wrong: 'Export failed: wrong date. Look at the gap, left to right.'
    },
    hints: [
      'Some layers are hidden. Open the layers panel and look at what is switched off.',
      'One shape is invisible: find its dotted box and raise its opacity. Match a swatch to the gap\'s dashed line exactly.',
      'Fill the gap in the silhouette order: circle 3, square 1, triangle 1, star 2. That is 31 12. Export with day 31, month 12.'
    ],
    zoom: { x: 510, y: 360 },
    story: {
      html: `<div class="k">The last world, solved</div>
        <h2 style="font-size:clamp(36px,6vw,64px)">Happy birthday, Magggss</h2>
        <p>Strangers. Friends. Love. Family. And then a little gap.</p>
        <p style="margin-top:28px;font-size:15px;letter-spacing:.2em;text-transform:uppercase;opacity:.8">The gap closes on</p>
        <div style="font-size:clamp(54px,10vw,110px);font-weight:700;line-height:1;color:#4ADE80;margin:8px 0">1 · 12 · 2027</div>
        <p style="font-size:28px;font-family:Caveat,cursive">we meet again.</p>
        <p style="font-size:22px;font-family:Caveat,cursive;margin-top:18px">— Vijay</p>`
    }
  });

  function openLayers(ctx) {
    const d = D(ctx);
    ctx.modal(`<h3>Layers</h3><p>Tap the eye to show or hide a layer.</p><div id="ll" style="display:flex;flex-direction:column;gap:6px"></div><div class="msg"></div>`, el => {
      const draw = () => {
        el.querySelector('#ll').innerHTML = LAYERS.map(l => `<button type="button" class="opt ${d.layers[l] ? 'sel' : ''}" data-k="layer-${l}" data-l="${l}" style="text-align:left;display:flex;justify-content:space-between"><span>${l}</span><span>${d.layers[l] ? 'visible' : 'hidden'}</span></button>`).join('');
        el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => {
          d.layers[b.dataset.l] = !d.layers[b.dataset.l]; ctx.save(); draw(); ctx.rerender();
          if (d.layers['digit-circle'] && d.layers['digit-square'] && d.layers.circle && d.layers.square) ctx.award('layers', '○ 3 · □ 1');
        });
      };
      draw();
    });
  }
  function openOpacity(ctx) {
    const d = D(ctx);
    ctx.modal(`<h3>Selected: triangle</h3><p>This shape is here, but you can't see it.</p>
      <label class="lbl" for="opr">Opacity: <b id="opv">${d.op}%</b></label>
      <input id="opr" data-k="opacity" type="range" min="0" max="100" step="1" value="${d.op}" style="width:100%;height:44px;accent-color:#4ADE80">
      <div class="msg"></div>`, el => {
      const r = el.querySelector('#opr');
      r.oninput = () => { d.op = +r.value; el.querySelector('#opv').textContent = d.op + '%'; ctx.save();
        const shape = document.querySelector('#scene polygon[points="240,462 290,550 190,550"]'); if (shape) shape.parentNode.setAttribute('opacity', d.op / 100);
        if (d.op === 100) { el.querySelector('.msg').textContent = 'There it is: a triangle with a 1 on it.'; ctx.award('opacity', '△ 1'); } };
    });
  }
  function openSwatch(ctx) {
    ctx.modal(`<h3>Swatches</h3><p>One of these is the exact colour of the gap's dashed line. Pick it.</p>
      <div class="row" style="margin-bottom:10px"><span>Gap line:</span><svg width="140" height="20" aria-hidden="true"><line x1="0" y1="10" x2="140" y2="10" stroke="${GAPCOL}" stroke-width="6" stroke-dasharray="14 8"/></svg></div>
      <div class="row">${SWATCHES.map((c, i) => `<button type="button" class="opt" data-k="sw-${i}" data-c="${c}" aria-label="Swatch ${i + 1}" style="width:64px;height:64px;background:${c}"></button>`).join('')}</div><div class="msg"></div>`, el => {
      el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        if (b.dataset.c === GAPCOL) { el.querySelector('.msg').textContent = GAPCOL + ': a match. The star gets a 2.'; ctx.award('swatch', '☆ 2'); ctx.rerender(); }
        else { el.querySelector('.msg').textContent = b.dataset.c + ' is close… but not exact.'; ctx.shake(b); }
      });
    });
  }
  function openAlign(ctx) {
    if (ctx.has('align')) { ctx.toast('The gap is filled.'); return; }
    if (!['layers', 'opacity', 'swatch'].every(ctx.has)) { ctx.modal('<h3>The gap</h3><p>Four outlines wait in here: circle, square, triangle, star.</p><p>Every shape needs its number before it can go in.</p>'); return; }
    const ORDER = ['circle', 'square', 'triangle', 'star'], SHOW = [['star', '☆', 2], ['triangle', '△', 1], ['circle', '○', 3], ['square', '□', 1]];
    let i = 0;
    ctx.modal(`<h3>Fill the gap</h3><p>Snap the shapes in, in the order their outlines appear in the gap, left to right.</p>
      <div class="row">${SHOW.map(s => `<button type="button" class="opt" data-k="align-${s[0]}" data-s="${s[0]}" style="min-width:90px;font-size:22px">${s[1]} ${s[2]}</button>`).join('')}</div><div class="msg"></div>`, el => {
      el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
        if (b.dataset.s === ORDER[i]) { b.disabled = true; i++; if (i === 4) { ctx.award('align', '○□△☆'); ctx.closeModal(); ctx.toast('The gap is filled. Read it left to right.', 4500); } }
        else { i = 0; el.querySelectorAll('[data-s]').forEach(x => x.disabled = false); el.querySelector('.msg').textContent = 'That one doesn\'t fit there yet.'; ctx.shake(el.querySelector('.row')); }
      });
    });
  }
})();
