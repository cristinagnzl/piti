// Genera out/sw.js con la lista de archivos para funcionar sin conexión.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { createHash } from "node:crypto";

const OUT = "out";
const files = [];
function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.push("/" + relative(OUT, p).split("\\").join("/"));
  }
}
walk(OUT);
const assets = files.filter((f) => !f.endsWith(".txt") && f !== "/sw.js" && !f.endsWith(".map"));
const pages = assets.filter((f) => f.endsWith("index.html")).map((f) => f.replace(/index\.html$/, ""));
const version = createHash("sha1").update(assets.join("|") + Date.now()).digest("hex").slice(0, 10);

const sw = `// Piti · service worker (generado)
const CACHE = "piti-${version}";
const PRECACHE = ${JSON.stringify([...pages, ...assets.filter((f) => !f.endsWith(".html") || f === "/404.html")])};

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })));
    return;
  }
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match(url.pathname.endsWith("/") ? url.pathname : url.pathname + "/")).then((r) => r || caches.match("/")))
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: url.pathname.endsWith(".txt") }).then((r) => r || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow("/"))));
});
`;
writeFileSync(join(OUT, "sw.js"), sw);
console.log(`sw.js: ${PRECACHE_COUNT()} archivos`);
function PRECACHE_COUNT() { return pages.length + assets.length; }
