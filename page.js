// سكريبت الصفحات الفرعية: الوضع الليلي، القائمة، المحوّل، النسخ، وآخر إصدار من GitHub
(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;

  // الوضع الليلي
  const tb = $("#theme");
  const setTheme = t => { root.dataset.theme = t; tb.innerHTML = li(t === "dark" ? "sun" : "moon", 19); };
  setTheme(root.dataset.theme || "light");
  tb.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; setTheme(t); try { localStorage.setItem("theme", t); } catch (e) {} };

  // القائمة على الموبايل
  const mb = $("#menu");
  const setMenu = o => { document.body.classList.toggle("nav-open", o); mb.setAttribute("aria-expanded", o); mb.innerHTML = li(o ? "close" : "menu", 20); };
  setMenu(false);
  mb.onclick = () => setMenu(!document.body.classList.contains("nav-open"));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // اختيار اللغة بيتحفظ
  $$("[data-setlang]").forEach(a => a.addEventListener("click", () => { try { localStorage.setItem("lang", a.dataset.setlang); } catch (e) {} }));

  // زراير نسخ الأوامر
  const copyBtn = (b, get) => b.onclick = async () => {
    try { await navigator.clipboard.writeText(get()); } catch (e) {}
    b.innerHTML = li("check", 17); setTimeout(() => b.innerHTML = li("copy", 17), 1600);
  };
  $$(".code").forEach(c => { const b = c.querySelector("button"); b.innerHTML = li("copy", 17); copyBtn(b, () => c.querySelector("code").textContent); });

  // المحوّل
  const inp = $("#inp");
  if (inp) {
    const out = $("#out"), cp = $("#cp"), msg = out.dataset;
    const run = () => {
      const r = Hawwel.convert(inp.value), ok = r.status === "ok";
      out.textContent = ok ? r.text : r.status === "empty" ? "" : msg[r.status];
      out.classList.toggle("warn", !ok && r.status !== "empty");
      out.dir = ok ? (r.to === "ar" ? "rtl" : "ltr") : "auto";
      cp.hidden = !ok;
    };
    inp.addEventListener("input", run);
    $("#clr").onclick = () => { inp.value = ""; run(); inp.focus(); };
    cp.innerHTML = li("copy", 17);
    copyBtn(cp, () => out.textContent);
    const q = new URLSearchParams(location.search).get("t");
    if (q) inp.value = q.slice(0, 2000);
    $$("[data-ex]").forEach(b => b.onclick = () => { inp.value = b.dataset.ex; run(); inp.scrollIntoView({ block: "center", behavior: "smooth" }); });
    run();
  }

  // آخر إصدار للنظام (لو GitHub مردّش بيفضل اللينك الاحتياطي)
  const dl = $("[data-rel]");
  if (dl) {
    const [repo, tag, ext] = dl.dataset.rel.split("|"), K = "hw-rel-" + tag;
    const apply = r => { if (!r) return; dl.href = r.url; $$("[data-v]").forEach(e => e.textContent = "v" + r.ver); };
    let c = null; try { c = JSON.parse(sessionStorage.getItem(K)); } catch (e) {}
    if (c && Date.now() - c.t < 18e5) apply(c);
    else fetch(`https://api.github.com/repos/${repo}/releases?per_page=40`).then(r => r.ok ? r.json() : []).then(rs => {
      const rel = rs.find(r => !r.draft && !r.prerelease && r.tag_name.startsWith(tag)), a = rel && rel.assets.find(a => a.name.endsWith(ext));
      if (!a) return;
      const v = { url: a.browser_download_url, ver: rel.tag_name.replace(tag, "").replace(/^v/, ""), t: Date.now() };
      try { sessionStorage.setItem(K, JSON.stringify(v)); } catch (e) {}
      apply(v);
    }).catch(() => {});
  }
})();
