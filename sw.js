// Keeps the whole game on the phone, so it opens with no internet, and always as one whole build.
// tools/build-web.mjs fills in the names in capitals.
const PREFIX = 'food-game-';
const VERSION = "b11f3b7fb7f6";
const GAME = "/food-geography-game/_expo/static/js/web/index-e40c52d1173d4d29c1ef37f4a1b195fb.js";
const FILES = [
  "./assets/assets/photos/jp-katsu-curry.d6ac5b29493920ec7c81d612c86cf852.jpg",
  "./assets/assets/photos/jp-ramen.c14d033ceddfa5ec2f3eccaa8eae2386.jpg",
  "./assets/assets/photos/jp-sushi-rolls.787b37172ed1658d4817668161af2ec4.jpg",
  "./assets/assets/sounds/drum-roll.e0552de189f3216c98dc46d8f3e54fa6.wav",
  "./assets/assets/sounds/fanfare.26faef67f350e808cb091a467bf84fe9.wav",
  "./assets/assets/sounds/lid-thud.bccf4215222205b365eabf8299dea996.wav",
  "./assets/assets/sounds/plop.6a33dae0f37cda329e6cf72576487476.wav",
  "./assets/node_modules/@expo-google-fonts/bodoni-moda/500Medium/BodoniModa_500Medium.4e909287a871b0ce4c3ba10cc87db20b.ttf",
  "./assets/node_modules/@expo-google-fonts/caprasimo/400Regular/Caprasimo_400Regular.54cc2fb9aeecccedde96c183678cbdd8.ttf",
  "./assets/node_modules/@expo-google-fonts/jost/400Regular/Jost_400Regular.3ccf189874e82464a4233d9dccd41c97.ttf",
  "./assets/node_modules/@expo-google-fonts/jost/600SemiBold/Jost_600SemiBold.50dcc642bc107b54d474ab83800ac187.ttf",
  "./assets/node_modules/@expo-google-fonts/nunito-sans/400Regular/NunitoSans_400Regular.9a446df4acd337a0803b98608aab1e66.ttf",
  "./assets/node_modules/@expo-google-fonts/nunito-sans/700Bold/NunitoSans_700Bold.d16d2c478d30947f35321066f798de6c.ttf",
  "./favicon.ico",
  "./icon-192.png",
  "./manifest.json",
  "./_expo/static/js/web/index-e40c52d1173d4d29c1ef37f4a1b195fb.js"
];
const PAGE = './index.html';
const CACHE = PREFIX + VERSION;

/** These have the fingerprint of their contents in their name, so an old one is never a wrong one. */
const NEVER_CHANGES = /[.-][0-9a-f]{32}\.\w+$/;

/** The page is saved last, so a copy that has its page has everything. */
const pageIn = (cacheName) => caches.match(PAGE, { cacheName });

/** This build's page, but only while its game file is there too: the phone can lose a single file. */
async function wholePage() {
  const [page, game] = await Promise.all([pageIn(CACHE), caches.match(GAME, { cacheName: CACHE, ignoreVary: true })]);
  return game && page;
}

async function saveAll() {
  if (await wholePage()) return;
  // The version in the address gets past any older page that is kept on the way here.
  const response = await fetch(`${PAGE}?v=${VERSION}`, { cache: 'reload' });
  const page = response.ok ? await response.text() : '';
  if (!page.includes(GAME)) throw new Error('This page does not belong to this build');
  try {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })));
    await cache.put(PAGE, new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  } catch (error) {
    await caches.delete(CACHE);
    throw error;
  }
}

/** One save at a time: when two openings repair a lost copy, the one that fails must not undo the other. */
let saving;
const save = () => {
  saving ??= saveAll().finally(() => (saving = undefined));
  return saving;
};

/** Only this game's copies: other pages can share this web address. The oldest comes first. */
const ourCopies = async () => (await caches.keys()).filter((name) => name.startsWith(PREFIX));

/** Keeps this build and the whole one before it, which a game that is open may still be playing from. */
async function tidy() {
  const names = await ourCopies();
  const older = names.slice(0, Math.max(0, names.indexOf(CACHE)));
  const pages = await Promise.all(older.map(pageIn));
  const before = older.filter((_, index) => pages[index]).pop();
  await Promise.all(older.filter((name) => name !== before).map((name) => caches.delete(name)));
}

async function savedFile(request) {
  const saved = await caches.match(request, { cacheName: CACHE, ignoreVary: true });
  if (saved || !NEVER_CHANGES.test(request.url)) return saved;
  for (const cacheName of await ourCopies()) {
    const older = await caches.match(request, { cacheName, ignoreVary: true });
    if (older) return older;
  }
  return undefined;
}

// Should the phone's storage itself fail, the internet is asked, as if there were no worker at all.
const nothing = () => undefined;

async function openPage(event) {
  // Asked here and not only by the game, so that a build that crashes at the start can still be replaced.
  event.waitUntil(self.registration.update().catch(nothing));
  const saved = await wholePage().catch(nothing);
  if (saved) return saved;
  // The phone may have thrown the copy away to make room.
  event.waitUntil(save().catch(nothing));
  return fetch(event.request);
}

const getFile = async (request) => (await savedFile(request).catch(nothing)) ?? fetch(request);

// A save that fails leaves the copy that was there before in charge. The browser tries again at the next visit.
self.addEventListener('install', (event) => event.waitUntil(save().then(() => self.skipWaiting())));

self.addEventListener('activate', (event) => event.waitUntil(tidy().then(() => self.clients.claim())));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(request.mode === 'navigate' ? openPage(event) : getFile(request));
});
