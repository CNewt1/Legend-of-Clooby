const PetArt = (() => {
const { S, E, F, L, P, G, N, fluff, star, eyeD, eyeW, gem, aura, flame, sparkle, k, n1 } = Art.h;
const { O, dk, lt } = Art;

const shine = (x, y, rx, ry, op = .45) => F(E(x, y, rx, ry), '#fff', op);
const blush = (x, y, r = 5) => F(E(x, y, r, r * .6), '#ff7aa0', .55);
const smile = (x, y, w = 6) => L(`M${x - w} ${y}q${w} ${w * .8} ${w * 2} 0`, 2.6);

function glowbug(evo = 0) {
  const body = evo ? '#2e3aa0' : '#4a5ac8', lamp = evo ? '#fff27a' : '#ffe25a';
  const wing = b => S(b ? 'M78 70C70 44 82 26 100 30C110 34 106 52 90 70Z' : 'M70 72C54 50 56 30 74 28C88 28 90 48 82 72Z', b ? '#b8d8ff' : '#dcecff', { w: 3, s: 3, lc: '#fff', in: L(b ? 'M88 66C92 50 98 40 102 36' : 'M76 68C70 52 70 40 74 32', 1.8, '#8ab0e8') });
  return {
    k: 'pet', fly: 1, box: [0, 10, 150, 130], root: N('root', [75, 172], '', [
      N('wingB', [90, 68], G('', wing(1)), [], -1),
      N('lamp', [56, 92], aura(52, 96, 44, '#fff6b0', lamp) + S('M60 72C40 70 22 82 22 98C22 114 38 124 54 122C70 120 80 108 78 92Z', lamp, { s: 7, lc: '#fffbe0', in: L('M34 84C30 96 32 108 40 116M48 78C42 92 42 108 50 120', 2.4, '#e8b030') + shine(40, 88, 8, 5, .7) })),
      N('body', [86, 92], S('M66 92C66 78 76 70 90 70C104 70 112 80 112 92C112 106 102 112 90 112C76 112 66 104 66 92Z', body, { s: 6, in: shine(80, 80, 8, 4) }) +
        L('M76 110l-4 10M88 112l0 10M100 108l4 10', 4.5, O) + L('M76 110l-4 10M88 112l0 10M100 108l4 10', 2, dk(body, .2)), [
        N('head', [108, 80], S(E(110, 74, 20, 19), body, { s: 6, in: shine(104, 64, 7, 4) }) + eyeD(110, 72, 5.4, 7) + eyeD(124, 72, 4.4, 6.4) + blush(102, 84, 4.5) + smile(114, 84, 4) +
          L('M104 58C102 44 96 38 88 38M116 56C120 42 128 36 136 38', 3) + F(E(88, 38, 5), lamp) + F(E(136, 38, 5), lamp) + L(E(88, 38, 5), 2.5) + L(E(136, 38, 5), 2.5))
      ]),
      N('wingF', [80, 70], wing(0))
    ])
  };
}

function mossnail(evo = 0) {
  const skin = evo ? '#ffd2a8' : '#ffc8a0', shell = evo ? '#8a5a30' : '#a8784a', moss = evo ? '#4ab84a' : '#6ac85a';
  return {
    k: 'pet', box: [0, 30, 150, 115], root: N('root', [75, 140], '', [
      N('body', [80, 128], S('M14 136C14 124 30 120 50 120L96 118C104 104 108 88 112 78C116 70 130 70 134 80C138 92 132 110 128 124C126 132 120 138 110 138L22 140C16 140 14 138 14 136Z', skin, { s: 6, in: shine(118, 84, 5, 8) + L('M30 132h70', 2, dk(skin, .2)) }), [
        N('head', [120, 84], eyeD(124, 88, 4.2, 5.6) + blush(130, 98, 4) + smile(120, 100, 4) +
          L('M116 76C114 62 110 54 104 50M128 74C130 60 134 52 140 48', 3.5) + S(E(104, 50, 6), skin, { w: 3, s: 2 }) + S(E(140, 48, 6), skin, { w: 3, s: 2 }) + F(E(105, 50, 2.6), O) + F(E(141, 48, 2.6), O)),
        N('shell', [60, 104], S(E(60, 96, 38, 34), shell, { s: 8, in: L('M60 96m-6 0a6 6 0 1 1 12 0a14 14 0 1 1 -26 2a22 22 0 1 1 42 -4', 3, dk(shell, .35)) + shine(46, 76, 10, 5, .35) }) +
          S('M26 86C26 62 46 56 60 58C80 58 96 68 96 84C88 80 82 84 76 80C70 76 62 82 56 78C48 74 42 80 36 78C32 78 28 82 26 86Z', moss, { w: 3.5, s: 4, lc: '#b8f08a' }), [
          N('flower', [58, 58], L('M58 64v-8', 3, O) + L('M58 64v-8', 1.5, '#3a8a3a') + [0, 72, 144, 216, 288].map(a => G(`rotate(${a} 58 52)`, S(E(58, 45, 4.5, 6), '#ff8ad0', { w: 2.2, s: 1.5 }))).join('') + S(E(58, 52, 4), '#ffe25a', { w: 2.2, s: 1 }))
        ])
      ])
    ])
  };
}

function emberpup(evo = 0) {
  const fur = evo ? '#ff6a2e' : '#ff9a4a', belly = evo ? '#ffe08a' : '#ffe2b8';
  const leg = (x, b) => S(`M${x - 6} 112L${x - 7} 136C${x - 7} 140 ${x + 7} 140 ${x + 7} 136L${x + 6} 112Z`, b ? dk(fur, .25) : fur, { w: 3.5, s: 2 }) + F(E(x, 136, 7, 3), b ? dk(belly, .2) : belly);
  return {
    k: 'pet', box: [0, 30, 150, 115], root: N('root', [75, 140], '', [
      N('legB', [60, 112], leg(44, 1) + leg(88, 1), [], -1),
      N('body', [70, 108], S('M36 104C36 88 52 82 74 82C96 82 108 90 108 106C108 122 94 126 74 126C50 126 36 120 36 104Z', fur, { s: 7, in: F(E(76, 116, 22, 8), belly) + shine(56, 90, 10, 4) }), [
        N('tail', [40, 96], S('M42 98C30 94 22 82 24 70C30 76 36 84 44 90Z', fur, { w: 3.5, s: 2 }) + flame(24, 74, 30, 12, '#ff5a2e', '#ffe25a'), [], -1),
        N('head', [100, 82], S('M84 84C78 66 88 50 106 50C124 50 134 62 132 78C140 80 144 88 140 94C136 100 126 100 118 98C108 104 90 100 84 84Z', fur, { s: 7, in: F(E(128, 90, 12, 8), belly) + shine(98, 58, 9, 4) }) +
          F(E(141, 86, 4.5, 3.5), O) + F(E(142, 85, 1.5), '#fff') + eyeD(112, 72, 5, 6.6) + eyeD(126, 70, 4, 5.8) + blush(108, 86) + L('M128 96q4 4 8 0', 2.4) + F('M130 97q2 6 5 0Z', '#ff6a8a'), [
          N('ear', [94, 58], S('M100 56C92 44 82 40 76 46C76 58 84 70 94 72Z', dk(fur, .2), { w: 3.5, s: 3, in: F('M90 58C86 52 82 50 80 52C82 58 86 64 90 66Z', '#ffb8a0') }), [], -1)
        ])
      ]),
      N('legF', [70, 112], leg(58) + leg(100))
    ])
  };
}

function puffowl(evo = 0) {
  const c = evo ? '#d8e0f8' : '#fff0dc', wingC = evo ? '#5a6ad8' : '#c8a8f0', face = '#ffffff';
  const wing = b => S(b ? 'M92 76C112 70 126 82 124 100C116 104 104 104 94 98Z' : 'M56 78C36 76 24 92 28 108C38 112 50 108 60 98Z', b ? dk(wingC, .2) : wingC, { w: 3.5, s: 3, in: L(b ? 'M100 86l16 6M98 94l18 2' : 'M50 86l-16 8M52 96l-18 6', 2, dk(wingC, .35)) });
  return {
    k: 'pet', fly: 1, box: [10, 20, 130, 120], root: N('root', [75, 172], '', [
      N('wingB', [96, 84], wing(1), [], -1),
      N('body', [76, 92], S(fluff(76, 88, 36, 34, 12, .1), c, { s: 7, in: F(E(80, 104, 20, 14), '#f4d8f0') + shine(62, 66, 10, 5) + L('M72 104l4 3l4 -3M80 112l4 3l4 -3M68 114l4 3l4 -3', 2, '#c8a0c8') }) +
        S('M50 60L46 44L62 56Z', wingC, { w: 3, s: 2 }) + S('M104 58L112 42L96 54Z', wingC, { w: 3, s: 2 }), [
        N('eyes', [86, 80], S(E(78, 78, 14, 13), face, { w: 3, s: 1 }) + S(E(102, 78, 13, 12), face, { w: 3, s: 1 }) +
          eyeD(80, 78, 7.5, 8.5) + eyeD(103, 78, 6.8, 8) + S('M88 86L98 86L93 96Z', '#ffb02e', { w: 2.6, s: 1.5 }) + blush(70, 92, 4.5) + blush(110, 92, 4))
      ]),
      N('wingF', [56, 86], wing(0)),
      N('feet', [76, 120], L('M68 118l-2 8M70 118l2 8M84 118l-2 8M86 118l2 8', 4, O) + L('M68 118l-2 8M70 118l2 8M84 118l-2 8M86 118l2 8', 2, '#ffb02e'))
    ])
  };
}

function tidepup(evo = 0) {
  const c = evo ? '#5a9ad8' : '#9ab4cc', belly = evo ? '#e0f4ff' : '#e4eef6', hat = evo ? '#ff7aa8' : '#ff9ab8';
  return {
    k: 'pet', box: [0, 30, 150, 115], root: N('root', [75, 140], '', [
      N('tail', [30, 128], S('M34 128C22 124 12 128 8 136C16 140 26 138 36 134Z', dk(c, .2), { w: 3.5, s: 2 }) + S('M34 130C26 136 22 142 26 146C32 144 36 138 40 134Z', dk(c, .2), { w: 3.5, s: 2 }), [], -1),
      N('body', [72, 120], S('M30 132C28 112 46 96 70 92L100 88C118 88 126 104 122 118C118 132 104 138 80 138L40 138C34 138 30 136 30 132Z', c, { s: 7, in: F(E(84, 126, 30, 10), belly) + shine(56, 104, 12, 4) }), [
        N('head', [106, 88], S(E(106, 78, 26, 24), c, { s: 7, in: shine(96, 64, 9, 4) + F(E(120, 88, 12, 9), belly) }) +
          eyeD(106, 74, 5.6, 7) + eyeD(122, 72, 4.6, 6.4) + F(E(126, 84, 4, 3), O) + L('M118 92q4 4 8 0', 2.4) + L('M112 88l-10 -2M112 92l-10 2M132 86l10 -2M132 90l10 2', 1.6, '#5a6a80') + blush(100, 88, 4.5), [
          N('hat', [104, 56], S('M86 58C86 40 98 32 108 32C120 32 128 42 126 58Z', hat, { w: 3.5, s: 4, lc: '#ffe0ea', in: L('M92 56C94 46 98 38 104 34M102 56C102 46 104 38 108 33M114 56C114 46 112 38 110 33M122 56C120 46 116 38 112 34', 2, dk(hat, .3)) }) + S('M82 58h48c2 0 2 6 0 6h-48c-2 0 -2 -6 0 -6Z', lt(hat, .2), { w: 3, s: 1.5 }))
        ])
      ]),
      N('flipF', [80, 126], S('M84 122C74 126 68 134 70 140C78 140 86 134 90 128Z', dk(c, .15), { w: 3.5, s: 2 }))
    ])
  };
}

function gemhopper(evo = 0) {
  const fur = evo ? '#fff4ff' : '#f4ecff', crys1 = evo ? '#ff4ab8' : '#ff7ac8', crys2 = evo ? '#4ae8ff' : '#6ff2ff';
  const ear = (x, c, r) => G(`rotate(${r} ${x} 62)`, S(`M${x - 7} 62L${x - 8} 30L${x} 16L${x + 8} 30L${x + 7} 62Z`, c, { w: 3.2, s: 3, lc: '#fff', in: F(`M${x - 3} 58L${x - 4} 30L${x} 22Z`, '#fff', .6) }));
  return {
    k: 'pet', box: [0, 10, 150, 135], root: N('root', [75, 140], '', [
      N('body', [70, 112], S('M40 116C36 96 50 86 70 86C92 86 104 98 102 116C100 134 88 138 70 138C52 138 42 132 40 116Z', fur, { s: 7, in: F(E(76, 120, 16, 12), '#fff') + shine(56, 96, 9, 4) }) +
        S(fluff(36, 112, 10, 10, 8, .14), '#fff', { w: 3, s: 2 }) + S('M80 128C80 120 96 120 104 126C110 132 104 140 94 140C84 140 80 134 80 128Z', fur, { w: 3.5, s: 2 }), [
        N('earB', [100, 62], ear(98, crys2, 18), [], -1),
        N('head', [100, 84], S(E(102, 80, 24, 22), fur, { s: 7, in: shine(92, 66, 8, 4) }) + eyeD(104, 76, 5.4, 7) + eyeD(118, 76, 4.4, 6.2) +
          S('M122 86l4 3l-4 3l-3 -3Z', '#ff8ab8', { w: 2, s: 1 }) + L('M118 94q4 4 8 0', 2.4) + blush(98, 88, 4.5) + gem(84, 98, 4, crys1), [
          N('earF', [90, 62], ear(88, crys1, 6))
        ])
      ]),
      N('foot', [60, 136], S('M48 132C48 126 62 126 68 130C72 136 66 140 58 140C50 140 48 136 48 132Z', fur, { w: 3.5, s: 2 }))
    ])
  };
}

function stormferret(evo = 0) {
  const c = evo ? '#5a3ab8' : '#8a5ad8', belly = evo ? '#e0d0ff' : '#e8d8ff', bolt = evo ? '#fff27a' : '#ffe25a';
  const leg = (x, b) => S(`M${x - 5} 110L${x - 6} 134C${x - 6} 138 ${x + 6} 138 ${x + 6} 134L${x + 5} 110Z`, b ? dk(c, .25) : c, { w: 3.2, s: 2 });
  return {
    k: 'pet', box: [0, 40, 150, 105], root: N('root', [75, 140], '', [
      N('tail', [30, 108], S('M34 104C20 100 8 92 6 78C4 70 12 68 16 74C20 86 28 94 38 98Z', c, { w: 3.5, s: 3, in: S('M10 70L16 80L10 82L18 92', bolt, { w: 0, s: 0 }) }) +
        L('M8 74L16 82L10 84L20 94', 4, O) + L('M8 74L16 82L10 84L20 94', 2.2, bolt), [], -1),
      N('legB', [50, 110], leg(40, 1) + leg(88, 1), [], -1),
      N('body', [66, 108], S('M30 108C30 96 44 92 66 92C90 92 104 96 108 106C110 118 96 122 70 122C46 122 30 120 30 108Z', c, { s: 6, in: F(E(70, 116, 30, 5), belly) + shine(52, 98, 14, 3.5) + L('M46 94l-4 8l6 0l-4 8M80 93l-4 8l6 0l-4 8', 2.4, bolt) }), [
        N('head', [108, 98], S('M96 104C94 90 104 80 118 80C130 80 138 88 142 96C146 100 144 106 138 106C130 112 106 114 96 104Z', c, { s: 6, in: F(E(130, 102, 12, 5), belly) + shine(110, 86, 7, 3) }) +
          S('M104 84L100 70L114 80Z', c, { w: 3, s: 2, in: F('M104 80L102 74L110 80Z', '#ffb8e0') }) + F(E(143, 99, 3.5, 3), O) + eyeD(120, 92, 4.4, 5.6) + eyeD(131, 91, 3.6, 5) + blush(114, 102, 3.8) + L('M132 106q3 3 6 0', 2.2))
      ]),
      N('legF', [70, 110], leg(54) + leg(100))
    ])
  };
}

function drake(evo = 0) {
  const c = evo ? '#2aa89a' : '#3fc8b0', belly = evo ? '#ffc84a' : '#ffd86a', wingC = evo ? '#1a6a8a' : '#2a8a9a', horn = evo ? '#ffe8a0' : '#fff3c8';
  const wing = b => S(b ? 'M80 72C82 46 100 30 124 30C118 40 124 48 132 52C122 56 124 66 128 72C116 70 104 74 92 84Z' : 'M64 74C58 48 40 32 16 32C22 42 16 50 8 54C18 58 16 68 12 74C26 72 40 76 54 86Z', b ? dk(wingC, .2) : wingC, { w: 3.5, s: 3, in: L(b ? 'M92 80L118 36M96 82L128 56' : 'M56 82L22 38M52 84L14 60', 2, lt(wingC, .3)) });
  return {
    k: 'pet', fly: 1, box: [0, 10, 150, 140], root: N('root', [75, 176], '', [
      N('wingB', [86, 76], wing(1), [], -1),
      N('tail', [48, 104], S('M52 100C38 104 26 112 20 124C16 132 22 134 28 128C34 120 44 114 56 110Z', c, { w: 3.5, s: 3 }) + S('M22 124L10 122L16 134L26 132Z', '#ff7ab8', { w: 3, s: 1.5 }), [], -1),
      N('body', [72, 96], aura(74, 90, 60, '#d8fff4', '#6ff2e0') + S('M48 96C46 76 60 66 76 66C94 66 104 78 102 96C100 114 88 120 74 120C58 120 50 112 48 96Z', c, { s: 7, in: S('M62 82C70 78 84 78 90 86C94 98 90 112 76 114C64 114 58 104 62 82Z', belly, { w: 0, s: 3, l: 1 }) + L('M64 92h24M64 100h24M66 108h20', 1.8, dk(belly, .3)) + shine(58, 76, 8, 4) }) +
        L('M62 118l-2 10M84 118l2 10', 5, O) + L('M62 118l-2 10M84 118l2 10', 2.6, dk(c, .2)), [
        N('head', [100, 66], S('M84 68C80 50 92 38 108 38C124 38 134 48 136 60C144 62 146 72 140 78C134 82 124 82 116 82C102 88 86 84 84 68Z', c, { s: 7, in: shine(98, 46, 9, 4) + F(E(132, 72, 10, 6), lt(c, .4)) }) +
          S('M96 42L92 24L104 38Z', horn, { w: 3, s: 1.5 }) + S('M112 38L116 22L120 38Z', horn, { w: 3, s: 1.5 }) + S('M86 54L74 48L84 62Z', '#ff7ab8', { w: 2.6, s: 1 }) +
          eyeD(108, 58, 5.4, 7) + eyeD(122, 56, 4.4, 6.2) + F(E(141, 68, 2, 1.6), O) + blush(104, 72, 4.5) + L('M126 78q4 3 8 0', 2.4) + sparkle(78, 36, 5, '#fff8b0') + sparkle(140, 40, 4, '#fff8b0'))
      ]),
      N('wingF', [62, 78], wing(0))
    ])
  };
}

const pG = (o = {}) => ({
  happy: { d: .8, t: { root: [k(0), k(.12, { sy: .85, sx: 1.12 }), k(.4, { y: -34, sy: 1.1, sx: .92 }, 'o'), k(.62, { y: 0, sy: .88, sx: 1.1 }, 'i'), k(.8)], ...(o.happy || {}) } }
});
const flyIdle = (wf, wb, extra = {}) => ({ d: .5, loop: 1, t: { root: [k(0, { y: -4 }), k(.25, { y: 4 }), k(.5, { y: -4 })], [wf]: [k(0, { r: -20, sy: .75 }), k(.25, { r: 14, sy: 1.1 }), k(.5, { r: -20, sy: .75 })], [wb]: [k(0, { r: 20, sy: .75 }), k(.25, { r: -14, sy: 1.1 }), k(.5, { r: 20, sy: .75 })], ...extra } });
const anims = {
  glowbug: () => ({
    idle: flyIdle('wingF', 'wingB', { lamp: [k(0, { sx: .96, sy: .96 }), k(.25, { sx: 1.04, sy: 1.04 }), k(.5, { sx: .96, sy: .96 })], head: [k(0), k(.25, { r: 4 }), k(.5)] }),
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.15, { x: -6, y: -6 }), k(.3, { x: 16, y: 2 }, 'o'), k(.6)], lamp: [k(0), k(.15, { sx: .9, sy: .9 }), k(.3, { sx: 1.25, sy: 1.25 }, 'o'), k(.6)], wingF: [k(0), k(.3, { r: 30 }), k(.6)], wingB: [k(0), k(.3, { r: -30 }), k(.6)] } },
    ...pG({ happy: { lamp: [k(0), k(.4, { sx: 1.25, sy: 1.25 }), k(.8)], wingF: [k(0), k(.2, { r: -30 }), k(.4, { r: 20 }), k(.6, { r: -30 }), k(.8)], wingB: [k(0), k(.2, { r: 30 }), k(.4, { r: -20 }), k(.6, { r: 30 }), k(.8)] } })
  }),
  mossnail: () => ({
    idle: { d: 1.6, loop: 1, t: { body: [k(0), k(.8, { sx: 1.03, sy: .97 }), k(1.6)], shell: [k(0, { r: -2 }), k(.8, { r: 2, y: 2 }), k(1.6, { r: -2 })], head: [k(0), k(.8, { r: 5, x: 2 }), k(1.6)], flower: [k(0, { r: -8 }), k(.8, { r: 8 }), k(1.6, { r: -8 })] } },
    attack: { d: .6, hit: .3, t: { body: [k(0), k(.15, { sx: .92 }), k(.3, { sx: 1.1, x: 8 }, 'o'), k(.6)], head: [k(0), k(.15, { r: -10 }), k(.3, { r: 16, x: 6 }, 'o'), k(.6)], shell: [k(0), k(.3, { r: 6 }), k(.6)] } },
    ...pG({ happy: { flower: [k(0), k(.2, { r: 30 }), k(.4, { r: -30 }), k(.6, { r: 20 }), k(.8)], head: [k(0), k(.4, { r: 12 }), k(.8)] } })
  }),
  emberpup: () => ({
    idle: { d: 1.2, loop: 1, t: { body: [k(0), k(.6, { sy: .97, sx: 1.02 }), k(1.2)], head: [k(0), k(.6, { r: 3, y: 2 }), k(1.2)], tail: [k(0, { r: -14 }), k(.3, { r: 14 }), k(.6, { r: -14 }), k(.9, { r: 14 }), k(1.2, { r: -14 })], ear: [k(0), k(.6, { r: -8 }), k(1.2)] } },
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.15, { x: -6 }), k(.3, { x: 18, y: -8 }, 'o'), k(.6)], head: [k(0), k(.15, { r: -8 }), k(.3, { r: 10 }, 'o'), k(.6)], legF: [k(0), k(.3, { r: -20 }), k(.6)], legB: [k(0), k(.3, { r: 16 }), k(.6)], tail: [k(0), k(.3, { r: 30 }), k(.6)] } },
    ...pG({ happy: { tail: [k(0, { r: -20 }), k(.2, { r: 20 }), k(.4, { r: -20 }), k(.6, { r: 20 }), k(.8)], ear: [k(0), k(.4, { r: -20 }), k(.8)] } })
  }),
  puffowl: () => ({
    idle: flyIdle('wingF', 'wingB', { eyes: [k(0), k(.38), k(.42, { sy: .1 }), k(.46), k(.5)], feet: [k(0, { r: -6 }), k(.25, { r: 6 }), k(.5, { r: -6 })] }),
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.15, { x: -8, y: -6 }), k(.3, { x: 10, y: 0 }, 'o'), k(.6)], wingF: [k(0), k(.15, { r: 40 }), k(.3, { r: -50 }, 'o'), k(.6)], wingB: [k(0), k(.15, { r: -40 }), k(.3, { r: 40 }, 'o'), k(.6)], body: [k(0), k(.3, { r: 8 }), k(.6)] } },
    ...pG({ happy: { body: [k(0), k(.2, { r: -12 }), k(.4, { r: 12 }), k(.6, { r: -8 }), k(.8)], eyes: [k(0), k(.4, { sx: 1.12, sy: 1.12 }), k(.8)] } })
  }),
  tidepup: () => ({
    idle: { d: 1.4, loop: 1, t: { body: [k(0), k(.7, { sy: .96, sx: 1.02 }), k(1.4)], head: [k(0, { r: -3 }), k(.7, { r: 4 }), k(1.4, { r: -3 })], hat: [k(0), k(.7, { r: -6 }), k(1.4)], flipF: [k(0, { r: -10 }), k(.7, { r: 10 }), k(1.4, { r: -10 })], tail: [k(0, { r: 6 }), k(.7, { r: -6 }), k(1.4, { r: 6 })] } },
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.15, { x: -4 }), k(.3, { x: 14 }, 'o'), k(.6)], head: [k(0), k(.15, { r: -12 }), k(.3, { r: 12, x: 4 }, 'o'), k(.6)], flipF: [k(0), k(.15, { r: 30 }), k(.3, { r: -40 }), k(.6)] } },
    ...pG({ happy: { flipF: [k(0), k(.2, { r: -50 }), k(.4, { r: 10 }), k(.6, { r: -50 }), k(.8)], hat: [k(0), k(.4, { y: -12, r: 14 }), k(.8)] } })
  }),
  gemhopper: () => ({
    idle: { d: 1.2, loop: 1, t: { body: [k(0), k(.6, { sy: .97, sx: 1.02 }), k(1.2)], head: [k(0), k(.6, { y: 2, r: 3 }), k(1.2)], earF: [k(0, { r: -4 }), k(.6, { r: 6 }), k(1.2, { r: -4 })], earB: [k(0, { r: 4 }), k(.6, { r: -6 }), k(1.2, { r: 4 })] } },
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.12, { sy: .85, sx: 1.1 }), k(.3, { x: 18, y: -20 }, 'o'), k(.48, { x: 6, y: 0 }, 'i'), k(.6)], earF: [k(0), k(.3, { r: -24 }), k(.6)], earB: [k(0), k(.3, { r: -20 }), k(.6)], foot: [k(0), k(.3, { r: 30 }), k(.6)] } },
    ...pG({ happy: { earF: [k(0), k(.4, { r: -30 }), k(.8)], earB: [k(0), k(.4, { r: -24 }), k(.8)] } })
  }),
  stormferret: () => ({
    idle: { d: 1, loop: 1, t: { body: [k(0), k(.5, { sy: .96 }), k(1)], head: [k(0), k(.5, { r: -4, y: 2 }), k(1)], tail: [k(0, { r: -8 }), k(.5, { r: 10 }), k(1, { r: -8 })], legF: [k(0), k(.5, { x: 1 }), k(1)] } },
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.15, { x: -8, sx: .92 }), k(.3, { x: 22, sx: 1.12 }, 'o'), k(.6)], head: [k(0), k(.15, { r: 8 }), k(.3, { r: -8 }), k(.6)], tail: [k(0), k(.3, { r: 30 }), k(.6)], legF: [k(0), k(.3, { r: -24 }), k(.6)], legB: [k(0), k(.3, { r: 24 }), k(.6)] } },
    ...pG({ happy: { tail: [k(0), k(.2, { r: 30 }), k(.4, { r: -20 }), k(.6, { r: 30 }), k(.8)], head: [k(0), k(.4, { r: -12 }), k(.8)] } })
  }),
  drake: () => ({
    idle: flyIdle('wingF', 'wingB', { tail: [k(0, { r: -8 }), k(.25, { r: 8 }), k(.5, { r: -8 })], head: [k(0), k(.25, { r: 4, y: 1 }), k(.5)] }),
    attack: { d: .6, hit: .3, t: { root: [k(0), k(.15, { x: -6 }), k(.3, { x: 8 }), k(.6)], head: [k(0), k(.15, { r: -16, x: -4 }), k(.3, { r: 10, x: 6 }, 'o'), k(.45, { r: 10, x: 6 }), k(.6)], wingF: [k(0), k(.3, { r: -30 }), k(.6)], wingB: [k(0), k(.3, { r: 30 }), k(.6)] } },
    ...pG({ happy: { wingF: [k(0), k(.2, { r: -40 }), k(.4, { r: 20 }), k(.6, { r: -40 }), k(.8)], wingB: [k(0), k(.2, { r: 40 }), k(.4, { r: -20 }), k(.6, { r: 40 }), k(.8)], tail: [k(0), k(.4, { r: 20 }), k(.8)] } })
  })
};

