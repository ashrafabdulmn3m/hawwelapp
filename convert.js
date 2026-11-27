// محوّل الكيبورد (Arabic PC / 101 ⇄ US). بيستخدمه الموقع وصفحة التحويل وسكريبت بناء الصفحات.
(function (g) {
  const en = "qwertyuiopasdfghjkl;'zxcvbnm,./`[]";
  const ar = "ضصثقفغعهخحشسيبلاتنمكطئءؤر|ىةوزظذجد"; // "|" مكان زرار b (لا)
  const E2A = {}, A2E = {};
  [...en].forEach((c, i) => { E2A[c] = ar[i]; A2E[ar[i]] = c; });
  E2A.b = "لا"; delete A2E["|"];
  E2A["?"] = "؟"; A2E["؟"] = "?"; A2E["،"] = ","; A2E["؛"] = ";";
  const isAr = t => /[؀-ۿ]/.test(t);
  // بيرجّع { text, status } و status واحدة من: ok / empty / mixed / other
  function hawwel(t) {
    const hasAr = isAr(t), hasLat = /[A-Za-z]/.test(t);
    if (/[^؀-ۿA-Za-z\P{L}]/u.test(t)) return { text: "", status: "other" };
    if (hasAr && hasLat) return { text: "", status: "mixed" };
    if (hasAr) return { text: t.replace(/لا/g, "b").replace(/./gu, c => A2E[c] ?? c), status: "ok", to: "en" };
    if (hasLat) return { text: t.toLowerCase().replace(/./gu, c => E2A[c] ?? c), status: "ok", to: "ar" };
    return { text: "", status: "empty" };
  }
  g.Hawwel = { convert: hawwel, isAr };
})(typeof window !== "undefined" ? window : globalThis);
