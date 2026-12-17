(() => {
const { S, E, F, L, P, G, N, star, gem, aura, flame, sparkle, fluff, k, n1 } = Art.h;
const { O, dk, lt } = Art;
const glow = (x, y, r, c) => aura(x, y, r, c, dk(c, .35));
const tierGlow = t => t >= 6 ? ['#9a6aff', '#5effa8'] : t >= 5 ? ['#ff7a9a', '#ff3d6e'] : t >= 4 ? ['#ffe27a', '#ffb02e'] : null;
const BN = '#efe6cf', BN2 = '#cbbf9e', RB = '#3e2c52', RB2 = '#2a1e38', RBL = '#6a4a8a', GR = '#5aff9a', GR2 = '#9fe0a0', GRW = '#e0ffe8', GRD = '#2e8a5a', BK = '#5a4636', BKD = '#3a2c22', SK = '#c4cdb4', AU = '#e8c860', AUD = '#b08a3a', BLD = '#e8283a';
const soul = (x, y, h, w) => flame(x, y, h, w, GR, GRW);
const mote = (x, y, r) => glow(x, y, r * 2.4, GR) + sparkle(x, y, r, GRW);
const skull = (x, y, s = 1, c = BN, eye) => G(`translate(${x} ${y}) scale(${s})`, S('M-10 -2C-10 -15 10 -15 10 -2C10 4 7 7 6 7L6 11L-6 11L-6 7C-7 7 -10 4 -10 -2Z', c, { w: 3, s: 2, in: F(E(-4, -1, 2.8, 3.2), O) + F(E(4, -1, 2.8, 3.2), O) + F('M0 3L-1.5 6L1.5 6Z', O) + L('M-3 11v-3M0 11v-3M3 11v-3', 1.2, O) + (eye ? F(E(-4, -1, 1.4, 1.6), eye) + F(E(4, -1, 1.4, 1.6), eye) : '') }));
const antler = (x, y, f, s = 1, c = BN2) => { const d = `M${x} ${y}C${n1(x + f * 4 * s)} ${n1(y - 12 * s)} ${n1(x + f * 2 * s)} ${n1(y - 24 * s)} ${n1(x + f * 10 * s)} ${n1(y - 34 * s)}M${n1(x + f * 3 * s)} ${n1(y - 14 * s)}L${n1(x + f * 14 * s)} ${n1(y - 18 * s)}M${n1(x + f * 5 * s)} ${n1(y - 26 * s)}L${n1(x - f * 2 * s)} ${n1(y - 36 * s)}M${n1(x + f * 8 * s)} ${n1(y - 30 * s)}L${n1(x + f * 18 * s)} ${n1(y - 34 * s)}`; return L(d, n1(8 * s + 2), O) + L(d, n1(4.5 * s), c) + L(d, n1(1.4 * s), '#fff', .6); };
const tips = (x, y, f, s = 1) => [[10, 34], [14, 18], [-2, 36], [18, 34]].map(([dx, dy]) => soul(n1(x + f * dx * s), n1(y - dy * s - 2), n1(8 * s), n1(3.2 * s))).join('');
const hand = (x, y, b) => S(E(x, y, 6.5, 6), b ? dk(SK, .25) : SK, { s: 2.5, in: L(`M${x - 3} ${y - 3}v7M${x} ${y - 4}v8M${x + 3} ${y - 3}v6`, 1.2, dk(SK, .45)) });
const boneHand = (x, y, b) => S(E(x, y, 6, 5.5), b ? dk(BN, .25) : BN, { s: 2, in: L(`M${x - 3} ${y - 3}v7M${x} ${y - 4}v8M${x + 3} ${y - 3}v6`, 1.4, dk(BN, .5)) }) + L(`M${x - 4} ${y + 5}l-1 4M${x} ${y + 6}v4M${x + 4} ${y + 5}l1 4`, 2.4, O);
const boot = (x, b, c = BKD, cap = BN) => { const d = v => b ? dk(v, .25) : v; return S(`M${x - 9} 160L${x + 8} 160L${x + 9} 176C${x + 17} 175 ${x + 24} 178 ${x + 24} 186C${x + 24} 190 ${x + 20} 192 ${x + 14} 192L${x - 6} 192C${x - 9} 192 ${x - 9} 189 ${x - 8} 185Z`, d(c), { s: 3, in: L(`M${x - 6} 168h14`, 2, d(BN2)) }) + S(`M${x + 16} 183l9 -1l-4 7Z`, d(cap), { w: 2, s: 1 }); };
const deerSkull = (x, y, s = 1, c = BN) => G(`translate(${x} ${y}) scale(${s})`, S('M-10 4C-12 -8 0 -14 10 -10L22 2C25 6 22 10 17 9L10 8C6 11 -6 12 -10 4Z', c, { w: 3, s: 2.5, in: F(E(0, -1, 3.4, 3.6), O) + F(E(0, -1, 1.7, 1.9), GR) + F('M18 3L21 5L18 6Z', O) + L('M9 9v-3M13 9v-3', 1.2, O) }) + antler(-4, -8, -1, .7, c) + antler(4, -10, 1, .7, c));
function staff(t, big) {
  const tg = tierGlow(t);
  let s = (tg ? aura(0, -82, 44, tg[0], tg[1]) : '') + glow(0, -84, 18 + t, GR);
  if (t >= 5) s += flame(-14, -100, 24, 8, t >= 6 ? '#7b3fe4' : '#ff3d6e', t >= 6 ? '#c9a8ff' : '#ffb2c8');
  s += S('M-4 42C-7 22 -1 4 -5 -16C-7 -34 -2 -48 -5 -62L5 -62C3 -48 7 -34 4 -16C2 4 7 22 4 42Z', BK, { w: 3.5, s: 3, in: L('M-1 34C-3 16 1 -2 -2 -20M1 -30C2 -40 1 -50 2 -58', 1.4, BKD) });
  s += L('M-5 -40L5 -34M-5 -30L5 -24', 3.5, O) + L('M-5 -40L5 -34M-5 -30L5 -24', 1.6, BN2) + L('M4 -36C12 -30 12 -20 8 -14', 2, O) + skull(9, -10, .5);
  s += deerSkull(2, -72, big ? 1.35 : 1.1) + soul(2, big ? -98 : -92, big ? 30 : 22, big ? 10 : 8);
  if (t >= 4) s += sparkle(26, -100, 5, '#fff') + sparkle(-20, -60, 3.5, GRW);
  return s + S(E(0, 43, 5, 4.5), BN2, { w: 3, s: 2 });
}
const tiersOf = f => ({ t: f, m: f, b: f, s: f });

function necromancer() {
  const cape = 'M64 102C52 124 38 152 28 182L36 176L42 188L52 178L60 190L68 178L78 188L86 176L94 184L100 108Z';
  const back = S(cape, RB2, { s: 6, in: L('M58 124C52 142 46 160 40 176M74 120C70 140 68 160 66 180', 2.2, dk(RB2, .4)) + F(E(52, 150, 4, 6), O, .5) + F(E(80, 166, 3, 5), O, .5) }) +
    [[44, 152], [70, 168], [88, 146]].map(([x, y]) => L(`M${x} ${y - 12}v8`, 1.6, O) + skull(x, y, .45)).join('');
  const robe = 'M64 106C70 100 100 100 106 106L109 150C100 158 70 158 60 150Z';
  const torso = S(robe, RB, { s: 6, in: F(E(74, 114, 8, 4), '#fff', .12) + L('M70 110C68 124 70 138 66 150M100 110C102 124 100 138 104 150', 2, dk(RB, .35)) }) +
    [124, 131, 138].map(y => S(E(85, y, 4.4, 3), BN, { w: 2.4, s: 1 })).join('') + glow(85, 115, 14, GR) + S('M85 108L90 115L85 122L80 115Z', GR, { w: 2.2, s: 1.5, lc: GRW }) +
    S('M60 142C74 148 96 148 108 142L108 149C96 155 74 155 60 149Z', BKD, { w: 3, s: 1.5 }) + skull(85, 147, .55, BN, GR) +
    [62, 70, 78, 92, 100].map((x, i) => S(`M${x - 4} 150L${x + 4} 150L${x + 3} ${164 + (i % 2) * 6}L${x} ${159 + (i % 2) * 6}L${x - 3} ${166 + (i % 2) * 4}Z`, i % 2 ? RB : RB2, { w: 2.4, s: 1 })).join('') +
    S('M66 104C76 112 94 112 104 104L105 111C94 118 76 118 65 111Z', BN2, { s: 2.5, w: 3.5, in: L('M72 108v5M78 110v5M85 111v5M92 110v5M98 108v5', 1.4, dk(BN2, .45)) });
  const armF = S('M90 114C98 108 108 112 108 120L112 142C106 148 96 146 94 140Z', RB, { s: 3, in: L('M95 140C102 144 108 144 112 141', 2.6, BN2) }) + hand(104, 147) +
    S('M86 116C86 102 112 100 116 114C108 124 92 124 86 116Z', RB2, { s: 4 }) + skull(102, 108, .7);
  const armB = S('M60 116C62 109 72 109 76 115L74 140C70 146 62 146 60 140Z', dk(RB, .25), { s: 3 }) + hand(66, 147, 1) + S('M54 118C54 106 76 104 80 116C74 124 60 125 54 118Z', dk(RB2, .2), { s: 4 });
  const face = S(E(82, 80, 35, 32), SK, { s: 6 }) + F(E(96, 86, 9, 10), '#3a2a3a', .35) + F(E(111, 85, 7, 9), '#3a2a3a', .35) + F('M100 94C104 100 112 100 116 94L114 100C108 104 102 102 100 98Z', dk(SK, .25), .6) +
    L('M101 106q6 2 11 -1', 2.2) + L('M90 94l2 6M120 92l-1 6', 1.4, dk(SK, .4));
  const hood = S('M46 98C34 58 56 30 86 30C114 30 130 50 124 78C118 66 106 60 92 60C78 60 70 68 66 80L62 100C56 104 50 104 46 98Z', RB, { s: 7, in: F(E(72, 42, 14, 6), '#fff', .12) + L('M54 86l-4 4M56 72l-5 2M62 56l-4 -2', 1.8, dk(RB, .4)) }) +
    S('M46 98L38 112L50 106L52 116L62 100Z', RB2, { w: 3, s: 2 });
  const eyes = glow(96, 85, 10, GR) + glow(111, 84, 8, GR) + S(E(96, 85, 3.6, 4.4), GR, { w: 2, s: 1.5, lc: GRW }) + S(E(111, 84, 3, 3.8), GR, { w: 2, s: 1.5, lc: GRW }) + F(E(97, 83.6, 1.2), '#fff') + F(E(112, 82.6, 1), '#fff') +
    L('M88 75q7 -3 12 2M106 75q5 -3 9 1', 3, O);
  const crown = antler(62, 46, -1, 1.05, BN2) + antler(108, 42, 1, 1.05, BN2) + tips(62, 46, -1, 1.05) + tips(108, 42, 1, 1.05);
  const motes = [[30, 80], [140, 100], [24, 150], [146, 160], [86, 14]].map(([x, y], i) => mote(x, y, i % 2 ? 2.6 : 3.4)).join('');
  return {
    back, torso, armF, armB, head: face + hood, eyes,
    legs: [S('M69 142h14v22h-14Z', dk(RB2, .25), { s: 2 }) + boot(76, 1), S('M83 142h14v22h-14Z', RB2, { s: 2 }) + boot(90, 0)],
    headFx: [N('crown', [84, 44], crown, [], -1)],
    rootFx: [N('motes', [84, 100], motes, [], 2)],
    box: [0, -20, 180, 220],
    w: tiersOf(t => staff(t, 0)),
    idle: {
      crown: [k(0, { r: -1 }), k(.8, { r: 1.5, y: 1 }), k(1.6, { r: -1 })],
      back: [k(0, { r: -1.5 }), k(.8, { r: 1.5 }), k(1.6, { r: -1.5 })],
      motes: [k(0, { y: 6, a: .4 }), k(.8, { y: -6, a: 1 }), k(1.6, { y: 6, a: .4 })],
      eyes: [k(0, { a: 1 }), k(.8, { a: .75 }), k(1.6, { a: 1 })]
    }
  };
}

function phylactery() {
  return L('M0 -30C-4 -22 4 -16 0 -8', 2, O) + glow(0, 6, 22, GR) +
    S('M0 -10L10 4L0 22L-10 4Z', GR, { w: 3, s: 2, lc: GRW, in: F('M0 -6L5 4L0 14Z', '#fff', .6) }) +
    L('M-10 4C-12 -8 12 -8 10 4M-10 4C-12 16 12 16 10 4M0 -12L0 24', 6, O) + L('M-10 4C-12 -8 12 -8 10 4M-10 4C-12 16 12 16 10 4M0 -12L0 24', 3, BN) +
    skull(0, -14, .45) + sparkle(12, -8, 3.5, GRW);
}
function lich() {
  const cape = 'M60 100C46 120 32 152 22 186L32 178L38 192L50 180L58 194L68 180L78 192L88 178L98 190L106 180L104 100Z';
  const back = S(cape, RB2, { s: 6, in: L('M50 128C44 148 38 166 32 182M70 120C66 142 64 164 62 186M90 122C92 144 92 164 94 184', 2.2, dk(RB2, .45)) + F(E(46, 156, 5, 7), O, .55) + F(E(84, 168, 4, 6), O, .55) }) +
    L('M60 102C46 122 34 152 24 184', 3, AUD, .8);
  const robe = 'M64 104C70 98 100 98 106 104L114 168C100 176 70 176 56 168Z';
  const rib = 'M72 112C66 118 66 126 72 130M98 112C104 118 104 126 98 130M70 120C64 126 66 134 72 138M100 120C106 126 104 134 98 138';
  const torso = S(robe, RB, { s: 6, in: L('M64 110L56 168M106 110L114 168', 2.6, AUD) + L('M74 140C72 150 72 160 70 172M96 140C98 150 98 160 100 172', 2, dk(RB, .4)) }) +
    F(E(85, 124, 18, 16), '#120c18') + glow(85, 124, 16, GR) + L(rib, 7, O) + L(rib, 3.6, BN) + L('M85 108L85 142', 6, O) + L('M85 108L85 142', 3, BN) +
    S('M58 144C74 150 96 150 112 144L113 152C96 158 74 158 57 152Z', RB2, { w: 3, s: 1.5, in: L('M60 148C76 153 94 153 110 148', 1.4, AUD) }) + skull(85, 151, .6, BN, GR) +
    [[56, 92, -16], [66, 84, -8], [104, 84, 8], [114, 92, 16]].map(([x, y, a]) => G(`rotate(${a} ${x} ${y + 20})`, S(`M${x - 5} ${y + 22}L${x} ${y - 6}L${x + 5} ${y + 22}Z`, BN2, { w: 3, s: 1.5 }))).join('') +
    S('M58 104C74 116 96 116 112 104L113 112C96 124 74 124 57 112Z', RB2, { s: 2.5, w: 3.5, in: L('M60 108C76 118 94 118 110 108', 1.4, AUD) });
  const sleeve = (b) => S(b ? 'M60 114C62 106 74 106 78 112L80 146C72 152 58 150 54 144Z' : 'M90 112C98 106 110 110 110 118L118 146C110 154 96 152 92 146Z', b ? dk(RB, .25) : RB, { s: 3, in: L(b ? 'M56 144C64 148 74 148 80 145' : 'M93 146C102 150 112 150 118 146', 2.6, AUD) });
  const armF = sleeve(0) + boneHand(108, 152) + S('M86 116C86 102 112 100 116 114C108 124 92 124 86 116Z', RB2, { s: 4, in: L('M90 112C98 106 108 106 114 112', 2, AUD) }) + skull(100, 106, .62, BN2);
  const armB = sleeve(1) + boneHand(64, 152, 1);
  const face = G('translate(4 0)', S('M52 82C50 56 64 46 84 46C104 46 116 58 116 80C116 94 110 100 106 102L106 112C98 118 72 118 64 110L62 100C56 96 52 90 52 82Z', BN, { s: 6, in: F(E(70, 58, 12, 5), '#fff', .5) + F('M58 86C60 98 66 104 70 106L66 96Z', dk(BN, .2), .7) })) +
    F(E(96, 86, 8.5, 9.5), '#120c18') + F(E(111, 85, 6.5, 8.5), '#120c18') + F('M103 96L106 102L100 102Z', O) +
    L('M72 106h32', 2.2, dk(BN, .45)) + L('M78 102v8M85 103v8M92 103v8M99 102v8', 1.8, dk(BN, .45)) + L('M68 62L74 70L70 78', 2, dk(BN, .45));
  const eyes = glow(96, 86, 9, GR) + glow(111, 85, 8, GR) + S(E(96, 86, 3.8, 4.6), GR, { w: 2, s: 1.5, lc: GRW }) + S(E(111, 85, 3.2, 4), GR, { w: 2, s: 1.5, lc: GRW }) + F(E(97, 84.5, 1.3), '#fff') + F(E(112, 83.6, 1.1), '#fff');
  const circ = L('M52 64C64 48 102 42 118 58', 10, O) + L('M52 64C64 48 102 42 118 58', 5.5, BN2) + L('M54 61C66 48 100 44 116 57', 1.6, '#fff', .7) + gem(86, 48, 5, GR);
  const crown = glow(84, 20, 48, GR) + antler(60, 54, -1, 1.45, BN) + antler(108, 50, 1, 1.45, BN) + antler(76, 48, -1, .8, BN2) + antler(94, 46, 1, .8, BN2) + tips(60, 54, -1, 1.45) + tips(108, 50, 1, 1.45);
  const motes = [[26, 80], [146, 110], [20, 150], [150, 170], [80, 0], [110, 10]].map(([x, y], i) => mote(x, y, i % 2 ? 2.8 : 3.6)).join('');
  const leg = (x, b) => { const d = v => b ? dk(v, .25) : v; return S(`M${x - 9} 150L${x + 9} 150L${x + 11} 180L${x + 4} 174L${x} 186L${x - 4} 176L${x - 10} 182Z`, d(RB2), { s: 3 }) + soul(x, 190, 12, 6); };
  return {
    back, torso, armF, armB, head: face + circ, eyes, float: true, robe: true,
    legs: [leg(76, 1), leg(92, 0)],
    headFx: [N('crown', [84, 46], crown, [], -1)],
    rootFx: [N('phyl', [140, 96], G('translate(140 96)', phylactery()), [], 2), N('motes', [84, 100], motes, [], 2)],
    box: [0, -40, 190, 250],
    w: tiersOf(t => staff(t, 1)),
    idle: {
      crown: [k(0, { r: -1.5 }), k(.8, { r: 2, y: 1 }), k(1.6, { r: -1.5 })],
      back: [k(0, { r: -2 }), k(.8, { r: 2 }), k(1.6, { r: -2 })],
      phyl: [k(0, { y: -6, r: -6 }), k(.8, { y: 6, r: 6 }), k(1.6, { y: -6, r: -6 })],
      motes: [k(0, { y: 8, a: .4 }), k(.8, { y: -8, a: 1 }), k(1.6, { y: 8, a: .4 })],
      eyes: [k(0, { a: 1 }), k(.8, { a: .7 }), k(1.6, { a: 1 })]
    }
  };
}

function boneemperor() {
  const rib = (x, y, a, l, c = BN) => G(`rotate(${a} ${x} ${y})`, L(`M${x} ${y}C${x - 8} ${y - l * .4} ${x - 6} ${y - l * .8} ${x} ${y - l}`, 9, O) + L(`M${x} ${y}C${x - 8} ${y - l * .4} ${x - 6} ${y - l * .8} ${x} ${y - l}`, 5, c) + L(`M${x - 1} ${y - 4}C${x - 6} ${y - l * .4} ${x - 4} ${y - l * .75} ${x} ${y - l + 4}`, 1.4, '#fff', .7));
  const throne = 'M36 190L26 70C24 30 56 0 84 -2C112 0 144 30 142 70L132 190Z';
  const back = glow(84, 70, 100, GR) +
    S(throne, RB2, { s: 8, lc: RBL, in: F('M44 180L38 74C38 44 60 18 84 16C108 18 130 44 130 74L124 180Z', '#4a2e66', .9) + L('M84 16L84 180', 3, RBL, .6) }) +
    L(throne, 5, AU) + [-60, -36, -12, 12, 36, 60].map(a => rib(84, 120, a, 96, BN2)).join('') +
    [[30, 64, .9], [138, 64, .9], [84, -8, 1.2], [52, 20, .75], [116, 20, .75]].map(([x, y, s]) => soul(x, y - 14 * s, 22 * s, 8 * s) + skull(x, y, s, BN, GR)).join('') +
    [[20, 120], [148, 120], [24, 176], [144, 176]].map(([x, y]) => S(`M${x - 6} ${y}L${x} ${y - 26}L${x + 6} ${y}Z`, BN, { w: 3, s: 1.5 })).join('');
  const plate = 'M62 104C70 96 100 96 108 104L112 150C102 160 68 160 58 150Z';
  const torso = S(plate, BN2, { s: 6, lc: '#fff', in: L('M70 112C76 118 94 118 100 112M68 122C76 128 94 128 102 122M68 132C76 138 94 138 102 132', 4.5, O) + L('M70 112C76 118 94 118 100 112M68 122C76 128 94 128 102 122M68 132C76 138 94 138 102 132', 2.4, BN) }) +
    L('M85 104L85 146', 7, O) + L('M85 104L85 146', 3.5, AU) + glow(85, 120, 20, GR) + S(E(85, 120, 6, 7.5), GR, { w: 2.5, s: 2, lc: GRW, in: F(E(83, 117, 1.8, 2.6), '#fff', .9) }) +
    S('M56 142C74 150 96 150 114 142L114 151C96 159 74 159 56 151Z', AU, { w: 3.5, s: 2, lc: '#fff4c0', in: L('M60 146C76 152 94 152 110 146', 1.2, '#fff') }) + skull(85, 151, .8, BN, GR) +
    [58, 68, 78, 92, 102, 112].map((x, i) => S(`M${x - 5} 154L${x + 5} 154L${x + 4} ${172 + (i % 2) * 6}L${x} ${166 + (i % 2) * 6}L${x - 4} ${174 + (i % 2) * 4}Z`, i % 2 ? '#4a2e66' : RB2, { w: 2.4, s: 1, in: L(`M${x - 4} 156h8`, 1.4, AU) })).join('');
  const pauld = (x, y, s, c) => G(`translate(${x} ${y}) scale(${s})`, S('M-18 4C-18 -12 18 -14 20 2C12 12 -10 12 -18 4Z', c, { s: 4, lc: '#fff', in: L('M-14 0C-4 -8 8 -8 16 -1', 2.6, AU) }) + skull(2, -6, .9, BN, GR) + S('M-14 -6L-20 -22L-6 -10Z', BN, { w: 2.5, s: 1.5 }) + S('M14 -8L22 -24L8 -12Z', BN, { w: 2.5, s: 1.5 }));
  const armF = S('M90 114C98 108 108 112 108 120L112 142C106 148 96 146 94 140Z', RB, { s: 3, in: L('M95 140C102 144 108 144 112 141', 3, AU) }) + boneHand(106, 150) + pauld(100, 114, 1, BN2);
  const armB = S('M60 116C62 109 72 109 76 115L74 140C70 146 62 146 60 140Z', dk(RB, .25), { s: 3 }) + boneHand(66, 150, 1) + pauld(66, 116, .85, dk(BN2, .2));
  const face = G('translate(5 0)', S('M50 82C48 54 64 42 84 42C106 42 118 56 118 78C118 92 112 98 108 100L108 112C100 118 72 118 64 110L62 100C54 96 50 90 50 82Z', BN, { s: 6, in: F(E(70, 56, 12, 6), '#fff', .55) })) +
    F(E(96, 85, 9, 10), '#120c18') + F(E(112, 84, 7, 9), '#120c18') + F('M103 95L107 102L100 102Z', O) +
    L('M70 108h36', 2.2, dk(BN, .45)) + L('M76 104v9M83 105v9M90 105v9M97 104v9M104 104v8', 1.8, dk(BN, .45)) + L('M64 60L70 68L66 78M114 64L110 72', 2, dk(BN, .4));
  const eyes = glow(96, 85, 9, GR) + glow(112, 84, 8, GR) + flame(96, 80, 16, 6, GR, GRW) + flame(112, 79, 13, 5, GR, GRW) + S(E(96, 85, 4, 5), GR, { w: 2, s: 1.5, lc: GRW }) + S(E(112, 84, 3.4, 4.2), GR, { w: 2, s: 1.5, lc: GRW }) + F(E(97, 83.4, 1.4), '#fff') + F(E(113, 82.4, 1.2), '#fff');
  const crownD = 'M46 62L44 30L56 44L62 14L72 38L84 4L96 38L106 14L112 44L124 30L122 62C104 54 64 54 46 62Z';
  const crown = glow(84, 20, 70, GR) + soul(84, -16, 44, 16) + soul(58, 4, 26, 9) + soul(110, 4, 26, 9) +
    S(crownD, AU, { s: 5, lc: '#fff4c0', in: L('M48 58C64 50 104 50 120 58', 2.2, '#fff', .8) }) + L(crownD, 2, AUD, .4) +
    skull(84, 40, 1.05, BN, GR) + skull(60, 46, .65, BN, GR) + skull(108, 46, .65, BN, GR) + gem(62, 14, 3.6, GR) + gem(106, 14, 3.6, GR) + gem(84, 4, 4.4, GR) +
    sparkle(84, -36, 6, '#fff') + sparkle(30, 10, 4, GRW) + sparkle(140, 12, 4, GRW);
  const orbit = [0, 120, 240].map(a => { const x = n1(84 + 82 * Math.cos(a * Math.PI / 180)), y = n1(110 + 82 * Math.sin(a * Math.PI / 180)); return glow(x, y, 16, GR) + soul(x, y - 10, 16, 6) + skull(x, y, .8, BN, GR); }).join('');
  const swirl = [0, 60, 120, 180, 240, 300].map((a, i) => { const x = n1(84 + 62 * Math.cos(a * Math.PI / 180)), y = n1(130 + 28 * Math.sin(a * Math.PI / 180)); return soul(x, y, 14 + (i % 2) * 6, 5); }).join('') + L(E(84, 130, 62, 28), 3, GR, .35);
  const motes = [[20, 80], [150, 96], [12, 150], [158, 170], [70, -30], [110, -26]].map(([x, y], i) => mote(x, y, i % 2 ? 3 : 4)).join('');
  const leg = (x, b) => { const d = v => b ? dk(v, .25) : v; return S(`M${x - 7} 150h14v14h-14Z`, d(RB2), { s: 2 }) + S(`M${x - 8} 160L${x + 8} 160L${x + 9} 176C${x + 17} 175 ${x + 24} 178 ${x + 24} 186C${x + 24} 190 ${x + 20} 192 ${x + 14} 192L${x - 6} 192C${x - 9} 192 ${x - 9} 189 ${x - 8} 185Z`, d(BN2), { s: 3, lc: '#fff', in: L(`M${x - 6} 166h14M${x - 6} 172h14`, 2, d(AUD)) }) + S(E(x, 162, 6, 5), d(AU), { w: 2.5, s: 1.5 }); };
  return {
    back, torso, armF, armB, head: face, eyes, float: true,
    legs: [leg(76, 1), leg(92, 0)],
    headFx: [N('crown', [84, 46], crown, [], -1)],
    torsoFx: [N('core', [85, 120], glow(85, 120, 26, GR) + glow(85, 120, 12, GRW))],
    rootFx: [N('swirl', [84, 130], swirl, [], -1), N('orbit', [84, 110], orbit, [], 2), N('motes', [84, 100], motes, [], 2)],
    box: [-20, -60, 210, 270], wr: { t: 24 },
    w: tiersOf(t => {
      const tg = tierGlow(t);
      let s = (tg ? aura(0, -84, 50, tg[0], tg[1]) : '') + glow(0, -86, 24, GR);
      s += S('M-4 44L-4 -58L4 -58L4 44Z', BN2, { w: 3.5, s: 2, in: L('M-4 -46h8M-4 -34h8M-4 -22h8M-4 -10h8M-4 2h8M-4 14h8M-4 26h8', 2, dk(BN2, .4)) });
      s += S('M2 -66C30 -92 70 -84 86 -54C70 -68 46 -70 26 -56C18 -52 10 -54 2 -58Z', GR2, { s: 4, lc: GRW, in: L('M8 -62C30 -80 58 -78 78 -60', 2.4, '#fff', .85) }) + L('M4 -60C30 -84 66 -80 84 -56', 2, GRD);
      s += skull(0, -70, 1.25, BN, GR) + S('M-12 -82L-14 -96L-6 -88L0 -100L6 -88L14 -96L12 -82Z', AU, { w: 2.5, s: 1.5, lc: '#fff4c0' }) + soul(0, -104, 30, 10);
      s += L('M-4 -44C-12 -36 -14 -26 -10 -18', 2, O) + skull(-10, -12, .5) + L('M4 -40C12 -30 12 -22 10 -16', 2, O) + skull(10, -10, .45);
      if (t >= 5) s += flame(20, -96, 24, 8, t >= 6 ? '#7b3fe4' : '#ff3d6e', t >= 6 ? '#c9a8ff' : '#ffb2c8');
      if (t >= 4) s += sparkle(40, -100, 5, '#fff');
      return s + skull(0, 48, .6, BN2);
    }),
    idle: {
      crown: [k(0, { r: -1, sy: 1 }), k(.8, { r: 1.5, y: 1, sy: 1.03 }), k(1.6, { r: -1, sy: 1 })],
      back: [k(0, { sy: 1 }), k(.8, { sy: 1.02, sx: 1.01 }), k(1.6, { sy: 1 })],
      core: [k(0, { a: .5 }), k(.8, { a: 1, sx: 1.15, sy: 1.15 }), k(1.6, { a: .5 })],
      orbit: [k(0, { r: 0 }), k(1.6, { r: 120 })],
      swirl: [k(0, { a: .6, sx: 1 }), k(.8, { a: 1, sx: 1.08 }), k(1.6, { a: .6, sx: 1 })],
      motes: [k(0, { y: 8, a: .4 }), k(.8, { y: -8, a: 1 }), k(1.6, { y: 8, a: .4 })],
      eyes: [k(0, { a: 1 }), k(.8, { a: .8 }), k(1.6, { a: 1 })]
    }
  };
}

const AH = Art.hero;
Art.hero = (cls, t, adv, ...r) => cls === 'druid' && adv === 'necromancer' ? HeroSkin.build('adv_necromancer', necromancer(), cls, t) : AH(cls, t, adv, ...r);
const LA = { lich };
const ah = AscLook.has, ar = AscLook.rig, aa = AscLook.anims;
AscLook.has = id => !!LA[id] || ah(id);
AscLook.rig = (id, cls, t) => LA[id] ? HeroSkin.build('asc_' + id, LA[id](), cls, t) : ar(id, cls, t);
AscLook.anims = (id, cls) => LA[id] ? HeroSkin.animsFor('asc_' + id + cls, LA[id](), cls) : aa(id, cls);
RadLook.DEF.boneemperor = boneemperor;

const boltS = (s = 1) => G(`scale(${s})`, F('M-40 -6L-6 -8L-6 8L-40 6Z', GR, .35) + F('M-60 -3L-6 -4L-6 4L-60 3Z', GR, .2) + glow(0, 0, 22, GR) +
  G('rotate(90)', flame(0, 18, 40, 14, GR, GRW)) + skull(2, 0, .85, BN, GR));
const soulOrb = glow(0, 0, 18, GR) + S(E(0, 0, 7, 7), GR2, { w: 2.5, s: 1.5, lc: GRW, in: F(E(-2, -2, 2, 2.4), '#fff', .9) }) + G('rotate(90)', flame(0, 8, 22, 8, GR, GRW));
const burstS = glow(0, 0, 60, GR) + S(fluff(0, 0, 40, 34, 9, .2), GR, { s: 8, lc: GRW, sc: GRD }) + S(fluff(0, 0, 20, 17, 7, .18, 15), GRW, { w: 3, s: 3 }) + [0, 60, 120, 180, 240, 300].map(a => { const x = n1(46 * Math.cos(a * Math.PI / 180)), y = n1(40 * Math.sin(a * Math.PI / 180)); return L(`M${n1(x * .6)} ${n1(y * .6)}L${x} ${y}`, 6, O) + L(`M${n1(x * .6)} ${n1(y * .6)}L${x} ${y}`, 3, BN); }).join('');
const boneBits = [[-20, -10, 30], [16, -18, -40], [22, 12, 70], [-14, 16, -10], [0, -26, 90]].map(([x, y, a]) => G(`rotate(${a} ${x} ${y})`, L(`M${x - 8} ${y}L${x + 8} ${y}`, 7, O) + L(`M${x - 8} ${y}L${x + 8} ${y}`, 3.6, BN) + S(E(x - 8, y, 3), BN, { w: 2, s: 1 }) + S(E(x + 8, y, 3), BN, { w: 2, s: 1 }))).join('');
const claw = f => G(`scale(${f} 1)`, [[-10, 0], [0, -4], [10, 0]].map(([x, y]) => L(`M${x} ${y + 30}C${x - 2} ${y + 10} ${x + 4} ${y} ${x + 10} ${y - 12}`, 7, O) + L(`M${x} ${y + 30}C${x - 2} ${y + 10} ${x + 4} ${y} ${x + 10} ${y - 12}`, 3.6, BN)).join('') + S(E(0, 32, 14, 9), BN, { w: 3, s: 2 }));
const graveHand = S(E(0, 4, 40, 9), '#2a2030', { w: 3, s: 0 }) + glow(0, -20, 44, GR) + L('M-4 6L-6 -20', 9, O) + L('M-4 6L-6 -20', 5, BN) + G('translate(-6 -50)', claw(1)) + L('M-30 6L-18 -4L-8 4L4 -6L16 4L30 -2', 3, GR, .9);
const crack = S('M-90 0L-60 -6L-40 2L-20 -8L0 0L20 -7L42 2L64 -5L90 0L60 6L30 3L0 8L-30 3L-60 6Z', '#120c18', { w: 3, s: 0 }) + L('M-80 0L-54 -3L-34 2L-12 -4L10 0L34 -3L60 1L82 0', 3, GR) + glow(0, -4, 60, GR);
const scythe = L('M-50 40L40 -50', 9, O) + L('M-50 40L40 -50', 5, BK) + S('M36 -54C70 -50 92 -20 88 18C76 -6 58 -22 30 -30Z', GR2, { s: 4, lc: GRW, in: L('M42 -48C68 -42 82 -20 84 6', 2.4, '#fff', .8) }) + skull(36, -52, .7, BN, GR);
const sweep = (() => { const id = 'ncsw' + Math.random().toString(36).slice(2, 6); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${GR}" stop-opacity="0"/><stop offset=".7" stop-color="${GR}" stop-opacity=".7"/><stop offset="1" stop-color="${GRW}" stop-opacity="1"/></linearGradient></defs><path d="M-80 30C-40 -40 40 -60 90 -20C40 -30 -20 -10 -60 40Z" fill="url(#${id})" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>` + L('M-70 28C-30 -36 40 -52 86 -20', 2.4, '#fff', .9); })();
const bell = glow(0, 0, 54, GR) + S('M-26 20C-28 -6 -20 -30 0 -32C20 -30 28 -6 26 20L32 28L-32 28Z', '#5a4a6a', { s: 6, lc: RBL, in: L('M-24 16C-8 20 8 20 24 16', 2.4, AU) + skull(0, 0, .8, BN, GR) }) + S(E(0, 32, 6, 6), BN, { w: 3, s: 2 }) + L('M0 -32L0 -44', 5, O) + S(E(0, -46, 6, 5), AU, { w: 2.5, s: 1.5 });
const bloodDrop = glow(0, 0, 18, BLD) + S('M0 -12C6 -4 9 2 9 6C9 11 5 14 0 14C-5 14 -9 11 -9 6C-9 2 -6 -4 0 -12Z', BLD, { w: 2.5, s: 2, lc: '#ff8a9a', in: F(E(-3, 4, 2, 3), '#fff', .7) });
const pactRing = L(E(0, 0, 60, 18), 7, O, .7) + L(E(0, 0, 60, 18), 4, BLD) + L(E(0, 0, 46, 13), 2.4, GR) + [0, 72, 144, 216, 288].map(a => { const x = n1(53 * Math.cos(a * Math.PI / 180)), y = n1(15.5 * Math.sin(a * Math.PI / 180)); return S(star(x, y, 5, 2.2, 4, 0), GRW, { w: 1.6, s: 0 }); }).join('');
const ringS = L(E(0, 0, 60, 18), 8, O, .6) + L(E(0, 0, 60, 18), 5, GR) + L(E(0, 0, 60, 18), 1.6, GRW);
const fireS = soul(0, 0, 50, 18);
const skullFx = glow(0, 0, 30, GR) + soul(0, -12, 30, 10) + skull(0, 0, 1.6, BN, GR);
const armyFog = F(E(0, 0, 160, 22), GRD, .45) + F(E(-60, -6, 70, 14), GR, .25) + F(E(70, -4, 80, 14), GR, .22) + [-120, -60, 0, 60, 120].map((x, i) => soul(x, -6, 20 + (i % 2) * 10, 7)).join('');

Object.assign(RadArt.FX, { ncBolt: boltS(1), ncSoul: soulOrb, ncBurst: burstS, ncBones: boneBits, ncHand: graveHand, ncCrack: crack, ncScythe: scythe, ncSweep: sweep, ncBell: bell, ncBlood: bloodDrop, ncPact: pactRing, ncRing: ringS, ncFire: fireS, ncSkull: skullFx, ncFog: armyFog });

Object.assign(RadArt.ICON, {
  gravebolt: () => F('M2 50L30 30L36 40L6 56Z', GR, .4) + glow(38, 30, 22, GR) + G('translate(38 30) rotate(-30) scale(1.15)', G('rotate(90)', flame(0, 18, 40, 14, GR, GRW)) + skull(2, 0, 1.1, BN, GR)) + sparkle(14, 50, 4, GRW) + sparkle(54, 54, 3, GRW),
  corpseburst: () => G('translate(32 34) scale(.5)', burstS) + skull(32, 32, .9, BN, GR) + sparkle(54, 10, 4, GRW),
  raisedead: () => F(E(32, 56, 28, 6), '#1e1428') + glow(32, 36, 26, GR) + G('translate(32 54) scale(.55)', L('M-4 6L-6 -20', 9, O) + L('M-4 6L-6 -20', 5, BN) + G('translate(-6 -50)', claw(1))) + L('M6 56L16 50L26 56L38 50L48 56L58 52', 2.5, GR) + skull(12, 50, .5) + skull(52, 48, .45),
  lichtouch: () => glow(30, 30, 26, GR) + G('translate(30 40) scale(.7)', claw(1)) + [[12, 14], [50, 18], [48, 46], [14, 46]].map(([x, y]) => soul(x, y, 10, 4)).join(''),
  deathpact: () => G('translate(32 52) scale(.45)', pactRing) + G('translate(32 28) scale(1.1)', bloodDrop) + skull(32, 30, .45, BN) + L('M8 14L20 22M56 14L44 22', 3, BN2),
  bonecolossus: () => glow(32, 30, 28, GR) + S('M12 34C10 14 20 4 32 4C44 4 54 14 52 34C52 42 48 46 46 48L46 56L18 56L18 48C16 46 12 42 12 34Z', BN, { s: 4, in: F(E(24, 30, 6, 7), O) + F(E(40, 30, 6, 7), O) + F(E(24, 30, 3, 3.4), GR) + F(E(40, 30, 3, 3.4), GR) + F('M32 38L29 44L35 44Z', O) + L('M22 52v-6M28 52v-6M34 52v-6M40 52v-6', 2, O) }) +
    S('M12 20L4 6L18 14Z', BN2, { w: 2.5, s: 1.5 }) + S('M52 20L60 6L46 14Z', BN2, { w: 2.5, s: 1.5 }),
  soulreap: () => G('translate(30 36) scale(.42)', scythe) + G('translate(36 44) scale(.3)', sweep) + sparkle(52, 50, 4, GRW),
  requiem: () => G('translate(32 30) scale(.62)', bell) + L('M6 46C14 52 22 52 28 48M36 48C42 52 50 52 58 46', 3, GR, .9),
  deadarmy: () => F(E(32, 56, 28, 6), '#1e1428') + glow(32, 40, 28, GR) + [[16, 40, .7], [48, 40, .7], [32, 30, .95]].map(([x, y, s]) => soul(x, y - 10 * s, 14 * s, 5 * s) + skull(x, y, s, BN, GR)).join('') + L('M6 54L16 48L26 54L38 48L48 54L58 50', 2.5, GR)
});

Object.assign(RadArt.RANGED, { gravebolt: 'r_ncBolt', lichtouch: 'r_ncSoul', soulreap: 'r_ncSoul' });
Object.assign(RadArt.CASTANIM, { raisedead: 'cast', bonecolossus: 'cast', deadarmy: 'cast' });

const fade = (u, a = .12, b = .8) => u < a ? u / a : u > b ? (1 - u) / (1 - b) : 1;
const spot = (A, m) => { const [x, y] = A.mpos(m); return [x, y, m.chapter ? 1.6 : 1]; };
const shake = (A, v) => { A.R.shake = Math.max(A.R.shake, v); };
const xsOf = (A, ts, k = 6) => [...new Set((ts || []).map(m => Math.round(A.mpos(m)[0])))].slice(0, k);
const sumX = (A, uid) => { const x = A.R.sums && A.R.sums.get(uid); return x ? x.x : A.HX + 52; };
const rise = (A, x, s = 1) => {
  if (A.art('raisedead_3')) {
    A.addFx(.9, u => A.flip('raisedead_3', x, A.GY - 20 * s, u, s, fade(u, .05, .75)));
    A.addFx(.78, u => A.flip('raisedead_2', x, A.GY - 24 - u * 40, u, s, 1 - u * u));
    return;
  }
  A.addFx(.9, u => A.spr('r_ncHand', x, A.GY + 6 - Math.min(1, u * 3) * 10, 0, .4 * s, fade(u, .1, .6)));
  A.addFx(.8, u => A.spr('r_ncFire', x, A.GY - 10 - u * 40, 0, (.3 + u * .2) * s, 1 - u));
};

Object.assign(RadArt.HIT, {
  gravebolt: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('gravebolt_1')) return A.addFx(.35, u => A.flip('gravebolt_1', x, y, u, s)); A.addFx(.35, u => A.spr('r_ncBurst', x, y, u, (.12 + u * .14) * s, 1 - u)); },
  lichtouch: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('lichtouch_0')) return A.addFx(.45, u => A.flip('lichtouch_0', x, y - u * 26, u, 1.4 * s, 1 - u * u)); A.addFx(.45, u => A.spr('r_ncFire', x + (Math.random() - .5) * 8, y - u * 26, 0, .22 * s, 1 - u)); },
  soulreap: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('soulreap_1')) return A.addFx(.3, u => A.flip('soulreap_1', x - 4, y, u, s)); A.addFx(.3, u => A.spr('r_ncSweep', x - 4, y, 0, (.3 + u * .1) * s, 1 - u * u)); },
  corpseburst: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('corpseburst_2')) return A.addFx(.3, u => A.flip('corpseburst_2', x, y, u, s)); A.addFx(.3, u => A.spr('r_ncBones', x, y, u * 3, (.4 + u * .3) * s, 1 - u)); },
  deathpact: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('deathpact_5')) return A.addFx(.35, u => A.flip('deathpact_5', x, y - 6, u, s)); A.addFx(.35, u => A.spr('r_ncBlood', x, y - u * 18, 0, .5 * s, 1 - u)); },
  requiem: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('requiem_1')) return A.addFx(.3, u => A.flip('requiem_1', x, y, u, 1.4 * s)); A.addFx(.3, u => A.spr('r_ncBurst', x, y, 0, (.1 + u * .1) * s, 1 - u)); },
  raisedead: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('corpseburst_2')) return A.addFx(.3, u => A.flip('corpseburst_2', x, y, u, .8 * s)); A.addFx(.3, u => A.spr('r_ncBones', x, y, u * 2, .4 * s, 1 - u)); },
  deadarmy: (A, d) => { const [x, y, s] = spot(A, d.m); A.addFx(.35, u => A.spr('r_ncBurst', x, y, u, (.12 + u * .18) * s, 1 - u)); },
  thrall: (A, d) => { const [x, y, s] = spot(A, d.m); A.addFx(.22, u => A.spr('slash', x - 18, y - 4, 0, (.4 + u * .15) * s, 1 - u)); A.addFx(.3, u => A.spr('r_ncSoul', x, y - u * 12, 0, .3, 1 - u)); },
  bonecolossus: (A, d) => { const [x, y, s] = spot(A, d.m); if (A.art('bonecolossus_2')) return A.addFx(.35, u => A.flip('bonecolossus_2', x, y, u, s)); A.addFx(.35, u => A.spr('r_ncBones', x, y, u * 2, (.5 + u * .2) * s, 1 - u)); }
});

