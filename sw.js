// Apologion's service worker: what lets the game open and play with no connection.
// This file is not bundled. `npm run build` copies it to dist/sw.js with the line below rewritten
// to list the files of that build (see vite.config.ts and src/pwa/build.ts).
//
// What it does:
// - On install it keeps this build's page, code, styles, lettering and pictures ("core").
// - The largest pictures (the area maps) are kept when first asked for, and the rest of them are
//   fetched quietly, one at a time, once the page says it has settled ("later").
// - The page itself: asked of the server every time, so a new build is seen at once and a host's
//   own caching cannot hold it back; the kept page when there is no network, or none within a
//   few seconds.
// - Every other kept file: the kept copy first. Their names change when their contents do.
// - A request for part of a kept file (how a browser asks for music) is answered with that part
//   of the kept copy, so the music plays with no connection too. Until the file is kept, the
//   network answers the part as it was asked, and nothing is kept of it.
// - Requests to any other origin (the game server) are never touched and never kept.
// - A new build installs beside the old one. It takes over as soon as a page that is running
//   that build says so (src/pwa/register.ts), which is the first visit after it is put up, or
//   else once every page of the old build is closed; then the old build's files are deleted.
//   A page is never answered from two builds at once.
// It works wherever the game is put: every address is worked out from where this file is served,
// so the root of a site and a folder of one (a GitHub Pages project) are the same to it.
const BUILD = {"version":"98c683e5cc97","named":"assets/","core":["assets/ant-BCZLNYVk.webp","assets/area-arena-8j6xt99e.webp","assets/area-marketStreet-CAtcSJrc.webp","assets/area-oldTrees-NePmXnz-.webp","assets/area-teachingPorch-CesBt8XB.webp","assets/area-trailhead-OXE05v_h.webp","assets/area-villageGate-Cuq_yBWt.webp","assets/area-villageRoad-nnNgDqhu.webp","assets/armor-bearers-shield-CvIa5QMj.webp","assets/babbleStack-C_uYuHz1.webp","assets/barley-loaf-cNyIQA3S.webp","assets/bell-collar-BstS1Xjy.webp","assets/berean-scroll-WqIuM8dt.webp","assets/boy-0-D57oA7fB.webp","assets/boy-0-down-_gIaXvur.webp","assets/boy-0-down-BYTQwF8u.webp","assets/boy-0-side-BD2BpsW-.webp","assets/boy-0-side-D4VzTn1U.webp","assets/boy-0-up-CSmyoQg5.webp","assets/boy-0-up-DSCIuIua.webp","assets/boy-0-uw2fpKj8.webp","assets/boy-1-BT1lFdaa.webp","assets/boy-1-C04ORAi3.webp","assets/boy-1-down-BXYQfj9p.webp","assets/boy-1-down-S5oqNKKc.webp","assets/boy-1-side-C6-vCz_j.webp","assets/boy-1-side-Uyj3oMtk.webp","assets/boy-1-up-BdNqCKIx.webp","assets/boy-1-up-Bm14I6i0.webp","assets/boy-2-B8V1B8h0.webp","assets/boy-2-DLvRxbSL.webp","assets/boy-2-down-BJyi4ijL.webp","assets/boy-2-down-x31WeSK1.webp","assets/boy-2-side-D5-VRdGU.webp","assets/boy-2-side-DCzDPC7P.webp","assets/boy-2-up--vTY3Ks2.webp","assets/boy-2-up-Bc-UcR0N.webp","assets/boy-3-ClO513Jj.webp","assets/boy-3-DICfkMul.webp","assets/boy-3-down-B8xNfycO.webp","assets/boy-3-down-u9zPHxkM.webp","assets/boy-3-side-CG0JA51k.webp","assets/boy-3-side-qKEvh2u7.webp","assets/boy-3-up-DrBU9yB4.webp","assets/boy-3-up-DXmRnyGZ.webp","assets/boy-4-BeTZEWwN.webp","assets/boy-4-DmycWUKp.webp","assets/boy-4-down-D3v4qRzt.webp","assets/boy-4-down-KyVMiypH.webp","assets/boy-4-side-BpIDZhi0.webp","assets/boy-4-side-CFJPKgdQ.webp","assets/boy-4-up-BGET1xaE.webp","assets/boy-4-up-DBjBklOU.webp","assets/bridge-opens-BTueaxyN.webp","assets/builders-shield-DrxX6Ua0.webp","assets/builders-sword-CrEKA1PB.webp","assets/camel-hair-coat-WRCser6y.webp","assets/cinzel-latin-ext-wght-normal-CG36JvV6.woff2","assets/cinzel-latin-wght-normal-DMUuCU8H.woff2","assets/coat-of-many-colors-DsbcBKw-.webp","assets/crookedMirror-cuOY_pY4.webp","assets/deer-DmRmAAGO.webp","assets/denarii-DuWMIZRk.webp","assets/dist-CxbayDaX.js","assets/donkey-BO6nc9EF.webp","assets/dove-LY29njPv.webp","assets/dyer-Cto8sAXO.webp","assets/eagle-DLSmnPaA.webp","assets/echoJar-Bg1uwv9y.webp","assets/far-light-C0_roCuV.webp","assets/feed-bag-CEvbjr69.webp","assets/fig-cake-mqt2zvUd.webp","assets/fishermans-coat-B_Zf4Foh.webp","assets/fogWisp-DD9Xlvnt.webp","assets/girl-0-BvS4tifO.webp","assets/girl-0-Cqx7jp4Z.webp","assets/girl-0-down-CLBlWrRw.webp","assets/girl-0-down-D7dVHQ9V.webp","assets/girl-0-side-CgKCc3go.webp","assets/girl-0-side-Cq3flxBN.webp","assets/girl-0-up-DHTfYjaU.webp","assets/girl-0-up-xpqmsue4.webp","assets/girl-1-BLR4SHvw.webp","assets/girl-1-D8Nj6q0H.webp","assets/girl-1-down-BndNCfTb.webp","assets/girl-1-down-BX7Anzoo.webp","assets/girl-1-side-1comY8tR.webp","assets/girl-1-side-CmVKOsP3.webp","assets/girl-1-up-CkCgxn5i.webp","assets/girl-1-up-DiBveqlr.webp","assets/girl-2-DdOl-vvg.webp","assets/girl-2-down-B0MzQnyZ.webp","assets/girl-2-down-CX-wL1UN.webp","assets/girl-2-side-Cnh6-ngp.webp","assets/girl-2-side-itxWD5R_.webp","assets/girl-2-up-CJLkYvPS.webp","assets/girl-2-up-DPI9w4Jw.webp","assets/girl-2-xizbvrQg.webp","assets/girl-3-CS3GOIjP.webp","assets/girl-3-down-CCIOW9Ty.webp","assets/girl-3-down-Cg7eLoGt.webp","assets/girl-3-side-BqSOTMVL.webp","assets/girl-3-side-h9xEDet0.webp","assets/girl-3-up-CWgSHu7y.webp","assets/girl-3-up-MoRWIiNg.webp","assets/girl-3-WcOhXmNw.webp","assets/girl-4-BGTakj2p.webp","assets/girl-4-CadTc1d3.webp","assets/girl-4-down-CP4IETgC.webp","assets/girl-4-down-DLZ31WPH.webp","assets/girl-4-side-C7NHI5sd.webp","assets/girl-4-side-DPRJgjgc.webp","assets/girl-4-up-_GufFfOO.webp","assets/girl-4-up-Bl5_DNd8.webp","assets/gleaners-cloth-BlHIgRpA.webp","assets/guards-bronze-shield-BCC-Avon.webp","assets/haze-comes-DkCfwSr6.webp","assets/herald-C3tMvA0R.webp","assets/index-CCubXk-w.js","assets/index-CvvjWOyy.css","assets/keeper-DMFd_Mr0.webp","assets/knot-CfGznH9I.webp","assets/lamb-DHppy56E.webp","assets/lamp-given-dSOg9WZU.webp","assets/lamp-oil-BOYUzPmS.webp","assets/leather-belt-CsPbdObz.webp","assets/lionCub-CCFQEHSR.webp","assets/loopRope-CifoJGW2.webp","assets/marshal-DybApwTD.webp","assets/maskMoth-BO2MIQCq.webp","assets/olive-grove-C4tu1vWG.webp","assets/olive-leaf-collar-CPXXMiDQ.webp","assets/peddler-Sgagb0Sk.webp","assets/porch-empty-C6p8mp4O.webp","assets/porch-lit-mFJ4El4Z.webp","assets/practice-D-JeHAUu.webp","assets/raven-DoBSGgn9.webp","assets/road-sandals-ZeSKhoDF.webp","assets/rockBadger-9AqnP5ei.webp","assets/rod-and-staff-DPdLUX0x.webp","assets/rumorWhirl-Bm7ktmeU.webp","assets/runners-wreath-DyiaIN3W.webp","assets/saddle-blanket-BxIXWq55.webp","assets/scarlet-cord-DUSwj7Mq.webp","assets/scribe-CKY8sQkJ.webp","assets/scribes-scroll-BuPkcPxE.webp","assets/shadeLantern-DExNDP_J.webp","assets/shepherds-sling-CXkasVDO.webp","assets/smooth-stones-D67r7Ktj.webp","assets/sowers-seed-bag-BRiViy1K.webp","assets/sparrow-CG_RSwG_.webp","assets/stableKeeper-CSMnsZel.webp","assets/starter-DM-zPFQH.webp","assets/strawling-a2fr3wst.webp","assets/sturdy-sandals-GObvwEjA.webp","assets/tentmaker-UvH8ybwD.webp","assets/tentmakers-belt-COVMrTJD.webp","assets/thornBramble-DPCDFYjD.webp","assets/torch-and-jar-ehoNEZae.webp","assets/travelers-cloak-DGNNJoC5.webp","assets/travelers-pack-DwCpOooO.webp","assets/twistedScroll-Jme0KP-f.webp","assets/vollkorn-cyrillic-ext-wght-normal-DfHzbh16.woff2","assets/vollkorn-cyrillic-wght-normal-CrlE_Luh.woff2","assets/vollkorn-greek-wght-normal-DdgGz9RZ.woff2","assets/vollkorn-latin-ext-wght-normal-Bl43Bk3j.woff2","assets/vollkorn-latin-wght-normal-D3zi8uFD.woff2","assets/vollkorn-vietnamese-wght-normal-BsUhgPLT.woff2","assets/watchmans-spear-B4HBSPsT.webp","assets/water-skin-BOhX1lSc.webp","assets/windVane-6Q6xDfpt.webp","assets/world-map-CdJxu1XW.webp","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest"],"later":["assets/arena-ST1buH5p.webp","assets/clearing-CbvWnQPy.webp","assets/marketStreet-tGy0_N4U.webp","assets/meeting-CmtgnZ7V.mp3","assets/oldTrees-RS1vW8ak.webp","assets/readingRoom-2wa4QfDR.webp","assets/road-CsgRaSnX.mp3","assets/scrollsGallery-C7VFW3Ec.webp","assets/scrollsHall-BFLEs7CZ.webp","assets/square-CdDpxT7A.mp3","assets/square-CJ4xNdgH.webp","assets/stadium-DdZDvRhi.webp","assets/teachingPorch-Bqu9nqSn.webp","assets/trailhead-DVxp8Ldb.webp","assets/villageGate-DwdZlam7.webp","assets/villageRoad-CdqQ-q5C.webp"]};

