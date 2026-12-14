const Art3 = (() => {
const { S, E, F, L, P, G, gem, aura, sparkle, star } = Art.h;
const { O, dk } = Art;

function skillChest(lv, open) {
  const trim = ['#c3c9d2', '#6fcf5a', '#4aa3ff', '#b86aff', '#ffcc4d'][Math.max(0, Math.min(4, lv - 1))];
  const body = '#2f8f9a', lid = '#3aa8b0', plate = '#5a3a8a';
  let s = '';
  if (open) s += aura(64, 60, 64, '#e8fbff', '#6ae2ff');
  s += S('M18 66h92v40c0 6 -4 10 -10 10h-72c-6 0 -10 -4 -10 -10Z', body, { s: 6, in: L('M18 86h92', 2.5, dk(body, .35)) });
  s += S('M18 66h14v50h-4c-6 0 -10 -4 -10 -10ZM96 66h14v40c0 6 -4 10 -10 10h-4Z', trim, { w: 3, s: 2 });
  s += S('M64 72L80 81L80 99L64 108L48 99L48 81Z', plate, { w: 3.5, s: 3, in: F(star(64, 90, 9, 3.6, 4, 0), '#bff4ff') });
  if (open) {
    s += S('M22 66h84l-6 -6h-72Z', O, { w: 3 }) + F('M28 62h72l4 4h-80Z', '#bff4ff', .9);
    s += S('M18 36C18 24 30 16 64 16C98 16 110 24 110 36L110 42H18Z', lid, { s: 6 }) + S('M18 36C18 26 24 20 32 18L32 42H18ZM96 18C104 20 110 26 110 36L110 42H96Z', trim, { w: 3, s: 2 });
    s += sparkle(34, 50, 6, '#fff') + sparkle(96, 46, 5, '#bff4ff') + sparkle(64, 30, 7, '#fff');
  } else {
    s += S('M16 66C16 42 32 30 64 30C96 30 112 42 112 66Z', lid, { s: 7, in: F(E(48, 42, 18, 5), '#fff', .3) });
    s += S('M16 66C16 48 22 38 32 34L32 66ZM96 34C106 38 112 48 112 66L96 66Z', trim, { w: 3, s: 2 });
    s += gem(64, 50, 7, '#6ae2ff');
  }
  if (lv >= 5) s += gem(64, open ? 28 : 34, 5, '#ff8ac8');
  return `<g transform="translate(-64 -72)">${s}</g>`;
}

const lock = L('M-8 -2v-6c0 -11 16 -11 16 0v6', 7, O) + L('M-8 -2v-6c0 -11 16 -11 16 0v6', 3.5, '#c3c9d2') +
  S('M-13 -3h26v20c0 3 -2 5 -5 5h-16c-3 0 -5 -2 -5 -5Z', '#ffcc4d', { w: 3, s: 3 }) + F('M-2 4h4v8h-4Z', O) + F(E(0, 4, 3.4), O);

const manaOrb = S(E(0, 0, 10), '#4aa3ff', { w: 3, s: 3, lc: '#bfe4ff' }) + F(E(-3, -4, 3, 2), '#fff', .7);

return { skillChest, lock, manaOrb };
})();
