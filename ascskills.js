const AscArt = (() => {
const { S, E, F, L, P, G, fluff, star, eyeD, aura, flame, sparkle } = Art.h;
const { O, dk, lt } = Art;
const n = v => +v.toFixed(1);
const rad = a => a * Math.PI / 180;

const jag = (x0, y0, x1, y1, k, amp, seed = 1) => {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i < k; i++) { const u = i / k, s = ((i * 37 + seed * 13) % 7) / 6 - .5; d += `L${n(x0 + (x1 - x0) * u + s * amp * 2)} ${n(y0 + (y1 - y0) * u)}`; }
  return d + `L${x1} ${y1}`;
};
const zap = (d, w = 1, c = '#8ae8ff') => L(d, 9 * w, O) + L(d, 5.5 * w, c) + L(d, 2 * w, '#fffbe0');
const fan = (cx, cy, r0, r1, k, c, w = 3) => Array.from({ length: k }, (_, i) => { const a = rad(195 + i * 150 / (k - 1)); return L(`M${n(cx + r0 * Math.cos(a))} ${n(cy + r0 * Math.sin(a))}L${n(cx + r1 * Math.cos(a))} ${n(cy + r1 * Math.sin(a))}`, w, c); }).join('');
const rays = (cx, cy, r0, r1, k, c, w = 3, a0 = 0) => Array.from({ length: k }, (_, i) => { const a = rad(a0 + i * 360 / k); return L(`M${n(cx + r0 * Math.cos(a))} ${n(cy + r0 * Math.sin(a))}L${n(cx + r1 * Math.cos(a))} ${n(cy + r1 * Math.sin(a))}`, w, c); }).join('');
const sun = (x, y, r) => aura(x, y, r * 2.2, '#fffbe0', '#ffcf4a') + S(star(x, y, r * 1.5, r * 1.05, 12, 0), '#ffcf4a', { w: 2.5, s: 2, lc: '#fff3a0' }) + S(E(x, y, r), '#fff3a0', { w: 2.5, s: 2, lc: '#ffffff', sc: '#ffb02e' });
const spear = (len, c = '#fff3a0') => S(`M${-len} -3L${n(len * .45)} -3L${n(len * .45)} -8L${len} 0L${n(len * .45)} 8L${n(len * .45)} 3L${-len} 3Z`, c, { w: 3, s: 2, lc: '#ffffff', sc: '#ffb02e' });
const blade = (c = '#d7dde5') => S('M-4 10L4 10L4 -40L-4 -40Z', '#6a4430', { w: 3, s: 2 }) + S('M4 -38C26 -48 40 -30 36 -6C26 -14 14 -14 4 -10Z', c, { s: 4, in: L('M10 -34C24 -38 32 -28 32 -14', 2, '#fff', .8) }) + S('M-4 -36C-18 -40 -26 -30 -24 -18C-16 -22 -10 -22 -4 -18Z', dk(c, .15), { w: 3, s: 2 });
const falconBird = s => G(`scale(${s})`,
  S('M-30 -6C-14 -34 14 -40 30 -30C18 -22 8 -14 2 -6Z', '#8a5a2e', { s: 4, in: L('M-18 -18C-4 -30 12 -32 24 -30', 2, '#d8a46a') }) +
  S('M-36 4C-18 -6 10 -8 30 -2C40 2 46 6 48 10C36 12 22 14 4 12C-14 12 -28 10 -36 4Z', '#a8743a', { s: 4, in: F(E(20, 6, 10, 5), '#fff1d6') }) +
  S('M-34 4L-56 -4L-48 8L-58 16L-34 10Z', '#6a4428', { w: 3, s: 2 }) + P('M46 6L58 10L46 14Z', '#ffcf4a', 2.5) + eyeD(38, 4, 2.6, 2.8) +
  S('M-16 -2C-6 -30 18 -40 34 -44C24 -30 16 -18 10 -6Z', '#6a4428', { w: 3, s: 2 }));
const wolf = s => G(`scale(${s})`,
  S('M-50 0C-48 -18 -26 -26 0 -26C24 -26 40 -22 50 -12C58 -6 56 6 46 8L-40 10C-48 10 -52 6 -50 0Z', '#c8d8ff', { s: 5, lc: '#ffffff', sc: '#7a8ad8' }) +
  S('M40 -14C46 -30 60 -36 72 -32C80 -26 82 -18 76 -12C68 -6 54 -4 40 -14Z', '#c8d8ff', { s: 4, lc: '#fff', sc: '#7a8ad8' }) + P('M56 -32L58 -44L64 -32Z', '#c8d8ff', 3) + P('M64 -32L70 -42L72 -30Z', '#c8d8ff', 3) +
  F(E(66, -22, 2.4, 2.8), '#4ae2ff') + F(E(80, -18, 2.4, 2), O) +
  [[-36, 8, -48, 26], [-20, 8, -14, 26], [20, 8, 30, 26], [34, 8, 26, 24]].map(([x, y, x2, y2]) => L(`M${x} ${y}L${x2} ${y2}`, 10, O) + L(`M${x} ${y}L${x2} ${y2}`, 6, '#c8d8ff')).join('') +
  S('M-50 -6C-66 -14 -76 -28 -72 -38C-64 -26 -56 -20 -46 -16Z', '#c8d8ff', { w: 3.5, s: 3, lc: '#fff' }) + sparkle(-10, -12, 6, '#ffffff') + sparkle(20, -4, 4, '#e8f0ff'));
const flower = (s, c1 = '#ff8ac8', c2 = '#ffd0ec') => G(`scale(${s})`,
  Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45})`, S('M0 0C-16 -18 -12 -46 0 -54C12 -46 16 -18 0 0Z', i % 2 ? c1 : c2, { w: 3, s: 3 }))).join('') +
  S(E(0, 0, 14), '#ffe27a', { w: 3, s: 2, lc: '#fffbe0' }) + [0, 60, 120, 180, 240, 300].map(a => F(E(n(8 * Math.cos(rad(a))), n(8 * Math.sin(rad(a))), 2), '#c8882a')).join(''));
const thorn = c => S('M-18 -3L10 -3L22 0L10 3L-18 3Z', c || '#6a8a2a', { w: 2.5, s: 1.5, lc: '#b8e07a' }) + P('M-6 -3l3 -6l3 6ZM4 3l3 6l3 -6Z', '#4a7a2a', 2) + F(E(-16, 0, 4, 3), '#8ae04a', .7);
const shard = (c1, c2) => S('M-14 -8L10 -12L22 0L10 12L-14 8L-8 0Z', c1, { w: 3, s: 3, lc: c2, sc: dk(c1, .3) }) + F('M-4 -6L12 -8L18 0Z', '#fffbe0', .6);
const molten = shard('#d8452c', '#ffb02e') + crk('M-8 -4L0 2L8 -2L14 4');
function crk(d) { return L(d, 3, '#ffe27a') + L(d, 1.2, '#fffbe0'); }
const hammer = s => G(`scale(${s})`, aura(0, -40, 60, '#fffbe0', '#ffcf4a') + S('M-6 40L6 40L6 -20L-6 -20Z', '#ffe9a8', { s: 3, lc: '#fff', sc: '#e0a83a' }) +
  S('M-36 -52L36 -52C40 -52 42 -48 42 -44L42 -18C42 -14 40 -12 36 -12L-36 -12C-40 -12 -42 -14 -42 -18L-42 -44C-42 -48 -40 -52 -36 -52Z', '#ffcf4a', { s: 6, lc: '#fff3a0', sc: '#e08a2a' }) +
  S(star(0, -32, 12, 6, 8), '#fffbe0', { w: 2.5, s: 2 }) + L('M-36 -46L-36 -18M36 -46L36 -18', 3, '#fff3a0'));
const pillar = (c1, c2, h = 150) => {
  const id = 'xp' + Math.random().toString(36).slice(2, 7);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}" stop-opacity="0"/><stop offset=".5" stop-color="${c1}" stop-opacity=".85"/><stop offset="1" stop-color="${c2}" stop-opacity="1"/></linearGradient></defs>` +
    `<path d="M-26 -${h}C-30 -${n(h * .6)} -34 -${n(h * .3)} -30 0L30 0C34 -${n(h * .3)} 30 -${n(h * .6)} 26 -${h}Z" fill="url(#${id})"/>` + flame(-14, 0, h * .55, 16, '#ff5a2e', '#ffd24a') + flame(14, 0, h * .65, 18, '#ff3a2e', '#ffb02e') + flame(0, 0, h * .85, 20, '#ff8a2e', '#fffbe0') + F(E(0, 0, 40, 9), '#ffe27a', .7);
};
const cloud = (rx, ry, c = '#4a4a8a') => S(fluff(0, 0, rx, ry, 12, .22), c, { s: 7, lc: lt(c, .35), sc: dk(c, .4) });
const ring = (r, c, w = 10) => L(E(0, 0, r, r * .32), w + 5, O, .8) + L(E(0, 0, r, r * .32), w, c) + L(E(0, 0, r, r * .32), w * .3, '#fff', .9);

