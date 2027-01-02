/* Breefolio landing page — language + theme toggle (no dependencies) */
(function () {
  var root = document.documentElement;
  // Keys match <html data-lang>, the buttons' data-set-lang and the list in index.html's first-paint script.
  var TEXT = {
    en: {
      // Keep in sync with <title> and <meta name="description"> in index.html (the values search engines read before JS runs).
      title: "Breefolio — Free Lightweight PDF Reader Download for Windows (7 MB, No Ads)",
      desc: "Free PDF reader download for Windows 10/11: Breefolio is about 7 MB with no ads, no login, offline reading, CBZ comic and webtoon view, and table to Excel.",
      dark: "Switch to dark mode", light: "Switch to light mode", nav: "Sections", lang: "Language"
    },
    ko: {
      title: "Breefolio(브리폴리오) — 약 7MB, 광고 없는 Windows PDF 뷰어",
      desc: "Breefolio(브리폴리오)는 약 7MB, 첫 페이지가 0.1초대에 열리는 Windows용 로컬 PDF 뷰어입니다. 광고·로그인·파일 업로드 없이 오프라인으로 동작하며 Microsoft Store에서 무료로 받을 수 있습니다.",
      dark: "다크 모드로 전환", light: "라이트 모드로 전환", nav: "섹션 이동", lang: "언어"
    },
    ja: {
      title: "Breefolio — 約7MB、広告なしのWindows用PDFビューアー",
      desc: "Breefolioは約7MB、最初のページが0.1秒台で開くWindows用のローカルPDFビューアーです。広告・ログイン・アップロードなしでオフラインでも動作し、Microsoft Storeから無料で入手できます。",
      dark: "ダークモードに切り替え", light: "ライトモードに切り替え", nav: "セクション", lang: "言語"
    },
    "zh-CN": {
      title: "Breefolio — 约 7 MB、无广告的 Windows PDF 阅读器",
      desc: "Breefolio 是一款 Windows 本地 PDF 阅读器：约 7 MB，第一页不到 0.2 秒显示，无广告、无登录、无上传，离线可用，可从 Microsoft Store 免费获取。",
      dark: "切换到深色模式", light: "切换到浅色模式", nav: "页面导航", lang: "语言"
    }
  };
  var langBtns = document.querySelectorAll("[data-set-lang]");
  function text() { return TEXT[root.getAttribute("data-lang")] || TEXT.en; }

  function applyLang(lang) {
    if (!TEXT.hasOwnProperty(lang)) lang = "en";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var page = (window.PAGE_TEXT || {})[lang] || [text().title, text().desc]; // a page other than the landing page brings its own
    document.title = page[0];
    document.querySelector('meta[name="description"]').setAttribute("content", page[1]);
    document.querySelector(".site-nav").setAttribute("aria-label", text().nav);
    document.querySelector(".lang").setAttribute("aria-label", text().lang);
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang)); });
    syncThemeButton();
    renderDownloads();
  }

  // GitHub portable download count, read live from the GitHub API. downloads.json is refreshed twice a day by the
  // update-downloads workflow for when the API fails (60 requests an hour per visitor IP); the HTML keeps the same
  // number for visitors without JS. The last answer is also kept in localStorage, so a returning visitor sees it at
  // once instead of waiting on the API, and never falls back to a number older than the one in the HTML.
  // The portable's version comes from the same answer; without it the links just carry no version.
  var dlTotals = document.querySelectorAll(".dl-total");
  var dlVersions = document.querySelectorAll(".dl-version");
  var dlData = null;
  var DL_CACHE_KEY = "breefolio-downloads";
  var dlHtmlTotal = 0;
  if (dlTotals.length) dlHtmlTotal = parseInt(String(dlTotals[0].textContent).replace(/[^0-9]/g, ""), 10) || 0;

  function readDlCache() {
    try {
      var raw = localStorage.getItem(DL_CACHE_KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (c && typeof c.total === "number" && isFinite(c.total) && c.total >= 0) {
        return {
          total: c.total,
          version: typeof c.version === "string" ? c.version : "",
          updated_at: typeof c.updated_at === "string" ? c.updated_at : ""
        };
      }
    } catch (e) {}
    return null;
  }
  function writeDlCache() {
    if (!dlData) return;
    try {
      localStorage.setItem(DL_CACHE_KEY, JSON.stringify({ total: dlData.total, version: dlData.version || "", updated_at: dlData.updated_at || "" }));
    } catch (e) {}
  }
  function dlIsNewer(a, b) {
    var ta = a && a.updated_at ? Date.parse(a.updated_at) : NaN;
    var tb = b && b.updated_at ? Date.parse(b.updated_at) : NaN;
    return !isNaN(ta) && (isNaN(tb) || ta > tb);
  }
  function renderDownloads() {
    if (!dlData) return;
    [].forEach.call(dlTotals, function (el) { el.textContent = dlData.total.toLocaleString("en-US"); });
    if (dlData.version) [].forEach.call(dlVersions, function (el) { el.textContent = dlData.version; });
    if (dlData.updated_at) {
      var d = new Date(dlData.updated_at), day = "";
      if (!isNaN(d)) {
        try {
          day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
        } catch (e) { day = dlData.updated_at.slice(0, 10); }
      }
      if (day) {
        var tpl = { en: "as of {d}", ko: "{d} 기준", ja: "{d} 時点", "zh-CN": "截至 {d}" };
        [].forEach.call(document.querySelectorAll(".dl-date"), function (el) {
          var l = el.getAttribute("data-lang") || root.getAttribute("data-lang");
          el.textContent = (tpl[l] || tpl.en).replace("{d}", day);
        });
      }
    }
  }
  // Show the cached answer straight away, unless the HTML already carries a higher (newer) number.
  var dlCached = readDlCache();
  if (dlCached && dlCached.total >= dlHtmlTotal) {
    dlData = dlCached;
    renderDownloads();
  }
  if ((dlTotals.length || dlVersions.length) && window.fetch) {
    var getJson = function (url) {
      return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    };
    Promise.all(["Breefolio", "BreezePDF-Reader"].map(function (repo) {
      return getJson("https://api.github.com/repos/sadadboy/" + repo + "/releases?per_page=100");
    }))
      .then(function (repos) {
        var total = 0, version = "";
        var latest = repos[0].filter(function (r) { return !r.draft && !r.prerelease; })[0]; // newest first, as releases/latest
        if (latest) version = latest.tag_name.replace(/^v/, "");
        repos.forEach(function (releases) {
          releases.forEach(function (r) { r.assets.forEach(function (a) { total += a.download_count; }); });
        });
        return { total: total, version: version, updated_at: new Date().toISOString() };
      })
      .catch(function () { return getJson("downloads.json"); })
      .then(function (d) {
        if (!d || typeof d.total !== "number" || !isFinite(d.total)) return;
        if (d.version === undefined) {
          // downloads.json fallback: take it only when it is newer or higher than the count already shown/cached.
          if (dlData && !(d.total > dlData.total || (d.total === dlData.total && dlIsNewer(d, dlData)))) return;
          d.version = dlData && d.total === dlData.total ? (dlData.version || "") : "";
        }
        dlData = d;
        writeDlCache();
        renderDownloads();
      })
      .catch(function () {});
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-set-lang");
      applyLang(lang);
      // Saved only on a click: just visiting must not count as a choice.
      try { localStorage.setItem("breefolio-lang", lang); } catch (e) {}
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
  try { savedTheme = localStorage.getItem("breefolio-theme"); } catch (e) {}
  if (savedTheme === "dark" || savedTheme === "light") root.setAttribute("data-theme", savedTheme);
  applyLang(root.getAttribute("data-lang")); // set from storage by the first-paint script
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("breefolio-theme", next); } catch (e) {}
      syncThemeButton();
    });
  }
  if (mql) {
    var onChange = function () { syncThemeButton(); };
    if (mql.addEventListener) mql.addEventListener("change", onChange);
    else if (mql.addListener) mql.addListener(onChange);
  }

  // Demo tabs: only the picked recording plays, and each file loads on its first pick.
  var tabs = [].slice.call(document.querySelectorAll('.demo-tabs [role="tab"]'));
  var demoToggle = document.getElementById("demo-toggle");
  if (!demoToggle) return; // pro-help.html has no demos
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stopped = calm; // set by the visitor's Pause, so scrolling does not start it again
  var current = 0;
  function videoOf(tab) { return document.getElementById(tab.getAttribute("aria-controls")).querySelector("video"); }
  function play(video) {
    var started = video.play();
    if (started) started.catch(function () {}); // blocked autoplay: the poster and Play button stay
  }
  function pick(index) {
    current = index;
    tabs.forEach(function (tab, i) {
      var on = i === index, video = videoOf(tab);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
      if (!on) { video.pause(); if (video.readyState) video.currentTime = 0; return; }
      if (video.dataset.src) {
        video.poster = video.dataset.poster;
        video.src = video.dataset.src;
        delete video.dataset.src;
      }
      if (video.readyState) video.currentTime = 0;
    });
    stopped = calm;
    if (!stopped) play(videoOf(tabs[index]));
    syncDemoToggle();
  }
  function syncDemoToggle() { demoToggle.classList.toggle("playing", !videoOf(tabs[current]).paused); }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { pick(i); });
    tab.addEventListener("keydown", function (e) {
      var set = tab.closest("[data-demo-set]"); // the arrow keys stay inside the version on show
      var first = tabs.indexOf(set.querySelector('[role="tab"]')), last = first + set.querySelectorAll('[role="tab"]').length - 1;
      var next = i === last ? first : i + 1, prev = i === first ? last : i - 1;
      var to = { ArrowRight: next, ArrowDown: next, ArrowLeft: prev, ArrowUp: prev, Home: first, End: last }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick(to);
      tabs[to].focus();
    });
    ["play", "pause"].forEach(function (name) { videoOf(tab).addEventListener(name, syncDemoToggle); });
  });
  [].forEach.call(document.querySelectorAll("[data-demo-pick]"), function (button, n, buttons) {
    button.addEventListener("click", function () {
      var version = button.dataset.demoPick;
      if (button.getAttribute("aria-pressed") === "true") return;
      [].forEach.call(buttons, function (b) { b.setAttribute("aria-pressed", String(b === button)); });
      [].forEach.call(document.querySelectorAll("[data-demo-set]"), function (el) { el.hidden = el.dataset.demoSet !== version; });
      pick(tabs.indexOf(document.querySelector('[data-demo-set="' + version + '"] [role="tab"]')));
    });
  });
  demoToggle.addEventListener("click", function () {
    var video = videoOf(tabs[current]);
    stopped = !video.paused;
    if (stopped) video.pause(); else play(video);
  });
  // Plays only while it is on screen.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var video = videoOf(tabs[current]);
      if (!entries[entries.length - 1].isIntersecting) video.pause();
      else if (!stopped) play(video);
    }, { threshold: 0.25 }).observe(document.querySelector(".demo-stage"));
  }
})();
