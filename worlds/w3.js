/* World 3 — The Watercolor Street · love begins · answer CHAR */
(function () {
  const PAINT = { red: [232, 96, 76], yellow: [245, 201, 76], blue: [91, 143, 216], white: [255, 255, 255] };
  const mix = (a, b) => '#' + PAINT[a].map((v, i) => Math.round((v + PAINT[b][i]) / 2).toString(16).padStart(2, '0')).join('');
  const SHOPS = [
    { id: 's1', x: 70, l: 'H', pair: ['red', 'blue'], name: 'mauve' },
    { id: 's2', x: 340, l: 'R', pair: ['blue', 'white'], name: 'sky', hidden: true, mirror: true },
    { id: 's3', x: 610, l: 'C', pair: ['red', 'yellow'], name: 'orange' },
    { id: 's4', x: 880, l: 'A', pair: ['red', 'white'], name: 'pink' }
  ];
  SHOPS.forEach(s => s.col = mix(s.pair[0], s.pair[1]));
  const MOONS = [ // display order is shuffled on purpose
    { phase: 2, frame: mix('red', 'white') }, { phase: 0, frame: mix('red', 'yellow') },
    { phase: 3, frame: mix('blue', 'white') }, { phase: 1, frame: mix('red', 'blue') }
  ];
  const D = ctx => { const d = ctx.data; d.rain = d.rain || 0; d.painted = d.painted || {}; return d; };
  const stopped = d => d.rain >= 3;

  function moonSvg(p, frame) {
    const shape = p === 0 ? `<circle cx="40" cy="40" r="20" fill="#3A3550" stroke="#C9B6E4" stroke-width="1.5"/>`
      : p === 1 ? `<circle cx="40" cy="40" r="20" fill="#FFF6D6"/><circle cx="50" cy="36" r="19" fill="#3A3550"/>`
      : p === 2 ? `<circle cx="40" cy="40" r="20" fill="#3A3550"/><path d="M40 20 a20 20 0 0 1 0 40z" fill="#FFF6D6"/>`
      : `<circle cx="40" cy="40" r="20" fill="#FFF6D6"/>`;
    return `<svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><rect x="3" y="3" width="74" height="74" fill="#3A3550" stroke="${frame}" stroke-width="7"/>${shape}</svg>`;
  }

  Engine.add({
    id: 'w3', name: 'The Watercolor Street', emotion: 'Starting the love',
    date: '2026-12-20', song: 'BUkyx8cmeC0', tile: '#F6B8CF',
    theme: { bg: '#FBF6EE', fg: '#4A3550', panel: '#FFFDF8', line: '#D9CDE6', accent: '#B4558A', onaccent: '#FFFFFF', font: "'Caveat','Comic Sans MS',cursive", radius: '22px' },
    intro: 'It\'s raining on our street. The rain has washed every shop sign blank. One of these shops is ours.',
    pieces: [{ id: 'rain', label: 'rain' }, { id: 'signs', label: 'signs' }, { id: 'puddle', label: 'puddle' }, { id: 'gallery', label: 'paintings' }],
    scene(ctx) {
      const d = D(ctx), dry = stopped(d);
      let s = `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs><filter id="wc" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation="0.8"/></filter>
        <filter id="soft"><feGaussianBlur stdDeviation="14"/></filter></defs>
        <rect width="1280" height="720" fill="#FBF6EE"/>
        <ellipse cx="200" cy="90" rx="260" ry="110" fill="${dry ? '#F7E3B0' : '#BFD7F2'}" opacity=".7" filter="url(#soft)"/>
        <ellipse cx="1060" cy="120" rx="300" ry="120" fill="#C9B6E4" opacity=".6" filter="url(#soft)"/>
        <path d="M60 180 C 300 140, 520 220, 800 170 S 1180 150, 1240 190" fill="none" stroke="#F6B8CF" stroke-width="10" stroke-linecap="round" class="draw" opacity=".6" filter="url(#wc)"/>
        <g class="${dry ? '' : 'bob'}"><ellipse cx="640" cy="70" rx="150" ry="46" fill="${dry ? '#FFFFFF' : '#9FA8C2'}" filter="url(#wc)"/><ellipse cx="560" cy="88" rx="80" ry="34" fill="${dry ? '#FFFFFF' : '#8C95B0'}" filter="url(#wc)"/><ellipse cx="730" cy="90" rx="90" ry="34" fill="${dry ? '#FFFFFF' : '#8C95B0'}" filter="url(#wc)"/></g>
        ${dry ? `<circle cx="1100" cy="80" r="40" fill="#F7C96A" opacity=".85" filter="url(#wc)"/>` : ''}
        <rect x="0" y="540" width="1280" height="180" fill="#E8DFF0" filter="url(#wc)"/>
        <path d="M0 560 H1280" stroke="#C9B6E4" stroke-width="4" opacity=".6"/>`;
      SHOPS.forEach(sh => {
        const p = d.painted[sh.id];
        s += `<g filter="url(#wc)">
          <rect x="${sh.x}" y="250" width="220" height="290" fill="#F6E7EE"/>
          <path d="M${sh.x - 10} 250 H${sh.x + 230} L${sh.x + 214} 290 H${sh.x + 6} Z" fill="${sh.col}" opacity=".9"/>
          <rect x="${sh.x + 30}" y="440" width="70" height="100" fill="#D8CBE6"/>
          <rect x="${sh.x + 120}" y="420" width="76" height="70" fill="#FFFFFF" opacity=".75"/></g>
          <rect x="${sh.x + 40}" y="310" width="140" height="70" rx="10" fill="${p ? sh.col : '#EFE8E0'}" stroke="${p ? '#4A3550' : '#E2D8CC'}" stroke-width="3"/>`;
        if (p) s += `<text x="${sh.x + 110}" y="362" text-anchor="middle" font-family="Georgia,serif" font-size="46" font-weight="700" fill="#4A3550" ${sh.mirror ? `transform="translate(${2 * (sh.x + 110)} 0) scale(-1 1)"` : ''}>${sh.l}</text>`;
        else s += `<path d="M${sh.x + 58} 334 h60 M${sh.x + 70} 352 h70" stroke="#D9CDBE" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
      });
      // puddle in front of shop 2
      s += `<ellipse cx="450" cy="630" rx="120" ry="26" fill="#BFD7F2" opacity=".8" filter="url(#wc)"/>`;
      if (d.painted.s2) s += `<text x="450" y="640" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="700" fill="#4A3550" opacity=".45">R</text>`;
      // gallery easel and street sign
      s += `<g filter="url(#wc)"><path d="M1150 600 L1190 380 L1230 600 M1190 380 V620" stroke="#8B6A55" stroke-width="7" fill="none"/>
          <rect x="1128" y="410" width="124" height="120" fill="#FFFDF8" stroke="#C9B6E4" stroke-width="3"/></g>
        ${MOONS.map((m, i) => `<g transform="translate(${1136 + (i % 2) * 58} ${418 + Math.floor(i / 2) * 56}) scale(.62)">${moonSvg(m.phase, m.frame)}</g>`).join('')}
        <rect x="26" y="560" width="10" height="150" fill="#8B6A55"/><rect x="8" y="560" width="120" height="44" rx="6" fill="#FFFDF8" stroke="#8B6A55" stroke-width="3"/>
        <text x="68" y="590" text-anchor="middle" font-family="Caveat,cursive" font-size="24" fill="#4A3550">${ctx.state.solved ? 'CHAR →' : '? ? ? ?'}</text>`;
      if (!dry) {
        s += `<rect x="330" y="230" width="240" height="320" fill="#A9B4CC" opacity=".82" filter="url(#wc)"/>`;
        s += `<g class="rain">${Array.from({ length: 70 }, (_, i) => `<line x1="${(i * 97) % 1280}" y1="${(i * 53) % 640}" x2="${(i * 97) % 1280 - 8}" y2="${(i * 53) % 640 + 28}" stroke="#7FA2D6" stroke-width="2" opacity=".55"/>`).join('')}</g>`;
      }
      return s + '</svg>';
    },
    hotspots(ctx) {
      const d = D(ctx), dry = stopped(d), out = [];
      out.push({ id: 'cloud', label: 'Rain cloud', x: 480, y: 20, w: 320, h: 120, open: c => tapCloud(c), done: c => stopped(D(c)) });
      SHOPS.forEach(sh => { if (!sh.hidden || dry) out.push({ id: sh.id, label: 'Shop sign', x: sh.x + 30, y: 300, w: 160, h: 90, open: c => paint(c, sh), done: c => !!D(c).painted[sh.id] }); });
      if (d.painted.s2) out.push({ id: 'puddle', label: 'Puddle', x: 330, y: 596, w: 240, h: 70, open: c => { c.toast('In the puddle the backwards letter is the right way round: R'); c.award('puddle', 'Я = R'); }, done: c => c.has('puddle') });
      out.push({ id: 'easel', label: 'Four small paintings', x: 1124, y: 400, w: 136, h: 140, open: openGallery, done: c => c.has('gallery') });
      out.push({ id: 'street', label: 'Street sign: name our place', x: 4, y: 552, w: 130, h: 60, lock: true });
      return out;
    },
    lock: {
      title: 'Street sign', prompt: 'Which shop was ours? Four letters.',
      fields: [{ label: 'shop name', len: 4 }], button: 'Point the sign',
      check: v => v[0].toUpperCase().replace(/[^A-Z]/g, '') === 'CHAR',
      wrong: 'The arrow spins and points nowhere. Check the order of the paintings.'
    },
    hints: [
      'The rain hides one shop. The cloud won\'t stop on its own. Ask it more than once.',
      'Each sign wants the colour of its own awning: mix two paints. One letter is written backwards, so look at its puddle.',
      'Order the paintings by the moon: new, crescent, half, full. Their frames are orange, mauve, pink, sky. Those signs spell C-H-A-R.'
    ],
    zoom: { x: 768, y: 455 },
    story: {
      title: 'Somewhere at CHAR, it became love',
      text: 'All those evenings at CHAR, all those drinks and long talks. Somewhere in there, my friend became the one I couldn\'t stop thinking about.',
      next: 'Next world opens on <b>26 Dec</b>: a toy room where we play house.'
    }
  });

  function tapCloud(ctx) {
    const d = D(ctx);
    if (stopped(d)) { ctx.toast('The sky is clear now.'); return; }
    d.rain++; ctx.save();
    if (stopped(d)) { ctx.toast('The rain stops. A hidden shop appears.'); ctx.award('rain', 'stopped'); }
    else ctx.toast(d.rain === 1 ? 'The cloud grumbles…' : 'It\'s thinking about it…');
    ctx.rerender();
  }
  function paint(ctx, sh) {
    const d = D(ctx);
    if (d.painted[sh.id]) { ctx.toast('Already painted.'); return; }
    const pick = [];
    ctx.modal(`<h3>Repaint the sign</h3><p>The sign must match its awning. Pick two paints to mix.</p>
      <div class="row" style="margin-bottom:12px"><span>Awning:</span><span style="width:70px;height:40px;border-radius:12px;background:${sh.col};display:inline-block;border:2px solid #4A3550"></span>
      <span>Your mix:</span><span id="mx" style="width:70px;height:40px;border-radius:12px;background:#EFE8E0;display:inline-block;border:2px solid #4A3550"></span></div>
      <div class="row">${Object.keys(PAINT).map(k => `<button type="button" class="opt" data-k="p-${k}" style="background:rgb(${PAINT[k]});color:#2A1A2A;min-width:84px">${k}</button>`).join('')}</div>
      <button type="button" class="go" data-k="paint-go">Paint</button><div class="msg"></div>`, el => {
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const k = b.dataset.k.slice(2);
        const at = pick.indexOf(k); if (at >= 0) pick.splice(at, 1); else { if (pick.length === 2) pick.shift(); pick.push(k); }
        el.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', pick.includes(x.dataset.k.slice(2))));
        el.querySelector('#mx').style.background = pick.length === 2 ? mix(pick[0], pick[1]) : pick.length ? `rgb(${PAINT[pick[0]]})` : '#EFE8E0';
      });
      el.querySelector('.go').onclick = () => {
        if (pick.length === 2 && sh.pair.every(p => pick.includes(p))) {
          d.painted[sh.id] = true; ctx.save(); ctx.closeModal();
          ctx.toast(sh.mirror ? 'A letter appears… but it looks backwards.' : 'A letter appears: ' + sh.l);
          if (SHOPS.every(x => d.painted[x.id])) ctx.award('signs', 'H Я C A');
        } else { el.querySelector('.msg').textContent = pick.length < 2 ? 'Pick two paints.' : 'The colours don\'t match the awning.'; ctx.shake(el.querySelector('.row')); }
      };
    });
  }
  function openGallery(ctx) {
    const seq = [];
    ctx.modal(`<h3>Four little paintings</h3><p>Each painting shows the moon. Tap them in the order the moon grows, from new to full.</p>
      <div class="row">${MOONS.map((m, i) => `<button type="button" class="opt" data-k="moon-${m.phase}" data-i="${i}" style="padding:6px;background:transparent">${moonSvg(m.phase, m.frame)}</button>`).join('')}</div>
      <div class="msg"></div>`, el => {
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const p = MOONS[+b.dataset.i].phase;
        if (p === seq.length) { seq.push(p); b.classList.add('sel'); b.disabled = true;
          if (seq.length === 4) { el.querySelector('.msg').textContent = 'New, crescent, half, full. Look at the frame colours in that order.'; ctx.award('gallery', 'orange · mauve · pink · sky'); } }
        else { seq.length = 0; el.querySelectorAll('.opt').forEach(x => { x.classList.remove('sel'); x.disabled = false; }); el.querySelector('.msg').textContent = 'The moon doesn\'t grow that way. Start again.'; ctx.shake(el.querySelector('.row')); }
      });
    });
  }
})();
