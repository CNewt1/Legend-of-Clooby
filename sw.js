const V = '__V__';
const CACHE = 'clooby-' + V;
const FILES = ['./', 'index.html', 'admin.html', 'manifest.webmanifest', 'art.js', 'rig.js', 'skins.js', 'asclooks.js', 'radart.js', 'radfx_a.js', 'radfx_b.js', 'radlooks_a.js', 'radlooks_b.js', 'druidart.js', 'darkart_hk.js', 'darkart_nc.js', 'v1art.js', 'zone2.js', 'zone3.js', 'zone4.js', 'zone5.js', 'zone6.js', 'zone7.js', 'zone8.js', 'zone9.js', 'zone10.js', 'zone11.js', 'zone12.js', 'zone13.js', 'zone14.js', 'zone15.js', 'zone16.js', 'zone17.js', 'zone18.js', 'zone19.js', 'zone20.js', 'zone21.js', 'zone22.js', 'zone23.js', 'zone24.js', 'zone25.js', 'zone26.js', 'zone27.js', 'zone28.js', 'zone29.js', 'zone30.js', 'hollowart.js', 'hollow1.js', 'hollow2.js', 'hollow3.js', 'hollow4.js', 'hollow5.js', 'hellfx.js', 'skilldata.js', 'skills.js', 'advskills.js', 'ascskills.js', 'skillfx.js', 'fx_common.js', 'fx_warrior.js', 'fx_archer.js', 'fx_mage.js', 'fx_druid.js', 'fx_grove.js', 'fx_pets.js', 'cloud.js', 'pets.js', 'ui.js', 'music.js', 'game.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-32.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('clooby-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.pathname.endsWith('version.json') || u.pathname.endsWith('live.json')) return;
  if (u.origin !== location.origin) {
    if (!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
    e.respondWith(caches.open(CACHE + '-fonts').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res; }))));
    return;
  }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
