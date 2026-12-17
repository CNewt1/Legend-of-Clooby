(() => {
const { S, E, F, L, P, G, fluff, star, aura, flame, sparkle } = Art.h;
const { O, dk, lt } = Art;
const n = v => +v.toFixed(1);
const rad = a => a * Math.PI / 180;
const jag = (x0, y0, x1, y1, k, amp, seed = 1) => {
  let d = `M${x0} ${y0}`;
  for (let i = 1; i < k; i++) { const u = i / k, s = ((i * 37 + seed * 13) % 7) / 6 - .5; d += `L${n(x0 + (x1 - x0) * u + s * amp * 2)} ${n(y0 + (y1 - y0) * u)}`; }
  return d + `L${x1} ${y1}`;
};
const zap = (d, w = 1, c = '#bfe8ff') => L(d, 9 * w, O) + L(d, 5.5 * w, c) + L(d, 2 * w, '#ffffff');
const rays = (cx, cy, r0, r1, k, c, w = 3, a0 = 0) => Array.from({ length: k }, (_, i) => { const a = rad(a0 + i * 360 / k); return L(`M${n(cx + r0 * Math.cos(a))} ${n(cy + r0 * Math.sin(a))}L${n(cx + r1 * Math.cos(a))} ${n(cy + r1 * Math.sin(a))}`, w, c); }).join('');
const ring = (r, c, w = 10, sq = .32) => L(E(0, 0, r, r * sq), w + 5, O, .8) + L(E(0, 0, r, r * sq), w, c) + L(E(0, 0, r, r * sq), w * .3, '#fff', .9);
const halo = (x, y, r) => aura(x, y, r, '#ffffff', '#ffe680');
const glint = (pts, c = '#fffbe0') => pts.map(([x, y, r]) => sparkle(x, y, r, c)).join('');
const beam = (c1, c2, h = 300, w = 30) => {
  const id = 'rb' + Math.random().toString(36).slice(2, 7);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}" stop-opacity="0"/><stop offset=".45" stop-color="${c1}" stop-opacity=".8"/><stop offset="1" stop-color="#ffffff" stop-opacity="1"/></linearGradient></defs>` +
    `<path d="M${-w} -${h}L${w} -${h}L${n(w * .7)} 0L${n(-w * .7)} 0Z" fill="url(#${id})"/>` + `<path d="M${n(-w * .25)} -${h}L${n(w * .25)} -${h}L${n(w * .15)} 0L${n(-w * .15)} 0Z" fill="#ffffff" opacity=".8"/>`;
};

const SUN = '#ffd34d', SUN2 = '#ff8a2e', SUNW = '#fff6c8', EMB = '#ff4a1e';
const sunDisc = (x, y, r) => aura(x, y, r * 2.1, SUNW, SUN) + S(star(x, y, r * 1.45, r * 1.05, 14, 0), SUN, { w: 2.5, s: 2, lc: '#fff3a0' }) + S(E(x, y, r), '#fff3a0', { w: 2.5, s: 2, lc: '#ffffff', sc: '#ffb02e' });
const wing = (s, c1, c2) => G(`scale(${s})`,
  S('M0 0C-20 -40 -70 -70 -130 -60C-110 -48 -100 -40 -96 -30C-118 -30 -132 -20 -140 -6C-118 -10 -100 -6 -90 0C-110 4 -120 16 -124 28C-96 16 -60 12 0 14Z', c1, { s: 6, lc: c2, sc: dk(c1, .3) }) +
  L('M-20 -10C-50 -30 -80 -40 -110 -44M-20 0C-56 -10 -90 -12 -120 -8M-20 8C-50 10 -80 16 -104 22', 3, c2, .9));
const phoenix = s => G(`scale(${s})`,
  aura(0, 0, 150, SUNW, SUN2) +
  G('translate(-6 -4)', wing(1, '#ff7a2e', '#ffe27a')) + G('translate(6 -4) scale(-1 1)', wing(1, '#ff7a2e', '#ffe27a')) +
  flame(-30, 70, 80, 18, EMB, SUN) + flame(0, 84, 100, 20, EMB, '#ffe27a') + flame(30, 70, 80, 18, EMB, SUN) +
  S('M-22 10C-24 -18 -12 -34 0 -36C12 -34 24 -18 22 10C14 30 -14 30 -22 10Z', '#ffb02e', { s: 5, lc: '#fff3a0', sc: '#e0542a' }) +
  S('M-10 -30C-12 -50 -2 -62 10 -60C22 -58 26 -44 18 -32C10 -26 -2 -24 -10 -30Z', '#ffcf4a', { s: 4, lc: '#fffbe0', sc: '#e07a2a' }) +
  P('M18 -48L38 -42L18 -36Z', '#fff3a0', 3) + F(E(10, -46, 3, 3.4), O) + F(E(11, -47, 1.2), '#ffffff') +
  [-14, -4, 6].map((x, i) => S(`M${x} -58C${x - 6} -76 ${x + 2} -88 ${x + 10} -92C${x + 8} -78 ${x + 10} -68 ${x + 6} -58Z`, i === 1 ? '#fff3a0' : '#ffcf4a', { w: 2.5, s: 1.5 })).join('') +
  glint([[-60, -60, 7], [64, -50, 6], [0, -110, 8]]));
const flare = aura(0, 0, 46, SUNW, SUN2) + F('M-90 -8L-10 -14L-10 14L-90 8Z', '#ffcf4a', .45) + F('M-60 -4L-10 -7L-10 7L-60 4Z', '#fffbe0', .7) +
  G('translate(-4 0) rotate(-90)', flame(0, 0, 44, 12, EMB, SUN)) + S(E(4, 0, 15), '#ffcf4a', { s: 4, lc: '#ffffff', sc: '#ff7a2e' }) + F(E(6, -2, 6), '#ffffff') + rays(4, 0, 20, 34, 8, '#fff3a0', 2.5);
const sunburst = aura(0, 0, 120, SUNW, SUN2) + rays(0, 0, 50, 116, 16, SUN, 6) + rays(0, 0, 40, 92, 16, '#fffbe0', 2.5, 11) +
  S(fluff(0, 0, 54, 54, 14, .2), '#ff7a2e', { s: 7, lc: SUN, sc: '#d8321e' }) + S(fluff(0, 0, 32, 32, 10, .2), SUN, { w: 3, s: 3, lc: '#fffbe0' }) + F(E(0, 0, 14), '#ffffff');
const flameRing = ring(110, SUN, 12, .3) + [-90, -50, 0, 50, 90].map((x, i) => flame(x, n(Math.abs(x) * -.04 + 10), 44 + (i % 2) * 20, 14, EMB, SUN)).join('') + L(E(0, 0, 112, 34), 2, '#ffffff', .8);
const ashes = Array.from({ length: 12 }, (_, i) => { const a = i * 2.4, r = 14 + i * 7; return F(E(n(Math.cos(a) * r), n(Math.sin(a) * r * .7), 3 + (i % 3)), ['#ffcf4a', '#ff7a2e', '#fffbe0'][i % 3]); }).join('');

const STV = '#7a5ae0', STB = '#bfe8ff', STD = '#2e2a5a';
const stormCloud = (rx, ry) => S(fluff(0, 0, rx, ry, 14, .22), '#4a3e8a', { s: 7, lc: '#8a7ae0', sc: STD });
const crown = s => G(`scale(${s})`, S('M-40 22L-32 -6L-18 10L0 -16L18 10L32 -6L40 22Z', '#ffcf4a', { w: 3.5, s: 3, lc: '#fff3a0', sc: '#d89a2a' }) +
  [[-32, -6], [0, -16], [32, -6]].map(([x, y]) => S(E(x, y, 4.5), '#bfe8ff', { w: 2.5, s: 1.5, lc: '#ffffff' })).join('') + L('M-38 16L38 16', 3, '#fff3a0'));
const arcOrb = aura(0, 0, 40, '#ffffff', STB) + F('M-70 -5L-8 -10L-8 10L-70 5Z', STB, .45) + S(E(0, 0, 13), '#e8f6ff', { s: 4, lc: '#ffffff', sc: STV }) +
  zap(jag(-4, -4, 26, -18, 3, 3), .35) + zap(jag(-2, 4, 28, 16, 3, 3, 2), .35) + zap(jag(-6, 0, -30, 14, 3, 3, 3), .3) + sparkle(12, -12, 6, '#fffbe0');
const thunderbolt = aura(0, -40, 90, '#ffffff', STB) + zap(jag(0, -320, 0, 0, 9, 12), 1.6) + zap(jag(4, -200, 40, -110, 4, 6, 2), .7) + zap(jag(-4, -160, -38, -80, 4, 6, 3), .7) +
  F(E(0, 0, 46, 10), '#e8f6ff', .8) + rays(0, 0, 14, 48, 10, '#ffffff', 3);
const skyCrack = F(E(0, 0, 220, 40), STD, .55) + stormCloud(220, 36) + zap(jag(-210, 6, 210, -6, 14, 10), 1.3, '#d8c8ff') + zap(jag(-120, 0, -150, 40, 3, 6), .6) + zap(jag(60, 0, 90, 44, 3, 6, 2), .6) +
  F(jag(-200, 2, 200, -2, 14, 10).replace(/L/g, 'L') + 'Z', '#fffbe0', .25) + glint([[-160, -20, 6], [140, -18, 6], [0, -26, 8]], '#ffe680');
const stormThrone = aura(0, 0, 130, '#e8f0ff', STV) + G('translate(0 26)', stormCloud(110, 26)) + G('translate(0 -16)', crown(1.4)) +
  zap(jag(-80, 30, -96, 110, 4, 5), .8) + zap(jag(80, 30, 96, 110, 4, 5, 2), .8) + zap(jag(0, 36, 6, 120, 4, 5, 3), .9) + halo(0, -24, 50);
const godEye = aura(0, 0, 80, '#ffffff', STV) + S(E(0, 0, 50, 22), '#e8f6ff', { s: 5, lc: '#ffffff', sc: STV }) + S(E(0, 0, 18), '#4a3e8a', { w: 3, s: 2 }) + F(E(0, 0, 8), '#ffe680') + F(E(-5, -5, 3), '#ffffff') + rays(0, 0, 54, 86, 12, STB, 3);
const overRing = ring(70, '#d8c8ff', 9) + rays(0, 0, 28, 70, 10, STB, 3, 18);

const NIGHT = '#2a1a46', BLOOD = '#d8263a', SILV = '#e6ecff', MOONV = '#8a6ae0';
const moon = (r, c, sh, cr) => aura(0, 0, r * 1.9, lt(c, .5), c) + S(E(0, 0, r), c, { s: n(r * .14), lc: lt(c, .5), sc: sh }) +
  [[-.35, -.25, .22], [.3, .1, .16], [-.1, .4, .13], [.35, -.4, .1]].map(([x, y, k]) => S(E(n(x * r), n(y * r), n(k * r)), cr, { w: 2.5, s: n(r * .04) })).join('');
const bloodMoon = moon(100, BLOOD, '#7a0e22', '#a81a30') + F(E(-30, -34, 26, 12), '#ffb0b8', .45);
const silverMoon = moon(70, SILV, '#8a94c8', '#c8d0f0') + F(E(-20, -22, 18, 8), '#ffffff', .6);
const claws = G('rotate(-20)', [-22, 0, 22].map(x => L(`M${x - 10} -60C${x + 6} -24 ${x + 8} 16 ${x - 4} 60`, 16, O) + L(`M${x - 10} -60C${x + 6} -24 ${x + 8} 16 ${x - 4} 60`, 10, BLOOD) + L(`M${x - 8} -50C${x + 4} -20 ${x + 5} 10 ${x - 2} 44`, 3, '#ffd0d8')).join('')) +
  [[34, -10], [40, 16], [28, 38]].map(([x, y]) => F(E(x, y, 4, 6), BLOOD)).join('') + sparkle(-40, -50, 6, SILV);
const moonbeam = beam('#c8b8ff', MOONV, 300, 26) + F(E(0, 0, 40, 9), SILV, .8) + glint([[-18, -60, 5], [14, -130, 4]], SILV);
const eclipse = aura(0, 0, 130, '#ff6a7a', NIGHT) + L(E(0, 0, 96), 14, BLOOD, .9) + L(E(0, 0, 96), 4, '#ffd0d8') + F(E(0, 0, 88), NIGHT, .92) + rays(0, 0, 100, 140, 18, BLOOD, 4);
const moonCrack = F(E(0, 0, 160, 26), NIGHT, .55) + [-120, -60, 0, 60, 120].map((x, i) => L(jag(x, 0, x + (i - 2) * 18, -60 - (i % 2) * 30, 4, 6, i), 8, BLOOD) + L(jag(x, 0, x + (i - 2) * 18, -60 - (i % 2) * 30, 4, 6, i), 3, '#ffd0d8')).join('') + ring(150, BLOOD, 10, .2);

const AMB = '#ffb02e', AMBL = '#ffe08a', LEAF = '#3e9a3a', LEAFG = '#ffd34d', BARK = '#6a4428';
const leaf = (c = LEAFG) => S('M0 -12C9 -6 9 6 0 12C-9 6 -9 -6 0 -12Z', c, { w: 2.5, s: 1.5, in: L('M0 -10L0 10', 1.4, dk(c, .35)) });
const lance = aura(10, 0, 50, '#fff6d0', AMB) + S('M-90 -4L40 -4L40 4L-90 4Z', '#c88a3a', { w: 3, s: 2, lc: AMBL }) +
  S('M36 -12L78 0L36 12L44 0Z', AMB, { w: 3, s: 3, lc: '#fff6d0', sc: '#c86a1e' }) + F(E(56, -2, 6, 3), '#ffffff', .8) +
  G('translate(-50 -10) rotate(-30)', leaf(LEAF)) + G('translate(-30 10) rotate(30)', leaf(LEAFG)) + F('M-150 -2L-90 -3L-90 3L-150 2Z', AMBL, .6);
const roots = [-50, -24, 0, 24, 50].map((x, i) => { const h = 60 + (i % 2 ? 20 : 50) - Math.abs(x) * .3; return S(`M${x - 10} 4C${x - 8} ${n(-h * .4)} ${x - 4} ${n(-h * .8)} ${x + 2} ${n(-h)}C${x + 6} ${n(-h * .7)} ${x + 10} ${n(-h * .3)} ${x + 12} 4Z`, i % 2 ? '#8a5a2e' : BARK, { s: 4, lc: '#b07a40', in: L(`M${x} -6L${x + 2} ${n(-h * .7)}`, 2, AMB, .8) }); }).join('') +
  F(E(0, 4, 74, 10), '#4a2e1a', .7) + [[-36, -50], [30, -60], [4, -96]].map(([x, y], i) => G(`translate(${x} ${y}) rotate(${i * 50 - 40})`, leaf(i % 2 ? LEAF : LEAFG))).join('') + glint([[-56, -70, 5], [58, -40, 5]], AMBL);
const worldTree = G('translate(0 0)',
  aura(0, -200, 200, '#fff6d0', LEAFG) +
  S('M-34 0C-26 -60 -30 -120 -20 -170L20 -170C30 -120 26 -60 34 0Z', BARK, { s: 8, lc: '#9a6a3a', in: L('M-14 -10C-10 -60 -14 -110 -6 -160M10 -20C12 -70 8 -120 12 -160', 3, '#4a2e1a', .7) + L('M-4 -40C0 -70 -2 -100 2 -130', 4, AMB, .8) }) +
  S('M-34 0C-60 6 -90 4 -110 12C-80 18 -50 14 -30 8Z', BARK, { w: 3, s: 2 }) + S('M34 0C60 6 90 4 110 12C80 18 50 14 30 8Z', BARK, { w: 3, s: 2 }) +
  S('M-20 -150C-60 -170 -90 -190 -110 -220M20 -150C60 -170 90 -190 110 -220', BARK, { w: 3, s: 2 }) +
  S(fluff(0, -230, 150, 90, 16, .22), '#2e7a32', { s: 10, lc: '#5ab84a', sc: '#1e4a22' }) +
  S(fluff(0, -250, 110, 64, 14, .24), '#4aa83e', { w: 3, s: 6, lc: '#8ae06a' }) +
  S(fluff(0, -270, 64, 36, 12, .26), LEAFG, { w: 3, s: 4, lc: '#fff6c8', sc: '#d89a2a' }) +
  [[-120, -230], [-80, -300], [0, -320], [80, -300], [124, -226], [-40, -180], [50, -184]].map(([x, y], i) => G(`translate(${x} ${y}) rotate(${i * 40})`, leaf(i % 2 ? LEAFG : '#fff3a0'))).join('') +
  glint([[-100, -290, 10], [96, -270, 9], [0, -340, 12], [-140, -200, 7], [140, -200, 7]], '#fffbe0'));
const amberBurst = aura(0, 0, 90, '#fff6d0', AMB) + S(fluff(0, 0, 50, 44, 12, .26), AMB, { s: 6, lc: '#fff6d0', sc: '#c86a1e' }) + S(fluff(0, 0, 24, 22, 10, .3), '#fff6d0', { w: 0, s: 2 }) +
  [[-50, -40], [52, -34], [-56, 26], [54, 30]].map(([x, y], i) => G(`translate(${x} ${y}) rotate(${i * 60})`, leaf(i % 2 ? LEAF : LEAFG))).join('');
const spore = S(fluff(0, 0, 24, 18, 8, .25), '#9ae04a', { s: 4, lc: '#e0ffb0', sc: '#4a9a2a' }) + sparkle(8, -8, 5, LEAFG);

Object.assign(RadArt.ICON, {
  solarflare: () => sunDisc(40, 24, 10) + G('translate(24 42) rotate(-35)', F('M-30 -4L4 -7L4 7L-30 4Z', '#ffcf4a', .6) + S(E(8, 0, 8), '#ffcf4a', { w: 2.5, s: 2, lc: '#ffffff', sc: '#ff7a2e' })) + flame(14, 60, 18, 6, EMB, SUN) + flame(48, 60, 14, 5, EMB, SUN) + sparkle(10, 14, 4, SUNW),
  supernova: () => aura(32, 32, 31, SUNW, SUN2) + rays(32, 32, 12, 30, 12, SUN, 3.5) + rays(32, 32, 10, 24, 12, '#fffbe0', 1.6, 15) + S(E(32, 32, 11), '#fff3a0', { w: 2.5, s: 2, lc: '#ffffff', sc: '#ff7a2e' }) + L(E(32, 32, 22, 22), 2, '#fffbe0', .8),
  rebirth: () => aura(32, 32, 31, SUNW, SUN2) + G('translate(32 34) scale(.26)', phoenix(1)) + flame(32, 62, 16, 8, EMB, SUN),
  heavensarc: () => aura(32, 32, 30, '#e8f6ff', STV) + zap(jag(6, 48, 24, 28, 3, 3), .55) + zap(jag(24, 28, 42, 44, 3, 3, 2), .55) + zap(jag(42, 44, 58, 18, 3, 3, 3), .55) +
    [[6, 48], [24, 28], [42, 44], [58, 18]].map(([x, y]) => S(E(x, y, 4), '#e8f6ff', { w: 2.5, s: 1.5, lc: '#ffffff' })).join('') + G('translate(32 12) scale(.32)', crown(1)),
  skyshatter: () => G('translate(32 14)', S(fluff(0, 0, 28, 10, 10, .22), '#4a3e8a', { s: 4, lc: '#8a7ae0', sc: STD })) + zap(jag(4, 14, 60, 12, 6, 3), .45, '#d8c8ff') +
    [14, 32, 50].map((x, i) => zap(jag(x, 18, x + (i - 1) * 3, 58, 3, 3, i + 1), .55)).join('') + F(E(32, 58, 24, 4), '#e8f6ff', .7),
  godstorm: () => aura(32, 34, 30, '#ffffff', STV) + G('translate(32 40)', S(fluff(0, 0, 26, 10, 10, .22), '#4a3e8a', { s: 4, lc: '#8a7ae0', sc: STD })) + G('translate(32 20) scale(.5)', crown(1)) +
    zap(jag(12, 44, 6, 62, 3, 3), .45) + zap(jag(32, 46, 34, 64, 3, 3, 2), .5) + zap(jag(52, 44, 58, 62, 3, 3, 3), .45) + sparkle(54, 10, 4, '#ffe680'),
  moonrend: () => G('translate(40 22) scale(.16)', bloodMoon) + G('translate(28 38) scale(.36)', claws) + sparkle(10, 10, 4, SILV),
  twinmoons: () => aura(32, 32, 30, '#e0d8ff', NIGHT) + G('translate(22 26) scale(.17)', silverMoon) + G('translate(42 38) scale(.16)', bloodMoon) + sparkle(8, 52, 4, SILV) + sparkle(56, 10, 3.5, '#ffd0d8'),
  moonfall: () => F(E(32, 58, 28, 6), NIGHT, .7) + G('translate(32 30) scale(.24)', bloodMoon) + [12, 24, 40, 52].map((x, i) => L(`M${x} 4L${x - 4} ${12 + i % 2 * 6}`, 2.5, '#ffd0d8', .8)).join('') + L('M14 58L22 50L30 56L40 48L50 56', 3, BLOOD),
  amberlance: () => G('translate(30 34) rotate(-28) scale(.42)', lance) + sparkle(52, 50, 4, AMBL) + F(E(50, 18, 5), '#9ae04a', .8),
  rootquake: () => F(E(32, 58, 30, 6), '#4a2e1a', .8) + G('translate(32 58) scale(.48)', roots) + L('M6 60L16 54L24 60L34 52L44 60L56 54', 2.5, AMB),
  awaken: () => G('translate(32 62) scale(.16)', worldTree) + sparkle(10, 14, 4, '#fffbe0') + sparkle(56, 20, 3.5, '#fffbe0')
});

Object.assign(RadArt.FX, {
  b_flare: flare, b_sunburst: sunburst, b_phoenix: phoenix(1), b_flameRing: flameRing, b_ashes: ashes, b_sunDisc: sunDisc(0, 0, 50),
  b_arcOrb: arcOrb, b_thunderbolt: thunderbolt, b_skyCrack: skyCrack, b_stormThrone: stormThrone, b_godEye: godEye, b_overRing: overRing,
  b_bloodMoon: bloodMoon, b_silverMoon: silverMoon, b_claws: claws, b_moonbeam: moonbeam, b_eclipse: eclipse, b_moonCrack: moonCrack,
  b_lance: lance, b_roots: roots, b_worldTree: worldTree, b_amberBurst: amberBurst, b_leaf: G('scale(1.4)', leaf()), b_spore: spore
});

Object.assign(RadArt.RANGED, { solarflare: 'r_b_flare', heavensarc: 'r_b_arcOrb' });
Object.assign(RadArt.CASTANIM, { rebirth: 'cast', godstorm: 'cast' });

const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : 1]; };
const shake = (A, v) => { A.R.shake = Math.max(A.R.shake, v); };
const xsOf = (A, ts, k = 6) => [...new Set((ts || []).map(m => Math.round(A.mpos(m)[0])))].slice(0, k);

