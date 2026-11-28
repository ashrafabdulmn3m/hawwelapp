const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// ---------- اللغة ----------
// الاختيار بيتحدد في <head> (رابط ?lang= ← آخر اختيار ← لغة المتصفح)
const LANG = document.documentElement.lang === "en" ? "en" : "ar", AR = LANG === "ar";
const C = { ...SHARED, ...TEXT[LANG] };
C.dl = Object.fromEntries(Object.entries(SHARED.dl).map(([o, d]) => [o, { ...d, label: C.labels[o] }]));
const U = C.ui, M = C.app.m;
document.title = C.meta.title;
$('meta[name="description"]').content = C.meta.desc;

const L = C.links, D = C.dl, sleep = ms => new Promise(r => setTimeout(r, ms));
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const has = u => u && u !== "#";

// ---------- كشف نظام التشغيل ----------
// تقدر تجرّب أي نظام بإضافة ?os=mac أو win أو linux أو mobile للرابط
function detectOS() {
  const q = new URLSearchParams(location.search).get("os");
  if (["mac", "win", "linux", "mobile"].includes(q)) return q;
  const ua = navigator.userAgent, p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (/Mac/i.test(p) && navigator.maxTouchPoints > 1)) return "mobile";
  if (/Win/i.test(p) || /Windows/i.test(ua)) return "win";
  if (/Mac/i.test(p) || /Mac OS X/i.test(ua)) return "mac";
  if (/CrOS/i.test(ua)) return "unknown";
  if (/Linux|X11/i.test(p + ua)) return "linux";
  return "unknown";
}
const OS = detectOS(), ME = D[OS] ? OS : null, ORDER = ME ? [ME, ...Object.keys(D).filter(k => k !== ME)] : Object.keys(D);
document.documentElement.dataset.os = OS;
const keysOf = os => os === "mac" ? ["⌃", "K"] : ["Ctrl", "Alt", "K"];
const KEYS = keysOf(ME || "mac");
const kbd = (ks, cls = "") => `<span class="kb ${cls}" dir="ltr">${ks.map(k => `<kbd>${k}</kbd>`).join("<i>+</i>")}</span>`;
const osIco = (os, s = 20) => ico(os === "mac" ? "apple" : os === "win" ? "windows" : "linux", s);

// ---------- الوضع الليلي / النهاري ----------
const root = document.documentElement, tb = $("#theme");
const setTheme = t => { root.dataset.theme = t; tb.innerHTML = li(t === "dark" ? "sun" : "moon", 19); };
setTheme(root.dataset.theme || "light");
tb.onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(t);
  try { localStorage.setItem("theme", t); } catch (e) {}
};

// ---------- الهيدر والقائمة ----------
const nav = $("#nav"), mb = $("#menu");
nav.innerHTML = C.nav.map(n => `<a href="${n[1]}">${n[0]}</a>`).join("");
mb.innerHTML = li("menu", 20);
const closeMenu = () => { document.body.classList.remove("nav-open"); mb.setAttribute("aria-expanded", "false"); mb.innerHTML = li("menu", 20); };
mb.onclick = () => {
  const o = document.body.classList.toggle("nav-open");
  mb.setAttribute("aria-expanded", o); mb.innerHTML = li(o ? "close" : "menu", 20);
};
nav.onclick = e => { if (e.target.closest("a")) closeMenu(); };
addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
$("#navdl").innerHTML = `${ME ? osIco(ME, 15) : li("download", 16)} <span>${U.download}</span>`;

// زرار اللغة + نصوص الهيدر الثابتة
const lb = $("#lang");
lb.textContent = U.lang; lb.setAttribute("aria-label", U.langAria); lb.lang = AR ? "en" : "ar";
lb.onclick = () => {
  const next = AR ? "en" : "ar", onA = $("#nav a.on");
  try { localStorage.setItem("lang", next); } catch (e) {}
  location.href = (AR ? "/en/" : "/") + location.search.replace(/[?&]lang=\w+/, "") + (onA ? onA.getAttribute("href") : ""); // يفضل في نفس القسم
};
$(".skip").textContent = U.skip;
$(".brand").setAttribute("aria-label", U.home);
$(".brand .logo.l").alt = U.logoAlt;
nav.setAttribute("aria-label", U.navLabel);
tb.setAttribute("aria-label", U.theme);
mb.setAttribute("aria-label", U.menu);
$("#stats").setAttribute("aria-label", U.stats);

