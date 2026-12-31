/* Lacrium - desenvolvido por Adilton Andre. Guarda só as telas do app para abrir rápido.
   Documentos e dados nunca ficam aqui: vêm sempre do servidor. */
var VERSAO = 'lacrium-20261231125918';
var TELAS = ['./', 'estilo.css', 'config.js', 'base.js', 'novidades.js', 'instalar.js', 'imagem.js', 'voz.js', 'duvidas.js', 'painel.js', 'app.js', 'manifest.json', 'icones/icone.svg', 'fundo-entrada.png', 'vendor/figtree.woff2', 'vendor/plexmono.woff2', 'vendor/qrcode.js'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(TELAS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('lacrium-') === 0 && k !== VERSAO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  /* Primeiro a internet, para nunca ficar em versão velha; a cópia só entra sem conexão. */
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r.ok && !u.search) { var c = r.clone(); caches.open(VERSAO).then(function (x) { x.put(e.request, c); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./'); }); }));
});
