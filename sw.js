/* Fee Diary: keeps the app files on the phone so the next opening is fast.
   Stale-while-revalidate: shows the saved copy at once and updates it in the background. */
const CACHE = "fee-diary-v2";
const HOSTS = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com", "cdnjs.cloudflare.com"];
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const same = u.origin === self.location.origin;
  if (!same && !(HOSTS.includes(u.hostname) && (u.pathname.startsWith("/firebasejs/") || u.hostname !== "www.gstatic.com"))) return;
  if (u.pathname.indexOf("/__/") >= 0) return;
  if (same) {
    // app files: always try the network first so every file is from the same version; cache only when offline
    e.respondWith(fetch(r, { cache: "no-cache" }).then((res) => { if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(r, cp)); } return res; }).catch(() => caches.match(r)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(r, { ignoreSearch: false });
    const net = fetch(r).then(async (res) => {
      if (res && (res.ok || res.type === "opaque")) {
        const changed = same && hit && res.headers.get("etag") && hit.headers.get("etag") !== res.headers.get("etag");
        await c.put(r, res.clone());
        if (changed) (await self.clients.matchAll()).forEach((cl) => cl.postMessage("fd-update"));
      }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
