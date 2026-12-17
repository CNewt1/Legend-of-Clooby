{
  const O = '#2b1d2f', PI = Math.PI, TAU = PI * 2;
  const { S, E, L, P, F, aura, gem, sparkle } = Art.h;
  const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const gB = () => { try { return peek().G.B; } catch (e) { return null; } };
  const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : m.sc || 1]; };
  const tough = a => a.reduce((p, q) => q.hp > p.hp ? q : p);
  const has = (m, k) => (m.dots || []).some(q => q.kind === k);
  const n2 = (A, n) => A.reduce() ? Math.ceil(n / 2) : n;
  const tone = (c, a, b) => { if (typeof c !== 'string' || c[0] !== '#') return false; if (c.length < 7) c = '#' + [...c.slice(1, 4)].map(q => q + q).join(''); const n = parseInt(c.slice(1, 7), 16), r = n >> 16, g = n >> 8 & 255, bl = n & 255, M = Math.max(r, g, bl), m = Math.min(r, g, bl); if (a < 0) return m > 190; if (M - m < 40) return false; const h = ((M === r ? (g - bl) / (M - m) : M === g ? 2 + (bl - r) / (M - m) : 4 + (r - g) / (M - m)) * 60 + 360) % 360; return a <= b ? h >= a && h <= b : h >= a || h <= b; };
  const RED = '#ff4a5a', DRED = '#b8182a', GOLD = '#ffcf4a', PALE = '#fff3a0', STEEL = '#e8eef5', SHC = '#9be0ff';

  const cres = (c, x, y, r, a0, a1, th, col, core = '#fff', al = 1) => {
    if (Math.abs(a1 - a0) < .03 || al <= .01) return;
    const N = 12, at = i => a0 + (a1 - a0) * i / N;
    c.save(); c.globalAlpha = Math.min(1, al); c.translate(x, y); c.beginPath();
    for (let i = 0; i <= N; i++) c.lineTo(Math.cos(at(i)) * r, Math.sin(at(i)) * r);
    for (let i = N; i >= 0; i--) { const t = th * Math.sin(PI * i / N); c.lineTo(Math.cos(at(i)) * (r - t), Math.sin(at(i)) * (r - t)); }
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 3.5; c.strokeStyle = O; c.stroke(); c.fillStyle = col; c.fill();
    c.beginPath();
    for (let i = 2; i <= N - 2; i++) { const rr = r - th * .3 * Math.sin(PI * i / N); c.lineTo(Math.cos(at(i)) * rr, Math.sin(at(i)) * rr); }
    c.lineCap = 'round'; c.lineWidth = Math.max(1.5, th * .24); c.strokeStyle = core; c.stroke();
    c.restore();
  };
  const slash = (A, x, y, r, a0, a1, th, col, core, d = .24, dl = 0) => A.art('swing_4') && (tone(col, 15, 60) || tone(core, 15, 60)) ? A.addFx(d, u => { const a = a0 + (a1 - a0) * Math.min(1, u * 1.4); A.flip('swing_4', x + Math.cos(a) * r, y + Math.sin(a) * r, u, r / 30, 1, u, a + (a1 > a0 ? PI / 2 : -PI / 2)); }, dl) : A.addFx(d, u => {
    const g = Math.min(1, u * 4), tl = Math.max(0, (u - .3) / .7);
    cres(A.ctx(), x, y, r, a0 + (a1 - a0) * tl * .85, a0 + (a1 - a0) * g, th * (1 - tl * .5), col, core, 1 - tl * tl);
  }, dl);
  const starP = (c, R, r, k, f) => { c.beginPath(); for (let i = 0; i < k * 2; i++) { const a = i * PI / k, q = i % 2 ? r : R * (i % 4 ? f : 1); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); };
  const spike = (c, x, y, R, r, k, rot, col, inner = '#fff', al = 1) => {
    if (R < 1 || al <= .01) return;
    c.save(); c.globalAlpha = Math.min(1, al); c.translate(x, y); c.rotate(rot);
    starP(c, R, r, k, .7); c.lineJoin = 'round'; c.lineWidth = 3.5; c.strokeStyle = O; c.stroke(); c.fillStyle = col; c.fill();
    starP(c, R * .55, r * .55, k, .7); c.fillStyle = inner; c.fill();
    c.restore();
  };
  const pop = (A, x, y, R, col, d = .18, k = 8, dl = 0) => { if (A.art('swing_2') && tone(col, 20, 60)) return A.addFx(d, u => A.flip('swing_2', x, y, u, R / 13), dl); const r0 = Math.random() * PI; A.addFx(d, u => spike(A.ctx(), x, y, R * (.55 + u * .6), R * .32 * (1 - u * .5), k, r0 + u * .4, col, '#fff', 1 - u * u), dl); };
  const rays = (c, x, y, r0, r1, k, a0, col, w, al = 1) => {
    if (al <= .01 || r1 <= r0) return;
    const dw = Math.min(.35, w * 1.2 / Math.max(4, r0));
    c.save(); c.globalAlpha = Math.min(1, al); c.beginPath();
    for (let i = 0; i < k; i++) { const a = a0 + i * TAU / k, q = i % 2 ? r0 + (r1 - r0) * .7 : r1; c.moveTo(x + Math.cos(a - dw) * r0, y + Math.sin(a - dw) * r0); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); c.lineTo(x + Math.cos(a + dw) * r0, y + Math.sin(a + dw) * r0); c.closePath(); }
    c.lineJoin = 'round'; c.lineWidth = 2.5; c.strokeStyle = O; c.stroke(); c.fillStyle = col; c.fill(); c.restore();
  };
  const jag = (c, pts, w, col, al = 1) => {
    if (al <= .01) return;
    c.save(); c.globalAlpha = Math.min(1, al); c.lineCap = c.lineJoin = 'round';
    for (const [ww, cc] of [[w + 4, O], [w, col], [w * .3, '#fff']]) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = ww; c.strokeStyle = cc; c.stroke(); }
    c.restore();
  };
  const beam = (c, x, y0, y1, w, col, al = 1) => {
    if (al <= .01 || w < 1) return;
    c.save(); c.globalAlpha = al * .5; c.fillStyle = col; c.fillRect(x - w / 2, y0, w, y1 - y0);
    c.globalAlpha = al * .8; c.fillStyle = '#fffbe0'; c.fillRect(x - w * .2, y0, w * .4, y1 - y0);
    c.globalAlpha = al * .6; c.strokeStyle = O; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w / 2, y0); c.lineTo(x - w / 2, y1); c.moveTo(x + w / 2, y0); c.lineTo(x + w / 2, y1); c.stroke();
    c.restore();
  };
  const ellRing = (c, x, y, rx, ry, w, col, al = 1) => {
    if (al <= .01) return;
    c.save(); c.globalAlpha = Math.min(1, al); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.lineWidth = w + 3; c.strokeStyle = O; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); c.restore();
  };
  const glint = (A, x, y, col, d, s = 1) => A.art('swing_0') && tone(col, 20, 60) ? A.addFx(d, u => A.flip('swing_0', x, y, u, s / 1.1)) : A.addFx(d, (u, t) => spike(A.ctx(), x, y, 11 * s * Math.sin(u * PI), 2.2 * s, 4, t * 3, col, '#fff', 1));
  const gather = (A, x, y, col, n, d, r = 34) => { if (A.art('hack_0') && tone(col, 340, 15)) return A.addFx(d, u => A.flip('hack_0', x, y, u, r / 26)); const a0 = Math.random() * TAU; n = n2(A, n); A.addFx(d, u => { const c = A.ctx(); c.save(); c.fillStyle = col; c.strokeStyle = O; c.lineWidth = 1.5; for (let i = 0; i < n; i++) { const a = a0 + i * TAU / n + u * 2, q = r * (1 - u); c.beginPath(); c.arc(x + Math.cos(a) * q, y + Math.sin(a) * q, 2.6 + u * 1.4, 0, TAU); c.fill(); c.stroke(); } c.restore(); }); };
  const drops = (A, x, y, n, sp = 150) => {
    A.burst(x, y, RED, n, sp, 3.6, .6); A.burst(x, y, DRED, Math.ceil(n / 2), sp * .8, 2.6, .5);
    for (let i = 0; i < Math.min(3, n2(A, n) >> 1); i++) { const vx = rnd(-70, 70), vy = rnd(-120, -60); A.art('hack_3') ? A.addFx(.6, (u, t) => A.flip('hack_3', x + vx * t, y + vy * t + 320 * t * t, u)) : A.addFx(.6, (u, t) => A.spr('s_drop', x + vx * t, y + vy * t + 320 * t * t, 0, .5, 1 - u * u)); }
  };
  const plus = (A, x, y, col, d = .8, dl = 0) => A.art('smite_3') && tone(col, 80, 160) ? A.addFx(d, u => A.flip('smite_3', x, y - u * 40, u, 1, fade(u, .15, .6)), dl) : A.addFx(d, u => { const c = A.ctx(), yy = y - u * 40; c.save(); c.globalAlpha = fade(u, .15, .6); c.lineCap = 'round'; for (const [w, cc] of [[7, O], [3.5, col]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(x - 5, yy); c.lineTo(x + 5, yy); c.moveTo(x, yy - 5); c.lineTo(x, yy + 5); c.stroke(); } c.restore(); }, dl);
  const spray = (A, x, y, col, n, d = .55) => {
    if (A.art('quake_10') && tone(col, 340, 15)) return A.addFx(d, u => A.flip('quake_10', x, y + 18, u));
    n = n2(A, n); const p = Array.from({ length: n }, () => [rnd(-70, 70), rnd(-260, -150), rnd(2.5, 5)]);
    A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u * u; for (const [vx, vy, r] of p) { const px = x + vx * t, py = y + vy * t + 520 * t * t; c.fillStyle = O; c.beginPath(); c.ellipse(px, py, r + 1.5, r * 1.4 + 1.5, Math.atan2(vy + 1040 * t, vx) - PI / 2, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.ellipse(px, py, r, r * 1.4, Math.atan2(vy + 1040 * t, vx) - PI / 2, 0, TAU); c.fill(); } c.restore(); });
  };
  const sweep = (A, x0, x1, y, r, th, col, core, d, trail = 2) => A.addFx(d, u => {
    const c = A.ctx(), cx = x0 + (x1 - x0) * u, al = u > .8 ? (1 - u) / .2 : 1;
    if (!A.reduce()) for (let i = trail; i >= 1; i--) cres(c, cx - i * 28, y, r * (1 - i * .08), -1.35, 1.35, th * (1 - i * .25), RED, DRED, al * (.45 - i * .12));
    cres(c, cx, y, r, -1.35, 1.35, th, col, core, al);
  });
  const shieldPath = (c, s) => { c.beginPath(); c.moveTo(-18 * s, -20 * s); c.bezierCurveTo(-8 * s, -26 * s, 8 * s, -26 * s, 18 * s, -20 * s); c.bezierCurveTo(20 * s, 2 * s, 14 * s, 18 * s, 0, 26 * s); c.bezierCurveTo(-14 * s, 18 * s, -20 * s, 2 * s, -18 * s, -20 * s); c.closePath(); };
  const refresh = (A, x, y, s, dl) => A.addFx(.5, u => {
    const c = A.ctx(), r = (16 + u * 10) * s, e = -PI / 2 + Math.min(1, u * 2.5) * TAU * .82;
    c.save(); c.globalAlpha = 1 - Math.max(0, u - .5) * 2; c.lineCap = 'round';
    for (const [w, cc] of [[7, O], [3.5, RED]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.arc(x, y, r, -PI / 2, e); c.stroke(); }
    const hx = x + Math.cos(e) * r, hy = y + Math.sin(e) * r; c.translate(hx, hy); c.rotate(e + PI / 2);
    c.beginPath(); c.moveTo(0, -6); c.lineTo(7, 0); c.lineTo(0, 6); c.closePath(); c.fillStyle = RED; c.fill(); c.lineWidth = 2; c.strokeStyle = O; c.stroke();
    c.restore();
  }, dl);
  const mist = (A, col, d, a = .22) => A.art('roar_0') && tone(col, 340, 25) ? A.addFx(d, (u, t) => A.flip('roar_0', A.HX, A.GY - 37, u, 1, Math.min(1, a * 3) * fade(u, .04, .9), t / .9), 0, 1) : A.addFx(d, (u, t) => {
    const c = A.ctx(), x = A.HX, y = A.GY; c.save(); c.globalAlpha = a * fade(u, .04, .9);
    for (let i = 0; i < 5; i++) { const ph = (t * .9 + i / 5) % 1, px = x - 22 + i * 11 + Math.sin(t * 3 + i) * 4; c.fillStyle = col; c.beginPath(); c.ellipse(px, y - 6 - ph * 70, 5 * (1 - ph) + 2, 8 * (1 - ph) + 3, 0, 0, TAU); c.fill(); }
    c.restore();
  }, 0, 1);
  const rock = (c, x, h, w, al) => { if (h < 1) return; c.save(); c.globalAlpha = al; c.beginPath(); c.moveTo(x - w, A_GY); c.lineTo(x - w * .3, A_GY - h); c.lineTo(x + w * .15, A_GY - h * .8); c.lineTo(x + w, A_GY); c.closePath(); c.fillStyle = '#8a6a5a'; c.fill(); c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = O; c.stroke(); c.beginPath(); c.moveTo(x - w * .3, A_GY - h); c.lineTo(x - w * .1, A_GY - h * .3); c.lineWidth = 2; c.strokeStyle = '#c0a08a'; c.stroke(); c.restore(); };
  let A_GY = 274;

  const FX = {
    wSword: aura(0, 30, 100, '#fff3e0', '#ff8a4a') +
      S('M-14 -12L14 -12L12 108L0 136L-12 108Z', '#e6eef5', { s: 6, sc: '#8a9ab0', lc: '#ffffff', in: L('M0 -8L0 118', 3, '#9aa8b8') + L('M-6 0L-6 100', 2, '#fff', .8) }) +
      S('M-44 -28L44 -28L38 -10L-38 -10Z', '#ffcc4d', { s: 4, lc: '#fff3b0' }) + S('M-7 -28L7 -28L7 -66L-7 -66Z', '#6a4430', { w: 3.5, s: 2, in: L('M-7 -40H7M-7 -52H7', 2, '#4a2a1a') }) +
      S(E(0, -72, 10), '#ffcc4d', { w: 3.5, s: 3 }) + gem(0, -19, 7, '#ff4a5a'),
    wShield: aura(0, 0, 64, '#f0fbff', SHC) +
      S('M-34 -38C-14 -48 14 -48 34 -38C38 4 26 34 0 52C-26 34 -38 4 -34 -38Z', '#cfd8e2', { s: 7, sc: '#7a8aa0', lc: '#ffffff', in: L('M-26 -32C-10 -40 10 -40 26 -32C29 2 20 26 0 42C-20 26 -29 2 -26 -32Z', 3, SHC) + L('M-20 -26C-12 -30 -4 -32 4 -32', 3, '#fff', .9) }) +
      S(E(0, -2, 11), '#9aa8b8', { w: 3.5, s: 3, lc: '#ffffff' }) + [[-24, -30], [24, -30], [-20, 16], [20, 16], [0, 38]].map(([x, y]) => F(E(x, y, 2.6), O)).join(''),
    wRage: aura(0, 0, 96, '#ffb02e', '#ff3a2e') +
      S('M-26 -30C-46 -44 -56 -66 -48 -88C-40 -66 -26 -54 -12 -46Z', '#f4e6d0', { w: 3.5, s: 3 }) + S('M26 -30C46 -44 56 -66 48 -88C40 -66 26 -54 12 -46Z', '#f4e6d0', { w: 3.5, s: 3 }) +
      S('M-42 -30C-30 -54 30 -54 42 -30C50 2 36 36 0 48C-36 36 -50 2 -42 -30Z', '#e8321e', { s: 7, sc: '#9a1414', lc: '#ff8a6a' }) +
      P('M-30 -16L-8 -6L-10 3L-28 -4Z', '#ffe27a', 3) + P('M30 -16L8 -6L10 3L28 -4Z', '#ffe27a', 3) + L('M-34 -24L-6 -12M34 -24L6 -12', 5) +
      P('M-24 16Q0 32 24 16L19 28Q0 40 -19 28Z', O, 3) + P('M-14 20L-9 31L-5 22Z', '#fff', 2) + P('M14 20L9 31L5 22Z', '#fff', 2) + sparkle(-44, -60, 8, '#ffd24a') + sparkle(48, 30, 7, '#ffd24a')
  };

  const fury = () => { const b = gB(); return b && b.fury ? b.fury.n : 0; };
  let twinK = 0;

  const WIND = {
    hack: (A, d) => { glint(A, A.HX + 8, A.GY - 96, STEEL, d.dur * .9, 1.1); gather(A, A.HX + 8, A.GY - 96, RED, 3, d.dur * .9, 26); },
    twin: (A, d) => { glint(A, A.HX + 20, A.GY - 80, STEEL, d.dur * .6); A.later(d.dur * .35, () => glint(A, A.HX + 4, A.GY - 66, STEEL, d.dur * .6, .8)); },
    rend: (A, d) => { glint(A, A.HX + 10, A.GY - 92, '#ffb0b8', d.dur * .9, 1.2); gather(A, A.HX + 10, A.GY - 92, RED, 4, d.dur * .9, 30); },
    smite: (A, d) => { glint(A, A.HX + 10, A.GY - 94, GOLD, d.dur * .9, 1.3); gather(A, A.HX + 10, A.GY - 94, PALE, 4, d.dur * .9, 32); A.glow(A.HX + 10, A.GY - 94, '#ffe27acc', 26, d.dur); },
    maul: (A, d) => { glint(A, A.HX + 8, A.GY - 96, '#ffb0a0', d.dur * .8, 1.1 + fury() * .08); gather(A, A.HX + 8, A.GY - 96, RED, 2 + Math.min(3, fury()), d.dur * .9, 28); },
    sunlance: (A, d) => A.addFx(d.dur, u => { const c = A.ctx(), [hx, hy] = A.HAND, len = 10 + u * 50; if (A.art('sunlance_6')) return A.flip('sunlance_6', hx + 33, hy, u); jag(c, [[hx - 4, hy], [hx + len, hy]], 4 + u * 3, GOLD, .9); spike(c, hx + len, hy, 9 + u * 6, 2.5, 4, u * 3, PALE, '#fff', 1); }),
    cleaver: (A, d) => { glint(A, A.HX + 8, A.GY - 92, '#ffb0a0', d.dur * .8, 1.2); if (A.art('cleaver_0')) A.addFx(d.dur, u => A.flip('cleaver_0', A.HX - 30 - u * 30, A.GY - 48, u)); else A.addFx(d.dur, u => { const c = A.ctx(); c.save(); c.globalAlpha = .7 * (1 - u); c.strokeStyle = RED; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 3; i++) { const y = A.GY - 30 - i * 18, x = A.HX - 20 - u * 30; c.moveTo(x, y); c.lineTo(x - 26, y); } c.stroke(); c.restore(); }); }
  };

  const HIT = {
    hack: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      slash(A, x - 16, y - 4, 36 * s, -1.9, 1.1, 13 * s, STEEL, RED, .26);
      pop(A, x - 2, y, 15 * s, '#ffe0e0', .16);
      if (A.art('hack_6')) A.addFx(.5, u => A.flip('hack_6', x - 5 * s, y + s, u, s), .05);
      else A.addFx(.5, u => A.spr('x_gash', x - 6, y + 2, .3, .45 * s, 1 - u * u), .05);
      drops(A, x, y, 5); A.decal(x, DRED, .7, 14 * s); A.shake(.06);
    },
    twin: (A, d) => {
      const [x, y, s] = spot(A, d.m), k = twinK++ % 2, bl = has(d.m, 'bleed');
      if (k) slash(A, x - 42 * s, y - 34 * s, 62 * s, 1.75, .3, 11 * s, STEEL, RED, .22);
      else slash(A, x - 42 * s, y + 34 * s, 62 * s, -1.75, -.3, 11 * s, STEEL, RED, .22);
      pop(A, x, y, (bl && k ? 18 : 12) * s, bl && k ? '#ffb0b8' : '#fff3c8', .14);
      drops(A, x, y, bl ? 5 : 3); A.shake(.05);
    },
    rend: (A, d) => {
      const [x, y, s] = spot(A, d.m), P0 = [-1, 0, 1].map(i => { const ox = x + i * 9 * s - 14 * s, oy = y - 22 * s; return Array.from({ length: 6 }, (_, j) => [ox + j * 6 * s + (j % 2 ? 4 : -4) * s, oy + j * 9 * s]); });
      if (A.art('rend_6')) A.addFx(.5, u => A.flip('rend_6', x + s, y, u, s));
      else A.addFx(.5, u => { const c = A.ctx(), g = Math.min(1, u * 5); for (const p of P0) jag(c, p.slice(0, Math.max(2, Math.ceil(p.length * g))), 4.5 * s, RED, 1 - Math.max(0, u - .4) / .6); });
      slash(A, x - 18, y - 2, 40 * s, -1.6, 1.3, 10 * s, '#ffd0d4', DRED, .22);
      pop(A, x, y, 16 * s, '#ffb0b8', .16);
      drops(A, x, y, 6, 170); A.later(.08, () => drops(A, x + 4, y + 6, 4, 120)); A.decal(x, DRED, .9, 18 * s); A.shake(.1);
    },
    cleave: (A, d) => {
      const [x, y, s] = spot(A, d.m), n = has(d.m, 'bleed');
      pop(A, x, y, 18 * s, n ? '#ff8a9a' : '#ffe0e0', .18);
      if (A.art('cleave_6')) A.addFx(.5, u => A.flip('cleave_6', x - 8 * s, y + s, u, s));
      else A.addFx(.5, u => A.spr('x_gash', x - 4, y, -.2, .55 * s, 1 - u * u));
      drops(A, x, y, n ? 8 : 5, 180); A.decal(x, DRED, 1, 20 * s);
      if (n) A.ring(x, y, RED, 6, 34 * s, .3, 5);
    },
    squire: (A, d) => { const [x, y, s] = spot(A, d.m); slash(A, x - 12, y, 28 * s, -1.6, 1.2, 9 * s, STEEL, RED, .2); drops(A, x, y, 3, 120); },
    smite: (A, d) => {
      const [x, y, s] = spot(A, d.m), b = gB(), lit = b && b.hero && b.hero.ward > 0;
      slash(A, x - 16, y - 4, 40 * s, -1.9, 1.2, 15 * s, GOLD, '#fffbe0', .28);
      if (A.art('smite_5')) A.addFx(.3, u => A.flip('smite_5', x, y, u, s));
      else A.addFx(.3, u => rays(A.ctx(), x, y, 12 * s, (24 + u * 26) * s, 8, u * .5, PALE, 3, 1 - u));
      pop(A, x, y, 17 * s, PALE, .18);
      A.burst(x, y, GOLD, 6, 140, 3.2, .45);
      if (lit) { A.addFx(.5, u => A.spr('s_burn', x + 4, y - 6 - u * 18, 0, .7 + u * .3, 1 - u)); A.burst(x, y, '#ff8a2e', 4, 110, 3, .4); }
      plus(A, A.HX - 8, A.GY - 70, '#9dff7a', .7); A.shake(.06);
    },
    maul: (A, d) => {
      const [x, y, s] = spot(A, d.m), f = fury();
      slash(A, x - 16, y - 6, 38 * s, -1.95, 1.15, (13 + f) * s, '#ffd8d0', '#e8321e', .26);
      if (f >= 5) { slash(A, x - 42 * s, y + 30 * s, 64 * s, -1.7, -.35, 12 * s, '#ffd8d0', '#e8321e', .24, .04); drops(A, x + 4, y, 6, 180); A.decal(x, DRED, .9, 20 * s); }
      pop(A, x, y, (14 + f * 1.5) * s, '#ffc0b0', .16);
      drops(A, x, y, 4 + f, 150);
      if (f && A.art('maul_2')) A.addFx(.35, u => { for (let i = 0; i < Math.min(5, f); i++) A.flip('maul_2', A.HX - 18 + i * 9, A.GY - 52 - Math.sin(i * 1.3) * 10 - u * 10, u, 1.4); }, 0, 1);
      else if (f) A.addFx(.35, u => { for (let i = 0; i < Math.min(5, f); i++) A.spr('s_burn', A.HX - 18 + i * 9, A.GY - 52 - Math.sin(i * 1.3) * 10 - u * 10, 0, .5, 1 - u); }, 0, 1);
      A.shake(.05 + f * .012);
    },
    whirl: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      if (A.art('whirl_4')) A.addFx(.4, u => A.flip('whirl_4', x, y, u, s)); else A.addFx(.4, u => A.spr('x_gash', x, y, rnd(-1, 1), .45 * s, 1 - u * u));
      drops(A, x, y, 4, 160);
    },
    sunlance: (A, d) => {
      const [x, y, s] = spot(A, d.m), [hx, hy] = A.HAND;
      const ax = hx + 10, ay = hy + (y - hy) * .2;
      if (A.art('sunlance_2')) { const k = A.sk('sunlance_2'), L = Math.hypot(x + 16 - ax, y - ay); A.addFx(.28, u => A.flip('sunlance_2', (ax + x + 16) / 2, (ay + y) / 2, u, L / k.w, 1, u, Math.atan2(y - ay, x + 16 - ax) - .09)); }
      else A.addFx(.28, u => { const c = A.ctx(); jag(c, [[ax, ay], [x + 16, y]], 7 * (1 - u) + 1, GOLD, 1 - u); });
      if (A.art('sunlance_1')) A.addFx(.24, u => A.flip('sunlance_1', x - 25 * s, y, u, s));
      else A.addFx(.24, u => A.spr('x_sunlance', x - 40 + u * 30, y, 0, .55 * s, 1 - u * u));
      pop(A, x, y, 17 * s, PALE, .18);
      if (A.art('sunlance_5')) A.addFx(.5, u => A.flip('sunlance_5', x + 2, y - 16, u), .05);
      else A.addFx(.5, u => A.spr('s_burn', x + 2, y - 8 - u * 16, 0, .7, 1 - u), .05);
      A.burst(x, y, GOLD, 5, 130, 3, .45); A.burst(x, y, '#ff8a2e', 3, 110, 3, .4); A.shake(.06);
    },
    cleaver: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      slash(A, x - 20, y - 8, 42 * s, -2, 1.1, 16 * s, '#ffcfc8', '#e8321e', .28);
      if (A.art('cleaver_6')) A.addFx(.5, u => A.flip('cleaver_6', x - 8, y, u, s), .04);
      else A.addFx(.5, u => A.spr('x_gash', x - 8, y, .2, .6 * s, 1 - u * u), .04);
      pop(A, x, y, 18 * s, '#ffb0a0', .16);
      drops(A, x, y, 7, 180); A.burst(x, y, '#7a1018', 3, 120, 4.5, .5); A.decal(x, DRED, .9, 18 * s); A.shake(.09);
    },
    rampage: (A, d) => { const [x, y, s] = spot(A, d.m); slash(A, x - 10, y, 26 * s, -1.4, 1.2, 9 * s, '#ffcfc8', '#e8321e', .2); A.burst(x, y, RED, 3, 120, 3, .4); }
  };

  const CORE = {
    cleave: (A, d) => {
      glint(A, A.HX + 6, A.GY - 98, STEEL, .14, 1.5);
      if (A.art('cleave_1')) A.addFx(.44, u => A.flip('cleave_1', A.HX - 10 + 370 * u, A.GY - 44, u));
      else sweep(A, A.HX - 10, A.HX + 360, A.GY - 44, 78, 28, STEEL, RED, .44);
      A.later(.05, () => { A.hitStop(.05); A.shake(.26); });
      if (A.art('cleave_0')) A.addFx(.5, u => A.flip('cleave_0', A.HX + 20 + u * 330, A.GY - 2, u, 1, 1 - u * .5));
      else A.addFx(.5, (u, t) => { const c = A.ctx(), x = A.HX + 20 + u * 330; c.save(); c.globalAlpha = .5 * (1 - u); c.fillStyle = '#e8d6b0'; c.beginPath(); c.ellipse(x, A.GY - 2, 30, 6, 0, 0, TAU); c.fill(); c.restore(); });
    },
    bash: (A, d) => {
      const [x, y, s] = spot(A, d.m), x0 = A.HX + 26, y0 = A.GY - 52;
      A.addFx(.5, u => { const k = Math.min(1, u / .2), b = u < .2 ? k * k : 1 - (u - .2) / .8 * .6, px = x0 + (x - 22 * s - x0) * b, py = y0 + (y - 4 - y0) * b; if (A.art('bash_0')) return A.flip('bash_0', px, py, 0, 1, u < .2 ? .4 + k * .6 : 1 - (u - .2) / .8, Math.min(.99, u / .35)); A.spr('k_wShield', px, py, (u < .2 ? -.3 + k * .3 : (u - .2) * -.8), .42 + (u < .2 ? k * .1 : 0), u < .2 ? .4 + k * .6 : 1 - (u - .2) / .8); });
      A.later(.1, () => {
        A.hitStop(.06); A.shake(.32);
        pop(A, x - 4, y, 34 * s, '#e8fbff', .22, 10);
        if (A.art('bash_3')) A.addFx(.3, u => A.flip('bash_3', x + 3 * s, y + 4 * s, u, s));
        else A.addFx(.3, u => rays(A.ctx(), x, y, 18 * s, (34 + u * 40) * s, 10, .2, SHC, 3.5, 1 - u));
        A.ring(x, y, SHC, 8, 66 * s, .35, 6);
        A.burst(x, y, '#c8d4e0', 8, 200, 4, .5); A.burst(x, y, '#ffffff', 5, 160, 3, .4);
        A.decal(x, '#8a6a5a', .8, 30 * s); A.burst(x, A.GY - 4, '#d8c4a0', 6, 110, 4, .5);
      });
    },
    aegis: (A, d) => {
      const [x, y, s] = spot(A, d.m), x0 = A.HX + 26, y0 = A.GY - 52;
      A.glow(x0, y0, '#ffe27acc', 40, .2);
      A.addFx(.55, u => { const k = Math.min(1, u / .27), b = u < .27 ? k * k : 1 - (u - .27) / .73 * .7, px = x0 + (x - 20 * s - x0) * b, py = y0 + (y - 4 - y0) * b, al = u < .27 ? .5 + k * .5 : 1 - (u - .27) / .73;
        if (A.art('aegis_0')) return A.flip('aegis_0', px, py, 0, 1, al, Math.min(.99, u / .27));
        if (u < .27 && !A.reduce()) for (let i = 1; i <= 2; i++) A.spr('a_aegisShield', px - i * 22, py, 0, .34, al * (.4 - i * .12));
        A.spr('a_aegisShield', px, py, u < .27 ? 0 : (u - .27) * -1, .34 + (u < .27 ? k * .06 : 0), al); });
      A.later(.15, () => {
        A.hitStop(.06); A.shake(.32);
        pop(A, x - 6, y, 40 * s, PALE, .24, 12);
        if (A.art('aegis_5')) A.addFx(.4, u => A.flip('aegis_5', x, y, u, s));
        else A.addFx(.4, u => rays(A.ctx(), x, y, 20 * s, (40 + u * 50) * s, 12, u * .6, GOLD, 4, 1 - u));
        A.ring(x, y, GOLD, 10, 70 * s, .38, 6); A.burst(x, y, GOLD, 9, 200, 3.6, .5); A.burst(x, y, '#fffbe0', 5, 150, 3, .4);
        A.decal(x, '#ffcf4a', .9, 30 * s);
        if (A.art('aegis_2')) A.addFx(.45, u => A.flip('aegis_2', A.HX, A.GY - 46, u));
        else A.addFx(.45, u => ellRing(A.ctx(), A.HX, A.GY - 46, 26 + u * 26, 40 + u * 34, 5 * (1 - u) + 1, GOLD, 1 - u), 0);
      });
    },
    whirl: (A, d) => {
      const cx = A.HX + 120, cy = A.GY - 40, art = A.art('whirl_0');
      if (art) A.addFx(.8, u => A.flip('whirl_0', cx, cy, u, 1, fade(u, .1, .82)), .06);
      else A.addFx(.8, (u, t) => {
        const c = A.ctx(), al = fade(u, .1, .82);
        c.save(); c.translate(cx, cy); c.scale(1, .34);
        for (let i = 0; i < 3; i++) { const a = -t * 15 + i * TAU / 3; cres(c, 0, 0, 150, a, a + 1.5, 26, '#ffd8d0', '#e8321e', al); }
        if (!A.reduce()) for (let i = 0; i < 3; i++) { const a = -t * 15 + i * TAU / 3 + .6; cres(c, 0, 0, 104, a, a + 1.2, 18, RED, DRED, al * .7); }
        c.restore();
        A.spr('a_whirl', A.HX + 8, A.GY - 42, -t * 18, .5, al * .9);
      }, .06);
      for (let i = 0; i < 3; i++) A.later(.1 + i * .22, () => {
        A.shake(.22); if (!i) A.hitStop(.045);
        if (art) { A.addFx(.3, u => A.flip('whirl_2', cx, cy + 20, u)); A.addFx(.33, u => A.flip('whirl_1', cx, A.GY, u)); return; }
        A.addFx(.3, u => ellRing(A.ctx(), cx, cy + 20, 60 + u * 110, 12 + u * 20, 3 * (1 - u) + 1, '#ffd8d0', (1 - u) * .8));
        A.addFx(.35, u => { const c = A.ctx(); c.save(); c.globalAlpha = .45 * (1 - u); c.fillStyle = '#e8d6b0'; c.beginPath(); c.ellipse(cx, A.GY, 90 + u * 70, 10, 0, 0, TAU); c.fill(); c.restore(); });
      });
    },
    verdict: (A, d) => {
      const ts = d.targets || [], cx = ts.length ? ts.reduce((a, m) => a + A.mpos(m)[0], 0) / ts.length : A.HX + 180;
      if (A.art('verdict_2')) { const k = A.sk('verdict_2'); A.addFx(.35, u => A.flip('verdict_2', cx, k.cy, u, 1, Math.min(1, u * 4))); }
      else A.addFx(.35, u => { const c = A.ctx(); rays(c, cx, 30, 14, 30 + u * 30, 10, u * 2, PALE, 3, Math.min(1, u * 4) * .9); A.spr('x_hammer', cx, -70 + u * u * 150, -.5 + u * .5, .7, Math.min(1, u * 4)); });
      A.glow(cx, 40, '#fff3a0cc', 70, .35);
      gather(A, cx, 40, PALE, 6, .35, 60);
    },
    skullsplit: (A, d) => { glint(A, A.HX + 8, A.GY - 98, '#ffb0a0', .3, 1.5); gather(A, A.HX + 4, A.GY - 60, RED, 6, .3, 40); A.glow(A.HX, A.GY - 50, '#ff3a2ecc', 50, .4); }
  };

  const CAST = {
    squire: (A, d) => {
      const x = A.HX + 52, y = A.GY - 30;
      if (A.art('squire_1')) { const k = A.sk('squire_1'); A.addFx(.5, u => A.flip('squire_1', x, A.GY - k.h / 2, u)); }
      else A.addFx(.5, u => beam(A.ctx(), x, 0, A.GY, 30 * (1 - u), '#ffe27a', 1 - u));
      A.later(.1, () => { pop(A, x, y, 26, STEEL, .2, 8); A.ring(x, y, SHC, 8, 46, .35, 5); A.burst(x, y, '#ffe27a', 6, 140, 3, .5); A.decal(x, '#8a6a5a', .6, 22); A.shake(.12); });
      for (let i = 0; i < 3; i++) A.addFx(.7, u => A.spr('s_star', x - 16 + i * 16, y - 20 - u * 30, u * 3, .25, 1 - u), .1 + i * .06);
    },
    quake: (A, d) => {
      const X = A.HX + 70, ts = d.targets || []; A_GY = A.GY;
      A.addFx(.45, u => { const c = A.ctx(); c.save(); c.globalAlpha = u * .7; c.fillStyle = '#ff8a4a'; c.beginPath(); c.ellipse(X, A.GY, 20 + u * 30, 5 + u * 4, 0, 0, TAU); c.fill(); c.restore(); if (A.art('quake_0')) { const k = A.sk('quake_0'); A.flip('quake_0', X, -120 + (A.GY - 116 + 120) * u * u + 116 - k.h / 2, u, 1, Math.min(1, u * 4)); } else A.spr('k_wSword', X, -120 + (A.GY - 116 + 120) * u * u, 0, .62, Math.min(1, u * 4)); });
      A.later(.3, () => A.shake(.15));
      A.later(.45, () => {
        A.hitStop(.11); A.punch(.14, A.HX + 160); A.shake(.75); A.flash('#fff3e0', .3);
        if (A.art('quake_4')) { const k = A.sk('quake_4'); A.addFx(1.5, (u, t) => A.flip('quake_4', X, k.cy, u, 1, u > .75 ? (1 - u) / .25 : 1, t / .5)); }
        else A.addFx(1.5, u => A.spr('k_wSword', X, A.GY - 116 + 14 * Math.min(1, u * 8), 0, .62, u > .75 ? (1 - u) / .25 : 1));
        pop(A, X, A.GY - 10, 56, '#ffd8a0', .28, 12); A.ring(X, A.GY - 6, '#ff8a4a', 10, 120, .5, 7);
        const pts = []; for (let x = X; x <= A.W + 10; x += 14) pts.push([x, A.GY + (pts.length % 2 ? -5 : 4) * (1 + Math.random())]);
        if (A.art('quake_1')) { const k = A.sk('quake_1'), sc = (A.W + 10 - X) / k.w; A.addFx(1.4, (u, t) => { const c = A.ctx(), g = Math.min(1, u * 6); c.save(); c.beginPath(); c.rect(X, 0, (A.W + 10 - X) * g, A.H); c.clip(); A.flip('quake_1', X + k.w * sc / 2, A.GY, u, sc, u > .7 ? (1 - u) / .3 : 1, t / .35); c.restore(); }); }
        else A.addFx(1.4, u => { const c = A.ctx(), g = Math.min(1, u * 6), k = Math.max(2, Math.ceil(pts.length * g)), al = u > .7 ? (1 - u) / .3 : 1; jag(c, pts.slice(0, k), 6, '#ff6a2e', al); jag(c, pts.slice(0, k), 2.5, '#ffe27a', al); });
        A.burst(X, A.GY - 8, '#d8c4a0', 10, 200, 5, .7); A.burst(X, A.GY - 8, '#8a6a5a', 8, 240, 4.5, .8);
        ts.forEach((m, i) => { const [x, , s] = spot(A, m), dl = Math.max(0, x - X) / 900; if (A.art('quake_7')) { const k = A.sk('quake_7'); A.addFx(.7, u => A.flip('quake_7', x, A.GY + 4 - k.h * s / 2, u, s), dl); } else A.addFx(.7, u => rock(A.ctx(), x, 46 * s * (u < .2 ? u / .2 : u > .6 ? (1 - u) / .4 : 1), 18 * s, 1), dl); A.later(dl, () => { A.burst(x, A.GY - 10, '#8a6a5a', 6, 200, 4.5, .6); A.decal(x, '#5a3a2a', 1.3, 34 * s); }); });
      });
      A.later(.7, () => ts.forEach(m => { if (m.dead) return; const [x, y, s] = spot(A, m); spray(A, x, y, RED, 10); slash(A, x - 30 * s, y - 30 * s, 50 * s, .3, 1.9, 10 * s, '#ffd0d4', RED, .3); slash(A, x + 30 * s, y - 30 * s, 50 * s, PI - .3, PI - 1.9, 10 * s, '#ffd0d4', RED, .3); pop(A, x, y, 24 * s, '#ff8a9a', .22); A.decal(x, DRED, 1.2, 26 * s); }));
      A.later(.7, () => A.shake(.4));
    },
    roar: (A, d) => {
      const hx = A.HX + 10, hy = A.GY - 74;
      pop(A, hx, hy, 22, '#ffd0d4', .2, 10); A.shake(.32); A.punch(.04, A.HX + 60);
      A.ring(A.HX, A.GY - 46, RED, 14, 70, .4, 6);
      for (let i = 0; i < n2(A, 4); i++) A.addFx(.6, u => A.art('roar_1') ? A.flip('roar_1', hx + 24 + u * 240, hy + 18 * u, u, 1, 1 - u * .5) : cres(A.ctx(), hx, hy + 18 * u, 24 + u * 240, -.6, .6, 14 * (1 - u) + 3, STEEL, RED, 1 - u), i * .1);
      (d.targets || []).forEach(m => { const [x, y, s] = spot(A, m), dl = Math.max(0, x - hx) / 420; A.later(dl, () => { if (A.art('roar_5')) A.addFx(.5, u => A.flip('roar_5', x, y, u, s)); else A.ring(x, y, RED, 6, 34 * s, .3, 5); if (has(m, 'bleed')) { refresh(A, x, y, s, 0); drops(A, x, y, 4, 120); } }); });
      mist(A, '#ff6a5a', 8, .16);
    },
    dawn: (A, d) => {
      if (A.art('dawn_3')) { const k = A.sk('dawn_3'); A.addFx(.55, u => A.flip('dawn_3', A.HX + k.cx - 90, k.cy, u, 1, Math.min(1, u * 4))); }
      else A.addFx(.55, (u, t) => { const c = A.ctx(), sx = A.HX + 170, sy = 34 + (1 - u) * -30; rays(c, sx, sy, 22, 40 + u * 40, 14, t * .8, PALE, 3.5, Math.min(1, u * 3)); c.save(); c.globalAlpha = Math.min(1, u * 3); c.beginPath(); c.arc(sx, sy, 16 + u * 10, 0, TAU); c.fillStyle = '#ffe27a'; c.fill(); c.lineWidth = 4; c.strokeStyle = O; c.stroke(); c.beginPath(); c.arc(sx, sy, 9 + u * 6, 0, TAU); c.fillStyle = '#fffbe0'; c.fill(); c.restore(); });
      glint(A, A.HX + 10, A.GY - 108, PALE, .5, 2);
      gather(A, A.HX + 10, A.GY - 108, GOLD, 6, .5, 50);
      A.glow(A.HX + 10, A.GY - 108, '#ffe27acc', 60, .5);
    },
    rage: (A, d) => {
      A.hitStop(.08); A.punch(.12, A.HX); A.shake(.55); A.flash('#ff3a2e', .3);
      const art = A.art('rage_5');
      if (art) {
        A.addFx(1.1, u => A.flip('rage_5', A.HX + 4, A.GY - 120 - u * 16, u));
        A.addFx(.68, u => A.flip('rage_4', A.HX + 2, A.GY - 56, u));
        A.addFx(.6, u => A.flip('rage_3', A.HX, A.GY - 50, u));
      } else {
        A.addFx(1.1, u => A.spr('k_wRage', A.HX + 4, A.GY - 120 - u * 16, Math.sin(u * 30) * .04 * (1 - u), .32 + Math.min(1, u * 5) * .26, fade(u, .08, .6)));
        A.addFx(.7, u => A.spr('a_rageAura', A.HX, A.GY, 0, .45 + u * .45, 1 - u));
        A.addFx(.6, (u, t) => rays(A.ctx(), A.HX, A.GY - 50, 30 + u * 20, 60 + u * 90, 12, t * 2, RED, 4, 1 - u));
      }
      A.ring(A.HX, A.GY - 50, RED, 16, 110, .5, 7); A.later(.12, () => A.ring(A.HX, A.GY - 50, '#ffb02e', 10, 80, .4, 5));
      A.burst(A.HX, A.GY - 50, RED, 12, 220, 4, .7); A.burst(A.HX, A.GY - 50, '#ffb02e', 6, 180, 3, .5);
      if (art) A.addFx(8, (u, t) => A.flip('rage_1', A.HX, A.GY - 20, u, 1, fade(u, .05, .9), t / .5), 0, 1);
      else A.addFx(8, (u, t) => { if (Math.floor(t * 6) % 2) return; A.spr('a_rageAura', A.HX, A.GY, 0, .3, .2 * fade(u, .05, .9)); }, 0, 1);
      mist(A, RED, 8, .3);
    },
    rampage: (A, d) => {
      A.hitStop(.08); A.punch(.12, A.HX + 40); A.shake(.55); A.flash('#ff5a2e', .28);
      const art = A.art('rampage_5');
      if (art) A.addFx(.68, u => A.flip('rampage_5', A.HX, A.GY - 50, u));
      else A.addFx(.7, u => A.spr('x_rampAura', A.HX, A.GY, 0, .5 + u * .4, 1 - u));
      const x = A.HX + 6, y = A.GY - 110;
      slash(A, x - 50, y - 40, 110, .15, 1.45, 24, '#ffd8d0', '#e8321e', .7);
      slash(A, x + 50, y - 40, 110, PI - .15, PI - 1.45, 24, '#ffd8d0', '#e8321e', .7, .08);
      A.later(.12, () => { pop(A, x, y + 10, 40, '#ffb0a0', .3, 10); A.burst(x, y + 10, RED, 10, 220, 4, .6); });
      A.ring(A.HX, A.GY - 50, '#ff6a2e', 16, 120, .5, 7);
      if (art) {
        A.addFx(.78, u => A.flip('rampage_2', A.HX + 1, A.GY - 10, u));
        A.addFx(8, (u, t) => A.flip('rampage_1', A.HX, A.GY - 6, u, 1, .8 * fade(u, .04, .9), t / .5), 0, 1);
        mist(A, '#ff6a2e', 8, .2);
        return;
      }
      A.addFx(.8, (u, t) => { for (let i = 0; i < 5; i++) A.spr('s_burn', A.HX - 30 + i * 15, A.GY - 2 - Math.abs(Math.sin(t * 9 + i)) * 10, 0, .9 + Math.sin(t * 13 + i) * .1, 1 - u); });
      A.addFx(8, (u, t) => { for (let i = 0; i < 3; i++) A.spr('s_burn', A.HX - 16 + i * 16, A.GY - 2 - Math.abs(Math.sin(t * 7 + i * 2)) * 6, 0, .55, .55 * fade(u, .04, .9)); }, 0, 1);
      mist(A, '#ff6a2e', 8, .2);
    },
    sunhalo: (A, d) => {
      if (A.art('sunhalo_2')) A.addFx(.4, u => A.flip('sunhalo_2', A.HX, A.GY - 150, u, 1, Math.min(1, u * 4)));
      else A.addFx(.4, (u, t) => { const c = A.ctx(); rays(c, A.HX, A.GY - 150, 26, 40 + u * 34, 12, t * 1.5, PALE, 4, Math.min(1, u * 4)); A.spr('x_halo', A.HX, A.GY - 150, t * .6, .2 + u * .4, Math.min(1, u * 4)); });
      gather(A, A.HX, A.GY - 150, GOLD, 8, .3, 70);
      A.glow(A.HX, A.GY - 150, '#fff3a0cc', 80, .4);
    }
  };

  const ADV = {
    dawn: (A, d) => {
      const ts = A.foes(); A.hitStop(.1); A.punch(.14, A.HX + 170); A.shake(.65); A.flash('#fff6c8', .5);
      ts.slice(0, 5).forEach(m => { const [x, y, s] = spot(A, m);
        const pp = A.art('dawn_12'), pk = A.sk('dawn_12');
        A.addFx(.9, u => { const c = A.ctx(); beam(c, x, 0, A.GY, 54 * s * (u < .1 ? u / .1 : 1 - u * .7) * (pp ? .6 : 1), '#ffe27a', u < .1 ? 1 : 1 - (u - .1) / .9); if (pp) A.flip('dawn_12', x, A.GY - pk.h * s * .62, u, s * 1.25); else A.spr('a_dawnPillar', x, A.GY, 0, .55, (1 - u) * .8, .5); });
        pop(A, x, y, 30 * s, PALE, .26, 10); A.burst(x, y, GOLD, 7, 200, 3.5, .6); A.decal(x, '#ffcf4a', 1.4, 34 * s);
        if (A.art('dawn_9')) A.addFx(.5, u => A.flip('dawn_9', x, A.GY - 2, u, s * .8));
        else A.addFx(.5, u => rays(A.ctx(), x, A.GY - 2, 10, 30 + u * 40, 8, 0, PALE, 3, 1 - u));
      });
      if (A.art('dawn_8')) { const k = A.sk('dawn_8'); A.addFx(k.life, u => A.flip('dawn_8', A.HX, A.GY - k.h / 2, u)); }
      else A.addFx(.9, u => beam(A.ctx(), A.HX, 0, A.GY, 40 * (1 - u), '#ffe27a', (1 - u) * .8));
      A.ring(A.HX, A.GY - 46, '#9dff7a', 14, 70, .5, 6);
      for (let i = 0; i < n2(A, 5); i++) plus(A, A.HX - 24 + i * 12, A.GY - 40 - (i % 2) * 20, i % 2 ? '#9dff7a' : PALE, .9, i * .07);
    },
    sunlance: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('sunlance_4')) A.addFx(.25, u => A.flip('sunlance_4', x - 35 * s, y, u, s)); else A.addFx(.25, u => jag(A.ctx(), [[x - 90 * s, y], [x + 20 * s, y]], 6 * (1 - u) + 1, GOLD, 1 - u)); pop(A, x, y, 14 * s, PALE, .16); },
    verdict: (A, d) => {
      const ts = d.targets || []; A.hitStop(.07); A.shake(.38); A.flash('#fff6c0', .3);
      ts.forEach(m => { const [x, y, s] = spot(A, m), bn = has(m, 'burn');
        if (A.art('verdict_8')) A.addFx(.68, u => A.flip('verdict_8', x, A.GY - 2, u, s));
        else A.addFx(.7, u => A.spr('x_verdictRing', x, A.GY - 2, 0, (.22 + u * .3) * s, 1 - u));
        if (A.art('verdict_7')) { const k = A.sk('verdict_7'); A.addFx(.4, u => A.flip('verdict_7', x, A.GY - k.h / 2, u, 1)); }
        else A.addFx(.4, u => beam(A.ctx(), x, 0, A.GY, 34 * s * (1 - u), '#ffe27a', 1 - u));
        pop(A, x, y, (bn ? 34 : 26) * s, bn ? '#ffb02e' : PALE, .24, 10);
        A.burst(x, y, GOLD, 6, 180, 3.5, .5); if (bn) A.burst(x, y, '#ff8a2e', 6, 200, 3.5, .5);
        A.decal(x, '#ffcf4a', 1, 30 * s);
      });
      const cx = ts.length ? ts.reduce((a, m) => a + A.mpos(m)[0], 0) / ts.length : A.HX + 180;
      if (A.art('verdict_4')) A.addFx(.5, u => A.flip('verdict_4', cx, A.GY - 2, u));
      else A.addFx(.5, u => ellRing(A.ctx(), cx, A.GY - 2, 30 + u * 170, 6 + u * 22, 6 * (1 - u) + 1, GOLD, 1 - u));
      if (A.art('verdict_3')) A.addFx(.4, u => A.flip('verdict_3', cx, 80, u));
      else A.addFx(.4, u => A.spr('x_hammer', cx, 80 + u * 6, 0, .7, 1 - u));
    },
    sunhalo: (A, d) => {
      A.hitStop(.1); A.punch(.13, A.HX + 140); A.shake(.6); A.flash('#fff6c0', .4);
      const hx = A.HX, hy = A.GY - 150;
      if (A.art('sunhalo_7')) A.addFx(.5, u => A.flip('sunhalo_7', hx, hy, u));
      else A.addFx(.5, u => { A.spr('x_halo', hx, hy, u * 2, .6 + u * .3, 1 - u); rays(A.ctx(), hx, hy, 36, 60 + u * 60, 12, u, PALE, 5, 1 - u); });
      A.foes().slice(0, 5).forEach((m, i) => { const [x, y, s] = spot(A, m);
        if (A.art('sunhalo_6')) A.addFx(.45, u => A.flip('sunhalo_6', (hx + x) / 2, (hy + y) / 2, u, Math.hypot(x - hx, y - hy) / 161, 1, u, Math.atan2(y - hy, x - hx) - Math.atan2(118, 110)));
        else A.addFx(.45, u => { const c = A.ctx(), g = Math.min(1, u * 4); jag(c, [[hx, hy], [hx + (x - hx) * g, hy + (y - hy) * g]], 8 * (1 - u) + 1, GOLD, 1 - u); });
        if (A.art('sunhalo_8')) { const k = A.sk('sunhalo_8'); A.addFx(.8, u => A.flip('sunhalo_8', x, A.GY + 7 - k.h / 2, u), .05); }
        else A.addFx(.8, u => { beam(A.ctx(), x, 0, A.GY, 40 * s * (1 - u), '#ffe27a', 1 - u); A.spr('x_sunBeam', x, A.GY, 0, .5, fade(u, .1, .5), .5); }, .05);
        A.later(.08, () => { pop(A, x, y, 28 * s, PALE, .24, 10); A.burst(x, y, '#ff8a2e', 5, 180, 3.5, .5); A.burst(x, y, GOLD, 5, 160, 3, .5); A.decal(x, '#ff8a2e', 1.2, 30 * s); });
      });
      A.addFx(8, (u, t) => A.art('sunhalo_5') ? A.flip('sunhalo_5', hx, A.GY - 126, u, 1, .8 * fade(u, .04, .94), t / .9) : A.spr('x_halo', hx, A.GY - 126, t * .4, .24, .7 * fade(u, .04, .94)), 0, 1);
    },
    skullsplit: (A, d) => {
      const m = d.m, [x, y, s] = spot(A, m), [hx, hy] = A.HAND;
      const art = A.art('skullsplit_0');
      if (art) A.addFx(.4, u => { const px = hx + (x - hx) * u, py = hy - 20 + (y - 10 - hy + 20) * u - Math.sin(u * PI) * 90;
        if (!A.reduce()) for (let i = 1; i <= 3; i++) { const v = Math.max(0, u - i * .05); A.flip('skullsplit_0', hx + (x - hx) * v, hy - 20 + (y - 10 - hy + 20) * v - Math.sin(v * PI) * 90, u, 1, .35 - i * .08, v); }
        A.flip('skullsplit_0', px, py, u, 1 + u * .25, 1); });
      else A.addFx(.4, (u, t) => { const px = hx + (x - hx) * u, py = hy - 20 + (y - 10 - hy + 20) * u - Math.sin(u * PI) * 90;
        if (!A.reduce()) for (let i = 1; i <= 3; i++) { const v = Math.max(0, u - i * .05), qx = hx + (x - hx) * v, qy = hy - 20 + (y - 10 - hy + 20) * v - Math.sin(v * PI) * 90; A.spr('x_axeSpin', qx, qy, (t - i * .02) * 16, .6, .35 - i * .08); }
        A.spr('x_axeSpin', px, py, t * 16, .6 + u * .15, 1); });
      A.later(.4, () => {
        A.hitStop(.07); A.shake(.4); A.punch(.06, x);
        slash(A, x - 50 * s, y - 10, 64 * s, -1.25, 1.25, 24 * s, '#ffd8d0', '#e8321e', .36);
        pop(A, x, y, 40 * s, '#ff8a9a', .26, 10);
        spray(A, x, y - 10, RED, 14); drops(A, x, y, 8, 220);
        if (art) { A.addFx(.8, u => A.flip('skullsplit_6', x, A.GY - 25, u)); A.addFx(.5, u => A.flip('skullsplit_5', x, A.GY - 2, u)); }
        else {
          A.addFx(.8, u => A.spr('x_crater', x, A.GY + 2, 0, .55 + u * .1, 1 - u * u));
          A.addFx(.5, u => ellRing(A.ctx(), x, A.GY - 2, 20 + u * 200, 6 + u * 20, 6 * (1 - u) + 1, RED, 1 - u));
        }
        A.decal(x, DRED, 1.5, 40 * s); A.burst(x, A.GY - 6, '#d8c4a0', 8, 200, 4.5, .6);
      });
    }
  };

  const CRIT = {};
  for (const k of ['hack', 'twin', 'rend', 'smite', 'maul', 'sunlance', 'cleaver', 'cleave']) CRIT[k] = HIT[k];

  fxAdd({ FX, WIND, HIT, CRIT, CORE, CAST, ADV });
}
