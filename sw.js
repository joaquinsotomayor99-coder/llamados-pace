// Service worker mínimo: hace la página instalable. No guarda nada en caché, así los datos siempre son los de Supabase.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
