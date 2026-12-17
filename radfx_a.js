(() => {
const { S, E, F, L, P, G, fluff, star, aura, flame, sparkle, eyeD } = Art.h;
const { O, dk, lt } = Art;
const n = v => +v.toFixed(1);
const rad = a => a * Math.PI / 180;
const rays = (cx, cy, r0, r1, k, c, w = 3, a0 = 0) => Array.from({ length: k }, (_, i) => { const a = rad(a0 + i * 360 / k); return L(`M${n(cx + r0 * Math.cos(a))} ${n(cy + r0 * Math.sin(a))}L${n(cx + r1 * Math.cos(a))} ${n(cy + r1 * Math.sin(a))}`, w, c); }).join('');
const ring = (r, c, w = 10, k = .32) => L(E(0, 0, r, r * k), w + 5, O, .8) + L(E(0, 0, r, r * k), w, c) + L(E(0, 0, r, r * k), w * .3, '#fff', .9);
const glint = (x, y, r, c = '#fffbe0') => aura(x, y, r * 2.4, '#ffffff', c) + sparkle(x, y, r, '#ffffff');
const motes = (k, r, c) => Array.from({ length: k }, (_, i) => { const a = i * 2.39, d = r * (.35 + (i % 4) * .2); return sparkle(n(Math.cos(a) * d), n(Math.sin(a) * d), 4 + (i % 3) * 2, c); }).join('');
const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : 1]; };
const shake = (A, v) => { A.R.shake = Math.max(A.R.shake, v); };

const AU = '#ffcf4a', AD = '#e09a2a', SUN = '#fff3a0', WH = '#fffbe0';
const wingFeather = (len, a, c) => G(`rotate(${a})`, S(`M0 0C14 ${-len * .3} 12 ${-len * .75} 0 ${-len}C-12 ${-len * .75} -14 ${-len * .3} 0 0Z`, c, { w: 3, s: 2.5, lc: '#ffffff', sc: '#e8c878', in: L(`M0 -3L0 ${-len * .85}`, 1.6, AU, .9) }));
const wing = flip => G(`scale(${flip ? -1 : 1} 1)`, [[-100, 120, '#f3ead2'], [-86, 150, WH], [-72, 172, '#ffffff'], [-58, 168, WH], [-44, 150, '#ffffff'], [-30, 120, SUN], [-17, 90, WH], [-6, 60, AU]].map(([a, l, c]) => wingFeather(l, a, c)).join(''));
const sunBlade = (len = 110, c = '#fff6c8') =>
  aura(0, -len * .5, len * .62, WH, AU) +
  S(`M-9 0L-9 ${-len * .8}L0 ${-len}L9 ${-len * .8}L9 0Z`, c, { w: 3.5, s: 4, lc: '#ffffff', sc: '#e8b84a', in: L(`M0 -6L0 ${-len * .9}`, 3, '#ffffff', .9) }) +
  S('M-30 0L30 0L26 10L-26 10Z', AU, { w: 3.5, s: 2, lc: SUN }) + S('M-6 10L6 10L6 34L-6 34Z', '#8a5a2e', { w: 3, s: 1.5 }) + S(E(0, 40, 8), AU, { w: 3, s: 2, lc: SUN }) +
  S(star(0, 5, 10, 4, 8, 0), WH, { w: 2, s: 1 });
const crescent = (r, c1, c2, w = 26) => S(`M${-r * .2} ${-r}C${r * .9} ${-r * .8} ${r * 1.1} ${r * .8} ${-r * .2} ${r}C${r * .5} ${r * .55} ${r * .55} ${-r * .55} ${-r * .2} ${-r}Z`, c1, { w: 4, s: w * .25, lc: c2, sc: dk(c1, .3) });
const axe = s => G(`scale(${s})`, S('M-5 46L5 46L5 -40L-5 -40Z', '#5a2e22', { w: 3.5, s: 2 }) +
  S('M5 -40C40 -56 60 -24 52 8C40 -2 22 -4 5 -2Z', '#e8e0e0', { s: 5, lc: '#ffffff', sc: '#a8323a', in: L('M12 -34C34 -42 48 -24 48 -2', 3, '#ff4a3a', .9) }) +
  S('M-5 -38C-28 -46 -40 -26 -36 -8C-26 -12 -14 -12 -5 -8Z', '#c8c0c4', { w: 3.5, s: 2.5, in: L('M-10 -34C-24 -36 -32 -24 -32 -12', 2, '#ff6a4a', .8) }));
const gash = (c = '#ff3a2e') => L('M-34 -54C6 -32 20 6 8 54', 18, O) + L('M-34 -54C6 -32 20 6 8 54', 12, c) + L('M-26 -44C4 -26 14 0 8 36', 4, '#ffe0c8');
const drops = k => Array.from({ length: k }, (_, i) => { const a = i * 2.2, d = 20 + (i % 3) * 16; return S(E(n(Math.cos(a) * d), n(Math.sin(a) * d), 5 + (i % 2) * 2, 7 + (i % 2) * 2), '#e8321e', { w: 2.5, s: 1.5, lc: '#ff8a7a' }); }).join('');
const STAR = '#bfe4ff', NV = '#2a2a7a', SB = '#6a8aff';
const starArrowS = len => aura(len * .2, 0, 36, WH, '#8ab8ff') + F(`M${-len * 2.2} -7L${-len} -3L${-len} 3L${-len * 2.2} 7Z`, STAR, .45) + F(`M${-len * 1.6} -3L${-len} -1.5L${-len} 1.5L${-len * 1.6} 3Z`, '#ffffff', .7) +
  S(`M${-len} -3.5L${len * .4} -3.5L${len * .4} 3.5L${-len} 3.5Z`, '#4a4ac8', { w: 3, s: 1.5, lc: '#8a9aff' }) + S(star(len * .5, 0, 15, 6), '#fff3a0', { w: 3, s: 2, lc: '#ffffff', sc: '#e0a83a' }) +
  P(`M${-len} -4L${-len - 12} -12L${-len - 8} 0L${-len - 12} 12L${-len} 4Z`, '#bfe4ff', 2.5);
