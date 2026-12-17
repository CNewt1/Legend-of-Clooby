{
  const { S, E, F, L, P, G: Gp, fluff, star, aura, sparkle } = Art.h;
  const { O } = Art;
  const n = v => +v.toFixed(1);
  const fade = (u, a = .12, b = .75) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const arrow = (sh, hd, fl) => Skills.FX.arrow.replace('#b0773f', sh).replace('#dfe5ec', hd).replace('#ff5a4a', fl);
  const leafD = r => `M0 ${r}C${n(-r * .9)} ${n(r * .3)} ${n(-r * .7)} ${n(-r * .7)} 0 ${-r}C${n(r * .7)} ${n(-r * .7)} ${n(r * .9)} ${n(r * .3)} 0 ${r}Z`;
  const fang = (y, k) => L(`M-22 ${y}C-8 ${y + 12 * k} 8 ${y + 12 * k} 22 ${y}`, 9, O) + L(`M-22 ${y}C-8 ${y + 12 * k} 8 ${y + 12 * k} 22 ${y}`, 5, '#f4f0ff') + [-12, 0, 12].map(x => P(`M${x - 4} ${y + 6 * k}L${x} ${y + 16 * k}L${x + 4} ${y + 6 * k}Z`, '#ffffff', 2.5)).join('');

  const SPR = {
    arrow: F('M-100 -2.5L-30 -1L-30 1L-100 2.5Z', '#ffffff', .55) + F('M-70 -5L-30 -2L-30 2L-70 5Z', '#ffffff', .25) + arrow('#c08a4a', '#ffffff', '#ff5a4a') + sparkle(32, 0, 9),
    venomArrow: F('M-90 -3L-30 -1.5L-30 1.5L-90 3Z', '#8ae04a', .5) + [[-52, 6], [-72, -5], [-40, -7]].map(([x, y]) => F(E(x, y, 3.2), '#8ae04a', .85)).join('') + arrow('#7a6a3a', '#b8f07a', '#4caf4a') + F(E(30, 0, 7), '#d0ff9a', .5),
    bramble: aura(10, 0, 38, '#e0ffb0', '#4caf4a') + F('M-100 -4L-30 -2L-30 2L-100 4Z', '#8ae04a', .45) + arrow('#5a7a2a', '#9be07a', '#4caf4a') + [-22, -6, 8].map(x => P(`M${x} -2l4 -9l4 9Z`, '#e0f4b0', 2) + P(`M${x + 4} 2l4 9l4 -9Z`, '#e0f4b0', 2)).join(''),
    redArrow: F('M-160 -3.5L-30 -1L-30 1L-160 3.5Z', '#ff4a4a', .6) + F('M-130 -1.2L-30 -.5L-30 .5L-130 1.2Z', '#ffffff', .95) + aura(26, 0, 28, '#ffe8e8', '#ff4a4a') + arrow('#3a2a3a', '#ffffff', '#ff3a3a') + sparkle(34, 0, 10),
    vineShot: aura(0, 0, 40, '#e0ffb0', '#4caf4a') + AdvArt.FX.vineArrow,
    bolt: aura(14, 0, 56, '#ffffff', '#b48aff') + F('M-130 -9L-20 -4L-20 4L-130 9Z', '#e8dcff', .55) + F('M-110 -2L-20 -1L-20 1L-110 2Z', '#ffffff', .9) + Gp('scale(1.5)', arrow('#ffd84a', '#e8f4ff', '#b46bff')) + sparkle(50, 0, 12),
    shard: S('M-14 -7L18 0L-14 7L-8 0Z', '#c8f4ff', { w: 3, s: 2, lc: '#ffffff' }) + F('M-44 -2.5L-14 -1L-14 1L-44 2.5Z', '#bff4ff', .65),
    needle: F('M-110 -2.5L-26 -1L-26 1L-110 2.5Z', '#fff3a0', .75) + aura(26, 0, 24, '#fffbe0', '#ffd84a') + arrow('#ffd84a', '#ffffff', '#ff4a4a'),
    bigShot: aura(20, 0, 70, '#fffbe0', '#ffd84a') + F('M-220 -12L-30 -5L-30 5L-220 12Z', '#fff3a0', .5) + F('M-200 -3L-30 -1.5L-30 1.5L-200 3Z', '#ffffff', .95) + Gp('scale(2)', arrow('#ffd84a', '#ffffff', '#ff4a4a')) + sparkle(70, 0, 16) + sparkle(40, -20, 8) + sparkle(40, 20, 8),
    leaf: S(leafD(12), '#6fcf5a', { w: 2.5, s: 2, in: L('M0 10L0 -10', 1.5, '#3a7a2a') }),
    leaf2: S(leafD(10), '#b8e04a', { w: 2.5, s: 2, in: L('M0 8L0 -8', 1.5, '#5a8a2a') }),
    petal: S('M0 -14C8 -8 8 8 0 14C-8 8 -8 -8 0 -14Z', '#ffa0d4', { w: 2.5, s: 2, lc: '#fff0f8' }),
    goo: S(fluff(0, 0, 18, 14, 8, .25), '#8ae04a', { s: 3, lc: '#d0ff9a', sc: '#4a9a2a' }) + F(E(-5, -4, 4), '#e0ffb0', .8) + [[-22, 10], [20, 12], [4, 20]].map(([x, y]) => S(E(x, y, 4), '#8ae04a', { w: 2, s: 1.5 })).join(''),
    bite: fang(-16, 1) + fang(16, -1),
    crescent: aura(0, 0, 40, '#f4f0ff', '#8a7ae0') + S('M-8 -32C26 -22 26 22 -8 32C10 16 10 -16 -8 -32Z', '#e8e0ff', { s: 3, lc: '#ffffff', sc: '#8a7ae0' }),
    talon: [-12, 0, 12].map(o => L(`M${-26 + o} ${-30}C${-6 + o} ${-10} ${-2 + o} ${10} ${-14 + o} ${32}`, 9, O) + L(`M${-26 + o} ${-30}C${-6 + o} ${-10} ${-2 + o} ${10} ${-14 + o} ${32}`, 4.5, '#ffe27a') + L(`M${-24 + o} ${-26}C${-8 + o} ${-8} ${-5 + o} ${6} ${-12 + o} ${20}`, 1.6, '#ffffff')).join(''),
    hawkEye: aura(0, 0, 90, '#fffbe0', '#ffcf4a') + S('M-56 0C-30 -34 30 -34 56 0C30 34 -30 34 -56 0Z', '#fff8d0', { s: 4 }) + S(E(0, 0, 20), '#ffb02e', { w: 3, s: 3, lc: '#ffe27a' }) + F(E(0, 0, 6, 14), O) + F(E(5, -7, 4.5), '#ffffff') + L('M-56 0C-30 -34 30 -34 56 0', 5, O),
    bud: L('M0 0C-6 -30 6 -50 0 -80', 10, O) + L('M0 0C-6 -30 6 -50 0 -80', 6, '#5aa83a') + S('M0 -40C-22 -40 -28 -20 -6 -14C-14 -26 -8 -36 0 -40Z', '#6fcf5a', { w: 3, s: 2 }) + S('M0 -126C-26 -110 -26 -86 0 -76C26 -86 26 -110 0 -126Z', '#ff8ac8', { s: 4, lc: '#ffd0ec' }) + S('M0 -126C-10 -110 -10 -90 0 -78C10 -90 10 -110 0 -126Z', '#ffd0ec', { w: 2.5, s: 2 }) + S('M-22 -84C-14 -70 14 -70 22 -84C14 -76 -14 -76 -22 -84Z', '#6fcf5a', { w: 3, s: 2 }),
    glowRed: aura(0, 0, 60, '#ffffff', '#ff4a4a'),
    glowGold: aura(0, 0, 70, '#fffbe0', '#ffcf4a'),
    glowSpirit: aura(0, 0, 90, '#e0fff4', '#4ae2b0'),
    glowMoon: aura(0, 0, 80, '#f4f0ff', '#8a7ae0'),
    glowGreen: aura(0, 0, 80, '#f0ffe0', '#6fcf5a'),
    moon: aura(0, 0, 90, '#f4f0ff', '#8a7ae0') + S('M-10 -44C30 -36 36 30 -10 44C22 26 22 -26 -10 -44Z', '#fff6d0', { s: 4, lc: '#ffffff', sc: '#c8b8ff' }) + sparkle(-40, -20, 7) + sparkle(-30, 30, 5)
  };

  const tone = (c, a, b) => { if (typeof c !== 'string' || c[0] !== '#') return false; if (c.length < 7) c = '#' + [...c.slice(1, 4)].map(q => q + q).join(''); const n = parseInt(c.slice(1, 7), 16), r = n >> 16, g = n >> 8 & 255, bl = n & 255, M = Math.max(r, g, bl), m = Math.min(r, g, bl); if (a < 0) return m > 190; if (M - m < 40) return false; const h = ((M === r ? (g - bl) / (M - m) : M === g ? 2 + (bl - r) / (M - m) : 4 + (r - g) / (M - m)) * 60 + 360) % 360; return a <= b ? h >= a && h <= b : h >= a || h <= b; };
  const spath = (c, r, k, ir = .22) => { c.beginPath(); for (let i = 0; i < k * 2; i++) { const an = i * Math.PI / k, rr = i % 2 ? r * ir : r; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.closePath(); };
  const spike = (A, x, y, col, r, dur = .22, k = 8, dl = 0) => { if (A.art('shot_3') && tone(col, -1)) return A.addFx(dur, u => A.flip('shot_3', x, y, u, r / 24), dl); const rot = Math.random() * 3; A.addFx(dur, u => { const c = A.ctx(), s = r * (.45 + .55 * Math.min(1, u * 5)); c.save(); c.globalAlpha = 1 - u * u; c.translate(x, y); c.rotate(rot); spath(c, s, k); c.lineWidth = 4; c.strokeStyle = O; c.stroke(); c.fillStyle = col; c.fill(); spath(c, s * .5, k); c.fillStyle = '#ffffff'; c.fill(); c.restore(); }, dl); };
  const twinkle = (A, x, y, col, r = 14, dur = .22, dl = 0) => A.art('shot_2') && tone(col, -1) ? A.addFx(dur, u => A.flip('shot_2', x, y, u, r / 16), dl, 1) : A.addFx(dur, u => { const c = A.ctx(); c.save(); c.translate(x, y); c.rotate(u * 1.5); spath(c, r * Math.sin(u * Math.PI), 4, .25); c.fillStyle = col; c.fill(); c.restore(); }, dl, 1);
  const dot = (c, x, y, r, col) => { c.beginPath(); c.arc(x, y, r + 1.8, 0, 7); c.fillStyle = O; c.fill(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); };
  const gather = (A, col, k = 4, dur = .25, r = 36, x = A.HAND[0], y = A.HAND[1]) => A.art('shot_0') && tone(col, -1) ? A.addFx(dur, u => A.flip('shot_0', x, y, u, r / 30), 0, 1) : A.addFx(dur, u => { const c = A.ctx(), m = A.reduce() ? Math.ceil(k / 2) : k; c.save(); c.globalAlpha = Math.min(1, u * 4); for (let i = 0; i < m; i++) { const a = i * 6.28 / m + u * 2.5, rr = r * (1 - u); dot(c, x + Math.cos(a) * rr, y + Math.sin(a) * rr, 3.4 - u * 1.4, col); } c.restore(); }, 0, 1);
  const streak = (A, x0, y0, x1, y1, col, w = 6, dur = .2, dl = 0) => /^#ff[34]a[34]a$/.test(col) && A.art('snipe_6') ? A.addFx(dur, u => { const M = A.sk('snipe_6'), c = A.ctx(), l = Math.hypot(x1 - x0, y1 - y0); c.save(); c.translate((x0 + x1) / 2, (y0 + y1) / 2); c.rotate(Math.atan2(y1 - y0, x1 - x0)); c.scale(l / M.w, w / 6); A.flip('snipe_6', 0, 0, u); c.restore(); }, dl) : A.addFx(dur, u => { const c = A.ctx(), k = 1 - u; c.save(); c.lineCap = 'round'; c.globalAlpha = k; for (const [ww, cc] of [[w + 4, O], [w, col], [w * .35, '#ffffff']]) { c.lineWidth = ww * k + .5; c.strokeStyle = cc; c.beginPath(); c.moveTo(x0 + (x1 - x0) * u * .6, y0 + (y1 - y0) * u * .6); c.lineTo(x1, y1); c.stroke(); } c.restore(); }, dl);
  const bubbles = (A, x, y, k = 4, dur = .7, col = '#8ae04a', dl = 0) => { const o = Array.from({ length: A.reduce() ? Math.ceil(k / 2) : k }, () => [(Math.random() - .5) * 34, Math.random() * .3, 3 + Math.random() * 3]); if (A.art('nock_3') && tone(col, 70, 160)) return A.addFx(dur, (u, t) => { for (const [ox, d0, r] of o) { const v = Math.max(0, u - d0) / (1 - d0); if (v) A.flip('nock_3', x + ox + Math.sin(t * 9 + ox) * 4, y - v * 50, v, r / 7, 1, v); } }, dl, 1); A.addFx(dur, (u, t) => { const c = A.ctx(); c.save(); for (const [ox, d0, r] of o) { const v = Math.max(0, u - d0) / (1 - d0); if (!v) continue; c.globalAlpha = 1 - v; const bx = x + ox + Math.sin(t * 9 + ox) * 4, by = y - v * 50; dot(c, bx, by, r, col); c.beginPath(); c.arc(bx - r * .3, by - r * .3, r * .3, 0, 7); c.fillStyle = '#e8ffd0'; c.fill(); } c.restore(); }, dl, 1); };
  const fling = (A, name, x, y, k, sp = 90, dur = .55, s = .5, dl = 0) => { const pk = { k_leaf: ['thorn_4', 90], k_leaf2: ['fox_6', 70] }[name]; if (pk && A.art(pk[0])) { const M = A.sk(pk[0]), q = sp / pk[1]; A.addFx(dur, u => A.flip(pk[0], x, y + M.dy * q * .4, u, q), dl, 1); return; } const o = Array.from({ length: A.reduce() ? Math.ceil(k / 2) : k }, (_, i) => [i * 6.28 / k + Math.random() * .6, sp * (.6 + Math.random() * .6), Math.random() * 6]); A.addFx(dur, u => { for (const [a, v, r] of o) A.spr(name, x + Math.cos(a) * v * u, y + Math.sin(a) * v * u - 40 * u + 70 * u * u, r + u * 5, s, 1 - u * u); }, dl, 1); };
  const pop = (A, name, x, y, s0, s1, dur = .35, dl = 0) => name === 'k_goo' && A.art('nock_4') ? A.addFx(dur, u => A.flip('nock_4', x, y, u, s1 / .4), dl) : A.addFx(dur, u => A.spr(name, x, y, 0, s0 + (s1 - s0) * (1 - (1 - u) ** 3), 1 - u * u), dl);
  const sc = m => m.chapter ? 1.6 : m.sc || 1;
  const body = (A, m) => { const [x, y] = A.mpos(m); return [x, y - (m.chapter ? 20 : 0)]; };

  const lock = (A, m, dl = 0, dur = .5, k = 1) => {
    const s = sc(m) * k;
    if (A.art('split_3')) A.addFx(dur + .3, (u, t) => { if (m.dead) return; const [x, y] = body(A, m); A.flip('split_3', x, y, u, s * .55, Math.min(1, t * 8), Math.min(1, t / dur)); }, dl);
    else A.addFx(dur + .3, (u, t) => {
      if (m.dead) return;
      const [x, y] = body(A, m), c = A.ctx(), e = Math.min(1, t / dur), ee = 1 - (1 - e) ** 3, r = (78 - 50 * ee) * s, al = Math.min(1, t * 8) * (t > dur + .15 ? 1 - (t - dur - .15) / .15 : 1);
      c.save(); c.translate(x, y); c.rotate((1 - ee) * 2.2); c.globalAlpha = Math.max(0, al); c.lineCap = 'round';
      for (const [w, col] of [[9, O], [5, e >= 1 ? '#ffffff' : '#ff3a3a'], [2, e >= 1 ? '#ff3a3a' : '#ffb0b0']]) {
        c.lineWidth = w; c.strokeStyle = col; c.beginPath();
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; c.moveTo(Math.cos(a - .42) * r, Math.sin(a - .42) * r); c.arc(0, 0, r, a - .42, a + .42); const b = i * Math.PI / 2; c.moveTo(Math.cos(b) * (r + 10 * s), Math.sin(b) * (r + 10 * s)); c.lineTo(Math.cos(b) * (r - 10 * s), Math.sin(b) * (r - 10 * s)); }
        c.stroke();
      }
      if (e >= 1) { const v = Math.min(1, (t - dur) / .15); c.globalAlpha = Math.max(0, al) * (1 - v); c.lineWidth = 4; c.strokeStyle = '#ff3a3a'; c.beginPath(); c.arc(0, 0, r + v * 30 * s, 0, 7); c.stroke(); }
      dot(c, 0, 0, 3.5 * s, '#ff3a3a');
      c.restore();
    }, dl);
    A.later(dl + dur, () => { if (m.dead) return; const [x, y] = body(A, m); A.burst(x, y, '#ff5a5a', 4, 100, 3, .35); A.glow(x, y, '#ff4a4acc', 40 * s, .2); });
  };

  let lastHeavy = 0;
  const heavy = (A, m) => {
    const now = A.tAll(); if (now - lastHeavy < .09) return; lastHeavy = now;
    const [x, y] = body(A, m), s = sc(m);
    A.hitStop(.06); A.shake(.28); A.punch(.04, x);
    if (A.art('mark_12')) A.addFx(.12, u => A.flip('mark_12', x, y, u, s), 0, 1);
    else A.addFx(.12, u => A.spr('k_glowRed', x, y, 0, 1.6 * s, 1 - u), 0, 1);
    spike(A, x, y, '#ff3a3a', 62 * s, .28, 8);
    spike(A, x, y, '#ffffff', 34 * s, .2, 4);
    A.ring(x, y, '#ff3a3a', 14, 86 * s, .36, 8);
    if (A.art('mark_9')) A.addFx(.42, u => A.flip('mark_9', x, y, u, s * .9), 0, 1);
    else A.addFx(.42, u => { const c = A.ctx(), r = (26 + u * 80) * s; c.save(); c.translate(x, y); c.rotate(u * .8); c.globalAlpha = 1 - u; c.lineCap = 'round'; for (const [w, col] of [[9, O], [5, '#ff3a3a']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; c.moveTo(Math.cos(a - .35) * r, Math.sin(a - .35) * r); c.arc(0, 0, r, a - .35, a + .35); } c.stroke(); } c.restore(); }, 0, 1);
    A.burst(x, y, '#ff4a4a', 8, 220, 4.5, .5); A.burst(x, y, '#ffffff', 5, 170, 3, .4);
    A.decal(m.x, '#ff3a3a', .6, 36 * s);
  };
  const stretch = (A, k, x0, x1, y, u, sy = 1, a = 1, f = u) => { const M = A.sk(k), c = A.ctx(); c.save(); c.translate(x0, y); c.scale((x1 - x0) / M.w, sy); A.flip(k, M.w / 2, 0, u, 1, a, f); c.restore(); };
  const mirror = (A, k, x, y, u, s = 1, a = 1, f = u, r = 0) => { const c = A.ctx(); c.save(); c.translate(x, y); c.scale(-1, 1); A.flip(k, 0, 0, u, s, a, f, r); c.restore(); };
  const ARCH = new Set(['shot', 'nock', 'thorn', 'snipe', 'vine', 'falcon', 'thornvolley', 'rain', 'split', 'mark', 'stag', 'starpierce', 'moonpack', 'pierce', 'volley', 'grove', 'comet', 'bloom', 'fox']);
  const vines = (A, m, dur = 1.4, k = 1) => {
    const s = sc(m) * k, h = 64 * s, x0 = m.x - (m.reach || 0) * .5, v = [[-22, 1], [20, -1], [-4, 1], [8, -1]].slice(0, A.reduce() ? 2 : 4);
    if (A.art('stag_4')) { const M = A.sk('stag_4'), q = h / M.h * (k > 1 ? 1.1 : .95); A.addFx(dur, (u, t) => { const f = Math.min(1, t / .45) * .99, a = u > .8 ? (1 - u) / .2 : 1; for (const [ox, dr] of v) { const z = q * (ox === -4 ? 1.1 : .9), x = x0 + ox * s, y = A.GY + 2 - M.h * z / 2; if (dr > 0) A.flip('stag_4', x, y, 0, z, a, f); else mirror(A, 'stag_4', x, y, 0, z, a, f); } }); return; }
    A.addFx(dur, (u, t) => {
      const c = A.ctx(), g = Math.min(1, t / .2), gg = 1 - (1 - g) ** 3, al = u > .8 ? (1 - u) / .2 : 1, sw = Math.sin(t * 5) * 3;
      c.save(); c.globalAlpha = al; c.lineCap = 'round';
      for (const [ox, dr] of v) {
        const bx = x0 + ox * s, ty = A.GY - h * gg * (ox === -4 ? 1.1 : .85), tx = x0 - ox * s * .4 + sw;
        const p = [bx, A.GY + 2, bx + dr * 34 * s, A.GY - h * .3 * gg, tx - dr * 30 * s, ty + h * .25, tx, ty];
        for (const [w, col] of [[9 * s, O], [5 * s, '#5aa83a'], [1.6 * s, '#b8f07a']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); c.stroke(); }
        if (g >= 1) { c.save(); c.translate(tx, ty); c.rotate(dr * .6); c.beginPath(); c.ellipse(0, -5 * s, 4.5 * s, 8 * s, 0, 0, 7); c.fillStyle = O; c.fill(); c.beginPath(); c.ellipse(0, -5 * s, 3 * s, 6.5 * s, 0, 0, 7); c.fillStyle = '#7fdc5a'; c.fill(); c.restore(); }
      }
      c.restore();
    });
  };
  const fly = (A, k, x0, y0, x1, y1, dur, tilt, s = 1, dl = 0) => { const r = Math.atan2(y1 - y0, x1 - x0) - tilt, L = A.sk(k).life; A.addFx(dur, (u, t) => A.flip(k, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, u * .85, s, 1, t / L % 1, r), dl); };
  const tether = (A, k, x0, y0, x1, y1, u, a, f) => { const L = Math.hypot(x1 - x0, y1 - y0), M = A.sk(k), seg = Math.hypot(M.w, M.h * .4), n = Math.max(1, Math.round(L / seg)), r = Math.atan2(y1 - y0, x1 - x0) - .26; for (let i = 0; i < n; i++) { const v = (i + .5) / n; A.flip(k, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, u, L / n / seg, a, f, r); } };
  const fallArt = (A, k, tilt, x0, y0, x1, y1, dur, stick = 0, dl = 0) => A.addFx(dur + stick, (u, t) => { const v = Math.min(1, t / dur); A.flip(k, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, 0, 1, v < 1 ? 1 : 1 - (t - dur) / stick, v, Math.atan2(y1 - y0, x1 - x0) - tilt); }, dl);
  const fall = (A, name, x0, y0, x1, y1, dur, s, stick = 0, dl = 0) => A.addFx(dur + stick, (u, t) => { const v = Math.min(1, t / dur), a = Math.atan2(y1 - y0, x1 - x0); if (v < 1) A.spr(name, x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, a, s); else A.spr(name, x1, y1, a, s, 1 - (t - dur) / stick); }, dl);

  const WIND = {
    shot: (A, d) => { gather(A, '#ffffff', 3, d.dur * .8, 30); twinkle(A, A.HAND[0] + 6, A.HAND[1], '#ffffff', 16, .18, d.dur * .2); },
    nock: (A, d) => { gather(A, '#8ae04a', 4, d.dur * .8, 32); twinkle(A, A.HAND[0] + 6, A.HAND[1] - 4, '#d0ff9a', 14, .18, d.dur * .2); twinkle(A, A.HAND[0] + 6, A.HAND[1] + 8, '#d0ff9a', 12, .18, d.dur * .2 + .03); },
    thorn: (A, d) => { gather(A, '#6fcf5a', 4, d.dur * .8, 36); twinkle(A, A.HAND[0] + 6, A.HAND[1], '#e0ffb0', 16, .2, d.dur * .2); },
    snipe: (A, d) => {
      const m = d.m; if (!m) return;
      gather(A, '#ff4a4a', 3, d.dur * .8, 28); twinkle(A, A.HAND[0] + 8, A.HAND[1], '#ffffff', 18, .2, d.dur * .2);
      if (A.art('snipe_1')) A.addFx(d.dur * .9, u => { if (m.dead) return; const [x, y] = body(A, m); tether(A, 'snipe_1', A.HAND[0] + 10, A.HAND[1], x, y, 0, .35 + u * .65, u * .66); }, 0, 1);
      else A.addFx(d.dur * .9, u => { if (m.dead) return; const [x, y] = body(A, m), c = A.ctx(); c.save(); c.globalAlpha = .25 + u * .55; c.setLineDash([6, 6]); c.lineWidth = 2; c.strokeStyle = '#ff4a4a'; c.beginPath(); c.moveTo(A.HAND[0] + 10, A.HAND[1]); c.lineTo(x, y); c.stroke(); c.restore(); }, 0, 1);
      lock(A, m, 0, d.dur * .9, m.mark > 0 ? .8 : .6);
    },
    vine: (A, d) => { gather(A, '#6fcf5a', 4, d.dur * .8, 34); twinkle(A, A.HAND[0] + 6, A.HAND[1], '#e0ffb0', 16, .2, d.dur * .2); },
    falcon: (A, d) => { gather(A, '#ffcf4a', 3, d.dur * .8, 30); twinkle(A, A.HAND[0] + 6, A.HAND[1], '#fff3a0', 16, .2, d.dur * .2); },
    thornvolley: (A, d) => { gather(A, '#8ae04a', 5, d.dur * .8, 38); twinkle(A, A.HAND[0] + 6, A.HAND[1], '#e0ffb0', 18, .2, d.dur * .2); },
    rain: (A, d) => { gather(A, '#b8f07a', 6, d.dur, 46, A.HAND[0], A.HAND[1] - 10); if (A.art('rain_0')) A.addFx(d.dur, u => A.flip('rain_0', A.HAND[0], A.HAND[1] - 10, 0, 1, Math.min(1, .2 + u * 1.5), u), 0, 1); else A.addFx(d.dur, u => A.spr('k_glowGreen', A.HAND[0], A.HAND[1] - 10, 0, .2 + u * .35, u), 0, 1); },
    split: (A, d) => { gather(A, '#c8b0ff', 6, d.dur, 50); if (A.art('split_0')) A.addFx(d.dur, u => A.flip('split_0', A.HAND[0] - 8, A.HAND[1], 0, 1, Math.min(1, .2 + u * 2), u), 0, 1); else A.addFx(d.dur, u => A.spr('k_bolt', A.HAND[0] + 4, A.HAND[1], 0, .3 + u * .1, u), 0, 1); },
    mark: (A, d) => { gather(A, '#ff4a4a', 6, d.dur, 50); if (A.art('mark_0')) A.addFx(d.dur, u => A.flip('mark_0', A.HAND[0], A.HAND[1], 0, 1, Math.min(1, .2 + u * 1.5), u), 0, 1); else A.addFx(d.dur, u => A.spr('k_glowRed', A.HAND[0], A.HAND[1], 0, .3 + u * .5, u), 0, 1); },
    stag: (A, d) => {
      gather(A, '#7fffd0', 6, d.dur, 54, A.HX, A.GY - 40);
      if (A.art('stag_0')) A.addFx(d.dur, u => A.flip('stag_0', A.HX, A.GY - 40, u * .85, .5 + u * .5, u * .9 + .1, u), 0, 1);
      else A.addFx(d.dur, u => A.spr('k_glowSpirit', A.HX, A.GY - 40, 0, .3 + u * .5, u * .9), 0, 1);
    },
    starpierce: (A, d) => { gather(A, '#fff3a0', 6, d.dur, 50); if (A.art('starpierce_1')) A.addFx(d.dur, u => A.flip('starpierce_1', A.HAND[0], A.HAND[1], u * .85, .5 + u * .4, u, u), 0, 1); else A.addFx(d.dur, u => A.spr('k_glowGold', A.HAND[0], A.HAND[1], 0, .3 + u * .4, u), 0, 1); twinkle(A, A.HAND[0] + 10, A.HAND[1] - 6, '#ffffff', 22, d.dur, 0); },
    moonpack: (A, d) => { gather(A, '#e0d8ff', 6, d.dur, 54, A.HX, A.GY - 60); if (A.art('moonpack_0')) A.addFx(d.dur + 1.3, (u, t) => A.flip('moonpack_0', A.HX + 20, A.GY - 150, u, 1, Math.min(1, t * 4) * (u > .8 ? (1 - u) * 5 : 1), Math.min(.99, t / .5), Math.sin(t * 2) * .06), 0, 1); else A.addFx(d.dur + 1.3, (u, t) => A.spr('k_moon', A.HX + 20, A.GY - 150, Math.sin(t * 2) * .06, .45, Math.min(1, t * 4) * (u > .8 ? (1 - u) * 5 : 1)), 0, 1); }
  };

  const HIT = {
    shot: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#ffffff', 24, .2, 6); A.burst(x, y, '#fff3c8', 4, 110, 3); if (d.m.mark > 0) A.ring(x, y, '#ff4a4a', 8, 30, .25, 4); },
    nock: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#8ae04a', 20, .2, 6); pop(A, 'k_goo', x, y, .2, .4, .35); bubbles(A, x, y - 6, 3, .6); },
    thorn: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#9be07a', 30, .22, 6); pop(A, 'k_goo', x, y, .25, .5, .4); fling(A, 'k_leaf', x, y, 4, 90, .55, .55); bubbles(A, x, y - 6, 3, .7); },
    snipe: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#ff6a6a', 26, .2, 6); streak(A, x - 30, y, x + 90, y, '#ff4a4a', 5, .18); A.shake(.06); },
    vine: (A, d) => { const m = d.m, [x, y] = body(A, m); spike(A, x, y, '#6fcf5a', 24, .2, 6); pop(A, 'k_goo', x, y, .2, .45, .35); fling(A, 'k_leaf2', x, y, 3, 70, .5, .45); A.later(.02, () => { if (m.root > 0) { vines(A, m, Math.min(1.6, m.root)); A.burst(m.x, A.GY - 6, '#8a5a2a', 5, 90, 3.5); A.shake(.1); } }); },
    falcon: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#ffe27a', 22, .2, 6); fling(A, 'x_feather', x, y, 2, 60, .6, .45); },
    thornvolley: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#8ae04a', 22, .2, 6); pop(A, 'k_goo', x, y, .2, .42, .35); bubbles(A, x, y - 6, 2, .6); },
    rain: (A, d) => { const m = d.m, [x, y] = body(A, m); spike(A, x, y, '#b8f07a', 24, .2, 6); pop(A, 'k_goo', x, y + 6, .2, .42, .35); if (A.art('rain_5')) A.addFx(.5, u => A.flip('rain_5', m.x + 8, A.GY - 12 - u * 6, u), 0, 1); else A.addFx(.5, u => A.spr('dust', m.x + 8, A.GY - 6 - u * 14, 0, .4 + u * .4, 1 - u), 0, 1); A.shake(.1); },
    split: (A, d) => { const [x, y] = body(A, d.m); spike(A, x, y, '#bff4ff', 26, .2, 4); A.burst(x, y, '#c8f4ff', 4, 120, 3); },
    stag: (A, d) => { const [x, y] = body(A, d.m); fling(A, 'k_leaf', x, y, 3, 80, .5, .45); },
    starpierce: (A, d) => { const [x, y] = body(A, d.m); twinkle(A, x, y - 20, '#fff3a0', 18, .3); },
    moonpack: (A, d) => { const [x, y] = body(A, d.m); if (A.art('moonpack_6')) A.addFx(.3, u => A.flip('moonpack_6', x, y, u, sc(d.m))); else pop(A, 'k_crescent', x, y, .3, .5, .3); },
    fox: (A, d) => { const [x, y] = body(A, d.m); if (A.art('fox_9')) A.addFx(.28, u => A.flip('fox_9', x, y, u, 1.3)); else A.addFx(.28, u => A.spr('k_bite', x, y, 0, .5, Math.min(1, (1 - u) * 3), .5 * (1.3 - Math.min(1, u * 4) * .7)), 0); spike(A, x, y, '#8ae04a', 18, .18, 6); bubbles(A, x, y - 6, 2, .6); }
  };

  const CORE = {
    rain: (A, d) => {
      const H0 = A.HAND;
      const art = A.art('rain_2');
      if (art) A.addFx(.25, u => A.flip('rain_2', H0[0] + 24 + u * 60, H0[1] - 38 - u * 260, u * .85, 1, 1, u, -.25));
      else A.addFx(.25, u => { for (let i = 0; i < 5; i++) A.spr('k_venomArrow', H0[0] + i * 12 + u * 60, H0[1] - 10 - u * 260 - i * 14, -1.3, .6, 1 - u * .3); });
      twinkle(A, H0[0] + 120, 30, '#e0ffb0', 34, .35, .15);
      const f = d.targets.length ? d.targets : [d.m];
      for (let i = 0; i < 6; i++) { const m = f[Math.floor(Math.random() * f.length)], [x, y] = body(A, m), ox = (Math.random() - .5) * 30; if (A.art('rain_4')) fallArt(A, 'rain_4', 1.31, x - 70 + ox, -30, x + ox * .3, y - 10, .17, .35, .18 + i * .1); else fall(A, 'k_venomArrow', x - 70 + ox, -30, x + ox * .3, y + 4, .17, .62, .35, .18 + i * .1); }
      A.later(.35, () => A.shake(.22));
    },
    split: (A, d) => {
      const m = d.m, [x, y] = body(A, m), s = sc(m);
      lock(A, m, 0, .18, .8);
      if (A.art('split_2')) fly(A, 'split_2', A.HAND[0], A.HAND[1], x, y, .2, .22);
      else A.proj('k_bolt', A.HAND[0], A.HAND[1], x, y, .2, 0, .55);
      A.later(.2, () => {
        A.hitStop(.05); A.shake(.3);
        spike(A, x, y, '#d8c8ff', 52 * s, .3, 8); A.ring(x, y, '#b48aff', 10, 70 * s, .35, 6); A.glow(x, y, '#c8b0ffcc', 70, .25);
        A.burst(x, y, '#e8dcff', 8, 200, 4); A.burst(x, y, '#c8f4ff', 5, 160, 3);
        d.targets.filter(t => t !== m).slice(0, 3).forEach((t, i) => { const [tx, ty] = body(A, t); streak(A, x, y, tx, ty + (i - 1) * 6, '#bff4ff', 5, .25); spike(A, tx, ty, '#bff4ff', 30, .22, 4, .2); });
      });
    },
    mark: () => {},
    stag: (A, d) => {
      const x0 = A.HX + 30, xs = A.reduce() ? [0] : [0, 1, 2], M = A.art('stag_3') && A.sk('stag_3');
      if (M) A.addFx(1.1, (u, t) => A.flip('stag_3', x0 + t * 420 - M.w * .25, A.GY - M.h * .4, u, 1, fade(u, .08, .85), (t / .5) % 1));
      else A.addFx(1.1, (u, t) => {
        const x = x0 + t * 420, a = fade(u, .08, .85), c = A.ctx();
        c.save(); c.globalAlpha = a * .45; c.lineCap = 'round'; c.lineWidth = 10; c.strokeStyle = '#7fffd0'; c.beginPath(); c.moveTo(Math.max(x0, x - 160), A.GY - 4); c.lineTo(x - 20, A.GY - 4); c.stroke(); c.restore();
        A.spr('k_glowSpirit', x + 10, A.GY - 50, 0, .9, a * .8);
        for (const k of xs) A.spr('a_stag', x - k * 34, A.GY + 2 - Math.abs(Math.sin(t * 14 - k)) * 6, 0, .55, a * (k ? .25 / k : 1));
      });
      fling(A, 'k_leaf', x0 + 20, A.GY - 30, 4, 120, .7, .45);
      d.targets.forEach((m, i) => {
        const dl = Math.max(0, m.x - A.HX - 30) / 420;
        A.later(dl, () => {
          if (m.dead) return; const [x, y] = body(A, m), s = sc(m);
          if (!i) A.hitStop(.05); A.shake(.28);
          spike(A, x, y, '#7fffd0', 42 * s, .26, 6); A.ring(x, y, '#4ae2b0', 10, 56 * s, .3, 5);
          pop(A, 'k_goo', x, y, .25, .5, .4); vines(A, m, 1.2);
          A.burst(m.x, A.GY - 4, '#8a5a2a', 5, 110, 3.5);
        });
      });
    },
    starpierce: (A, d) => {
      const x0 = A.HX + 30, y0 = A.GY - 46;
      A.addFx(.7, (u, t) => {
        const v = Math.max(0, t - .15), x = x0 + v * 900, c = A.ctx(), k = t < .55 ? 1 : 1 - (t - .55) / .15;
        if (t < .15) return;
        if (A.art('starpierce_4')) { const L = A.W + 40 - x0; return stretch(A, 'starpierce_4', x0, x0 + L, y0, u, .9, k, Math.min(.99, v * 900 / L)); }
        c.save(); c.globalAlpha = k; c.lineCap = 'round';
        for (const [w, col] of [[14, O], [10, '#ffcf4a'], [4, '#ffffff']]) { c.lineWidth = w * k; c.strokeStyle = col; c.beginPath(); c.moveTo(x0, y0); c.lineTo(Math.min(x, A.W + 40), y0); c.stroke(); }
        c.restore();
        if (x < A.W + 60) A.spr('x_starArrow', x, y0, 0, .6);
      });
      if (A.art('starpierce_3')) A.addFx(.15, u => A.flip('starpierce_3', A.HAND[0], A.HAND[1], u, 1, 1), 0, 1);
      else A.addFx(.15, u => A.spr('k_glowGold', A.HAND[0], A.HAND[1], 0, .6 + u * .4, 1 - u * .5), 0, 1);
      d.targets.forEach((m, i) => {
        const dl = .15 + Math.max(0, m.x - A.HX) / 900;
        lock(A, m, dl - .02, .14, .7);
        A.later(dl, () => {
          if (m.dead) return; const [x, y] = body(A, m), s = sc(m);
          if (!i) { A.hitStop(.05); A.shake(.3); }
          spike(A, x, y0, '#ffe27a', 44 * s, .28, 5); A.burst(x, y, '#fff3a0', 6, 170, 3.5); A.burst(x, y, '#ffffff', 3, 120, 3);
          A.glow(x, y0, '#ffe27acc', 60, .25);
        });
      });
    },
    moonpack: (A, d) => {
      for (let p = 0; p < 2; p++) {
        const x0 = A.HX + 30;
        A.addFx(1.05, (u, t) => {
          const x = x0 + t * 450, y = A.GY - 6 - p * 14 - Math.abs(Math.sin(t * 13)) * 12, a = fade(u, .08, .82);
          if (A.art('moonpack_2')) return A.flip('moonpack_2', x - 20, y - 14, u, 1, a, (t / .45 + p * .5) % 1);
          A.spr('k_glowMoon', x + 10, y - 20, 0, .7, a * .7);
          A.spr('x_wolf', x - 40, y + 4, 0, .4, a * .25);
          A.spr('x_wolf', x, y, 0, .42, a);
        }, .1 + p * .35);
        d.targets.forEach((m, i) => {
          const dl = .1 + p * .35 + Math.max(0, m.x - A.HX - 30) / 450;
          A.later(dl, () => {
            if (m.dead) return; const [x, y] = body(A, m), s = sc(m);
            if (!i && !p) A.hitStop(.04); if (!i) A.shake(.24);
            if (A.art('moonpack_5')) A.addFx(.3, u => A.flip('moonpack_5', x, y, u, s));
            else A.addFx(.3, u => A.spr('k_bite', x, y, 0, .6 * s, Math.min(1, (1 - u) * 3), .6 * s * (1.4 - Math.min(1, u * 5) * .8)));
            spike(A, x, y, '#e0d8ff', 36 * s, .22, 6); bubbles(A, x, y - 6, 2, .6);
          });
        });
      }
    }
  };

  const toughest = f => f.reduce((a, b) => b.hp > a.hp ? b : a);
  const CAST = {
    pierce: (A, d) => {
      const x0 = A.HX + 30, y0 = A.GY - 44;
      A.punch(.14, A.HX + 60);
      gather(A, '#fff3a0', 8, .15, 60);
      const art = A.art('pierce_0');
      if (art) { A.addFx(.18, u => A.flip('pierce_1', A.HAND[0], A.HAND[1], u), 0, 1); A.addFx(1.1, u => A.flip('pierce_0', A.HX + 178.5, A.GY - 44, u)); }
      else A.addFx(.18, u => A.spr('k_glowGold', A.HAND[0], A.HAND[1], 0, .5 + u * 1.2, 1 - u * .3), 0, 1);
      if (!art) A.addFx(1.1, (u, t) => {
        if (t < .15) return;
        const x = x0 + (t - .15) * 900, c = A.ctx(), k = t < .65 ? 1 : 1 - (t - .65) / .45;
        c.save(); c.globalAlpha = Math.max(0, k); c.lineCap = 'round';
        for (const [w, col] of [[34, O], [28, '#ffcf4a'], [16, '#fff3a0'], [6, '#ffffff']]) { c.lineWidth = w * (.4 + k * .6); c.strokeStyle = col; c.beginPath(); c.moveTo(x0, y0); c.lineTo(Math.min(x, A.W + 60), y0); c.stroke(); }
        c.restore();
        if (x < A.W + 120) A.spr('k_bigShot', x, y0, 0, .55);
      });
      A.later(.15, () => { A.shake(.5); A.flash('#fff6c8', .2); A.burst(x0, y0, '#fff3a0', 8, 200, 4); });
      d.targets.forEach((m, i) => {
        const dl = .15 + Math.max(0, m.x - A.HX) / 900, mk = m.mark > 0;
        if (mk) lock(A, m, Math.max(0, dl - .14), .12, .9);
        A.later(dl, () => {
          if (m.dead) return; const [x, y] = body(A, m), s = sc(m);
          if (!i) { A.hitStop(.1); A.shake(.65); }
          spike(A, x, y0, '#ffe27a', 70 * s, .32, 8); A.ring(x, y0, '#fff3a0', 14, 100 * s, .4, 8);
          A.burst(x, y, '#fff3a0', 10, 240, 4.5); A.burst(x, y, '#ffffff', 5, 180, 3);
          if (mk) { spike(A, x, y, '#ff3a3a', 56 * s, .3, 4); A.ring(x, y, '#ff3a3a', 10, 70 * s, .35, 6); }
        });
      });
    },
    hawk: (A, d) => {
      const ex = A.HX + 6, ey = A.GY - 140;
      const art = A.art('hawk_4');
      if (art) { A.addFx(1.3, u => A.flip('hawk_4', ex, ey - u * 16, u), 0, 1); A.addFx(.7, u => A.flip('hawk_3', A.HX - 120 + u * 260, A.GY - 120 - Math.sin(u * Math.PI) * 50, u, 1, fade(u, .15, .8))); }
      else A.addFx(1.3, (u, t) => { const o = Math.min(1, t * 5), a = fade(u, .05, .7); A.spr('k_hawkEye', ex, ey - u * 16, 0, .55, a, .55 * o); }, 0, 1);
      if (!art) A.addFx(.7, u => A.spr('x_falcon', A.HX - 120 + u * 260, A.GY - 120 - Math.sin(u * Math.PI) * 50, Math.cos(u * Math.PI) * .35, .4, fade(u, .15, .8)));
      A.ring(A.HX, A.GY - 50, '#ffcf4a', 10, 80, .45, 6); A.glow(A.HX, A.GY - 50, '#ffe27acc', 80, .4);
      twinkle(A, ex, ey, '#ffffff', 30, .3, .15);
      if (A.art('hawk_0')) A.addFx(7, (u, t) => A.flip('hawk_0', A.HX, A.GY - 98, u, 1, Math.min(1, t * 3) * (u > .9 ? (1 - u) * 10 : 1), t / .9), 0, 1);
      else A.addFx(7, (u, t) => { const c = A.ctx(), a = Math.min(1, t * 3) * (u > .9 ? (1 - u) * 10 : 1) * .9; c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const an = t * 3 + i * 2.09; c.save(); c.translate(A.HX + Math.cos(an) * 26, A.GY - 98 + Math.sin(an) * 7); spath(c, 5 + Math.sin(t * 8 + i) * 1.5, 4, .25); c.fillStyle = '#ffe27a'; c.fill(); c.restore(); } c.restore(); }, 0, 1);
      if (d.targets.length) lock(A, toughest(d.targets), .15, .45, 1);
    },
    fox: (A, d) => {
      const x = A.HX + 52, y = A.GY - 20;
      spike(A, x, y, '#9be07a', 40, .3, 6); A.ring(x, y, '#6fcf5a', 8, 60, .4, 5);
      fling(A, 'k_leaf', x, y, 6, 110, .7, .5); fling(A, 'k_leaf2', x, y, 3, 80, .6, .45, .05);
      pop(A, 'k_goo', x, y + 8, .2, .5, .4); A.decal(x, '#5aa83a', 1, 34);
    },
    volley: (A, d) => {
      A.punch(.12, A.HX + 100);
      A.addFx(2.1, (u, t) => { if (t > 2) return; const c = A.ctx(), H0 = A.HAND; c.save(); c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (t * 6 + i / 3) % 1; c.globalAlpha = 1 - ph; c.lineWidth = 4; c.strokeStyle = '#fff3a0'; c.beginPath(); c.moveTo(H0[0] + 6 + ph * 40, H0[1] - 10 - ph * 260); c.lineTo(H0[0] + 2 + ph * 30, H0[1] - ph * 200); c.stroke(); } c.restore(); }, 0, 1);
      const mk = d.targets.filter(m => m.mark > 0);
      for (const m of mk.slice(0, 3)) lock(A, m, 0, .25, 1.1);
      for (let i = 0; i < 12; i++) {
        const T = .25 + i * 2 / 12;
        A.later(Math.max(0, T - .14), () => {
          const a = A.foes(); if (!a.length) return;
          const k = a.filter(m => m.mark > 0), m = (k.length ? k : a)[Math.floor(Math.random() * (k.length || a.length))], [x, y] = body(A, m), ox = (Math.random() - .5) * 24;
          if (A.art('volley_2')) fallArt(A, 'volley_2', 1.25, x - 80 + ox, -30, x + ox * .3, y - 14, .14, .3);
          else fall(A, 'k_needle', x - 80 + ox, -30, x + ox * .3, y + 2, .14, .55, .3);
          A.later(.14, () => { spike(A, x, y, i === 11 ? '#ffffff' : '#ffe27a', (i === 11 ? 60 : 32) * sc(m), .22, 6); if (!i) A.hitStop(.09); A.shake(i === 11 ? .6 : .18); if (i === 11) { A.punch(.12, x); A.ring(x, y, '#ffe27a', 10, 90, .4, 7); } });
        });
      }
    },
    grove: (A, d) => {
      const x0 = A.HX + 20;
      A.punch(.1, A.HX + 120);
      const art = A.art('grove_0');
      if (A.art('grove_2')) A.addFx(.4, u => A.flip('grove_2', A.HX, A.GY - 20, u, 1, fade(u, .2, 1)), 0, 1);
      else A.addFx(.4, u => A.spr('k_glowGreen', A.HX, A.GY - 20, 0, .4 + u * .6, fade(u, .2, .6)), 0, 1);
      fling(A, 'k_leaf', A.HX, A.GY - 30, 6, 90, .6, .5);
      for (const m of d.targets.slice(0, 5)) {
        const xt = m.x;
        if (art) { A.addFx(.32, u => stretch(A, 'grove_0', x0, xt, A.GY - 4, u, 1, 1, Math.min(.99, u * 1.1))); continue; }
        A.addFx(.32, u => { const c = A.ctx(), x = x0 + (xt - x0) * Math.min(1, u * 1.1); c.save(); c.lineCap = c.lineJoin = 'round'; for (const [w, col] of [[8, O], [4, '#8a5a2a']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(x0, A.GY); for (let j = 1; j <= 8; j++) { const xx = x0 + (x - x0) * j / 8; c.lineTo(xx, A.GY - (j % 2 ? 4 : -3)); } c.stroke(); } c.restore(); });
      }
    },
    comet: (A, d) => {
      A.punch(.1, A.HX + 60);
      gather(A, '#bff4ff', 8, .2, 60);
      streak(A, A.HAND[0], A.HAND[1] - 10, A.HAND[0] + 40, -40, '#bff4ff', 6, .3);
      twinkle(A, A.HAND[0] + 40, 20, '#ffffff', 34, .4, .1);
    },
    bloom: (A, d) => {
      const x = A.HX + 210;
      if (A.art('bloom_1')) { const M = A.sk('bloom_1'); A.addFx(.5, u => A.flip('bloom_1', x, A.GY + 4 - M.h / 2, u * .85, 1, Math.min(1, u * 5), u)); }
      else A.addFx(.5, u => { A.spr('k_glowGreen', x, A.GY - 60, 0, .4 + u * .8, u); A.spr('k_bud', x, A.GY + 4, Math.sin(u * 20) * .05 * u, .3 + u * .35, Math.min(1, u * 5)); });
      gather(A, '#ffd0ec', 8, .4, 90, x, A.GY - 70);
      A.punch(.08, x);
    }
  };

  const ADV = {
    falcon: (A, d) => {
      const m = d.m, [x, y] = body(A, m), sx = x - 170, sy = y - 170, mk = m.mark > 0;
      if (mk) lock(A, m, 0, .16, .8);
      if (A.art('falcon_0')) { const M = A.sk('falcon_0'); A.addFx(.18, u => { const e = u * u; A.flip('falcon_0', sx + (x - sx) * e - M.w * .18, sy + (y - sy) * e - M.h * .18, u * .85, .6, 1, u); }); }
      else A.addFx(.18, u => { const e = u * u, bx = sx + (x - sx) * e, by = sy + (y - sy) * e, c = A.ctx(); c.save(); c.globalAlpha = .7; c.lineCap = 'round'; c.lineWidth = 8; c.strokeStyle = '#fff3a0'; c.beginPath(); c.moveTo(sx + (x - sx) * e * .4, sy + (y - sy) * e * .4); c.lineTo(bx, by); c.stroke(); c.restore(); A.spr('x_falcon', bx, by, .75, .45); });
      A.later(.18, () => {
        if (m.dead) return;
        if (A.art('falcon_4')) {
          A.addFx(.3, u => A.flip('falcon_4', x, y, u));
          A.addFx(.7, u => A.flip('falcon_3', x, y, u, .8));
          A.addFx(.35, (u, t) => A.flip('falcon_1', x + u * 120, y - u * 150, u, 1, 1, (t / .16) % 1));
        } else {
          A.addFx(.3, u => A.spr('k_talon', x, y, 0, .7 + u * .2, 1 - u * u));
          fling(A, 'x_feather', x, y, 4, 90, .7, .5);
          A.addFx(.35, u => A.spr('x_falcon', x + u * 120, y - u * 150, -.6, .45, 1 - u));
        }
        spike(A, x, y, mk ? '#ff6a4a' : '#ffe27a', 34, .22, 6);
        A.shake(mk ? .14 : .08);
      });
    },
    thornvolley: (A, d) => { const m = d.m, [x, y] = body(A, m); streak(A, A.HAND[0], A.HAND[1], x, y, '#8ae04a', 5, .18); if (A.art('thornvolley_2')) A.addFx(.3, u => A.flip('thornvolley_2', x - 12, y, u, sc(m))); else A.addFx(.3, u => A.spr('x_thorn', x - 12, y, 0, .6, 1 - u)); },
    mark: (A, d) => {
      const m = d.m; if (!m) return;
      const [x, y] = body(A, m), s = sc(m);
      lock(A, m, 0, .33, 1.15);
      if (A.art('mark_3')) A.addFx(.35, u => { if (m.dead) return; const [tx, ty] = body(A, m); tether(A, 'mark_3', A.HAND[0] + 10, A.HAND[1], tx, ty, 0, .5 + u * .5, u); }, 0, 1);
      else A.addFx(.35, u => { if (m.dead) return; const [tx, ty] = body(A, m), c = A.ctx(); c.save(); c.lineCap = 'round'; c.globalAlpha = .4 + u * .6; c.lineWidth = 6 * u + 1; c.strokeStyle = O; c.beginPath(); c.moveTo(A.HAND[0] + 10, A.HAND[1]); c.lineTo(tx, ty); c.stroke(); c.lineWidth = 3 * u + .8; c.strokeStyle = '#ff3a3a'; c.stroke(); c.restore(); }, 0, 1);
      if (A.art('snipe_3')) { const [hx, hy] = A.HAND; A.addFx(.35, (u, t) => A.flip('snipe_3', hx + (x - hx) * u, hy + (y - hy) * u, u, 1, 1, (t * 6) % 1, Math.atan2(y - hy, x - hx))); }
      else A.proj('k_redArrow', A.HAND[0], A.HAND[1], x, y, .35, 0, .7);
      A.later(.35, () => {
        if (m.dead) return;
        streak(A, x, y, x + 160, y - 4, '#ff3a3a', 7, .25);
        A.punch(.06, x);
        if (A.art('mark_6')) A.addFx(6, (u, t) => { if (m.dead || m.hp <= 0) return; A.flip('mark_6', m.x - (m.reach || 0) * .5, A.GY + 1, u, s, (.75 + Math.sin(t * 6) * .2) * Math.min(1, (1 - u) * 8), t / .6); }, 0, 1);
        else A.addFx(6, (u, t) => { if (m.dead || m.hp <= 0) return; const c = A.ctx(), mx = m.x - (m.reach || 0) * .5; c.save(); c.globalAlpha = (.35 + Math.sin(t * 6) * .15) * Math.min(1, (1 - u) * 8); c.lineWidth = 3; c.strokeStyle = '#ff3a3a'; c.setLineDash([8, 6]); c.lineDashOffset = -t * 30; c.beginPath(); c.ellipse(mx, A.GY + 1, 34 * s, 8 * s, 0, 0, 7); c.stroke(); c.restore(); }, 0, 1);
      });
    },
    grove: (A, d) => {
      const f = d.targets || [];
      A.hitStop(.1); A.shake(.65); A.punch(.16, A.HX + 200); A.flash('#e0ffc0', .22);
      const x0 = A.HX + 20, x1 = Math.min(A.W - 10, Math.max(x0 + 200, ...f.map(m => m.x)) + 50);
      if (A.art('grove_9')) { const M = A.sk('grove_9'); A.addFx(.95, u => stretch(A, 'grove_9', x0, x1, A.GY + 6 - M.h / 2, u)); }
      else A.addFx(.95, (u, t) => {
        const c = A.ctx(), g = Math.min(1, t / .18), al = u > .6 ? (1 - u) / .4 : 1, hh = 85 * (1 - (1 - g) ** 3);
        c.save(); c.globalAlpha = al; c.lineCap = 'round';
        for (const [w, col] of [[22, O], [16, '#8a5a2a'], [5, '#b88a5a']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(x0, A.GY + 6); c.bezierCurveTo(x0 + 60, A.GY - hh, x1 - 60, A.GY - hh, x1, A.GY + 6); c.stroke(); }
        c.fillStyle = '#d8f0a0'; c.strokeStyle = O; c.lineWidth = 2.5;
        for (let i = 1; i < 8; i++) { const v = i / 8, bx = (1 - v) ** 3 * x0 + 3 * (1 - v) ** 2 * v * (x0 + 60) + 3 * (1 - v) * v * v * (x1 - 60) + v ** 3 * x1, by = (1 - v) ** 3 * (A.GY + 6) + 3 * (1 - v) ** 2 * v * (A.GY - hh) + 3 * (1 - v) * v * v * (A.GY - hh) + v ** 3 * (A.GY + 6) - 10; c.beginPath(); c.moveTo(bx - 5, by); c.lineTo(bx, by - 14); c.lineTo(bx + 5, by); c.closePath(); c.fill(); c.stroke(); }
        c.restore();
      });
      for (const m of f.slice(0, 6)) {
        const x = m.x, [bx, by] = body(A, m), s = sc(m);
        if (A.art('grove_8')) { const M = A.sk('grove_8'), k = m.chapter ? 1.5 : 1; A.addFx(1.8, (u, t) => A.flip('grove_8', x, A.GY + 4 - M.h * k / 2, u, k, u > .8 ? (1 - u) * 5 : 1, Math.min(.99, t / .3))); }
        else A.addFx(1.8, (u, t) => A.spr('a_roots', x, A.GY + 4, 0, Math.min(1, t * 7) * (m.chapter ? 1 : .65), u > .8 ? (1 - u) * 5 : 1));
        vines(A, m, 2, 1.2);
        spike(A, bx, by, '#9be07a', 56 * s, .3, 6);
        A.burst(x, A.GY - 6, '#8a5a2a', 7, 180, 4.5); fling(A, 'k_leaf', bx, by, 4, 120, .7, .5);
        A.decal(x, '#5a3a1a', 2, 46 * s);
      }
    },
    comet: (A, d) => {
      const m = d.m; if (!m) return;
      const [x, y] = body(A, m), s = sc(m), sx = x + 260, sy = -90;
      lock(A, m, 0, .5, 1.3);
      A.addFx(.6, (u, t) => {
        const e = u * u, cx = sx + (x - sx) * e, cy = sy + (y - sy) * e, c = A.ctx();
        c.save(); c.globalAlpha = .4 + u * .5; c.fillStyle = '#2b1d2f'; c.beginPath(); c.ellipse(m.x, A.GY + 2, 20 + u * 40, 5 + u * 8, 0, 0, 7); c.fill(); c.restore();
        for (let i = 1; i <= 4; i++) { const v = Math.max(0, e - i * .06); c.save(); c.translate(sx + (x - sx) * v + Math.sin(t * 20 + i) * 6, sy + (y - sy) * v); c.globalAlpha = 1 - i * .2; spath(c, 8 - i, 4, .25); c.fillStyle = i % 2 ? '#fff3a0' : '#bff4ff'; c.fill(); c.restore(); }
        if (A.art('comet_0')) { const M = A.sk('comet_0'), k = .4 * s; mirror(A, 'comet_0', cx + M.w * k * .3, cy - M.h * k * .3, u * .85, k, Math.min(1, u * 5), u); }
        else A.spr('x_comet', cx, cy, .35, (.45 + u * .15) * s, Math.min(1, u * 5));
      });
      A.later(.6, () => {
        A.hitStop(.12); A.punch(.2, x); A.shake(.75); A.flash('#e8fbff', .35);
        if (A.art('comet_10')) A.addFx(.7, u => A.flip('comet_10', x, y, u, s));
        else A.addFx(.7, u => A.spr('x_cometBlast', x, y, 0, (.35 + u * .55) * s, 1 - u * u));
        spike(A, x, y, '#bff4ff', 100 * s, .35, 10); spike(A, x, y, '#fff3a0', 60 * s, .3, 5);
        A.ring(x, y, '#8ae8ff', 20, 170 * s, .5, 10); A.ring(x, A.GY, '#ffffff', 10, 120, .45, 6);
        A.burst(x, y, '#bff4ff', 12, 280, 5, .7); A.burst(x, y, '#fff3a0', 8, 220, 4); A.decal(m.x, '#4ac0ff', 1.6, 70 * s);
        A.foes().filter(o => o !== m).slice(0, 4).forEach(o => {
          const [ox, oy] = body(A, o);
          if (A.art('comet_6')) A.addFx(.22, u => A.flip('comet_6', x + (ox - x) * u, y + (oy - y) * u - Math.sin(u * Math.PI) * 40, u, .6, 1, u, Math.atan2(oy - y - Math.cos(u * Math.PI) * Math.PI * 40, ox - x) - .6));
          else A.proj('s_star', x, y, ox, oy, .22, 40, .5, 12);
          lock(A, o, .2, .2, .8);
        });
      });
    },
    bloom: (A, d) => {
      const x = A.HX + 210, y = A.GY - 70, f = d.targets || [];
      A.hitStop(.1); A.punch(.16, x); A.shake(.6); A.flash('#ffe0f4', .25);
      if (A.art('bloom_7')) A.addFx(1.5, (u, t) => A.flip('bloom_7', x, y, u, .4 + (1 - (1 - Math.min(1, u * 4)) ** 3) * .8, fade(u, .05, .7), Math.min(.99, u * 3), t * .5));
      else A.addFx(1.5, (u, t) => A.spr('x_flower', x, y, t * .5, .15 + (1 - (1 - Math.min(1, u * 4)) ** 3) * .5, fade(u, .05, .7)));
      A.ring(x, y, '#ff8ac8', 20, 260, .55, 10); A.ring(x, y, '#b8f07a', 10, 180, .45, 6);
      fling(A, 'k_petal', x, y, 10, 260, .9, .55); if (A.art('bloom_5')) A.addFx(.9, u => A.flip('bloom_5', x, y, u)); else fling(A, 'x_pollen', x, y, 3, 160, .9, .7);
      spike(A, x, y, '#ffd0ec', 90, .3, 8);
      f.slice(0, 6).forEach((m, i) => {
        const [bx, by] = body(A, m), s = sc(m);
        if (A.art('bloom_8')) A.addFx(.55, u => A.flip('bloom_8', bx, by, u, s), .12 + i * .04);
        else A.addFx(.55, u => A.spr('x_poisonPop', bx, by, 0, (.25 + u * .4) * s, 1 - u), .12 + i * .04);
        spike(A, bx, by, '#8ae04a', 44 * s, .25, 6, .12 + i * .04); bubbles(A, bx, by, 5, .9, '#8ae04a', .15);
      });
    }
  };

  fxAdd({
    CRIT: Object.fromEntries([...ARCH].map(id => [id, (A, d) => { if (d.m && d.m.mark > 0) heavy(A, d.m); }])),
    FX: SPR,
    RANGED: { shot: 'k_arrow', nock: 'k_venomArrow', thorn: 'k_bramble', snipe: 'k_redArrow', vine: 'k_vineShot', falcon: 'x_falconArrow', thornvolley: 'x_thorn' },
    WIND,
    HIT,
    CORE,
    CAST,
    ADV,
    CASTANIM: { pierce: 'attack', volley: 'attack', comet: 'attack', hawk: 'cast', fox: 'cast', grove: 'cast', bloom: 'cast' }
  });
}
