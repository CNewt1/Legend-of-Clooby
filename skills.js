const Skills = (() => {
const { S, E, F, L, P, G, N, fluff, star, eyeD, gem, aura, flame, sparkle, k } = Art.h;
const { O, TIER, dk, lt } = Art;

const { LIST, CATS, MANA, cost, MAXLV, COPIES, CHEST, TYPEC, vals, desc } = SkillData;

function badge(r, inner) {
  const T = TIER[r], id = 'b' + Math.random().toString(36).slice(2, 8);
  const hex = 'M32 2L58 16L58 48L32 62L6 48L6 16Z';
  if (r === 7) return radBadge(id, hex, inner);
  return `<defs><radialGradient id="${id}" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="${lt(T.c, .45)}"/><stop offset=".6" stop-color="${T.c}"/><stop offset="1" stop-color="${dk(T.c, .5)}"/></radialGradient></defs>` +
    `<path d="${hex}" fill="url(#${id})" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M32 6L54 18L54 46L32 58L10 46L10 18Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linejoin="round"/>` +
    G('translate(32 33) scale(.78) translate(-32 -32)', inner) +
    (r >= 4 ? sparkle(52, 12, 4) + sparkle(10, 50, 3) : '');
}
function radBadge(id, hex, inner) {
  const rays = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); return `M${(32 + c * 8).toFixed(1)} ${(32 + s * 8).toFixed(1)}L${(32 + c * 34).toFixed(1)} ${(32 + s * 34).toFixed(1)}`; }).join('');
  return `<defs><radialGradient id="${id}" cx=".5" cy=".42" r=".72"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fff6d8"/><stop offset="1" stop-color="#f2c94c"/></radialGradient>` +
    `<linearGradient id="${id}p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9ad5"/><stop offset=".25" stop-color="#ffe680"/><stop offset=".5" stop-color="#8af5ff"/><stop offset=".75" stop-color="#b9a4ff"/><stop offset="1" stop-color="#ff9ad5"/></linearGradient>` +
    `<clipPath id="${id}c"><path d="${hex}"/></clipPath></defs>` +
    `<path d="${hex}" fill="url(#${id})" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="${rays}" clip-path="url(#${id}c)" stroke="#ffd34d" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M32 5.5L55 18L55 46L32 58.5L9 46L9 18Z" fill="none" stroke="url(#${id}p)" stroke-width="3.2" stroke-linejoin="round"/>` +
    G('translate(32 33) scale(.78) translate(-32 -32)', inner) +
    sparkle(53, 11, 5, '#fff') + sparkle(10, 51, 4, '#fffbe0') + sparkle(54, 52, 3, '#bff8ff') + sparkle(11, 13, 3, '#ffd6f0');
}
const ICON = {
  swing: () => L('M8 50C10 26 26 10 50 8', 9, O) + L('M8 50C10 26 26 10 50 8', 5, '#fff3c8') + L('M14 46C16 30 28 18 44 14', 2.5, '#ffd84a') + L('M40 26L22 48', 7, O) + L('M40 26L22 48', 4, '#a8693f') + S('M34 30h16l-2 -5h-12Z', '#5a3a4a', { w: 3, s: 2 }) + S('M36 30h12v14h-12Z', '#ffe27a', { w: 3, s: 3, in: F(E(42, 37, 3, 4), '#ff9a2e') }) + S('M34 44h16v4h-16Z', '#5a3a4a', { w: 3, s: 2 }) + aura(42, 37, 16, '#fff6c0', '#ffb02e') + sparkle(54, 20, 4, '#fff3a0'),
  hack: () => [[44, 10], [54, 20], [58, 34]].map(([x, y]) => L(`M${x} ${y}l6 -4`, 3, '#fff')).join('') + G('translate(30 34) rotate(-45) scale(.5)', Art.sword(2)) + F(star(16, 50, 12, 5, 6), '#ffe27a') + L(star(16, 50, 12, 5, 6), 2.5, O),
  twin: () => S('M6 48C16 18 38 6 58 8C40 16 24 30 16 56Z', '#fff', { w: 3, s: 3, lc: '#fff', sc: '#bfe0ff' }) + S('M10 14C34 10 54 26 58 54C48 36 32 24 6 24Z', '#fff', { w: 3, s: 3, lc: '#fff', sc: '#bfe0ff' }) + L('M14 44C22 26 36 16 50 12', 2.5, '#ffe27a') + L('M14 18C32 18 46 28 52 44', 2.5, '#ffe27a') + sparkle(32, 32, 7, '#fff3a0'),
  rend: () => G('translate(26 36) rotate(-40) scale(.5)', Art.sword(4)) + [[40, 10, 58, 30], [36, 18, 54, 38], [32, 26, 50, 46]].map(([a, b, c2, d]) => L(`M${a} ${b}L${c2} ${d}`, 7, O) + L(`M${a} ${b}L${c2} ${d}`, 3.5, '#ff4a5a')).join('') + [[48, 52], [58, 46]].map(([x, y]) => S(`M${x} ${y - 7}C${x + 3} ${y - 2} ${x + 4} ${y + 1} ${x + 4} ${y + 3}C${x + 4} ${y + 6} ${x + 2} ${y + 7} ${x} ${y + 7}C${x - 2} ${y + 7} ${x - 4} ${y + 6} ${x - 4} ${y + 3}C${x - 4} ${y + 1} ${x - 3} ${y - 2} ${x} ${y - 7}Z`, '#ff4a5a', { w: 2.5, s: 2 })).join(''),
  bash: () => S(E(26, 34, 20, 22), '#b07a48', { s: 6, in: L('M18 13L18 55M30 12L30 56', 2.5, dk('#b07a48', .4)) }) + S(E(26, 34, 6), '#c3c9d2', { w: 3, s: 2 }) + L('M14 18L22 28L16 36L24 46', 6, O) + L('M14 18L22 28L16 36L24 46', 2.5, '#ffe27a') + S('M40 22C46 16 58 18 60 28L60 40C56 46 46 46 42 42L38 36C36 30 36 26 40 22Z', '#c3c9d2', { s: 5, in: L('M46 22v20M52 22v20', 2, dk('#c3c9d2', .45)) }) + S('M38 36h8v10h-8Z', '#ffcc4d', { w: 3, s: 2 }) + [[8, 10], [6, 52], [46, 56]].map(([x, y]) => S(star(x, y, 5, 2, 4, 0), '#ffe27a', { w: 2, s: 1 })).join(''),
  shot: () => [0, 1, 2].map(i => L(`M${6 + i * 4} ${48 - i * 10}h${14 - i * 2}`, 3, '#fff', .8)).join('') + G('translate(36 30) rotate(-20) scale(.82)', FX.arrow) + sparkle(56, 14, 4),
  nock: () => G('translate(32 22) rotate(-15) scale(.78)', FX.arrow) + G('translate(30 42) rotate(-15) scale(.78)', FX.arrow) + L('M6 30h10M4 50h10', 3, '#fff', .8),
  thorn: () => G('translate(32 32) rotate(-30) scale(.86)', FX.arrow.replace('#b0773f', '#6fa23a').replace('#dfe5ec', '#9be07a').replace('#ff5a4a', '#4caf4a')) + L('M10 50C18 44 22 44 28 36C34 28 40 30 48 20', 6, O) + L('M10 50C18 44 22 44 28 36C34 28 40 30 48 20', 3, '#4caf4a') + [[16, 46], [28, 36], [40, 26]].map(([x, y]) => P(`M${x} ${y}l-2 -6l6 3Z`, '#fff1d6', 2)).join('') + S('M50 40C54 46 56 50 56 52C56 56 54 58 50 58C46 58 44 56 44 52C44 50 46 46 50 40Z', '#8ae04a', { w: 2.5, s: 2 }),
  split: () => G('translate(24 34) scale(.7)', FX.arrow.replace('#b0773f', '#ffd84a')) + S(star(42, 34, 8, 3.5, 6, 0), '#fff3a0', { w: 2.5, s: 1.5 }) + [[-30, 14], [0, 34], [30, 54]].map(([a, y]) => G(`translate(54 ${y}) rotate(${a}) scale(.36)`, S('M-20 -9L22 0L-20 9L-12 0Z', '#9ff3ff', { w: 4, s: 3 }))).join(''),
  spark: () => aura(32, 32, 30, '#fffbe0', '#8ae8ff') + S('M38 4L14 36H29L22 60L52 24H36L44 4Z', '#ffe27a', { s: 5, sc: '#ffb02e', lc: '#fffbe0' }) + sparkle(12, 14, 5, '#bff4ff') + sparkle(54, 46, 4, '#bff4ff') + sparkle(52, 10, 3, '#fff'),
  frost: () => aura(32, 32, 30, '#ffffff', '#9fe8ff') + [0, 60, 120, 180, 240, 300].map(a => G(`rotate(${a} 32 32)`, L('M32 32L32 6M32 14l-7 -6M32 14l7 -6M32 24l-6 -5M32 24l6 -5', 8, O))).join('') + [0, 60, 120, 180, 240, 300].map(a => G(`rotate(${a} 32 32)`, L('M32 32L32 6M32 14l-7 -6M32 14l7 -6M32 24l-6 -5M32 24l6 -5', 4, '#cff4ff'))).join('') + S('M32 24L39 28L39 36L32 40L25 36L25 28Z', '#8ad8ff', { w: 3, s: 2, lc: '#fff' }),
  wisp: () => aura(34, 28, 30, '#f0fbff', '#6ac8ff') + S('M24 36C14 44 8 52 6 60C14 58 20 54 28 44Z', '#9fe0ff', { w: 3, s: 2 }) + S('M30 42C26 50 24 56 26 62C32 56 34 50 36 44Z', '#bff0ff', { w: 3, s: 2 }) + S(E(36, 28, 17, 16), '#d8f6ff', { s: 5, sc: '#7ac8f0' }) + eyeD(31, 27, 2.6, 3.6) + eyeD(42, 26, 2.6, 3.6) + L('M33 35q4 3 8 0', 2.2) + sparkle(54, 10, 4) + sparkle(12, 18, 3),
  cinder: () => L('M2 56C20 52 44 52 62 56', 3, '#7a4a2a') + [[8, 54, 22, 9], [22, 54, 36, 11], [38, 54, 46, 13], [54, 54, 30, 10]].map(([x, y, h, w]) => flame(x, y, h, w, '#ff5a2e', '#ffd24a')).join('') + [[14, 20], [30, 10], [48, 6]].map(([x, y]) => S(E(x, y, 3), '#ffb02e', { w: 2, s: 1 })).join(''),
  ember: () => flame(34, 56, 30, 16, '#ff7a2e', '#ffd24a') + S('M22 30h20l-2 -6h-16Z', '#5a3a4a', { w: 3, s: 2 }) + S('M24 30h16v16h-16Z', '#ffe27a', { w: 3, s: 3, in: F(E(32, 40, 4, 5), '#ff9a2e') }) + S('M22 46h20v5h-20Z', '#5a3a4a', { w: 3, s: 2 }) + L('M32 24C32 18 28 14 24 14', 3) + sparkle(50, 22, 4, '#fff3a0') + sparkle(14, 40, 3, '#fff3a0'),
  moths: () => aura(32, 34, 30, '#eaffb0', '#8aff6a') + [[20, 24, -15], [44, 18, 10], [36, 44, 5]].map(([x, y, r]) => G(`rotate(${r} ${x} ${y})`, S(`M${x} ${y}C${x - 14} ${y - 14} ${x - 16} ${y + 6} ${x} ${y + 3}Z`, '#d8ff8a', { w: 2.5, s: 2 }) + S(`M${x} ${y}C${x + 14} ${y - 14} ${x + 16} ${y + 6} ${x} ${y + 3}Z`, '#b8f06a', { w: 2.5, s: 2 }) + S(E(x, y + 2, 2.5, 5), '#ffe27a', { w: 2, s: 1 }))).join('') + S('M30 50h4v-4h4v4h4v4h-4v4h-4v-4h-4Z'.replace(/h|v/g, m => m), '#5fd068', { w: 2.5, s: 1 }),
  tonic: () => S('M26 8h12v12c10 4 14 12 14 20c0 12 -9 18 -20 18c-11 0 -20 -6 -20 -18c0 -8 4 -16 14 -20Z', '#cfefff', { s: 4 }) + S('M14 40c0-4 2-7 4-9c8 4 20 4 28 0c2 2 4 5 4 9c0 10 -8 15 -18 15c-10 0 -18 -5 -18 -15Z', '#ff8a2e', { w: 0, s: 4 }) + L('M14 40c0-4 2-7 4-9c8 4 20 4 28 0', 2, O, .5) + S('M24 4h16v7h-16Z', '#a8693f', { w: 3, s: 2 }) + F(E(24, 42, 3), '#fff', .6) + F(E(36, 48, 2), '#fff', .6) + S('M48 14l10 -6l-4 9l8 0l-12 10l4 -8l-8 0Z', '#ffe27a', { w: 2.5, s: 2 }),
  ward: () => S('M14 12C24 6 40 6 50 12C52 34 46 50 32 58C18 50 12 34 14 12Z', '#b07a48', { s: 5, in: L('M24 9L24 54M40 9L40 54', 2, dk('#b07a48', .4)) }) + L('M10 20C20 30 30 14 40 26C46 34 54 24 56 30M8 42C18 34 28 50 38 40C46 32 52 46 58 40', 7, O) + L('M10 20C20 30 30 14 40 26C46 34 54 24 56 30M8 42C18 34 28 50 38 40C46 32 52 46 58 40', 4, '#4caf4a') + [[18, 24], [34, 20], [48, 30], [22, 44], [44, 42]].map(([x, y]) => P(`M${x} ${y}l-3 -6l6 2Z`, '#fff1d6', 2)).join('') + S('M42 10C48 4 56 6 58 12C52 14 46 14 42 10Z', '#6fcf5a', { w: 2.5, s: 1.5 }),
  hound: () => G('translate(-60 -30) scale(.92)', houndHead()),
  star: () => F('M4 4L30 28L20 34Z', '#fff3a0', .6) + F('M10 2L36 22L28 30Z', '#ffd84a', .5) + S(star(38, 38, 22, 10), '#ffd84a', { s: 5 }) + eyeD(33, 36, 2.6, 3.6) + eyeD(43, 35, 2.4, 3.4) + L('M29 29l7 3M47 29l-6 3', 2.5) + L('M34 45q4 -3 8 0', 2.5),
  cleave: () => S('M8 50C14 22 34 8 58 10C40 16 26 30 20 56Z', '#fff', { w: 3, s: 3, lc: '#fff', sc: '#bfe0ff' }) + G('translate(40 40) rotate(40) scale(.42)', Art.sword(1)) + L('M14 44C20 28 32 18 46 14', 2.5, '#ffe27a'),
  roar: () => [0, 1, 2].map(i => L(`M${44 + i * 6} ${18 - i * 4}C${52 + i * 7} ${26} ${52 + i * 7} ${40} ${44 + i * 6} ${48 + i * 4}`, 7 - i, O) + L(`M${44 + i * 6} ${18 - i * 4}C${52 + i * 7} ${26} ${52 + i * 7} ${40} ${44 + i * 6} ${48 + i * 4}`, 3.5 - i, '#ff6a4a')).join('') + S('M8 36C6 16 18 8 30 8C42 8 50 18 48 34L44 50C36 54 18 54 12 50Z', '#cdd6e3', { s: 5 }) + S('M22 26h24v8h-24Z', '#2b1d2f', { w: 2 }) + S('M20 40C26 46 40 46 46 40L46 46C40 52 24 52 20 46Z', '#2b1d2f', { w: 2 }) + S('M14 12C20 0 38 0 42 10C32 6 22 8 14 12Z', '#ff4a3d', { w: 3, s: 2 }),
  squire: () => G('translate(-44 -32) scale(.9)', squireHelm()),
  quake: () => S('M2 46L20 40L28 48L40 40L62 46L62 60L2 60Z', '#a8b0bc', { s: 4 }) + L('M22 50L30 58M34 46L36 56M44 50L52 58', 3) + F('M30 50L36 40L42 50Z', '#ff9a2e') + G('translate(33 30) rotate(180) scale(.5)', Art.sword(4)) + [[10, 30], [54, 28], [16, 18]].map(([x, y]) => S(`M${x - 5} ${y}L${x} ${y - 5}L${x + 6} ${y - 1}L${x + 3} ${y + 5}L${x - 4} ${y + 4}Z`, '#c3c9d2', { w: 2.5, s: 2 })).join(''),
  rain: () => [[16, 10], [32, 4], [48, 12]].map(([x, y]) => G(`translate(${x} ${y + 20}) rotate(70) scale(.55)`, FX.arrow)).join('') + L('M6 56C20 52 44 52 58 56', 3, '#7a4a2a'),
  hawk: () => S('M8 28C14 14 30 8 44 12C54 14 60 22 58 30C50 26 40 28 34 34C26 42 14 40 8 28Z', '#a8693f', { s: 4 }) + S('M44 12C52 14 58 20 58 30L52 26Z', '#fff1d6', { w: 2.5, s: 2 }) + S('M54 22L62 26L56 30Z', '#ffcc3a', { w: 2.5, s: 1.5 }) + P(E(46, 20, 4.5), '#ffd84a', 2.5) + F(E(46, 20, 2), O) + L(E(30, 44, 14, 14), 3, '#ffd84a') + L('M30 26v8M30 54v8M12 44h8M40 44h8', 3, '#ffd84a'),
  fox: () => G('translate(-62 -26) scale(.86)', foxHead()),
  pierce: () => F('M4 40L50 16L54 22L8 46Z', '#bff4ff', .7) + G('translate(32 32) rotate(-28) scale(.9)', FX.arrow.replace('#b0773f', '#ffd84a').replace('#dfe5ec', '#9ff3ff')) + sparkle(54, 14, 6) + sparkle(14, 50, 4),
  chain: () => [[12, 48], [32, 16], [52, 44]].map(([x, y]) => S(E(x, y, 7, 6), '#7a4ad8', { w: 2.5, s: 2 })).join('') + L('M12 48L20 34L16 32L32 16L28 30L34 32L52 44', 8, O) + L('M12 48L20 34L16 32L32 16L28 30L34 32L52 44', 4, '#8ae8ff') + L('M12 48L20 34L16 32L32 16L28 30L34 32L52 44', 1.5, '#fff'),
  moon: () => aura(32, 26, 26, '#eaf6ff', '#8ab8ff') + S('M38 6C26 8 20 20 24 30C28 40 40 44 50 38C40 38 32 32 32 22C32 14 34 10 38 6Z', '#fff3c8', { s: 3 }) + L('M30 22q3 2 6 0', 2) + S(E(32, 52, 24, 8), '#6ab8ff', { s: 3, in: L(E(32, 52, 14, 4), 2, '#fff', .6) }),
  golem: () => G('translate(-48 -14) scale(.95)', golemHead()),
  meteor: () => [[18, 14, .6], [44, 30, 1]].map(([x, y, s]) => G(`translate(${x} ${y}) scale(${s})`, FX.meteor)).join('') + L('M4 58C20 54 44 54 60 58', 3, '#7a4a2a')
};
const paint = (id, href) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128"><path d="M32 1L59 15.5L59 48.5L32 63L5 48.5L5 15.5Z" fill="${TIER[LIST.find(x => x.id === id).r].c}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/><image href="${href}" x="1" y="1.5" width="62" height="62"/></svg>`;
const icon = id => { const s = LIST.find(x => x.id === id); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">${badge(s.r, (ICON[id] || AdvArt.ICON[id] || AscArt.ICON[id] || (typeof RadArt !== 'undefined' && RadArt.ICON[id]) || (typeof SkillFx !== 'undefined' && SkillFx.ICON[id]) || (() => S(E(32, 32, 18), '#cfe8d0', { s: 4 })))())}</svg>`; };

