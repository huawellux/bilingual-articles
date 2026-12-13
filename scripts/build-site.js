#!/usr/bin/env node
// 一键构建全站三阶成长阅读页、首页学习中枢、5–6岁阶梯童话馆及 100% 离线中文词库
// 用法: node scripts/build-site.js

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");
const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"));

function safeJson(obj) {
  return JSON.stringify(obj).replace(/<\//g, "<\\/");
}

function countEnglishWords(P) {
  let n = 0;
  for (const row of P || []) {
    if (row[0] === "img") continue;
    const m = String(row[1] || "").match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g);
    if (m) n += m.length;
  }
  return n;
}

function countActiveSections(P) {
  let sections = 0;
  let curWords = 0;
  for (const row of P || []) {
    if (row[0] === "h") {
      if (curWords > 0) sections++;
      curWords = 0;
    }
    if (row[0] !== "img") {
      const m = String(row[1] || "").match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g);
      if (m) curWords += m.length;
    }
  }
  if (curWords > 0) sections++;
  return Math.max(1, sections);
}

const loaded = catalog.map((entry) => {
  const obj = JSON.parse(fs.readFileSync(path.join(dataDir, entry.dataFile), "utf8"));
  obj.wordCount = countEnglishWords(obj.P);
  obj.lv1Words = obj.LEVELS?.lv1?.P ? countEnglishWords(obj.LEVELS.lv1.P) : 0;
  obj.lv2Words = obj.LEVELS?.lv2?.P ? countEnglishWords(obj.LEVELS.lv2.P) : 0;
  obj.sectionCount = countActiveSections(obj.P);
  return obj;
});

// 合并全站离线中文核心词库与不规则变形表
const coreDictPath = path.join(dataDir, "core-dict.json");
const coreIrrPath = path.join(dataDir, "core-irregulars.json");
const sharedDict = fs.existsSync(coreDictPath) ? JSON.parse(fs.readFileSync(coreDictPath, "utf8")) : {};
const sharedIrr = fs.existsSync(coreIrrPath) ? JSON.parse(fs.readFileSync(coreIrrPath, "utf8")) : {};

for (const d of loaded) {
  for (const [k, v] of Object.entries(d.G || {})) {
    if (!v || !v.includes("|")) continue;
    sharedDict[k] = v;
  }
  for (const [k, v] of Object.entries(d.IRR || {})) {
    if (k && v) sharedIrr[k.toLowerCase()] = String(v).toLowerCase();
  }
}

const sharedDictJs =
  "window.BILINGUAL_SHARED_DICT=" + safeJson(sharedDict) + ";\n" +
  "window.BILINGUAL_SHARED_IRR=" + safeJson(sharedIrr) + ";\n";
fs.writeFileSync(path.join(rootDir, "assets/shared-dict.js"), sharedDictJs, "utf8");
new Function(sharedDictJs);

const ASSET_VER = "v=15";
const NATIVE_HEAD_SNIPPET = `<script>if(/BilingoReadApp\\//.test(navigator.userAgent)||window.BilingoNative)document.documentElement.classList.add("in-native-app");</script>`;
const IOS_PWA_HEAD_SNIPPET = `<meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="apple-mobile-web-app-title" content="BilingoRead">
  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">`;