Object.assign(RadArt.HIT, {
  solarflare: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('solarflare_1')) A.addFx(.35, u => A.flip('solarflare_1', x - 6, y, u)); else A.addFx(.35, u => A.spr('r_b_sunburst', x - 6, y, u, .12 + u * .16, 1 - u)); },
  supernova: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('supernova_6')) A.addFx(.3, u => A.flip('supernova_6', x, y, u)); else A.addFx(.3, u => A.spr('r_b_sunburst', x, y, 0, .1 + u * .12, 1 - u)); },
  rebirth: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('rebirth_0')) A.addFx(.4, u => A.flip('rebirth_0', x, y - u * 30, u, .35, 1 - u, u)); else A.addFx(.4, u => A.spr('r_b_ashes', x, y - u * 30, u, .6, 1 - u)); },
  heavensarc: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('heavensarc_1')) { A.addFx(.28, u => A.flip('heavensarc_1', x, y, u)); A.addFx(.22, u => A.flip('heavensarc_0', x, y, u)); return; } A.addFx(.28, u => A.spr('r_b_overRing', x, y, 0, .15 + u * .25, 1 - u)); A.addFx(.22, u => A.spr('r_b_arcOrb', x, y, u * 4, .35 + u * .3, 1 - u)); },
  skyshatter: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('skyshatter_1')) A.addFx(.22, u => A.flip('skyshatter_1', x, y, u)); else A.addFx(.22, u => A.spr('r_b_overRing', x, y, 0, .12 + u * .2, 1 - u)); },
  godstorm: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('skyshatter_1')) A.addFx(.25, u => A.flip('skyshatter_1', x, y, u, 1.3)); else A.addFx(.25, u => A.spr('r_b_overRing', x, y, 0, .2 + u * .25, 1 - u)); },
  moonrend: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('moonrend_0')) return A.addFx(.3, u => A.flip('moonrend_0', x - 10, y - 4, u)); A.addFx(.3, u => A.spr('r_b_claws', x - 10, y - 4, 0, .35 + u * .15, 1 - u * u)); },
  twinmoons: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('twinmoons_5')) return A.addFx(.3, u => A.flip('twinmoons_5', x - 6, y, u)); A.addFx(.3, u => A.spr('r_b_claws', x - 6, y, .3, .25 + u * .15, 1 - u)); },
  moonfall: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('moonfall_3')) return A.addFx(.35, u => A.flip('moonfall_3', x, y, u)); A.addFx(.35, u => A.spr('r_b_claws', x, y, -.3, .3, 1 - u)); },
  amberlance: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('amberlance_1')) return A.addFx(.35, u => A.flip('amberlance_1', x, y, u)); A.addFx(.35, u => A.spr('r_b_amberBurst', x, y, 0, .12 + u * .16, 1 - u)); },
  rootquake: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('rootquake_0')) return A.addFx(.3, u => A.flip('rootquake_0', x, y - u * 16, u)); A.addFx(.3, u => A.spr('r_b_spore', x, y - u * 16, 0, .5 + u * .4, 1 - u)); },
  awaken: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('awaken_3')) return A.addFx(.4, u => A.flip('awaken_3', x + u * 14, y - 10 + u * 26, u, 1.4, 1, u, u * 5)); A.addFx(.4, u => A.spr('r_b_leaf', x + u * 14, y - 10 + u * 26, u * 5, .4, 1 - u)); }
});

