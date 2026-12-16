const HollowArt = (() => {
const { S, E, F, L, P, G, star, gem, aura, flame, sparkle, n1 } = Art.h;
const { O, dk, lt, mix } = Art;

const TC = ['#9a9ab8', '#6fb0ff', '#9d6bff', '#d04aff', '#ff5a9a', '#ffe066'];
const TN = ['Dim', 'Shaded', 'Umbral', 'Hollow Set', 'Ancient Set', 'Primal Set'];
const VOID = '#0c0716', NIGHT = '#1a1030', DUSK = '#2a1a48', GLOW = '#9d6bff', PALE = '#c8a8ff', GHOST = '#eae0ff', TEAL = '#5ae0c8';
const SETC = { ironshade: '#9ab0d8', nightquill: TEAL, duskweave: '#e07aff', gravebloom: '#a6dc6a', veil: GHOST, eclipse: '#ffb84a', gloom: '#ff4a6a' };

const svg = (inner, vb = 64, sz = 128) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" width="${sz}" height="${sz}">${inner}</svg>`;
const wisp = (x, y, h, w, c = GLOW) => flame(x, y, h, w, dk(c, .25), lt(c, .45));
const eye = (x, y, rx, ry, c) => aura(x, y, rx * 2.6, lt(c, .5), c) + F(E(x, y, rx, ry), c) + F(E(x, y, rx * .42, ry * .8), VOID) + F(E(x - rx * .3, y - ry * .35, rx * .22, ry * .22), '#fff', .9);
const motes = (pts, c) => pts.map(([x, y, r]) => F(E(x, y, r), c, .8) + F(E(x, y, r * .45), '#fff', .7)).join('');

function emblem(id) {
  const c = SETC[id], d = dk(c, .45);
  const rim = S(E(50, 50, 44), DUSK, { w: 5, s: 7, sc: VOID, lc: '#3e2a66' }) + L(E(50, 50, 38), 2.5, c, .55);
  let s = '';
  if (id === 'ironshade') s = S('M50 16L78 26C78 54 68 72 50 84C32 72 22 54 22 26Z', '#3a3a58', { w: 5, s: 6, lc: '#6a6e94' }) + S('M50 22V76', c, { w: 0 }) + L('M50 24L50 76', 4, c) + S('M44 30L50 18L56 30L54 66L50 74L46 66Z', c, { w: 3, s: 3 }) + S('M38 34H62V40H38Z', d, { w: 3, s: 2 }) + eye(50, 52, 4, 3, PALE);
  else if (id === 'nightquill') s = S('M24 76C30 52 48 30 76 20C70 44 52 64 24 76Z', '#24183c', { w: 5, s: 6, lc: '#4a3a72' }) + L('M26 74C40 58 56 40 74 22', 3, c) + [36, 46, 56, 64].map((x, i) => L(`M${x} ${66 - i * 11}l${-8 + i} ${-6 + i}`, 2.5, lt(c, .3), .8)).join('') + S('M70 18L84 12L78 26Z', c, { w: 3, s: 2 }) + S('M22 70L16 84L30 78Z', d, { w: 3, s: 2 });
  else if (id === 'duskweave') s = L(E(50, 50, 24), 5, O) + L(E(50, 50, 24), 3, c) + [0, 60, 120].map(a => G(`rotate(${a} 50 50)`, L('M50 22C66 36 66 64 50 78C34 64 34 36 50 22Z', 5, O) + L('M50 22C66 36 66 64 50 78C34 64 34 36 50 22Z', 2.6, lt(c, .2)))).join('') + aura(50, 50, 16, '#fff', c) + F(star(50, 50, 8, 3, 4, 0), '#fff');
  else if (id === 'gravebloom') s = L('M50 86C50 70 46 62 40 56M50 76C56 70 62 70 68 72', 4, '#3a2a1a') + [0, 72, 144, 216, 288].map(a => G(`rotate(${a} 50 40)`, S('M50 40C42 30 42 18 50 12C58 18 58 30 50 40Z', '#2a1a3a', { w: 3, s: 4, lc: dk(c, .2) }))).join('') + S('M42 36C42 30 46 28 50 28C54 28 58 30 58 36C58 40 56 41 55 42V46H45V42C44 41 42 40 42 36Z', '#e8e0d0', { w: 3, s: 2 }) + F(E(46.5, 36, 2.2, 2.6), VOID) + F(E(53.5, 36, 2.2, 2.6), VOID) + F(E(46.5, 36, .9), c) + F(E(53.5, 36, .9), c);
  else if (id === 'veil') s = S('M30 22C40 16 60 16 70 22C74 42 76 62 82 80C70 76 64 82 56 76C50 82 44 82 40 76C32 82 26 76 18 80C24 62 26 42 30 22Z', '#3a2e5a', { w: 5, s: 7, lc: lt('#6a5a9a', .2) }) + L('M38 30C40 48 40 62 40 74M50 26V76M62 30C60 48 60 62 60 74', 2, GHOST, .4) + eye(43, 40, 3.5, 2.6, GHOST) + eye(57, 40, 3.5, 2.6, GHOST);
  else if (id === 'eclipse') s = aura(50, 50, 40, lt(c, .3), c) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return L(`M${n1(50 + Math.cos(a) * 26)} ${n1(50 + Math.sin(a) * 26)}L${n1(50 + Math.cos(a) * 36)} ${n1(50 + Math.sin(a) * 36)}`, 3.5, c); }).join('') + S(E(50, 50, 24), c, { w: 4, s: 4 }) + S(E(56, 46, 21), VOID, { w: 3, s: 5, lc: NIGHT }) + L('M36 36C34 44 36 56 44 64', 2, '#fff', .6);
  else if (id === 'gloom') s = S('M22 70L26 40L36 54L42 28L50 46L58 28L64 54L74 40L78 70Z', '#2a1a3a', { w: 5, s: 6, lc: '#4a2a5a' }) + S('M22 70H78V78H22Z', d, { w: 4, s: 3 }) + S('M26 40C18 30 16 20 20 12C24 22 28 28 34 34Z', '#1a1020', { w: 3, s: 3 }) + S('M74 40C82 30 84 20 80 12C76 22 72 28 66 34Z', '#1a1020', { w: 3, s: 3 }) + eye(50, 60, 5, 3.4, c) + [36, 64].map(x => gem(x, 72, 3, c)).join('');
  return rim + s;
}
const SETS = {};
for (const id in SETC) SETS[id] = svg(emblem(id), 100, 100);

