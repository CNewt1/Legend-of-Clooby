(() => {
const { S, E, F, L, P, G, N, star, aura, flame, sparkle, fluff, k, n1 } = Art.h;
const { O, dk, lt } = Art;
const glow = (x, y, r, c) => aura(x, y, r, lt(c, .5), c);
const spark = (x, y, r, c) => glow(x, y, r * 2.2, c) + sparkle(x, y, r, lt(c, .6));
const rad = a => a * Math.PI / 180;
const pt = (cx, cy, r, a) => `${n1(cx + r * Math.cos(rad(a)))} ${n1(cy + r * Math.sin(rad(a)))}`;
const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : 1]; };
const shake = (A, v) => { A.R.shake = Math.max(A.R.shake, v); };

if (!AscLook.DEF) {
  const D = {}, h = AscLook.has, r = AscLook.rig, a = AscLook.anims;
  Object.assign(AscLook, {
    DEF: D,
    has: id => !!D[id] || h(id),
    rig: (id, cls, t) => D[id] ? HeroSkin.build('asc_' + id, D[id](), cls, t) : r(id, cls, t),
    anims: (id, cls) => D[id] ? HeroSkin.animsFor('asc_' + id + cls, D[id](), cls) : a(id, cls)
  });
}

const Ir = '#3a3646', Ih = '#6a6680', Ik = '#16121e', Cr = '#8a1424', Cd = '#4a0a16', Hf = '#ff4a1e', Hy = '#ffb02e', Hw = '#ffe0a0', Vi = '#b65cff', Vl = '#e6c8ff', Vd = '#4a1a6a';
const blackFlame = (x, y, h, w) => flame(x, y, h, w, '#2a0a3a', Vi) + flame(x, y - 2, h * .6, w * .55, Vi, Vl);
const hellFlame = (x, y, h, w) => flame(x, y, h, w, '#c8201e', Hy) + flame(x, y - 2, h * .55, w * .5, Hy, Hw);
const rays = (cx, cy, r0, r1, n, c, w = 3, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * 360 / n; return L(`M${pt(cx, cy, r0, a)}L${pt(cx, cy, r1, a)}`, w + 3, O, .7) + L(`M${pt(cx, cy, r0, a)}L${pt(cx, cy, r1, a)}`, w, c); }).join('');
const embers = (n, r, c = Hy) => Array.from({ length: n }, (_, i) => { const a = i * 2.39, d = r * (.35 + (i % 4) * .2); return spark(n1(Math.cos(a) * d), n1(Math.sin(a) * d), 2.6 + (i % 3), c); }).join('');
const sigil = (x, y, r) => glow(x, y, r * 1.8, Vi) + S(`M${x - r} ${y}C${x - r * .5} ${y - r * .8} ${x + r * .5} ${y - r * .8} ${x + r} ${y}C${x + r * .5} ${y + r * .8} ${x - r * .5} ${y + r * .8} ${x - r} ${y}Z`, Vi, { w: 2.5, s: 1.5, lc: Vl }) + F(E(x, y, r * .26, r * .5), Ik) + F(E(x - r * .1, y - r * .2, r * .1, r * .14), Vl);
const spikes = (pts, c, l = 10) => pts.map(([x, y, a]) => G(`translate(${x} ${y}) rotate(${a})`, S(`M-4 0L0 ${-l}L4 0Z`, c, { w: 2.5, s: 1.5, lc: Ih }))).join('');

const darkBlade = (t, len, opt = {}) => {
  const n = 8, pts = [];
  for (let i = 0; i <= n; i++) { const y = -12 - i * len / n, w = (opt.w || 10) * (1 - i / (n + 2)) + (i % 2 ? 4 : 0); pts.push([w, y]); }
  const tip = -12 - len - 12;
  const d = 'M' + pts.map(([w, y]) => `${n1(-w)} ${n1(y)}`).join('L') + `L0 ${n1(tip)}L` + pts.slice().reverse().map(([w, y]) => `${n1(w)} ${n1(y)}`).join('L') + 'Z';
  const runes = t >= 3 ? [.25, .45, .65].map(f => F(`M-2 ${n1(-12 - len * f)}L2 ${n1(-16 - len * f)}L0 ${n1(-22 - len * f)}Z`, Vl, .95)).join('') : '';
  return S(d, '#2a2634', { s: 3.5, lc: '#5a5670', in: L(`M0 -16L0 ${n1(tip + 12)}`, 3, t >= 3 ? Vi : '#c8202e') + L(`M${n1(-(opt.w || 10) * .7)} -16L-2 ${n1(tip + 16)}`, 1.6, Hf, .9) + runes });
};
const guard = (w = 26) => S(`M${-w} -14C${-w * .6} -6 ${-w * .3} -10 0 -8C${w * .3} -10 ${w * .6} -6 ${w} -14C${w * .8} -2 ${w * .4} -2 0 -2C${-w * .4} -2 ${-w * .8} -2 ${-w} -14Z`, Ir, { w: 3.5, s: 2, lc: Ih }) +
  S(`M${-w} -14L${-w - 8} -22L${-w + 2} -10Z`, Ih, { w: 2.5, s: 1 }) + S(`M${w} -14L${w + 8} -22L${w - 2} -10Z`, Ih, { w: 2.5, s: 1 });
const hilt = () => S('M-3.5 -4h7v18h-7Z', Cd, { w: 3, s: 2, in: L('M-3 0h6M-3 5h6M-3 10h6', 1.4, Cr) }) + S('M0 12L7 18L0 24L-7 18Z', Ir, { w: 3, s: 2, lc: Ih, in: F(E(0, 18, 2.2), Hf) });

const talons = (x, y, c, lc, n = 3, l = 9) => Array.from({ length: n }, (_, i) => { const a = 20 + i * 28; return G(`translate(${n1(x + 5 * Math.cos(rad(a)))} ${n1(y + 5 * Math.sin(rad(a)))}) rotate(${a - 90})`, S(`M-2.6 0C-2 ${l * .5} 0 ${l * .9} 3 ${l}C2 ${l * .6} 2.4 ${l * .3} 2.6 0Z`, c, { w: 2.2, s: 1, lc })); }).join('');
const claw = (x, y, b, c, gl, l = 9, tc = '#e8dcc8') => S(E(x, y, 8, 7.5), b ? dk(c, .2) : c, { s: 2.5, lc: Ih, in: L(`M${x - 4} ${y - 3}h8`, 1.6, gl, .85) + F(E(x - 2, y - 2, 2.4, 1.6), lt(c, .3), .7) }) +
  talons(x, y + 2, tc, tc === '#e8dcc8' ? '#6a5a48' : gl, 3, l) + G(`translate(${x - 4} ${y - 6}) rotate(-40)`, S('M-2.5 0L0 -8L2.5 0Z', Ih, { w: 2, s: 1 }));
const horn = (x, y, s, flip, c, tip) => G(`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`,
  S('M0 6C-14 2 -24 -12 -22 -30C-20 -44 -6 -52 6 -48C-4 -44 -10 -36 -10 -26C-10 -14 -2 -6 10 -2Z', c, { w: 3.5, s: 3, lc: lt(c, .25), in: L('M-16 -6l6 -4M-20 -18l7 -1M-18 -32l7 3M-8 -44l4 6', 2, dk(c, .45), .9) }) +
  glow(6, -48, 8, tip) + S('M2 -50C6 -50 10 -48 12 -44C8 -46 5 -46 2 -45Z', tip, { w: 2, s: 1 }));
