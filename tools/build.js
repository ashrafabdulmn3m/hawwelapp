// بيبني الصفحات الثابتة للـSEO من content.js + index.html
// شغّله بعد أي تعديل في النصوص أو في index.html:   node tools/build.js
// بيكتب: en/index.html، convert/، mac/، windows/، linux/، keyboard-language/ (عربي وإنجليزي)، sitemap.xml، llms.txt
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const SITE = "https://hawwelapp.vercel.app";
const TODAY = new Date().toISOString().slice(0, 10);

// ---------- تحميل البيانات ----------
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "content.js"), "utf8") + ";this.SHARED=SHARED;this.TEXT=TEXT;", ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "convert.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "icons.js"), "utf8") + ";this.ico=ico;", ctx);
const { SHARED, TEXT, Hawwel } = ctx;
const L = SHARED.links, DL = SHARED.dl;

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = s => String(s).replace(/<[^>]+>/g, "");
const write = (rel, s) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); console.log("✓", rel); };
const kbd = ks => `<span class="kb" dir="ltr">${ks.map(k => `<kbd>${k}</kbd>`).join("<i>+</i>")}</span>`;
const KEYS = { mac: ["⌃", "K"], win: ["Ctrl", "Alt", "K"], linux: ["Ctrl", "Alt", "K"] };
const ltr = s => `<bdi dir="ltr">${s}</bdi>`;

// ---------- العناوين ----------
const PFX = { ar: "", en: "/en" };
const url = (lang, slug) => `${PFX[lang]}/${slug ? slug + "/" : ""}`;
const abs = (lang, slug) => SITE + url(lang, slug);
const OSP = { mac: "mac", win: "windows", linux: "linux" };          // مفتاح النظام ← مسار الصفحة
const SLUGS = ["convert", "mac", "windows", "linux", "keyboard-language"];

// ---------- النصوص الخاصة بالصفحات ----------
const UI = {
  ar: {
    home: "الرئيسية", skip: "انتقل للمحتوى", theme: "تبديل الوضع الليلي", menu: "القائمة", nav: "القائمة الرئيسية", crumbs: "مسار الصفحة",
    other: "English", otherAria: "Switch to English", download: "حمّل", free: "حمّل حوّل مجاناً", allRel: "كل الإصدارات",
    navItems: [["التحويل أونلاين", "convert"], ["ماك", "mac"], ["ويندوز", "windows"], ["لينكس", "linux"], ["تغيير لغة الكيبورد", "keyboard-language"]],
    related: "صفحات ممكن تفيدك", faq: "أسئلة شائعة", ogLocale: "ar_EG", ogAlt: "en_US",
    rel: {
      convert: ["تحويل الكتابة أونلاين", "الزق الكلام اللي اتكتب غلط وخده صح."],
      mac: ["حوّل لماك", "التحميل وخطوات التثبيت على macOS."],
      windows: ["حوّل لويندوز", "التحميل وخطوات التثبيت على Windows."],
      linux: ["حوّل للينكس", "التحميل وخطوات التثبيت على Linux."],
      "keyboard-language": ["إزاي تغيّر لغة الكيبورد", "اختصارات تبديل اللغة على كل نظام."],
      "": ["الصفحة الرئيسية", "كل حاجة عن حوّل في مكان واحد."]
    },
    cta: { title: "بتتكرر معاك كتير؟", text: "بدل ما تنسخ وتلزق كل مرة، برنامج حوّل بيصلّح الكلام مكانه بضغطة واحدة، في أي برنامج على جهازك.", btn: "حمّل حوّل مجاناً" },
    footTag: TEXT.ar.footer.tag
  },
  en: {
    home: "Home", skip: "Skip to content", theme: "Toggle dark mode", menu: "Menu", nav: "Main menu", crumbs: "Breadcrumb",
    other: "العربية", otherAria: "التبديل للعربي", download: "Download", free: "Download Hawwel free", allRel: "All releases",
    navItems: [["Online converter", "convert"], ["Mac", "mac"], ["Windows", "windows"], ["Linux", "linux"], ["Switch keyboard language", "keyboard-language"]],
    related: "You might also need", faq: "FAQ", ogLocale: "en_US", ogAlt: "ar_EG",
    rel: {
      convert: ["Online layout converter", "Paste text typed in the wrong layout and get it fixed."],
      mac: ["Hawwel for Mac", "Download and install steps for macOS."],
      windows: ["Hawwel for Windows", "Download and install steps for Windows."],
      linux: ["Hawwel for Linux", "Download and install steps for Linux."],
      "keyboard-language": ["Switch keyboard language", "Shortcuts to change the input language on every OS."],
      "": ["Home page", "Everything about Hawwel in one place."]
    },
    cta: { title: "Happens to you a lot?", text: "Instead of copying and pasting every time, the Hawwel app fixes the text in place with one shortcut, in any app on your computer.", btn: "Download Hawwel free" },
    footTag: TEXT.en.footer.tag
  }
};

