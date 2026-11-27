# Hawwel-Website
## تحديث الصفحات

بعد أي تعديل في `content.js` أو `index.html` شغّل:

```bash
node tools/build.js
```

ده بيبني `/en/` وصفحات `/convert/` و`/mac/` و`/windows/` و`/linux/` و`/keyboard-language/` (عربي وإنجليزي)، ومعاهم `sitemap.xml` و`llms.txt`.