Object.assign(RadArt.CORE, {
  supernova: (A, d) => { if (A.art('supernova_0')) return A.addFx(.35, u => A.flip('supernova_0', A.HAND[0], A.HAND[1] - 20, u, 1, Math.min(1, u * 4))); A.addFx(.35, (u, t) => A.spr('r_b_sunDisc', A.HAND[0], A.HAND[1] - 20, t * 3, .15 + u * .25, Math.min(1, u * 4))); },
  skyshatter: (A, d) => { if (A.art('skyshatter_0')) return A.addFx(1.2, u => A.flip('skyshatter_0', 260, 40, u, 1, fade(u, .1, .75))); A.addFx(1.2, u => A.spr('r_b_skyCrack', 260, 40, 0, .7 + u * .15, fade(u, .1, .75))); },
  twinmoons: (A, d) => { if (A.art('twinmoons_0')) return A.addFx(1.1, u => A.flip('twinmoons_0', 265, 48 + (1 - Math.min(1, u * 3)) * -60, u, 1, fade(u, .15, .7))); A.addFx(1.1, u => { A.spr('r_b_silverMoon', 210, 50 + (1 - Math.min(1, u * 3)) * -60, 0, .32, fade(u, .15, .7)); A.spr('r_b_bloodMoon', 320, 46 + (1 - Math.min(1, u * 3)) * -60, 0, .26, fade(u, .15, .7)); }); },
  rootquake: (A, d) => { shake(A, .25); }
});