const tail = (c, tipC, gl, len = 1) => {
  const d = `M0 0C-14 ${n1(10 * len)} -30 ${n1(20 * len)} ${n1(-46 * len)} ${n1(14 * len)}C${n1(-62 * len)} ${n1(8 * len)} ${n1(-66 * len)} ${n1(-12 * len)} ${n1(-56 * len)} ${n1(-26 * len)}`;
  const [tx, ty] = [n1(-56 * len), n1(-26 * len)];
  return L(d, 12, O) + L(d, 8, c) + L(d, 2.4, lt(c, .3), .6) + glow(tx, ty - 6, 12, gl) +
    G(`translate(${tx} ${ty}) rotate(30)`, S('M0 4C-10 -2 -10 -14 0 -22C10 -14 10 -2 0 4Z', tipC, { w: 3, s: 2, lc: lt(tipC, .3), in: L('M0 0L0 -16', 1.6, gl, .9) }));
};
const batWing = (s, mem, edge, fire, rip) => {
  const bones = [[-172, 104], [-146, 130], [-118, 126], [-92, 104]];
  const tips = bones.map(([a, l]) => pt(0, 0, l, a));
  const d = `M0 0L${tips[0]}` + tips.slice(1).map((p, i) => { const [a0] = bones[i], [a1, l1] = bones[i + 1]; return `Q${pt(0, 0, l1 * (rip ? .66 : .8), (a0 + a1) / 2)} ${p}`; }).join('') + 'Z';
  return G(`scale(${s})`, S(d, mem, { s: 8, sc: dk(mem, .6), lc: edge }) + F(d, edge, .1) +
    bones.map(([a, l]) => L(`M0 0L${pt(0, 0, l, a)}`, 6, O) + L(`M0 0L${pt(0, 0, l, a)}`, 3, '#2a1a26')).join('') +
    tips.map(p => { const [x, y] = p.split(' ').map(Number); return fire ? hellFlame(x, y + 4, 22, 7) : G(`translate(${x} ${y})`, S('M-3 0L0 -9L3 0Z', '#e8dcc8', { w: 2, s: 1 })); }).join(''));
};
const chain = (pts, c, hl) => pts.map(([x, y, a], i) => G(`translate(${x} ${y}) rotate(${a + (i % 2 ? 90 : 0)})`, L(E(0, 0, 5, 3), 5, O) + L(E(0, 0, 5, 3), 2.6, i % 2 ? hl : c))).join('');
const chainArc = (x0, y0, x1, y1, sag, n) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1), x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag; return [n1(x), n1(y), n1(Math.atan2(y1 - y0 + Math.cos(u * Math.PI) * Math.PI * sag, x1 - x0) * 180 / Math.PI)]; });
const hoof = (x, d) => S(`M${x - 9} 168L${x + 8} 168C${x + 12} 174 ${x + 14} 182 ${x + 16} 192L${x - 10} 192C${x - 12} 184 ${x - 11} 176 ${x - 9} 168Z`, d('#2a2230'), { s: 3, lc: d(Ih), in: L(`M${x + 3} 180L${x + 4} 192`, 2.4, O) + L(`M${x - 8} 172h15`, 2, d(Hf), .7) });

function hellknight() {
  const Sk = '#c43a36', Sd = '#7a1a22';
  const leg = (x, b) => {
    const d = v => b ? dk(v, .25) : v;
    return S(`M${x - 8} 142L${x + 7} 142C${x + 12} 150 ${x + 10} 160 ${x + 4} 166L${x - 6} 168Z`, d(Sd), { w: 3.5, s: 2, in: L(`M${x - 3} 148C${x} 154 ${x + 2} 158 ${x} 164`, 1.8, d(dk(Sd, .4)), .8) }) +
      S(E(x - 1, 150, 7, 6), d(Ir), { w: 3, s: 1.5, lc: d(Ih), in: F(E(x - 1, 150, 2.2), d(Hf)) }) + hoof(x, d);
  };
  const cape = 'M68 104C58 126 46 152 34 182L44 176L50 188L58 178L66 188L74 178L82 186L90 180L98 108Z';
  const back = S(cape, '#3a0a12', { s: 6, sc: '#1a0408', lc: Cr, in: L('M62 124C54 144 48 162 44 176M78 120C76 142 74 162 72 180', 2, '#1a0408') + L('M44 176L50 188L58 178L66 188L74 178L82 186', 2.4, Hf, .7) }) +
    spikes([[66, 106, -40], [60, 114, -70]], Ir, 12);
  const torso = S('M64 110C70 102 100 102 106 110L109 150C100 158 70 158 60 150Z', '#2e2a36', { s: 6, lc: Ih, in: F(E(74, 116, 8, 4), Ih, .5) +
      L('M72 114L78 128L74 140M98 112L92 126L96 142M84 106L86 120', 2.2, Hf, .9) + L('M72 114L78 128L74 140M98 112L92 126L96 142', 5, Hf, .18) }) +
    glow(85, 128, 16, Hf) + S('M78 122L85 116L92 122L85 136Z', Cd, { w: 3, s: 1.5, lc: Hf, in: F(E(85, 124, 2.6, 4), Hy) }) +
    S('M60 142C74 148 96 148 110 142L110 150C96 156 74 156 60 150Z', Ik, { w: 3.5, s: 2, in: G('translate(85 147)', S('M-6 -4C-6 -8 6 -8 6 -4C6 2 2 4 0 4C-2 4 -6 2 -6 -4Z', '#e8dcc8', { w: 2, s: 1, in: F(E(-2.4, -3, 1.4), O) + F(E(2.4, -3, 1.4), O) })) }) +
    S('M74 150L96 150L98 176L90 170L85 180L80 170L72 176Z', Cr, { w: 3.5, s: 2, sc: Cd, in: L('M75 154L74 172M95 154L96 172', 2, Hf, .8) }) +
    S('M64 104L70 96L76 106L82 96L88 106L94 96L100 106L106 98L106 112C94 119 76 119 64 112Z', Ir, { s: 2.5, w: 3.5, lc: Ih });
  const pauldron = S('M80 124C74 104 120 100 122 120C112 134 92 136 80 124Z', Ir, { s: 4, lc: Ih, in: L('M84 118C96 109 110 109 119 117', 3, Hf) }) +
    spikes([[90, 110, -30], [104, 106, -2], [116, 110, 24]], '#e8dcc8', 14) + hellFlame(104, 108, 12, 4);
  const armF = L('M100 122L104 140', 13, O) + L('M100 122L104 140', 8, Sd) + claw(104, 147, 0, Ir, Hf) + pauldron;
  const armB = L('M68 122L66 140', 13, O) + L('M68 122L66 140', 8, dk(Sd, .2)) + claw(66, 147, 1, Ir, Hf) + S('M52 119C52 102 80 100 82 117C74 125 58 126 52 119Z', dk(Ir, .2), { s: 4 }) + spikes([[60, 106, -30], [72, 102, -6]], '#c8bca8', 11);
  const face = 'M54 86C52 60 68 44 90 44C112 44 126 60 126 82C126 104 112 118 90 118C70 118 56 106 54 86Z';
  const head = horn(64, 56, 1.05, 0, '#2a2230', Hf) + horn(110, 50, .95, 1, '#2a2230', Hf) +
    S(face, Sk, { s: 7, in: F(E(74, 62, 12, 7), lt(Sk, .3), .5) + L('M60 100C66 110 76 116 88 118', 3, Sd, .6) }) +
    S('M50 84C46 56 64 36 90 36C116 36 132 54 128 74C120 68 106 65 92 67C78 69 66 76 58 88Z', Ir, { s: 5, lc: Ih, in: F(E(74, 48, 12, 5), Ih, .6) + L('M58 80C70 70 92 64 126 70', 3, Hf, .85) }) +
    S('M88 44L84 26L94 40L100 24L104 42Z', Ir, { w: 3, s: 2, lc: Ih }) +
    S('M94 100C104 105 116 104 124 97C121 109 108 114 96 109Z', '#2a0610', { w: 2.6, s: 1.5, in: F(E(108, 109, 7, 2.4), '#a8202e', .9) }) +
    S('M99 102L102 112L105 103ZM116 101L119 110L121 99Z', '#fff4e0', { w: 2, s: .6 }) + S('M108 104L109.5 108L111 103.6Z', '#fff4e0', { w: 1.4, s: .3 });
  const eyes = glow(106, 86, 14, Hy) + glow(122, 84, 11, Hy) +
    S('M97 81C102 79 111 82 113 87C109 92 100 91 97 86Z', Hy, { w: 2.4, s: .5, lc: Hw, in: F(E(106, 86, 1.6, 3.4), '#3a0a12') + F(E(103, 83.4, 1.4), '#fff', .9) }) +
    S('M116 84C118 80 125 79 128 81C127 87 121 89 117 88Z', Hy, { w: 2.4, s: .5, lc: Hw, in: F(E(122.4, 84.4, 1.3, 2.8), '#3a0a12') }) +
    L('M94 78L113 83M115 81L130 75', 3.6, O);
  const fire = G('translate(84 32)', hellFlame(-10, 8, 22, 8) + hellFlame(6, 4, 30, 9) + hellFlame(18, 10, 18, 6));
  const motes = [[30, 70, 2.4], [136, 92, 2.2], [40, 140, 2.4], [130, 150, 2.6], [20, 110, 2]].map(([x, y, r]) => spark(x, y, r, Hf)).join('');
  return {
    back, torso, armF, armB, head, eyes,
    legs: [leg(76, 1), leg(90, 0)],
    headFx: [N('fire', [84, 32], fire, [], -1)],
    rootFx: [N('wingB', [64, 110], G('translate(64 110)', batWing(.42, '#5a1420', Hf, 0)), [], -7), N('tail', [64, 148], G('translate(64 148)', tail(Sd, Ir, Hf, .9)), [], -6), N('motes', [84, 100], motes, [], 2)],
    box: [-10, -20, 190, 220],
    w: {
      m: t => {
        const len = 70 + t * 3, tip = -12 - len - 12;
        return (t >= 4 ? hellFlame(0, tip + 18, 26 + t * 2, 10) : '') + glow(0, n1(tip / 2), 20 + t * 3, Hf) + darkBlade(Math.min(t, 2), len) + guard(24) + glow(0, -9, 9, Hf) + S(E(0, -9, 4.5), Hf, { w: 2.5, s: 1.5, lc: Hy }) + hilt();
      }
    },
    idle: {
      tail: [k(0, { r: -6 }), k(.8, { r: 9 }), k(1.6, { r: -6 })],
      wingB: [k(0, { r: -3 }), k(.8, { r: 5 }), k(1.6, { r: -3 })],
      fire: [k(0, { sy: .9, a: .8 }), k(.4, { sy: 1.12, a: 1 }), k(.8, { sy: .95, a: .85 }), k(1.2, { sy: 1.14, a: 1 }), k(1.6, { sy: .9, a: .8 })],
      motes: [k(0, { y: 8, a: 0 }), k(.4, { a: 1 }), k(1.2, { a: .8 }), k(1.6, { y: -14, a: 0 })],
      back: [k(0, { r: -2 }), k(.8, { r: 3 }), k(1.6, { r: -2 })],
      eyes: [k(0, { a: 1 }), k(.5, { a: .7 }), k(.9, { a: 1 }), k(1.6, { a: .85 })]
    }
  };
}