const ICON = {
  sunlance: () => aura(32, 32, 30, '#fffbe0', '#ffcf4a') + G('translate(32 34) rotate(-30)', spear(28)) + sparkle(14, 16, 5, '#fff3a0') + sparkle(52, 50, 4, '#fff3a0') + sparkle(48, 14, 3, '#fff'),
  verdict: () => fan(32, 54, 8, 26, 7, '#ffcf4a', 3) + G('translate(34 44) rotate(-20) scale(.46)', hammer(1)) + F(E(32, 56, 22, 5), '#fff3a0', .7),
  sunhalo: () => sun(32, 30, 11) + L(E(32, 30, 26, 9), 7, O) + L(E(32, 30, 26, 9), 4, '#ffcf4a') + L('M10 28C18 22 30 20 42 21', 1.6, '#fff') + sparkle(52, 50, 5, '#fff3a0') + sparkle(10, 50, 4, '#fff3a0'),
  cleaver: () => G('translate(26 44) rotate(28) scale(.9)', blade('#cfd4dc')) + [0, 1, 2].map(i => F(E(44 + i * 6, 46 + i * 5, 3, 4.4), '#e8321e')).join('') + L('M40 12C52 20 56 34 52 44', 4, '#ff4a3a', .8),
  skullsplit: () => aura(32, 46, 28, '#ffb02e', '#ff3a2e') + G('translate(34 40) rotate(-20) scale(.68)', blade('#e0e4ea')) + fan(32, 56, 4, 20, 7, '#ffcf4a', 3) + F(E(32, 58, 22, 4), O, .4),
  rampage: () => flame(12, 60, 34, 10, '#e8321e', '#ffb02e') + flame(52, 60, 34, 10, '#e8321e', '#ffb02e') + G('translate(22 36) rotate(-30) scale(.6)', blade()) + G('translate(42 36) rotate(30) scale(-.6 .6)', blade()) + L('M12 10C24 4 40 4 52 10', 4, '#ff4a3a'),
  falcon: () => aura(32, 30, 30, '#fff6e0', '#ffcf4a') + G('translate(30 30) rotate(24)', falconBird(.55)) + G('translate(18 52) rotate(-30) scale(.6)', S('M-26 -2L20 -2L20 2L-26 2Z', '#b0773f', { w: 2.5, s: 1 }) + P('M20 -6L30 0L20 6Z', '#dfe5ec', 2.5)),
  starpierce: () => F('M2 44L62 18L62 26L4 50Z', '#fff3a0', .55) + G('translate(32 34) rotate(-24)', S('M-28 -3L14 -3L14 3L-28 3Z', '#6a5ac8', { w: 2.5, s: 1.5 }) + S(star(20, 0, 11, 4.5), '#ffe27a', { w: 2.8, s: 2, lc: '#fffbe0' })) + sparkle(10, 18, 4) + sparkle(52, 52, 4),
  comet: () => F('M4 4L36 30L28 38Z', '#8ae8ff', .4) + F('M10 2L40 28L32 34Z', '#fffbe0', .5) + aura(40, 40, 22, '#fffbe0', '#4ac0ff') + S(E(40, 40, 11), '#bff4ff', { s: 4, lc: '#ffffff', sc: '#4a9ad8' }) + sparkle(18, 46, 4) + sparkle(54, 18, 3.5),
  thornvolley: () => [[14, 22, -12], [20, 36, -4], [16, 50, 6]].map(([x, y, r]) => G(`translate(${x + 18} ${y}) rotate(${r}) scale(1)`, thorn())).join('') + F(E(50, 40, 9, 6), '#8ae04a', .45) + F(E(54, 46, 4), '#b8f07a', .8),
  moonpack: () => aura(32, 32, 30, '#e8f0ff', '#6a7ae0') + S(E(46, 16, 9), '#fff6d0', { w: 2.5, s: 2 }) + F(E(50, 13, 7), '#6a7ae0') + G('translate(28 42) scale(.36)', wolf(1)),
  bloom: () => aura(32, 32, 30, '#fff0f8', '#ff8ac8') + G('translate(32 32) scale(.5)', flower(1)) + [[10, 12], [54, 14], [8, 52], [56, 50]].map(([x, y]) => F(E(x, y, 3), '#b8f07a')).join(''),
  magma: () => aura(32, 32, 28, '#ffe27a', '#ff5a2e') + G('translate(32 32) rotate(-30) scale(1.3)', molten) + flame(16, 54, 14, 5, '#ff5a2e', '#ffd24a') + flame(50, 54, 12, 5, '#ff5a2e', '#ffd24a'),
  firepillar: () => G('translate(32 62) scale(.38)', pillar('#ff8a2e', '#ff3a2e', 140)) + G('translate(12 62) scale(.22)', pillar('#ff8a2e', '#ff3a2e', 120)) + G('translate(52 62) scale(.24)', pillar('#ff8a2e', '#ff3a2e', 120)),
  cataclysm: () => F(E(32, 54, 28, 7), '#ff5a2e', .6) + flame(10, 58, 16, 6) + flame(54, 58, 18, 6) + G('translate(32 30)', aura(0, 0, 26, '#fffbe0', '#ff8a2e') + S(fluff(0, 0, 16, 16, 10, .2), '#ff6a2e', { s: 4, lc: '#ffd24a', sc: '#d8321e' }) + S(E(0, 0, 9), '#fff3a0', { w: 2, s: 2 })) + L('M50 6L40 16M58 14L46 22', 3, '#ffd24a'),
  arclance: () => aura(32, 32, 28, '#e8fbff', '#8ae8ff') + G('translate(28 36) rotate(-28)', spear(24, '#bff4ff')) + zap(jag(46, 22, 58, 8, 3, 3), .5) + zap(jag(46, 24, 60, 34, 3, 3, 2), .5),
  thunderclap: () => [26, 18, 10].map((r, i) => L(E(32, 40, r * 1.1, r * .45), 5 - i, ['#8ae8ff', '#bff4ff', '#fff'][i])).join('') + zap(jag(32, 2, 32, 40, 4, 5), .9) + F(E(32, 40, 6, 3), '#fffbe0'),
  stormcrown: () => G('translate(32 26)', cloud(24, 10, '#4a4a8a')) + S('M16 44L20 32L26 40L32 28L38 40L44 32L48 44Z', '#ffcf4a', { w: 3, s: 2, lc: '#fff3a0' }) + zap(jag(14, 30, 8, 58, 3, 3), .6) + zap(jag(50, 30, 56, 60, 3, 3, 2), .6) + F(E(32, 50, 14, 3), '#8ae8ff', .6)
};