Object.assign(RadArt.CAST, {
  rebirth: (A, d) => { A.flash('#ffd8a0', .4); if (A.art('rebirth_2')) { A.addFx(1.1, u => A.flip('rebirth_2', A.HX, A.GY - 130 - u * 30, u, 1, fade(u, .15, .7))); A.addFx(.8, u => A.flip('rebirth_1', A.HX, A.GY - 38, u)); return; } A.addFx(1.1, (u, t) => A.spr('r_b_sunDisc', A.HX, A.GY - 130 - u * 30, t * .5, .5 + u * .3, fade(u, .15, .7))); A.addFx(.8, u => A.spr('r_b_flameRing', A.HX, A.GY, 0, .4 + u * .6, 1 - u)); },
  godstorm: (A, d) => { A.flash('#e8f0ff', .35); shake(A, .4); if (A.art('godstorm_2')) for (const x of [A.HX - 20, A.HX + 20]) A.addFx(.35, u => A.flip('godstorm_2', x, A.GY - 119, u)); else A.bolts([A.HX - 20, A.HX + 20], .7); },
  moonfall: (A, d) => { if (A.art('moonfall_2')) A.addFx(.78, u => A.flip('moonfall_2', A.HX, A.GY - 60, u, .7)); else A.addFx(.8, u => A.spr('r_b_eclipse', A.HX, A.GY - 60, 0, .2 + u * .4, 1 - u)); },
  awaken: (A, d) => { shake(A, .3); if (A.art('awaken_2')) return A.addFx(.58, u => A.flip('awaken_2', A.HX - 50, A.GY + 6 - A.sk('awaken_2').h / 2, u)); A.addFx(.6, u => A.spr('r_b_roots', A.HX - 50, A.GY + 4, 0, .4 + u * .6, 1 - u)); }
});

