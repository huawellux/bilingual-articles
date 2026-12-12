// The packager substitutes a content hash and the exact public reading files.
const BOOK = 'br-ipad-books-' + '__REVISION__';
const AUDIO = 'br-ipad-audio-1';
const ROOT = self.registration.scope;
const files = __READING_FILES__.map(file => new URL(file, ROOT).href);
const entries = new Set(files);
const audioOrigin = 'https://audio.bilingoread.tech';
async function installLibrary() {
  const cache = await caches.open(BOOK);
  // Limit concurrent requests on mobile connections. Only activate a complete edition.
  let cursor = 0;
  async function pull() {
    while (cursor < files.length) {
      const url = files[cursor++];
      const r = await fetch(url, {cache:'reload'});
      if (!r.ok || r.status !== 200 || new URL(r.url).origin !== self.location.origin ||
          (!entries.has(r.url) && !r.url.endsWith('/ipad/')) ||
          (r.headers.get('content-type')?.includes('text/html') && /\.(?:css|js|png|webmanifest|gif|jpg)$/i.test(url))) {
        throw Error('Missing resource ' + url);
      }
      await cache.put(url, r);
    }
  }
  await Promise.all(Array.from({length:5}, pull));
}
self.addEventListener('install', e => e.waitUntil(installLibrary()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith('br-ipad-books-') && key !== BOOK) await caches.delete(key);
  }
  await self.clients.claim();
})()));
function canonical(url) {
  const clean = new URL(url.pathname, url.origin);
  if (clean.href === ROOT+'index.html' || clean.href === ROOT+'index') return ROOT;
  if (clean.href.startsWith(ROOT)) clean.pathname = clean.pathname.replace(/\.html$/, '');
  return clean.href;
}
async function readAudio(request) {
  const hit = await (await caches.open(AUDIO)).match(request.url);
  if (!hit) return fetch(request);
  const range = request.headers.get('Range');
  if (!range) return hit;
  const m = /^bytes=(\d*)-(\d*)$/i.exec(range);
  const body = await hit.blob(), size = body.size;
  const begin = !m ? NaN : m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m && m[1] && m[2] ? Math.min(Number(m[2]),size-1) : size-1;
  if (!Number.isInteger(begin) || begin > end) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  return new Response(body.slice(begin,end+1),{status:206,headers:{
    'Content-Type':'audio/mpeg','Content-Length':String(end-begin+1),
    'Accept-Ranges':'bytes','Content-Range':'bytes '+begin+'-'+end+'/'+size
  }});
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === audioOrigin && /^\/assets\/audio\/.+\.mp3$/.test(url.pathname)) {
    e.respondWith(readAudio(req));
    return;
  }
  const key = canonical(url);
  if (entries.has(key)) e.respondWith((async () => {
    const cache = await caches.open(BOOK);
    return (await cache.match(key)) || fetch(req);
  })());
});