const fx = {
  glowShot: aura(0, 0, 18, '#fffbe0', '#ffe25a') + S(E(0, 0, 8), '#ffe25a', { w: 2.5, s: 2, lc: '#fffbe0' }) + F(E(-14, 0, 8, 3), '#fff6b0', .5),
  slimeShot: F(E(-12, 0, 10, 5), '#9ae06a', .4) + S(fluff(0, 0, 10, 9, 7, .15), '#6ac85a', { w: 3, s: 3, lc: '#c8ff9a' }) + F(E(-2, -3, 2.5), '#fff', .8),
  emberShot: G('rotate(-90)', flame(0, 10, 30, 13, '#ff5a2e', '#ffe25a')) + S(E(2, 0, 7), '#ffd24a', { w: 2.5, s: 2, lc: '#fff6c0' }),
  featherShot: S('M18 0C8 -8 -10 -8 -20 -2C-10 2 8 4 18 0Z', '#d8b8ff', { w: 2.6, s: 2, lc: '#fff', in: L('M16 0L-18 -2', 1.6, '#8a6ac8') }),
  bubbleShot: S(E(0, 0, 10), '#aee8ff', { w: 2.6, s: 2, lc: '#fff' }) + F(E(-3, -4, 3, 2), '#fff', .9) + F(E(-16, 2, 4), '#aee8ff', .5) + L(E(-16, 2, 4), 1.6, '#6ab8e8'),
  gemShot: S('M18 0L4 -8L-16 -3L-16 3L4 8Z', '#ff7ac8', { w: 2.6, s: 2, lc: '#ffd8f0', in: F('M4 -8L18 0L4 0Z', '#6ff2ff') + F('M-12 -2L2 -5L2 -1Z', '#fff', .7) }),
  sparkShot: aura(0, 0, 18, '#fff6c0', '#b06aff') + S(star(0, 0, 10, 4, 6, 0), '#ffe25a', { w: 2.4, s: 1.5, lc: '#fff' }) + L('M-6 -2L-12 2L-8 3L-16 8', 2.4, '#b06aff'),
  drakeBreath: F('M0 -8C40 -24 100 -32 160 -30C150 -10 150 10 160 30C100 32 40 24 0 8Z', '#ff8a2e', .55) +
    S('M0 -6C36 -18 86 -24 140 -22C132 -8 132 8 140 22C86 24 36 18 0 6Z', '#ffb02e', { w: 3, s: 4, lc: '#ffe25a' }) +
    S('M4 -3C30 -10 64 -12 100 -10C96 -3 96 3 100 10C64 12 30 10 4 3Z', '#ffe8a0', { w: 0, s: 2, lc: '#fffbe0' }) +
    [[110, -14, 12], [140, 8, 14], [126, 22, 9], [150, -22, 10]].map(([x, y, r]) => S(fluff(x, y, r, r * .9, 7, .15), '#ff7a2e', { w: 2.5, s: 2, lc: '#ffd24a' })).join('')
};

