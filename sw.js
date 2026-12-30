const CACHE = 'learn-1fc3bf0000';
const FILES = ["/french/","/tamil/","/hindi/","/kannada/","/spanish/","/assets/answers-7AGHg3j-.css","/assets/answers-C6tADj0T.js","/assets/baloo-thambi-2-latin-ext-wght-normal-1d48mHnR.woff2","/assets/baloo-thambi-2-latin-wght-normal-B-OI2aOV.woff2","/assets/baloo-thambi-2-tamil-wght-normal-CRoruqxY.woff2","/assets/baloo-thambi-2-vietnamese-wght-normal-D9n8I4OT.woff2","/assets/cloud-BderEU2j.js","/assets/index-BjDj88gi.css","/assets/index-DoDWorYV.js","/assets/main-Bfgw60Xl.js","/assets/main-CBzo9Zeg.js","/assets/main-DdYsGU26.css","/assets/main-fvKrM7Dp.css","/assets/montserrat-cyrillic-ext-wght-normal-Cmc1_LUF.woff2","/assets/montserrat-cyrillic-wght-normal-CMtrrEDB.woff2","/assets/montserrat-extra-wght-normal-CdrXBanE.woff2","/assets/montserrat-latin-ext-wght-normal-CKXsySEY.woff2","/assets/montserrat-latin-wght-normal-CrQEJTpL.woff2","/assets/montserrat-vietnamese-wght-normal-m2h60Grx.woff2","/assets/nunito-cyrillic-ext-wght-normal-BEWlk8EW.woff2","/assets/nunito-cyrillic-wght-normal-DJDsJNs-.woff2","/assets/nunito-extra-wght-normal-BQ39Zfn4.woff2","/assets/nunito-latin-ext-wght-normal-wlO0L6iO.woff2","/assets/nunito-latin-wght-normal-BbTIWeBW.woff2","/assets/nunito-vietnamese-wght-normal-p0GT4an5.woff2"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => /^(learn|senwini)-/.test(k) && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
// A page is always checked with the server, so it never names files that a release has removed.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, e.request.mode === 'navigate' ? { cache: 'no-cache' } : {}).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || Response.error())));
});