function houndHead() {
  return S('M100 62C92 60 86 70 90 84C94 82 98 76 102 70Z', '#8a5a36', { w: 3.5, s: 3 }) +
    S(E(112, 78, 24, 21), '#f2c48a', { s: 5, in: F(E(118, 66, 8, 6), '#c8925a', .8) }) +
    S('M120 78C132 74 144 80 142 90C140 98 128 98 120 94Z', '#fff1d6', { w: 3.5, s: 3 }) + S(E(141, 84, 4.5, 3.5), O, { w: 0 }) +
    P('M128 95C127 104 134 107 137 98Z', '#ff7a8a', 2.5) + L('M124 94q6 3 12 -1', 2.5) +
    eyeD(119, 72, 3.6, 5) + L('M114 63l8 2', 2.5) + F(E(112, 88, 4, 2.5), '#ff8a9a', .6) +
    S('M108 58C114 48 126 50 128 60C122 58 116 60 112 64Z', '#8a5a36', { w: 3, s: 2 });
}
function squireHelm() {
  return S('M52 52C52 42 100 42 100 52L98 86C90 92 62 92 54 86Z', '#c3c9d2', { s: 6, in: F(E(64, 56, 6, 10), '#fff', .4) }) +
    S('M66 62h34v10h-34Z', O, { w: 2 }) + F(E(78, 67, 3, 2.5), '#ffe27a') + F(E(92, 67, 2.6, 2.2), '#ffe27a') +
    [70, 78, 86].map(x => F(E(x, 80, 1.8), dk('#c3c9d2', .5))).join('') + S('M52 52C60 48 92 48 100 52L100 56C92 52 60 52 52 56Z', '#ffcc4d', { w: 3, s: 1.5 });
}
function foxHead() {
  return S('M102 68L104 42L118 62Z', '#d9662a', { w: 3.5, s: 3, in: F('M106 62L106 50L113 60Z', '#3a2030') }) +
    S('M96 82C98 66 112 58 124 62L148 78C140 84 128 90 116 92C106 94 98 90 96 82Z', '#ff8a3a', { s: 5 }) +
    S('M112 64L122 42L128 66Z', '#ff8a3a', { w: 3.5, s: 3, in: F('M117 62L121 50L124 63Z', '#3a2030') }) +
    S('M110 90C124 90 136 86 148 78C142 88 128 96 114 96Z', '#fff1d6', { w: 3, s: 2 }) + S(E(148, 78, 3.6, 3), O, { w: 0 }) +
    eyeD(124, 72, 3, 4.6) + L('M118 64l10 4', 2.6) + F(E(120, 82, 3.5, 2.2), '#ff8a9a', .55);
}
function golemHead() {
  return S('M62 54C58 36 72 26 86 28C100 30 106 42 102 56C96 62 70 62 62 54Z', '#9aa3b0', { s: 6 }) +
    S('M60 42C64 26 96 20 106 38C98 34 76 34 62 46Z', '#6fc24a', { w: 3.5, s: 3, in: F(E(76, 32, 6, 3), '#fff', .3) }) +
    F(E(84, 46, 9, 5), '#5ff2ff', .3) + P('M78 44L88 42L87 47L79 48Z', '#5ff2ff', 2.5) + P('M92 43L99 42L98 46L92 47Z', '#5ff2ff', 2.5) +
    L('M70 50L74 56', 2.5, dk('#9aa3b0', .5)) + S('M102 28C104 22 110 22 110 26C108 28 106 28 102 28Z', '#ff8aa8', { w: 2, s: 1 });
}

