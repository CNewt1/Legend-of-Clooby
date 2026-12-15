const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const RUNS = (process.env.RUNS || 'jester:warrior,jester:mage,corsair:archer,corsair:druid,blossom:novice,blossom:druid').split(',').map(v => v.split(':'));
(async () => {
  const b = await chromium.launch();
  let total = 0;
  for (const [id, cls] of RUNS) {
    const s = Core.fresh(); s.lvl = 40; s.cls = cls; s.stage = 3; s.best = 21; s.classAsk = true; s.advAsk = true; s.saved = Date.now();
    const C = Core.CLASS[cls]; for (const k of [C.basic, C.core]) s.sk[k] = { lv: 5, c: 0 }; s.load = { basic: C.basic, core: C.core, flex: [null, null, null] };
    s.cos = { own: { ['hskin:' + id]: 1 }, hskin: id, aura: null, outfit: null, pet: {} };
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(v => { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } }, JSON.stringify(s));
    const p = await ctx.newPage();
    let errs = 0;
    p.on('pageerror', e => { errs++; console.log(id, cls, 'pageerror:', e.message); });
    await p.goto('file://' + ROOT + '/index.html');
    await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
    await p.evaluate(() => closeModal && closeModal());
    await p.waitForTimeout(4000);
    await p.screenshot({ path: `${OUT}/hw_${id}_${cls}.png`, clip: { x: 0, y: 0, width: 390, height: 300 } });
    const worn = await p.evaluate(() => JSON.parse(localStorage.getItem('clooby.save.v1')).cos.hskin);
    console.log(id, cls, 'worn', worn, 'errors', errs); total += errs;
    await ctx.close();
  }
  console.log('total errors', total);
  await b.close();
})();
