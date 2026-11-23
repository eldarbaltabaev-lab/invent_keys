// Сервис-воркер для push-уведомлений. Лежит в корне сайта рядом с index.html.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyAuHhCT4Q4ZfEzyG3ewc2UmoQJ-zSL6BeE",
  authDomain: "invent-keys-all-camp.firebaseapp.com",
  projectId: "invent-keys-all-camp",
  storageBucket: "invent-keys-all-camp.firebasestorage.app",
  messagingSenderId: "188893972461",
  appId: "1:188893972461:web:898e6398918be9601989e4"
});
// Уведомления с полем notification браузер показывает сам, пока сайт закрыт.
firebase.messaging();
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : clients.openWindow('./')));
});
