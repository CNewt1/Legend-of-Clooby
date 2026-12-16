const Art = (() => {
const O = '#2b1d2f';
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const dk = (c, t = .3) => mix(c, '#3b2060', t);
const lt = (c, t = .4) => mix(c, '#fffbe8', t);
let U = 0;
const n1 = v => +v.toFixed(1);
const E = (cx, cy, rx, ry = rx) => `M${n1(cx - rx)} ${n1(cy)}a${rx} ${ry} 0 1 0 ${n1(2 * rx)} 0a${rx} ${ry} 0 1 0 ${n1(-2 * rx)} 0Z`;
const F = (d, f, op) => `<path d="${d}" fill="${f}"${op != null ? ` opacity="${op}"` : ''}/>`;
const L = (d, w = 3, c = O, op) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op != null ? ` opacity="${op}"` : ''}/>`;
const P = (d, f, w = 4) => `<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const G = (tr, s) => `<g transform="${tr}">${s}</g>`;
function S(d, f, o = {}) {
  const w = o.w ?? 4, s = o.s ?? 5, l = o.l ?? 2.2;
  if (o.flat) return P(d, f, w);
  const a = 'c' + (U++), b = 'c' + (U++);
  const sc = o.sc || dk(f, .34), lc = o.lc || lt(f, .42);
  const sx = n1(-s * .75), sy = n1(-s);
  return `<defs><clipPath id="${a}"><path d="${d}"/></clipPath><clipPath id="${b}"><path d="${d}" transform="translate(${sx} ${sy})"/></clipPath></defs>` +
    `<g clip-path="url(#${a})"><path d="${d}" fill="${sc}"/><path d="${d}" fill="${lc}" transform="translate(${sx} ${sy})"/><g clip-path="url(#${b})"><path d="${d}" fill="${f}" transform="translate(${n1(l * .8)} ${l})"/></g>${o.in || ''}</g>` +
    (w ? `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>` : '');
}
const star = (cx, cy, R, r = R * .45, n = 5, rot = -90) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + n1(cx + rr * Math.cos(a)) + ' ' + n1(cy + rr * Math.sin(a)); }
  return d + 'Z';
};
const fluff = (cx, cy, rx, ry, n = 10, a = .16, rot = 0) => {
  const p = (an, k) => n1(cx + rx * k * Math.cos(an)) + ' ' + n1(cy + ry * k * Math.sin(an));
  let d = '';
  for (let i = 0; i < n; i++) {
    const r0 = (rot + i / n * 360) * Math.PI / 180, r1 = (rot + (i + .5) / n * 360) * Math.PI / 180, r2 = (rot + (i + 1) / n * 360) * Math.PI / 180;
    d += (i ? '' : 'M' + p(r0, 1)) + 'Q' + p(r1, 1 + a * 2.2) + ' ' + p(r2, 1);
  }
  return d + 'Z';
};
const eyeD = (x, y, rx, ry) => F(E(x, y, rx, ry), O) + F(E(x + rx * .28, y - ry * .36, rx * .45, ry * .3), '#fff') + F(E(x - rx * .3, y + ry * .42, rx * .22, ry * .15), '#fff', .85);
const eyeW = (x, y, rx, ry, px, py, pr, ir = O) => P(E(x, y, rx, ry), '#fff', 3) + F(E(px, py, pr, pr * 1.12), ir) + F(E(px + pr * .35, py - pr * .42, pr * .36), '#fff');
const N = (id, p, svg, c = [], z = 0) => ({ id, p, svg, c, z });

const TIER = [
  { n: 'Common', c: '#a7adb8', m: '#c3c9d2', t: '#a87a4e', g: '#d9e2ea', b: '#dfe5ec' },
  { n: 'Uncommon', c: '#5fd068', m: '#cfd8e2', t: '#62b84a', g: '#7ff07a', b: '#e9f1f7' },
  { n: 'Rare', c: '#4aa3ff', m: '#9ec8ff', t: '#ffcc4d', g: '#3d9bff', b: '#c4e2ff' },
  { n: 'Epic', c: '#b46bff', m: '#c6a3ff', t: '#ffcc4d', g: '#c25cff', b: '#e6d2ff' },
  { n: 'Legendary', c: '#ffb02e', m: '#ffd86a', t: '#ff9a2e', g: '#ff4a4a', b: '#fff1b8' },
  { n: 'Mythic', c: '#ff4d7d', m: '#ff9fbf', t: '#ffd84d', g: '#4ff2ff', b: '#ffd6e4' },
  { n: 'Cursed', c: '#7b3fe4', m: '#5a4a72', t: '#7dff9a', g: '#5effa8', b: '#d6c8ff' },
  { n: 'Radiant', c: '#ffd34d', m: '#fff3c4', t: '#ffffff', g: '#fff07a', b: '#fffbe6' }
];