Object.assign(RadArt.CORE, {
  corpseburst: (A, d) => { if (A.art('corpseburst_1')) { A.addFx(.5, u => A.flip('corpseburst_1', A.HX, A.GY, u)); A.addFx(.4, u => A.flip('corpseburst_0', A.HAND[0], A.HAND[1] - 26, u)); return; } A.addFx(.5, u => A.spr('r_ncRing', A.HX, A.GY, 0, .3 + u * .4, 1 - u)); A.addFx(.4, u => A.spr('r_ncFire', A.HAND[0], A.HAND[1] - 20 - u * 20, 0, .4, 1 - u)); },
  deathpact: (A, d) => { if (A.art('deathpact_1')) { A.addFx(.7, u => A.flip('deathpact_1', A.HX, A.GY - 4, u, 1, fade(u, .1, .75))); A.flash('#ff8090', .2); return; } A.addFx(.7, (u, t) => A.spr('r_ncPact', A.HX, A.GY, t, .45 + u * .2, fade(u, .1, .6))); A.flash('#ff8090', .2); },
  requiem: (A, d) => { if (A.art('requiem_0')) return A.addFx(1, u => A.flip('requiem_0', A.HX + 20, A.GY - 136, u, 1, fade(u, .05, .8))); A.addFx(1, u => A.spr('r_ncBell', A.HX + 20, A.GY - 150 + Math.min(1, u * 4) * 20, Math.sin(u * 18) * .25 * (1 - u), .55, fade(u, .1, .7))); }
});

