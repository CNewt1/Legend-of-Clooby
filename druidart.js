const DruidArt = (() => {
const { S, E, F, L, P, G, N, fluff, star, aura, flame, sparkle, k, n1 } = Art.h;
const { O, dk, lt, mix } = Art;
const glow = (x, y, r, c) => aura(x, y, r, lt(c, .5), c);
const PAL = {
  druid: { f: '#a0663a', d: '#6a3f22', b: '#e8b884', g: '#8aef5a', m: '#8aef5a', cl: '#fff4e0' },
  moonfang: { f: '#b8c2dc', d: '#3e3c86', b: '#eef0f8', g: '#9ab4ff', m: '#ff4a5e', cl: '#ffffff' },
  grovecaller: { f: '#7a5232', d: '#4a7a2e', b: '#c8925a', g: '#a8ef5a', m: '#ffb02e', cl: '#f0e4c4' },
  eclipsefang: { f: '#2e2638', d: '#16121e', b: '#4a3e58', g: '#ff3a4a', m: '#e0283a', cl: '#e8ecf8' },
  eldergrove: { f: '#6a4a2e', d: '#3e6e2e', b: '#a8784a', g: '#ffb02e', m: '#ffcf4a', cl: '#fff0c8' }
};
function bear(adv, asc, wt = 0) {
  const id = asc || adv || 'druid', c = PAL[id] || PAL.druid;
  const mf = id === 'moonfang', gc = id === 'grovecaller', ec = id === 'eclipsefang', eg = id === 'eldergrove', wood = gc || eg;
  const lf = (x, y, r, a, cl) => G(`rotate(${a} ${x} ${y})`, S(`M${x} ${y}C${x + r * .5} ${y - r * .7} ${x + r * 1.5} ${y - r * .7} ${x + r * 2} ${y}C${x + r * 1.5} ${y + r * .7} ${x + r * .5} ${y + r * .7} ${x} ${y}Z`, cl, { w: 2.5, s: 1.2, in: L(`M${x + 1} ${y}L${x + r * 1.8} ${y}`, 1.2, dk(cl, .3)) }));
  const bloom = (x, y, r, cl) => [0, 72, 144, 216, 288].map(a => S(E(n1(x + r * .9 * Math.cos(a * Math.PI / 180)), n1(y + r * .9 * Math.sin(a * Math.PI / 180)), r * .62), cl, { w: 1.8, s: 0 })).join('') + F(E(x, y, r * .45), '#fff4b0');
  const amb = (x, y, r) => glow(x, y, r * 2.6, c.g) + S(E(x, y, r, r * 1.15), c.m, { w: 2.2, s: 1.2, in: F(E(x - r * .3, y - r * .35, r * .3, r * .35), '#fff', .8) });
  const cres = (x, y, r, cl) => S(`M${x + r * .3} ${y - r}C${x - r * 1.4} ${y - r} ${x - r * 1.4} ${y + r} ${x + r * .3} ${y + r}C${x - r * .55} ${y + r * .5} ${x - r * .55} ${y - r * .5} ${x + r * .3} ${y - r}Z`, cl, { w: 2.2, s: 1 });
  const rim = (d, w = 13) => L(d, w, c.g, .45);
  const moss = (x, y, rx, ry, r = 0) => S(fluff(x, y, rx, ry, 8, .16, r), c.d, { w: 3, s: 2, in: F(E(x - rx * .3, y - ry * .3, rx * .35, ry * .25), lt(c.d, .35), .8) });
  const grain = d => L(d, 1.8, dk(c.f, .4), .8);
  const body = 'M36 162C18 142 20 106 38 86C56 66 92 58 118 70C140 80 148 106 140 130C134 150 114 166 86 168C64 170 48 168 36 162Z';
  const head = E(128, 78, 29, 26);
  const legP = (x, b) => `M${x - 14} 136C${x - 22} 150 ${x - 22} 170 ${x - 16} 184L${x - 18} 192L${x + 18} 192C${x + 20} 186 ${x + 16} 180 ${x + 10} 178C${x + 14} 164 ${x + 14} 150 ${x + 10} 136Z`;
  const leg = (x, b) => {
    const f = b ? dk(c.f, .28) : c.f;
    return rim(legP(x, b), 10) + S(legP(x, b), f, { s: 5, in: (wood ? grain(`M${x - 8} 146C${x - 10} 160 ${x - 8} 172 ${x - 6} 184M${x + 4} 146C${x + 6} 160 ${x + 4} 170 ${x + 6} 178`) : '') }) +
      L(`M${x + 4} 192l-2 -6M${x + 11} 191l-2 -6M${x - 3} 192l-1 -6`, 2.4, O) + S(`M${x + 12} 188l8 2l-6 3Z`, c.cl, { w: 2, s: 1 });
  };
  const legs = [N('legB', [62, 140], leg(60, 1)), N('legF', [100, 142], leg(100, 0))];
  let back = glow(86, 118, 96, c.g);
  if (ec) {
    const rays = Array.from({ length: 14 }, (_, i) => { const a = i * 360 / 14 * Math.PI / 180, r0 = 38, r1 = i % 2 ? 54 : 66; return `M${n1(60 + r0 * Math.cos(a - .1))} ${n1(70 + r0 * Math.sin(a - .1))}L${n1(60 + r1 * Math.cos(a))} ${n1(70 + r1 * Math.sin(a))}L${n1(60 + r0 * Math.cos(a + .1))} ${n1(70 + r0 * Math.sin(a + .1))}Z`; }).join('');
    back += glow(60, 70, 72, '#ff3a4a') + S(rays, '#ff5a5a', { w: 2.5, s: 1, lc: '#ffd0c0' }) + L(E(60, 70, 40), 9, O) + L(E(60, 70, 40), 5, '#e8ecf8') + S(E(60, 70, 36), '#0c0812', { w: 0, s: 0 }) + L(E(60, 70, 32), 2, '#ff3a4a', .8);
  }
  if (mf) back += G('translate(46 56)', glow(0, 0, 34, '#c8d4ff') + S(E(0, 0, 22), '#eef0f8', { s: 3, sc: '#b8c2dc' }) + F(E(-6, -4, 4), '#c8cce0') + F(E(6, 8, 3), '#c8cce0'));
  if (eg) {
    const br = 'M44 100C36 76 24 64 14 44M30 72C20 70 12 72 4 78M38 86C46 70 56 60 66 40M54 64C62 60 70 60 78 62';
    back += L(br, 13, O) + L(br, 7.5, '#6a4a2e') + L(br, 2, '#a8784a', .7) + S(fluff(14, 40, 18, 15, 8, .14), '#4caf4a', { s: 4 }) + S(fluff(66, 36, 20, 16, 8, .14, 20), '#5fc452', { s: 4 }) + S(fluff(4, 76, 12, 10, 7, .14), '#3f9a48', { s: 3 }) +
      bloom(8, 34, 5, '#ff9ad6') + bloom(24, 46, 4, '#fff') + bloom(60, 28, 5, '#fff') + bloom(76, 42, 4, '#ff9ad6') + amb(30, 80, 4) + amb(78, 66, 3.6);
  }
  let tor = rim(body) + S(body, c.f, { s: 8, l: 3, in: F(E(112, 138, 32, 28), c.b, .95) + F(E(70, 90, 26, 10), '#fff', ec ? .12 : .25) +
    (wood ? grain('M44 110C40 130 44 150 52 164M60 90C54 110 56 136 64 160M80 82C76 100 78 120 82 136') : L('M40 120l-6 4M44 140l-6 2M54 160l-5 4M60 96l-6 -2', 2.4, dk(c.f, .35))) +
    (ec ? L('M56 92l10 22M68 86l10 22M80 82l8 20', 4, c.m) : '') + (mf ? L('M50 96l14 18M62 88l14 18M76 84l12 16', 4, c.d) : '') });
  if (wood) tor += moss(66, 80, 30, 12, 10) + moss(40, 104, 14, 18, 30) + lf(52, 70, 6, -120, '#6fc24a') + lf(76, 68, 6, -60, '#9ad65a') + lf(36, 92, 5, -150, '#9ad65a');
  if (gc) tor += amb(56, 130, 4) + amb(98, 120, 3.4) + S('M50 76C50 66 58 64 60 72Z', '#ff6a4a', { w: 2, s: 1 }) + L('M55 76v6', 3, O) + L('M55 76v6', 1.6, '#fff4e0');
  if (eg) tor += L('M48 120C56 130 52 142 60 152M90 100C96 112 92 124 98 132', 6, O) + L('M48 120C56 130 52 142 60 152M90 100C96 112 92 124 98 132', 3, c.m) + glow(56, 136, 14, c.g) + bloom(58, 82, 5, '#ff9ad6') + bloom(84, 72, 4, '#fff');
  if (!wood && !ec && !mf) tor += L('M64 96C56 100 56 110 64 112C70 114 74 106 68 102', 3.4, c.g) + glow(66, 106, 14, c.g) + lf(70, 74, 6, -80, '#6fc24a') + lf(76, 74, 5, -30, '#9ad65a');
  if (mf) tor += S('M88 80L96 70L100 82L108 72L110 86L118 80L116 94L90 94Z', c.b, { w: 3, s: 2 });
  if (ec) tor += [[46, 86], [60, 76], [76, 70], [92, 70]].map(([x, y], i) => S(`M${x - 6} ${y + 6}L${x + 2} ${y - 14}L${x + 8} ${y + 4}Z`, '#d8dcec', { w: 2.5, s: 1.5 })).join('');
  const neck = L('M104 96C112 110 128 112 138 104', 5, O) + L('M104 96C112 110 128 112 138 104', 2.4, wood ? '#c8a46a' : mf ? '#8a90b0' : ec ? '#d8dcec' : '#c8a46a') +
    (gc || eg ? amb(122, 112, 5) : mf ? cres(122, 112, 6, c.m) : ec ? S(E(122, 112, 6), '#0c0812', { w: 2.5, s: 0, in: L(E(122, 112, 4.5), 1.6, c.m) }) : S('M118 108L122 122L126 108Z', '#fff4e0', { w: 2.2, s: 1 }) + S(E(122, 107, 3.4), '#a8703e', { w: 2, s: 1 }));
  tor += neck;
  const earC = ec ? '#4a3e58' : mf ? '#9aa4c4' : wood ? '#8a5a32' : '#e89a7a';
  const ears = mf || ec ? S('M104 60L104 34L120 52Z', dk(c.f, .15), { w: 3.5, s: 3, in: F('M108 54L108 42L115 52Z', earC) }) + S('M134 54L144 26L152 56Z', c.f, { w: 3.5, s: 3, in: F('M140 52L144 38L148 53Z', earC) })
    : S(E(108, 56, 10, 9.5), dk(c.f, .15), { s: 3, in: F(E(109, 57, 5, 4.5), earC) }) + S(E(142, 52, 11, 10.5), c.f, { s: 3, in: F(E(143, 53, 5.5, 5), earC) });
  let hd = ears + rim(head, 12) + S(head, c.f, { s: 6, in: F(E(118, 64, 12, 5), '#fff', ec ? .12 : .3) + (wood ? grain('M108 72C106 82 108 92 112 98M120 60C118 70 118 80 122 88') : '') }) +
    S('M106 84L94 88L102 92L94 98L104 98L100 104L112 100Z', c.f, { w: 3.5, s: 2 });
  const mz = mf || ec ? 'M134 76C148 68 170 70 178 80C180 90 168 96 152 96C142 96 134 90 132 84Z' : 'M134 76C146 70 164 72 170 82C172 92 162 98 150 98C140 98 134 92 132 86Z';
  const nz = mf || ec ? [176, 79] : [167, 79];
  hd += S(mz, c.b, { s: 4, in: F(E(150, 76, 10, 3), '#fff', .4) }) + S(E(nz[0], nz[1], 6, 4.8), '#2a1a24', { w: 2.5, s: 1.5, in: F(E(nz[0] - 2, nz[1] - 1.6, 1.8, 1.1), '#fff', .8) }) +
    P(`M144 ${mf || ec ? 95 : 96}C150 100 160 100 166 ${mf || ec ? 94 : 95}`, ec ? '#5a1020' : '#7a2a3c', 2.4) + P('M148 96l2 6l3 -6.4ZM158 96l2 6l3 -6.2Z', '#fff4e0', 2) +
    L('M120 64L140 70', 5, O);
  if (mf) hd += cres(122, 72, 7, c.m) + L('M108 84l10 4M108 90l10 3', 2.8, c.d);
  if (ec) hd += cres(118, 70, 7.5, c.m) + L('M106 82l12 6M106 90l12 4', 3, c.m) + L('M104 58C112 54 122 54 128 58', 3, '#d8dcec');
  if (gc) hd += moss(122, 54, 18, 7, 0) + lf(114, 48, 6, -110, '#6fc24a') + lf(128, 46, 6, -60, '#9ad65a') + amb(122, 48, 3.2);
  if (eg) {
    const an = 'M112 54C106 40 96 32 84 26M102 40C100 32 100 26 104 18M140 50C146 36 156 28 170 24M152 36C154 28 156 22 152 14';
    hd += L(an, 11, O) + L(an, 6, '#6a4a2e') + L(an, 1.8, '#a8784a', .7) + moss(126, 54, 20, 7, 0) + bloom(84, 26, 5, '#ff9ad6') + bloom(104, 18, 4.5, '#fff') + bloom(170, 24, 5, '#fff') + bloom(152, 14, 4.5, '#ff9ad6') +
      amb(94, 34, 3.6) + amb(160, 30, 3.6) + lf(84, 26, 5, 200, '#6fc24a') + lf(170, 24, 5, -20, '#6fc24a');
  }
  if (!wood && !mf && !ec) hd += lf(124, 54, 7, -100, '#6fc24a') + lf(126, 52, 6, -40, '#9ad65a') + L('M112 82C110 88 116 92 120 88', 2.6, c.g);
  const eyes = glow(130, 72, 12, c.g) + glow(146, 70, 9, c.g) + S(E(130, 72, 4.6, 5.4), ec || mf ? lt(c.g, .2) : c.g, { w: 2.2, s: 1.5 }) + S(E(146, 70, 3.6, 4.6), ec || mf ? lt(c.g, .2) : c.g, { w: 2.2, s: 1.5 }) +
    F(E(131, 70.4, 1.6), '#fff') + F(E(147, 68.6, 1.3), '#fff') + L('M122 63L136 67M142 64L152 64', 3.4);
  const arm = b => {
    const f = b ? dk(c.f, .28) : c.f, d = b ? 'M106 98C120 90 134 96 138 108L152 130C158 140 152 148 142 146C134 144 128 140 126 134L112 116C104 110 102 102 106 98Z' : 'M88 102C102 92 120 98 124 112L136 138C142 150 134 160 122 158C114 156 108 150 106 144L92 122C86 116 84 108 88 102Z';
    const pw = b ? [144, 140] : [128, 152];
    return rim(d, 11) + S(d, f, { s: 5, in: wood ? grain(b ? 'M114 104C122 112 128 122 132 132' : 'M96 108C106 118 114 130 118 142') : L(b ? 'M118 104l4 4M126 112l4 3' : 'M100 108l5 4M108 118l5 3', 2, dk(f, .35)) }) +
      S(E(pw[0], pw[1], 14, 11), f, { s: 4, in: F(E(pw[0] - 2, pw[1] + 4, 7, 4), b ? dk(c.b, .28) : c.b) }) + L(`M${pw[0] + 4} ${pw[1] - 6}l3 4M${pw[0] + 9} ${pw[1] - 3}l2 4`, 2.2, dk(f, .4)) +
      (!b && (wood) ? lf(98, 104, 5, -100, '#9ad65a') : '') + (!b && mf ? L('M104 112l8 -6M110 122l8 -6', 3.4, c.d) : '') + (!b && ec ? L('M104 112l8 -6M110 122l8 -6', 3.4, c.m) : '') + (!b && !wood && !mf && !ec ? L('M104 116C100 120 104 126 108 122', 2.6, c.g) : '');
  };
  const HS = 'translate(124 92) scale(1.2) translate(-124 -92)';
  const T = Art.TIER[Math.max(0, Math.min(6, wt | 0))];
  const clawC = wt >= 4 ? lt(T.c, .55) : c.cl;
  const claws = s => [[0, -6, -8], [3, 0, 0], [0, 7, 10]].map(([dx, dy, a]) => G(`rotate(${a} ${136 + dx} ${152 + dy})`, S(`M${133 + dx} ${148 + dy}C${142 + dx} ${145 + dy} ${150 + dx} ${148 + dy} ${154 + dx} ${155 + dy}C${147 + dx} ${154 + dy} ${141 + dx} ${155 + dy} ${135 + dx} ${156 + dy}Z`, s, { w: 2.6, s: 1.4 }))).join('');
  let wp = (wt >= 4 ? aura(142, 152, 24, wt === 7 ? '#fff6b8' : wt === 6 ? '#9a6aff' : wt === 5 ? '#ff7a9a' : '#ffe27a', wt === 7 ? '#ffc93d' : wt === 6 ? '#5effa8' : wt === 5 ? '#ff3d6e' : '#ffb02e') : glow(142, 152, 16, c.g)) + claws(clawC);
  if (wt === 5) wp += flame(150, 150, 20, 7, '#ff3d6e', '#ffb2c8');
  if (wt === 6) wp += flame(150, 150, 20, 7, '#7b3fe4', '#c9a8ff');
  if (wt === 7) wp += flame(150, 150, 20, 7, '#ffc93d', '#fffbe0');
  const armBs = arm(1) + G('translate(16 -12)', claws(dk(clawC, .25)));
  const motes = [[20, 120], [160, 130], [40, 40], [150, 30], [14, 170]].map(([x, y], i) => glow(x, y, i % 2 ? 6 : 8, c.g) + sparkle(x, y, i % 2 ? 2.6 : 3.4, lt(c.g, .6))).join('');
  return {
    k: 'hero', cls: 'druid', form: 'bear', box: [-20, -10, 210, 210],
    root: N('root', [84, 192], '', [
      N('back', [60, 90], back),
      N('armB', [118, 100], armBs),
      ...legs,
      N('torso', [84, 150], tor),
      N('head', [122, 96], G(HS, hd), [N('eyes', [138, 70], G(HS, eyes))]),
      N('armF', [100, 108], arm(0), [N('wpn', [136, 152], wp)]),
      N('motes', [84, 100], motes, [], 2)
    ])
  };
}
function bearAnims() {
  const idle = {
    d: 1.8, loop: 1, t: {
      root: [k(0), k(.9, { sy: .965, sx: 1.02 }), k(1.8)],
      head: [k(0, { r: -2 }), k(.9, { y: 3, r: 3 }), k(1.8, { r: -2 })],
      armF: [k(0, { r: -3 }), k(.9, { r: 4 }), k(1.8, { r: -3 })],
      armB: [k(0, { r: 3 }), k(.9, { r: -3 }), k(1.8, { r: 3 })],
      back: [k(0, { a: .8 }), k(.9, { a: 1, sx: 1.03, sy: 1.03 }), k(1.8, { a: .8 })],
      motes: [k(0, { y: 6, a: .4 }), k(.9, { y: -6, a: 1 }), k(1.8, { y: 6, a: .4 })],
      eyes: [k(0), k(1.2), k(1.26, { sy: .1 }), k(1.34), k(1.8)]
    }
  };
  const walk = {
    d: .8, loop: 1, t: {
      root: [k(0), k(.2, { y: -4, r: 2 }), k(.4), k(.6, { y: -4, r: -2 }), k(.8)],
      legF: [k(0, { r: -18 }), k(.4, { r: 18 }), k(.8, { r: -18 })],
      legB: [k(0, { r: 18 }), k(.4, { r: -18 }), k(.8, { r: 18 })],
      armF: [k(0, { r: 16 }), k(.4, { r: -14 }), k(.8, { r: 16 })],
      armB: [k(0, { r: -14 }), k(.4, { r: 14 }), k(.8, { r: -14 })],
      head: [k(0, { r: 3 }), k(.2, { r: -2, y: 2 }), k(.4, { r: 3 }), k(.6, { r: -2, y: 2 }), k(.8, { r: 3 })]
    }
  };
  const attack = {
    d: .75, hit: .4, t: {
      armF: [k(0), k(.26, { r: -78, y: -4 }), k(.4, { r: 34 }, 'o'), k(.55, { r: 26 }), k(.75)],
      wpn: [k(0), k(.26, { sx: .9, sy: .9 }), k(.4, { sx: 1.3, sy: 1.3 }, 'o'), k(.55, { sx: 1.1, sy: 1.1 }), k(.75)],
      armB: [k(0), k(.26, { r: 26 }), k(.4, { r: -24 }), k(.75)],
      root: [k(0), k(.26, { x: -10, r: -7, sy: 1.03 }), k(.4, { x: 24, r: 8, sy: .95 }, 'o'), k(.55, { x: 18, r: 5 }), k(.75)],
      head: [k(0), k(.26, { r: -12 }), k(.4, { r: 10 }), k(.75)],
      legF: [k(0), k(.26, { r: -8 }), k(.4, { r: 10 }), k(.75)], legB: [k(0), k(.4, { r: -6 }), k(.75)]
    }
  };
  const hit = { d: .35, t: { root: [k(0), k(.06, { x: -8, r: -4 }, 'o'), k(.35)], head: [k(0), k(.06, { r: -10 }), k(.35)], eyes: [k(0), k(.06, { sy: .35 }), k(.25, { sy: .35 }), k(.35)] } };
  const death = {
    d: 1.4, hold: 1, t: {
      root: [k(0), k(.3, { r: -8, y: -10 }, 'o'), k(.8, { r: -78, x: -30 }, 'i'), k(.9, { r: -74, x: -30, y: -4 }), k(1, { r: -78, x: -30 }), k(1.4, { r: -78, x: -30, a: .55 })],
      head: [k(0), k(.3, { r: -16 }), k(1.4, { r: -8 })], eyes: [k(0), k(.2, { sy: .1 }), k(1.4, { sy: .1 })], armF: [k(0), k(.5, { r: -50 }), k(1.4, { r: -30 })]
    }
  };
  const cast = {
    d: .9, hit: .45, t: {
      root: [k(0), k(.3, { r: -12, y: -8, sy: 1.04 }), k(.45, { r: 4, sy: .93 }, 'o'), k(.6), k(.9)],
      head: [k(0), k(.3, { r: -18 }), k(.45, { r: -10 }), k(.9)],
      armF: [k(0), k(.3, { r: -70 }), k(.45, { r: 10 }, 'o'), k(.9)], armB: [k(0), k(.3, { r: -60 }), k(.45, { r: 10 }, 'o'), k(.9)],
      back: [k(0), k(.3, { sx: 1.15, sy: 1.15 }), k(.5, { sx: 1.25, sy: 1.25, a: 1 }), k(.9)]
    }
  };
  const leap = {
    d: 1.3, hit: .72, t: {
      root: [k(0), k(.15, { sy: .86, sx: 1.08 }), k(.45, { x: 120, y: -110, r: -10 }, 'o'), k(.72, { x: 230, r: 8, sy: .86, sx: 1.1 }, 'i'), k(.9, { x: 230 }), k(1.3)],
      armF: [k(0), k(.45, { r: -110 }), k(.72, { r: 34 }, 'i'), k(.9, { r: 24 }), k(1.3)], armB: [k(0), k(.45, { r: -90 }), k(.72, { r: 20 }, 'i'), k(1.3)],
      legF: [k(0), k(.45, { r: -26 }), k(.72), k(1.3)], legB: [k(0), k(.45, { r: 26 }), k(.72), k(1.3)]
    }
  };
  return { idle, walk, attack, hit, death, cast, leap };
}
return { bear, bearAnims };
})();