const gem = (x, y, r, c) => S(`M${x} ${y - r}L${n1(x + r * .9)} ${y}L${x} ${y + r}L${n1(x - r * .9)} ${y}Z`, c, { w: 2.5, s: r * .6, l: 1 }) + F(`M${x} ${y - r * .6}L${n1(x + r * .4)} ${y - r * .1}L${x} ${y}Z`, '#fff', .7);
const sparkle = (x, y, r, c = '#fff') => F(star(x, y, r, r * .28, 4, 0), c);
function aura(cx, cy, r, c1, c2) {
  const id = 'a' + (U++);
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${c1}" stop-opacity=".85"/><stop offset=".55" stop-color="${c2}" stop-opacity=".35"/><stop offset="1" stop-color="${c2}" stop-opacity="0"/></radialGradient></defs><path d="${E(cx, cy, r)}" fill="url(#${id})"/>`;
}
const flame = (x, y, h, w, c1 = '#ff5a36', c2 = '#ffd24a') =>
  S(`M${x} ${y}C${x - w} ${y - h * .3} ${x - w * .6} ${y - h * .7} ${x - w * .1} ${y - h}C${x + w * .1} ${y - h * .6} ${x + w * .9} ${y - h * .5} ${x + w * .7} ${y - h * .2}C${x + w * .6} ${y - h * .05} ${x + w * .3} ${y} ${x} ${y}Z`, c1, { w: 2.5, s: 2, l: 1, lc: c2 });

function sword(t) {
  const T = TIER[t], len = 50 + t * 3, w = 5 + (t > 2 ? 1.5 : 0);
  const blade = ['#d7dde5', '#e6eef5', '#bfe0ff', '#dcc4ff', '#fff0b0', '#ffc4d6', '#3a3050', '#fffbe6'][t];
  const guard = t === 0 ? '#9a6a3e' : t === 1 ? '#9aa8b8' : T.t;
  let s = '';
  if (t >= 4) s += aura(0, -len * .55, len * .65, t === 7 ? '#fff6b8' : t === 6 ? '#9a6aff' : t === 5 ? '#ff7a9a' : '#ffe27a', t === 7 ? '#ffc93d' : t === 6 ? '#5effa8' : t === 5 ? '#ff3d6e' : '#ffb02e');
  if (t === 5) s += flame(-6, -12, len * .9, 12, '#ff3d6e', '#ffb2c8') + flame(7, -18, len * .8, 10, '#ff7a3d', '#ffd24a');
  if (t === 6) s += flame(-6, -12, len * .9, 12, '#7b3fe4', '#c9a8ff') + flame(7, -18, len * .8, 10, '#3fd47a', '#b8ffcf');
  if (t === 7) s += flame(-6, -12, len * .9, 12, '#ffc93d', '#fffbe0') + flame(7, -18, len * .8, 10, '#ffffff', '#ffe680');
  const tip = t >= 3 ? `L${w + 4} ${-len + 8}L0 ${-len - 14}L${-w - 4} ${-len + 8}` : `L0 ${-len - 11}`;
  s += S(`M${-w} -10L${-w} ${-len}${tip}L${w} ${-len}L${w} -10Z`, blade, { s: 4, in: L(`M0 -14L0 ${-len - 2}`, 2, dk(blade, .3)) });
  if (t >= 2) s += L(`M${w - 2} -16L${w - 2} ${-len + 2}`, 1.6, '#fff', .8);
  if (t >= 4) {
    s += S('M-5 -12C-14 -8 -26 -14 -30 -28C-22 -22 -14 -22 -8 -20C-14 -24 -16 -30 -14 -36C-8 -26 -2 -22 0 -18Z', guard, { w: 3 });
    s += S('M5 -12C14 -8 26 -14 30 -28C22 -22 14 -22 8 -20C14 -24 16 -30 14 -36C8 -26 2 -22 0 -18Z', guard, { w: 3 });
  }
  s += S('M-17 -14Q0 -20 17 -14L17 -7Q0 -2 -17 -7Z', guard, { w: 3.5, s: 3 });
  if (t >= 2) s += gem(0, -11, 4.5, T.g);
  s += S('M-3.5 -6h7v15h-7Z', t >= 3 ? '#5a3a8a' : '#7a4a2a', { w: 3, s: 2, in: L('M-4 -2l8 3M-4 3l8 3', 1.6, '#000', .25) });
  s += S(E(0, 12, 5.2), guard, { w: 3, s: 2 });
  if (t >= 4) s += sparkle(-12, -len * .7, 5) + sparkle(13, -len * .4, 3.5);
  return s;
}
function bow(t) {
  const T = TIER[t];
  const wood = ['#b0773f', '#b0773f', '#4a7fd8', '#8a4ad8', '#f2b53a', '#e8365d', '#3a2a52', '#f2c94a'][t];
  let s = '';
  if (t >= 4) s += aura(4, 0, 52, t === 7 ? '#fff6b8' : t === 6 ? '#9a6aff' : t === 5 ? '#ff7a9a' : '#ffe27a', t === 7 ? '#ffc93d' : t === 6 ? '#5effa8' : t === 5 ? '#ff3d6e' : '#ffb02e');
  s += L('M-9 -48L-9 48', 1.8, '#fff7e0') + L('M-9 -48L-9 48', 3.6, O, .25);
  const up = 'M2 -5C15 -18 15 -40 -2 -49C-6 -51 -10 -50 -11 -46';
  const dn = 'M2 5C15 18 15 40 -2 49C-6 51 -10 50 -11 46';
  for (const d of [up, dn]) s += L(d, 11, O) + L(d, 6.5, wood) + L(d, 2, lt(wood, .5), .8);
  if (t >= 3) for (const sg of [-1, 1]) s += S(`M-6 ${sg * 46}C-16 ${sg * 52} -22 ${sg * 62} -18 ${sg * 70}C-12 ${sg * 62} -6 ${sg * 58} 0 ${sg * 54}Z`, T.t, { w: 2.5, s: 2 });
  if (t >= 1) s += L('M10 -22L13 -30M10 22L13 30', 3, T.t);
  s += S('M2 -10C9 -10 11 -4 11 0C11 4 9 10 2 10C-2 10 -3 4 -3 0C-3 -4 -2 -10 2 -10Z', t >= 2 ? T.t : '#6a3f22', { w: 3, s: 2.5 });
  if (t >= 2) s += gem(5, 0, 4, T.g);
  if (t === 5) s += flame(10, -34, 18, 7, '#ff3d6e', '#ffb2c8') + flame(10, 44, 18, 7, '#ff7a3d', '#ffd24a');
  if (t === 6) s += flame(10, -34, 18, 7, '#7b3fe4', '#c9a8ff') + flame(10, 44, 18, 7, '#3fd47a', '#b8ffcf');
  if (t === 7) s += flame(10, -34, 18, 7, '#ffc93d', '#fffbe0') + flame(10, 44, 18, 7, '#ffffff', '#ffe680');
  if (t >= 4) s += sparkle(18, -20, 4.5) + sparkle(-18, 16, 3.5);
  return s;
}
function staff(t) {
  const T = TIER[t];
  const wood = ['#9a6a3e', '#9a6a3e', '#6f5a9a', '#5a3a8a', '#c88a2a', '#7a1f3d', '#2a2038', '#c8a050'][t];
  const cr = ['#a9f0ff', '#8affb0', '#6ab8ff', '#d07bff', '#ff6a4a', '#5ff2ff', '#7dff9a', '#fff6b0'][t];
  let s = aura(0, -70, t >= 4 ? 34 : 22, lt(cr, .5), cr);
  s += S('M-3.8 42L-3.8 -50L3.8 -50L3.8 42C3.8 46 -3.8 46 -3.8 42Z', wood, { w: 3.5, s: 3, in: L('M-4 -20l8 3M-4 -14l8 3', 1.6, '#000', .25) });
  if (t >= 1) s += S('M-6 -24h12v6h-12Z', T.t, { w: 2.5, s: 2 });
  if (t >= 3) for (const sg of [-1, 1]) s += S(`M${sg * 4} -54C${sg * 16} -58 ${sg * 26} -70 ${sg * 26} -84C${sg * 18} -76 ${sg * 12} -72 ${sg * 4} -70Z`, T.t, { w: 3, s: 2.5 });
  s += L('M0 -50C-14 -54 -16 -76 -2 -82C12 -86 20 -72 12 -62', 10, O) + L('M0 -50C-14 -54 -16 -76 -2 -82C12 -86 20 -72 12 -62', 5.5, wood);
  s += S('M0 -84L9 -68L0 -52L-9 -68Z', cr, { w: 3, s: 3 }) + F('M0 -79L4 -70L0 -66Z', '#fff', .8);
  if (t >= 4) s += L(E(0, -68, 18, 6), 2.5, T.t) + sparkle(18, -86, 5) + sparkle(-16, -52, 3.5);
  if (t === 5) s += flame(-10, -76, 20, 7, '#ff3d6e', '#ffb2c8') + flame(10, -80, 22, 8, '#4fd2ff', '#c8fbff');
  if (t === 6) s += flame(-10, -76, 20, 7, '#7b3fe4', '#c9a8ff') + flame(10, -80, 22, 8, '#3fd47a', '#b8ffcf');
  if (t === 7) s += flame(-10, -76, 20, 7, '#ffc93d', '#fffbe0') + flame(10, -80, 22, 8, '#ffffff', '#ffe680');
  return s;
}
function totem(t) {
  const T = TIER[t];
  const wood = ['#9a6a3e', '#9a6a3e', '#6a7a3a', '#5a4a7a', '#c88a2a', '#7a1f3d', '#2a2038', '#c8a050'][t];
  const bl = ['#d7dde5', '#e6eef5', '#bfe0ff', '#dcc4ff', '#fff0b0', '#ffc4d6', '#3a3050', '#fffbe6'][t];
  const cr = ['#8ad66a', '#8affb0', '#6ab8ff', '#d07bff', '#ff8a3a', '#5ff2ff', '#7dff9a', '#fff6b0'][t];
  const lf = (x, y, r, a, c) => G(`rotate(${a} ${x} ${y})`, S(`M${x} ${y}C${x + r * .5} ${y - r * .7} ${x + r * 1.5} ${y - r * .7} ${x + r * 2} ${y}C${x + r * 1.5} ${y + r * .7} ${x + r * .5} ${y + r * .7} ${x} ${y}Z`, c, { w: 2.5, s: 1.2, in: L(`M${x + 1} ${y}L${x + r * 1.8} ${y}`, 1.2, dk(c, .3)) }));
  let s = '';
  if (t >= 4) s += aura(16, -70, 40, t === 7 ? '#fff6b8' : t === 6 ? '#9a6aff' : t === 5 ? '#ff7a9a' : '#ffe27a', t === 7 ? '#ffc93d' : t === 6 ? '#5effa8' : t === 5 ? '#ff3d6e' : '#ffb02e');
  if (t === 5) s += flame(30, -84, 24, 8, '#ff3d6e', '#ffb2c8') + flame(46, -70, 20, 7, '#ff7a3d', '#ffd24a');
  if (t === 6) s += flame(30, -84, 24, 8, '#7b3fe4', '#c9a8ff') + flame(46, -70, 20, 7, '#3fd47a', '#b8ffcf');
  if (t === 7) s += flame(30, -84, 24, 8, '#ffc93d', '#fffbe0') + flame(46, -70, 20, 7, '#ffffff', '#ffe680');
  const tw = 'M-2 -62C-10 -70 -12 -80 -8 -90M-9 -74L-17 -78';
  s += L(tw, 9, O) + L(tw, 4.5, wood);
  if (t >= 3) for (const [x, y, a] of [[-8, -90, -110], [-17, -78, 200]]) s += lf(x, y, 5, a, t === 7 ? '#ffe680' : t >= 6 ? '#7dff9a' : '#6fc24a');
  s += S('M-3.8 42C-5 22 -2.5 2 -4 -18C-5.5 -38 -3 -50 -4.5 -64L4.5 -64C3 -50 5.5 -36 4 -18C3 2 5 22 3.8 42Z', wood, { w: 3.5, s: 3, in: L('M-4 -8l8 3M-4 14l8 3', 1.6, '#000', .25) + F(E(0, -30, 1.6, 2.6), dk(wood, .4)) });
  if (t >= 1) s += S('M-6.5 -26h13v6h-13Z', T.t, { w: 2.5, s: 2 });
  const bd = 'M-3 -64C-2 -88 26 -98 46 -80C48 -76 46 -72 42 -73C32 -84 14 -82 5 -58Z';
  s += S(bd, bl, { s: 4, in: L('M6 -64C12 -78 28 -84 40 -78', 2, '#fff', .8) + (t >= 4 ? L('M2 -66C6 -86 28 -94 44 -80', 2.4, T.t) : '') });
  s += S('M-7 -62h14v10h-14Z', t >= 2 ? T.t : '#c8a46a', { w: 3, s: 2, in: L('M-7 -58l14 -2M-7 -54l14 -2', 1.4, '#000', .3) });
  s += S('M-5 -70C-5 -78 5 -78 5 -70L5 -63L-5 -63Z', wood, { w: 3, s: 2, in: F(E(-1.5, -70, 1.4, 1.8), O) + F(E(2.2, -70, 1.2, 1.6), O) });
  const ch = t >= 2 ? -14 : -11;
  s += L(`M-5 -56C-9 -50 ${ch} -44 ${ch} -36`, 2, O);
  if (t >= 2) s += S(`M${ch - 3} -42C${ch - 9} -40 ${ch - 13} -32 ${ch - 12} -22C${ch - 8} -28 ${ch - 5} -32 ${ch - 1} -36Z`, t >= 4 ? T.t : '#fff4e0', { w: 2.2, s: 1.2 });
  s += aura(ch, -30, 10 + t, lt(cr, .5), cr) + S(E(ch, -30, 6, 6.5), t >= 2 ? cr : '#c8925a', { w: 3, s: 2, in: t >= 2 ? F(E(ch - 2, -32, 1.6, 2), '#fff', .8) : L(`M${ch} -30m-2.5 0a2.5 2.5 0 1 1 2.5 2.5`, 1.4, dk('#c8925a', .45)) });
  if (t >= 3) s += S(`M${ch + 4} -24L${ch + 7} -14L${ch + 2} -16Z`, '#fff4e0', { w: 2, s: 1 }) + L(`M${ch + 1} -24l3 2`, 1.6, O);
  s += S(E(0, 43, 5, 4.5), t >= 2 ? T.t : wood, { w: 3, s: 2 });
  if (t >= 4) s += sparkle(56, -92, 5) + sparkle(-18, -56, 3.5);
  return s;
}
const weaponArt = { warrior: sword, novice: sword, archer: bow, mage: staff, druid: totem };

const SKIN = '#ffcf9e', HAIR = '#ff8a3a';
const HC = {
  novice: { tun: '#f2b04e', pant: '#7a5a44', boot: '#9a5a36', arm: '#f2b04e' },
  warrior: { tun: '#e8453c', pant: '#5b4a6b', boot: '#aab5c5', arm: '#cdd6e3', trim: '#ffc94a' },
  archer: { tun: '#7ccf4f', pant: '#6b4a3a', boot: '#8a5a36', hood: '#3d9b5a', vest: '#a8693f', scarf: '#ffcf3f', arm: '#7ccf4f' },
  mage: { tun: '#5a6cf0', pant: '#3e3f8f', boot: '#7d4be0', hat: '#7d4be0', trim: '#ffcf4a', arm: '#5a6cf0' },
  druid: { tun: '#4f9a4a', pant: '#6a4a34', boot: '#7a5232', arm: '#4f9a4a', hood: '#8a5a36', vest: '#c8956a', scarf: '#8aef5a', trim: '#f0e4c4' }
};
const ADVC = {
  paladin: { tun: '#f4efe2', pant: '#6a7aa8', boot: '#e8d9a8', arm: '#f2e2a8', trim: '#ffcf4a', shield: '#f4efe2', plume: '#fff4d6', plumeHi: '#ffe27a' },
  berserker: { tun: '#7a4a2e', pant: '#3f3a46', boot: '#6a5a4a', arm: '#8e96a6', trim: '#c8452c', shield: '#8a5a36', plume: '#c8452c', plumeHi: '#ff8a6a' },
  sharpshooter: { tun: '#4a6ad0', pant: '#2e3550', boot: '#5a4a3a', hood: '#2f3f7a', vest: '#c8a46a', scarf: '#ff5a4a', arm: '#4a6ad0' },
  warden: { tun: '#8a6a3a', pant: '#4a3a2a', boot: '#5a4028', hood: '#2e6b3a', vest: '#5a8a3a', scarf: '#9ad65a', arm: '#8a6a3a' },
  pyromancer: { tun: '#d8452c', pant: '#7a2a2a', boot: '#ff8a2e', hat: '#c8352c', trim: '#ffcf4a', arm: '#d8452c' },
  stormcaller: { tun: '#2f8fb0', pant: '#24405a', boot: '#3ac0d8', hat: '#245a8a', trim: '#bff4ff', arm: '#2f8fb0' },
  moonfang: { tun: '#3e3c86', pant: '#2a2848', boot: '#5a5878', arm: '#3e3c86', hood: '#b8c2dc', vest: '#e4e8f4', scarf: '#ff4a5e', trim: '#e8ecf8' },
  grovecaller: { tun: '#3f8a3a', pant: '#5a3a24', boot: '#6a4a2a', arm: '#3f8a3a', hood: '#4a7a2e', vest: '#8a5a32', scarf: '#ffb02e', trim: '#ffcf4a' },
  hellknight: { tun: '#7a1a26', pant: '#24202c', boot: '#3a3644', arm: '#4a4658', trim: '#ff5a2e', shield: '#2e2a38', plume: '#ff4a1e', plumeHi: '#ffc24a' }
};
function leg(x, c, b, t = 0) {
  const p = b ? dk(c.pant, .25) : c.pant, bo = b ? dk(c.boot, .25) : c.boot, T = TIER[t], d = v => b ? dk(v, .25) : v;
  let s = S(`M${x - 6} 142h13v28h-13Z`, p, { s: 3 }) +
    S(`M${x - 7} 168L${x + 8} 168L${x + 8} 177C${x + 15} 177 ${x + 20} 181 ${x + 20} 186C${x + 20} 190 ${x + 17} 192 ${x + 13} 192L${x - 6} 192C${x - 9} 192 ${x - 9} 189 ${x - 8} 185Z`, bo);
  if (t >= 4) s = S(`M${x - 8} 178C${x - 18} 176 ${x - 24} 168 ${x - 24} 160C${x - 19} 165 ${x - 15} 166 ${x - 10} 167C${x - 15} 163 ${x - 16} 158 ${x - 15} 154C${x - 11} 162 ${x - 6} 167 ${x - 2} 170Z`, d('#fff4e0'), { w: 2.5, s: 2 }) + s;
  if (t) s += L(`M${x - 7} 190L${x + 14} 190`, 2.5, d(T.c));
  s += t ? S(`M${x - 11} 163h22v10h-22Z`, d(T.c), { s: 2.5, w: 3.5, in: t >= 3 ? L(`M${x - 9} 166h18`, 1.6, d(T.t)) : '' }) : S(`M${x - 10} 164h20v8h-20Z`, lt(bo, .18), { s: 2.5, w: 3.5 });
  if (t >= 2) s += gem(x + 5, 181, 3.6, d(T.g));
  if (t === 5 && !b) s += sparkle(x + 18, 176, 3.5, '#fff7c2');
  return s;
}
const wing = (x, y, k, f, dir = -1) => G(`translate(${x} ${y}) scale(${dir * -k} ${k})`, S('M0 0C-8 -2 -18 -12 -20 -28C-15 -24 -11 -22 -6 -22C-11 -27 -12 -33 -10 -38C-6 -30 -1 -25 4 -22C2 -28 3 -34 6 -38C9 -28 10 -14 6 -2Z', f, { w: 3 / k, s: 2, in: L('M-14 -21C-9 -15 -4 -10 2 -6M-3 -26C0 -18 2 -12 3 -6', 1.6 / k, dk(f, .25)) }));
const GLOVE = { a: [[95, 136, 111, 136, 112, 143, 95, 143], [59, 136, 75, 136, 74, 143, 59, 143]], m: [[95, 139, 116, 139, 118, 146, 94, 146], [57, 139, 75, 139, 74, 146, 56, 146]] };
function gearFx(cls, c, h, a, g) {
  const o = { back0: '', head0: '', head1: '', torso: '', armF: '', armB: '' }, M = cls === 'mage';
  if (h) {
    const T = TIER[h];
    if (h === 5) o.head0 += aura(82, 70, 60, '#ffe0ec', T.c);
    const wp = { warrior: [60, 52], archer: [56, 56], mage: [62, 50], novice: [52, 66], druid: [54, 58] }[cls];
    if (h >= 3) o.head0 += (h >= 4 ? wing(wp[0] + 6, wp[1] - 2, .9, dk('#fff4e0', .12)) : '') + wing(wp[0], wp[1], h >= 4 ? 1.15 : .9, '#fff4e0');
    if (cls === 'warrior') o.head1 += L('M114 71C106 62 95 59 85 61C75 63 67 72 66 86', 5, T.c) + S('M64 44C78 34 100 34 112 46L108 52C98 43 80 43 69 51Z', T.c, { w: 3.5, s: 3 });
    if (cls === 'archer') o.head1 += L('M121 76C114 66 102 61 88 63C74 65 68 76 68 92', 6.5, O) + L('M121 76C114 66 102 61 88 63C74 65 68 76 68 92', 3.5, T.c);
    if (M) o.head1 += S('M55 54C70 49 92 49 101 53L102 60C90 56 70 56 55 62Z', T.c, { w: 3, s: 2 });
    if (cls === 'druid') o.head1 += L('M121 76C114 66 102 61 88 63C74 65 68 76 68 92', 6.5, O) + L('M121 76C114 66 102 61 88 63C74 65 68 76 68 92', 3.5, T.c);
    if (cls === 'novice') o.head1 += L('M50 76C58 58 96 50 121 66', 9, O) + L('M50 76C58 58 96 50 121 66', 5.5, T.c);
    const gp = { warrior: [88, 61], archer: [90, 63], mage: [80, 55], novice: [88, 57], druid: [90, 63] }[cls];
    if (h >= 2) o.head1 += gem(gp[0], gp[1], h >= 4 ? 6 : 5, T.g);
    if (h >= 4) o.head1 += sparkle(gp[0] + 9, gp[1] - 8, 3.5);
  }
  if (a) {
    const T = TIER[a], hem = M ? 'M55 168C72 176 96 176 113 168' : 'M60 150C70 160 100 160 108 150';
    o.torso += L(hem, 8, O) + L(hem, 4.5, T.c);
    if (a >= 4) o.torso += L(M ? 'M57 165C72 172 96 172 111 165' : 'M62 147C72 156 98 156 106 147', 1.6, T.t);
    if (a >= 3) {
      const cp = { warrior: [74, 128], archer: [74, 132], mage: [74, 122], novice: [74, 126], druid: [72, 136] }[cls];
      o.torso += a >= 4 ? S(star(cp[0], cp[1], 9, 5, 8), T.t, { w: 2.5, s: 2 }) + gem(cp[0], cp[1], 4.5, T.g) : S(E(cp[0], cp[1], 7), T.t, { w: 2.5, s: 2 }) + gem(cp[0], cp[1], 4, T.g);
      const cape = 'M68 108C60 126 50 148 38 168C52 178 72 176 86 168L96 110Z', cc = dk(T.c, .2);
      o.back0 += S(cape, cc, { s: 5, in: L('M62 124C56 140 50 152 44 162M74 120C70 138 66 154 62 170', 2, dk(cc, .3)) }) + (a >= 4 ? L('M38 168C52 178 72 176 86 168', 3, T.t) : '');
    }
    if (a === 5) o.back0 = aura(84, 130, 74, '#ffe0ec', T.c) + o.back0;
    if (a >= 2) {
      const pm = mix(c.arm || c.tun, T.m, .55);
      o.armF += S('M87 120C86 109 110 106 112 119C106 125 93 126 87 120Z', pm, { s: 4 }) + L('M90 118C95 112 105 111 109 117', 3, T.c) + (a >= 4 ? F(E(99, 112, 2), T.t) + F(E(91, 115, 1.8), T.t) + F(E(107, 115, 1.8), T.t) : '');
      o.armB += S('M55 118C55 105 77 103 81 116C75 124 61 125 55 118Z', dk(pm, .25), { s: 4 }) + L('M58 116C63 110 73 109 78 115', 3, dk(T.c, .25));
    }
  }
  if (g) {
    const T = TIER[g], gc = mix(T.c, '#5a3a2a', .3), [f, b] = GLOVE[M ? 'm' : 'a'], hf = M ? [104, 148] : [104, 147], hb = M ? [65, 148] : [66, 147];
    const cuff = (p, cl, gm) => S(`M${p[0]} ${p[1]}C${p[0] + 5} ${p[1] - 3} ${p[2] - 5} ${p[3] - 3} ${p[2]} ${p[3]}L${p[4]} ${p[5]}C${p[4] - 5} ${p[5] + 4} ${p[6] + 5} ${p[7] + 4} ${p[6]} ${p[7]}Z`, cl, { s: 2.5, w: 3.5, in: g >= 3 ? L(`M${p[0] + 1} ${p[1] + 3}L${p[2] - 1} ${p[3] + 3}`, 1.6, T.t) : '' }) + (gm ? gem((p[0] + p[2]) / 2, p[1] + 3, 3.4, T.g) : '');
    o.armF += S(E(hf[0], hf[1], 7.5, 7), gc, { s: 3 }) + L(`M${hf[0] - 3} ${hf[1] - 4}l4 0`, 1.6, lt(gc, .5)) + cuff(f, T.c, g >= 2) + (g >= 4 ? S(`M${f[2]} ${f[3] + 1}C${f[2] + 8} ${f[3] - 2} ${f[2] + 11} ${f[3] - 8} ${f[2] + 10} ${f[3] - 14}C${f[2] + 7} ${f[3] - 9} ${f[2] + 4} ${f[3] - 7} ${f[2] - 1} ${f[3] - 5}Z`, '#fff4e0', { w: 2.5, s: 2 }) : '') + (g === 5 ? sparkle(hf[0] + 10, hf[1] + 6, 3.5, '#fff7c2') : '');
    o.armB += S(E(hb[0], hb[1], 7.5, 7), dk(gc, .25), { s: 3 }) + cuff(b, dk(T.c, .25), 0);
  }
  return o;
}
const faceSvg = () =>
  F(E(91, 95, 5.5, 3.2), '#ff7d8a', .55) + F(E(115, 94, 3.2, 2.6), '#ff7d8a', .55) +
  L('M90 73q5-4 11-1', 3.2) + L('M107 72q4-3 9 0', 3.2) + L('M117 87q3 2 0 4', 2.2) +
  P('M100 97C101 104 110 104 112 96Z', '#8a2a3c', 2.6) + F('M103 101c2 2 5 2 7 0c-2-1.5-5-1.5-7 0Z', '#ff7a8a');
const eyesSvg = () => eyeD(96, 85, 4.6, 6.6) + eyeD(111, 84, 3.9, 6);
const headSvg = () => S(E(82, 80, 35, 32), SKIN, { s: 6 }) + S(E(51, 88, 7, 9), SKIN, { s: 3 }) + L('M50 84q3 4 0 8', 2.5);
const handSvg = (x, y, b) => S(E(x, y, 7.5, 7), b ? dk(SKIN, .2) : SKIN, { s: 3 });

const OUTFIT = {
  shadow: { tun: '#3a2e52', pant: '#221a30', boot: '#4a3a66', arm: '#5a5070', trim: '#9a6aff', hood: '#2a2240', vest: '#4a3a66', scarf: '#9a6aff', hat: '#2a2240', shield: '#3a2e52', plume: '#9a6aff', plumeHi: '#c9a8ff' },
  frost: { tun: '#9fd8f4', pant: '#3a5a7a', boot: '#e6f4ff', arm: '#d6ecff', trim: '#ffffff', hood: '#5aa8d8', vest: '#cfe8f8', scarf: '#ffffff', hat: '#5aa8d8', shield: '#9fd8f4', plume: '#e6f8ff', plumeHi: '#ffffff' },
  royal: { tun: '#b0203a', pant: '#3a1a2a', boot: '#ffcf4a', arm: '#f0d27a', trim: '#ffcf4a', hood: '#7a1428', vest: '#ffcf4a', scarf: '#ffe27a', hat: '#7a1428', shield: '#b0203a', plume: '#ffcf4a', plumeHi: '#fff1b8' },
  verdant: { tun: '#3f9a4a', pant: '#4a3a24', boot: '#6a4a2a', arm: '#8ac860', trim: '#ff9ad6', hood: '#2e6b3a', vest: '#7a5a3a', scarf: '#ff9ad6', hat: '#2e6b3a', shield: '#3f9a4a', plume: '#ff9ad6', plumeHi: '#ffd0ec' },
  ember: { tun: '#3a302e', pant: '#24201e', boot: '#ff6a2e', arm: '#5e5450', trim: '#ff8a2e', hood: '#2e2624', vest: '#5e4040', scarf: '#ff6a2e', hat: '#2e2624', shield: '#3a302e', plume: '#ff6a2e', plumeHi: '#ffcf4a' },
  carnival: { tun: '#5a3aa8', pant: '#2a1a4a', boot: '#ffcf4a', arm: '#7a5ad8', trim: '#ffd24a', hood: '#3a2478', vest: '#ffd24a', scarf: '#ff7ab8', hat: '#3a2478', shield: '#5a3aa8', plume: '#ffd24a', plumeHi: '#fff4b0' },
  tidal: { tun: '#1f8a9a', pant: '#163a4a', boot: '#e8c070', arm: '#5ac8c8', trim: '#ffcf4a', hood: '#126a7a', vest: '#f0e6d0', scarf: '#ff8a7a', hat: '#126a7a', shield: '#1f8a9a', plume: '#ff8a7a', plumeHi: '#ffc8b8' },
  sakura: { tun: '#ffd0e4', pant: '#8a4a6a', boot: '#fff4f8', arm: '#ffe6f0', trim: '#ff7ab0', hood: '#ff9ac8', vest: '#ffffff', scarf: '#ff7ab0', hat: '#ff9ac8', shield: '#ffd0e4', plume: '#ff7ab0', plumeHi: '#ffe0ee' },
  patron: { tun: '#2a2a5a', pant: '#1a1a36', boot: '#ffcf4a', arm: '#3a3a7a', trim: '#ffcf4a', hood: '#1e1e48', vest: '#ffcf4a', scarf: '#ffe27a', hat: '#1e1e48', shield: '#2a2a5a', plume: '#ffe27a', plumeHi: '#fff6c8' }
};
function hero(cls, wt = 0, adv = null, gear = null, outfit = null) {
  const c = { shield: '#3d7bf0', plume: '#ff4a3d', plumeHi: '#ff9a8a', ...HC[cls], ...(ADVC[adv] || {}), ...(OUTFIT[outfit] || {}) };
  const gt = k => Math.max(0, Math.min(5, (gear && gear[k]) | 0)), bt = gt('boots');
  let back = '', torso, hair = '', hat = '', flop = null, armFs, armBs, extraHead = '';
  const sleeveF = 'M90 114C98 108 108 112 108 120L110 140C106 146 98 146 96 140Z';
  const sleeveB = 'M60 116C62 109 72 109 76 115L74 140C70 146 62 146 60 140Z';
  armFs = S(sleeveF, c.arm) + handSvg(104, 147);
  armBs = S(sleeveB, dk(c.arm, .25)) + handSvg(66, 147, 1);
  const tunic = 'M66 112C72 106 98 106 104 112L108 150C100 160 70 160 60 150Z';
  const belt = S('M61 139C75 145 95 145 107 139L108 147C95 153 74 153 61 147Z', '#6a4230', { s: 3 }) + S('M79 141h11v10h-11Z', '#ffcf4a', { w: 3, s: 2 });
  if (cls === 'novice') {
    torso = S(tunic, c.tun, { in: L('M84 112L84 138', 2.5, dk(c.tun, .3)) }) + S('M70 108C78 116 92 116 100 108L102 114C92 122 78 122 68 114Z', '#fff1d6', { s: 3 }) + belt;
    hair = S('M48 84C42 52 66 38 90 40C112 42 126 58 120 80C116 70 108 66 100 70L98 62L92 70L86 60L80 70C72 66 62 72 58 92Z', HAIR, { s: 5 });
    flop = N('flop', [90, 44], S('M86 44C82 30 90 22 100 24C94 30 92 36 94 44Z', HAIR, { w: 3.5, s: 3 }), [], -1);
  }
  if (cls === 'warrior') {
    back = G('rotate(-14 50 128)', S('M30 102C40 97 62 97 72 102C74 127 66 145 51 156C36 145 28 127 30 102Z', c.shield, { s: 6 }) +
      L('M35 106C44 102 58 102 67 106C68 126 62 140 51 149C40 140 34 126 35 106Z', 3, c.trim) +
      (adv === 'paladin' ? S(star(51, 124, 11, 5, 8), c.trim, { w: 2.5, s: 2 }) + F(E(51, 124, 4), '#fff7c2') : adv === 'berserker' ? L('M38 110L64 142M64 110L38 142', 3, dk(c.shield, .4)) + S(E(51, 126, 7), '#aab5c5', { w: 2.5, s: 2 }) : S('M46 112h10v4h-10ZM44 116h14l-2 18h-10Z', c.trim, { w: 2.5, s: 2 }) + F(E(51, 125, 3.5, 5), '#fff7c2')));
    torso = S(tunic, c.arm, { s: 6, in: L('M84 112C82 124 82 132 84 140', 2.5, dk(c.arm, .3)) + F(E(76, 120, 6, 4), '#fff', .45) }) +
      S('M72 150L96 150L93 164L75 164Z', c.tun, { s: 3 }) + belt + S('M70 108C80 115 92 115 100 108L101 114C92 121 79 121 69 114Z', c.trim, { s: 2.5, w: 3.5 });
    armFs = S(sleeveF, c.tun) + handSvg(104, 147) + S('M86 117C88 104 112 104 113 119C106 125 93 125 86 117Z', c.arm, { s: 4 }) + L('M90 116C96 112 104 112 110 116', 2.5, c.trim);
    armBs = S(sleeveB, dk(c.tun, .25)) + handSvg(66, 147, 1) + S('M56 118C56 106 76 104 80 116C74 123 62 124 56 118Z', dk(c.arm, .2), { s: 4 });
    hair = S('M88 66L94 78L98 67L104 76L108 65L112 72L114 62Z', HAIR, { w: 3, s: 2 });
    hat = S('M46 92C38 56 62 36 86 36C112 36 126 54 122 76L116 76C108 66 96 63 86 65C76 67 70 76 70 88L66 102C56 104 48 100 46 92Z', c.arm, { s: 7, in: F(E(70, 50, 14, 7), '#fff', .45) }) +
      L('M114 71C106 62 95 59 85 61C75 63 67 72 66 86', 3.5, c.trim) +
      F(E(58, 64, 2.4), dk(c.arm, .4)) + F(E(54, 76, 2.4), dk(c.arm, .4)) + F(E(56, 88, 2.4), dk(c.arm, .4)) +
      S('M64 44C78 34 100 34 112 46L108 52C98 43 80 43 69 51Z', c.trim, { w: 3.5, s: 3 });
    flop = N('flop', [88, 42], S('M64 46C54 32 62 16 80 18C92 10 110 16 112 30C118 36 114 46 108 46C96 38 78 38 64 46Z', c.plume, { s: 6, in: L('M72 36C80 26 92 24 104 28M74 42C84 34 96 32 108 38', 2.5, c.plumeHi) }), [], -1);
    if (adv === 'berserker') {
      flop = null;
      hat += S('M62 50C46 44 36 30 38 14C46 26 56 32 70 38Z', '#f4ead0', { w: 3.5, s: 3, in: L('M44 26l8 2M48 34l8 1', 2, dk('#f4ead0', .3)) }) + S('M108 46C122 38 128 24 124 10C118 22 110 28 100 34Z', '#f4ead0', { w: 3.5, s: 3 });
      back += S('M34 98C48 90 70 92 82 100C80 110 74 116 66 118C56 112 44 110 34 112Z', '#8a5a36', { w: 3.5, s: 4, in: L('M42 102l4 6M54 100l3 7M66 101l2 7', 2, dk('#8a5a36', .35)) });
    }
    if (adv === 'paladin') hat += sparkle(118, 34, 5) + sparkle(46, 40, 3.5);
    if (adv === 'hellknight') {
      flop = N('flop', [88, 40], flame(88, 44, 40, 16, '#ff3a1e', '#ffc24a') + flame(80, 44, 26, 9, '#b65cff', '#e6c8ff'), [], -1);
      hat += S('M62 52C48 46 40 32 44 14C50 28 58 36 72 42Z', '#2a2632', { w: 3.5, s: 3, lc: '#5e5a6e', in: L('M50 28l7 3M53 36l7 2', 2, '#ff5a2e', .8) }) + S('M108 46C122 38 128 24 124 8C118 22 110 28 100 34Z', '#2a2632', { w: 3.5, s: 3, lc: '#5e5a6e' }) +
        L('M70 80C84 76 104 74 124 74', 9, O) + L('M70 80C84 76 104 74 124 74', 5, '#1a1620') + aura(106, 76, 10, '#ffd0a0', '#ff3a1e') + F(E(106, 76, 3.4, 2), '#ffb02e') + F(E(120, 75, 2.6, 1.6), '#ffb02e') + sparkle(56, 46, 3.5, '#d6a8ff');
      back = G('rotate(-14 50 128)', S('M30 102C40 97 62 97 72 102C74 127 66 145 51 156C36 145 28 127 30 102Z', c.shield, { s: 6 }) + L('M35 106C44 102 58 102 67 106C68 126 62 140 51 149C40 140 34 126 35 106Z', 3, c.trim) +
        aura(51, 124, 16, '#e6c8ff', '#b65cff') + S('M38 124C44 114 58 114 64 124C58 134 44 134 38 124Z', '#b65cff', { w: 2.5, s: 2, lc: '#e6c8ff' }) + F(E(51, 124, 3.4, 5), '#1a1620') + L('M51 104L51 112M51 136L51 146', 2.5, c.trim)) +
        S('M34 98C46 92 70 94 82 100L78 176L64 168L56 180L46 168L34 176Z', '#4a1620', { w: 3.5, s: 4, in: L('M46 104L44 164M64 104L64 160', 2, '#2a0c12', .8) });
    }
  }
  if (cls === 'archer') {
    back = G('rotate(22 56 126)', S('M47 100h18l-3 48h-12Z', '#8a5230', { s: 5 }) + S('M45 108h22v6h-22Z', c.scarf, { w: 3, s: 2 }) +
      [48, 55, 62].map((x, i) => S(`M${x} 100l-4-14l4 4l3-8l3 8l4-4l-4 14Z`, ['#ff5a4a', '#fff1d6', '#ff5a4a'][i], { w: 2.5, s: 2 })).join(''));
    torso = S(tunic, c.tun, { s: 6 }) + S('M66 112L80 112L77 152L62 150Z', c.vest, { s: 3 }) + S('M100 112L92 112L94 152L107 150Z', c.vest, { s: 3 }) +
      L('M68 114L104 148', 7, O) + L('M68 114L104 148', 4, '#6a4230') + belt +
      S('M66 106C78 115 94 115 104 106L105 115C94 124 76 124 65 115Z', c.scarf, { s: 3 });
    armFs = S(sleeveF, c.tun) + S('M96 134h14l1 8h-15Z', c.vest, { w: 3, s: 2 }) + handSvg(104, 147);
    hair = S('M86 64L92 76L96 66L102 74L106 64L112 70L114 62Z', HAIR, { w: 3, s: 2 });
    hat = S('M46 96C36 58 60 36 86 36C112 36 126 54 121 76C114 66 102 61 88 63C74 65 68 76 68 92L62 102C54 104 48 100 46 96Z', c.hood, { s: 7, in: F(E(74, 46, 14, 6), '#fff', .3) }) +
      S('M60 50C64 32 76 22 92 18C86 28 76 40 66 52Z', '#ff5a4a', { w: 3, s: 2, in: L('M64 48C70 38 78 30 86 24', 1.5, '#ffb0a0') });
    flop = N('flop', [56, 52], S('M60 44C44 44 28 52 12 70C26 66 38 70 50 80C54 66 58 56 60 44Z', dk(c.hood, .12), { s: 5 }) +
      (adv === 'warden' ? [[22, 66], [36, 70], [30, 58]].map(([x, y], i) => S(`M${x} ${y}C${x - 8} ${y - 8} ${x - 2} ${y - 16} ${x + 8} ${y - 14}C${x + 10} ${y - 6} ${x + 6} ${y} ${x} ${y}Z`, ['#9ad65a', '#6fbf4a', '#c8e07a'][i], { w: 2.5, s: 2 })).join('') : ''), [], -1);
    if (adv === 'warden') hat += [[66, 40, -1], [100, 36, 1]].map(([x, y, d]) => L(`M${x} ${y}C${x - d * 4} ${y - 14} ${x + d * 2} ${y - 24} ${x + d * 6} ${y - 32}M${x - d * 1} ${y - 14}L${x - d * 10} ${y - 20}M${x + d * 3} ${y - 24}L${x + d * 12} ${y - 26}`, 8, O) + L(`M${x} ${y}C${x - d * 4} ${y - 14} ${x + d * 2} ${y - 24} ${x + d * 6} ${y - 32}M${x - d * 1} ${y - 14}L${x - d * 10} ${y - 20}M${x + d * 3} ${y - 24}L${x + d * 12} ${y - 26}`, 4, '#d8b48a')).join('');
    if (adv === 'sharpshooter') { hat += S('M60 50C64 32 76 22 92 18C86 28 76 40 66 52Z', '#ffcf4a', { w: 3, s: 2 }) + S('M70 46C80 20 100 8 118 6C108 16 94 30 80 48Z', '#fff4e0', { w: 3, s: 2, in: L('M76 44C86 26 100 14 112 10', 1.6, '#c8b8a0') }); extraHead = S('M88 78C92 74 104 74 106 80L104 92C98 96 90 94 88 90Z', '#2b2440', { w: 2.5, s: 2 }) + L('M106 80L122 76M88 80L56 76', 3, '#2b2440'); }
  }
  if (cls === 'mage') {
    torso = S('M66 110C72 104 98 104 104 110L114 168C96 176 72 176 54 168Z', c.tun, { s: 7, in: F(star(72, 150, 5), lt(c.tun, .5), .7) + F(star(98, 132, 3.5), lt(c.tun, .5), .7) }) +
      L('M85 112L87 172', 8, O) + L('M85 112L87 172', 4.5, c.trim) +
      S('M62 132C76 138 94 138 108 132L109 139C94 145 76 145 61 139Z', '#ffcf4a', { s: 2, w: 3 }) +
      S('M60 112C72 125 98 125 110 112L104 104C92 114 76 114 66 104Z', lt(c.tun, .25), { s: 3 });
    armFs = S('M90 114C98 108 108 112 108 120L117 142C109 150 96 148 94 142Z', c.tun, { in: L('M95 142C102 146 110 146 117 142', 3, c.trim) }) + handSvg(104, 148);
    armBs = S('M60 116C62 109 72 109 76 115L74 142C68 148 58 148 56 142Z', dk(c.tun, .25)) + handSvg(65, 148, 1);
    hair = S('M84 62L90 76L94 66L100 74L104 63L110 70L113 60Z', HAIR, { w: 3, s: 2 }) + S('M50 70C46 78 46 86 50 94L58 84Z', HAIR, { w: 3, s: 2 });
    extraHead = L(E(96, 85, 8.5, 9), 2.6) + L(E(111.5, 84, 6.5, 8.2), 2.6) + L('M104.5 84h1', 2.6) + F(E(96, 85, 8.5, 9), '#cdf3ff', .22) + F(E(111.5, 84, 6.5, 8.2), '#cdf3ff', .22) + L('M90 80l4-4', 1.6, '#fff', .9);
    hat = S('M56 62C62 42 70 26 82 16L100 58Z', c.hat, { s: 6, in: F(star(80, 40, 6), '#ffe27a') + F(star(90, 52, 3.5), '#ffe27a') }) +
      S('M55 54C70 49 92 49 101 53L102 60C90 56 70 56 55 62Z', c.trim, { w: 3, s: 2 }) +
      S('M32 66C48 54 106 48 132 60C122 70 60 78 32 66Z', c.hat, { s: 4 });
    flop = N('flop', [80, 22], S('M86 18C76 6 62 4 46 12C54 16 60 22 68 30C72 24 78 20 86 18Z', dk(c.hat, .08), { s: 4 }) +
      (adv === 'pyromancer' ? flame(46, 10, 22, 9, '#ff6a2e', '#ffe27a') : adv === 'stormcaller' ? S('M50 -4L40 12L48 12L42 26L58 8L50 8L56 -4Z', '#ffe27a', { w: 2.5, s: 2 }) : F(star(46, 12, 6), '#ffe27a') + L(star(46, 12, 6), 2.5)), [], -1);
    if (adv === 'pyromancer') torso += flame(72, 156, 12, 5, '#ff8a2e', '#ffe27a') + flame(98, 152, 10, 4, '#ff8a2e', '#ffe27a');
    if (adv === 'stormcaller') torso += S('M74 140L68 152L73 152L69 162L80 148L75 148L79 140Z', c.trim, { w: 2, s: 1.5 }) + S('M100 124L95 133L99 133L96 141L104 130L100 130L103 124Z', c.trim, { w: 2, s: 1.5 });
  }
  if (cls === 'druid') {
    const mf = adv === 'moonfang', gc = adv === 'grovecaller';
    const lf = (x, y, r, a, cl) => G(`rotate(${a} ${x} ${y})`, S(`M${x} ${y}C${x + r * .5} ${y - r * .7} ${x + r * 1.5} ${y - r * .7} ${x + r * 2} ${y}C${x + r * 1.5} ${y + r * .7} ${x + r * .5} ${y + r * .7} ${x} ${y}Z`, cl, { w: 2.5, s: 1.2, in: L(`M${x + 1} ${y}L${x + r * 1.8} ${y}`, 1.2, dk(cl, .3)) }));
    const cres = (x, y, r, cl) => S(`M${x + r * .3} ${y - r}C${x - r * 1.4} ${y - r} ${x - r * 1.4} ${y + r} ${x + r * .3} ${y + r}C${x - r * .55} ${y + r * .5} ${x - r * .55} ${y - r * .5} ${x + r * .3} ${y - r}Z`, cl, { w: 2.2, s: 1 });
    const amb = (x, y, r) => aura(x, y, r * 2.4, '#ffe9a0', c.scarf) + S(E(x, y, r, r * 1.15), c.scarf, { w: 2.2, s: 1.2, in: F(E(x - r * .3, y - r * .35, r * .3, r * .35), '#fff', .8) });
    const fang = (x, y) => P(`M${x} ${y}l2 6l2.6 -6Z`, '#fff4e0', 2);
    const lc = mf ? dk(c.tun, .25) : dk(c.tun, .18);
    if (mf) back = S('M66 104C56 126 44 150 32 178L42 172L46 184L56 174L62 186L70 174L78 184L84 170L92 176L98 110Z', c.hood, { s: 6, in: L('M60 124C54 140 48 156 42 168M74 120C70 138 68 156 66 174', 2.2, dk(c.hood, .3)) }) + G('translate(52 148)', aura(0, 0, 13, '#ffd0d6', c.scarf) + cres(0, 0, 11, c.scarf));
    else back = S(gc ? 'M64 102C52 124 38 152 28 182C46 192 74 190 94 180L100 108Z' : 'M66 106C56 126 46 150 36 176C52 184 72 182 90 176L98 110Z', lc, { s: 6, in: L('M60 124C54 140 48 156 42 170M74 120C70 138 68 156 66 176', 2, dk(lc, .3)) + F(E(56, 140, 7, 4), lt(lc, .2), .7) + F(E(74, 160, 8, 4), lt(lc, .2), .7) }) +
      (gc ? [[30, 180, 0], [42, 186, 1], [56, 188, 0], [70, 188, 1], [84, 184, 0]] : [[38, 176, 0], [50, 181, 1], [62, 182, 0], [76, 180, 1]]).map(([x, y, i]) => lf(x, y - 4, 6.5, 80 + (i ? 14 : -10), i ? c.tun : lt(c.tun, .1))).join('') + (gc ? amb(50, 150, 3.2) + amb(72, 168, 2.6) : '');
    const belt2 = L('M61 142C75 148 95 148 107 142', 8, O) + L('M61 142C75 148 95 148 107 142', 4.5, mf ? '#5a4a6a' : '#c8a46a') + S('M88 144C84 152 86 158 90 160L94 146Z', mf ? '#8a90b0' : '#c8a46a', { w: 2.5, s: 1.5 }) +
      S('M64 146h12v12h-12Z', dk(c.pant, -.1), { w: 3, s: 2, in: L('M64 150h12', 1.6, dk(c.pant, .4)) });
    const skirt = [62, 70, 78, 86, 94, 102].map((x, i) => lf(x - 1, 149, 5.5 + (i % 2) * 1.2, 84 + (i - 2.5) * 7, i % 2 ? c.tun : dk(c.tun, .14))).join('');
    const collar = S(fluff(84, 109, 28, 9, 11, .2, 8), c.vest, { s: 3, in: L('M64 112l3 3M76 116l2 3M92 116l-1 3M104 112l-3 3', 1.6, dk(c.vest, .3)) });
    const neck = L('M70 116C74 128 96 128 100 116', 4.5, O) + L('M70 116C74 128 96 128 100 116', 2, mf ? '#8a90b0' : '#c8a46a') +
      (gc ? amb(85, 128, 5) : mf ? fang(73.6, 121) + fang(94.6, 121) + S('M80 122C80 132 90 132 90 122Z', '#e4e8f4', { w: 2.5, s: 1.5 }) + cres(86, 126, 4.2, c.scarf) :
        fang(74.6, 122) + fang(93.6, 122) + S(E(85, 128, 6), '#a8703e', { w: 2.5, s: 2, in: L('M85 128m-3 0a3 3 0 1 1 3 3a2 2 0 0 1 -2 -2', 1.5, c.scarf) }));
    torso = skirt + S(tunic, c.tun, { s: 6, in: L('M84 128L84 142', 2.4, dk(c.tun, .3)) + F(E(74, 122, 6, 4), '#fff', .2) }) + belt2 + collar + neck;
    const sh = gc ? S('M86 118C86 105 112 103 114 118C106 126 93 126 86 118Z', c.vest, { s: 4, in: L('M92 110C94 116 93 120 94 124M100 107C102 114 101 120 102 125M108 110C109 115 108 119 109 122', 1.4, dk(c.vest, .35)) }) + lf(94, 106, 5, -30, '#6fc24a') + amb(108, 112, 2.6)
      : S(fluff(99, 116, 12, 9, 7, .22, 10), mf ? c.hood : c.vest, { s: 3 });
    const brc = (b) => S(b ? 'M60 128L75 128L74 140L60 140Z' : 'M95 128L110 126L111 140L97 142Z', b ? dk(c.vest, .4) : dk(c.vest, .2), { w: 2.8, s: 1.5, in: L(b ? 'M60 132h15M60 136h15' : 'M96 131l14 -2M96 136l15 -2', 1.6, mf ? c.trim : '#e8d2a8') });
    armFs = S(sleeveF, c.arm) + brc(0) + (mf ? S('M110 128l7 -3l-5 6ZM111 134l7 -2l-6 5Z', '#f4ecd8', { w: 2, s: 1 }) : '') + handSvg(104, 147) + sh;
    armBs = S(sleeveB, dk(c.arm, .25)) + brc(1) + handSvg(66, 147, 1) + S(fluff(68, 117, 11, 8, 7, .22), dk(gc ? c.vest : mf ? c.hood : c.vest, .25), { s: 3 });
    hair = S('M86 64L92 76L96 66L102 74L106 64L112 70L114 62Z', HAIR, { w: 3, s: 2 });
    const hood = 'M46 96C36 58 58 34 86 34C112 34 126 52 121 76C114 66 102 61 88 63C74 65 68 76 68 92L62 102C54 104 48 100 46 96Z';
    const tufts = S('M50 100L38 98L44 92L34 86L42 82L34 74L42 70L38 60L50 64Z', dk(c.hood, .12), { w: 3.5, s: 3 });
    if (gc) {
      const tw = [[58, 50, -1, 18], [70, 42, -1, 24], [86, 38, 1, 26], [102, 40, 1, 22], [114, 48, 1, 16]];
      const br = tw.map(([x, y, d, h]) => `M${x} ${y}C${x + d * 2} ${y - h * .5} ${x - d * 2} ${y - h * .8} ${x + d * 3} ${y - h}M${x + d} ${y - h * .5}L${x + d * 8} ${y - h * .7}`).join('');
      hat = L(br, 10, O) + L(br, 5.5, '#8a5a32') + L(br, 1.6, '#c8925a', .7) +
        tw.map(([x, y, d, h], i) => lf(x + d * 8, y - h * .7, 4.5, d > 0 ? -40 : 220, i % 2 ? '#6fc24a' : '#9ad65a')).join('') +
        S(hood, c.hood, { s: 7, in: F(E(74, 46, 14, 6), '#fff', .25) + F(E(58, 80, 6, 10), dk(c.hood, .25), .6) }) +
        [[60, 96, 150], [52, 84, 170], [50, 70, 190], [104, 66, 20], [116, 70, 0]].map(([x, y, a], i) => lf(x, y, 5, a, i % 2 ? '#6fc24a' : '#9ad65a')).join('') +
        L('M52 64C64 46 98 40 120 54', 9, O) + L('M52 64C64 46 98 40 120 54', 5, '#8a5a32') + L('M54 61C66 46 96 42 118 53', 1.6, '#c8925a') +
        tw.map(([x, y, d, h]) => amb(x + d * 3, y - h, 4)).join('') + S(E(87, 44, 4.5, 5), c.trim, { w: 2.5, s: 1.5 }) + amb(87, 44, 2.6);
      extraHead = F(E(88, 96, 1.6), c.scarf) + F(E(92, 99, 1.3), c.scarf) + F(E(86, 101, 1.2), c.scarf);
      flop = N('flop', [52, 62], lf(52, 62, 7, 160, '#6fc24a') + lf(50, 66, 6, 130, '#4f9a4a') + amb(40, 68, 2.4), [], -1);
    } else {
      const ears = mf ? S('M54 50L56 20L74 42Z', dk(c.hood, .15), { w: 3.5, s: 3, in: F('M58 42L58 30L67 41Z', dk(c.hood, .45)) }) + S('M90 40L104 10L112 42Z', c.hood, { w: 3.5, s: 3, in: F('M96 38L103 22L107 39Z', '#ff9aa8', .8) })
        : S(E(60, 42, 10, 9.5), dk(c.hood, .15), { s: 3, in: F(E(61, 43, 5, 4.6), dk(c.hood, .5)) }) + S(E(98, 34, 10.5, 10), c.hood, { s: 3, in: F(E(99, 35, 5.5, 5), '#e89a7a', .8) });
      const sn = mf ? 'M90 52C104 42 126 44 138 54C140 60 134 66 126 66L98 66C92 62 88 58 90 52Z' : 'M90 50C102 42 120 42 128 50C134 56 132 66 124 68L98 67C92 62 88 56 90 50Z';
      const nz = mf ? [137, 55] : [128, 53];
      hat = ears + tufts + S(hood, c.hood, { s: 7, in: F(E(70, 46, 14, 6), '#fff', .3) + L('M54 86l-4 4M56 74l-5 2M62 60l-4 -2', 1.8, dk(c.hood, .3)) }) +
        S(sn, c.vest, { s: 4, in: F(E(110, 50, 10, 3), '#fff', .45) }) + S(E(nz[0], nz[1], 5.5, 4.5), '#3a2630', { w: 2.5, s: 1.5, in: F(E(nz[0] - 1.5, nz[1] - 1.5, 1.6, 1), '#fff', .8) }) +
        fang(103, 65.5) + fang(117, 66) + L('M82 52C88 44 96 42 100 46', 3.5, O) + F(E(94, 49, 3.2, 2.3), O) + F(E(95, 48.4, 1.2), c.scarf) +
        (mf ? cres(76, 48, 7, c.scarf) + L('M64 60l6 -3M62 68l6 -2', 2.6, c.scarf) : F(star(74, 50, 5, 2.4, 4, 0), c.scarf, .9) + L('M64 62l5 -3M62 70l5 -2', 2.4, c.scarf, .9));
      extraHead = mf ? L('M84 92l8 6M82 98l8 5', 2.6, c.scarf) : L('M84 93q4 2 7 1M84 98q4 2 7 1', 2.2, '#4f9a4a');
      flop = N('flop', [52, 64], L('M52 64C46 70 42 76 42 84', 2.2, O) + S('M38 84C36 92 40 98 44 102C46 96 48 90 46 84Z', mf ? '#e4e8f4' : '#fff4e0', { w: 2.2, s: 1.2 }) + S(E(42, 82, 3.4), mf ? c.scarf : '#a8703e', { w: 2, s: 1 }) +
        lf(46, 74, 5, 100, mf ? c.hood : '#6fc24a'), [], -1);
    }
  }
  if (cls === 'mage') { var legs = [N('legB', [78, 150], leg(76, c, 1, bt)), N('legF', [92, 150], leg(90, c, 0, bt))]; }
  else { var legs = [N('legB', [78, 146], leg(76, c, 1, bt)), N('legF', [92, 146], leg(90, c, 0, bt))]; }
  const wr = { warrior: 40, novice: 40, archer: 18, mage: 30, druid: 20 }[cls];
  const wpn = N('wpn', [104, 147], G(`translate(104 147) rotate(${wr})`, weaponArt[cls](wt)));
  if (cls === 'archer') wpn.svg = G('translate(104 147) rotate(18) scale(.9)', bow(wt));
  const gx = gearFx(cls, c, gt('helmet'), gt('armor'), gt('gloves'));
  back = gx.back0 + back; torso += gx.torso; armFs += gx.armF; armBs += gx.armB;
  const headKids = [N('eyes', [104, 84], eyesSvg())];
  if (flop) headKids.push(flop);
  const armF = N('armF', [98, 120], armFs, [wpn], 0);
  if (cls === 'mage' || cls === 'druid') wpn.z = -1;
  return {
    k: 'hero', cls, box: [20, 0, 140, 200],
    root: N('root', [84, 192], '', [
      ...(back ? [N('back', [56, 112], back)] : []),
      N('armB', [68, 120], armBs),
      ...legs,
      N('torso', [84, 150], torso),
      N('head', [82, 110], gx.head0 + headSvg() + hair + faceSvg() + hat + extraHead + gx.head1, headKids),
      armF
    ])
  };
}

function snapjaw() {
  const g = '#5ec456', jaw = '#9be04a', pink = '#ff5f86';
  const root = (x, d) => S(d, '#a8693f', { s: 3 });
  const teethU = [44, 54, 64, 74, 84].map(x => P(`M${x} ${66 - (x - 40) * .08}l4 9l4 -9Z`, '#fff4d6', 2.5)).join('');
  const teethL = [48, 58, 68, 78].map(x => P(`M${x} ${72 - (x - 40) * .1}l4 -8l4 8Z`, '#fff4d6', 2.5)).join('');
  return {
    k: 'mon', box: [10, 10, 130, 135],
    root: N('root', [75, 140], '', [
      N('legB', [82, 122], root(0, 'M80 120C86 130 92 135 100 139L86 141C79 136 75 128 75 122Z')),
      N('armB', [90, 98], S('M90 98C102 86 118 86 128 94C118 104 102 106 90 102Z', dk(g, .25), { s: 3, in: L('M94 99C106 96 116 94 124 94', 2, dk(g, .5)) })),
      N('body', [75, 130], S('M75 82C90 82 98 96 98 108C98 122 88 130 75 130C62 130 52 122 52 108C52 96 60 82 75 82Z', g, { s: 6, in: F(E(70, 112, 10, 12), lt(g, .35), .7) }) +
        S('M54 118C44 120 40 128 44 134C54 132 60 126 62 120Z', dk(g, .1), { w: 3, s: 3 }) + S('M94 118C104 120 108 128 104 134C94 132 88 126 88 120Z', dk(g, .1), { w: 3, s: 3 })),
      N('legF', [68, 122], root(0, 'M66 120C64 130 58 135 48 139L62 141C69 136 73 128 73 122Z')),
      N('armF', [62, 100], S('M62 100C48 92 32 94 22 106C36 112 52 110 62 104Z', g, { s: 3, in: L('M58 102C46 102 34 104 26 106', 2, dk(g, .4)) })),
      N('head', [88, 84], S('M100 60C86 46 54 50 40 70C52 82 86 84 100 64Z', '#7a1f3d', { w: 3 }) + S('M58 70C66 66 76 68 80 74C70 78 62 76 58 70Z', pink, { w: 0 }), [
        N('jawL', [100, 64], teethL + S('M102 62C100 80 80 90 58 88C46 87 38 80 34 72C56 76 80 72 102 62Z', jaw, { s: 5, in: F(E(70, 82, 4, 3), lt(jaw, .5)) + F(E(84, 78, 3, 2.4), lt(jaw, .5)) })),
        N('jawU', [100, 62], teethU + S('M102 64C106 40 88 26 64 28C44 30 34 46 32 68C56 62 80 60 102 64Z', jaw, { s: 6, in: S('M34 66C56 58 80 56 102 62L102 66C80 62 56 64 34 70Z', pink, { w: 0 }) + F(E(84, 40, 4, 3), lt(jaw, .5)) + F(E(94, 50, 3, 2.5), lt(jaw, .5)) }) +
          eyeW(52, 40, 9, 10, 48, 42, 4.5) + eyeW(68, 36, 7.5, 9, 64, 38, 3.8) + L('M42 28L58 32', 3.5) + L('M62 27L76 30', 3.5))
      ])
    ])
  };
}
function bogblob() {
  const c = '#c77dff';
  return {
    k: 'mon', box: [10, 30, 130, 115],
    root: N('root', [75, 140], '', [
      N('armB', [104, 112], S('M104 108C114 104 122 110 120 118C114 120 108 116 104 114Z', dk(c, .25), { w: 3.5, s: 3 }), [], -1),
      N('body', [75, 140], S('M28 138C22 120 26 96 42 82C54 70 66 66 76 66C96 66 116 82 122 104C126 120 124 132 120 138C112 142 106 136 100 140C92 144 86 138 78 140C70 142 64 136 56 140C46 144 36 142 28 138Z', c, { s: 9, l: 3, in: F(E(96, 118, 5), lt(c, .45), .8) + F(E(106, 104, 3), lt(c, .45), .8) + F(E(88, 128, 2.5), lt(c, .45), .8) }) +
        F('M44 88C50 78 60 74 68 74C60 78 52 84 48 92Z', '#fff', .75) + F(E(40, 98, 3), '#fff', .7) +
        P('M44 112C52 126 74 126 82 110C70 116 56 116 44 112Z', '#5a1a4a', 3) + P('M68 114l4 7l4 -8Z', '#fff', 2) + F(E(58, 120, 6, 2.5), '#ff7aa8') +
        F(E(42, 108, 5, 3), '#ff7aa8', .55) + F(E(84, 104, 4, 2.5), '#ff7aa8', .55), [
        N('eyes', [62, 96], eyeD(52, 96, 6, 8.5) + eyeD(72, 94, 5, 7.5) + L('M45 84l12 3', 3) + L('M68 82l10 2', 3))
      ]),
      N('armF', [40, 112], S('M42 108C32 104 22 110 24 118C30 121 38 117 42 115Z', c, { w: 3.5, s: 3 })),
      N('hat', [80, 68], S('M52 66C54 54 100 50 108 62C104 72 60 76 52 66Z', '#5fcf5a', { s: 4, in: L('M80 58L78 66', 2.5, dk('#5fcf5a', .4)) }) +
        [0, 72, 144, 216, 288].map(a => S(E(84 + 6 * Math.cos(a * Math.PI / 180), 50 + 5 * Math.sin(a * Math.PI / 180), 5, 4), '#ffb3d1', { w: 2.5, s: 2 })).join('') + S(E(84, 50, 3.5), '#ffd84a', { w: 2, s: 1.5 }))
    ])
  };
}
function boar() {
  const c = '#a8643c', hoof = '#4a3030';
  const legS = (x, b) => S(`M${x - 8} 116L${x + 8} 116L${x + 8} 134L${x - 8} 134Z`, b ? dk(c, .3) : c, { s: 3 }) + S(`M${x - 9} 130h18v6c0 4 -18 4 -18 0Z`, b ? dk(hoof, .2) : hoof, { s: 2, w: 3.5 });
  const thorns = [[52, 72, -20], [66, 64, -8], [82, 62, 4], [98, 64, 14], [114, 70, 26], [126, 80, 38]].map(([x, y, r]) =>
    G(`rotate(${r} ${x} ${y})`, S(`M${x - 7} ${y + 4}L${x} ${y - 16}L${x + 7} ${y + 4}Z`, '#e8e0c8', { w: 3, s: 2 }))).join('');
  return {
    k: 'mon', box: [0, 40, 150, 105],
    root: N('root', [80, 140], '', [
      N('legB1', [62, 118], legS(62, 1)), N('legB2', [116, 118], legS(116, 1)),
      N('tail', [132, 92], L('M130 92C142 84 148 94 140 98C134 101 140 106 146 102', 7, O) + L('M130 92C142 84 148 94 140 98C134 101 140 106 146 102', 3.5, c), [], -1),
      N('body', [86, 128], thorns + L('M46 78C64 66 100 62 130 86', 11, O) + L('M46 78C64 66 100 62 130 86', 7, '#3f8f4a') + L('M50 76C66 68 96 64 124 82', 2, '#7fd07a') +
        S('M40 90C44 68 78 62 104 68C124 72 136 88 134 106C132 122 116 128 96 128L58 128C44 128 36 114 40 90Z', c, { s: 8, in: F('M56 120C70 126 100 126 116 118C108 112 70 112 56 120Z', lt(c, .4), .8) })),
      N('legF1', [56, 118], legS(56)), N('legF2', [108, 118], legS(108)),
      N('head', [56, 98], S('M60 74C42 68 22 80 16 96C12 108 18 118 30 120C42 122 54 116 62 110Z', c, { s: 6 }) +
        S('M16 98C8 98 4 110 10 116C16 120 26 116 26 106C26 100 20 96 16 98Z', '#f5a59a', { s: 3, in: F(E(10, 106, 1.8, 3), dk('#f5a59a', .5)) + F(E(17, 106, 1.8, 3), dk('#f5a59a', .5)) }) +
        S('M26 114C20 118 20 128 28 132C28 124 30 120 33 117Z', '#fff4d6', { w: 3, s: 2 }) +
        P(E(36, 92, 6, 6.5), '#fff', 3) + F(E(33, 93, 3.4, 4), '#3a0a14') + F(E(34.5, 91, 1.2), '#fff') + L('M27 82L44 88', 4.5) +
        F(E(40, 106, 5, 3), '#ff7d8a', .5) + L('M30 112q6 3 10 -1', 2.6), [
        N('ear', [56, 80], S('M50 80L54 60L66 80Z', dk(c, .12), { w: 3.5, s: 3, in: F('M55 76L56 66L61 76Z', '#f5a59a') }))
      ])
    ])
  };
}
function gobbin() {
  const sk = '#a8d84a', tun = '#9a6a3e';
  return {
    k: 'mon', box: [10, 10, 130, 135],
    root: N('root', [72, 140], '', [
      N('armB', [86, 98], S('M82 94C90 92 96 98 94 106L94 116C90 120 84 118 84 114Z', dk(sk, .25), { w: 3.5, s: 3 }) +
        S(E(98, 112, 14, 15), '#8a96a6', { s: 4, in: L(E(98, 112, 8, 9), 2, dk('#8a96a6', .4)) }) + S(E(98, 112, 3.5), '#5a4a3a', { w: 2.5, s: 1.5 }), [], -1),
      N('legB', [78, 122], S('M76 120h9v14h-9Z', dk(sk, .25), { s: 2, w: 3.5 }) + S('M74 132h14c6 0 8 4 4 7h-20c-2 0 -2-5 2-7Z', dk(sk, .25), { s: 2, w: 3.5 })),
      N('legF', [64, 122], S('M60 120h9v14h-9Z', sk, { s: 2, w: 3.5 }) + S('M58 132h12c4 2 4 7 2 7h-20c-4-3-2-7 6-7Z', sk, { s: 2, w: 3.5 })),
      N('torso', [72, 120], S('M56 92C62 87 84 87 90 92L94 122C84 128 62 128 52 122Z', tun, { s: 5, in: S('M64 104h10v8h-10Z', '#cf9a5a', { w: 2, s: 1.5 }) + L('M65 105l8 6M73 105l-8 6', 1.5, dk(tun, .5)) }) +
        L('M54 114C64 118 82 118 92 114', 6, O) + L('M54 114C64 118 82 118 92 114', 3, '#e8c27a')),
      N('head', [72, 90], S('M96 58C110 46 126 42 134 44C126 56 112 68 98 72Z', sk, { s: 4, in: F('M102 60C112 52 122 48 128 48C120 56 110 64 102 66Z', '#ff9aa8', .7) }) +
        S(E(70, 66, 30, 26), sk, { s: 6 }) +
        S('M44 56C36 46 28 40 20 40C24 50 32 58 42 62Z', dk(sk, .12), { w: 3.5, s: 3 }) +
        S('M46 66C34 64 22 70 16 78C28 81 40 78 48 72Z', sk, { w: 3.5, s: 3 }) +
        P('M38 80C48 90 66 90 76 80C64 85 50 85 38 80Z', '#4a1a2a', 3) + P('M60 84l3 7l3-7Z', '#fff4d6', 2) +
        F(E(70, 76, 5, 3), '#ff7d8a', .45) +
        S('M38 46C38 28 100 28 100 46L98 52L40 52Z', '#8a96a6', { s: 5, in: L('M44 40C58 36 80 36 94 40', 2, '#fff', .5) }) +
        S('M34 48h70v7h-70Z', dk('#8a96a6', .15), { w: 3.5, s: 2 }) + S('M100 38h18v6h-18Z', '#5a4a3a', { w: 3, s: 2 }), [
        N('eyes', [56, 62], eyeW(60, 62, 7, 7.5, 56, 63, 3.5, '#3a1a0a') + eyeW(45, 63, 5.5, 6.5, 42, 64, 2.8, '#3a1a0a') + L('M51 54L66 57', 3.5) + L('M38 55L46 57', 3))
      ]),
      N('armF', [60, 98], S('M64 94C56 90 48 96 48 104L48 114C52 120 58 118 58 114Z', sk, { w: 3.5, s: 3 }) + S(E(52, 118, 6.5, 6), sk, { w: 3.5, s: 2 }), [
        N('wpn', [52, 118], G('rotate(-28 52 118)', S('M49 128L49 76L55 76L55 128Z', '#c89a5a', { w: 3.5, s: 2 }) + S('M38 72C38 90 66 90 66 72Z', '#d0d6de', { s: 4 }) + S('M40 72C46 76 58 76 64 72C58 69 46 69 40 72Z', '#ffb24a', { w: 2.5, s: 1.5 })))
      ])
    ])
  };
}
function duskwing() {
  const w = '#6a5cff', fz = '#ffd36b';
  const wingSpot = (x, y, r) => S(E(x, y, r, r * .85), '#ff9a3d', { w: 2.5, s: 2 }) + F(E(x, y, r * .5, r * .45), O) + F(E(x + r * .15, y - r * .15, r * .16), '#fff');
  return {
    k: 'mon', fly: 1, box: [10, 10, 140, 135],
    root: N('root', [78, 140], '', [
      N('wingB', [88, 76], S('M88 76C92 42 120 24 142 34C152 48 140 72 112 84Z', dk(w, .3), { s: 4 }) + S('M90 84C110 86 128 96 130 110C116 116 100 106 90 92Z', dk(w, .35), { w: 3.5, s: 3 }), [], -1),
      N('ant', [70, 64], L('M68 64C64 48 54 40 44 38M76 62C78 46 74 34 66 26', 3.5) + [[44, 38], [66, 26]].map(([x, y]) => S(fluff(x, y, 6, 6, 6, .2), fz, { w: 2.5, s: 2 })).join('') +
        L('M62 50l-6 -2M58 44l-6 0M75 48l6 -2M73 38l6 -1', 2.2), [], -1),
      N('body', [80, 86], S(fluff(104, 96, 18, 14, 9, .14), '#e0a64a', { s: 4, in: L('M98 86L96 108M108 86L106 108', 2.5, dk('#e0a64a', .35)) }) +
        S(fluff(78, 84, 26, 24, 12, .12), fz, { s: 6 }) + S(fluff(74, 100, 14, 6, 8, .2), '#fff3c8', { w: 3, s: 2 }) +
        L('M66 108l-4 10M78 110l0 10M88 108l4 9', 3) +
        P(E(62, 80, 9.5, 11.5), '#2a2560', 3) + F(E(65, 75, 3.5, 4), '#fff') + F(E(59, 86, 2, 2.2), '#fff', .7) +
        P(E(80, 78, 7, 10), '#2a2560', 3) + F(E(82, 73, 2.8, 3.2), '#fff') +
        L('M64 95q4 3 8 0', 2.4) + F(E(54, 92, 4, 2.5), '#ff8aa0', .6)),
      N('wingF', [84, 80], S('M84 80C74 44 96 18 124 20C144 24 140 56 118 76C108 84 94 86 84 80Z', w, { s: 6, in: wingSpot(116, 44, 9) + L('M88 76C98 60 108 46 118 32', 2, lt(w, .4)) }) +
        S('M84 84C92 98 104 112 120 116C126 104 116 92 96 86Z', lt(w, .15), { w: 3.5, s: 3 }))
    ])
  };
}
function gnarlwood() {
  const bark = '#9a6438', moss = '#6fc24a', lf = ['#4caf4a', '#5fc452', '#3f9a48'];
  const clumps = [[110, 96, 40, 2], [210, 96, 38, 2], [138, 62, 36, 0], [186, 56, 32, 0], [162, 80, 48, 1]];
  const crown = clumps.map(([x, y, r, i], j) => S(fluff(x, y, r, r * .86, 9, .12, j * 20), lf[i], { s: 9, in: F(E(x - r * .3, y - r * .35, r * .25, r * .15), '#fff', .25) })).join('') +
    [[120, 70], [200, 76], [150, 40]].map(([x, y]) => S(E(x, y, 4.5), '#ff7aa8', { w: 2.5, s: 2 })).join('');
  const bird = S('M158 44C162 58 196 58 200 44C190 50 168 50 158 44Z', '#8a5a2e', { w: 3.5, s: 3, in: L('M162 48l34 2M164 52l30 0', 1.5, '#c8925a') }) +
    S('M168 44C166 30 176 22 186 24C194 26 196 36 192 44Z', '#ff4a3d', { s: 4 }) + S('M170 32L160 34L168 38Z', '#ffcc3a', { w: 2.5, s: 1.5 }) +
    P(E(176, 32, 3, 3.2), '#fff', 2) + F(E(175, 32.5, 1.6), O) + L('M171 27l8 3', 2.6) + S('M184 24C186 16 194 14 196 18C192 18 190 22 188 26Z', '#ff4a3d', { w: 2.5, s: 2 });
  const fist = (x, y, c) => S(fluff(x, y, 15, 14, 7, .14, 30), c, { s: 5 });
  return {
    k: 'boss', box: [20, 0, 270, 300],
    root: N('root', [150, 290], '', [
      N('armB', [200, 158], S('M200 146C222 154 240 172 252 194L228 206C222 188 208 176 196 170Z', dk(bark, .3), { s: 6 }) + fist(240, 206, dk(bark, .3)) +
        S('M222 168C232 160 242 160 248 164C242 170 232 172 222 170Z', dk(moss, .2), { w: 3, s: 2 }), [], -1),
      N('rootB', [184, 262], S('M170 250C190 262 212 276 236 288L196 293C184 284 172 272 160 262Z', dk(bark, .25), { s: 5 })),
      N('rootF', [118, 262], S('M122 250C108 266 88 278 62 288L102 293C116 284 128 272 136 260Z', bark, { s: 5 }) + S('M136 256C140 272 136 284 128 292L162 292C156 280 156 268 160 256Z', bark, { s: 5 })),
      N('crown', [158, 126], crown, [N('bird', [178, 50], bird)], -1),
      N('trunk', [150, 260], S('M92 120C86 160 86 212 98 256C120 266 182 266 204 256C214 212 214 160 206 120C180 108 118 108 92 120Z', bark, {
        s: 12, l: 3, in: L('M104 130C100 170 102 220 110 250M196 132C200 172 198 220 190 250M150 228C148 240 150 250 152 258', 3, dk(bark, .35)) +
          F(E(112, 230, 8, 5), dk(bark, .4)) + L(E(112, 230, 8, 5), 2.5, dk(bark, .55))
      }) +
        S('M90 132C104 116 124 112 140 116C132 126 110 130 92 140Z', moss, { w: 3.5, s: 3 }) + S('M208 136C196 118 176 114 160 118C170 126 190 130 206 142Z', moss, { w: 3.5, s: 3 }) +
        S('M104 150C112 140 132 142 138 154C128 164 110 164 104 150Z', '#2a1418', { w: 3.5 }) + S('M162 154C168 142 188 140 196 150C190 164 170 164 162 154Z', '#2a1418', { w: 3.5 }) +
        S('M144 162C136 176 144 188 156 182C160 176 156 168 152 162Z', lt(bark, .1), { w: 3.5, s: 3 }) +
        P('M110 196C130 186 170 186 190 196C184 214 118 214 110 196Z', '#2a1418', 3.5) +
        [118, 132, 148, 164, 178].map((x, i) => P(`M${x} ${193 - (i === 2 ? 2 : 0)}l5 ${i % 2 ? 9 : 7}l5 ${i % 2 ? -9 : -7}Z`, '#e8d2a8', 2.5)).join(''), [
        N('eyes', [150, 152], F(E(121, 154, 11, 8), '#ffb020', .35) + F(E(179, 152, 11, 8), '#ffb020', .35) +
          F(E(121, 154, 6.5, 5.5), '#ffd23a') + F(E(179, 152, 6.5, 5.5), '#ffd23a') + F(E(121, 154, 2.5, 4), '#7a2a00') + F(E(179, 152, 2.5, 4), '#7a2a00') + F(E(123, 152, 1.6), '#fff') + F(E(181, 150, 1.6), '#fff')),
        N('brow', [150, 140], S('M96 134C110 124 134 128 146 142L140 148C128 138 110 138 98 144Z', dk(bark, .15), { w: 3.5, s: 3 }) + S('M204 132C192 122 168 126 156 140L162 146C174 136 192 136 202 142Z', dk(bark, .15), { w: 3.5, s: 3 })),
        N('jaw', [150, 200], S('M106 200C110 216 116 224 124 222C124 234 130 242 138 238C138 250 144 258 152 252C160 258 166 250 164 238C172 242 180 234 178 222C186 224 192 214 194 200C170 210 130 210 106 200Z', moss, { s: 6, in: L('M124 210L126 222M140 214L140 232M154 214L154 242M170 212L168 228', 2.5, dk(moss, .35)) }) +
          S('M118 248C122 256 126 262 124 268C130 262 132 254 130 246Z', moss, { w: 3, s: 2 }) + S('M176 236C180 244 184 250 182 256C188 250 188 242 186 234Z', moss, { w: 3, s: 2 }))
      ]),
      N('armF', [100, 158], S('M100 146C78 154 60 172 50 194L74 206C80 188 92 176 104 170Z', bark, { s: 6 }) + fist(60, 206, bark) +
        S('M82 160C74 150 76 140 84 136C86 144 88 150 90 156Z', moss, { w: 3, s: 2 }) + S(E(70, 196, 5, 3.5), lt(bark, .3), { w: 0 }))
    ])
  };
}

function rarityMark(t) {
  if (t === 7) return `<rect x="49" y="52" width="13" height="11" rx="5" fill="${O}" fill-opacity=".8"/>` + F(star(55.5, 57.5, 4.6, 2, 8, 0), '#ffe680') + F(E(55.5, 57.5, 1.7), '#fff');
  if (t >= 6) return `<rect x="49" y="52" width="13" height="11" rx="5" fill="${O}" fill-opacity=".8"/>` + F('M55.5 53.5C59 53.5 60.5 56 60 58.5L58.5 59.5V61.5H52.5V59.5L51 58.5C50.5 56 52 53.5 55.5 53.5Z', '#7dff9a') + F(E(53.6, 57.2, 1.2), O) + F(E(57.4, 57.2, 1.2), O);
  const n = t % 3 + 1, st = t >= 3, w = n * 7 + 3, x0 = 62 - w;
  let s = `<rect x="${x0}" y="53" width="${w}" height="9" rx="4.5" fill="${O}" fill-opacity=".72"/>`;
  for (let i = 0; i < n; i++) { const x = x0 + 5 + i * 7; s += st ? F(star(x, 57.5, 3.8, 1.7), '#fff4c8') : F(E(x, 57.5, 2.1), '#fff'); }
  return s;
}
function frameIcon(inner, t) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">${inner}${t == null ? '' : rarityMark(t)}</svg>`; }
const ZONE = [null,
  { m: '#f0d2b4', a: '#ffb8a8' }, { m: '#8e80b0', a: '#c86adf' }, { m: '#bfe4ff', a: '#e6f8ff' }, { m: '#5e4046', a: '#ff6a2e' },
  { m: '#7a9a52', a: '#ff9ad6' }, { m: '#e2b872', a: '#ffcf4a' }, { m: '#eef2ff', a: '#8ad0ff' }, { m: '#868a98', a: '#f4ead0' }, { m: '#4a3a86', a: '#d68aff' }];
function motif(z) {
  const a = ZONE[z].a;
  const d = [, S('M-7 4C-8 -4 -3 -8 0 -8C3 -8 8 -4 7 4Z', a, { w: 2.5, s: 2, in: L('M0 4V-6M-3 4L-4 -5M3 4L4 -5', 1.3, dk(a, .35)) }) + S('M-3 3h6v4h-6Z', a, { w: 2, s: 1 }),
    S('M-3 0h6v7h-6Z', '#fff1d6', { w: 2.5, s: 1 }) + S('M-8 1C-8 -6 -4 -8 0 -8C4 -8 8 -6 8 1Z', a, { w: 2.5, s: 2, in: F(E(-3, -4, 1.6), '#fff') + F(E(3, -2, 1.3), '#fff') }),
    L('M0 -7V7M-6 -3.5L6 3.5M-6 3.5L6 -3.5', 4.5, O) + L('M0 -7V7M-6 -3.5L6 3.5M-6 3.5L6 -3.5', 2.2, a),
    flame(0, 8, 17, 7, a, '#ffe27a'),
    S(E(0, 4, 8, 3.6), '#5aa84a', { w: 2.5, s: 1.5 }) + S(star(0, -1, 7, 2.6, 5), a, { w: 2.2, s: 1.5 }) + F(E(0, -1, 1.8), '#ffe27a'),
    S(star(0, 0, 8.5, 5, 8), a, { w: 2.2, s: 1.5 }) + S(E(0, 0, 4.2), '#ffe27a', { w: 2, s: 1 }),
    S('M-6 8C-7 -2 0 -8 8 -8C7 0 2 6 -6 8Z', '#f8faff', { w: 2.5, s: 2, in: L('M-6 8L5 -5', 1.4, a) }),
    S('M-7 -1C-7 -6 -4 -8 0 -8C4 -8 7 -6 7 -1C7 2 5 3 4 4L4 7H-4V4C-5 3 -7 2 -7 -1Z', a, { w: 2.5, s: 1.5 }) + F(E(-3, -1, 1.8, 2.2), O) + F(E(3, -1, 1.8, 2.2), O),
    S(star(0, 0, 9, 3, 4, 0), a, { w: 2.2, s: 1.5 }) + F(E(0, 0, 1.8), '#fff')][z];
  return G('translate(11.5 11.5) scale(1.3)', F(E(0, 0, 9.5), O, .4) + d);
}
function iconInner(slot, t, cls = 'warrior', z = 0) {
  return zoneInner(slot, t, cls, z) + (ZONE[z] ? motif(z) : '');
}
function zoneInner(slot, t, cls, z) {
  const T = TIER[t], Z = ZONE[z], tr = Z ? mix(T.t, Z.a, .35) : T.t, g = T.g, m = Z ? mix(T.m, Z.m, .5) : T.m;
  const bs = c0 => t === 0 ? (Z ? Z.m : c0) : m, wd = c0 => Z ? dk(Z.m, .4) : c0;
  let s = '';
  const hiAura = t >= 4 ? aura(32, 34, 30, t === 7 ? '#fffbe0' : t === 5 ? '#ff9ab8' : '#ffe27a', t === 7 ? '#ffd34d' : t === 5 ? '#ff3d6e' : '#ffb02e') + (t === 7 ? Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .2; return L(`M${n1(32 + Math.cos(a) * 22)} ${n1(34 + Math.sin(a) * 22)}L${n1(32 + Math.cos(a) * 30)} ${n1(34 + Math.sin(a) * 30)}`, 2.2, '#fff6c8'); }).join('') : '') : '';
  const myth = t === 5 ? flame(10, 52, 22, 7, '#ff3d6e', '#ffb2c8') + flame(54, 50, 20, 6, '#ff7a3d', '#ffd24a') : '';
  const spk = t >= 4 ? sparkle(52, 12, 4.5) + sparkle(12, 18, 3.2) : t >= 2 ? sparkle(52, 12, 3) : '';
  if (slot === 'weapon') {
    const f = weaponArt[cls];
    const tr2 = cls === 'archer' ? 'translate(34 33) rotate(40) scale(.5)' : cls === 'mage' ? 'translate(30 46) rotate(35) scale(.42)' : cls === 'druid' ? 'translate(22 50) rotate(30) scale(.42)' : 'translate(26 42) rotate(42) scale(.52)';
    return G(tr2, f(t)) + (t >= 4 ? sparkle(52, 50, 3) : '');
  }
  if (slot === 'helmet') {
    const base = bs('#b07a48');
    s += hiAura + myth;
    if (t >= 4) for (const sg of [-1, 1]) s += S(sg < 0 ? 'M14 34C4 30 0 20 2 10C8 16 12 18 18 20C12 14 12 8 14 4C18 12 22 18 24 26Z' : 'M50 34C60 30 64 20 62 10C56 16 52 18 46 20C52 14 52 8 50 4C46 12 42 18 40 26Z', '#fff4e0', { w: 2.5, s: 2 });
    if (t >= 3 && t < 4) for (const sg of [-1, 1]) s += S(sg < 0 ? 'M16 30C8 26 6 16 10 8C12 16 16 20 22 24Z' : 'M48 30C56 26 58 16 54 8C52 16 48 20 42 24Z', '#fff4d6', { w: 2.5, s: 2 });
    if (t >= 2 && t < 4) s += S('M24 16C22 6 30 2 38 4C44 6 46 12 42 18Z', t === 2 ? '#ff4a3d' : '#ffcc3a', { w: 3, s: 2 });
    s += S('M12 42C10 20 22 10 32 10C42 10 54 20 52 42L52 50C46 46 18 46 12 50Z', base, { s: 5, in: F(E(24, 22, 6, 4), '#fff', .45) });
    if (t >= 1) s += S('M29 34h6v16h-6Z', dk(base, .15), { w: 2.5, s: 2 });
    s += S('M9 40Q32 32 55 40L55 47Q32 39 9 47Z', t === 0 ? wd('#7a4a2a') : tr, { w: 3, s: 2 });
    if (t >= 2) s += gem(32, 40, 5, g);
    if (t === 5) s += S('M20 14L24 4L28 12L32 2L36 12L40 4L44 14Z', tr, { w: 2.5, s: 2 });
    if (t === 0) s += L('M18 30C24 26 40 26 46 30', 2, dk(base, .4));
    return s + spk;
  }
  if (slot === 'armor') {
    const base = bs('#c08a52');
    s += hiAura + myth;
    if (t >= 4) for (const sg of [-1, 1]) s += S(sg < 0 ? 'M8 20L2 8L14 14Z' : 'M56 20L62 8L50 14Z', tr, { w: 2.5, s: 2 });
    s += S('M14 14C20 10 26 12 32 17C38 12 44 10 50 14L56 26L49 31L48 54C38 59 26 59 16 54L15 31L8 26Z', base, { s: 6, in: L('M32 20L32 52', 2.5, dk(base, .3)) + F(E(24, 30, 5, 7), '#fff', .3) });
    s += S('M22 13C26 20 38 20 42 13L38 11C36 15 28 15 26 11Z', t === 0 ? wd('#8a5a32') : tr, { w: 3, s: 1.5 });
    if (t >= 1) s += S('M6 22C6 14 18 10 22 16L18 28C12 30 6 28 6 22Z', dk(base, .1), { w: 3, s: 2 }) + S('M58 22C58 14 46 10 42 16L46 28C52 30 58 28 58 22Z', dk(base, .1), { w: 3, s: 2 });
    s += S('M16 44C26 48 38 48 48 44L48 50C38 54 26 54 16 50Z', t === 0 ? wd('#7a4a2a') : tr, { w: 3, s: 2 });
    if (t >= 3) s += gem(32, 32, 6, g); else if (t >= 2) s += gem(32, 32, 4.5, g);
    if (t === 0) s += L('M20 24l4 3M40 26l4 -3M22 38l3 2', 2, dk(base, .45));
    return s + spk;
  }
  if (slot === 'gloves') {
    const base = bs('#b98352');
    s += hiAura + myth;
    s += S('M18 50L18 38C14 34 13 27 17 23L19 13C19 8 26 8 26 13L26 22L28 9C28 4 35 4 35 9L35 22L37 11C37 6 44 6 44 11L43 24L45 18C46 13 52 14 51 19L48 36C47 44 44 48 42 52Z', base, { s: 5, in: L('M26 22L26 30M35 22L35 30', 2, dk(base, .3)) + F(E(24, 34, 4, 6), '#fff', .3) });
    s += S('M14 48h32v12h-32Z', t === 0 ? wd('#7a4a2a') : tr, { w: 3.5, s: 2.5 });
    if (t >= 1) s += [21, 30, 39].map(x => F(E(x, 54, 2), dk(t === 0 ? wd('#7a4a2a') : tr, .4))).join('');
    if (t >= 2) s += gem(31, 38, 4.5, g);
    if (t >= 4) s += S('M46 50C54 46 60 38 60 28C54 34 50 36 46 38Z', '#fff4e0', { w: 2.5, s: 2 });
    return s + spk;
  }
  if (slot === 'boots') {
    const base = bs('#9a6238');
    s += hiAura + myth;
    s += S('M20 8h20v30c10 2 18 6 18 13v6H14C14 46 18 40 20 34Z', base, { s: 5, in: F(E(26, 20, 3.5, 7), '#fff', .3) + L('M22 26h16', 2, dk(base, .3)) });
    s += S('M12 54h48v6h-48Z', dk(base, .4), { w: 3, s: 2 });
    s += S('M16 6h28v8h-28Z', t === 0 ? wd('#7a4a2a') : tr, { w: 3, s: 2 });
    if (t >= 2) s += gem(30, 30, 4.5, g);
    if (t >= 4) s += S('M20 26C10 24 4 14 4 4C10 10 14 12 20 14Z', '#fff4e0', { w: 2.5, s: 2 });
    return s + spk;
  }
  if (slot === 'belt') {
    s += hiAura + myth;
    const st = t === 0 ? wd('#8a5a32') : t >= 3 ? dk(m, .35) : '#7a4a2a';
    s += S('M4 26Q32 18 60 26L60 38Q32 30 4 38Z', st, { s: 4, in: L('M6 29Q32 21 58 29M6 35Q32 27 58 35', 1.5, '#fff', .3) });
    if (t >= 1) s += S('M42 34h12v12c0 4 -12 4 -12 0Z', t === 1 ? '#a87a4e' : dk(st, -.2), { w: 3, s: 2 });
    s += S('M22 20h20v20h-20Z', t === 0 ? '#c3c9d2' : tr, { s: 3, in: F('M27 25h10v10h-10Z', dk(t === 0 ? '#c3c9d2' : tr, .35)) });
    if (t >= 2) s += gem(32, 30, 5, g);
    else s += L('M32 26v8', 3, O);
    if (t >= 4) s += [10, 54].map(x => S(star(x, 30, 5, 2.4), tr, { w: 2, s: 1 })).join('');
    return s + spk;
  }
  if (slot === 'ring') {
    const band = t === 0 ? (Z ? mix('#c3c9d2', Z.m, .5) : '#c3c9d2') : t === 1 ? '#d8dee6' : tr;
    s += hiAura + myth;
    s += `<path d="${E(32, 40, 18, 15)}${E(32, 40, 11, 8.5)}" fill-rule="evenodd" fill="${dk(band, .3)}" stroke="${O}" stroke-width="4"/>`;
    s += L('M16 36C18 30 24 27 30 26', 2.5, '#fff', .6);
    s += S('M22 28L26 18L38 18L42 28Z', band, { w: 3, s: 2 });
    if (t >= 4) for (const sg of [-1, 1]) s += S(sg < 0 ? 'M22 24C14 20 10 12 10 4C16 10 20 12 24 14Z' : 'M42 24C50 20 54 12 54 4C48 10 44 12 40 14Z', '#fff4e0', { w: 2.5, s: 2 });
    s += gem(32, 14 + (t < 2 ? 2 : 0), 6 + t * .9, t === 0 ? '#9fe8ff' : g);
    return s + spk;
  }
  if (slot === 'amulet') {
    const ch = t <= 1 ? (Z ? mix('#c3c9d2', Z.m, .5) : '#c3c9d2') : tr;
    s += hiAura + myth;
    s += L('M12 4Q32 38 52 4', 6, O) + L('M12 4Q32 38 52 4', 3, ch) + L('M12 4Q32 38 52 4', 1.2, '#fff', .5);
    if (t === 0) s += S('M28 28C30 26 34 26 36 28L33 50C33 52 31 52 31 50Z', '#fff1d6', { w: 3, s: 2 }) + L('M30 34l4 1M30 40l4 1', 1.6, dk('#fff1d6', .4));
    else if (t === 1) s += S(E(32, 36, 10), '#d8dee6', { s: 3, in: F(star(32, 36, 5), dk('#d8dee6', .3)) });
    else {
      if (t >= 4) s += S(star(32, 42, 20, 13, 8, -90 + 22.5), tr, { w: 3, s: 2 });
      s += S('M32 26C40 30 44 38 44 44C44 52 38 56 32 56C26 56 20 52 20 44C20 38 24 30 32 26Z', tr, { s: 3 });
      s += S('M32 31C37 34 39 40 39 44C39 49 36 51 32 51C28 51 25 49 25 44C25 40 27 34 32 31Z', g, { w: 2.5, s: 3, in: F(E(29, 40, 2.5, 4), '#fff', .7) });
    }
    return s + spk;
  }
  return s;
}
const icon = (slot, t, cls, z = 0) => frameIcon(iconInner(slot, t, cls, z), t);

