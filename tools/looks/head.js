const AscLook = (() => {
const { S, E, F, L, P, G, N, star, gem, aura, flame, sparkle, fluff, k, n1 } = Art.h;
const { O, dk, lt, mix } = Art;
const glow = (x, y, r, c) => aura(x, y, r, lt(c, .5), c);
const spark = (x, y, r, c) => glow(x, y, r * 2.2, c) + sparkle(x, y, r, lt(c, .6));
const tierGlow = t => t >= 6 ? ['#9a6aff', '#5effa8'] : t >= 5 ? ['#ff7a9a', '#ff3d6e'] : t >= 4 ? ['#ffe27a', '#ffb02e'] : null;
