{
  const { S, E, F, L, P, G: Gr, N, fluff, aura, sparkle, k } = Art.h;
  const { O, dk } = Art;
  const Bk = '#7a5232', Bd = '#5a3a22', Bl = '#a8784a', Ms = '#4a8a3a', Md = '#2e6a2e', Lf = '#6ac84a', Am = '#ffb02e', Sap = '#ffd36a', Ay = '#ffe27a', Pk = '#ff9ad6', Pz = '#8ae04a', Pd = '#4a9a2e', Vn = '#4caf4a';
  const R2 = Math.PI / 180;
  const leaf = (x, y, r, rot, c = Lf) => Gr(`rotate(${rot} ${x} ${y})`, S(`M${x} ${y}C${x + r * .5} ${y - r * .6} ${x + r * 1.5} ${y - r * .6} ${x + r * 2} ${y}C${x + r * 1.5} ${y + r * .6} ${x + r * .5} ${y + r * .6} ${x} ${y}Z`, c, { w: 2.2, s: 1, in: L(`M${x + 1} ${y}L${x + r * 1.8} ${y}`, 1, dk(c, .3)) }));
  const bloom = (x, y, r, c = Pk) => [0, 72, 144, 216, 288].map(a => S(E(x + r * .9 * Math.cos(a * R2), y + r * .9 * Math.sin(a * R2), r * .62), c, { w: 1.8, s: 0 })).join('') + F(E(x, y, r * .45), '#fff4b0');
  const amb = (x, y, r) => aura(x, y, r * 2.6, '#fff4c8', Am) + S(E(x, y, r, r * 1.15), Am, { w: 2.2, s: r * .3, lc: Ay, in: F(E(x - r * .3, y - r * .35, r * .3, r * .35), '#fff', .85) });
  const drop = (x, y, r, c = Sap) => S(`M${x} ${y - r}C${x + r * .4} ${y - r * .4} ${x + r * .7} ${y} ${x + r * .7} ${y + r * .3}C${x + r * .7} ${y + r * .7} ${x + r * .4} ${y + r * .9} ${x} ${y + r * .9}C${x - r * .4} ${y + r * .9} ${x - r * .7} ${y + r * .7} ${x - r * .7} ${y + r * .3}C${x - r * .7} ${y} ${x - r * .4} ${y - r * .4} ${x} ${y - r}Z`, c, { w: 2.5, s: r * .25, sc: c === Sap ? '#e08a1e' : Pd, lc: c === Sap ? '#fff4c8' : '#dfffb0' }) + F(E(x - r * .25, y + r * .3, r * .16, r * .24), '#fff', .85);
  const vn = (d, w = 7, c = Vn) => L(d, w + 5, O) + L(d, w, c) + L(d, w * .28, '#b8f06a', .8);
  const thorn = (x, y, f = 1) => P(`M${x} ${y}l${-7 * f} -2l${4 * f} -5Z`, '#fff1d6', 2);
  const grain = (d, op = .9) => L(d, 1.6, Bd, op);
  const moss = (x, y, rx, ry, c = Ms) => S(fluff(x, y, rx, ry, 8, .16), c, { w: 3, s: 2, in: F(E(x - rx * .3, y - ry * .3, rx * .35, ry * .25), '#8ad86a', .7) });
  const seedD = 'M-8 0C-6 -5 4 -6 8 0C4 6 -6 5 -8 0Z';
  const seed = (x, y, rot, s = 1) => Gr(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, S(seedD, '#d8b05a', { w: 2.5, s: 1.5, lc: '#fff0b0' }) + F(E(-1, -1.5, 2.4, 1.2), '#fff', .7));
  const bub = (x, y, r) => P(E(x, y, r), '#b8f06a', 2.5) + F(E(x - r * .3, y - r * .35, r * .3, r * .22), '#fff', .9);

  const rootD = 'M-40 0C-44 -48 -30 -96 0 -128C14 -142 34 -146 44 -134C30 -126 18 -108 10 -84C2 -58 4 -28 16 0Z';
  const veinD = 'M-22 -6C-26 -40 -16 -78 6 -108C14 -120 26 -128 34 -132';
  const crackD = 'M-110 0L-82 -4L-60 3L-32 -3L-6 4L20 -4L46 3L72 -3L96 4L118 0';
  const treeBr = 'M-6 -168C-30 -198 -60 -210 -92 -220M4 -168C28 -198 62 -212 94 -224M0 -174C0 -208 -4 -240 0 -272M-10 -138C-40 -148 -70 -150 -98 -162M14 -128C44 -140 74 -138 102 -150';

  const FX = {
    gvPod: aura(0, 0, 30, '#fff6c0', '#b8f06a') + S('M-24 2C-26 -12 -12 -20 4 -18C20 -16 28 -4 24 8C20 18 2 20 -10 16C-18 14 -23 9 -24 2Z', '#6aa83a', { s: 5, lc: '#b8f06a', in: L('M-16 -6C-6 -14 10 -14 20 -4', 2, Md, .7) }) +
      L('M-14 6C-4 -2 8 -2 18 6', 8, O) + L('M-14 6C-4 -2 8 -2 18 6', 4, Ay) + [[-6, 4], [3, 2], [12, 5]].map(([x, y]) => S(E(x, y, 3.5, 2.6), Sap, { w: 2, s: 1, lc: '#fff4c8' })).join('') +
      L('M-24 2C-30 -2 -32 -8 -30 -12', 3.5, Bd) + leaf(-28, -8, 6, 220, Ms) + sparkle(18, -16, 5, '#fffbe0'),
    gvSeed: seed(0, 0, 0),
    gvLeafA: leaf(-12, 0, 6, 0, Lf),
    gvLeafB: leaf(-12, 0, 6, 0, Ms),
    gvPetal: bloom(0, 0, 8),
    gvPetalW: bloom(0, 0, 7, '#fff'),
    gvBark: S('M-7 -4L5 -6L8 3L-3 6L-8 2Z', Bk, { w: 2.5, s: 2, lc: Bl }),
    gvPodBurst: aura(0, 0, 48, '#fffbe0', '#b8f06a') + S(fluff(0, 0, 34, 30, 9, .2), '#9be04a', { s: 6, sc: Pd, lc: '#eaffc0' }) + S(fluff(0, 0, 18, 16, 7, .2, 14), '#fff6c0', { w: 3, s: 3 }) +
      [0, 45, 90, 135, 180, 225, 270, 315].map(a => seed(40 * Math.cos(a * R2), 40 * Math.sin(a * R2), a, .9)).join(''),
    gvClaw: [-14, 0, 14].map(o => S(`M${o - 18} ${-30 + o * .3}C${o} -20 ${o + 10} 4 ${o + 4} 32C${o + 2} 8 ${o - 6} -14 ${o - 18} ${-30 + o * .3}Z`, '#fff', { w: 3, s: 3, sc: '#9be04a', lc: '#fff' })).join('') + sparkle(10, -28, 6, '#eaffc0'),
    gvSapGlob: aura(4, 0, 32, '#fff6c0', Sap) + S('M20 0C20 12 8 17 -4 14C-16 11 -30 5 -42 0C-30 -5 -16 -11 -4 -14C8 -17 20 -12 20 0Z', Am, { s: 6, sc: '#d0701e', lc: '#ffe9a0' }) +
      F(E(8, -5, 7, 3.5), '#fff', .85) + F(E(-14, -3, 4, 1.8), '#fff', .5) + sparkle(22, -14, 5, '#fffbe0'),
    gvSapDrop: drop(0, 0, 10),
    gvGooDrop: drop(0, 0, 9, Pz),
    gvSapSplash: aura(0, 0, 58, '#fffbe0', Sap) + S(fluff(0, 0, 40, 34, 11, .22), Am, { s: 7, sc: '#d0701e', lc: '#ffe9a0' }) + S(fluff(0, 0, 22, 19, 8, .2, 12), Ay, { w: 3, s: 4, lc: '#fffbe0' }) +
      [[-46, -20], [44, -26], [-30, 36], [38, 30], [2, -50]].map(([x, y]) => drop(x, y, 7)).join(''),
    gvSapOrb: aura(0, 0, 42, '#fffbe0', Sap) + S(E(0, 0, 18, 19), Am, { s: 6, sc: '#d0701e', lc: '#ffe9a0', in: F(E(4, 7, 10, 6), '#ff8a1e', .35) }) + F(E(-6, -7, 5, 4), '#fff', .9) + sparkle(16, -16, 6, '#fff'),
    gvGoo: S(fluff(0, 0, 28, 24, 9, .2), Pz, { s: 6, sc: Pd, lc: '#dfffb0' }) + bub(-14, -18, 6) + bub(16, -14, 5) + bub(4, -28, 4) + F(E(-8, -6, 6, 3), '#fff', .6),
    gvBubble: bub(0, 0, 7),
    gvVines: F(E(0, 0, 52, 9), Bd, .55) + S('M-50 2C-40 -12 -20 -15 0 -11C20 -15 40 -12 50 2Z', Bk, { w: 3.5, s: 3, lc: Bl, in: F(fluff(-14, -10, 14, 5, 6, .2), Ms) }) +
      vn('M-34 0C-44 -30 -14 -46 -22 -74C-26 -88 -12 -96 -4 -86') + vn('M30 0C42 -26 18 -50 26 -80C30 -94 16 -100 8 -90') + vn('M-4 0C-10 -30 10 -56 0 -96C-2 -104 6 -110 12 -102', 8, '#5fb84a') +
      [[-38, -26, 1], [-18, -58, 1], [36, -24, -1], [22, -62, -1], [-6, -40, 1], [6, -72, -1]].map(([x, y, f]) => thorn(x, y, f)).join('') +
      leaf(-24, -44, 7, 200) + leaf(26, -46, 7, -20, Ms) + leaf(2, -60, 6, -40) + leaf(-30, -14, 6, 210, Ms) + bloom(12, -102, 7) + bloom(-6, -88, 5, '#fff'),
    gvBigRoot: aura(0, -70, 84, '#fff4c8', Am) + F(E(0, 0, 66, 10), Bd, .6) +
      S('M14 0C18 -24 36 -44 58 -50C66 -52 68 -42 60 -40C46 -34 38 -20 38 0Z', dk(Bk, .2), { s: 4, in: grain('M24 -6C28 -22 40 -36 54 -44') }) +
      S(rootD, Bk, { s: 7, lc: Bl, in: grain('M-30 -10C-32 -46 -22 -86 0 -116M-14 -4C-14 -40 -6 -70 10 -96') + F(E(-28, -60, 4, 16), Bl, .6) }) +
      L(veinD, 9, O) + L(veinD, 5, Sap) + L(veinD, 1.6, '#fff4c8') + amb(-18, -62, 6) + amb(28, -126, 4) +
      moss(-26, -4, 18, 6) + moss(18, -118, 14, 7) + moss(-6, -98, 9, 5, Lf) + leaf(30, -128, 6, -30) + leaf(-40, -40, 6, 200, Ms) + bloom(22, -124, 6) + bloom(-30, -8, 5, '#fff') +
      [[-50, -4], [52, -6]].map(([x, y]) => S(fluff(x, y, 9, 6, 6, .14), '#a8a0b0', { w: 3, s: 2 })).join(''),
    gvRootSpike: F(E(0, 0, 30, 6), Bd, .6) + S('M-16 0C-14 -26 -6 -48 6 -74C4 -50 8 -26 16 0Z', Bk, { s: 4, lc: Bl, in: grain('M-6 -6C-4 -26 0 -46 4 -64') }) +
      L('M-8 -4C-6 -22 -2 -40 4 -58', 5, O) + L('M-8 -4C-6 -22 -2 -40 4 -58', 2.4, Sap) + moss(-8, -4, 12, 5) + leaf(4, -40, 5, -30) + bloom(6, -70, 4),
    gvCrack: F(E(0, 0, 124, 12), Am, .28) + L(crackD, 11, O) + L(crackD, 6, Am) + L(crackD, 2.2, '#fff4c8') + L('M-60 3L-54 12M20 -4L26 -12M72 -3L80 8M-32 -3L-38 -10', 6, O) + L('M-60 3L-54 12M20 -4L26 -12M72 -3L80 8M-32 -3L-38 -10', 3, Sap),
    gvPillar: `<defs><linearGradient id="gvpil" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${Sap}" stop-opacity="0"/><stop offset=".5" stop-color="#fff6d0" stop-opacity=".95"/><stop offset="1" stop-color="${Sap}" stop-opacity="0"/></linearGradient><linearGradient id="gvpil2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="gvpm"><path d="M-60 0L-60 -320L60 -320L60 0Z" fill="url(#gvpil2)"/></mask></defs><g mask="url(#gvpm)"><path d="M-46 0L-30 -320L30 -320L46 0Z" fill="url(#gvpil)"/><path d="M-14 0L-8 -320L8 -320L14 0Z" fill="#fffbe8" opacity=".8"/></g>` + F(E(0, 0, 60, 12), Sap, .6),
    gvTree: aura(0, -210, 190, '#f4ffd0', Pz) + aura(0, -90, 70, '#fff4c8', Am) +
      [['M-30 0C-50 -4 -66 4 -82 14', 14], ['M30 0C50 -4 68 6 84 16', 14], ['M-10 0C-16 6 -20 12 -24 20', 10]].map(([d, w]) => L(d, w + 6, O) + L(d, w, Bk)).join('') +
      L(treeBr, 18, O) + L(treeBr, 11, Bk) + L(treeBr, 3, Bl, .7) +
      S('M-34 0C-26 -40 -22 -90 -16 -140C-14 -160 -10 -170 -4 -178L6 -178C12 -160 16 -130 20 -100C24 -60 28 -30 38 0Z', Bk, { s: 8, lc: Bl, in: grain('M-20 -10C-16 -50 -12 -100 -8 -150M8 -10C10 -50 6 -100 2 -150') }) +
      L('M2 -20L-4 -50L6 -76L0 -110', 9, O) + L('M2 -20L-4 -50L6 -76L0 -110', 4.5, Sap) + S(E(0, -86, 11, 14), Sap, { w: 3, s: 3, lc: '#fff8d8', in: F(E(-3, -90, 3, 4.5), '#fff', .9) }) +
      [[-96, -228, 44, 30, Ms], [96, -232, 46, 30, Ms], [-102, -168, 30, 22, Lf], [106, -158, 30, 22, Lf], [-52, -262, 42, 28, Lf], [54, -266, 42, 28, Lf], [0, -288, 52, 34, Ms]].map(([x, y, rx, ry, c]) => S(fluff(x, y, rx, ry, 9, .16), c, { s: 6, in: F(E(x - rx * .3, y - ry * .35, rx * .4, ry * .25), '#c8ff9a', .6) })).join('') +
      [[-90, -236, 8], [-60, -270, 7], [0, -296, 9], [50, -272, 7], [92, -240, 8], [-104, -172, 6], [108, -164, 6], [20, -280, 5], [-24, -292, 6]].map(([x, y, r], i) => bloom(x, y, r, i % 3 ? Pk : '#fff')).join('') +
      [[-70, -200], [70, -204], [-30, -240], [36, -244]].map(([x, y]) => L(`M${x} ${y}L${x} ${y + 14}`, 2, O) + amb(x, y + 18, 5)).join(''),
    gvFlower: vn('M0 0C-8 -30 8 -60 0 -92', 9) + vn('M-6 0C-26 -14 -40 -10 -48 -26', 6) + vn('M6 0C26 -16 40 -12 46 -30', 6) +
      thorn(-40, -22, 1) + thorn(40, -26, -1) + thorn(-4, -40, 1) + thorn(4, -66, -1) + leaf(0, -48, 12, 200) + leaf(2, -38, 12, -20, Ms) +
      [0, 60, 120, 180, 240, 300].map(a => Gr(`rotate(${a} 0 -104)`, S('M0 -104C-14 -118 -12 -140 0 -150C12 -140 14 -118 0 -104Z', Pk, { w: 3.5, s: 4, lc: '#ffe0f2', sc: '#e860b0' }))).join('') +
      S(E(0, -104, 15), Pz, { s: 4, sc: Pd, lc: '#eaffc0' }) + [[-6, -108], [6, -100], [4, -112]].map(([x, y]) => F(E(x, y, 2.4), Sap)).join('') + drop(-10, -84, 6, Pz) + drop(12, -80, 5, Pz) + F(E(0, 0, 40, 8), Bd, .55)
  };
  const K = n => 'k_' + n;

  const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const scl = m => m.chapter ? 1.6 : m.sc || 1;
  const bearNow = () => { try { return peek().G.B.form === 'bear'; } catch (e) { return false; } };
  const heroY = A => A.GY - 60;
  const TOSSD = { k_gvLeafA: 'seedburst_1', k_gvBark: 'overgrowth_4', s_rock: 'eldertreant_5', k_gvBubble: 'sapbolt_1', k_gvSapDrop: 'sapbolt_2' };
  const toss = (A, name, x, y, n, sp, s, dur, g = 420, delay = 0, up = 1) => {
    if (TOSSD[name] && A.art(TOSSD[name])) { A.addFx(dur, u => A.flip(TOSSD[name], x, y, u), delay, 1); return; }
    const c = A.reduce() ? Math.ceil(n / 2) : n, ps = [];
    for (let i = 0; i < c; i++) { const a = up ? -Math.PI * (.08 + Math.random() * .84) : Math.random() * Math.PI * 2, v = sp * (.5 + Math.random() * .6); ps.push([Math.cos(a) * v, Math.sin(a) * v, Math.random() * 6, (Math.random() - .5) * 14]); }
    A.addFx(dur, (u, t) => { for (const [vx, vy, r0, w] of ps) A.spr(name, x + vx * t, y + vy * t + g * t * t * .5, r0 + w * t, s, 1 - u * u); }, delay, 1);
  };
  const grab = (A, m, dur, s0 = .55, delay = 0) => {
    const x = m.x, s = s0 * Math.sqrt(scl(m));
    if (A.art('overgrowth_6')) { const k = s / .66, h = A.sk('overgrowth_6').h * k; A.addFx(dur, (u, t) => A.flip('overgrowth_6', x, A.GY + 4 - h / 2, u, k, fade(u, .02, .82), Math.min(.99, t / .4)), delay); return; }
    A.addFx(dur, (u, t) => { const g = Math.min(1, t * 7), o = g < 1 ? g : 1 + Math.sin(Math.min(1, (t - 1 / 7) * 5) * Math.PI) * .1; A.spr(K('gvVines'), x, A.GY + 4, Math.sin(t * 3) * .03, s * o, fade(u, .02, .82), s * (.8 + g * .2)); }, delay);
  };
  const rise = (A, name, x, s, dur, delay = 0, flip = 1, a = 1) => A.addFx(dur, (u, t) => {
    const g = Math.min(1, t / .12), o = g < 1 ? g * g : 1 + Math.sin(Math.min(1, (t - .12) / .22) * Math.PI) * .09, e = u > .85 ? (1 - u) / .15 : 1;
    A.spr(name, x, A.GY + 4, 0, s * o * e, a * (.4 + e * .6), s * flip * (.85 + g * .15));
  }, delay);
  const creep = (A, x0, x1, dur, delay = 0, life = 1, col = Vn, hi = '#b8f06a') => {
    const y = A.GY - 2, n = 22, pts = [], ph = Math.random() * 6;
    if (A.art('overgrowth_0')) {
      const w = A.sk('overgrowth_0').w, k = Math.max(1, Math.round(Math.abs(x1 - x0) / w)), sx = Math.abs(x1 - x0) / k / w, yy = y - 8 - (col === Vn ? 0 : 5);
      A.addFx(dur + life, (u, t) => { const g = Math.min(1, t / dur), al = Math.max(0, t > dur ? 1 - (t - dur) / life : 1); for (let i = 0; i < k; i++) { const a = Math.min(1, (g * k - i) * 2); if (a > 0) A.flip('overgrowth_0', x0 + (i + .5) * (x1 - x0) / k, yy, u, sx, al, Math.min(.99, a)); } }, delay);
      return;
    }
    for (let i = 0; i <= n; i++) { const u = i / n; pts.push([x0 + (x1 - x0) * u, y - Math.abs(Math.sin(u * 9 + ph)) * 8]); }
    A.addFx(dur + life, (u, t) => {
      const g = Math.min(1, t / dur), m = Math.max(1, Math.round(g * n)), al = Math.max(0, t > dur ? 1 - (t - dur) / life : 1), c = A.ctx();
      c.save(); c.globalAlpha = al; c.lineCap = c.lineJoin = 'round';
      for (const [w, cl] of [[9, O], [5, col], [1.6, hi]]) { c.strokeStyle = cl; c.lineWidth = w; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= m; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
      c.restore();
      for (let i = 3; i <= m; i += 4) A.spr(K(i % 8 === 3 ? 'gvLeafA' : 'gvLeafB'), pts[i][0], pts[i][1] - 3, i % 8 === 3 ? -.9 : -2.3, .55, al);
    }, delay);
  };
  const petals = (A, x, w, n, dur, top = -20, delay = 0) => {
    if (A.art('eldertreant_3')) { const k = Math.min(1.6, w / 140); A.addFx(dur, (u, t) => A.flip('eldertreant_3', x, 70, u, k, fade(u, .1, .75), (t / .8) % 1), delay, 1); return; }
    const c = A.reduce() ? Math.ceil(n / 2) : n, ps = [];
    for (let i = 0; i < c; i++) ps.push([x + (Math.random() - .5) * w, top - Math.random() * 60, 50 + Math.random() * 50, Math.random() * 6, i % 3 ? 'gvPetal' : 'gvPetalW']);
    A.addFx(dur, (u, t) => { for (const [px, py, v, ph, nm] of ps) A.spr(K(nm), px + Math.sin(t * 2.4 + ph) * 16, py + v * t, t * 2 + ph, .55, fade(u, .1, .75)); }, delay, 1);
  };
  const fly = (A, k, x0, y0, x1, y1, d, arc = 0, s = 1, delay = 0) => A.addFx(d, (u, t) => { const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * arc, dy = (y1 - y0) - Math.cos(u * Math.PI) * Math.PI * arc; A.flip(k, x, y, u, s, 1, (t * 6) % 1, Math.atan2(dy, x1 - x0)); }, delay);
  const toHero = (A, x, y, n = 1, delay = 0) => { for (let i = 0; i < n; i++) A.later(delay + i * .05, () => A.art('seedburst_0') ? A.addFx(.42, u => A.flip('seedburst_0', x + (A.HX - x) * u, y - 10 + (heroY(A) - y + 10) * u - Math.sin(u * Math.PI) * (44 + i * 12), u), 0, 1) : A.proj(K('gvSapDrop'), x, y - 10, A.HX, heroY(A), .42, 44 + i * 12, .55)); };

  const ICON = {
    seedburst: () => aura(32, 36, 30, '#f4ffd0', Pz) + [[-60, 20], [-25, 14], [10, 12], [45, 18]].map(([a, r]) => Gr(`rotate(${a} 32 38)`, L(`M32 ${30 - r}L32 ${18 - r}`, 3, '#fffbe0', .9))).join('') +
      S('M8 42C8 32 18 28 32 28C46 28 56 32 56 42C54 54 42 62 32 62C22 62 10 54 8 42Z', '#6aa83a', { s: 5, lc: '#b8f06a', in: L('M14 50C22 56 42 56 50 50', 2, Md, .7) }) +
      S('M14 40C20 34 44 34 50 40C44 46 20 46 14 40Z', Sap, { w: 3.5, s: 2, lc: '#fff4c8' }) + seed(24, 40, -10, .8) + seed(36, 39, 15, .8) +
      S('M8 46C4 36 6 28 14 24C16 32 16 38 14 42Z', '#8ac84a', { w: 3, s: 2 }) + S('M56 46C60 36 58 28 50 24C48 32 48 38 50 42Z', '#8ac84a', { w: 3, s: 2 }) +
      seed(18, 18, -50) + seed(32, 10, -90) + seed(46, 16, -130) + seed(8, 28, -20, .8) + seed(56, 26, -160, .8) + sparkle(32, 22, 5, '#fffbe0') + leaf(44, 56, 6, -20, Ms) + drop(12, 56, 6, Pz),
    overgrowth: () => aura(32, 32, 30, '#eaffc0', Pz) + S('M2 54C16 48 48 48 62 54L62 62L2 62Z', Bk, { w: 3.5, s: 3, lc: Bl, in: F(fluff(20, 52, 10, 3, 6, .2), Ms) }) +
      vn('M12 56C4 40 20 30 14 18C12 10 20 6 24 12', 4.5) + vn('M52 56C60 40 44 30 50 18C52 10 44 6 40 12', 4.5) + vn('M32 56C28 40 38 30 32 16C30 8 36 2 42 6', 5.5, '#5fb84a') +
      thorn(10, 40, 1) + thorn(54, 38, -1) + thorn(30, 32, 1) + thorn(36, 44, -1) + leaf(16, 30, 5, 200) + leaf(46, 30, 5, -20, Ms) + leaf(32, 46, 5, -30) +
      bloom(42, 8, 6) + bloom(22, 14, 4, '#fff') + amb(20, 44, 3) + amb(46, 46, 3) + sparkle(56, 8, 4, '#fffbe0'),
    eldertreant: () => aura(32, 36, 31, '#fff4c8', Am) +
      L('M22 28C14 20 10 14 4 10M27 24C25 16 26 10 22 4M37 24C39 16 38 10 42 4M42 28C50 20 54 14 60 10', 11, O) + L('M22 28C14 20 10 14 4 10M27 24C25 16 26 10 22 4M37 24C39 16 38 10 42 4M42 28C50 20 54 14 60 10', 6.5, Bk) +
      [[6, 10, 9, 6, Ms], [22, 5, 8, 6, Lf], [42, 5, 8, 6, Ms], [58, 10, 9, 6, Lf]].map(([x, y, rx, ry, c]) => S(fluff(x, y, rx, ry, 7, .16), c, { w: 3, s: 2 })).join('') + bloom(8, 8, 3.5) + bloom(42, 3, 3.2, '#fff') + bloom(58, 12, 3.5) + bloom(22, 6, 3) +
      S('M14 38C12 26 20 20 32 20C44 20 52 26 50 38L48 56C40 62 24 62 16 56Z', Bk, { s: 6, lc: Bl, in: grain('M20 30C20 40 18 48 22 56M44 30C44 40 46 48 42 56M32 24L32 30') }) +
      L('M18 34C24 30 28 32 30 36M34 36C36 32 40 30 46 34', 4, Bd) + aura(24, 40, 9, '#fff4c8', Am) + aura(40, 40, 9, '#fff4c8', Am) +
      S(E(24, 40, 3.8, 4.6), Am, { w: 2.2, s: 1, lc: Ay }) + S(E(40, 40, 3.8, 4.6), Am, { w: 2.2, s: 1, lc: Ay }) + F(E(25, 38.5, 1.3), '#fff') + F(E(41, 38.5, 1.3), '#fff') +
      S(fluff(32, 56, 13, 6, 7, .2), Ms, { w: 3, s: 2 }) + F(E(32, 50, 4, 2), O) + leaf(26, 60, 4, 100) + amb(48, 52, 2.5),
    sapbolt: () => aura(36, 28, 28, '#fff4c8', Sap) + drop(14, 48, 5) + drop(8, 58, 3.5) + drop(22, 56, 3) +
      Gr('translate(38 26) rotate(-34) scale(.78)', S('M20 0C20 12 8 17 -4 14C-16 11 -30 5 -42 0C-30 -5 -16 -11 -4 -14C8 -17 20 -12 20 0Z', Am, { s: 6, sc: '#d0701e', lc: '#ffe9a0' }) + F(E(8, -5, 7, 3.5), '#fff', .85)) +
      bub(48, 50, 5) + bub(56, 40, 3.5) + bub(40, 58, 3) + sparkle(54, 10, 5, '#fffbe0') + sparkle(28, 10, 3, '#fffbe0'),
    worldroot: () => aura(32, 22, 30, '#fff4c8', Am) + S('M2 56C16 52 48 52 62 56L62 62L2 62Z', Bd, { w: 3, s: 2 }) + L('M10 58L20 55L28 59L38 54L48 58L56 55', 5, O) + L('M10 58L20 55L28 59L38 54L48 58L56 55', 2.4, Sap) +
      [['M2 60C6 44 2 30 10 16C14 8 22 8 20 16C14 30 20 44 18 60Z', 'M8 56C8 42 8 28 14 16', dk(Bk, .15)], ['M62 60C58 44 62 30 54 16C50 8 42 8 44 16C50 30 44 44 46 60Z', 'M56 56C56 42 56 28 50 16', dk(Bk, .15)], ['M22 62C24 48 18 38 24 28C28 22 34 24 32 30C28 38 36 50 42 62Z', 'M28 58C28 48 24 38 28 30', Bk]].map(([d, v, c]) => S(d, c, { s: 5, lc: Bl }) + L(v, 4.5, O) + L(v, 2, Sap)).join('') +
      amb(32, 16, 9) + sparkle(32, 4, 5, '#fff') + moss(10, 18, 7, 4) + moss(54, 18, 7, 4, Lf) + bloom(12, 12, 3.5) + bloom(52, 12, 3.5, '#fff') + leaf(28, 30, 4, 200) + sparkle(50, 40, 3.5, '#fffbe0') + sparkle(14, 40, 3, '#fffbe0'),
    verdant: () => [0, 40, 80, 120, 160, 200, 240, 280, 320].map(a => Gr(`rotate(${a} 32 30)`, L('M32 4L32 -2', 4, Sap, .9))).join('') + aura(32, 30, 32, '#f4ffd0', Pz) +
      S(fluff(32, 30, 26, 22, 10, .22), '#b8f06a', { s: 5, sc: Pd, lc: '#f0ffd0' }) +
      S('M26 62C28 50 28 42 24 34L40 34C36 42 36 50 38 62Z', Bk, { w: 3.5, s: 3, lc: Bl }) + L('M32 58L30 48L34 40', 4, O) + L('M32 58L30 48L34 40', 2, Sap) +
      [[20, 26, 12, 9, Ms], [44, 26, 12, 9, Ms], [32, 16, 14, 10, Lf]].map(([x, y, rx, ry, c]) => S(fluff(x, y, rx, ry, 8, .16), c, { w: 3, s: 2.5 })).join('') +
      bloom(20, 22, 4.5) + bloom(44, 24, 4.5, '#fff') + bloom(32, 12, 5) + drop(8, 46, 5, Pz) + drop(56, 46, 5, Pz) + drop(10, 14, 4) + drop(54, 12, 4) + bub(16, 56, 3.5) + bub(50, 58, 3)
  };

  const RANGED = { sapbolt: K('gvSapGlob') };

  const WIND = {
    seedburst: (A, d) => {
      const [hx, hy] = A.HAND;
      if (A.art('seedburst_5')) A.addFx(.18, u => A.flip('seedburst_5', hx, hy - 6, u), 0, 1);
      else A.addFx(.18, u => { for (let i = 0; i < 3; i++) { const a = i * 2.1 + u * 4, r = 20 * (1 - u); A.spr(K('gvSeed'), hx + Math.cos(a) * r, hy - 6 + Math.sin(a) * r, a, .6, Math.min(1, u * 3)); } A.spr(K('gvLeafA'), hx, hy - 10, u * 5, .4, u); }, 0, 1);
      if (!bearNow() && d.m) { const [mx, my] = A.mpos(d.m), fl = Math.max(.14, d.dur * .8); A.later(d.dur * .2, () => A.art('seedburst_6') ? fly(A, 'seedburst_6', hx, hy, mx, my, fl) : A.proj(K('gvPod'), hx, hy, mx, my, fl, 0, .62)); }
    },
    sapbolt: (A, d) => {
      const [hx, hy] = A.HAND;
      if (A.art('sapbolt_6')) A.addFx(.2, u => A.flip('sapbolt_6', hx, hy, u), 0, 1);
      else A.addFx(.2, u => { for (let i = 0; i < 4; i++) { const a = i * 1.57 + u * 2.5, r = 28 * (1 - u); A.spr(K('gvSapDrop'), hx + Math.cos(a) * r, hy + Math.sin(a) * r, 0, .5, Math.min(1, u * 3)); } A.spr(K('gvSapOrb'), hx, hy, 0, .12 + u * .16, u); }, 0, 1);
      if (d.m && A.art('sapbolt_7')) { const [mx, my] = A.mpos(d.m), fl = Math.max(.14, d.dur * .8), r = Math.atan2(my - hy, mx - hx); A.later(d.dur * .2, () => A.addFx(fl, (u, t) => { for (let i = 1; i <= 3; i++) { const v = Math.max(0, u - i * .08); A.flip('sapbolt_7', hx + (mx - hx) * v, hy + (my - hy) * v + i * 4, u, 1 - i * .15, .85 - i * .2, (t * 6) % 1, r); } }, 0, 1)); }
      else if (d.m) { const [mx, my] = A.mpos(d.m), fl = Math.max(.14, d.dur * .8); A.later(d.dur * .2, () => A.addFx(fl, u => { for (let i = 1; i <= 3; i++) { const v = Math.max(0, u - i * .08); A.spr(K('gvSapDrop'), hx + (mx - hx) * v, hy + (my - hy) * v + i * 4, 0, .52 - i * .08, .85 - i * .2); } }, 0, 1)); }
    }
  };

  const HIT = {
    seedburst: (A, d) => {
      const m = d.m, [x, y] = A.mpos(m), s = Math.sqrt(scl(m)), bf = bearNow();
      if (bf) A.addFx(.26, u => A.spr(K('gvClaw'), x - 10, y - 2, 0, (.45 + u * .15) * s, 1 - u));
      if (A.art('seedburst_3')) { A.addFx(.32, u => A.flip('seedburst_3', x, y, u, s)); A.addFx(.55, u => A.flip('seedburst_2', x, y, u, s)); }
      else { A.addFx(.32, u => A.spr(K('gvPodBurst'), x, y, u, (.3 + u * .4) * s, 1 - u * u)); toss(A, K('gvSeed'), x, y, 5, 180, .62, .55); }
      toss(A, K(bf ? 'gvBark' : 'gvLeafA'), x, y, 2, 120, .6, .7, 220);
      if (!bf) { if (A.art('seedburst_4')) A.addFx(.45, u => A.flip('seedburst_4', x + 4, y + 6, u, s, .9), .05); else A.addFx(.45, u => A.spr(K('gvGoo'), x + 4, y + 6, 0, (.18 + u * .22) * s, (1 - u) * .9), .05); toHero(A, x, y); }
      A.later(.03, () => { if (m.root > 0) { grab(A, m, 1.5, .42); A.shake(.1); } });
    },
    sapbolt: (A, d) => {
      const m = d.m, [x, y] = A.mpos(m), s = Math.sqrt(scl(m));
      if (A.art('sapbolt_4')) A.addFx(.34, u => A.flip('sapbolt_4', x - 4, y, u, s));
      else A.addFx(.34, u => A.spr(K('gvSapSplash'), x - 4, y, u * .5, (.28 + u * .36) * s, 1 - u * u));
      A.glow(x, y, '#ffd36acc', 36 * s, .25);
      toss(A, K('gvSapDrop'), x, y, 5, 160, .55, .6, 520);
      toss(A, K('gvBubble'), x, y - 4, 3, 50, .75, .8, -90);
      if (A.art('sapbolt_5')) A.addFx(1, u => A.flip('sapbolt_5', x, y + 22, u, s, .85), .1, 1);
      else A.addFx(1, (u, t) => { for (let i = 0; i < 2; i++) A.spr(K('gvGooDrop'), x - 8 + i * 16, y + 8 + ((t * 50 + i * 16) % 28), 0, .45, (1 - u) * .85); }, .1, 1);
      toHero(A, x, y);
    },
    eldertreant: (A, d) => {
      const m = d.m, x = m.x, s = Math.sqrt(scl(m));
      if (A.art('eldertreant_12')) A.addFx(.55, u => A.flip('eldertreant_12', x, A.GY + 4 - A.sk('eldertreant_12').h / 2 * s, u, s));
      else A.addFx(.55, (u, t) => { const g = Math.min(1, t * 10), e = u > .7 ? (1 - u) / .3 : 1; A.spr(K('gvRootSpike'), x, A.GY + 4, 0, .6 * s * g * e, 1, .6 * s); });
      A.ring(x, A.GY - 4, Sap, 6, 44 * s, .35, 5);
      toss(A, K('gvBark'), x, A.GY - 10, 3, 160, .6, .6);
      A.burst(x, A.GY - 6, '#c8a06a', 4, 110, 4);
      A.shake(.18);
    }
  };

  const CORE = {
    overgrowth: (A, d) => {
      const T = (d.targets || []).slice(0, 6), bf = d.form === 'bear', far = T.length ? Math.max(...T.map(m => m.x)) + 30 : A.HX + 320;
      A.ring(A.HX, A.GY - 8, Pz, 10, 64, .35, 6);
      const art = A.art('overgrowth_1');
      if (art) A.addFx(.3, u => A.flip('overgrowth_1', A.HX, A.GY - 40, u), 0, 1);
      else A.addFx(.3, (u, t) => { for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 9, r = 20 + u * 40; A.spr(K(i % 2 ? 'gvLeafA' : 'gvLeafB'), A.HX + Math.cos(a) * r, A.GY - 40 + Math.sin(a) * r * .5, a, .6, 1 - u); } }, 0, 1);
      creep(A, A.HX + 14, far, .25, 0, 1.4);
      creep(A, A.HX + 14, far - 20, .28, .03, 1.3, Ms, Lf);
      A.later(.25, () => {
        A.hitStop(.05); A.shake(.3); A.flash('#d8ffb0', .18);
        for (const m of T) {
          const [x, y] = A.mpos(m), s = Math.sqrt(scl(m));
          grab(A, m, 1.7, .66);
          if (art) A.addFx(.35, u => A.flip('overgrowth_5', x, y, u, s)); else A.addFx(.35, u => A.spr(K('gvPodBurst'), x, y, 0, (.28 + u * .32) * s, 1 - u));
          if (bf || !art) toss(A, K(bf ? 'gvBark' : 'gvPetal'), x, A.GY - 30, 4, 200, .6, .8);
        }
        if (art && !bf) A.addFx(.8, u => A.flip('overgrowth_7', (A.HX + far) / 2, A.GY - 34 - u * 24, u));
        toss(A, K('gvLeafA'), (A.HX + far) / 2, A.GY - 20, 6, 260, .6, 1, 300);
      });
    },
    worldroot: (A, d) => {
      const T = (d.targets || []).slice(0, 5), far = T.length ? Math.max(...T.map(m => m.x)) : A.HX + 320, cx = (A.HX + far) / 2, n = Math.max(1, Math.ceil((far - A.HX) / 110));
      A.shake(.15); A.glow(A.HX, A.GY - 40, '#ffd36acc', 80, .45);
      const art = A.art('worldroot_0');
      if (art) {
        A.addFx(.3, u => A.flip('worldroot_1', A.HX, A.GY - 50, u), 0, 1);
        const cs = 112 / A.sk('worldroot_0').w;
        A.addFx(1.6, (u, t) => { for (let i = 0; i < n; i++) { const a = Math.min(1, (t - i * .05) * 8); if (a > 0) A.flip('worldroot_0', A.HX + 60 + i * 110, A.GY + 1, u, cs, a * fade(u, .01, .7), t / .4); } });
      } else {
        A.addFx(.3, (u, t) => { for (let i = 0; i < 5; i++) { const a = i * 1.26 + t * 6, r = 50 * (1 - u); A.spr(K('gvSapDrop'), A.HX + Math.cos(a) * r, A.GY - 50 + Math.sin(a) * r * .6, 0, .55, Math.min(1, u * 3)); } }, 0, 1);
        A.addFx(1.6, (u, t) => { for (let i = 0; i < n; i++) { const a = Math.min(1, (t - i * .05) * 8); if (a > 0) A.spr(K('gvCrack'), A.HX + 60 + i * 110, A.GY + 1, 0, .5, a * fade(u, .01, .7), .5); } });
      }
      A.later(.3, () => {
        A.hitStop(.07); A.shake(.35); A.punch(.05, cx); A.flash('#ffe9a0', .22);
        T.forEach((m, i) => {
          const [x, y] = A.mpos(m), s = Math.sqrt(scl(m));
          if (art) A.addFx(2.1, (u, t) => A.flip('worldroot_6', x, A.GY + 4 - A.sk('worldroot_6').h / 2 * s, u, s, u > .85 ? (1 - u) / .15 : 1, Math.min(.99, t / .5)));
          else rise(A, K('gvBigRoot'), x, .5 * s, 2.1, 0, i % 2 ? -1 : 1);
          A.glow(x, y, '#ffd36acc', 50 * s, .35);
          A.ring(x, A.GY - 10, Sap, 10, 60 * s, .4, 6);
          toss(A, i % 2 ? 's_rock' : K('gvBark'), x, A.GY - 10, 4, 230, .6, .8);
        });
        toss(A, K('gvSapDrop'), cx, A.GY - 30, 6, 280, .6, .9, 520);
      });
    }
  };

  const CASTANIM = { eldertreant: 'cast', verdant: 'cast' };

  const CAST = {
    eldertreant: (A, d) => {
      const x0 = A.HX + 52, T = (d.targets || []).slice(0, 6);
      if (A.art('eldertreant_2')) A.addFx(1.1, u => A.flip('eldertreant_2', x0, A.GY + 4 - A.sk('eldertreant_2').h / 2, u, 1, fade(u, .08, .7)));
      else A.addFx(1.1, u => A.spr(K('gvPillar'), x0, A.GY + 4, 0, .62, fade(u, .08, .5), .45 + u * .35));
      A.glow(x0, A.GY - 70, '#ffd36acc', 100, .7);
      A.later(.12, () => {
        A.hitStop(.09); A.shake(.6); A.punch(.1, x0 + 60); A.flash('#fff0b0', .3);
        A.ring(x0, A.GY - 6, Sap, 12, 130, .55, 8); A.decal(x0, '#5a3a22', 2.2, 70);
        toss(A, K('gvBark'), x0, A.GY - 10, 6, 240, .7, .9);
        toss(A, 's_rock', x0, A.GY - 10, 4, 200, .6, .9);
        T.forEach((m, i) => { creep(A, x0 + 20, m.x, .2 + i * .04, 0, 1.6, Bk, Bl); grab(A, m, 2.2, .62, .1 + i * .04); });
      });
      petals(A, x0 + 30, 140, 10, 2.4, -40, .1);
    },
    verdant: (A, d) => {
      const cx = A.HX + 210;
      const art = A.art('verdant_1');
      if (art) A.addFx(.5, u => A.flip('verdant_4', A.HX, A.GY - 60, u, 1, fade(u, .2, .9)), 0, 1);
      else A.addFx(.5, (u, t) => { for (let i = 0; i < 8; i++) { const a = i * .785 + t * 7, r = 100 * (1 - u); A.spr(K(i % 2 ? 'gvLeafA' : 'gvPetal'), A.HX + Math.cos(a) * r, A.GY - 60 + Math.sin(a) * r * .6, a, .6, fade(u, .2, .9)); } }, 0, 1);
      A.glow(A.HX, A.GY - 60, '#b8ff8acc', 70, .55);
      A.ring(A.HX, A.GY - 60, Pz, 90, 10, .5, 5);
      A.shake(.2);
      if (art) A.addFx(2.1, (u, t) => { const g = Math.min(1, t / .45), e = 1 - (1 - g) ** 3, sc = .45 + e * .55; A.flip('verdant_1', cx, A.GY + 6 - A.sk('verdant_1').h / 2 * sc, u, sc, fade(u, .08, .72) * .85, t / .8); });
      else A.addFx(2.1, (u, t) => { const g = Math.min(1, t / .45), e = 1 - (1 - g) ** 3; A.spr(K('gvTree'), cx, A.GY + 6, Math.sin(t * 1.5) * .01, .68 * (.45 + e * .55), fade(u, .08, .72) * .62, .68 * (.75 + e * .25)); });
      creep(A, A.HX + 14, cx + 180, .45, 0, 1.6);
    }
  };

  const ADV = {
    verdant: (A, d) => {
      const T = (d.targets || []).slice(0, 6), cx = A.HX + 210;
      A.hitStop(.11); A.shake(.65); A.punch(.12, cx); A.flash('#d8ffb0', .4);
      A.ring(cx, A.GY - 10, Pz, 20, 280, .6, 9);
      T.forEach((m, i) => {
        const [x, y] = A.mpos(m), s = Math.sqrt(scl(m));
        if (A.art('verdant_12')) { A.addFx(1.3, u => A.flip('verdant_12', x, A.GY + 4 - A.sk('verdant_12').h / 2 * s, u, s), i * .04); A.addFx(.5, u => A.flip('verdant_11', x, y, u, s), i * .04); }
        else { rise(A, K('gvFlower'), x, .55 * s, 1.3, i * .04, i % 2 ? -1 : 1); A.addFx(.5, u => A.spr(K('gvGoo'), x, y, u, (.35 + u * .45) * s, 1 - u * u), i * .04); }
        A.glow(x, y, '#b8ff8acc', 50 * s, .4);
        toss(A, K('gvBubble'), x, y, 4, 120, .8, 1.1, -60, .1);
      });
      if (A.art('verdant_10')) A.addFx(.98, u => A.flip('verdant_10', cx, A.GY - 40, u));
      else toss(A, K('gvGooDrop'), cx, A.GY - 40, 8, 300, .7, 1, 560);
      petals(A, cx, 360, 12, 2.2, -40);
      A.addFx(1.6, (u, t) => { for (let i = 0; i < 6; i++) { const ph = (t * .7 + i / 6) % 1; A.spr(K('gvBubble'), A.HX + 80 + i * 60 + Math.sin(t * 3 + i) * 8, A.GY - 10 - ph * 90, 0, .6, (1 - ph) * fade(u, .1, .7)); } }, .1, 1);
    },
    sapBurst: (A, d) => {
      const T = (d.targets || []).slice(0, 6), hx = A.HX, hy = heroY(A);
      let mx = 1; try { mx = Math.min(1, .55 + (d.v || 0) / peek().G.st.hp * 1.5); } catch (e) { }
      A.addFx(.24, u => A.spr(K('gvSapOrb'), hx, hy, u * 2, (.35 + u * .45) * mx, u < .8 ? 1 : (1 - u) * 5));
      A.glow(hx, hy, '#ffd36acc', 70, .35);
      A.ring(hx, hy, Sap, 50, 8, .2, 5);
      T.forEach((m, i) => {
        const [x, y] = A.mpos(m), s = Math.sqrt(scl(m));
        if (A.art('sapbolt_8')) fly(A, 'sapbolt_8', hx, hy, x, y, .2, 40 + i * 10, mx); else A.proj(K('gvSapGlob'), hx, hy, x, y, .2, 40 + i * 10, .7 * mx);
        A.later(.2, () => {
          if (A.art('sapbolt_4')) A.addFx(.42, u => A.flip('sapbolt_4', x, y, u, s * mx)); else A.addFx(.42, u => A.spr(K('gvSapSplash'), x, y, u * .6, (.3 + u * .4) * s * mx, 1 - u * u));
          A.glow(x, y, '#ffd36acc', 54 * s, .3);
          toss(A, K('gvSapDrop'), x, y, 5, 190, .6, .7, 520);
        });
      });
    }
  };

  const SUM = {
    eldertreant: () => {
      const twig = (x, y, f) => L(`M${x} ${y}l${-8 * f} 10M${x} ${y}l${2 * f} 13M${x} ${y}l${10 * f} 9`, 7, O) + L(`M${x} ${y}l${-8 * f} 10M${x} ${y}l${2 * f} 13M${x} ${y}l${10 * f} 9`, 3.5, Bk);
      const toes = (x, b) => L(`M${x - 12} 134C${x - 18} 138 ${x - 22} 140 ${x - 26} 140M${x + 12} 134C${x + 18} 138 ${x + 22} 140 ${x + 26} 140`, 8, O) + L(`M${x - 12} 134C${x - 18} 138 ${x - 22} 140 ${x - 26} 140M${x + 12} 134C${x + 18} 138 ${x + 22} 140 ${x + 26} 140`, 4, b ? dk(Bk, .25) : Bk);
      const brD = 'M68 6C58 -18 40 -34 18 -50M72 2C70 -26 74 -52 64 -80M88 2C92 -26 90 -52 100 -82M92 6C104 -18 122 -32 144 -46M80 2C80 -36 82 -70 82 -100';
      return {
        k: 'sum', box: [0, -130, 170, 280], root: N('root', [80, 140], '', [
          N('armB', [56, 64], S('M60 58C44 54 30 66 28 84L22 116C28 124 40 122 42 114L48 88C50 80 56 74 62 72Z', dk(Bk, .25), { s: 4, in: grain('M36 74C32 88 30 102 30 114') }) + twig(30, 120, -1) + leaf(24, 88, 6, 200, Md) + moss(42, 62, 12, 6, Md), [], -1),
          N('legB', [66, 116], toes(64, 1) + S('M54 108h22l4 28c-8 5 -24 5 -30 0Z', dk(Bk, .25), { s: 3, in: grain('M62 112L60 132') })),
          N('legF', [96, 116], toes(98) + S('M86 108h22l4 28c-8 5 -24 5 -30 0Z', Bk, { s: 3, lc: Bl, in: grain('M96 112L94 132') }) + moss(98, 134, 10, 4)),
          N('torso', [80, 118], S('M40 118C34 94 38 60 50 38C60 24 100 24 112 38C124 60 128 94 120 118C104 128 56 128 40 118Z', Bk, { s: 9, lc: Bl, in: grain('M50 50C46 70 46 92 50 114M64 36C60 60 62 90 60 120M98 36C102 60 100 90 102 120M112 52C116 72 116 94 112 114') + F(E(52, 70, 5, 18), Bl, .55) }) +
            L('M82 46L76 62L86 76L78 96L84 112', 10, O) + L('M82 46L76 62L86 76L78 96L84 112', 5, Sap) + L('M82 46L76 62L86 76L78 96', 1.8, '#fff8d8') +
            moss(80, 36, 40, 12) + moss(46, 44, 12, 8, Lf) + moss(116, 46, 12, 8) + bloom(58, 30, 6) + bloom(100, 30, 5.5, '#fff') + bloom(80, 26, 5) + bloom(118, 40, 4.5) + leaf(66, 32, 6, -100) + leaf(92, 30, 6, -70, Lf) +
            [[48, 112], [64, 120], [96, 120], [112, 112]].map(([x, y]) => L(`M${x} ${y}L${x} ${y + 8}`, 2, O) + amb(x, y + 12, 3)).join(''), [
            N('core', [80, 78], aura(80, 78, 30, '#fff8d8', Sap) + S(E(80, 78, 11, 13), Sap, { w: 3.5, s: 3, lc: '#fff8d8', sc: Am, in: F(E(77, 74, 3, 4.5), '#fff', .9) }) + sparkle(92, 66, 5, '#fffbe0'))
          ]),
          N('head', [80, 40], S('M52 38C48 14 60 -2 80 -2C100 -2 112 14 108 38C100 48 60 48 52 38Z', Bk, { s: 7, lc: Bl, in: grain('M62 6C60 16 60 28 62 38M98 6C100 16 100 28 98 38M80 0L80 8') }) +
            L('M58 18C66 12 72 14 76 20M84 20C88 14 94 12 102 18', 5, Bd) + aura(68, 24, 13, '#fff4c8', Am) + aura(92, 24, 13, '#fff4c8', Am) +
            S(E(68, 24, 5, 6), Am, { w: 2.5, s: 1.5, lc: Ay }) + S(E(92, 24, 5, 6), Am, { w: 2.5, s: 1.5, lc: Ay }) + F(E(69.5, 22, 1.8), '#fff') + F(E(93.5, 22, 1.8), '#fff') +
            F(E(80, 36, 6, 3), O) + S(fluff(80, 46, 18, 8, 8, .2), Ms, { w: 3, s: 2, in: F(E(74, 44, 5, 2), '#8ad86a', .7) }) + leaf(72, 52, 5, 100) + leaf(88, 52, 5, 80, Md) + amb(90, 54, 2.6), [
            N('crown', [80, 4], L(brD, 16, O) + L(brD, 9, Bk) + L(brD, 2.4, Bl, .7) +
              [[18, -54, 24, 16, Ms], [62, -86, 22, 16, Lf], [102, -88, 22, 16, Ms], [146, -50, 24, 16, Lf], [82, -110, 28, 18, Ms], [40, -72, 16, 12, Lf], [124, -72, 16, 12, Lf]].map(([x, y, rx, ry, c]) => S(fluff(x, y, rx, ry, 9, .16), c, { s: 5, in: F(E(x - rx * .3, y - ry * .35, rx * .4, ry * .25), '#c8ff9a', .6) })).join('') +
              [[16, -58, 6], [30, -48, 5], [60, -92, 5], [98, -92, 6], [84, -118, 7], [70, -110, 5], [144, -56, 6], [132, -44, 4.5], [40, -76, 4.5], [124, -76, 4.5]].map(([x, y, r], i) => bloom(x, y, r, i % 3 === 1 ? '#fff' : Pk)).join('') +
              [[40, -40], [118, -36], [82, -84]].map(([x, y]) => L(`M${x} ${y}L${x} ${y + 12}`, 2, O) + amb(x, y + 16, 4)).join(''), [], -1)
          ]),
          N('armF', [104, 64], S('M98 58C114 54 128 66 130 84L136 116C130 124 118 122 116 114L110 88C108 80 102 74 96 72Z', Bk, { s: 4, lc: Bl, in: grain('M122 74C126 88 128 102 128 114') }) + twig(130, 120, 1) + moss(116, 62, 12, 6) + bloom(122, 60, 4.5) + leaf(134, 88, 6, -20))
        ])
      };
    }
  };

  const SUMANIM = {
    eldertreant: () => ({
      idle: { d: 2.4, loop: 1, t: { root: [k(0), k(1.2, { sy: .975, sx: 1.015 }), k(2.4)], head: [k(0, { r: -1 }), k(1.2, { r: 2, y: 2 }), k(2.4, { r: -1 })], crown: [k(0, { r: -2 }), k(1.2, { r: 3 }), k(2.4, { r: -2 })], armF: [k(0, { r: -3 }), k(1.2, { r: 4 }), k(2.4, { r: -3 })], armB: [k(0, { r: 3 }), k(1.2, { r: -4 }), k(2.4, { r: 3 })], core: [k(0, { a: .75 }), k(1.2, { a: 1, sx: 1.1, sy: 1.1 }), k(2.4, { a: .75 })] } },
      attack: { d: 1, hit: .3, t: { armF: [k(0), k(.18, { r: -140 }), k(.3, { r: 20 }, 'i'), k(1)], armB: [k(0), k(.18, { r: 120 }), k(.3, { r: -20 }, 'i'), k(1)], root: [k(0), k(.18, { y: -10, sy: 1.05 }), k(.3, { y: 0, sy: .9, sx: 1.06 }, 'i'), k(.5, { sy: 1 }), k(1)], head: [k(0), k(.18, { r: -8 }), k(.3, { r: 8 }), k(1)], crown: [k(0), k(.3, { r: -6 }), k(.5, { r: 5 }), k(1)], core: [k(0), k(.3, { sx: 1.4, sy: 1.4 }), k(1)] } },
      spawn: { d: 1, t: { root: [k(0, { y: 170, sy: .6 }), k(.55, { y: -14, sy: 1.08 }, 'o'), k(.75, { y: 0, sy: .92, sx: 1.06 }), k(1)], crown: [k(0, { r: -14 }), k(.75, { r: 8 }), k(1)], armF: [k(0, { r: -60 }), k(.75, { r: 10 }), k(1)], armB: [k(0, { r: 60 }), k(.75, { r: -10 }), k(1)] } },
      leave: { d: .9, hold: 1, t: { root: [k(0), k(.9, { y: 170, a: 0 }, 'i')] } }
    })
  };

  fxAdd({ ICON, FX, RANGED, WIND, HIT, CORE, CASTANIM, CAST, ADV, SUM, SUMANIM });
}
