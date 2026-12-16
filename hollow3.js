const ArtH3 = (() => {
const { S, E, F, L, P, G, N, fluff, star, aura, sparkle, k, n1 } = Art.h;
const { O, dk, lt } = Art;
const VOID = '#0c0716', DEEP = '#1a1030', IND = '#2a1a48', GLOW = '#9d6bff', PALE = '#c8a8ff', GHOST = '#eae0ff', TEAL = '#5ae0c8';
const GL = '#1e1630', GLL = '#5a4a90', EDGE = '#b8a8ff', MASK = '#d8d0ec';

const crack = (d, w = 2) => L(d, w + 3, GLOW, .35) + L(d, w, PALE) + L(d, w * .35, GHOST, .9);
const mote = (x, y, r) => F(E(x, y, r * 2.6), GLOW, .22) + F(star(x, y, r * 1.4, r * .35, 4, 0), GHOST, .9);
const glint = (x, y, r) => sparkle(x, y, r, GHOST) + F(E(x, y, r * .3), '#fff');
const shard = (x, y, h, w, r = 0, c = GL) => G(`rotate(${r} ${x} ${y})`, S(`M${x - w} ${y}L${n1(x - w * .2)} ${y - h}L${x + w} ${y}Z`, c, { w: 3, s: 3, l: 1.2, lc: GLL, sc: VOID, in: L(`M${n1(x - w * .2)} ${y - h + 4}L${n1(x + w * .1)} ${y - 3}`, 1.6, EDGE, .8) }));
const glassLeg = (pts, w, c = GL) => {
  const d = 'M' + pts.map(p => p.join(' ')).join('L');
  const tip = pts[pts.length - 1], pre = pts[pts.length - 2], ang = Math.atan2(tip[1] - pre[1], tip[0] - pre[0]) * 180 / Math.PI;
  return L(d, w + 7, O) + L(d, w, c) + L(d, w * .32, GLL, .9) + L(d, 1.2, EDGE, .6) +
    pts.slice(1, -1).map(([x, y]) => F(E(x, y, w * .75), O) + F(E(x, y, w * .55), c) + F(E(x, y, w * .3), GLOW, .9) + F(E(x - 1, y - 1, w * .12), GHOST)).join('') +
    G(`rotate(${n1(ang - 90)} ${tip[0]} ${tip[1]})`, S(`M${tip[0] - w * .55} ${tip[1] - 6}L${tip[0]} ${tip[1] + w * 1.6}L${tip[0] + w * .55} ${tip[1] - 6}Z`, EDGE, { w: 2.5, s: 2, l: 1, lc: GHOST, sc: GLOW }));
};
const mirrorPane = (x, y, w, h, c = VOID) => {
  const d = `M${x - w} ${y}V${y - h + w}C${x - w} ${y - h - w * .3} ${x + w} ${y - h - w * .3} ${x + w} ${y - h + w}V${y}Z`;
  const id = 'm' + Math.random().toString(36).slice(2, 7);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${IND}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${DEEP}"/></linearGradient></defs>` +
    L(d, 10, O) + L(d, 6, '#3a2a5a') + L(d, 2, EDGE, .5) + `<path d="${d}" fill="url(#${id})"/>` +
    L(`M${x - w * .6} ${y - h * .2}L${x - w * .1} ${y - h * .7}M${x - w * .3} ${y - h * .1}L${x + w * .2} ${y - h * .55}`, 2, GHOST, .16);
};

function glasswidow() {
  const back = dk(GL, .25);
  const legsB = [[[130, 200], [72, 118], [4, 286]], [[146, 206], [112, 146], [80, 288]], [[172, 206], [234, 132], [298, 288]], [[186, 200], [276, 100], [356, 286]]].map(p => glassLeg(p, 9, back)).join('');
  const legsF = [[[134, 216], [80, 166], [36, 292]], [[156, 220], [196, 172], [232, 292]], [[174, 214], [258, 150], [326, 292]]].map(p => glassLeg(p, 11)).join('');
  const facets = [[196, 150, 226, 128, 256, 152, 226, 172], [196, 150, 226, 172, 206, 202, 178, 178], [256, 152, 282, 180, 256, 208, 226, 172], [226, 172, 256, 208, 226, 226, 206, 202]]
    .map((q, i) => F(`M${q[0]} ${q[1]}L${q[2]} ${q[3]}L${q[4]} ${q[5]}L${q[6]} ${q[7]}Z`, i % 2 ? '#2a2050' : '#141026', .9) + L(`M${q[0]} ${q[1]}L${q[2]} ${q[3]}L${q[4]} ${q[5]}L${q[6]} ${q[7]}Z`, 1.4, EDGE, .45)).join('');
  const sig = aura(226, 178, 40, GHOST, GLOW) + S('M212 152L240 152L230 176L240 204L212 204L222 176Z', PALE, { w: 3, s: 2, l: 1, lc: GHOST, sc: GLOW, in: F(E(226, 176, 4, 10), '#fff') });
  const crownShards = [[-46, 52, -40], [-26, 66, -20], [0, 80, 0], [26, 66, 20], [46, 52, 40]].map(([dx, h, r]) => shard(108 + dx * .55, 56, h, 7, r, '#2a1e4a')).join('');
  const blade = (x, y, dir, len) => S(`M${x} ${y - 7}C${x + dir * len * .4} ${y - 18} ${x + dir * len * .8} ${y - 8} ${x + dir * len} ${y + 22}C${x + dir * len * .7} ${y + 6} ${x + dir * len * .35} ${y + 8} ${x} ${y + 7}Z`, GL, { w: 4, s: 4, lc: EDGE, sc: VOID, in: L(`M${x + dir * 6} ${y - 2}C${x + dir * len * .4} ${y - 10} ${x + dir * len * .75} ${y - 2} ${x + dir * len * .95} ${y + 16}`, 2, GHOST, .85) + crack(`M${x + dir * len * .3} ${y - 6}L${x + dir * len * .45} ${y + 4}L${x + dir * len * .5} ${y - 4}`, 1) });
  const cocoon = `<g opacity=".94">${aura(170, 214, 150, PALE, GLOW)}` +
    S('M170 66C232 92 262 160 262 214C262 262 228 292 170 292C112 292 78 262 78 214C78 160 108 92 170 66Z', GL, { s: 10, lc: GLL, sc: VOID, in:
      [[170, 70, 120, 140], [170, 70, 222, 140], [120, 140, 170, 210], [222, 140, 170, 210], [120, 140, 84, 230], [222, 140, 258, 230], [170, 210, 120, 290], [170, 210, 222, 290], [84, 230, 120, 290], [258, 230, 222, 290]]
        .map(([a, b, c, d]) => L(`M${a} ${b}L${c} ${d}`, 2.4, EDGE, .7)).join('') +
      F('M170 70L222 140L170 210Z', '#3a2e6a', .55) + F('M120 140L170 210L84 230Z', '#2a2050', .6) + F('M258 230L222 290L170 210Z', '#342a60', .5) +
      F(E(144, 120, 10, 30), GHOST, .22) + aura(170, 200, 34, GHOST, GLOW) + crack('M150 170L166 196L156 220L172 248', 1.6) }) +
    [[96, 160, -30], [244, 160, 30], [130, 96, -14], [212, 96, 14], [170, 70, 0]].map(([x, y, r]) => shard(x, y, 46, 9, r, '#241a42')).join('') + `</g>`;
  return {
    k: 'boss', box: [-40, -80, 400, 380], root: N('root', [150, 290], '', [
      N('glow', [170, 180], aura(170, 170, 200, PALE, GLOW) + F(E(170, 290, 170, 16), VOID, .6), [], -1),
      N('legsB', [160, 206], legsB, [], -1),
      N('abdomen', [196, 186], S('M184 140C204 112 262 110 286 140C306 166 304 206 280 224C256 242 210 240 190 220C170 200 168 162 184 140Z', GL, { s: 10, lc: GLL, sc: VOID, in: facets + F(E(224, 128, 30, 8), GHOST, .14) }) + sig +
        [[206, 128, -24], [232, 118, -4], [258, 124, 18], [280, 140, 40]].map(([x, y, r]) => shard(x, y + 6, 30, 7, r, '#2a1e4a')).join(''), [], -1),
      N('armB', [178, 176], glassLeg([[178, 176], [214, 110], [246, 70]], 10, back), [
        N('bladeB', [246, 70], G('rotate(-70 246 70)', blade(246, 70, 1, 70)))
      ], -1),
      N('body', [150, 206], S('M98 206C96 182 124 168 154 170C186 172 206 186 204 208C202 228 180 236 152 236C122 236 100 228 98 206Z', GL, {
        s: 8, lc: GLL, sc: VOID, in: L('M112 200L140 184L170 186L194 202M120 222L150 210L184 218', 2, EDGE, .55) + F(E(140, 184, 22, 5), GHOST, .12) + crack('M150 214L162 226', 1.2)
      }), []),
      N('legsF', [156, 216], legsF),
      N('torso', [124, 192], S('M108 196C100 170 98 140 106 118C112 106 132 106 136 118C142 140 142 170 134 196Z', '#241a40', { s: 6, lc: GLL, sc: VOID, in:
        L('M110 132C118 140 126 140 134 132M108 150C118 160 128 160 136 150M108 168C118 176 128 176 136 168', 2, EDGE, .5) + aura(122, 150, 20, GHOST, GLOW) + S('M116 140L128 140L124 150L128 160L116 160L120 150Z', PALE, { w: 2, s: 1, l: .6, lc: GHOST, sc: GLOW }) }) +
        S('M104 122C96 116 88 118 82 126C78 134 82 140 90 140L106 132Z', '#2a1e4a', { w: 3, s: 2, lc: GLL }) + S('M138 122C146 116 154 118 160 126C164 134 160 140 152 140L136 132Z', '#2a1e4a', { w: 3, s: 2, lc: GLL }), [
        N('handL', [86, 134], L('M86 134C80 150 88 166 102 170', 9, O) + L('M86 134C80 150 88 166 102 170', 5, '#2a1e4a') + S(E(104, 170, 7, 5), MASK, { w: 2.5, s: 2 })),
        N('head', [120, 112], '', [
          N('veil', [120, 84], S('M98 74C84 110 80 160 92 196L110 192C102 150 104 112 116 84Z', '#120c22', { w: 3, s: 3, lc: '#2a1e4a' }) + S('M140 74C156 110 162 150 156 182L142 180C144 146 138 112 126 84Z', '#120c22', { w: 3, s: 3, lc: '#2a1e4a' }), [], -1),
          N('crown', [108, 56], aura(108, 30, 50, PALE, GLOW) + crownShards, [], -1),
          N('mask', [112, 80], S('M94 80C92 58 104 46 116 46C130 46 140 58 138 80C136 100 126 112 116 112C104 112 96 100 94 80Z', MASK, { s: 5, lc: '#fff', sc: '#8a80a8', in:
            L('M116 46L112 64L120 74L110 92L116 112', 2.2, '#3a2a5a') + L('M120 74L132 66', 1.6, '#3a2a5a') + F(E(104, 60, 8, 4), '#fff', .5) }) +
            L('M102 110C100 122 104 132 110 140M128 110C132 122 128 132 122 140', 5, O) + L('M102 110C100 122 104 132 110 140M128 110C132 122 128 132 122 140', 2.5, '#2a1e4a'), [
            N('eyes', [114, 76], aura(104, 78, 14, GHOST, GLOW) + aura(126, 76, 14, GHOST, GLOW) + F('M98 78C100 72 108 72 110 78C106 82 102 82 98 78Z', VOID) + F('M120 76C122 70 130 70 132 76C128 80 124 80 120 76Z', VOID) +
              F(E(104, 77, 2.4), PALE) + F(E(126, 75, 2.4), PALE) + [[104, 54], [112, 52], [120, 52], [128, 54], [108, 58], [124, 58]].map(([x, y]) => F(E(x, y, 1.8), GLOW) + F(E(x - .4, y - .4, .6), '#fff')).join('')),
            N('jaw', [116, 100], S('M106 98C108 106 112 110 116 110C120 110 124 106 126 98C120 102 112 102 106 98Z', '#b8b0d0', { w: 2.5, s: 2 }) + F(E(116, 102, 6, 2), VOID))
          ])
        ])
      ]),
      N('armF', [116, 188], glassLeg([[116, 188], [74, 118], [40, 96]], 11), [
        N('blade', [40, 96], G('rotate(110 40 96)', blade(40, 96, 1, 92)) + aura(40, 96, 16, GHOST, GLOW))
      ]),
      N('cocoon', [170, 250], cocoon)
    ])
  };
}

function bgMirror() {
  const W = 800, H = 420;
  const wrap = (x, f, m = 120) => f(x) + (x < m ? f(x + W) : '') + (x > W - m ? f(x - W) : '');
  const id = 'b' + Math.random().toString(36).slice(2, 7);
  const recol = (s, c) => s.replace(new RegExp(O, 'g'), c);
  const sky = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05030b"/><stop offset=".45" stop-color="${DEEP}"/><stop offset=".85" stop-color="${IND}"/><stop offset="1" stop-color="#3a2a64"/></linearGradient></defs><path d="M0 0H${W}V${H}H0Z" fill="url(#${id})"/>` +
    [100, 300, 500, 700].map(x => wrap(x, X => recol(L(`M${X - 100} 0C${X - 100} 60 ${X - 40} 110 ${X} 120C${X + 40} 110 ${X + 100} 60 ${X + 100} 0`, 10, '#140c26') + L(`M${X - 100} 0C${X - 100} 60 ${X - 40} 110 ${X} 120C${X + 40} 110 ${X + 100} 60 ${X + 100} 0`, 2, GLOW, .25), '#0a0614'), 110)).join('') +
    [[200, 40], [600, 30]].map(([x, y]) => wrap(x, X => L(`M${X} 0V${y}`, 2, '#3a2a5a') + aura(X, y + 30, 50, PALE, GLOW) + [-30, -15, 0, 15, 30].map((d, i) => shard(X + d, y + 46 + (i % 2) * 10, -(30 + (i % 3) * 10), 5, 180, '#2a1e4a')).join('') + F(E(X, y + 20, 22, 6), '#3a2a5a'), 60)).join('') +
    Array.from({ length: 30 }, (_, i) => { const x = (i * 137) % W, y = (i * 71) % 240 + 20; return wrap(x, X => i % 3 ? F(E(X, y, i % 4 ? 1.4 : 2.2), i % 5 ? PALE : TEAL, .7) : glint(X, y, 3), 6); }).join('');
  const arch = (X, base, w, h, col, oc) => recol(S(`M${X - w - 14} ${base}V${base - h + w}C${X - w - 14} ${base - h - w * .7} ${X + w + 14} ${base - h - w * .7} ${X + w + 14} ${base - h + w}V${base}Z`, col, { w: 3, s: 6, lc: '#3a2a5a' }), oc) + mirrorPane(X, base - 8, w, h - 16);
  const far = [60, 200, 340, 480, 620, 760].map((x, i) => wrap(x, X => arch(X, 300, 36, 170 + (i % 2) * 20, '#1a1030', '#0a0614') +
    crack(`M${X - 10 + (i % 3) * 6} ${150 + i * 6}L${X + 4} ${190 + i * 4}L${X - 6} ${220}L${X + 12} ${250}`, 1) +
    (i % 2 ? aura(X, 200, 30, GHOST, GLOW) : ''), 80)).join('') +
    S(`M-20 300C200 290 600 294 820 300V340H-20Z`, '#140c26', { w: 3, s: 5, lc: '#2a1e4a' });
  const bigMirror = X => aura(X, 210, 120, PALE, GLOW) + recol(S(`M${X - 80} 340V170C${X - 80} 100 ${X + 80} 100 ${X + 80} 170V340Z`, '#241a40', { w: 4, s: 8, lc: GLL }), '#0a0614') +
    mirrorPane(X, 330, 62, 200, '#0c0820') + F(`M${X - 20} 330C${X - 22} 290 ${X - 30} 250 ${X - 8} 220C${X - 20} 210 ${X - 18} 190 ${X} 186C${X + 18} 190 ${X + 20} 210 ${X + 8} 220C${X + 30} 250 ${X + 22} 290 ${X + 20} 330Z`, '#000', .5) +
    crack(`M${X - 50} 200L${X - 20} 240L${X + 10} 226L${X + 40} 270L${X + 56} 300M${X - 20} 240L${X - 36} 300M${X + 10} 226L${X + 20} 170`, 1.6) +
    [[-60, 316, -20], [56, 318, 24], [-30, 330, -8], [30, 332, 10]].map(([dx, y, r]) => shard(X + dx, y, 26, 8, r, '#2a1e4a')).join('');
  const brokenStand = (X, b, h) => recol(S(`M${X - 30} ${b}V${b - h}L${X - 18} ${b - h - 22}L${X + 4} ${b - h - 8}L${X + 22} ${b - h - 30}L${X + 30} ${b - h}V${b}Z`, '#2a1e4a', { w: 3, s: 5, lc: GLL }), '#0a0614') +
    mirrorPane(X, b - 6, 22, h - 10, '#0e0a1e') + L(`M${X - 18} ${b - h - 22}L${X + 4} ${b - h - 8}L${X + 22} ${b - h - 30}`, 2, EDGE, .7) + L(`M${X} ${b}V${b + 24}M${X - 16} ${b + 24}H${X + 16}`, 5, '#1a1030');
  const crystal = (X, b, s) => [[-14, 40, -16], [0, 64, 0], [14, 46, 14], [-24, 26, -30], [24, 30, 28]].map(([dx, h, r]) => shard(X + dx * s, b, h * s, 8 * s, r, '#1e1630')).join('') + aura(X, b - 30 * s, 26 * s, GHOST, GLOW);
  const mid = [90, 250, 570, 720].map((x, i) => wrap(x, X => brokenStand(X, 330 + (i % 2) * 6, 90 + (i % 3) * 20), 60)).join('') +
    wrap(420, X => bigMirror(X), 100) +
    [[170, 350, .9], [330, 354, .7], [520, 352, .8], [660, 356, 1]].map(([x, b, s]) => wrap(x, X => crystal(X, b, s), 40)).join('');
  const fid = 'f' + Math.random().toString(36).slice(2, 7);
  let near = `<defs><linearGradient id="${fid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1e4a"/><stop offset=".3" stop-color="#140c26"/><stop offset="1" stop-color="#07040e"/></linearGradient></defs>` +
    L('M-20 354C200 348 600 350 820 354', 8, O) + `<path d="M-20 354C200 348 600 350 820 354V440H-20Z" fill="url(#${fid})"/>` + L('M-20 354C200 348 600 350 820 354', 2.5, EDGE, .6) +
    [380, 396, 414].map((y, i) => L(`M-20 ${y}H820`, 1.2, PALE, .14 - i * .03)).join('') +
    [[40, 0], [200, 1], [360, 0], [520, 1], [680, 0]].map(([x, f]) => wrap(x, X => F(`M${X - 30} 358L${X - 8} 358L${X + 40} 440L${X + 10} 440Z`, GHOST, .05 + f * .03), 50)).join('') +
    crack('M-20 392C100 386 160 402 260 394C330 388 380 404 470 396M560 400C620 390 700 404 820 394', 1.4) + crack('M260 394L290 420M470 396L452 424', 1);
  near += [[60, 360], [150, 362], [300, 358], [450, 362], [610, 360], [760, 362]].map(([x, y], i) => wrap(x, X => shard(X, y + 4, 14 + (i % 3) * 6, 5, (i % 2 ? 1 : -1) * (20 + i * 7), '#2a1e4a') + (i % 2 ? glint(X + 4, y - 10, 3) : ''), 20)).join('');
  near += [130, 410, 690].map(x => wrap(x, X => mote(X, 330, 2), 10)).join('');
  const front = [[40, 1], [320, .8], [600, 1.1]].map(([x, s]) => wrap(x, X => [[-20, 40, -14], [0, 64, 4], [22, 36, 22]].map(([dx, h, r]) => shard(X + dx * s, 424, h * s, 11 * s, r, '#140c26')).join('') + glint(X + 4, 424 - 60 * s, 4), 40)).join('') +
    [[250, 300], [560, 270], [700, 320], [150, 250], [430, 220], [480, 320]].map(([x, y], i) => wrap(x, X => mote(X, y, i % 2 ? 2.4 : 1.6), 12)).join('');
  return { W, H, ground: 384, layers: [{ svg: sky, sp: .04 }, { svg: far, sp: .15 }, { svg: mid, sp: .45 }, { svg: near, sp: 1 }, { svg: front, sp: 1.35 }] };
}

const fx = {
  hShard: aura(0, 0, 30, GHOST, GLOW) + S('M14 0L-20 -10L-92 0L-20 10Z', GL, { w: 3, s: 3, lc: EDGE, sc: VOID, in: L('M10 0L-80 0', 1.6, GHOST, .9) }) + S('M18 0L2 -8L-14 0L2 8Z', PALE, { w: 2.5, s: 2, lc: GHOST, sc: GLOW }) +
    L('M-40 -4L-110 -8M-50 4L-120 10', 2, PALE, .5) + glint(-30, -12, 4) + glint(-70, 10, 3),
  hGlassPool: aura(0, 0, 90, PALE, GLOW) + S('M-70 4C-66 -10 -30 -14 0 -12C34 -14 66 -10 70 2C66 12 30 14 0 13C-32 14 -66 12 -70 4Z', '#140c26', { w: 3.5, s: 4, lc: GLL, sc: VOID, in: F(E(0, 0, 44, 6), GLOW, .45) + crack('M-50 2L-20 -4L0 4L30 -2L54 2', 1.2) }) +
    [[-46, 2, -24], [-18, 0, -8], [10, 2, 10], [40, 0, 26], [-30, 4, 30], [26, 4, -20]].map(([x, y, r], i) => shard(x, y, 22 + (i % 3) * 8, 6, r, '#2a1e4a')).join('') + glint(-10, -24, 4) + glint(30, -16, 3),
  hMirrorShield: `<g opacity=".88">${F(E(0, 0, 112, 124), GLOW, .14)}` +
    Array.from({ length: 10 }, (_, i) => { const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2, p = a => `${n1(Math.cos(a) * 112)} ${n1(Math.sin(a) * 124)}`, q = a => `${n1(Math.cos(a) * 82)} ${n1(Math.sin(a) * 92)}`;
      return S(`M${p(a0)}L${p(a1)}L${q(a1)}L${q(a0)}Z`, i % 2 ? '#3a2e6a' : '#241a42', { w: 3, s: 3, lc: EDGE, sc: VOID }); }).join('') +
    L(E(0, 0, 112, 124), 3, GHOST, .7) + L(E(0, 0, 82, 92), 2, PALE, .6) +
    [[-60, -80], [70, -60], [-80, 40], [60, 80], [0, -110]].map(([x, y]) => glint(x, y, 6)).join('') + `</g>`
};

const hide = o => { for (const n in o) if (n !== 'shell' && !o[n].t.cocoon) o[n].t.cocoon = [k(0, { a: 0 }), k(o[n].d, { a: 0 })]; return o; };
const shake = (t0, t1, n, a) => Array.from({ length: n }, (_, i) => k(t0 + (t1 - t0) * i / n, { x: i % 2 ? a : -a }));
const curled = { legsF: { sy: .45, sx: .7, y: 30 }, legsB: { sy: .45, sx: .7, y: 30 }, armF: { r: -50, y: 30, sx: .6, sy: .6 }, armB: { r: 50, y: 30, sx: .6, sy: .6 }, torso: { r: 30, y: 40, sx: .8, sy: .7 }, abdomen: { x: -20, y: 20, sx: .8, sy: .8 }, body: { sy: .8, y: 20 } };

const anims = {
  glasswidow: () => hide({
    idle: { d: 2.4, loop: 1, t: { root: [k(0), k(1.2, { y: 3, sy: .99 }), k(2.4)], abdomen: [k(0), k(.6, { sx: 1.03, sy: 1.04 }), k(1.2), k(1.8, { sx: 1.03, sy: 1.04 }), k(2.4)], legsF: [k(0), k(.3, { x: 2 }), k(.6), k(1.5, { x: -2 }), k(1.8), k(2.4)], legsB: [k(0), k(.9, { x: -2 }), k(1.2), k(2.1, { x: 2 }), k(2.4)], torso: [k(0, { r: -2 }), k(1.2, { r: 3, y: 2 }), k(2.4, { r: -2 })], head: [k(0, { r: -3 }), k(1.2, { r: 4 }), k(2.4, { r: -3 })], armF: [k(0, { r: -4 }), k(1.2, { r: 6 }), k(2.4, { r: -4 })], armB: [k(0, { r: 4 }), k(1.2, { r: -6 }), k(2.4, { r: 4 })], crown: [k(0), k(.6, { sy: 1.06 }), k(1.2), k(1.8, { sy: 1.06 }), k(2.4)], glow: [k(0, { a: .8 }), k(1.2, { a: 1, sx: 1.05, sy: 1.05 }), k(2.4, { a: .8 })], eyes: [k(0), k(1.8), k(1.9, { sy: .15 }), k(2), k(2.4)], handL: [k(0), k(1.2, { r: 8 }), k(2.4)] } },
    enter: { d: 2.6, t: { root: [k(0, { y: -380 }), k(1, { y: -30 }, 'i'), k(1.2, { y: 10, sy: .9 }), k(1.4, { y: 0, sy: 1 }), k(2.6)], legsF: [k(0, { sy: .5, y: -20 }), k(1, { sy: .5, y: -20 }), k(1.3, { sy: 1.1 }, 'o'), k(1.5)], legsB: [k(0, { sy: .5, y: -20 }), k(1, { sy: .5, y: -20 }), k(1.3, { sy: 1.1 }, 'o'), k(1.5)], armF: [k(0, { r: -40 }), k(1.4, { r: -40 }), k(1.8, { r: 40, y: -20 }, 'o'), k(2.2, { r: 40, y: -20 }), k(2.6)], armB: [k(0, { r: 40 }), k(1.4, { r: 40 }), k(1.8, { r: -40, y: -20 }, 'o'), k(2.2, { r: -40, y: -20 }), k(2.6)], head: [k(0, { r: 20 }), k(1.4, { r: 20 }), k(1.8, { r: -10, y: -8 }), k(2.6)], eyes: [k(0, { a: 0 }), k(1.5, { a: 0 }), k(1.7, { a: 1, sx: 1.6, sy: 1.6 }), k(2.2)], crown: [k(0, { sx: .2, sy: .2, a: 0 }), k(1.6, { sx: .2, sy: .2, a: 0 }), k(2, { sx: 1.2, sy: 1.4, a: 1 }, 'o'), k(2.6)], glow: [k(0, { a: 0 }), k(1.4, { a: .3 }), k(2, { a: 1, sx: 1.3, sy: 1.3 }, 'o'), k(2.6)] } },
    stab: { d: .9, hit: .5, t: { armF: [k(0), k(.3, { r: 40, y: -16 }), k(.5, { r: -46, x: -24, y: 10 }, 'o'), k(.9)], blade: [k(0), k(.3, { r: 20 }), k(.5, { r: -16 }), k(.9)], torso: [k(0), k(.3, { r: 8 }), k(.5, { r: -10, x: -8 }), k(.9)], root: [k(0), k(.3, { x: 8 }), k(.5, { x: -16 }), k(.9)], head: [k(0), k(.5, { r: -8 }), k(.9)], legsF: [k(0), k(.5, { x: -6 }), k(.9)] } },
    attack: { d: .9, hit: .5, t: { armF: [k(0), k(.3, { r: 40, y: -16 }), k(.5, { r: -46, x: -24, y: 10 }, 'o'), k(.9)], root: [k(0), k(.3, { x: 8 }), k(.5, { x: -16 }), k(.9)] } },
    shatter: { d: 1.6, hit: 1, t: { armF: [k(0), k(.7, { r: 80, y: -30 }), k(1, { r: -60, x: -30, y: 20 }, 'i'), k(1.2, { r: -50, x: -24, y: 16 }), k(1.6)], armB: [k(0), k(.7, { r: -70, y: -30 }), k(1, { r: 40, y: 14 }, 'i'), k(1.2, { r: 34 }), k(1.6)], root: [k(0), k(.7, { y: -26, x: 12, sy: 1.05 }), k(1, { y: 8, x: -18, sy: .9 }, 'i'), k(1.2), k(1.6)], torso: [k(0), k(.7, { r: 14, y: -10 }), k(1, { r: -16, x: -10 }), k(1.6)], head: [k(0), k(.7, { r: 10, y: -8 }), k(1, { r: -12, y: 6 }), k(1.6)], jaw: [k(0), k(.7, { y: 6 }), k(1, { y: 2 }), k(1.6)], glow: [k(0), k(.7, { sx: 1.25, sy: 1.25 }, 'o'), k(1, { sx: .9, sy: .9 }), k(1.6)], abdomen: [k(0), k(.7, { sx: 1.08, sy: 1.1 }), k(1, { sx: .96, sy: .94 }), k(1.6)] } },
    shardrain: { d: 1.3, hit: .7, t: { armB: [k(0), k(.4, { r: -60, y: -20 }), k(1, { r: -60, y: -20 }), k(1.3)], armF: [k(0), k(.4, { r: 50, y: -20 }), k(1, { r: 50, y: -20 }), k(1.3)], abdomen: [k(0), k(.4, { sx: 1.12, sy: 1.14 }, 'o'), k(.7, { sx: .94, sy: .92 }), k(1, { sx: 1.05, sy: 1.05 }), k(1.3)], crown: [k(0), k(.5, { sx: 1.3, sy: 1.5 }, 'o'), k(1.3)], head: [k(0), k(.4, { r: 8, y: -12 }), k(1, { r: 8, y: -12 }), k(1.3)], glow: [k(0), k(.5, { sx: 1.3, sy: 1.3 }, 'o'), k(1.3)], eyes: [k(0), k(.4, { sx: 1.4, sy: 1.4 }), k(1, { sx: 1.4, sy: 1.4 }), k(1.3)] } },
    shell: { d: .5, hold: 1, t: { ...Object.fromEntries(Object.entries(curled).map(([n, v]) => [n, [k(0), k(.45, v, 'i')]])), cocoon: [k(0, { a: 0, sx: .3, sy: .3 }), k(.3, { a: .8, sx: .9, sy: .9 }), k(.5, { a: 1, sx: 1, sy: 1 }, 'o')] } },
    unshell: { d: .5, t: { ...Object.fromEntries(Object.entries(curled).map(([n, v]) => [n, [k(0, v), k(.5, {}, 'o')]])), cocoon: [k(0, { a: 1 }), k(.2, { a: .8, sx: 1.15, sy: 1.15 }), k(.4, { a: 0, sx: 1.4, sy: 1.4 })], glow: [k(0, { sx: 1.4, sy: 1.4 }), k(.5)] } },
    roar: { d: 1.6, hit: .6, t: { head: [k(0), k(.3, { r: 6, y: 4 }), k(.6, { r: -14, y: -14 }, 'o'), k(1.3, { r: -14, y: -14 }), k(1.6)], jaw: [k(0), k(.6, { y: 10 }, 'o'), k(1.3, { y: 10 }), k(1.6)], armF: [k(0), k(.6, { r: 50, y: -20 }), k(1.3, { r: 50, y: -20 }), k(1.6)], armB: [k(0), k(.6, { r: -50, y: -20 }), k(1.3, { r: -50, y: -20 }), k(1.6)], root: [k(0), ...shake(.6, 1.3, 8, 4), k(1.6)], legsF: [k(0), k(.6, { sy: 1.08 }), k(1.3, { sy: 1.08 }), k(1.6)], crown: [k(0), k(.6, { sx: 1.3, sy: 1.5 }, 'o'), k(1.3, { sx: 1.2, sy: 1.4 }), k(1.6)], glow: [k(0), k(.6, { sx: 1.35, sy: 1.35 }, 'o'), k(1.3, { sx: 1.35, sy: 1.35 }), k(1.6)], eyes: [k(0), k(.6, { sx: 1.4, sy: 1.4 }), k(1.3, { sx: 1.4, sy: 1.4 }), k(1.6)], torso: [k(0), k(.6, { r: -8, y: -6 }), k(1.3, { r: -8, y: -6 }), k(1.6)] } },
    call: { d: 1.4, hit: .6, t: { armF: [k(0), k(.4, { r: 40 }), k(.6, { r: 20 }), k(.8, { r: 40 }), k(1, { r: 20 }), k(1.4)], armB: [k(0), k(.4, { r: -40 }), k(.6, { r: -20 }), k(.8, { r: -40 }), k(1.4)], head: [k(0), k(.4, { y: -10 }), k(1, { y: -10 }), k(1.4)], abdomen: [k(0), k(.4, { sx: 1.1, sy: 1.1 }), k(.6), k(.8, { sx: 1.1, sy: 1.1 }), k(1.4)], eyes: [k(0), k(.4, { sx: 1.3, sy: 1.3 }), k(1, { sx: 1.3, sy: 1.3 }), k(1.4)] } },
    hit: { d: .4, t: { root: [k(0), k(.08, { x: 8, r: 2 }, 'o'), k(.4)], head: [k(0), k(.08, { r: 8 }), k(.4)], torso: [k(0), k(.08, { r: 5 }), k(.4)] } },
    death: { d: 2.8, hold: 1, t: { root: [k(0), ...shake(.1, 1, 10, 4), k(1.2, { y: -8 }), k(2, { y: 30, sy: .8 }, 'i'), k(2.8, { y: 90, sy: .4, a: 0 }, 'i')], legsF: [k(0), k(.6, { sy: .8 }), k(1.4, { sy: .4, y: 30 }, 'i'), k(2.8, { sy: .3, y: 40 })], legsB: [k(0), k(.6, { sy: .8 }), k(1.4, { sy: .4, y: 30 }, 'i'), k(2.8, { sy: .3, y: 40 })], armF: [k(0), k(.4, { r: 40, y: -20 }), k(1.4, { r: -90, y: 40 }, 'i'), k(2.8, { r: -100, y: 60, a: 0 })], armB: [k(0), k(.4, { r: -40, y: -20 }), k(1.4, { r: 80, y: 40 }, 'i'), k(2.8, { r: 90, y: 60, a: 0 })], head: [k(0), k(.4, { r: -16, y: -14 }), k(1.2, { r: -20, y: -16 }), k(2, { r: 40, y: 30 }, 'i')], mask: [k(0), k(1.2), k(1.6, { r: 30, x: -20, y: 40 }, 'i'), k(2.4, { r: 70, x: -40, y: 140, a: 0 }, 'i')], crown: [k(0), k(.5, { sx: 1.4, sy: 1.6 }, 'o'), k(1.2, { sx: .6, sy: .4, a: .5 }), k(1.8, { sx: .1, sy: .1, a: 0 })], eyes: [k(0), k(.4, { sx: 1.6, sy: 1.6 }), k(1.2, { sx: 1.2, sy: .2 }), k(1.6, { a: 0 })], glow: [k(0), k(.5, { sx: 1.6, sy: 1.6 }, 'o'), k(1.4, { sx: 2, sy: 2, a: .6 }), k(2.4, { sx: .4, sy: .4, a: 0 })], abdomen: [k(0), k(.5, { sx: 1.1, sy: 1.1 }), k(1.4, { sx: .9, sy: .8, y: 20 }), k(2.8, { y: 40, a: 0 })] } }
  })
};

return { monsters: {}, bosses: { glasswidow }, bg: bgMirror, anims, fx };
})();
