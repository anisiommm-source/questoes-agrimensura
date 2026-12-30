// Guarda o app no aparelho para abrir sem internet. A cada mudança nos arquivos, aumente a VERSAO.
const VERSAO = 'questoes-v2';
const ARQUIVOS = ['./', 'questoes.json', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-mask-192.png', 'icon-mask-512.png', 'apple-180.png',
  'fontes/barlow-400.woff2', 'fontes/barlow-500.woff2', 'fontes/barlow-600.woff2', 'fontes/barlow-700.woff2', 'fontes/barlow-condensed-600.woff2', 'fontes/barlow-condensed-700.woff2'];
const novo = f => new Request(f, { cache: 'reload' });

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(novo))).then(() => self.skipWaiting())));

// Apaga só as versões antigas deste app: o endereço é dividido com outros apps da mesma conta.
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('questoes-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));

// Outro app do mesmo endereço pode limpar os arquivos guardados: ao abrir com internet, repõe o que faltar.
async function repoe() {
  const c = await caches.open(VERSAO), tem = new Set((await c.keys()).map(r => r.url));
  const falta = ARQUIVOS.map(f => new URL(f, self.registration.scope).href).filter(u => !tem.has(u));
  if (falta.length) await c.addAll(falta.map(novo));
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const abre = r.mode === 'navigate';
  e.respondWith(caches.open(VERSAO).then(c => c.match(abre ? './' : r, { ignoreSearch: true })).then(g => g || fetch(r)));
  if (abre) e.waitUntil(repoe().catch(() => {}));
});