const EXAMPLES = ["lvpfh", "hgsghl ugd;l", ";dt hgphg?", "lajhr gd;", "اثممخ", "سخققغ", "ؤخةحعفثق"];
const exRows = EXAMPLES.map(e => [e, Hawwel.convert(e).text]);

const CONVERT = {
  ar: {
    title: "تحويل الكتابة من إنجليزي لعربي أونلاين (والعكس) | حوّل",
    desc: "كتبت بلغة الكيبورد الغلط؟ الزق الكلام وحوّله من إنجليزي لعربي أو من عربي لإنجليزي على طول، زي lvpfh ← مرحبا. مجاني ومن غير تسجيل.",
    eyebrow: "أداة مجانية", h1: "تحويل الكتابة من إنجليزي لعربي، والعكس",
    lead: "كتبت وانت ناسي تغيّر لغة الكيبورد؟ الزق الكلام هنا وهيرجع صح على طول. التحويل بيحصل جوه متصفحك، ومفيش أي نص بيتبعت لأي مكان.",
    ph: "الزق الكلام هنا… مثلاً: lvpfh fd; td p,g", inAria: "الكلام اللي اتكتب غلط", outEmpty: "الكلام الصح هيظهر هنا",
    copy: "انسخ", clear: "امسح", mixed: TEXT.ar.try.mixed, other: TEXT.ar.try.other,
    howT: "إزاي بيشتغل؟",
    how: [
      "كل زرار في الكيبورد عليه حرف إنجليزي وحرف عربي. لو كتبت والكيبورد على اللغة الغلط، الحروف بتطلع من نفس الزراير بس باللغة التانية. المحوّل بيعرف الكلام مكتوب بأنهي لغة، ويرجّع كل حرف لنظيره على نفس الزرار.",
      `بيستخدم الترتيب العربي القياسي ${ltr("(Arabic PC / 101)")} والإنجليزي ${ltr("(US)")}، وده الموجود على أغلب أجهزة ويندوز وماك ولينكس.`
    ],
    exT: "أمثلة", exH: ["اللي اتكتب", "المقصود"], exTry: "اضغط على أي مثال عشان تجرّبه.",
    faq: [
      ["هل المحوّل ده مجاني؟", "أيوه، مجاني بالكامل ومن غير تسجيل أو حدود."],
      ["هل الكلام اللي بكتبه بيتحفظ؟", "لأ. التحويل كله بيحصل جوه متصفحك، ومفيش أي نص بيتبعت لسيرفر."],
      ["بيدعم أنهي ترتيب كيبورد؟", "الترتيب العربي القياسي (Arabic PC / 101) مع الإنجليزي (US)، وده الافتراضي على أغلب الأجهزة."],
      ["أقدر أحوّل من غير ما أفتح الموقع؟", "أيوه، برنامج حوّل بيعمل نفس الحاجة جوه أي برنامج: حدّد الكلام واضغط ⌃K على الماك أو Ctrl+Alt+K على ويندوز ولينكس."]
    ]
  },
  en: {
    title: "Arabic ⇄ English Keyboard Layout Converter (Free) | Hawwel",
    desc: "Typed in the wrong keyboard layout? Paste your text and convert it between Arabic and English instantly, like lvpfh → مرحبا. Free, no sign-up, runs in your browser.",
    eyebrow: "Free tool", h1: "Fix text typed in the wrong keyboard layout",
    lead: "Typed Arabic with the English layout on, or the other way around? Paste it here and get the right text instantly. Everything runs in your browser; nothing is sent anywhere.",
    ph: "Paste text here… e.g. اثممخ صخقمي", inAria: "Text typed in the wrong layout", outEmpty: "The fixed text shows up here",
    copy: "Copy", clear: "Clear", mixed: TEXT.en.try.mixed, other: TEXT.en.try.other,
    howT: "How does it work?",
    how: [
      "Every key on your keyboard has an English letter and an Arabic letter. When you type with the wrong layout active, you get the other language's letters from the same keys. The converter detects which language the text is in and maps every letter back to its partner on the same key.",
      "It uses the standard Arabic layout (Arabic PC / 101) and the US English layout, the defaults on most Windows, Mac and Linux computers."
    ],
    exT: "Examples", exH: ["What you typed", "What you meant"], exTry: "Tap any example to try it.",
    faq: [
      ["Is this converter free?", "Yes, completely free, with no sign-up and no limits."],
      ["Is my text saved anywhere?", "No. The conversion happens entirely in your browser; nothing is sent to a server."],
      ["Which keyboard layouts does it support?", "The standard Arabic layout (Arabic PC / 101) and US English, the defaults on most computers."],
      ["Can I convert without opening this page?", "Yes. The Hawwel app does the same thing inside any app: select the text and press ⌃K on Mac or Ctrl+Alt+K on Windows and Linux."]
    ]
  }
};