const EGG = [
  null,
  { c: '#8ad86a', s: '#4a9a3a', sp: 'dots' },
  { c: '#6ab8ff', s: '#3a6ac8', sp: 'zig' },
  { c: '#b48aff', s: '#6a3ac8', sp: 'stars' },
  { c: '#ffc04a', s: '#e8782e', sp: 'bands' },
  { c: '#ff9ad8', s: '#6ff2ff', sp: 'rainbow' }
];
function egg(r) {
  const e = EGG[Math.max(1, Math.min(5, r))], id = 'eg' + r;
  const shape = 'M32 6C46 6 54 26 54 40C54 52 44 60 32 60C20 60 10 52 10 40C10 26 18 6 32 6Z';
  let deco = '';
  if (e.sp === 'dots') deco = [[24, 22, 4], [40, 30, 5], [26, 44, 5], [42, 48, 3.5], [34, 16, 2.5]].map(([x, y, r]) => F(E(x, y, r), e.s)).join('');
  if (e.sp === 'zig') deco = L('M12 34L20 28L28 34L36 28L44 34L52 28', 4.5, e.s) + L('M14 46L22 40L30 46L38 40L46 46L52 42', 3.5, lt(e.c, .5));
  if (e.sp === 'stars') deco = [[24, 24, 6], [40, 38, 7], [24, 48, 4.5], [42, 18, 3.5]].map(([x, y, r]) => F(star(x, y, r), '#ffe8ff')).join('');
  if (e.sp === 'bands') deco = F('M10 32C20 36 44 36 54 32L54 40C44 44 20 44 10 40Z', e.s) + [[20, 20], [44, 22], [32, 50]].map(([x, y]) => gem(x, y, 4, '#fff3c8')).join('');
  let fill = e.c;
  let defs = '';
  if (e.sp === 'rainbow') {
    defs = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8ad8"/><stop offset=".3" stop-color="#ffe25a"/><stop offset=".55" stop-color="#7affb0"/><stop offset=".8" stop-color="#6ab8ff"/><stop offset="1" stop-color="#c88aff"/></linearGradient></defs>`;
    fill = `url(#${id})`;
    deco = [[22, 22], [42, 34], [28, 48]].map(([x, y]) => F(star(x, y, 6, 1.8, 4, 0), '#fff')).join('');
  }
  const glow = r >= 4 ? aura(32, 34, 32, lt(e.c, .5), e.c) : '';
  const body = `<path d="${shape}" fill="${fill}"/>` + `<g clip-path="url(#${id}c)">${deco}<path d="${shape}" fill="${dk('#ffffff', .6)}" opacity=".25" transform="translate(5 3)"/></g>` + F('M22 14C18 20 16 28 16 34', 'none') + L('M20 16C16 22 14 30 15 36', 3.5, '#fff', .7) + `<path d="${shape}" fill="none" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">${defs}<defs><clipPath id="${id}c"><path d="${shape}"/></clipPath></defs>${glow}${body}${r >= 5 ? sparkle(54, 10, 5) + sparkle(8, 52, 4) + sparkle(56, 50, 3) : r >= 4 ? sparkle(54, 12, 4) : ''}</svg>`;
}