function dreadknight() {
  const leg = (x, b) => {
    const d = v => b ? dk(v, .25) : v;
    return S(`M${x - 7} 144L${x + 7} 144L${x + 6} 168L${x - 6} 168Z`, d(Ir), { w: 3.5, s: 2, lc: d(Ih), in: L(`M${x - 3} 148L${x - 3} 164`, 2, d(Ih), .8) }) +
      S(E(x, 157, 7, 6), d(Ir), { w: 3, s: 1.5, lc: d(Ih), in: F(E(x, 157, 2.4), d(Hf)) }) + G(`translate(${x} 151) rotate(-80)`, S('M-3.5 0L0 -10L3.5 0Z', d(Ih), { w: 2.4, s: 1 })) +
      S(`M${x - 9} 166L${x + 8} 166L${x + 10} 176C${x + 18} 176 ${x + 24} 180 ${x + 26} 186L${x + 30} 192L${x - 10} 192C${x - 12} 186 ${x - 11} 174 ${x - 9} 166Z`, d(Ir), { s: 3, lc: d(Ih), in: L(`M${x - 8} 182h31`, 2, d(Cr)) });
  };
  const cape = 'M68 104C56 128 40 156 24 188L34 182L40 194L50 184L58 196L66 186L76 194L84 184L92 188L98 108Z';
  const back = S(cape, Cr, { s: 6, sc: Cd, in: S('M70 108C60 130 50 154 40 178L48 174L54 184L62 176L70 186L78 176L86 180L94 112Z', dk(Cr, .25), { w: 0, s: 0 }) + L('M62 122C52 144 46 162 40 178M76 120C72 142 70 162 68 182', 2.2, Cd) + sigil(64, 152, 7) }) +
    spikes([[66, 106, -40], [60, 112, -70]], Ir, 12);
  const tabard = S('M74 142L96 142L100 180L94 174L88 184L82 174L76 182L72 178Z', Cr, { w: 3.5, s: 2, sc: Cd, in: L('M75 146L73 176M95 146L98 176', 2, Hf, .8) });
  const torso = S('M64 110C70 102 100 102 106 110L109 150C100 158 70 158 60 150Z', Ir, { s: 6, lc: Ih, in: F(E(74, 116, 8, 4), Ih, .6) + L('M66 132C76 138 94 138 104 132', 2.4, Ik) + L('M70 112L76 134M100 112L94 134', 1.6, Ih, .8) }) +
    L('M64 112L60 150M106 112L109 150', 3, Cr) + sigil(85, 124, 11) +
    S('M60 142C74 148 96 148 110 142L110 150C96 156 74 156 60 150Z', Ik, { w: 3.5, s: 2, in: S(E(85, 147, 5, 4), Hf, { w: 2, s: 1, lc: Hy }) }) +
    tabard + S('M64 104L70 96L76 106L82 96L88 106L94 96L100 106L106 98L106 112C94 119 76 119 64 112Z', Ir, { s: 2.5, w: 3.5, lc: Ih });
  const gaunt = (x, y, b) => S(E(x, y, 7.5, 7), b ? dk(Ir, .2) : Ir, { s: 2.5, lc: Ih, in: L(`M${x - 4} ${y - 3}h8`, 1.6, Hf, .8) }) + G(`translate(${x - 4} ${y - 5}) rotate(-40)`, S('M-2.5 0L0 -7L2.5 0Z', Ih, { w: 2, s: 1 }));
  const pauldron = S('M80 124C74 104 120 100 122 120C112 134 92 136 80 124Z', Ir, { s: 4, lc: Ih, in: L('M84 118C96 109 110 109 119 117', 3, Cr) + F(E(96, 113, 7, 2.6), Ih, .7) }) +
    spikes([[90, 110, -30], [102, 106, -5], [114, 108, 20]], Ir, 16) + F(E(102, 121, 3), Hf);
  const armF = L('M100 122L104 140', 13, O) + L('M100 122L104 140', 8, Ir) + claw(104, 147, 0, Ir, Hf, 10) + pauldron;
  const armB = L('M68 122L66 140', 13, O) + L('M68 122L66 140', 8, dk(Ir, .2)) + claw(66, 147, 1, Ir, Hf, 10) + S('M52 119C52 102 80 100 82 117C74 125 58 126 52 119Z', dk(Ir, .2), { s: 4 }) + spikes([[60, 106, -40]], dk(Ir, .2), 12);
  const head = horn(60, 54, 1.25, 0, '#2a2230', Hf) + horn(112, 48, 1.1, 1, '#2a2230', Hf) + S('M66 50C50 42 42 22 48 0C54 20 62 30 80 38Z', '#2a2632', { w: 3.5, s: 3, lc: Ih, in: L('M52 18l7 3M56 28l7 2', 2, Hf, .8) }) +
    S('M52 86C48 58 62 40 84 37C104 34 118 44 124 60L131 77L123 84L124 100C122 110 114 116 102 116L68 116C58 116 52 110 52 100Z', Ir, { s: 7, lc: Ih, in: F(E(70, 50, 12, 6), Ih, .7) + L('M52 96C60 104 70 108 84 108', 2.4, Ik) }) +
    S('M72 42L76 26L82 40L88 22L94 40L100 28L104 44C94 40 82 40 72 42Z', Ir, { w: 3, s: 2, lc: Ih }) +
    S('M104 44C118 32 122 16 118 0C112 16 104 26 94 36Z', '#2a2632', { w: 3.5, s: 3, lc: Ih }) +
    S('M82 70C96 62 114 58 126 60L131 77L123 84C110 82 96 84 84 88C80 82 80 76 82 70Z', Ih, { w: 4, s: 2 }) +
    S('M87 76C100 72 114 69 127 69L129 78C114 78 100 81 89 86Z', Ik, { w: 3, s: 0 }) +
    L('M58 68C72 62 92 58 108 58C116 58 122 59 126 60', 7, O) + L('M58 68C72 62 92 58 108 58C116 58 122 59 126 60', 4, Cr) +
    L('M131 77L123 84L120 102', 6, O) + L('M131 77L123 84L120 102', 3, Cr) +
    L('M104 92l8 -1M104 97l8 -1M104 102l8 -1', 2.4, Ik) + F(E(62, 86, 2.4), Hf) + F(E(62, 96, 2.4), Hf);
  const eyes = glow(112, 76, 14, Hf) + L('M92 80C104 77 114 75 125 74', 1.8, Hf, .9) +
    glow(106, 77.5, 8, Hy) + F(E(106, 77.5, 4, 2.4), Hf) + F(E(106.5, 77.2, 2, 1.2), Hw) +
    glow(121, 74.5, 7, Hy) + F(E(121, 74.5, 3.2, 2), Hf) + F(E(121.4, 74.2, 1.6, 1), Hw);
  const smoke = G('translate(84 40)', blackFlame(-18, 6, 26, 9) + blackFlame(0, 0, 34, 11) + blackFlame(18, 6, 24, 8));
  const motes = [[30, 70, 2.6], [136, 92, 2.4], [40, 140, 2.6], [130, 150, 3], [118, 30, 2.2], [20, 110, 2.2]].map(([x, y, r], i) => spark(x, y, r, i % 2 ? Vi : Hf)).join('');
  return {
    back, torso, armF, armB, head, eyes,
    legs: [leg(76, 1), leg(90, 0)],
    headFx: [N('smoke', [84, 40], smoke, [], -1)],
    rootFx: [N('wingB', [64, 108], G('translate(64 108)', batWing(.7, '#4a0e1a', Hf, 0, 1)), [], -7), N('tail', [64, 148], G('translate(64 148)', tail('#4a0a16', Ir, Hf, 1.1)), [], -6),
      N('chains', [84, 140], chain(chainArc(62, 128, 108, 148, 10, 9), Ih, '#9a96b0') + chain(chainArc(64, 150, 40, 178, 6, 5), Ih, '#9a96b0') + G('translate(40 180)', S('M-6 0L6 0L4 10L-4 10Z', Ir, { w: 2.5, s: 1, lc: Ih, in: F(E(0, 5, 2), Hf) })), [], 1), N('motes', [84, 100], motes, [], 2)],
    box: [-10, -30, 190, 230],
    w: {
      m: t => {
        const len = 76 + t * 2.5, tip = -12 - len - 12;
        return (t >= 5 ? blackFlame(0, tip + 16, 30, 11) : '') + glow(0, n1(tip / 2), 24 + t * 3, t >= 3 ? Vi : Hf) + darkBlade(t, len) + guard(26) + glow(0, -9, 10, Vi) + S(E(0, -9, 5), Vi, { w: 2.5, s: 1.5, lc: Vl, in: F(E(0, -9, 1.6, 3), Ik) }) + hilt();
      }
    },
    idle: {
      smoke: [k(0, { sy: .9, a: .8 }), k(.4, { sy: 1.1, a: 1 }), k(.8, { sy: .95, a: .85 }), k(1.2, { sy: 1.12, a: 1 }), k(1.6, { sy: .9, a: .8 })],
      motes: [k(0, { y: 8, a: 0 }), k(.4, { a: 1 }), k(1.2, { a: .8 }), k(1.6, { y: -14, a: 0 })],
      tail: [k(0, { r: -6 }), k(.8, { r: 9 }), k(1.6, { r: -6 })], wingB: [k(0, { r: -4 }), k(.8, { r: 6 }), k(1.6, { r: -4 })],
      back: [k(0, { r: -2 }), k(.8, { r: 3 }), k(1.6, { r: -2 })],
      eyes: [k(0, { a: 1 }), k(.5, { a: .65 }), k(.9, { a: 1 }), k(1.6, { a: .8 })]
    }
  };
}

