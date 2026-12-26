// Service worker do XP do Xê: mostra as notificações (enviadas pelo Firebase) e abre o app ao tocar.
// v2: sem bibliotecas externas, mostra o aviso sempre (inclusive com o app aberto).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let j = {};
  try { j = e.data ? e.data.json() : {}; } catch (x) { j = {notification: {body: e.data ? e.data.text() : ''}}; }
  const n = j.notification || j.data || {};
  const link = (j.fcmOptions && j.fcmOptions.link) || (j.data && j.data.link) || './';
  e.waitUntil(self.registration.showNotification(n.title || 'XP do Xê', {
    body: n.body || '', icon: 'icon-192.png', badge: 'icon-192.png', data: {link: link},
    ...(j.data && j.data.forte ? {vibrate: [500, 150, 500, 150, 500], requireInteraction: true, tag: 'alerta', renotify: true} : {})
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