const starBird = s => G(`scale(${s})`, aura(0, 0, 70, '#ffffff', SB) +
  S('M-30 -6C-14 -34 14 -40 30 -30C18 -22 8 -14 2 -6Z', '#8ab8ff', { s: 4, lc: '#ffffff', sc: '#3a4ac8' }) +
  S('M-36 4C-18 -6 10 -8 30 -2C40 2 46 6 48 10C36 12 22 14 4 12C-14 12 -28 10 -36 4Z', '#bfe4ff', { s: 4, lc: '#ffffff', sc: '#4a5ad8', in: sparkle(-10, 4, 4, '#fff') + sparkle(14, 6, 3, '#fff3a0') }) +
  S('M-34 4L-60 -6L-50 8L-62 18L-34 10Z', '#6a8aff', { w: 3, s: 2, lc: '#bfe4ff' }) + P('M46 6L58 10L46 14Z', '#fff3a0', 2.5) + F(E(38, 4, 2.6, 2.8), '#ffffff') +
  S('M-16 -2C-6 -30 18 -40 34 -44C24 -30 16 -18 10 -6Z', '#6a8aff', { w: 3, s: 2, lc: '#ffffff' }) + sparkle(0, -26, 5, '#fff3a0') + sparkle(-40, 0, 4, '#fff'));
const TL = '#5ef0c8', TD = '#1f8a7a', TW = '#d8fff0';
const spiritWolf = s => G(`scale(${s})`, aura(0, -10, 80, TW, TL) +
  S('M-50 0C-48 -18 -26 -26 0 -26C24 -26 40 -22 50 -12C58 -6 56 6 46 8L-40 10C-48 10 -52 6 -50 0Z', '#9af8dc', { s: 5, lc: '#ffffff', sc: TD }) +
  S('M40 -14C46 -30 60 -36 72 -32C80 -26 82 -18 76 -12C68 -6 54 -4 40 -14Z', '#9af8dc', { s: 4, lc: '#fff', sc: TD }) + P('M56 -32L58 -44L64 -32Z', '#9af8dc', 3) + P('M64 -32L70 -42L72 -30Z', '#9af8dc', 3) +
  F(E(66, -22, 2.6, 3), '#fff3a0') + F(E(80, -18, 2.4, 2), O) +
  [[-36, 8, -50, 26], [-20, 8, -12, 26], [20, 8, 32, 26], [34, 8, 24, 24]].map(([x, y, x2, y2]) => L(`M${x} ${y}L${x2} ${y2}`, 10, O) + L(`M${x} ${y}L${x2} ${y2}`, 6, '#9af8dc')).join('') +
  F('M-50 -4C-70 -10 -86 -4 -96 6C-82 4 -66 6 -50 4Z', TL, .8));
const antler = (flip, s = 1) => G(`scale(${flip ? -s : s} ${s})`, L('M0 0C-4 -20 -2 -40 -14 -60M-6 -28C-18 -32 -26 -40 -30 -50M-10 -46C-2 -54 4 -64 2 -76M-14 -60C-24 -66 -32 -76 -32 -86', 9, O) + L('M0 0C-4 -20 -2 -40 -14 -60M-6 -28C-18 -32 -26 -40 -30 -50M-10 -46C-2 -54 4 -64 2 -76M-14 -60C-24 -66 -32 -76 -32 -86', 5, '#ffe27a') + L('M0 0C-4 -20 -2 -40 -14 -60', 1.6, '#ffffff', .9));
const stagBody = (s, glow = 1) => G(`scale(${s})`, (glow ? aura(0, -70, 150, TW, TL) : '') +
  [[-46, 0, -54, 70], [-26, 4, -20, 72], [30, 0, 38, 70], [50, -4, 46, 68]].map(([x, y, x2, y2]) => L(`M${x} ${y}L${x2} ${y2}`, 13, O) + L(`M${x} ${y}L${x2} ${y2}`, 8, '#8ae8cc') + F(E(x2, y2, 7, 4), '#1f6a5a')).join('') +
  S('M-70 -20C-72 -46 -40 -58 0 -56C40 -56 66 -48 72 -26C76 -6 64 10 40 12L-46 14C-64 12 -70 0 -70 -20Z', '#8ae8cc', { s: 7, lc: '#ffffff', sc: TD, in: F(E(-10, -34, 30, 8), '#ffffff', .5) + motes(9, 40, '#fff3a0') }) +
  S('M48 -40C58 -70 76 -96 92 -98C108 -98 116 -86 112 -74C108 -62 96 -58 84 -52C74 -46 64 -38 56 -30Z', '#9af8dc', { s: 5, lc: '#ffffff', sc: TD }) +
  F(E(98, -84, 3.2, 3.6), '#fff3a0') + F(E(98, -84, 7, 7), '#fff3a0', .35) + F(E(114, -76, 3, 2.4), O) +
  G('translate(88 -100)', antler(0, .95)) + G('translate(98 -98)', antler(1, .8)) +
  F('M-70 -20C-90 -30 -100 -20 -104 -8C-94 -12 -82 -12 -70 -10Z', TL, .85));