function sovereign() {
  const leg = (x, b) => {
    const d = v => b ? dk(v, .25) : v;
    return S(`M${x - 7} 144L${x + 7} 144L${x + 6} 168L${x - 6} 168Z`, d(Ik), { w: 3.5, s: 2, lc: d(Ir), in: L(`M${x - 3} 148L${x - 3} 164`, 2, d(Vi), .8) }) +
      S(E(x, 157, 7, 6), d(Ir), { w: 3, s: 1.5, lc: d(Ih), in: F(E(x, 157, 2.6), d(Vi)) }) + G(`translate(${x} 151) rotate(-80)`, S('M-3.5 0L0 -12L3.5 0Z', d(Ih), { w: 2.4, s: 1 })) +
      S(`M${x - 9} 166L${x + 8} 166L${x + 10} 176C${x + 18} 176 ${x + 24} 180 ${x + 26} 186L${x + 32} 192L${x - 10} 192C${x - 12} 186 ${x - 11} 174 ${x - 9} 166Z`, d(Ik), { s: 3, lc: d(Ir), in: L(`M${x - 8} 182h33`, 2, d(Hf)) });
  };
  const wing = (s, flip) => {
    const bones = [[-172, 104], [-146, 130], [-118, 126], [-92, 104]];
    const tips = bones.map(([a, l]) => pt(0, 0, l, a));
    const mem = `M0 0L${tips[0]}` + tips.slice(1).map((p, i) => { const [a0] = bones[i], [a1, l1] = bones[i + 1]; return `Q${pt(0, 0, l1 * .8, (a0 + a1) / 2)} ${p}`; }).join('') + 'Z';
    return G(`scale(${flip ? -s : s} ${s})`, aura(-50, -60, 90, '#ff8a4a', '#6a0a1a') + S(mem, '#9a1a2c', { s: 8, sc: '#3a0614', lc: '#ff6a3a' }) + F(mem, '#ff8a4a', .12) +
      bones.map(([a, l]) => L(`M0 0L${pt(0, 0, l, a)}`, 6, O) + L(`M0 0L${pt(0, 0, l, a)}`, 3, '#2a1a26')).join('') +
      tips.map(p => { const [x, y] = p.split(' ').map(Number); return hellFlame(x, y + 4, 26, 8); }).join('') +
      bones.slice(0, 3).map(([a, l]) => { const [x, y] = pt(0, 0, l * .5, a).split(' ').map(Number); return spark(x, y, 2.6, Hy); }).join(''));
  };
  const cape = 'M68 104C54 130 36 160 18 192L30 186L36 198L48 188L56 200L66 190L76 198L86 188L94 192L98 108Z';
  const back = S(cape, '#2a0a1e', { s: 6, sc: '#12020c', lc: Cr, in: L('M60 124C50 146 42 166 34 184M76 120C72 144 70 166 68 186', 2.2, Vd) + L('M24 190L36 196L48 188L56 198L66 190L76 196L86 188', 3, Hf, .85) + sigil(62, 156, 8) }) +
    spikes([[66, 106, -40], [60, 112, -70], [56, 120, -95]], Ik, 14);
  const tabard = S('M74 142L96 142L100 184L94 176L88 188L82 176L76 186L72 180Z', '#2a0a1e', { w: 3.5, s: 2, lc: Cr, in: L('M75 146L73 180M95 146L98 180', 2, Vi, .9) + sigil(86, 160, 5) });
  const torso = S('M64 110C70 102 100 102 106 110L109 150C100 158 70 158 60 150Z', Ik, { s: 6, lc: Ir, in: F(E(74, 116, 8, 4), Ih, .45) + L('M66 132C76 138 94 138 104 132', 2.4, Vd) + L('M70 112L76 134M100 112L94 134', 1.6, Vi, .8) }) +
    L('M64 112L60 150M106 112L109 150', 3, Hf) + glow(85, 124, 24, Vi) + sigil(85, 124, 13) +
    S('M60 142C74 148 96 148 110 142L110 150C96 156 74 156 60 150Z', Ir, { w: 3.5, s: 2, lc: Ih, in: S(E(85, 147, 5, 4), Vi, { w: 2, s: 1, lc: Vl }) }) +
    tabard + S('M62 104L68 92L75 106L82 92L88 106L95 92L101 106L108 94L107 112C94 119 76 119 63 112Z', Ir, { s: 2.5, w: 3.5, lc: Ih });
  const gaunt = (x, y, b) => S(E(x, y, 7.5, 7), b ? dk(Ik, .1) : Ik, { s: 2.5, lc: Ir, in: L(`M${x - 4} ${y - 3}h8`, 1.6, Vi, .9) }) + G(`translate(${x - 4} ${y - 5}) rotate(-40)`, S('M-2.5 0L0 -8L2.5 0Z', Ih, { w: 2, s: 1 }));
  const pauldron = S('M78 126C70 102 122 98 124 120C114 136 92 138 78 126Z', Ik, { s: 4, lc: Ir, in: L('M84 118C96 109 110 109 119 117', 3, Hf) + F(E(96, 113, 7, 2.6), Ih, .5) }) +
    spikes([[86, 112, -40], [96, 106, -18], [108, 104, 2], [119, 108, 24]], Ik, 20) + glow(102, 121, 8, Vi) + F(E(102, 121, 3.2), Vl) + hellFlame(108, 104, 16, 5);
  const armF = L('M100 122L104 140', 13, O) + L('M100 122L104 140', 8, Ik) + claw(104, 147, 0, Ik, Vi, 11, '#2a2234') + pauldron;
  const armB = L('M68 122L66 140', 13, O) + L('M68 122L66 140', 8, dk(Ik, .1)) + claw(66, 147, 1, Ik, Vi, 11, '#2a2234') + S('M50 119C50 100 80 98 82 117C74 125 58 126 50 119Z', Ik, { s: 4, lc: Ir }) + spikes([[58, 104, -40], [70, 100, -10]], Ik, 14);
  const head = horn(58, 52, 1.45, 0, '#16121e', Vi) + horn(114, 46, 1.3, 1, '#16121e', Vi) + S('M66 50C48 42 38 20 44 -6C52 16 62 28 80 38Z', '#1e1a26', { w: 3.5, s: 3, lc: Ir, in: L('M48 10l7 3M52 22l7 2', 2, Vi, .8) }) +
    S('M52 86C48 58 62 40 84 37C104 34 118 44 124 60L131 77L123 84L124 100C122 110 114 116 102 116L68 116C58 116 52 110 52 100Z', Ik, { s: 7, lc: Ir, in: F(E(70, 50, 12, 6), Ih, .5) + L('M52 96C60 104 70 108 84 108', 2.4, Vd) }) +
    S('M104 44C120 30 126 10 120 -8C114 12 104 24 94 34Z', '#1e1a26', { w: 3.5, s: 3, lc: Ir }) +
    S('M82 70C96 62 114 58 126 60L131 77L123 84C110 82 96 84 84 88C80 82 80 76 82 70Z', Ir, { w: 4, s: 2, lc: Ih }) +
    S('M87 76C100 72 114 69 127 69L129 78C114 78 100 81 89 86Z', '#0a0610', { w: 3, s: 0 }) +
    L('M58 68C72 62 92 58 108 58C116 58 122 59 126 60', 7, O) + L('M58 68C72 62 92 58 108 58C116 58 122 59 126 60', 4, Vi) +
    L('M131 77L123 84L120 102', 6, O) + L('M131 77L123 84L120 102', 3, Vi) +
    L('M104 92l8 -1M104 97l8 -1M104 102l8 -1', 2.4, Vd) + sigil(66, 94, 6);
  const eyes = glow(112, 76, 16, Vi) + L('M92 80C104 77 114 75 125 74', 1.8, Vl, .9) +
    glow(106, 77.5, 9, Vl) + F(E(106, 77.5, 4, 2.4), Vl) + F(E(106.5, 77.2, 2, 1.2), '#fff') +
    glow(121, 74.5, 8, Vl) + F(E(121, 74.5, 3.2, 2), Vl) + F(E(121.4, 74.2, 1.6, 1), '#fff');
  const crown = G('translate(84 34)', aura(0, 0, 44, Vl, Vi) +
    S('M-30 10L-26 -8L-16 2L-8 -18L0 -2L8 -18L16 2L26 -8L30 10Z', Ir, { w: 3, s: 2, lc: Ih, in: [-26, -8, 8, 26].map(x => F(E(x, x % 16 ? -4 : -12, 2.2), Vl)).join('') }) +
    blackFlame(-26, -6, 22, 7) + blackFlame(-8, -14, 30, 8) + blackFlame(8, -14, 30, 8) + blackFlame(26, -6, 22, 7) + blackFlame(0, 0, 40, 10));
  const halo = G('translate(84 52)', aura(0, 0, 82, '#d8a0ff', '#2a0a3a') +
    Array.from({ length: 10 }, (_, i) => { const a = i * 36 + 18, [x, y] = pt(0, 0, 54, a).split(' ').map(Number); return G(`translate(${x} ${y}) rotate(${a + 90})`, blackFlame(0, 0, i % 2 ? 16 : 22, 6)); }).join('') +
    L(E(0, 0, 50), 9, O) + L(E(0, 0, 50), 5, Vd) + L(E(0, 0, 50), 2, Vi));
  const wingB = wing(1.1, 0), wingF = G('translate(0 6) rotate(-12)', wing(.78, 0));
  const motes = [[24, 70, 3], [140, 92, 2.6], [34, 140, 3], [136, 150, 3.4], [120, 20, 2.4], [16, 110, 2.4], [150, 120, 2.2], [40, 30, 2.4]].map(([x, y, r], i) => spark(x, y, r, i % 3 ? Hf : Vi)).join('');
  return {
    back, torso, armF, armB, head, eyes,
    legs: [leg(76, 1), leg(90, 0)],
    headFx: [N('halo', [84, 52], halo, [], -2), N('crown', [84, 34], crown, [], 1)],
    rootFx: [N('tail', [64, 148], G('translate(64 148)', tail('#2a0a1e', Ik, Vi, 1.3)), [], -7), N('chains', [84, 140], chain(chainArc(62, 128, 108, 148, 10, 9), Ir, '#7a5a9a'), [], 1), N('wingB', [64, 108], G('translate(64 108)', wingB), [], -6), N('wingF', [70, 112], G('translate(70 112)', wingF), [], -5), N('motes', [84, 100], motes, [], 2)],
    box: [-30, -60, 210, 260],
    w: {
      m: t => {
        const len = 86 + t * 2.5, tip = -12 - len - 12;
        return blackFlame(-6, tip + 30, 46, 14) + hellFlame(6, tip + 40, 30, 9) + glow(0, n1(tip / 2), 36 + t * 3, Vi) + darkBlade(Math.max(3, t), len, { w: 12 }) + guard(30) +
          glow(0, -9, 13, Vi) + S(E(0, -9, 6), Vi, { w: 2.5, s: 1.5, lc: Vl, in: F(E(0, -9, 1.8, 3.4), Ik) }) + hilt() + spark(0, tip - 4, 4, Vl);
      }
    },
    idle: {
      halo: [k(0, { r: 0, sx: 1, sy: 1 }, 'l'), k(.8, { r: 12.8, sx: 1.05, sy: 1.05 }, 'l'), k(1.6, { r: 25.7, sx: 1, sy: 1 }, 'l')],
      crown: [k(0, { sy: .94 }), k(.4, { sy: 1.08 }), k(.8, { sy: .97 }), k(1.2, { sy: 1.1 }), k(1.6, { sy: .94 })],
      wingB: [k(0, { r: -4 }), k(.8, { r: 6, sy: 1.04 }), k(1.6, { r: -4 })],
      wingF: [k(0, { r: 4 }), k(.8, { r: -6 }), k(1.6, { r: 4 })],
      motes: [k(0, { y: 10, a: 0 }), k(.4, { a: 1 }), k(1.2, { a: .9 }), k(1.6, { y: -18, a: 0 })],
      tail: [k(0, { r: -5 }), k(.8, { r: 8 }), k(1.6, { r: -5 })],
      back: [k(0, { r: -2 }), k(.8, { r: 3 }), k(1.6, { r: -2 })],
      eyes: [k(0, { a: 1 }), k(.8, { a: .7 }), k(1.6, { a: 1 })]
    }
  };
}