function buildArticleHtml(data, prevItem, nextItem, totalCount) {
  const navMeta = {
    num: data.num,
    file: data.file,
    totalCount,
    tag: data.tag || "深度阅读",
    titleZh: data.titleZh,
    titleEn: data.titleEn,
    metaAuthor: data.metaAuthor || "",
    origUrl: data.origUrl || "",
    linkText: data.linkText || "查看原文",
    audioDir: data.audioDir || "",
    audioVersion: data.audioVersion || "",
    prev: prevItem ? { file: prevItem.file, num: prevItem.num, titleZh: prevItem.titleZh } : null,
    next: nextItem ? { file: nextItem.file, num: nextItem.num, titleZh: nextItem.titleZh } : null
  };

  const cfg = {
    P: data.P,
    G: data.G || {},
    IRR: data.IRR || {},
    PHRASES: data.PHRASES || [],
    GRAMMAR: data.GRAMMAR || {},
    QUIZ: data.QUIZ || [],
    LEVELS: data.LEVELS || null,
    COVER: data.cover || null,
    META: navMeta,
    TOKEN_MIN_LEN: data.tokenMinLen || 2
  };

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light dark">
  ${IOS_PWA_HEAD_SNIPPET}
  ${NATIVE_HEAD_SNIPPET}
  <title>${data.num} · ${data.titleZh}（中英阶梯精读）</title>
  <link rel="stylesheet" href="assets/reader.css?${ASSET_VER}">
</head>
<body>
  <div id="progress-bar"></div>
  <div id="app"></div>
  <script src="assets/shared-dict.js?${ASSET_VER}"></script>
  <script src="assets/reader.js?${ASSET_VER}"></script>
  <script>
    window.initBilingualReader(${safeJson(cfg)});
  </script>
</body>
</html>
`;
}

function computeDifficulty(wordCount) {
  if (wordCount <= 3100) {
    return { level: 1, label: "🌱 短篇推荐", color: "#15803d", bg: "rgba(22,163,74,0.12)" };
  }
  if (wordCount <= 4500) {
    return { level: 2, label: "🌿 中篇精读", color: "#0369a1", bg: "rgba(2,132,199,0.12)" };
  }
  return { level: 3, label: "🌳 深度长篇", color: "#b45309", bg: "rgba(217,119,6,0.14)" };
}

function buildIndexHtml(allData, kidsCount) {
  const totalWordsAll = allData.reduce((acc, d) => acc + d.wordCount, 0);
  const cards = allData.map((d) => {
    const headings = d.P.filter(([k]) => k === "h").map(([, , zh]) => zh);
    const diff = computeDifficulty(d.wordCount);
    return {
      num: d.num,
      file: d.file,
      titleZh: d.titleZh,
      titleEn: d.titleEn,
      author: d.author || "",
      tag: d.tag || "深度阅读",
      cover: d.cover ? d.cover.src : null,
      chapters: headings.length,
      sectionCount: d.sectionCount,
      grammarCount: Object.keys(d.GRAMMAR || {}).length,
      phraseCount: (d.PHRASES || []).length,
      wordCount: d.wordCount,
      lv1Words: d.lv1Words || 0,
      lv2Words: d.lv2Words || 0,
      estMins: Math.max(5, Math.round(d.wordCount / 160)),
      diffLabel: diff.label,
      diffColor: diff.color,
      diffBg: diff.bg,
      previewChapters: headings.slice(0, 3)
    };
  });

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light dark">
  ${IOS_PWA_HEAD_SNIPPET}
  ${NATIVE_HEAD_SNIPPET}
  <title>中英对照阶梯精读学习站 · 从初一桥梁到母语深度长文（共 ${allData.length} 篇）</title>
  <link rel="stylesheet" href="assets/reader.css?${ASSET_VER}">
  <style>
    .wrap { max-width: 1260px; margin: 0 auto; padding: 26px 18px 80px; }
    .hero {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 16px;
      padding-bottom: 18px;
      margin-bottom: 16px;
    }
    .hero h1 { margin: 0 0 6px; font-size: 28px; line-height: 1.3; }
    .hero p { margin: 0; font-size: 14.5px; }

    /* Global Growth Stage Selector */
    .stage-selector {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 16px;
      padding: 8px;
      border-radius: 14px;
    }
    @media (max-width: 599px) { .stage-selector { grid-template-columns: 1fr; gap: 6px; } }
    @media (min-width: 600px) and (max-width: 820px) {
      .stage-selector { gap: 7px; padding: 6px; }
      .stage-card-btn { padding: 8px 10px; }
      .stage-card-btn b { font-size: 13px; }
      .stage-card-btn span { font-size: 11px; }
    }
    .stage-card-btn {
      padding: 10px 14px;
      border-radius: 10px;
      cursor: pointer;
      font-family: inherit;
      text-align: left;
      transition: transform 100ms ease, background-color 140ms ease;
    }
    .stage-card-btn b { display: block; font-size: 14.5px; margin-bottom: 2px; }
    .stage-card-btn span { font-size: 12px; opacity: 0.85; }

    .coach-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 13px 18px;
      border-radius: 14px;
      margin-bottom: 18px;
      font-size: 14px;
    }

    .dash {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
      margin-bottom: 18px;
    }
    .stat-card {
      border-radius: 14px;
      padding: 15px 18px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .stat-label { font-size: 12.5px; }
    .stat-val { font-size: 24px; font-weight: 800; line-height: 1.25; }
    .stat-sub { font-size: 12.5px; }
    .mini-bar { height: 6px; border-radius: 999px; overflow: hidden; margin-top: 6px; }
    .mini-bar-fill { height: 100%; border-radius: 999px; transition: width 240ms ease; }

    .filter-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 18px;
    }
    .search-input {
      padding: 6px 12px;
      border-radius: 9px;
      font-size: 13.5px;
      font-family: inherit;
      min-width: 210px;
      outline: none;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 16px;
    }
    .card {
      border-radius: 14px;
      overflow: hidden;
      text-decoration: none;
      display: flex;
      flex-direction: column;
      position: relative;
      transition: transform 150ms ease, box-shadow 150ms ease;
    }
    .card:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(0, 0, 0, 0.10); }
    .done-pill {
      position: absolute; top: 10px; right: 10px;
      background: #16a34a; color: #fff; font-size: 12px; font-weight: 700;
      padding: 3px 10px; border-radius: 999px; box-shadow: 0 2px 8px rgba(0,0,0,0.22); z-index: 2;
    }
    .prog-pill {
      position: absolute; top: 10px; right: 10px;
      background: #0284c7; color: #fff; font-size: 12px; font-weight: 700;
      padding: 3px 10px; border-radius: 999px; box-shadow: 0 2px 8px rgba(0,0,0,0.22); z-index: 2;
    }
    .cover { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
    .cover-fallback {
      width: 100%; aspect-ratio: 16 / 9;
      display: flex; flex-direction: column; justify-content: flex-end;
      padding: 18px;
      background: #1C2533;
      color: #F4EFE6;
    }
    .card-body { padding: 16px 18px 18px; display: flex; flex-direction: column; flex: 1 1 auto; }
    .meta-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12px; margin-bottom: 8px; flex-wrap: wrap; }
    .badge { padding: 2px 8px; border-radius: 999px; font-weight: 600; }
    .title-zh { font-size: 18px; font-weight: 700; line-height: 1.4; margin: 0 0 4px; }
    .title-en { font-size: 13.5px; line-height: 1.4; margin: 0 0 8px; }
    .author { font-size: 12.5px; margin-bottom: 8px; }
    .aid-row { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 10px; font-size: 11.5px; }
    .aid-tag { padding: 2px 7px; border-radius: 6px; }
    .chapters { margin: auto 0 0; padding-top: 10px; font-size: 12.5px; line-height: 1.6; }
    .chapters div { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* Book-index style title-only fast picker list (borderless hairline rows, zero card clutter) */
    .title-list {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0;
    }
    @media (min-width: 680px) {
      .title-list { grid-template-columns: repeat(2, 1fr); column-gap: 24px; }
    }
    @media (min-width: 1360px) {
      .title-list { grid-template-columns: repeat(3, 1fr); column-gap: 24px; }
    }
    .title-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 6px;
      border-radius: 6px;
      text-decoration: none;
      transition: background-color 120ms ease;
    }
    .title-row:active { opacity: 0.72; }
    .title-row-num {
      font-size: 13px;
      font-weight: 700;
      min-width: 24px;
      flex: none;
      font-variant-numeric: tabular-nums;
      opacity: 0.48;
    }
    .title-row-main {
      flex: 1 1 auto;
      min-width: 0;
      font-size: 15px;
      font-weight: 600;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .title-row-meta {
      flex: none;
      font-size: 11.5px;
      font-weight: 600;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    /* Compact single-line resume/review strip for Native App zero-scroll continuity */
    .app-resume-strip { display: none; }
    html.in-native-app .app-resume-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 10px;
      margin-bottom: 10px;
      font-size: 13px;
      text-decoration: none;
    }
    .app-resume-title {
      flex: 1 1 auto;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-weight: 600;
    }

    /* Native Android App ultra-clean layout: remove controls already in bottom dock & quick menu */
    .app-mini-pills { display: none; }
    html.in-native-app .wrap { padding: 12px 14px 36px; }
    html.in-native-app .hero {
      padding-bottom: 10px;
      margin-bottom: 10px;
      align-items: center;
      gap: 8px;
    }
    html.in-native-app .hero h1 { font-size: 20px; margin: 0; }
    html.in-native-app .hero-actions,
    html.in-native-app .stage-selector,
    html.in-native-app .coach-bar,
    html.in-native-app .dash { display: none !important; }
    html.in-native-app .app-mini-pills {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    html.in-native-app .filter-bar {
      margin-bottom: 10px;
      gap: 8px;
    }
    html.in-native-app .search-input {
      flex: 1 1 180px;
      min-width: 0;
      padding: 7px 11px;
    }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="assets/shared-dict.js?${ASSET_VER}"></script>
  <script src="assets/reader.js?${ASSET_VER}"></script>
  <script>
    const CARDS = ${safeJson(cards)};
    const KIDS_TOTAL = ${kidsCount};
    const S = window.BilingualShared;

    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const isNativeApp = document.documentElement.classList.contains("in-native-app") || !!window.BilingoNative;
    const initPrefs = S.readJson(S.PREF_KEY, {});
    let mode = ["light", "dark", "auto"].includes(initPrefs.mode) ? initPrefs.mode : "auto";
    let activeTier = ["lv1", "lv2", "lv3"].includes(initPrefs.tier) ? initPrefs.tier : "lv1";
    let listView = ["titles", "cards"].includes(initPrefs.listView) ? initPrefs.listView : (isNativeApp ? "titles" : "cards");
    if (mql && mql.addEventListener) mql.addEventListener("change", () => { if (mode === "auto") render(); });

    const uiState = { statusFilter: "all", sortBy: isNativeApp ? "latest" : "num", query: "" };

    function savePrefPatch(patch) {
      const p = S.readJson(S.PREF_KEY, {});
      Object.assign(p, patch);
      S.writeJson(S.PREF_KEY, p);
    }

    function getTheme() {
      const dark = mode === "dark" || (mode === "auto" && !!(mql && mql.matches));
      return {
        dark,
        C: dark
          ? { bg: "#0F1012", text: "#E8E4DA", sub: "#ABA69C", muted: "#7E7A71", card: "#16181D", line: "#24272F", btnBg: "#181B21", btnBd: "#2D313B", accent: "#7BB0F0", accentText: "#0B192C", badgeBg: "rgba(123,176,240,0.14)", sheet: "#1B1E24", hlText: "#F2CF8D", pos: "#E5B869" }
          : { bg: "#FAF7F2", text: "#1C1B18", sub: "#615C52", muted: "#7D776C", card: "#FFFFFF", line: "#E6DFD3", btnBg: "#FFFFFF", btnBd: "#DCD4C6", accent: "#1E4E79", accentText: "#FFFFFF", badgeBg: "rgba(30,78,121,0.09)", sheet: "#FFFFFF", hlText: "#6B3A00", pos: "#9A5B13" }
      };
    }

    const vocabModal = S.createVocabModalController(getTheme, () => render());
    const profileModal = S.createProfileModalController(getTheme, () => render());
    let reportCopied = false;
    let reportTimer = 0;
    const homeScrollDirReporter = S.createScrollDirectionReporter ? S.createScrollDirectionReporter() : { update() {}, suppress() {}, resetUp() {} };
    let homeScrollRaf = 0;
    window.addEventListener("scroll", () => {
      if (homeScrollRaf) return;
      homeScrollRaf = requestAnimationFrame(() => {
        homeScrollRaf = 0;
        homeScrollDirReporter.update(window.scrollY || document.documentElement.scrollTop || 0);
      });
    }, { passive: true });

    function updateCopyReportBtnUI() {
      const btn = document.getElementById("copy-report-btn");
      if (!btn) return;
      const { C } = getTheme();
      btn.textContent = reportCopied ? "✓ 已复制战报" : "📋 复制打卡战报";
      if (reportCopied) {
        Object.assign(btn.style, { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "7px 12px" });
      } else {
        Object.assign(btn.style, { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text, fontWeight: "400", padding: "7px 12px" });
      }
    }

    function triggerCopyReportGlobal() {
      const report = S.buildStudyReport(CARDS);
      S.copyText(report).then((ok) => {
        if (ok) {
          reportCopied = true;
          clearTimeout(reportTimer);
          updateCopyReportBtnUI();
          reportTimer = setTimeout(() => { reportCopied = false; updateCopyReportBtnUI(); }, 2200);
        } else alert(report);
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (profileModal.isOpen()) profileModal.close();
        else if (vocabModal.isOpen()) vocabModal.close();
      }
    });

    function el(tag, attrs, ...children) {
      const n = document.createElement(tag);
      if (attrs) {
        for (const [k, v] of Object.entries(attrs)) {
          if (k === "style" && typeof v === "object") Object.assign(n.style, v);
          else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2).toLowerCase(), v);
          else if (v !== false && v != null) n.setAttribute(k === "className" ? "class" : k, String(v));
        }
      }
      for (const c of children.flat()) {
        if (c == null || c === false) continue;
        n.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
      }
      return n;
    }

    function getTierWords(c) {
      if (activeTier === "lv1" && c.lv1Words) return c.lv1Words;
      if (activeTier === "lv2" && c.lv2Words) return c.lv2Words;
      return c.wordCount;
    }

    function getCardStateForTier(c, tier, readMap, chapMap, resumeMap) {
      const pKey = tier === "lv3" ? c.file : c.file + "#" + tier;
      if (readMap[pKey]) return { status: "done", pct: 100 };
      const chObj = chapMap[pKey] || {};
      const doneSec = Object.keys(chObj).length;
      const res = resumeMap[pKey];
      const resPct = res && res.pct >= 5 ? res.pct : 0;
      if (doneSec > 0 || resPct > 0) {
        return { status: "progress", pct: Math.min(99, Math.max(resPct, doneSec * 25)) };
      }
      return { status: "unread", pct: 0 };
    }

    function render() {
      const { dark, C } = getTheme();
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
      document.body.style.background = C.bg;
      document.body.style.color = C.text;
      try {
        if (window.BilingoNative && typeof window.BilingoNative.onThemeChange === "function") {
          window.BilingoNative.onThemeChange(mode, C.bg, !!dark);
        }
      } catch {}

      const prof = S.getActiveProfile();
      const readMap = S.loadReadMap();
      const chapMap = S.loadChapterMap();
      const quizMap = S.loadQuizMap();
      const resumeMap = S.loadResumeMap();
      const encMap = S.loadEncounters();
      const deepWordsCount = Object.values(encMap).filter((x) => (Number(x?.c) || 0) >= 7).length;
      const progSummary = S.computeReadProgressSummary(CARDS);

      const timeStats = S.loadTimeStats();
      const todayKey = S.getDateKey();
      const todaySec = Number(timeStats.byDate[todayKey]) || 0;
      const totalSec = Number(timeStats.totalSeconds) || 0;
      const streakDays = S.getStreakDays(timeStats);

      const vocabBook = S.loadVocabBook();
      const dueVocab = S.getDueVocab();
      const masteredCount = vocabBook.filter((x) => x.mastered).length;
      const kidsStickerCount = Object.keys(S.loadKidsStickers()).length;

      const root = document.getElementById("root");
      root.innerHTML = "";

      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const makeSeg = (active, label, onClick) => el("button", {
        type: "button", className: "btn",
        style: { background: active ? C.accent : C.btnBg, color: active ? C.accentText : C.text, fontWeight: active ? "700" : "400" },
        onClick
      }, label);

      const tierShortMap = { lv1: "🌱 初一", lv2: "🌿 初三", lv3: "🌳 原版" };

      const hero = el(
        "header",
        { className: "hero", style: { borderBottom: "1px solid " + C.line } },
        el("div", null,
          el("h1", null, isNativeApp ? "BilingoRead 精读" : "中英对照 · 螺旋阶梯精读学习站")
        ),
        el("div", { className: "app-mini-pills" },
          el("button", {
            type: "button", className: "btn",
            style: { background: C.badgeBg, color: C.accent, border: "1px solid " + C.accent, fontWeight: "700", padding: "4px 10px", fontSize: "12.5px", borderRadius: "999px" },
            onClick: () => {
              const ord = ["lv1", "lv2", "lv3"];
              activeTier = ord[(ord.indexOf(activeTier) + 1) % ord.length];
              savePrefPatch({ tier: activeTier });
              render();
            }
          }, tierShortMap[activeTier] + " ▾"),
          el("button", {
            type: "button", className: "btn",
            style: { ...btnStyle, padding: "4px 10px", fontSize: "12px", borderRadius: "999px" },
            onClick: () => profileModal.open()
          }, "⏱" + S.formatDuration(todaySec, true) + " · " + progSummary.finishedCount + "/" + CARDS.length + "篇")
        ),
        el("div", { className: "hero-actions", style: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" } },
          el("a", {
            className: "btn", href: "kids.html",
            style: { background: "#fef3c7", color: "#92400e", border: "1px solid #f59e0b", fontWeight: "700", padding: "7px 13px" }
          }, "🧸 少儿阶梯童话馆 (" + kidsStickerCount + "/" + KIDS_TOTAL + "⭐)"),
          el("button", {
            type: "button", className: "btn",
            style: { ...btnStyle, fontWeight: "600", padding: "7px 12px" },
            onClick: () => profileModal.open()
          }, "👤 " + prof.name + " · 同步"),
          el("button", {
            type: "button", id: "copy-report-btn", className: "btn",
            style: reportCopied ? { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "7px 12px" } : { ...btnStyle, padding: "7px 12px" },
            onClick: triggerCopyReportGlobal
          }, reportCopied ? "✓ 已复制战报" : "📋 复制打卡战报"),
          el("button", {
            type: "button", className: "btn",
            style: { background: dueVocab.length ? "#ea580c" : C.accent, color: dueVocab.length ? "#fff" : C.accentText, border: "none", fontWeight: "700", padding: "7px 14px" },
            onClick: () => vocabModal.open(vocabBook.length ? "quiz" : "list")
          }, dueVocab.length ? "🔔 待复习 (" + dueVocab.length + ")" : "⭐ 生词本 (" + vocabBook.length + ")"),
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(mode === "light", "浅色", () => { mode = "light"; savePrefPatch({ mode: "light" }); render(); }),
            makeSeg(mode === "dark", "深色", () => { mode = "dark"; savePrefPatch({ mode: "dark" }); render(); }),
            makeSeg(mode === "auto", "自动", () => { mode = "auto"; savePrefPatch({ mode: "auto" }); render(); })
          )
        )
      );

      // 全站成长阶梯选择器（自动同步每篇文章默认打开的等级！）
      const makeStageBtn = (t, title, desc) => {
        const isAct = activeTier === t;
        return el("button", {
          type: "button",
          className: "stage-card-btn",
          style: isAct
            ? { background: C.accent, color: C.accentText, border: "1.5px solid " + C.accent }
            : { background: C.btnBg, color: C.text, border: "1px solid " + C.btnBd },
          onClick: () => {
            activeTier = t;
            savePrefPatch({ tier: t });
            render();
          }
        }, el("b", null, (isAct ? "● " : "") + title), el("span", null, desc));
      };

      const stageSelector = el("div", { className: "stage-selector", style: { background: C.card, border: "1px solid " + C.line } },
        makeStageBtn("lv1", "🌱 第 1 阶：初一/初二桥梁模式（当前推荐起点）", "每篇 ~450 词 · 初中核心词汇与清晰短句 · 轻松建立纯英阅读自信"),
        makeStageBtn("lv2", "🌿 第 2 阶：初三/高中进阶模式（爬坡训练）", "每篇 ~800 词 · 中考向高考复合从句过渡 · 稳步拔高长句理解力"),
        makeStageBtn("lv3", "🌳 第 3 阶：母语原版深度长文（终极挑战）", "每篇 1,600~5,600 词 · 100% 未删减作者原文 · 攻克六级/雅思级语感")
      );

      let coachLeft = null, coachAction = null;
      const easiestUnread = CARDS.filter((c) => getCardStateForTier(c, activeTier, readMap, chapMap, resumeMap).status !== "done")
        .slice()
        .sort((a, b) => getTierWords(a) - getTierWords(b))[0];

      if (dueVocab.length > 0) {
        coachLeft = el("span", null, "🔔 ", el("b", null, prof.name), "，今日有 ", el("b", { style: { color: "#ea580c" } }, dueVocab.length + " 个生词"), " 到艾宾浩斯复习点，花 2 分钟巩固记忆最牢！");
        coachAction = el("button", {
          type: "button", className: "btn",
          style: { background: "#ea580c", color: "#fff", border: "none", fontWeight: "700", padding: "6px 14px" },
          onClick: () => vocabModal.open("quiz")
        }, "立即复习生词 →");
      } else if (easiestUnread) {
        const tw = getTierWords(easiestUnread);
        const tLabel = activeTier === "lv1" ? "初一桥梁版" : activeTier === "lv2" ? "初三进阶版" : "原版长文";
        coachLeft = el("span", null, "🎯 今日推荐精读：第 " + easiestUnread.num + " 篇《", el("b", null, easiestUnread.titleZh), "》· ", el("b", { style: { color: C.accent } }, tLabel + "（约 " + tw + " 词）"), "，打开后试试「💡微注(防偷看)」模式！");
        coachAction = el("a", {
          className: "btn", href: easiestUnread.file + "?tier=" + activeTier,
          style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "6px 14px" }
        }, "开始精读 →");
      }

      const coachBar = coachLeft && el("div", { className: "coach-bar", style: { background: C.card, border: "1px solid " + C.line } }, coachLeft, coachAction);

      // Compact zero-scroll resume / review bar specifically for Native App
      let appResumeStrip = null;
      if (isNativeApp) {
        let latestResumeCard = null;
        let latestResumeTime = 0;
        let latestResumePct = 0;
        for (const c of CARDS) {
          const pKey = activeTier === "lv3" ? c.file : c.file + "#" + activeTier;
          const r = resumeMap[pKey];
          if (r && r.updatedAt > latestResumeTime && r.pct >= 5 && !readMap[pKey]) {
            latestResumeTime = r.updatedAt;
            latestResumeCard = c;
            latestResumePct = r.pct;
          }
        }
        if (dueVocab.length > 0) {
          appResumeStrip = el("div", {
            className: "app-resume-strip",
            style: { background: C.badgeBg, border: "1px solid " + C.line, color: C.text, cursor: "pointer" },
            onClick: () => vocabModal.open("quiz")
          },
            el("span", { className: "app-resume-title" }, "待复习生词 " + dueVocab.length + " 个 · 2 分钟巩固记忆"),
            el("span", { style: { color: C.accent, fontWeight: "700", flex: "none" } }, "去复习 →")
          );
        } else if (latestResumeCard) {
          appResumeStrip = el("a", {
            className: "app-resume-strip",
            href: latestResumeCard.file + "?tier=" + activeTier,
            style: { background: C.badgeBg, border: "1px solid " + C.line, color: C.text }
          },
            el("span", { className: "app-resume-title" }, "继续上次 · " + latestResumeCard.num + " " + latestResumeCard.titleZh),
            el("span", { style: { color: C.accent, fontWeight: "700", flex: "none" } }, latestResumePct + "% →")
          );
        }
      }

      const dash = el("section", { className: "dash" },
        el("div", { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "⏱️ 今日阅读时长"),
          el("div", { className: "stat-val", style: { color: C.accent } }, S.formatDuration(todaySec, true)),
          el("div", { className: "stat-sub", style: { color: C.sub } }, "累计 " + S.formatDuration(totalSec, true) + " · 🔥 连续 " + streakDays + " 天")
        ),
        el("div", { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "📚 已通关篇数"),
          el("div", { className: "stat-val", style: { color: C.text } }, progSummary.finishedCount + " / " + CARDS.length + " 篇"),
          el("div", { className: "stat-sub", style: { color: C.sub } }, "同一篇可按 Lv.1→Lv.2→Lv.3 螺旋刷三遍")
        ),
        el("div", { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "🔤 累计真实英文输入量"),
          el("div", { className: "stat-val", style: { color: C.text } }, progSummary.totalReadWords.toLocaleString() + " 词"),
          el("div", { className: "stat-sub", style: { color: "#16a34a" } }, deepWordsCount ? "🏆 已自然偶遇≥7次内化 " + deepWordsCount + " 词" : "跨篇偶遇满 7 次自动点亮永久内化")
        ),
        el("div", { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line, cursor: "pointer" }, onClick: () => vocabModal.open(dueVocab.length ? "quiz" : "list") },
          el("div", { className: "stat-label", style: { color: C.muted } }, "⭐ 艾宾浩斯生词本"),
          el("div", { className: "stat-val", style: { color: dueVocab.length ? "#ea580c" : C.text } },
            dueVocab.length ? "待复习 " + dueVocab.length + " 词" : masteredCount + " / " + vocabBook.length + " 已掌握"
          ),
          el("div", { className: "stat-sub", style: { color: C.accent } }, "翻卡 / 听音辨义 / 原句填空 →")
        )
      );

      const searchBox = el("input", {
        id: "home-search-input",
        type: "search", className: "search-input", placeholder: "🔍 搜索中英文标题 / 主题…", value: uiState.query,
        style: { background: C.card, color: C.text, border: "1px solid " + C.btnBd },
        onInput: (e) => { uiState.query = e.target.value; renderGridOnly(); }
      });

      const filterBar = el("div", { className: "filter-bar" },
        el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center", width: isNativeApp ? "100%" : "auto" } },
          searchBox,
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(listView === "titles", "📋 仅标题", () => { listView = "titles"; savePrefPatch({ listView: "titles" }); render(); }),
            makeSeg(listView === "cards", "🖼 卡片", () => { listView = "cards"; savePrefPatch({ listView: "cards" }); render(); })
          )
        ),
        el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" } },
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(uiState.statusFilter === "all", "全部(" + CARDS.length + ")", () => { uiState.statusFilter = "all"; render(); }),
            makeSeg(uiState.statusFilter === "unread", "未读", () => { uiState.statusFilter = "unread"; render(); }),
            makeSeg(uiState.statusFilter === "progress", "进行中", () => { uiState.statusFilter = "progress"; render(); }),
            makeSeg(uiState.statusFilter === "done", "已通关", () => { uiState.statusFilter = "done"; render(); })
          ),
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(uiState.sortBy === "latest", "🆕 最新", () => { uiState.sortBy = "latest"; render(); }),
            makeSeg(uiState.sortBy === "num", "正序", () => { uiState.sortBy = "num"; render(); }),
            makeSeg(uiState.sortBy === "easy", "短篇", () => { uiState.sortBy = "easy"; render(); })
          )
        )
      );

      const gridHost = el("div", { id: "cards-grid-host" });

      function renderGridOnly() {
        gridHost.innerHTML = "";
        const q = uiState.query.trim().toLowerCase();
        let list = CARDS.filter((c) => {
          const st = getCardStateForTier(c, activeTier, readMap, chapMap, resumeMap).status;
          if (uiState.statusFilter !== "all" && st !== uiState.statusFilter) return false;
          if (q) {
            const hay = (c.num + " " + c.titleZh + " " + c.titleEn + " " + c.tag + " " + c.author).toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        if (uiState.sortBy === "latest") list = list.slice().reverse();
        else if (uiState.sortBy === "easy") list = list.slice().sort((a, b) => getTierWords(a) - getTierWords(b));

        if (!list.length) {
          gridHost.appendChild(el("div", { style: { textAlign: "center", padding: "40px 16px", color: C.muted, background: C.card, borderRadius: "14px", border: "1px solid " + C.line } }, "当前筛选下暂无文章。"));
          return;
        }

        if (listView === "titles") {
          gridHost.appendChild(
            el("div", { className: "title-list" },
              list.map((c) => {
                const st = getCardStateForTier(c, activeTier, readMap, chapMap, resumeMap);
                const tw = getTierWords(c);
                const statusBadge = st.status === "done"
                  ? el("span", { className: "title-row-meta", style: { color: "#15803d" } }, "已读")
                  : st.status === "progress"
                    ? el("span", { className: "title-row-meta", style: { color: C.accent } }, st.pct + "%")
                    : el("span", { className: "title-row-meta", style: { color: C.muted, fontWeight: "500" } }, tw.toLocaleString() + "词");
                return el("a", {
                  className: "title-row",
                  href: c.file + "?tier=" + activeTier,
                  style: { borderBottom: "1px solid " + C.line, color: C.text }
                },
                  el("span", { className: "title-row-num" }, c.num),
                  el("span", { className: "title-row-main" }, c.titleZh),
                  statusBadge
                );
              })
            )
          );
          return;
        }

        gridHost.appendChild(
          el("div", { className: "grid" },
            list.map((c) => {
              const st = getCardStateForTier(c, activeTier, readMap, chapMap, resumeMap);
              const done = st.status === "done";
              const inProg = st.status === "progress";
              const tWords = getTierWords(c);
              const tMins = Math.max(3, Math.round(tWords / 140));
              const doneLv1 = !!readMap[c.file + "#lv1"];
              const doneLv2 = !!readMap[c.file + "#lv2"];
              const doneLv3 = !!readMap[c.file];

              return el("a", {
                className: "card",
                href: c.file + "?tier=" + activeTier,
                style: { background: C.card, border: "1px solid " + (done ? "#16a34a" : inProg ? "#0284c7" : C.line), color: C.text }
              },
                done && el("span", { className: "done-pill" }, "✓ 当前阶梯已读"),
                inProg && el("span", { className: "prog-pill" }, "阅读中 " + st.pct + "%"),
                c.cover
                  ? el("img", { className: "cover", src: c.cover, alt: c.titleZh, loading: "lazy" })
                  : el("div", { className: "cover-fallback" },
                      el("div", { style: { fontSize: "12px", opacity: 0.78, letterSpacing: "0.08em" } }, "FEATURED ESSAY · " + c.num),
                      el("div", { style: { fontSize: "20px", fontWeight: "700", marginTop: "6px", lineHeight: "1.35" } }, c.titleZh),
                      el("div", { style: { fontSize: "13px", opacity: 0.85, marginTop: "4px" } }, c.titleEn)
                    ),
                el("div", { className: "card-body" },
                  el("div", { className: "meta-row" },
                    el("span", { className: "badge", style: { background: C.badgeBg, color: C.accent } }, "第 " + c.num + " 篇 · " + c.tag),
                    el("span", { style: { color: C.muted, fontWeight: "600" } }, tWords.toLocaleString() + " 词 · ~" + tMins + " 分钟")
                  ),
                  el("h2", { className: "title-zh" }, c.titleZh),
                  el("div", { className: "title-en", style: { color: C.sub } }, c.titleEn),
                  el("div", { className: "aid-row" },
                    el("span", { className: "aid-tag", style: doneLv1 ? { background: "rgba(22,163,74,0.14)", color: "#16a34a", fontWeight: "700" } : { background: C.bg, border: "1px solid " + C.line, color: C.muted } }, (doneLv1 ? "✓ " : "") + "🌱Lv.1 初一(" + c.lv1Words + "词)"),
                    el("span", { className: "aid-tag", style: doneLv2 ? { background: "rgba(22,163,74,0.14)", color: "#16a34a", fontWeight: "700" } : { background: C.bg, border: "1px solid " + C.line, color: C.muted } }, (doneLv2 ? "✓ " : "") + "🌿Lv.2 初三(" + c.lv2Words + "词)"),
                    el("span", { className: "aid-tag", style: doneLv3 ? { background: "rgba(22,163,74,0.14)", color: "#16a34a", fontWeight: "700" } : { background: C.bg, border: "1px solid " + C.line, color: C.muted } }, (doneLv3 ? "✓ " : "") + "🌳Lv.3 原版(" + c.wordCount + "词)")
                  ),
                  c.previewChapters.length > 0 && el("div", { className: "chapters", style: { borderTop: "1px solid " + C.line, color: C.sub } },
                    c.previewChapters.map((ch) => el("div", null, "▸ " + ch))
                  )
                )
              );
            })
          )
        );
      }

      renderGridOnly();
      root.appendChild(el("div", { className: "wrap" }, hero, appResumeStrip, stageSelector, coachBar, dash, filterBar, gridHost));
      try {
        if (window.BilingoNative && typeof window.BilingoNative.onPageContext === "function") {
          window.BilingoNative.onPageContext(JSON.stringify({
            page: "home",
            tier: activeTier,
            listView: listView,
            mode: mode,
            vocabCount: vocabBook.length,
            dueCount: dueVocab.length,
            totalCount: CARDS.length
          }));
        }
      } catch {}
    }

    window.__BILINGO_ACTION = function (action, arg) {
      if (action === "scroll_articles") {
        const g = document.getElementById("cards-grid-host");
        if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (action === "toggle_list_view") {
        listView = listView === "titles" ? "cards" : "titles";
        savePrefPatch({ listView });
        render();
        return;
      }
      if (action === "set_list_view" && ["titles", "cards"].includes(arg)) {
        listView = arg;
        savePrefPatch({ listView });
        render();
        return;
      }
      if (action === "copy_report") {
        triggerCopyReportGlobal();
        return;
      }
      if (action === "page_down" || action === "page_up") {
        homeScrollDirReporter.suppress(200);
        if (S.performInstantPageTurn) S.performInstantPageTurn(action === "page_down" ? 1 : -1);
        return;
      }
      if (action === "focus_search") {
        const inp = document.getElementById("home-search-input");
        if (inp) { inp.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => inp.focus(), 220); }
        return;
      }
      if (action === "go_kids") { window.location.href = "kids.html"; return; }
      if (action === "open_vocab") { vocabModal.open(S.getDueVocab().length ? "quiz" : "list"); return; }
      if (action === "open_profile") { profileModal.open(); return; }
      if (action === "set_tier" && ["lv1", "lv2", "lv3"].includes(arg)) {
        activeTier = arg; savePrefPatch({ tier: arg }); render(); return;
      }
      if (action === "set_mode" && ["light", "dark", "auto"].includes(arg)) {
        mode = arg; savePrefPatch({ mode: arg }); render(); return;
      }
      if (action === "jump_top") { homeScrollDirReporter.resetUp(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    };

    render();
  </script>
</body>
</html>
`;
}