const FX = {
  sunlance: aura(10, 0, 40, '#fffbe0', '#ffcf4a') + spear(48) + F('M-48 -1L-80 -1L-80 1L-48 1Z', '#fff3a0', .6) + sparkle(30, -14, 6, '#fff') + sparkle(-20, 12, 5, '#fff3a0'),
  sunSpark: aura(0, 0, 34, '#fffbe0', '#ffcf4a') + rays(0, 0, 10, 30, 8, '#ffcf4a', 4) + rays(0, 0, 8, 22, 8, '#fffbe0', 2, 22) + F(E(0, 0, 9), '#ffffff'),
  hammer: hammer(1),
  verdictRing: ring(70, '#ffcf4a', 9) + rays(0, 0, 30, 60, 10, '#fff3a0', 3),
  halo: aura(0, 0, 110, '#fffbe0', '#ffcf4a') + L(E(0, 0, 80, 26), 16, O, .7) + L(E(0, 0, 80, 26), 10, '#ffcf4a') + L(E(0, 0, 80, 26), 3, '#fffbe0') + rays(0, 0, 50, 104, 14, '#fff3a0', 4) + [[-70, -30], [74, -24], [0, -44], [-40, 30], [50, 30]].map(([x, y]) => sparkle(x, y, 9, '#fffbe0')).join(''),
  sunBeam: pillar('#fff3a0', '#ffcf4a', 320).replace(/#ff5a2e/g, '#ffcf4a').replace(/#ff3a2e/g, '#ffb02e').replace(/#ff8a2e/g, '#fff3a0'),
  gash: L('M-26 -40C4 -24 14 4 6 40', 14, O) + L('M-26 -40C4 -24 14 4 6 40', 9, '#ff4a3a') + L('M-20 -34C4 -20 10 0 6 26', 3, '#ffd0c8') + [[16, -10], [20, 10], [12, 28]].map(([x, y]) => F(E(x, y, 3.5, 5), '#e8321e')).join(''),
  axeSpin: blade('#e0e4ea'),
  crater: F(E(0, 0, 80, 16), O, .5) + fan(0, -4, 24, 96, 9, '#ffb02e', 6) + S(fluff(0, -6, 60, 18, 10, .25), '#a88a6a', { s: 5 }) + [[-60, -20], [-30, -40], [30, -44], [62, -22]].map(([x, y]) => S(`M${x} ${y}l8 -6l6 8l-8 6Z`, '#8a6a4a', { w: 2.5, s: 1.5 })).join(''),
  rampAura: aura(0, -60, 90, '#ff8a2e', '#e8321e') + [-40, -14, 14, 40].map((x, i) => flame(x, 0, 90 + (i % 2) * 40, 26, '#e8321e', '#ff9a2e')).join(''),
  falcon: falconBird(.9),
  falconArrow: S('M-30 -3L16 -3L16 3L-30 3Z', '#b0773f', { w: 2.5, s: 1 }) + P('M16 -7L30 0L16 7Z', '#ffe27a', 3) + P('M-30 -3L-38 -9L-34 0L-38 9L-30 3Z', '#fff4e0', 2.5) + F('M-60 -1.5L-30 -1.5L-30 1.5L-60 1.5Z', '#fff3a0', .5),
  feather: G('scale(1.4)', S('M0 -14C8 -8 8 8 0 14C-8 8 -8 -8 0 -14Z', '#d8a46a', { w: 2.5, s: 1.5, in: L('M0 -12L0 12', 1.4, '#6a4428') })),
  starArrow: aura(18, 0, 30, '#fffbe0', '#ffcf4a') + S('M-40 -3L12 -3L12 3L-40 3Z', '#6a5ac8', { w: 3, s: 1.5 }) + S(star(20, 0, 14, 6), '#ffe27a', { w: 3, s: 2, lc: '#fffbe0' }) + F('M-120 -6L-40 -3L-40 3L-120 6Z', '#fff3a0', .6),
  comet: F('M-150 -60L0 -12L0 12Z', '#8ae8ff', .35) + F('M-120 -40L0 -6L0 6Z', '#fffbe0', .6) + aura(0, 0, 50, '#fffbe0', '#4ac0ff') + S(fluff(0, 0, 24, 24, 10, .16), '#bff4ff', { s: 6, lc: '#ffffff', sc: '#4a9ad8' }) + F(E(-4, -4, 9), '#ffffff'),
  cometBlast: aura(0, 0, 110, '#fffbe0', '#4ac0ff') + S(fluff(0, 0, 70, 70, 14, .2), '#bff4ff', { s: 8, lc: '#fff', sc: '#4a9ad8' }) + S(fluff(0, 0, 40, 40, 10, .2), '#ffffff', { w: 0, s: 3 }) + rays(0, 0, 76, 110, 12, '#8ae8ff', 4),
  thorn: G('scale(1.6)', thorn()),
  poisonPuff: S(fluff(0, 0, 22, 16, 8, .25), '#8ae04a', { s: 4, lc: '#d0ff9a', sc: '#4a9a2a' }) + F(E(-6, -4, 4), '#d0ff9a', .8),
  wolf: aura(0, -10, 80, '#e8f0ff', '#6a7ae0') + wolf(1),
  flower: aura(0, 0, 110, '#fff0f8', '#ff8ac8') + flower(1.4),
  pollen: Array.from({ length: 9 }, (_, i) => F(E(n(Math.cos(i * 2.4) * (10 + i * 4)), n(Math.sin(i * 2.4) * (10 + i * 4)), 3 + (i % 3)), ['#ffe27a', '#b8f07a', '#ffd0ec'][i % 3])).join(''),
  poisonPop: S(fluff(0, 0, 40, 34, 10, .28), '#8ae04a', { s: 6, lc: '#e0ffb0', sc: '#3a8a2a' }) + S(fluff(0, 0, 20, 18, 8, .3), '#e0ffb0', { w: 0, s: 2 }) + [[-30, -34], [34, -28], [-38, 20], [36, 26]].map(([x, y]) => S(E(x, y, 6), '#8ae04a', { w: 2.5, s: 1.5 })).join(''),
  magma: aura(0, 0, 40, '#ffe27a', '#ff5a2e') + G('scale(1.9)', molten),
  ember: aura(0, 0, 30, '#ffe27a', '#ff5a2e') + S(E(0, 0, 12), '#ff8a2e', { w: 2.5, s: 2, lc: '#ffe27a' }),
  pillar: pillar('#ff8a2e', '#ff3a2e', 160),
  sun: aura(0, 0, 120, '#fffbe0', '#ff8a2e') + S(fluff(0, 0, 60, 60, 14, .18), '#ff6a2e', { s: 8, lc: '#ffd24a', sc: '#d8321e' }) + S(fluff(0, 0, 36, 36, 10, .18), '#ffd24a', { w: 3, s: 4, lc: '#fffbe0' }) + F(E(0, 0, 16), '#fffbe0'),
  scorch: F(E(0, 0, 120, 16), '#3a1a1e', .6) + [-80, -40, 0, 40, 80].map((x, i) => flame(x, 0, 40 + (i % 2) * 20, 14, '#ff5a2e', '#ffd24a')).join('') + F(E(0, 0, 100, 8), '#ff8a2e', .5),
  arcLance: G('scale(1.5)', aura(10, 0, 30, '#e8fbff', '#8ae8ff') + spear(40, '#bff4ff').replace(/#ffb02e/g, '#4ac0ff') + zap(jag(30, 0, 50, -14, 3, 3), .4) + zap(jag(30, 0, 50, 12, 3, 3, 2), .4)),
  clap: ring(90, '#8ae8ff', 10) + G('scale(.6)', ring(90, '#ffffff', 8)) + rays(0, 0, 40, 100, 10, '#bff4ff', 4),
  crown: aura(0, 0, 70, '#e8fbff', '#8ae8ff') + G('translate(0 -10)', cloud(70, 24, '#3e3e80')) + S('M-34 22L-26 4L-14 16L0 0L14 16L26 4L34 22Z', '#ffcf4a', { w: 3.5, s: 2, lc: '#fff3a0' }) + zap(jag(-50, 6, -58, 46, 3, 4), .6) + zap(jag(50, 6, 58, 46, 3, 4, 2), .6) + S(E(0, 16, 4), '#8ae8ff', { w: 2, s: 1 })
};

const RANGED = { falcon: 'x_falconArrow', thornvolley: 'x_thorn', magma: 'x_magma', arclance: 'x_arcLance' };
const CASTANIM = { sunhalo: 'leap', rampage: 'cast', comet: 'attack', bloom: 'cast', cataclysm: 'cast', stormcrown: 'cast' };

const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : 1]; };

const HIT = {
  sunlance: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.3, u => A.spr('x_sunSpark', x - 8, y, u, .35 + u * .3, 1 - u)); },
  cleaver: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.28, u => A.spr('x_gash', x - 16, y - 2, .2, .55 + u * .2, 1 - u)); },
  rampage: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.24, u => A.spr('x_gash', x - 12, y, -.4, .4 + u * .2, (1 - u) * .8)); },
  falcon: (A, d) => { const [x, y] = A.mpos(d.m); for (let i = 0; i < 3; i++) { const vx = (Math.random() - .5) * 60; A.addFx(.6, u => A.spr('x_feather', x + vx * u, y - 10 + u * 30, u * 4 + i, .5, 1 - u)); } },
  thornvolley: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.35, u => A.spr('x_poisonPuff', x, y - 6, 0, .3 + u * .3, 1 - u)); },
  magma: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.35, u => A.spr('x_ember', x, y, 0, .7 + u * .9, 1 - u)); },
  arclance: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.25, u => A.spr('s_spark', x, y, u * 3, .4 + u * .4, 1 - u)); }
};

