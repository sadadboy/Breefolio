/* BreezePDF Reader landing page — language + theme toggle (no dependencies) */
(function () {
  var root = document.documentElement;
  // Keys match <html data-lang>, the buttons' data-set-lang and the list in index.html's first-paint script.
  var TEXT = {
    en: {
      title: "BreezePDF Reader — a ~6 MB, 0.1 s, ad-free PDF viewer for Windows",
      desc: "BreezePDF Reader is a local PDF viewer for Windows: about 6 MB, first page in around 0.1 seconds, no ads, no login, no uploads. Free portable download or Microsoft Store.",
      dark: "Switch to dark mode", light: "Switch to light mode", nav: "Sections", lang: "Language"
    },
    ko: {
      title: "BreezePDF Reader — 약 6MB · 0.1초대 · 광고 없는 Windows PDF 뷰어",
      desc: "BreezePDF Reader는 약 6MB, 첫 페이지 0.1초대에 열리는 Windows용 로컬 PDF 뷰어입니다. 광고·로그인·파일 업로드 없이 오프라인으로 동작하며, 무료 포터블과 Microsoft Store에서 받을 수 있습니다.",
      dark: "다크 모드로 전환", light: "라이트 모드로 전환", nav: "섹션 이동", lang: "언어"
    },
    ja: {
      title: "BreezePDF Reader — 約6MB・0.1秒台・広告なしのWindows用PDFビューアー",
      desc: "BreezePDF Readerは約6MB、最初のページが0.1秒台で開くWindows用のローカルPDFビューアーです。広告・ログイン・アップロードなしでオフラインでも動作します。無料ポータブル版とMicrosoft Store版があります。",
      dark: "ダークモードに切り替え", light: "ライトモードに切り替え", nav: "セクション", lang: "言語"
    },
    "zh-CN": {
      title: "BreezePDF Reader — 约 6 MB、0.1 秒打开、无广告的 Windows PDF 阅读器",
      desc: "BreezePDF Reader 是一款 Windows 本地 PDF 阅读器：约 6 MB，第一页约 0.1 秒显示，无广告、无登录、无上传，离线可用。提供免费便携版和 Microsoft Store 版。",
      dark: "切换到深色模式", light: "切换到浅色模式", nav: "页面导航", lang: "语言"
    }
  };
  var langBtns = document.querySelectorAll("[data-set-lang]");
  function text() { return TEXT[root.getAttribute("data-lang")] || TEXT.en; }

  function applyLang(lang) {
    if (!TEXT.hasOwnProperty(lang)) lang = "en";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    document.title = text().title;
    document.querySelector('meta[name="description"]').setAttribute("content", text().desc);
    document.querySelector(".site-nav").setAttribute("aria-label", text().nav);
    document.querySelector(".lang").setAttribute("aria-label", text().lang);
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang)); });
    syncThemeButton();
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-set-lang");
      applyLang(lang);
      // Saved only on a click: just visiting must not count as a choice.
      try { localStorage.setItem("breezepdf-lang", lang); } catch (e) {}
    });
  });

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
    btn.setAttribute("aria-label", dark ? text().light : text().dark);
    btn.setAttribute("title", btn.getAttribute("aria-label"));
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("breezepdf-theme"); } catch (e) {}
  if (savedTheme === "dark" || savedTheme === "light") root.setAttribute("data-theme", savedTheme);
  applyLang(root.getAttribute("data-lang")); // set from storage by the first-paint script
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
