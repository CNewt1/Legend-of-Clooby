{
  const { S, E, F, L, P, G: Gp, N, fluff, star, eyeD, aura, sparkle, k } = Art.h;
  const { O, dk, lt } = Art;
  const n = v => +v.toFixed(1);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
  const ease = u => 1 - (1 - u) * (1 - u);

  const slashD = (x, y) => `M${x - 6} ${y - 40}C${x + 22} ${y - 30} ${x + 32} ${y - 4} ${x + 22} ${y + 30}C${x + 24} ${y} ${x + 14} ${y - 22} ${x - 6} ${y - 40}Z`;
  const slashIn = (x, y) => `M${x} ${y - 32}C${x + 18} ${y - 22} ${x + 24} ${y - 4} ${x + 18} ${y + 20}`;
  const clawFx = (f, e, g, lc = '#fff') => aura(0, 0, 50, lt(g, .5), g) + [-16, 0, 16].map(o => S(slashD(o - 4, n(o * .35)), f, { w: 3.5, s: 3, lc, sc: e }) + L(slashIn(o - 4, n(o * .35)), 2.5, e)).join('');
  const pawFx = (c, g) => aura(0, 0, 46, lt(g, .5), g) + [[-21, -10], [-8, -21], [8, -21], [21, -10]].map(([x, y]) => P(`M${x - 3} ${y - 6}L${x} ${y - 17}L${x + 3} ${y - 6}Z`, '#fff8ec', 2.5) + S(E(x, y, 7, 8), c, { w: 3, s: 2 })).join('') +
    S('M-18 14C-22 0 -10 -6 0 -6C10 -6 22 0 18 14C16 22 8 24 0 20C-8 24 -16 22 -18 14Z', c, { s: 4 });
  const headFx = (f, eye, g, jaw = '#5a1828') => aura(4, 0, 64, lt(g, .5), g) +
    S(E(-22, -28, 11, 10), dk(f, .15), { w: 3.5, s: 3, in: F(E(-21, -27, 5), dk(f, .4)) }) + S(E(12, -33, 11, 10), f, { w: 3.5, s: 3, in: F(E(12, -32, 5), dk(f, .4)) }) +
    S('M-34 0C-36 -26 -12 -40 10 -36C32 -32 40 -14 38 0C36 18 20 30 0 30C-20 30 -32 18 -34 0Z', f, { s: 6, in: F(E(-8, -24, 14, 6), '#fff', .3) }) +
    S('M20 12C34 16 48 18 56 16C52 32 34 36 18 26Z', dk(f, .35), { w: 3.5, s: 2, in: F('M24 16C34 20 46 21 52 19L50 25C40 28 30 27 24 22Z', jaw) }) +
    P('M30 14l3 7l3 -7Z', '#fff', 2) + P('M42 15l3 7l3 -7Z', '#fff', 2) + P('M28 27l3 -6l3 6Z', '#fff', 2) +
    S('M16 -6C32 -14 54 -10 58 0C60 10 50 14 36 13L18 10Z', lt(f, .3), { w: 3.5, s: 3 }) + S(E(56, -2, 6, 5), O, { w: 0, s: 0, in: F(E(54, -4, 2, 1.4), '#fff', .8) }) +
    aura(10, -14, 14, '#fff', eye) + S('M0 -17L20 -13L3 -8Z', eye, { w: 2.5, s: 1, lc: '#fff' }) + L('M-4 -21L22 -13', 4.5, O);
  const runFx = (f, eye, g, st = '') => aura(8, -6, 86, lt(g, .5), g) + L('M-74 -22H-104M-80 -4H-114M-72 14H-98', 5, lt(g, .3), .75) +
    S('M-34 4C-44 14 -56 20 -70 22L-66 32C-50 30 -38 24 -26 16Z', dk(f, .25), { w: 3.5, s: 3 }) + S('M12 10C20 20 30 28 44 32L40 40C26 36 14 28 6 20Z', dk(f, .25), { w: 3.5, s: 3 }) +
    S('M-50 -2C-52 -28 -22 -42 8 -40C32 -38 46 -26 48 -8C50 10 32 20 6 20L-34 20C-48 20 -50 10 -50 -2Z', f, { s: 7, in: F(E(-12, -30, 24, 6), '#fff', .3) + st }) +
    S('M28 6C40 14 52 20 66 22L64 32C48 30 34 26 20 18Z', f, { w: 3.5, s: 3 }) + S('M-38 8C-40 20 -40 28 -36 38L-24 38C-28 28 -26 18 -22 12Z', f, { w: 3.5, s: 3 }) +
    L('M66 27l5 -1M64 32l5 1', 2.5, O) + S(E(42, -42, 8, 7), dk(f, .15), { w: 3, s: 2 }) + S(E(52, -24, 22, 19), f, { s: 5 }) + S(E(46, -44, 8, 7), f, { w: 3, s: 2 }) +
    S('M62 -26C74 -30 86 -26 88 -18C88 -10 78 -8 66 -10Z', lt(f, .3), { w: 3, s: 2 }) + S(E(86, -21, 4.4, 3.6), O, { w: 0, s: 0 }) +
    aura(56, -30, 10, '#fff', eye) + S('M50 -32L64 -29L52 -25Z', eye, { w: 2.2, s: 1, lc: '#fff' }) + P('M70 -10l2 5l3 -5Z', '#fff', 2);
  const colFx = c => F('M-34 0C-34 -90 -26 -170 0 -200C26 -170 34 -90 34 0Z', c, .35) + F('M-18 0C-18 -80 -12 -150 0 -180C12 -150 18 -80 18 0Z', lt(c, .4), .55) + F('M-6 0C-6 -70 -3 -130 0 -150C3 -130 6 -70 6 0Z', '#fff', .8);
  const beamFx = (c, c2) => F(E(0, 0, 30, 8), c, .5) + F('M-30 0L-22 -340L22 -340L30 0Z', c, .3) + F('M-24 0L-16 -340L16 -340L24 0Z', c, .45) + F('M-13 0L-8 -340L8 -340L13 0Z', c2, .65) + F('M-4 0L-2 -340L2 -340L4 0Z', '#fff', .95) + F(E(0, 0, 14, 4), '#fff', .8);
  const roarFx = c => L('M0 -40C18 -24 18 24 0 40', 10, O) + L('M0 -40C18 -24 18 24 0 40', 5.5, c) + L('M2 -30C12 -18 12 18 2 30', 1.8, '#fff', .8);
  const dropD = (x, y, r = 1) => `M${x} ${n(y - 9 * r)}C${n(x + 4 * r)} ${n(y - 3 * r)} ${n(x + 6 * r)} ${n(y + r)} ${n(x + 6 * r)} ${n(y + 4 * r)}C${n(x + 6 * r)} ${n(y + 8 * r)} ${n(x + 3 * r)} ${n(y + 10 * r)} ${x} ${n(y + 10 * r)}C${n(x - 3 * r)} ${n(y + 10 * r)} ${n(x - 6 * r)} ${n(y + 8 * r)} ${n(x - 6 * r)} ${n(y + 4 * r)}C${n(x - 6 * r)} ${n(y + r)} ${n(x - 4 * r)} ${n(y - 3 * r)} ${x} ${n(y - 9 * r)}Z`;
  const leafD = (x, y, r, a) => Gp(`rotate(${a} ${x} ${y})`, S(`M${x} ${y}C${n(x + r * .5)} ${n(y - r * .7)} ${n(x + r * 1.5)} ${n(y - r * .7)} ${n(x + r * 2)} ${y}C${n(x + r * 1.5)} ${n(y + r * .7)} ${n(x + r * .5)} ${n(y + r * .7)} ${x} ${y}Z`, '#6fc24a', { w: 2.5, s: 1.5, in: L(`M${x + 1} ${y}L${n(x + r * 1.8)} ${y}`, 1.2, '#3f8a2e') }));
  const flowerFx = (r = 1, c1 = '#ff8ac8', c2 = '#ffc4e6') => aura(0, 0, 70 * r, '#fff0f8', '#8aef5a') +
    leafD(-10 * r, 14 * r, 22 * r, 150) + leafD(10 * r, 14 * r, 22 * r, 30) +
    [0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => Gp(`rotate(${a})`, S(`M0 ${n(-8 * r)}C${n(-15 * r)} ${n(-24 * r)} ${n(-12 * r)} ${n(-48 * r)} 0 ${n(-54 * r)}C${n(12 * r)} ${n(-48 * r)} ${n(15 * r)} ${n(-24 * r)} 0 ${n(-8 * r)}Z`, i % 2 ? c2 : c1, { w: 3, s: 3 }))).join('') +
    [22, 94, 166, 238, 310].map(a => Gp(`rotate(${a})`, S(`M0 ${n(-6 * r)}C${n(-8 * r)} ${n(-16 * r)} ${n(-6 * r)} ${n(-28 * r)} 0 ${n(-30 * r)}C${n(6 * r)} ${n(-28 * r)} ${n(8 * r)} ${n(-16 * r)} 0 ${n(-6 * r)}Z`, '#fff4fa', { w: 2.5, s: 2 }))).join('') +
    S(E(0, 0, 12 * r), '#ffe27a', { w: 3, s: 3, in: [[-4, -3], [3, -5], [5, 3], [-3, 4], [0, 0]].map(([x, y]) => F(E(x * r, y * r, 1.6 * r), '#c98a2a')).join('') });
  const rootD = ['M-22 6C-26 -16 -36 -34 -26 -58C-22 -66 -12 -64 -14 -56', 'M0 6C2 -20 -6 -46 6 -74C10 -80 18 -76 14 -68', 'M22 6C26 -14 36 -30 30 -54C28 -60 22 -60 22 -54'];
  const rootFx = () => aura(0, -30, 60, '#c8ff9a', '#4a8a2e') + rootD.map(d => L(d, 13, O) + L(d, 8.5, '#8a5a32') + L(d, 2.5, '#c8925a', .8)).join('') +
    [[-27, -24, -1], [-30, -44, 1], [2, -30, 1], [-3, -52, -1], [30, -22, 1], [33, -40, -1]].map(([x, y, s]) => P(`M${x} ${y - 3}L${x + s * 10} ${y - 1}L${x} ${y + 3}Z`, '#f2e2b0', 2)).join('') +
    leafD(-14, -56, 8, -60) + leafD(14, -68, 8, -30) + leafD(22, -54, 7, -100) + S(fluff(0, 6, 34, 8, 9, .16), '#6a3f22', { w: 3, s: 2 });
  const seedFx = () => F('M-18 0C-28 -6 -40 -4 -50 0C-40 4 -28 6 -18 0Z', '#b8ff8a', .55) +
    [[-8, -9, -2, -18], [4, -10, 8, -18], [-8, 9, -2, 18], [4, 10, 8, 18], [14, -5, 22, -8], [14, 5, 22, 8]].map(([x, y, x2, y2]) => P(`M${x - 3} ${y}L${x2} ${y2}L${x + 3} ${y}Z`, '#f2e2b0', 2.2)).join('') +
    S('M-16 0C-14 -12 8 -14 18 0C8 14 -14 12 -16 0Z', '#7aa83a', { w: 3.5, s: 3, lc: '#c8f08a', in: L('M-12 -2C-4 -6 6 -6 14 0', 1.8, '#3f6a2a') + L('M-12 3C-4 6 6 5 13 2', 1.8, '#3f6a2a') + F(E(4, -5, 5, 2), '#fff', .45) }) +
    leafD(-15, 0, 7, 160) + S(E(18, 0, 3.2), '#ff6a9a', { w: 2, s: 1 });
  const barkFx = s => S(`M${-12 * s} ${-10 * s}L${8 * s} ${-14 * s}L${14 * s} ${2 * s}L${4 * s} ${14 * s}L${-12 * s} ${10 * s}Z`, '#a0663a', { w: 3, s: 3, lc: '#d8a46a', in: L(`M${-6 * s} ${-8 * s}L${-4 * s} ${8 * s}M${2 * s} ${-10 * s}L${4 * s} ${10 * s}`, 1.8, '#6a3f22') });
  const barkRing = () => { const pts = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([n(Math.cos(a) * 62), n(Math.sin(a) * 82)]); } return aura(0, 0, 90, '#fff4d0', '#8aef5a') + L(E(0, 0, 62, 82), 13, O) + L(E(0, 0, 62, 82), 8, '#8a5a32') + L(E(0, 0, 62, 82), 2.5, '#d8a46a') + pts.map(([x, y], i) => i % 2 ? leafD(x - 4, y, 7, x > 0 ? -40 : -140) : Gp(`translate(${x} ${y})`, barkFx(.9))).join(''); };
  const moonFx = (c, sh, g, cr) => aura(0, 0, 80, '#fff', g) + S(E(0, 0, 40), c, { s: 6, sc: sh, lc: '#fff' }) + F(E(-12, -8, 8), cr) + F(E(12, 12, 6), cr) + F(E(15, -14, 4), cr) + F(E(-8, 18, 3.5), cr);
  const coronaFx = () => {
    const rays = Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, r0 = 38, r1 = i % 2 ? 58 : 76; return `M${n(r0 * Math.cos(a - .12))} ${n(r0 * Math.sin(a - .12))}L${n(r1 * Math.cos(a))} ${n(r1 * Math.sin(a))}L${n(r0 * Math.cos(a + .12))} ${n(r0 * Math.sin(a + .12))}Z`; }).join('');
    return aura(0, 0, 100, '#ffb0b0', '#ff3a4a') + S(rays, '#ff4a4a', { w: 3, s: 1.5, lc: '#ffd0c0' }) + L(E(0, 0, 40), 10, O) + L(E(0, 0, 40), 6, '#f4f0ff') + L(E(0, 0, 40), 2, '#fff');
  };
  const splashFx = () => aura(0, 0, 60, '#ffd0d8', '#ff3a4a') + [0, 60, 120, 180, 240, 300].map(a => Gp(`rotate(${a + 90}) translate(0 -50)`, S(dropD(0, 0, 1.1), '#ff4a5a', { w: 2.5, s: 2 }))).join('') +
    S(star(0, 0, 40, 18, 10, 0), '#e0283a', { w: 4, s: 5, lc: '#ff8a9a', sc: '#7a1028' }) + S(star(0, 0, 20, 10, 8, 20), '#ffd0d8', { w: 0, s: 0 });
  const bslashFx = () => S('M-10 -46C26 -36 40 -4 26 36C30 0 18 -26 -10 -46Z', '#ff4a5a', { w: 3.5, s: 3, lc: '#ffc0c8', sc: '#a01830' }) + L('M-4 -38C20 -28 30 -4 22 24', 2.5, '#ffd0d8') + S(dropD(36, 20, .8), '#ff4a5a', { w: 2.5, s: 2 }) + S(dropD(42, 0, .6), '#ff4a5a', { w: 2, s: 1.5 });
  const whipD = 'M-46 30C-34 -10 -4 -40 40 -36';
  const whipFx = () => aura(0, -8, 54, '#e8ffd0', '#6fc24a') + L(whipD, 12, O) + L(whipD, 7.5, '#3f8a2e') + L(whipD, 2.5, '#9ae06a') +
    [[-40, 12, -1], [-30, -6, -1], [-16, -22, -1], [2, -32, -1], [20, -37, -1], [-36, 6, 1], [-22, -14, 1], [-6, -28, 1], [12, -34, 1]].map(([x, y, s]) => P(`M${x - 3} ${y}L${x + s * 4} ${y + s * 9}L${x + 3} ${y}Z`, '#f2e2b0', 2)).join('') +
    leafD(-12, -24, 7, -100) + S(fluff(44, -36, 7, 6, 5, .2), '#ff6a9a', { w: 2.5, s: 2, in: F(E(44, -36, 2.4), '#ffe27a') });

  const FX = {
    seed: seedFx(),
    claw: clawFx('#fff8ec', '#ff9a3a', '#ffcf7a'),
    moonClaw: clawFx('#f4f6ff', '#7a8ad8', '#9ab4ff'),
    eclipseClaw: clawFx('#2a2236', '#ff3a4a', '#ff3a4a', '#6a5a80'),
    paw: pawFx('#ffcf7a', '#ffb05a'),
    pawMoon: pawFx('#eef0f8', '#9ab4ff'),
    pawEcl: pawFx('#2e2638', '#ff3a4a'),
    bearHead: headFx('#9af07a', '#fff27a', '#8aef5a', '#2a5a28'),
    moonHead: headFx('#e6eaf8', '#9ab4ff', '#9ab4ff', '#3e3c86'),
    bloodHead: headFx('#e6eaf8', '#ff4a5e', '#ff4a5e'),
    eclHead: headFx('#2e2638', '#ff3a4a', '#ff3a4a', '#16121e'),
    bearRun: runFx('#9af07a', '#fff27a', '#8aef5a', L('M-30 -10C-24 -2 -26 8 -20 12M-10 -14C-4 -4 -6 6 0 10', 3, '#4a9a3a')),
    moonRun: runFx('#e6eaf8', '#9ab4ff', '#9ab4ff', L('M-30 -20l12 16M-14 -26l12 16M2 -28l10 14', 4, '#3e3c86')),
    eclRun: runFx('#2e2638', '#ff3a4a', '#ff3a4a', L('M-30 -20l12 16M-14 -26l12 16M2 -28l10 14', 4, '#e0283a')),
    colBear: colFx('#ffb05a'), colBloom: colFx('#8aef5a'), colMoon: colFx('#9ab4ff'), colEcl: colFx('#ff3a4a'),
    roar: roarFx('#ffb05a'), roarMoon: roarFx('#c8d4ff'), roarRed: roarFx('#ff3a4a'),
    leaf: S('M-10 0C-6 -7 6 -7 10 0C6 7 -6 7 -10 0Z', '#6fc24a', { w: 2.5, s: 2, in: L('M-8 0L8 0', 1.2, '#3f8a2e') }),
    leaf2: S('M-10 0C-6 -7 6 -7 10 0C6 7 -6 7 -10 0Z', '#b8e85a', { w: 2.5, s: 2, in: L('M-8 0L8 0', 1.2, '#6a9a2e') }),
    petal: S('M-8 0C-4 -6 4 -6 8 0C4 6 -4 6 -8 0Z', '#ff9ad6', { w: 2, s: 1.5, lc: '#fff' }),
    tuft: S('M-9 5C-12 -4 -5 -11 0 -6C3 -13 11 -10 9 -2C13 0 11 7 6 7Z', '#c98a4a', { w: 2.5, s: 2 }),
    moonMote: aura(0, 0, 12, '#fff', '#9ab4ff') + S('M4 -10C-8 -10 -8 10 4 10C-2 6 -2 -6 4 -10Z', '#eef0ff', { w: 2, s: 1 }),
    redMote: aura(0, 0, 12, '#ffd0d0', '#ff3a4a') + S(E(0, 0, 5), '#ff3a4a', { w: 2, s: 1, lc: '#ffb0b0' }),
    spore: aura(0, 0, 30, '#e8ffd0', '#8ae04a') + S(fluff(0, 0, 17, 14, 8, .16), '#a8f070', { s: 3, sc: '#5aa83a', in: F(E(6, 4, 3), '#4a8a2e', .6) + F(E(-7, 5, 2), '#4a8a2e', .6) }) + L(E(-5, -4, 3.5), 2, '#f0ffe0') + L(E(7, -6, 2), 1.6, '#f0ffe0'),
    thorn: S('M-10 -3.5L13 0L-10 3.5Z', '#e8d8a8', { w: 2.5, s: 1.5 }),
    chip: S('M-7 -3L4 -7L8 2L-2 7Z', '#c8925a', { w: 2.5, s: 2 }),
    whip: whipFx(),
    rootGrab: rootFx(),
    flower: flowerFx(),
    bark: barkFx(1),
    barkRing: barkRing(),
    moon: moonFx('#eef0f8', '#b8c2dc', '#9ab4ff', '#c8cce0'),
    bloodMoon: moonFx('#ff4a5e', '#8a1030', '#ff3a4a', '#c82040') + S(dropD(0, 46, 1.2), '#ff4a5e', { w: 3, s: 2 }),
    sun: aura(0, 0, 80, '#fffbe0', '#ffd24a') + S(E(0, 0, 38), '#fff3a0', { s: 5, sc: '#ffc94a', lc: '#fff' }),
    corona: coronaFx(),
    disk: S(E(0, 0, 37), '#16121e', { w: 4, s: 3, lc: '#4a3e58', sc: '#0c0812' }),
    crescent: aura(-6, 0, 70, '#fff', '#9ab4ff') + S('M-10 -60C40 -50 40 50 -10 60C14 30 14 -30 -10 -60Z', '#eef0ff', { w: 4, s: 5, sc: '#9ab4ff', lc: '#fff' }) + L('M-4 -50C30 -36 30 36 -4 50', 2.5, '#fff'),
    moonBeam: beamFx('#9ab4ff', '#eef0ff'),
    eclBeam: beamFx('#ff1a3a', '#ff6a7a'),
    rupture: splashFx(),
    bslash: bslashFx()
  };

  const BASE = { c: '#8aef5a', b: '#ffb05a', claw: 'k_claw', head: 'k_bearHead', run: 'k_bearRun', paw: 'k_paw', mote: 'k_tuft', col: 'k_colBear', roar: 'k_roar', drop: '#ff4a5a', ph: 'shift_3', pc: 'shift_6', pm: 'shift_7', pw: 'shift_1' };
  const MOON = { c: '#9ab4ff', b: '#dfe6ff', claw: 'k_moonClaw', head: 'k_moonHead', run: 'k_moonRun', paw: 'k_pawMoon', mote: 'k_moonMote', col: 'k_colMoon', roar: 'k_roarMoon', drop: '#ff4a5e', ph: 'feralleap_4', pc: 'feralleap_7', pm: 'feralleap_8', pw: 'feralleap_1' };
  const BLOOD = { ...MOON, c: '#ff4a5e', b: '#ff4a5e', head: 'k_bloodHead', col: 'k_colEcl', roar: 'k_roarRed', mote: 'k_redMote', ph: 'bloodmoon_0', pc: 'bloodmoon_3', pm: 'bloodmoon_4', pw: 0 };
  const ECL = { c: '#ff3a4a', b: '#ff3a4a', claw: 'k_eclipseClaw', head: 'k_eclHead', run: 'k_eclRun', paw: 'k_pawEcl', mote: 'k_redMote', col: 'k_colEcl', roar: 'k_roarRed', drop: '#e0283a', ph: 'lunarmaul_3', pw: 'lunarmaul_1', pc: 'bloodmoon_3', pm: 'bloodmoon_4' };
  const gs = () => { const g = typeof peek === 'function' ? peek().G : null; return g && g.s ? g : null; };
  const palOf = () => { const g = gs(); if (!g) return BASE; return g.s.asc === 'eclipsefang' && g.s.cls === 'druid' ? ECL : g.s.adv === 'moonfang' ? MOON : BASE; };
  const bearF = () => { const g = gs(); return !!(g && g.B && g.B.form === 'bear'); };
  const cnt = (A, k) => A.reduce() ? Math.ceil(k / 2) : k;
  const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : 1]; };
  const gone = m => m.dead || m.hp <= 0;
  const bleeding = m => (m.dots || []).some(d => d.kind === 'bleed');

  const SPRAYD = { k_leaf: 'claw_0', s_goo: 'claw_1', k_thorn: 'claw_2', k_petal: 'shift_17', s_rock: 'thornroot_11', s_drop: 'thornroot_16', k_chip: 'treant_11', k_moonMote: 'moonclaw_2' };
  const SWIPED = { k_claw: 'shift_10', k_eclipseClaw: 'eclipseclaw_4' }, MOTED = { k_redMote: 'feralleap_20' };
  const spray = (A, x, y, sp, k, o = {}) => {
    if (SPRAYD[sp] && A.art(SPRAYD[sp])) { A.addFx(o.d || .6, u => A.flip(SPRAYD[sp], x, y, u), o.delay || 0, 1); return; }
    const v = o.v || 140, g = o.g ?? 420, d = o.d || .6, s = o.s || .5, sp2 = o.spread ?? 1.2, dir = o.dir ?? -Math.PI / 2, face = o.face;
    const ps = Array.from({ length: cnt(A, k) }, () => { const a = dir + rnd(-sp2, sp2), vv = v * rnd(.5, 1.1); return { vx: Math.cos(a) * vv, vy: Math.sin(a) * vv, r: rnd(0, 6), w: rnd(-8, 8), k: rnd(.7, 1.15) }; });
    A.addFx(d, (u, t) => { for (const p of ps) { const vx = p.vx, vy = p.vy + g * t; A.spr(sp, x + p.vx * t, y + p.vy * t + g * t * t * .5, face ? Math.atan2(vy, vx) : p.r + p.w * t, s * p.k, 1 - u * u); } }, o.delay || 0, 1);
  };
  const swipe = (A, x, y, sp, s, rot = 0, flip = 0, d = .26, delay = 0) => SWIPED[sp] && A.art(SWIPED[sp]) ? A.addFx(d, u => A.flip(SWIPED[sp], x, y, u, s / (sp === 'k_claw' ? .6 : .36)), delay) : A.addFx(d, u => { const k = s * (.8 + ease(u) * .35); A.spr(sp, x - 14 + u * 16, y - 4 + u * 4, rot + (flip ? -.2 : .2) * u, k, u < .15 ? u / .15 : 1 - (u - .15) / .85, flip ? -k : undefined); }, delay);
  const pop = (A, x, y, sp, s0, s1, d = .4, rot = 0, delay = 0) => sp === 'k_spore' && A.art('claw_5') ? A.addFx(d, u => A.flip('claw_5', x, y, u, s1 / .62), delay) : A.addFx(d, u => A.spr(sp, x, y, rot * u, s0 + (s1 - s0) * ease(u), 1 - u * u), delay);
  const motes = (A, pts, sp, d = .6, s = .45, delay = 0) => { const tx = A.HX, ty = A.GY - 60; const pa = MOTED[sp] && A.art(MOTED[sp]) && MOTED[sp]; A.addFx(d, u => { const e = u * u; for (const [x, y] of pts) { const px = x + (tx - x) * e, py = y + (ty - y) * e - Math.sin(u * Math.PI) * 40; if (pa) A.flip(pa, px, py, u, s / .55, fade(u, .1, .85)); else A.spr(sp, px, py, u * 6, s, fade(u, .1, .85)); } }, delay, 1); };
  const heals = (A, k = 3, delay = 0) => { const xs = Array.from({ length: cnt(A, k) }, () => rnd(-24, 24)); const art = A.art('rake_2'); A.addFx(.8, u => { for (let i = 0; i < xs.length; i++) if (art) A.flip('rake_2', A.HX + xs[i], A.GY - 70 - i * 10 - u * 40, u, 1, fade(u, .1, .6)); else A.spr('s_plus', A.HX + xs[i], A.GY - 70 - i * 10 - u * 40, 0, .4, fade(u, .1, .6)); }, delay, 1); };
  const overlay = (A, col, a, d, delay = 0, k = [.15, .75]) => A.addFx(d, u => { const c = A.ctx(); c.save(); c.globalAlpha = a * fade(u, k[0], k[1]); c.fillStyle = col; c.fillRect(0, 0, A.W, A.H); c.restore(); }, delay);

  const morph = (A, form, pal) => {
    const x = A.HX, y = A.GY - 50, bf = form === 'bear', c = bf ? pal.b : '#8aef5a', k = cnt(A, 10), ms = bf ? pal.mote : 'k_leaf', a0 = rnd(0, 6);
    if (bf && pal.pm && A.art(pal.pm)) A.addFx(.5, u => A.flip(pal.pm, x, y, u), 0, 1);
    else if (!bf && A.art('shift_15')) A.addFx(.5, u => A.flip('shift_15', x, y - u * 20, u), 0, 1);
    else A.addFx(.5, (u, t) => { for (let i = 0; i < k; i++) { const a = a0 + i / k * Math.PI * 2 + t * 9, r = 70 * (1 - ease(u)) + 8; A.spr(i % 2 && !bf ? 'k_leaf2' : ms, x + Math.cos(a) * r, y + Math.sin(a) * r * .5 - u * 20, a, .55, fade(u, .1, .85)); } }, 0, 1);
    if (bf && pal.pc && A.art(pal.pc)) A.addFx(.55, u => A.flip(pal.pc, x, A.GY + 2 - A.sk(pal.pc).h / 2, u));
    else if (!bf && A.art('shift_14')) A.addFx(.55, u => A.flip('shift_14', x, A.GY + 2 - A.sk('shift_14').h / 2, u));
    else A.addFx(.55, u => A.spr(bf ? pal.col : 'k_colBloom', x, A.GY + 2, 0, .55 * Math.min(1, u * 5), fade(u, .05, .5), .6 * (1 - u * .5)));
    A.glow(x, y, c + 'cc', 80, .45); A.ring(x, y, c, 14, 96, .45, 7);
    A.burst(x, y, c, 10, 200, 4, .55);
    if (bf && pal.ph && A.art(pal.ph)) A.addFx(.6, u => A.flip(pal.ph, x + 14 + u * 20, y - 40 - u * 26, u));
    else if (bf) A.addFx(.6, u => A.spr(pal.head, x + 14 + u * 20, y - 40 - u * 26, -.1, .3 + ease(u) * .32, fade(u, .1, .55)));
    else if (A.art('shift_13')) A.addFx(.6, u => A.flip('shift_13', x, y - 46, u));
    else A.addFx(.6, u => A.spr('k_flower', x, y - 46, u * 2, .1 + ease(u) * .42, fade(u, .1, .55)));
    A.flash(bf ? '#fff0d8' : '#f0ffe0', .18);
  };
  const windCore = (A, d, pal) => {
    const into = bearF() ? 'bloom' : 'bear', c = into === 'bear' ? pal.b : '#8aef5a', ms = into === 'bear' ? pal.mote : 'k_leaf', x = A.HX, y = A.GY - 50, k = cnt(A, 6), dur = Math.max(.15, d.dur);
    if (into === 'bear' && pal.pw && A.art(pal.pw)) A.addFx(dur, u => A.flip(pal.pw, x, y, u, 1, 1, u * .999), 0, 1);
    else if (into !== 'bear' && A.art('shift_11')) A.addFx(dur, u => A.flip('shift_11', x, y, u, 1, 1, u * .999), 0, 1);
    else A.addFx(dur, (u, t) => { for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2 - t * 7, r = 60 * (1 - u) + 12; A.spr(ms, x + Math.cos(a) * r, y + Math.sin(a) * r * .6, a, .5, u); } }, 0, 1);
    A.glow(x, y, c + '99', 50, dur);
  };
  const windBasic = (A, d, pal) => {
    const [hx, hy] = A.HAND, bf = bearF(), dur = Math.max(.12, d.dur * .9), ms = bf ? pal.mote : 'k_leaf';
    if (!bf && A.art('claw_6')) { A.addFx(dur, u => A.flip('claw_6', hx, hy - 8, u, 1, 1, u * .999), 0, 1); return; }
    A.addFx(dur, (u, t) => { A.spr('s_spark', hx + 8, hy - 12, t * 6, .18 + u * .22, fade(u, .3, .85)); for (let i = 0; i < 3; i++) { const a = i * 2.1 + u * 3, r = 32 * (1 - u) + 4; A.spr(i === 2 && !bf ? 'k_leaf2' : ms, hx + Math.cos(a) * r, hy - 8 + Math.sin(a) * r, a, .4, u); } }, 0, 1);
  };
  let flipT = 0;
  const hitBear = (A, d, pal, o = {}) => {
    const [x, y, s] = spot(A, d.m), fl = o.flip ? (flipT ^= 1) : 0;
    swipe(A, x, y, pal.claw, (o.s || .6) * s, o.rot || 0, fl); A.glow(x, y, pal.b + 'aa', 36 * s, .2);
    spray(A, x - 4, y, 's_drop', o.drops ?? 4, { v: 150, s: .45, dir: -.6, spread: 1, face: 0 });
    A.ring(x, y, pal.b, 6, 30 * s, .25, 4);
  };
  const hitBloom = (A, d, o = {}) => {
    const [x, y, s] = spot(A, d.m);
    pop(A, x, y, 'k_spore', .25 * s, (o.s || .62) * s, .45); A.ring(x, y, '#8aef5a', 6, 32 * s, .25, 4); A.glow(x, y, '#b8ff8acc', 34 * s, .22);
    spray(A, x, y, 'k_thorn', o.thorns ?? 4, { v: 170, s: .5, dir: 0, spread: 1.8, g: 200, d: .4, face: 1 });
    spray(A, x, y - 6, 's_goo', o.goo ?? 2, { v: 90, s: .5, d: .55 });
    if (o.leaf !== 0) spray(A, x, y, 'k_leaf', 2, { v: 110, s: .5, g: 120, d: .6 });
  };

  const ICON = {
    claw: () => aura(32, 32, 30, '#ffe8c0', '#ffb05a') + S('M8 56C4 44 12 36 22 38C30 40 34 50 30 58Z', '#a0663a', { s: 4, in: F(E(18, 50, 6, 5), '#e8b884') }) + [[8, 38], [16, 32], [26, 34]].map(([x, y]) => P(`M${x - 3} ${y + 2}L${x + 2} ${y - 8}L${x + 4} ${y + 2}Z`, '#fff8ec', 2.5)).join('') +
      [[30, 8], [40, 14], [50, 20]].map(([x, y]) => S(`M${x} ${y}C${x + 12} ${y + 8} ${x + 14} ${y + 22} ${x + 6} ${y + 34}C${x + 8} ${y + 22} ${x + 4} ${y + 12} ${x} ${y}Z`, '#fff8ec', { w: 3, s: 2, sc: '#ff9a3a' })).join('') +
      S(dropD(56, 52, .8), '#ff4a5a', { w: 2.5, s: 2 }) + S(dropD(44, 56, .6), '#ff4a5a', { w: 2, s: 1.5 }) + S(dropD(20, 16, .7), '#8ae04a', { w: 2.5, s: 2 }),
    rake: () => aura(32, 32, 30, '#e8ffd0', '#8aef5a') + [[6, 10], [16, 8], [26, 8]].map(([x, y]) => S(`M${x} ${y}C${x + 12} ${y + 8} ${x + 14} ${y + 24} ${x + 6} ${y + 36}C${x + 8} ${y + 22} ${x + 4} ${y + 12} ${x} ${y}Z`, '#fff8ec', { w: 3, s: 2, sc: '#ff9a3a' })).join('') +
      Gp('translate(44 42) rotate(-30) scale(.9)', seedFx()) + S(dropD(14, 54, .7), '#ff4a5a', { w: 2.5, s: 2 }) + sparkle(54, 14, 5, '#fff'),
    briar: () => aura(32, 32, 30, '#e8ffd0', '#6fc24a') + Gp('translate(30 38) scale(.62)', L(whipD, 12, O) + L(whipD, 7.5, '#3f8a2e') + L(whipD, 2.5, '#9ae06a') + [[-40, 12, -1], [-30, -6, -1], [-16, -22, -1], [2, -32, -1], [20, -37, -1], [-36, 6, 1], [-22, -14, 1], [-6, -28, 1], [12, -34, 1]].map(([x, y, s]) => P(`M${x - 4} ${y}L${x + s * 6} ${y + s * 12}L${x + 4} ${y}Z`, '#f2e2b0', 3)).join('')) +
      S(fluff(56, 14, 8, 7, 5, .2), '#ff6a9a', { w: 3, s: 2, in: F(E(56, 14, 2.6), '#ffe27a') }) + S(fluff(14, 54, 9, 5, 7, .2), '#6a3f22', { w: 2.5, s: 2 }) + S(dropD(48, 48, .8), '#a8f070', { w: 2.5, s: 2 }),
    shift: () => aura(32, 32, 30, '#fff4d0', '#ffb05a') + L('M10 22C16 8 34 4 46 10', 6, O) + L('M10 22C16 8 34 4 46 10', 3, '#fff') + P('M44 4L52 12L42 16Z', '#fff', 2.5) + L('M54 42C48 56 30 60 18 54', 6, O) + L('M54 42C48 56 30 60 18 54', 3, '#fff') + P('M20 60L12 52L22 48Z', '#fff', 2.5) +
      S(E(18, 22, 5, 4.6), '#8a5a32', { w: 2.5, s: 1.5 }) + S(E(32, 22, 5, 4.6), '#a0663a', { w: 2.5, s: 1.5 }) + S('M12 36C10 26 18 22 24 24C30 22 38 26 36 36C34 44 14 44 12 36Z', '#a0663a', { s: 3, in: F(E(24, 38, 7, 4), '#e8b884') }) + eyeD(20, 31, 1.8, 2.2) + eyeD(28, 31, 1.8, 2.2) + F(E(24, 36, 2.4, 1.8), O) +
      Gp('translate(44 38) scale(.36)', [0, 72, 144, 216, 288].map(a => Gp(`rotate(${a})`, S('M0 -6C-14 -20 -12 -40 0 -46C12 -40 14 -20 0 -6Z', '#ff8ac8', { w: 6, s: 4 }))).join('') + S(E(0, 0, 11), '#ffe27a', { w: 6, s: 3 })) + leafD(44, 54, 7, 20),
    thornroot: () => aura(32, 34, 30, '#e8ffd0', '#6fc24a') + Gp('translate(32 52) scale(.68)', rootD.map(d => L(d, 15, O) + L(d, 10, '#8a5a32') + L(d, 3, '#c8925a', .8)).join('') + [[-27, -24, -1], [-30, -44, 1], [2, -30, 1], [-3, -52, -1], [30, -22, 1], [33, -40, -1]].map(([x, y, s]) => P(`M${x} ${y - 4}L${x + s * 13} ${y - 1}L${x} ${y + 4}Z`, '#f2e2b0', 3)).join('') + S(fluff(0, 6, 40, 9, 9, .16), '#6a3f22', { w: 4, s: 2 })) +
      leafD(18, 12, 6, -60) + leafD(40, 6, 6, -120) + S(dropD(52, 44, .7), '#a8f070', { w: 2.5, s: 2 }),
    treant: () => aura(32, 32, 30, '#e8ffd0', '#8aef5a') + S('M18 60C18 46 16 36 20 28C26 24 38 24 44 28C48 36 46 46 46 60Z', '#8a5a32', { s: 4, in: L('M26 34C24 44 26 52 26 58M38 34C40 44 38 52 38 58', 2, '#5a3a22') }) +
      S(fluff(32, 18, 22, 14, 9, .18), '#4caf4a', { s: 4 }) + S(fluff(22, 12, 10, 7, 7, .2), '#8ad65a', { w: 2.5, s: 2 }) + S(fluff(44, 12, 8, 6, 7, .2, 20), '#6fc24a', { w: 2.5, s: 2 }) +
      aura(26, 38, 6, '#fff', '#d8ff6a') + aura(38, 38, 6, '#fff', '#d8ff6a') + F(E(26, 38, 3, 2.6), '#d8ff6a') + F(E(38, 38, 3, 2.6), '#d8ff6a') + L('M22 33l7 2M42 33l-7 2', 2.6) + L('M28 46q4 3 8 0', 2.4) +
      L('M18 40C10 38 6 32 6 26M46 40C54 38 58 32 58 26', 7, O) + L('M18 40C10 38 6 32 6 26M46 40C54 38 58 32 58 26', 3.5, '#8a5a32') + leafD(4, 24, 5, -100) + leafD(56, 24, 5, -80) + S('M48 52C48 46 56 46 56 52Z', '#ff6a4a', { w: 2, s: 1 }),
    barkskin: () => aura(32, 32, 30, '#fff4d0', '#8aef5a') + S('M32 6C42 10 50 10 56 12C56 34 48 50 32 60C16 50 8 34 8 12C14 10 22 10 32 6Z', '#a0663a', { s: 5, lc: '#d8a46a', in: L('M20 16L18 44M32 12L32 52M44 16L46 44', 2.4, '#6a3f22') + L('M10 28H54M14 42H50', 2.4, '#6a3f22') }) +
      S(fluff(20, 12, 10, 5, 7, .2), '#6fc24a', { w: 2.5, s: 2 }) + leafD(36, 30, 9, -40) + S('M27 47h10v-4h-10Z', '#5fd068', { w: 0, s: 0 }) + S('M30 41h4v12h-4Z', '#5fd068', { w: 0, s: 0 }) + L('M27 47h10M32 42v10', 6, O) + L('M27 47h10M32 42v10', 3, '#7dff7a'),
    stampede: () => aura(32, 32, 30, '#e8ffd0', '#8aef5a') + Gp('translate(28 38) scale(.38)', runFx('#9af07a', '#fff27a', '#8aef5a', L('M-30 -10C-24 -2 -26 8 -20 12M-10 -14C-4 -4 -6 6 0 10', 3, '#4a9a3a'))) +
      S(fluff(12, 54, 10, 6, 7, .2), '#f2dcb0', { w: 2.5, s: 2 }) + S(fluff(24, 58, 7, 4, 6, .2), '#f2dcb0', { w: 2, s: 1.5 }) + S(dropD(54, 52, .7), '#ff4a5a', { w: 2.5, s: 2 }) + S(dropD(46, 58, .5), '#a8f070', { w: 2, s: 1.5 }),
    moonclaw: () => aura(32, 32, 30, '#ffffff', '#9ab4ff') + S('M26 6C8 8 2 26 8 40C14 54 34 58 46 50C30 50 18 40 18 26C18 16 20 10 26 6Z', '#eef0f8', { s: 4, sc: '#9ab4ff' }) +
      [[30, 10], [40, 16], [50, 22]].map(([x, y]) => S(`M${x} ${y}C${x + 12} ${y + 8} ${x + 14} ${y + 22} ${x + 6} ${y + 34}C${x + 8} ${y + 22} ${x + 4} ${y + 12} ${x} ${y}Z`, '#f4f6ff', { w: 3, s: 2, sc: '#7a8ad8' })).join('') + S(dropD(16, 52, .8), '#ff4a5e', { w: 2.5, s: 2 }) + S(dropD(26, 58, .55), '#ff4a5e', { w: 2, s: 1.5 }) + sparkle(54, 10, 5, '#fff'),
    feralleap: () => aura(32, 32, 30, '#ffffff', '#9ab4ff') + S(E(46, 16, 12), '#eef0f8', { s: 3, sc: '#b8c2dc', in: F(E(42, 12, 3), '#c8cce0') + F(E(50, 20, 2), '#c8cce0') }) + L('M4 58C14 30 30 22 42 26', 5, '#c8d4ff', .8) +
      Gp('translate(32 36) rotate(-24) scale(.34)', runFx('#e6eaf8', '#9ab4ff', '#9ab4ff', L('M-30 -20l12 16M-14 -26l12 16M2 -28l10 14', 4, '#3e3c86'))) + S(dropD(54, 50, .8), '#ff4a5e', { w: 2.5, s: 2 }) + S(dropD(46, 58, .55), '#ff4a5e', { w: 2, s: 1.5 }),
    bloodmoon: () => aura(32, 30, 32, '#ffd0d0', '#ff3a4a') + S(E(32, 28, 22), '#ff4a5e', { s: 5, sc: '#8a1030', lc: '#ffb0b8', in: F(E(24, 22, 5), '#c82040') + F(E(40, 34, 4), '#c82040') + F(E(38, 18, 2.6), '#c82040') }) + S(dropD(32, 54, .9), '#ff4a5e', { w: 2.5, s: 2 }) +
      Gp('translate(14 58) scale(.42)', S('M-20 0C-22 -20 -10 -34 6 -34C22 -34 30 -24 32 -12L50 -16C56 -10 52 -2 44 0Z', '#2e2638', { w: 6, s: 3 }) + S('M18 -28L26 -42L30 -26Z', '#2e2638', { w: 6, s: 2 }) + F('M30 -22L40 -20L31 -18Z', '#ff4a5e')),
    eclipseclaw: () => aura(32, 32, 30, '#ffb0b0', '#ff3a4a') + L(E(30, 30, 20), 8, O) + L(E(30, 30, 20), 4, '#f4f0ff') + F(E(30, 30, 18), '#16121e') +
      [[22, 8], [32, 14], [42, 20]].map(([x, y]) => S(`M${x} ${y}C${x + 12} ${y + 8} ${x + 14} ${y + 22} ${x + 6} ${y + 34}C${x + 8} ${y + 22} ${x + 4} ${y + 12} ${x} ${y}Z`, '#ff3a4a', { w: 3, s: 2, lc: '#ffb0b0', sc: '#8a1030' })).join('') + S(dropD(54, 50, .8), '#e0283a', { w: 2.5, s: 2 }) + S(dropD(12, 54, .6), '#a8f070', { w: 2, s: 1.5 }),
    lunarmaul: () => aura(32, 30, 32, '#ffb0b0', '#ff3a4a') + S('M20 6C6 10 2 26 8 38C14 50 30 54 40 48C28 46 20 36 20 24C20 16 22 10 20 6Z', '#e8ecf8', { s: 4, sc: '#b8c2dc' }) +
      Gp('translate(38 32) scale(.62)', [[-21, -10], [-8, -21], [8, -21], [21, -10]].map(([x, y]) => P(`M${x - 3} ${y - 6}L${x} ${y - 17}L${x + 3} ${y - 6}Z`, '#fff8ec', 3.5) + S(E(x, y, 7, 8), '#2e2638', { w: 4, s: 2 })).join('') + S('M-18 14C-22 0 -10 -6 0 -6C10 -6 22 0 18 14C16 22 8 24 0 20C-8 24 -16 22 -18 14Z', '#2e2638', { w: 5, s: 4 }) + L('M-10 6C-6 10 6 10 10 6', 3, '#ff3a4a')) +
      S(star(36, 54, 10, 4, 8, 0), '#ff4a5a', { w: 2.5, s: 2 }),
    eclipse: () => Gp('translate(32 32) scale(.42)', coronaFx()) + S(E(32, 32, 15), '#16121e', { w: 3, s: 2, lc: '#4a3e58', sc: '#0c0812' }) + L('M24 28C26 24 30 22 34 22', 2, '#ff3a4a') + sparkle(52, 10, 5, '#fff') + S(dropD(32, 58, .6), '#ff4a5a', { w: 2, s: 1.5 })
  };

  const HIT = {
    claw: (A, d) => bearF() ? hitBear(A, d, palOf()) : hitBloom(A, d),
    rake: (A, d) => bearF() ? hitBear(A, d, palOf(), { flip: 1, s: .5, drops: 2 }) : (hitBloom(A, d, { s: .48, thorns: 3, goo: 1, leaf: 0 }), heals(A, 1)),
    briar: (A, d) => {
      const [x, y, s] = spot(A, d.m), bf = bearF();
      if (A.art('briar_2')) A.addFx(.32, u => A.flip('briar_2', x - 17, y - 5, u, s));
      else A.addFx(.32, u => A.spr('k_whip', x - 18, y - 4, -.7 + ease(u) * 1.1, .5 * s, fade(u, .15, .6)));
      spray(A, x, y, 'k_thorn', 5, { v: 180, s: .5, dir: 0, spread: 1.9, g: 200, d: .4, face: 1 });
      if (bf) { spray(A, x, A.GY - 4, 's_rock', 3, { v: 120, s: .5, d: .5 }); A.ring(x, y, '#8a5a32', 6, 30 * s, .25, 4); }
      else { pop(A, x - 8, y - 6, 'k_spore', .15 * s, .42 * s, .45); pop(A, x + 10, y + 6, 'k_spore', .15 * s, .36 * s, .45, 0, .06); }
    },
    moonclaw: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      if (bearF()) { hitBear(A, d, MOON, { s: .62, drops: 5 }); spray(A, x, y, 'k_moonMote', 3, { v: 120, s: .5, g: 60, d: .5 }); A.glow(x, y, '#9ab4ffcc', 40, .25); }
      else { hitBloom(A, d, { thorns: 3, leaf: 0 }); spray(A, x, y, 'k_moonMote', 4, { v: 130, s: .5, g: 60, d: .5 }); }
    },
    eclipseclaw: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      if (bearF()) { hitBear(A, d, ECL, { s: .62, drops: 6 }); A.glow(x, y, '#ff3a4acc', 44, .25); }
      else { swipe(A, x, y, 'k_eclipseClaw', .36 * s); pop(A, x + 6, y + 4, 'k_spore', .15 * s, .38 * s, .45); spray(A, x, y, 's_drop', 3, { v: 140, s: .45, dir: -.6, spread: 1 }); }
    },
    treant: (A, d) => {
      const [x, y, s] = spot(A, d.m);
      const art = A.art('treant_12');
      if (art) A.addFx(.45, u => A.flip('treant_12', x, A.GY - 14, u, s)); else pop(A, x, A.GY - 6, 'k_rootGrab', .12 * s, .3 * s, .45);
      spray(A, x, y + 6, 'k_chip', 5, { v: 170, s: .5, d: .55 }); spray(A, x, A.GY - 2, 'k_leaf', 2, { v: 120, s: .5, g: 120, d: .7 });
      if (art) A.addFx(.4, u => A.flip('treant_9', x + 10, A.GY - 6, u, s), 0, 1);
      else A.addFx(.4, u => A.spr('dust', x + 10, A.GY - 6, 0, .4 + u * .4, 1 - u), 0, 1);
      A.ring(x, y + 10, '#c8925a', 8, 40 * s, .3, 5); A.decal(x, '#6a3f22', .8, 26 * s); A.shake(.1);
    },
    bloodmoon: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('bloodmoon_9')) A.addFx(.26, u => A.flip('bloodmoon_9', x, y, u, s)); else swipe(A, x, y, 'k_bslash', .4 * s, .3); spray(A, x, y, 's_drop', 2, { v: 120, s: .4, dir: -.6, spread: 1 }); }
  };

  const WIND = {
    claw: (A, d) => windBasic(A, d, palOf()), rake: (A, d) => windBasic(A, d, palOf()), briar: (A, d) => windBasic(A, d, palOf()),
    moonclaw: (A, d) => windBasic(A, d, MOON), eclipseclaw: (A, d) => windBasic(A, d, ECL),
    shift: (A, d) => windCore(A, d, palOf()), thornroot: (A, d) => windCore(A, d, palOf()), feralleap: (A, d) => windCore(A, d, MOON), lunarmaul: (A, d) => windCore(A, d, ECL)
  };

  const CORE = {
    shift: (A, d) => {
      const pal = palOf(), bf = d.form === 'bear', T = d.targets || [];
      morph(A, d.form, pal);
      if (bf && pal === BASE && A.art('shift_2')) {
        A.addFx(.3, u => A.flip('shift_2', A.HX + 40 + ease(u) * 110, A.GY - 64, u));
        for (let i = 0; i < 3; i++) A.addFx(.42, u => A.flip('shift_8', A.HX + 60 + u * 280, A.GY - 50, u), .04 + i * .06);
      } else if (bf) {
        A.addFx(.3, u => A.spr(pal.head, A.HX + 40 + ease(u) * 110, A.GY - 64, 0, .26 + u * .22, fade(u, .2, .7)));
        for (let i = 0; i < 3; i++) A.addFx(.42, u => A.spr(pal.roar, A.HX + 60 + u * 280, A.GY - 50, 0, .5 + u * .9, 1 - u), .04 + i * .06);
      } else if (A.art('shift_12')) A.addFx(.57, u => A.flip('shift_12', A.HX + 60 + u * 220, A.GY - 60, u));
      else {
        const ps = Array.from({ length: cnt(A, 12) }, () => ({ y: rnd(-70, 10), o: rnd(0, .3), w: rnd(-6, 6) }));
        A.addFx(.6, (u, t) => { for (const p of ps) { const v = Math.max(0, u * 1.4 - p.o); if (v > 0 && v < 1) A.spr(p.w > 0 ? 'k_petal' : 'k_leaf', A.HX + 20 + v * 320, A.GY - 50 + p.y + Math.sin(v * 9 + p.w) * 8, t * p.w, .55, fade(v, .1, .8)); } }, 0, 1);
      }
      A.later(.2, () => {
        for (const m of T) {
          if (gone(m)) continue;
          const [x, y, s] = spot(A, m);
          if (bf) { swipe(A, x, y, pal.claw, .55 * s); A.ring(x, y, pal.b, 8, 40 * s, .3, 5); }
          else { pop(A, x, y, 'k_spore', .2 * s, .55 * s, .5); spray(A, x, y, 'k_petal', 3, { v: 140, s: .55, g: 100, d: .6 }); A.ring(x, y, '#8aef5a', 8, 40 * s, .3, 5); }
        }
        if (bf && A.art('shift_9')) A.addFx(.5, u => A.flip('shift_9', A.HX, A.GY - 50, u));
        else if (bf) A.addFx(.5, u => A.spr('k_barkRing', A.HX, A.GY - 50, 0, .32 + ease(u) * .24, 1 - u * u));
        else heals(A, 3);
        A.hitStop(.05); A.shake(bf ? .32 : .25);
      });
    },
    thornroot: (A, d) => {
      const pal = palOf(), bf = d.form === 'bear', T = d.targets || [];
      morph(A, d.form, pal);
      for (const m of T) {
        const [x, y, s] = spot(A, m);
        if (A.art('thornroot_8')) {
          A.addFx(.2, u => A.flip('thornroot_2', x, A.GY - 1, u, s, 1, u * .99), 0, 1);
          A.addFx(1.4, (u, t) => A.flip('thornroot_8', x, A.GY + 6 - 38 * s, u, s, fade(u, .02, .8), Math.min(.99, t / .35)), .18);
        } else {
          A.addFx(.2, u => A.spr('s_crack', x, A.GY - 1, 0, .18 * s * u, u, .25 * s * u), 0, 1);
          A.addFx(1.4, (u, t) => A.spr('k_rootGrab', x, A.GY + 4, 0, .62 * s * Math.min(1, t * 8), fade(u, .02, .8), .55 * s), .18);
        }
        spray(A, x, A.GY - 6, 's_rock', 3, { v: 150, s: .5, d: .55, delay: .2 });
        if (!bf) A.later(.2, () => { if (gone(m)) return; pop(A, x, y, 'k_spore', .2 * s, .5 * s, .5); spray(A, x, y, 's_goo', 2, { v: 90, s: .5, d: .55 }); });
      }
      if (bf) {
        A.later(.2, () => {
          const m = d.m && !gone(d.m) ? d.m : T.find(x => !gone(x)); if (!m) return;
          const [x, y, s] = spot(A, m);
          swipe(A, x, y, pal.claw, .78 * s, 0, 0, .32); spray(A, x, y, 's_drop', 6, { v: 180, s: .5, dir: -.6, spread: 1.1 });
          A.ring(x, y, pal.b, 10, 60 * s, .35, 6); A.glow(x, y, pal.b + 'cc', 60, .3); A.hitStop(.06); A.shake(.32);
        });
      } else A.later(.2, () => { A.hitStop(.04); A.shake(.22); });
    },
    feralleap: (A, d) => {
      morph(A, d.form, MOON);
      if (d.form === 'bear') return;
      const T = d.targets || [];
      if (A.art('feralleap_16')) {
        A.addFx(.26, u => A.flip('feralleap_16', A.HX + 30 + u * 330, A.GY - 50, u, 1, fade(u, .1, .85)));
        A.addFx(.9, u => A.flip('feralleap_3', A.W * .6, 70, u, 1, fade(u, .2, .6)), 0, 1);
      } else {
        A.addFx(.26, u => A.spr('k_crescent', A.HX + 30 + u * 330, A.GY - 50, 0, .6, fade(u, .1, .85)));
        A.addFx(.9, u => A.spr('k_moon', A.W * .6, 70, 0, .42, fade(u, .2, .6)), 0, 1);
      }
      A.later(.2, () => {
        const bl = [];
        for (const m of T) { if (gone(m)) continue; const [x, y, s] = spot(A, m); A.ring(x, y, '#c8d4ff', 8, 44 * s, .3, 5); spray(A, x, y, 'k_moonMote', 3, { v: 130, s: .5, g: 60, d: .5 }); if (bleeding(m)) bl.push([x, y]); }
        if (bl.length) { motes(A, bl, 'k_redMote', .6, .55, .05); A.later(.6, () => { A.glow(A.HX, A.GY - 50, '#ff8a9acc', 60, .35); heals(A, 2); }); }
        A.hitStop(.045); A.shake(.26);
      });
    },
    lunarmaul: (A, d) => {
      morph(A, d.form, ECL);
      const T = d.targets || [];
      if (d.form === 'bear') {
        const m = d.m; if (!m) return;
        const [x, y, s] = spot(A, m);
        const art = A.art('lunarmaul_2');
        if (art) A.addFx(.25, u => A.flip('lunarmaul_2', x - 10, y - 40 + u * 30, u, s, 1), 0, 1);
        else A.addFx(.25, u => A.spr('k_eclipseClaw', x - 10, y - 40 + u * 30, -.5 + u * .5, (.3 + u * .3) * s, u), 0, 1);
        A.later(.25, () => {
          swipe(A, x, y, 'k_eclipseClaw', .82 * s, 0, 0, .32);
          if (art) A.addFx(.45, u => A.flip('lunarmaul_9', x, y, u, s)); else pop(A, x, y, 'k_rupture', .2 * s, .75 * s, .45, .6);
          spray(A, x, y, 's_drop', 9, { v: 220, s: .55, spread: 2.2 }); A.ring(x, y, '#ff3a4a', 10, 70 * s, .4, 7); A.glow(x, y, '#ff3a4acc', 70, .35);
          A.flash('#ff3a4a', .2); A.hitStop(.07); A.shake(.36);
        });
      } else {
        A.later(.25, () => {
          for (const m of T) {
            if (gone(m)) continue;
            const [x, y, s] = spot(A, m);
            if (A.art('lunarmaul_15')) {
              A.addFx(.5, u => A.flip('lunarmaul_15', x, A.GY - A.sk('lunarmaul_15').h * s / 2, u, s, fade(u, .1, .5)));
              A.addFx(1, u => { if (gone(m)) return; const [mx, my] = A.mpos(m); A.flip('lunarmaul_16', mx, my - (m.chapter ? 30 : 0), u, s, fade(u, .1, .7)); }, .05, 1);
              continue;
            }
            A.addFx(.5, u => A.spr('k_eclBeam', x, A.GY, 0, .5, fade(u, .1, .5), .45 * s * (1 - u * .5)));
            A.addFx(1, (u, t) => { if (gone(m)) return; const [mx, my] = A.mpos(m); A.spr('a_markReticle', mx, my - (m.chapter ? 30 : 0), t * 2, .42 * s * (1.5 - ease(Math.min(1, u * 4)) * .5), fade(u, .1, .7)); }, .05, 1);
          }
          A.hitStop(.04); A.shake(.26);
        });
      }
    }
  };

  const CAST = {
    treant: (A, d) => {
      const x = A.HX + 52;
      A.decal(x, '#6a3f22', 1.4, 34);
      if (A.art('treant_5')) {
        A.addFx(.7, u => A.flip('treant_5', x, A.GY - 20, u));
        A.addFx(.6, u => A.flip('treant_4', x, A.GY - 37, u));
      } else {
        A.addFx(.7, (u, t) => A.spr('k_rootGrab', x, A.GY + 4, 0, .42 * Math.min(1, t * 6), fade(u, .05, .6), .5));
        A.addFx(.6, u => A.spr('k_colBloom', x, A.GY + 2, 0, .4 * Math.min(1, u * 5), fade(u, .05, .5), .5));
      }
      spray(A, x, A.GY - 10, 'k_leaf', 6, { v: 200, s: .55, g: 160, d: .9 }); spray(A, x, A.GY - 4, 's_rock', 4, { v: 160, s: .5, d: .55 });
      A.ring(x, A.GY - 10, '#8aef5a', 8, 54, .4, 5); A.shake(.18);
    },
    barkskin: (A, d) => {
      const bf = bearF(), sc = bf ? 1.15 : 1, k = cnt(A, 8), x = A.HX, y = A.GY - 50;
      const art = A.art('barkskin_0');
      if (art) A.addFx(.32, u => A.flip('barkskin_0', x, y, u, sc, Math.min(1, u * 5)));
      else A.addFx(.32, u => { for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2 + u * 1.6, r = 100 * (1 - ease(u)) + 12; A.spr('k_bark', x + Math.cos(a) * r * .8, y + Math.sin(a) * r, a + u * 3, .6 * sc, Math.min(1, u * 5)); } });
      A.later(.32, () => {
        if (art) A.addFx(.55, u => A.flip('barkskin_6', x, y, u, sc));
        else A.addFx(.55, u => A.spr('k_barkRing', x, y, 0, (.4 + ease(u) * .2) * sc, 1 - u * u));
        A.ring(x, y, '#c8925a', 20, 90 * sc, .4, 7); A.glow(x, y, '#9be07acc', 70, .4);
        spray(A, x, y, 'k_chip', 6, { v: 190, s: .55, d: .6 }); spray(A, x, y, 'k_leaf', 4, { v: 150, s: .55, g: 120, d: .8 });
        heals(A, 3); A.shake(.18); A.hitStop(.03);
      });
    },
    stampede: (A, d) => {
      const pal = palOf(), bf = bearF(), x = A.HX;
      const art = A.art('stampede_2');
      for (let i = 0; i < 3; i++) A.addFx(.4, u => art && (!bf || pal === BASE) ? A.flip('stampede_2', x + 40 + u * 120, A.GY - 50, u) : A.spr(bf ? pal.roar : 'k_roar', x + 40 + u * 120, A.GY - 50, 0, .5 + u * .8, 1 - u), i * .1);
      if (bf) A.addFx(.5, u => A.spr(pal.head, x + 10, A.GY - 110 - u * 20, 0, .3 + ease(u) * .4, fade(u, .2, .6)));
      else if (art) A.addFx(.55, u => A.flip('stampede_1', x + 190, A.GY - 150, u));
      else A.addFx(.55, (u, t) => A.spr('k_flower', x + 190, A.GY - 150, t * .8, .15 + ease(u) * .4, fade(u, .2, .7)));
      if (art) A.addFx(.4, u => A.flip('stampede_0', x, A.GY - 6, u), 0, 1);
      else A.addFx(.4, u => { for (let i = 0; i < 3; i++) A.spr('dust', x - 20 + i * 20, A.GY - 6, 0, .4 + u * .3, 1 - u); }, 0, 1);
      A.shake(.25);
    },
    bloodmoon: (A, d) => {
      const x = A.HX, mx = A.W * .66;
      if (A.art('bloodmoon_5')) A.addFx(8, (u, t) => { const r = ease(Math.min(1, t / .6)); A.flip('bloodmoon_5', mx, A.GY - 40 - r * (A.GY - 120), u, 1, t < 1.4 ? Math.min(1, t * 3) : .4 * fade(u, 0, .9), t / .8, Math.sin(t) * .05); });
      else A.addFx(8, (u, t) => { const r = ease(Math.min(1, t / .6)); A.spr('k_bloodMoon', mx, A.GY - 40 - r * (A.GY - 120), Math.sin(t) * .05, .5, t < 1.4 ? Math.min(1, t * 3) : .4 * fade(u, 0, .9)); });
      overlay(A, '#ff1a3a', .12, 8, 0, [.05, .9]);
      morph(A, 'bear', BLOOD);
      A.later(.35, () => {
        A.flash('#ff3a4a', .35); A.hitStop(.08); A.shake(.5); A.punch(.1, x);
        A.ring(x, A.GY - 50, '#ff3a4a', 20, 140, .5, 8);
        for (let i = 0; i < 3; i++) A.addFx(.45, u => A.art('bloodmoon_7') ? A.flip('bloodmoon_7', x + 40 + u * 300, A.GY - 50, u, 1, 1 - u) : A.spr('k_roarRed', x + 40 + u * 300, A.GY - 50, 0, .5 + u * 1, 1 - u), i * .08);
        spray(A, x, A.GY - 60, 's_drop', 10, { v: 220, s: .5, spread: 2 });
      });
    },
    eclipse: (A, d) => {
      const cx = A.W * .62, cy = 84;
      overlay(A, '#0c0812', .35, 1.5, 0, [.33, .7]);
      if (A.art('eclipse_0')) A.addFx(1.5, (u, t) => A.flip('eclipse_0', cx, cy, u, 1, fade(u, .05, .75), Math.min(.999, t / .75)));
      else A.addFx(1.5, (u, t) => {
        const p = ease(Math.min(1, t / .5)), f = fade(u, .05, .75);
        A.spr('k_sun', cx, cy, 0, .5, (1 - p * .85) * f);
        if (p > .6) A.spr('k_corona', cx, cy, t * .4, .45 + (t > .5 ? Math.max(0, .2 - (t - .5) * .4) : 0), (p - .6) / .4 * f);
        A.spr('k_disk', cx + (1 - p) * 70, cy, 0, .5, f);
      });
    }
  };

  const ADV = {
    primal: (A, d) => {
      const m = d.m; if (!m) return;
      const [x, y, s] = spot(A, m), pal = palOf();
      if (bearF()) {
        A.addFx(.4, u => A.spr(pal.paw, x, y, -.2, (.9 - .35 * ease(Math.min(1, u * 4))) * s, u < .6 ? 1 : (1 - u) / .4));
        A.ring(x, y, pal.b, 10, 64 * s, .35, 6); A.glow(x, y, pal.b + 'cc', 60, .3); A.burst(x, y, pal.b, 8, 180, 4);
      } else {
        pop(A, x, y, 'k_flower', .12 * s, .5 * s, .45, 1.2); spray(A, x, y, 'k_petal', 6, { v: 170, s: .55, g: 120, d: .7, spread: 2.4 });
        A.ring(x, y, '#8aef5a', 10, 60 * s, .35, 6); A.glow(x, y, '#b8ff8acc', 56, .3);
      }
      A.hitStop(.04); A.shake(.12);
    },
    feralleap: (A, d) => {
      const m = d.m; if (!m) return;
      const [x, y, s] = spot(A, m), x0 = A.HX + 20, y0 = A.GY - 40;
      const art = A.art('feralleap_2');
      if (art) A.addFx(.9, u => A.flip('feralleap_15', x - 30, 64, u, 1, fade(u, .15, .6)), 0, 1);
      else A.addFx(.9, u => A.spr('k_moon', x - 30, 64, 0, .4, fade(u, .15, .6)), 0, 1);
      if (art) A.addFx(.35, u => {
        for (let g = 2; g >= 0; g--) { const v = Math.max(0, u - g * .07), px = x0 + (x - 34 - x0) * v, py = y0 + (y - y0) * v - Math.sin(v * Math.PI) * 110; A.flip('feralleap_2', px, py, u, g ? .9 : 1, g ? .3 / g : 1, v, -.55 + v * 1.1); }
      });
      else A.addFx(.35, u => {
        for (let g = 2; g >= 0; g--) { const v = Math.max(0, u - g * .07), px = x0 + (x - 34 - x0) * v, py = y0 + (y - y0) * v - Math.sin(v * Math.PI) * 110; A.spr('k_moonRun', px, py, -.55 + v * 1.1, .5 * (g ? .9 : 1), g ? .3 / g : 1); }
      });
      A.later(.35, () => {
        if (art) A.addFx(.32, u => A.flip('feralleap_13', x, y, u, s));
        else { swipe(A, x, y, 'k_moonClaw', .72 * s, 0, 0, .32); swipe(A, x + 6, y, 'k_moonClaw', .62 * s, .3, 1, .32); }
        spray(A, x, y, 's_drop', 8, { v: 200, s: .5, dir: -.6, spread: 1.6 }); spray(A, x, y, 'k_moonMote', 4, { v: 150, s: .5, g: 60, d: .5 });
        A.ring(x, y, '#c8d4ff', 10, 70 * s, .4, 7); A.glow(x, y, '#c8d4ffcc', 70, .35); A.decal(x, '#3e3c86', 1, 40 * s);
        if (art) A.addFx(.4, u => A.flip('feralleap_9', x - 16, A.GY - 2 - A.sk('feralleap_9').h / 2, u), 0, 1);
        else A.addFx(.4, u => A.spr('dust', x - 16, A.GY - 6, 0, .5 + u * .5, 1 - u), 0, 1);
        A.hitStop(.07); A.shake(.36);
      });
    },
    stampede: (A, d) => {
      const pal = palOf(), bf = d.form === 'bear', T = (d.targets || []).slice().sort((a, b) => a.x - b.x), HX = A.HX;
      let first = 1;
      const hit = () => { if (!first) return; first = 0; A.hitStop(.1); A.shake(.65); A.punch(.1, HX + 160); A.flash(bf ? '#fff0d8' : '#e8ffd0', .3); };
      if (bf) {
        for (let i = 2; i >= 0; i--) A.addFx(1.1, (u, t) => { const x = HX - 70 - i * 46 + 600 * t, b = Math.abs(Math.sin(t * 16 + i * 1.3)) * 9; A.spr(pal.run, x, A.GY - 36 - i * 8 - b, Math.sin(t * 16 + i) * .06, .5 - i * .06, fade(u, .06, .8)); });
        A.addFx(1.1, (u, t) => { for (let j = 0; j < 4; j++) A.spr('dust', HX - 110 + 600 * t - j * 40, A.GY - 6, 0, .35 + j * .08, (1 - j * .22) * fade(u, .06, .8)); }, 0, 1);
      } else {
        if (A.art('stampede_6')) A.addFx(1.08, u => A.flip('stampede_6', HX + 190, A.GY - 150, u));
        else A.addFx(1.1, (u, t) => A.spr('k_flower', HX + 190, A.GY - 150, t * .6, .55, fade(u, 0, .5)));
        A.glow(HX, A.GY - 50, '#9be07acc', 80, .6); heals(A, 4); A.ring(HX, A.GY - 50, '#8aef5a', 14, 90, .5, 7);
      }
      for (const m of T) {
        const dl = Math.max(0, m.x - HX) / 600, [x, y, s] = spot(A, m);
        A.later(dl, () => {
          if (gone(m)) return; hit();
          if (bf) { swipe(A, x, y, pal.claw, .62 * s); spray(A, x, y, 's_drop', 5, { v: 200, s: .5, dir: -.6, spread: 1.4 }); A.addFx(.4, u => A.spr('dust', x, A.GY - 8, 0, .5 + u * .5, 1 - u), 0, 1); }
          else { if (A.art('stampede_10')) A.addFx(.8, u => A.flip('stampede_10', x, y - 4, u, s)); else A.addFx(.8, u => A.spr('k_flower', x, y - 4, u * 1.5, (.15 + ease(Math.min(1, u * 3)) * .35) * s, fade(u, .05, .55))); pop(A, x, y, 'k_spore', .2 * s, .65 * s, .55); spray(A, x, y, 'k_petal', 4, { v: 170, s: .55, g: 120, d: .7, spread: 2.2 }); }
          A.decal(x, bf ? '#6a3f22' : '#4a8a2e', 1.2, 36 * s);
        });
      }
    },
    eclipse: (A, d) => {
      const cx = A.W * .62, cy = 84, T = d.targets || [];
      const art = A.art('eclipse_7');
      if (art) A.addFx(.58, u => A.flip('eclipse_7', cx, cy, u));
      else A.addFx(.6, u => A.spr('k_corona', cx, cy, u, .5 + ease(u) * .35, 1 - u));
      A.flash('#ff3a4a', .35); A.hitStop(.12); A.shake(.7); A.punch(.12, A.HX + 200);
      const pts = [];
      for (const m of T) {
        if (gone(m)) continue;
        const [x, y, s] = spot(A, m); pts.push([x, y]);
        if (art) { A.addFx(.55, u => A.flip('eclipse_6', x, A.GY - A.sk('eclipse_6').h * s / 2, u, s, fade(u, .08, .4))); A.addFx(.34, u => A.flip('eclipse_5', x, y, u, s)); }
        else A.addFx(.55, u => A.spr('k_eclBeam', x, A.GY, 0, .55, fade(u, .08, .4), .8 * s * (1 - u * .4)));
        if (!art) A.addFx(.34, u => { const k = .7 * s * (.8 + ease(u) * .35), a = u < .15 ? u / .15 : 1 - (u - .15) / .85; A.spr('k_eclipseClaw', x - 8 + u * 12, y, .1, k, a); A.spr('k_eclipseClaw', x + 8 - u * 12, y, -.1, k, a, -k); });
        spray(A, x, y, 's_drop', 6, { v: 210, s: .5, spread: 2 }); A.ring(x, y, '#ff3a4a', 10, 60 * s, .4, 6);
      }
      if (pts.length) { motes(A, pts, 'k_redMote', .7, .6, .3); A.later(1, () => { A.glow(A.HX, A.GY - 50, '#ff8a9acc', 70, .4); heals(A, 3); }); }
    }
  };

  const CASTANIM = { treant: 'cast', barkskin: 'cast', stampede: 'cast', bloodmoon: 'cast', eclipse: 'cast' };

  const SUM = {
    treant: () => {
      const c = '#8a5a32', c2 = dk(c, .3), moss = '#6fc24a', grain = d => L(d, 2, dk(c, .5), .8);
      const hand = (x, y, cc) => S(fluff(x, y, 13, 11, 6, .2, 20), cc, { s: 3, in: grain(`M${x - 6} ${y - 2}l8 4`) });
      return {
        k: 'sum', box: [10, 0, 140, 145], root: N('root', [80, 140], '', [
          N('armB', [52, 72], S('M58 64C46 60 36 70 34 84L30 104C36 110 46 108 48 102Z', c2, { s: 4, in: grain('M42 76C38 88 38 96 36 102') }) + hand(36, 110, c2) + L('M36 80l-12 -8', 6, O) + L('M36 80l-12 -8', 3, c2), [], -1),
          N('legB', [68, 116], S('M58 110h18v18c0 4 4 6 10 10h-30c-2 -6 2 -10 2 -16Z', c2, { s: 3 })),
          N('legF', [92, 116], S('M84 110h18v16c0 4 4 8 12 12h-32c-2 -6 2 -10 2 -16Z', c, { s: 3, in: grain('M92 114v16') })),
          N('torso', [80, 118], S('M46 80C42 62 56 50 80 50C104 50 116 62 114 84C112 108 102 120 80 120C58 120 48 102 46 80Z', c, { s: 8, in: grain('M58 64C54 80 56 100 62 114M80 58C78 76 80 98 82 118M100 64C104 80 102 98 98 112') + F(E(70, 92, 6, 8), dk(c, .6)) + F(E(70, 94, 3, 4), '#1a1018') }) +
            S(fluff(58, 58, 16, 8, 8, .18), moss, { w: 3, s: 2 }) + S(fluff(104, 62, 12, 6, 7, .18, 20), '#4caf4a', { w: 3, s: 2 }) + S(fluff(96, 104, 10, 6, 7, .18), moss, { w: 2.5, s: 2 }) +
            L('M110 92v6', 3, O) + S('M104 92C104 84 116 84 116 92Z', '#ff6a4a', { w: 2.5, s: 1, in: F(E(108, 88, 1.6), '#fff') + F(E(112, 90, 1.2), '#fff') }) + aura(88, 84, 12, '#f0ffc0', '#8aef5a') + F(E(88, 84, 2.4), '#d8ff6a')),
          N('head', [82, 54], S('M60 52C58 40 68 32 82 32C98 32 106 40 104 54C98 62 66 62 60 52Z', lt(c, .08), { s: 5, in: grain('M70 40v10M94 40v12') }) +
            aura(74, 48, 9, '#fff', '#d8ff6a') + aura(92, 47, 8, '#fff', '#d8ff6a') + S(E(74, 48, 4.2, 3.6), '#d8ff6a', { w: 2.2, s: 1 }) + S(E(92, 47, 3.8, 3.4), '#d8ff6a', { w: 2.2, s: 1 }) + L('M68 41l10 3M98 40l-9 3', 3) + L('M78 56q5 3 10 0', 2.6) +
            S(fluff(82, 24, 34, 15, 10, .18), '#4caf4a', { s: 5, in: F(E(70, 18, 12, 5), '#fff', .25) }), [
            N('leaves', [82, 20], S(fluff(68, 12, 14, 10, 7, .2, 20), '#6fc24a', { w: 3, s: 3 }) + S(fluff(98, 12, 13, 9, 7, .2, 10), '#8ad65a', { w: 3, s: 3 }) + S(fluff(84, 4, 10, 7, 6, .2), '#a8e05a', { w: 3, s: 2 }) +
              S(fluff(92, 2, 5, 5, 5, .3), '#ff9ad6', { w: 2, s: 1, in: F(E(92, 2, 1.8), '#ffe27a') }) + S(fluff(62, 6, 4.5, 4.5, 5, .3), '#fff', { w: 2, s: 1, in: F(E(62, 6, 1.6), '#ffe27a') }))
          ]),
          N('armF', [104, 70], S('M100 64C112 60 122 70 122 84L126 104C120 110 110 108 108 102Z', c, { s: 4, in: grain('M112 72C116 84 118 94 118 102') }) + hand(122, 112, c) + L('M120 78l12 -10M128 72l4 -8', 6, O) + L('M120 78l12 -10M128 72l4 -8', 3, c) + leafD(130, 64, 6, -60))
        ])
      };
    }
  };
  const SUMANIM = {
    treant: () => ({
      idle: { d: 1.8, loop: 1, t: { root: [k(0), k(.9, { sy: .97, sx: 1.02 }), k(1.8)], head: [k(0, { r: -1 }), k(.9, { y: 2, r: 2 }), k(1.8, { r: -1 })], leaves: [k(0, { r: -4 }), k(.9, { r: 5 }), k(1.8, { r: -4 })], armF: [k(0, { r: -3 }), k(.9, { r: 5 }), k(1.8, { r: -3 })], armB: [k(0, { r: 3 }), k(.9, { r: -4 }), k(1.8, { r: 3 })] } },
      attack: { d: .75, hit: .3, t: { armF: [k(0), k(.18, { r: -150 }), k(.3, { r: 24 }, 'i'), k(.75)], armB: [k(0), k(.18, { r: -40 }), k(.3, { r: 10 }, 'i'), k(.75)], root: [k(0), k(.18, { x: -6, sy: 1.05 }), k(.3, { x: 14, sy: .9 }, 'i'), k(.45, { x: 10, sy: .96 }), k(.75)], head: [k(0), k(.18, { r: -8 }), k(.3, { r: 8 }), k(.75)], leaves: [k(0), k(.3, { r: -12 }), k(.5, { r: 8 }), k(.75)] } },
      spawn: { d: .85, t: { root: [k(0, { y: 100, sy: .6 }), k(.5, { y: -10, sy: 1.12 }, 'o'), k(.66, { y: 0, sy: .9 }), k(.85)], leaves: [k(0, { sx: .2, sy: .2 }), k(.6, { sx: 1.25, sy: 1.25 }, 'o'), k(.85)] } },
      leave: { d: .6, hold: 1, t: { root: [k(0), k(.6, { y: 100, a: 0 }, 'i')], leaves: [k(0), k(.4, { sx: .3, sy: .3 })] } }
    })
  };

  const CRIT = { ...HIT };

  fxAdd({ ICON, FX, HIT, CRIT, WIND, CORE, CAST, ADV, CASTANIM, SUM, SUMANIM });
}