const thornS = (c = '#9af8dc') => S('M-22 -4L12 -4L26 0L12 4L-22 4Z', c, { w: 2.5, s: 1.5, lc: '#ffffff', sc: TD }) + P('M-8 -4l3 -7l3 7ZM4 4l3 7l3 -7Z', TD, 2) + F(E(-20, 0, 6, 4), TL, .8) + sparkle(22, 0, 5, '#fff3a0');

const ICON = {
  dawnblade: () => aura(32, 32, 30, WH, AU) + F('M4 52C18 40 34 26 60 8L60 20C38 34 22 46 8 58Z', SUN, .55) + G('translate(30 40) rotate(40) scale(.42)', sunBlade(100)) + sparkle(50, 46, 5, '#fff') + sparkle(12, 14, 4, SUN),
  judgment: () => aura(32, 46, 30, WH, AU) + [[14, 22, .22, -10], [50, 22, .22, 10], [32, 16, .32, 0]].map(([x, y, s, r]) => G(`translate(${x} ${y}) rotate(${180 + r}) scale(${s})`, sunBlade(110))).join('') + F(E(32, 58, 26, 5), SUN, .8) + rays(32, 58, 4, 16, 7, WH, 2),
  seraphim: () => aura(32, 34, 31, WH, AU) + G('translate(32 44) scale(.2)', wing(0) + wing(1)) + L(E(32, 14, 11, 4), 5, O) + L(E(32, 14, 11, 4), 3, AU) + S(E(32, 38, 8), SUN, { w: 2.5, s: 2, lc: '#fff' }) + sparkle(10, 52, 4, '#fff') + sparkle(54, 54, 4, '#fff'),
  ruincleave: () => aura(32, 34, 30, '#ffb08a', '#e8321e') + G('translate(34 34) scale(.5)', crescent(52, '#ff3a2e', '#ffb08a')) + G('translate(24 40) rotate(-30) scale(.42)', axe(1)) + [0, 1, 2].map(i => F(E(48 + i * 4, 50 + i * 4, 2.6, 3.8), '#ff2a1e')).join(''),
  bloodquake: () => aura(32, 50, 28, '#ffd08a', '#e8321e') + L('M4 54L16 46L26 56L36 44L46 54L60 46', 8, O) + L('M4 54L16 46L26 56L36 44L46 54L60 46', 4, '#ff8a2e') + L('M4 54L16 46L26 56L36 44L46 54L60 46', 1.5, '#ffe27a') + G('translate(32 26) rotate(-15) scale(.36)', axe(1)) + G('translate(32 38) scale(.4)', drops(5)),
  avatarwar: () => flame(12, 62, 40, 12, '#e8321e', '#ffb02e') + flame(52, 62, 40, 12, '#e8321e', '#ffb02e') + flame(32, 62, 48, 14, '#ff3a2e', '#ffe27a') + aura(32, 30, 22, '#ffe0c8', '#ff3a2e') + G('translate(22 32) rotate(-35) scale(.36)', axe(1)) + G('translate(42 32) rotate(35) scale(-.36 .36)', axe(1)) + F(E(26, 24, 2.6, 1.8), '#fff3a0') + F(E(38, 24, 2.6, 1.8), '#fff3a0'),
  starshot: () => aura(32, 32, 30, '#e0ecff', SB) + G('translate(30 36) rotate(-30) scale(.62)', starArrowS(30)) + [[50, 16], [54, 34], [44, 52]].map(([x, y]) => S(star(x, y, 5.5, 2.2, 4, 0), '#fff3a0', { w: 1.8, s: 1 })).join(''),
  constellation: () => F(E(32, 32, 30), NV, .9) + L('M12 44L24 20L40 28L52 12M40 28L48 50L24 20', 2.4, '#bfe4ff', .9) + [[12, 44], [24, 20], [40, 28], [52, 12], [48, 50]].map(([x, y]) => aura(x, y, 9, '#ffffff', SB) + S(star(x, y, 5.5, 2.2, 4, 0), '#fff3a0', { w: 1.8, s: 1 })).join(''),
  heavensarrow: () => F(E(32, 32, 30), NV, .85) + G('translate(32 32)', motes(8, 26, '#bfe4ff')) + G('translate(34 30) rotate(60) scale(.6)', starArrowS(34)) + F(E(42, 58, 20, 4), '#fff3a0', .8) + rays(42, 58, 3, 12, 6, '#ffffff', 2),
  spiritfang: () => aura(32, 32, 30, TW, TL) + [[18, 20, -14], [22, 34, -4], [18, 48, 8]].map(([x, y, r]) => G(`translate(${x + 10} ${y}) rotate(${r}) scale(.8)`, thornS())).join('') + G('translate(46 40) scale(.2)', spiritWolf(1)),
  greathunt: () => aura(32, 36, 30, TW, TL) + G('translate(34 40) scale(.18)', stagBody(1, 0)) + G('translate(18 50) scale(.16)', spiritWolf(1)) + G('translate(40 54) scale(.14)', spiritWolf(1)) + F('M2 60L62 60', TL, .5),
  primalstag: () => aura(32, 34, 31, '#fffbe0', TL) + G('translate(30 52) scale(.24)', stagBody(1, 0)) + sparkle(54, 12, 5, '#fff3a0') + sparkle(8, 14, 4, '#fff')
};