AscLook.DEF.hellknight = hellknight;
AscLook.DEF.dreadknight = dreadknight;
RadLook.DEF.sovereign = sovereign;

const crescent = (r, c1, c2, w = 26) => S(`M${-r * .2} ${-r}C${r * .9} ${-r * .8} ${r * 1.1} ${r * .8} ${-r * .2} ${r}C${r * .5} ${r * .55} ${r * .55} ${-r * .55} ${-r * .2} ${-r}Z`, c1, { w: 4, s: w * .2, lc: c2 });
const portal = s => G(`scale(${s})`, aura(0, 0, 120, '#ff8a4a', '#6a0a1a') +
  S(E(0, 0, 80, 100), '#2a0a1e', { s: 8, sc: '#0a0208', lc: Cr }) + F(E(0, 6, 60, 78), '#0a0208') + F(E(0, 10, 40, 56), Vd, .8) + F(E(0, 16, 22, 34), Vi, .6) +
  Array.from({ length: 14 }, (_, i) => { const a = i * 360 / 14, [x, y] = pt(0, 0, 90, a).split(' ').map(Number); return G(`translate(${n1(x * .9)} ${n1(y * 1.1)}) rotate(${a + 90})`, hellFlame(0, 0, 30, 10)); }).join('') +
  spikes([[-80, 40, -120], [80, 40, 120], [-60, -80, -40], [60, -80, 40], [0, -104, 0]], Ir, 26));