function bgWoods() {
  const W = 800, H = 420;
  const wrap = (x, f, m = 120) => f(x) + (x < m ? f(x + W) : '') + (x > W - m ? f(x - W) : '');
  const skyId = 's' + (U++);
  const sky = `<defs><linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc8ff"/><stop offset=".7" stop-color="#c6efff"/><stop offset="1" stop-color="#fff6d8"/></linearGradient></defs><path d="M0 0H${W}V${H}H0Z" fill="url(#${skyId})"/>` +
    F(E(620, 80, 90), '#fff8d0', .35) + F(E(620, 80, 50), '#fff8d0', .5) +
    [[120, 70, 60], [430, 50, 44], [700, 120, 50]].map(([x, y, r]) => wrap(x, X => {
      const d = `M${X - r * 1.4} ${y + r * .35}C${X - r * 1.6} ${y - r * .2} ${X - r} ${y - r * .5} ${X - r * .6} ${y - r * .2}C${X - r * .5} ${y - r} ${X + r * .4} ${y - r * 1.1} ${X + r * .5} ${y - r * .35}C${X + r} ${y - r * .7} ${X + r * 1.6} ${y - r * .3} ${X + r * 1.4} ${y + r * .35}Z`;
      return S(d, '#ffffff', { w: 3, sc: '#cfe9fb', lc: '#ffffff', s: 6 }).replace(new RegExp(O, 'g'), '#8ac2e6');
    }, 200)).join('');
  const hills = (y0, amp, col, oc, seed, extra = '') => {
    let d = `M-20 ${y0}L0 ${y0}`; const n = 6;
    for (let i = 0; i < n; i++) { const x0 = i * W / n, x1 = (i + 1) * W / n, h = amp * (.6 + .4 * Math.sin(seed + i * 2.1)); d += `C${n1(x0 + W / n * .3)} ${n1(y0 - h)} ${n1(x1 - W / n * .3)} ${n1(y0 - h)} ${n1(x1)} ${y0}`; }
    d += `L${W + 20} ${y0}L${W + 20} ${H + 20}L-20 ${H + 20}Z`;
    return S(d, col, { w: 3, s: 7 }).replace(new RegExp(O, 'g'), oc) + extra;
  };
  const farTree = (x, y, r, c) => `<path d="M${x - 2} ${y}h4v${r}h-4Z" fill="#6a9a8a"/>` + F(fluff(x, y - r * .3, r, r * 1.1, 7, .1), c);
  const far = hills(300, 60, '#a6dcc4', '#76b4a4', 1) +
    [60, 190, 330, 520, 610, 760].map((x, i) => wrap(x, X => farTree(X, 262 + (i % 3) * 8, 12 + (i % 2) * 5, '#86c8ab'), 30)).join('') +
    wrap(450, X => S(`M${X - 14} 250h28v-46l-14 -20l-14 20Z`, '#c8d8e8', { w: 2.5, s: 4 }).replace(new RegExp(O, 'g'), '#76a0b4') + S(`M${X - 18} 206L${X} 178L${X + 18} 206Z`, '#e88a8a', { w: 2.5, s: 3 }).replace(new RegExp(O, 'g'), '#a46a7a') + F(E(X, 222, 4, 6), '#ffe27a'), 40) +
    hills(330, 40, '#8ed0ae', '#62a48e', 3.3);
  const tree = (x, base, h, r, c, oc = '#2f5a3e') => {
    const tr = S(`M${x - 9} ${base}C${x - 6} ${base - h * .5} ${x - 6} ${base - h * .8} ${x - 4} ${base - h}L${x + 4} ${base - h}C${x + 6} ${base - h * .8} ${x + 6} ${base - h * .5} ${x + 10} ${base}Z`, '#8a5a36', { w: 3, s: 4 });
    const cy = base - h - r * .4;
    const blobs = [[x - r * .55, cy + r * .25, r * .62], [x + r * .55, cy + r * .2, r * .6], [x, cy - r * .2, r * .75]].map(([bx, by, br], i) => S(fluff(bx, by, br, br * .9, 8, .1, i * 25), [c, dk(c, .08), lt(c, .08)][i], { w: 3.5, s: 8, in: F(E(bx - br * .3, by - br * .4, br * .3, br * .15), '#fff', .2) })).join('');
    return (tr + blobs).replace(new RegExp(O, 'g'), oc);
  };
  const mid = [[40, 360, 70, 50, '#5bbf5a'], [170, 352, 90, 58, '#4fae55'], [300, 362, 60, 44, '#66c65a'], [420, 350, 96, 62, '#52b45a'], [560, 360, 70, 48, '#5bbf5a'], [690, 354, 84, 56, '#4caa52']]
    .map(([x, b, h, r, c]) => wrap(x, X => tree(X, b, h, r, c), 140)).join('') +
    [110, 360, 630].map(x => wrap(x, X => S(fluff(X, 352, 38, 22, 8, .12), '#6fcb5e', { w: 3.5, s: 6 }).replace(new RegExp(O, 'g'), '#2f5a3e'), 60)).join('');
  const flower = (x, y, c) => [0, 72, 144, 216, 288].map(a => F(E(n1(x + 3.4 * Math.cos(a * Math.PI / 180)), n1(y + 3.4 * Math.sin(a * Math.PI / 180)), 2.6), c)).join('') + F(E(x, y, 1.8), '#ffd84a');
  let near = S(`M-20 352L0 352C100 344 200 356 300 348C400 342 500 356 600 348C700 342 760 350 800 352L820 352L820 440L-20 440Z`, '#7ed957', { s: 8, w: 4 }) +
    S(`M-20 376L0 376C120 370 260 380 400 374C540 368 680 380 800 376L820 376L820 440L-20 440Z`, '#e8b878', { s: 7, w: 3.5, in: [[60, 396], [220, 404], [380, 392], [520, 406], [700, 398]].map(([x, y]) => S(E(x, y, 7, 4), '#c89a62', { w: 2, s: 2 })).join('') + L('M-20 397C200 394 400 400 820 397', 2, '#c8925a', .6) });
  near += [30, 130, 250, 340, 470, 560, 690, 760].map((x, i) => wrap(x, X => L(`M${X} 356l-4 -10M${X + 4} 356l1 -12M${X + 8} 356l5 -9`, 3, '#3f8a3a'), 20)).join('');
  near += [[80, 362, '#ff7aa8'], [205, 360, '#fff'], [415, 364, '#ffd84a'], [590, 360, '#ff7aa8'], [735, 362, '#fff']].map(([x, y, c]) => wrap(x, X => flower(X, y, c), 10)).join('');
  near += wrap(300, X => S(`M${X - 4} 362L${X - 4} 296L${X + 4} 296L${X + 4} 362Z`, '#6a4a3a', { w: 3, s: 2 }) + S(`M${X - 10} 296h20l-3 -18h-14Z`, '#3a2a3a', { w: 3, s: 2 }) + F(E(X, 288, 4, 6), '#ffd84a') + F(E(X, 288, 12), '#ffe27a', .35) + S(`M${X - 9} 278l9 -8l9 8Z`, '#3a2a3a', { w: 3, s: 1 }), 20);
  near += wrap(620, X => S(`M${X - 26} 364C${X - 28} 344 ${X - 12} 334 ${X + 2} 336C${X + 20} 338 ${X + 28} 350 ${X + 24} 364Z`, '#a8b0bc', { s: 6, in: F(E(X - 8, 340, 9, 5), '#7ed957') }), 40);
  const front = [60, 330, 560].map(x => wrap(x, X => S(`M${X - 30} 420C${X - 26} 400 ${X - 18} 392 ${X - 10} 404C${X - 6} 384 ${X + 4} 380 ${X + 8} 400C${X + 16} 388 ${X + 26} 392 ${X + 30} 420Z`, '#5cbf4f', { w: 3.5, s: 4 }), 40)).join('');
  return { W, H, ground: 384, layers: [{ svg: sky, sp: .04 }, { svg: far, sp: .15 }, { svg: mid, sp: .45 }, { svg: near, sp: 1 }, { svg: front, sp: 1.35 }] };
}