const FX = {
  dawnBlade: sunBlade(120),
  dawnSlash: crescent(70, SUN, '#ffffff', 30) + rays(30, 0, 50, 90, 6, WH, 4, -40),
  dawnWave: aura(0, 0, 80, WH, AU) + S('M-10 -80C30 -50 30 50 -10 80C10 40 10 -40 -10 -80Z', SUN, { w: 3, s: 4, lc: '#ffffff', sc: AU }) + L('M-4 -60C18 -30 18 30 -4 60', 3, '#ffffff', .9) + sparkle(20, -40, 6, '#fff') + sparkle(18, 36, 5, '#fff'),
  sunSword: G('rotate(180)', sunBlade(150)),
  sunRing: ring(90, AU, 11) + rays(0, 0, 40, 96, 12, SUN, 4) + G('scale(.55)', ring(90, '#ffffff', 8)),
  sunSpark: aura(0, 0, 40, WH, AU) + rays(0, 0, 10, 36, 8, AU, 4) + rays(0, 0, 8, 26, 8, WH, 2, 22) + F(E(0, 0, 10), '#ffffff'),
  wings: aura(0, -20, 150, WH, AU) + G('translate(-6 0)', wing(0)) + G('translate(6 0)', wing(1)),
  halo: L(E(0, 0, 46, 14), 12, O, .7) + L(E(0, 0, 46, 14), 8, AU) + L(E(0, 0, 46, 14), 2.5, '#ffffff') + rays(0, 0, 30, 58, 10, SUN, 3) + sparkle(-40, -8, 6, '#fff') + sparkle(42, 4, 5, '#fff'),
  sunColumn: (() => { const id = 'rgc' + Math.random().toString(36).slice(2, 7); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${WH}" stop-opacity="0"/><stop offset=".55" stop-color="${SUN}" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="1"/></linearGradient></defs><path d="M-20 -360L20 -360L34 0L-34 0Z" fill="url(#${id})"/>` + F('M-6 -360L6 -360L10 0L-10 0Z', '#ffffff', .8) + F(E(0, 0, 54, 12), SUN, .8) + rays(0, -4, 20, 60, 8, WH, 3); })(),
  goldNova: aura(0, 0, 180, '#ffffff', AU) + ring(150, AU, 14) + G('scale(.6)', ring(150, '#ffffff', 10)) + rays(0, 0, 90, 180, 16, SUN, 5) + motes(12, 140, '#ffffff'),
  ruinArc: crescent(80, '#ff3a2e', '#ffb08a', 34) + F('M-10 -70C50 -50 64 40 -6 74', 'none') + L('M0 -66C56 -42 60 42 0 66', 3, '#ffe0c8', .9) + aura(30, 0, 70, '#ffb08a', '#e8321e'),
  gash: gash(),
  bloodBurst: aura(0, 0, 90, '#ffb08a', '#e8321e') + S(fluff(0, 0, 50, 46, 11, .3), '#e8321e', { s: 6, lc: '#ff8a7a', sc: '#8a1a2a' }) + drops(10) + S(E(0, 0, 18), '#ff6a4a', { w: 2.5, s: 2, lc: '#ffd0c8' }),
  fissure: F(E(0, 4, 240, 24), O, .55) + L('M-230 0L-170 -10L-120 8L-60 -12L0 6L60 -10L120 8L180 -8L230 2', 22, O) + L('M-230 0L-170 -10L-120 8L-60 -12L0 6L60 -10L120 8L180 -8L230 2', 14, '#ff5a2e') + L('M-230 0L-170 -10L-120 8L-60 -12L0 6L60 -10L120 8L180 -8L230 2', 5, '#ffe27a') +
    [-170, -60, 60, 180].map(x => flame(x, -4, 70, 18, '#e8321e', '#ffb02e')).join(''),
  rock: S('M-14 -10L8 -16L18 2L6 16L-16 10Z', '#7a4a3a', { w: 3, s: 3, lc: '#b87a5a' }) + L('M-4 -6L4 4', 2, '#ff8a2e'),
  titanAura: aura(0, -90, 140, '#ffb08a', '#e8321e') + [-70, -40, -10, 20, 50, 80].map((x, i) => flame(x - 5, 0, 120 + (i % 3) * 40, 28, i % 2 ? '#e8321e' : '#ff5a2e', '#ffd24a')).join(''),
  roar: aura(0, 0, 160, '#ffd0a0', '#e8321e') + ring(130, '#ff5a2e', 12) + rays(0, 0, 60, 160, 14, '#ffb08a', 5),
  starArrow: starArrowS(40),
  starMote: aura(0, 0, 26, '#ffffff', SB) + S(star(0, 0, 13, 5, 4, 0), '#fff3a0', { w: 2.5, s: 1.5, lc: '#ffffff' }) + F('M-40 -2L-8 -1L-8 1L-40 2Z', STAR, .7),
  starNode: aura(0, 0, 40, '#ffffff', SB) + S(star(0, 0, 18, 7, 4, 0), '#fff3a0', { w: 3, s: 2, lc: '#ffffff' }) + S(star(0, 0, 12, 4, 4, 45), '#ffffff', { w: 0, s: 1 }),
  starBurst: aura(0, 0, 100, '#ffffff', SB) + rays(0, 0, 20, 90, 12, STAR, 5) + rays(0, 0, 14, 60, 12, '#ffffff', 2.5, 15) + S(star(0, 0, 30, 12, 4, 0), '#fff3a0', { w: 3, s: 2, lc: '#fff' }),
  heavenArrow: aura(60, 0, 120, '#ffffff', SB) + F('M-520 -30L-60 -10L-60 10L-520 30Z', STAR, .35) + F('M-380 -14L-60 -5L-60 5L-380 14Z', '#ffffff', .7) +
    S('M-160 -10L80 -10L80 10L-160 10Z', '#4a4ac8', { w: 4, s: 3, lc: '#8a9aff' }) + S('M70 -36L160 0L70 36L90 0Z', '#fff3a0', { w: 4, s: 5, lc: '#ffffff', sc: '#e0a83a' }) +
    P('M-160 -12L-200 -40L-186 0L-200 40L-160 12Z', '#bfe4ff', 3.5) + G('translate(-100 0)', motes(10, 80, '#ffffff')),
  starField: aura(0, 0, 260, '#4a4ab0', NV) + motes(22, 240, '#ffffff') + motes(10, 180, '#fff3a0'),
  starFalcon: starBird(1),
  spiritThorn: G('scale(1.5)', thornS()),
  spiritPuff: aura(0, 0, 40, TW, TL) + S(fluff(0, 0, 24, 18, 8, .25), '#5ef0c8', { s: 4, lc: '#ffffff', sc: TD }) + sparkle(8, -8, 5, '#fff3a0'),
  spiritWolf: spiritWolf(1),
  stag: stagBody(1),
  stagRun: stagBody(.7, 0),
  stomp: F(E(0, 0, 150, 30), TL, .25) + ring(140, TL, 12) + G('scale(.6)', ring(140, '#ffffff', 8)) + motes(8, 130, '#fff3a0'),
  spiritBloom: aura(0, 0, 70, '#fff3a0', TL) + Array.from({ length: 6 }, (_, i) => G(`rotate(${i * 60})`, S('M0 0C-14 -16 -10 -40 0 -46C10 -40 14 -16 0 0Z', i % 2 ? '#5ef0c8' : '#9af8dc', { w: 3, s: 3, lc: '#ffffff', sc: TD }))).join('') + S(E(0, 0, 12), '#fff3a0', { w: 2.5, s: 2, lc: '#fff' })
};

const RANGED = { starshot: 'r_starArrow', spiritfang: 'r_spiritThorn' };
const CASTANIM = { seraphim: 'leap', avatarwar: 'cast', heavensarrow: 'attack', primalstag: 'cast' };

const HIT = {
  dawnblade: (A, d) => {
    const [x, y] = A.mpos(d.m);
    if (A.art('dawnblade_1')) { A.addFx(.3, u => A.flip('dawnblade_1', x - 20, y, u)); A.addFx(.3, u => A.flip('dawnblade_0', x, y, u)); return; }
    A.addFx(.3, u => A.spr('r_dawnSlash', x - 20, y, -.3, .4 + u * .25, 1 - u)); A.addFx(.3, u => A.spr('r_sunSpark', x, y, u, .3 + u * .3, 1 - u));
  },
  ruincleave: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('ruincleave_0')) A.addFx(.3, u => A.flip('ruincleave_0', x - 14, y - 2, u)); else A.addFx(.3, u => A.spr('r_gash', x - 14, y - 2, .2, .55 + u * .25, 1 - u)); },
  avatarwar: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('avatarwar_3')) A.addFx(.28, u => A.flip('avatarwar_3', x - 10, y, u, .8, .9)); else A.addFx(.28, u => A.spr('r_gash', x - 10, y, -.5, .45 + u * .2, (1 - u) * .9)); },
  starshot: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('starshot_0')) A.addFx(.35, u => A.flip('starshot_0', x, y, u, .7)); else A.addFx(.35, u => A.spr('r_starBurst', x, y, u, .2 + u * .25, 1 - u)); },
  heavensarrow: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.35, u => A.spr('r_starBurst', x, y, u, .25 + u * .3, 1 - u)); },
  spiritfang: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('spiritfang_1')) A.addFx(.35, u => A.flip('spiritfang_1', x, y - 4, u)); else A.addFx(.35, u => A.spr('r_spiritPuff', x, y - 4, 0, .3 + u * .3, 1 - u)); },
  primalstag: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('primalstag_2')) A.addFx(.35, u => A.flip('primalstag_2', x, y - 4, u)); else A.addFx(.35, u => A.spr('r_spiritPuff', x, y - 4, 0, .35 + u * .35, 1 - u)); },
  seraphim: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('seraphim_0')) A.addFx(.3, u => A.flip('seraphim_0', x, y, u)); else A.addFx(.3, u => A.spr('r_sunSpark', x, y, u, .25 + u * .3, 1 - u)); }
};

