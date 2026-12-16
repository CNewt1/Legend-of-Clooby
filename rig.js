const Rig = (() => {
const NS = 'http://www.w3.org/2000/svg';
const cache = new Map();
let meas;
function bbox(svg) {
  if (!meas) {
    meas = document.createElementNS(NS, 'svg');
    meas.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:10px;height:10px;visibility:hidden');
    document.body.appendChild(meas);
  }
  meas.innerHTML = svg;
  const b = meas.getBBox();
  meas.innerHTML = '';
  const p = 6;
  return [b.x - p, b.y - p, b.width + p * 2, b.height + p * 2];
}
function bake(svg, k = 2.5, box) {
  const key = k + '|' + svg;
  if (cache.has(key)) return cache.get(key);
  const pr = (async () => {
    const b = box || bbox(svg);
    const w = Math.max(1, Math.ceil(b[2] * k)), h = Math.max(1, Math.ceil(b[3] * k));
    const src = `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="${b.join(' ')}">${svg}</svg>`;
    const img = new Image();
    const url = URL.createObjectURL(new Blob([src], { type: 'image/svg+xml' }));
    img.src = url;
    await img.decode();
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    cv.getContext('2d').drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    return { cv, b };
  })();
  cache.set(key, pr);
  return pr;
}
async function load(rig, k = 2.5) {
  const jobs = [];
  const walk = n => {
    if (n.svg) jobs.push(bake(n.svg, k).then(r => { n.img = r; }));
    n.c.forEach(walk);
  };
  walk(rig.root);
  await Promise.all(jobs);
  return rig;
}
const D2R = Math.PI / 180;
function drawNode(ctx, n, P) {
  const t = P && P[n.id];
  ctx.save();
  if (t) {
    const [px, py] = n.p;
    ctx.translate(px + t.x, py + t.y);
    if (t.r) ctx.rotate(t.r * D2R);
    if (t.sx !== 1 || t.sy !== 1) ctx.scale(t.sx, t.sy);
    ctx.translate(-px, -py);
    if (t.a !== 1) ctx.globalAlpha *= Math.max(0, t.a);
  }
  for (const c of n.c) if (c.z < 0) drawNode(ctx, c, P);
  if (n.img) ctx.drawImage(n.img.cv, n.img.b[0], n.img.b[1], n.img.b[2], n.img.b[3]);
  for (const c of n.c) if (!(c.z < 0)) drawNode(ctx, c, P);
  ctx.restore();
}
const PROPS = ['r', 'x', 'y', 'sx', 'sy', 'a'];
function ease(u, e) {
  if (e === 'l') return u;
  if (e === 'i') return u * u;
  if (e === 'o') return 1 - (1 - u) * (1 - u);
  return u * u * (3 - 2 * u);
}
function sample(an, time) {
  const P = {};
  const t = an.loop ? time % an.d : Math.min(time, an.d);
  for (const id in an.t) {
    const ks = an.t[id];
    let i = 0;
    while (i < ks.length - 1 && ks[i + 1][0] <= t) i++;
    const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)];
    let u = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 0;
    u = ease(Math.max(0, Math.min(1, u)), b[2]);
    const o = {};
    for (const p of PROPS) {
      const d = p === 'sx' || p === 'sy' || p === 'a' ? 1 : 0;
      const va = a[1][p] ?? d, vb = b[1][p] ?? d;
      o[p] = va + (vb - va) * u;
    }
    P[id] = o;
  }
  return P;
}
let scratch;
function draw(ctx, rig, P, x, y, s = 1, o = {}) {
  const root = rig.root;
  const go = c => {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.translate(-root.p[0], -root.p[1]);
    if (o.alpha != null) c.globalAlpha *= o.alpha;
    drawNode(c, root, P);
    c.restore();
  };
  if (o.flash > 0) {
    const cv = ctx.canvas;
    if (!scratch) scratch = document.createElement('canvas');
    if (scratch.width !== cv.width || scratch.height !== cv.height) { scratch.width = cv.width; scratch.height = cv.height; }
    const sc = scratch.getContext('2d');
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.clearRect(0, 0, scratch.width, scratch.height);
    sc.setTransform(ctx.getTransform());
    go(sc);
    sc.setTransform(1, 0, 0, 1, 0, 0);
    sc.globalCompositeOperation = 'source-atop';
    sc.fillStyle = o.flashColor || `rgba(255,255,255,${o.flash})`;
    if (o.flashColor) sc.globalAlpha = o.flash;
    sc.fillRect(0, 0, scratch.width, scratch.height);
    sc.globalAlpha = 1;
    sc.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(scratch, 0, 0);
    ctx.restore();
  } else go(ctx);
}
function shadow(ctx, x, y, w, a = .22) {
  ctx.save();
  ctx.fillStyle = `rgba(40,20,60,${a})`;
  ctx.beginPath();
  ctx.ellipse(x, y, w, w * .22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
class Actor {
  constructor(rig, anims) { this.rig = rig; this.anims = anims; this.play('idle'); }
  play(name, after = 'idle') {
    this.name = name; this.an = this.anims[name]; this.t = 0; this.after = after; this.fired = false;
  }
  update(dt) {
    this.t += dt;
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 4);
    const an = this.an;
    if (an.hit != null && !this.fired && this.t >= an.hit) { this.fired = true; this.onHit && this.onHit(this.name); }
    if (!an.loop && !an.hold && this.t >= an.d && this.after) this.play(this.after);
  }
  pose() { return sample(this.an, this.t); }
  done() { return !this.an.loop && this.t >= this.an.d; }
}
function tint(rig, col, a) {
  const cp = n => {
    const o = { ...n, c: n.c.map(cp) };
    if (n.img) { const cv = document.createElement('canvas'); cv.width = n.img.cv.width; cv.height = n.img.cv.height; const x = cv.getContext('2d'); x.drawImage(n.img.cv, 0, 0); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = a; x.fillStyle = col; x.fillRect(0, 0, cv.width, cv.height); o.img = { ...n.img, cv }; }
    return o;
  };
  return { ...rig, root: cp(rig.root) };
}
return { bake, load, draw, sample, shadow, tint, Actor };
})();
