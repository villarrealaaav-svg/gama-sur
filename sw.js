/* Service worker de la app de Francisco Cab — v16 (AUTODESTRUCCION).
   MODO_OFFLINE APAGADO por orden del usuario (23 dic 2026): la app queda
   SIEMPRE EN LINEA. El codigo del modo sin conexion queda ABAJO, presente
   pero desactivado: para reactivarlo, poner MODO_OFFLINE = true (y volver
   a registrar el SW desde las paginas).

   PROBLEMA (26 dic 2026): en el telefono de Alejandro el Cuantificador
   Makros dejo de cargar tras los cambios de SW v13->v14->v15 del 23 dic:
   pantalla sin datos, espejo sin sincronizar desde el 24 dic y trabas al
   actualizar. El servidor, los datos de Firebase y el codigo del
   Cuantificador estan sanos (verificado cargando la pagina en limpio:
   el espejo sincroniza al instante). Lo unico que cambio para esa
   pagina en esa ventana fue ESTE service worker: un SW viejo atorado en
   el aparato sigue controlando las paginas del origen aunque el archivo
   nuevo ya este en el servidor, y el Cuantificador ni siquiera registra
   el SW por si mismo para forzarlo a actualizarse.

   SOLUCION v16: en el modo activo este SW se AUTODESTRUYE. Al activarse
   borra TODAS las caches del origen, se DESREGISTRA a si mismo y recarga
   las ventanas abiertas una sola vez, ya sin SW de por medio: cada
   pagina carga su version viva directo de la red, que es exactamente el
   modo "siempre en linea" ordenado. Las paginas ya no vuelven a
   registrar ningun SW (se retiraron las llamadas a
   navigator.serviceWorker.register de los HTML). Los datos NO viven en
   el SW: localStorage y Firebase quedan intactos; desregistrar el SW no
   borra datos de ninguna app. */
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
  /* --- SOLO RED + AUTODESTRUCCION (activo): sin precache ni manejador
     fetch (el navegador pide siempre a la red); al activarse limpia
     todas las caches, se desregistra y recarga las ventanas una vez. --- */
  self.addEventListener('install',e=>{self.skipWaiting()});
  self.addEventListener('activate',e=>{e.waitUntil((async()=>{
    try{ const ks=await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); }catch(err){}
    try{ await self.clients.claim(); }catch(err){}
    try{ await self.registration.unregister(); }catch(err){}
    try{ const wins=await self.clients.matchAll({type:'window'});
      for(const c of wins){ try{ await c.navigate(c.url); }catch(err){} } }catch(err){}
  })())});
}
