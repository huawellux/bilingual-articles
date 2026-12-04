#!/usr/bin/env node
// 一键构建全站文章阅读页、首页学习中枢、5–6岁童话馆及 100% 离线中文词库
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
  for (const row of P) {
    if (row[0] === "img") continue;
    const m = String(row[1] || "").match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g);
    if (m) n += m.length;
  }
  return n;
}

function countActiveSections(P) {
  let sections = 0;
  let curWords = 0;
  for (const row of P) {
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
  obj.sectionCount = countActiveSections(obj.P);
  return obj;
});

// 合并全站离线中文核心词库（core-dict.json + 各篇精选 G）与不规则变形词表（core-irregulars.json + 各篇 IRR）
const coreDictPath = path.join(dataDir, "core-dict.json");
const coreIrrPath = path.join(dataDir, "core-irregulars.json");
const sharedDict = fs.existsSync(coreDictPath) ? JSON.parse(fs.readFileSync(coreDictPath, "utf8")) : {};
const sharedIrr = fs.existsSync(coreIrrPath) ? JSON.parse(fs.readFileSync(coreIrrPath, "utf8")) : {};

for (const d of loaded) {
  for (const [k, v] of Object.entries(d.G || {})) {
    if (!v || !v.includes("|")) continue;
    // 文章精编释义优先覆盖通用释义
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

const ASSET_VER = "v=5";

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
    COVER: data.cover || null,
    META: navMeta,
    TOKEN_MIN_LEN: data.tokenMinLen || 2
  };

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${data.num} · ${data.titleZh}（中英对照）</title>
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
    return { level: 1, label: "🌱 入门推荐", color: "#15803d", bg: "rgba(22,163,74,0.12)" };
  }
  if (wordCount <= 4500) {
    return { level: 2, label: "🌿 进阶精读", color: "#0369a1", bg: "rgba(2,132,199,0.12)" };
  }
  return { level: 3, label: "🌳 深度长文", color: "#b45309", bg: "rgba(217,119,6,0.14)" };
}