const ui = {
  tower: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">` + aura(32, 12, 16, '#fff6b0', '#ffb02e') +
    S('M18 60L20 26L44 26L46 60Z', '#8a84b8', { w: 3.5, s: 4, in: L('M20 36h24M20 46h25M28 26v10M38 36v10M26 46v14M36 46v14', 2, '#5a5488') }) +
    S('M14 28L14 20L20 20L20 24L26 24L26 20L32 20L32 24L38 24L38 20L44 20L44 24L50 24L50 28Z', '#a8a2d0', { w: 3.5, s: 2 }) +
    S('M28 60L28 50C28 46 36 46 36 50L36 60Z', '#3a2a4a', { w: 3, s: 1 }) + S('M30 34C30 30 34 30 34 34L34 40L30 40Z', '#ffe27a', { w: 2.5, s: 1 }) +
    L('M32 20V12', 3) + S(E(32, 10, 5, 6), '#ffd24a', { w: 3, s: 2, lc: '#fffbe0' }) + `</svg>`,
  pets: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">` +
    S('M32 58C20 48 6 38 6 24C6 14 14 8 22 8C27 8 30 11 32 14C34 11 37 8 42 8C50 8 58 14 58 24C58 38 44 48 32 58Z', '#ff7aa8', { s: 6, lc: '#ffd0e0' }) +
    S(E(32, 38, 9, 7), '#fff3e8', { w: 3, s: 2 }) + [[20, 26, 4.5], [28, 20, 4.5], [36, 20, 4.5], [44, 26, 4.5]].map(([x, y, r]) => S(E(x, y, r, r * 1.15), '#fff3e8', { w: 3, s: 1.5 })).join('') + `</svg>`
};