const readerJs = fs.readFileSync(path.join(rootDir, "assets/reader.js"), "utf8");
new Function(readerJs);

const kidsStoriesPath = path.join(dataDir, "kids-stories.json");
const kidsStories = fs.existsSync(kidsStoriesPath) ? JSON.parse(fs.readFileSync(kidsStoriesPath, "utf8")) : [];

const summary = [];
loaded.forEach((data, idx) => {
  const prev = idx > 0 ? loaded[idx - 1] : null;
  const next = idx < loaded.length - 1 ? loaded[idx + 1] : null;
  const html = buildArticleHtml(data, prev, next, loaded.length);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  scripts.forEach((m) => new Function(m[1]));
  fs.writeFileSync(path.join(rootDir, data.file), html, "utf8");
  summary.push({
    num: data.num,
    lv1Words: data.lv1Words,
    lv2Words: data.lv2Words,
    lv3Words: data.wordCount,
    bytes: Buffer.byteLength(html)
  });
});

const indexHtml = buildIndexHtml(loaded, kidsStories.length);
const idxScripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
idxScripts.forEach((m) => new Function(m[1]));
fs.writeFileSync(path.join(rootDir, "index.html"), indexHtml, "utf8");

if (kidsStories.length > 0) {
  const kidsJs = fs.readFileSync(path.join(rootDir, "assets/kids.js"), "utf8");
  new Function(kidsJs);
  const kidsHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${IOS_PWA_HEAD_SNIPPET}
  ${NATIVE_HEAD_SNIPPET}
  <title>🧸 5–6 岁亲子阶梯英语童话馆（共 ${kidsStories.length} 篇 · 1星至3星）</title>
  <link rel="stylesheet" href="assets/kids.css?${ASSET_VER}">
</head>
<body>
  <div id="kids-root"></div>
  <script src="assets/kids.js?${ASSET_VER}"></script>
  <script>
    window.initKidsHall(${safeJson(kidsStories)});
  </script>
</body>
</html>
`;
  const kScripts = [...kidsHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  kScripts.forEach((m) => new Function(m[1]));
  fs.writeFileSync(path.join(rootDir, "kids.html"), kidsHtml, "utf8");
  console.log(`Built kids.html (${kidsStories.length} leveled stories)`);
}

console.log(`Built ${loaded.length} 3-tier articles + index.html + shared-dict (${Object.keys(sharedDict).length} entries)`);
console.table(summary);