const OSN = { mac: "macOS", win: "Windows", linux: "Linux" };
const OSTXT = {
  ar: {
    pre: { mac: "لماك", win: "لويندوز", linux: "للينكس" },
    title: (o, k) => `حوّل ${OSTXT.ar.pre[o]} | تحويل الكتابة من إنجليزي لعربي على ${OSN[o]}`,
    desc: (o, k) => `حمّل حوّل مجاناً ${OSTXT.ar.pre[o]}: صلّح الكلام اللي اتكتب بلغة الكيبورد الغلط بين العربي والإنجليزي بضغطة ${k} في أي برنامج. مفتوح المصدر وبيشتغل من غير إنترنت.`,
    eyebrow: "مجاني ومفتوح المصدر",
    h1: o => `حوّل ${OSTXT.ar.pre[o]}`,
    lead: o => `صلّح الكتابة بلغة الكيبورد الغلط على ${OSN[o]} بضغطة واحدة، في المتصفح وWord وأي برنامج تاني.`,
    shortcut: "الاختصار", req: "المتطلبات",
    howT: o => `إزاي بيشتغل على ${OSN[o]}؟`, featT: "المميزات"
  },
  en: {
    pre: { mac: "for Mac", win: "for Windows", linux: "for Linux" },
    title: (o, k) => `Hawwel ${OSTXT.en.pre[o]}: Fix Wrong Keyboard Layout Typing`,
    desc: (o, k) => `Download Hawwel free ${OSTXT.en.pre[o]}: fix text typed in the wrong keyboard layout between Arabic and English with ${k} in any app. Open source and works offline.`,
    eyebrow: "Free & open source",
    h1: o => `Hawwel ${OSTXT.en.pre[o]}`,
    lead: o => `Fix text typed in the wrong keyboard layout on ${OSN[o]} with one shortcut, in your browser, Word, or any other app.`,
    shortcut: "Shortcut", req: "Requirements",
    howT: o => `How it works on ${OSN[o]}`, featT: "Features"
  }
};
// أسئلة كل نظام من أسئلة الموقع (بالترتيب في content.js)
const OSFAQ = { mac: [0, 1, 2, 3, 4, 6], win: [0, 1, 2, 4, 5, 6], linux: [0, 1, 2, 6, 7] };