const throne = s => G(`scale(${s})`, aura(0, -80, 130, '#d8a0ff', '#2a0a3a') +
  S('M-60 0L-66 -150L-46 -120L-40 -190L-20 -140L0 -220L20 -140L40 -190L46 -120L66 -150L60 0Z', '#1e1a26', { s: 7, lc: Ir, in: sigil(0, -110, 18) + L('M-40 -40L40 -40', 4, Cr) }) +
  S('M-78 0L-78 -60L-56 -60L-56 0Z', Ik, { w: 3.5, s: 3, lc: Ir }) + S('M56 0L56 -60L78 -60L78 0Z', Ik, { w: 3.5, s: 3, lc: Ir }) +
  [-46, 0, 46].map(x => blackFlame(x, x ? -186 : -216, 40, 12)).join('') + hellFlame(-67, -60, 30, 9) + hellFlame(67, -60, 30, 9));

const FX = {
  hkSlash: crescent(64, Hf, Hy, 28) + L('M-6 -54C40 -34 42 34 -6 54', 3, Hw, .9) + aura(28, 0, 60, Hy, Cr) + G('translate(30 -10)', embers(6, 40)),
  hkSlashV: crescent(64, Vi, Vl, 28) + L('M-6 -54C40 -34 42 34 -6 54', 3, '#ffffff', .8) + aura(28, 0, 60, Vl, Vd) + G('translate(30 -10)', embers(6, 40, Vi)),
  hkArc: aura(40, 0, 110, Vl, Vd) + crescent(110, '#2a0a3a', Vi, 40) + L('M-10 -96C70 -60 72 60 -10 96', 6, Vi, .9) + L('M-14 -90C60 -56 62 56 -14 90', 2, Vl, .9),
  hkBlade: G('rotate(90)', darkBlade(6, 150, { w: 16 })) + aura(-40, 0, 90, Vl, Vi),
  hkErupt: aura(0, 0, 110, Vl, '#2a0a3a') + S(fluff(0, 0, 54, 48, 11, .3), '#2a0a3a', { s: 6, sc: '#0a0210', lc: Vi }) +
    [0, 72, 144, 216, 288].map(a => { const [x, y] = pt(0, 0, 36, a - 90).split(' ').map(Number); return G(`translate(${x} ${y}) rotate(${a})`, blackFlame(0, 0, 46, 13)); }).join('') +
    S(E(0, 0, 20), Vi, { w: 2.5, s: 2, lc: Vl }) + F(E(0, 0, 8), '#ffffff') + rays(0, 0, 60, 100, 10, Vi, 3) + embers(8, 90, Vl),
  hkEmber: aura(0, 0, 26, Vl, Vi) + S(E(0, 0, 9), Vi, { w: 2.5, s: 1.5, lc: Vl }) + F('M-34 -3L-8 -1.5L-8 1.5L-34 3Z', Vi, .7) + F(E(2, -2, 3), '#ffffff'),
  hkSpark: aura(0, 0, 34, Hw, Hf) + rays(0, 0, 8, 30, 8, Hy, 3.5) + F(E(0, 0, 8), Hw),
  hkVSpark: aura(0, 0, 34, Vl, Vi) + rays(0, 0, 8, 30, 8, Vi, 3.5) + F(E(0, 0, 8), '#ffffff'),
  hkGate: portal(1),
  hkFlame: hellFlame(0, 0, 110, 30) + blackFlame(0, -4, 60, 16),
  hkPillar: (() => { const id = 'hkp' + Math.random().toString(36).slice(2, 7); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0a3a" stop-opacity="0"/><stop offset=".5" stop-color="${Vd}" stop-opacity=".9"/><stop offset="1" stop-color="${Vi}" stop-opacity="1"/></linearGradient></defs><path d="M-22 -360L22 -360L36 0L-36 0Z" fill="url(#${id})"/>` + F('M-6 -360L6 -360L10 0L-10 0Z', Vl, .8) + F(E(0, 0, 56, 12), Vi, .8) + blackFlame(0, 0, 90, 30); })(),
  hkSoul: aura(0, 0, 50, '#ffffff', Vl) + S('M-18 30C-24 0 -18 -30 0 -36C18 -30 24 0 18 30C10 22 6 34 0 26C-6 34 -10 22 -18 30Z', '#f0e0ff', { w: 3, s: 3, lc: '#ffffff', sc: Vi }) + F(E(-7, -12, 3.5, 5), '#2a0a3a') + F(E(7, -12, 3.5, 5), '#2a0a3a') + F(E(0, 2, 4, 6), '#2a0a3a'),
  hkRend: [-18, 0, 18].map(x => L(`M${x - 18} -50C${x} -20 ${x + 6} 10 ${x - 4} 50`, 14, O) + L(`M${x - 18} -50C${x} -20 ${x + 6} 10 ${x - 4} 50`, 8, Vi) + L(`M${x - 16} -44C${x} -18 ${x + 4} 6 ${x - 4} 40`, 2.5, Vl)).join('') + aura(0, 0, 70, Vl, Vd),
  hkAura: aura(0, -60, 110, '#d8a0ff', '#1a0420') + [-56, -32, -8, 16, 40, 60].map((x, i) => blackFlame(x, 0, 80 + (i % 3) * 30, 22)).join(''),
  hkPulse: L(E(0, 0, 100, 30), 14, O, .7) + L(E(0, 0, 100, 30), 9, Vi) + L(E(0, 0, 100, 30), 3, Vl) + embers(8, 90, Vi),
  hkThrone: throne(1),
  hkCrown: G('scale(1.4)', S('M-30 10L-26 -8L-16 2L-8 -18L0 -2L8 -18L16 2L26 -8L30 10Z', Ir, { w: 3, s: 2, lc: Ih }) + blackFlame(-20, -4, 26, 8) + blackFlame(0, -2, 40, 11) + blackFlame(20, -4, 26, 8)),
  hkNova: aura(0, 0, 180, Vl, '#2a0a3a') + L(E(0, 0, 150), 16, O, .7) + L(E(0, 0, 150), 10, Vi) + L(E(0, 0, 150), 3, Vl) + rays(0, 0, 80, 170, 14, Vi, 5) + embers(12, 140, Vl)
};

const ICON = {
  hellslash: () => aura(32, 32, 30, Hw, Hf) + G('translate(32 32) rotate(-35) scale(.4)', darkBlade(2, 70)) + G('translate(36 34) scale(.42)', crescent(60, Hf, Hy, 26)) + hellFlame(22, 58, 24, 8) + sparkle(50, 14, 5, Hw),
  doomcleave: () => aura(32, 32, 30, Vl, Vd) + G('translate(24 32) scale(.3)', crescent(100, '#2a0a3a', Vi, 40)) + L('M22 6C50 16 50 48 22 58', 3, Vl, .9) + [[44, 18], [50, 34], [44, 50]].map(([x, y]) => sigil(x, y, 5)).join(''),
  hellgate: () => F(E(32, 32, 30), '#1a0410', .9) + G('translate(32 34) scale(.27)', portal(1)) + sparkle(52, 12, 4, Hw),
  dreadblade: () => aura(32, 32, 30, Vl, Vd) + G('translate(34 54) rotate(25) scale(.42)', darkBlade(4, 84) + guard(24) + hilt()) + spark(16, 20, 3, Vi),
  soulrend: () => aura(32, 32, 30, Vl, Vd) + G('translate(30 30) scale(.34)', FX.hkSoul) + G('translate(34 34) scale(.42)', [-18, 0, 18].map(x => L(`M${x - 18} -50C${x} -20 ${x + 6} 10 ${x - 4} 50`, 14, O) + L(`M${x - 18} -50C${x} -20 ${x + 6} 10 ${x - 4} 50`, 8, Vi)).join('')),
  dreadaura: () => F(E(32, 32, 30), '#1a0420', .9) + G('translate(32 60) scale(.36)', [-50, -20, 10, 40].map((x, i) => blackFlame(x, 0, 90 + (i % 2) * 30, 24)).join('')) + G('translate(32 30) scale(.38)', S('M-26 20C-30 -10 -16 -30 0 -32C16 -30 30 -10 26 20Z', Ir, { s: 5, lc: Ih }) + S('M-20 0L22 -6L22 4L-20 8Z', Ik, { w: 3, s: 0 }) + F(E(-6, 2, 4, 2.4), Hf) + F(E(12, 0, 3.4, 2), Hf) + S('M-22 -20C-36 -26 -40 -40 -34 -54C-30 -40 -24 -34 -14 -30Z', '#2a2632', { w: 3, s: 2 })),
  abyssblade: () => aura(32, 32, 31, Vl, '#2a0a3a') + G('translate(32 52) rotate(35) scale(.4)', blackFlame(0, -120, 50, 16) + darkBlade(6, 100, { w: 13 }) + guard(28) + hilt()) + G('translate(30 30) scale(.3)', crescent(90, Vi, Vl, 30)),
  abyssjudge: () => F(E(32, 32, 30), '#12020c', .9) + [[16, .14], [32, .2], [48, .14]].map(([x, s]) => G(`translate(${x} 60) scale(${s})`, blackFlame(0, 0, 300, 70))).join('') + F(E(32, 16, 22, 5), Vi, .7) + spark(32, 14, 4, Vl),
  abyssthrone: () => aura(32, 34, 31, '#d8a0ff', '#2a0a3a') + G('translate(32 60) scale(.24)', throne(1)) + G('translate(32 14) scale(.3)', FX.hkCrown)
};

const RANGED = {};
const CASTANIM = { hellgate: 'leap', dreadaura: 'cast', abyssthrone: 'cast' };

const emb = (A, m, k = 'hkSpark', s = .3, a) => { const [x, y, z] = spot(A, m); if (a && A.art(a)) return A.addFx(.28, u => A.flip(a, x, y, u, z)); if (k === 'hkVSpark' && A.art('doomcleave_2')) return A.addFx(.28, u => A.flip('doomcleave_2', x, y, u, z * s / .26)); A.addFx(.28, u => A.spr('r_' + k, x, y, u * 2, (s + u * .3) * z, 1 - u)); };
const HIT = {
  hellslash: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('hellslash_0')) A.addFx(.3, u => A.flip('hellslash_0', x - 18, y, u, s)); else A.addFx(.3, u => A.spr('r_hkSlash', x - 18, y, -.3, (.38 + u * .22) * s, 1 - u)); },
  dreadblade: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('dreadblade_1')) A.addFx(.3, u => A.flip('dreadblade_1', x - 18, y, u, s)); else A.addFx(.3, u => A.spr('r_hkSlashV', x - 18, y, -.2, (.42 + u * .22) * s, 1 - u)); emb(A, d.m, 'hkVSpark', .22); },
  abyssblade: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('abyssblade_1')) { A.addFx(.32, u => A.flip('abyssblade_1', x - 18, y, u, s)); A.addFx(.3, u => A.flip('abyssblade_0', x - 10, y + 4, u, s, .8)); return; } A.addFx(.32, u => A.spr('r_hkSlashV', x - 18, y, -.4, (.5 + u * .25) * s, 1 - u)); A.addFx(.3, u => A.spr('r_hkSlash', x - 10, y + 4, .6, (.36 + u * .2) * s, (1 - u) * .8)); },
  doomcleave: (A, d) => emb(A, d.m, 'hkVSpark', .26),
  soulrend: (A, d) => emb(A, d.m, 'hkVSpark', .3),
  abyssjudge: (A, d) => emb(A, d.m, 'hkVSpark', .3),
  hellgate: (A, d) => emb(A, d.m, 'hkSpark', .32),
  erupt: (A, d) => emb(A, d.m, 'hkVSpark', .22),
  dreadaura: (A, d) => emb(A, d.m, 'hkVSpark', .18),
  abyssthrone: (A, d) => emb(A, d.m, 'hkSpark', .22, 'abyssthrone_3')
};

