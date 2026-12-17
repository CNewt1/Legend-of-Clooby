{
  const { S, E, F, L, G: grp, fluff, star, aura, flame, sparkle } = Art.h; const { O } = Art;
  const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a);
  const fade = (u, a = .1, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const FIRE = ['#fffbe0', '#ffd24a', '#ff8a2e', '#ff5a2e'], ICE = ['#ffffff', '#bff4ff', '#7fd8ff', '#e8fbff'], ZAP = ['#fffbe0', '#ffe23a', '#8ae8ff'], ROCK = ['#8a6a5a', '#b08a6a', '#6a4a3a'];
  const scl = m => m.chapter ? 1.6 : m.sc || 1;
  const pos = (A, m) => { const [x, y] = A.mpos(m); return [x, y, scl(m)]; };
  const hasBurn = m => !!(m.dots && m.dots.some(q => q.kind === 'burn'));
  const fresh = (A, k) => { let b = null, bt = .16; for (const m of A.foes()) for (const q of m.dots || []) if (q.kind === k && q.max - q.t < bt) { bt = q.max - q.t; b = m; } return b; };
  const coreKw = () => { const c = typeof peek === 'function' && peek().G.s.load ? peek().G.s.load.core : ''; return ({ cinder: 'burn', pyre: 'burn', firepillar: 'burn', ember: 'burn', glacier: 'chill' })[c] || 'shock'; };
  const KWC = { burn: FIRE, chill: ICE, shock: ZAP };
  const half = (A, n) => A.reduce() ? Math.ceil(n / 2) : n;

  const zig = (x0, y0, x1, y1, n = 6, a = 12) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, p = [[x0, y0]]; for (let i = 1; i < n; i++) { const u = i / n, o = rnd(-a, a); p.push([x0 + dx * u + nx * o, y0 + dy * u + ny * o]); } p.push([x1, y1]); return p; };
  const forks = (pts, n, len) => { const out = []; for (let i = 0; i < n; i++) { const p = pts[1 + Math.floor(Math.random() * (pts.length - 2))], a = rnd(0, TAU); out.push(zig(p[0], p[1], p[0] + Math.cos(a) * len, p[1] + Math.abs(Math.sin(a)) * len * .8, 3, len * .25)); } return out; };
  const line = (c, polys, cols, al) => { c.save(); c.globalAlpha = Math.max(0, al); c.lineJoin = c.lineCap = 'round'; for (const [w, col] of cols) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (const p of polys) { c.moveTo(p[0][0], p[0][1]); for (const q of p) c.lineTo(q[0], q[1]); } c.stroke(); } c.restore(); };
  const zap = (A, pts, d = .3, s = 1, col = '#ffe23a', delay = 0, nf = 0) => {
    const fk = nf ? forks(pts, nf, 26 * s) : [], a = [pts, ...fk], b = a.map(p => p.map((q, i) => i && i < p.length - 1 ? [q[0] + rnd(-5, 5), q[1] + rnd(-5, 5)] : q));
    if (col === '#ffe23a' && A.art('chain_7')) { const p0 = pts[0], p1 = pts[pts.length - 1], l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), M = A.sk('chain_7'); A.addFx(d, u => { const c = A.ctx(); c.save(); c.translate((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2); c.rotate(Math.atan2(p1[1] - p0[1], p1[0] - p0[0])); c.scale(l / M.w, s); A.flip('chain_7', 0, 0, 0, 1, u < .6 ? 1 : (1 - u) / .4, u); c.restore(); }, delay); return; }
    A.addFx(d, (u, t) => line(A.ctx(), (t * 40 | 0) % 2 ? b : a, [[8 * s, O], [4.5 * s, col], [1.8 * s, '#fff']], u < .6 ? 1 : (1 - u) / .4), delay);
  };
  const arcs = (A, x, y, n, r, d = .22, col = '#ffe23a') => { if (col === '#ffe23a' && A.art('spark_3')) { const M = A.sk('spark_3'), q = r / M.w; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.4, .4); A.addFx(d, u => A.flip('spark_3', x + Math.cos(a) * r / 2, y + Math.sin(a) * r / 2, u, q, 1, u, a), 0, 1); } return; } const P = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.4, .4); P.push(zig(x, y, x + Math.cos(a) * r * rnd(.7, 1.2), y + Math.sin(a) * r * rnd(.7, 1.2), 3, r * .2)); } A.addFx(d, u => line(A.ctx(), P, [[5, O], [2.6, col], [1, '#fff']], 1 - u), 0, 1); };
  const pop = (A, x, y, r, col = '#fff', d = .16, n = 8, delay = 0) => A.art('spark_1') ? A.addFx(d, u => A.flip('spark_1', x, y, u, r / 13), delay) : A.addFx(d, u => { const c = A.ctx(), R = r * (.45 + u * .75); c.save(); c.globalAlpha = 1 - u * u; c.translate(x, y); c.rotate(n * .2); c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? R * .34 : R; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = O; c.stroke(); c.fillStyle = col; c.fill(); c.beginPath(); c.arc(0, 0, R * .3, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.restore(); }, delay);
  const shards = (A, x, y, n, cols, sp = 160, sz = 5, d = .55, g = 420, delay = 0) => {
    if (cols === ICE && A.art('frost_5')) { const q = sp / 130 * Math.sqrt(sz / 4); A.addFx(d, u => A.flip('frost_5', x, y + 12 * q * u, u, q), delay); return; }
    const P = []; for (let i = 0, k = half(A, n); i < k; i++) { const a = rnd(0, TAU), v = sp * rnd(.5, 1.1); P.push([Math.cos(a) * v, Math.sin(a) * v - sp * .45, rnd(0, TAU), rnd(-12, 12), sz * rnd(.7, 1.3), cols[i % cols.length]]); }
    A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u * u; c.strokeStyle = O; c.lineWidth = 2; c.lineJoin = 'round'; for (const [vx, vy, r0, w, s, col] of P) { const px = x + vx * t, py = y + vy * t + g * t * t, r = r0 + w * t; c.fillStyle = col; c.beginPath(); c.moveTo(px + Math.cos(r) * s * 1.7, py + Math.sin(r) * s * 1.7); c.lineTo(px + Math.cos(r + 2.5) * s * .7, py + Math.sin(r + 2.5) * s * .7); c.lineTo(px + Math.cos(r - 2.5) * s * .7, py + Math.sin(r - 2.5) * s * .7); c.closePath(); c.stroke(); c.fill(); } c.restore(); }, delay);
  };
  const embers = (A, x, y, n, sp = 30, d = .8, rise = 80, cols = FIRE, delay = 0) => {
    if (cols === FIRE && A.art('cinder_4')) { const q = Math.max(sp, rise) / 80; A.addFx(d, u => A.flip('cinder_4', x, y - rise * .45, u, q), delay, 1); return; }
    const P = []; for (let i = 0, k = half(A, n); i < k; i++) P.push([rnd(-sp, sp), rise * rnd(.6, 1.3), rnd(0, TAU), rnd(2, 3.6), cols[1 + i % (cols.length - 1)]]);
    A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.strokeStyle = O; c.lineWidth = 1.5; for (const [ox, vy, ph, r, col] of P) { c.globalAlpha = 1 - u; c.fillStyle = col; c.beginPath(); c.arc(x + ox * (.4 + u) + Math.sin(t * 9 + ph) * 4, y - vy * u, r * (1 - u * .6), 0, TAU); c.stroke(); c.fill(); } c.restore(); }, delay, 1);
  };
  const smoke = (A, x, y, n, sp = 30, d = .9, delay = 0) => {
    if (A.art('cinder_7')) { const q = sp / 30; A.addFx(d, u => A.flip('cinder_7', x, y - 22 * q, u, q, .85), delay, 1); return; }
    const P = []; for (let i = 0, k = half(A, n); i < k; i++) P.push([rnd(-sp, sp), rnd(-6, 6), rnd(7, 13), rnd(30, 60)]);
    A.addFx(d, u => { const c = A.ctx(); c.save(); c.fillStyle = '#4a3a4a'; c.globalAlpha = .5 * (1 - u); for (const [ox, oy, r, vy] of P) { c.beginPath(); c.arc(x + ox * (.6 + u * .6), y + oy - vy * u, r * (.6 + u * .9), 0, TAU); c.fill(); } c.restore(); }, delay, 1);
  };
  const dim = (A, d, col = '#1a1430', a = .3, delay = 0) => A.addFx(d, u => { const c = A.ctx(); c.save(); c.globalAlpha = a * fade(u, .15, .7); c.fillStyle = col; c.fillRect(0, 0, A.W, A.H); c.restore(); }, delay, 1);
  const tongue = (c, x, y, h, w) => { c.beginPath(); c.moveTo(x - w, y); c.bezierCurveTo(x - w, y - h * .45, x - w * .35, y - h * .6, x, y - h); c.bezierCurveTo(x + w * .35, y - h * .6, x + w, y - h * .45, x + w, y); c.closePath(); };
  const fireT = (c, x, y, h, w) => { tongue(c, x, y, h, w); c.fillStyle = '#ff5a2e'; c.fill(); c.lineWidth = 3; c.strokeStyle = O; c.stroke(); tongue(c, x, y, h * .72, w * .62); c.fillStyle = '#ffb02e'; c.fill(); tongue(c, x, y, h * .4, w * .32); c.fillStyle = '#fffbe0'; c.fill(); };
  const burnOn = (A, m, n = 2, d = .8, delay = 0) => { const P = []; for (let i = 0; i < n; i++) P.push([rnd(-14, 14), rnd(0, TAU), rnd(14, 22)]); if (A.art('cinder_6')) { const M = A.sk('cinder_6'); A.addFx(d, u => { if (m.dead) return; const [x, y, s] = pos(A, m); for (const [ox, , h] of P) { const q = h * s * 1.4 / M.h; A.flip('cinder_6', x + ox * s, y + 6 * s - M.h * q / 2, u, q, fade(u, .1, .8)); } }, delay); return; } A.addFx(d, (u, t) => { if (m.dead) return; const [x, y, s] = pos(A, m), c = A.ctx(); c.save(); c.globalAlpha = fade(u, .15, .6); for (const [ox, ph, h] of P) fireT(c, x + ox * s, y + 6 * s, h * s * (1 + Math.sin(t * 18 + ph) * .15) * Math.min(1, u * 6), 6 * s); c.restore(); }, delay); };
  const gather = (A, x, y, cols, d = .1, n = 4, r = 30) => {
    const P = []; for (let i = 0; i < n; i++) P.push([rnd(0, TAU), r * rnd(.7, 1.2), cols[(i + 1) % cols.length]]);
    if (cols !== ICE && A.art('spark_0')) A.addFx(d, u => A.flip('spark_0', x, y, u, r / 30), 0, 1);
    else A.addFx(d, u => { const c = A.ctx(), k = 1 - u * u; c.save(); c.strokeStyle = O; c.lineWidth = 2; c.globalAlpha = .5 + u * .5; for (const [a, rr, col] of P) { c.fillStyle = col; c.beginPath(); c.arc(x + Math.cos(a + u * 2) * rr * k, y + Math.sin(a + u * 2) * rr * k, 3, 0, TAU); c.stroke(); c.fill(); } c.restore(); }, 0, 1);
    pop(A, x, y, 13, cols[0], .12, 4, d * .7);
  };
  const charge = (A, cols, d, storm) => {
    const [x, y] = A.HAND; A.glow(x, y - 4, cols[1] + 'cc', 34, d + .05); gather(A, x, y - 4, cols, d * .9, 6, 40);
    if (cols !== ICE && A.art('chain_0')) A.addFx(d, u => A.flip('chain_0', x, y - 4, u, .7 + u * .3, 1, u));
    else A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.translate(x, y - 4); c.rotate(t * 8); c.globalAlpha = .9; c.lineWidth = 3; c.strokeStyle = O; c.fillStyle = cols[1]; const R = 6 + u * 9; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke(); c.fill(); c.fillStyle = cols[0]; c.beginPath(); c.arc(0, 0, R * .5, 0, TAU); c.fill(); c.restore(); if (storm && (t * 30 | 0) % 3 === 0) { const a = rnd(0, TAU); line(c, [zig(x, y - 4, x + Math.cos(a) * 24, y - 4 + Math.sin(a) * 24, 3, 5)], [[4, O], [2, '#ffe23a']], 1); } });
  };
  const detonate = (A, x, y, s = 1) => {
    if (A.art('pyre_11')) A.addFx(.45, u => A.flip('pyre_11', x, y, u, s)); else A.addFx(.45, u => A.spr('k_mFlare', x, y, u * .6, (.22 + Math.sqrt(u) * .5) * s, u < .55 ? 1 : (1 - u) / .45));
    pop(A, x, y, 36 * s, '#fffbe0', .14, 8); A.ring(x, y, '#ff8a2e', 10, 72 * s, .4, 7); A.glow(x, y, '#ffb02ecc', 70 * s, .35);
    A.burst(x, y, '#ff8a2e', 10, 230, 4.5, .6); embers(A, x, y, 8, 34 * s); smoke(A, x, y - 12, 4, 34 * s);
  };
  const quakeRing = (A, x, col, r1, d = .5, w = 7, delay = 0) => (col === '#ff8a2e' || col === '#b08a6a') && A.art('golem_5') ? A.addFx(d, u => { const c = A.ctx(), k = r1 * 2.1 / A.sk('golem_5').w; c.save(); c.translate(x, A.GY); c.scale(k, k * .6); A.flip('golem_5', 0, 0, u); c.restore(); }, delay, 1) : A.addFx(d, u => { const c = A.ctx(), r = 10 + (r1 - 10) * Math.sqrt(u); c.save(); c.globalAlpha = 1 - u; c.lineWidth = w * (1 - u) + 3; c.strokeStyle = O; c.beginPath(); c.ellipse(x, A.GY, r, r * .28, 0, 0, TAU); c.stroke(); c.lineWidth = w * (1 - u) + 1; c.strokeStyle = col; c.stroke(); c.restore(); }, delay, 1);

  const ICON = {
    glacier: () => aura(32, 34, 31, '#ffffff', '#9fe8ff') + F(E(32, 55, 28, 7), '#5ab8e8', .6) + L(E(32, 55, 24, 5.5), 2.5, '#e8fbff', .9) +
      [[17, 57, -24, 30], [47, 57, 22, 32], [32, 59, 0, 50]].map(([x, y, r, h]) => grp(`translate(${x} ${y}) rotate(${r})`, S(`M-7 0L-2 -${h - 5}L1 -${h}L4 -${h - 6}L8 0Z`, '#9fe8ff', { w: 3, s: 3, lc: '#ffffff', sc: '#3a98d8' }) + L(`M1 -${h - 5}L1 -5`, 1.8, '#fff', .85))).join('') +
      S('M8 40L13 34L15 41Z', '#bff4ff', { w: 2, s: 1 }) + S('M54 38L59 33L58 41Z', '#bff4ff', { w: 2, s: 1 }) + sparkle(11, 16, 5, '#fff') + sparkle(53, 14, 4.5, '#e8fbff') + sparkle(43, 6, 3, '#fff')
  };

  const FX = {
    mBolt: aura(0, 0, 30, '#fffbe0', '#8ae8ff') + S('M-34 -2L-12 -10L-14 -3L8 -11L5 -3L34 0L2 6L5 0L-16 7L-12 1Z', '#ffe23a', { w: 3, s: 2, lc: '#fffbe0', sc: '#e0a020' }) + sparkle(32, 0, 9, '#fff'),
    mShard: aura(0, 0, 28, '#ffffff', '#9fe8ff') + S('M-12 -3L-30 -8L-20 0L-30 8L-12 3Z', '#bff4ff', { w: 2.5, s: 2 }) + S('M-18 0L-4 -11L28 0L-4 11Z', '#9fe8ff', { w: 3, s: 3, lc: '#ffffff', sc: '#3a98d8' }) + L('M-14 0L24 0', 2, '#fff', .9) + sparkle(-4, -12, 5, '#fff'),
    mFire: aura(0, 0, 32, '#fff3c0', '#ff7a2e') + grp('translate(-2 0) rotate(-90)', flame(0, 0, 44, 15, '#ff5a2e', '#ffd24a')) + S(E(6, 0, 12, 11), '#ff8a2e', { w: 3, s: 3, lc: '#ffd24a', sc: '#d83a1e' }) + F(E(9, -2, 6, 5), '#fffbe0'),
    mMagma: aura(0, 0, 30, '#ffe27a', '#ff5a2e') + grp('translate(-10 0) rotate(-90)', flame(0, 0, 34, 12, '#ff5a2e', '#ffd24a')) + S('M-14 -10L8 -14L19 -2L11 12L-10 11L-18 0Z', '#5a2a2e', { w: 3.5, s: 3, sc: '#3a1a1e', lc: '#8a4a3a' }) + L('M-10 -2L-2 2L7 -7M-2 2L3 9M7 -7L13 -3', 3.5, '#ffb02e') + L('M-10 -2L-2 2L7 -7', 1.4, '#fffbe0'),
    mGlob: S(E(0, 0, 10, 9), '#ff8a2e', { w: 3, s: 3, lc: '#ffd24a', sc: '#d83a1e' }) + F(E(3, -3, 3.5), '#fffbe0'),
    mLance: aura(0, 0, 36, '#e8fbff', '#8ae8ff') + S('M-46 -3L18 -5L42 0L18 5L-46 3Z', '#bff4ff', { w: 3, s: 2, lc: '#ffffff', sc: '#5ab8e8' }) + L('M-40 0L36 0', 2, '#fff') + L('M-30 -8L-18 -2L-6 -9L6 -2L18 -8', 2.5, '#ffe23a') + sparkle(40, 0, 10, '#fff'),
    mSpike: S('M-11 0L-3 -64L1 -74L6 -62L12 0Z', '#9fe8ff', { w: 3.5, s: 4, lc: '#ffffff', sc: '#3a98d8' }) + L('M1 -68L1 -8', 2.2, '#fff', .8) + L('M-6 -20L4 -30', 1.6, '#e8fbff', .8),
    mRune: L(E(0, 0, 46, 13), 8, O) + L(E(0, 0, 46, 13), 4.5, '#7fd8ff') + L(E(0, 0, 32, 9), 3, '#e8fbff', .9) + [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * TAU, x = Math.cos(a) * 39, y = Math.sin(a) * 11; return S(star(x, y, 5, 2, 4, 0), '#e8fbff', { w: 2, s: 1 }); }).join('') + F(E(0, 0, 30, 8), '#bff4ff', .3),
    mFlare: aura(0, 0, 74, '#fffbe0', '#ff8a2e') + S(fluff(0, 0, 48, 48, 12, .24), '#ff7a2e', { s: 8, sc: '#e0421e', lc: '#ffd24a' }) + S(star(0, 0, 32, 13, 8, 0), '#ffd24a', { w: 3, s: 3, lc: '#fffbe0' }) + F(E(0, 0, 10), '#fffbe0'),
    mPortal: aura(0, 0, 110, '#ffb080', '#8a2a4a') + S(fluff(0, 0, 80, 26, 16, .22), '#ff6a2e', { s: 6, sc: '#c8321e', lc: '#ffd24a' }) + F(E(0, 2, 62, 17), '#2b1430') + F(E(0, 2, 46, 11), '#5a2050') + sparkle(-30, 2, 4, '#ffd24a') + sparkle(22, 6, 3, '#fff3c0') + sparkle(6, -2, 3.5, '#ffb02e')
  };

  const RANGED = { spark: 'k_mBolt', frost: 'k_mShard', scorch: 'k_mFire', magma: 'k_mMagma', arclance: 'k_mLance' };

  const bw = cols => (A, d) => gather(A, A.HAND[0], A.HAND[1], cols, Math.max(.06, d.dur * .2));
  const cw = (cols, storm) => (A, d) => charge(A, cols, Math.max(.12, d.dur), storm);
  const WIND = {
    spark: bw(ZAP), frost: bw(ICE), scorch: bw(FIRE), jolt: bw(ZAP), magma: bw(FIRE), arclance: bw(['#ffffff', '#8ae8ff', '#ffe23a']),
    wisp: (A, d) => bw(KWC[coreKw()])(A, d),
    chain: cw(ZAP, 1), tempest: cw(['#e8e0ff', '#a08ae0', '#ffe23a'], 1), thunderclap: cw(ZAP, 1),
    cinder: cw(FIRE), pyre: cw(FIRE), firepillar: cw(FIRE), glacier: cw(ICE)
  };

  const noop = () => { };
  const HIT = {
    spark: (A, d) => { const [x, y, s] = pos(A, d.m); pop(A, x, y, 20 * s, '#fff27a', .14, 6); arcs(A, x, y, 3, 26 * s); A.burst(x, y, '#ffe23a', 5, 120, 3, .35); A.shake(.06); },
    frost: (A, d) => { const m = d.m, [x, y, s] = pos(A, m); pop(A, x, y, 20 * s, '#e8fbff', .14, 6); shards(A, x, y, 7, ICE, 150, 5); A.ring(x, y, '#9fe8ff', 6, 32 * s, .3, 4); if (A.art('frost_3')) A.addFx(.88, u => A.flip('frost_3', m.x, A.GY - 14, u, s), 0, 1); else A.addFx(.9, u => A.spr('s_chill', m.x, A.GY - 6, 0, .45 * s, 1 - u), 0, 1); A.shake(.05); },
    wisp: (A, d) => { const k = coreKw(), cols = KWC[k], [x, y, s] = pos(A, d.m); pop(A, x, y, 18 * s, cols[1], .14, 5); A.ring(x, y, cols[2], 6, 30 * s, .28, 4); if (k === 'burn') embers(A, x, y, 5, 16); else if (k === 'chill') shards(A, x, y, 5, ICE, 130, 4); else arcs(A, x, y, 3, 22 * s); A.shake(.05); },
    scorch: (A, d) => { const m = d.m, [x, y, s] = pos(A, m); pop(A, x, y, 22 * s, '#ffd24a', .14, 7); if (A.art('scorch_8')) A.addFx(.3, u => A.flip('scorch_8', x, y, u, s)); else A.addFx(.3, u => A.spr('k_mFlare', x, y, 0, (.12 + u * .18) * s, 1 - u)); embers(A, x, y, 6, 20 * s, .7, 60); smoke(A, x, y - 8, 3, 16, .7); burnOn(A, m, 2, .7); A.shake(.07); },
    jolt: (A, d) => { const [x, y, s] = pos(A, d.m); pop(A, x, y, 22 * s, '#fff27a', .14, 6); arcs(A, x, y, 4, 28 * s); A.ring(x, y, '#8ae8ff', 6, 34 * s, .28, 4); A.burst(x, y, '#ffe23a', 4, 120, 3, .35); A.shake(.07); },
    magma: (A, d) => { const m = d.m, [x, y, s] = pos(A, m); pop(A, x, y, 24 * s, '#ffb02e', .14, 7); shards(A, x, y, 7, ['#ff8a2e', '#ffd24a', '#5a2a2e'], 150, 5, .6, 520); embers(A, x, y, 5, 18 * s, .7, 60); smoke(A, x, y - 6, 3, 18, .8); burnOn(A, m, 1, .7); A.shake(.08); },
    arclance: (A, d) => { const [x, y, s] = pos(A, d.m); pop(A, x, y, 24 * s, '#e8fbff', .14, 4); arcs(A, x, y, 3, 30 * s, .22, '#8ae8ff'); A.ring(x, y, '#ffe23a', 6, 34 * s, .28, 4); A.shake(.07); },
    golem: (A, d) => {
      const [x, , s] = pos(A, d.m);
      if (A.art('golem_9')) { A.addFx(.3, u => A.flip('golem_9', x - 8, A.GY - 20, u, s)); A.addFx(.5, u => A.flip('golem_7', x + 10 + u * 10, A.GY - 13, u, s), 0, 1); shards(A, x, A.GY - 8, 5, ROCK, 120, 4, .5); A.shake(.1); return; }
      A.addFx(.3, u => A.spr('s_smash', x - 8, A.GY - 20, u, (.25 + u * .25) * s, 1 - u)); shards(A, x, A.GY - 8, 5, ROCK, 120, 4, .5); A.addFx(.5, u => A.spr('dust', x + u * 20, A.GY - 4 - u * 14, 0, .5 + u * .4, 1 - u), 0, 1); A.shake(.1); },
    chain: noop, tempest: noop, cinder: noop, glacier: noop, pyre: noop, firepillar: noop, thunderclap: noop
  };

  const CORE = {
    chain: (A, d) => {
      let prev = [A.HAND[0] + 6, A.HAND[1] - 10];
      for (let i = 0; i < 4; i++) A.later(i * .12, () => {
        const a = A.foes(); if (!a.length) return; const t = a[i % a.length], [x, y, s] = pos(A, t), p = prev; prev = [x, y];
        zap(A, zig(p[0], p[1], x, y, 8, 14), .34, 1.1 + i * .12, i % 2 ? '#8ae8ff' : '#ffe23a', 0, 2);
        pop(A, x, y, (22 + i * 4) * s, '#fff27a', .16, 6); A.glow(x, y, '#fff27acc', 40 * s, .22); A.burst(x, y, '#ffe23a', 5, 150, 3, .4); arcs(A, x, y, 3, 26 * s);
        if (!i) A.hitStop(.05); A.shake(.2 + i * .04);
        if (i === 3) { A.ring(x, y, '#8ae8ff', 8, 56 * s, .35, 6); A.hitStop(.04); }
      });
    },
    cinder: (A, d) => {
      const x0 = A.HX + 40, T = []; for (let i = 0; i < 11; i++) T.push([-56 + i * 6 + rnd(-3, 3), rnd(40, 82) * (1 - Math.abs(i - 6) / 14), rnd(0, TAU), rnd(9, 13)]);
      if (A.art('cinder_5')) A.addFx(1.05, u => { const c = A.ctx(), X = x0 + u * 380; c.save(); c.beginPath(); c.rect(x0 - 24, 0, A.W, A.H); c.clip(); A.flip('cinder_5', X - 171, A.GY + 2 - 47, u, 1, u > .85 ? (1 - u) / .15 : 1); c.restore(); });
      else A.addFx(1.05, (u, t) => {
        const c = A.ctx(), X = x0 + u * 380, al = u > .85 ? (1 - u) / .15 : 1, gy = A.GY + 2;
        c.save(); c.globalAlpha = .35 * al; c.fillStyle = '#3a1a1e'; c.beginPath(); c.ellipse((x0 + X) / 2 - 20, gy, Math.max(4, (X - x0) / 2), 7, 0, 0, TAU); c.fill();
        c.globalAlpha = al; for (const [ox, h, ph, w] of T) fireT(c, X + ox, gy, h * (1 + Math.sin(t * 22 + ph) * .12) * Math.min(1, u * 8), w); c.restore();
      });
      embers(A, x0 + 190, A.GY - 30, 14, 190, 1.1, 90);
      const hit = new Set();
      for (const m of d.targets || []) A.later(Math.max(0, m.x - A.HX - 40) / 380, () => {
        const [x, y, s] = pos(A, m); pop(A, x, y, 24 * s, '#ffd24a', .15, 7); A.glow(x, y, '#ff8a2ecc', 44 * s, .25); smoke(A, x, y - 20, 3, 20, .8); burnOn(A, m, 2, .8);
        if (!hit.size) { A.hitStop(.045); A.shake(.25); } hit.add(m);
      });
    },
    glacier: (A, d) => {
      (d.targets || []).forEach((m, i) => {
        const x = m.x, [, y, s] = pos(A, m), t0 = .15 + i * .06, fz = m.frz > 0, sp = [[0, 0, 1], [-16, -.38, .72], [15, .34, .78], [-7, -.14, .55], [8, .16, .6]].slice(0, fz ? 5 : 4);
        const art = A.art('glacier_4');
        if (art) A.addFx(t0 + .55, (u, t) => A.flip('glacier_4', x, A.GY + 2, u, s * Math.min(1, .3 + t / t0 * .7) * 1.1, t < t0 ? .95 : .95 * (1 - (t - t0) / .55), Math.min(1, t / (t0 + .55))));
        else A.addFx(t0 + .55, (u, t) => A.spr('k_mRune', x, A.GY + 2, 0, .55 * s * Math.min(1, .3 + t / t0 * .7), t < t0 ? .95 : .95 * (1 - (t - t0) / .55), .55 * s * Math.min(1, .3 + t / t0 * .7) * 1.3));
        A.later(t0, () => {
          const k = fz ? 1.25 : 1;
          if (art) A.addFx(.7, u => A.flip('glacier_10', x, A.GY + 6 - 30 * s * k, u, s * k));
          else A.addFx(.7, u => { const g = u < .08 ? u / .08 * 1.2 : u < .16 ? 1.2 - (u - .08) / .08 * .2 : 1, al = u > .72 ? (1 - u) / .28 : 1; for (const [ox, r, h] of sp) A.spr('k_mSpike', x + ox * s, A.GY + 6, r, .62 * s * h * k * g, al, .62 * s * k * Math.min(1, g)); });
          pop(A, x, A.GY - 34 * s, 30 * s * k, '#e8fbff', .16, 6); A.glow(x, A.GY - 30, '#bff4ffcc', 56 * s, .3); shards(A, x, A.GY - 30 * s, fz ? 12 : 8, ICE, 190, 5.5);
          A.ring(x, A.GY - 30 * s, '#9fe8ff', 10, 50 * s * k, .35, 5); A.decal(x, '#bff4ff', 1.2, 44 * s);
          if (!i) { A.hitStop(.055); A.shake(.28); }
          if (fz) { A.flash('#e8fbff', .18); A.hitStop(.07); }
          A.later(.5, () => shards(A, x, A.GY - 26 * s, 6, ICE, 110, 4.5, .5));
        });
      });
    },
    pyre: (A, d) => {
      const fm = d.m, [fx, fy, fs] = pos(A, fm), P = []; for (let i = 0; i < 9; i++) P.push([rnd(0, TAU), rnd(40, 70)]);
      A.glow(fx, fy, '#ff8a2ecc', 60 * fs, .32);
      if (A.art('pyre_4')) A.addFx(.3, u => A.flip('pyre_4', fx, fy, u, fs));
      else A.addFx(.3, (u, t) => { const c = A.ctx(); c.save(); c.strokeStyle = O; c.lineWidth = 2; for (const [a, r] of P) { const rr = r * (1 - u * .85) * fs, aa = a + u * 4; c.fillStyle = u > .5 ? '#ffd24a' : '#ff8a2e'; c.beginPath(); c.arc(fx + Math.cos(aa) * rr, fy + Math.sin(aa) * rr * .6, 3.5, 0, TAU); c.stroke(); c.fill(); } c.restore(); });
      const B = (d.targets || []).map(m => [m, hasBurn(m)]);
      A.later(.3, () => {
        let any = 0;
        for (const [m, b] of B) {
          if (m.dead) continue; const [x, y, s] = pos(A, m);
          if (A.art('pyre_8')) A.addFx(.5, u => A.flip('pyre_8', x, y, u, s)); else A.addFx(.5, u => A.spr('a_pyreBurst', x, y, u, (.22 + Math.sqrt(u) * .35) * s, 1 - u * u)); pop(A, x, y, 26 * s, '#ffd24a', .15, 7); embers(A, x, y, 5, 22 * s);
          if (b) { any = 1; detonate(A, x, y - 4, s * 1.1); }
        }
        A.hitStop(any ? .07 : .05); A.shake(any ? .35 : .26); if (any) A.flash('#ffb02e', .2);
      });
    },
    tempest: (A, d) => {
      dim(A, 1.9, '#1a1440', .28);
      if (A.art('tempest_5')) {
        A.addFx(1.9, (u, t) => A.flip('tempest_4', 280, 176, u, 1, .9 * fade(u, .15, .8), t / .4), 0, 1);
        A.addFx(1.9, (u, t) => A.flip('tempest_5', 280 + Math.sin(t * 2) * 8, 40 - (1 - Math.min(1, t * 4)) * 40, u, 1, Math.min(1, t * 4, (1 - u) * 6), t / .8));
        return;
      }
      A.addFx(1.9, (u, t) => A.spr('a_stormCloud', 280 + Math.sin(t * 2) * 8, 50 - (1 - Math.min(1, t * 4)) * 40, 0, .72, Math.min(1, t * 4, (1 - u) * 6)));
      A.addFx(1.9, (u, t) => { if (A.reduce()) return; const c = A.ctx(); c.save(); c.globalAlpha = .45 * fade(u, .15, .8); c.strokeStyle = '#bfd8ff'; c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i < 18; i++) { const x = 200 + (i * 47) % 170, y = 70 + ((t * 420 + i * 61) % 200); c.moveTo(x, y); c.lineTo(x - 4, y + 12); } c.stroke(); c.restore(); }, 0, 1);
    },
    firepillar: (A, d) => {
      for (const m of d.targets || []) { const x = m.x, s = scl(m); if (A.art('firepillar_4')) { A.addFx(.32, u => A.flip('firepillar_4', x, A.GY + 2, u, s * 1.2)); continue; } A.addFx(.32, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = .4 + u * .5; c.fillStyle = '#ff8a2e'; c.beginPath(); c.ellipse(x, A.GY + 2, 30 * s * (.5 + u * .5), 7 * s, 0, 0, TAU); c.fill(); c.strokeStyle = O; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x - 26 * s, A.GY + 2); c.lineTo(x - 8 * s, A.GY); c.lineTo(x, A.GY + 4); c.lineTo(x + 12 * s, A.GY); c.lineTo(x + 26 * s, A.GY + 3); c.stroke(); c.strokeStyle = '#ffd24a'; c.lineWidth = 1.6; c.stroke(); c.restore(); }); }
    }
  };

  const zapSky = (A, x, y, s = 1, x0) => zap(A, zig(x0 ?? x + rnd(-24, 24), -10, x, y, 9, 16), .3, s, '#ffe23a', 0, 2);
  const ADV = {
    jolt: (A, d) => { const [x, y, s] = pos(A, d.m); zapSky(A, x, y, 1); pop(A, x, y, 26 * s, '#fff27a', .15, 6); A.ring(x, A.GY, '#8ae8ff', 6, 40 * s, .3, 4); A.burst(x, y, '#ffe23a', 5, 140, 3, .4); A.glow(x, y, '#fff27acc', 40, .2); A.shake(.12); },
    tempest: (A, d) => {
      const [x, y, s] = pos(A, d.m); zap(A, zig((x + 280) / 2 + rnd(-20, 20), 66, x, y, 9, 16), .32, 1.3, '#ffe23a', 0, 2);
      A.glow(280, 52, '#fffbe0cc', 80, .15); pop(A, x, y, 28 * s, '#fff27a', .15, 6); arcs(A, x, y, 3, 28 * s); A.ring(x, A.GY, '#8ae8ff', 8, 46 * s, .32, 5); A.burst(x, y, '#ffe23a', 5, 150, 3, .4);
      A.hitStop(.03); A.shake(.22);
    },
    magmaSpread: (A, d) => { if (!d.from) return; const [x0, y0] = A.mpos(d.from), [x1, y1, s] = pos(A, d.m); A.proj('k_mGlob', x0, y0 - 8, x1, y1, .3, 36, .7, 10, () => { pop(A, x1, y1, 18 * s, '#ffb02e', .14, 6); embers(A, x1, y1, 4, 14); burnOn(A, d.m, 1, .6); }); embers(A, x0, y0, 3, 10, .4, 30); },
    arclance: (A, d) => { const [x, y, s] = pos(A, d.m), a = d.from ? A.mpos(d.from) : [x - 60, y - 10]; zap(A, zig(a[0], a[1], x, y, 7, 12), .28, 1, '#8ae8ff', 0, 1); pop(A, x, y, 22 * s, '#e8fbff', .14, 6); A.burst(x, y, '#8ae8ff', 4, 120, 3, .35); A.shake(.08); },
    firepillar: (A, d) => {
      let k = 0;
      for (const m of d.targets || []) {
        const x = m.x, [, y, s] = pos(A, m);
        if (A.art('firepillar_8')) A.addFx(.55, u => A.flip('firepillar_8', x, A.GY + 4 - 45 * s, u, s));
        else A.addFx(.55, (u, t) => A.spr('x_pillar', x, A.GY + 4, 0, (.3 + Math.min(1, u * 5) * .75) * .5 * s, fade(u, .08, .55), .46 * s * (1 + Math.sin(t * 30) * .04)));
        pop(A, x, A.GY - 10, 24 * s, '#ffd24a', .14, 7); A.glow(x, A.GY - 50, '#ff8a2ecc', 60 * s, .3); embers(A, x, A.GY - 20, 6, 16 * s, .8, 120); if (k++ < 3) smoke(A, x, A.GY - 80 * s, 3, 16, .8, .15);
      }
      A.hitStop(.035); A.shake(.26);
    },
    thunderclap: (A, d) => {
      const ts = d.targets || [], hx = A.HX, hy = A.GY - 60;
      A.flash('#e8fbff', .22); A.hitStop(.07); A.shake(.38);
      if (A.art('thunderclap_7')) A.addFx(.5, u => A.flip('thunderclap_7', A.HX + 200, A.GY - 10, u));
      else A.addFx(.5, u => A.spr('x_clap', A.HX + 200, A.GY - 10, 0, .4 + u * 1.2, 1 - u));
      const orbs = A.art('thunderclap_8');
      ts.forEach((m, i) => {
        const [x, y, s] = pos(A, m), n = Math.min(5, m.shock || 0);
        zapSky(A, x, y, 1.35, x - 10); pop(A, x, y, 32 * s, '#fff27a', .16, 8); quakeRing(A, x, '#ffe23a', 70 * s, .5, 8); quakeRing(A, x, '#8ae8ff', 46 * s, .4, 5, .06); A.burst(x, y, '#ffe23a', 6, 170, 3.5, .45);
        if (n && orbs) A.addFx(.6, u => { const e = u * u; A.flip('thunderclap_8', x + (hx - x) * e, y + (hy - y) * e - Math.sin(u * Math.PI) * 50, u, .8 + n * .1); }, .1);
        else if (n) { const P = []; for (let j = 0; j < n; j++) P.push([rnd(-14, 14), rnd(-14, 10), j * .04]); A.addFx(.6, u => { const c = A.ctx(); c.save(); c.strokeStyle = O; c.lineWidth = 2; for (const [ox, oy, dl] of P) { const v = Math.max(0, Math.min(1, (u - dl) / .7)), e = v * v; if (u < dl) continue; c.globalAlpha = 1 - Math.max(0, v - .85) / .15; c.fillStyle = '#fff27a'; c.beginPath(); c.arc(x + ox + (hx - x - ox) * e, y + oy + (hy - y - oy) * e - Math.sin(v * Math.PI) * 50, 4.5, 0, TAU); c.stroke(); c.fill(); } c.restore(); }, .1); }
      });
    },
    phoenix: (A, d) => {
      const x0 = A.HX - 40, path = u => [x0 + 520 * u, A.GY - 120 + Math.sin(u * Math.PI) * 62];
      if (A.art('phoenix_4')) A.addFx(1, u => { const [x, y] = path(u); A.flip('phoenix_4', x, y, u, 1, fade(u, .08, .9), u, Math.cos(u * Math.PI) * .35); });
      else A.addFx(1, (u, t) => {
        const c = A.ctx(); c.save();
        for (let k = 9; k >= 1; k--) { const uu = u - k * .022; if (uu < 0) continue; const [x, y] = path(uu), r = (16 - k * 1.3); c.globalAlpha = (1 - k / 10) * fade(u, .05, .9); c.fillStyle = k > 5 ? '#ff5a2e' : k > 2 ? '#ff8a2e' : '#ffd24a'; c.strokeStyle = O; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y + Math.sin(t * 20 + k) * 3, r, 0, TAU); c.stroke(); c.fill(); }
        c.restore();
        const [x, y] = path(u); A.spr('a_phoenix', x, y, Math.cos(u * Math.PI) * .35, .72, fade(u, .08, .9));
      });
      embers(A, A.HX + 200, A.GY - 90, 16, 220, 1.2, 70);
      dim(A, 1.1, '#3a1010', .25);
      let first = 1;
      for (const m of d.targets || A.foes()) A.later(Math.max(0, m.x - A.HX) / 500, () => {
        if (m.dead) return; const [x, y, s] = pos(A, m);
        if (A.art('phoenix_7')) A.addFx(.35, u => A.flip('phoenix_7', x, y, u, s)); else A.addFx(.35, u => A.spr('k_mFlare', x, y, u, (.2 + u * .3) * s, 1 - u)); pop(A, x, y, 30 * s, '#fffbe0', .15, 8); A.burst(x, y, '#ff8a2e', 8, 200, 4, .5); burnOn(A, m, 3, 1);
        if (first) { first = 0; A.hitStop(.1); A.shake(.6); A.punch(.1, x); A.flash('#ffb02e', .25); }
      });
    },
    eye: (A, d) => {
      const ex = 270, ey = 72, ts = d.targets || [];
      A.flash('#ffffff', .3); A.flash('#e8f4ff', .5); A.hitStop(.12); A.shake(.7); A.punch(.12, 260);
      ts.forEach(m => {
        const [x, y, s] = pos(A, m);
        zap(A, zig(ex + rnd(-20, 20), ey + 20, x, y, 10, 20), .5, 2, '#ffe23a', 0, 3); zap(A, zig(ex, ey + 20, x, A.GY, 8, 24), .35, 1.1, '#8ae8ff');
        pop(A, x, y, 48 * s, '#fffbe0', .2, 8); quakeRing(A, x, '#ffe23a', 90 * s, .6, 9); A.ring(x, y, '#8ae8ff', 14, 80 * s, .45, 7); A.glow(x, y, '#fff27aee', 90 * s, .4); A.burst(x, y, '#ffe23a', 10, 240, 4.5, .6); A.decal(x, '#2e2a4a', 1.6, 50 * s);
        if (m.shock > 0) { A.ring(x, y, '#fff27a', 20, 110 * s, .5, 9); arcs(A, x, y, 6, 50 * s, .4); }
      });
      if (A.art('eye_12')) A.addFx(.7, u => { const v = Math.min(1, u * 1.4); A.flip('eye_12', ex + (A.HX - ex) * v, ey + 30 + (A.GY - 70 - ey - 30) * v - Math.sin(v * Math.PI) * 40, u); }, .1);
      else A.addFx(.7, u => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u; c.strokeStyle = O; c.lineWidth = 2; c.fillStyle = '#8ae8ff'; for (let i = 0; i < 4; i++) { const v = Math.min(1, u * 1.4 + i * .05), x = ex + (A.HX - ex) * v, y = ey + 30 + (A.GY - 70 - ey - 30) * v - Math.sin(v * Math.PI) * 40 + i * 6; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.stroke(); c.fill(); } c.restore(); }, .1);
    },
    stormcrown: (A, d) => {
      const dur = d.d || 8, cx = A.HX + 4, cy = A.GY - 150;
      if (A.art('stormcrown_0')) return A.addFx(dur, (u, t) => A.flip('stormcrown_0', cx, cy + Math.sin(t * 3) * 4, u, 1, fade(u, .04, .94), t / .6));
      A.addFx(dur, (u, t) => {
        const al = fade(u, .04, .94), y = cy + Math.sin(t * 3) * 4, c = A.ctx();
        A.spr('x_crown', cx, y, 0, .5, al);
        c.save(); c.globalAlpha = al; c.strokeStyle = O; c.lineWidth = 2; for (let i = 0; i < 4; i++) { const a = t * 2.4 + i * TAU / 4; c.fillStyle = i % 2 ? '#8ae8ff' : '#fff27a'; c.beginPath(); c.arc(cx + Math.cos(a) * 34, y + 4 + Math.sin(a) * 9, 3.6, 0, TAU); c.stroke(); c.fill(); } c.restore();
        if (!A.reduce() && (t * 12 | 0) % 5 === 0) line(c, [zig(cx - 22, y - 4, cx + 22, y - 6, 4, 6)], [[4, O], [2, '#ffe23a']], al * .9);
      });
    },
    crownBolt: (A, d) => { const [x, y, s] = pos(A, d.m), cy = A.GY - 140; zap(A, zig(A.HX + 4, cy, x, y, 9, 18), .3, 1.15, '#ffe23a', 0, 1); pop(A, x, y, 26 * s, '#fff27a', .15, 6); arcs(A, x, y, 3, 26 * s); A.burst(x, y, '#ffe23a', 4, 140, 3, .4); A.glow(A.HX + 4, cy, '#fff27acc', 40, .15); A.shake(.15); },
    cataclysm: (A, d) => {
      const cx = A.HX + 200, ts = d.targets || [];
      A.flash('#ffffff', .25); A.flash('#ffb02e', .6); A.hitStop(.12); A.shake(.75); A.punch(.14, cx);
      if (A.art('cataclysm_8')) A.addFx(.7, u => A.flip('cataclysm_8', cx, A.GY - 40, u, 1.1)); else A.addFx(.7, u => A.spr('x_sun', cx, A.GY - 40, u * 2, .55 + u * .9, 1 - u * u)); quakeRing(A, cx, '#ff8a2e', 220, .8, 12); quakeRing(A, cx, '#ffd24a', 150, .6, 8, .08); A.glow(cx, A.GY - 40, '#ffd24aee', 200, .6);
      shards(A, cx, A.GY - 20, 12, ['#5a2a2e', '#ff8a2e', '#8a4a3a'], 280, 6, .9, 520); smoke(A, cx, A.GY - 50, 7, 140, 1.4, .1); embers(A, cx, A.GY - 30, 16, 160, 1.4, 130);
      for (const m of ts) { const [x, y, s] = pos(A, m); if (hasBurn(m)) A.later(.03, () => detonate(A, x, y, s * 1.2)); else pop(A, x, y, 34 * s, '#ffd24a', .16, 8); burnOn(A, m, 3, 1.4, .1); }
      const T = []; for (let i = 0; i < 14; i++) T.push([A.HX + 40 + i * 22 + rnd(-6, 6), rnd(16, 30), rnd(0, TAU)]);
      if (A.art('cataclysm_13')) A.addFx(2.6, (u, t) => A.flip('cataclysm_13', A.HX + 194, A.GY + 3 - 23, u, 1, fade(u, .06, .65), t / .5), .05);
      else A.addFx(2.6, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = fade(u, .06, .65); for (const [x, h, ph] of T) fireT(c, x, A.GY + 3, h * (1 + Math.sin(t * 16 + ph) * .18) * Math.min(1, u * 10), 7); c.restore(); }, .05);
      if (A.art('cataclysm_5')) A.addFx(3.6, (u, t) => A.flip('cataclysm_5', cx + 30, A.GY + 6 - 37, u, 1, .75 * fade(u, .03, .7), t / .6), 0, 1);
      else A.addFx(3.6, (u, t) => A.spr('x_scorch', cx + 30, A.GY + 2, 0, .9, .75 * fade(u, .03, .7), 1.4), 0, 1);
    }
  };

  const CAST = {
    golem: (A, d) => {
      const x = A.HX + 52; A.later(.05, () => { shards(A, x, A.GY - 10, 10, ROCK, 220, 6, .75, 600); shards(A, x, A.GY - 16, 5, ['#6ac04a', '#8ae04a'], 140, 4, .9, 200); quakeRing(A, x, '#b08a6a', 70, .5, 7); A.decal(x, '#5a8a3a', 1.6, 40); pop(A, x, A.GY - 20, 30, '#f2dcb0', .16, 7); A.shake(.28); A.hitStop(.04); smoke(A, x, A.GY - 10, 4, 30, .8); });
      if (A.art('golem_1')) A.addFx(.38, u => A.flip('golem_1', x, A.GY + 4, u));
      else A.addFx(.4, u => { const c = A.ctx(); c.save(); c.globalAlpha = .7 * (1 - u); c.strokeStyle = O; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 5; i++) { const a = Math.PI + i / 4 * Math.PI, r = 20 + u * 26; c.moveTo(x, A.GY); c.lineTo(x + Math.cos(a) * r * 1.4, A.GY - Math.sin(a) * r * .25); } c.stroke(); c.restore(); });
    },
    moon: (A, d) => {
      const HX = A.HX, GY = A.GY;
      if (typeof Snd !== 'undefined' && Snd.heal) Snd.heal();
      const art = A.art('moon_2');
      if (art) A.addFx(3.4, (u, t) => A.flip('moon_2', HX, GY - 88, u, 1, Math.min(1, t * 3) * (u > .85 ? (1 - u) / .15 : 1), t / .6));
      else A.addFx(3.4, (u, t) => {
        const c = A.ctx(), a = Math.min(1, t * 3) * (u > .85 ? (1 - u) / .15 : 1);
        c.save(); const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, 'rgba(216,200,255,0)'); g.addColorStop(1, 'rgba(216,200,255,.55)'); c.globalAlpha = a * (.75 + Math.sin(t * 4) * .1); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.beginPath(); c.moveTo(HX - 14, GY - 150); c.lineTo(HX + 22, GY - 150); c.lineTo(HX + 42, GY); c.lineTo(HX - 34, GY); c.closePath(); c.fill(); c.restore();
        A.spr('s_pool', HX, GY - 3, 0, .62, a, Math.min(1, t * 3) * .62);
        A.spr('s_moonSky', HX + 6, GY - 160 + Math.min(1, t * 2) * 24, Math.sin(t) * .1, .66, a);
        c.save(); c.strokeStyle = O; c.lineWidth = 2;
        for (let i = 0; i < 7; i++) { const ph = (t * .7 + i / 7) % 1, x = HX - 30 + (i * 37) % 64 + Math.sin(t * 3 + i) * 5, y = GY - 6 - ph * 110; c.globalAlpha = a * Math.sin(ph * Math.PI); c.fillStyle = i % 2 ? '#d8c8ff' : '#bfe4ff'; c.beginPath(); c.arc(x, y, 5, -1.2, 2.2); c.arc(x + 2.4, y - 1.4, 4, 2.2, -1.2, true); c.closePath(); c.stroke(); c.fill(); }
        c.restore();
      });
      A.ring(HX, GY - 40, '#d8c8ff', 10, 70, .5, 6); A.glow(HX, GY - 50, '#d8c8ffcc', 70, .6);
      if (art) A.addFx(.8, u => A.flip('moon_3', HX, GY - 50, u), .3);
      else A.addFx(.8, u => { const c = A.ctx(); c.save(); c.strokeStyle = O; c.lineWidth = 2; c.fillStyle = '#8ab8ff'; c.globalAlpha = 1 - u * u; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + u * 3, r = 50 * (1 - u); c.beginPath(); c.arc(HX + Math.cos(a) * r, GY - 50 + Math.sin(a) * r * .6, 3.5, 0, TAU); c.stroke(); c.fill(); } c.restore(); }, .3);
    },
    meteor: (A, d) => {
      const px = 290, py = 46;
      A.shake(.2); dim(A, 2.6, '#3a0a1a', .3);
      if (A.art('meteor_1')) A.addFx(2.6, (u, t) => A.flip('meteor_1', px, py, u, Math.min(1, t * 4) * (u > .85 ? (1 - u) / .15 : 1), Math.min(1, t * 4), t / .5));
      else A.addFx(2.6, (u, t) => A.spr('k_mPortal', px, py, Math.sin(t * 2) * .05, .7 * Math.min(1, t * 4) * (u > .85 ? (1 - u) / .15 : 1), Math.min(1, t * 4)));
      embers(A, px, py + 10, 10, 60, 2.2, -160);
      for (let i = 0; i < 10; i++) A.later(.72 + i * .18, () => {
        const m = fresh(A, 'burn'); if (!m) return; const [x, y, s] = pos(A, m), big = !i;
        if (A.art('meteor_10')) A.addFx(.4, u => A.flip('meteor_10', x, y + 6, u, s * (big ? 1.4 : 1))); else A.addFx(.4, u => A.spr('k_mFlare', x, y + 6, u, (.18 + u * .3) * s * (big ? 1.4 : 1), 1 - u)); pop(A, x, y, (28 + (big ? 14 : 0)) * s, '#fffbe0', .14, 8);
        shards(A, x, A.GY - 10, 6, ROCK, 180, 5, .6, 560); smoke(A, x, A.GY - 20, 3, 20, .8); A.decal(x, '#3a1a1e', 1.6, 34 * s); quakeRing(A, x, '#ff8a2e', 50 * s, .35, 6);
        A.shake(big ? .5 : .3); A.hitStop(big ? .09 : .03); if (big) A.punch(.1, x);
      });
    },
    phoenix: (A, d) => {
      const x = A.HX, y = A.GY - 50;
      A.punch(.06, x); A.glow(x, y, '#ffb02ecc', 80, .3); A.ring(x, y, '#ff8a2e', 10, 70, .35, 6); embers(A, x, A.GY - 10, 10, 30, .5, 110);
      if (A.art('phoenix_0')) A.addFx(.25, u => A.flip('phoenix_0', x, A.GY - 44, u));
      else A.addFx(.25, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + t * 14; fireT(c, x + Math.cos(a) * 26, A.GY - 6 - u * 40 + Math.sin(a) * 6, 22 + u * 10, 7); } c.restore(); });
    },
    eye: (A, d) => {
      const ex = 270, ey = 72;
      dim(A, 1.5, '#100c28', .4);
      if (A.art('eye_2')) {
        A.addFx(1.45, (u, t) => A.flip('eye_2', ex, ey, u, 1, Math.min(1, t * 4, (1 - u) * 5), Math.min(.99, t / .6), Math.sin(t * 3) * .12));
        A.addFx(.6, (u, t) => { if ((t * 24 | 0) % 2) return; const a = (t * 17 | 0) * 2.4; A.flip('eye_1', ex + Math.cos(a) * (30 + u * 30), ey + Math.sin(a) * (14 + u * 14), u, .8, .9, (t * 17 | 0) % 8 / 8 + .01); });
      } else A.addFx(1.45, (u, t) => A.spr('a_eyeStorm', ex, ey, Math.sin(t * 3) * .12, .2 + Math.min(1, t / .6) * .38, Math.min(1, t * 4, (1 - u) * 5)));
      if (!A.art('eye_1')) A.addFx(.6, (u, t) => { const c = A.ctx(); if ((t * 24 | 0) % 2) return; const a = rnd(0, TAU), r = 30 + u * 40; line(c, [zig(ex, ey, ex + Math.cos(a) * r * 1.4, ey + Math.sin(a) * r * .6, 4, 8)], [[5, O], [2.6, '#ffe23a'], [1, '#fff']], .9); });
      gather(A, ex, ey, ZAP, .55, 8, 90);
      A.later(.5, () => A.glow(ex, ey, '#ffffffee', 120, .2));
    },
    stormcrown: (A, d) => {
      const cx = A.HX + 4, cy = A.GY - 150;
      zap(A, zig(cx + 30, -10, cx, cy, 6, 12), .3, 1.6, '#ffe23a', 0, 2); zap(A, zig(cx, cy + 10, cx, A.GY - 70, 4, 8), .25, 1.1, '#8ae8ff', .1);
      pop(A, cx, cy, 40, '#fff27a', .2, 8); A.ring(cx, cy, '#ffe23a', 10, 80, .4, 7); A.ring(cx, A.GY - 50, '#8ae8ff', 10, 70, .4, 6); quakeRing(A, cx, '#ffe23a', 80, .5, 7);
      A.flash('#fffbe0', .3); A.hitStop(.08); A.shake(.5); A.punch(.1, cx); arcs(A, cx, A.GY - 50, 5, 40, .35);
    },
    cataclysm: (A, d) => {
      const cx = A.HX + 200, x0 = 360, y0 = -70, x1 = cx, y1 = A.GY - 40;
      dim(A, 1.4, '#3a1008', .35);
      if (A.art('cataclysm_2')) A.addFx(.6, u => { const e = u * u; A.flip('cataclysm_2', x0 + (x1 - x0) * e + 4, y0 + (y1 - y0) * e - 45, u, .75, Math.min(1, u * 6, (1 - u) * 12)); });
      else A.addFx(.6, (u, t) => {
        const e = u * u, x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e, c = A.ctx();
        c.save(); for (let k = 6; k >= 1; k--) { const ee = Math.max(0, u - k * .05) ** 2, tx = x0 + (x1 - x0) * ee, ty = y0 + (y1 - y0) * ee; c.globalAlpha = .9 - k * .12; c.fillStyle = k > 3 ? '#ff5a2e' : '#ffb02e'; c.strokeStyle = O; c.lineWidth = 3; c.beginPath(); c.arc(tx, ty, 30 - k * 3.5, 0, TAU); c.stroke(); c.fill(); } c.restore();
        A.spr('x_sun', x, y, t * 3, .28 + u * .2, Math.min(1, u * 4));
      });
      if (A.art('cataclysm_1')) A.addFx(.6, u => A.flip('cataclysm_1', cx, A.GY + 2, u, 1, .4 + u * .6));
      else A.addFx(.6, u => { const c = A.ctx(); c.save(); c.globalAlpha = .6 * u; c.fillStyle = '#ffb02e'; c.beginPath(); c.ellipse(cx, A.GY + 2, 30 + u * 90, 6 + u * 12, 0, 0, TAU); c.fill(); c.restore(); });
      embers(A, cx, A.GY - 10, 10, 120, .6, -40);
    }
  };

  fxAdd({ ICON, FX, RANGED, WIND, HIT, CORE, ADV, CAST });
}