const scope = self.registration.scope; // where the game lives, ending in "/"
const at = (path) => new URL(path, scope).href;
const PAGE = at("./");
const MINE = `apologion ${new URL(scope).pathname} `; // two copies of the game on one origin keep apart
const CORE = `${MINE}core ${BUILD.version}`;
const LATER = `${MINE}pictures`; // kept from build to build: a map that has not changed is not fetched again
const core = new Set(BUILD.core.map(at));
const later = new Set(BUILD.later.map(at));
const SLOW = 4000; // how long the page waits for the network before the kept copy is shown

// A response that can be kept and handed out again.
const whole = (response) => response.ok && response.status === 200;
async function plain(response) {
  // a page that arrived by a redirect cannot be handed to a navigation as it is
  if (!response.redirected) return response;
  return new Response(await response.blob(), { status: response.status, statusText: response.statusText, headers: response.headers });
}

async function keepCore() {
  const cache = await caches.open(CORE);
  const fresh = async (url, how) => {
    const response = await fetch(new Request(url, { cache: how }));
    if (!whole(response)) throw new Error(`${url} answered ${response.status}`);
    await cache.put(url, await plain(response));
  };
  await Promise.all([
    fresh(PAGE, "no-cache"),
    ...BUILD.core.map(async (path) => {
      const url = at(path);
      const named = path.startsWith(BUILD.named); // the name holds a hash of the contents
      const had = named ? await caches.match(url) : undefined; // the last build may already hold this very file
      if (had) return cache.put(url, had);
      return fresh(url, named ? "default" : "no-cache");
    }),
  ]);
}

