// CARDS and KIDS_TOTAL come from the current public catalog.
const S = window.BilingualShared;

const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
const isIpadPwa = document.documentElement.classList.contains("ipad-pwa");
const isNativeApp = !isIpadPwa && (document.documentElement.classList.contains("in-native-app") || !!window.BilingoNative);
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
  if (e.isComposing || document.querySelector("dialog[open]")) return;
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
  document.documentElement.style.setProperty("--page-paper", C.bg);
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
  const tierCleanMap = { lv1: "Lv.1 基础", lv2: "Lv.2 进阶", lv3: "Lv.3 原版" };

  const hero = isIpadPwa
    ? el(
        "header",
        { className: "hero ipad-home-hero", style: { borderBottom: "1px solid " + C.line } },
        el("div", { className: "ipad-brand-block" },
          el("h1", null, "BilingoRead"),
          el("div", { className: "ipad-hero-stats", style: { color: C.sub } },
            "今日 " + S.formatDuration(todaySec, true) +
            (streakDays > 0 ? " · 连续 " + streakDays + " 天" : "") +
            " · 已读 " + progSummary.finishedCount + "/" + CARDS.length + " 篇" +
            " · 累计 " + progSummary.totalReadWords.toLocaleString() + " 词"
          )
        ),
        el("div", { className: "hero-actions ipad-hero-actions" },
          el("button", {type:"button", className:"btn", id:"br-open-audio", style:btnStyle, onClick:() => window.openBilingoDownloads()}, "离线与安装"),
          el("a", {
            className: "btn ipad-kids-btn", href: "kids.html"
          }, "🧸 绘本馆 (" + kidsStickerCount + "/" + KIDS_TOTAL + ")"),
          el("button", {
            type: "button", className: "btn ipad-vocab-btn",
            style: { background: dueVocab.length ? "#c2410c" : C.accent, color: dueVocab.length ? "#fff" : C.accentText, border: "none", fontWeight: "700" },
            onClick: () => vocabModal.open(dueVocab.length ? "quiz" : "list")
          }, dueVocab.length ? "🔔 生词本 (" + dueVocab.length + " 待复习)" : "⭐ 生词本 (" + vocabBook.length + ")"),
          el("button", {
            type: "button", className: "btn ipad-profile-btn",
            style: { ...btnStyle, fontWeight: "600" },
            onClick: () => profileModal.open()
          }, "👤 " + prof.name),
          el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(mode === "light", "浅色", () => { mode = "light"; savePrefPatch({ mode: "light" }); render(); }),
            makeSeg(mode === "dark", "深色", () => { mode = "dark"; savePrefPatch({ mode: "dark" }); render(); }),
            makeSeg(mode === "auto", "自动", () => { mode = "auto"; savePrefPatch({ mode: "auto" }); render(); })
          )
        )
      )
    : el(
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

  // iPad 书架焦点继续阅读卡（跨阶梯定位最近未读完记录，无历史时指向首篇未读）
  let ipadResumeBanner = null;
  if (isIpadPwa) {
    let bestCard = null;
    let bestTier = activeTier;
    let bestPct = 0;
    let bestTime = 0;
    for (const c of CARDS) {
      for (const t of ["lv1", "lv2", "lv3"]) {
        const pKey = t === "lv3" ? c.file : c.file + "#" + t;
        if (readMap[pKey]) continue;
        const r = resumeMap[pKey];
        const chDone = Object.keys(chapMap[pKey] || {}).length;
        const pct = Math.min(99, Math.max(r && r.pct >= 3 ? r.pct : 0, chDone * 25));
        const ts = (r && r.updatedAt) || (chDone > 0 ? 1 : 0);
        if (pct > 0 && (ts > bestTime || (ts === bestTime && t === activeTier))) {
          bestTime = ts;
          bestCard = c;
          bestTier = t;
          bestPct = pct;
        }
      }
    }
    const targetCard = bestCard || CARDS.find((c) => getCardStateForTier(c, activeTier, readMap, chapMap, resumeMap).status !== "done") || CARDS[0];
    const targetTier = bestCard ? bestTier : activeTier;
    const isResume = !!bestCard;
    if (targetCard) {
      const tWords = targetTier === "lv1" && targetCard.lv1Words ? targetCard.lv1Words : targetTier === "lv2" && targetCard.lv2Words ? targetCard.lv2Words : targetCard.wordCount;
      ipadResumeBanner = el("section", {
        className: "ipad-resume-card",
        style: { background: C.card, border: "1px solid " + C.line }
      },
        el("a", {
          className: "ipad-resume-main",
          href: targetCard.file + "?tier=" + targetTier + (isResume ? "&resume=1" : ""),
          style: { color: C.text }
        },
          targetCard.cover
            ? el("img", { className: "ipad-resume-thumb", src: targetCard.cover, alt: targetCard.titleZh })
            : el("div", { className: "ipad-resume-thumb ipad-resume-thumb-fallback" }, targetCard.num),
          el("div", { className: "ipad-resume-info" },
            el("div", { className: "ipad-resume-kicker", style: { color: C.accent } },
              (isResume ? "继续阅读" : "推荐开始") + " · 第 " + targetCard.num + " 篇 · " + tierCleanMap[targetTier] + " · " + tWords.toLocaleString() + " 词" + (isResume ? " · 已读 " + bestPct + "%" : "")
            ),
            el("div", { className: "ipad-resume-title" }, targetCard.titleZh),
            el("div", { className: "ipad-resume-sub", style: { color: C.sub } }, targetCard.titleEn),
            isResume && el("div", { className: "ipad-resume-track", style: { background: C.line } },
              el("div", { className: "ipad-resume-fill", style: { width: bestPct + "%", background: C.accent } })
            )
          ),
          el("span", {
            className: "btn ipad-resume-cta",
            style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700" }
          }, isResume ? "继续阅读 →" : "开始阅读 →")
        )
      );
    }
  }

  const clearSearchBtn = el("button", {
    type: "button",
    className: "ipad-search-clear",
    title: "清空搜索",
    style: { color: C.muted, display: uiState.query ? "inline-flex" : "none" },
    onClick: () => {
      uiState.query = "";
      searchBox.value = "";
      clearSearchBtn.style.display = "none";
      renderGridOnly();
      searchBox.focus();
    }
  }, "✕");

  const searchBox = el("input", {
    id: "home-search-input",
    type: "search", className: "search-input", placeholder: "🔍 搜索中英文标题、作者或主题…", value: uiState.query,
    style: { background: C.card, color: C.text, border: "1px solid " + C.btnBd },
    onInput: (e) => {
      uiState.query = e.target.value;
      clearSearchBtn.style.display = uiState.query ? "inline-flex" : "none";
      renderGridOnly();
    }
  });

  const ipadShelfControls = isIpadPwa && el("section", {
    className: "ipad-shelf-bar",
    style: { background: C.card, border: "1px solid " + C.line }
  },
    el("div", { className: "ipad-shelf-row-primary" },
      el("div", { className: "seg-group ipad-tier-group", style: { border: "1px solid " + C.btnBd } },
        makeSeg(activeTier === "lv1", "🌱 Lv.1 基础", () => { activeTier = "lv1"; savePrefPatch({ tier: "lv1" }); render(); }),
        makeSeg(activeTier === "lv2", "🌿 Lv.2 进阶", () => { activeTier = "lv2"; savePrefPatch({ tier: "lv2" }); render(); }),
        makeSeg(activeTier === "lv3", "🌳 Lv.3 原版", () => { activeTier = "lv3"; savePrefPatch({ tier: "lv3" }); render(); })
      ),
      el("div", { className: "ipad-search-box" }, searchBox, clearSearchBtn)
    ),
    el("div", { className: "ipad-shelf-row-secondary" },
      el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
        makeSeg(uiState.statusFilter === "all", "全部 (" + CARDS.length + ")", () => { uiState.statusFilter = "all"; render(); }),
        makeSeg(uiState.statusFilter === "progress", "进行中", () => { uiState.statusFilter = "progress"; render(); }),
        makeSeg(uiState.statusFilter === "unread", "未读", () => { uiState.statusFilter = "unread"; render(); }),
        makeSeg(uiState.statusFilter === "done", "已读", () => { uiState.statusFilter = "done"; render(); })
      ),
      el("div", { className: "ipad-shelf-right-tools" },
        el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
          makeSeg(uiState.sortBy === "num", "正序", () => { uiState.sortBy = "num"; render(); }),
          makeSeg(uiState.sortBy === "latest", "最新", () => { uiState.sortBy = "latest"; render(); }),
          makeSeg(uiState.sortBy === "easy", "短篇", () => { uiState.sortBy = "easy"; render(); })
        ),
        el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
          makeSeg(listView === "cards", "卡片", () => { listView = "cards"; savePrefPatch({ listView: "cards" }); render(); }),
          makeSeg(listView === "titles", "目录", () => { listView = "titles"; savePrefPatch({ listView: "titles" }); render(); })
        )
      )
    )
  );

  const filterBar = !isIpadPwa && el("div", { className: "filter-bar" },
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
            done && el("span", { className: "done-pill" }, isIpadPwa ? "✓ 已读" : "✓ 当前阶梯已读"),
            inProg && el("span", { className: "prog-pill" }, "阅读中 " + st.pct + "%"),
            c.cover
              ? el("img", { className: "cover", src: c.cover, alt: c.titleZh, loading: "lazy" })
              : el("div", { className: "cover-fallback" },
                  el("div", { style: { fontSize: "12px", opacity: 0.78, letterSpacing: "0.08em" } }, "ESSAY · " + c.num),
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
                el("span", { className: "aid-tag", style: doneLv1 ? { background: "rgba(22,163,74,0.14)", color: "#16a34a", fontWeight: "700" } : { background: C.bg, border: "1px solid " + C.line, color: C.muted } }, (doneLv1 ? "✓ " : "") + (isIpadPwa ? "Lv.1 " + c.lv1Words + "词" : "🌱Lv.1 初一(" + c.lv1Words + "词)")),
                el("span", { className: "aid-tag", style: doneLv2 ? { background: "rgba(22,163,74,0.14)", color: "#16a34a", fontWeight: "700" } : { background: C.bg, border: "1px solid " + C.line, color: C.muted } }, (doneLv2 ? "✓ " : "") + (isIpadPwa ? "Lv.2 " + c.lv2Words + "词" : "🌿Lv.2 初三(" + c.lv2Words + "词)")),
                el("span", { className: "aid-tag", style: doneLv3 ? { background: "rgba(22,163,74,0.14)", color: "#16a34a", fontWeight: "700" } : { background: C.bg, border: "1px solid " + C.line, color: C.muted } }, (doneLv3 ? "✓ " : "") + (isIpadPwa ? "Lv.3 " + c.wordCount + "词" : "🌳Lv.3 原版(" + c.wordCount + "词)"))
              ),
              !isIpadPwa && c.previewChapters.length > 0 && el("div", { className: "chapters", style: { borderTop: "1px solid " + C.line, color: C.sub } },
                c.previewChapters.map((ch) => el("div", null, "▸ " + ch))
              )
            )
          );
        })
      )
    );
  }

  renderGridOnly();
  if (isIpadPwa) {
    root.appendChild(el("div", { className: "wrap ipad-home-wrap" }, hero, ipadResumeBanner, ipadShelfControls, gridHost));
  } else {
    root.appendChild(el("div", { className: "wrap" }, hero, appResumeStrip, stageSelector, coachBar, dash, filterBar, gridHost));
  }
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
