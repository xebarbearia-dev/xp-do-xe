// Service worker do XP do Xê: recebe as notificações do Firebase e abre o app ao tocar.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyCqAnK0rLvxyywVo8PNnRXOOsIYmtWh29I", "authDomain": "xp-do-xe.firebaseapp.com", "projectId": "xp-do-xe", "storageBucket": "xp-do-xe.firebasestorage.app", "messagingSenderId": "304829972476", "appId": "1:304829972476:web:f6ddd9ca2d8093378f7c79"});
firebase.messaging();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
