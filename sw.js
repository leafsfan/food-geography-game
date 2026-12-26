// Keeps the whole game on the phone, so it opens with no internet, and always as one whole build.
// tools/build-web.mjs fills in the names in capitals.
const PREFIX = 'food-game-';
const VERSION = "ee4754e8317b";
const GAME = "/food-geography-game/_expo/static/js/web/index-e17b07128ee36dd109b31ba53cdfa0af.js";
const FILES = [
  "./assets/assets/photos/au-lamingtons.b68169ea2d1a84a48df24e5b86f45891.jpg",
  "./assets/assets/photos/au-meat-pie.2cb7c35ba7666728f4c0f7a6138a9d7f.jpg",
  "./assets/assets/photos/br-feijoada.635b0e31f32ce53492ab76a1f7bc9564.jpg",
  "./assets/assets/photos/br-pao-de-queijo.cfc2fb9adad66f7b9df63ce5f1f79d86.jpg",
  "./assets/assets/photos/cn-dumplings.fcab071074e56c7066a6eac44245a1e1.jpg",
  "./assets/assets/photos/cn-egg-fried-rice.7c50b102ed43b61240074bfba8582e76.jpg",
  "./assets/assets/photos/cn-mapo-tofu.39ffb721a9da023969e2d28fea665145.jpg",
  "./assets/assets/photos/de-kasespatzle.715ede731a48c5ebfa7e59fb2e4f69bc.jpg",
  "./assets/assets/photos/de-sauerbraten.59869338efe3a96f4cf71736faed17ed.jpg",
  "./assets/assets/photos/es-paella.b86f3768b1568773523ded758f05d558.jpg",
  "./assets/assets/photos/es-tortilla-espanola.29554ddb0abd510735857c39621e09c0.jpg",
  "./assets/assets/photos/et-doro-wat-with-injera.49b2efd0d2889be2fed77b85fd301f9c.jpg",
  "./assets/assets/photos/fr-beef-bourguignon.3e5c950b736093fdcf27755662e189d0.jpg",
  "./assets/assets/photos/fr-crepes.eaf31e23b574e53a81bd5406e974a2d7.jpg",
  "./assets/assets/photos/fr-ratatouille.430ab2b56732adec99d691c952bd7360.jpg",
  "./assets/assets/photos/gb-eng-fish-and-chips.f5a18f1d0f21c3acdb9c92a6a0258c57.jpg",
  "./assets/assets/photos/gb-eng-shepherds-pie.2c0dc87d126202fc7ce5000ef95f2de9.jpg",
  "./assets/assets/photos/in-biryani.80d84b70b05adcf98fe8e502a113f6cd.jpg",
  "./assets/assets/photos/in-butter-chicken.8f13491da911aae8a3d3881f8a3204e7.jpg",
  "./assets/assets/photos/in-chana-masala.101feefe81f1eddc60a53dc3f882dc60.jpg",
  "./assets/assets/photos/it-lasagne.4a96da7d3c2bfb51df2e4ffb637aca43.jpg",
  "./assets/assets/photos/it-risotto-alla-milanese.51b1c849d2c45d0f69897a7363a08324.jpg",
  "./assets/assets/photos/it-spaghetti-with-tomato-sauce.6325847b5d31d0c7c7db12d176e40562.jpg",
  "./assets/assets/photos/jm-jerk-chicken.5d94c7a3f37987c3b1afa3e29fb91a94.jpg",
  "./assets/assets/photos/jp-katsu-curry.d6ac5b29493920ec7c81d612c86cf852.jpg",
  "./assets/assets/photos/jp-ramen.c14d033ceddfa5ec2f3eccaa8eae2386.jpg",
  "./assets/assets/photos/jp-sushi-rolls.787b37172ed1658d4817668161af2ec4.jpg",
  "./assets/assets/photos/lb-kibbeh.87e1a7fb4a43a07b9fb59056a2358006.jpg",
  "./assets/assets/photos/lb-tabbouleh.69e267dcb6a921388e40d63e342dd113.jpg",
  "./assets/assets/photos/ma-chicken-tagine.696ce66905b54feaf12e6b90b7675e30.jpg",
  "./assets/assets/photos/ma-couscous-with-seven-vegetables.bf893c2a4d9b65c450fa917b876233a0.jpg",
  "./assets/assets/photos/mx-enchiladas.0819b2dc1cbed518dce26359171fab25.jpg",
  "./assets/assets/photos/mx-mole-poblano.20dd17cce1dd31a1073ad713220a13fc.jpg",
  "./assets/assets/photos/mx-tacos.120dd7b842b922782419edf2ec36682b.jpg",
  "./assets/assets/photos/pe-aji-de-gallina.9c4f3f71f09917995936e5fcc89994e9.jpg",
  "./assets/assets/photos/pe-lomo-saltado.90d35ae88148a4619721f9b32bbe975a.jpg",
  "./assets/assets/photos/th-green-curry.ea630c8b0a4a9b685282d02e74112bb4.jpg",
  "./assets/assets/photos/th-pad-thai.038317e28599a3c5999059466040dc52.jpg",
  "./assets/assets/photos/th-tom-yum-soup.3daff20b4cc632b198fd72db537aa529.jpg",
  "./assets/assets/photos/tr-kofte.347cecf2266c1299aeaeacd55cc9e64a.jpg",
  "./assets/assets/photos/tr-manti.6bd869f361a8b4038dc89a7377ea8867.jpg",
  "./assets/assets/photos/us-gumbo.322997fb96bfb4a128d125b193809bf6.jpg",
  "./assets/assets/photos/us-hamburger.9424b55c993a6d4be63d8a865cdf5ceb.jpg",
  "./assets/assets/photos/us-mac-and-cheese.3a66362191a58fdf677c89aa0c920d29.jpg",
  "./assets/assets/photos/za-bobotie.ae9d736dabef7f3f9dc92e0de3d62cbf.jpg",
  "./assets/assets/sounds/drum-roll.e0552de189f3216c98dc46d8f3e54fa6.wav",
  "./assets/assets/sounds/fanfare.26faef67f350e808cb091a467bf84fe9.wav",
  "./assets/assets/sounds/lid-thud.bccf4215222205b365eabf8299dea996.wav",
  "./assets/assets/sounds/plop.6a33dae0f37cda329e6cf72576487476.wav",
  "./assets/node_modules/@expo-google-fonts/bodoni-moda/500Medium/BodoniModa_500Medium.4e909287a871b0ce4c3ba10cc87db20b.ttf",
  "./assets/node_modules/@expo-google-fonts/dynapuff/700Bold/DynaPuff_700Bold.cfaae8a849848b05ecbf14b22d88555a.ttf",
  "./assets/node_modules/@expo-google-fonts/jost/400Regular/Jost_400Regular.3ccf189874e82464a4233d9dccd41c97.ttf",
  "./assets/node_modules/@expo-google-fonts/jost/600SemiBold/Jost_600SemiBold.50dcc642bc107b54d474ab83800ac187.ttf",
  "./assets/node_modules/@expo-google-fonts/nunito-sans/400Regular/NunitoSans_400Regular.9a446df4acd337a0803b98608aab1e66.ttf",
  "./assets/node_modules/@expo-google-fonts/nunito-sans/700Bold/NunitoSans_700Bold.d16d2c478d30947f35321066f798de6c.ttf",
  "./favicon.ico",
  "./icon-192.png",
  "./manifest.json",
  "./_expo/static/js/web/index-e17b07128ee36dd109b31ba53cdfa0af.js"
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

// Should the phone's storage itself fail, the internet is asked, as if there were no worker at all.
const nothing = () => undefined;

/** Only this game's copies: other pages can share this web address. The one made first comes first. */
const ourCopies = async () => (await caches.keys()).filter((name) => name.startsWith(PREFIX));

/** After one that fails no other is started, but those on their way may still arrive. */
async function sixAtATime(files, work) {
  const waiting = [...files];
  const oneByOne = async () => {
    try {
      while (waiting.length) await work(waiting.shift());
    } catch (error) {
      waiting.length = 0;
      throw error;
    }
  };
  const ends = await Promise.allSettled(Array.from({ length: 6 }, oneByOne));
  const failed = ends.find(({ status }) => status === 'rejected');
  if (failed) throw failed.reason;
}

/** Puts a file into this build's copy from any copy that has it with its contents. Tells whether it is there now. */
async function take(cache, file) {
  for (const cacheName of [CACHE, ...(await ourCopies())]) {
    try {
      const saved = await caches.match(file, { cacheName, ignoreVary: true });
      if (!saved?.ok || !(await saved.clone().blob()).size) continue;
      if (cacheName !== CACHE) await cache.put(file, saved);
      return true;
    } catch {
      // It cannot be read, or there is no room for it yet. The internet has it too.
    }
  }
  return false;
}

/** Clears away what is left of other builds that were never saved to the end. */
async function clearHalves() {
  for (const name of await ourCopies()) {
    if (name !== CACHE && !(await pageIn(name))) await caches.delete(name);
  }
}

/** When this breaks off, what has arrived stays, without a page, and the next try goes on from there. */
async function saveAll() {
  if (await wholePage()) return;
  // The version in the address gets past any older page that is kept on the way here.
  const response = await fetch(`${PAGE}?v=${VERSION}`, { cache: 'reload' });
  const page = response.ok ? await response.text() : '';
  if (!page.includes(GAME)) throw new Error('This page does not belong to this build');

  const cache = await caches.open(CACHE);
  // A copy that is being repaired is no longer whole.
  await cache.delete(PAGE);
  const taken = new Set();
  await sixAtATime(FILES.filter((file) => NEVER_CHANGES.test(file)), async (file) => {
    if (await take(cache, file)) taken.add(file);
  });
  // Before the rest is loaded: they gave what they had, and now make room.
  await clearHalves();
  await sixAtATime(FILES.filter((file) => !taken.has(file)), async (file) => {
    const loaded = await fetch(file, { cache: 'reload' });
    if (!loaded.ok) throw new Error(`${file} did not arrive`);
    await cache.put(file, loaded);
  });
  await cache.put(PAGE, new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  if (!(await wholePage())) throw new Error('This copy was cleared away while it was being made');
}

/** One save at a time: two openings that repair a lost copy do it together. */
let saving;
const save = () => {
  saving ??= saveAll().finally(() => (saving = undefined));
  return saving;
};

/** Kept in each copy: its turn, one higher than all others each time its build is put in charge. No clock can upset it. */
const TURN = './turn';

/** Nothing for a copy of an older worker, which did not write it down, and for a note that is damaged or cannot be looked up. */
async function turnOf(cacheName) {
  const note = await caches.match(TURN, { cacheName }).catch(nothing);
  return Number(await note?.text().catch(nothing)) || undefined;
}

/** Keeps this build and the whole one before it, which a game that is open may still be playing from. */
async function tidy() {
  const names = await ourCopies();
  const turns = await Promise.all(names.map(turnOf));
  const older = names.slice(0, Math.max(0, names.indexOf(CACHE)));
  // Not always the last one made: an earlier build can be put in charge again.
  let before;
  let latest = 0;
  for (const [index, name] of older.entries()) {
    if (!(await pageIn(name))) continue;
    // Without a note a copy counts as later than those made before it.
    const turn = turns[index] ?? latest;
    if (turn >= latest) [before, latest] = [name, turn];
  }
  await Promise.all(older.filter((name) => name !== before).map((name) => caches.delete(name)));
  const note = new Response(String(Math.max(0, ...turns.filter(Boolean)) + 1));
  await caches.open(CACHE).then((cache) => cache.put(TURN, note)).catch(nothing);
}

async function savedFile(request) {
  const saved = await caches.match(request, { cacheName: CACHE, ignoreVary: true });
  // Half a copy may hold an old icon, as its build may have been replaced since.
  if (!NEVER_CHANGES.test(request.url)) return (await pageIn(CACHE)) && saved;
  if (saved) return saved;
  for (const cacheName of await ourCopies()) {
    const older = await caches.match(request, { cacheName, ignoreVary: true });
    if (older) return older;
  }
  return undefined;
}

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
