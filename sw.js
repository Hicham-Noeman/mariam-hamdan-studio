// Service worker: keeps the site on the visitor's device so pages and photos open at once.
// - On the first visit it stores the pages, styles, scripts and logos (CORE below).
// - Right after, the page asks it to fetch every photo and page in the background (see warm() in
//   assets/js/site.js), so the Projects page and the others are already there when the visitor goes to them.
// - Photos, icons and fonts are then served from the device; pages, styles and scripts are refreshed
//   from the server when there is a connection and served from the device when there is none.
// After replacing photos or icons under the same names, raise VERSION so visitors get the new files.
const VERSION = "v11";
const STATIC = `mh-static-${VERSION}`;
const MEDIA = `mh-media-${VERSION}`;
const LOCAL = ["localhost", "127.0.0.1", "[::1]"].includes(self.location.hostname);

const CORE = [
  "./", "index.html", "about.html", "services.html", "courses.html", "projects.html", "contact.html", "404.html",
  "assets/css/site.css",
  "assets/js/site.js", "assets/js/config.js", "assets/js/i18n.js", "assets/js/wa-float.js", "assets/js/cards.js",
  "assets/js/home.js", "assets/js/services.js", "assets/js/courses.js", "assets/js/gallery.js", "assets/js/contact.js",
  "assets/img/MH-logo-horizontal-ivory.svg", "assets/img/MH-logo-horizontal-espresso.svg",
  "assets/img/MH-monogram-ivory.svg", "assets/img/MH-monogram-espresso.svg", "assets/img/MH-logo-stacked-ivory.svg",
  "assets/img/MH-pattern-lattice-espresso-overlay.svg", "assets/img/MH-pattern-fluted-ivory-overlay.svg", "assets/img/MH-pattern-lattice-ivory-overlay.svg",
  "assets/icons/MH-favicon.svg", "assets/icons/social/whatsapp.svg", "assets/icons/social/instagram.svg",
  "assets/icons/social/facebook-f.svg", "assets/icons/social/linkedin-in.svg",
];

/** Cloudflare sends about.html on to /about. Chrome will not show a stored page that came from a redirect,
    so pages are kept as plain copies of what the redirect led to. */
const plain = async (res) => (res && res.redirected
  ? new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers })
  : res);
const fetchPlain = async (req, opts) => plain(await fetch(req, opts));

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(STATIC);
    await Promise.all(CORE.map(async (u) => { try { const res = await fetchPlain(u, { cache: "reload" }); if (res.ok) await c.put(u, res); } catch { /* next visit */ } }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith("mh-") && ![STATIC, MEDIA].includes(key)) await caches.delete(key);
    await self.clients.claim();
  })());
});

const isMedia = (url, req) =>
  req.destination === "image" || req.destination === "font" || url.hostname === "fonts.gstatic.com" ||
  /\.(jpe?g|png|webp|avif|gif|svg|ico|woff2?)$/i.test(url.pathname);

/** Photos, icons and fonts: from the device if there, otherwise fetched once and kept. */
async function cacheFirst(req) {
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetchPlain(req);
  if (res.ok || res.type === "opaque") (await caches.open(MEDIA)).put(req, res.clone());
  return res;
}

/** Pages, styles and scripts: fresh from the server, the stored copy when offline. */
async function networkFirst(req) {
  try {
    const res = await fetchPlain(req);
    if (res.ok || res.type === "opaque") (await caches.open(STATIC)).put(req, res.clone()); // opaque: the Google Fonts stylesheet
    return res;
  } catch {
    const hit = await plain(await caches.match(req, { ignoreSearch: true }));
    if (hit) return hit;
    if (req.mode === "navigate") return (await caches.match("404.html")) || Response.error();
    return Response.error();
  }
}

/** Served at once from the device, then quietly refreshed for next time (used online, not on localhost). */
async function staleWhileRevalidate(req, e) {
  const hit = await plain(await caches.match(req, { ignoreSearch: req.mode !== "navigate" }));
  const fresh = fetchPlain(req).then(async (res) => { if (res.ok) await (await caches.open(STATIC)).put(req, res.clone()); return res; }).catch(() => null);
  if (hit) { e.waitUntil(fresh); return hit; }
  return (await fresh) || networkFirst(req);
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  if (!own && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return; // WhatsApp, calendar etc.: untouched
  if (isMedia(url, req)) return e.respondWith(cacheFirst(req));
  // while building the site on this computer, always show the latest edits
  e.respondWith(LOCAL ? networkFirst(req) : staleWhileRevalidate(req, e));
});

/* ---------- background download of everything the page lists ---------- */
self.addEventListener("message", (e) => {
  if (e.data?.type !== "warm" || !Array.isArray(e.data.urls)) return;
  e.waitUntil(warm(e.data.urls));
});
async function warm(urls) {
  const media = await caches.open(MEDIA), stat = await caches.open(STATIC);
  const todo = [];
  for (const u of new Set(urls)) {
    const url = new URL(u, self.location.href);
    if (url.origin !== self.location.origin) continue;
    if (!(await caches.match(url.href, { ignoreSearch: true }))) todo.push(url);
  }
  // three at a time, so it never competes much with what the visitor is looking at
  const worker = async () => {
    for (let url; (url = todo.shift()); ) {
      try {
        const res = await fetchPlain(url.href, { priority: "low" });
        if (res.ok) await (isMedia(url, { destination: "" }) ? media : stat).put(url.href, res);
      } catch { /* offline or gone: try again next visit */ }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
}