function buildIndexHtml(allData) {
  const totalWordsAll = allData.reduce((acc, d) => acc + d.wordCount, 0);
  const cards = allData.map((d) => {
    const headings = d.P.filter(([k]) => k === "h").map(([, , zh]) => zh);
    const textCount = d.P.filter(([k]) => k !== "img").length;
    const diff = computeDifficulty(d.wordCount);
    return {
      num: d.num,
      file: d.file,
      titleZh: d.titleZh,
      titleEn: d.titleEn,
      author: d.author || "",
      tag: d.tag || "深度阅读",
      cover: d.cover ? d.cover.src : null,
      paragraphs: textCount,
      chapters: headings.length,
      sectionCount: d.sectionCount,
      grammarCount: Object.keys(d.GRAMMAR || {}).length,
      phraseCount: (d.PHRASES || []).length,
      wordCount: d.wordCount,
      estMins: Math.max(5, Math.round(d.wordCount / 160)),
      diffLevel: diff.level,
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
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>中英对照精选深度长文 · 英语精读学习站（共 ${allData.length} 篇）</title>
  <link rel="stylesheet" href="assets/reader.css?${ASSET_VER}">
  <style>
    .wrap { max-width: 1180px; margin: 0 auto; padding: 26px 18px 80px; }
    .hero {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 16px;
      padding-bottom: 18px;
      margin-bottom: 18px;
    }
    .hero h1 { margin: 0 0 6px; font-size: 28px; line-height: 1.3; }
    .hero p { margin: 0; font-size: 14.5px; }

    /* Smart Next-Action Coach Bar */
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

    /* Learning Dashboard */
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
    .mini-bar {
      height: 6px;
      border-radius: 999px;
      overflow: hidden;
      margin-top: 6px;
    }
    .mini-bar-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 240ms ease;
    }

    /* Filter & Search Bar */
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
      grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
      gap: 18px;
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
    .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.10);
    }
    .done-pill {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #16a34a;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 999px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.22);
      z-index: 2;
    }
    .prog-pill {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #0284c7;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 999px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.22);
      z-index: 2;
    }
    .cover { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
    .cover-fallback {
      width: 100%;
      aspect-ratio: 16 / 9;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 18px;
      background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 58%, #312e81 100%);
      color: #f8fafc;
    }
    .card-body { padding: 16px 18px 18px; display: flex; flex-direction: column; flex: 1 1 auto; }
    .meta-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12px; margin-bottom: 8px; flex-wrap: wrap; }
    .badge { padding: 2px 8px; border-radius: 999px; font-weight: 600; }
    .title-zh { font-size: 18px; font-weight: 700; line-height: 1.4; margin: 0 0 4px; }
    .title-en { font-size: 13.5px; line-height: 1.4; margin: 0 0 8px; }
    .author { font-size: 12.5px; margin-bottom: 8px; }
    .aid-row { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; font-size: 11.5px; }
    .aid-tag { padding: 2px 7px; border-radius: 6px; }
    .chapters { margin: auto 0 0; padding-top: 10px; font-size: 12.5px; line-height: 1.6; }
    .chapters div { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="assets/shared-dict.js?${ASSET_VER}"></script>
  <script src="assets/reader.js?${ASSET_VER}"></script>
  <script>
    const CARDS = ${safeJson(cards)};
    const TOTAL_WORDS_ALL = ${totalWordsAll};
    const S = window.BilingualShared;

    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    let mode = ["light", "dark", "auto"].includes(S.readJson(S.PREF_KEY, {}).mode) ? S.readJson(S.PREF_KEY, {}).mode : "auto";
    if (mql && mql.addEventListener) mql.addEventListener("change", () => { if (mode === "auto") render(); });

    const uiState = {
      statusFilter: "all", // all | unread | progress | done
      sortBy: "num",       // num | easy
      query: ""
    };

    function saveMode(m) {
      const p = S.readJson(S.PREF_KEY, {});
      p.mode = m;
      S.writeJson(S.PREF_KEY, p);
    }

    function getTheme() {
      const dark = mode === "dark" || (mode === "auto" && !!(mql && mql.matches));
      return {
        dark,
        C: dark
          ? { bg: "#121417", text: "#e8eaed", sub: "#b4bac2", muted: "#9aa0a6", card: "#191d22", line: "#262b31", btnBg: "#1e2228", btnBd: "#343a42", accent: "#8ab4f8", accentText: "#0b1a33", badgeBg: "rgba(138,180,248,0.14)", sheet: "#1f242b", hlText: "#ffd666", pos: "#ffb74d" }
          : { bg: "#f6f8fa", text: "#1f2328", sub: "#525860", muted: "#6b7280", card: "#ffffff", line: "#e5e9ef", btnBg: "#ffffff", btnBd: "#d0d7de", accent: "#1a73e8", accentText: "#ffffff", badgeBg: "rgba(26,115,232,0.10)", sheet: "#ffffff", hlText: "#5c3d00", pos: "#a05a00" }
      };
    }

    const vocabModal = S.createVocabModalController(getTheme, () => render());
    const profileModal = S.createProfileModalController(getTheme, () => render());
    let reportCopied = false;
    let reportTimer = 0;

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

    function getCardState(c, readMap, chapMap, resumeMap) {
      if (readMap[c.file]) return { status: "done", doneSec: c.sectionCount, pct: 100 };
      const chObj = chapMap[c.file] || {};
      const doneSec = Object.keys(chObj).length;
      const res = resumeMap[c.file];
      const resPct = res && res.pct >= 5 ? res.pct : 0;
      if (doneSec > 0 || resPct > 0) {
        const pct = Math.max(resPct, Math.round((doneSec / Math.max(1, c.sectionCount)) * 100));
        return { status: "progress", doneSec, pct: Math.min(99, pct) };
      }
      return { status: "unread", doneSec: 0, pct: 0 };
    }

    function render() {
      const { dark, C } = getTheme();
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
      document.body.style.background = C.bg;
      document.body.style.color = C.text;

      const prof = S.getActiveProfile();
      const readMap = S.loadReadMap();
      const chapMap = S.loadChapterMap();
      const quizMap = S.loadQuizMap();
      const resumeMap = S.loadResumeMap();
      const progSummary = S.computeReadProgressSummary(CARDS);
      const readPct = TOTAL_WORDS_ALL ? Math.round((progSummary.totalReadWords / TOTAL_WORDS_ALL) * 100) : 0;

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
        type: "button",
        className: "btn",
        style: { background: active ? C.accent : C.btnBg, color: active ? C.accentText : C.text, fontWeight: active ? "700" : "400" },
        onClick
      }, label);

      const hero = el(
        "header",
        { className: "hero", style: { borderBottom: "1px solid " + C.line } },
        el(
          "div",
          null,
          el("h1", null, "精选深度长文 · 中英对照英语精读站"),
          el("p", { style: { color: C.sub } }, "共 " + CARDS.length + " 篇 · " + TOTAL_WORDS_ALL.toLocaleString() + " 词 · 100% 全词离线秒查 + 长难句语法拆解 + 分节微闯关 + 艾宾浩斯复习")
        ),
        el(
          "div",
          { style: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" } },
          el("a", {
            className: "btn",
            href: "kids.html",
            style: { background: "#fef3c7", color: "#92400e", border: "1px solid #f59e0b", fontWeight: "700", padding: "7px 13px" },
            title: "进入专为 5–6 岁小朋友打造的亲子同主题英语童话馆"
          }, "🧸 5–6 岁童话馆" + (kidsStickerCount ? " (" + kidsStickerCount + "⭐)" : "")),
          el("button", {
            type: "button",
            className: "btn",
            style: { ...btnStyle, fontWeight: "600", padding: "7px 12px" },
            onClick: () => profileModal.open(),
            title: "切换家庭成员档案或用压缩同步码跨设备迁移进度"
          }, "👤 " + prof.name + " · 同步"),
          el("button", {
            type: "button",
            className: "btn",
            style: reportCopied
              ? { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "7px 12px" }
              : { ...btnStyle, padding: "7px 12px" },
            onClick: () => {
              const report = S.buildStudyReport(CARDS);
              S.copyText(report).then((ok) => {
                if (ok) {
                  reportCopied = true;
                  clearTimeout(reportTimer);
                  reportTimer = setTimeout(() => { reportCopied = false; render(); }, 2200);
                  render();
                } else {
                  alert(report);
                }
              });
            },
            title: "复制今日精读战报，方便发微信群打卡鼓励"
          }, reportCopied ? "✓ 已复制战报" : "📋 复制打卡战报"),
          el("button", {
            type: "button",
            className: "btn",
            style: { background: dueVocab.length ? "#ea580c" : C.accent, color: dueVocab.length ? "#fff" : C.accentText, border: "none", fontWeight: "700", padding: "7px 14px" },
            onClick: () => vocabModal.open(vocabBook.length ? "quiz" : "list")
          }, (dueVocab.length ? "🔔 待复习 (" + dueVocab.length + ")" : "⭐ 生词本 / 闪卡 (" + vocabBook.length + ")")),
          el(
            "div",
            { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(mode === "light", "浅色", () => { mode = "light"; saveMode("light"); render(); }),
            makeSeg(mode === "dark", "深色", () => { mode = "dark"; saveMode("dark"); render(); }),
            makeSeg(mode === "auto", "自动", () => { mode = "auto"; saveMode("auto"); render(); })
          )
        )
      );

      // 智能导学建议条（帮助初中生/英语基础弱的读者零纠结立刻进入学习状态）
      let coachLeft = null;
      let coachAction = null;
      const inProgCard = CARDS
        .filter((c) => !readMap[c.file] && (resumeMap[c.file]?.pct >= 5 || Object.keys(chapMap[c.file] || {}).length > 0))
        .sort((a, b) => (resumeMap[b.file]?.updatedAt || 0) - (resumeMap[a.file]?.updatedAt || 0))[0];
      const easiestUnread = CARDS
        .filter((c) => !readMap[c.file])
        .slice()
        .sort((a, b) => a.wordCount - b.wordCount)[0];

      if (dueVocab.length > 0) {
        coachLeft = el("span", null, "🔔 ", el("b", null, prof.name), "，今日有 ", el("b", { style: { color: "#ea580c" } }, dueVocab.length + " 个生词"), " 到达艾宾浩斯复习点，先花 2 分钟刷完记忆最牢！");
        coachAction = el("button", {
          type: "button", className: "btn",
          style: { background: "#ea580c", color: "#fff", border: "none", fontWeight: "700", padding: "6px 14px" },
          onClick: () => vocabModal.open("quiz")
        }, "立即复习生词 →");
      } else if (inProgCard) {
        const st = getCardState(inProgCard, readMap, chapMap, resumeMap);
        coachLeft = el("span", null, "📖 上次正在精读第 " + inProgCard.num + " 篇《", el("b", null, inProgCard.titleZh), "》（进度约 " + st.pct + "%），每天啃一节轻松无压力！");
        coachAction = el("a", {
          className: "btn", href: inProgCard.file,
          style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "6px 14px" }
        }, "继续上次阅读 →");
      } else if (easiestUnread) {
        coachLeft = el("span", null, "🌱 起步推荐：先从篇幅最短的第 " + easiestUnread.num + " 篇《", el("b", null, easiestUnread.titleZh), "》（" + easiestUnread.wordCount.toLocaleString() + " 词 · 约 " + easiestUnread.estMins + " 分钟）开始最容易建立信心！");
        coachAction = el("a", {
          className: "btn", href: easiestUnread.file,
          style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "6px 14px" }
        }, "开始精读这篇 →");
      }

      const coachBar = coachLeft && el("div", {
        className: "coach-bar",
        style: { background: C.card, border: "1px solid " + C.line }
      }, coachLeft, coachAction);

      // 4 张个人学习数据看板
      const dash = el(
        "section",
        { className: "dash", "aria-label": "个人学习进度看板" },
        el(
          "div",
          { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "⏱️ 今日阅读时长"),
          el("div", { className: "stat-val", style: { color: C.accent } }, S.formatDuration(todaySec, true)),
          el("div", { className: "stat-sub", style: { color: C.sub } }, "累计 " + S.formatDuration(totalSec, true) + " · 🔥 连续 " + streakDays + " 天")
        ),
        el(
          "div",
          { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "📚 已精读完篇数"),
          el("div", { className: "stat-val", style: { color: C.text } }, progSummary.finishedCount + " / " + CARDS.length + " 篇"),
          el("div", { className: "stat-sub", style: { color: C.sub } }, progSummary.inProgressCount ? "另有 " + progSummary.inProgressCount + " 篇正在分章闯关中" : "支持按章节 10 分钟微闯关")
        ),
        el(
          "div",
          { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "🔤 累计精读英文词数（含分节打卡）"),
          el("div", { className: "stat-val", style: { color: C.text } }, progSummary.totalReadWords.toLocaleString() + " 词"),
          el("div", { className: "mini-bar", style: { background: C.line } },
            el("div", { className: "mini-bar-fill", style: { width: readPct + "%", background: "#16a34a" } })
          )
        ),
        el(
          "div",
          { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line, cursor: "pointer" }, onClick: () => vocabModal.open(dueVocab.length ? "quiz" : "list") },
          el("div", { className: "stat-label", style: { color: C.muted } }, "⭐ 艾宾浩斯生词本"),
          el("div", { className: "stat-val", style: { color: dueVocab.length ? "#ea580c" : C.text } },
            dueVocab.length ? "待复习 " + dueVocab.length + " 词" : masteredCount + " / " + vocabBook.length + " 已掌握"
          ),
          el("div", { className: "stat-sub", style: { color: C.accent } }, vocabBook.length ? "翻卡 / 听音辨义 / 原句填空 →" : "阅读中点单词或短语一键收藏 →")
        )
      );

      // 筛选、排序与搜索栏
      const searchBox = el("input", {
        type: "search",
        className: "search-input",
        placeholder: "🔍 搜索中英文标题 / 主题…",
        value: uiState.query,
        style: { background: C.card, color: C.text, border: "1px solid " + C.btnBd },
        onInput: (e) => {
          uiState.query = e.target.value;
          renderGridOnly();
        }
      });

      const filterBar = el("div", { className: "filter-bar" },
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" } },
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(uiState.statusFilter === "all", "全部 (" + CARDS.length + ")", () => { uiState.statusFilter = "all"; render(); }),
            makeSeg(uiState.statusFilter === "unread", "✨ 未读", () => { uiState.statusFilter = "unread"; render(); }),
            makeSeg(uiState.statusFilter === "progress", "📖 进行中", () => { uiState.statusFilter = "progress"; render(); }),
            makeSeg(uiState.statusFilter === "done", "✅ 已读完", () => { uiState.statusFilter = "done"; render(); })
          ),
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(uiState.sortBy === "num", "默认顺序", () => { uiState.sortBy = "num"; render(); }),
            makeSeg(uiState.sortBy === "easy", "🌱 从易到难", () => { uiState.sortBy = "easy"; render(); })
          )
        ),
        searchBox
      );

      const gridHost = el("div", { id: "cards-grid-host" });

      function renderGridOnly() {
        gridHost.innerHTML = "";
        const q = uiState.query.trim().toLowerCase();
        let list = CARDS.filter((c) => {
          const st = getCardState(c, readMap, chapMap, resumeMap).status;
          if (uiState.statusFilter !== "all" && st !== uiState.statusFilter) return false;
          if (q) {
            const hay = (c.num + " " + c.titleZh + " " + c.titleEn + " " + c.tag + " " + c.author).toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        if (uiState.sortBy === "easy") {
          list = list.slice().sort((a, b) => a.wordCount - b.wordCount);
        }

        if (!list.length) {
          gridHost.appendChild(
            el("div", { style: { textAlign: "center", padding: "40px 16px", color: C.muted, background: C.card, borderRadius: "14px", border: "1px solid " + C.line } },
              "没有符合当前筛选条件的文章，可切换上方筛选按钮查看全部。"
            )
          );
          return;
        }

        gridHost.appendChild(
          el("div", { className: "grid" },
            list.map((c) => {
              const st = getCardState(c, readMap, chapMap, resumeMap);
              const done = st.status === "done";
              const inProg = st.status === "progress";
              const spentSec = Number(timeStats.byArticle[c.file]) || 0;
              const qz = quizMap[c.file];

              return el(
                "a",
                {
                  className: "card",
                  href: c.file,
                  style: {
                    background: C.card,
                    border: "1px solid " + (done ? "#16a34a" : inProg ? "#0284c7" : C.line),
                    color: C.text
                  }
                },
                done && el("span", { className: "done-pill" }, "✓ 已读完"),
                inProg && el("span", { className: "prog-pill" }, "阅读中 " + st.pct + "%"),
                c.cover
                  ? el("img", { className: "cover", src: c.cover, alt: c.titleZh, loading: "lazy" })
                  : el(
                      "div",
                      { className: "cover-fallback" },
                      el("div", { style: { fontSize: "12px", opacity: 0.78, letterSpacing: "0.08em", textTransform: "uppercase" } }, "FEATURED ESSAY · " + c.num),
                      el("div", { style: { fontSize: "20px", fontWeight: "700", marginTop: "6px", lineHeight: "1.35" } }, c.titleZh),
                      el("div", { style: { fontSize: "13px", opacity: 0.85, marginTop: "4px" } }, c.titleEn)
                    ),
                el(
                  "div",
                  { className: "card-body" },
                  el(
                    "div",
                    { className: "meta-row" },
                    el("div", { style: { display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" } },
                      el("span", { className: "badge", style: { background: C.badgeBg, color: C.accent } }, "第 " + c.num + " 篇 · " + c.tag),
                      el("span", { className: "badge", style: { background: c.diffBg, color: c.diffColor } }, c.diffLabel)
                    ),
                    el("span", { style: { color: C.muted } }, c.wordCount.toLocaleString() + " 词 · ~" + c.estMins + " 分钟")
                  ),
                  el("h2", { className: "title-zh" }, c.titleZh),
                  el("div", { className: "title-en", style: { color: C.sub } }, c.titleEn),
                  el("div", { className: "author", style: { color: C.muted } },
                    "作者：" + c.author + " · 共 " + c.sectionCount + " 节" + (spentSec > 0 ? " · 已读 " + S.formatDuration(spentSec, true) : "")
                  ),
                  el("div", { className: "aid-row" },
                    c.grammarCount > 0 && el("span", { className: "aid-tag", style: { background: C.bg, border: "1px solid " + C.line, color: C.sub } }, "🔍 " + c.grammarCount + " 处难句拆解"),
                    c.phraseCount > 0 && el("span", { className: "aid-tag", style: { background: C.bg, border: "1px solid " + C.line, color: C.sub } }, "🔗 " + c.phraseCount + " 组核心短语"),
                    qz && el("span", { className: "aid-tag", style: { background: "rgba(22,163,74,0.12)", color: "#16a34a", fontWeight: "600" } }, "🧠 自测 " + qz.score + "/" + qz.total)
                  ),
                  (inProg || done) && el("div", { className: "mini-bar", style: { background: C.line, marginBottom: "8px" } },
                    el("div", { className: "mini-bar-fill", style: { width: st.pct + "%", background: done ? "#16a34a" : "#0284c7" } })
                  ),
                  c.previewChapters.length > 0 &&
                    el(
                      "div",
                      { className: "chapters", style: { borderTop: "1px solid " + C.line, color: C.sub } },
                      c.previewChapters.map((ch) => el("div", null, "▸ " + ch))
                    )
                )
              );
            })
          )
        );
      }

      renderGridOnly();
      root.appendChild(el("div", { className: "wrap" }, hero, coachBar, dash, filterBar, gridHost));
    }

    render();
  </script>
</body>
</html>
`;
}

// 语法预检 reader.js
const readerJs = fs.readFileSync(path.join(rootDir, "assets/reader.js"), "utf8");
new Function(readerJs);

const summary = [];
loaded.forEach((data, idx) => {
  const prev = idx > 0 ? loaded[idx - 1] : null;
  const next = idx < loaded.length - 1 ? loaded[idx + 1] : null;
  const html = buildArticleHtml(data, prev, next, loaded.length);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  scripts.forEach((m) => new Function(m[1]));
  fs.writeFileSync(path.join(rootDir, data.file), html, "utf8");
  const tocCount = data.P.filter(([k]) => k === "h" || k === "h3").length;
  summary.push({
    num: data.num,
    file: data.file,
    words: data.wordCount,
    sections: data.sectionCount,
    grammar: Object.keys(data.GRAMMAR || {}).length,
    phrases: (data.PHRASES || []).length,
    toc: tocCount,
    bytes: Buffer.byteLength(html)
  });
});

const indexHtml = buildIndexHtml(loaded);
const idxScripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
idxScripts.forEach((m) => new Function(m[1]));
fs.writeFileSync(path.join(rootDir, "index.html"), indexHtml, "utf8");

// 构建 5–6 岁亲子英语童话馆 (kids.html)
const kidsStoriesPath = path.join(dataDir, "kids-stories.json");
if (fs.existsSync(kidsStoriesPath)) {
  const kidsStories = JSON.parse(fs.readFileSync(kidsStoriesPath, "utf8"));
  const kidsJs = fs.readFileSync(path.join(rootDir, "assets/kids.js"), "utf8");
  new Function(kidsJs);
  const kidsHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>🧸 5–6 岁亲子英语童话馆（共 ${kidsStories.length} 篇）</title>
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
  console.log(`Built kids.html (${kidsStories.length} companion stories, ${Buffer.byteLength(kidsHtml)} bytes)`);
}

console.log(`Built ${loaded.length} articles + index.html + shared-dict (${Object.keys(sharedDict).length} entries, ${Object.keys(sharedIrr).length} irregulars)`);
console.table(summary);
