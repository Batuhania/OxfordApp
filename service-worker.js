const CACHE_NAME = 'oxford-v18.0-cache';
const urlsToCache = [
    './index.html',
    './css/style.css',
    './js/user.js',
    './js/utils.js',
    './js/core.js',
    './js/engine.js',
    './js/data.js',
    './js/packs.js',
    './js/achievements.js',
    './js/games.js',
    './js/onboarding.js',
    './js/app.js',
    './manifest.json'
];

// Install — cache all static assets
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('SW: Cache opened');
                return cache.addAll(urlsToCache);
            })
    );
    self.skipWaiting(); // Activate new SW immediately
});

// Activate — clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => {
                        console.log('SW: Deleting old cache:', name);
                        return caches.delete(name);
                    })
            );
        })
    );
    self.clients.claim(); // Take control immediately
});

// Fetch — Network first for JSON data, cache first for static assets
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);

    // Network first for dictionary.json (always get fresh data)
    if (url.pathname.endsWith('dictionary.json')) {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                    return response;
                })
                .catch(() => caches.match(event.request))
        );
        return;
    }

    // Cache first for static assets
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) return response;
                return fetch(event.request);
            })
    );
});