const H = (s, b) => s;
const anims = {};
const k = (t, o = {}, e) => e ? [t, o, e] : [t, o];
anims.hero = cls => {
  const flop = [k(0, { r: -4 }), k(.8, { r: 6 }), k(1.6, { r: -4 })];
  const idle = {
    d: 1.6, loop: 1, t: {
      root: [k(0), k(.8, { sy: .97, sx: 1.015 }), k(1.6)],
      head: [k(0), k(.8, { y: 2, r: 2 }), k(1.6)],
      armF: [k(0, { r: -4 }), k(.8, { r: 4 }), k(1.6, { r: -4 })],
      armB: [k(0, { r: 4 }), k(.8, { r: -3 }), k(1.6, { r: 4 })],
      flop, eyes: [k(0), k(1.1), k(1.16, { sy: .1 }), k(1.24), k(1.6)]
    }
  };
  const walk = {
    d: .6, loop: 1, t: {
      root: [k(0), k(.15, { y: -5 }), k(.3), k(.45, { y: -5 }), k(.6)],
      legF: [k(0, { r: -24 }), k(.3, { r: 24 }), k(.6, { r: -24 })],
      legB: [k(0, { r: 24 }), k(.3, { r: -24 }), k(.6, { r: 24 })],
      armF: [k(0, { r: 14 }), k(.3, { r: -14 }), k(.6, { r: 14 })],
      armB: [k(0, { r: -16 }), k(.3, { r: 16 }), k(.6, { r: -16 })],
      head: [k(0, { r: 2 }), k(.15, { r: -1 }), k(.3, { r: 2 }), k(.45, { r: -1 }), k(.6, { r: 2 })], flop: [k(0, { r: 6 }), k(.3, { r: -4 }), k(.6, { r: 6 })]
    }
  };
  let attack;
  if (cls === 'archer') attack = {
    d: .8, hit: .5, t: {
      armF: [k(0), k(.2, { r: -78 }), k(.6, { r: -78 }), k(.8)], wpn: [k(0), k(.2, { r: 60 }), k(.6, { r: 60 }), k(.8)],
      armB: [k(0), k(.2, { r: -80 }), k(.46, { r: -100, x: -8 }), k(.5, { r: -70 }, 'o'), k(.8)],
      root: [k(0), k(.46, { x: -5, r: -3 }), k(.52, { x: 3 }), k(.8)], head: [k(0), k(.3, { r: -4 }), k(.8)], flop: [k(0), k(.5, { r: 14 }), k(.8)]
    }
  };
  else if (cls === 'mage') attack = {
    d: .8, hit: .5, t: {
      armF: [k(0), k(.3, { r: -120 }), k(.48, { r: -60 }, 'o'), k(.8)],
      root: [k(0), k(.3, { y: -10 }), k(.48, { y: 0, x: 6 }), k(.8)], armB: [k(0), k(.3, { r: 30 }), k(.5, { r: -20 }), k(.8)],
      head: [k(0), k(.3, { r: -6 }), k(.5, { r: 5 }), k(.8)], flop: [k(0), k(.3, { r: -12 }), k(.5, { r: 14 }), k(.8)]
    }
  };
  else attack = {
    d: .7, hit: .36, t: {
      armF: [k(0), k(.22, { r: -160 }), k(.34, { r: 30 }, 'o'), k(.5, { r: 20 }), k(.7)],
      root: [k(0), k(.22, { x: -6, r: -5 }), k(.34, { x: 20, r: 7 }, 'o'), k(.5, { x: 16, r: 4 }), k(.7)],
      head: [k(0), k(.22, { r: -6 }), k(.34, { r: 6 }), k(.7)], armB: [k(0), k(.22, { r: 24 }), k(.34, { r: -30 }), k(.7)],
      flop: [k(0), k(.22, { r: 12 }), k(.36, { r: -16 }), k(.7)]
    }
  };
  const hit = { d: .35, t: { root: [k(0), k(.06, { x: -10, r: -6 }, 'o'), k(.35)], head: [k(0), k(.06, { r: -10 }), k(.35)], eyes: [k(0), k(.06, { sy: .35 }), k(.25, { sy: .35 }), k(.35)], flop: [k(0), k(.08, { r: 16 }), k(.35)] } };
  const death = {
    d: 1.3, hold: 1, t: {
      root: [k(0), k(.25, { r: -12, y: -12, x: -6 }, 'o'), k(.7, { r: -88, x: -26 }, 'i'), k(.8, { r: -84, x: -26, y: -4 }), k(.9, { r: -88, x: -26 }), k(1.3, { r: -88, x: -26, a: .55 })],
      head: [k(0), k(.25, { r: -14 }), k(1.3, { r: -6 })], eyes: [k(0), k(.2, { sy: .1 }), k(1.3, { sy: .1 })], armF: [k(0), k(.5, { r: -60 }), k(1.3, { r: -40 })]
    }
  };
  const cast = {
    d: .9, hit: .45, t: {
      armF: [k(0), k(.3, { r: -150 }), k(.45, { r: -125 }, 'o'), k(.9)], armB: [k(0), k(.3, { r: 40 }), k(.45, { r: 30 }), k(.9)],
      root: [k(0), k(.3, { y: -10 }), k(.45, { y: 0, sy: .95 }), k(.6), k(.9)], head: [k(0), k(.3, { r: -8 }), k(.9)], flop: [k(0), k(.3, { r: 14 }), k(.5, { r: -10 }), k(.9)]
    }
  };
  const leap = {
    d: 1.3, hit: .72, t: {
      root: [k(0), k(.15, { sy: .86, sx: 1.08 }), k(.45, { x: 120, y: -120, r: -12 }, 'o'), k(.72, { x: 230, r: 6, sy: .88, sx: 1.1 }, 'i'), k(.9, { x: 230 }), k(1.3)],
      armF: [k(0), k(.45, { r: -175 }), k(.72, { r: 40 }, 'i'), k(.9, { r: 30 }), k(1.3)], legF: [k(0), k(.45, { r: -30 }), k(.72), k(1.3)], legB: [k(0), k(.45, { r: 30 }), k(.72), k(1.3)],
      flop: [k(0), k(.45, { r: 20 }), k(.72, { r: -20 }), k(1.3)]
    }
  };
  return { idle, walk, attack, hit, death, cast, leap };
};
const mGen = (o = {}) => ({
  hit: { d: .35, t: { root: [k(0), k(.07, { x: 10, r: 6 }, 'o'), k(.35)], ...(o.hit || {}) } },
  death: { d: 1.1, hold: 1, t: { root: [k(0), k(.25, { y: -16, r: 8 }, 'o'), k(.7, { y: 0, r: 82, x: 14 }, 'i'), k(.8, { r: 78, x: 14, y: -3 }), k(.9, { r: 82, x: 14 }), k(1.1, { r: 82, x: 14, a: 0 })], ...(o.death || {}) } }
});
anims.snapjaw = () => ({
  idle: { d: 1.4, loop: 1, t: { root: [k(0), k(.7, { sy: .96, sx: 1.02 }), k(1.4)], head: [k(0, { r: -3 }), k(.7, { r: 3, y: 2 }), k(1.4, { r: -3 })], jawU: [k(0), k(.7, { r: 7 }), k(1.4)], jawL: [k(0), k(.7, { r: -4 }), k(1.4)], armF: [k(0, { r: -10 }), k(.7, { r: 10 }), k(1.4, { r: -10 })], armB: [k(0, { r: 10 }), k(.7, { r: -8 }), k(1.4, { r: 10 })] } },
  attack: { d: .7, hit: .4, t: { head: [k(0), k(.25, { x: 8, y: -6, r: 10 }), k(.4, { x: -28, y: 4, r: -16 }, 'o'), k(.7)], jawU: [k(0), k(.25, { r: 38 }), k(.4, { r: -2 }, 'o'), k(.7)], jawL: [k(0), k(.25, { r: -30 }), k(.4, { r: 2 }, 'o'), k(.7)], root: [k(0), k(.4, { x: -10 }), k(.7)], armF: [k(0), k(.25, { r: -30 }), k(.4, { r: 30 }), k(.7)] } },
  ...mGen({ hit: { head: [k(0), k(.07, { r: 12 }), k(.35)], jawU: [k(0), k(.07, { r: 24 }), k(.35)] }, death: { head: [k(0), k(.3, { r: 30 }), k(.8, { r: 60 }), k(1.1, { r: 60 })], jawU: [k(0), k(.3, { r: 30 }), k(1.1, { r: 30 })] } })
});
anims.bogblob = () => ({
  idle: { d: 1.2, loop: 1, t: { root: [k(0), k(.6, { sx: 1.07, sy: .92 }), k(1.2)], hat: [k(0, { r: -6 }), k(.6, { r: 6, y: 5 }), k(1.2, { r: -6 })], armF: [k(0), k(.6, { r: 14 }), k(1.2)], eyes: [k(0), k(.8), k(.85, { sy: .1 }), k(.92), k(1.2)] } },
  attack: { d: .75, hit: .45, t: { root: [k(0), k(.2, { sx: 1.2, sy: .8 }), k(.34, { x: -30, y: -30, sx: .88, sy: 1.14 }, 'o'), k(.45, { x: -36, sx: 1.3, sy: .72 }, 'i'), k(.6, { x: -20 }), k(.75)], hat: [k(0), k(.34, { y: -10, r: -14 }), k(.45, { y: 6, r: 10 }), k(.75)] } },
  hit: { d: .35, t: { root: [k(0), k(.07, { sx: 1.22, sy: .8, x: 8 }, 'o'), k(.2, { sx: .92, sy: 1.08 }), k(.35)], hat: [k(0), k(.07, { y: -8, r: 12 }), k(.35)] } },
  death: { d: 1, hold: 1, t: { root: [k(0), k(.3, { sx: 1.35, sy: .55 }, 'o'), k(.8, { sx: 1.8, sy: .15, a: .3 }), k(1, { sx: 1.9, sy: .1, a: 0 })], hat: [k(0), k(.3, { y: -30, r: -40 }, 'o'), k(.8, { y: 40, r: -90, x: 20 }), k(1, { y: 50, r: -90, x: 20, a: 0 })] } }
});
anims.boar = () => ({
  idle: { d: 1, loop: 1, t: { body: [k(0), k(.5, { y: 2, sy: .98 }), k(1)], head: [k(0, { r: -2 }), k(.5, { r: 3, y: 2 }), k(1, { r: -2 })], ear: [k(0), k(.4, { r: -14 }), k(.5), k(1)], tail: [k(0, { r: -10 }), k(.5, { r: 14 }), k(1, { r: -10 })] } },
  attack: { d: .8, hit: .52, t: { root: [k(0), k(.3, { x: 14, r: -7 }), k(.52, { x: -38, r: 5 }, 'o'), k(.8)], head: [k(0), k(.3, { r: -12 }), k(.52, { r: 14 }), k(.8)], legF1: [k(0), k(.1, { r: 30 }), k(.2, { r: -20 }), k(.3, { r: 30 }), k(.5)], legF2: [k(0), k(.1, { r: -20 }), k(.2, { r: 30 }), k(.3, { r: -20 }), k(.5)], tail: [k(0), k(.3, { r: 30 }), k(.8)] } },
  ...mGen({ hit: { head: [k(0), k(.07, { r: -12 }), k(.35)] } })
});
anims.gobbin = () => ({
  idle: { d: 1.3, loop: 1, t: { root: [k(0), k(.65, { sy: .97 }), k(1.3)], head: [k(0, { r: -2 }), k(.65, { r: 3, y: 2 }), k(1.3, { r: -2 })], armF: [k(0, { r: 6 }), k(.65, { r: -6 }), k(1.3, { r: 6 })], armB: [k(0), k(.65, { r: 6 }), k(1.3)], eyes: [k(0), k(.9), k(.95, { sy: .1 }), k(1), k(1.3)] } },
  attack: { d: .7, hit: .38, t: { armF: [k(0), k(.24, { r: 150 }), k(.38, { r: -40 }, 'o'), k(.5, { r: -30 }), k(.7)], root: [k(0), k(.24, { x: 8, r: 6 }), k(.38, { x: -22, r: -8 }, 'o'), k(.7)], head: [k(0), k(.24, { r: 8 }), k(.38, { r: -8 }), k(.7)] } },
  ...mGen({ hit: { head: [k(0), k(.07, { r: 12 }), k(.35)], eyes: [k(0), k(.07, { sy: .3 }), k(.3, { sy: .3 }), k(.35)] } })
});
anims.duskwing = () => {
  const flap = [k(0), k(.15, { sy: .45, r: -8 }), k(.3)];
  return {
    idle: { d: .6, loop: 1, t: { root: [k(0, { y: -2 }), k(.3, { y: 4 }), k(.6, { y: -2 })], wingF: [k(0), k(.15, { sy: .4, r: -6 }), k(.3), k(.45, { sy: .4, r: -6 }), k(.6)], wingB: [k(0, { sy: .5 }), k(.15, { r: 6 }), k(.3, { sy: .5 }), k(.45, { r: 6 }), k(.6, { sy: .5 })], ant: [k(0), k(.3, { r: 6 }), k(.6)] } },
    attack: { d: .75, hit: .45, t: { root: [k(0), k(.28, { x: 14, y: -18, r: 10 }), k(.45, { x: -40, y: 10, r: -18 }, 'o'), k(.75)], wingF: [k(0), k(.1, { sy: .4 }), k(.2), k(.28, { sy: .3 }), k(.45, { sy: 1.1 }), k(.6, { sy: .4 }), k(.75)], wingB: [k(0, { sy: .5 }), k(.28, { r: 10 }), k(.45, { sy: .4 }), k(.75, { sy: .5 })] } },
    ...mGen({ hit: { wingF: [k(0), k(.07, { sy: .3 }), k(.35)] }, death: { root: [k(0), k(.25, { y: -20, r: 20 }, 'o'), k(.8, { y: 0, r: 120, x: 20 }, 'i'), k(1.1, { r: 120, x: 20, a: 0 })], wingF: [k(0), k(.3, { sy: .3 }), k(1.1, { sy: .3 })] } })
  };
};
anims.gnarlwood = () => ({
  idle: { d: 2.4, loop: 1, t: { root: [k(0), k(1.2, { sy: .985, sx: 1.01 }), k(2.4)], crown: [k(0, { r: -2 }), k(1.2, { r: 2, y: 2 }), k(2.4, { r: -2 })], armF: [k(0, { r: -4 }), k(1.2, { r: 5 }), k(2.4, { r: -4 })], armB: [k(0, { r: 4 }), k(1.2, { r: -4 }), k(2.4, { r: 4 })], bird: [k(0), k(.3, { y: -4 }), k(.5), k(1.4), k(1.6, { y: -3, r: -8 }), k(1.8), k(2.4)], jaw: [k(0), k(1.2, { y: 2 }), k(2.4)], eyes: [k(0, { a: 1 }), k(1.2, { a: .75 }), k(2.4, { a: 1 })] } },
  enter: { d: 2.6, t: { root: [k(0, { y: 190 }), k(.3, { y: 160, x: 3 }), k(.45, { y: 140, x: -3 }), k(.6, { y: 110, x: 3 }), k(.75, { y: 80, x: -3 }), k(.9, { y: 50, x: 3 }), k(1.05, { y: 22, x: -3 }), k(1.2, { y: 0 }), k(1.5, { y: -6, sy: 1.04 }), k(1.7)], jaw: [k(0), k(1.5), k(1.7, { y: 16 }), k(2.3, { y: 16 }), k(2.6)], armF: [k(0), k(1.5), k(1.75, { r: 40 }), k(2.3, { r: 40 }), k(2.6)], armB: [k(0), k(1.5), k(1.75, { r: -40 }), k(2.3, { r: -40 }), k(2.6)], brow: [k(0), k(1.7, { y: 5 }), k(2.3, { y: 5 }), k(2.6)], bird: [k(0), k(1.7, { y: -16, r: -12 }), k(2.1, { y: -10 }), k(2.6)], crown: [k(0), k(1.8, { r: 3 }), k(1.9, { r: -3 }), k(2, { r: 3 }), k(2.1, { r: -3 }), k(2.6)] } },
  slam: { d: 1.4, hit: .85, t: { armF: [k(0), k(.6, { r: 125 }), k(.85, { r: -14 }, 'i'), k(1.1, { r: -10 }), k(1.4)], armB: [k(0), k(.6, { r: -125 }), k(.85, { r: 14 }, 'i'), k(1.1, { r: 10 }), k(1.4)], root: [k(0), k(.6, { y: -12, sy: 1.05 }), k(.85, { y: 6, sy: .92 }, 'i'), k(1.1), k(1.4)], crown: [k(0), k(.6, { r: 2 }), k(.85, { r: -6, y: 8 }), k(1.4)], brow: [k(0), k(.5, { y: 5 }), k(1.2, { y: 5 }), k(1.4)], bird: [k(0), k(.85, { y: -20 }, 'o'), k(1.2), k(1.4)] } },
  volley: { d: 1.3, hit: .72, t: { root: [k(0), k(.45, { r: 7, x: 12 }), k(.72, { r: -7, x: -10 }, 'o'), k(1.3)], crown: [k(0), k(.45, { r: 6 }), k(.52, { r: -6 }), k(.59, { r: 6 }), k(.66, { r: -6 }), k(.72, { r: 4 }), k(1.3)], armF: [k(0), k(.45, { r: -30 }), k(.72, { r: 70 }, 'o'), k(1, { r: 60 }), k(1.3)], jaw: [k(0), k(.6, { y: 8 }), k(1, { y: 8 }), k(1.3)] } },
  roar: { d: 1.6, hit: .5, t: { jaw: [k(0), k(.35, { y: 22 }, 'o'), k(1.2, { y: 22 }), k(1.6)], brow: [k(0), k(.35, { y: 7 }), k(1.2, { y: 7 }), k(1.6)], root: [k(0), k(.3, { r: -4, x: 6 }), ...[.4, .5, .6, .7, .8, .9, 1, 1.1].map((t, i) => k(t, { x: i % 2 ? 3 : -3, sy: 1.03 })), k(1.6)], crown: [k(0), ...[.4, .55, .7, .85, 1, 1.15].map((t, i) => k(t, { r: i % 2 ? 4 : -4 })), k(1.6)], armF: [k(0), k(.35, { r: 50 }), k(1.2, { r: 50 }), k(1.6)], armB: [k(0), k(.35, { r: -50 }), k(1.2, { r: -50 }), k(1.6)], bird: [k(0), k(.4, { y: -24, r: 20 }, 'o'), k(1, { y: -10 }), k(1.6)] } },
  hit: { d: .4, t: { root: [k(0), k(.08, { x: 8, r: 2 }, 'o'), k(.4)], crown: [k(0), k(.08, { r: 4 }), k(.4)], brow: [k(0), k(.08, { y: 4 }), k(.4)] } },
  death: { d: 2.4, hold: 1, t: { root: [k(0), k(.3, { r: -3 }), k(.6, { r: 4 }), k(1.4, { r: 14, y: 20 }, 'i'), k(2.4, { r: 18, y: 160, a: 0 }, 'i')], crown: [k(0), k(.8, { r: 10 }), k(1.4, { r: 30, x: 40, y: 20 }, 'i'), k(2.4, { r: 40, x: 50, y: 80, a: 0 })], jaw: [k(0), k(.4, { y: 18 }), k(2.4, { y: 22 })], eyes: [k(0), k(1, { a: .2 }), k(2.4, { a: 0 })], bird: [k(0), k(.4, { y: -40, x: 30 }, 'o'), k(1.2, { y: -260, x: 140 }), k(2.4, { y: -260, x: 140, a: 0 })], armF: [k(0), k(1.4, { r: -30 }), k(2.4, { r: -40 })], armB: [k(0), k(1.4, { r: 40 }), k(2.4, { r: 50 })] } }
});

return {
  h: { S, E, F, L, P, G, N, fluff, star, eyeD, eyeW, gem, aura, flame, sparkle, k, n1 },
  O, TIER, OUTFIT, dk, lt, mix, icon, iconInner, hero, sword, bow, staff, bgWoods, anims,
  monsters: { snapjaw, bogblob, boar, gobbin, duskwing }, bosses: { gnarlwood }
};
})();
