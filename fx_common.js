{
  const O = '#2b1d2f', PI = Math.PI, TAU = PI * 2;
  const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : m.sc || 1]; };
  const tough = a => a.reduce((p, q) => q.hp > p.hp ? q : p);
  const n2 = (A, n) => A.reduce() ? Math.ceil(n / 2) : n;
  const tone = (c, a, b) => { if (typeof c !== 'string' || c[0] !== '#') return false; if (c.length < 7) c = '#' + [...c.slice(1, 4)].map(q => q + q).join(''); const n = parseInt(c.slice(1, 7), 16), r = n >> 16, g = n >> 8 & 255, bl = n & 255, M = Math.max(r, g, bl), m = Math.min(r, g, bl); if (a < 0) return m > 190; if (M - m < 40) return false; const h = ((M === r ? (g - bl) / (M - m) : M === g ? 2 + (bl - r) / (M - m) : 4 + (r - g) / (M - m)) * 60 + 360) % 360; return a <= b ? h >= a && h <= b : h >= a || h <= b; };
  const GOLD = '#ffcf4a', PALE = '#fff3a0', MARK = '#c27aff';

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
  const glint = (A, x, y, col, d, s = 1) => A.art('swing_0') && tone(col, 20, 60) ? A.addFx(d, u => A.flip('swing_0', x, y, u, s / 1.1)) : A.addFx(d, (u, t) => spike(A.ctx(), x, y, 11 * s * Math.sin(u * PI), 2.2 * s, 4, t * 3, col, '#fff', 1));
  const blob = (c, x, y, r, col) => { c.beginPath(); c.arc(x, y, r + 1.6, 0, TAU); c.fillStyle = O; c.fill(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); };
  const smoke = (A, x, y, n, d = .9) => { n = n2(A, n); const p = Array.from({ length: n }, () => [rnd(-24, 24), rnd(-70, -40), rnd(6, 11)]); A.addFx(d, (u, t) => { const c = A.ctx(); c.save(); c.globalAlpha = .55 * (1 - u); c.fillStyle = '#5a4a5a'; for (const [vx, vy, r] of p) { c.beginPath(); c.arc(x + vx * t, y + vy * t, r * (1 + u), 0, TAU); c.fill(); } c.restore(); }); };
  const plus = (A, x, y, col, d = .8, dl = 0) => A.art('smite_3') && tone(col, 80, 160) ? A.addFx(d, u => A.flip('smite_3', x, y - u * 40, u, 1, fade(u, .15, .6)), dl) : A.addFx(d, u => { const c = A.ctx(), yy = y - u * 40; c.save(); c.globalAlpha = fade(u, .15, .6); c.lineCap = 'round'; for (const [w, cc] of [[7, O], [3.5, col]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(x - 5, yy); c.lineTo(x + 5, yy); c.moveTo(x, yy - 5); c.lineTo(x, yy + 5); c.stroke(); } c.restore(); }, dl);
  const vine = (c, pts, g, al) => {
    const k = Math.max(2, Math.ceil(pts.length * g)); if (al <= .01) return;
    c.save(); c.globalAlpha = al; c.lineCap = c.lineJoin = 'round';
    for (const [w, cc] of [[9, O], [5, '#5a8a2a'], [2, '#9be07a']]) { c.beginPath(); for (let i = 0; i < k; i++) i ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]); c.lineWidth = w; c.strokeStyle = cc; c.stroke(); }
    for (let i = 3; i < k; i += 4) { const [x, y] = pts[i], s = i % 8 < 4 ? 1 : -1; c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + s * 9, y - 5); c.lineTo(x + 3, y + 1); c.closePath(); c.fillStyle = '#fff1d6'; c.fill(); c.lineWidth = 2; c.strokeStyle = O; c.stroke(); }
    c.restore();
  };

  const WIND = {
    swing: (A, d) => { const [hx, hy] = A.HAND; A.glow(hx, hy - 8, '#ffd24acc', 24, d.dur); glint(A, hx + 4, hy - 30, '#ffe27a', d.dur * .9, 1.1); }
  };

  const HIT = {
    swing: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      slash(A, x - 14, y - 4, 34 * s, -1.8, 1.1, 12 * s, '#fffbe8', '#ffb02e', .24);
      if (A.art('swing_3')) { const k = A.sk('swing_3'); A.addFx(k.life, u => A.flip('swing_3', x + k.dx * s, y + k.dy * s, u, s)); }
      else A.addFx(.26, u => A.spr('s_smash', x - 4, y - 2, u * 1.5, (.28 + u * .2) * s, 1 - u * u));
      pop(A, x, y, 13 * s, '#ffe27a', .14);
      A.burst(x, y, '#ffd24a', 5, 130, 3, .4); A.shake(.05);
    }
  };

  const CORE = {
    ember: (A, d) => {
      const m = d.m, [x, y, s] = spot(A, m), [hx, hy] = A.HAND;
      A.glow(hx, hy - 6, '#ffb02ecc', 30, .2);
      A.addFx(.3, (u, t) => {
        const px = hx + (x - hx) * u, py = hy + (y - hy) * u - Math.sin(u * PI) * 46, c = A.ctx();
        if (!A.reduce()) for (let i = 1; i <= 4; i++) { const v = Math.max(0, u - i * .05), qx = hx + (x - hx) * v, qy = hy + (y - hy) * v - Math.sin(v * PI) * 46; c.save(); c.globalAlpha = .8 - i * .16; blob(c, qx, qy, 6 - i, i % 2 ? '#ffd24a' : '#ff7a2e'); c.restore(); }
        if (A.art('ember_0')) A.flip('ember_0', px, py, u);
        else A.spr('s_ember', px, py, Math.atan2((y - hy) - Math.cos(u * PI) * PI * 46, x - hx), .8);
      });
      A.later(.3, () => {
        A.hitStop(.05); A.shake(.26);
        const pb = A.art('ember_6'), ps = A.art('ember_3'), pf = A.art('ember_9'), b = A.sk('ember_6'), sm = A.sk('ember_3'), fl = A.sk('ember_9');
        if (pb) A.addFx(b.life, u => A.flip('ember_6', x + b.dx * s, y + b.dy * s, u, s));
        else A.addFx(.42, u => A.spr('boom', x, y, 0, (.5 + u * .7) * s, 1 - u * u));
        pop(A, x, y, 32 * s, '#ffb02e', .24, 10);
        A.ring(x, y, '#ff8a2e', 10, 90 * s, .4, 6);
        A.burst(x, y, '#ff7a2e', 10, 220, 4, .6); A.burst(x, y, '#ffe27a', 6, 180, 3, .5);
        if (ps) A.addFx(sm.life, u => A.flip('ember_3', x + sm.dx * s, y + sm.dy * s, u, s));
        else smoke(A, x, y - 10, 5);
        A.decal(x, '#3a2a2a', 1.4, 34 * s);
        for (const o of A.foes()) { if (o === m) continue; const [ox, oy, os] = spot(A, o); if (Math.abs(ox - x) > 200) continue; if (pf) A.addFx(fl.life, u => A.flip('ember_9', ox, oy + fl.dy * os, u, os), Math.abs(ox - x) / 900); else A.addFx(.6, u => A.spr('s_burn', ox, oy - 6 - u * 16, 0, (.7 + u * .2) * os, 1 - u), Math.abs(ox - x) / 900); }
      });
    }
  };

  const CAST = {
    star: (A, d) => {
      const ts = d.targets || []; if (!ts.length) return;
      const m = tough(ts), [mx, my, s] = spot(A, m);
      A.addFx(.55, (u, t) => {
        const c = A.ctx(), x = mx + 160 * (1 - u), y = -50 + (my + 50) * u, tx = x + 90, ty = y - 110 - 40 * (1 - u);
        c.save(); c.lineCap = 'round';
        for (const [w, cc, a] of [[30, MARK, .35], [20, GOLD, .7], [9, '#fffbe0', .9]]) { c.globalAlpha = a; c.strokeStyle = cc; c.lineWidth = w * (.6 + u * .5); c.beginPath(); c.moveTo(tx, ty); c.lineTo(x, y); c.stroke(); }
        c.restore();
        A.spr('s_star', x, y, u * 6, .8 + u * .25);
        const rr = (1 - u) * 40 + 20; c.save(); c.globalAlpha = Math.min(1, u * 3) * .9; c.lineWidth = 6; c.strokeStyle = O; c.beginPath(); c.arc(mx, my, rr * s, 0, TAU); c.stroke(); c.lineWidth = 3; c.strokeStyle = MARK; c.stroke(); c.restore();
      });
      A.addFx(.55, (u, t) => { if (Math.floor(t * 20) % 3) return; const x = mx + 160 * (1 - u) + rnd(-8, 8), y = -50 + (my + 50) * u + rnd(-8, 8); A.burst(x, y, Math.random() < .5 ? GOLD : MARK, 1, 60, 3, .4); }, 0, 1);
      A.later(.55, () => {
        A.hitStop(.1); A.punch(.14, mx); A.shake(.65); A.flash('#fff6d0', .35);
        pop(A, mx, my, 64 * s, PALE, .32, 10);
        A.addFx(.5, (u, t) => rays(A.ctx(), mx, my, 30 * s, (60 + u * 70) * s, 12, t, GOLD, 5, 1 - u));
        A.ring(mx, my, GOLD, 14, 110 * s, .45, 7); A.later(.08, () => A.ring(mx, my, MARK, 10, 80 * s, .4, 5));
        A.burst(mx, my, GOLD, 12, 260, 4, .7); A.burst(mx, my, MARK, 6, 200, 3.5, .6);
        A.decal(mx, '#5a3a6a', 1.6, 44 * s);
        A.addFx(1, (u, t) => { if (m.dead) return; A.spr('a_markReticle', mx, my, t * 2, (.8 - u * .3) * s, (1 - u) * .9); });
      });
    },
    moths: (A, d) => {
      const n = n2(A, 10), hx = A.HX, gy = A.GY;
      A.addFx(3, (u, t) => {
        const c = A.ctx(), al = fade(u, .08, .85);
        c.save(); c.globalAlpha = .35 * al; c.fillStyle = '#d8ff8a'; c.beginPath(); c.ellipse(hx, gy - 2, 36 + Math.sin(t * 4) * 3, 8, 0, 0, TAU); c.fill(); c.restore();
        for (let i = 0; i < n; i++) {
          const a0 = i / n * TAU, sp = 2.6 + (i % 3) * .5, a = a0 + t * sp, h = Math.min(1, t * 1.5), r = 34 + (i % 2) * 14 - h * 6, x = hx + Math.cos(a) * r, y = gy - 30 - h * (30 + (i % 4) * 12) + Math.sin(a) * 14 + Math.sin(t * 5 + i) * 4;
          if (!A.reduce()) { c.save(); c.globalAlpha = .5 * al; blob(c, hx + Math.cos(a - .25) * r, y + 3, 2, '#f0ffc0'); c.restore(); }
          A.spr('s_moth', x, y, Math.sin(t * 20 + i) * .3, .7, al, Math.cos(t * 30 + i) * .55);
        }
      });
      for (let i = 0; i < n2(A, 6); i++) plus(A, hx - 24 + (i % 3) * 24 + rnd(-4, 4), gy - 40 - (i % 2) * 24, i % 2 ? '#d8ff8a' : '#9dff7a', .9, .3 + i * .4);
      A.ring(hx, gy - 46, '#b8ff8a', 10, 60, .5, 5);
      A.glow(hx, gy - 50, '#d8ff8acc', 60, .6);
    },
    ward: (A, d) => {
      const hx = A.HX, gy = A.GY, mk = ph => Array.from({ length: 22 }, (_, i) => { const u = i / 21, a = ph + u * TAU * 1.6; return [hx + Math.cos(a) * (34 - u * 6), gy - 4 - u * 96 + Math.sin(a) * 10]; });
      const v1 = mk(0), v2 = mk(PI);
      A.addFx(1.2, u => { const c = A.ctx(), g = Math.min(1, u * 2.5), al = u > .75 ? (1 - u) / .25 : 1; vine(c, v1, g, al); vine(c, v2, g, al); });
      A.later(.35, () => {
        A.addFx(.5, u => A.spr('s_ward', hx, gy - 50, 0, .3 + u * .3, 1 - u * u * .6));
        A.ring(hx, gy - 50, '#9be07a', 14, 74, .45, 6); A.shake(.12);
        A.burst(hx, gy - 50, '#6fcf5a', 8, 180, 3.5, .6); A.burst(hx, gy - 50, '#c08a5a', 4, 150, 3, .5);
        pop(A, hx + 34, gy - 50, 18, '#d8ffb0', .2, 8);
      });
      for (let i = 0; i < n2(A, 4); i++) A.addFx(.9, u => A.spr('s_star', hx - 30 + i * 20, gy - 20 - u * 70, u * 4, .2, 1 - u), .3 + i * .08, 1);
    }
  };

  const ADV = {
    overload: (A, d) => {
      if (!d.m) return;
      const [x, y] = A.mpos(d.m);
      pop(A, x, y, 30, '#fff27a', .22, 10);
      (d.targets || []).filter(t => t !== d.m).slice(0, 5).forEach((t, i) => A.later(.03 * i, () => { const p = A.mpos(t); A.bolt([[x, y], p], .3); A.addFx(.28, u => A.spr('s_spark', p[0], p[1], u * 3, .4 + u * .5, 1 - u)); }));
      A.addFx(.35, (u, t) => rays(A.ctx(), x, y, 18, 40 + u * 40, 8, t * 4, '#fff27a', 4, 1 - u));
    },
    sapBurst: (A, d) => {
      const hx = A.HX, hy = A.GY - 56, ts = (d.targets || []).slice(0, 5);
      A.glow(hx, hy, '#ffd36acc', 50, .3);
      ts.forEach((m, i) => { const [x, y, s] = spot(A, m), arc = 50 + i * 12;
        A.addFx(.2, u => { const c = A.ctx(), px = hx + (x - hx) * u, py = hy + (y - hy) * u - Math.sin(u * PI) * arc; blob(c, px, py, 7, '#ffd36a'); blob(c, px - 2, py - 2, 2.5, '#fffbe0'); });
        A.later(.2, () => { pop(A, x, y, 22 * s, '#ffd36a', .2, 8); A.burst(x, y, '#ffb02e', 6, 160, 3.5, .5); A.burst(x, y, '#ffe9a0', 4, 120, 3, .4); A.decal(x, '#c88a2a', .9, 24 * s); });
      });
    },
    haloPulse: (A, d) => {
      const hx = A.HX, hy = A.GY - 126;
      A.addFx(.45, u => { const c = A.ctx(); c.save(); c.globalAlpha = 1 - u; c.beginPath(); c.ellipse(hx, hy, 20 + u * 70, 7 + u * 22, 0, 0, TAU); c.lineWidth = 5 * (1 - u) + 3; c.strokeStyle = O; c.stroke(); c.lineWidth = 4 * (1 - u) + 1; c.strokeStyle = GOLD; c.stroke(); c.restore(); }, 0, 1);
      A.foes().slice(0, 5).forEach(m => { const [x, y, s] = spot(A, m); A.addFx(.4, u => A.spr('s_burn', x, y - 4 - u * 16, 0, (.6 + u * .2) * s, 1 - u), .08, 1); A.later(.08, () => A.burst(x, y, '#ffe9a0', 3, 100, 2.6, .35)); });
    }
  };

  fxAdd({ WIND, HIT, CRIT: { swing: HIT.swing }, CORE, CAST, ADV });
}
