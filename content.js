// كل النصوص واللينكات هنا. عدّل أي حاجة وسيب باقي الملفات زي ما هي.
// لينك فاضي "" = الحاجة دي مش هتظهر في الموقع.
// النصوص العربي في TEXT.ar والإنجليزي في TEXT.en (نفس الترتيب في الاتنين).
const SHARED = {
  video: "", // معرّف فيديو يوتيوب فقط (الجزء بعد v= في الرابط). لو فاضي، قسم الفيديو مش هيظهر.
  repo: "ashrafabdulmn3m/Hawwel", // الموقع بيجيب آخر إصدار لكل نظام من هنا تلقائياً
  links: {
    gmail: "mailto:hawwelapp@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=61596597707274",
    instagram: "https://www.instagram.com/hawwelapp_/",
    github: "https://github.com/ashrafabdulmn3m/Hawwel",
    youtube: "https://www.youtube.com/@HawwelApp",
    issues: "https://github.com/ashrafabdulmn3m/Hawwel/issues",
    releases: "https://github.com/ashrafabdulmn3m/Hawwel/releases",
    dev: ""
  },
  // لينكات احتياطية: بتستخدم لو GitHub مردّش. الموقع بيحدّثها لوحده لآخر إصدار.
  dl: {
    mac:   { name: "macOS",   ver: "2.0.2", url: "https://github.com/ashrafabdulmn3m/Hawwel/releases/download/macos-v2.0.2/Hawwel-2.0.2.dmg", tag: "macos-", ext: ".dmg",    req: "macOS 14 or later" },
    win:   { name: "Windows", ver: "2.0.0", url: "https://github.com/ashrafabdulmn3m/Hawwel/releases/download/win-v2.0.0/Hawwel-Setup.exe",  tag: "win-",   ext: ".exe",    req: "Windows 10 / 11 · 64-bit" },
    linux: { name: "Linux",   ver: "2.0.0", url: "https://github.com/ashrafabdulmn3m/Hawwel/releases/download/linux-v2.0.0/Hawwel-Linux.tar.gz", tag: "linux-", ext: ".tar.gz", req: "Python 3.9+ · X11 / Wayland", isNew: true }
  },
  apps: [["Chrome", "chrome", "#e8710a"], ["Photoshop", "", "#1b6fd1", "Ps"], ["Word", "", "#2b579a", "W"], ["Notes", "note", "#d9a400"], ["VS Code", "", "#0a7acc", "{ }"], ["Figma", "", "#a259ff", "F"]],
  social: [["Gmail", "gmail"], ["Facebook", "facebook"], ["Instagram", "instagram"], ["GitHub", "github"], ["YouTube", "youtube"]]
};

