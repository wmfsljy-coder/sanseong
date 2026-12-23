// 산성 서비스 워커. tools/build-web.mjs 가 __VERSION__ 을 바꿔 넣는다.
// 규칙: 게임 파일(index.html)은 이 판 저장본(설치 때 받음), 아이콘·manifest·글꼴은 '저장본 먼저'.
// 새 판은 바로 바꾸지 않고 기다리다가(waiting), 게임 안 '새 판으로 열기'를 누르면 skipWaiting 한다(판 중간에 바뀌지 않게).
const VERSION = "20261223-09af07722b";
const CACHE = "sanseong-" + VERSION;
const FONT_CACHE = "sanseong-fonts-v1";
const ART_CACHE = "sanseong-art-v1"; // 요청 56: 그림 저장본(art/img·intro·paint 는 주소의 ?v=, art/pack 은 파일 이름의 해시가 바뀌면 새로 받음). 판이 바뀌어도 이어 쓴다. index.html 의 Net 도 같은 이름을 쓴다
const ART_KEEP = ["art/img/b_beacon.webp?v=627b8de4","art/img/b_forge.webp?v=6208ca40","art/img/b_gate.webp?v=c6f61e1a","art/img/b_market.webp?v=ba165786","art/img/b_pavilion.webp?v=0fed1f00","art/img/b_school.webp?v=9c4cafc6","art/img/b_wall.webp?v=2ecc8510","art/img/b_well.webp?v=7b64c43d","art/img/boss_bulgasari.webp?v=daa1032b","art/img/boss_cheonyeo.webp?v=3d7737cf","art/img/boss_egg.webp?v=1a0ca813","art/img/boss_eoduk.webp?v=9a8c6be8","art/img/boss_gangcheol.webp?v=8d1c3947","art/img/boss_gumiho.webp?v=a5da9f80","art/img/boss_imugi.webp?v=9351d215","art/img/boss_jeoseung.webp?v=79297176","art/img/boss_mul.webp?v=a2f80853","art/img/c0.webp?v=cb7b2c5f","art/img/c1.webp?v=6bff3470","art/img/c2.webp?v=f014e074","art/img/c3.webp?v=edae6bee","art/img/c4.webp?v=43359bc2","art/img/c5.webp?v=d8326fb5","art/img/c6.webp?v=6c92067b","art/img/c_ansi.webp?v=d33de6ad","art/img/c_cheoin.webp?v=ec60436a","art/img/c_guju.webp?v=e8fb1f2e","art/img/c_jeongjok.webp?v=2b8ff988","art/img/c_yeonan.webp?v=72715203","art/img/e_bat.webp?v=7227d4ef","art/img/e_boss.webp?v=988b5289","art/img/e_centipede.webp?v=b5ef9851","art/img/e_fox.webp?v=a857241e","art/img/e_grunt.webp?v=3a6f0a0a","art/img/e_lord.webp?v=bbe83a3d","art/img/e_mole.webp?v=50cfe3ca","art/img/e_shield.webp?v=9e503dc2","art/img/e_siege.webp?v=7da6ae68","art/img/h_ansi.webp?v=eea065fc","art/img/h_jeongyakyong.webp?v=a1aa502f","art/img/h_kimsimin.webp?v=ef8f88ed","art/img/h_kimyunhu.webp?v=f037005a","art/img/h_kwon.webp?v=f00c1318","art/img/h_leejeongam.webp?v=90dac760","art/img/h_parkseo.webp?v=2390d4ab","art/img/h_yanghunsu.webp?v=376e1a28","art/img/h_yeon.webp?v=156a5f67","art/img/k_camp.webp?v=df778b15","art/img/k_ctower.webp?v=c9c48d60","art/img/k_title.webp?v=4c12c8ed","art/img/p_ansi.webp?v=3bef6d77","art/img/p_jeongyakyong.webp?v=089ce2d3","art/img/p_kimsimin.webp?v=24328e59","art/img/p_kimyunhu.webp?v=1802ed26","art/img/p_kwon.webp?v=fdacf6e7","art/img/p_leejeongam.webp?v=81c4af7f","art/img/p_lord.webp?v=3c0c8dc5","art/img/p_old.webp?v=b7d323d1","art/img/p_parkseo.webp?v=e5fd7552","art/img/p_yanghunsu.webp?v=7e25d089","art/img/p_yeon.webp?v=84660e50","art/img/sat_ch0.webp?v=05d63ea1","art/img/sat_ch1.webp?v=90f04e37","art/img/sat_ch2.webp?v=0a87e76e","art/img/sat_ch3.webp?v=619b438a","art/img/sat_ch4.webp?v=129b8774","art/img/sat_ch5.webp?v=1893582f","art/img/sat_ch6.webp?v=aacdcfb2","art/img/sat_ch7.webp?v=2bda09cd","art/img/sat_ch8.webp?v=300e6d9f","art/img/sat_ch9.webp?v=39ebf6a1","art/img/t_archer.webp?v=1a71c0de","art/img/t_barracks.webp?v=9e6010d6","art/img/t_caltrop.webp?v=cacc3243","art/img/t_cannon.webp?v=940bad17","art/img/t_catapult.webp?v=b926d325","art/img/t_crossbow.webp?v=c8037f1f","art/img/t_musket.webp?v=f88e2123","art/img/t_rocket.webp?v=2ff47cbb","art/img/u_archer.webp?v=eabdead6","art/img/u_cavalry.webp?v=b68e5e0f","art/img/u_militia.webp?v=1274af97","art/img/u_spear.webp?v=1589efdc","art/img/u_sword.webp?v=a6d35eac","art/paint/ch1_iso0.webp?v=dd0d0f2c","art/paint/ch1_iso1.webp?v=a5ae4d5f","art/paint/ch1_iso2.webp?v=a6a32465","art/paint/ch1_iso3.webp?v=bb00dd75","art/paint/ch1_iso4.webp?v=330f6140","art/paint/ch1_iso5.webp?v=e8ec0529","art/paint/ch1_iso6.webp?v=53e4f5aa","art/paint/ch1_iso7.webp?v=f17920e8","art/paint/c0_iso0.webp?v=34d0e635","art/paint/c0_iso1.webp?v=77d2200f","art/paint/c0_iso2.webp?v=ccae9ecd","art/paint/c0_iso3.webp?v=9f7f0296","art/paint/c0_iso4.webp?v=404deb5c","art/paint/c0_iso5.webp?v=89ca4fd3","art/paint/c0_iso6.webp?v=92798211","art/paint/c0_iso7.webp?v=72d67626","art/paint/c1_iso0.webp?v=15a83954","art/paint/c1_iso1.webp?v=a3356d68","art/paint/c1_iso2.webp?v=fc8685b2","art/paint/c1_iso3.webp?v=295cd060","art/paint/c1_iso4.webp?v=fe6bbd65","art/paint/c1_iso5.webp?v=bdce9138","art/paint/c1_iso6.webp?v=3c6b497d","art/paint/c1_iso7.webp?v=9d1f753b","art/paint/c2_iso0.webp?v=46f6ee17","art/paint/c2_iso1.webp?v=d040a6ed","art/paint/c2_iso2.webp?v=628062de","art/paint/c2_iso3.webp?v=94ba993c","art/paint/c2_iso4.webp?v=69bb4e50","art/paint/c2_iso5.webp?v=09c7c2c7","art/paint/c2_iso6.webp?v=5d001fde","art/paint/c2_iso7.webp?v=980bdde8","art/paint/c3_iso0.webp?v=71b4f7bf","art/paint/c3_iso1.webp?v=6184fe35","art/paint/c3_iso2.webp?v=e42c89e4","art/paint/c3_iso3.webp?v=36695d73","art/paint/c3_iso4.webp?v=8f35250e","art/paint/c3_iso5.webp?v=d0c616df","art/paint/c3_iso6.webp?v=b36a5431","art/paint/c3_iso7.webp?v=86340034","art/paint/c4_iso0.webp?v=c14f36b8","art/paint/c4_iso1.webp?v=8ccd1bec","art/paint/c4_iso2.webp?v=f09523f6","art/paint/c4_iso3.webp?v=a9056971","art/paint/c4_iso4.webp?v=5465c648","art/paint/c4_iso5.webp?v=e0aa5f69","art/paint/c4_iso6.webp?v=7cedced5","art/paint/c4_iso7.webp?v=e1f8186d","art/paint/c5_iso0.webp?v=d0556c3b","art/paint/c5_iso1.webp?v=3938548e","art/paint/c5_iso2.webp?v=0243948d","art/paint/c5_iso3.webp?v=33ef0de7","art/paint/c5_iso4.webp?v=7d4df9e5","art/paint/c5_iso5.webp?v=d7bdffbb","art/paint/c5_iso6.webp?v=8551ec54","art/paint/c5_iso7.webp?v=d69509eb","art/paint/c7_iso0.webp?v=191f026b","art/paint/c7_iso1.webp?v=24976b2a","art/paint/c7_iso2.webp?v=136ab6b2","art/paint/c7_iso3.webp?v=1eeb20eb","art/paint/c7_iso4.webp?v=7d7e9c03","art/paint/c7_iso5.webp?v=0dcc396e","art/paint/c7_iso6.webp?v=e1f2a370","art/paint/c7_iso7.webp?v=8a6c879a","art/paint/c8_iso0.webp?v=85cd06f7","art/paint/c8_iso1.webp?v=19d05a77","art/paint/c8_iso2.webp?v=25044c38","art/paint/c8_iso3.webp?v=82d432aa","art/paint/c8_iso4.webp?v=638b016e","art/paint/c8_iso5.webp?v=636aaf28","art/paint/c8_iso6.webp?v=2e6c8681","art/paint/c8_iso7.webp?v=f3905e61","art/paint/c9_iso0.webp?v=ab43abbc","art/paint/c9_iso1.webp?v=c041e497","art/paint/c9_iso2.webp?v=0ca22583","art/paint/c9_iso3.webp?v=790f5775","art/paint/c9_iso4.webp?v=a44d553c","art/paint/c9_iso5.webp?v=4dc4a857","art/paint/c9_iso6.webp?v=97cfcfef","art/paint/c9_iso7.webp?v=ffe7e0a2","art/paint/c1_cr.webp?v=71c9a700","art/paint/c1_cr_dusk.webp?v=33cafeb9","art/paint/c1_cr_night.webp?v=63a16d37","art/paint/c1_cr_dawn.webp?v=c4dd42c4","art/pack/boss_bulgasari.85cad4176e08.bin","art/pack/boss_cheonyeo.0def1864ac93.bin","art/pack/boss_egg.8c8e6da009f6.bin","art/pack/boss_eoduk.0855ba69ed5f.bin","art/pack/boss_gangcheol.6f64763fb4fb.bin","art/pack/boss_gumiho.47abe8515339.bin","art/pack/boss_imugi.2433b04ccafe.bin","art/pack/boss_jeoseung.420d9f71ac42.bin","art/pack/boss_mul.5462be3eadba.bin","art/pack/e_bat.85baa5425876.bin","art/pack/e_boss.b291c3da5a0e.bin","art/pack/e_centipede.e411cad81fed.bin","art/pack/e_fox.2b2d7292e54a.bin","art/pack/e_grunt.090c8b686f00.bin","art/pack/e_ladder.a3089d6eb86c.bin","art/pack/e_lord.04bef796cb10.bin","art/pack/e_mole.9c81f632a9bb.bin","art/pack/e_shield.cf6059cf9574.bin","art/pack/e_siege.256c51028a42.bin","art/pack/h_ansi.236e29daaaee.bin","art/pack/h_jeongyakyong.14878b20307a.bin","art/pack/h_kimsimin.d7dedab74c94.bin","art/pack/h_kimyunhu.ca595a6eb4fb.bin","art/pack/h_kwon.a2b8c1ba3432.bin","art/pack/h_leejeongam.6bd71e0283c4.bin","art/pack/h_parkseo.7d9679807b0f.bin","art/pack/h_yanghunsu.f2ea587ed798.bin","art/pack/h_yeon.b1f680aadab3.bin","art/pack/sfx.f53e41f1e0f3.bin","art/pack/u_archer.e6961335bab1.bin","art/pack/u_cavalry.4eb9f9c82ce0.bin","art/pack/u_militia.005310b9c27b.bin","art/pack/u_spear.ba737e007acc.bin","art/pack/u_sword.229eb492a726.bin","art/intro/s10a.webp?v=1","art/intro/s1a.webp?v=1","art/intro/s1b.webp?v=1","art/intro/s1c.webp?v=1","art/intro/s2a.webp?v=1","art/intro/s2b.webp?v=1","art/intro/s2c.webp?v=1","art/intro/s3a.webp?v=1","art/intro/s3b.webp?v=1","art/intro/s3c.webp?v=1","art/intro/s4a.webp?v=1","art/intro/s4b.webp?v=1","art/intro/s4c.webp?v=1","art/intro/s5a.webp?v=1","art/intro/s5b.webp?v=1","art/intro/s5c.webp?v=1","art/intro/s6a.webp?v=1","art/intro/s6b.webp?v=1","art/intro/s6c.webp?v=1","art/intro/s7a.webp?v=1","art/intro/s7b.webp?v=1","art/intro/s7c.webp?v=1","art/intro/s8a.webp?v=1","art/intro/s8b.webp?v=1","art/intro/s8c.webp?v=1","art/intro/s9a.webp?v=1","art/intro/s9b.webp?v=1","art/intro/s9c.webp?v=1"]; // 이 판이 쓰는 그림 주소 전부(build-web 이 채움). 새 판이 켜질 때(activate) 여기 없는 옛 그림(옛 낱장 art/anim 포함)을 지운다
const ART_RE = /\/art\/(?:(?:img|paint|intro)\/[^/]+\.webp|pack\/[\w-]+\.[0-9a-f]{12}\.bin)$/;
const artUrl = url => ART_RE.test(url.pathname) && (url.searchParams.has("v") || url.pathname.endsWith(".bin"));
const good = r => !!r && r.ok && !/text\/html/i.test(r.headers.get("content-type") || ""); // 공용 와이파이 안내 화면 같은 것을 그림으로 저장하지 않는다
let holdAt = 0; const held = () => Date.now() < holdAt, rest = ms => { holdAt = Math.max(holdAt, Date.now() + (ms >= 0 ? Math.min(ms, 3600e3) : 60000)); }; // 이때까지는 미리 받기를 하지 않는다(화면·다른 워커가 알려 준 것 포함)
const jam = r => { if (r.status !== 429 && r.status !== 503) return false; // 서버가 막는 중 → 화면의 받기 창구(Net)에도 알려 같이 쉰다
  const h = r.headers.get("retry-after"), ms = !h ? -1 : isFinite(+h) ? h * 1000 : Date.parse(h) - Date.now(); rest(isFinite(ms) ? ms : -1);
  wins().then(cs => cs.forEach(c => c.postMessage({type: "jam", ms: isFinite(ms) ? ms : -1}))).catch(() => {}); return true; };