// نقطة القسم الحالي في القائمة
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
C.nav.forEach(n => { const s = $(n[1]); if (s) navIO.observe(s); });

$("#glyphs").innerHTML = [..."حhمlكج;ضqشaع"].map((g, i) => `<span style="top:${(i * 37) % 90}%;${i % 2 ? "left" : "right"}:${(i * 13) % 40}%;animation-delay:-${i * 1.7}s">${g}</span>`).join("");

// ---------- المحوّل (الكود في convert.js) ----------
function convert(t) {
  const r = Hawwel.convert(t);
  if (r.status === "other") return [C.try.other, true];
  if (r.status === "mixed") return [C.try.mixed, true];
  if (r.status === "empty") return [t || "—", !t];
  return [r.text, false];
}
const isAr = Hawwel.isAr;

// ---------- أزرار التحميل الذكية ----------
const dlBtn = (os, cls = "") => `<a class="btn ${cls}" data-dl="${os}" href="${D[os].url}">${osIco(os, cls.includes("big") ? 22 : 18)} ${D[os].label}</a>`;
const meta = os => `<span data-ver="${os}" dir="ltr">v${D[os].ver}</span><span data-size="${os}" dir="ltr"></span><span data-date="${os}"></span>`;
function smartDL() {
  if (ME) {
    const others = ORDER.slice(1);
    return `<div class="smart">${dlBtn(ME, "big")}
      <p class="dlmeta">${meta(ME)}</p>
      <div class="others"><span>${C.hero.others}:</span>${others.map(o => `<a data-dl="${o}" href="${D[o].url}">${osIco(o, 15)} ${D[o].name}</a>`).join("")}</div></div>`;
  }
  if (OS === "mobile") {
    return `<div class="smart mob"><div class="mcard">${li("laptop", 28)}<div><b>${C.mobile.title}</b><p>${C.mobile.text}</p></div></div>
      <button class="btn big share">${li("share", 19)} ${C.mobile.share}</button>
      <div class="others"><span>${C.mobile.direct}</span>${ORDER.map(o => `<a data-dl="${o}" href="${D[o].url}">${osIco(o, 15)} ${D[o].name}</a>`).join("")}</div></div>`;
  }
  return `<div class="smart"><div class="cta">${ORDER.map((o, i) => dlBtn(o, i ? "o" : "")).join("")}</div></div>`;
}
async function shareLink(b) {
  const url = location.origin + location.pathname;
  try { if (navigator.share) { await navigator.share({ title: document.title, url }); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(url); } catch (e) {}
  const old = b.innerHTML; b.innerHTML = `${li("check", 19)} ${C.mobile.copied}`; setTimeout(() => b.innerHTML = old, 2200);
}

// ---------- الهيرو ----------
$("#top").innerHTML = `<a class="badge" href="#download"><i></i>${C.hero.badge} ${li("arrow", 14)}</a>
  <h1>${C.hero.title}</h1><p class="sub">${C.hero.sub}</p>
  <div class="stage" aria-hidden="true">
    <div class="stage-top"><span class="dots"><i></i><i></i><i></i></span><span class="dir" id="dir" dir="ltr">${U.toAr}</span></div>
    <div class="typed"><span id="ty"></span><span class="caret"></span></div>
    ${kbd(KEYS, "big")}
  </div>
  ${smartDL()}
  <ul class="pills">${C.hero.meta.map(m => `<li>${li("check", 14)} ${m}</li>`).join("")}</ul>`;

// ---------- الأرقام ----------
$("#stats").innerHTML = C.stats.map((s, i) => `<div class="stat rv" style="--d:${i * .08}s"><b data-n="${s[0]}" data-suf="${s[1]}">0${s[1]}</b><span>${s[2]}</span></div>`).join("");

// ---------- المشكلة ----------
const rv = (h, d = 0, cls = "") => `<div class="rv ${cls}" style="--d:${d}s">${h}</div>`;
$("#problem").innerHTML = `<div class="center">${rv(`<span class="eyebrow">${U.eyebrow.problem}</span><h2>${C.problem.title}</h2><p class="lead">${C.problem.text}</p>`)}
  <div class="noise">${C.problem.noise.map((n, i) => `<span style="--r:${i % 2 ? 3 : -3}deg;--x:${[-14, 10, -6, 16, -12, 8][i % 6]}px;--y:${[0, 14, -8, 6, 16, -4][i % 6]}px;animation-delay:-${i * .6}s">${n}</span>`).join("")}</div></div>`;

// ---------- الخطوات + الزرار التفاعلي ----------
const [howGood] = convert(C.how.bad);
$("#how").innerHTML = `<div class="center">${rv(`<span class="eyebrow">${U.eyebrow.how}</span><h2>${C.how.title}</h2><p class="lead">${C.how.text}</p>`)}</div>
  <ol class="steps">${C.how.steps.map((s, i) => `<li class="rv" style="--d:${i * .12}s"><span class="num">${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join("")}</ol>
  ${rv(`<div class="fix"><div class="line" id="fl" dir="${isAr(C.how.bad) ? "rtl" : "ltr"}">${C.how.bad}</div>
    <button class="keys" id="fk" aria-label="${C.how.tryIt}">${kbd(KEYS, "big")}</button><p class="hint">${C.how.tryIt}</p></div>`)}`;
let fixed = false;
const fl = $("#fl"), fk = $("#fk");
fk.onclick = async () => {
  if (fk.dataset.busy) return; fk.dataset.busy = 1;
  await pressKeys(fk);
  fl.classList.add("sw"); await sleep(200);
  fixed = !fixed; const t = fixed ? howGood : C.how.bad; fl.dir = isAr(t) ? "rtl" : "ltr";
  fl.innerHTML = morph(t); fl.classList.remove("sw");
  delete fk.dataset.busy;
};
async function pressKeys(el) {
  const ks = [...el.querySelectorAll("kbd")];
  for (const k of ks) { k.classList.add("p"); await sleep(still() ? 0 : 90); }
  await sleep(still() ? 0 : 180);
  ks.forEach(k => k.classList.remove("p"));
}
// كلمة كلمة (مش حرف حرف) عشان الحروف العربي تفضل متصلة
const morph = t => t.split(/(\s+)/).map((w, i) => /^\s+$/.test(w) ? w : `<span class="m" style="--i:${i}">${w}</span>`).join("");

// ---------- شكل البرنامج (نسخة تفاعلية من الواجهة) ----------
const A = C.app, WEEK = M.days, BARS = [9, 14, 7, 18, 12, 16, 10];
const [tryGood] = convert(A.tryBad);
const winCtl = { mac: `<span class="tl"><i></i><i></i><i></i></span>`, win: `<span class="wc"><i>–</i><i>▢</i><i>✕</i></span>`, linux: `<span class="gc"><i>✕</i></span>` }[ME || "mac"];
const tog = (lbl, on, sub = "") => `<button class="set" role="switch" aria-checked="${on}"><span><b>${lbl}</b>${sub ? `<small>${sub}</small>` : ""}</span><i class="sw"></i></button>`;
const seg = (lbl, opts, on, attr = "") => `<div class="set"><span><b>${lbl}</b></span><div class="seg" ${attr}>${opts.map((o, i) => `<button data-v="${o[0]}" class="${i === on ? "on" : ""}">${o[1]}</button>`).join("")}</div></div>`;
const screens = {
  home: `<header><h4>${M.homeH}</h4><p>${M.homeP}</p></header>
    <div class="pc soft row2"><div><b>${M.yours}</b><small>${M.yoursP}</small></div>${kbd(KEYS, "mk")}</div>
    <div class="pc"><div class="ph"><b>${M.tryH}</b><button class="lnk" id="reTry">${M.reset}</button></div>
      <div class="chips3">${M.s.map((x, i) => `<span data-s="${i + 1}"><i>${i + 1}</i>${x}</span>`).join("")}</div>
      <div class="field"><span id="mty"></span><span class="caret"></span></div>
      <div class="pf"><span class="st" id="mst">${M.ready}</span>${kbd(KEYS, "xs")}</div></div>
    <div class="row3"><div class="pc"><b>${M.today}</b><div class="nums"><div><strong>12</strong><small>${M.conv}</small></div><div><strong>480</strong><small>${M.chars}</small></div><div><strong>${M.savedV}</strong><small>${M.saved}</small></div></div></div>
    ${ME === "mac" || !ME ? `<div class="pc warn"><div class="ph"><b>${M.perm}</b><span class="tag o">${M.permOff}</span></div><small>${M.permText}</small><button class="mbtn">${M.openSet}</button></div>`
      : `<div class="pc good"><div class="ph"><b>${M.upd}</b><span class="tag g">${M.updOk}</span></div><small>${M.updText}</small><button class="mbtn o">${M.checkNow}</button></div>`}</div>`,
  keys: `<header><h4>${M.keysH}</h4><p>${M.keysP}</p></header>
    <div class="pc soft row2"><div><b>${M.convKey}</b><small id="recHint">${M.recHint}</small></div><div class="rec">${kbd(KEYS, "mk")}<button class="mbtn" id="rec">${M.change}</button></div></div>
    <div class="pc list"><div><b>${M.dirB}</b><span>${M.dirV}</span></div><div><b>${M.noSel}</b><span>${M.noSelV}</span></div><div><b>${M.defKey}</b><span dir="ltr">${ME === "mac" ? "⌃K" : "Ctrl + Alt + K"}</span></div></div>
    ${ME === "linux" ? `<div class="pc note">${M.linuxNote}</div>` : ""}`,
  chart: `<header><h4>${M.chartH}</h4><p>${M.chartP}</p></header>
    <div class="row3 n3"><div class="pc"><strong>86</strong><small>${M.week}</small></div><div class="pc"><strong>3,420</strong><small>${M.chars}</small></div><div class="pc"><strong>${M.savedW}</strong><small>${M.savedT}</small></div></div>
    <div class="pc"><div class="ph"><b>${M.last7}</b><small>${M.convs}</small></div><div class="bars">${BARS.map((v, i) => `<div><i style="--h:${v / 18}"><em>${v}</em></i><small>${WEEK[i]}</small></div>`).join("")}</div></div>`,
  gear: `<header><h4>${M.gearH}</h4><p>${M.gearP}</p></header>
    <div class="pc list sets">${tog(M.login, true)}${tog(ME === "win" ? M.tray : M.menubar, true)}${ME === "linux" ? "" : tog(M.switchKb, true)}${tog(M.sound, false)}${tog(M.updates, true, M.updatesSub)}</div>
    <div class="pc list">${seg(M.langL, [["ar", "العربية"], ["en", "English"]], AR ? 0 : 1)}${seg(M.themeL, [["light", M.light], ["dark", M.dark], ["auto", M.auto]], 2, 'id="mTheme"')}</div>`,
  info: `<div class="about"><img src="/assets/app-icon.png" alt="" width="84" height="84"><h4>${AR ? "حوّل <span>| Hawwel</span>" : "Hawwel <span>| حوّل</span>"}</h4><p class="v" data-ver="${ME || "mac"}">v${D[ME || "mac"].ver}</p><p>${M.tag}</p>
    <div class="tags">${M.tags.map(x => `<span>${x}</span>`).join("")}</div>
    <div class="ab"><a class="mbtn" href="${L.github}" target="_blank" rel="noopener">${ico("github", 14)} GitHub</a><a class="mbtn o" href="${L.issues}" target="_blank" rel="noopener">${M.feedback}</a></div><small>© 2026 Ashraf Abdulmonem</small></div>`
};
$("#app").innerHTML = `<div class="center">${rv(`<span class="eyebrow">${U.eyebrow.app}</span><h2>${A.title}</h2><p class="lead">${A.text}</p>`)}</div>
  ${rv(`<div class="show">
    <div class="win" id="win" data-wt="auto">
      <div class="tbar" dir="ltr">${winCtl}<span class="wt">${M.name}</span></div>
      <div class="wbody">
        <aside class="side"><div class="me"><img src="/assets/app-icon.png" alt="" width="36" height="36"><div><b>${M.name}</b><small data-ver="${ME || "mac"}">v${D[ME || "mac"].ver}</small></div></div>
          <div role="tablist" aria-label="${M.tablist}">${A.tabs.map((t, i) => `<button role="tab" id="t-${t[0]}" aria-controls="screen" aria-selected="${!i}" data-t="${t[0]}">${li(t[0], 17)}<span>${t[1]}</span></button>`).join("")}</div>
          ${ME === "mac" || !ME ? `<span class="need"><i></i>${M.need}</span>` : `<span class="need ok"><i></i>${M.running}</span>`}</aside>
        <div class="screen" id="screen" role="tabpanel" tabindex="0"></div>
      </div>
      <div class="wfoot">© 2026 Ashraf Abdulmonem</div>
    </div>
    <div class="cap"><div class="prog"><i id="prog"></i></div><p id="cap"></p></div>
  </div>`)}`;

const scr = $("#screen"), cap = $("#cap"), win = $("#win"), prog = $("#prog");
let cur = "home", auto = true, autoT, runId = 0;
function showTab(t, user) {
  cur = t; runId++;
  if (user) { auto = false; clearTimeout(autoT); prog.parentNode.classList.add("off"); }
  $$(".side [role=tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.t === t));
  scr.classList.remove("in"); void scr.offsetWidth;
  scr.innerHTML = screens[t]; scr.classList.add("in");
  scr.querySelectorAll("[data-ver]").forEach(s => s.textContent = "v" + D[s.dataset.ver].ver);
  cap.textContent = A.tabs.find(x => x[0] === t)[2];
  wire(t);
  if (auto) {
    prog.style.animation = "none"; void prog.offsetWidth; prog.style.animation = "";
    clearTimeout(autoT);
    autoT = setTimeout(() => { if (!auto) return; const i = A.tabs.findIndex(x => x[0] === cur); showTab(A.tabs[(i + 1) % A.tabs.length][0]); }, t === "home" ? 9000 : 5500);
  }
}
$$(".side [role=tab]").forEach(b => b.onclick = () => showTab(b.dataset.t, true));
$(".side [role=tablist]").addEventListener("keydown", e => {
  const tabs = A.tabs.map(x => x[0]), i = tabs.indexOf(cur);
  const n = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: AR ? 1 : -1, ArrowRight: AR ? -1 : 1 }[e.key];
  if (n) { e.preventDefault(); const t = tabs[(i + n + tabs.length) % tabs.length]; showTab(t, true); $("#t-" + t).focus(); }
});
scr.addEventListener("pointerdown", () => { if (auto) { auto = false; clearTimeout(autoT); prog.parentNode.classList.add("off"); } });

function wire(t) {
  if (t === "home") { miniDemo(); $("#reTry").onclick = miniDemo; }
  if (t === "keys") {
    const r = $("#rec"), h = $("#recHint");
    r.onclick = () => {
      const on = r.classList.toggle("rec");
      r.textContent = on ? M.cancel : M.change;
      h.textContent = on ? M.recWait : M.recHint;
      r.closest(".rec").querySelector(".kb").classList.toggle("wait", on);
    };
  }
  if (t === "gear") {
    $$(".screen [role=switch]").forEach(s => s.onclick = () => s.setAttribute("aria-checked", s.getAttribute("aria-checked") !== "true"));
    $$(".screen .seg").forEach(g => g.onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      g.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      if (g.id === "mTheme") win.dataset.wt = b.dataset.v;
    });
    const cur = win.dataset.wt; $$("#mTheme button").forEach(x => x.classList.toggle("on", x.dataset.v === cur));
  }
}
async function miniDemo() {
  const id = runId, ok = () => id === runId && $("#mty");
  const ty = $("#mty"), st = $("#mst"), chips = $$(".chips3 span"), kb = $(".pf .kb");
  const step = n => chips.forEach(c => c.classList.toggle("on", +c.dataset.s <= n));
  const badDir = isAr(A.tryBad) ? "rtl" : "ltr", goodDir = isAr(tryGood) ? "rtl" : "ltr";
  ty.dir = badDir; ty.textContent = ""; ty.classList.remove("sel"); st.textContent = M.ready; st.classList.remove("done"); step(1);
  if (still()) { ty.dir = goodDir; ty.textContent = tryGood; step(3); st.textContent = M.done; st.classList.add("done"); return; }
  await sleep(500);
  for (const ch of A.tryBad) { if (!ok()) return; ty.textContent += ch; await sleep(75); }
  await sleep(500); if (!ok()) return;
  step(2); ty.classList.add("sel"); await sleep(800); if (!ok()) return;
  step(3); await pressKeys(kb); if (!ok()) return;
  ty.classList.remove("sel"); ty.dir = goodDir; ty.innerHTML = morph(tryGood);
  st.textContent = M.done; st.classList.add("done");
}
showTab("home");

// ---------- المميزات ----------
$("#features").innerHTML = `<div class="center">${rv(`<span class="eyebrow">${U.eyebrow.features}</span><h2>${C.featuresTitle}</h2><p class="lead">${C.featuresSub}</p>`)}</div>
  <div class="bento">${C.features.map((f, i) => rv(`<div class="card ${f[3] || ""}"><span class="fi">${li(f[0], 22)}</span><div><h3>${f[1]}</h3><p>${f[2]}</p></div>
    ${f[3] === "wide" ? `<div class="chips">${C.apps.map(a => `<span class="chip"><i style="background:${a[2]}">${a[1] ? ico(a[1], 15) : a[3]}</i>${a[0]}</span>`).join("")}<span class="chip all">${C.appsAll}</span></div>` : ""}
    ${f[3] === "full" ? `<a class="btn o" href="${L.github}" target="_blank" rel="noopener">${ico("github", 18)} ${U.code}</a>` : ""}</div>`, (i % 3) * .08, f[3] || "")).join("")}</div>`;

// ---------- جرّبه ----------
$("#try").innerHTML = rv(`<div class="try"><span class="eyebrow">${U.eyebrow.try}</span><h2>${C.try.title}</h2><p>${C.try.sub}</p>
  <div class="tbox"><textarea id="inp" placeholder="${C.try.ph}" dir="auto" aria-label="${U.tryAria}"></textarea>
  <div class="arrow" aria-hidden="true">${li("swap", 20)}</div>
  <div class="outw"><div class="out warn" id="out" aria-live="polite">—</div><button class="icon cp" id="cp" aria-label="${C.try.copy}" hidden>${li("copy", 17)}</button></div></div>
  <p class="more"><a href="${C.try.page[1]}">${C.try.page[0]} ${li("arrow", 14)}</a></p></div>`);
const inp = $("#inp"), out = $("#out"), cp = $("#cp");
inp.addEventListener("input", () => {
  const [txt, warn] = convert(inp.value);
  out.textContent = txt; out.classList.toggle("warn", warn); cp.hidden = warn;
});
cp.onclick = async () => {
  try { await navigator.clipboard.writeText(out.textContent); } catch (e) {}
  cp.innerHTML = li("check", 17); setTimeout(() => cp.innerHTML = li("copy", 17), 1600);
};

// ---------- الفيديو (بيظهر بس لو فيه معرّف) ----------
if (C.video) {
  const v = $("#video"); v.hidden = false;
  v.innerHTML = rv(`<div class="center"><h2>${C.videoTitle}</h2><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${C.video}" title="${C.videoTitle}" allowfullscreen loading="lazy"></iframe></div></div>`);
}

