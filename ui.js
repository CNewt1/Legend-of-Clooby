const UIArt = (() => {
const O = '#2b1d2f';
const svg = s => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">${s}</svg>`;
const sh = (d, f, w = 3.5) => `<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const ln = (d, w = 3, c = O, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
const fl = (d, f, op = 1) => `<path d="${d}" fill="${f}" opacity="${op}"/>`;
const el = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const starD = (cx, cy, R, r = R * .45, n = 5, rot = -90) => {
  let d = '';
  for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(1) + ' ' + (cy + Math.sin(a) * q).toFixed(1); }
  return d + 'Z';
};
const spark = (x, y, r, c = '#fff') => fl(starD(x, y, r, r * .28, 4, 0), c);
const shine = (x, y, rx, ry, op = .5) => fl(el(x, y, rx, ry), '#fff', op);

const MED = [null, ['#e09a5a', '#b8682e', '#ffd0a0'], ['#d8e0ec', '#9aa8bc', '#ffffff'], ['#ffd24a', '#e8a020', '#fff3b0']];
function medal(tier = 1) {
  const [c, d, l] = MED[Math.max(1, Math.min(3, tier))];
  return svg(
    sh('M20 4L30 4L34 26L26 30Z', '#ff5a6a') + sh('M44 4L34 4L30 26L38 30Z', '#4a8aff') +
    fl('M22 6L28 6L31 22L27 24Z', '#ff9aa8', .7) + fl('M42 6L36 6L33 22L37 24Z', '#9ac0ff', .7) +
    sh(el(32, 40, 19), d, 4) + fl(el(31, 38.5, 15.5), c) + sh(el(32, 40, 12), c, 2.5) +
    sh(starD(32, 40, 9, 4), l, 2.2) + shine(24, 31, 4.5, 2.5) +
    (tier >= 3 ? spark(52, 26, 4.5) + spark(12, 50, 3.5) : tier >= 2 ? spark(52, 28, 3.5) : '')
  );
}
const daily = svg(
  sh('M10 12H54V56H10Z', '#fff3dc') + sh('M10 12H54V22H10Z', '#ff6a6a') +
  ln('M20 6V16M44 6V16', 5) + ln('M20 6V16M44 6V16', 2.5, '#9aa8bc') +
  ln('M18 32l4 4l7 -8', 3.5, '#4fcf4a') + ln('M34 31H46', 3, '#9a8ab8') +
  ln('M18 46l4 4l7 -8', 3.5, '#4fcf4a') + ln('M34 45H46', 3, '#9a8ab8') +
  shine(20, 16, 6, 2, .45) + spark(54, 10, 4.5, '#ffe25a')
);
const codex = svg(
  sh('M8 14C18 10 26 10 32 16V56C26 50 18 50 8 54Z', '#8a5ad8') + sh('M56 14C46 10 38 10 32 16V56C38 50 46 50 56 54Z', '#6a3ab8') +
  fl('M12 18C19 15 25 15 29 19V50C25 47 19 47 12 49Z', '#fff3dc') + fl('M52 18C45 15 39 15 35 19V50C39 47 45 47 52 49Z', '#f4e4c8') +
  sh(el(21, 31, 7, 6), '#7ac85a', 2.2) + fl(el(19, 30, 1.6), O) + fl(el(23.5, 30, 1.6), O) + ln('M17 27l-2 -4M25 27l2 -4', 2.2) +
  ln('M38 26H48M38 32H48M38 38H46M15 42H27', 2.2, '#9a8ab8') + ln('M32 16V56', 2.5)
);
const stats = svg(
  sh('M8 10H56V54H8Z', '#fff3dc') + ln('M8 46H56M16 10V54', 2, '#cbb8e6') +
  sh('M20 40H27V30H20Z', '#4a8aff', 2.5) + sh('M31 40H38V22H31Z', '#ffc94a', 2.5) + sh('M42 40H49V16H42Z', '#ff6a6a', 2.5) +
  ln('M18 28L30 20L40 24L52 12', 3.5) + ln('M18 28L30 20L40 24L52 12', 2, '#4fcf4a') + spark(52, 12, 4, '#ffe25a')
);
const anvil = svg(
  fl(el(32, 20, 16, 10), '#b06aff', .25) +
  sh('M8 26H50C52 30 54 32 58 32C54 36 50 36 46 36H40L38 42H26L24 36H16C12 36 8 32 8 26Z', '#6a6a8a') +
  fl('M12 28H48C50 30 52 31 54 31', '#9a9ab8') + sh('M22 42H42L46 56H18Z', '#4a4a6a') +
  sh('M28 8L34 14L30 22L24 16Z', '#b06aff', 2.5) + fl('M28 10L31 14L29 18Z', '#fff', .7) +
  spark(42, 12, 5, '#ffe25a') + spark(16, 14, 3.5, '#fff') + spark(48, 22, 3, '#d8b8ff')
);
const star = svg(sh(starD(32, 34, 26, 12), '#ffd24a', 4) + fl(starD(31, 32, 17, 8), '#ffe27a') + shine(24, 24, 5, 3) + spark(54, 10, 4.5));
const lock = svg(
  ln('M20 30V20C20 6 44 6 44 20V30', 9) + ln('M20 30V20C20 6 44 6 44 20V30', 5, '#c8c8dc') +
  sh('M12 28H52V56H12Z', '#ffc94a') + fl('M15 31H49V36H15Z', '#ffe8a0', .8) +
  sh(el(32, 40, 4.5), O, 0) + fl('M30 42H34L35 50H29Z', O)
);
const gift = svg(
  sh('M10 28H54V56H10Z', '#ff6a8a') + sh('M6 20H58V30H6Z', '#ff8aa8') + sh('M28 20H36V56H28Z', '#ffe25a', 3) +
  sh('M32 20C24 8 12 10 16 18C18 22 26 22 32 20Z', '#ffe25a', 3) + sh('M32 20C40 8 52 10 48 18C46 22 38 22 32 20Z', '#ffe25a', 3) +
  shine(16, 24, 6, 1.8, .5) + spark(54, 10, 4.5, '#fff8b0')
);
return { medal, daily, codex, stats, anvil, star, lock, gift };
})();
if (typeof module !== 'undefined') module.exports = UIArt;