const CORE = {
  doomcleave: (A, d) => { if (A.art('doomcleave_1')) { A.addFx(.42, u => A.flip('doomcleave_1', A.HX + 40 + u * 320, A.GY - 48, u, 1, fade(u, .1, .7))); A.addFx(.3, u => A.flip('doomcleave_0', A.HX + 30, A.GY - 60, u)); return; } A.addFx(.42, u => A.spr('r_hkArc', A.HX + 40 + u * 320, A.GY - 48, 0, .55, fade(u, .1, .7))); A.addFx(.3, u => A.spr('r_hkVSpark', A.HX + 30, A.GY - 60, u, .3 + u * .3, 1 - u)); },
  soulrend: (A, d) => { if (A.art('soulrend_0')) A.addFx(.33, u => A.flip('soulrend_0', A.HX, A.GY - 20, u)); else A.addFx(.35, u => A.spr('r_hkAura', A.HX, A.GY, 0, .28 + u * .1, .6 * (1 - u))); },
  abyssjudge: (A, d) => { A.flash('#2a0a3a', .45); if (A.art('abyssjudge_0')) A.addFx(.5, u => A.flip('abyssjudge_0', A.HX, A.GY - 160 - u * 10, u, 1, fade(u, .2, .7))); else A.addFx(.5, u => A.spr('r_hkCrown', A.HX, A.GY - 160 - u * 10, 0, .5, fade(u, .2, .7))); }
};

