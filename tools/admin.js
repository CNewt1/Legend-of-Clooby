const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.goto('file://' + ROOT + '/admin.html'); await p.waitForTimeout(1500);
  const missing = await p.evaluate(() => Object.keys(Core.K).filter(k => !document.querySelector(`[data-p="K.${k}"]`)));
  console.log('K without field:', missing.join(' '));
  console.log('inputs', await p.$$eval('input[data-p]', a => a.length));
  await p.locator('#s-btab').screenshot({ path: OUT + '/adm_btab.png' });
  const cls = p.locator('#s-cls'); await cls.screenshot({ path: OUT + '/adm_cls.png' });
  await b.close();
})();
