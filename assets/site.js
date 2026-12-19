/* BreezePDF Reader landing page — language + theme toggle (no dependencies) */
(function () {
  var root = document.documentElement;
  var META = {
    ko: {
      title: "BreezePDF Reader — 약 6MB · 0.1초대 · 광고 없는 Windows PDF 뷰어",
      desc: "BreezePDF Reader는 약 6MB, 첫 페이지 0.1초대에 열리는 Windows용 로컬 PDF 뷰어입니다. 광고·로그인·파일 업로드 없이 오프라인으로 동작하며, 무료 포터블과 Microsoft Store에서 받을 수 있습니다."
    },
    en: {
      title: "BreezePDF Reader — a ~6 MB, 0.1 s, ad-free PDF viewer for Windows",
      desc: "BreezePDF Reader is a local PDF viewer for Windows: about 6 MB, first page in around 0.1 seconds, no ads, no login, no uploads. Free portable download or Microsoft Store."
    }
  };

  function applyLang(lang) {
    lang = lang === "en" ? "en" : "ko";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    document.title = META[lang].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", META[lang].desc);
    var ko = document.getElementById("lang-ko");
    var en = document.getElementById("lang-en");
    if (ko) ko.setAttribute("aria-pressed", String(lang === "ko"));
    if (en) en.setAttribute("aria-pressed", String(lang === "en"));
    try { localStorage.setItem("breezepdf-lang", lang); } catch (e) {}
  }

  var savedLang = null;
  try { savedLang = localStorage.getItem("breezepdf-lang"); } catch (e) {}
  applyLang(savedLang || "ko");

  var koBtn = document.getElementById("lang-ko");
  var enBtn = document.getElementById("lang-en");
  if (koBtn) koBtn.addEventListener("click", function () { applyLang("ko"); });
  if (enBtn) enBtn.addEventListener("click", function () { applyLang("en"); });

  // Theme toggle: starts from the system setting, remembers an explicit choice.
  var mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function effectiveTheme() {
    var t = root.getAttribute("data-theme");
    if (t === "dark" || t === "light") return t;
    return mql && mql.matches ? "dark" : "light";
  }
  function syncThemeButton() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var dark = effectiveTheme() === "dark";
    btn.setAttribute("aria-label", dark ? "라이트 모드로 전환 / Switch to light mode" : "다크 모드로 전환 / Switch to dark mode");
    btn.setAttribute("title", btn.getAttribute("aria-label"));
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("breezepdf-theme"); } catch (e) {}
  if (savedTheme === "dark" || savedTheme === "light") root.setAttribute("data-theme", savedTheme);
  syncThemeButton();
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("breezepdf-theme", next); } catch (e) {}
      syncThemeButton();
    });
  }
  if (mql) {
    var onChange = function () { syncThemeButton(); };
    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else if (mql.addListener) mql.addListener(onChange);
  }
})();