async function clearOld() {
  for (const name of await caches.keys()) {
    if (name.startsWith(`${MINE}core `) && name !== CORE) await caches.delete(name);
  }
  const pictures = await caches.open(LATER);
  for (const request of await pictures.keys()) {
    if (!later.has(request.url)) await pictures.delete(request);
  }
}

// The page: the network first, the kept copy when the network fails or is too slow.
// "no-cache" has the browser ask the server whether its own copy of the page is still the
// newest (a short question, usually answered "yes"), so a new build shows on the very next visit.
async function page(request) {
  const kept = await caches.match(PAGE, { cacheName: CORE });
  if (!kept) return fetch(request);
  let timer;
  const slow = new Promise((resolve) => { timer = setTimeout(() => resolve(kept), SLOW); });
  const live = fetch(new Request(request.url, { cache: "no-cache" })).then((response) => (response.ok ? plain(response) : kept), () => kept);
  const answer = await Promise.race([live, slow]);
  clearTimeout(timer);
  return answer;
}

// A kept file: the kept copy first; otherwise the network, and keep what comes back.
async function file(event, name, url) {
  const cache = await caches.open(name);
  const kept = await cache.match(url);
  if (kept) return kept;
  const response = await fetch(event.request);
  if (whole(response) && response.type === "basic") event.waitUntil(cache.put(url, response.clone()).catch(() => {}));
  return response;
}