function bgTower() {
  const W = 800, H = 420;
  const wrap = (x, f, m = 120) => f(x) + (x < m ? f(x + W) : '') + (x > W - m ? f(x - W) : '');
  const id = 't' + Math.random().toString(36).slice(2, 7);
  const recol = (s, c) => s.replace(new RegExp(O, 'g'), c);
  const sky = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f2c"/><stop offset=".6" stop-color="#241c4a"/><stop offset="1" stop-color="#2e2456"/></linearGradient></defs><path d="M0 0H${W}V${H}H0Z" fill="url(#${id})"/>` +
    Array.from({ length: 9 }, (_, r) => Array.from({ length: 14 }, (_, c) => { const x = c * 60 + (r % 2 ? 30 : 0), y = r * 44; return wrap(x, X => `<path d="M${X + 2} ${y + 2}h54v38h-54Z" fill="#2a2252" stroke="#1a1438" stroke-width="3" opacity=".9"/>`, 60); }).join('')).join('');
  const win = (x, y, w, h) => {
    const top = `M${x - w / 2} ${y + h}L${x - w / 2} ${y}C${x - w / 2} ${y - w * .7} ${x + w / 2} ${y - w * .7} ${x + w / 2} ${y}L${x + w / 2} ${y + h}Z`;
    const sid = 'w' + Math.random().toString(36).slice(2, 7);
    return `<defs><linearGradient id="${sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a6a"/><stop offset="1" stop-color="#4a3a8a"/></linearGradient></defs>` +
      `<path d="${top}" fill="url(#${sid})"/>` + [[-.25, .1], [.2, .3], [-.1, .6], [.25, .75], [0, .2]].map(([dx, dy], i) => sparkle(x + dx * w, y - w * .2 + dy * h, i % 2 ? 3 : 4.5, i % 2 ? '#bfe0ff' : '#fff6c0')).join('') +
      F(E(x + w * .18, y + h * .05, w * .14), '#fff3c8', .9) + F(E(x + w * .24, y + h * .02, w * .12), '#2a2a6a') +
      L(`M${x} ${y - w * .5}V${y + h}M${x - w / 2} ${y + h * .45}H${x + w / 2}`, 4, '#1a1438') +
      `<path d="${top}" fill="none" stroke="#1a1438" stroke-width="7" stroke-linejoin="round"/><path d="${top}" fill="none" stroke="#6a5aa8" stroke-width="3" stroke-linejoin="round"/>` +
      `<path d="M${x - w / 2 - 8} ${y + h}h${w + 16}v10h-${w + 16}Z" fill="#5a4a94" stroke="#1a1438" stroke-width="3"/>`;
  };
  const far = [[100, 120, 70, 110], [400, 110, 80, 120], [700, 120, 70, 110]].map(([x, y, w, h]) => wrap(x, X => win(X, y, w, h), 60)).join('') +
    [[250, 70], [550, 70]].map(([x, y]) => wrap(x, X => `<path d="M${X - 26} ${y}h52v150l-26 -18l-26 18Z" fill="#8a2a5a" stroke="#1a1438" stroke-width="4" stroke-linejoin="round"/><path d="M${X - 20} ${y}h40v136l-20 -14l-20 14Z" fill="#b03a6a"/>` +
      F(star(X, y + 60, 14, 6), '#ffd24a') + L(star(X, y + 60, 14, 6), 2.5, '#1a1438') + `<path d="M${X - 32} ${y - 6}h64v10h-64Z" fill="#6a5a3a" stroke="#1a1438" stroke-width="3"/>`, 40)).join('');
  const pillar = X => `<path d="M${X - 24} 360V60h48v300Z" fill="#4a3e7a" stroke="#1a1438" stroke-width="4"/>` + `<path d="M${X - 24} 360V60h14v300Z" fill="#5c4e92"/>` + `<path d="M${X + 10} 360V60h14v300Z" fill="#3a3066"/>` +
    [100, 160, 220, 280].map(y => L(`M${X - 24} ${y}h48`, 3, '#1a1438')).join('') +
    `<path d="M${X - 34} 60h68v-18h-68Z" fill="#5c4e92" stroke="#1a1438" stroke-width="4"/><path d="M${X - 34} 360h68v18h-68Z" fill="#5c4e92" stroke="#1a1438" stroke-width="4"/>`;
  const lantern = (X, y) => L(`M${X} 0V${y - 16}`, 3, '#1a1438') + aura(X, y + 4, 60, '#fff3b0', '#ffb02e') +
    S(`M${X - 12} ${y - 14}h24l4 10v18l-4 10h-24l-4 -10v-18Z`, '#ffd24a', { w: 3.5, s: 3, lc: '#fffbe0', in: L(`M${X - 5} ${y - 12}v36M${X + 5} ${y - 12}v36`, 2, '#c88a2e') }) +
    S(`M${X - 14} ${y - 20}h28l-4 -8h-20Z`, '#6a5a3a', { w: 3, s: 1.5 }) + S(`M${X - 14} ${y + 24}h28l-6 6h-16Z`, '#6a5a3a', { w: 3, s: 1.5 });
  const mid = [[0], [270], [530]].map(([x]) => wrap(x, pillar, 40)).join('') + [[140, 130], [400, 160], [660, 130]].map(([x, y]) => wrap(x, X => lantern(X, y), 70)).join('');
  let near = S(`M-20 354H820V440H-20Z`, '#4a3e7a', { s: 4, w: 4, sc: '#3a3066', lc: '#6a5aa8' }) +
    Array.from({ length: 11 }, (_, i) => wrap(i * 80, X => `<path d="M${X} 354v86" stroke="#1a1438" stroke-width="3"/>`, 4)).join('') +
    L('M-20 384H820M-20 412H820', 3, '#1a1438') +
    Array.from({ length: 11 }, (_, i) => wrap(i * 80 + 40, X => `<path d="M${X} 384v28" stroke="#1a1438" stroke-width="2.5"/>`, 4)).join('') +
    `<path d="M-20 356H820" stroke="#8a7ac8" stroke-width="3" opacity=".6"/>`;
  near += [[60, 0], [300, 1], [520, 0], [740, 1]].map(([x, t]) => wrap(x, X => t ? F(E(X, 398, 26, 5), '#2a2252', .5) + S(`M${X - 10} 396C${X - 12} 388 ${X - 4} 384 ${X} 386C${X + 6} 382 ${X + 12} 388 ${X + 10} 396Z`, '#6a5aa8', { w: 2.5, s: 2 }) : sparkle(X, 370, 3.5, '#ffe8a0'), 30)).join('');
  const front = [[120, 0], [420, 1], [700, 0]].map(([x, t]) => wrap(x, X => t ?
    S(`M${X - 22} 422L${X - 18} 400L${X + 18} 400L${X + 22} 422Z`, '#5c4e92', { w: 3.5, s: 3 }) + F(E(X, 396, 9, 5), '#ffd24a', .9) + aura(X, 396, 22, '#fff3b0', '#ffb02e') + L(`M${X} 396v-8`, 3) :
    S(`M${X - 30} 422C${X - 30} 408 ${X - 14} 404 ${X} 406C${X + 16} 404 ${X + 30} 410 ${X + 30} 422Z`, '#3a3066', { w: 3.5, s: 3 }), 40)).join('');
  return { W, H, ground: 384, layers: [{ svg: sky, sp: .04 }, { svg: far, sp: .12 }, { svg: mid, sp: .45 }, { svg: near, sp: 1 }, { svg: front, sp: 1.35 }] };
}


