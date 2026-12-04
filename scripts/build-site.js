#!/usr/bin/env node
// Builds all article HTML pages and index.html from data/catalog.json & data/*.json
// Usage: node scripts/build-site.js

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

const loaded = catalog.map((entry) => {
  const obj = JSON.parse(fs.readFileSync(path.join(dataDir, entry.dataFile), "utf8"));
  obj.wordCount = countEnglishWords(obj.P);
  return obj;
});

// Build merged full-site Chinese dictionary (assets/shared-dict.js) so every article shares 1,600+ offline Chinese entries
const sharedDict = {};
for (const d of loaded) {
  for (const [k, v] of Object.entries(d.G || {})) {
    if (!v || !v.includes("|")) continue;
    if (!sharedDict[k] || v.length > sharedDict[k].length) sharedDict[k] = v;
  }
}
const sharedDictJs = "window.BILINGUAL_SHARED_DICT=" + safeJson(sharedDict) + ";\n";
fs.writeFileSync(path.join(rootDir, "assets/shared-dict.js"), sharedDictJs, "utf8");
new Function(sharedDictJs);

const ASSET_VER = "v=4";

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

function buildIndexHtml(allData) {
  const totalWordsAll = allData.reduce((acc, d) => acc + d.wordCount, 0);
  const cards = allData.map((d) => {
    const headings = d.P.filter(([k]) => k === "h").map(([, , zh]) => zh);
    const textCount = d.P.filter(([k]) => k !== "img").length;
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
      wordCount: d.wordCount,
      estMins: Math.max(5, Math.round(d.wordCount / 160)),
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
      margin-bottom: 20px;
    }
    .hero h1 { margin: 0 0 6px; font-size: 28px; line-height: 1.3; }
    .hero p { margin: 0; font-size: 14.5px; }

    /* Learning Dashboard */
    .dash {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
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
    .meta-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; margin-bottom: 8px; }
    .badge { padding: 2px 8px; border-radius: 999px; font-weight: 600; }
    .title-zh { font-size: 18px; font-weight: 700; line-height: 1.4; margin: 0 0 4px; }
    .title-en { font-size: 13.5px; line-height: 1.4; margin: 0 0 8px; }
    .author { font-size: 12.5px; margin-bottom: 10px; }
    .chapters { margin: auto 0 0; padding-top: 10px; font-size: 12.5px; line-height: 1.6; }
    .chapters div { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="assets/reader.js?${ASSET_VER}"></script>
  <script>
    const CARDS = ${safeJson(cards)};
    const TOTAL_WORDS_ALL = ${totalWordsAll};
    const S = window.BilingualShared;

    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    let mode = ["light", "dark", "auto"].includes(S.readJson(S.PREF_KEY, {}).mode) ? S.readJson(S.PREF_KEY, {}).mode : "auto";
    if (mql && mql.addEventListener) mql.addEventListener("change", () => { if (mode === "auto") render(); });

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

    function render() {
      const { dark, C } = getTheme();
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
      document.body.style.background = C.bg;
      document.body.style.color = C.text;

      const prof = S.getActiveProfile();
      const readMap = S.loadReadMap();
      const finishedCards = CARDS.filter((c) => !!readMap[c.file]);
      const readWords = finishedCards.reduce((sum, c) => sum + c.wordCount, 0);
      const readPct = CARDS.length ? Math.round((finishedCards.length / CARDS.length) * 100) : 0;

      const timeStats = S.loadTimeStats();
      const todayKey = S.getDateKey();
      const todaySec = Number(timeStats.byDate[todayKey]) || 0;
      const totalSec = Number(timeStats.totalSeconds) || 0;
      const streakDays = S.getStreakDays(timeStats);

      const vocabBook = S.loadVocabBook();
      const masteredCount = vocabBook.filter((x) => x.mastered).length;

      const root = document.getElementById("root");
      root.innerHTML = "";

      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const makeSeg = (m, label) => el("button", {
        type: "button",
        className: "btn",
        style: { background: mode === m ? C.accent : C.btnBg, color: mode === m ? C.accentText : C.text, fontWeight: mode === m ? "700" : "400" },
        onClick: () => { mode = m; saveMode(m); render(); }
      }, label);

      const hero = el(
        "header",
        { className: "hero", style: { borderBottom: "1px solid " + C.line } },
        el(
          "div",
          null,
          el("h1", null, "精选深度长文 · 中英对照英语精读站"),
          el("p", { style: { color: C.sub } }, "共 " + CARDS.length + " 篇 · 约 " + TOTAL_WORDS_ALL.toLocaleString() + " 英文词 · 支持盲读点看、整段变速跟读、任意词真人美音、学习计时与闪卡自测")
        ),
        el(
          "div",
          { style: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" } },
          el("a", {
            className: "btn",
            href: "kids.html",
            style: { background: "#fef3c7", color: "#92400e", border: "1px solid #f59e0b", fontWeight: "700", padding: "7px 13px" },
            title: "进入专为 5–6 岁小朋友打造的亲子同主题英语童话馆"
          }, "🧸 5–6 岁童话馆"),
          el("button", {
            type: "button",
            className: "btn",
            style: { ...btnStyle, fontWeight: "600", padding: "7px 12px" },
            onClick: () => profileModal.open(),
            title: "切换学习者档案或用同步码跨设备迁移进度"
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
            title: "复制今日精读战报，方便发微信群互相打卡监督"
          }, reportCopied ? "✓ 已复制战报" : "📋 复制学习战报"),
          el("button", {
            type: "button",
            className: "btn",
            style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "7px 14px" },
            onClick: () => vocabModal.open(vocabBook.length ? "quiz" : "list")
          }, "⭐ 生词本 / 闪卡 (" + vocabBook.length + ")"),
          el(
            "div",
            { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg("light", "浅色"),
            makeSeg("dark", "深色"),
            makeSeg("auto", "自动")
          )
        )
      );

      // Personal Learning Dashboard (4 cards)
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
          el("div", { className: "stat-val", style: { color: C.text } }, finishedCards.length + " / " + CARDS.length + " 篇"),
          el("div", { className: "mini-bar", style: { background: C.line } },
            el("div", { className: "mini-bar-fill", style: { width: readPct + "%", background: "#16a34a" } })
          )
        ),
        el(
          "div",
          { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { className: "stat-label", style: { color: C.muted } }, "🔤 累计精读英文词数"),
          el("div", { className: "stat-val", style: { color: C.text } }, readWords.toLocaleString() + " 词"),
          el("div", { className: "stat-sub", style: { color: C.sub } }, "全站总词量约 " + TOTAL_WORDS_ALL.toLocaleString() + " 词")
        ),
        el(
          "div",
          { className: "stat-card", style: { background: C.card, border: "1px solid " + C.line, cursor: "pointer" }, onClick: () => vocabModal.open("list") },
          el("div", { className: "stat-label", style: { color: C.muted } }, "⭐ 个人生词本（点击复习）"),
          el("div", { className: "stat-val", style: { color: C.text } }, masteredCount + " / " + vocabBook.length + " 已掌握"),
          el("div", { className: "stat-sub", style: { color: C.accent } }, vocabBook.length ? "进入闪卡自测 / 导出 Anki →" : "阅读中点词即可一键收藏 →")
        )
      );

      const grid = el(
        "div",
        { className: "grid" },
        CARDS.map((c) => {
          const done = !!readMap[c.file];
          const spentSec = Number(timeStats.byArticle[c.file]) || 0;
          return el(
            "a",
            { className: "card", href: c.file, style: { background: C.card, border: "1px solid " + (done ? "#16a34a" : C.line), color: C.text } },
            done && el("span", { className: "done-pill" }, "✓ 已读完"),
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
                el("span", { className: "badge", style: { background: C.badgeBg, color: C.accent } }, "第 " + c.num + " 篇 · " + c.tag),
                el("span", { style: { color: C.muted } }, c.wordCount.toLocaleString() + " 词 · 约 " + c.estMins + " 分钟")
              ),
              el("h2", { className: "title-zh" }, c.titleZh),
              el("div", { className: "title-en", style: { color: C.sub } }, c.titleEn),
              el("div", { className: "author", style: { color: C.muted } },
                "作者：" + c.author + " · " + c.chapters + " 章" + (spentSec > 0 ? " · 已读 " + S.formatDuration(spentSec, true) : "")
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
      );

      root.appendChild(el("div", { className: "wrap" }, hero, dash, grid));
    }

    render();
  </script>
</body>
</html>
`;
}

// Validate reader.js syntax first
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
    paragraphs: data.P.length,
    toc: tocCount,
    bytes: Buffer.byteLength(html)
  });
});

const indexHtml = buildIndexHtml(loaded);
const idxScripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
idxScripts.forEach((m) => new Function(m[1]));
fs.writeFileSync(path.join(rootDir, "index.html"), indexHtml, "utf8");

// Build Kids 5-6yo Storybook Hall (kids.html)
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

console.log(`Built ${loaded.length} articles + index.html (total words: ${loaded.reduce((a, b) => a + b.wordCount, 0).toLocaleString()})`);
console.table(summary);
