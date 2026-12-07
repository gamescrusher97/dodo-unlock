// Dodo Unlock service worker: laptop wala Dodo push bhejta hai -> yahan notification -> tap = unlock page.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json(); } catch { d = { title: "Dodo", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "🔒 Unlock Dodo?", {
    body: d.body || "Tap and touch the fingerprint.",
    data: { url: d.url || "./" },
    tag: "dodo-unlock", renotify: true, requireInteraction: true,
    vibrate: [200, 100, 200],
    actions: [{ action: "open", title: "👆 Unlock" }]
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(e.notification.data.url));
});
