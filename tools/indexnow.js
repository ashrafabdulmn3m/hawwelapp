// بيبلّغ Bing (ومحركات IndexNow التانية) بالصفحات اللي اتغيرت.
// بيشتغل لوحده من GitHub Actions بعد كل push على main (.github/workflows/indexnow.yml).
// يدوياً:  node tools/indexnow.js            ← الصفحات اللي اتغيرت في آخر commit
//          node tools/indexnow.js --all      ← كل الصفحات اللي في sitemap.xml
//          node tools/indexnow.js --dry      ← يطبع بس من غير ما يبعت
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const ROOT = path.join(__dirname, "..");
const HOST = "hawwelapp.vercel.app", SITE = `https://${HOST}`;
const KEY = "3f5e22b7f722149924be2ba4ecf2c0cd"; // نفس اسم ومحتوى الملف <KEY>.txt في جذر الموقع
const args = process.argv.slice(2), ALL = args.includes("--all"), DRY = args.includes("--dry");

const sitemapUrls = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

// الملفات اللي بتأثر على كل الصفحات
const SHARED = /^(\.github\/workflows\/indexnow\.yml|content\.js|script\.js|styles\.css|pages\.css|page\.js|convert\.js|icons\.js|tools\/build\.js)$/;

function changedUrls() {
  const base = process.env.BEFORE && !/^0+$/.test(process.env.BEFORE) ? process.env.BEFORE : "HEAD~1";
  let files = [];
  try { files = execSync(`git diff --name-only ${base} HEAD`, { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean); }
  catch (e) { return sitemapUrls; } // مفيش تاريخ كفاية: ابعت الكل
  if (files.some(f => SHARED.test(f))) return sitemapUrls;
  const urls = files.filter(f => f.endsWith("index.html")).map(f => `${SITE}/${f.replace(/index\.html$/, "")}`);
  return urls.filter(u => sitemapUrls.includes(u));
}

(async () => {
  const urlList = ALL ? sitemapUrls : changedUrls();
  if (!urlList.length) { console.log("مفيش صفحات اتغيرت. مش هبعت حاجة."); return; }
  console.log(`IndexNow: ${urlList.length} صفحة\n` + urlList.join("\n"));
  if (DRY) return;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList })
  });
  console.log("الرد:", res.status, res.statusText);
  // 200 أو 202 = اتقبلت. 403 = ملف المفتاح مش موجود على الموقع. 422 = لينكات مش تبع الدومين.
  if (![200, 202].includes(res.status)) { console.log(await res.text()); process.exit(1); }
})();