function tierMark(t) {
  const c = TC[t], n = t % 3 + 1, w = n * 7 + 3, x0 = 62 - w;
  let s = `<rect x="${x0}" y="53" width="${w}" height="9" rx="4.5" fill="${VOID}" fill-opacity=".85" stroke="${dk(c, .3)}" stroke-width="1"/>`;
  for (let i = 0; i < n; i++) { const x = x0 + 5 + i * 7; s += t >= 3 ? F(`M${x} 53.6L${x + 3} 57.5L${x} 61.4L${x - 3} 57.5Z`, c) + F(E(x, 57.5, 1), '#fff') : F(`M${x} 54.8L${x + 2.2} 57.5L${x} 60.2L${x - 2.2} 57.5Z`, c); }
  return s;
}
function setBadge(set) {
  if (!set || !SETC[set]) return '';
  return G('translate(0 0) scale(.24)', emblem(set));
}

function inner(slot, t, set) {
  const c = TC[t], ac = set && SETC[set] ? SETC[set] : c;
  const body = t === 0 ? '#3a3450' : mix(DUSK, c, .12 + t * .03);
  const trim = t === 0 ? '#6a6a88' : mix(c, ac, .45);
  const glow = t === 0 ? '#8a8aa8' : ac;
  let s = '';
  if (t >= 3) s += aura(32, 34, 30, lt(c, .3), t === 5 ? '#ffb02e' : c);
  if (t >= 4) s += wisp(9, 54, 20, 6, c) + wisp(55, 52, 18, 5.5, t === 5 ? '#ffd24a' : ac);
  if (t === 5) s += Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + .2; return L(`M${n1(32 + Math.cos(a) * 22)} ${n1(34 + Math.sin(a) * 22)}L${n1(32 + Math.cos(a) * 30)} ${n1(34 + Math.sin(a) * 30)}`, 2, '#fff6c8', .85); }).join('');
  if (t >= 1) s += F(E(32, 58, 20, 3.4), VOID, .45);
  const opt = { s: 5, sc: VOID, lc: lt(body, .28) };
  if (slot === 'weapon') {
    s += S('M14 52L46 12C52 6 58 6 58 10C56 16 52 20 20 56Z', body, { ...opt, in: L('M18 52L50 13', 1.6, glow, .7) + (t >= 2 ? L('M22 50L52 14', 1, '#fff', .55) : '') });
    s += S('M8 46L22 60L26 56L12 42Z', trim, { w: 3, s: 2 });
    s += S('M4 58L10 52L14 56L8 62Z', dk(trim, .3), { w: 3, s: 1.5 });
    if (t >= 1) s += S('M10 40C6 36 6 30 10 28C12 32 14 36 18 38Z', trim, { w: 2.5, s: 1.5 }) + S('M28 58C32 62 38 62 40 58C36 56 32 54 30 50Z', trim, { w: 2.5, s: 1.5 });
    if (t >= 2) s += eye(17, 49, 3, 2.2, glow); else s += F(E(17, 49, 2), trim);
    if (t >= 3) s += wisp(52, 14, 14, 5, glow);
  } else if (slot === 'helmet') {
    if (t >= 2) s += S('M14 30C4 24 2 12 6 4C10 14 14 18 20 22Z', dk(body, .1), { w: 3, s: 2, sc: VOID }) + S('M50 30C60 24 62 12 58 4C54 14 50 18 44 22Z', dk(body, .1), { w: 3, s: 2, sc: VOID });
    s += S('M12 46C10 22 20 8 32 8C44 8 54 22 52 46L46 54H18Z', body, { ...opt, in: F(E(24, 20, 6, 4), '#fff', .18) });
    s += S('M18 34C24 30 40 30 46 34L44 40C38 37 26 37 20 40Z', VOID, { w: 2.5, s: 0 });
    s += t >= 1 ? eye(25, 35.5, 3.2, 1.8, glow) + eye(39, 35.5, 3.2, 1.8, glow) : F(E(25, 35.5, 2.4, 1.3), '#6a6a88') + F(E(39, 35.5, 2.4, 1.3), '#6a6a88');
    s += L('M32 10V28', 2.5, trim, t ? 1 : .6);
    if (t >= 1) s += S('M10 44Q32 50 54 44L52 52Q32 57 12 52Z', trim, { w: 3, s: 2 });
    if (t >= 3) s += S('M22 12L26 2L30 10L32 0L34 10L38 2L42 12Z', trim, { w: 2.5, s: 1.5 });
  } else if (slot === 'armor') {
    if (t >= 3) s += S('M8 22L0 8L14 14Z', trim, { w: 2.5, s: 1.5 }) + S('M56 22L64 8L50 14Z', trim, { w: 2.5, s: 1.5 });
    s += S('M14 14C20 10 26 12 32 17C38 12 44 10 50 14L56 26L49 31L48 54C38 59 26 59 16 54L15 31L8 26Z', body, { ...opt, s: 6, in: L('M32 20V52', 2, VOID, .7) + F(E(24, 30, 5, 7), '#fff', .14) });
    s += S('M22 13C26 21 38 21 42 13L38 10C36 15 28 15 26 10Z', trim, { w: 3, s: 1.5 });
    if (t >= 1) s += S('M6 22C6 14 18 10 22 16L18 28C12 30 6 28 6 22Z', dk(body, .1), { w: 3, s: 2, sc: VOID }) + S('M58 22C58 14 46 10 42 16L46 28C52 30 58 28 58 22Z', dk(body, .1), { w: 3, s: 2, sc: VOID });
    s += L('M18 44C26 48 38 48 46 44', 3, trim);
    s += t >= 2 ? eye(32, 33, 5, 4, glow) + L('M22 26C26 30 28 32 27 33M42 26C38 30 36 32 37 33', 1.6, glow, .7) : F(E(32, 33, 3.2), trim);
  } else if (slot === 'gloves') {
    s += S('M18 50L18 38C14 34 13 27 17 23L19 13C19 8 26 8 26 13L26 22L28 9C28 4 35 4 35 9L35 22L37 11C37 6 44 6 44 11L43 24L45 18C46 13 52 14 51 19L48 36C47 44 44 48 42 52Z', body, { ...opt, in: L('M26 22V30M35 22V30', 1.8, VOID, .7) });
    if (t >= 1) s += [[22.5, 9], [31.5, 5], [40.5, 7], [48.5, 15]].map(([x, y]) => S(`M${x - 3} ${y + 3}L${x} ${y - 5}L${x + 3} ${y + 3}Z`, trim, { w: 2, s: 1 })).join('');
    s += S('M14 48H46V60H14Z', trim, { w: 3.5, s: 2.5 });
    s += t >= 2 ? eye(31, 37, 4, 3, glow) : F(E(31, 37, 2.6), trim);
    if (t >= 3) s += wisp(48, 50, 16, 5, glow);
  } else if (slot === 'boots') {
    s += S('M20 8H40V38C50 40 58 44 58 51V57H14C14 46 18 40 20 34Z', body, { ...opt, in: F(E(26, 20, 3.5, 7), '#fff', .14) + L('M22 26H38', 1.8, VOID, .7) });
    s += S('M12 54H60V60H12Z', dk(body, .3), { w: 3, s: 2, sc: VOID });
    s += S('M16 6H44V14H16Z', trim, { w: 3, s: 2 });
    if (t >= 1) s += S('M10 40C4 36 4 28 8 24C10 30 14 34 18 36Z', trim, { w: 2.5, s: 1.5 });
    s += t >= 2 ? eye(30, 30, 3.6, 2.8, glow) : F(E(30, 30, 2.4), trim);
    if (t >= 3) s += S('M58 50L64 44L62 54Z', trim, { w: 2, s: 1 });
  } else if (slot === 'belt') {
    s += S('M4 26Q32 18 60 26V38Q32 30 4 38Z', body, { ...opt, s: 4, in: L('M6 29Q32 21 58 29M6 35Q32 27 58 35', 1.2, glow, .35) });
    if (t >= 1) s += [10, 52].map(x => S(`M${x} 36L${x + 2} 48L${x + 4} 36Z`, trim, { w: 2, s: 1 })).join('');
    s += S('M20 18C20 14 44 14 44 18V42C44 46 20 46 20 42Z', trim, { s: 3, in: F('M25 22H39V38H25Z', VOID) });
    s += t >= 2 ? eye(32, 30, 4.4, 3.4, glow) : F(E(32, 30, 2.6), '#6a6a88');
  } else if (slot === 'ring') {
    const band = t === 0 ? '#5a5470' : trim;
    s += `<path d="${E(32, 40, 18, 15)}${E(32, 40, 11, 8.5)}" fill-rule="evenodd" fill="${dk(band, .35)}" stroke="${O}" stroke-width="4"/>`;
    s += L('M16 36C18 30 24 27 30 26', 2.2, lt(band, .4), .6);
    s += S('M20 28L24 16L40 16L44 28Z', body, { w: 3, s: 2, sc: VOID });
    if (t >= 3) s += S('M20 22C12 18 8 10 8 2C14 8 18 10 22 12Z', trim, { w: 2.5, s: 1.5 }) + S('M44 22C52 18 56 10 56 2C50 8 46 10 42 12Z', trim, { w: 2.5, s: 1.5 });
    s += t >= 1 ? eye(32, 21, 6 + t * .5, 4.4 + t * .3, glow) : F(E(32, 21, 4, 3), '#6a6a88');
  } else if (slot === 'amulet') {
    s += L('M12 4Q32 38 52 4', 6, O) + L('M12 4Q32 38 52 4', 3, t === 0 ? '#5a5470' : trim) + L('M12 4Q32 38 52 4', 1, '#fff', .35);
    if (t >= 3) s += S(star(32, 42, 20, 12, 8, -90 + 22.5), dk(trim, .2), { w: 3, s: 2, sc: VOID });
    s += S('M44 30C38 30 30 34 28 44C26 52 32 58 40 58C30 60 20 52 20 42C20 32 30 26 44 30Z', body, { w: 3.5, s: 4, sc: VOID, lc: lt(body, .3) });
    s += t >= 1 ? eye(37, 44, 4.6, 3.4, glow) : F(E(37, 44, 2.6), '#6a6a88');
  }
  if (t >= 2) s += motes(t >= 4 ? [[52, 12, 1.8], [10, 16, 1.4], [56, 30, 1.2], [6, 34, 1.1]] : [[52, 12, 1.4], [10, 18, 1.1]], c);
  if (t >= 4) s += sparkle(52, 12, 4, lt(c, .5)) + sparkle(12, 18, 3, '#fff');
  return s + setBadge(set);
}
const icon = (slot, t = 0, set = null) => svg(inner(slot, t, set) + tierMark(t));

