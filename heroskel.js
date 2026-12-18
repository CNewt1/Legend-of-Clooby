const HeroSkel = (() => {
const D = Math.PI / 180;
const E = {
  l: u => u,
  i: u => u * u * u,
  o: u => 1 - (1 - u) ** 3,
  io: u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2,
  b: u => { const c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; },
  s: u => u === 0 || u === 1 ? u : 1 - 2 ** (-9 * u) * Math.cos(u * 11)
};
const BONES = {
  warrior: {
    H: 106, F: .58, ox: 16,
    b: [
      ['hips', 'base', null, 0, -106],
      ['torso', 'hips', 'torso', 0, 0],
      ['head', 'torso', 'neck', 0, 6],
      ['crest', 'head', 'crest', 0, 0],
      ['shU', 'torso', 'shU', 0, 0], ['shF', 'shU', 'el', 0, 0], ['shH', 'shF', 'wr', 0, 0], ['shield', 'shF', 'wr', 0, 0],
      ['swU', 'torso', 'swU', 0, 0], ['swF', 'swU', 'el', 0, 0], ['swH', 'swF', 'wr', 0, 0], ['sword', 'swH', 'grip', 0, 0],
      ['thighB', 'hips', 'thighB', 2, -14], ['shinB', 'thighB', 'knee', 0, -20], ['footB', 'shinB', 'ankle', 0, -8],
      ['thighF', 'hips', 'thighF', 0, -14], ['shinF', 'thighF', 'knee', 0, -20], ['footF', 'shinF', 'ankle', 0, -8]
    ],
    z: [['crest', 'crest'], ['thighB', 'thigh_b'], ['footB', 'foot_b'], ['shinB', 'shin_b'], ['swU', 'swU'], ['thighF', 'thigh'], ['footF', 'foot'], ['shinF', 'shin'], ['torso', 'torso'], ['hips', 'hips'],
      ['sword', 'sword'], ['swF', 'swF'], ['swH', 'swH'], ['shU', 'shU'], ['shF', 'shF'], ['shH', 'shH'], ['head', 'head'], ['shield', 'shield']],
    rest: { crest: { r: 22 }, swU: { r: 10 }, swF: { r: -36 }, swH: { r: 6 }, sword: { r: 56 }, shU: { r: -21 }, shF: { r: 149 }, shH: { r: 52 }, shield: { r: -131 }, thighF: { r: -3 }, thighB: { r: 3 } }
  }
};
const PART = { thighB: 'thigh', thighF: 'thigh', shinB: 'shin', shinF: 'shin', footB: 'foot', footF: 'foot' };
const k = (t, o = {}, e) => [t, o, e];
const CLIPS = {};
CLIPS.warrior = (() => {
  const idle = {
    d: 1.6, loop: 1, t: {
      base: [k(0), k(.8, { sy: .978, sx: 1.01 }, 'io'), k(1.6, {}, 'io')],
      torso: [k(0), k(.8, { r: -1, y: -1 }, 'io'), k(1.6, {}, 'io')],
      head: [k(0, { r: -1 }), k(.9, { r: 2, y: 1.5 }, 'io'), k(1.6, { r: -1 }, 'io')],
      swU: [k(0), k(.8, { r: 3 }, 'io'), k(1.6, {}, 'io')], swF: [k(0), k(.85, { r: -4 }, 'io'), k(1.6, {}, 'io')], swH: [k(0), k(.9, { r: 3 }, 'io'), k(1.6, {}, 'io')],
      shU: [k(0), k(.8, { r: -2 }, 'io'), k(1.6, {}, 'io')], shF: [k(0), k(.85, { r: 2 }, 'io'), k(1.6, {}, 'io')],
      thighF: [k(0), k(.8, { r: -2 }, 'io'), k(1.6, {}, 'io')], shinF: [k(0), k(.8, { r: 4 }, 'io'), k(1.6, {}, 'io')], footF: [k(0), k(.8, { r: -2 }, 'io'), k(1.6, {}, 'io')],
      thighB: [k(0), k(.8, { r: -2 }, 'io'), k(1.6, {}, 'io')], shinB: [k(0), k(.8, { r: 4 }, 'io'), k(1.6, {}, 'io')], footB: [k(0), k(.8, { r: -2 }, 'io'), k(1.6, {}, 'io')]
    }
  };
  const walk = {
    d: .6, loop: 1, t: {
      base: [k(0, { y: 1 }), k(.15, { y: -5 }, 'o'), k(.3, { y: 1 }, 'i'), k(.45, { y: -5 }, 'o'), k(.6, { y: 1 }, 'i')],
      hips: [k(0, { r: -2 }), k(.3, { r: 2 }, 'io'), k(.6, { r: -2 }, 'io')],
      torso: [k(0, { r: 3 }), k(.15, { r: 4 }, 'io'), k(.3, { r: 3 }, 'io'), k(.45, { r: 4 }, 'io'), k(.6, { r: 3 }, 'io')],
      head: [k(0, { r: -2 }), k(.15, { r: 0 }, 'io'), k(.3, { r: -2 }, 'io'), k(.45, { r: 0 }, 'io'), k(.6, { r: -2 }, 'io')],
      thighF: [k(0, { r: -22 }), k(.3, { r: 20 }, 'io'), k(.6, { r: -22 }, 'io')],
      shinF: [k(0, { r: 4 }), k(.1, { r: 2 }), k(.3, { r: 8 }), k(.42, { r: 42 }, 'o'), k(.52, { r: 16 }), k(.6, { r: 4 }, 'io')],
      footF: [k(0, { r: 16 }), k(.1, { r: 4 }), k(.3, { r: -24 }), k(.42, { r: -30 }), k(.52, { r: 0 }), k(.6, { r: 16 }, 'io')],
      thighB: [k(0, { r: 20 }), k(.3, { r: -22 }, 'io'), k(.6, { r: 20 }, 'io')],
      shinB: [k(0, { r: 8 }), k(.12, { r: 42 }, 'o'), k(.22, { r: 16 }), k(.3, { r: 4 }, 'io'), k(.4, { r: 2 }), k(.6, { r: 8 })],
      footB: [k(0, { r: -24 }), k(.12, { r: -30 }), k(.22, { r: 0 }), k(.3, { r: 16 }, 'io'), k(.4, { r: 4 }), k(.6, { r: -24 })],
      swU: [k(0, { r: 7 }), k(.3, { r: -7 }, 'io'), k(.6, { r: 7 }, 'io')], swF: [k(0, { r: -2 }), k(.35, { r: -8 }, 'io'), k(.6, { r: -2 }, 'io')],
      shU: [k(0, { r: -5 }), k(.3, { r: 5 }, 'io'), k(.6, { r: -5 }, 'io')]
    }
  };
  const attack = {
    d: .7, hit: .36, face: [[0, 'n'], [.14, 'y'], [.6, 'n']], t: {
      base: [k(0), k(.2, { x: -8, y: 2, r: -4, sy: .95, sx: 1.03 }, 'o'), k(.3, { x: 12, r: 3, sy: 1.04, sx: .97 }, 'i'), k(.36, { x: 20, y: 5, r: 5, sy: .93, sx: 1.06 }, 'o'), k(.48, { x: 18, y: 4, r: 4, sy: .98 }, 'b'), k(.7, {}, 'io')],
      torso: [k(0), k(.2, { r: -9 }, 'o'), k(.36, { r: 10 }, 'i'), k(.5, { r: 6 }, 'b'), k(.7, {}, 'io')],
      head: [k(0), k(.2, { r: -4 }, 'o'), k(.38, { r: 5 }, 'i'), k(.52, { r: 2 }, 'b'), k(.7, {}, 'io')],
      swU: [k(0), k(.2, { r: -132 }, 'b'), k(.3, { r: -90 }, 'i'), k(.36, { r: -12 }, 'i'), k(.46, { r: -2 }, 'o'), k(.7, {}, 'io')],
      swF: [k(0), k(.2, { r: 28 }, 'o'), k(.3, { r: 30 }, 'i'), k(.36, { r: 26 }, 'i'), k(.5, { r: 20 }, 'b'), k(.7, {}, 'io')],
      swH: [k(0), k(.2, { r: 30 }, 'o'), k(.3, { r: 20 }, 'i'), k(.36, { r: 30 }, 'i'), k(.5, { r: 24 }, 'b'), k(.7, {}, 'io')],
      shU: [k(0), k(.2, { r: 10 }, 'o'), k(.36, { r: -14 }, 'i'), k(.5, { r: -8 }, 'b'), k(.7, {}, 'io')],
      shF: [k(0), k(.2, { r: -6 }, 'o'), k(.36, { r: 8 }, 'i'), k(.7, {}, 'io')],
      thighF: [k(0), k(.2, { r: 4 }, 'o'), k(.36, { r: -28 }, 'i'), k(.5, { r: -24 }), k(.7, {}, 'io')],
      shinF: [k(0), k(.2, { r: 6 }, 'o'), k(.36, { r: 20 }, 'i'), k(.5, { r: 18 }), k(.7, {}, 'io')],
      footF: [k(0), k(.2, { r: -10 }, 'o'), k(.36, { r: 8 }, 'i'), k(.5, { r: 6 }), k(.7, {}, 'io')],
      thighB: [k(0), k(.2, { r: -4 }, 'o'), k(.36, { r: 24 }, 'i'), k(.5, { r: 20 }), k(.7, {}, 'io')],
      shinB: [k(0), k(.2, { r: 4 }, 'o'), k(.36, { r: 12 }, 'i'), k(.5, { r: 10 }), k(.7, {}, 'io')],
      footB: [k(0), k(.36, { r: -36 }, 'i'), k(.5, { r: -30 }), k(.7, {}, 'io')]
    }
  };
  const cast = {
    d: .9, hit: .45, face: [[0, 'n'], [.2, 'y'], [.72, 'n']], t: {
      base: [k(0), k(.18, { y: 4, sy: .92, sx: 1.05 }, 'o'), k(.3, { y: -8, sy: 1.06, sx: .96 }, 'o'), k(.45, { y: 0, sy: .92, sx: 1.06 }, 'i'), k(.58, { sy: 1.02, sx: .99 }, 'b'), k(.9, {}, 'io')],
      torso: [k(0), k(.18, { r: 4 }, 'o'), k(.3, { r: -6 }, 'o'), k(.45, { r: -2 }, 'i'), k(.9, {}, 'io')],
      head: [k(0), k(.3, { r: -6 }, 'o'), k(.45, { r: -3 }, 'b'), k(.9, {}, 'io')],
      swU: [k(0), k(.18, { r: 14 }, 'o'), k(.3, { r: -118 }, 'b'), k(.45, { r: -126 }, 'b'), k(.62, { r: -120 }), k(.9, {}, 'io')],
      swF: [k(0), k(.18, { r: -6 }, 'o'), k(.3, { r: 28 }, 'b'), k(.45, { r: 32 }, 'o'), k(.62, { r: 30 }), k(.9, {}, 'io')],
      swH: [k(0), k(.3, { r: 30 }, 'o'), k(.45, { r: 34 }, 'b'), k(.62, { r: 30 }), k(.9, {}, 'io')],
      shU: [k(0), k(.3, { r: -16 }, 'o'), k(.45, { r: -12 }, 'b'), k(.9, {}, 'io')],
      shF: [k(0), k(.3, { r: -10 }, 'o'), k(.9, {}, 'io')],
      thighF: [k(0), k(.18, { r: -8 }, 'o'), k(.45, { r: -10 }), k(.9, {}, 'io')], shinF: [k(0), k(.18, { r: 12 }, 'o'), k(.45, { r: 8 }), k(.9, {}, 'io')], footF: [k(0), k(.18, { r: -4 }, 'o'), k(.45, { r: 2 }), k(.9, {}, 'io')],
      thighB: [k(0), k(.18, { r: 10 }, 'o'), k(.45, { r: 12 }), k(.9, {}, 'io')], shinB: [k(0), k(.18, { r: 8 }, 'o'), k(.9, {}, 'io')], footB: [k(0), k(.18, { r: -18 }, 'o'), k(.45, { r: -12 }), k(.9, {}, 'io')]
    }
  };
  const hit = {
    d: .35, face: [[0, 'h'], [.3, 'n']], t: {
      base: [k(0), k(.06, { x: -12, r: -6, sy: .94, sx: 1.04 }, 'o'), k(.18, { x: -8, r: -2, sy: 1.02 }, 'b'), k(.35, {}, 'io')],
      torso: [k(0), k(.06, { r: -7 }, 'o'), k(.35, {}, 'b')],
      head: [k(0), k(.06, { r: -10, x: -2 }, 'o'), k(.35, {}, 'b')],
      swU: [k(0), k(.06, { r: 16 }, 'o'), k(.35, {}, 'b')], swF: [k(0), k(.06, { r: 12 }, 'o'), k(.35, {}, 'b')], swH: [k(0), k(.06, { r: 10 }, 'o'), k(.35, {}, 'b')],
      shU: [k(0), k(.06, { r: -10 }, 'o'), k(.35, {}, 'b')], shF: [k(0), k(.06, { r: -8 }, 'o'), k(.35, {}, 'b')],
      thighF: [k(0), k(.06, { r: 6 }, 'o'), k(.35, {}, 'io')], thighB: [k(0), k(.06, { r: 8 }, 'o'), k(.35, {}, 'io')]
    }
  };
  const death = {
    d: 1.3, hold: 1, face: [[0, 'h'], [.62, 'b']], t: {
      base: [k(0), k(.22, { x: -8, y: -12, r: -8, sy: 1.03, sx: .98 }, 'o'), k(.68, { x: -28, y: -30, r: -86, sy: 1 }, 'i'), k(.76, { x: -28, y: -36, r: -80, sy: .95, sx: 1.03 }, 'o'), k(.88, { x: -28, y: -30, r: -87 }, 'i'), k(.96, { x: -28, y: -32, r: -85 }, 'o'), k(1.05, { x: -28, y: -30, r: -87 }, 'i'), k(1.3, { x: -28, y: -30, r: -87, a: .55 })],
      torso: [k(0), k(.22, { r: -6 }, 'o'), k(.7, { r: 4 }), k(1.3, { r: 4 })],
      head: [k(0), k(.22, { r: -12 }, 'o'), k(.7, { r: 6 }, 'io'), k(.8, { r: -3 }, 'o'), k(1.3, { r: -2 }, 'io')],
      swU: [k(0), k(.22, { r: 24 }, 'o'), k(.7, { r: 46 }, 'io'), k(.82, { r: 38 }, 'b'), k(1.3, { r: 42 })],
      swF: [k(0), k(.22, { r: 14 }, 'o'), k(.7, { r: 34 }, 'io'), k(1.3, { r: 34 })],
      swH: [k(0), k(.3, { r: 16 }, 'o'), k(.7, { r: 34 }, 'io'), k(1.3, { r: 34 })],
      shU: [k(0), k(.22, { r: -24 }, 'o'), k(.7, { r: -56 }, 'io'), k(.84, { r: -48 }, 'b'), k(1.3, { r: -52 })],
      shF: [k(0), k(.7, { r: -20 }, 'io'), k(1.3, { r: -16 })],
      thighF: [k(0), k(.22, { r: 10 }, 'o'), k(.7, { r: -24 }, 'io'), k(.84, { r: -16 }, 'b'), k(1.3, { r: -18 })],
      shinF: [k(0), k(.22, { r: 16 }, 'o'), k(.7, { r: 10 }), k(1.3, { r: 12 })],
      thighB: [k(0), k(.22, { r: 16 }, 'o'), k(.7, { r: -8 }, 'io'), k(1.3, { r: -4 })],
      shinB: [k(0), k(.22, { r: 24 }, 'o'), k(.7, { r: 16 }), k(1.3, { r: 20 })]
    }
  };
  const leap = {
    d: 1.3, hit: .72, face: [[0, 'n'], [.12, 'y'], [.95, 'n']], t: {
      base: [k(0), k(.15, { y: 8, sy: .86, sx: 1.1 }, 'o'), k(.24, { x: 30, y: -40, r: -5, sy: 1.1, sx: .93 }, 'o'), k(.45, { x: 120, y: -125, r: -10, sy: 1.02, sx: .99 }, 'o'), k(.66, { x: 210, y: -30, r: 6, sy: 1.08, sx: .95 }, 'i'), k(.72, { x: 230, y: 8, r: 6, sy: .88, sx: 1.1 }, 'i'), k(.82, { x: 230, y: 2, r: 3, sy: 1.02, sx: .99 }, 'b'), k(.92, { x: 230 }, 'io'), k(1.08, { x: 130, y: -34, r: -4 }, 'o'), k(1.22, { x: 20, y: 0, sy: .95, sx: 1.03 }, 'i'), k(1.3, {}, 'o')],
      torso: [k(0), k(.15, { r: 8 }, 'o'), k(.45, { r: -8 }, 'o'), k(.72, { r: 12 }, 'i'), k(.86, { r: 6 }, 'b'), k(1.3, {}, 'io')],
      head: [k(0), k(.15, { r: 4 }, 'o'), k(.45, { r: -6 }, 'o'), k(.72, { r: 6 }, 'i'), k(1.3, {}, 'io')],
      swU: [k(0), k(.15, { r: 20 }, 'o'), k(.45, { r: -132 }, 'b'), k(.62, { r: -138 }), k(.72, { r: -12 }, 'i'), k(.86, { r: -2 }, 'b'), k(1.3, {}, 'io')],
      swF: [k(0), k(.15, { r: -4 }, 'o'), k(.45, { r: 28 }, 'o'), k(.62, { r: 30 }), k(.72, { r: 26 }, 'i'), k(.86, { r: 20 }, 'b'), k(1.3, {}, 'io')],
      swH: [k(0), k(.45, { r: 30 }, 'o'), k(.62, { r: 32 }), k(.72, { r: 30 }, 'i'), k(.86, { r: 24 }, 'b'), k(1.3, {}, 'io')],
      shU: [k(0), k(.15, { r: -14 }, 'o'), k(.45, { r: 20 }, 'o'), k(.72, { r: -14 }, 'i'), k(1.3, {}, 'io')],
      shF: [k(0), k(.45, { r: -14 }, 'o'), k(.72, { r: 8 }, 'i'), k(1.3, {}, 'io')],
      thighF: [k(0), k(.15, { r: -24 }, 'o'), k(.24, { r: 8 }, 'o'), k(.45, { r: -50 }, 'o'), k(.66, { r: -20 }), k(.72, { r: -30 }, 'i'), k(.9, { r: -26 }), k(1.08, { r: -18 }), k(1.3, {}, 'io')],
      shinF: [k(0), k(.15, { r: 40 }, 'o'), k(.24, { r: 4 }, 'o'), k(.45, { r: 70 }, 'o'), k(.66, { r: 20 }), k(.72, { r: 34 }, 'i'), k(.9, { r: 28 }), k(1.08, { r: 36 }), k(1.3, {}, 'io')],
      footF: [k(0), k(.15, { r: -16 }), k(.24, { r: 24 }, 'o'), k(.45, { r: -14 }), k(.72, { r: -4 }), k(1.08, { r: -14 }), k(1.3, {}, 'io')],
      thighB: [k(0), k(.15, { r: -16 }, 'o'), k(.24, { r: 26 }, 'o'), k(.45, { r: -20 }, 'o'), k(.66, { r: 10 }), k(.72, { r: 20 }, 'i'), k(.9, { r: 16 }), k(1.08, { r: 0 }), k(1.3, {}, 'io')],
      shinB: [k(0), k(.15, { r: 40 }, 'o'), k(.24, { r: 8 }, 'o'), k(.45, { r: 80 }, 'o'), k(.66, { r: 30 }), k(.72, { r: 16 }, 'i'), k(1.08, { r: 40 }), k(1.3, {}, 'io')],
      footB: [k(0), k(.15, { r: -24 }), k(.24, { r: 30 }, 'o'), k(.45, { r: 10 }), k(.72, { r: -36 }, 'i'), k(.9, { r: -32 }), k(1.08, { r: -30 }), k(1.3, {}, 'io')]
    }
  };
  return { idle, walk, attack, cast, hit, death, leap };
})();
const PR = ['r', 'x', 'y', 'sx', 'sy', 'a'];
function track(ks, t) {
  let i = 0;
  while (i < ks.length - 1 && ks[i + 1][0] <= t) i++;
  const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)];
  const u = b[0] > a[0] ? (E[b[2] || 'io'])(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])))) : 0;
  const o = {};
  for (const p of PR) {
    const d = p === 'sx' || p === 'sy' || p === 'a' ? 1 : 0, va = a[1][p] ?? d, vb = b[1][p] ?? d;
    o[p] = va + (vb - va) * u;
  }
  return o;
}
function step(ks, t, d) {
  let v = d;
  if (ks) for (const [at, x] of ks) if (t >= at) v = x;
  return v;
}
const imgs = {}, waits = {};
function load(id) {
  if (imgs[id]) return Promise.resolve(imgs[id]);
  return waits[id] || (waits[id] = new Promise(res => { const im = new Image(); im.onload = () => res(imgs[id] = im); im.onerror = () => { delete waits[id]; res(null); }; im.src = 'img/heroes/rig_' + id + '.webp'; }));
}
const has = id => typeof RigSprites !== 'undefined' && !!RigSprites[id] && !!BONES[id] && !!CLIPS[id];
function state() { return { clock: 0, blink: 2 + Math.random() * 3, bt: -1, pa: 0, pv: 0, last: null }; }
function clipOf(id, name, an) {
  const c = CLIPS[id][name] || CLIPS[id].idle, d = an ? an.d : c.d;
  return { c, s: c.d / d };
}
function solve(id, name, t, an) {
  const B = BONES[id], { c, s } = clipOf(id, name, an);
  let tt = t * s;
  tt = c.loop ? tt % c.d : Math.min(tt, c.d);
  const L = {};
  L.base = c.t.base ? track(c.t.base, tt) : { r: 0, x: 0, y: 0, sx: 1, sy: 1, a: 1 };
  for (const [n] of B.b) {
    const r = B.rest[n] || {}, o = c.t[n] ? track(c.t[n], tt) : { r: 0, x: 0, y: 0 };
    L[n] = { r: (r.r || 0) + o.r, x: o.x, y: o.y, s: r.s || 1 };
  }
  return { L, tt, face: step(c.face, tt, 'n'), hand: step(c.hand, tt, 'g') };
}
const mul = (m, a, b, c, d, e, f) => [m[0] * a + m[2] * b, m[1] * a + m[3] * b, m[0] * c + m[2] * d, m[1] * c + m[3] * d, m[0] * e + m[2] * f + m[4], m[1] * e + m[3] * f + m[5]];
function world(id, P, st) {
  const B = BONES[id], J = RigSprites[id].j, W = {}, b = P.L.base;
  W.base = mul([1, 0, 0, 1, 0, 0], 1, 0, 0, 1, 0, 0);
  const cr = Math.cos(b.r * D), sr = Math.sin(b.r * D);
  W.base = mul(W.base, cr, sr, -sr, cr, 0, 0);
  W.base = mul(W.base, b.sx, 0, 0, b.sy, 0, 0);
  for (const [n, p, j, x, y] of B.b) {
    const l = P.L[n], r = (l.r + (n === 'crest' && st ? st.pa : 0)) * D, c = Math.cos(r), s = Math.sin(r), o = j ? J[PART[p] || p][j] : [0, 0];
    W[n] = mul(W[p], c * l.s, s * l.s, -s * l.s, c * l.s, o[0] + x + l.x, o[1] + y + l.y);
  }
  return W;
}
function update(st, id, name, t, an, dt) {
  if (!has(id)) return;
  st.clock += dt;
  if (st.bt >= 0) { st.bt += dt; if (st.bt > .14) { st.bt = -1; st.blink = st.clock + 1.6 + Math.random() * 3.4 + (Math.random() < .2 ? -1.3 : 0); } }
  else if (st.clock >= st.blink) st.bt = 0;
  const P = solve(id, name, t, an), W = world(id, P, null), h = W.head, a = Math.atan2(h[1], h[0]) / D, x = h[4] + P.L.base.x, y = h[5] + P.L.base.y;
  if (st.last && dt > 0) {
    const [la, lx, ly, lvx, lvy] = st.last, vx = (x - lx) / dt, vy = (y - ly) / dt, ax = (vx - lvx) / dt, ay = (vy - lvy) / dt, da = ((a - la + 540) % 360) - 180;
    st.pv += (-170 * st.pa - 11 * st.pv) * dt - da * 7 - (ax * .0045 - ay * .0025) * dt * 60;
    st.pv = Math.max(-900, Math.min(900, st.pv));
    st.pa = Math.max(-38, Math.min(38, st.pa + st.pv * dt));
    st.last = [a, x, y, vx, vy];
  } else st.last = [a, x, y, 0, 0];
}
function frame(id, name, t, an, st) {
  const P = solve(id, name, t, an), W = world(id, P, st), A = RigSprites[id].p, B = BONES[id];
  let face = P.face;
  if (face === 'n' && st && st.bt >= 0) face = 'b';
  const part = { head: face === 'b' ? 'head_blink' : face === 'y' ? 'head_yell' : face === 'h' ? 'head_hurt' : 'head', swH: P.hand === 'o' ? 'swO' : 'swH' };
  const L = [];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [bn, pn] of B.z) {
    const q = A[part[bn] || pn], m = W[bn];
    if (!q) continue;
    L.push([q, m]);
    for (const [u, v] of [[-q[4], -q[5]], [q[2] - q[4], -q[5]], [-q[4], q[3] - q[5]], [q[2] - q[4], q[3] - q[5]]]) {
      const X = m[0] * u + m[2] * v + m[4], Y = m[1] * u + m[3] * v + m[5];
      if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
    }
  }
  return { L, box: [x0, y0, x1, y1], root: P.L.base, F: B.F, ox: B.ox };
}
function paint(c, img, fr, s, ox, oy) {
  for (const [q, m] of fr.L) {
    c.setTransform(m[0] * s, m[1] * s, m[2] * s, m[3] * s, m[4] * s + ox, m[5] * s + oy);
    c.drawImage(img, q[0], q[1], q[2], q[3], -q[4], -q[5], q[2], q[3]);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
const cvs = [];
function canvas(i, w, h) {
  const c = cvs[i] || (cvs[i] = document.createElement('canvas'));
  if (c.width < w || c.height < h) { c.width = Math.max(c.width, w); c.height = Math.max(c.height, h); }
  const x = c.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.shadowBlur = 0; x.shadowColor = 'transparent';
  x.clearRect(0, 0, Math.min(c.width, w + 4), Math.min(c.height, h + 4));
  return [c, x];
}
function render(img, fr, s, o = {}) {
  const [x0, y0, x1, y1] = fr.box, p = Math.ceil((o.blur || 0) * 1.6) + 2, ox = Math.round(-x0 * s + p), oy = Math.round(-y0 * s + p);
  const w = Math.ceil((x1 - x0) * s) + p * 2, h = Math.ceil((y1 - y0) * s) + p * 2;
  let [c, x] = canvas(0, w, h);
  paint(x, img, fr, s, ox, oy);
  if (o.blur) {
    const [c2, x2] = canvas(1, w, h);
    x2.shadowColor = o.color; x2.shadowBlur = o.blur;
    for (let i = 0; i < (o.twice ? 2 : 1); i++) x2.drawImage(c, 0, 0, w, h, 0, 0, w, h);
    x2.shadowBlur = 0; x2.shadowColor = 'transparent';
    c = c2; x = x2;
  }
  if (o.flash > 0) {
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = o.flashColor || '#fff'; x.globalAlpha = Math.min(1, o.flash); x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
  }
  return { cv: c, x: -ox, y: -oy, w, h };
}
return { has, load, img: id => imgs[id] || null, state, update, frame, paint, render, BONES, CLIPS };
})();
