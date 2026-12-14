const CACHE_NAME = 'gugudans-cache-v1.0.1'; // 버전을 v1에서 v2로 올렸습니다. 수정할 때마다 이 숫자를 올리세요.
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// 설치 단계: 새 캐시 생성 및 파일 저장
self.addEventListener('install', (event) => {
  self.skipWaiting(); // 새로운 서비스 워커가 발견되면 즉시 활성화
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// 활성화 단계: 이전 버전의 낡은 캐시들을 모두 삭제 (매우 중요)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('낡은 캐시 삭제 중:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// 요청 단계: 캐시 우선 전략
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
