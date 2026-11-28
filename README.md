# Hawwel-Website
## تحديث الصفحات

بعد أي تعديل في `content.js` أو `index.html` شغّل:

```bash
node tools/build.js
```

ده بيبني `/en/` وصفحات `/convert/` و`/mac/` و`/windows/` و`/linux/` و`/keyboard-language/` (عربي وإنجليزي)، ومعاهم `sitemap.xml` و`llms.txt`.

## IndexNow (Bing)

بعد كل push على `main`، GitHub Actions بيستنى Vercel ينشر وبعدين بيبلّغ Bing بالصفحات اللي اتغيرت (`tools/indexnow.js`). ملف المفتاح `3f5e22b7f722149924be2ba4ecf2c0cd.txt` لازم يفضل في جذر الموقع.