const CORE = {
  judgment: (A, d) => {
    const art = A.art('judgment_1');
    for (const m of d.targets || []) {
      const [x, , s] = spot(A, m), j = (Math.random() - .5) * .3;
      if (art) A.addFx(.36, u => A.flip('judgment_1', x, -60 + (A.GY - 40 * s + 60) * u * u, u, s, Math.min(1, u * 5), u, j * (1 - u)));
      else A.addFx(.36, u => A.spr('r_sunSword', x, -60 + (A.GY - 40 * s + 60) * u * u, j * (1 - u), .55 * s, Math.min(1, u * 5)));
    }
    if (A.art('judgment_0')) A.addFx(.36, u => A.flip('judgment_0', A.HX, A.GY - 150, u, 1, 1, u));
    else A.addFx(.36, u => A.spr('r_halo', A.HX, A.GY - 150, 0, .5 + u * .2, u));
  },
  bloodquake: (A, d) => { if (A.art('bloodquake_0')) A.addFx(.45, u => A.flip('bloodquake_0', A.HX, A.GY - 47, u, 1, .9)); else A.addFx(.45, u => A.spr('r_titanAura', A.HX, A.GY, 0, .35 + u * .2, .5 * (1 - u))); },
  constellation: (A, d) => { A.addFx(.4, u => A.spr('r_starField', A.HX + 230, A.GY - 110, 0, .9, .7 * fade(u, .3, .7))); },
  greathunt: (A, d) => { if (A.art('greathunt_0')) A.addFx(.5, u => A.flip('greathunt_0', A.HX, A.GY - 70, u)); else A.addFx(.5, u => A.spr('r_spiritBloom', A.HX, A.GY - 70, u * 2, .3 + u * .4, 1 - u)); }
};

