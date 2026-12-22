// Mesaí · service worker: abre o app mesmo com sinal fraco ou sem internet.
// Estratégia: o "casco" do app (HTML, CSS, JS, imagens) vem do cache primeiro e é atualizado em segundo plano.
// Mapas e fotos de terceiros não são guardados.
const VERSAO = 'mesai-rede-primeiro-349';
const CASCO = [
  './', 'index.html', 'manifest.webmanifest',
  'css/tokens.css', 'css/app.css', 'css/dark.css', 'css/mesai-dark.css', 'css/ofertas.css', 'js/tema.js', 'js/data.js', 'js/config.js', 'js/api.js', 'js/app.js', 'js/abertura.js', 'js/gmap.js', 'js/sync.js', 'js/boas-vindas.js', 'js/ofertas.js', 'assets/boas-vindas.jpg', 'js/seguranca.js', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css',
  'assets/mesai-logo.png', 'assets/avatar.jpg', 'assets/icon-192.png', 'assets/icon-512.png',
  'assets/cat-regional.jpg', 'assets/cat-hamburguer.jpg', 'assets/cat-cafe.jpg', 'assets/cat-pizza.jpg',
  'assets/cat-lanches.jpg', 'assets/cat-pastel.jpg', 'assets/cat-todos.jpg', 'assets/cat-sushi.jpg', 'assets/cat-acai.jpg','assets/cat-bar.jpg', 'assets/cat-doces.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(CASCO)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // fotos e mapas de terceiros passam direto
  // Rede primeiro: sempre busca a versão nova; sem internet, usa o cache
  e.respondWith(
    fetch(req).then(res => {
      // copia antes de devolver: depois que a página lê a resposta, não dá mais para copiar
      if (res && res.ok) { const copia = res.clone(); e.waitUntil(caches.open(VERSAO).then(c => c.put(req, copia)).catch(() => {})); }
      return res;
    }).catch(() => caches.match(req)
      .then(r => r || caches.match(req, { ignoreSearch: true })) // mesmo arquivo com outro ?v=
      .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
      .then(r => r || Response.error()))
  );
});