const CORE = {
  verdict: (A, d) => { A.later(.05, () => A.addFx(.4, u => A.spr('x_hammer', A.HX + 210, -60 + u * 190, -.3 + u * .3, .55, Math.min(1, u * 4)))); },
  skullsplit: (A, d) => { const m = d.targets && d.targets.length ? d.targets.reduce((a, b) => b.hp > a.hp ? b : a) : d.m; const [x, y] = A.mpos(m); A.proj('x_axeSpin', A.HAND[0], A.HAND[1] - 20, x, y - 10, .4, 80, .55, 14); },
  starpierce: (A, d) => { const x0 = A.HX + 30; A.addFx(.45, u => A.spr('x_starArrow', x0 + u * 440, A.GY - 46, 0, .55, u > .85 ? (1 - u) / .15 : 1)); },
  moonpack: (A, d) => { for (let p = 0; p < 2; p++) A.addFx(.95, u => A.spr('x_wolf', A.HX - 20 + u * 470, A.GY - 6 - p * 18 - Math.abs(Math.sin(u * Math.PI * 4)) * 10, 0, .42, fade(u)), p * .35); },
  firepillar: (A, d) => { A.R.shake = Math.max(A.R.shake, .15); },
  thunderclap: (A, d) => { }
};

const CAST = {
  sunhalo: (A, d) => { A.addFx(1.2, (u, t) => A.spr('x_halo', A.HX, A.GY - 160, t * .4, .5 + Math.sin(u * Math.PI) * .1, fade(u, .15, .7))); },
  rampage: (A, d) => { A.R.shake = Math.max(A.R.shake, .3); A.addFx(.6, u => A.spr('x_rampAura', A.HX, A.GY, 0, .45 + u * .35, 1 - u)); A.addFx(8, (u, t) => { if (Math.floor(t * 5) % 2) return; A.spr('a_rageAura', A.HX, A.GY, 0, .32, .18 * fade(u, .05, .9)); }); },
  comet: (A, d) => { },
  bloom: (A, d) => { A.addFx(.5, u => A.spr('x_pollen', A.HX + 10, A.GY - 60 - u * 40, u * 2, .8 + u * .6, 1 - u)); },
  cataclysm: (A, d) => { A.addFx(.6, (u, t) => A.spr('x_sun', 300 - u * 40, -80 + u * 150, t * 2, .35 + u * .15, Math.min(1, u * 3))); },
  stormcrown: (A, d) => { }
};

