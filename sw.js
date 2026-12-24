/* Service worker de la app de Francisco Cab.
   MODO_OFFLINE APAGADO por orden del usuario (23 dic 2026): la app queda
   SIEMPRE EN LINEA. En este modo el SW no precachea nada ni sirve copias
   guardadas: cada pagina carga su version viva de la red y, al activarse,
   se borran TODAS las caches anteriores (las apps instaladas sueltan la
   copia vieja). El codigo del modo sin conexion queda ABAJO, presente pero
   desactivado: para reactivarlo, poner MODO_OFFLINE = true. */
const MODO_OFFLINE = false;
const CACHE = 'francisco-cab-v15';
const CORE=['./','./index.html','./negocios.html','./casa.html','./personal.html','./lienzo.html','./calculadoras.html','./pagos-negocio.html','./directorio.html','./gama-sur.html','./calendario-francisco.html','./calendario-esposa.html','./calendario-familiar.html','./clientes.html','./control-oficina.html','./cotizador-trabajos.html','./cotizacion-logistica.html','./cuantificador-amenidades.html','./benchmark-losas.html','./dashboard-proyectos.html','./logistica-3d.html','./precios.html','./administracion-hospital-zumaya.html','./formatos-hospital-zumaya.html','./formatos-hospital-zumaya-ver.html','./styles.css','./app.js','./modo-obra.js','./gamasur-img.js','./manifest.json','./manifest-francisco.json','./manifest-esposa.json','./manifest-calendario.json','./icon.svg'];
if (MODO_OFFLINE){
  /* --- Modo sin conexion (DESACTIVADO): precache y respaldo en cache --- */
  self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
  self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
  self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
   e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
} else {
  /* --- SOLO RED (activo): sin precache, sin servir copias; al activarse limpia todas las caches --- */
  self.addEventListener('install',e=>{self.skipWaiting()});
  self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
  /* Sin manejador fetch: el navegador pide siempre a la red. */
}