const GUIDE = {
  ar: {
    title: "إزاي تغيّر لغة الكيبورد من عربي لإنجليزي (ويندوز، ماك، لينكس)",
    desc: "اختصارات تغيير لغة الكيبورد في ويندوز (Win+Space و Alt+Shift) وماك (Control+Space) ولينكس (Super+Space)، وإزاي تضيف الكيبورد العربي، والحل لو كتبت بلغة غلط.",
    eyebrow: "دليل", h1: "إزاي تغيّر لغة الكيبورد بين العربي والإنجليزي",
    lead: "اختصارات تبديل اللغة على كل نظام، وإزاي تضيف الكيبورد العربي لو مش موجود، والحل لو كتبت جملة كاملة واللغة غلط.",
    th: ["الاختصار", "بيعمل إيه"], addT: "إزاي تضيف الكيبورد العربي",
    os: [
      { id: "windows", h: "في ويندوز 10 و 11", keys: [[["Win", "Space"], "يبدّل بين اللغات، ولو فضلت دايس على Win هتظهرلك قايمة بيها."], [["Alt", "Shift"], "يبدّل بين لغات الإدخال (الاختصار الكلاسيكي)."]],
        add: [`افتح ${ltr("Settings → Time & language → Language & region")}.`, `اضغط ${ltr("Add a language")} واختار ${ltr("Arabic")}.`, `من ${ltr("Language options")} اتأكد إن الكيبورد ${ltr("Arabic (101)")}.`],
        note: "اللغة الحالية بتظهر جنب الساعة في شريط المهام (ENG أو عربي)." },
      { id: "mac", h: "في الماك", keys: [[["⌃ Control", "Space"], "يرجّع لآخر لغة كنت شغّال بيها."], [["⌃ Control", "⌥ Option", "Space"], "يروح للغة اللي بعدها في القايمة."], [["🌐 fn"], "يبدّل اللغة، لو مختار ده من إعدادات الكيبورد."]],
        add: [`افتح ${ltr("System Settings → Keyboard")}.`, `تحت ${ltr("Text Input")} اضغط ${ltr("Edit")} جنب ${ltr("Input Sources")}.`, `اضغط ${ltr("+")} واختار ${ltr("Arabic → Arabic – PC")}.`],
        note: "اللغة الحالية بتظهر فوق في شريط القوائم." },
      { id: "linux", h: "في لينكس", keys: [[["Super", "Space"], "يبدّل بين اللغات في GNOME و Ubuntu."], [["Shift", "Super", "Space"], "يرجع للغة اللي قبلها في GNOME."], [["Meta", "Alt", "K"], "يبدّل بين اللغات في KDE Plasma."]],
        add: [`في GNOME افتح ${ltr("Settings → Keyboard")}.`, `تحت ${ltr("Input Sources")} اضغط ${ltr("+")} واختار ${ltr("Arabic")}.`, `في KDE: ${ltr("System Settings → Keyboard → Layouts")}.`],
        note: "" }
    ],
    fixT: "كتبت جملة كاملة واللغة غلط؟",
    fix: "مش لازم تمسح وتكتب من الأول. الزق الكلام في المحوّل الأونلاين وهيرجعلك صح، أو نزّل برنامج حوّل وصلّحه مكانه بضغطة واحدة في أي برنامج.",
    fixBtn: "افتح المحوّل",
    faq: [
      ["ليه اختصار تغيير اللغة مش شغّال؟", "لازم يكون عندك أكتر من لغة مضافة للكيبورد. ضيف العربي بالخطوات اللي فوق وجرّب تاني. وفي ويندوز ممكن يكون الاختصار متغيّر من إعدادات Advanced keyboard settings."],
      ["أعرف منين أنا على أنهي لغة؟", "في ويندوز من جنب الساعة في شريط المهام، وفي الماك من شريط القوائم فوق، وفي لينكس من الشريط العلوي."],
      ["أقدر أخلّي الكيبورد يتغيّر لوحده؟", "برنامج حوّل بعد ما يصلّح الكلام بيقلب الكيبورد على اللغة الصح عشان تكمّل كتابة (على ماك وويندوز)."]
    ]
  },
  en: {
    title: "Switch Keyboard Language Arabic ⇄ English: Windows, Mac, Linux",
    desc: "Shortcuts to switch between Arabic and English on Windows (Win+Space, Alt+Shift), Mac (Control+Space) and Linux (Super+Space), plus how to add the Arabic keyboard.",
    eyebrow: "Guide", h1: "How to switch keyboard language between Arabic and English",
    lead: "The language switching shortcut on every OS, how to add the Arabic keyboard if it's missing, and what to do when you've typed a whole sentence in the wrong layout.",
    th: ["Shortcut", "What it does"], addT: "How to add the Arabic keyboard",
    os: [
      { id: "windows", h: "On Windows 10 and 11", keys: [[["Win", "Space"], "Switches between input languages; keep holding Win to see the list."], [["Alt", "Shift"], "Switches input language (the classic shortcut)."]],
        add: ["Open Settings → Time & language → Language & region.", "Click Add a language and choose Arabic.", "Under Language options, make sure the keyboard is Arabic (101)."],
        note: "The current language shows next to the clock on the taskbar (ENG or عربي)." },
      { id: "mac", h: "On Mac", keys: [[["⌃ Control", "Space"], "Switches back to the previous input source."], [["⌃ Control", "⌥ Option", "Space"], "Moves to the next input source in the list."], [["🌐 fn"], "Changes the input source, if set in Keyboard settings."]],
        add: ["Open System Settings → Keyboard.", "Under Text Input, click Edit next to Input Sources.", "Click + and choose Arabic → Arabic – PC."],
        note: "The current language shows in the menu bar at the top." },
      { id: "linux", h: "On Linux", keys: [[["Super", "Space"], "Switches input source on GNOME and Ubuntu."], [["Shift", "Super", "Space"], "Goes back to the previous source on GNOME."], [["Meta", "Alt", "K"], "Switches layout on KDE Plasma."]],
        add: ["On GNOME, open Settings → Keyboard.", "Under Input Sources, click + and choose Arabic.", "On KDE: System Settings → Keyboard → Layouts."],
        note: "" }
    ],
    fixT: "Typed a whole sentence in the wrong layout?",
    fix: "No need to delete and retype. Paste it into the online converter to get it back, or install Hawwel to fix it in place with one shortcut, in any app.",
    fixBtn: "Open the converter",
    faq: [
      ["Why isn't the language shortcut working?", "You need more than one input language added. Add Arabic with the steps above and try again. On Windows, the shortcut may also have been changed under Advanced keyboard settings."],
      ["How do I know which language is active?", "On Windows, next to the clock on the taskbar; on Mac, in the menu bar; on Linux, in the top bar."],
      ["Can the keyboard switch automatically?", "After fixing your text, the Hawwel app switches the keyboard to the right language so you can keep typing (Mac and Windows)."]
    ]
  }
};

// ---------- أجزاء مشتركة ----------
const faqHtml = (items, title) => `<section id="faq"><h2>${title}</h2><div class="faqd">${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;
const faqLd = items => ({ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });
const relHtml = (lang, slugs) => `<section><h2>${UI[lang].related}</h2><div class="rel">${slugs.map(s => `<a href="${url(lang, s)}"><b>${UI[lang].rel[s][0]}</b><span>${UI[lang].rel[s][1]}</span></a>`).join("")}</div></section>`;
const band = (lang, extra = "") => `<div class="band"><img src="/assets/icon.svg" alt="" width="56" height="63"><h2>${UI[lang].cta.title}</h2><p>${UI[lang].cta.text}</p>
  <div class="acts"><a class="btn big" href="${url(lang, "")}#download">${UI[lang].cta.btn}</a>${extra}</div></div>`;

function page({ lang, slug, title, desc, eyebrow, h1, lead, body, ld = [] }) {
  const U = UI[lang], other = lang === "ar" ? "en" : "ar", here = abs(lang, slug), dir = lang === "ar" ? "rtl" : "ltr";
  const crumbsLd = { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: U.home, item: abs(lang, "") }, { "@type": "ListItem", position: 2, name: strip(h1), item: here }] };
  const graph = { "@context": "https://schema.org", "@graph": [crumbsLd, ...ld] };
  return `<!doctype html>