const CAST = {
  hellgate: (A, d) => { A.flash('#3a0a14', .45); shake(A, .3); },
  dreadaura: (A, d) => { A.flash('#1a0420', .35); if (A.art('dreadaura_1')) A.addFx(.58, u => A.flip('dreadaura_1', A.HX, A.GY - 7, u)); else A.addFx(.6, u => A.spr('r_hkPulse', A.HX, A.GY - 4, 0, .2 + u * .7, 1 - u, .2 + u * .7)); },
  abyssthrone: (A, d) => { A.flash('#2a0a3a', .55); shake(A, .4); if (A.art('abyssthrone_2')) A.addFx(.68, u => A.flip('abyssthrone_2', A.HX, A.GY - 70, u)); else A.addFx(.7, u => A.spr('r_hkNova', A.HX, A.GY - 70, u, .2 + u * .9, 1 - u)); }
};

const ADV = {
  erupt: (A, d) => {
    if (!d.m) return;
    const [x, y, s] = spot(A, d.m), z = s * (.75 + Math.min(8, d.n || 4) * .05);
    shake(A, .3); A.hitStop(.04);
    A.addFx(.55, u => A.spr('r_hkErupt', x, y, u * .6, (.25 + u * .35) * z, 1 - u * u));
    A.addFx(.5, u => A.spr('r_hkFlame', x, A.GY, 0, .45 * z, fade(u, .1, .5), (.3 + u * .3) * z));
    A.later(.05, () => A.impact(x, y, Vi, 1.2 * s));
    for (const t of (d.targets || []).slice(0, 6)) { const [tx, ty] = A.mpos(t); A.proj('r_hkEmber', x, y - 10, tx, ty, .16, 40, .45, 0, () => A.impact(tx, ty, Vi, .6)); }
  },
  soulrend: (A, d) => {
    if (!d.m) return;
    const [x, y, s] = spot(A, d.m);
    const art = A.art('soulrend_1');
    A.later(.3, () => { if (art) A.addFx(.35, u => A.flip('soulrend_1', x, y, u, s)); else A.addFx(.35, u => A.spr('r_hkRend', x, y, 0, (.4 + u * .2) * s, 1 - u)); shake(A, .35); A.hitStop(.05); });
    if (art) A.later(.4, () => A.addFx(.7, u => A.flip('soulrend_3', x + (A.HX - x) * u * .6, y - 20 - u * 60, u, s, fade(u, .1, .6))));
    else A.later(.4, () => A.addFx(.7, u => A.spr('r_hkSoul', x + (A.HX - x) * u * .6, y - 20 - u * 60, Math.sin(u * 8) * .2, .4 * s, fade(u, .1, .6))));
  },
  abyssjudge: (A, d) => {
    shake(A, .7); A.hitStop(.06); A.flash('#3a0a4a', .35);
    for (const m of d.targets || []) {
      const [x, , s] = spot(A, m);
      if (A.art('abyssjudge_2')) A.addFx(.7, u => A.flip('abyssjudge_2', x, A.GY - 73 * s, u, s));
      else A.addFx(.7, u => A.spr('r_hkPillar', x, A.GY, 0, .42 * s, fade(u, .1, .6), (.3 + u * .3) * s));
      A.later(.1, () => A.impact(x, A.GY - 40 * s, Vi, 1.2 * s));
    }
  },
  hellgate: (A, d) => {
    const xs = (d.targets || []).map(m => A.mpos(m)[0]), cx = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : A.HX + 200;
    const art = A.art('hellgate_0');
    if (art) A.addFx(1.3, u => A.flip('hellgate_0', cx, A.GY - 110, u));
    else A.addFx(1.3, u => A.spr('r_hkGate', cx, A.GY - 110, Math.sin(u * 6) * .03, .7 * Math.min(1, u * 5), fade(u, .1, .8), .7 * Math.min(1, u * 5) * .9));
    A.later(.5, () => { shake(A, .8); A.hitStop(.07); A.flash('#ff5a2e', .3); for (const m of d.targets || []) { const [x, , s] = spot(A, m); if (art) A.addFx(.7, u => A.flip('hellgate_3', x, A.GY - 32 * s, u, s)); else A.addFx(.7, u => A.spr('r_hkFlame', x, A.GY, 0, .6 * s, fade(u, .1, .6), (.4 + u * .4) * s)); A.impact(x, A.GY - 40 * s, Hf, 1.3 * s); } });
  },
  dreadaura: (A, d) => {
    const dur = d.d || 10;
    if (A.art('dreadaura_0')) return A.addFx(dur, (u, t) => A.flip('dreadaura_0', A.HX, A.GY - 19, u, 1, .9 * fade(u, .05, .92), t / .5), 0, 1);
    A.addFx(dur, (u, t) => { const f = 1 + Math.sin(t * 5) * .05; A.spr('r_hkAura', A.HX, A.GY + 2, 0, .34 * f, .55 * fade(u, .05, .92), .34); }, 0, 1);
  },
  dreadPulse: (A, d) => {
    A.addFx(.5, u => A.spr('r_hkPulse', A.HX + 60, A.GY - 4, 0, .3 + u * 1.6, (1 - u) * .8, .3 + u * 1.6));
    for (const m of (d.targets || []).slice(0, 6)) A.later(.15, () => emb(A, m, 'hkVSpark', .26));
  },
  abyssthrone: (A, d) => {
    const dur = d.d || 12;
    if (A.art('abyssthrone_1')) {
      A.addFx(dur, (u, t) => A.flip('abyssthrone_1', A.HX - 30, A.GY - 42, u, 1, .9 * fade(u, .04, .94), t / .8), 0, 1);
      A.addFx(dur, (u, t) => A.flip('abyssthrone_0', A.HX + 2, A.GY - 168 + Math.sin(t * 2.4) * 3, u, 1, fade(u, .04, .94), t / .8), 0, 1);
      return;
    }
    A.addFx(dur, (u, t) => A.spr('r_hkThrone', A.HX - 30, A.GY + 4, 0, .42 + Math.sin(t * 2) * .01, .8 * fade(u, .04, .94)), 0, 1);
    A.addFx(dur, (u, t) => A.spr('r_hkCrown', A.HX + 2, A.GY - 168 + Math.sin(t * 2.4) * 3, 0, .3, fade(u, .04, .94)), 0, 1);
  },
  throneFire: (A, d) => {
    for (const m of (d.targets || []).slice(0, 6)) { const [x, , s] = spot(A, m); if (A.art('abyssjudge_2')) A.addFx(.5, u => A.flip('abyssjudge_2', x, A.GY - 60 * s, u, .82 * s)); else A.addFx(.5, u => A.spr('r_hkPillar', x, A.GY, 0, .34 * s, fade(u, .15, .5), .3 * s)); A.later(.1, () => A.impact(x, A.GY - 30, Hf, .8 * s)); }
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
