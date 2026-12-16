const ArtH1 = (() => {
const { S, E, F, L, P, G, N, fluff, star, aura, flame, sparkle, k, n1 } = Art.h;
const { O, dk, lt } = Art;
const VOID = '#0c0716', BRI = '#1a1030', BRIL = '#3a2a5a', BRIM = '#2a1a48', GLOW = '#9d6bff', GLOWL = '#c8a8ff', GHOST = '#eae0ff', TEAL = '#5ae0c8', BONE = '#cfc4e2';

const briar = (d, w) => L(d, w + 7, O) + L(d, w, BRI) + L(d, w * .32, BRIL, .75);
const thorn = (x, y, a, h, c = BRI) => G(`rotate(${a} ${x} ${y})`, S(`M${n1(x - h * .2)} ${y}L${x} ${n1(y - h)}L${n1(x + h * .2)} ${y}Z`, c, { w: 2.5, s: 2, l: 1, lc: BRIL }));
const glow = (x, y, r, c = GLOW) => F(E(x, y, r * 2.4), c, .28) + F(E(x, y, r), GLOWL) + F(E(x, y, r * .45), GHOST);
const ghostFire = (x, y, h, w) => flame(x, y, h, w, GLOW, GLOWL) + flame(x + w * .1, y - 2, h * .55, w * .5, GLOWL, GHOST);
const hollowEye = (x, y, rx, ry) => aura(x, y, rx * 2.8, GHOST, GLOW) + F(E(x, y, rx, ry), VOID) + F(E(x, y, rx * .55, ry * .55), GLOWL) + F(E(x - rx * .1, y - ry * .1, rx * .22), '#fff');
const lantern = (x, y) => L(`M${x} ${y}L${x} ${y + 12}`, 2, BRIL) + aura(x, y + 20, 16, GHOST, GLOW) + S(E(x, y + 20, 5, 6.5), GLOWL, { w: 2.5, s: 2, lc: GHOST, in: F(E(x, y + 20, 2.2), '#fff') });

function thornshade() {
  const leg = (x, col) => S(`M${x - 15} 212C${x - 13} 238 ${x - 6} 254 ${x - 5} 280L${x - 10} 292L${x + 8} 292L${x + 5} 280C${x + 6} 254 ${x + 12} 236 ${x + 15} 212Z`, col, { s: 5, lc: BRIL, in: L(`M${x - 6} 222C${x - 4} 244 ${x} 258 ${x} 276`, 2, GLOW, .45) }) +
    thorn(x + 12, 232, 70, 16, col) + thorn(x + 6, 258, 80, 12, col) + S(`M${x - 11} 286L${x + 9} 286L${x + 11} 294L${x - 13} 294Z`, VOID, { w: 3, s: 2, lc: BRIM });
  const antler = (sx, sy, dir, sc) => {
    const X = v => n1(sx + dir * v * sc), Y = v => n1(sy - v * sc);
    const br = [[`M${sx} ${sy}C${X(14)} ${Y(30)} ${X(30)} ${Y(66)} ${X(58)} ${Y(104)}`, 14], [`M${X(10)} ${Y(26)}C${X(-14)} ${Y(42)} ${X(-30)} ${Y(50)} ${X(-48)} ${Y(50)}`, 9],
      [`M${X(26)} ${Y(60)}C${X(8)} ${Y(80)} ${X(2)} ${Y(100)} ${X(6)} ${Y(124)}`, 8], [`M${X(42)} ${Y(84)}C${X(62)} ${Y(86)} ${X(80)} ${Y(80)} ${X(96)} ${Y(66)}`, 8],
      [`M${X(50)} ${Y(96)}C${X(48)} ${Y(118)} ${X(54)} ${Y(138)} ${X(66)} ${Y(154)}`, 7], [`M${X(58)} ${Y(104)}C${X(76)} ${Y(116)} ${X(94)} ${Y(132)} ${X(104)} ${Y(150)}`, 6]];
    const th = [[14, 34, -30], [24, 56, 20], [-26, 48, -70], [8, 104, -10], [70, 82, 60], [50, 132, -14], [88, 134, 40], [36, 74, 30]].map(([x, y, a]) => thorn(X(x), Y(y), a * dir, 13 * sc)).join('');
    const tips = [[-48, 50], [6, 124], [96, 66], [66, 154], [104, 150]].map(([x, y], i) => i % 2 ? lantern(X(x), Y(y)) : glow(X(x), Y(y), 3.2)).join('');
    return br.map(([d, w]) => briar(d, w * sc * 1.35)).join('') + th + L(`M${sx} ${sy}C${X(14)} ${Y(30)} ${X(30)} ${Y(66)} ${X(58)} ${Y(104)}`, 1.6, GLOW, .7) + tips;
  };
  const backThorns = [[124, 140, -30, 20], [146, 132, -14, 26], [170, 128, -4, 30], [196, 128, 8, 28], [222, 132, 20, 24], [246, 140, 34, 20], [264, 154, 50, 16]].map(([x, y, a, h]) => thorn(x, y, a, h)).join('');
  const ribs = [156, 176, 196, 216].map((x, i) => L(`M${x} 158C${x - 8} 176 ${x - 8} 200 ${x + 2} ${216 - i * 2}`, 9, O) + L(`M${x} 158C${x - 8} 176 ${x - 8} 200 ${x + 2} ${216 - i * 2}`, 5, BONE)).join('');
  return {
    k: 'boss', box: [-60, -110, 400, 400], root: N('root', [150, 290], '', [
      N('shroud', [170, 180], aura(170, 170, 200, '#6a4aa8', BRI) + F(fluff(170, 200, 150, 60, 12, .18), '#2a1a48', .55) + F(fluff(120, 150, 70, 40, 9, .2, 20), '#3a2a6a', .35) + F(fluff(240, 140, 60, 36, 8, .2, 10), '#3a2a6a', .35), [], -1),
      N('legFB', [142, 212], leg(142, dk(BRI, .3)), [], -1),
      N('legHB', [252, 212], leg(252, dk(BRI, .3)), [], -1),
      N('tail', [270, 168], briar('M268 170C286 158 296 146 300 128', 7) + briar('M272 176C292 176 306 168 316 156', 6) + thorn(300, 128, 20, 14) + thorn(316, 156, 60, 12) + glow(298, 126, 2.4), [], -1),
      N('body', [190, 196], S('M108 186C104 150 140 128 186 128C236 128 272 144 274 182C276 214 250 234 206 236L142 236C116 234 110 212 108 186Z', BRI, {
        s: 10, l: 3, lc: BRIL, sc: VOID, in: L('M118 200C140 214 230 220 262 196', 2.5, GLOW, .35) + L('M130 150L120 222M250 150L258 218', 2, BRIL, .6) + F(E(170, 140, 40, 7), GHOST, .08)
      }) + backThorns +
        S('M140 162C152 150 222 150 238 164C242 190 232 214 212 222L160 222C144 214 136 188 140 162Z', VOID, { w: 4, s: 3, lc: BRIM, sc: VOID }) + ribs +
        L('M146 160C176 152 210 152 236 162', 6, O) + L('M146 160C176 152 210 152 236 162', 3.5, BONE), [
        N('core', [188, 190], aura(188, 190, 46, GHOST, GLOW) + S('M188 172C200 176 206 188 202 200C198 210 192 214 188 218C184 214 178 210 174 200C170 188 176 176 188 172Z', GLOWL, { w: 3, s: 3, lc: GHOST, sc: GLOW, in: F(E(188, 194, 5, 7), '#fff') }) + sparkle(202, 176, 4, GHOST) + F(E(172, 206, 1.8), TEAL))
      ]),
      N('hind', [234, 212], leg(234, BRI)),
      N('legsF', [128, 212], leg(128, BRI)),
      N('head', [120, 168], S('M128 150C112 132 96 116 84 98L56 120C72 146 92 172 112 194Z', BRI, { s: 8, lc: BRIL, sc: VOID, in: L('M102 128C98 146 104 166 116 182', 2, GLOW, .4) }) +
        thorn(110, 130, -40, 18) + thorn(96, 112, -50, 14), [
        N('antlers', [88, 66], antler(96, 68, 1, 1.02) + antler(78, 70, -1, .86), [], -1),
        N('skull', [72, 100], S('M40 88C58 70 96 64 116 80C126 92 120 110 104 116L48 128C26 130 12 122 14 110C16 100 28 94 40 88Z', BONE, {
          s: 8, sc: '#5a4a7a', lc: '#f4eeff', in: L('M60 82C66 92 62 104 68 112M98 76C94 86 98 96 92 104', 2, '#5a4a7a') + L('M30 112C46 110 66 112 86 118', 2, '#7a6a9a', .7) + F(E(76, 76, 18, 5), '#fff', .3)
        }) + F(E(22, 108, 4, 3), VOID) + F(E(30, 104, 3, 2.4), VOID), [
          N('eyes', [86, 92], hollowEye(74, 94, 9, 8) + hollowEye(98, 90, 7.5, 7) + L('M60 82l20 6M90 79l16 3', 4, O)),
          N('jaw', [56, 124], S('M18 116C28 130 50 136 72 130L70 120C54 124 36 122 18 116Z', '#a89ac4', { w: 3.5, s: 3, lc: BONE, in: [28, 40, 52, 62].map(x => P(`M${x - 3} ${121 + (x - 18) * .04}l3 6l3 -6Z`, '#f4eeff', 1.5)).join('') }) + F(E(40, 132, 16, 3), GLOW, .5))
        ])
      ]),
      N('motes', [170, 120], [[60, 40, 2.6], [250, 70, 2], [300, 190, 2.4], [30, 200, 2], [170, 20, 1.8], [320, 110, 1.6], [110, 260, 2]].map(([x, y, r], i) => i % 3 ? glow(x, y, r) : glow(x, y, r, TEAL)).join('') + sparkle(210, 90, 4, GHOST) + sparkle(70, 150, 3.5, GLOWL), [], 1)
    ])
  };
}

function bgDimWood() {
  const W = 800, H = 420;
  const wrap = (x, f, m = 120) => f(x) + (x < m ? f(x + W) : '') + (x > W - m ? f(x - W) : '');
  const id = 'h' + Math.random().toString(36).slice(2, 7);
  const recol = (s, c) => s.replace(new RegExp(O, 'g'), c);
  const sky = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05030a"/><stop offset=".45" stop-color="#140c26"/><stop offset=".8" stop-color="#2e1d52"/><stop offset="1" stop-color="#4a3480"/></linearGradient></defs><path d="M0 0H${W}V${H}H0Z" fill="url(#${id})"/>` +
    wrap(560, X => aura(X, 96, 130, '#c8a8ff', '#2a1a48') + F(E(X, 96, 46), '#d8ccf4') + F(E(X + 16, 90, 42), '#140c26') + L(`M${X - 30} 62C${X - 46} 90 ${X - 40} 120 ${X - 16} 136`, 2, GHOST, .6), 180) +
    [[110, 80, 70], [380, 46, 54], [690, 150, 50], [250, 170, 46]].map(([x, y, r]) => wrap(x, X => F(fluff(X, y, r * 1.6, r * .45, 9, .2), '#1e1438', .85) + F(fluff(X + 12, y - 6, r, r * .3, 7, .2), '#3a2a6a', .45), 200)).join('') +
    Array.from({ length: 40 }, (_, i) => { const x = (i * 131) % W, y = (i * 53) % 230 + 8; return wrap(x, X => F(E(X, y, i % 5 ? 1.2 : 2), i % 4 ? '#b8a8e8' : TEAL, i % 3 ? .55 : .85), 4); }).join('');
  const hills = (y0, amp, col, oc, seed) => {
    let d = `M-20 ${y0}L0 ${y0}`; const n = 6;
    for (let i = 0; i < n; i++) { const x0 = i * W / n, x1 = (i + 1) * W / n, h = amp * (.6 + .4 * Math.sin(seed + i * 2.1)); d += `C${n1(x0 + W / n * .3)} ${n1(y0 - h)} ${n1(x1 - W / n * .3)} ${n1(y0 - h)} ${n1(x1)} ${y0}`; }
    d += `L${W + 20} ${y0}L${W + 20} ${H + 20}L-20 ${H + 20}Z`;
    return recol(S(d, col, { w: 3, s: 7 }), oc);
  };
  const deadTree = (x, b, h, c, oc, lw = 1) => {
    const d = `M${x} ${b}L${x} ${b - h}M${x} ${b - h * .45}L${n1(x - h * .32)} ${n1(b - h * .78)}M${x} ${b - h * .65}L${n1(x + h * .3)} ${b - h}M${x} ${b - h}L${n1(x - h * .12)} ${n1(b - h * 1.22)}M${n1(x + h * .2)} ${n1(b - h * .88)}L${n1(x + h * .36)} ${n1(b - h * .84)}`;
    return recol(L(d, 9 * lw, oc) + L(d, 5 * lw, c), O);
  };
  const far = hills(292, 56, '#1e1438', '#0c0716', 1) +
    [40, 150, 270, 400, 520, 640, 740].map((x, i) => wrap(x, X => deadTree(X, 262 + (i % 3) * 8, 46 + (i % 2) * 16, '#241a44', '#0c0716'), 50)).join('') +
    F(E(400, 290, 460, 26), '#6a4aa8', .18) + hills(326, 38, '#160e2c', '#0a0612', 3.3);
  const trunk = (x, base, h, r, lean = 0) => {
    const t = S(`M${x - 18} ${base}C${x - 12} ${base - h * .4} ${x - 10 + lean} ${base - h * .8} ${x - 6 + lean} ${base - h}L${x + 6 + lean} ${base - h}C${x + 10 + lean} ${base - h * .8} ${x + 12} ${base - h * .4} ${x + 20} ${base}Z`, BRI, { w: 3, s: 4, lc: BRIL, sc: VOID, in: L(`M${x} ${base - 8}L${x - 2 + lean * .5} ${base - h * .5}L${x + lean} ${base - h * .85}`, 1.6, GLOW, .3) });
    const br = [[-1, .8], [1, .7], [-.5, 1.2], [.6, 1.1], [.1, 1.5]].map(([dx, f]) => { const d = `M${x + lean} ${base - h}C${n1(x + lean + dx * r * .3)} ${n1(base - h - r * .3)} ${n1(x + lean + dx * r * .7)} ${n1(base - h - r * f * .5)} ${n1(x + lean + dx * r)} ${n1(base - h - r * f)}`; return L(d, 10, O) + L(d, 6, BRI); }).join('');
    const knot = S(E(x + 2, base - h * .55, 7, 10), VOID, { w: 3, s: 2, lc: BRIM, in: F(E(x + 2, base - h * .55, 2.4, 3.4), GLOWL, .9) });
    return recol(t + br, '#07040e') + knot;
  };
  const ghostLamp = (x, y) => aura(x, y, 34, GHOST, GLOW) + S(`M${x - 7} ${y - 10}h14l3 18h-20Z`, '#2a1a48', { w: 2.5, s: 2, lc: '#4a3a7a', in: F(E(x, y - 1, 4, 6), GLOWL) + F(E(x, y - 1, 2, 3), '#fff') }) + L(`M${x} ${y - 10}V${y - 26}`, 2, '#4a3a7a');
  const mid = [[30, 362, 150, 54, 6], [180, 356, 190, 64, -8], [330, 364, 130, 46, 4], [560, 360, 170, 58, -6], [700, 354, 200, 66, 8]].map(([x, b, h, r, l]) => wrap(x, X => trunk(X, b, h, r, l), 140)).join('') +
    [[110, 262], [455, 240], [630, 276]].map(([x, y]) => wrap(x, X => ghostLamp(X, y) + F(fluff(X, y + 16, 22, 10, 6, .2), '#eae0ff', .12), 40)).join('') +
    F(fluff(400, 350, 420, 30, 14, .14), '#6a4aa8', .2) +
    [100, 400, 610].map(x => wrap(x, X => recol(S(fluff(X, 354, 36, 18, 8, .14), '#160e2c', { w: 3.5, s: 6, lc: '#2a1a48', in: F(E(X - 8, 348, 5, 3), GLOW, .5) }), '#07040e') + thorn(X - 16, 340, -30, 14) + thorn(X + 14, 338, 24, 16), 60)).join('');
  const deadFlower = (x, y) => L(`M${x} ${y + 8}C${x - 2} ${y + 4} ${x + 2} ${y} ${x} ${y - 2}`, 3, VOID) + [0, 72, 144, 216, 288].map(a => F(E(n1(x + 3.4 * Math.cos(a * Math.PI / 180)), n1(y - 2 + 3.4 * Math.sin(a * Math.PI / 180)), 2.4), '#2e1d52')).join('') + F(E(x, y - 2, 1.8), TEAL, .9);
  let near = S(`M-20 352L0 352C100 344 200 356 300 348C400 342 500 356 600 348C700 342 760 350 800 352L820 352L820 440L-20 440Z`, '#1a1030', { s: 8, w: 4, lc: '#3a2a5a', sc: VOID }) +
    S(`M-20 376L0 376C120 370 260 380 400 374C540 368 680 380 800 376L820 376L820 440L-20 440Z`, '#24183e', { s: 7, w: 3.5, lc: '#3e2e66', sc: '#0c0716', in: [[60, 396], [220, 404], [380, 392], [520, 406], [700, 398]].map(([x, y]) => S(E(x, y, 7, 4), '#140c26', { w: 2, s: 2 })).join('') + L('M-20 397C200 394 400 400 820 397', 1.4, GLOW, .3) });
  near += [30, 130, 250, 340, 470, 560, 690, 760].map((x, i) => wrap(x, X => L(`M${X} 356l-4 -12M${X + 4} 356l1 -14M${X + 8} 356l5 -10`, 3, '#0c0716') + (i % 3 ? '' : glow(X + 4, 342, 1.4)), 20)).join('');
  near += [80, 205, 415, 590, 735].map(x => wrap(x, X => deadFlower(X, 362), 10)).join('');
  near += wrap(300, X => S(`M${X - 22} 364C${X - 24} 340 ${X - 8} 328 ${X + 4} 330C${X + 20} 332 ${X + 26} 346 ${X + 22} 364Z`, '#2a2240', { s: 6, lc: '#4a3e6a', in: L(`M${X - 10} 344L${X - 2} 352L${X + 8} 342`, 1.6, GLOW, .5) }) + S(`M${X - 4} 340h8v14h-8Z`, VOID, { w: 2, s: 1 }) + glow(X, 336, 2.4), 30);
  near += F(fluff(400, 372, 440, 16, 16, .2), '#c8a8ff', .1);
  const front = [60, 330, 560].map(x => wrap(x, X => {
    const d1 = `M${X - 40} 430C${X - 30} 400 ${X - 14} 388 ${X} 392`, d2 = `M${X + 36} 430C${X + 26} 404 ${X + 12} 396 ${X - 2} 402`;
    return briar(d1, 7) + briar(d2, 6) + thorn(X - 26, 404, -50, 16) + thorn(X + 22, 410, 46, 14) + thorn(X - 8, 392, -10, 12) + glow(X, 392, 2);
  }, 50)).join('') +
    [[250, 300], [560, 280], [700, 320], [150, 260], [430, 230], [480, 330]].map(([x, y], i) => wrap(x, X => glow(X, y, i % 2 ? 2.2 : 1.5, i % 3 ? GLOW : TEAL), 12)).join('') +
    F(fluff(200, 414, 160, 14, 9, .2), '#9d6bff', .14) + F(fluff(640, 418, 180, 14, 9, .2), '#9d6bff', .12);
  return { W, H, ground: 384, layers: [{ svg: sky, sp: .04 }, { svg: far, sp: .15 }, { svg: mid, sp: .45 }, { svg: near, sp: 1 }, { svg: front, sp: 1.35 }] };
}

const ringThorns = (rx, ry, n, h, off = 0) => Array.from({ length: n }, (_, i) => { const a = (i + off) / n * Math.PI * 2, x = n1(Math.cos(a) * rx), y = n1(Math.sin(a) * ry); return thorn(x, y, n1(a * 180 / Math.PI + 90), h); }).join('');
const fx = {
  hThorn: aura(0, 0, 36, GHOST, GLOW) + S('M28 0L-6 -12C-30 -12 -60 -9 -100 -5L-100 5C-60 9 -30 12 -6 12Z', BRI, { w: 3, s: 3, lc: BRIL, sc: VOID, in: L('M18 0L-90 0', 1.6, GLOW, .8) }) +
    thorn(-30, -10, -60, 16) + thorn(-56, 8, -120, 16) + thorn(-80, -6, -60, 13) + S('M28 0L8 -14L3 0L8 14Z', BONE, { w: 2.5, s: 2, lc: '#fff' }) + glow(-2, 0, 3) + F(fluff(-100, 0, 14, 8, 6, .3), GLOW, .35),
  hBramble: aura(0, 0, 80, '#c8a8ff', '#2a1a48') + S('M-66 4C-62 -8 -30 -12 0 -10C34 -12 62 -8 66 2C62 12 30 14 0 13C-32 14 -62 12 -66 4Z', VOID, { w: 3.5, s: 3, lc: BRIM, sc: VOID, in: F(E(0, 2, 40, 6), GLOW, .45) }) +
    [[-50, 4, -40, 28], [-30, 0, -14, 38], [-8, 2, 8, 46], [14, 0, -8, 36], [36, 2, 24, 38], [56, 4, 44, 26]].map(([x, y, a, h]) => thorn(x, y, a, h)).join('') +
    briar('M-60 6C-30 -4 20 -4 60 6', 4) + glow(-20, -8, 2.2) + glow(28, -10, 2.2, TEAL) + glow(4, -20, 1.8),
  hBriarShield: `<g opacity=".9">${F(E(0, 0, 108, 122), '#2a1a48', .28)}${aura(0, 0, 118, '#c8a8ff', '#2a1a48')}${L(E(0, 0, 108, 122), 12, O, .85)}${L(E(0, 0, 108, 122), 7, BRI)}${L(E(0, 0, 108, 122), 2.2, GLOW)}` +
    briar('M-100 -40C-60 -110 60 -110 100 -40', 4) + briar('M-104 30C-70 110 70 110 104 30', 4) + ringThorns(108, 122, 16, 20) +
    Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 + .3; return glow(n1(Math.cos(a) * 108), n1(Math.sin(a) * 122), 3.4); }).join('') + `</g>`
};