const SUM = {};
SUM.hound = () => {
  const c = '#f2c48a', leg = (x, b) => S(`M${x - 6} 110h12v22c0 5 -12 5 -12 0Z`, b ? dk(c, .25) : c, { w: 3.5, s: 2.5 }) + S(`M${x - 8} 128h16v6c0 4 -16 4 -16 0Z`, b ? dk('#fff1d6', .2) : '#fff1d6', { w: 3, s: 2 });
  return {
    k: 'sum', box: [0, 0, 160, 145], root: N('root', [80, 138], '', [
      N('legB1', [54, 112], leg(54, 1)), N('legB2', [100, 112], leg(100, 1)),
      N('tail', [42, 90], L('M42 90C30 82 26 66 32 56', 9, O) + L('M42 90C30 82 26 66 32 56', 5, c) + aura(30, 62, 16, '#fff3a0', '#ffb02e') +
        S('M24 52h12l-2 -4h-8Z', '#5a3a4a', { w: 2.5, s: 1 }) + S('M25 52h10v12h-10Z', '#ffe27a', { w: 2.5, s: 2, in: F(E(30, 58, 2.5, 3.5), '#ff9a2e') }) + S('M24 64h12v3h-12Z', '#5a3a4a', { w: 2.5, s: 1 }), [], -1),
      N('body', [80, 120], S('M40 92C40 74 70 68 96 72C112 74 118 88 116 102C114 116 104 122 88 122L58 122C44 122 38 110 40 92Z', c, { s: 7, in: F(E(62, 84, 12, 8), '#c8925a', .8) + F(E(84, 112, 18, 6), '#fff1d6', .8) }) +
        L('M98 82C104 92 106 98 104 104', 7, O) + L('M98 82C104 92 106 98 104 104', 4, '#ff4a3d') + S(E(106, 106, 4, 4.5), '#ffcc3a', { w: 2.5, s: 1.5 })),
      N('legF1', [64, 112], leg(64)), N('legF2', [110, 112], leg(110)),
      N('head', [104, 90], houndHead(), [])
    ])
  };
};
SUM.fox = () => {
  const c = '#ff8a3a', leg = (x, b) => S(`M${x - 5} 110h10v22c0 5 -10 5 -10 0Z`, b ? '#3a2030' : '#5a3040', { w: 3.5, s: 2 });
  return {
    k: 'sum', box: [0, 30, 160, 115], root: N('root', [80, 138], '', [
      N('legB1', [54, 112], leg(54, 1)), N('legB2', [98, 112], leg(98, 1)),
      N('tail', [44, 96], S('M44 96C24 98 8 86 6 64C18 72 28 70 34 60C38 76 48 86 58 90Z', c, { s: 5 }) +
        S('M6 64C4 54 10 46 16 44C14 52 18 58 22 62C16 66 10 66 6 64Z', '#6fcf5a', { w: 3, s: 2 }) + S('M16 44C22 40 30 42 32 48C26 50 20 50 16 44Z', '#4caf4a', { w: 3, s: 2 }), [], -1),
      N('body', [78, 118], S('M40 96C42 80 68 76 92 80C108 82 114 94 112 106C110 116 100 120 86 120L56 120C44 120 38 110 40 96Z', c, { s: 7, in: F(E(80, 112, 18, 6), '#fff1d6', .85) }) +
        L('M96 80C100 90 102 98 100 106', 8, O) + L('M96 80C100 90 102 98 100 106', 4.5, '#4caf4a') + [[98, 84], [101, 96]].map(([x, y]) => P(`M${x} ${y}l6 -2l-4 5Z`, '#fff1d6', 2)).join('') + S(E(100, 104, 4), '#ff8aa8', { w: 2, s: 1 })),
      N('legF1', [64, 112], leg(64)), N('legF2', [108, 112], leg(108)),
      N('head', [102, 90], foxHead())
    ])
  };
};
SUM.squire = () => {
  const tb = '#4a8af0';
  return {
    k: 'sum', box: [20, 20, 120, 125], root: N('root', [76, 140], '', [
      N('armB', [62, 98], S('M60 94C54 94 50 100 52 108L54 116C58 120 62 118 62 114Z', '#9aa3b0', { w: 3.5, s: 2 }) + S(E(52, 110, 15, 17), '#b07a48', { s: 5, in: L('M46 94L46 126M58 94L58 126', 2, dk('#b07a48', .4)) }) + S(E(52, 110, 4.5), '#9aa3b0', { w: 2.5, s: 1.5 }), [], -1),
      N('legB', [70, 120], S('M64 116h10v14h-10Z', '#5b4a6b', { w: 3.5, s: 2 }) + S('M62 128h14c6 0 8 4 8 8v2h-22Z', dk('#8a5a36', .2), { w: 3.5, s: 2 })),
      N('legF', [84, 120], S('M78 116h10v14h-10Z', '#5b4a6b', { w: 3.5, s: 2 }) + S('M76 128h14c6 0 8 4 8 8v2h-22Z', '#8a5a36', { w: 3.5, s: 2 })),
      N('torso', [76, 118], S('M62 90C66 86 88 86 92 90L96 120C86 126 66 126 58 120Z', tb, { s: 5, in: S('M74 96h6v8h6v6h-6v10h-6v-10h-6v-6h6Z', '#ffcc4d', { w: 0, s: 1 }) })),
      N('head', [76, 90], squireHelm(), [N('flop', [62, 48], S('M64 48C54 40 42 40 34 46C42 48 50 52 58 56Z', '#4aa3ff', { w: 3, s: 2 }), [], -1)]),
      N('armF', [90, 98], S('M88 94C96 92 100 98 98 106L98 114C94 118 90 116 90 112Z', '#9aa3b0', { w: 3.5, s: 2 }) + S(E(96, 116, 6, 5.5), '#9aa3b0', { w: 3, s: 2 }), [
        N('wpn', [96, 116], G('translate(96 116) rotate(40) scale(.62)', Art.sword(1)))
      ])
    ])
  };
};
SUM.golem = () => {
  const c = '#9aa3b0', fist = (x, y, cc) => S(fluff(x, y, 14, 12, 6, .12, 20), cc, { s: 4 });
  return {
    k: 'sum', box: [20, 10, 130, 135], root: N('root', [80, 140], '', [
      N('armB', [54, 70], S('M58 64C46 60 38 70 38 82L34 104C40 110 50 108 52 102Z', dk(c, .3), { s: 4 }) + fist(40, 110, dk(c, .3)), [], -1),
      N('legB', [70, 114], S('M60 112h18v22c0 6 -18 6 -18 0Z', dk(c, .3), { s: 3 })),
      N('legF', [92, 114], S('M84 112h18v22c0 6 -18 6 -18 0Z', c, { s: 3 })),
      N('torso', [80, 116], S('M44 78C40 60 60 48 80 50C102 52 116 64 114 86C112 108 100 118 78 118C56 118 46 100 44 78Z', c, { s: 9, in: L('M60 70L66 80L62 92M98 96L92 104', 2.5, dk(c, .5)) }) +
        F(E(84, 84, 12), '#5ff2ff', .25) + P(star(84, 84, 8, 3.5, 4, 0), '#5ff2ff', 2.5) + S('M48 64C56 56 66 54 72 56C66 62 56 64 50 70Z', '#6fc24a', { w: 3, s: 2 })),
      N('head', [82, 56], golemHead()),
      N('armF', [102, 70], S('M98 64C110 60 120 70 120 82L124 104C118 110 108 108 106 102Z', c, { s: 4 }) + fist(118, 112, c))
    ])
  };
};
const sumAnims = kind => {
  if (kind === 'hound' || kind === 'fox') return {
    idle: { d: .9, loop: 1, t: { body: [k(0), k(.45, { y: 2, sy: .98 }), k(.9)], head: [k(0, { r: 2 }), k(.45, { r: -3, y: 2 }), k(.9, { r: 2 })], tail: [k(0, { r: -12 }), k(.22, { r: 12 }), k(.45, { r: -12 }), k(.67, { r: 12 }), k(.9, { r: -12 })] } },
    attack: { d: .6, hit: .32, t: { root: [k(0), k(.18, { x: -10, r: 5 }), k(.32, { x: 40, y: -18, r: -8 }, 'o'), k(.42, { x: 36 }), k(.6)], head: [k(0), k(.32, { r: -14 }), k(.6)], tail: [k(0), k(.32, { r: 30 }), k(.6)] } },
    spawn: { d: .5, t: { root: [k(0, { sx: .2, sy: .2, a: 0 }), k(.3, { sx: 1.15, sy: .9, a: 1 }, 'o'), k(.5)] } },
    leave: { d: .4, hold: 1, t: { root: [k(0), k(.4, { sx: .2, sy: .2, a: 0, y: -10 })] } }
  };
  if (kind === 'golem') return {
    idle: { d: 1.6, loop: 1, t: { root: [k(0), k(.8, { sy: .97, sx: 1.02 }), k(1.6)], head: [k(0), k(.8, { y: 2 }), k(1.6)], armF: [k(0, { r: -3 }), k(.8, { r: 4 }), k(1.6, { r: -3 })], armB: [k(0, { r: 3 }), k(.8, { r: -4 }), k(1.6, { r: 3 })] } },
    attack: { d: .9, hit: .55, t: { armF: [k(0), k(.35, { r: -150 }), k(.55, { r: 20 }, 'i'), k(.9)], root: [k(0), k(.35, { x: -6, sy: 1.04 }), k(.55, { x: 14, sy: .92 }, 'i'), k(.9)], head: [k(0), k(.35, { r: -6 }), k(.55, { r: 6 }), k(.9)] } },
    spawn: { d: .8, t: { root: [k(0, { y: 100 }), k(.5, { y: -8 }, 'o'), k(.65, { y: 0, sy: .92 }), k(.8)] } },
    leave: { d: .6, hold: 1, t: { root: [k(0), k(.6, { y: 100, a: 0 }, 'i')] } }
  };
  return {
    idle: { d: 1.2, loop: 1, t: { root: [k(0), k(.6, { sy: .97 }), k(1.2)], head: [k(0), k(.6, { y: 2, r: 2 }), k(1.2)], flop: [k(0, { r: -5 }), k(.6, { r: 6 }), k(1.2, { r: -5 })], armF: [k(0, { r: -4 }), k(.6, { r: 4 }), k(1.2, { r: -4 })] } },
    attack: { d: .65, hit: .34, t: { armF: [k(0), k(.2, { r: -150 }), k(.34, { r: 30 }, 'o'), k(.65)], root: [k(0), k(.2, { x: -4 }), k(.34, { x: 18, r: 6 }, 'o'), k(.65)], flop: [k(0), k(.34, { r: -14 }), k(.65)] } },
    spawn: { d: .5, t: { root: [k(0, { y: -80, a: 0 }), k(.3, { y: 0, sy: .85, sx: 1.12, a: 1 }, 'i'), k(.5)] } },
    leave: { d: .4, hold: 1, t: { root: [k(0), k(.4, { a: 0, y: -10 })] } }
  };
};