const ui = {
  portal: svg(aura(50, 50, 48, PALE, GLOW) +
    S('M50 6C72 10 86 30 86 52C86 74 70 92 50 94C30 92 14 74 14 52C14 30 28 10 50 6Z', '#2a2236', { w: 5, s: 8, lc: '#4a3e5e', in: L('M22 40L30 44M78 38L70 44M24 66L32 64M76 68L68 64M40 14L44 22M62 14L58 22', 2, VOID, .7) }) +
    S('M50 16C66 20 76 34 76 52C76 70 64 82 50 84C36 82 24 70 24 52C24 34 34 20 50 16Z', VOID, { w: 3, s: 0 }) +
    [30, 22, 14].map((r, i) => L(`M${50 - r} 52C${50 - r} ${52 - r * 1.2} ${50 + r * .7} ${52 - r * 1.3} ${50 + r} 52C${50 + r} ${52 + r * 1.1} ${50 - r * .5} ${52 + r * 1.2} ${50 - r * .6} 52`, 2.5 - i * .5, [GLOW, PALE, TEAL][i], .75)).join('') +
    aura(50, 52, 16, '#fff', GLOW) + eye(50, 52, 6, 4.6, PALE) +
    motes([[30, 30, 1.6], [70, 34, 1.3], [64, 74, 1.5], [34, 72, 1.2], [50, 24, 1.1]], PALE), 100, 100),
  key: svg(aura(32, 32, 30, PALE, GLOW) +
    `<path d="${E(32, 18, 13)}${E(32, 18, 6)}" fill-rule="evenodd" fill="${DUSK}" stroke="${O}" stroke-width="3.5"/>` +
    L(E(32, 18, 9.5), 1.6, PALE, .7) +
    S('M29 29H35V56H29Z', DUSK, { w: 3, s: 2, sc: VOID, lc: '#4a3a72' }) +
    S('M35 44H44V49H35ZM35 52H41V56H35Z', DUSK, { w: 2.5, s: 1.5, sc: VOID, lc: '#4a3a72' }) +
    eye(32, 18, 3.4, 2.6, GLOW) + wisp(20, 12, 10, 3.5, GLOW) + sparkle(48, 10, 3, GHOST), 64, 64),
  shard: svg(aura(32, 34, 28, PALE, GLOW) +
    S('M32 4L44 22L40 54L32 60L24 54L20 22Z', DUSK, { w: 3.5, s: 5, sc: VOID, lc: '#6a4ab0', in: L('M32 6L32 58', 1.4, PALE, .5) + L('M21 22L32 30L43 22', 1.2, PALE, .5) + F('M32 8L40 22L32 28Z', GLOW, .55) }) +
    S('M14 40L20 32L24 46L18 52Z', NIGHT, { w: 2.5, s: 2, sc: VOID, lc: '#4a3a72' }) + S('M50 38L46 30L42 46L48 50Z', NIGHT, { w: 2.5, s: 2, sc: VOID, lc: '#4a3a72' }) +
    sparkle(44, 12, 3.4, GHOST) + sparkle(16, 26, 2.2, '#fff'), 64, 64),
  affix: svg(aura(24, 24, 22, '#ff9ad0', '#c84aff') +
    S('M12 22C12 12 18 6 24 6C30 6 36 12 36 22C36 28 33 30 31 31V38H17V31C15 30 12 28 12 22Z', '#3a2a4a', { w: 3, s: 3, sc: VOID, lc: '#5a4a72' }) +
    F(E(19, 21, 3.4, 4), VOID) + F(E(29, 21, 3.4, 4), VOID) + F(E(19, 21, 1.4), '#ff7ad8') + F(E(29, 21, 1.4), '#ff7ad8') +
    L('M20 34V38M24 34V38M28 34V38', 1.6, VOID) +
    S('M10 14L4 4L14 10Z', '#c84aff', { w: 2, s: 1 }) + S('M38 14L44 4L34 10Z', '#c84aff', { w: 2, s: 1 }), 48, 48)
};

