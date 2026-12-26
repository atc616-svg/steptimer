// 오프라인에서도 열리게 하고, 새 버전이 올라오면 다음 실행 때 자동으로 바뀌어요.
const CACHE = 'steptimer-v15';
const FILES = ['./', './index.html', './recipes/coffee.js', './recipes/tea.js', './recipes/var.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// 먼저 네트워크에서 최신 파일을 받고, 인터넷이 없으면 저장해 둔 파일을 보여줘요.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