const TEXT = {
/* =========================== العربي =========================== */
ar: {
  meta: { title: "حوّل Hawwel | صلّح الكتابة بلغة الكيبورد الغلط بين العربي والإنجليزي", desc: "حوّل برنامج مجاني بيصلّح الكلام اللي اتكتب بلغة الكيبورد الغلط، من إنجليزي لعربي ومن عربي لإنجليزي، بضغطة واحدة. لماك وويندوز ولينكس ومن غير إنترنت." },
  dateLocale: "ar-EG-u-nu-latn",
  labels: { mac: "حمّل لماك", win: "حمّل لويندوز", linux: "حمّل للينكس" },
  nav: [["المشكلة", "#problem"], ["شكل البرنامج", "#app"], ["المميزات", "#features"], ["التحميل", "#download"], ["التثبيت", "#install"], ["الأسئلة", "#faq"]],
  ui: {
    download: "حمّل", skip: "انتقل للمحتوى", home: "حوّل، الصفحة الرئيسية", navLabel: "القائمة الرئيسية", theme: "تبديل الوضع الليلي", menu: "القائمة", stats: "أرقام",
    lang: "English", langAria: "Switch to English", logoAlt: "حوّل Hawwel",
    eyebrow: { problem: "المشكلة", how: "الحل", app: "جديد", features: "المميزات", try: "تجربة حيّة", download: "التحميل", install: "التثبيت", faq: "الأسئلة" },
    toAr: "EN → ع", toEn: "ع → EN", code: "شوف الكود على GitHub", tryAria: "اكتب هنا", copyCmd: "انسخ الأمر", osTabs: "نظام التشغيل"
  },
  hero: {
    badge: "جديد: حوّل 2.0 · ودلوقتي على Linux",
    title: "كتبت بلغة الكيبورد الغلط؟<br><span class='blue'>صلّحها بضغطة.</span>",
    sub: "حدّد الكلام، اضغط اختصارك، وحوّل يرجّعه صح بين العربية والإنجليزية، في أي برنامج بتكتب فيه.",
    others: "أنظمة تانية",
    meta: ["مجاني بالكامل", "مفتوح المصدر", "بيشتغل من غير إنترنت"]
  },
  // الكلام اللي بيتكتب غلط في الهيرو (التحويل بيتحسب لوحده)
  pairs: ["lvpfh", "hgsghl ugd;l", "اثممخ", ";dt hgphg?"],
  stats: [[3, "", "أنظمة تشغيل"], [1, "", "ضغطة واحدة"], [0, "", "بيانات بتتجمع"], [100, "%", "مجاني"]],
  mobile: {
    title: "حوّل برنامج للكمبيوتر",
    text: "افتح الصفحة دي من جهازك (ماك، ويندوز أو لينكس) عشان تحمّله.",
    share: "ابعت اللينك لنفسك", copied: "اتنسخ اللينك ✓", direct: "أو حمّل مباشرة:"
  },
  problem: {
    title: "حصلت معاك؟",
    text: "بتكتب فقرة كاملة بحماس، وتبص في الشاشة… كله حروف مش مفهومة. كنت ناسي تغيّر اللغة.",
    noise: ["hgsghl ugd;l", "اثثمخ ثرثقخىث", "hgjtgd; hgdki", "p,hk ;gl]", "ugdhl dh vtd;", "غ ىشةث هس ةخاشةثي"]
  },
  how: {
    title: "تلات خطوات. وخلاص.",
    text: "بدل ما تمسح وتعيد الكتابة من الأول.",
    steps: [["اكتب", "كمّل كتابتك عادي، حتى لو الكيبورد على اللغة الغلط."], ["حدّد", "علّم على الكلام اللي اتكتب غلط."], ["اضغط", "اضغط اختصارك، والكلام يرجع صح في نفس مكانه."]],
    bad: "hgsghl ugd;l", tryIt: "اضغط على الزراير وجرّب"
  },
  app: {
    title: "ده شكل البرنامج",
    text: "واجهة بسيطة بالعربي والإنجليزي، فاتح وداكن. اضغط على أي تبويب وجرّب بنفسك.",
    tabs: [
      ["home", "الرئيسية", "الاختصار بتاعك وتجربة سريعة وأرقام النهارده، كله في مكان واحد."],
      ["keys", "الاختصارات", "اختار الاختصار اللي يريحك، وغيّره وقت ما تحب."],
      ["chart", "النشاط", "كام تحويل عملت وكام حرف ووقت وفّرته. الأرقام دي بتفضل على جهازك بس."],
      ["gear", "الإعدادات", "يفتح مع الجهاز، أيقونة في شريط القوائم، صوت هادي، وتغيير لغة الكيبورد بعد التحويل."],
      ["info", "عن حوّل", "مجاني ومفتوح المصدر برخصة MIT."]
    ],
    tryBad: "lvpfh fd; td p,g",
    // نصوص واجهة البرنامج نفسها
    m: {
      name: "حوّل", tablist: "تبويبات البرنامج", need: "محتاج إذن", running: "شغّال",
      homeH: "الرئيسية", homeP: "كل حاجة محتاجها في مكان واحد", yours: "الاختصار بتاعك", yoursP: "حدّد أي نص اتكتب غلط واضغط",
      tryH: "جرّب هنا", reset: "رجّع المثال", s: ["اكتب", "حدّد الكلام", "اضغط الاختصار"], ready: "جاهز", done: "تم ✓",
      today: "النهارده", conv: "تحويل", chars: "حرف", saved: "وفّرتهم", savedV: "2 د",
      perm: "الأذونات", permOff: "مش متفعّل", permText: "حوّل محتاج إذن Accessibility علشان يقرأ الكلام المحدد ويبدّله.", openSet: "افتح الإعدادات",
      upd: "التحديثات", updOk: "محدّث", updText: "عندك أحدث نسخة من حوّل. هنبلّغك لو نزل جديد.", checkNow: "افحص دلوقتي",
      keysH: "الاختصارات", keysP: "اختار الاختصار اللي يريحك", convKey: "اختصار التحويل", recHint: "اضغط «غيّر» وبعدين الاختصار الجديد", recWait: "اضغط الاختصار الجديد دلوقتي…", change: "غيّر", cancel: "إلغاء",
      dirB: "الاتجاه", dirV: "تلقائي · عربي ⇄ إنجليزي", noSel: "لو مفيش كلام محدد", noSelV: "يطلب منك تحدد الأول", defKey: "الاختصار الافتراضي",
      linuxNote: "على KDE و XFCE: انسخ أمر التحويل من هنا وضيفه كاختصار مخصص من إعدادات الكيبورد.",
      chartH: "النشاط", chartP: "أرقامك، على جهازك بس", week: "تحويل الأسبوع ده", savedT: "وقت وفّرته", savedW: "14 د", last7: "آخر 7 أيام", convs: "تحويلات",
      days: ["سبت", "أحد", "اتنين", "تلات", "أربع", "خميس", "جمعة"],
      gearH: "الإعدادات", gearP: "ظبّط حوّل على مزاجك", login: "يفتح مع الجهاز", menubar: "أيقونة في شريط القوائم", tray: "أيقونة في الـ Tray", switchKb: "غيّر لغة الكيبورد بعد التحويل", sound: "صوت هادي بعد التحويل", updates: "افحص التحديثات تلقائياً", updatesSub: "الاتصال الوحيد بالإنترنت",
      langL: "اللغة", themeL: "المظهر", light: "فاتح", dark: "داكن", auto: "تلقائي",
      tag: "ضغطة واحدة. والكلام يرجع صح.", tags: ["مجاني", "مفتوح المصدر", "MIT", "أوفلاين"], feedback: "ابعت ملاحظة"
    }
  },
  featuresTitle: "كل اللي محتاجه، من غير تعقيد",
  featuresSub: "صغير وخفيف، وبيعمل حاجة واحدة كويس جداً.",
  features: [
    ["apps", "شغّال في أي برنامج", "المتصفح، Word، Photoshop، Notes، VS Code… حوّل بيشتغل فوق كل البرامج.", "wide"],
    ["keyboard", "اختصار على مزاجك", "الافتراضي <bdi dir='ltr'>⌃K</bdi> على ماك و <bdi dir='ltr'>Ctrl+Alt+K</bdi> على ويندوز ولينكس، وتقدر تغيّره."],
    ["swap", "بيعرف الاتجاه لوحده", "عربي لإنجليزي أو العكس، من غير ما تختار حاجة."],
    ["lang", "بيظبطلك لغة الكيبورد", "بعد التحويل بيقلب الكيبورد على اللغة الصح عشان تكمّل كتابة. (ماك وويندوز)"],
    ["chart", "إحصائيات نشاطك", "كام تحويل، كام حرف، وقد إيه وقت وفّرت. كله على جهازك."],
    ["tray", "ساكن في شريط القوائم", "أيقونة صغيرة في الـ Menu bar أو الـ Tray، ويفتح مع الجهاز لو حبيت."],
    ["contrast", "عربي وإنجليزي، فاتح وداكن", "الواجهة بلغتك وبالوضع اللي يريّح عينك."],
    ["shield", "أوفلاين ومن غير تجسس", "النص عمره ما بيتحفظ ولا بيتبعت لأي حد."],
    ["code", "مفتوح المصدر", "الكود كله على GitHub برخصة MIT. شوفه، راجعه، أو ساهم فيه.", "full"]
  ],
  appsAll: "+ أي برنامج تاني",
  try: {
    title: "جرّبه بنفسك", page: ["افتح المحوّل في صفحة لوحده", "/convert/"],
    sub: "اكتب بالعربي فيتحوّل للإنجليزي، أو بالإنجليزي فيتحوّل للعربي. (تجربة مبسّطة على كيبورد Arabic PC)",
    ph: "اكتب هنا… مثلاً: lvpfh", other: "اللغة دي مش متاحة", mixed: "اكتب بلغة واحدة بس", copy: "انسخ", copied: "اتنسخ ✓"
  },
  videoTitle: "طريقة التحميل والتثبيت",
  download: {
    title: "حمّله لجهازك",
    text: "مجاني بالكامل على التلات أنظمة. اخترنالك نظامك.",
    yours: "نظامك", isNew: "جديد", shortcut: "الاختصار", install: "طريقة التثبيت", all: "كل الإصدارات وملاحظات التحديث"
  },
  install: {
    title: "التثبيت خطوة بخطوة",
    text: "البرنامج لسه مش موقّع رقمياً، فالنظام ممكن يحذّرك أول مرة. ده طبيعي، والخطوات دي بتعدّيك منه.",
    mac: {
      steps: [
        ["حمّل الملف وافتحه، واسحب <b>حوّل</b> لفولدر <b>Applications</b>."],
        ["افتح البرنامج. ماك هيقولك إنه من مطوّر غير معروف، ده لأن النسخة لسه مش موثّقة من Apple."],
        ["روح <b><bdi dir='ltr'>System Settings → Privacy & Security</bdi></b>، انزل لتحت واضغط <b>Open Anyway</b>."],
        ["مش لاقي الزرار؟ شغّل الأمر ده في Terminal وافتح البرنامج تاني:", "xattr -cr /Applications/Hawwel.app"],
        ["من نافذة حوّل اضغط <b>Enable</b> وفعّله في <b><bdi dir='ltr'>Privacy & Security → Accessibility</bdi></b>، وبعدين اقفل البرنامج وافتحه تاني."]
      ],
      notes: [["الكيبورد", "ABC أو US للإنجليزي، وأي كيبورد عربي (Arabic – PC هو الأفضل)."], ["إزالة البرنامج", "اسحب حوّل من Applications للـ Trash."], ["بعد التحديث", "ممكن تحتاج تفعّل إذن Accessibility تاني."]]
    },
    win: {
      steps: [
        ["حمّل <b>Hawwel-Setup.exe</b> وشغّله."],
        ["لو ظهرلك <b>Windows protected your PC</b>، اضغط <b>More info</b> وبعدها <b>Run anyway</b>."],
        ["اضغط <b>Next</b> لحد <b>Install</b>. سيب <b>Launch Hawwel</b> متعلّم، واختار لو عايزه يفتح مع ويندوز."],
        ["حوّل هيشتغل في الـ <b>System Tray</b> (السهم ^ جنب الساعة). اضغط على أيقونته عشان تفتح النافذة وتغيّر الاختصار."],
        ["خلاص! ويندوز مش محتاج أي أذونات إضافية."]
      ],
      notes: [["الكيبورد", "لازم تكون ضايف English (US) و Arabic (101) من <bdi dir='ltr'>Settings → Time & language → Language & region</bdi>."], ["إزالة البرنامج", "<bdi dir='ltr'>Settings → Apps → Installed apps → Hawwel → Uninstall</bdi>."], ["مش هيشتغل في", "برامج شغّالة As Administrator، أو Terminal / CMD / PowerShell."]]
    },
    linux: {
      steps: [
        ["حمّل <b>Hawwel-Linux.tar.gz</b> وفكّ الضغط."],
        ["شغّل الأمر ده. هيسطّب الأدوات اللي محتاجها ويطلب الباسورد للجزء ده بس:", "bash Hawwel/packaging/install.sh"],
        ["افتح <b>حوّل</b> من قايمة البرامج."],
        ["على <b>GNOME / Ubuntu</b> الاختصار بيتظبط لوحده. على <b>KDE و XFCE</b> وغيرهم: افتح تبويب <b>الاختصارات</b>، انسخ الأمر، وضيفه كاختصار مخصص من إعدادات الكيبورد."]
      ],
      notes: [["الأدوات", "xdotool و xclip على X11، أو wl-clipboard و ydotool على Wayland."], ["الكيبورد", "بيستخدم كيبورد Arabic (101) القياسي."], ["إزالة البرنامج", "bash Hawwel/packaging/uninstall.sh"]]
    }
  },
  faqTitle: "أسئلة شائعة",
  faq: [
    ["إيه هو حوّل؟", "برنامج صغير بيحوّل النص المكتوب بلغة الكيبورد الغلط بين العربية والإنجليزية. حدّد الكلام، اضغط الاختصار، يرجع صح."],
    ["هل هو مجاني؟", "أيوه، مجاني بالكامل ومفتوح المصدر برخصة MIT، على ماك وويندوز ولينكس. ومفيش حاجة مخبّية."],
    ["هل بيجمع بياناتي؟", "لأ. بيشتغل من غير إنترنت، والنص نفسه عمره ما بيتحفظ. الإحصائيات بتفضل على جهازك. الاتصال الوحيد هو فحص التحديثات، وتقدر تقفله من الإعدادات."],
    ["ليه ماك بيطلب إذن Accessibility؟", "عشان ينسخ الكلام المحدد ويلصق المتحوّل مكانه، حوّل بيبعت نفس الضغطات اللي انت بتعملها (⌘C و ⌘V). والحافظة بترجع زي ما كانت على طول."],
    ["ليه الجهاز بيحذّرني وأنا بسطّبه؟", "لأن البرنامج لسه مش موقّع رقمياً من Apple أو Microsoft. الكود كله مفتوح على GitHub وتقدر تراجعه. شوف خطوات التثبيت فوق."],
    ["مش شغّال في Terminal أو برنامج معيّن؟", "على ويندوز، حوّل مش بيشتغل جوه برامج شغّالة As Administrator أو Terminal / CMD / PowerShell، لأن Ctrl+C هناك بيوقف البرنامج بدل ما ينسخ."],
    ["أقدر أغيّر الاختصار؟", "أيوه، من تبويب الاختصارات في نافذة حوّل. على لينكس (غير GNOME) بتضيفه من إعدادات الكيبورد."],
    ["هل هتتضاف لغات تانية؟", "أيوه، لغات جديدة وتحديثات كبيرة جاية قريباً."]
  ],
  faqMore: "لقيت مشكلة أو عندك اقتراح؟", faqIssue: "افتح Issue على GitHub",
  cta: { title: "ضغطة واحدة.<br><span class='blue'>والكلام يرجع صح.</span>", text: "حمّل حوّل دلوقتي، مجاناً." },
  footer: { tag: "ضغطة واحدة. والكلام يرجع صح.", oss: "مفتوح المصدر · MIT", by: "developed by", dev: "Ashraf Abdulmonem",
    pagesLabel: "صفحات تانية",
    pages: [["تحويل الكتابة أونلاين", "/convert/"], ["حوّل لماك", "/mac/"], ["حوّل لويندوز", "/windows/"], ["حوّل للينكس", "/linux/"], ["إزاي تغيّر لغة الكيبورد", "/keyboard-language/"]] }
},

/* =========================== English =========================== */
en: {
  meta: { title: "Hawwel | Fix text typed in the wrong keyboard layout (Arabic ↔ English)", desc: "Hawwel is a free, open-source app that fixes text typed in the wrong keyboard layout, converting Arabic ↔ English with one shortcut. For Mac, Windows and Linux. Works offline." },
  dateLocale: "en-US",
  labels: { mac: "Download for Mac", win: "Download for Windows", linux: "Download for Linux" },
  nav: [["The problem", "#problem"], ["The app", "#app"], ["Features", "#features"], ["Download", "#download"], ["Install", "#install"], ["FAQ", "#faq"]],
  ui: {
    download: "Download", skip: "Skip to content", home: "Hawwel, home", navLabel: "Main menu", theme: "Toggle dark mode", menu: "Menu", stats: "Numbers",
    lang: "العربية", langAria: "التحويل للعربي", logoAlt: "Hawwel حوّل",
    eyebrow: { problem: "The problem", how: "The fix", app: "New", features: "Features", try: "Live demo", download: "Download", install: "Install", faq: "FAQ" },
    toAr: "EN → AR", toEn: "AR → EN", code: "View the code on GitHub", tryAria: "Type here", copyCmd: "Copy command", osTabs: "Operating system"
  },
  hero: {
    badge: "New: Hawwel 2.0 · now on Linux",
    title: "Typed in the wrong layout?<br><span class='blue'>Fix it in one press.</span>",
    sub: "Select the text, press your shortcut, and Hawwel converts it between Arabic and English, right inside whatever app you're typing in.",
    others: "Other platforms",
    meta: ["100% free", "Open source", "Works offline"]
  },
  pairs: ["lvpfh", "اثممخ", "hgsghl ugd;l", "اثممخ صخقمي"],
  stats: [[3, "", "platforms"], [1, "", "shortcut"], [0, "", "data collected"], [100, "%", "free"]],
  mobile: {
    title: "Hawwel is a desktop app",
    text: "Open this page on your computer (Mac, Windows or Linux) to download it.",
    share: "Send the link to yourself", copied: "Link copied ✓", direct: "Or download directly:"
  },
  problem: {
    title: "Sound familiar?",
    text: "You type a whole paragraph, look up at the screen… and it's all gibberish. You forgot to switch the keyboard.",
    noise: ["hgsghl ugd;l", "اثثمخ ثرثقخىث", "hgjtgd; hgdki", "p,hk ;gl]", "ugdhl dh vtd;", "غ ىشةث هس ةخاشةثي"]
  },
  how: {
    title: "Three steps. That's it.",
    text: "No more deleting and retyping from scratch.",
    steps: [["Type", "Keep typing as usual, even if the keyboard is on the wrong language."], ["Select", "Highlight the text that came out wrong."], ["Press", "Hit your shortcut and the text is fixed right where it is."]],
    bad: "اثممخ صخقمي", tryIt: "Press the keys to try it"
  },
  app: {
    title: "Meet the app",
    text: "A clean interface in Arabic and English, light and dark. Click any tab and try it yourself.",
    tabs: [
      ["home", "Home", "Your shortcut, a quick test and today's numbers, all in one place."],
      ["keys", "Shortcuts", "Pick the shortcut that feels right, and change it whenever you like."],
      ["chart", "Activity", "How many conversions, characters and minutes saved. These numbers never leave your computer."],
      ["gear", "Settings", "Launch at login, a menu bar icon, a quiet sound, and switching the keyboard after converting."],
      ["info", "About", "Free and open source under the MIT license."]
    ],
    tryBad: "اثممخ بقخة اشصصثم",
    m: {
      name: "Hawwel", tablist: "App tabs", need: "Needs permission", running: "Running",
      homeH: "Home", homeP: "Everything you need in one place", yours: "Your shortcut", yoursP: "Select wrong-layout text and press",
      tryH: "Try it", reset: "Reset example", s: ["Type", "Select", "Press shortcut"], ready: "Ready", done: "Done ✓",
      today: "Today", conv: "conversions", chars: "characters", saved: "min saved", savedV: "~2",
      perm: "Permissions", permOff: "Off", permText: "Hawwel needs Accessibility access to read and replace selected text.", openSet: "Open Settings",
      upd: "Updates", updOk: "Up to date", updText: "You have the latest Hawwel. We'll let you know when a new one is out.", checkNow: "Check now",
      keysH: "Shortcuts", keysP: "Pick the shortcut that suits you", convKey: "Convert shortcut", recHint: "Click “Change”, then press the new shortcut", recWait: "Press the new shortcut now…", change: "Change", cancel: "Cancel",
      dirB: "Direction", dirV: "Automatic · Arabic ⇄ English", noSel: "If nothing is selected", noSelV: "Asks you to select first", defKey: "Default shortcut",
      linuxNote: "On KDE and XFCE: copy the convert command from here and add it as a custom shortcut in your keyboard settings.",
      chartH: "Activity", chartP: "Your numbers, on your computer only", week: "conversions this week", savedT: "minutes saved", savedW: "14", last7: "Last 7 days", convs: "conversions",
      days: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
      gearH: "Settings", gearP: "Make Hawwel yours", login: "Launch at login", menubar: "Show in menu bar", tray: "Show in system tray", switchKb: "Switch keyboard after converting", sound: "Quiet sound after converting", updates: "Check for updates automatically", updatesSub: "The only network connection",
      langL: "Language", themeL: "Appearance", light: "Light", dark: "Dark", auto: "Auto",
      tag: "One shortcut. Text fixed.", tags: ["Free", "Open source", "MIT", "Offline"], feedback: "Send feedback"
    }
  },
  featuresTitle: "Everything you need, nothing you don't",
  featuresSub: "Small, light, and does one thing really well.",
  features: [
    ["apps", "Works in any app", "Browsers, Word, Photoshop, Notes, VS Code… Hawwel works on top of everything.", "wide"],
    ["keyboard", "Your shortcut, your way", "Defaults to ⌃K on Mac and Ctrl+Alt+K on Windows and Linux, and you can change it."],
    ["swap", "Detects the direction", "Arabic to English or the other way around, no choosing needed."],
    ["lang", "Fixes your keyboard too", "After converting, it switches the keyboard to the right language so you can keep typing. (Mac & Windows)"],
    ["chart", "Your activity stats", "Conversions, characters, and time saved. All on your computer."],
    ["tray", "Lives in the menu bar", "A tiny icon in the menu bar or system tray, and it can launch at login."],
    ["contrast", "Arabic & English, light & dark", "The interface in your language, in the mode that's easy on your eyes."],
    ["shield", "Offline and private", "Your text is never saved and never sent anywhere."],
    ["code", "Open source", "All the code is on GitHub under the MIT license. Read it, review it, or contribute.", "full"]
  ],
  appsAll: "+ any other app",
  try: {
    title: "Try it yourself", page: ["Open the converter on its own page", "/en/convert/"],
    sub: "Type in Arabic and it turns into English, or in English and it turns into Arabic. (Simplified demo on the Arabic PC layout)",
    ph: "Type here… e.g. lvpfh", other: "That language isn't supported", mixed: "Use one language only", copy: "Copy", copied: "Copied ✓"
  },
  videoTitle: "How to download and install",
  download: {
    title: "Get it for your computer",
    text: "Completely free on all three platforms. We picked yours for you.",
    yours: "Your system", isNew: "New", shortcut: "Shortcut", install: "How to install", all: "All releases and changelogs"
  },
  install: {
    title: "Installation, step by step",
    text: "The app isn't code-signed yet, so your system may warn you the first time. That's normal, and these steps get you past it.",
    mac: {
      steps: [
        ["Download the file, open it, and drag <b>Hawwel</b> into <b>Applications</b>."],
        ["Open the app. macOS will say it's from an unidentified developer, because this version isn't notarized by Apple yet."],
        ["Go to <b>System Settings → Privacy & Security</b>, scroll down and click <b>Open Anyway</b>."],
        ["Don't see the button? Run this in Terminal and open the app again:", "xattr -cr /Applications/Hawwel.app"],
        ["In the Hawwel window, click <b>Enable</b> and turn Hawwel on under <b>Privacy & Security → Accessibility</b>. Then quit and reopen the app."]
      ],
      notes: [["Keyboards", "ABC or US for English, plus any Arabic layout (Arabic – PC preferred)."], ["Uninstall", "Drag Hawwel from Applications to the Trash."], ["After updating", "You may need to grant Accessibility permission again."]]
    },
    win: {
      steps: [
        ["Download <b>Hawwel-Setup.exe</b> and run it."],
        ["If you see <b>Windows protected your PC</b>, click <b>More info</b>, then <b>Run anyway</b>."],
        ["Click <b>Next</b> until <b>Install</b>. Leave <b>Launch Hawwel</b> checked, and choose whether it should start with Windows."],
        ["Hawwel runs in the <b>system tray</b> (the ^ arrow next to the clock). Click its icon to open the window and change the shortcut."],
        ["Done! Windows doesn't need any extra permissions."]
      ],
      notes: [["Keyboards", "Add English (US) and Arabic (101) in Settings → Time & language → Language & region."], ["Uninstall", "Settings → Apps → Installed apps → Hawwel → Uninstall."], ["Won't work in", "Apps running as Administrator, or Terminal / CMD / PowerShell."]]
    },
    linux: {
      steps: [
        ["Download <b>Hawwel-Linux.tar.gz</b> and extract it."],
        ["Run this command. It installs the tools Hawwel needs and asks for your password for that part only:", "bash Hawwel/packaging/install.sh"],
        ["Open <b>Hawwel</b> from your apps menu."],
        ["On <b>GNOME / Ubuntu</b> the shortcut is set for you. On <b>KDE, XFCE</b> and others: open the <b>Shortcuts</b> tab, copy the command, and add it as a custom shortcut in your keyboard settings."]
      ],
      notes: [["Tools", "xdotool and xclip on X11, or wl-clipboard and ydotool on Wayland."], ["Keyboard", "Uses the standard Arabic (101) layout."], ["Uninstall", "bash Hawwel/packaging/uninstall.sh"]]
    }
  },
  faqTitle: "Frequently asked questions",
  faq: [
    ["What is Hawwel?", "A small app that converts text typed in the wrong keyboard layout between Arabic and English. Select it, press the shortcut, done."],
    ["Is it free?", "Yes. Completely free and open source under the MIT license, on Mac, Windows and Linux. No catch."],
    ["Does it collect my data?", "No. It works offline and your text is never saved. Stats stay on your computer. The only network use is the update check, which you can turn off in Settings."],
    ["Why does macOS ask for Accessibility permission?", "To copy the selected text and paste the converted text in its place, Hawwel sends the same keystrokes you would (⌘C and ⌘V). Your clipboard is restored right after."],
    ["Why does my computer warn me when installing?", "Because the app isn't code-signed by Apple or Microsoft yet. All the code is open on GitHub for you to review. See the install steps above."],
    ["It doesn't work in Terminal or some app?", "On Windows, Hawwel doesn't work inside apps running as Administrator, or in Terminal / CMD / PowerShell, because Ctrl+C there stops the running program instead of copying."],
    ["Can I change the shortcut?", "Yes, from the Shortcuts tab in the Hawwel window. On Linux (other than GNOME) you add it in your keyboard settings."],
    ["Will more languages be added?", "Yes, new languages and big updates are coming soon."]
  ],
  faqMore: "Found a bug or have an idea?", faqIssue: "Open an issue on GitHub",
  cta: { title: "One shortcut.<br><span class='blue'>Text fixed.</span>", text: "Download Hawwel now, for free." },
  footer: { tag: "One shortcut. Text fixed.", oss: "Open source · MIT", by: "developed by", dev: "Ashraf Abdulmonem",
    pagesLabel: "More pages",
    pages: [["Online layout converter", "/en/convert/"], ["Hawwel for Mac", "/en/mac/"], ["Hawwel for Windows", "/en/windows/"], ["Hawwel for Linux", "/en/linux/"], ["How to switch keyboard language", "/en/keyboard-language/"]] }
}
};