const CAST = {
  seraphim: (A, d) => { A.flash('#fff6c0', .45); if (A.art('seraphim_3')) A.addFx(.6, u => A.flip('seraphim_3', A.HX, 199, u)); else A.addFx(.6, u => A.spr('r_sunColumn', A.HX, A.GY, 0, .5, fade(u, .1, .6), .5 + u * .4)); },
  avatarwar: (A, d) => { shake(A, .5); A.flash('#ff8a6a', .35); if (A.art('avatarwar_2')) A.addFx(.68, u => A.flip('avatarwar_2', A.HX + 10, A.GY - 70, u)); else A.addFx(.7, u => A.spr('r_roar', A.HX + 10, A.GY - 70, 0, .25 + u * .9, 1 - u)); },
  heavensarrow: (A, d) => { A.addFx(.7, u => A.spr('r_starField', A.HX + 230, A.GY - 160, 0, 1.2, .8 * fade(u, .2, .9))); },
  primalstag: (A, d) => { const art = A.art('primalstag_1'); for (let i = 0; i < 3; i++) if (art) A.addFx(.68, u => A.flip('primalstag_1', A.HX + 70 + i * 40, A.GY - 20 - u * 60, u), i * .1); else A.addFx(.7, u => A.spr('r_spiritBloom', A.HX + 70 + i * 40, A.GY - 20 - u * 60, u * 3, .25 + u * .2, 1 - u), i * .1); }
};