Object.assign(RadArt.CAST, {
  raisedead: (A, d) => { A.flash('#c8ffd8', .25); if (A.art('raisedead_1')) return A.addFx(.78, u => A.flip('raisedead_1', A.HX, A.GY, u)); A.addFx(.8, u => A.spr('r_ncRing', A.HX, A.GY, 0, .4 + u * .9, 1 - u)); },
  bonecolossus: (A, d) => { shake(A, .3); if (A.art('bonecolossus_1')) return A.addFx(.8, u => A.flip('bonecolossus_1', A.HX + 52, A.GY - 4, u, .8, fade(u, .1, .75))); A.addFx(.8, u => A.spr('r_ncCrack', A.HX + 52, A.GY + 2, 0, .5 + u * .3, fade(u, .1, .6))); },
  deadarmy: (A, d) => { A.flash('#b8ffd0', .35); shake(A, .4); if (A.art('deadarmy_2')) return A.addFx(.9, u => A.flip('deadarmy_2', A.HX, A.GY, u)); A.addFx(.9, u => A.spr('r_ncRing', A.HX, A.GY, 0, .5 + u * 1.4, 1 - u)); }
});

Object.assign(RadArt.ADV, {
  raise: (A, d) => {
    const n = Math.max(1, Math.min(4, d.n || 1));
    const x0 = d.m && !d.m.chapter ? A.mpos(d.m)[0] : null;
    for (let i = 0; i < n; i++) A.later(i * .08, () => rise(A, x0 != null && i === 0 ? x0 : A.HX + 26 + ((i * 26 + 14) % 70), .8));
  },
  boom: (A, d) => {
    const x = sumX(A, d.uid), y = A.GY - 24;
    shake(A, .2);
    if (A.art('corpseburst_2')) {
      A.addFx(.35, u => A.flip('gravebolt_1', x, y, u, 1.6));
      A.addFx(.4, u => A.flip('corpseburst_2', x, y - u * 16, u, 1.2));
      A.addFx(.4, u => A.flip('corpseburst_1', x, A.GY, u, .5));
      return;
    }
    A.addFx(.45, u => A.spr('r_ncBurst', x, y, u, .14 + u * .3, 1 - u * u));
    A.addFx(.5, u => A.spr('r_ncBones', x, y - u * 20, u * 4, .5 + u * .4, 1 - u));
    A.addFx(.4, u => A.spr('r_ncRing', x, A.GY, 0, .2 + u * .4, 1 - u));
  },
  bloodprice: (A, d) => {
    A.flash('#ff6070', .25);
    for (let i = 0; i < 5; i++) A.addFx(.5, u => A.spr('r_ncBlood', A.HX + (i - 2) * 10, A.GY - 60 - u * 30 + Math.sin(u * 8 + i) * 4, 0, .45, 1 - u), i * .05);
  },
  deathpact: (A, d) => {
    const art = A.art('deathpact_0');
    if (art) A.addFx(.5, u => A.flip('deathpact_0', A.HX, A.GY - 70, u, 1.2, fade(u, .05, .7)));
    else A.addFx(.5, u => A.spr('r_ncBlood', A.HX, A.GY - 70, 0, .6 + u * .5, 1 - u));
    A.later(.3, () => {
      shake(A, .5); A.flash('#ff8090', .3);
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); if (art) { A.addFx(.6, u => A.flip('deathpact_3', x, A.GY - 6 * s, u, s, fade(u, .1, .75))); A.addFx(.45, u => A.flip('deathpact_2', x, y, u, s)); continue; } A.addFx(.6, (u, t) => A.spr('r_ncPact', x, A.GY + 2, t * 2, .3 * s, fade(u, .1, .6))); A.addFx(.45, u => A.spr('r_ncBurst', x, y, u, (.15 + u * .2) * s, 1 - u)); }
    });
  },
  requiem: (A, d) => {
    shake(A, .6); A.flash('#c8ffd8', .3);
    if (A.art('requiem_3')) {
      A.addFx(.8, u => A.flip('requiem_3', A.HX + 160, A.GY, u, 1.3));
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.addFx(.5, u => A.flip('requiem_2', x, y - 20, u, s)); }
      return;
    }
    A.addFx(.8, u => A.spr('r_ncRing', A.HX + 160, A.GY, 0, .6 + u * 2.4, 1 - u));
    for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.addFx(.5, u => A.spr('r_ncSkull', x, y - 10 - u * 20, 0, (.25 + u * .1) * s, 1 - u)); }
  },
  raisedead: (A, d) => {
    shake(A, .5);
    for (const x of xsOf(A, d.targets)) { if (A.art('raisedead_0')) A.addFx(.9, u => A.flip('raisedead_0', x, A.GY - 4, u, .6)); else A.addFx(.9, u => A.spr('r_ncCrack', x, A.GY + 3, 0, .5, fade(u, .08, .6))); A.later(.2, () => rise(A, x, 1)); }
  },
  colossus: (A, d) => {
    shake(A, .7); A.flash('#c8ffd8', .3);
    if (A.art('bonecolossus_1')) { A.addFx(1, u => A.flip('bonecolossus_1', A.HX + 52, A.GY - 6, u, 1.1, fade(u, .05, .75))); A.addFx(.7, u => A.flip('bonecolossus_2', A.HX + 52, A.GY - 40 - u * 40, u, 1.6)); }
    else { A.addFx(1, u => A.spr('r_ncCrack', A.HX + 52, A.GY + 3, 0, .8 + u * .3, fade(u, .05, .6))); A.addFx(.7, u => A.spr('r_ncBones', A.HX + 52, A.GY - 40 - u * 40, u * 3, .8 + u * .6, 1 - u)); }
    for (let i = 0; i < Math.min(5, d.n || 0); i++) A.addFx(.6, u => A.spr('r_ncFire', A.HX + 26 + i * 14 + (52 - 26 - i * 14) * u, A.GY - 20 - u * 30, 0, .3, 1 - u), i * .06);
  },
  deadarmy: (A, d) => {
    const dur = d.d || 12;
    if (A.art('deadarmy_1')) {
      A.addFx(dur, (u, t) => A.flip('deadarmy_1', A.HX + 60, A.GY + 4, u, 1, .85 * fade(u, .04, .92), t / 1.4));
      A.addFx(dur, (u, t) => {
        const a = fade(u, .05, .9), p = t * 2.5 % 4, i = p | 0, w = p - i, y = A.GY - 70 + Math.sin(t * 2) * 3;
        A.flip('deadarmy_0', A.HX, y, u, 1.1, a * (1 - w), (i + .5) / 4);
        A.flip('deadarmy_0', A.HX, y, u, 1.1, a * w, ((i + 1) % 4 + .5) / 4);
      });
      return;
    }
    A.addFx(dur, (u, t) => A.spr('r_ncFog', A.HX + 60, A.GY + 4, 0, .8 + Math.sin(t * 1.5) * .04, .75 * fade(u, .04, .92)));
    A.addFx(dur, (u, t) => { const a = fade(u, .05, .9); for (let i = 0; i < 3; i++) { const an = t * 1.6 + i * 2.1; A.spr('r_ncSkull', A.HX + Math.cos(an) * 46, A.GY - 70 + Math.sin(an) * 14, Math.sin(t * 3 + i) * .2, .22, a * (Math.sin(an) > -.2 ? 1 : .55)); } });
  },
  armyEnd: (A, d) => { shake(A, .7); A.flash('#b8ffd0', .4); if (A.art('deadarmy_2')) return A.addFx(.9, u => A.flip('deadarmy_2', A.HX + 60, A.GY, u, 1.6)); A.addFx(.9, u => A.spr('r_ncRing', A.HX + 60, A.GY, 0, .6 + u * 2.6, 1 - u)); },
  soulreap: (A, d) => {
    if (A.art('soulreap_2')) {
      A.addFx(.35, u => A.flip('soulreap_2', A.HX + 34, A.GY - 60, u, 1, fade(u, .05, .8)));
      for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.later(.08, () => A.addFx(.3, u => A.flip('soulreap_3', x - 4, y, u, 1.2 * s))); }
      return;
    }
    A.addFx(.35, u => A.spr('r_ncScythe', A.HX + 34, A.GY - 60, -1.4 + u * 2.6, .5, fade(u, .1, .7)));
    for (const m of d.targets || []) { const [x, y, s] = spot(A, m); A.later(.08, () => A.addFx(.3, u => A.spr('r_ncSweep', x - 4, y, 0, (.32 + u * .12) * s, 1 - u * u))); }
  }
});