// ---------- التحميل ----------
const DL = C.download;
$("#download").innerHTML = `<div class="center">${rv(`<span class="eyebrow">${U.eyebrow.download}</span><h2>${DL.title}</h2><p class="lead">${DL.text}</p>`)}</div>
  <div class="plats">${ORDER.map((o, i) => rv(`<article class="plat ${o === ME ? "me" : ""}">
    ${o === ME ? `<span class="rib">${DL.yours}</span>` : D[o].isNew ? `<span class="rib o">${DL.isNew}</span>` : ""}
    <span class="pi">${osIco(o, 30)}</span><h3>${D[o].name}</h3>
    <p class="pm">${meta(o)}</p><p class="req"><bdi>${D[o].req}</bdi></p>
    <div class="psc"><small>${DL.shortcut}</small>${kbd(keysOf(o), "xs")}</div>
    <a class="btn ${o === ME ? "" : "o"}" data-dl="${o}" href="${D[o].url}">${li("download", 18)} ${D[o].label}</a>
    <a class="lnk" href="#install" data-inst="${o}">${DL.install}</a></article>`, i * .1)).join("")}</div>
  <p class="center allrel"><a href="${L.releases}" target="_blank" rel="noopener">${DL.all} ↗</a></p>`;

// ---------- التثبيت ----------
const I = C.install;
$("#install").innerHTML = `<div class="center">${rv(`<span class="eyebrow">${U.eyebrow.install}</span><h2>${I.title}</h2><p class="lead">${I.text}</p>`)}</div>
  ${rv(`<div class="inst"><div class="otabs" role="tablist" aria-label="${U.osTabs}">${ORDER.map(o => `<button role="tab" id="it-${o}" data-o="${o}" aria-controls="ip">${osIco(o, 17)} ${D[o].name}</button>`).join("")}</div>
  <div class="ipanel" id="ip" role="tabpanel"></div></div>`)}`;