let stompReq = false;
const ADV = {
  dawnblade: (A, d) => {
    const xs = (d.targets || []).map(m => A.mpos(m)[0]); if (!xs.length) return;
    const x0 = Math.min(...xs) - 50, x1 = Math.max(...xs) + 40;
    if (A.art('dawnblade_2')) A.addFx(.4, u => A.flip('dawnblade_2', x0 + (x1 - x0) * u, A.GY - 50, u, 1, fade(u, .1, .75)));
    else A.addFx(.4, u => A.spr('r_dawnWave', x0 + (x1 - x0) * u, A.GY - 50, 0, .55, fade(u, .1, .75)));
  },
  judgment: (A, d) => {
    shake(A, .7); A.flash('#fff6c0', .4); A.hitStop(.06);
    for (const m of d.targets || []) {
      const [x, , s] = spot(A, m);
      if (A.art('judgment_4')) {
        A.addFx(1, u => A.flip('judgment_4', x, A.GY - 40 * s, u, s));
        A.addFx(.8, u => A.flip('judgment_3', x, A.GY - 2, u, s));
        A.addFx(.5, u => A.flip('judgment_2', x, A.GY - 50 * s, u, s));
      } else {
        A.addFx(1, u => A.spr('r_sunSword', x, A.GY - 40 * s, 0, .55 * s, 1 - u * u));
        A.addFx(.8, u => A.spr('r_sunRing', x, A.GY - 2, 0, (.2 + u * .35) * s, 1 - u));
        A.addFx(.5, u => A.spr('r_sunSpark', x, A.GY - 50 * s, u, .5 * s, 1 - u));
      }
      A.later(.25, () => A.impact(x, A.GY - 40 * s, '#ffcf4a', 1.2 * s));
    }
  },
  seraphim: (A, d) => {
    const dur = d.d || 10;
    if (A.art('seraphim_2')) {
      A.addFx(dur, (u, t) => A.flip('seraphim_2', A.HX - 4, A.GY - 104, u, 1, fade(u, .04, .94), t / .8), 0, 1);
      A.addFx(dur, (u, t) => A.flip('seraphim_1', A.HX + 2, A.GY - 150 + Math.sin(t * 2.4) * 3, u, 1, fade(u, .04, .94), t / .8), 0, 1);
      return;
    }
    A.addFx(dur, (u, t) => { const f = 1 + Math.sin(t * 4) * .06; A.spr('r_wings', A.HX - 4, A.GY - 104, 0, .42 * f, .6 * fade(u, .04, .94), .42); }, 0, 1);
    A.addFx(dur, (u, t) => A.spr('r_halo', A.HX + 2, A.GY - 150 + Math.sin(t * 2.4) * 3, 0, .32, fade(u, .04, .94)), 0, 1);
  },
  seraphBeam: (A, d) => {
    for (const m of (d.targets || []).slice(0, 6)) { const [x, , s] = spot(A, m); if (A.art('seraphim_3')) A.addFx(.5, u => A.flip('seraphim_3', x, A.GY - 75 * s, u, .7 * s)); else A.addFx(.5, u => A.spr('r_sunColumn', x, A.GY, 0, .4 * s, fade(u, .15, .5), .35 * s)); A.later(.1, () => A.impact(x, A.GY - 30, '#fff3a0', .7 * s)); }
  },
  seraphEnd: (A, d) => {
    shake(A, .8); A.flash('#fffbe0', .55); A.hitStop(.08);
    A.addFx(.8, u => A.spr('r_goldNova', A.HX + 40, A.GY - 70, u * .5, .3 + u * 1.3, 1 - u));
    for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.later(.15, () => A.impact(x, y, '#ffcf4a', 1.3 * s)); }
  },
  ruinRupture: (A, d) => {
    const [x, y, s] = spot(A, d.m); shake(A, .35); A.hitStop(.05);
    A.addFx(.55, u => A.spr('r_bloodBurst', x, y, u, (.3 + u * .35) * s, 1 - u * u));
    A.addFx(.3, u => A.spr('r_ruinArc', x - 30, y, 0, .5 * s, 1 - u));
  },
  bloodquake: (A, d) => {
    A.later(.42, () => {
      shake(A, 1); A.flash('#ff6a4a', .35); A.hitStop(.08);
      const art = A.art('bloodquake_5');
      if (art) A.addFx(1.4, (u, t) => A.flip('bloodquake_5', A.HX + 230, A.GY - 19, u, 1, 1 - u * u, t / .6));
      else A.addFx(1.4, u => A.spr('r_fissure', A.HX + 230, A.GY + 2, 0, .9, 1 - u * u, .9));
      for (let i = 0; i < 8; i++) { const x = A.HX + 60 + Math.random() * 360, vx = (Math.random() - .5) * 120, vy = 140 + Math.random() * 120; if (art) A.addFx(.8, u => A.flip('bloodquake_4', x + vx * u, A.GY - vy * u + 260 * u * u, u, 1, 1 - u)); else A.addFx(.8, u => A.spr('r_rock', x + vx * u, A.GY - vy * u + 260 * u * u, u * 8, .6, 1 - u)); }
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); if (art) A.addFx(.6, u => A.flip('bloodquake_3', x, y, u, s)); else A.addFx(.6, u => A.spr('r_bloodBurst', x, y, u, (.3 + u * .3) * s, 1 - u * u)); A.boomAt(x, A.GY - 20, .9 * s); }
    });
  },
  avatarwar: (A, d) => {
    const dur = d.d || 10;
    if (A.art('avatarwar_1')) {
      A.addFx(dur, (u, t) => A.flip('avatarwar_1', A.HX, A.GY - 35, u, 1, .6 * fade(u, .04, .92), t / .6), 0, 1);
      A.addFx(dur, (u, t) => A.flip('avatarwar_0', A.HX, A.GY - 60, u, 1, .3 * fade(u, .05, .9), t / .6), 0, 1);
      return;
    }
    A.addFx(dur, (u, t) => A.spr('r_titanAura', A.HX, A.GY + 2, 0, .4 + Math.sin(t * 10) * .02, .3 * fade(u, .04, .92), .45), 0, 1);
    A.addFx(dur, (u, t) => { if (Math.floor(t * 6) % 3) return; A.spr('r_roar', A.HX, A.GY - 60, 0, .18, .14 * fade(u, .05, .9)); }, 0, 1);
  },
  starshot: (A, d) => {
    const b = A.mpos(d.m), a = d.from ? A.mpos(d.from) : [b[0] - 80, b[1] - 40];
    if (!A.art('starshot_1')) return A.proj('r_starMote', a[0], a[1], b[0], b[1], .16, 40, .55, 0);
    A.addFx(.16, u => { const y = a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * 40, dy = (b[1] - a[1]) - Math.cos(u * Math.PI) * Math.PI * 40; A.flip('starshot_1', a[0] + (b[0] - a[0]) * u, y, u, .8, 1, u, Math.atan2(dy, b[0] - a[0]) - Math.PI / 2); });
  },
  constellation: (A, d) => {
    const ms = (d.targets || []).slice(0, 8); if (!ms.length) return;
    const pts = () => ms.map(m => A.mpos(m));
    if (A.art('constellation_0')) A.addFx(.9, u => {
      const p = pts(), w = A.sk('constellation_0').w * .72;
      if (p.length < 2) return A.flip('constellation_0', p[0][0], p[0][1] - 6, u, 1, fade(u, .05, .7));
      for (let i = 0; i < p.length - 1; i++) { const [x0, y0] = p[i], [x1, y1] = p[i + 1]; A.flip('constellation_0', (x0 + x1) / 2, (y0 + y1) / 2 - 6, u, Math.max(.5, Math.min(3, Math.hypot(x1 - x0, y1 - y0) / w)), fade(u, .05, .7), u, Math.atan2(y1 - y0, x1 - x0)); }
    });
    else A.addFx(.9, (u, t) => {
      const ctx = A.ctx(), p = pts(), k = Math.min(1, u * 2.4);
      ctx.save(); ctx.globalAlpha = fade(u, .05, .7); ctx.lineCap = 'round';
      for (const [w, c] of [[7, '#2a2a7a'], [3.5, '#bfe4ff'], [1.4, '#ffffff']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i < p.length - 1; i++) { const [x0, y0] = p[i], [x1, y1] = p[i + 1]; ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k); } ctx.stroke(); }
      ctx.restore();
      for (const [x, y] of p) A.spr('r_starNode', x, y - 6, t * 2, .45, fade(u, .05, .7));
    });
    A.later(.45, () => { A.flash('#dfe8ff', .25); shake(A, .4); for (const m of ms) { const [x, y, s] = spot(A, m); if (A.art('starshot_0')) A.addFx(.5, u => A.flip('starshot_0', x, y, u, s)); else A.addFx(.5, u => A.spr('r_starBurst', x, y, u, (.3 + u * .4) * s, 1 - u)); } });
  },
  heavensarrow: (A, d) => {
    const tx = A.HX + 260, ty = A.GY - 30;
    A.addFx(.7, u => A.spr('r_heavenArrow', tx - 360 * (1 - u), ty - 420 * (1 - u), .86, .75, Math.min(1, u * 4)));
    A.later(.7, () => {
      shake(A, 1); A.flash('#e8f0ff', .5); A.hitStop(.1);
      A.addFx(1.2, u => A.spr('r_heavenArrow', tx, ty, .86, .75, 1 - u * u));
      const art = A.art('heavensarrow_3');
      if (art) A.addFx(.8, u => A.flip('heavensarrow_3', tx + 20, A.GY - 10, u));
      else A.addFx(.8, u => A.spr('r_starBurst', tx + 20, A.GY - 10, u, .6 + u * 1.2, 1 - u));
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); if (art && A.art('starshot_0')) A.addFx(.6, u => A.flip('starshot_0', x, y, u, s)); else A.addFx(.6, u => A.spr('r_starBurst', x, y, u, (.3 + u * .4) * s, 1 - u)); A.impact(x, y, '#bfe4ff', 1.2 * s); }
    });
  },
  starFalcon: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.3, u => A.spr('r_starFalcon', x - 150 + u * 150, y - 170 + u * 160, .75 - u * .4, .42, fade(u, .2, .9))); A.later(.15, () => A.addFx(.3, u => A.spr('r_starMote', x, y, u * 4, .5 + u * .5, 1 - u))); },
  spiritfang: (A, d) => {
    const [x, y] = A.mpos(d.m), [hx, hy] = A.HAND, y0 = hy + (Math.random() - .5) * 20;
    if (A.art('spiritfang_0')) A.addFx(.16, u => A.flip('spiritfang_0', hx + (x - hx) * u, y0 + (y - y0) * u, u, .6, 1, u, Math.atan2(y - y0, x - hx)));
    else A.proj('r_spiritThorn', hx, y0, x, y, .16, 0, .5);
  },
  spiritBite: (A, d) => {
    const [x, y, s] = spot(A, d.m);
    if (A.art('greathunt_1')) {
      A.addFx(.4, (u, t) => A.flip('greathunt_1', x - 70 + u * 50, y - 6, u, .8 * s, fade(u, .2, .6), (t / .4) % 1));
      A.later(.18, () => A.addFx(.3, u => A.flip('spiritfang_1', x, y, u, s)));
      return;
    }
    A.addFx(.4, u => A.spr('r_spiritWolf', x - 70 + u * 50, y - 6, 0, .38 * s, fade(u, .2, .6)));
    A.later(.18, () => A.addFx(.3, u => A.spr('r_spiritPuff', x, y, 0, (.3 + u * .3) * s, 1 - u)));
  },
  greathunt: (A, d) => {
    const p = d.p || 0, y0 = A.GY - 8 - p * 14, sp = p === 1 ? 'r_stagRun' : 'r_spiritWolf', sc = p === 1 ? .34 : .4;
    if (A.art('greathunt_1')) {
      const k = p === 1 ? 'greathunt_3' : 'greathunt_1', dy = p === 1 ? 28 : 12;
      A.addFx(.8, (u, t) => A.flip(k, A.HX - 40 + u * 520, y0 - dy - Math.abs(Math.sin(u * Math.PI * 5)) * 10, u, 1, fade(u, .1, .85), (t / .4) % 1));
      A.addFx(.8, (u, t) => A.flip('greathunt_2', A.HX - 90 + u * 520, y0 - 2 - Math.abs(Math.sin(u * Math.PI * 5 + 1)) * 8, u, 1, .7 * fade(u, .1, .85), (t / .4 + .5) % 1), .08);
    } else {
      A.addFx(.8, u => A.spr(sp, A.HX - 40 + u * 520, y0 - Math.abs(Math.sin(u * Math.PI * 5)) * 10, 0, sc, fade(u, .1, .85)));
      A.addFx(.8, u => A.spr('r_spiritWolf', A.HX - 90 + u * 520, y0 + 10 - Math.abs(Math.sin(u * Math.PI * 5 + 1)) * 8, 0, .3, .6 * fade(u, .1, .85)), .08);
    }
    shake(A, .2);
  },
  primalstag: (A, d) => {
    const dur = d.d || 12, sx = A.HX - 6, art = A.art('primalstag_0'); let at = -9;
    stompReq = false;
    A.addFx(dur, (u, t) => {
      if (stompReq) { stompReq = false; at = t; }
      const k = (t - at) / .45, lift = k >= 0 && k < 1 ? Math.sin(k * Math.PI) * 28 : Math.sin(t * 2) * 3, tilt = k >= 0 && k < 1 ? -.12 * Math.sin(k * Math.PI) : 0;
      if (art) A.flip('primalstag_0', sx, A.GY - 72 - lift, u, 1, .85 * fade(u, .05, .94), t / .8, tilt);
      else A.spr('r_stag', sx, A.GY - 31 - lift, tilt, .44, .62 * fade(u, .05, .94));
    }, 0, 1);
    A.flash('#c8fff0', .3); shake(A, .4);
  },
  stagStomp: (A, d) => {
    stompReq = true; const sx = A.HX - 6;
    A.later(.22, () => {
      shake(A, .5);
      A.addFx(.6, u => A.spr('r_stomp', sx + 90, A.GY, 0, .3 + u * 1.4, 1 - u, .3 + u * 1.4));
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.later(.12, () => A.art('greathunt_0') ? A.addFx(.5, u => A.flip('greathunt_0', x, y, u, .8 * s)) : A.addFx(.5, u => A.spr('r_spiritBloom', x, y, u, (.25 + u * .3) * s, 1 - u))); }
    });
  }
};

Object.assign(RadArt.ICON, ICON);
Object.assign(RadArt.FX, FX);
Object.assign(RadArt.RANGED, RANGED);
Object.assign(RadArt.CASTANIM, CASTANIM);
Object.assign(RadArt.HIT, HIT);
Object.assign(RadArt.CORE, CORE);
Object.assign(RadArt.CAST, CAST);
Object.assign(RadArt.ADV, ADV);
})();
