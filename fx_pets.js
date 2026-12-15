{
  const O = '#2b1d2f', PI = Math.PI, TAU = PI * 2, T = .35, MARK = '#c27aff';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const fade = (u, a = .12, b = .7) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const n2 = (A, n) => A.reduce() ? Math.ceil(n / 2) : n;
  const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : m.sc || 1]; };
  const has = k => typeof PetArt !== 'undefined' && !!PetArt.fx[k];
  const few = (A, a) => a.slice(0, A.reduce() ? 3 : 5);

  const blob = (c, x, y, r, col) => { if (r <= .3) return; c.beginPath(); c.arc(x, y, r + 1.6, 0, TAU); c.fillStyle = O; c.fill(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
  const starP = (c, R, r, k) => { c.beginPath(); for (let i = 0; i < k * 2; i++) { const a = i * PI / k, q = i % 2 ? r : R; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); };
  const spike = (c, x, y, R, r, k, rot, col, inner = '#fff', al = 1, w = 3) => {
    if (R < 1 || al <= .01) return;
    c.save(); c.globalAlpha = Math.min(1, al); c.translate(x, y); c.rotate(rot);
    starP(c, R, r, k); c.lineJoin = 'round'; c.lineWidth = w; c.strokeStyle = O; c.stroke(); c.fillStyle = col; c.fill();
    if (inner) { starP(c, R * .5, r * .5, k); c.fillStyle = inner; c.fill(); }
    c.restore();
  };
  const pop = (A, x, y, R, col, d = .16, k = 8, dl = 0) => { const r0 = rnd(0, PI); A.addFx(d, u => spike(A.ctx(), x, y, R * (.5 + u * .6), R * .34 * (1 - u * .5), k, r0 + u * .5, col, '#fff', 1 - u * u), dl); };
  const glint = (A, x, y, col, d = .16, s = 1, dl = 0) => A.addFx(d, (u, t) => spike(A.ctx(), x, y, 9 * s * Math.sin(u * PI), 2 * s, 4, t * 4, col, '#fff', 1, 2.5), dl);
  const rays = (A, x, y, r0, r1, k, col, d = .22, dl = 0) => { const a0 = rnd(0, TAU); A.addFx(d, u => { const c = A.ctx(), q = r0 + (r1 - r0) * Math.sqrt(u); c.save(); c.globalAlpha = 1 - u; c.lineCap = 'round'; for (const [w, cc] of [[5, O], [2.4, col]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); for (let i = 0; i < k; i++) { const a = a0 + i * TAU / k, s = q * (i % 2 ? .7 : 1); c.moveTo(x + Math.cos(a) * (s * .55), y + Math.sin(a) * (s * .55)); c.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } c.stroke(); } c.restore(); }, dl, 1); };
  const sparks = (A, x, y, n, col, sp = 40, d = .28, dl = 0, up = 0) => {
    const P = Array.from({ length: n2(A, n) }, () => { const a = up ? rnd(-PI * .9, -PI * .1) : rnd(0, TAU); return [a, sp * rnd(.6, 1.15)]; });
    A.addFx(d, u => { const c = A.ctx(), e = 1 - (1 - u) ** 2, l = 9 * (1 - u) + 2; c.save(); c.lineCap = 'round'; c.globalAlpha = 1 - u * u; for (const [w, cc] of [[4.6, O], [2.2, col]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); for (const [a, v] of P) { const r = v * e, ca = Math.cos(a), sa = Math.sin(a); c.moveTo(x + ca * r, y + sa * r + 30 * u * u); c.lineTo(x + ca * (r + l), y + sa * (r + l) + 30 * u * u); } c.stroke(); } c.restore(); }, dl, 1);
  };
  const puff = (A, x, y, n, col, d = .6, dl = 0, sp = 14, al = .5) => {
    const P = Array.from({ length: n2(A, n) }, () => [rnd(-sp, sp), rnd(-3, 3), rnd(4, 8), rnd(12, 26)]);
    A.addFx(d, u => { const c = A.ctx(); c.save(); c.globalAlpha = al * (1 - u); c.fillStyle = col; for (const [ox, oy, r, vy] of P) { c.beginPath(); c.arc(x + ox * (.5 + u), y + oy - vy * u, r * (.6 + u * .8), 0, TAU); c.fill(); } c.restore(); }, dl, 1);
  };
  const gather = (A, x, y, col, d = .14, k = 4, r = 22) => { const a0 = rnd(0, TAU); A.addFx(d, u => { const c = A.ctx(), q = r * (1 - u * u); c.save(); c.globalAlpha = Math.min(1, u * 4); for (let i = 0, m = n2(A, k); i < m; i++) { const a = a0 + i * TAU / m + u * 2; blob(c, x + Math.cos(a) * q, y + Math.sin(a) * q, 2.6 - u, col); } c.restore(); }, 0, 1); };
  const wind = (A, px, py, col, hi = '#fff', d = .14) => { A.glow(px, py, col + 'cc', 30, d + .08); gather(A, px, py, col, d, 5, 26); glint(A, px + 4, py - 6, hi === '#fff' ? col : hi, .18, 1.1, d * .5); };
  const ring2 = (A, x, y, col, r0, r1, d = .28, w = 4, sq = 1, dl = 0) => A.addFx(d, u => { const c = A.ctx(), r = r0 + (r1 - r0) * (1 - (1 - u) ** 2); c.save(); c.globalAlpha = 1 - u; c.beginPath(); c.ellipse(x, y, r, r * sq, 0, 0, TAU); c.lineWidth = w * (1 - u) + 3; c.strokeStyle = O; c.stroke(); c.lineWidth = w * (1 - u) + 1; c.strokeStyle = col; c.stroke(); c.restore(); }, dl, 1);
  const hit = (A, x, y, s, o) => {
    pop(A, x, y, (o.R || 18) * 1.2 * s, o.core, .18, o.k || 8);
    A.glow(x, y, o.ring + 'cc', 42 * s, .25);
    ring2(A, x, y, o.ring, 10 * s, (o.rr || 34) * s, .24, 3);
    A.burst(x, y, o.p1, o.n || 5, 120, 3, .4); if (o.p2) A.burst(x, y, o.p2, 3, 90, 2.4, .35);
    if (o.sp) sparks(A, x, y, o.ns || 5, o.sp, 34 * s);
    if (o.puff) puff(A, x, y - 4, 3, o.puff, .55);
    if (o.decal) A.decal(x, o.decal, .8, 22 * s);
  };

  const tip = (x0, y0, x1, y1, arc) => u => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * PI) * arc];
  const shot = (A, k, x0, y0, x1, y1, o = {}) => {
    const d = o.d || .2, dl = o.dl ?? T - d, arc = o.arc || 0, at = tip(x0, y0, x1, y1, arc), own = has(k), tr = o.tr || ['#fff'], r = o.r || 4.5, gap = o.gap || .05;
    A.addFx(d, (u, t) => {
      const c = A.ctx(), n = A.reduce() ? 4 : 7, Q = [];
      for (let i = 0; i <= n; i++) { const v = u - i * gap * .6; if (v < 0) break; const [qx, qy] = at(v); Q.push([qx, qy + (o.drip ? i * i * .25 : 0)]); }
      c.save(); c.lineCap = 'round';
      for (const [k, col, dw] of [[1, O, 3], [1, tr[tr.length - 1], 0], [.45, tr[0], 0]]) for (let i = 1; i < Q.length; i++) { const f = 1 - i / (n + 1); c.globalAlpha = Math.min(1, f * 1.4); c.lineWidth = r * 2 * k * f + dw; c.strokeStyle = col; c.beginPath(); c.moveTo(...Q[i - 1]); c.lineTo(...Q[i]); c.stroke(); }
      if (o.dots && !A.reduce()) for (let i = 2; i < Q.length; i += 2) blob(c, Q[i][0] + Math.sin(t * 30 + i) * 3, Q[i][1] + i * 1.2, 1.6, tr[i % tr.length]);
      c.restore();
      const [hx, hy] = at(u), ang = o.spin ? t * o.spin : Math.atan2((y1 - y0) - Math.cos(u * PI) * PI * arc, x1 - x0);
      if (own) A.spr('p_' + k, hx, hy, ang, o.s || .5); else if (o.draw) o.draw(A.ctx(), hx, hy, ang, u, t);
    }, dl);
  };
  const zig = (x0, y0, x1, y1, n = 5, a = 9) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, p = [[x0, y0]]; for (let i = 1; i < n; i++) { const u = i / n, q = rnd(-a, a); p.push([x0 + dx * u + nx * q, y0 + dy * u + ny * q]); } p.push([x1, y1]); return p; };
  const line = (c, polys, cols, al) => { c.save(); c.globalAlpha = Math.max(0, Math.min(1, al)); c.lineJoin = c.lineCap = 'round'; for (const [w, col] of cols) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (const p of polys) { c.moveTo(p[0][0], p[0][1]); for (const q of p) c.lineTo(q[0], q[1]); } c.stroke(); } c.restore(); };
  const ZAP = [[8, O], [5, '#8a5aff'], [2.6, '#fff27a'], [1, '#fff']];
  const zap = (A, x0, y0, x1, y1, d = .2, dl = 0, w = 1) => { const a = zig(x0, y0, x1, y1, Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 22)), 9), b = a.map((q, i) => i && i < a.length - 1 ? [q[0] + rnd(-4, 4), q[1] + rnd(-4, 4)] : q), cw = ZAP.map(([v, c]) => [v * w, c]); A.addFx(d, (u, t) => line(A.ctx(), [(t * 40 | 0) % 2 ? b : a], cw, u < .5 ? 1 : (1 - u) / .5), dl); };
  const arcs = (A, x, y, n, r, d = .2, dl = 0) => { const P = []; for (let i = 0, m = n2(A, n); i < m; i++) { const a = i / m * TAU + rnd(-.4, .4); P.push(zig(x, y, x + Math.cos(a) * r * rnd(.7, 1.2), y + Math.sin(a) * r * rnd(.7, 1.2), 3, r * .2)); } A.addFx(d, u => line(A.ctx(), P, [[4.5, O], [2.4, '#fff27a'], [1, '#fff']], 1 - u), dl, 1); };
  const tongue = (c, x, y, h, w) => { c.beginPath(); c.moveTo(x - w, y); c.bezierCurveTo(x - w, y - h * .45, x - w * .35, y - h * .6, x, y - h); c.bezierCurveTo(x + w * .35, y - h * .6, x + w, y - h * .45, x + w, y); c.closePath(); };
  const fireT = (c, x, y, h, w) => { tongue(c, x, y, h, w); c.fillStyle = '#ff5a2e'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = O; c.stroke(); tongue(c, x, y, h * .7, w * .6); c.fillStyle = '#ffb02e'; c.fill(); tongue(c, x, y, h * .38, w * .3); c.fillStyle = '#fffbe0'; c.fill(); };
  const flames = (A, x, y, s, n = 2, d = .5, dl = 0) => { const P = Array.from({ length: n }, () => [rnd(-12, 12), rnd(0, TAU), rnd(12, 18)]); A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = fade(u, .15, .55); for (const [ox, ph, h] of P) fireT(c, x + ox * s, y + 8 * s, h * s * (1 + Math.sin(t * 18 + ph) * .15) * Math.min(1, u * 6), 5 * s); c.restore(); }, dl); };
  const embers = (A, x, y, n, sp = 16, d = .6, rise = 50, cols = ['#ffd24a', '#ff8a2e', '#ff5a2e'], dl = 0) => {
    const P = Array.from({ length: n2(A, n) }, (_, i) => [rnd(-sp, sp), rise * rnd(.6, 1.3), rnd(0, TAU), rnd(1.6, 2.8), cols[i % cols.length]]);
    A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u; for (const [ox, vy, ph, r, col] of P) blob(c, x + ox * (.4 + u) + Math.sin(t * 9 + ph) * 3, y - vy * u, r * (1 - u * .5), col); c.restore(); }, dl, 1);
  };
  const shards = (A, x, y, n, cols, sp = 120, sz = 4, d = .45, g = 380, dl = 0) => {
    const P = Array.from({ length: n2(A, n) }, (_, i) => { const a = rnd(0, TAU), v = sp * rnd(.5, 1.1); return [Math.cos(a) * v, Math.sin(a) * v - sp * .45, rnd(0, TAU), rnd(-12, 12), sz * rnd(.7, 1.3), cols[i % cols.length]]; });
    A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u * u; c.strokeStyle = O; c.lineWidth = 2; c.lineJoin = 'round'; for (const [vx, vy, r0, w, s, col] of P) { const qx = x + vx * t, qy = y + vy * t + g * t * t, r = r0 + w * t; c.fillStyle = col; c.beginPath(); c.moveTo(qx + Math.cos(r) * s * 1.7, qy + Math.sin(r) * s * 1.7); c.lineTo(qx + Math.cos(r + 2.5) * s * .7, qy + Math.sin(r + 2.5) * s * .7); c.lineTo(qx + Math.cos(r - 2.5) * s * .7, qy + Math.sin(r - 2.5) * s * .7); c.closePath(); c.stroke(); c.fill(); } c.restore(); }, dl);
  };
  const bubbles = (A, x, y, n, cols, d = .7, sp = 14, rise = 40, dl = 0) => {
    const P = Array.from({ length: n2(A, n) }, (_, i) => [rnd(-sp, sp), rise * rnd(.6, 1.2), rnd(0, .35), rnd(2.5, 4.5), cols[i % cols.length], rnd(0, TAU)]);
    A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.lineWidth = 1.6; for (const [ox, vy, d0, r, col, ph] of P) { const v = Math.max(0, u - d0) / (1 - d0); if (!v) continue; const bx = x + ox + Math.sin(t * 8 + ph) * 3, by = y - vy * v, rr = r * (v > .85 ? 1 + (v - .85) * 4 : 1); c.globalAlpha = v > .85 ? (1 - v) / .15 : 1; c.beginPath(); c.arc(bx, by, rr + 1.2, 0, TAU); c.fillStyle = O; c.fill(); c.beginPath(); c.arc(bx, by, rr, 0, TAU); c.fillStyle = col; c.fill(); c.beginPath(); c.arc(bx - rr * .35, by - rr * .35, rr * .3, 0, TAU); c.fillStyle = '#fff'; c.fill(); } c.restore(); }, dl, 1);
  };
  const plus = (A, x, y, col, d = .6, dl = 0) => A.addFx(d, u => { const c = A.ctx(), yy = y - u * 26, k = 4 + Math.min(1, u * 6) * 1.5; c.save(); c.globalAlpha = fade(u, .12, .55); c.lineCap = 'round'; for (const [w, cc] of [[6, O], [3, col]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(x - k, yy); c.lineTo(x + k, yy); c.moveTo(x, yy - k); c.lineTo(x, yy + k); c.stroke(); } c.restore(); }, dl, 1);
  const vine = (c, pts, g, al, cols = ['#5a8a2a', '#9be07a']) => {
    const k = Math.max(2, Math.ceil(pts.length * g)); if (al <= .01) return;
    c.save(); c.globalAlpha = al; c.lineCap = c.lineJoin = 'round';
    for (const [w, cc] of [[7, O], [4, cols[0]], [1.5, cols[1]]]) { c.beginPath(); for (let i = 0; i < k; i++) i ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]); c.lineWidth = w; c.strokeStyle = cc; c.stroke(); }
    for (let i = 3; i < k; i += 3) { const [x, y] = pts[i], s = i % 6 < 3 ? 1 : -1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * 6, y - 7, x + s * 10, y - 3); c.quadraticCurveTo(x + s * 5, y + 1, x, y); c.fillStyle = '#6fcf5a'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = O; c.stroke(); }
    c.restore();
  };
  const cloud = (c, x, y, s, al, dark = '#5a5a82', lite = '#8a8ab8') => { if (al <= .01) return; const P = [[-12, 2, 8], [0, -4, 10], [12, 1, 8], [4, 4, 8], [-5, 4, 7]]; c.save(); c.globalAlpha = al; c.fillStyle = O; for (const [ox, oy, r] of P) { c.beginPath(); c.arc(x + ox * s, y + oy * s, (r + 1.8) * s, 0, TAU); c.fill(); } c.fillStyle = dark; for (const [ox, oy, r] of P) { c.beginPath(); c.arc(x + ox * s, y + oy * s, r * s, 0, TAU); c.fill(); } c.fillStyle = lite; for (const [ox, oy, r] of P.slice(0, 3)) { c.beginPath(); c.arc(x + ox * s - 1, y + oy * s - 3 * s, r * .55 * s, 0, TAU); c.fill(); } c.restore(); };

  const DRAW = {
    thornShot: (c, x, y, a, u, t) => { spike(c, x, y, 11, 7, 9, t * 16, '#e8d8b8', null, 1, 2.5); blob(c, x, y, 6.5, '#8a5a3a'); blob(c, x + 2, y - 2, 2, '#c8925a'); },
    bogShot: (c, x, y) => { blob(c, x, y, 7, '#7ad84a'); c.save(); c.fillStyle = '#a85ad8'; for (const [ox, oy, r] of [[-3, 2, 2.2], [3, -1, 1.6], [0, 4, 1.3]]) { c.beginPath(); c.arc(x + ox, y + oy, r, 0, TAU); c.fill(); } c.fillStyle = '#e0ffb0'; c.beginPath(); c.arc(x + 2, y - 3, 1.8, 0, TAU); c.fill(); c.restore(); },
    shellShot: (c, x, y, a, u, t) => { c.save(); c.translate(x, y); c.rotate(t * 14); c.beginPath(); c.ellipse(0, 0, 9, 7, 0, 0, TAU); c.fillStyle = '#7ab84a'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = O; c.stroke(); c.beginPath(); c.moveTo(-4, -5); c.lineTo(0, -2); c.lineTo(4, -5); c.moveTo(0, -2); c.lineTo(0, 5); c.lineWidth = 1.6; c.stroke(); c.beginPath(); c.ellipse(-3, -3, 2.5, 1.5, -.5, 0, TAU); c.fillStyle = '#ffd24a'; c.fill(); c.restore(); },
    frostShot: (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(12, 0); c.lineTo(0, -5); c.lineTo(-9, 0); c.lineTo(0, 5); c.closePath(); c.fillStyle = '#9fe8ff'; c.fill(); c.lineWidth = 2.5; c.lineJoin = 'round'; c.strokeStyle = O; c.stroke(); c.beginPath(); c.moveTo(9, 0); c.lineTo(-5, 0); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke(); c.restore(); },
    rootShot: (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.ellipse(0, 0, 8, 6, 0, 0, TAU); c.fillStyle = '#a0683a'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = O; c.stroke(); c.beginPath(); c.ellipse(-5, 0, 4, 7, 0, 0, TAU); c.fillStyle = '#6a4a2a'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-14, -6, -18, -2); c.lineWidth = 2.5; c.strokeStyle = '#5ac85a'; c.stroke(); c.restore(); },
    rainShot: (c, x, y) => { c.save(); c.lineCap = 'round'; for (const [w, cc] of [[5, O], [2.6, '#fff27a']]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(x + 3, y - 12); c.lineTo(x - 2, y - 4); c.lineTo(x + 2, y - 3); c.lineTo(x - 2, y + 4); c.stroke(); } c.restore(); },
    moonShot: (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-4, -11); c.bezierCurveTo(10, -10, 14, 8, -4, 11); c.bezierCurveTo(4, 5, 4, -5, -4, -11); c.closePath(); c.fillStyle = '#fff3b0'; c.fill(); c.lineWidth = 2.5; c.lineJoin = 'round'; c.strokeStyle = O; c.stroke(); c.restore(); },
    inkShot: (c, x, y) => { blob(c, x, y, 7, '#3a2e5e'); c.save(); c.fillStyle = '#7ad84a'; c.globalAlpha = .6; c.beginPath(); c.arc(x + 2, y + 3, 3, 0, TAU); c.fill(); c.globalAlpha = .8; c.fillStyle = '#fff'; c.beginPath(); c.arc(x - 2, y - 3, 1.8, 0, TAU); c.fill(); c.restore(); }
  };
  const art = k => DRAW[k];

  const PET = {
    glowbug: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m);
      wind(A, px, py, '#ffe25a', '#fff6b0');
      shot(A, 'glowShot', px + 4, py, x, y, { arc: 8, s: .55, tr: ['#fff6b0', '#ffe25a'], r: 4 });
      A.later(T, () => { hit(A, x, y, s, { core: '#fff6b0', ring: '#ffe25a', p1: '#ffe25a', p2: '#fffbe0', n: 4, R: 16, decal: '#ffe25a' }); rays(A, x, y, 10 * s, 32 * s, 8, '#fff27a', .22); });
    },
    mossnail: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m);
      wind(A, px, py, '#9ae06a', '#bff4ff');
      shot(A, 'slimeShot', px + 4, py, x, y, { arc: 26, s: .55, tr: ['#e0ffb0', '#6ac85a'], r: 4, drip: 1, dots: 1 });
      A.later(T, () => { hit(A, x, y, s, { core: '#c8ff9a', ring: '#9fe8ff', p1: '#6ac85a', n: 4, R: 16, decal: '#9fe8ff' }); shards(A, x, y, 5, ['#e8fbff', '#9fe8ff'], 100, 3.5); A.addFx(.7, u => A.spr('s_chill', d.m.x, A.GY - 6, 0, .38 * s, 1 - u), 0, 1); });
    },
    emberpup: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m);
      wind(A, px, py, '#ff8a2e', '#ffd24a'); embers(A, px + 4, py - 2, 3, 6, .3, 20);
      shot(A, 'emberShot', px + 4, py, x, y, { arc: 10, s: .55, tr: ['#ffd24a', '#ff8a2e', '#ff5a2e'], r: 4.5, gap: .04 });
      A.later(T, () => { hit(A, x, y, s, { core: '#ffd24a', ring: '#ff7a2e', p1: '#ff7a2e', p2: '#ffd24a', n: 4, R: 18, decal: '#3a2a2a', puff: '#4a3a4a' }); flames(A, x, y, s, 2, .45); embers(A, x, y, 4, 14 * s, .6, 46); });
    },
    puffowl: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m);
      puff(A, px, py, 3, '#f4ecff', .3, 0, 10, .7); wind(A, px, py, '#d8b8ff', '#ffe27a');
      for (let i = 0; i < n2(A, 3); i++) shot(A, 'featherShot', px + 4, py - 4 + (i - 1) * 6, x - 4 + i * 4, y + (i - 1) * 10, { d: .18, dl: T - .18 + (i - 1) * .025, arc: (i - 1) * 14, s: .45, tr: ['#fff', '#d8b8ff'], r: 2.2 });
      A.later(T, () => {
        hit(A, x, y, s, { core: '#f4ecff', ring: '#d8b8ff', p1: '#d8b8ff', n: 3, R: 15, decal: '#d8b8ff' });
        const F = Array.from({ length: n2(A, 4) }, () => [rnd(-40, 40), rnd(-50, -20), rnd(0, TAU)]); A.addFx(.7, (u, t) => { for (const [vx, vy, r] of F) A.spr('p_featherShot', x + vx * u, y + vy * u + 50 * u * u, r + Math.sin(t * 9 + r) * .6, .3, 1 - u * u); }, 0, 1);
        for (let i = 0; i < n2(A, 3); i++) glint(A, x + rnd(-18, 18) * s, y + rnd(-22, 4) * s, '#ffcf4a', .22, .8, .05 + i * .07);
      });
    },
    tidepup: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m), hx = A.HX, hy = A.GY - 44;
      wind(A, px, py, '#aee8ff'); bubbles(A, px + 6, py, 2, ['#aee8ff'], .35, 4, 16);
      shot(A, 'bubbleShot', px + 4, py, x, y, { arc: 6, s: .55, tr: ['#e8fbff', '#aee8ff'], r: 3.2, gap: .06 });
      A.later(T, () => {
        hit(A, x, y, s, { core: '#e8fbff', ring: '#6ab8e8', p1: '#aee8ff', p2: '#fff', n: 5, R: 15, decal: '#6ab8e8' });
        ring2(A, x, y, '#aee8ff', 10 * s, 26 * s, .3, 3, 1, .05);
        const at = tip(x, y - 6, hx + 6, hy, 40);
        A.addFx(.26, u => { const c = A.ctx(), n = A.reduce() ? 2 : 4; for (let i = n; i >= 0; i--) { const v = Math.max(0, u - i * .06), [qx, qy] = at(v); c.save(); c.globalAlpha = i ? .7 - i * .14 : 1; blob(c, qx, qy, i ? 3 - i * .5 : 4.5, i % 2 ? '#aee8ff' : '#9dff9a'); c.restore(); } }, .06);
        A.later(.3, () => { A.glow(hx, hy, '#9dff9acc', 34, .35); ring2(A, hx, hy + 4, '#9dff9a', 8, 30, .35, 3, .5); for (let i = 0; i < n2(A, 3); i++) plus(A, hx - 12 + i * 12, hy - 6 - (i % 2) * 10, i % 2 ? '#aee8ff' : '#9dff9a', .6, i * .08); });
      });
    },
    gemhopper: (A, d, px, py) => {
      const m = d.m, [x, y, s] = spot(A, m);
      wind(A, px, py, '#ff7ac8', '#6ff2ff');
      shot(A, 'gemShot', px + 4, py, x, y, { arc: 22, s: .5, spin: 14, tr: ['#fff', '#6ff2ff', '#ff7ac8'], r: 3, dots: 1, gap: .045 });
      A.later(T, () => {
        hit(A, x, y, s, { core: '#ffd8f0', ring: '#ff7ac8', p1: '#ff7ac8', n: 3, R: 16, k: 6, decal: MARK });
        shards(A, x, y, 6, ['#ff7ac8', '#6ff2ff', '#ffd8f0'], 110, 3.5, .45);
        A.addFx(.55, (u, t) => { if (m.dead) return; const c = A.ctx(), e = 1 - (1 - Math.min(1, u * 2.2)) ** 3, r = (40 - 18 * e) * s, al = u > .7 ? (1 - u) / .3 : 1; c.save(); c.translate(x, y); c.rotate((1 - e) * 1.6); c.globalAlpha = al; c.lineCap = 'round'; for (const [w, col] of [[7, O], [3.5, MARK]]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; c.moveTo(Math.cos(a - .5) * r, Math.sin(a - .5) * r); c.arc(0, 0, r, a - .5, a + .5); const b = i * PI / 2; c.moveTo(Math.cos(b) * (r + 6 * s), Math.sin(b) * (r + 6 * s)); c.lineTo(Math.cos(b) * (r - 6 * s), Math.sin(b) * (r - 6 * s)); } c.stroke(); } c.restore(); });
      });
    },
    stormferret: (A, d, px, py) => {
      const ts = (d.targets || []).slice(0, 3); if (!ts.length) return;
      A.glow(px, py, '#fff27acc', 26, .25); arcs(A, px, py - 2, 3, 14, .2);
      let p = [px + 4, py - 2];
      ts.forEach((m, i) => { const q = p, [x, y, s] = spot(A, m); p = [x, y]; A.later(.22 + i * .06, () => {
        zap(A, q[0], q[1], x, y, .22, 0, 1 - i * .12);
        pop(A, x, y, (16 - i * 2) * s, '#fff27a', .15, 6); A.glow(x, y, '#8a5affcc', 30 * s, .22); arcs(A, x, y, 3, 20 * s, .2);
        A.burst(x, y, '#fff27a', 3, 110, 2.6, .35); sparks(A, x, y, 4, '#fff27a', 28 * s); A.decal(x, '#8a5aff', .6, 18 * s);
      }); });
    },
    drake: (A, d, px, py) => {
      const ts = few(A, d.targets || []); if (!ts.length) return;
      const P = ts.map(m => spot(A, m)), x0 = px + 6, y0 = py - 2, xe = Math.max(...P.map(q => q[0])) + 26, ye = P.reduce((a, q) => a + q[1], 0) / P.length, L = xe - x0, ang = Math.atan2(ye - y0, L), len = Math.hypot(L, ye - y0);
      A.glow(x0, y0, '#ffb02ecc', 30, .22); gather(A, x0, y0, '#ffd24a', .14, 5, 26); embers(A, x0, y0, 3, 6, .3, 18);
      const F = Array.from({ length: n2(A, 10) }, (_, i) => [i / 10, rnd(-1, 1), rnd(3, 6), ['#ffd24a', '#ff8a2e', '#fffbe0'][i % 3]]);
      A.addFx(.42, (u, t) => {
        const c = A.ctx(), g = Math.min(1, u / .45), b = Math.max(0, (u - .6) / .4), head = len * (1 - (1 - g) ** 2), tail = len * b * b, al = u > .8 ? (1 - u) / .2 : 1;
        c.save(); c.translate(x0, y0); c.rotate(ang); c.globalAlpha = al; c.lineJoin = 'round';
        const W = q => 3 + q / len * 15 + Math.sin(t * 46 + q * .12) * 1.6;
        for (const [k, col] of [[1, '#ff5a2e'], [.66, '#ffb02e'], [.3, '#fffbe0']]) {
          c.beginPath(); for (let i = 0; i <= 10; i++) { const q = tail + (head - tail) * i / 10; c.lineTo(q, -W(q) * k); } c.arc(head, 0, W(head) * k, -PI / 2, PI / 2); for (let i = 10; i >= 0; i--) { const q = tail + (head - tail) * i / 10; c.lineTo(q, W(q) * k); } c.closePath();
          if (k === 1) { c.lineWidth = 3; c.strokeStyle = O; c.stroke(); } c.fillStyle = col; c.fill();
        }
        for (const [f, o, r, col] of F) { const q = ((f + t * 3) % 1) * head; if (q < tail) continue; c.beginPath(); c.arc(q, o * W(q) * .8, r * (.3 + q / len * .35), 0, TAU); c.fillStyle = col; c.fill(); }
        c.restore();
      }, .12);
      A.later(T, () => {
        if (!A.reduce()) A.shake(.12);
        P.forEach(([x, y, s], i) => { hit(A, x, y, s, { core: '#ffd24a', ring: '#ff7a2e', p1: '#ff7a2e', p2: '#ffd24a', n: 3, R: 18, decal: '#3a2a2a' }); flames(A, x, y, s, 2, .5, i * .03); embers(A, x, y, 3, 12 * s, .6, 40); puff(A, x, y - 14, 2, '#4a3a4a', .7); });
      });
    },
    thornback: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m), gy = A.GY - 9, x0 = px, x1 = x - 10 * s;
      puff(A, px - 8, A.GY - 6, 3, '#c8b8a8', .4, 0, 8, .6); glint(A, px, py - 8, '#e8321e', .14, .8);
      const at = u => [x0 + (x1 - x0) * u, gy - Math.abs(Math.sin(u * PI * 2.5)) * 14 * (1 - u * .3) - (u > .8 ? (u - .8) * 5 * (gy - y - 6) : 0)], own = has('thornShot');
      A.addFx(.24, (u, t) => {
        const c = A.ctx(), [X, Y] = at(u), [X2, Y2] = at(Math.min(1, u + .03));
        c.save(); c.globalAlpha = .4; c.fillStyle = O; c.beginPath(); c.ellipse(X, A.GY, 8, 2.5, 0, 0, TAU); c.fill(); c.restore();
        if (own) A.spr('p_thornShot', X, Y, u < .97 ? Math.atan2(Y2 - Y, X2 - X) * .6 : 0, .6);
        else { for (let i = 3; i >= 1; i--) { c.save(); c.globalAlpha = .35 - i * .08; spike(c, X - i * 9, Y + i * 1.5, 10, 6, 9, t * 18 - i, '#c8925a', null, 1, 2); c.restore(); } DRAW.thornShot(c, X, Y, 0, u, t); }
      }, T - .24);
      for (const k of [.2, .6]) A.later(T - .24 + .24 * k, () => puff(A, x0 + (x1 - x0) * k, A.GY - 4, 2, '#c8b8a8', .35, 0, 6, .55));
      A.later(T, () => {
        const c0 = '#e8321e';
        hit(A, x, y, s, { core: '#ffb0a0', ring: c0, p1: c0, p2: '#8a1a1a', n: 5, R: 16, decal: '#8a1a1a' });
        for (const [a0, a1] of [[-2.4, -.6], [.8, 2.6]]) A.addFx(.2, u => { const c = A.ctx(), g = Math.min(1, u * 4); c.save(); c.globalAlpha = 1 - u * u; c.lineCap = 'round'; for (const [w, cc] of [[7, O], [4, c0], [1.5, '#fff']]) { c.lineWidth = w * (1 - u * .5); c.strokeStyle = cc; c.beginPath(); c.moveTo(x + Math.cos(a0) * 20 * s, y + Math.sin(a0) * 20 * s); c.lineTo(x + Math.cos(a0) * 20 * s + (Math.cos(a1) - Math.cos(a0)) * 20 * s * g, y + Math.sin(a0) * 20 * s + (Math.sin(a1) - Math.sin(a0)) * 20 * s * g); c.stroke(); } c.restore(); });
        shards(A, x, y, 4, ['#e8d8b8', '#c8925a'], 100, 3, .4);
      });
    },
    bogtoad: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m);
      A.addFx(.16, u => { const c = A.ctx(), r = 3 + u * 7; c.save(); c.globalAlpha = .9; c.beginPath(); c.arc(px + 4, py + 2, r + 1.4, 0, TAU); c.fillStyle = O; c.fill(); c.beginPath(); c.arc(px + 4, py + 2, r, 0, TAU); c.fillStyle = '#b8f08a'; c.fill(); c.beginPath(); c.arc(px + 2, py, r * .3, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.restore(); });
      A.later(.15, () => { pop(A, px + 4, py + 2, 10, '#b8f08a', .12, 6); A.glow(px + 4, py, '#7ad84acc', 22, .2); });
      shot(A, 'bogShot', px + 6, py, x, y, { arc: 40, s: .55, tr: ['#b8f08a', '#a85ad8', '#7ad84a'], r: 4, drip: 1, dots: 1, d: .2, dl: .15, draw: art('bogShot') });
      A.later(T, () => {
        hit(A, x, y, s, { core: '#b8f08a', ring: '#7ad84a', p1: '#7ad84a', p2: '#a85ad8', n: 5, R: 18, k: 7, decal: '#5a8a2a' });
        A.addFx(.5, u => A.spr('s_goo', x, y + 4 * s, 0, (.22 + u * .1) * s, 1 - u * u));
        bubbles(A, x, y, 5, ['#7ad84a', '#a85ad8', '#b8f08a'], .8, 14 * s, 44);
        puff(A, x, y - 6, 3, '#7a9a4a', .7, .05, 16, .4);
      });
    },
    rootling: (A, d, px, py) => {
      const m = d.m, [x, y, s] = spot(A, m), gy = A.GY, x0 = px + 4, x1 = m.x;
      wind(A, px, py, '#5ac85a', '#9be07a'); puff(A, px + 4, gy - 4, 2, '#8a6a4a', .4, 0, 8, .5);
      shot(A, 'rootShot', x0, py - 4, x1, gy - 6, { d: .2, dl: .1, arc: 44, s: .5, tr: ['#9be07a', '#8a5a32'], r: 3.2, draw: art('rootShot') });
      A.later(.3, () => { A.addFx(.9, u => A.spr('s_crack', x1, gy + 1, 0, .3 * s, fade(u, .05, .6)), 0, 1); puff(A, x1, gy - 3, 2, '#8a6a4a', .35, 0, 8, .55); A.glow(x1, gy - 4, '#5ac85acc', 26 * s, .2); });
      A.later(T - .02, () => {
        const V = [-1, 0, 1].slice(0, A.reduce() ? 2 : 3).map((o, j) => { const ph = rnd(0, TAU), h = (46 + j * 6) * s, ox = o * 13 * s; return Array.from({ length: 14 }, (_, i) => { const v = i / 13; return [x1 + ox * (1 - v * .7) + Math.sin(v * PI * 2 + ph) * 9 * s * v, gy + 2 - v * h]; }); });
        A.addFx(.95, u => { const c = A.ctx(), g = Math.min(1, u * 6), al = u > .75 ? (1 - u) / .25 : 1; for (const v of V) vine(c, v, g, al); });
        A.addFx(.9, u => { const c = A.ctx(), al = fade(u, .1, .7); c.save(); c.globalAlpha = al; c.lineCap = 'round'; for (const [w, cc] of [[6, O], [3, '#8a5a32']]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.ellipse(x1, y + 6 * s, 18 * s, 6 * s, 0, .2, PI - .2); c.stroke(); } c.restore(); }, .06);
        pop(A, x1, gy - 10, 16 * s, '#9be07a', .16, 7); ring2(A, x1, gy, '#5ac85a', 8 * s, 36 * s, .35, 4, .3);
        shards(A, x1, gy - 6, 5, ['#6a4a2a', '#8a6a4a', '#5ac85a'], 110, 3.5, .45);
        puff(A, x1, gy - 6, 3, '#8a6a4a', .6, 0, 16, .45); A.decal(x1, '#4a3a1a', 1.1, 26 * s);
        A.burst(x1, gy - 20 * s, '#5ac85a', 3, 90, 2.6, .4);
      });
    },
    shellguard: (A, d, px, py) => {
      const [x, y, s] = spot(A, d.m), hx = A.HX, hy = A.GY - 40;
      A.glow(px, py, '#ffd24acc', 22, .18); glint(A, px + 2, py - 8, '#ffd24a', .14, .8);
      shot(A, 'shellShot', px + 4, py, x - 6, y, { d: .17, arc: 12, s: .55, tr: ['#fff3a0', '#ffd24a'], r: 3.5, draw: art('shellShot') });
      A.later(T, () => {
        hit(A, x - 4, y, s, { core: '#fff3a0', ring: '#ffd24a', p1: '#ffd24a', p2: '#7ab84a', n: 4, R: 20, k: 6, decal: '#c8a040' });
        A.addFx(.2, u => A.spr('s_smash', x - 8, y, u, (.18 + u * .14) * s, 1 - u * u));
        const n = 6;
        A.addFx(.6, (u, t) => {
          const c = A.ctx(), e = Math.min(1, u * 4), al = u > .6 ? (1 - u) / .4 : 1, rx = 30 + (1 - e) * 10, ry = 44 + (1 - e) * 10;
          c.save(); c.globalAlpha = al * .1; c.fillStyle = '#ffd24a'; c.beginPath(); c.ellipse(hx, hy, rx, ry, 0, 0, TAU); c.fill(); c.globalAlpha = al; c.lineJoin = 'round';
          for (let i = 0; i < n; i++) { const g = Math.min(1, Math.max(0, u * 6 - i * .35)); if (!g) continue; const a0 = i / n * TAU - PI / 2 + .06, a1 = a0 + TAU / n * g - .12; c.beginPath(); c.ellipse(hx, hy, rx, ry, 0, a0, a1); c.lineCap = 'round'; c.lineWidth = 8; c.strokeStyle = O; c.stroke(); c.lineWidth = 4.5; c.strokeStyle = '#ffd24a'; c.stroke(); c.lineWidth = 1.5; c.strokeStyle = '#fff3a0'; c.stroke(); }
          const sw = (t * 2.4) % 1 * TAU - PI / 2; c.beginPath(); c.ellipse(hx, hy, rx, ry, 0, sw, sw + .5); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); c.restore();
        }, .04);
        A.later(.06, () => { pop(A, hx + 28, hy - 26, 10, '#ffd24a', .16, 4); A.burst(hx, hy - 30, '#ffd24a', 3, 80, 2.4, .4); });
      });
    },
    rimefox: (A, d, px, py) => {
      const m = d.m, [x, y, s] = spot(A, m);
      for (let i = 0; i < 3; i++) glint(A, px - 14 + i * 3, py - 14 + i * 7, i === 1 ? '#e8fbff' : '#9fe8ff', .16, .7, i * .03);
      A.glow(px, py, '#9fe8ffcc', 26, .22);
      for (let j = 0; j < 2; j++) shot(A, 'frostShot', px + 4, py - 3 + j * 6, x, y + (j ? 5 : -5) * s, { d: .18, dl: .13 + j * .05, arc: j ? -8 : 12, s: .5, tr: ['#e8fbff', '#9fe8ff'], r: 3.5, gap: .045, draw: art('frostShot') });
      A.later(T - .03, () => {
        if (!A.reduce()) A.shake(.08);
        hit(A, x, y, s, { core: '#e8fbff', ring: '#9fe8ff', p1: '#9fe8ff', p2: '#fff', n: 5, R: 20, k: 6, decal: '#bff4ff' });
        const C = Array.from({ length: n2(A, 6) }, (_, i) => [i / 6 * TAU + rnd(-.25, .25), rnd(14, 22)]);
        A.addFx(.5, u => { const c = A.ctx(), g = Math.min(1, u * 7), al = u > .55 ? (1 - u) / .45 : 1; c.save(); c.globalAlpha = al; c.lineJoin = 'round'; for (const [a, l] of C) { const L = l * s * g, w = 4.5 * s; c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(6 * s, -w); c.lineTo(6 * s + L, 0); c.lineTo(6 * s, w); c.closePath(); c.fillStyle = '#bff4ff'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = O; c.stroke(); c.beginPath(); c.moveTo(7 * s, 0); c.lineTo(5 * s + L * .8, 0); c.lineWidth = 1.5; c.strokeStyle = '#fff'; c.stroke(); c.restore(); } c.restore(); });
        shards(A, x, y, 6, ['#e8fbff', '#9fe8ff', '#bff4ff'], 130, 4, .5);
        A.addFx(.8, u => A.spr('s_chill', m.x, A.GY - 6, 0, .45 * s, 1 - u), 0, 1);
        A.later(.06, () => ring2(A, x, y, '#e8fbff', 10 * s, 40 * s, .3, 3));
      });
    },
    nimbus: (A, d, px, py) => {
      const ts = few(A, d.targets || []); if (!ts.length) return;
      A.addFx(.2, u => cloud(A.ctx(), px + 2, py - 18 - u * 6, .6 + u * .2, fade(u, .2, .6)), 0, 1); glint(A, px + 6, py - 6, '#fff27a', .16, .8);
      ts.forEach((m, i) => {
        const [x, y, s] = spot(A, m), cy = y - 64 * s, dl = .06 + i * .03, R = Array.from({ length: n2(A, 4) }, (_, j) => [rnd(-12, 12), (j + 1) / 5]);
        A.addFx(.72, (u, t) => { const c = A.ctx(), e = Math.min(1, u * 5), al = u > .75 ? (1 - u) / .25 : 1; cloud(c, x + Math.sin(t * 3 + i) * 2, cy, (.7 + e * .3) * s, al, '#4a4a72', '#7a7ab0'); if ((t * 22 | 0) % 6 === 0 && u > .25 && u < .6) { c.save(); c.globalAlpha = .5 * al; c.fillStyle = '#fff27a'; c.beginPath(); c.arc(x, cy + 2, 8 * s, 0, TAU); c.fill(); c.restore(); } }, dl, 1);
        A.addFx(.26, (u, t) => { const c = A.ctx(); for (const [ox, d0] of R) { const v = (u - d0 * .4) / .6; if (v < 0 || v > 1) continue; const X = x + ox * s - v * 4, Y = cy + 8 + (y - cy - 8) * v; if (has('rainShot')) A.spr('p_rainShot', X, Y, PI / 2 + .15, .45); else DRAW.rainShot(c, X, Y); } }, T - .26 + i * .02, 1);
        A.later(T + i * .02, () => {
          zap(A, x, cy + 6, x, y, .16, 0, .7);
          pop(A, x, y, 15 * s, '#fff27a', .14, 6); A.glow(x, y, '#8a5affcc', 28 * s, .2); arcs(A, x, y, 3, 18 * s, .18);
          A.burst(x, y, '#fff27a', 3, 100, 2.4, .35); A.decal(x, '#8a5aff', .6, 18 * s);
        });
      });
      A.later(T, () => { if (!A.reduce()) A.shake(.1); });
    },
    lunacat: (A, d, px, py) => {
      const m = d.m, [x, y, s] = spot(A, m);
      wind(A, px, py, MARK, '#fff3b0'); glint(A, px - 10, py - 16, '#ffe25a', .16, .8, .04);
      shot(A, 'moonShot', px + 4, py - 2, x, y, { d: .18, arc: 18, s: .55, tr: ['#fffbe0', '#fff3b0', MARK], r: 4, gap: .05, dots: 1, draw: art('moonShot') });
      A.later(T, () => {
        if (!A.reduce()) A.shake(.08);
        hit(A, x, y, s, { core: '#fff3b0', ring: MARK, p1: MARK, p2: '#fff3b0', n: 4, R: 17, k: 6, decal: MARK });
        for (const [j, o] of [[0, -7], [1, 7]].slice(0, A.reduce() ? 1 : 2)) A.addFx(.3, u => {
          const c = A.ctx(), g = Math.min(1, u * 4), R = 30 * s, a0 = -2.5, a1 = a0 + 2.6 * g, al = u > .5 ? (1 - u) / .5 : 1;
          c.save(); c.translate(x + o * s, y + o * s * .4); c.globalAlpha = al; c.lineCap = 'round';
          for (const [w, col] of [[10, O], [6.5, MARK], [3, '#fff3b0'], [1.2, '#fff']]) { c.lineWidth = w * s * (1 - u * .4); c.strokeStyle = col; c.beginPath(); c.arc(-8 * s, 4 * s, R, Math.max(a0, a1 - 1.6), a1); c.stroke(); }
          c.restore();
        }, j * .05);
        A.addFx(.7, (u, t) => {
          if (m.dead) return; const c = A.ctx(), e = 1 - (1 - Math.min(1, u * 2.4)) ** 3, r = (42 - 20 * e) * s, al = u > .7 ? (1 - u) / .3 : 1;
          c.save(); c.translate(x, y); c.rotate((1 - e) * -1.8); c.globalAlpha = al; c.lineCap = 'round';
          for (const [w, col] of [[7, O], [3.5, MARK], [1.2, '#f0d8ff']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; c.moveTo(Math.cos(a - .5) * r, Math.sin(a - .5) * r); c.arc(0, 0, r, a - .5, a + .5); const b = i * PI / 2; c.moveTo(Math.cos(b) * (r + 7 * s), Math.sin(b) * (r + 7 * s)); c.lineTo(Math.cos(b) * (r - 7 * s), Math.sin(b) * (r - 7 * s)); } c.stroke(); }
          c.restore(); spike(c, x, y, 6 * s * e, 2 * s, 4, t * 3, '#fff3b0', '#fff', al, 2);
        }, .05);
        for (let i = 0; i < n2(A, 4); i++) glint(A, x + rnd(-26, 26) * s, y + rnd(-30, 8) * s, i % 2 ? '#fff3b0' : '#e8d0ff', .24, .8, .06 + i * .07);
        const P = Array.from({ length: n2(A, 5) }, () => [rnd(-30, 30), rnd(-46, -24), rnd(0, TAU), rnd(.7, 1.1)]);
        A.addFx(.8, (u, t) => { const c = A.ctx(); for (const [ox, oy, ph, k] of P) spike(c, x + ox * s, y + (oy + u * 40) * s, 5 * k * s, 1.6 * k * s, 4, ph + t * 2, '#fff6c8', null, (1 - u) * Math.min(1, u * 6), 2); }, .08, 1);
        A.later(.06, () => ring2(A, x, y, '#fff3b0', 10 * s, 38 * s, .3, 3));
      });
    },
    krakling: (A, d, px, py) => {
      const ts = (d.targets || []).slice(0, 3); if (!ts.length) return;
      const P = ts.map(m => spot(A, m)), x0 = px + 6, y0 = py + 2, ax = P.reduce((a, q) => a + q[0], 0) / P.length, ay = P.reduce((a, q) => a + q[1], 0) / P.length, sx = x0 + (ax - x0) * .42, sy = y0 + (ay - y0) * .42 - 18;
      A.glow(x0, y0, '#7a5ab8cc', 26, .2); gather(A, x0, y0, '#3a2e5e', .14, 5, 24); bubbles(A, x0, y0, 3, ['#aee8ff', '#7ad84a'], .45, 6, 22);
      const tr = ['#a88ad8', '#5a3a8a', '#2e2448'], ink = art('inkShot');
      shot(A, 'inkShot', x0, y0, sx, sy, { d: .12, dl: .1, arc: 10, s: .6, tr, r: 5, gap: .06, draw: ink });
      A.later(.22, () => { pop(A, sx, sy, 12, '#5a3a8a', .14, 7); puff(A, sx, sy, 2, '#3a2e5e', .35, 0, 8, .45); });
      P.forEach(([x, y], i) => shot(A, 'inkShot', sx, sy, x, y, { d: .14, dl: .2 + i * .03, arc: 14 + i * 6, s: .5, tr, r: 3.8, gap: .05, drip: 1, dots: 1, draw: ink }));
      A.later(T, () => { if (!A.reduce()) A.shake(.1); });
      P.forEach(([x, y, s], i) => A.later(T - .02 + i * .03, () => {
        hit(A, x, y, s, { core: '#a88ad8', ring: '#7ad84a', p1: '#2e2448', p2: '#7ad84a', n: 4, R: 16, k: 7, decal: '#2e2448' });
        A.glow(x, y, '#7ad84acc', 34 * s, .4);
        const B = Array.from({ length: n2(A, 7) }, () => [rnd(0, TAU), rnd(11, 21), rnd(1.6, 3.4)]), D = Array.from({ length: n2(A, 4) }, () => [rnd(-14, 14), rnd(-4, 8), rnd(20, 40), rnd(2.4, 3.6), rnd(0, .25)]);
        A.addFx(.8, u => {
          const c = A.ctx(), g = Math.min(1, u * 8), al = (u > .45 ? (1 - u) / .55 : 1) * .85;
          c.save(); c.globalAlpha = al;
          for (const [w, col] of [[2.2, O], [0, '#2e2448']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 9 * s * g + w, 0, TAU); c.fill(); for (const [a, q, r] of B) { c.moveTo(x + Math.cos(a) * q * s * g, y + Math.sin(a) * q * s * g); c.arc(x + Math.cos(a) * q * s * g, y + Math.sin(a) * q * s * g, r * s * g + w, 0, TAU); } c.fill(); }
          c.fillStyle = '#7ad84a'; c.globalAlpha = al * .45; c.beginPath(); c.arc(x + 2 * s, y + 2 * s, 5 * s * g, 0, TAU); c.fill();
          c.globalAlpha = al * .7; c.fillStyle = '#8a6ac8'; c.beginPath(); c.arc(x - 3 * s, y - 3.5 * s, 2.4 * s * g, 0, TAU); c.fill();
          for (const [ox, oy, l, r, d0] of D) { const v = Math.max(0, (u - d0) / (1 - d0)), X = x + ox * s, Y = y + oy * s, e = l * s * v * v; if (!v) continue; c.globalAlpha = al; c.lineCap = 'round'; c.lineWidth = r * 2 * s + 3; c.strokeStyle = O; c.beginPath(); c.moveTo(X, Y); c.lineTo(X, Y + e); c.stroke(); c.lineWidth = r * 2 * s; c.strokeStyle = '#2e2448'; c.stroke(); blob(c, X, Y + e + r * s * .6, r * s * 1.25, '#3a2e5e'); }
          c.restore();
        });
        sparks(A, x, y, 4, '#7ad84a', 30 * s);
        bubbles(A, x, y - 4, 5, ['#7ad84a', '#a85ad8', '#b8f08a', '#aee8ff'], .85, 16 * s, 46, .05);
        puff(A, x, y - 8, 3, '#5a9a3a', .7, .08, 16, .35);
      }));
    }
  };

  fxAdd({ PET });
}