const copyBtn = c => `<div class="code" dir="ltr"><code>${c}</code><button class="icon" aria-label="${U.copyCmd}" data-copy="${c}">${li("copy", 16)}</button></div>`;
function showInst(o) {
  $$(".otabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.o === o));
  const x = I[o];
  $("#ip").innerHTML = `<ol class="isteps">${x.steps.map(s => `<li><p>${s[0]}</p>${s[1] ? copyBtn(s[1]) : ""}</li>`).join("")}</ol>
    <div class="inotes">${x.notes.map(n => `<div><b>${n[0]}</b><p ${/^(bash|xdotool)/.test(n[1]) ? 'dir="ltr" class="mono"' : ""}>${n[1]}</p></div>`).join("")}</div>
    <a class="btn" data-dl="${o}" href="${D[o].url}">${osIco(o, 18)} ${D[o].label}</a>`;
}
$$(".otabs button").forEach(b => b.onclick = () => showInst(b.dataset.o));
$(".otabs").addEventListener("keydown", e => {
  const n = { ArrowLeft: AR ? 1 : -1, ArrowRight: AR ? -1 : 1 }[e.key]; if (!n) return;
  const bs = $$(".otabs button"), i = bs.findIndex(b => b.getAttribute("aria-selected") === "true"), b = bs[(i + n + bs.length) % bs.length];
  showInst(b.dataset.o); b.focus();
});
showInst(ORDER[0]);
document.addEventListener("click", async e => {
  const c = e.target.closest("[data-copy]");
  if (c) { try { await navigator.clipboard.writeText(c.dataset.copy); } catch (er) {} c.innerHTML = li("check", 16); setTimeout(() => c.innerHTML = li("copy", 16), 1600); }
  const ins = e.target.closest("[data-inst]");
  if (ins) showInst(ins.dataset.inst);
  const sh = e.target.closest(".share");
  if (sh) shareLink(sh);
});

// ---------- الأسئلة ----------
$("#faq").innerHTML = `<div class="faq"><div class="center">${rv(`<span class="eyebrow">${U.eyebrow.faq}</span><h2>${C.faqTitle}</h2>`)}</div>
  ${C.faq.map((q, i) => rv(`<div class="q"><button aria-expanded="false" aria-controls="a${i}" id="q${i}">${q[0]}</button><div class="a" id="a${i}" role="region" aria-labelledby="q${i}"><p>${q[1]}</p></div></div>`, i * .05)).join("")}
  <p class="more">${C.faqMore} <a href="${L.issues}" target="_blank" rel="noopener">${C.faqIssue}</a></p></div>`;
$$(".q>button").forEach(b => b.onclick = () => b.setAttribute("aria-expanded", b.parentNode.classList.toggle("o")));

// ---------- الدعوة الأخيرة ----------
$("#cta").innerHTML = rv(`<div class="band"><img src="/assets/icon.svg" alt="" width="56" height="63"><h2>${C.cta.title}</h2><p>${C.cta.text}</p>${smartDL()}</div>`);

// ---------- الفوتر ----------
$("#foot").innerHTML = `<div class="wrap">
  <div class="ft"><div><img class="logo l" src="/assets/logo-blue.svg" alt="${U.logoAlt}" width="88" height="44"><img class="logo d" src="/assets/logo-white.svg" alt="" width="88" height="44"><p>${C.footer.tag}</p></div>
  <div class="soc">${C.social.filter(s => has(L[s[1]])).map(s => `<a href="${L[s[1]]}" target="_blank" rel="noopener" aria-label="${s[0]}">${ico(s[1], 18)}<span>${s[0]}</span></a>`).join("")}</div></div>
  <div class="fl" role="navigation" aria-label="${C.footer.pagesLabel}">${C.footer.pages.map(p => `<a href="${p[1]}">${p[0]}</a>`).join("")}</div>
  <div class="fb"><p>© 2026 Hawwel · <a href="${L.github}" target="_blank" rel="noopener">${C.footer.oss}</a> · ${AR ? `<a href="/en/" hreflang="en" lang="en" data-setlang="en">English</a>` : `<a href="/" hreflang="ar" lang="ar" data-setlang="ar">العربية</a>`}</p>
  <p>${C.footer.by} ${has(L.dev) ? `<a href="${L.dev}" target="_blank" rel="noopener">${C.footer.dev}</a>` : `<b>${C.footer.dev}</b>`}</p></div></div>`;

// اختيار اللغة من لينك الفوتر بيتحفظ عشان الصفحة متحوّلش تاني
$$("[data-setlang]").forEach(a => a.addEventListener("click", () => { try { localStorage.setItem("lang", a.dataset.setlang); } catch (e) {} }));

// كل الأقسام اتبنت: نظهرها مرة واحدة
document.documentElement.classList.remove("pre");

// ---------- ظهور ناعم + العدّادات ----------
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  e.target.querySelectorAll("[data-n]").forEach(countUp);
}), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));
function countUp(el) {
  const n = +el.dataset.n, suf = el.dataset.suf, t0 = performance.now(), dur = still() ? 0 : 1100;
  const f = t => { const k = dur ? Math.min(1, (t - t0) / dur) : 1; el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

// ---------- حركة الكتابة في الهيرو ----------
const ty = $("#ty"), dir = $("#dir"), heroKb = $(".stage .kb");
async function loop() {
  const pairs = C.pairs.map(b => [b, convert(b)[0]]);
  if (still()) { ty.dir = isAr(pairs[0][1]) ? "rtl" : "ltr"; ty.textContent = pairs[0][1]; return; }
  for (let i = 0; ; i = (i + 1) % pairs.length) {
    const [bad, good] = pairs[i], toAr = !isAr(bad);
    dir.textContent = toAr ? U.toAr : U.toEn;
    ty.dir = toAr ? "ltr" : "rtl"; ty.textContent = "";
    for (const ch of bad) { ty.textContent += ch; await sleep(95); }
    await sleep(650);
    ty.classList.add("sel"); await sleep(600);
    await pressKeys(heroKb);
    ty.classList.remove("sel"); ty.dir = toAr ? "rtl" : "ltr"; ty.innerHTML = morph(good);
    $(".stage").classList.add("ok"); await sleep(1700); $(".stage").classList.remove("ok");
    for (let k = good.length; k >= 0; k--) { ty.textContent = good.slice(0, k); await sleep(55); }
    await sleep(300);
  }
}
loop();

// الصفحة بتتبني بالـ JS، فلو الرابط فيه #قسم ننزل له بعد البناء
if (location.hash) { try { const t = $(location.hash); if (t) requestAnimationFrame(() => t.scrollIntoView()); } catch (e) {} }

// ---------- آخر إصدار لكل نظام من GitHub ----------
const fmtSize = b => !b ? "" : b < 1048576 ? Math.max(1, Math.round(b / 1024)) + " KB" : (b / 1048576).toFixed(1) + " MB";
const fmtDate = d => { try { return new Intl.DateTimeFormat(C.dateLocale, AR ? { day: "numeric", month: "long" } : { month: "short", day: "numeric" }).format(new Date(d)); } catch (e) { return ""; } };
function applyRel(rel) {
  Object.entries(rel).forEach(([o, r]) => {
    if (!D[o] || !r.url) return;
    D[o].url = r.url; D[o].ver = r.ver;
    $$(`[data-dl="${o}"]`).forEach(a => a.href = r.url);
    $$(`[data-ver="${o}"]`).forEach(s => s.textContent = "v" + r.ver);
    $$(`[data-size="${o}"]`).forEach(s => s.textContent = fmtSize(r.size));
    $$(`[data-date="${o}"]`).forEach(s => s.textContent = fmtDate(r.date));
  });
}
(async () => {
  const KEY = "hw-rel", MAX = 30 * 60 * 1000;
  try { const c = JSON.parse(sessionStorage.getItem(KEY)); if (c && Date.now() - c.t < MAX) return applyRel(c.rel); } catch (e) {}
  try {
    const r = await fetch(`https://api.github.com/repos/${C.repo}/releases?per_page=40`, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) return;
    const list = await r.json(), rel = {};
    for (const [o, d] of Object.entries(D)) {
      const x = list.find(x => !x.draft && !x.prerelease && x.tag_name.startsWith(d.tag) && x.assets.some(a => a.name.endsWith(d.ext)));
      if (!x) continue;
      const a = x.assets.find(a => a.name.endsWith(d.ext));
      rel[o] = { url: a.browser_download_url, ver: x.tag_name.slice(d.tag.length).replace(/^v/, ""), size: a.size, date: x.published_at };
    }
    applyRel(rel);
    try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), rel })); } catch (e) {}
  } catch (e) {}
})();
