/* Service worker: receives Syntro Hub pushes while the app is closed. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
importScripts('config.js');

firebase.initializeApp(FIREBASE_CONFIG);
firebase.messaging(); // notification payloads are displayed automatically

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = self.registration.scope;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(target) && 'focus' in c) return c.focus();
    return clients.openWindow(target);
  }));
});