const findN = (n, id) => n.id === id ? n : n.c.reduce((r, c) => r || findN(c, id), null);
const EVO = {
  glowbug: { s: 1.12, glow: ['#fff6b0', '#9ab0ff', 75, 96, 56], add: {
    head: S('M116 58C118 44 128 34 142 32C136 40 134 48 132 56Z', '#5a6ae8', { w: 3, s: 2, lc: '#aab8ff' }) + gem(132, 40, 4.5, '#ffe25a'),
    body: S('M70 90C70 78 80 72 90 72C88 84 84 98 78 108C72 104 70 98 70 90Z', '#6a7af0', { w: 2.6, s: 2, lc: '#c8d0ff' }) + sparkle(96, 96, 4, '#fff8b0'),
    lamp: sparkle(30, 82, 6, '#fffbe0') + sparkle(66, 120, 5, '#fffbe0') + sparkle(24, 112, 4, '#fff') } },
  mossnail: { s: 1.12, glow: ['#e0ffd0', '#6ac85a', 75, 110, 58], add: {
    shell: S('M30 78C26 66 34 58 42 62C40 54 50 48 56 56C60 46 74 48 74 58C82 52 92 60 88 68C96 70 96 80 90 84Z', '#3a9a3a', { w: 3, s: 3, lc: '#9ae07a' }) +
      S('M78 64C78 58 86 56 88 62C90 66 86 70 82 70C80 70 78 68 78 64Z', '#ff6a5a', { w: 2.4, s: 1.5 }) + F(E(81, 62, 1.4), '#fff') + F(E(86, 65, 1.2), '#fff') + L('M60 96m-10 0a10 10 0 1 1 20 0', 2.4, '#ffd86a', .8),
    head: S('M98 46C92 40 94 32 102 34C102 40 102 44 98 46Z', '#5ac85a', { w: 2.4, s: 1.5 }) + S('M146 44C152 38 150 30 142 32C142 38 142 42 146 44Z', '#5ac85a', { w: 2.4, s: 1.5 }) } },
  emberpup: { s: 1.14, glow: ['#fff0a0', '#ff5a2e', 75, 104, 56], add: {
    body: flame(80, 86, 26, 11, '#ff3a1e', '#ffe25a') + flame(92, 84, 30, 12, '#ff5a2e', '#fff3a0') + S('M90 92C96 96 104 96 108 92', 'none', { w: 0 }) + L('M88 94C96 100 106 98 110 92', 5, O) + L('M88 94C96 100 106 98 110 92', 3, '#3a2a4a') + gem(99, 98, 4.5, '#ff4a6a'),
    tail: flame(18, 72, 40, 15, '#ff3a1e', '#ffe25a') + sparkle(12, 50, 4, '#fff3a0'),
    head: flame(104, 54, 22, 9, '#ff5a2e', '#ffe25a') + flame(114, 52, 26, 10, '#ff3a1e', '#fff3a0') } },
  puffowl: { s: 1.12, glow: ['#e0e8ff', '#6a7aff', 76, 92, 56], add: {
    body: S('M48 58L40 32L60 52Z', '#5a6ad8', { w: 3, s: 2, lc: '#9aaaff' }) + S('M106 56L118 30L98 50Z', '#5a6ad8', { w: 3, s: 2, lc: '#9aaaff' }) +
      L('M74 100l6 -8l-2 8l6 -8', 4, O) + L('M74 100l6 -8l-2 8l6 -8', 2.2, '#ffe25a'),
    wingF: L('M40 92l-6 8l6 0l-6 8', 3.6, O) + L('M40 92l-6 8l6 0l-6 8', 2, '#ffe25a'),
    eyes: L('M66 66l14 4M114 64l-12 4', 3.4) } },
  tidepup: { s: 1.12, glow: ['#d8f8ff', '#4ab8ff', 75, 112, 58], add: {
    hat: S('M92 40L88 24L98 34L104 18L110 32L120 22L120 40Z', '#ffb86a', { w: 3, s: 2, lc: '#ffe8b0' }) + gem(104, 34, 3.6, '#6ff2ff'),
    body: L('M92 98C98 104 110 104 116 98', 4, O) + [0, 1, 2, 3].map(i => S(E(94 + i * 7, 101 + (i % 3 ? 2 : 0), 3), '#fff8f0', { w: 2, s: 1 })).join(''),
    tail: S('M6 124C0 116 4 106 12 108C10 116 12 120 18 124Z', '#aee8ff', { w: 2.6, s: 1.5, lc: '#fff' }) + sparkle(4, 104, 4, '#fff') } },
  gemhopper: { s: 1.12, glow: ['#fff0ff', '#c87aff', 72, 106, 58], add: {
    body: gem(50, 92, 6, '#6ff2ff') + gem(60, 86, 7.5, '#ff7ac8') + gem(72, 84, 6, '#b08aff') + sparkle(42, 80, 4, '#fff'),
    earF: gem(80, 24, 5, '#b08aff') + sparkle(96, 14, 4, '#fff'),
    head: gem(124, 64, 3.6, '#ffe25a') } },
  stormferret: { s: 1.12, glow: ['#fff8c0', '#8a5aff', 70, 104, 56], add: {
    head: L('M110 82L114 66L108 70L114 54', 5, O) + L('M110 82L114 66L108 70L114 54', 2.8, '#fff27a') + L('M122 80L130 68L124 70L132 58', 4.6, O) + L('M122 80L130 68L124 70L132 58', 2.6, '#fff27a'),
    tail: L('M2 64L10 54L6 52L16 42', 5, O) + L('M2 64L10 54L6 52L16 42', 3, '#fff27a') + sparkle(20, 40, 5, '#fffbe0'),
    body: L('M60 94l-4 8l6 0l-4 8M96 96l-4 8l6 0l-4 8', 2.4, '#fff27a') + sparkle(36, 96, 4, '#fffbe0') } },
  drake: { s: 1.15, glow: ['#fff6c0', '#ffb02e', 74, 90, 62], add: {
    head: S('M94 42C86 30 84 18 90 8C96 18 100 30 102 38Z', '#ffe8a0', { w: 3, s: 1.5 }) + S('M114 36C116 22 122 12 132 8C130 20 124 30 120 38Z', '#ffe8a0', { w: 3, s: 1.5 }) + gem(106, 46, 4, '#ff4a6a'),
    body: L('M74 84v8', 4) + S('M66 92h16l2 4v12l-2 4h-16l-2 -4v-12Z', '#ffd24a', { w: 3, s: 2, lc: '#fffbe0', in: F(E(74, 102, 4, 6), '#fff8c0') }) + aura(74, 102, 18, '#fff8c0', '#ffb02e'),
    tail: S('M28 116L22 106L34 112Z', '#ffe8a0', { w: 2.4, s: 1 }) + S('M40 108L36 98L46 104Z', '#ffe8a0', { w: 2.4, s: 1 }) } }
};
function evolve(id, rig) {
  const e = EVO[id], R = rig.root.p, sc = e.s;
  for (const [nid, svg] of Object.entries(e.add)) { const n = findN(rig.root, nid); if (n) n.svg += svg; }
  const [gc, gc2, gx, gy, gr] = e.glow;
  rig.root.svg = aura(gx, gy, gr, gc, gc2) + [[-.8, -.6, 5], [.9, -.8, 4], [-.6, .3, 3.5], [.7, .2, 4.5]].map(([dx, dy, r]) => sparkle(gx + dx * gr * .9, gy + dy * gr * .8, r, '#fffbe0')).join('');
  const tr = `translate(${R[0]} ${R[1]}) scale(${sc}) translate(${-R[0]} ${-R[1]})`;
  const walk = n => { if (n.svg) n.svg = G(tr, n.svg); n.p = [R[0] + (n.p[0] - R[0]) * sc, R[1] + (n.p[1] - R[1]) * sc]; n.c.forEach(walk); };
  walk(rig.root);
  const b = rig.box; rig.box = [R[0] + (b[0] - R[0]) * sc, R[1] + (b[1] - R[1]) * sc, b[2] * sc, b[3] * sc];
  rig.evo = 1;
  return rig;
}
const BASE = { glowbug, mossnail, emberpup, puffowl, tidepup, gemhopper, stormferret, drake };
const rigs = Object.fromEntries(Object.entries(BASE).map(([id, f]) => [id, (evo = 0) => evo ? evolve(id, f(1)) : f()]));
const EVONAME = { glowbug: 'Lumen Beetle', mossnail: 'Grovesnail', emberpup: 'Blazehound', puffowl: 'Stormowl', tidepup: 'Tidecaller', gemhopper: 'Prismhare', stormferret: 'Thunderferret', drake: 'Lantern Wyrm' };

return { rigs, evoName: EVONAME, evoScale: 1, anims, fx, egg, bgTower, ui };
})();
