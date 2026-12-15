const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = require('playwright');
const Core = require(ROOT + '/game.js');
const go = require('./nav');
const API = 'https://mock.supabase.test';
const day = 864e5, iso = t => new Date(t).toISOString();
const live = {
  news: [{ id: 'n1', title: 'Hello <b>heroes</b>', body: 'Line one\nLine two', from: iso(Date.now() - day), to: iso(Date.now() + day) }, { id: 'old', title: 'Old', body: 'gone', from: iso(Date.now() - 3 * day), to: iso(Date.now() - 2 * day) }],
  events: [{ id: 'e1', name: 'Gold Rush', text: 'Shiny.', from: iso(Date.now() - day), to: iso(Date.now() + 2 * day), boost: { gold: 2, luck: 1.5 } }],
  sales: [{ type: 'hskin', id: 'bone', off: 40, from: iso(Date.now() - day), to: iso(Date.now() + day) }],
  tune: { 'K.hskinCost': 600 }
};
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/json' };
const srv = http.createServer((q, res) => {
  const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (u === '/live.json') { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(live)); return; }
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  let body = fs.readFileSync(f);
  if (u === '/cloud.js') body = body.toString().replace(/url: '[^']*'/, `url: '${API}'`).replace(/key: '[^']*'/, "key: 'anon'").replace("web: 'https://cnewt1.github.io/Legend-of-Clooby/'", "web: 'http://localhost:8765/'");
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(body);
}).listen(8765);