<html lang="${lang}" dir="${dir}" data-lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#1E87E4">
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="ar" href="${abs("ar", slug)}">
<link rel="alternate" hreflang="en" href="${abs("en", slug)}">
<link rel="alternate" hreflang="x-default" href="${abs("ar", slug)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="حوّل Hawwel">
<meta property="og:url" content="${here}">
<meta property="og:locale" content="${U.ogLocale}">
<meta property="og:locale:alternate" content="${U.ogAlt}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/assets/og.jpg">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/assets/og.jpg">
<link rel="icon" type="image/svg+xml" href="/assets/icon.svg">
<link rel="icon" type="image/png" sizes="48x48" href="/assets/favicon-48.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${fontPreload(lang)}
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/pages.css">
<script>(function(){var d=document.documentElement,t;try{t=localStorage.getItem("theme")}catch(e){}d.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})();</script>
<script type="application/ld+json">
${JSON.stringify(graph)}
</script>
</head>
<body>
<a class="skip" href="#main">${U.skip}</a>
<header class="bar"><div class="wrap row">
  <a href="${url(lang, "")}" class="brand" aria-label="${U.home}"><img class="logo l" src="/assets/logo-blue.svg" alt="حوّل Hawwel" width="96" height="48"><img class="logo d" src="/assets/logo-white.svg" alt="" width="96" height="48"></a>
  <nav id="nav" aria-label="${U.nav}">${U.navItems.map(([n, s]) => `<a href="${url(lang, s)}"${s === slug ? ' class="on" aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
  <div class="tools">
    <a class="btn sm" href="${url(lang, "")}#download" id="navdl">${U.download}</a>
    <a class="lang" href="${url(other, slug)}" hreflang="${other}" lang="${other}" data-setlang="${other}" aria-label="${U.otherAria}">${U.other}</a>
    <button id="theme" class="icon" aria-label="${U.theme}"></button>
    <button id="menu" class="icon only-m" aria-label="${U.menu}" aria-expanded="false" aria-controls="nav"></button>
  </div>
</div></header>
<main id="main" class="wrap doc">
  <div class="crumbs" role="navigation" aria-label="${U.crumbs}"><a href="${url(lang, "")}">${U.home}</a><span aria-hidden="true">${lang === "ar" ? "‹" : "›"}</span><span>${strip(h1)}</span></div>
  <header class="phd"><span class="eyebrow">${eyebrow}</span><h1>${h1}</h1><p class="lead">${lead}</p></header>
${body}
</main>
<footer><div class="wrap">
  <div class="ft"><div><img class="logo l" src="/assets/logo-blue.svg" alt="حوّل Hawwel" width="88" height="44"><img class="logo d" src="/assets/logo-white.svg" alt="" width="88" height="44"><p>${U.footTag}</p></div>
  <div class="soc">${SHARED.social.filter(s => L[s[1]]).map(s => `<a href="${L[s[1]]}" target="_blank" rel="noopener">${s[0]}</a>`).join("")}</div></div>
  <div class="fl" role="navigation" aria-label="${TEXT[lang].footer.pagesLabel}"><a href="${url(lang, "")}">${U.home}</a>${TEXT[lang].footer.pages.map(p => `<a href="${p[1]}">${p[0]}</a>`).join("")}</div>
  <div class="fb"><p>© 2026 Hawwel · <a href="${L.github}" target="_blank" rel="noopener">${TEXT[lang].footer.oss}</a></p><p>${TEXT[lang].footer.by} <b>${TEXT[lang].footer.dev}</b></p></div>
</div></footer>
<script src="/icons.js" defer></script>
<script src="/convert.js" defer></script>
<script src="/page.js" defer></script>
</body>
</html>
`;
}

// ---------- صفحة المحوّل ----------
function convertPage(lang) {
  const T = CONVERT[lang], other = lang === "ar" ? "en" : "ar";
  const body = `  <div class="try">
    <div class="tbox"><textarea id="inp" placeholder="${esc(T.ph)}" dir="auto" aria-label="${T.inAria}" autofocus></textarea>
    <div class="arrow" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg></div>
    <div class="outw"><div class="out" id="out" aria-live="polite" data-empty="${esc(T.outEmpty)}" data-mixed="${esc(T.mixed)}" data-other="${esc(T.other)}"></div><button class="icon cp" id="cp" aria-label="${T.copy}" hidden></button></div></div>
    <div class="tacts"><button class="btn o sm" id="clr" type="button">${T.clear}</button></div>
  </div>
  <section class="prose"><h2>${T.howT}</h2>${T.how.map(p => `<p>${p}</p>`).join("")}</section>
  <section><h2>${T.exT}</h2><p>${T.exTry}</p>
    <div class="tbl"><table><thead><tr><th>${T.exH[0]}</th><th>${T.exH[1]}</th></tr></thead><tbody>
${exRows.map(([a, b]) => `      <tr><td class="m"><button class="lnk" type="button" data-ex="${esc(a)}" dir="auto">${esc(a)}</button></td><td dir="auto">${esc(b)}</td></tr>`).join("\n")}
    </tbody></table></div></section>
  ${band(lang)}
  ${faqHtml(T.faq, UI[lang].faq)}
  ${relHtml(lang, ["keyboard-language", "mac", "windows", "linux"])}`;
  return page({
    lang, slug: "convert", title: T.title, desc: T.desc, eyebrow: T.eyebrow, h1: T.h1, lead: T.lead, body,
    ld: [{ "@type": "WebApplication", name: T.h1, url: abs(lang, "convert"), applicationCategory: "UtilitiesApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, inLanguage: lang }, faqLd(T.faq)]
  });
}

// ---------- صفحات الأنظمة ----------
function osPage(lang, o) {
  const T = OSTXT[lang], C = TEXT[lang], d = DL[o], slug = OSP[o];
  const I = C.install[o], feats = C.features.filter(f => !(o === "linux" && f[0] === "lang"));
  const faq = OSFAQ[o].map(i => C.faq[i]).filter(Boolean);
  const steps = I.steps.map(s => `<li><p>${s[0]}</p>${s[1] ? `<div class="code" dir="ltr"><code>${esc(s[1])}</code><button class="icon" type="button" aria-label="${C.ui.copyCmd}"></button></div>` : ""}</li>`).join("");
  const body = `  <div class="dlc">
    <div class="pi" aria-hidden="true">${ctx.ico({ mac: "apple", win: "windows", linux: "linux" }[o], 30)}</div>
    <a class="btn big" href="${d.url}" data-rel="${SHARED.repo}|${d.tag}|${d.ext}">${C.labels[o]}</a>
    <small><span data-v>v${d.ver}</span> · ${ltr(d.req)}</small>
    <small>${T.shortcut}: ${kbd(KEYS[o])}</small>
    <a class="lnkx" href="${L.releases}" target="_blank" rel="noopener">${UI[lang].allRel} ↗</a>
  </div>
  <section class="prose"><h2>${T.howT(o)}</h2><ol class="isteps">${C.how.steps.map(s => `<li><p><b>${s[0]}:</b> ${s[1]}</p></li>`).join("")}</ol>
    <p>${lang === "ar" ? `الاختصار الافتراضي ${kbd(KEYS[o])}، وتقدر تغيّره من تبويب الاختصارات في البرنامج. ولو عايز تجرّب الأول من غير تحميل، استخدم <a href="${url(lang, "convert")}">المحوّل الأونلاين</a>.` : `The default shortcut is ${kbd(KEYS[o])}, and you can change it from the Shortcuts tab in the app. Want to try it first without installing? Use the <a href="${url(lang, "convert")}">online converter</a>.`}</p></section>
  <section><h2>${T.featT}</h2><ul class="dots">${feats.map(f => `<li><b>${f[1]}:</b> ${f[2]}</li>`).join("")}</ul></section>
  <section id="install"><h2>${C.install.title}</h2><p>${C.install.text}</p><ol class="isteps">${steps}</ol>
    <div class="inotes">${I.notes.map(n => `<div><b>${n[0]}</b><p>${n[1]}</p></div>`).join("")}</div></section>
  ${faqHtml(faq, UI[lang].faq)}
  ${band(lang, `<a class="btn o big" href="${url(lang, "convert")}">${UI[lang].rel.convert[0]}</a>`)}
  ${relHtml(lang, ["convert", ...["mac", "windows", "linux"].filter(s => s !== slug), "keyboard-language"])}`;
  const kt = KEYS[o].join(o === "mac" ? "" : "+");
  return page({
    lang, slug, title: T.title(o, kt), desc: T.desc(o, kt), eyebrow: T.eyebrow, h1: T.h1(o), lead: T.lead(o), body,
    ld: [{ "@type": "SoftwareApplication", name: "Hawwel (حوّل)", url: abs(lang, slug), applicationCategory: "UtilitiesApplication", operatingSystem: `${OSN[o]} (${d.req})`, softwareVersion: d.ver, downloadUrl: d.url, license: "https://opensource.org/licenses/MIT", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, image: SITE + "/assets/icon-512.png", author: { "@type": "Person", name: "Ashraf Abdulmonem" }, inLanguage: lang }, faqLd(faq)]
  });
}

// ---------- دليل تغيير اللغة ----------
function guidePage(lang) {
  const T = GUIDE[lang];
  const body = T.os.map(s => `  <section id="${s.id}" class="prose"><h2>${s.h}</h2>
    <div class="tbl"><table><thead><tr><th>${T.th[0]}</th><th>${T.th[1]}</th></tr></thead><tbody>
${s.keys.map(([k, t]) => `      <tr><td>${kbd(k)}</td><td>${t}</td></tr>`).join("\n")}
    </tbody></table></div>
    <h3>${T.addT}</h3><ol class="isteps">${s.add.map(a => `<li><p>${a}</p></li>`).join("")}</ol>${s.note ? `<p>${s.note}</p>` : ""}</section>`).join("\n") + `
  <section class="prose"><h2>${T.fixT}</h2><p>${T.fix}</p></section>
  ${band(lang, `<a class="btn o big" href="${url(lang, "convert")}">${T.fixBtn}</a>`)}
  ${faqHtml(T.faq, UI[lang].faq)}
  ${relHtml(lang, ["convert", "mac", "windows", "linux"])}`;
  return page({
    lang, slug: "keyboard-language", title: T.title, desc: T.desc, eyebrow: T.eyebrow, h1: T.h1, lead: T.lead, body,
    ld: [{ "@type": "Article", headline: T.h1, description: T.desc, inLanguage: lang, url: abs(lang, "keyboard-language"), dateModified: TODAY, author: { "@type": "Person", name: "Ashraf Abdulmonem" }, image: SITE + "/assets/og.jpg" }, faqLd(T.faq)]
  });
}

// ---------- الصفحة الرئيسية (JSON-LD للعربي + نسخة /en/) ----------
// الخطوط متخزنة في /fonts و @font-face في أول styles.css. بنعمل preload للي بيظهر أول الصفحة بس.
const PRELOAD = { ar: ["plex-arabic-400-arabic", "plex-arabic-400-latin", "plex-arabic-600-arabic", "plex-arabic-600-latin", "plex-arabic-700-arabic", "plex-arabic-700-latin"], en: ["plex-sans-latin", "plex-arabic-600-arabic", "plex-arabic-600-latin"] };
const fontPreload = lang => PRELOAD[lang].map(n => `<link rel="preload" as="font" type="font/woff2" href="/fonts/${n}.woff2" crossorigin>`).join("\n");
function homeLd(lang) {
  const C = TEXT[lang], home = abs(lang, "");
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "حوّل Hawwel", alternateName: ["Hawwel", "حول"], inLanguage: ["ar", "en"] },
    { "@type": "Person", "@id": SITE + "/#author", name: "Ashraf Abdulmonem" },
    { "@type": "SoftwareApplication", "@id": SITE + "/#app", name: "حوّل Hawwel", alternateName: "Hawwel", url: home, description: C.meta.desc,
      applicationCategory: "UtilitiesApplication", operatingSystem: "macOS 14+, Windows 10/11, Linux", softwareVersion: DL.mac.ver,
      license: "https://opensource.org/licenses/MIT", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      downloadUrl: L.releases, image: SITE + "/assets/icon-512.png", screenshot: SITE + "/assets/og.jpg", author: { "@id": SITE + "/#author" },
      inLanguage: ["ar", "en"], sameAs: [L.github, L.facebook, L.instagram, L.youtube].filter(Boolean) },
    { "@type": "FAQPage", "@id": home + "#faq", inLanguage: lang, mainEntity: C.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) }
  ] };
}
const heroHtml = lang => {
  const h = TEXT[lang].hero;
  return `<!--hero-->
    <h1>${h.title}</h1><p class="sub">${h.sub}</p>
    <p><a class="btn" href="${L.releases}">${lang === "ar" ? "حمّل حوّل مجاناً لماك وويندوز ولينكس" : "Download Hawwel free for Mac, Windows & Linux"}</a></p>
  <!--/hero-->`;
};
const setMeta = (s, sel, val) => s.replace(new RegExp(`(<meta ${sel} content=")[^"]*(")`), `$1${esc(val)}$2`);
function buildHome() {
  let ar = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const ldRe = /<script type="application\/ld\+json">[\s\S]*?<\/script>/, heroRe = /<!--hero-->[\s\S]*?<!--\/hero-->/;
  ar = ar.replace(ldRe, `<script type="application/ld+json">\n${JSON.stringify(homeLd("ar"))}\n</script>`).replace(heroRe, heroHtml("ar"));
  write("index.html", ar);
  const E = TEXT.en;
  let en = ar.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr" data-lang="en">')
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(E.meta.title)}</title>`)
    .replace(ldRe, `<script type="application/ld+json">\n${JSON.stringify(homeLd("en"))}\n</script>`).replace(heroRe, heroHtml("en"))
    .replace('<link rel="canonical" href="https://hawwelapp.vercel.app/">', `<link rel="canonical" href="${SITE}/en/">`)
    .replace(">انتقل للمحتوى<", ">Skip to content<")
    .replace(/<!--fonts-->[\s\S]*?<!--\/fonts-->/, `<!--fonts-->\n${fontPreload("en")}\n<!--/fonts-->`);
  en = setMeta(en, 'name="description"', E.meta.desc);
  en = setMeta(en, 'property="og:url"', SITE + "/en/");
  en = setMeta(en, 'property="og:locale"', "en_US");
  en = setMeta(en, 'property="og:locale:alternate"', "ar_EG");
  en = setMeta(en, 'property="og:title"', "Hawwel | Fix text typed in the wrong keyboard layout");
  en = setMeta(en, 'property="og:description"', "One shortcut and your Arabic/English text is fixed. Free and open source for Mac, Windows and Linux.");
  en = setMeta(en, 'property="og:image:alt"', "Hawwel: convert text between Arabic and English with one shortcut");
  en = setMeta(en, 'name="twitter:title"', "Hawwel | Fix text typed in the wrong keyboard layout");
  en = setMeta(en, 'name="twitter:description"', "One shortcut and your Arabic/English text is fixed. Free for Mac, Windows and Linux.");
  write("en/index.html", en);
}

// ---------- sitemap + llms.txt ----------
function sitemap() {
  const slugs = ["", ...SLUGS];
  const u = (lang, s) => `  <url>
    <loc>${abs(lang, s)}</loc>
    <lastmod>${TODAY}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${abs("ar", s)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs("en", s)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs("ar", s)}"/>
  </url>`;
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${slugs.flatMap(s => [u("ar", s), u("en", s)]).join("\n")}
</urlset>
`);
}
function llms() {
  const e = TEXT.en, a = TEXT.ar;
  write("llms.txt", `# Hawwel (حوّل)

> Hawwel is a free, open-source desktop app for macOS, Windows and Linux that fixes text typed in the wrong keyboard layout between Arabic and English. Select the text, press one shortcut, and Hawwel converts it in place, in any app. It works offline and never stores or sends your text.

Example: typing "lvpfh" with the English layout active when you meant Arabic becomes "${Hawwel.convert("lvpfh").text}"; typing "اثممخ" with the Arabic layout active when you meant English becomes "${Hawwel.convert("اثممخ").text}".

- Website (Arabic): ${SITE}/
- Website (English): ${SITE}/en/
- Source code (MIT license): ${L.github}
- Author: Ashraf Abdulmonem

## Pages

- [Online Arabic ⇄ English layout converter](${SITE}/en/convert/): paste text typed in the wrong layout and get it fixed in the browser. Arabic version: ${SITE}/convert/
- [Hawwel for Mac](${SITE}/en/mac/), [for Windows](${SITE}/en/windows/), [for Linux](${SITE}/en/linux/): download and install steps per OS.
- [How to switch keyboard language between Arabic and English](${SITE}/en/keyboard-language/): shortcuts for Windows, Mac and Linux, and how to add the Arabic keyboard.

## Download

The latest version for each platform is always on GitHub Releases: ${L.releases}

${Object.values(DL).map(d => `- [${d.name} ${d.ver}](${d.url}): ${d.req}`).join("\n")}

## Features

${e.features.map(f => `- **${f[1]}**: ${strip(f[2])}`).join("\n")}

## Default shortcut

- macOS: Control + K (⌃K)
- Windows and Linux: Ctrl + Alt + K
- The shortcut can be changed from the Shortcuts tab in the app.

## Installation notes

The app is not code-signed yet, so the OS may warn on first launch.

- macOS: drag Hawwel to Applications, open it, then use System Settings → Privacy & Security → Open Anyway (or run \`xattr -cr /Applications/Hawwel.app\`). Grant Accessibility permission when asked.
- Windows: run Hawwel-Setup.exe. If SmartScreen appears, click More info → Run anyway. Hawwel lives in the system tray.
- Linux: extract Hawwel-Linux.tar.gz and run \`bash Hawwel/packaging/install.sh\`. Needs Python 3.9+, and xdotool/xclip on X11 or wl-clipboard/ydotool on Wayland.

## FAQ

${e.faq.map(([q, x]) => `### ${q}\n${strip(x)}`).join("\n\n")}

## بالعربي

حوّل برنامج مجاني ومفتوح المصدر لماك وويندوز ولينكس، بيصلّح الكلام اللي اتكتب بلغة الكيبورد الغلط بين العربية والإنجليزية. حدّد الكلام، اضغط الاختصار، والكلام يرجع صح في أي برنامج. بيشتغل من غير إنترنت ومش بيحفظ أو يبعت أي نص.

${a.faq.map(([q, x]) => `- **${q}** ${strip(x)}`).join("\n")}

## Contact

- Email: ${L.gmail.replace("mailto:", "")}
- Report a bug or suggest a feature: ${L.issues}
${[["Facebook", L.facebook], ["Instagram", L.instagram], ["YouTube", L.youtube]].filter(x => x[1]).map(x => `- ${x[0]}: ${x[1]}`).join("\n")}
`);
}

// ---------- البناء ----------
buildHome();
for (const lang of ["ar", "en"]) {
  const p = PFX[lang];
  write(`${p.slice(1)}${p ? "/" : ""}convert/index.html`, convertPage(lang));
  for (const o of ["mac", "win", "linux"]) write(`${p.slice(1)}${p ? "/" : ""}${OSP[o]}/index.html`, osPage(lang, o));
  write(`${p.slice(1)}${p ? "/" : ""}keyboard-language/index.html`, guidePage(lang));
}
sitemap();
llms();
