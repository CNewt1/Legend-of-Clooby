const path = require('path'), fs = require('fs'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..');
const table = (f, name) => new Function(fs.readFileSync(path.join(ROOT, f), 'utf8') + `;return ${name};`)();
const KINDS = {
  mons: [table('monsprites.js', 'MonSprites'), id => `img/mons/${id}.webp`, m => m.n],
  heroes: [table('herosprites.js', 'HeroSprites').s, id => `img/heroes/${id}.webp`, () => 6],
  pets: [table('petsprites.js', 'PetSprites'), id => `img/pets/${id}.webp`, () => 6],
  sums: [table('summonsprites.js', 'SumSprites'), id => `img/summons/${id}.webp`, () => 6]
};
const F = JSON.parse(fs.readFileSync(path.join(ROOT, 'art/facing.json'), 'utf8'));
const sums = {}, sum = f => sums[f] || (sums[f] = crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 12));
const bad = [];
let n = 0;
for (const [kind, [spr, img, frames]] of Object.entries(KINDS)) {
  if (!F.face[kind]) bad.push(`${kind}: no facing direction set`);
  for (const id of Object.keys(spr)) {
    n++;
    const e = F[kind] && F[kind][id];
    if (!fs.existsSync(path.join(ROOT, img(id)))) bad.push(`${kind} ${id}: missing ${img(id)}`);
    if (!e) { bad.push(`${kind} ${id}: never reviewed for facing`); continue; }
    if (!fs.existsSync(path.join(ROOT, e.sheet))) { bad.push(`${kind} ${id}: source sheet ${e.sheet} is gone`); continue; }
    if (sum(e.sheet) !== e.sum) bad.push(`${kind} ${id}: ${e.sheet} changed since its facing review (sum now ${sum(e.sheet)})`);
    const fl = e.flip || [], nf = frames(spr[id]);
    if (fl.some(i => !Number.isInteger(i) || i < 0 || i >= nf) || new Set(fl).size !== fl.length) bad.push(`${kind} ${id}: bad flip list ${JSON.stringify(fl)}`);
  }
  for (const id of Object.keys(F[kind] || {})) if (!spr[id]) bad.push(`${kind} ${id}: reviewed but not in the sprite table`);
}
if (bad.length) {
  console.log(bad.join('\n'));
  console.log(`\n${bad.length} facing problem(s). Run python3 tools/facingsheet.py <ids>, check every frame faces the way art/facing.json says (enemies ${F.face.mons}, heroes ${F.face.heroes}, pets ${F.face.pets}, summons ${F.face.sums}), list frames to mirror under "flip", update "sum", then re-run the importer.`);
  process.exit(1);
}
console.log(`facing reviewed for all ${n} sprites`);