const db = { saves: {}, scores: { u2: { user_id: 'u2', name: 'Rival', cls: 'Paladin', stage: 40, tower: 30, cp: 9e9 }, u3: { user_id: 'u3', name: '<i>x</i>', cls: 'Mage', stage: 5, tower: 1, cp: 10 } } };
const cloudHero = Core.fresh(); Object.assign(cloudHero, { lvl: 33, best: 24, stage: 25, cls: 'archer', classAsk: true, advAsk: true, saved: Date.now() - 3600e3 }); cloudHero.tot.play = 99999;
db.saves.u1 = { data: cloudHero, updated_at: iso(Date.now() - 3600e3) };
const log = [];
async function mock(route) {
  const q = route.request(), u = new URL(q.url()), m = q.method(), p = u.pathname, body = q.postDataJSON ? (() => { try { return q.postDataJSON(); } catch (e) { return null; } })() : null;
  const auth = q.headers()['authorization'] || '';
  log.push(`${m} ${p}${u.search}`);
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*', 'Access-Control-Expose-Headers': 'Content-Range' };
  const json = (o, st = 200, h = {}) => route.fulfill({ status: st, headers: { ...cors, 'Content-Type': 'application/json', ...h }, body: JSON.stringify(o) });
  if (m === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  const sess = { access_token: 'tok1', refresh_token: 'ref1', expires_in: 3600, user: { id: 'u1', email: 'hero@example.com' } };
  if (p === '/auth/v1/otp') return json({});
  if (p === '/auth/v1/verify') return body.token === '123456' ? json(sess) : json({ msg: 'Token has expired or is invalid' }, 403);
  if (p === '/auth/v1/user') return json(sess.user);
  if (p === '/auth/v1/logout') return route.fulfill({ status: 204, headers: cors });
  const me = auth === 'Bearer tok1' ? 'u1' : null;
  if (p === '/rest/v1/saves') {
    if (m === 'GET') return json(me && db.saves[me] ? [db.saves[me]] : []);
    if (!me || body.user_id !== me) return json({ message: 'denied' }, 403);
    db.saves[me] = { data: body.data, updated_at: body.updated_at }; return route.fulfill({ status: 201, headers: cors });
  }
  if (p === '/rest/v1/scores') {
    if (m === 'POST') { if (!me || body.user_id !== me) return json({ message: 'denied' }, 403); db.scores[me] = body; return route.fulfill({ status: 201, headers: cors }); }
    const rows = Object.values(db.scores), sel = u.searchParams;
    if (sel.get('user_id')) return json(rows.filter(r => 'eq.' + r.user_id === sel.get('user_id')));
    for (const k of ['stage', 'tower', 'cp']) if (sel.get(k)) { const v = +sel.get(k).slice(3); const n = rows.filter(r => r[k] > v).length; return json([], 200, { 'Content-Range': `0-0/${n}` }); }
    const col = sel.get('order').split('.')[0];
    return json(rows.sort((a, b) => b[col] - a[col]));
  }
  return json({ message: 'unknown' }, 404);
}
const fails = [];
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails.push(m); };
(async () => {
  const b = await chromium.launch();
  const local = Core.fresh(); Object.assign(local, { lvl: 12, best: 6, stage: 7, saved: Date.now(), curseOn: 1, curse: 1000, classAsk: true });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route(API + '/**', mock);
  await ctx.addInitScript(v => { try { if (!sessionStorage.x) { localStorage.setItem('clooby.save.v1', v); sessionStorage.x = 1; } } catch (e) { } }, JSON.stringify(local));
  const p = await ctx.newPage();
  let errs = 0; p.on('pageerror', e => { errs++; console.log('pageerror:', e.message); });
  p.on('console', m => { if (m.type() === 'error') console.log('console:', m.text()); });
  await p.goto('http://localhost:8765/index.html');
  await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' });
  await p.waitForSelector('#modal.show', { timeout: 8000 }).catch(() => { });
  const news = await p.locator('#mbox').innerHTML();
  ok(news.includes('Hello &lt;b&gt;heroes&lt;/b&gt;') && news.includes('Line one<br>Line two'), 'news shows once, escaped, with line breaks');
  ok(!news.includes('gone'), 'expired news is skipped');
  await p.locator('#mbox button').last().click();
  ok(/Gold Rush/.test(await p.locator('#evt').textContent()), 'event pill shows the event');
  await p.locator('#evt').click(); await p.waitForTimeout(300);
  const ev = await p.locator('#mbox').textContent();
  ok(ev.includes('2x gold') && ev.includes('1.5x chest luck') && ev.includes('Bone Knight'), 'event dialog lists boosts and the sale');
  await p.screenshot({ path: OUT + '/cl_event.png' });
  await p.locator('#mbox button', { hasText: 'Close' }).click();
  await go(p, 'shop'); await p.locator('[data-st="looks"]').click(); await p.waitForTimeout(500);
  const bone = await p.locator('[data-cos="hskin"][data-id="bone"]').textContent(), surf = await p.locator('[data-cos="hskin"][data-id="surf"]').textContent();
  ok(bone.includes('360') && bone.includes('600') && surf.trim() === '600', `sale price and live tune apply (bone "${bone.trim()}", surf "${surf.trim()}")`);
  await p.screenshot({ path: OUT + '/cl_sale.png' });

  await go(p, 'set'); await p.waitForTimeout(200);
  ok(await p.locator('#cloudsec').isVisible(), 'cloud section shows when configured');
  await p.locator('#cemail').fill('hero@example.com'); await p.locator('#csend').click();
  await p.waitForSelector('#ccode');
  await p.locator('#ccode').fill('000000'); await p.locator('#cver').click(); await p.waitForTimeout(400);
  ok(/invalid/.test(await p.locator('#cmsg').textContent()), 'wrong code shows the server message');
  await p.locator('#ccode').fill('123 456'); await p.locator('#cver').click();
  await p.waitForSelector('#modal.show', { timeout: 5000 });
  const pick = await p.locator('#mbox').textContent();
  ok(pick.includes('level 33, stage 24') && pick.includes('level 12, stage 6'), 'conflict dialog describes both heroes');
  await p.screenshot({ path: OUT + '/cl_pick.png' });
  await p.locator('#mbox button', { hasText: 'Load the cloud' }).click(); await p.waitForTimeout(800);
  const after = await p.evaluate(() => JSON.parse(localStorage.getItem('clooby.save.v1')));
  ok(after.lvl === 33 && after.best === 24, 'cloud hero loaded');
  ok(db.saves.u1.data.lvl === 33 && db.saves.u1.data.saved > cloudHero.saved, 'loaded hero pushed back to the cloud');
  const bak = await p.evaluate(() => JSON.parse(localStorage.getItem('clooby.save.bak')));
  ok(bak && bak.lvl === 12, 'device hero kept in the backup slot');
  await p.locator('#cname').fill('Clooby'); await p.locator('#cnsave').click(); await p.waitForTimeout(500);
  ok(db.scores.u1 && db.scores.u1.name === 'Clooby' && db.scores.u1.stage === 24, 'name and score saved');

  await go(p, 'rank'); await p.waitForSelector('.rk', { timeout: 5000 });
  const rb = await p.locator('#rbody').innerHTML();
  ok(rb.includes('Rival') && rb.includes('&lt;i&gt;x&lt;/i&gt;') && rb.includes('#2'), 'stage board renders, names escaped, my rank shown');
  ok((await p.locator('.rk.me').count()) === 1, 'my row highlighted');
  await p.screenshot({ path: OUT + '/cl_rank.png' });
  await p.locator('[data-r="tower"]').click(); await p.waitForTimeout(500);
  ok((await p.locator('#rbody').textContent()).includes('Floor 30'), 'tower board renders');

  const before = db.saves.u1.updated_at;
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await p.waitForTimeout(600);
  ok(db.saves.u1.updated_at !== before, 'leaving the page pushes a cloud save');
  await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); });

  await go(p, 'set'); await p.locator('#cout').click(); await p.waitForTimeout(400);
  ok(await p.locator('#cemail').isVisible(), 'sign out returns to the email form');

  await p.goto('about:blank');
  await p.goto('http://localhost:8765/index.html#access_token=tok1&refresh_token=ref1&expires_in=3600&token_type=bearer&type=magiclink');
  await p.waitForSelector('#load', { state: 'detached', timeout: 90000 }); await p.locator('#title').click(); await p.waitForSelector('#title', { state: 'detached' }); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => !location.hash && JSON.parse(localStorage.getItem('clooby.auth')).id === 'u1'), 'magic link signs in and clears the hash');
  ok(log.some(l => l.startsWith('GET /auth/v1/user')), 'magic link fetches the user');
  ok(log.some(l => l.startsWith('POST /auth/v1/otp?redirect_to=http%3A%2F%2Flocalhost%3A8765%2F')), 'link redirects to the web version');

  ok(errs === 0, 'no page errors');
  await b.close(); srv.close();
  console.log(fails.length ? `${fails.length} failed` : 'all passed');
  process.exit(fails.length ? 1 : 0);
})();