// Part of a kept file, as the "range" of the request asks: "bytes=0-", "bytes=100-199", "bytes=-500".
// Music is asked for this way. A range that cannot be read gets the whole file, which is allowed.
async function part(request, name, url) {
  const cache = await caches.open(name);
  const kept = await cache.match(url);
  if (!kept) return fetch(request); // not kept yet: the network answers the part itself
  const asked = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") ?? "").trim());
  if (!asked || (asked[1] === "" && asked[2] === "")) return kept;
  const all = await kept.blob();
  const size = all.size;
  const start = asked[1] === "" ? Math.max(0, size - Number(asked[2])) : Number(asked[1]);
  const end = asked[1] === "" || asked[2] === "" ? size - 1 : Math.min(Number(asked[2]), size - 1);
  if (start >= size || start > end) return new Response(null, { status: 416, statusText: "Range Not Satisfiable", headers: { "Content-Range": `bytes */${size}` } });
  const type = kept.headers.get("Content-Type") ?? all.type;
  const headers = { "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" };
  if (type) headers["Content-Type"] = type;
  return new Response(all.slice(start, end + 1, type), { status: 206, statusText: "Partial Content", headers });
}

// The rest of the large pictures, one at a time, the ones the page has already shown first.
async function fill(first) {
  const cache = await caches.open(LATER);
  const seen = new Set(Array.isArray(first) ? first.filter((url) => typeof url === "string") : []);
  const order = [...later].sort((a, b) => Number(seen.has(b)) - Number(seen.has(a)));
  for (const url of order) {
    if (await cache.match(url)) continue;
    try {
      const response = await fetch(url);
      if (whole(response)) await cache.put(url, response);
    } catch {
      return; // no network just now: the next visit carries on
    }
  }
}

self.addEventListener("install", (event) => event.waitUntil(keepCore()));
self.addEventListener("activate", (event) => event.waitUntil(clearOld().then(() => self.clients.claim())));
// Whether every one of a page's own files (its code and styles) is a file of this build.
const mine = (files) => Array.isArray(files) && files.length > 0 && files.every((url) => typeof url === "string" && core.has(url.split(/[?#]/)[0]));
self.addEventListener("message", (event) => {
  const said = event.data;
  if (!said) return;
  if (said.type === "fill") event.waitUntil(fill(said.first));
  // A page asks this build to stop waiting and take over, and says which files it is running.
  // Only if they are this build's: then nothing the open page still needs is deleted under it.
  if (said.type === "takeOver" && mine(said.code)) event.waitUntil(self.skipWaiting());
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // another origin: not ours to answer or to keep
  const plainUrl = url.origin + url.pathname;
  if (request.headers.has("range")) {
    if (core.has(plainUrl)) event.respondWith(part(request, CORE, plainUrl));
    else if (later.has(plainUrl)) event.respondWith(part(request, LATER, plainUrl));
    return;
  }
  if (request.mode === "navigate") {
    if (plainUrl === PAGE || plainUrl === at("index.html")) event.respondWith(page(request));
    return;
  }
  if (core.has(plainUrl)) event.respondWith(file(event, CORE, plainUrl));
  else if (later.has(plainUrl)) event.respondWith(file(event, LATER, plainUrl));
});