// 이 게임의 열린 창만(같은 주소 아래 다른 웹앱 창은 세지 않는다)
const wins = async () => (await self.clients.matchAll({type: "window", includeUncontrolled: true})).filter(c => c.url.startsWith(self.registration.scope));
// 이 판에 없는 옛 그림을 지운다. 다른 창이 열려 있으면(옛 판으로 싸우는 중일 수 있음) 미루고, 화면이 켜질 때(clean) 다시 본다
async function cleanArt() {
  if (!ART_KEEP || self.registration.waiting || self.registration.installing) return; // 기다리는 새 판이 미리 받아 둔 그림은 지우지 않는다
  try { if ((await wins()).length > 1) return;
    const c = await caches.open(ART_CACHE), keep = new Set(ART_KEEP.map(u => new URL(u, self.registration.scope).href)); for (const k of await c.keys()) if (!keep.has(k.url)) await c.delete(k); } catch (err) {}
}
const CORE = ["./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

// 설치: 받은 index.html 에 이 워커와 같은 판 표시(meta app-version)가 있어야 한다. 배포 도중이라 옛 index.html 이 오면
// 설치를 실패시켜(저장본도 지움) 다음 갱신 확인 때 다시 받는다 → 새 워커가 옛 게임 파일을 붙들고 있는 일이 없다.
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    try {
      const res = await fetch(new Request("./index.html", {cache: "reload"}));
      if (!res.ok) throw new Error("index.html " + res.status);
      const txt = await res.clone().text();
      if (!txt.includes('<meta name="app-version" content="' + VERSION + '">')) throw new Error("판이 안 맞음");
      const c = await caches.open(CACHE);
      await c.addAll(CORE.filter(u => u !== "./index.html").map(u => new Request(u, {cache: "reload"})));
      await c.put("./index.html", res);
      // 요청 56: 게임 파일이 쓰는 캐릭터 그림(art/img)을 미리 받아 둔다(오프라인에서도 보이게). 실패해도 설치는 계속(쓸 때 받음)
      // 처음 켠 때는 하지 않는다(화면의 Net 이 받아 저장본에 넣는다). 새 판으로 바뀔 때만, 빠진 것을 두 장씩, 브라우저 저장본(force-cache)부터 보고, 서버가 막으면(429) 바로 그만둔다
      if (self.registration.active) try { let stop = false; const ac = await caches.open(ART_CACHE), urls = [...new Set((txt.match(/art\/img\/[\w-]+\.webp\?v=\w+/g) || []))]; 
        await Promise.all([0, 1].map(async () => { while (urls.length && !stop && !held()) { const u = urls.shift(); try { if (await ac.match(u)) continue; if (held()) break; const r = await fetch(u, {cache: "force-cache"}); if (good(r)) await ac.put(u, r); else if (jam(r)) stop = true; } catch (err) { stop = true; } } })); } catch (err) {}
    } catch (err) { await caches.delete(CACHE); throw err; }
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("sanseong-") && k !== CACHE && k !== FONT_CACHE && k !== ART_CACHE).map(k => caches.delete(k)));
    await cleanArt();
    await self.clients.claim();
  })());
});
self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.type === "skipWaiting") self.skipWaiting();
  else if (d.type === "version" && e.ports && e.ports[0]) e.ports[0].postMessage({version: VERSION}); // 화면 판과 비교용
  else if (d.type === "jam") rest(d.ms); // 화면 쪽이 막혔다 → 그동안 미리 받기를 멈춘다(남은 것은 다음에 켤 때 이어서)
  else if (d.type === "clean") { if (d.v === VERSION) e.waitUntil(cleanArt()); } // 옛 판 화면이 부탁한 것은 듣지 않는다(그 화면이 쓰는 그림일 수 있다)
  else if (d.type === "introArt" && Array.isArray(d.urls)) e.waitUntil(warmIntro(d.urls));
});
// 장 시작 연출 사진 미리 받기: 화면이 다 뜬 뒤 화면 쪽이 부탁하면 한 장씩 낮은 순위로 받는다. 한 장이 실패해도 다음 장으로, 전부 실패해도 게임은 그대로
let warming = false;
async function warmIntro(urls) {
  if (warming || held()) return; warming = true;
  try {
    const c = await caches.open(ART_CACHE);
    for (const u of urls) {
      if (held() || (self.navigator.connection && self.navigator.connection.saveData)) break; // 도중에 데이터 절약을 켜면 멈춘다
      try {
        const url = new URL(u, self.registration.scope);
        if (url.origin !== self.location.origin || !/\/art\/intro\/[^/]+\.webp$/.test(url.pathname) || await c.match(url.href)) continue; if (held()) break;
        const r = await fetch(url.href, {priority: "low"}); if (jam(r)) break; if (good(r)) await c.put(url.href, r); // 서버가 막으면 멈추고 다음에 켤 때 이어서
      } catch (err) {}
    }
  } catch (err) {} finally { warming = false; }
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // 글꼴(구글 폰트): 저장본 먼저, 없으면 받아서 저장
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONT_CACHE).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; } catch (err) { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;
  // 요청 56: 그림 파일은 저장본 먼저(한 번 받으면 다음부터 바로, 오프라인에서도 보임). ?v= 가 다르면 다른 주소라 새로 받는다
  // 저장이 안 되는 기기(공간 부족·비공개 창)에서도 그림은 그대로 나온다. 받기 실패(429 등)는 그대로 돌려주고, 다시 받기는 화면 쪽 Net 이 한다
  if (artUrl(url)) {
    e.respondWith((async () => {
      let c = null; try { c = await caches.open(ART_CACHE); const hit = await c.match(req); if (hit) return hit; } catch (err) {}
      const res = await fetch(req);
      if (c && good(res)) { try { const put = c.put(req, res.clone()).catch(() => {}); e.waitUntil(put); } catch (err) {} }
      return res;
    })());
    return;
  }
  const isPage = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  if (isPage) {
    // 게임 파일: 이 서비스 워커 판에 맞는 저장본만 낸다(설치 때 받아 둠). 새 판은 새 서비스 워커가 설치되며 따로 받고,
    // 사용자가 '새 판으로 열기'를 누르거나 모든 창이 닫힌 뒤 바뀐다 → 온라인/오프라인에 따라 판이 오락가락하지 않는다.
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match("./index.html"); if (hit) return hit;
      try { return await fetch(req); } catch (err) { return Response.error(); }
    })());
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(req)) || fetch(req)));
});


