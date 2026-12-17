// PhD Commons offline shell. Only caches within this application scope are managed.
const CACHE='phdc-shell-v0.7.0',PREFIX='phdc-shell-';
const ASSETS=[
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./style.css?v=0.7.0",
  "./catalog.js?v=0.5.3",
  "./app.js?v=0.7.0",
  "./modules.js?v=0.6.3",
  "./advanced.js?v=0.7.0",
  "./suite.js?v=0.7.0",
  "./integrations.js?v=0.6.3",
  "./workspace.js?v=0.7.0",
  "./pwa.js?v=0.5.3",
  "./integrated/commons-bridge.js?v=0.5.3",
  "./integrated/commons-theme.css?v=0.6.3",
  "./integrated/cost/app-actions.js",
  "./integrated/cost/app-core.js",
  "./integrated/cost/app-render.js",
  "./integrated/cost/icon.svg",
  "./integrated/cost/index.html",
  "./integrated/cost/index.html?v=0.6.3",
  "./integrated/cost/manifest.webmanifest",
  "./integrated/cost/styles.css",
  "./integrated/cost/sw.js",
  "./integrated/delay/app.css",
  "./integrated/delay/app.js",
  "./integrated/delay/icon.svg",
  "./integrated/delay/index.html",
  "./integrated/delay/index.html?v=0.6.3",
  "./integrated/delay/manifest.webmanifest",
  "./integrated/delay/sw.js",
  "./integrated/dilution/index.html",
  "./integrated/dilution/index.html?v=0.6.3",
  "./integrated/gant/icon-192.svg",
  "./integrated/gant/icon-512.svg",
  "./integrated/gant/icon.svg",
  "./integrated/gant/index.html",
  "./integrated/gant/index.html?v=0.6.3",
  "./integrated/gant/manifest.webmanifest",
  "./integrated/gant/sw.js",
  "./integrated/metadata/index.html",
  "./integrated/metadata/index.html?v=0.6.3",
  "./violent/app.v05.js",
  "./violent/favicon.v05.svg",
  "./violent/index.html",
  "./violent/index.html?v=0.6.3",
  "./violent/style.v05.css"
];
const OPTIONAL_LIBS=["https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js", "https://cdn.jsdelivr.net/npm/piexifjs@1.0.6/piexif.min.js", "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"];
const scope=self.registration.scope;
const appURL=x=>new URL(x,scope);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(x=>new Request(appURL(x),{cache:'reload'})));
 // External, pinned libraries are optional: failure must not block app installation.
 await Promise.allSettled(OPTIONAL_LIBS.map(async url=>{let response=await fetch(url,{mode:'no-cors',signal:AbortSignal.timeout(7000)});if(response.ok||response.type==='opaque')await c.put(url,response)}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET')return;
 if(OPTIONAL_LIBS.includes(req.url)){event.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(req);if(cached)return cached;const r=await fetch(req);if(r.ok||r.type==='opaque')await c.put(req,r.clone());return r})());return}
 // Do not handle the other autonomous GitHub Pages apps or unrelated sites.
 if(u.origin!==self.location.origin||!u.href.startsWith(scope))return;
 const relative=u.href.slice(scope.length).split('?')[0];
 const known=ASSETS.some(x=>x.replace(/^\.\//,'').split('?')[0]===relative);
 if(!known&&req.mode!=='navigate')return;
 event.respondWith((async()=>{
  const c=await caches.open(CACHE);
  if(req.mode==='navigate'){
   try{const r=await fetch(req);if(r.ok)await c.put(req,r.clone());return r}catch{
    const cacheHit=await c.match(req,{ignoreSearch:true});if(cacheHit)return cacheHit;
    if(relative===''||relative==='index.html')return (await c.match(appURL('./index.html')))||Response.error();
    if(relative.endsWith('/'))return (await c.match(appURL(relative+'index.html')))||Response.error();
    return Response.error();
   }
  }
  const exact=await c.match(req);if(exact)return exact;
  try{const r=await fetch(req);if(r.ok)await c.put(req,r.clone());return r}catch{return (await c.match(req,{ignoreSearch:true}))||Response.error()}
 })());
});
