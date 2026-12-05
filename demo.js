/* Solution walkthrough for Vijay only. Runs with ?demo=1&reset=1 */
window.Demo = (function () {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let cursor, cap;
  const SPEED = 1;

  function setup() {
    cursor = document.createElement('div'); cursor.id = 'demo-cursor';
    cursor.innerHTML = '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#FFE3A3" stroke="#1a1a1a" stroke-width="1.5" stroke-linejoin="round"/></svg>';
    cursor.style.transform = `translate(${innerWidth / 2}px,${innerHeight / 2}px)`;
    cap = document.createElement('div'); cap.id = 'demo-cap'; cap.style.display = 'none';
    document.body.append(cursor, cap);
  }
  async function say(t, ms, kicker) { cap.style.display = 'block'; cap.innerHTML = (kicker ? `<small>${kicker}</small>` : '') + t; await sleep((ms || 2800) * SPEED); }
  function hideCap() { cap.style.display = 'none'; }
  async function waitFor(sel, timeout) {
    const end = Date.now() + (timeout || 15000);
    while (Date.now() < end) {
      const el = [...document.querySelectorAll(sel)].find(e => e.offsetParent !== null || e.getClientRects().length);
      if (el) return el; await sleep(80);
    }
    throw new Error('Demo could not find ' + sel);
  }
  async function point(sel) {
    const el = await waitFor(sel); const r = el.getBoundingClientRect();
    cursor.style.transform = `translate(${r.left + r.width / 2 - 6}px,${r.top + r.height / 2 - 4}px)`;
    await sleep(950 * SPEED); return el;
  }
  async function click(sel, after) {
    const el = await point(sel); cursor.classList.add('click'); await sleep(140); el.click(); cursor.classList.remove('click');
    await sleep((after == null ? 650 : after) * SPEED);
  }
  async function type(sel, text) {
    const el = await point(sel); el.focus(); el.value = '';
    for (const ch of text) { el.value += ch; el.dispatchEvent(new Event('input', { bubbles: true })); await sleep(140); }
    await sleep(400);
  }
  const close = () => click('.mclose', 500);
  async function card(title, text, ms) {
    hideCap();
    const c = document.createElement('div'); c.id = 'demo-card'; c.innerHTML = `<h1>${title}</h1><p>${text}</p>`;
    document.body.appendChild(c); await sleep(ms || 4500); c.remove();
  }
  async function finishWorld(label) {
    await say('The camera dives into the answer. This is the zoom into the next world.', 3800, label);
    await waitFor('[data-k=story-back]', 9000);
    await say('Then she sees this story card for the world.', 5000, label);
    await click('[data-k=story-back]', 900);
  }

  async function w1() {
    const K = 'World 1 · Programmer · answer 1704';
    await click('[data-world=w1]', 1200);
    await say('Goal: restore the missing date. The terminal says 4 fragments are hidden, and they only make sense in the order they were made.', 5200, K);
    await point('[data-hs=term]'); await sleep(600);
    await say('First clue is in the scene itself: the tower\'s status lights read off, off, off, on.', 4200, K);
    await point('[data-hs=tower]'); await sleep(600);
    await say('led.log asks her to set 4 switches to match those lights: only the last one on.', 3800, K);
    await click('[data-hs=led]'); await click('[data-k=sw-3]'); await click('[data-k=led-go]', 1600); await close();
    await say('color.css keeps glitching. Only the 2nd character never changes: 7.', 3600, K);
    await click('[data-hs=color]'); await sleep(1600); await click('[data-k=c1]', 1500); await close();
    await say('loop.js: 12 → 9 → 6 → 3 → 0, then the loop stops and prints 0.', 3800, K);
    await click('[data-hs=loop]'); await click('[data-k=out0]', 1500); await close();
    await say('days.json: code counts from 0, so days[3] is the 4th value: 4. (Tapping 6 is the trap.)', 4200, K);
    await click('[data-hs=days]'); await click('[data-k=day3]', 1500); await close();
    await say('notes.txt and the trash are decoys. Now sort by the times under the files: 21:04 → 1, 21:07 → 7, 21:09 → 0, 21:13 → 4.', 5600, K);
    await click('[data-hs=term]'); await type('[data-k=lock-0]', '1704'); await click('[data-k=lock-go]', 300);
    await finishWorld(K);
  }
  async function w2() {
    const K = 'World 2 · Block Builder · answer MAGGGSS';
    await click('[data-world=w2]', 1200);
    await say('Goal: the house\'s name sign is empty. The letters are hidden all over this world, with decoys.', 4600, K);
    await say('Three white paper notes are advice from you. Counting them gives the chest code.', 4200, K);
    await click('[data-hs=n1]', 1300); await close(); await click('[data-hs=n2]', 1300); await close(); await click('[data-hs=n3]', 1500); await close();
    await say('The chest says "as many times as I gave you advice": 3 notes, so the code is 3. Inside: M, G, S, A.', 4400, K);
    await click('[data-hs=chest]'); for (let i = 0; i < 3; i++) await click('[data-k=dial-up]', 300); await click('[data-k=chest-go]', 1600); await close();
    await say('Tapping the sun turns it to night. Glowing blocks appear in the grey cliff: G, S and the decoy E.', 4400, K);
    await click('[data-hs=sky]', 1200); await click('[data-hs=o1]'); await click('[data-hs=o2]'); await click('[data-hs=o3]', 900); await click('[data-hs=sky]', 900);
    await say('Cracked sand can be dug: 3 taps each. Under them: A, G, I (decoy) and nothing.', 4200, K);
    for (const c of ['c1', 'c2', 'c3', 'c4']) for (let i = 0; i < 3; i++) await click(`[data-hs=${c}]`, 250);
    await say('At the crafting table the recipe says 7 blocks: 1 · 1 · 3 · 2. That is M, A, GGG, SS. Leave out E, I and the extra A.', 5400, K);
    await click('[data-hs=craft]');
    for (const l of 'MAGGGSS') await click(`#inv [data-k="inv-${l}"]:not([disabled])`, 250);
    await sleep(800); await click('[data-k=sign-go]', 300);
    await finishWorld(K);
  }
  async function w3() {
    const K = 'World 3 · Watercolor Street · answer CHAR';
    await click('[data-world=w3]', 1200);
    await say('Goal: name your shop. Rain has washed all the signs blank, and one shop is hidden behind the rain.', 4600, K);
    await say('Tap the rain cloud 3 times and the rain stops, showing the hidden shop.', 3600, K);
    for (let i = 0; i < 3; i++) await click('[data-hs=cloud]', 700);
    await say('Each sign must be repainted in its awning colour by mixing two paints.', 3600, K);
    const P = { s1: ['red', 'blue'], s2: ['blue', 'white'], s3: ['red', 'yellow'], s4: ['red', 'white'] };
    for (const s of ['s1', 's2', 's3', 's4']) { await click(`[data-hs=${s}]`); await click(`[data-k=p-${P[s][0]}]`, 300); await click(`[data-k=p-${P[s][1]}]`, 600); await click('[data-k=paint-go]', 1200); }
    await say('The sky-blue shop\'s letter is backwards. Its puddle shows it the right way round: R.', 4000, K);
    await click('[data-hs=puddle]', 1500);
    await say('The easel holds 4 moon paintings. Ordered new → crescent → half → full, their frames go orange, mauve, pink, sky.', 5200, K);
    await click('[data-hs=easel]'); for (let p = 0; p < 4; p++) await click(`[data-k=moon-${p}]`, 400); await sleep(1500); await close();
    await say('Matching frame colours to signs: orange C, mauve H, pink A, sky R → CHAR. Type it on the street sign.', 5000, K);
    await click('[data-hs=street]'); await type('[data-k=lock-0]', 'CHAR'); await click('[data-k=lock-go]', 300);
    await finishWorld(K);
  }
  async function w4() {
    const K = 'World 4 · Toy Room · answer KITCHEN WITH WEED';
    await click('[data-world=w4]', 1200);
    await say('Goal: the toy oven wants three words. The fridge, music box, train and doll house each give part of it.', 4800, K);
    await say('Fridge: pull the magnets off smallest first. The cards say: 7 letters (K…), 4 letters (W…), 4 letters (W…).', 5000, K);
    await click('[data-hs=fridge]'); for (const m of [1, 2, 3]) await click(`[data-k=mag-${m}]`, 400); await sleep(2200); await close();
    await say('Music box: wind it, watch the 5 colours, then play them back: red, blue, yellow, blue, red.', 4600, K);
    await click('[data-hs=musicbox]'); await click('[data-k=wind]', 4200);
    for (const k of ['r', 'b', 'y', 'b', 'r']) await click(`[data-k=key-${k}]`, 350);
    await sleep(1800); await close();
    await say('Train: catch only the gold blocks as they pass. They carry W, I, T, H.', 4000, K);
    await click('[data-hs=trainhs]');
    // wagons move every second, so grab them the moment one is visible
    while (Engine.ctx.data.caught.length < 4) {
      const el = await waitFor('[data-k=wagon][data-gold="1"]');
      const r = el.getBoundingClientRect();
      cursor.style.transform = `translate(${r.left + r.width / 2 - 6}px,${r.top + r.height / 2 - 4}px)`;
      el.click(); await sleep(700);
    }
    await sleep(1500); await close();
    await say('Doll house: each figure says where it belongs. Dad → kitchen, Kid → living room ("always with somebody"), Mom → garden.', 5400, K);
    await click('[data-hs=dollhouse]');
    for (const [f, r] of [['dad', 'kitchen'], ['kid', 'living'], ['mom', 'garden']]) { await click(`[data-k=fig-${f}]`, 500); await click(`[data-k=room-${r}]`, 400); }
    await click('[data-k=house-go]', 2600); await close();
    await say('Unscramble: HNETICK → KITCHEN, TIWH → WITH, DEEW → WEED.', 4400, K);
    await click('[data-hs=oven]');
    await type('[data-k=lock-0]', 'KITCHEN'); await type('[data-k=lock-1]', 'WITH'); await type('[data-k=lock-2]', 'WEED');
    await click('[data-k=lock-go]', 300);
    await finishWorld(K);
  }
  async function w5() {
    const K = 'World 5 · Green Artboard · answer 3112 → 1·12·2027';
    await click('[data-world=w5]', 1200);
    await say('Goal: the design has one empty gap. Four outlines inside it: circle, square, triangle, star. Each shape needs its number.', 5200, K);
    await say('Layers panel: show the hidden "digit-circle" and "digit-square" layers. Circle gets 3, square gets 1. "old-draft 2512" is a decoy.', 5600, K);
    await click('[data-hs=layerspanel]');
    await click('[data-k=layer-old-draft]', 700); await click('[data-k=layer-digit-circle]', 600); await click('[data-k=layer-digit-square]', 1200); await close();
    await say('The dotted box at bottom-left is an invisible triangle. Raise its opacity to 100% to see its 1.', 4600, K);
    await click('[data-hs=ghost]');
    const r = await point('[data-k=opacity]');
    for (let v = 0; v <= 100; v += 10) { r.value = v; r.dispatchEvent(new Event('input', { bubbles: true })); await sleep(130); }
    await sleep(1500); await close();
    await say('Swatches: only one is the exact green of the gap\'s dashed line. That gives the star its 2.', 4400, K);
    await click('[data-hs=swatches]'); await click('[data-k=sw-3]', 1600); await close();
    await say('Now fill the gap in the outline order: circle, square, triangle, star → 3 1 1 2.', 4400, K);
    await click('[data-hs=gap]');
    for (const s of ['circle', 'square', 'triangle', 'star']) await click(`[data-k=align-${s}]`, 400);
    await sleep(1500);
    await say('Read as a date that\'s 31 / 12, her birthday. Export with day 31, month 12.', 4400, K);
    await click('[data-hs=export]'); await type('[data-k=lock-0]', '31'); await type('[data-k=lock-1]', '12'); await click('[data-k=lock-go]', 300);
    await say('The final zoom into the gap…', 3400, K);
    await waitFor('[data-k=story-back]', 9000); hideCap();
    await sleep(9000);
  }

  return {
    async run() {
      setup();
      await sleep(800);
      await card('Magggss · the full solution', 'For Vijay only. How every world is found, played and solved, from World 1 to the birthday finale.', 5200);
      await say('This is the map she sees. One world opens each week: 8, 14, 20, 26 and 31 December. In this walkthrough all five are open.', 5600, 'The map');
      try { await w1(); await w2(); await w3(); await w4(); await w5(); }
      catch (e) { await say('Demo stopped: ' + e.message, 8000); window.__demoError = e.message; }
      await card('That\'s the whole journey', 'Five worlds, four pieces each, one answer per world: 1704 · MAGGGSS · CHAR · KITCHEN WITH WEED · 3112.', 6000);
      window.__demoDone = true;
    }
  };
})();