const ADV = {
  sunlance: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.22, u => A.spr('x_sunlance', x - 50 + u * 40, y, 0, .55, 1 - u * u)); },
  falcon: (A, d) => { const [x, y] = A.mpos(d.m); A.addFx(.4, u => A.spr('x_falcon', x - 140 + u * 140, y - 140 + u * 130, .7 - u * .4, .45, fade(u, .2, .9))); },
  thornvolley: (A, d) => { const [x, y] = A.mpos(d.m); A.proj('x_thorn', A.HAND[0], A.HAND[1] + (Math.random() - .5) * 16, x, y, .18, 0, .7); },
  magmaSpread: (A, d) => { if (!d.from) return; const [x0, y0] = A.mpos(d.from), [x1, y1] = A.mpos(d.m); A.proj('x_ember', x0, y0, x1, y1, .3, 30, .8, 0, () => A.addFx(.3, u => A.spr('x_ember', x1, y1, 0, .8 + u, 1 - u))); },
  arclance: (A, d) => { const b = A.mpos(d.m), a = d.from ? A.mpos(d.from) : [b[0] - 60, b[1] - 10]; A.bolt([a, b], .3); },
  verdict: (A, d) => {
    A.R.shake = Math.max(A.R.shake, .55); A.flash('#fff6c0', .35);
    for (const m of d.targets || []) { const [x, , s] = spot(A, m); A.addFx(.7, u => A.spr('x_verdictRing', x, A.GY - 2, 0, (.2 + u * .25) * s, 1 - u)); A.addFx(.5, u => A.spr('x_sunSpark', x, A.GY - 40 * s, u, .5 * s, 1 - u)); }
  },
  skullsplit: (A, d) => { const [x] = A.mpos(d.m); A.later(.4, () => { A.R.shake = Math.max(A.R.shake, .6); A.addFx(.8, u => A.spr('x_crater', x, A.GY + 2, 0, .5 + u * .1, 1 - u * u)); A.boomAt(x, A.GY - 30, .9); }); },
  firepillar: (A, d) => { for (const m of d.targets || []) { const [x, , s] = spot(A, m); A.addFx(.45, u => A.spr('x_pillar', x, A.GY + 2, 0, (.3 + Math.min(1, u * 4) * .7) * .42 * s, fade(u, .15, .6), .42 * s)); } },
  thunderclap: (A, d) => {
    A.R.shake = Math.max(A.R.shake, .4); A.flash('#e8fbff', .25);
    A.addFx(.55, u => A.spr('x_clap', A.HX + 200, A.GY - 10, 0, .4 + u * 1.2, 1 - u));
    A.bolts((d.targets || []).slice(0, 5).map(m => A.mpos(m)[0]), .45);
  },
  sunhalo: (A, d) => {
    A.R.shake = Math.max(A.R.shake, .5); A.flash('#fff6c0', .4);
    const xs = [...new Set(A.foes().map(m => Math.round(A.mpos(m)[0])))].slice(0, 5);
    A.addFx(.8, u => { for (const x of xs) A.spr('x_sunBeam', x, A.GY, 0, .5, fade(u, .1, .5), .5); });
    A.addFx(8, (u, t) => A.spr('x_halo', A.HX, A.GY - 128, t * .3, .22, .55 * fade(u, .04, .92)));
  },
  comet: (A, d) => {
    const m = d.m, [x, y, s] = spot(A, m);
    A.addFx(.6, u => A.spr('x_comet', x + 220 * (1 - u), -80 + (y + 80) * u, .35, .5 * s, Math.min(1, u * 5)));
    A.later(.6, () => { A.R.shake = Math.max(A.R.shake, .7); A.flash('#e8fbff', .35); A.addFx(.6, u => A.spr('x_cometBlast', x, y, 0, (.3 + u * .5) * s, 1 - u * u)); A.boomAt(x, y, 1.1); });
  },
  bloom: (A, d) => {
    A.addFx(1.3, (u, t) => A.spr('x_flower', A.HX + 210, A.GY - 70, t * .5, .2 + Math.min(1, u * 3) * .35, fade(u, .1, .7)));
    for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.later(.25, () => A.addFx(.5, u => A.spr('x_poisonPop', x, y, 0, (.25 + u * .35) * s, 1 - u))); }
    A.R.shake = Math.max(A.R.shake, .35);
  },
  cataclysm: (A, d) => {
    A.R.shake = Math.max(A.R.shake, .9); A.flash('#ffd8a0', .5);
    A.addFx(.6, u => A.spr('x_sun', 260, A.GY - 40, 0, .5 + u * .6, 1 - u));
    A.addFx(4, (u, t) => A.spr('x_scorch', A.HX + 230, A.GY + 2, 0, .9 + Math.sin(t * 8) * .06, .75 * fade(u, .05, .8), 1.4));
  },
  stormcrown: (A, d) => { const dur = d.d || 8; A.addFx(dur, (u, t) => A.spr('x_crown', A.HX + 4, A.GY - 150 + Math.sin(t * 3) * 4, 0, .5, fade(u, .05, .92))); },
  crownBolt: (A, d) => { const [x, y] = A.mpos(d.m); A.bolts([x], .5); A.addFx(.25, u => A.spr('s_spark', x, y, u * 3, .35 + u * .4, 1 - u)); A.R.shake = Math.max(A.R.shake, .12); }
};

return { ICON, FX, RANGED, CASTANIM, HIT, CORE, CAST, ADV };
})();