Object.assign(RadArt.ADV, {
  supernova: (A, d) => {
    shake(A, .7); A.flash('#ffe8b0', .45);
    const art = A.art('supernova_3');
    for (const m of d.targets || []) { const [x, y, s] = spot(A, m); if (art) A.addFx(.55, u => A.flip('supernova_3', x, y, u, s)); else A.addFx(.55, u => A.spr('r_b_sunburst', x, y, u, (.2 + u * .35) * s, 1 - u * u)); A.boomAt(x, y, .9 * s); }
    if (art) A.later(.3, () => { A.addFx(.7, u => A.flip('supernova_5', A.HX + 40 + u * 300, A.GY - 22, u, 1 + u * .4, fade(u, .1, .6))); A.addFx(.68, u => A.flip('supernova_4', A.HX + 150, A.GY - 60, u, 1, .8)); });
    else A.later(.3, () => { A.addFx(.7, u => A.spr('r_b_flameRing', A.HX + 40 + u * 300, A.GY, 0, .5 + u * .3, fade(u, .1, .6), .2 + u * .3)); A.addFx(.7, u => A.spr('r_b_sunburst', A.HX + 150, A.GY - 60, 0, .3 + u * 1.2, (1 - u) * .7)); });
  },
  rebirth: (A, d) => { if (A.art('rebirth_0')) return A.addFx(2.2, (u, t) => A.flip('rebirth_0', A.HX, A.GY - 60 - u * 40, u, 1 + u * .3, fade(u, .1, .7), t / .6)); A.addFx(2.2, (u, t) => A.spr('r_b_ashes', A.HX, A.GY - 60 - u * 40, t, .8 + u * .6, fade(u, .1, .7))); },
  phoenixPass: (A, d) => {
    const dir = d.p % 2 ? -1 : 1, y = A.GY - 70 - d.p * 18, x0 = dir > 0 ? -60 : A.W + 60, x1 = dir > 0 ? A.W + 80 : -80;
    shake(A, .35);
    A.addFx(.55, u => { const x = x0 + (x1 - x0) * u; A.spr('r_b_phoenix', x, y + Math.sin(u * Math.PI * 2) * 12, 0, .42, fade(u, .08, .85), dir * .42); A.spr('r_b_ashes', x - dir * 60, y + 20, u * 3, .9, .7 * (1 - u)); });
    for (const m of d.targets || []) { const [x, yy, s] = spot(A, m); const k = Math.abs(x - x0) / Math.abs(x1 - x0) * .55; if (A.art('supernova_6')) A.later(k, () => { A.addFx(.5, u => A.flip('supernova_6', x, yy, u, 1.3 * s)); A.addFx(.6, u => A.flip('rebirth_1', x, A.GY - 15 * s, u, .4 * s)); }); else A.later(k, () => { A.addFx(.5, u => A.spr('r_b_sunburst', x, yy, 0, (.16 + u * .22) * s, 1 - u)); A.addFx(.6, u => A.spr('r_b_flameRing', x, A.GY + 2, 0, (.15 + u * .1) * s, 1 - u)); }); }
  },
  reborn: (A, d) => {
    shake(A, .9); A.flash('#fff0c0', .6);
    A.addFx(1.4, u => A.spr('r_b_phoenix', A.HX, A.GY - 60 - u * 120, 0, .35 + u * .25, fade(u, .1, .6)));
    if (A.art('rebirth_1')) { A.addFx(.9, u => A.flip('rebirth_1', A.HX, A.GY - 38 * (1 + u), u, 1 + u)); A.addFx(.7, u => A.flip('supernova_3', A.HX, A.GY - 50, u, 1.2 + u * .6)); }
    else { A.addFx(.9, u => A.spr('r_b_flameRing', A.HX, A.GY, 0, .5 + u * 1.2, 1 - u)); A.addFx(.7, u => A.spr('r_b_sunburst', A.HX, A.GY - 50, 0, .3 + u * .7, 1 - u)); }
    for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.later(.2, () => A.boomAt(x, y, s)); }
  },
  skyshatter: (A, d) => {
    const ts = d.targets || [], last = d.i === 2;
    shake(A, last ? .7 : .35); if (last) A.flash('#e8f0ff', .4);
    const art = A.art('skyshatter_2');
    for (const x of xsOf(A, ts)) if (art) A.addFx(.4, u => A.flip('skyshatter_2', x, A.GY - 80, u)); else A.addFx(.4, u => A.spr('r_b_thunderbolt', x + (Math.random() - .5) * 6, A.GY, 0, .42, (1 - u * u)), 0);
    if (last) for (const m of ts) { const [x, y, s] = spot(A, m); if (art) A.addFx(.5, u => A.flip('skyshatter_5', x, y, u, s)); else A.addFx(.5, u => A.spr('r_b_overRing', x, y, 0, (.3 + u * .6) * s, 1 - u)); A.boomAt(x, y, .7 * s); }
  },
  godstorm: (A, d) => {
    const dur = d.d || 10;
    if (A.art('godstorm_1')) {
      A.addFx(dur, (u, t) => A.flip('godstorm_1', A.HX + 4, A.GY - 113 + Math.sin(t * 2.4) * 4, u, 1, fade(u, .04, .94), t / .8), 0, 1);
      A.addFx(dur, (u, t) => A.flip('godstorm_0', 230, 26, u, 1, .55 * fade(u, .05, .9), t / .6));
      return;
    }
    A.addFx(dur, (u, t) => { const a = fade(u, .04, .94); A.spr('r_b_stormThrone', A.HX + 4, A.GY - 170 + Math.sin(t * 2.4) * 4, 0, .42, a); if (!A.reduce() && Math.floor(t * 6) % 5 === 0) A.spr('r_b_arcOrb', A.HX + (Math.random() - .5) * 40, A.GY - 50 + (Math.random() - .5) * 60, t * 9, .35, .6 * a); });
    A.addFx(dur, (u, t) => A.spr('r_b_skyCrack', 230, 26, 0, .8, .55 * fade(u, .05, .9)));
  },
  godBolt: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('godstorm_2')) { A.addFx(.35, u => A.flip('godstorm_2', x, A.GY - 95, u, .8)); A.addFx(.3, u => A.flip('heavensarc_1', x, y, u)); shake(A, .15); return; } A.addFx(.35, u => A.spr('r_b_thunderbolt', x, A.GY, 0, .34, 1 - u * u)); A.addFx(.3, u => A.spr('r_b_overRing', x, y, 0, .2 + u * .3, 1 - u)); shake(A, .15); },
  moonbeam: (A, d) => { const [x, y] = A.mpos(d.m); if (A.art('twinmoons_1')) { A.addFx(.4, u => A.flip('twinmoons_1', x, A.GY - 70, u)); A.addFx(.3, u => A.flip('twinmoons_5', x, y, u, .7)); return; } A.addFx(.4, u => A.spr('r_b_moonbeam', x, A.GY, 0, .42, fade(u, .15, .5))); A.addFx(.3, u => A.spr('r_b_claws', x, y, .6, .18 + u * .1, 1 - u)); },
  twinmoons: (A, d) => {
    const m = d.m;
    A.later(.4, () => {
      shake(A, .6); A.flash('#ffd0e0', .3);
      const art = A.art('twinmoons_4');
      if (m) { const [x, y, s] = spot(A, m); if (art) A.addFx(.5, u => A.flip('twinmoons_4', x - 8, y, u, s)); else A.addFx(.5, u => A.spr('r_b_claws', x - 8, y, 0, (.5 + u * .2) * s, 1 - u * u)); A.boomAt(x, y, .9 * s); }
      for (const x of xsOf(A, d.targets)) if (art) A.addFx(.55, u => A.flip('twinmoons_1', x, A.GY - 74, u, 1.05)); else A.addFx(.55, u => A.spr('r_b_moonbeam', x, A.GY, 0, .46, fade(u, .1, .5)));
    });
  },
  moonfall: (A, d) => {
    if (A.art('moonfall_1')) {
      A.addFx(.85, u => A.flip('moonfall_1', A.HX + 210, -120 + u * (A.GY - 40 + 120), u, 1, Math.min(1, u * 4)));
      A.later(.8, () => {
        shake(A, 1); A.flash('#ff8090', .55);
        A.addFx(.9, u => A.flip('moonfall_6', A.HX + 210, A.GY - 45, u));
        A.addFx(.78, u => A.flip('moonfall_2', A.HX + 210, A.GY - 60, u, 1.4));
        for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.boomAt(x, y, 1.1 * s); A.addFx(.5, u => A.flip('moonfall_3', x, y, u, s)); }
      });
      A.addFx(10.8, (u, t) => A.flip('moonfall_0', A.HX, A.GY - 170, u, 1, .6 * fade(u, .1, .93), t / .6));
      return;
    }
    A.addFx(.85, u => A.spr('r_b_bloodMoon', A.HX + 210, -120 + u * (A.GY - 40 + 120), u * .6, .5 + u * .3, Math.min(1, u * 4)));
    A.later(.8, () => {
      shake(A, 1); A.flash('#ff8090', .55);
      A.addFx(.9, u => A.spr('r_b_moonCrack', A.HX + 210, A.GY + 4, 0, .8 + u * .5, 1 - u * u, 1.2 + u * .6));
      A.addFx(.7, u => A.spr('r_b_eclipse', A.HX + 210, A.GY - 60, u, .5 + u * 1.1, 1 - u));
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.boomAt(x, y, 1.1 * s); A.addFx(.5, u => A.spr('r_b_claws', x, y, .4, .3 * s, 1 - u)); }
    });
    A.addFx(10.8, (u, t) => A.spr('r_b_eclipse', A.HX, A.GY - 170, t * .2, .22, .6 * fade(u, .1, .93)));
  },
  amberlance: (A, d) => {
    const y = A.HAND[1] - 4;
    if (A.art('amberlance_2')) {
      A.addFx(.4, u => A.flip('amberlance_2', A.HAND[0] + u * 380, y, u, 1, u > .85 ? (1 - u) / .15 : 1));
      for (const m of d.targets || []) { const [x, yy, s] = spot(A, m); const k = Math.max(0, x - A.HAND[0]) / 380 * .4; A.later(k, () => A.addFx(.45, u => A.flip('amberlance_3', x, yy, u, s))); }
      return;
    }
    A.addFx(.4, u => A.spr('r_b_lance', A.HAND[0] + u * 380, y, 0, .5, u > .85 ? (1 - u) / .15 : 1));
    for (const m of d.targets || []) { const [x, yy, s] = spot(A, m); const k = Math.max(0, x - A.HAND[0]) / 380 * .4; A.later(k, () => A.addFx(.45, u => A.spr('r_b_spore', x, yy, 0, (.4 + u * .4) * s, 1 - u))); }
  },
  rootquake: (A, d) => {
    shake(A, .6); A.flash('#fff0b0', .25);
    if (A.art('rootquake_2')) {
      const h = A.sk('rootquake_2').h;
      for (const m of d.targets || []) { const [x, , s] = spot(A, m); A.addFx(.9, u => A.flip('rootquake_2', x, A.GY + 6 - h / 2 * s, u, s, fade(u, .02, .8))); }
      A.addFx(.68, u => A.flip('rootquake_1', A.HX + 210, A.GY - 50, u, 1.2, (1 - u) * 1.2));
      return;
    }
    for (const m of d.targets || []) { const [x, , s] = spot(A, m); A.addFx(.9, u => A.spr('r_b_roots', x, A.GY + 4, 0, (.45 + Math.min(1, u * 5) * .25) * s, fade(u, .05, .6), (.45 + Math.min(1, u * 5) * .25) * s)); }
    A.addFx(.7, u => A.spr('r_b_amberBurst', A.HX + 210, A.GY - 10, 0, .4 + u * .9, (1 - u) * .7));
  },
  awaken: (A, d) => {
    const dur = d.d || 12;
    if (A.art('awaken_1')) {
      const h = A.sk('awaken_1').h;
      A.addFx(dur, (u, t) => { const g = Math.min(1, t * 1.6), sc = .55 + g * .45; A.flip('awaken_1', A.HX - 46, A.GY + 8 - h / 2 * sc, u, sc, fade(u, .03, .92) * .85, t < .6 ? 0 : (1.5 + Math.floor(t / .4) % 3) / 4); });
      A.addFx(dur, (u, t) => A.flip('awaken_0', A.HX - 40, A.GY - 150, u, 1, fade(u, .08, .9) * .9, t / 1.6), 0, 1);
      A.addFx(dur, (u, t) => { if (A.reduce()) return; for (let i = 0; i < 4; i++) { const p = (t * .35 + i * .25) % 1; A.flip('awaken_3', A.HX - 140 + i * 70 + Math.sin(t + i) * 20, -10 + p * (A.GY + 10), u, 1.6, fade(u, .05, .9) * (1 - p * .5), (t * 2 + i * .3) % 1, t * 2 + i); } });
      return;
    }
    A.addFx(dur, (u, t) => { const g = Math.min(1, t * 1.6), a = fade(u, .03, .92); A.spr('r_b_worldTree', A.HX - 46, A.GY + 6, Math.sin(t * 1.3) * .02, .48 * (.3 + g * .7), a * .7); });
    A.addFx(dur, (u, t) => { if (A.reduce()) return; for (let i = 0; i < 4; i++) { const p = (t * .35 + i * .25) % 1; A.spr('r_b_leaf', A.HX - 140 + i * 70 + Math.sin(t + i) * 20, -10 + p * (A.GY + 10), t * 2 + i, .35, fade(u, .05, .9) * (1 - p * .5)); } });
  },
  treeRoots: (A, d) => {
    if (A.art('awaken_2')) {
      const h = A.sk('awaken_2').h;
      for (const m of d.targets || []) { const [x, , s] = spot(A, m); A.addFx(.58, u => A.flip('awaken_2', x, A.GY + 6 - h / 2 * .6 * s, u, .6 * s)); }
      A.addFx(.5, u => A.flip('awaken_3', A.HX, A.GY - 40 - u * 40, u, 1.6, 1, u, u * 4)); shake(A, .2);
      return;
    }
    for (const m of d.targets || []) { const [x, , s] = spot(A, m); A.addFx(.6, u => A.spr('r_b_roots', x, A.GY + 4, 0, .38 * s, fade(u, .1, .55), (.2 + Math.min(1, u * 6) * .18) * s)); }
    A.addFx(.5, u => A.spr('r_b_leaf', A.HX, A.GY - 40 - u * 40, u * 4, .45, 1 - u)); shake(A, .2);
  },
  awakenEnd: (A, d) => {
    shake(A, .6); A.flash('#fff0b0', .35);
    if (A.art('rootquake_1')) {
      A.addFx(.68, u => A.flip('rootquake_1', A.HX + 180, A.GY - 60, u, 1.5));
      for (const m of A.foes()) { const [x, y, s] = spot(A, m); A.later(.15, () => A.addFx(.35, u => A.flip('amberlance_1', x, y, u, 1.4 * s))); }
      return;
    }
    A.addFx(.9, u => A.spr('r_b_amberBurst', A.HX + 180, A.GY - 40, u, .5 + u * 1.4, 1 - u));
    for (const m of A.foes()) { const [x, y, s] = spot(A, m); A.later(.15, () => A.addFx(.5, u => A.spr('r_b_amberBurst', x, y, 0, (.15 + u * .2) * s, 1 - u))); }
  }
});
})();