const FX = {
  arrow: '<path d="M-30 0L22 0" stroke="#2b1d2f" stroke-width="7" stroke-linecap="round"/><path d="M-30 0L22 0" stroke="#b0773f" stroke-width="3.5" stroke-linecap="round"/><path d="M20 -7L34 0L20 7Z" fill="#dfe5ec" stroke="#2b1d2f" stroke-width="3" stroke-linejoin="round"/><path d="M-34 -8L-24 0L-34 8L-28 0Z" fill="#ff5a4a" stroke="#2b1d2f" stroke-width="2.5" stroke-linejoin="round"/>',
  meteor: F('M-6 -8L-40 -40L-30 -44L4 -14Z', '#ffb02e', .5) + flame(-4, 6, 34, 16, '#ff5a2e', '#ffd24a').replace(/translate|rotate/g, m => m) + S(fluff(0, 0, 11, 10, 7, .12), '#8a6a5a', { s: 4, in: F(E(-3, -3, 3, 2), '#ffb02e') })
};
FX.meteor = G('rotate(-135)', flame(0, 8, 40, 16, '#ff5a2e', '#ffd24a')) + S(fluff(0, 0, 11, 10, 7, .12), '#8a6a5a', { s: 4, in: F(E(3, 3, 3, 2), '#ffb02e') + L('M-4 -2l4 3', 2, dk('#8a6a5a', .5)) });
Object.assign(FX, {
  thornArrow: '<path d="M-30 0L22 0" stroke="#2b1d2f" stroke-width="7" stroke-linecap="round"/><path d="M-30 0L22 0" stroke="#6fa23a" stroke-width="3.5" stroke-linecap="round"/><path d="M20 -7L34 0L20 7Z" fill="#9be07a" stroke="#2b1d2f" stroke-width="3" stroke-linejoin="round"/><path d="M-34 -8L-24 0L-34 8L-28 0Z" fill="#4caf4a" stroke="#2b1d2f" stroke-width="2.5" stroke-linejoin="round"/>',
  goo: S('M0 -9C4 -3 6 1 6 4C6 8 3 10 0 10C-3 10 -6 8 -6 4C-6 1 -4 -3 0 -9Z', '#8ae04a', { w: 2.5, s: 2 }),
  shard: S('M-20 -9L22 0L-20 9L-12 0Z', '#9ff3ff', { w: 3.5, s: 3 }),
  frost: aura(0, 0, 26, '#ffffff', '#9fe8ff') + [0, 60, 120, 180, 240, 300].map(a => G(`rotate(${a})`, L('M0 0L0 -20M0 -12l-5 -5M0 -12l5 -5', 7, O))).join('') + [0, 60, 120, 180, 240, 300].map(a => G(`rotate(${a})`, L('M0 0L0 -20M0 -12l-5 -5M0 -12l5 -5', 3.5, '#cff4ff'))).join('') + S('M0 -6L5 -3L5 3L0 6L-5 3L-5 -3Z', '#8ad8ff', { w: 2.5, s: 1.5, lc: '#fff' }),
  chill: F(E(0, 0, 30, 10), '#bff4ff', .45) + [[-16, -4], [10, 2], [0, -10]].map(([x, y]) => F(star(x, y, 5, 1.6, 4, 0), '#fff')).join(''),
  wisp: aura(0, 0, 28, '#f0fbff', '#6ac8ff') + S('M-12 6C-22 12 -30 14 -38 12C-32 6 -24 2 -14 -2Z', '#9fe0ff', { w: 2.5, s: 2 }) + S(E(0, 0, 13, 12), '#d8f6ff', { w: 3.5, s: 4, sc: '#7ac8f0' }) + eyeD(-3, -1, 2.2, 3) + eyeD(6, -2, 2.2, 3) + L('M-1 5q3 2 6 0', 2),
  fireWall: [[-30, 30, 70, 20], [0, 34, 96, 24], [30, 30, 76, 20]].map(([x, y, h, w]) => flame(x, y, h, w, '#ff5a2e', '#ffd24a')).join('') + F(E(0, 30, 52, 8), '#ff8a2e', .5),
  burn: flame(0, 8, 22, 8, '#ff5a2e', '#ffd24a'),
  glow: aura(0, 0, 22, '#fff6c0', '#ffb02e'),
  smash: S(star(0, 0, 30, 12, 8, 0), '#ffe27a', { w: 4, s: 4, lc: '#fffbe0' }) + S(star(0, 0, 14, 6, 8, 22), '#fff', { w: 0, s: 0 }),
  ember: G('rotate(-90)', flame(0, 10, 30, 13, '#ff7a2e', '#ffd24a')) + S(fluff(0, 0, 8, 8, 6, .15), '#ffd24a', { w: 3, s: 3, sc: '#ff8a2e' }),
  boom: S(fluff(0, 0, 40, 34, 9, .14), '#ff8a2e', { s: 9, sc: '#ff5a2e', lc: '#ffd24a' }) + S(fluff(0, 0, 22, 18, 7, .15, 15), '#ffe27a', { w: 3, s: 4, lc: '#fffbe0' }),
  moth: aura(0, 0, 14, '#f0ffc0', '#8aff6a') + S('M0 0C-12 -12 -14 6 0 3Z', '#d8ff8a', { w: 2.5, s: 2 }) + S('M0 0C12 -12 14 6 0 3Z', '#b8f06a', { w: 2.5, s: 2 }) + S(E(0, 2, 2.4, 5), '#ffe27a', { w: 2, s: 1 }),
  plus: S('M-4 -12h8v8h8v8h-8v8h-8v-8h-8v-8h8Z', '#5fd068', { w: 3, s: 2 }),
  bottle: G('translate(-32 -32) scale(.8)', ICON.tonic()),
  ward: (() => { const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; pts.push([Math.cos(a) * 62, Math.sin(a) * 82]); } return L(E(0, 0, 62, 82), 10, O) + L(E(0, 0, 62, 82), 6, '#4caf4a') + L(E(0, 0, 62, 82), 2, '#9be07a') + pts.map(([x, y], i) => i % 2 ? S(`M${x.toFixed(1)} ${y.toFixed(1)}c-10 -4 -12 -14 -6 -18c6 4 8 10 6 18Z`, '#6fcf5a', { w: 2.5, s: 2 }) : P(`M${(x - 4).toFixed(1)} ${y.toFixed(1)}l${(x > 0 ? 10 : -10)} -3l-6 7Z`, '#fff1d6', 2)).join(''); })(),
  wardFill: F(E(0, 0, 60, 80), '#9be07a', .18),
  star: F('M-70 -70L-6 -14L-14 -4Z', '#fff3a0', .55) + F('M-60 -80L4 -20L-4 -12Z', '#ffd84a', .45) + S(star(0, 0, 34, 15), '#ffd84a', { s: 6 }) + eyeD(-8, -2, 3.8, 5.4) + eyeD(8, -3, 3.4, 5) + L('M-14 -12l9 4M14 -13l-8 4', 3) + L('M-6 10q6 -4 12 0', 3),
  stun: S(star(0, 0, 7, 3), '#ffe27a', { w: 2.5, s: 1.5 }),
  arc: S('M-40 -70C30 -60 60 0 30 70C40 10 20 -40 -40 -70Z', '#ffffff', { w: 3.5, s: 6, sc: '#bfe0ff' }) + L('M-30 -60C24 -48 46 -4 28 54', 3, '#ffe27a'),
  wave: L('M0 -30C14 -18 14 18 0 30', 9, O) + L('M0 -30C14 -18 14 18 0 30', 5, '#ff6a4a'),
  crack: S('M-150 0L-110 -6L-90 4L-60 -8L-30 6L0 -10L30 6L60 -8L90 4L120 -6L150 0L120 8L90 12L60 6L30 14L0 4L-30 14L-60 6L-90 12L-120 8Z', '#3a1a10', { w: 3.5 }) + L('M-140 1L-110 -2L-90 6L-60 -3L-30 9L0 -4L30 9L60 -3L90 6L120 -2L140 1', 3, '#ff9a2e'),
  rock: S('M-8 -2L-2 -9L8 -5L9 4L0 8L-7 6Z', '#a8b0bc', { w: 3, s: 3 }),
  dust: S('M-14 6C-18 -4 -8 -12 0 -8C6 -16 18 -10 16 -2C24 0 22 10 14 10L-10 10C-16 10 -18 8 -14 6Z', '#f2dcb0', { w: 2.5, s: 3 }),
  poof: S(fluff(0, 0, 26, 20, 8, .16), '#fff8ec', { s: 5, sc: '#d8cfe8' }),
  reticle: L(E(0, 0, 26), 8, O) + L(E(0, 0, 26), 4, '#ffd84a') + [0, 90, 180, 270].map(a => G(`rotate(${a})`, P('M-4 -38L4 -38L0 -24Z', '#ffd84a', 2.5))).join(''),
  eye: S('M-24 0C-14 -14 14 -14 24 0C14 14 -14 14 -24 0Z', '#fff8d0', { s: 3 }) + S(E(0, 0, 8), '#ffb02e', { w: 2.5, s: 2 }) + F(E(0, 0, 3.5, 6), O) + F(E(2, -3, 2), '#fff'),
  beam: F('M-400 -10L400 -6L400 6L-400 10Z', '#bff4ff', .55) + F('M-400 -4L400 -2L400 2L-400 4Z', '#ffffff', .9),
  bigArrow: G('scale(1.6)', '<path d="M-30 0L22 0" stroke="#2b1d2f" stroke-width="7" stroke-linecap="round"/><path d="M-30 0L22 0" stroke="#ffd84a" stroke-width="3.5" stroke-linecap="round"/><path d="M20 -7L34 0L20 7Z" fill="#9ff3ff" stroke="#2b1d2f" stroke-width="3" stroke-linejoin="round"/><path d="M-34 -8L-24 0L-34 8L-28 0Z" fill="#fff" stroke="#2b1d2f" stroke-width="2.5" stroke-linejoin="round"/>'),
  spark: S(star(0, 0, 16, 5, 6, 0), '#bff4ff', { w: 3, s: 2, lc: '#fff' }),
  moonSky: aura(0, 0, 48, '#eaf6ff', '#8ab8ff') + S('M14 -34C-6 -30 -16 -10 -10 8C-4 26 18 32 34 22C16 22 2 12 2 -6C2 -20 6 -28 14 -34Z', '#fff3c8', { s: 4 }) + L('M-2 -6q4 3 8 0', 2.5) + F(E(0, 4, 3, 2), '#ffaab8', .6),
  pool: aura(0, 0, 70, '#cfe8ff', '#6ab8ff') + S(E(0, 0, 66, 16), '#6ab8ff', { s: 5, lc: '#bfe4ff' }) + L(E(0, 0, 44, 9), 2.5, '#fff', .6) + L(E(0, 0, 22, 4.5), 2, '#fff', .5),
  bubble: L(E(0, 0, 5), 2.5, '#bfe4ff') + F(E(-1.5, -1.5, 1.5), '#fff'),
  drop: S('M0 -9C4 -3 6 1 6 4C6 8 3 10 0 10C-3 10 -6 8 -6 4C-6 1 -4 -3 0 -9Z', '#ff4a5a', { w: 2.5, s: 2 }),
  slash: '<path d="M-10 -46C26 -36 40 -4 26 36C30 0 18 -26 -10 -46Z" fill="#fff" stroke="#2b1d2f" stroke-width="3" stroke-linejoin="round"/><path d="M-4 -38C20 -28 30 -4 22 24" fill="none" stroke="#ffe27a" stroke-width="3" stroke-linecap="round"/>',
  bolt: '<path d="M-40 0C-30 -8 -14 -10 0 -8C-14 -4 -30 -2 -40 0Z" fill="#9ff3ff" opacity=".6"/><path d="M-40 0C-30 8 -14 10 0 8C-14 4 -30 2 -40 0Z" fill="#9ff3ff" opacity=".6"/><path d="M0 -14L14 0L0 14L-14 0Z" fill="#6ae2ff" stroke="#2b1d2f" stroke-width="3" stroke-linejoin="round"/><path d="M0 -8L5 0L0 3Z" fill="#fff"/>'
});

return { LIST, CATS, MANA, cost, MAXLV, COPIES, CHEST, TYPEC, vals, desc, icon, paint, SUM, sumAnims, FX };
})();
