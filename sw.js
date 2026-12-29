// Sign Me: installable app + speed.
// Pages: fresh from the network, but if the network is slow (>1.5 s) the last copy opens at once.
// Libraries from the CDN (fixed versions, never change): kept on this computer after the first use.
const C = 'signme-v31';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
  if (u.hostname === 'cdnjs.cloudflare.com' || u.hostname === 'cdn.jsdelivr.net' || u.hostname === 'unpkg.com') {
    e.respondWith(caches.open(C).then(c => c.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }))));
    return;
  }
  if (u.origin !== self.location.origin) return;
  // Video Tutorial: the browser itself talks to the network. A worker that answers a video request downloads the whole file for every jump, and would keep a copy of it.
  if (r.headers.has('range') || r.destination === 'video' || r.destination === 'audio' || /\/tutorial\/|\.(mp4|m4v|mov|webm|m4a|mp3|enc)$/i.test(u.pathname)) return;
  e.respondWith(caches.open(C).then(async c => {
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
    const hit = await c.match(r, { ignoreSearch: true });
    if (!hit) return net;
    return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 1500))]);
  }));
});