const fx = {
  pulse: `<g opacity=".92">${aura(0, 0, 110, PALE, GLOW)}${L(E(0, 0, 96, 34), 10, VOID, .55)}${L(E(0, 0, 96, 34), 5, GLOW)}${L(E(0, 0, 88, 30), 2, GHOST, .8)}${L(E(0, 0, 66, 22), 3, TEAL, .6)}` +
    Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; const x = n1(Math.cos(a) * 96), y = n1(Math.sin(a) * 34); return G(`translate(${x} ${y})`, flame(0, 4, 22, 7, dk(GLOW, .2), PALE)); }).join('') +
    motes([[-60, -30, 3], [50, -36, 2.4], [80, 10, 2.6], [-90, 6, 2.2], [10, 30, 2]], PALE) + '</g>',
  aura: `<g opacity=".85">${aura(0, -50, 78, '#6a4ab0', '#2a1a48')}${aura(0, -50, 52, PALE, GLOW)}` +
    [[-36, -6, 46, 13], [34, -4, 40, 12], [-10, 0, 54, 15], [18, 2, 36, 10], [-28, -60, 22, 7], [30, -70, 18, 6]].map(([x, y, h, w]) => flame(x, y, h, w, dk(GLOW, .35), PALE)).join('') +
    `${L(E(0, 0, 44, 10), 3, GLOW, .6)}` + motes([[-40, -90, 2.4], [42, -100, 2], [-20, -120, 1.8], [24, -40, 1.6], [-50, -40, 1.6]], GHOST) + '</g>',
  shade: `<g opacity=".88">${F(E(0, 0, 46, 9), VOID, .55)}${aura(0, -6, 40, '#6a4ab0', DUSK)}` +
    [[-28, 0, 26, 9], [-6, 2, 34, 11], [16, 1, 28, 9], [32, 0, 18, 6]].map(([x, y, h, w]) => flame(x, y, h, w, '#2a1a48', GLOW)).join('') +
    motes([[-20, -30, 1.8], [18, -38, 1.5], [4, -24, 1.3]], PALE) + '</g>'
};

return { TC, TN, SETC, icon, ui, sets: SETS, fx };
})();
if (typeof module !== 'undefined') module.exports = HollowArt;