const shake = (t0, t1, n, a) => Array.from({ length: n }, (_, i) => k(t0 + (t1 - t0) * i / n, { x: i % 2 ? a : -a }));
const gore = { d: .9, hit: .5, t: { head: [k(0), k(.28, { r: 16, y: -6 }), k(.5, { r: -28, x: -20, y: 10 }, 'o'), k(.9)], antlers: [k(0), k(.28, { r: 4 }), k(.5, { r: -8 }), k(.9)], root: [k(0), k(.28, { x: 10 }), k(.5, { x: -20 }), k(.9)], legsF: [k(0), k(.5, { r: -12 }), k(.9)], eyes: [k(0), k(.45, { sx: 1.3, sy: 1.3 }), k(.9)], jaw: [k(0), k(.5, { r: 14 }), k(.9)] } };
const anims = {
  thornshade: () => ({
    idle: { d: 2.6, loop: 1, t: { root: [k(0), k(1.3, { y: 3, sy: .99 }), k(2.6)], shroud: [k(0, { sx: 1, sy: 1 }), k(1.3, { sx: 1.06, sy: 1.04, a: .85 }), k(2.6)], head: [k(0, { r: -2 }), k(1.3, { r: 3, y: 3 }), k(2.6, { r: -2 })], antlers: [k(0, { r: -1 }), k(1.3, { r: 2 }), k(2.6, { r: -1 })], core: [k(0), k(.65, { sx: 1.1, sy: 1.1 }), k(1.3), k(1.95, { sx: 1.1, sy: 1.1 }), k(2.6)], eyes: [k(0), k(1.9), k(2, { sy: .15 }), k(2.1), k(2.6)], tail: [k(0, { r: -6 }), k(1.3, { r: 6 }), k(2.6, { r: -6 })], motes: [k(0), k(1.3, { y: -8, a: .6 }), k(2.6)], jaw: [k(0), k(1.3, { r: 4 }), k(2.6)] } },
    enter: { d: 2.8, t: { root: [k(0, { a: 0, x: 140, sx: .9 }), k(.4, { a: .6, x: 100 }), k(1.2, { x: 0, a: 1, sx: 1 }, 'o'), k(1.4)], shroud: [k(0, { sx: .3, sy: .3, a: 0 }), k(1, { sx: .8, sy: .8, a: .6 }), k(1.6, { sx: 1.3, sy: 1.25, a: 1 }, 'o'), k(2.8)], legsF: [k(0), k(.3, { r: -14 }), k(.55, { r: 12 }), k(.8, { r: -14 }), k(1.1)], legFB: [k(0), k(.3, { r: 12 }), k(.55, { r: -14 }), k(.8, { r: 12 }), k(1.1)], hind: [k(0), k(.3, { r: 12 }), k(.55, { r: -14 }), k(.8, { r: 12 }), k(1.1)], legHB: [k(0), k(.3, { r: -14 }), k(.55, { r: 12 }), k(.8, { r: -14 }), k(1.1)], head: [k(0), k(1.4), k(1.8, { r: 24, y: -18 }, 'o'), k(2.4, { r: 24, y: -18 }), k(2.8)], antlers: [k(0), k(1.8, { sx: 1.1, sy: 1.1 }, 'o'), k(2.8)], jaw: [k(0), k(1.7), k(1.9, { r: 26 }), k(2.4, { r: 26 }), k(2.8)], eyes: [k(0, { a: 0 }), k(1.6, { a: 0 }), k(1.8, { a: 1, sx: 1.6, sy: 1.6 }), k(2.3)], core: [k(0, { sx: .3, sy: .3, a: .3 }), k(1.6, { sx: .4, sy: .4 }), k(1.9, { sx: 1.5, sy: 1.5, a: 1 }, 'o'), k(2.4)], motes: [k(0, { a: 0 }), k(1.4, { a: 0 }), k(2, { a: 1, y: -10 }), k(2.8)] } },
    gore,
    attack: gore,
    impale: { d: 1.6, hit: 1.05, t: { root: [k(0), k(.6, { r: 12, y: -22, x: 14 }, 'o'), k(.9, { r: 14, y: -26, x: 16 }), k(1.05, { r: -6, y: 8, x: -30, sy: .94 }, 'i'), k(1.3, { r: -2, x: -20 }), k(1.6)], legsF: [k(0), k(.6, { r: 36, y: -12 }), k(.9, { r: 40, y: -14 }), k(1.05, { r: -14 }, 'i'), k(1.6)], legFB: [k(0), k(.6, { r: 30, y: -10 }), k(.9, { r: 32, y: -10 }), k(1.05, { r: -8 }, 'i'), k(1.6)], head: [k(0), k(.6, { r: 22, y: -12 }), k(.9, { r: 26, y: -14 }), k(1.05, { r: -34, x: -24, y: 18 }, 'i'), k(1.3, { r: -30, x: -22, y: 16 }), k(1.6)], antlers: [k(0), k(.6, { sx: 1.08, sy: 1.08 }), k(1.05, { r: -10 }), k(1.6)], eyes: [k(0), k(.6, { sx: 1.4, sy: 1.4 }), k(1.3, { sx: 1.4, sy: 1.4 }), k(1.6)], core: [k(0), k(.8, { sx: 1.3, sy: 1.3 }, 'o'), k(1.1), k(1.6)], shroud: [k(0), k(.9, { sx: 1.15, sy: 1.15 }), k(1.1, { sx: 1.3, sy: 1.1, x: -20 }), k(1.6)], jaw: [k(0), k(.9, { r: 18 }), k(1.1), k(1.6)] } },
    thornfall: { d: 1.3, hit: .7, t: { head: [k(0), k(.4, { r: 26, y: -20 }, 'o'), k(1, { r: 26, y: -20 }), k(1.3)], antlers: [k(0), k(.4, { sx: 1.14, sy: 1.14 }, 'o'), k(.6, { sx: 1.08, sy: 1.08 }), k(.8, { sx: 1.14, sy: 1.14 }), k(1, { sx: 1.1, sy: 1.1 }), k(1.3)], core: [k(0), k(.5, { sx: 1.3, sy: 1.3 }, 'o'), k(1.3)], eyes: [k(0), k(.4, { sx: 1.35, sy: 1.35 }), k(1, { sx: 1.35, sy: 1.35 }), k(1.3)], root: [k(0), k(.4, { y: -6 }), k(.7, { y: 2, sy: .97 }), k(1.3)], legsF: [k(0), k(.4, { r: 16, y: -6 }), k(.7), k(1.3)], shroud: [k(0), k(.5, { sx: 1.2, sy: 1.2 }, 'o'), k(1.3)], motes: [k(0), k(.5, { y: -20, sx: 1.2, sy: 1.2 }), k(1.3)], jaw: [k(0), k(.4, { r: 24 }), k(1, { r: 24 }), k(1.3)] } },
    roar: { d: 1.5, hit: .6, t: { head: [k(0), k(.3, { r: -6, y: 4 }), k(.6, { r: 28, y: -18 }, 'o'), k(1.2, { r: 28, y: -18 }), k(1.5)], jaw: [k(0), k(.5, { r: 30 }), k(1.2, { r: 30 }), k(1.5)], antlers: [k(0), k(.6, { sx: 1.12, sy: 1.12 }), k(1.2, { sx: 1.12, sy: 1.12 }), k(1.5)], root: [k(0), ...shake(.6, 1.2, 7, 3), k(1.5)], core: [k(0), k(.6, { sx: 1.3, sy: 1.3 }), k(1.2, { sx: 1.3, sy: 1.3 }), k(1.5)], shroud: [k(0), k(.6, { sx: 1.3, sy: 1.25 }, 'o'), k(1.2, { sx: 1.25, sy: 1.2 }), k(1.5)], eyes: [k(0), k(.6, { sx: 1.4, sy: 1.4 }), k(1.2, { sx: 1.4, sy: 1.4 }), k(1.5)] } },
    call: { d: 1.4, hit: .6, t: { head: [k(0), k(.4, { r: 16, y: -10 }), k(.6, { r: 8 }), k(.8, { r: 16, y: -10 }), k(1.4)], legsF: [k(0), k(.3, { r: 20, y: -6 }), k(.5), k(.7, { r: 20, y: -6 }), k(.9), k(1.4)], jaw: [k(0), k(.4, { r: 20 }), k(1, { r: 20 }), k(1.4)], antlers: [k(0), k(.4, { sx: 1.08, sy: 1.08 }), k(1, { sx: 1.08, sy: 1.08 }), k(1.4)], shroud: [k(0), k(.5, { sx: 1.15, sy: 1.15 }), k(1.4)] } },
    hit: { d: .4, t: { root: [k(0), k(.08, { x: 8 }, 'o'), k(.4)], head: [k(0), k(.08, { r: 8 }), k(.4)], core: [k(0), k(.08, { sx: .8, sy: .8 }), k(.4)] } },
    death: { d: 2.8, hold: 1, t: { root: [k(0), ...shake(.1, .9, 8, 4), k(1, { r: -4, y: -10 }), k(1.8, { r: 8, y: 24, sy: .85 }, 'i'), k(2.8, { r: 10, y: 70, sy: .5, a: 0 }, 'i')], head: [k(0), k(.4, { r: 18, y: -14 }), k(1, { r: 22, y: -16 }), k(1.8, { r: -30, y: 34 }, 'i')], antlers: [k(0), k(.8, { y: -16, r: -6 }, 'o'), k(1.8, { y: -50, r: -30, a: 0 })], eyes: [k(0), k(.4, { sx: 1.6, sy: 1.6 }), k(1, { sx: 1.4, sy: .2 }), k(1.3, { a: 0 })], core: [k(0), k(.5, { sx: 1.6, sy: 1.6 }, 'o'), k(1.2, { sx: 2.4, sy: 2.4, a: .7 }), k(1.8, { sx: .2, sy: .2, a: 0 })], shroud: [k(0), k(.6, { sx: 1.4, sy: 1.4 }, 'o'), k(2, { sx: .4, sy: .2, a: 0 })], motes: [k(0), k(1, { y: -40, a: .6 }), k(2, { y: -90, a: 0 })], legsF: [k(0), k(1.6, { r: -22 })], legFB: [k(0), k(1.6, { r: -16 })], hind: [k(0), k(1.6, { r: 22 })], legHB: [k(0), k(1.6, { r: 16 })], jaw: [k(0), k(.4, { r: 30 }), k(2, { r: 34 })] } }
  })
};

return { monsters: {}, bosses: { thornshade }, bg: bgDimWood, anims, fx };
})();