const thrall = () => {
  const bone = (x1, y1, x2, y2, w, c = BN) => L(`M${x1} ${y1}L${x2} ${y2}`, w + 4, O) + L(`M${x1} ${y1}L${x2} ${y2}`, w, c);
  return {
    k: 'sum', box: [40, 56, 90, 90], root: N('root', [80, 140], '', [
      N('armB', [74, 104], bone(74, 104, 82, 118, 3.4, dk(BN, .25)) + bone(82, 118, 92, 122, 3, dk(BN, .25)) + L('M92 122l5 -2M92 122l5 2M91 123l3 4', 2.4, O), [], -1),
      N('legB', [74, 120], bone(74, 120, 70, 138, 3.6, dk(BN, .25)) + S('M64 136h10l2 4h-12Z', dk(BN, .3), { w: 2.5, s: 1 })),
      N('legF', [86, 120], bone(86, 120, 88, 138, 3.6) + S('M84 136h10l3 4h-13Z', BN, { w: 2.5, s: 1 })),
      N('torso', [80, 118], glow(80, 106, 16, GR) + S('M68 104C68 94 92 92 94 104L90 120C84 124 74 124 70 120Z', '#1e1428', { s: 4, in: L('M72 102C76 106 86 106 90 102M71 108C76 112 86 112 90 108M72 114C77 117 85 117 89 114', 2.6, BN) + L('M80 96L80 120', 2.4, BN) }) + S(E(80, 108, 3, 3.4), GR, { w: 1.6, s: 0 }) +
        S('M66 100L62 118L68 114L70 124L76 116Z', RB2, { w: 2.5, s: 1 }) + S('M66 120C72 126 88 126 94 120L94 126C88 130 72 130 66 126Z', RB, { w: 2.5, s: 1 })),
      N('head', [88, 94], skull(92, 86, 1.05, BN) + F(E(88, 85, 1.6, 1.8), GR) + F(E(96, 85, 1.6, 1.8), GR) + glow(92, 85, 10, GR) + L('M86 98C90 102 96 102 100 98', 3, O) + L('M86 98C90 102 96 102 100 98', 1.4, BN), [
        N('eyes', [92, 85], glow(92, 85, 8, GR) + F(E(88, 85, 1, 1), '#fff') + F(E(96, 85, 1, 1), '#fff'))
      ]),
      N('armF', [86, 104], bone(86, 104, 96, 114, 3.6) + bone(96, 114, 108, 112, 3.2) + L('M108 112l6 -3M108 112l6 1M107 113l4 5', 2.6, O) + L('M108 112l5 -2.5M108 112l5 1', 1.2, BN))
    ])
  };
};
const colossus = () => {
  const bone = (x1, y1, x2, y2, w, c = BN) => L(`M${x1} ${y1}L${x2} ${y2}`, w + 6, O) + L(`M${x1} ${y1}L${x2} ${y2}`, w, c) + L(`M${x1} ${y1}L${x2} ${y2}`, w * .25, '#fff', .5) + S(E(x1, y1, w * .7), c, { w: 3, s: 1.5 }) + S(E(x2, y2, w * .7), c, { w: 3, s: 1.5 });
  const fist = (x, y, c) => [[-10, -6], [8, -8], [-6, 10], [10, 8], [0, 0]].map(([dx, dy], i) => skull(x + dx, y + dy, .85, i % 2 ? c : dk(c, .1), i === 4 ? GR : null)).join('');
  const ribs = 'M52 56C44 70 44 90 52 104M108 56C116 70 116 90 108 104M60 50C52 66 52 92 60 108M100 50C108 66 108 92 100 108M68 48C62 66 62 94 68 112M92 48C98 66 98 94 92 112';
  return {
    k: 'sum', box: [0, -40, 170, 190], root: N('root', [80, 140], '', [
      N('armB', [54, 52], bone(54, 52, 36, 84, 9, dk(BN, .25)) + bone(36, 84, 30, 100, 8, dk(BN, .25)) + fist(30, 106, dk(BN, .25)), [], -1),
      N('legB', [66, 110], bone(66, 108, 62, 136, 10, dk(BN, .25)) + S('M48 132h24l4 8h-30Z', dk(BN2, .3), { w: 3, s: 1.5 })),
      N('legF', [96, 110], bone(96, 108, 100, 136, 10) + S('M88 132h24l6 8h-32Z', BN2, { w: 3, s: 1.5 })),
      N('torso', [80, 110], glow(80, 76, 60, GR) + S('M40 60C40 34 120 34 120 60L112 110C96 120 64 120 48 110Z', '#1a1222', { s: 8, lc: RB }) + L(ribs, 9, O) + L(ribs, 5, BN) + L('M80 40L80 114', 12, O) + L('M80 40L80 114', 7, BN) + L('M76 50h8M76 62h8M76 74h8M76 86h8M76 98h8', 2, dk(BN, .4)) +
        S('M44 106C60 116 100 116 116 106L118 116C100 126 60 126 42 116Z', BN2, { w: 3, s: 2 }) + [50, 66, 94, 110].map(x => skull(x, 120, .7, BN)).join(''), [
        N('core', [80, 76], aura(80, 76, 34, GRW, GR) + S(E(80, 76, 11, 13), GR, { w: 3.5, s: 3, lc: GRW, sc: GRD, in: F(E(77, 72, 3, 4.5), '#fff', .9) }) + soul(80, 62, 24, 9))
      ]),
      N('head', [80, 34], S('M58 32C54 6 66 -10 80 -10C94 -10 106 6 102 32C102 40 98 44 96 46L96 54L64 54L64 46C62 44 58 40 58 32Z', BN, { s: 7, lc: '#fff', in: F(E(70, 4, 8, 4), '#fff', .6) + F(E(70, 26, 7.5, 8.5), O) + F(E(90, 26, 7.5, 8.5), O) + F('M80 34L77 42L83 42Z', O) + L('M66 52v-6M73 52v-6M80 52v-6M87 52v-6M94 52v-6', 2, O) }) +
        glow(70, 26, 12, GR) + glow(90, 26, 12, GR) + S(E(70, 26, 3.6, 4.2), GR, { w: 2, s: 1, lc: GRW }) + S(E(90, 26, 3.6, 4.2), GR, { w: 2, s: 1, lc: GRW }) +
        S('M60 14L40 -10L48 -12L54 -4L50 -22L62 0Z', BN2, { w: 3, s: 2 }) + S('M100 14L120 -10L112 -12L106 -4L110 -22L98 0Z', BN2, { w: 3, s: 2 }) + soul(80, -16, 30, 11), [
        N('crown', [80, -10], [-1, 1].map(f => antler(80 + f * 12, -6, f, 1.3, BN2) + tips(80 + f * 12, -6, f, 1.3)).join(''), [], -1)
      ]),
      N('armF', [106, 52], bone(106, 52, 124, 84, 9) + bone(124, 84, 130, 100, 8) + fist(130, 106, BN))
    ])
  };
};
Object.assign(SkillFx.SUM, { thrall, bonecolossus: colossus });
Object.assign(SkillFx.SUMANIM, {
  thrall: () => ({
    idle: { d: 1.1, loop: 1, t: { root: [k(0, { r: -3 }), k(.55, { r: 3, sy: .96 }), k(1.1, { r: -3 })], head: [k(0, { r: -6 }), k(.55, { r: 8, y: 2 }), k(1.1, { r: -6 })], armF: [k(0, { r: -8 }), k(.55, { r: 10 }), k(1.1, { r: -8 })], armB: [k(0, { r: 8 }), k(.55, { r: -8 }), k(1.1, { r: 8 })], eyes: [k(0, { a: 1 }), k(.55, { a: .5 }), k(1.1, { a: 1 })] } },
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.16, { x: -6, r: -6 }), k(.3, { x: 22, r: 10 }, 'o'), k(.42, { x: 18 }), k(.6)], armF: [k(0), k(.16, { r: -80 }), k(.3, { r: 30 }, 'o'), k(.6)], armB: [k(0), k(.18, { r: 60 }), k(.32, { r: -30 }), k(.6)], head: [k(0), k(.3, { r: 14 }), k(.6)] } },
    spawn: { d: .8, t: { root: [k(0, { y: 70, r: -20 }), k(.45, { y: -6, r: 8 }, 'o'), k(.6, { y: 0, sy: .9, sx: 1.08 }), k(.8)], armF: [k(0, { r: -120 }), k(.4, { r: -60 }), k(.8)], armB: [k(0, { r: 110 }), k(.4, { r: 50 }), k(.8)], head: [k(0, { r: -20 }), k(.6, { r: 10 }), k(.8)] } },
    leave: { d: .6, hold: 1, t: { root: [k(0), k(.2, { sx: 1.1, sy: .8 }), k(.6, { sx: 1.4, sy: .15, y: 6, a: 0 }, 'i')], head: [k(0), k(.3, { y: 20, r: 40 }), k(.6, { y: 30, r: 80 })] } }
  }),
  bonecolossus: () => ({
    idle: { d: 2.2, loop: 1, t: { root: [k(0), k(1.1, { sy: .975, sx: 1.015 }), k(2.2)], head: [k(0, { r: -1 }), k(1.1, { r: 2, y: 2 }), k(2.2, { r: -1 })], armF: [k(0, { r: -3 }), k(1.1, { r: 4 }), k(2.2, { r: -3 })], armB: [k(0, { r: 3 }), k(1.1, { r: -4 }), k(2.2, { r: 3 })], core: [k(0, { a: .75 }), k(1.1, { a: 1, sx: 1.12, sy: 1.12 }), k(2.2, { a: .75 })], crown: [k(0, { r: -2 }), k(1.1, { r: 3 }), k(2.2, { r: -2 })] } },
    attack: { d: 1, hit: .3, t: { armF: [k(0), k(.18, { r: -140 }), k(.3, { r: 20 }, 'i'), k(1)], armB: [k(0), k(.18, { r: 120 }), k(.3, { r: -20 }, 'i'), k(1)], root: [k(0), k(.18, { y: -10, sy: 1.05 }), k(.3, { y: 0, sy: .9, sx: 1.06 }, 'i'), k(.5, { sy: 1 }), k(1)], head: [k(0), k(.18, { r: -8 }), k(.3, { r: 8 }), k(1)], core: [k(0), k(.3, { sx: 1.4, sy: 1.4 }), k(1)] } },
    spawn: { d: 1.1, t: { root: [k(0, { y: 160, sy: .6, r: -8 }), k(.6, { y: -14, sy: 1.08 }, 'o'), k(.8, { y: 0, sy: .92, sx: 1.06 }), k(1.1)], armF: [k(0, { r: -120 }), k(.8, { r: 10 }), k(1.1)], armB: [k(0, { r: 120 }), k(.8, { r: -10 }), k(1.1)], head: [k(0, { r: -20 }), k(.8, { r: 6 }), k(1.1)] } },
    leave: { d: 1, hold: 1, t: { root: [k(0), k(.3, { sx: 1.06, sy: .9 }), k(1, { sx: 1.3, sy: .1, y: 10, a: 0 }, 'i')], head: [k(0), k(.4, { y: 40, r: 30 }), k(1, { y: 80, r: 60 })] } }
  })
});
})();
