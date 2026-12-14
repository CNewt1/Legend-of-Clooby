const AdvArt = (() => {
const { S, E, F, L, P, G, fluff, star, eyeD, gem, aura, flame, sparkle } = Art.h;
const { O, dk, lt } = Art;
const n = v => +v.toFixed(1);

const axe = (red = '#d7dde5') => S('M-3.5 4L3.5 4L3.5 -52L-3.5 -52Z', '#8a5a3a', { w: 3.5, s: 2, in: L('M-3.5 -18H3.5M-3.5 -10H3.5', 2, '#5a3a2a') }) +
  S('M3 -50C18 -58 30 -44 27 -26C20 -31 11 -31 3 -28Z', red, { w: 3.5, s: 3, in: L('M8 -47C18 -50 24 -42 24 -31', 2, '#fff', .8) }) +
  S('M-3 -48C-10 -48 -14 -44 -15 -38C-10 -40 -6 -40 -3 -36Z', dk(red, .15), { w: 3, s: 2 });
const jag = (x0, y0, x1, y1, k, amp, seed = 1) => {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i < k; i++) { const u = i / k, s = ((i * 37 + seed * 13) % 7) / 6 - .5; d += `L${n(x0 + (x1 - x0) * u + s * amp * 2)} ${n(y0 + (y1 - y0) * u)}`; }
  return d + `L${x1} ${y1}`;
};
const zap = (d, w = 1) => L(d, 9 * w, O) + L(d, 5.5 * w, '#ffe27a') + L(d, 2 * w, '#fffbe0');
const arrow = (shaft = '#b0773f', head = '#dfe5ec', fl = '#ff5a4a') => Skills.FX.arrow.replace('#b0773f', shaft).replace('#dfe5ec', head).replace('#ff5a4a', fl);
const leaf = (x, y, r, c = '#6fcf5a') => S(`M${x} ${y}c${n(-r * .9)} ${n(-r * .3)} ${n(-r * 1.1)} ${n(-r * 1.3)} ${n(-r * .5)} ${n(-r * 1.7)}c${n(r * .6)} ${n(r * .4)} ${n(r * .8)} ${n(r * 1)} ${n(r * .5)} ${n(r * 1.7)}Z`, c, { w: 2.5, s: 2 });
const sunEmblem = (x, y, r) => S(star(x, y, r, r * .55, 8, 0), '#fff3a0', { w: 2.5, s: 2 }) + S(E(x, y, r * .45), '#ffb02e', { w: 2.5, s: 2, lc: '#ffe27a' });
const shieldD = (x, y, s) => `M${n(x - 18 * s)} ${n(y - 20 * s)}C${n(x - 8 * s)} ${n(y - 26 * s)} ${n(x + 8 * s)} ${n(y - 26 * s)} ${n(x + 18 * s)} ${n(y - 20 * s)}C${n(x + 20 * s)} ${n(y + 2 * s)} ${n(x + 14 * s)} ${n(y + 18 * s)} ${x} ${n(y + 26 * s)}C${n(x - 14 * s)} ${n(y + 18 * s)} ${n(x - 20 * s)} ${n(y + 2 * s)} ${n(x - 18 * s)} ${n(y - 20 * s)}Z`;
const antler = (x, y, dir, s) => L(`M${x} ${y}C${n(x + dir * 6 * s)} ${n(y - 10 * s)} ${n(x + dir * 4 * s)} ${n(y - 20 * s)} ${n(x + dir * 12 * s)} ${n(y - 30 * s)}M${n(x + dir * 5 * s)} ${n(y - 14 * s)}L${n(x + dir * 14 * s)} ${n(y - 18 * s)}M${n(x + dir * 7 * s)} ${n(y - 22 * s)}L${n(x + dir * 2 * s)} ${n(y - 32 * s)}`, 6 * s, O) +
  L(`M${x} ${y}C${n(x + dir * 6 * s)} ${n(y - 10 * s)} ${n(x + dir * 4 * s)} ${n(y - 20 * s)} ${n(x + dir * 12 * s)} ${n(y - 30 * s)}M${n(x + dir * 5 * s)} ${n(y - 14 * s)}L${n(x + dir * 14 * s)} ${n(y - 18 * s)}M${n(x + dir * 7 * s)} ${n(y - 22 * s)}L${n(x + dir * 2 * s)} ${n(y - 32 * s)}`, 3 * s, '#d8fff0');
const spiral = (cx, cy, rx, ry, turns, a0 = 0) => { let d = ''; const k = 40; for (let i = 0; i <= k; i++) { const u = i / k, a = a0 + u * turns * Math.PI * 2, r = .15 + u * .85; d += (i ? 'L' : 'M') + n(cx + Math.cos(a) * rx * r) + ' ' + n(cy + Math.sin(a) * ry * r); } return d; };
const bird = (s, c1 = '#ff7a2e', c2 = '#ffd24a') =>
  S(`M${-10 * s} ${-4 * s}C${-30 * s} ${-40 * s} ${-70 * s} ${-56 * s} ${-100 * s} ${-50 * s}C${-80 * s} ${-36 * s} ${-60 * s} ${-20 * s} ${-44 * s} ${-12 * s}C${-62 * s} ${-14 * s} ${-80 * s} ${-6 * s} ${-90 * s} ${4 * s}C${-60 * s} ${4 * s} ${-30 * s} ${4 * s} ${-10 * s} ${8 * s}Z`, c1, { w: 3.5 * Math.max(.6, s), s: 5 * s, lc: c2 }) +
  S(`M${-20 * s} ${6 * s}C${-50 * s} ${20 * s} ${-80 * s} ${40 * s} ${-108 * s} ${44 * s}C${-90 * s} ${30 * s} ${-74 * s} ${20 * s} ${-60 * s} ${14 * s}C${-80 * s} ${24 * s} ${-96 * s} ${26 * s} ${-110 * s} ${20 * s}C${-80 * s} ${8 * s} ${-50 * s} ${2 * s} ${-20 * s} ${0}Z`, '#ff4a2e', { w: 3 * Math.max(.6, s), s: 4 * s, lc: '#ffb02e' }) +
  S(`M${-40 * s} ${2 * s}C${-30 * s} ${-14 * s} ${10 * s} ${-18 * s} ${30 * s} ${-10 * s}C${44 * s} ${-6 * s} ${52 * s} ${0} ${56 * s} ${4 * s}C${44 * s} ${8 * s} ${30 * s} ${14 * s} ${10 * s} ${16 * s}C${-10 * s} ${18 * s} ${-30 * s} ${14 * s} ${-40 * s} ${2 * s}Z`, c1, { w: 3.5 * Math.max(.6, s), s: 5 * s, lc: c2 }) +
  S(`M${-4 * s} ${-6 * s}C${10 * s} ${-44 * s} ${40 * s} ${-64 * s} ${64 * s} ${-62 * s}C${50 * s} ${-50 * s} ${40 * s} ${-34 * s} ${34 * s} ${-20 * s}C${48 * s} ${-30 * s} ${60 * s} ${-32 * s} ${70 * s} ${-28 * s}C${50 * s} ${-14 * s} ${30 * s} ${-6 * s} ${10 * s} ${0}Z`, c2, { w: 3.5 * Math.max(.6, s), s: 5 * s, lc: '#fff3c0', sc: '#ff9a2e' }) +
  P(`M${54 * s} ${-2 * s}L${68 * s} ${3 * s}L${54 * s} ${8 * s}Z`, '#ffe27a', 2.5 * Math.max(.6, s)) +
  eyeD(44 * s, 0, 3 * s, 3.4 * s) +
  S(`M${36 * s} ${-12 * s}C${40 * s} ${-24 * s} ${34 * s} ${-30 * s} ${30 * s} ${-32 * s}C${34 * s} ${-24 * s} ${30 * s} ${-18 * s} ${30 * s} ${-12 * s}Z`, '#ffd24a', { w: 2.5 * Math.max(.6, s), s: 2 * s });
const stagHead = s => {
  let o = antler(-8 * s, -18 * s, -1, s) + antler(8 * s, -18 * s, 1, s);
  o += S(`M${-14 * s} ${-20 * s}C${-6 * s} ${-26 * s} ${6 * s} ${-26 * s} ${14 * s} ${-20 * s}C${16 * s} ${-6 * s} ${10 * s} ${10 * s} ${4 * s} ${20 * s}C${2 * s} ${24 * s} ${-2 * s} ${24 * s} ${-4 * s} ${20 * s}C${-10 * s} ${10 * s} ${-16 * s} ${-6 * s} ${-14 * s} ${-20 * s}Z`, '#8af0d0', { w: 3.5 * Math.max(.7, s), s: 4 * s, lc: '#e8fff8' });
  o += S(`M${-14 * s} ${-18 * s}C${-24 * s} ${-24 * s} ${-30 * s} ${-20 * s} ${-30 * s} ${-14 * s}C${-24 * s} ${-12 * s} ${-18 * s} ${-12 * s} ${-13 * s} ${-12 * s}Z`, '#6ae0c0', { w: 3 * Math.max(.7, s), s: 2 * s });
  o += S(`M${14 * s} ${-18 * s}C${24 * s} ${-24 * s} ${30 * s} ${-20 * s} ${30 * s} ${-14 * s}C${24 * s} ${-12 * s} ${18 * s} ${-12 * s} ${13 * s} ${-12 * s}Z`, '#6ae0c0', { w: 3 * Math.max(.7, s), s: 2 * s });
  o += eyeD(-6 * s, -6 * s, 2.6 * s, 3 * s) + eyeD(6 * s, -6 * s, 2.6 * s, 3 * s) + F(E(0, 17 * s, 3.5 * s, 2.6 * s), O);
  return o;
};

const ICON = {
  smite: () => aura(32, 28, 30, '#fff6c0', '#ffb02e') + [[14, 20], [48, 16], [50, 44]].map(([x, y]) => sparkle(x, y, 5, '#fff3a0')).join('') +
    flame(20, 58, 22, 9, '#ff9a2e', '#ffe27a') + flame(44, 58, 18, 8, '#ff9a2e', '#ffe27a') + G('translate(24 58) rotate(32) scale(.74)', Art.sword(4)),
  aegis: () => [[4, 22, 12, 26], [2, 34, 12, 34], [4, 46, 12, 42]].map(([a, b, c, d]) => L(`M${a} ${b}L${c} ${d}`, 3.5, '#fff3a0')).join('') +
    S(shieldD(36, 32, 1.05), '#ffcf4a', { s: 5, sc: '#e08a2a', lc: '#fff3b0', in: L(shieldD(36, 32, .8), 2.5, '#fff', .6) }) + sunEmblem(36, 30, 11),
  dawn: () => F('M20 -2L44 -2L40 66L24 66Z', '#fff6c0', .55) + F('M27 -2L37 -2L35 66L29 66Z', '#ffffff', .8) + aura(32, 10, 22, '#ffffff', '#ffd84a') +
    G('translate(32 60) scale(.6)', Art.sword(4)) + sparkle(14, 18, 4) + sparkle(50, 26, 4) + sparkle(48, 8, 3),
  maul: () => [0, 1, 2].map(i => L(`M${10 + i * 5} ${50 - i * 12}C${6 + i * 5} ${36 - i * 12} ${12 + i * 4} ${24 - i * 10} ${22 + i * 2} ${16 - i * 6}`, 4 - i * .6, '#ff4a3a', .85)).join('') +
    G('translate(30 56) rotate(35) scale(.9)', axe()) + sparkle(54, 18, 4, '#ffb0a0'),
  whirl: () => L('M10 22A25 25 0 0 1 46 9', 8, O) + L('M10 22A25 25 0 0 1 46 9', 4.5, '#ffb0a0') + L('M54 42A25 25 0 0 1 18 55', 8, O) + L('M54 42A25 25 0 0 1 18 55', 4.5, '#ffb0a0') +
    P('M46 9L52 3L52 14Z', '#ffb0a0', 2.5) + P('M18 55L12 61L12 50Z', '#ffb0a0', 2.5) + L('M6 34A26 26 0 0 0 12 46', 3, '#ff4a3a') + L('M58 30A26 26 0 0 0 52 18', 3, '#ff4a3a') +
    G('translate(32 32) rotate(-50) translate(0 22) scale(.78)', axe()),
  rage: () => flame(14, 58, 40, 12, '#ff3a2e', '#ffb02e') + flame(50, 58, 40, 12, '#ff3a2e', '#ffb02e') + flame(32, 26, 26, 12, '#ff3a2e', '#ffb02e') +
    S(E(32, 38, 20, 18), '#e8463a', { s: 5, lc: '#ff8a7a' }) + P('M18 26L30 32L28 35L17 30Z', O, 2) + P('M46 26L34 32L36 35L47 30Z', O, 2) +
    F(E(25, 35, 3, 2.4), '#ffe27a') + F(E(39, 35, 3, 2.4), '#ffe27a') +
    P('M22 44C26 52 38 52 42 44C36 48 28 48 22 44Z', '#3a1018', 2.5) + F('M25 45L27 49L29 46Z', '#fff') + F('M39 45L37 49L35 46Z', '#fff') +
    S('M12 22L18 12L22 24Z', '#f2e6d6', { w: 2.5, s: 1.5 }) + S('M52 22L46 12L42 24Z', '#f2e6d6', { w: 2.5, s: 1.5 }),
  snipe: () => G('translate(36 40) rotate(-24) scale(.82)', arrow('#ffd84a', '#fff', '#ffb02e')) +
    S(E(24, 24, 15), '#3a4a6a', { s: 3 }) + S(E(24, 24, 11), '#bfefff', { w: 2.5, s: 3, lc: '#ffffff' }) +
    L('M24 15V33M15 24H33', 2, '#ff4a3a') + F(E(24, 24, 2), '#ff4a3a') + L('M14 12C18 9 22 9 26 10', 2, '#fff', .9),
  mark: () => G('translate(30 38) rotate(-30) scale(.86)', arrow('#b0773f', '#ffe27a')) + L(E(40, 24, 14), 7, O) + L(E(40, 24, 14), 4, '#ff4a4a') + L(E(40, 24, 6), 3.5, '#ff4a4a') +
    [[40, 4, 40, 12], [40, 36, 40, 44], [20, 24, 28, 24], [52, 24, 60, 24]].map(([a, b, c, d]) => L(`M${a} ${b}L${c} ${d}`, 6, O) + L(`M${a} ${b}L${c} ${d}`, 3, '#ff4a4a')).join(''),
  volley: () => [[12, 8], [28, 2], [44, 10], [20, 26], [38, 22], [54, 28], [30, 40], [46, 42]].map(([x, y], i) => G(`translate(${x} ${y + 8}) rotate(66) scale(.38)`, arrow(i % 2 ? '#ffd84a' : '#b0773f'))).join('') +
    L('M4 58C20 54 44 54 60 58', 3, '#7a4a2a'),
  vine: () => G('translate(32 32) rotate(-30) scale(.9)', arrow('#5a8a2a', '#c8f08a', '#4caf4a') + L('M-30 -6C-22 6 -16 -8 -8 4C0 14 6 -6 14 4', 5, O) + L('M-30 -6C-22 6 -16 -8 -8 4C0 14 6 -6 14 4', 2.5, '#6fcf5a') +
    leaf(-18, -2, 8) + leaf(4, 8, 8, '#8adf5a') + [[-24, 2], [-12, -6], [8, 0]].map(([x, y]) => P(`M${x} ${y}l3 -6l2 6Z`, '#fff1d6', 1.5)).join('')),
  stag: () => aura(32, 30, 30, '#e8fff8', '#4ae2b0') + G('translate(32 38) scale(1)', stagHead(1)) + sparkle(10, 46, 4) + sparkle(54, 46, 3.5),
  grove: () => L('M2 58C20 54 44 54 62 58', 3, '#7a4a2a') + [[12, 58, -8], [32, 58, 0], [52, 58, 8]].map(([x, y, r], i) =>
    S(`M${x - 5} ${y}C${x - 6} ${y - 18} ${x + r - 2} ${y - 30} ${x + r} ${y - 40 + i % 2 * 6}C${x + r + 4} ${y - 28} ${x + 5} ${y - 16} ${x + 5} ${y}Z`, '#8a5a3a', { w: 3, s: 3, lc: '#c08a5a' })).join('') +
    [[10, 30], [26, 20], [40, 16], [54, 28], [32, 34]].map(([x, y], i) => leaf(x, y, 7 + i % 2 * 2, i % 2 ? '#8adf5a' : '#5fc04a')).join('') +
    [[20, 46], [44, 44]].map(([x, y]) => P(`M${x} ${y}l-6 -2l4 -3Z`, '#fff1d6', 1.5)).join(''),
  scorch: () => G('translate(46 36) rotate(-110) scale(1.6)', flame(0, 8, 30, 13, '#e8321e', '#ff9a2e')) + G('translate(46 36) rotate(-110) scale(1.05)', flame(0, 8, 28, 11, '#ff8a2e', '#ffe27a')) +
    S(fluff(46, 34, 12, 12, 7, .15), '#ffe27a', { w: 3.5, s: 3, sc: '#ff8a2e', lc: '#fffbe0' }) + F(E(48, 32, 4), '#fff') +
    [[12, 50], [20, 58], [6, 40]].map(([x, y]) => P(E(x, y, 3), '#ffb02e', 2)).join(''),
  pyre: () => S(fluff(32, 34, 27, 25, 11, .2), '#ff6a2e', { s: 6, sc: '#d83a1e', lc: '#ffb02e' }) + S(fluff(32, 34, 16, 14, 8, .18, 12), '#ffd24a', { w: 3, s: 4, lc: '#fffbe0' }) +
    S(star(32, 34, 8, 3.5, 6, 0), '#fffbe0', { w: 0, s: 0 }) + [[8, 10], [56, 12], [52, 58]].map(([x, y]) => flame(x, y + 6, 12, 5, '#ff5a2e', '#ffd24a')).join(''),
  phoenix: () => aura(32, 32, 30, '#fff3c0', '#ff7a2e') + G('translate(32 36) scale(.36)', bird(1)),
  jolt: () => aura(32, 32, 30, '#fffbe0', '#8ae8ff') + S(E(32, 32, 14), '#8ae8ff', { s: 4, lc: '#e8fbff' }) + zap(jag(32, 32, 6, 10, 3, 4), .6) + zap(jag(32, 32, 58, 14, 3, 4, 2), .6) + zap(jag(32, 32, 50, 58, 3, 4, 3), .6) + zap(jag(32, 32, 8, 52, 3, 4, 4), .6) +
    S(E(32, 32, 7), '#fffbe0', { w: 2.5, s: 2 }),
  tempest: () => zap(jag(20, 30, 14, 60, 4, 5), .8) + zap(jag(42, 30, 48, 62, 4, 5, 3), .8) + S(fluff(32, 22, 26, 13, 9, .2), '#6a5a8a', { s: 5, lc: '#a89ac8', sc: '#3e3058' }) +
    F(E(24, 18, 6, 3), '#c8bce0', .7) + F('M30 52C36 46 40 52 46 46', '#8ae8ff', .9),
  eye: () => L(spiral(32, 30, 30, 22, 2.2), 6, O) + L(spiral(32, 30, 30, 22, 2.2), 3.5, '#a07ae0') + L(spiral(32, 30, 22, 16, 1.6, 2), 2.5, '#8ae8ff') +
    F(E(32, 30, 6, 5), '#fffbe0') + zap(jag(32, 28, 30, 64, 4, 5, 2), 1),
};

const pillar = (() => {
  const id = 'dp' + Math.random().toString(36).slice(2, 7);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0" stop-opacity=".2"/><stop offset=".6" stop-color="#ffe27a" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c0" stop-opacity=".85"/></linearGradient></defs>` +
    `<path d="M-50 -440L50 -440L56 0L-56 0Z" fill="url(#${id})"/>` + F('M-18 -440L18 -440L22 0L-22 0Z', '#ffffff', .75) + F(E(0, 0, 70, 14), '#fff3a0', .55) + F(E(0, 0, 40, 8), '#ffffff', .8) +
    [[-30, -80], [26, -150], [-20, -240], [32, -320], [-34, -380], [10, -60]].map(([x, y]) => sparkle(x, y, 9, '#fffbe0')).join('');
})();
const lightning = (() => {
  const d = jag(0, -300, 0, 0, 9, 14, 5), b1 = jag(4, -200, 40, -150, 3, 6, 2), b2 = jag(-6, -110, -36, -70, 3, 6, 4);
  return zap(b1, .8) + zap(b2, .8) + L(d, 16, O) + L(d, 10, '#ffe27a') + L(d, 4, '#ffffff') + aura(0, -4, 34, '#fffbe0', '#ffe27a');
})();

const FX = {
  sunSlash: '<path d="M-10 -46C26 -36 40 -4 26 36C30 0 18 -26 -10 -46Z" fill="#fff6c0" stroke="#2b1d2f" stroke-width="3" stroke-linejoin="round"/><path d="M-4 -38C20 -28 30 -4 22 24" fill="none" stroke="#ffb02e" stroke-width="3.5" stroke-linecap="round"/>' + sparkle(30, -30, 7, '#fff3a0') + sparkle(36, 18, 5, '#fff3a0'),
  holyWard: F(E(0, 0, 60, 80), '#ffe27a', .16) + L(E(0, 0, 62, 82), 10, O) + L(E(0, 0, 62, 82), 6, '#ffcf4a') + L(E(0, 0, 62, 82), 2, '#fff6c0') + L('M-40 -54C-30 -66 -14 -72 0 -72', 4, '#fff', .8) +
    [[-46, -40], [50, -24], [-40, 50], [44, 52], [0, -84]].map(([x, y]) => sparkle(x, y, 9, '#fff3a0')).join(''),
  aegisShield: aura(0, 0, 60, '#fff6c0', '#ffb02e') + S(shieldD(0, 0, 1.75), '#ffcf4a', { s: 7, sc: '#e08a2a', lc: '#fff3b0', in: L(shieldD(0, 0, 1.4), 3, '#fff', .6) }) + sunEmblem(0, -4, 18),
  dawnPillar: pillar,
  whirl: L(E(0, 0, 64), 12, O, .9) + L(E(0, 0, 64), 7, '#ffd0c8', .9) + [0, 120, 240].map(a => G(`rotate(${a})`, L('M0 -64A64 64 0 0 1 55 -32', 6, '#ff4a3a') + L('M-10 -52A52 52 0 0 1 40 -32', 3, '#ffffff', .9))).join('') +
    [45, 165, 285].map(a => G(`rotate(${a}) translate(0 -66) rotate(90) scale(.55)`, P('M0 -12L22 0L0 12L6 0Z', '#e6eef5', 3))).join(''),
  rageAura: aura(0, -60, 80, '#ffb02e', '#ff3a2e') + flame(-38, 0, 96, 30, '#e8321e', '#ff8a2e') + flame(40, 0, 100, 30, '#e8321e', '#ff8a2e') + flame(-16, 0, 136, 34, '#ff5a2e', '#ffd24a') + flame(18, 0, 124, 32, '#ff5a2e', '#ffd24a'),
  deadeyeArrow: aura(0, 0, 30, '#fffbe0', '#ffd84a') + F('M-50 -5L0 -2L0 2L-50 5Z', '#fff3a0', .7) + G('scale(1.05)', arrow('#ffd84a', '#ffffff', '#ffb02e')),
  markReticle: L(E(0, 0, 26), 9, O) + L(E(0, 0, 26), 5, '#ff4a4a') + L(E(0, 0, 10), 6, O) + L(E(0, 0, 10), 3, '#ff4a4a') +
    [0, 90, 180, 270].map(a => G(`rotate(${a})`, P('M-5 -40L5 -40L0 -26Z', '#ff4a4a', 2.5))).join(''),
  vineArrow: arrow('#5a8a2a', '#c8f08a', '#4caf4a') + L('M-30 -5C-22 7 -16 -7 -8 5C0 13 6 -5 14 4', 5, O) + L('M-30 -5C-22 7 -16 -7 -8 5C0 13 6 -5 14 4', 2.5, '#6fcf5a') + leaf(-18, -2, 8) + leaf(4, 8, 8, '#8adf5a'),
  stag: (() => {
    const c = '#8af0d0', sh = { w: 3.5, s: 4, lc: '#e8fff8', sc: '#4ac0a0' };
    const legs = [[-46, -50, -64, -4], [-30, -50, -20, 0], [30, -50, 50, -6], [46, -50, 34, 0]].map(([x, y, x2, y2]) => L(`M${x} ${y}L${n((x + x2) / 2)} ${n((y + y2) / 2 - 4)}L${x2} ${y2}`, 11, O) + L(`M${x} ${y}L${n((x + x2) / 2)} ${n((y + y2) / 2 - 4)}L${x2} ${y2}`, 6, c)).join('');
    return aura(0, -60, 90, '#e8fff8', '#4ae2b0') + legs + S('M-60 -70C-56 -86 -30 -92 0 -90C30 -90 52 -86 58 -70C60 -54 46 -44 20 -44L-30 -44C-50 -44 -62 -54 -60 -70Z', c, sh) +
      S('M-60 -76C-70 -84 -74 -78 -70 -70Z', c, { w: 3, s: 2 }) + S('M36 -86C46 -100 56 -112 66 -118C78 -110 82 -98 76 -84C66 -74 50 -72 36 -86Z', c, sh) +
      G('translate(80 -112) rotate(74) scale(1.2)', stagHead(1)) + [[-40, -20], [10, -110], [60, -30], [-70, -100]].map(([x, y]) => sparkle(x, y, 8, '#e8fff8')).join('');
  })(),
  roots: [[-36, -14, 60], [-12, 4, 80], [12, -4, 72], [36, 12, 56]].map(([x, r, h]) =>
    S(`M${x - 9} 0C${x - 10} ${-h * .4} ${x + r - 4} ${-h * .7} ${x + r} ${-h}C${x + r + 6} ${-h * .65} ${x + 9} ${-h * .4} ${x + 9} 0Z`, '#8a5a3a', { w: 3.5, s: 4, lc: '#c08a5a' })).join('') +
    [[-30, -46], [-8, -66], [18, -58], [40, -42]].map(([x, y], i) => leaf(x, y, 10, i % 2 ? '#8adf5a' : '#5fc04a')).join('') +
    [[-24, -24], [0, -40], [24, -30], [42, -18]].map(([x, y]) => P(`M${x} ${y}l-8 -3l5 -5Z`, '#fff1d6', 2)).join('') + F(E(0, 0, 54, 8), '#5a3a2a', .5),
  firebolt: G('translate(14 0) rotate(-90) scale(1.5)', flame(0, 8, 34, 12, '#e8321e', '#ff9a2e')) + G('translate(14 0) rotate(-90)', flame(0, 8, 34, 11, '#ff8a2e', '#ffe27a')) + S(fluff(14, 0, 12, 12, 7, .15), '#ffe27a', { w: 3.5, s: 3, sc: '#ff8a2e', lc: '#fffbe0' }) + F(E(16, -2, 4.5), '#fff'),
  pyreBurst: S(fluff(0, 0, 76, 76, 13, .16), '#ff6a2e', { s: 9, sc: '#d83a1e', lc: '#ffb02e' }) + S(fluff(0, 0, 46, 46, 10, .18, 10), '#ffd24a', { w: 3, s: 5, lc: '#fffbe0' }) +
    F(E(0, 0, 20), '#fffbe0', .9) + [0, 60, 120, 180, 240, 300].map(a => G(`rotate(${a}) translate(0 -84)`, flame(0, 10, 26, 9, '#ff5a2e', '#ffd24a'))).join(''),
  phoenix: aura(0, 0, 100, '#fff3c0', '#ff7a2e') + bird(1),
  joltOrb: aura(0, 0, 24, '#fffbe0', '#8ae8ff') + S(E(0, 0, 11), '#8ae8ff', { w: 3, s: 3, lc: '#e8fbff' }) + zap(jag(0, 0, -18, -10, 3, 3), .5) + zap(jag(0, 0, 16, -12, 3, 3, 2), .5) + zap(jag(0, 0, 10, 16, 3, 3, 3), .5) + F(E(0, 0, 5), '#fffbe0'),
  stormCloud: S(fluff(0, 0, 88, 36, 12, .2), '#5a4a78', { s: 8, lc: '#8a7aa8', sc: '#2e2444' }) + S(fluff(-20, -8, 40, 16, 8, .2), '#6a5a8a', { w: 0, s: 4, lc: '#a89ac8' }) +
    F('M-50 26C-40 20 -30 28 -20 22', '#8ae8ff', .7) + F(E(30, -14, 14, 6), '#c8bce0', .4),
  lightning,
  eyeStorm: aura(0, 0, 120, '#d8c8ff', '#6a4ab0') + L(spiral(0, 0, 120, 64, 2.4), 12, O) + L(spiral(0, 0, 120, 64, 2.4), 7, '#8a6ad0') + L(spiral(0, 0, 100, 52, 2, 2.5), 4, '#8ae8ff') +
    L(spiral(0, 0, 70, 36, 1.6, 4), 3, '#e8e0ff', .9) + F(E(0, 0, 20, 12), '#fffbe0') + F(E(0, 0, 10, 6), '#8ae8ff')
};

return { ICON, FX };
})();
