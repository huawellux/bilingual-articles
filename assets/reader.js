(function () {
  "use strict";

  const PREF_KEY = "bilingual_reader_prefs_v1";
  const VOCAB_KEY = "bilingual_vocab_book_v1";
  const READ_KEY = "bilingual_read_progress_v1";
  const SPEEDS = [0.75, 0.9, 1.0, 1.2];

  const BAD_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|hysterical|deranged|pipe organ|princess)/i;
  const GOOD_VOICES = [
    /^samantha$/i,
    /google us english/i,
    /microsoft (aria|jenny|guy|ana|christopher).*online|natural/i,
    /^(ava|allison|aaron|nicky|alex|evan|zoe|tom|karen|daniel)\b/i,
    /enhanced|premium|natural/i
  ];

  // ---------- Storage Helpers ----------
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  function loadVocabBook() {
    const arr = readJson(VOCAB_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }
  function saveVocabBook(arr) {
    writeJson(VOCAB_KEY, arr);
  }
  function loadReadMap() {
    const obj = readJson(READ_KEY, {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveReadMap(obj) {
    writeJson(READ_KEY, obj);
  }

  // ---------- Pronunciation Engine ----------
  let currentAudio = null;
  const audioUrlCache = new Map();

  function pickNaturalVoice() {
    if (typeof window === "undefined" || !window.speechSynthesis) return null;
    const voices = (window.speechSynthesis.getVoices() || []).filter((v) => !BAD_VOICES.test(v.name || ""));
    const enUs = voices.filter((v) => /^en[-_]US$/i.test(v.lang || ""));
    const enAll = voices.filter((v) => /^en\b/i.test(v.lang || ""));
    for (const re of GOOD_VOICES) {
      const hit = enUs.find((v) => re.test(v.name || ""));
      if (hit) return hit;
    }
    for (const re of GOOD_VOICES) {
      const hit = enAll.find((v) => re.test(v.name || ""));
      if (hit) return hit;
    }
    return enUs.find((v) => v.localService) || enUs[0] || enAll[0] || null;
  }

  function speakTTSOnce(text, rate, onEnd, onError) {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      if (onError) onError();
      return false;
    }
    try {
      const s = window.speechSynthesis;
      s.resume();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate || 0.95;
      u.pitch = 1;
      u.volume = 1;
      const v = pickNaturalVoice();
      if (v) u.voice = v;
      if (onEnd) u.onend = onEnd;
      if (onError) u.onerror = onError;
      s.speak(u);
      s.resume();
      return true;
    } catch {
      if (onError) onError();
      return false;
    }
  }

  function stopWordAudio() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch {}
      currentAudio = null;
    }
  }

  function playWord(word, onUnavailable) {
    const clean = String(word || "").trim();
    if (!clean) return false;
    stopWordAudio();
    if (typeof window !== "undefined" && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    if (typeof Audio !== "undefined") {
      try {
        const url = audioUrlCache.get(clean) || ("https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(clean) + "&type=2");
        audioUrlCache.set(clean, url);
        const audio = new Audio(url);
        audio.preload = "auto";
        currentAudio = audio;
        let fell = false;
        const fallback = () => {
          if (fell) return;
          fell = true;
          if (!speakTTSOnce(clean, 0.95) && onUnavailable) onUnavailable();
        };
        audio.onerror = fallback;
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(fallback);
        return true;
      } catch {
        return speakTTSOnce(clean, 0.95, null, onUnavailable);
      }
    }
    return speakTTSOnce(clean, 0.95, null, onUnavailable);
  }

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "style" && typeof v === "object") Object.assign(node.style, v);
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (v !== false && v != null) node.setAttribute(k === "className" ? "class" : k, String(v));
      }
    }
    for (const ch of children.flat()) {
      if (ch == null || ch === false) continue;
      node.appendChild(typeof ch === "string" || typeof ch === "number" ? document.createTextNode(String(ch)) : ch);
    }
    return node;
  }

  // ---------- Shared Vocab Notebook & Flashcard Modal ----------
  function createVocabModalController(getThemeFn, onChangeFn) {
    const mState = {
      open: false,
      tab: "list", // "list" | "quiz"
      filter: "all", // "all" | "learning" | "mastered"
      quizIdx: 0,
      quizFlipped: false,
      quizDeck: []
    };

    function exportCsv() {
      const items = loadVocabBook();
      if (!items.length) return;
      const esc = (s) => '"' + String(s || "").replace(/"/g, '""') + '"';
      const rows = [["Word", "IPA", "POS", "Meaning", "Example", "Article", "Status"].map(esc).join(",")];
      items.forEach((it) => {
        rows.push([
          it.word,
          it.ipa ? "/" + it.ipa + "/" : "",
          it.pos || "",
          it.zh || "",
          it.example || "",
          it.articleTitle || "",
          it.mastered ? "已掌握" : "待巩固"
        ].map(esc).join(","));
      });
      const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "my-english-vocab-book.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function startQuiz() {
      const all = loadVocabBook();
      const pending = all.filter((x) => !x.mastered);
      mState.quizDeck = (pending.length ? pending : all).slice();
      // Shuffle lightly
      for (let i = mState.quizDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mState.quizDeck[i], mState.quizDeck[j]] = [mState.quizDeck[j], mState.quizDeck[i]];
      }
      mState.quizIdx = 0;
      mState.quizFlipped = false;
      mState.tab = "quiz";
      if (mState.quizDeck[0]) playWord(mState.quizDeck[0].word);
      renderModal();
    }

    function renderModal() {
      let host = document.getElementById("vocab-modal-host");
      if (!mState.open) {
        if (host) host.remove();
        return;
      }
      if (!host) {
        host = document.createElement("div");
        host.id = "vocab-modal-host";
        document.body.appendChild(host);
      }
      host.innerHTML = "";
      const { dark, C } = getThemeFn();
      const items = loadVocabBook();
      const masteredCount = items.filter((x) => x.mastered).length;
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };

      const makeTabBtn = (active, label, onClick) =>
        el("button", {
          type: "button",
          className: "btn",
          style: {
            background: active ? C.accent : C.btnBg,
            color: active ? C.accentText : C.text,
            border: "1px solid " + (active ? C.accent : C.btnBd),
            fontWeight: active ? "700" : "400"
          },
          onClick
        }, label);

      let bodyContent;
      if (!items.length) {
        bodyContent = el(
          "div",
          { style: { textAlign: "center", padding: "42px 16px", color: C.sub } },
          el("div", { style: { fontSize: "34px", marginBottom: "10px" } }, "⭐"),
          el("div", { style: { fontSize: "16px", fontWeight: "600", color: C.text, marginBottom: "6px" } }, "生词本还是空的"),
          el("div", { style: { fontSize: "14px" } }, "阅读文章时点击任意英文单词，再点「☆ 加入生词本」，就能连同原文例句一起收录进来，随时用闪卡复习！")
        );
      } else if (mState.tab === "list") {
        const filtered = items.filter((x) =>
          mState.filter === "all" ? true : mState.filter === "mastered" ? x.mastered : !x.mastered
        );
        bodyContent = el(
          "div",
          null,
          el(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "12px" } },
            el(
              "div",
              { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
              makeTabBtn(mState.filter === "all", "全部 (" + items.length + ")", () => { mState.filter = "all"; renderModal(); }),
              makeTabBtn(mState.filter === "learning", "待巩固 (" + (items.length - masteredCount) + ")", () => { mState.filter = "learning"; renderModal(); }),
              makeTabBtn(mState.filter === "mastered", "已掌握 (" + masteredCount + ")", () => { mState.filter = "mastered"; renderModal(); })
            ),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: exportCsv }, "⬇ 导出 CSV / Anki")
          ),
          filtered.length === 0
            ? el("div", { style: { textAlign: "center", padding: "30px", color: C.muted } }, "当前分类下暂无单词。")
            : filtered.map((it) =>
                el(
                  "div",
                  { className: "nb-item", style: { background: C.card, border: "1px solid " + C.line } },
                  el(
                    "div",
                    { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
                    el(
                      "div",
                      null,
                      el("b", { style: { fontSize: "17px", color: dark ? C.hlText : C.text } }, it.word),
                      it.ipa && el("span", { style: { color: C.muted, marginLeft: "6px", fontSize: "13.5px" } }, "/" + it.ipa + "/"),
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "1px 7px", fontSize: "12px", marginLeft: "6px" }, onClick: () => playWord(it.word) }, "🔊")
                    ),
                    el(
                      "div",
                      { style: { display: "flex", gap: "6px" } },
                      el(
                        "button",
                        {
                          type: "button",
                          className: "btn",
                          style: {
                            ...btnStyle,
                            padding: "3px 9px",
                            fontSize: "12px",
                            background: it.mastered ? "#16a34a" : C.btnBg,
                            color: it.mastered ? "#fff" : C.text,
                            borderColor: it.mastered ? "#16a34a" : C.btnBd
                          },
                          onClick: () => {
                            const cur = loadVocabBook();
                            const target = cur.find((x) => x.word.toLowerCase() === it.word.toLowerCase());
                            if (target) target.mastered = !target.mastered;
                            saveVocabBook(cur);
                            if (onChangeFn) onChangeFn();
                            renderModal();
                          }
                        },
                        it.mastered ? "✓ 已掌握" : "标为已掌握"
                      ),
                      el(
                        "button",
                        {
                          type: "button",
                          className: "btn",
                          style: { ...btnStyle, padding: "3px 8px", fontSize: "12px", color: C.muted },
                          onClick: () => {
                            const cur = loadVocabBook().filter((x) => x.word.toLowerCase() !== it.word.toLowerCase());
                            saveVocabBook(cur);
                            if (onChangeFn) onChangeFn();
                            renderModal();
                          }
                        },
                        "移出"
                      )
                    )
                  ),
                  (it.pos || it.zh) &&
                    el("div", { style: { marginTop: "6px", fontSize: "14.5px", color: C.text } },
                      it.pos && el("span", { style: { color: C.pos, marginRight: "6px" } }, it.pos),
                      it.zh || ""
                    ),
                  it.example &&
                    el("div", { style: { marginTop: "6px", fontSize: "13px", color: C.sub, fontStyle: "italic" } }, "例句：" + it.example),
                  it.articleTitle &&
                    el("div", { style: { marginTop: "4px", fontSize: "12px", color: C.muted } }, "来源：第 " + (it.articleNum || "") + " 篇《" + it.articleTitle + "》")
                )
              )
        );
      } else {
        // Flashcard Quiz Tab
        const deck = mState.quizDeck;
        if (!deck.length || mState.quizIdx >= deck.length) {
          bodyContent = el(
            "div",
            { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
            el("div", { style: { fontSize: "38px" } }, "🎉"),
            el("div", { style: { fontSize: "19px", fontWeight: "700", color: C.text } }, "本轮闪卡复习完成！"),
            el("div", { style: { fontSize: "14px", color: C.sub } }, "坚持隔天再刷一轮，生词就能真正变成你的长期词汇量。"),
            el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600", padding: "8px 18px" }, onClick: startQuiz }, "再来一轮测验")
          );
        } else {
          const card = deck[mState.quizIdx];
          const nextCard = (markMastered) => {
            const cur = loadVocabBook();
            const target = cur.find((x) => x.word.toLowerCase() === card.word.toLowerCase());
            if (target) target.mastered = markMastered;
            saveVocabBook(cur);
            if (onChangeFn) onChangeFn();
            mState.quizIdx += 1;
            mState.quizFlipped = false;
            if (mState.quizDeck[mState.quizIdx]) {
              playWord(mState.quizDeck[mState.quizIdx].word);
            }
            renderModal();
          };
          bodyContent = el(
            "div",
            null,
            el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px", textAlign: "center" } },
              "进度：" + (mState.quizIdx + 1) + " / " + deck.length + "（先听发音、看原句回忆中文，再翻面核对）"
            ),
            el(
              "div",
              { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
              el("div", { style: { fontSize: "30px", fontWeight: "800", color: dark ? C.hlText : C.text } }, card.word),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(card.word) }, "🔊 再听一遍美音"),
              card.example &&
                el("div", { className: "flashcard-example", style: { background: C.bg, border: "1px solid " + C.line, color: C.sub } }, card.example),
              !mState.quizFlipped
                ? el("button", {
                    type: "button",
                    className: "btn",
                    style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "9px 22px", fontSize: "14.5px", marginTop: "6px" },
                    onClick: () => { mState.quizFlipped = true; renderModal(); }
                  }, "翻面看释义")
                : el(
                    "div",
                    { style: { width: "100%", borderTop: "1px dashed " + C.line, paddingTop: "14px", marginTop: "6px" } },
                    card.ipa && el("div", { style: { color: C.muted, fontSize: "14px", marginBottom: "4px" } }, "美式音标 /" + card.ipa + "/"),
                    el("div", { style: { fontSize: "18px", fontWeight: "600", color: C.text, marginBottom: "14px" } },
                      card.pos && el("span", { style: { color: C.pos, marginRight: "6px" } }, card.pos),
                      card.zh || "（无内嵌中文释义，可结合例句回忆）"
                    ),
                    el(
                      "div",
                      { style: { display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" } },
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "8px 18px" }, onClick: () => nextCard(false) }, "😅 还需巩固"),
                      el("button", { type: "button", className: "btn", style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "8px 20px" }, onClick: () => nextCard(true) }, "✅ 已掌握，下一张")
                    )
                  )
            )
          );
        }
      }

      const panel = el(
        "div",
        { className: "modal-panel", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        el(
          "div",
          { className: "modal-head", style: { borderBottom: "1px solid " + C.line } },
          el("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" } },
            el("b", { style: { fontSize: "16px" } }, "⭐ 我的全站生词本（" + masteredCount + "/" + items.length + " 已掌握）"),
            makeTabBtn(mState.tab === "list", "生词列表", () => { mState.tab = "list"; renderModal(); }),
            makeTabBtn(mState.tab === "quiz", "闪卡自测", startQuiz)
          ),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { mState.open = false; renderModal(); } }, "✕ 关闭")
        ),
        el("div", { className: "modal-body" }, bodyContent)
      );

      host.appendChild(
        el(
          "div",
          {
            className: "modal-backdrop",
            onClick: (e) => {
              if (e.target === e.currentTarget) {
                mState.open = false;
                renderModal();
              }
            }
          },
          panel
        )
      );
    }

    return {
      open(tab) {
        mState.open = true;
        if (tab === "quiz") startQuiz();
        else { mState.tab = "list"; renderModal(); }
      },
      close() {
        if (!mState.open) return;
        mState.open = false;
        renderModal();
      },
      isOpen() { return mState.open; }
    };
  }

  window.BilingualShared = {
    PREF_KEY,
    VOCAB_KEY,
    READ_KEY,
    readJson,
    writeJson,
    loadVocabBook,
    saveVocabBook,
    loadReadMap,
    saveReadMap,
    playWord,
    createVocabModalController
  };

  // ---------- Article Reader Mount ----------
  window.initBilingualReader = function (cfg) {
    const { P, G, IRR, COVER, META, TOKEN_MIN_LEN } = cfg;

    function parse(v) {
      const [ipa, pos, zh] = v.split("|");
      return { ipa, pos, zh };
    }

    function lookup(raw) {
      const w = raw.toLowerCase().replace(/[’']s$/, "");
      const has = (k) => {
        if (G[k]) return k;
        const u = k.toUpperCase();
        if (G[u]) return u;
        return null;
      };
      if (has(w)) return has(w);
      if (IRR[w] && has(IRR[w])) return has(IRR[w]);
      const cands = [];
      if (w.endsWith("ies")) cands.push(w.slice(0, -3) + "y");
      if (w.endsWith("ied")) cands.push(w.slice(0, -3) + "y");
      if (w.endsWith("es")) cands.push(w.slice(0, -2));
      if (w.endsWith("s")) cands.push(w.slice(0, -1));
      if (w.endsWith("ed")) {
        cands.push(w.slice(0, -2), w.slice(0, -1));
        if (/(.)\1ed$/.test(w)) cands.push(w.slice(0, -3));
      }
      if (w.endsWith("ing")) {
        cands.push(w.slice(0, -3), w.slice(0, -3) + "e");
        if (/(.)\1ing$/.test(w)) cands.push(w.slice(0, -4));
      }
      if (w.endsWith("ly")) cands.push(w.slice(0, -2));
      if (w.endsWith("ment")) cands.push(w.slice(0, -4));
      if (w.endsWith("tion")) cands.push(w.slice(0, -4) + "e", w.slice(0, -4));
      for (const c of cands) if (has(c)) return has(c);
      return null;
    }

    function extractSentence(text, word) {
      const sents = String(text || "").split(/(?<=[.!?])\s+/);
      const re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      const hit = sents.find((s) => re.test(s));
      const chosen = (hit || text || "").trim();
      return chosen.length > 220 ? chosen.slice(0, 217) + "..." : chosen;
    }

    // Build TOC and count English words
    const TOC = [];
    let enWordCount = 0;
    P.forEach(([kind, en, zh], idx) => {
      if (kind !== "img") {
        const words = String(en || "").match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g);
        if (words) enWordCount += words.length;
      }
      if (kind === "h" || kind === "h3") {
        TOC.push({ id: "sec-" + idx, row: idx, level: kind === "h3" ? 3 : 2, zh, en });
      }
    });

    const usedWords = (() => {
      const m = new Map();
      P.forEach(([k, en]) => {
        if (k === "img") return;
        en.split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/).forEach((t) => {
          if (t.length >= (TOKEN_MIN_LEN || 2)) {
            const key = lookup(t);
            if (key) m.set(key, (m.get(key) || 0) + 1);
          }
        });
      });
      return Array.from(m.keys()).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    })();

    const saved = readJson(PREF_KEY, {});
    const state = {
      view: ["both", "blind", "en", "zh"].includes(saved.view) ? saved.view : "both",
      hl: typeof saved.hl === "boolean" ? saved.hl : true,
      fs: typeof saved.fs === "number" && saved.fs >= 14 && saved.fs <= 28 ? saved.fs : 19,
      mode: ["light", "dark", "auto"].includes(saved.mode) ? saved.mode : "auto",
      tocOpenDesktop: typeof saved.tocOpenDesktop === "boolean" ? saved.tocOpenDesktop : true,
      rate: SPEEDS.includes(saved.rate) ? saved.rate : 0.9,
      drawerOpen: false,
      activeSec: TOC.length ? TOC[0].id : "top-start",
      ttsUnavailable: false,
      pop: null, // { word, key, row, enText, dictInfo, dictLoading }
      revealedRows: new Set(),
      speakRow: null,
      speakMode: null // null | "single" | "loop" | "continuous"
    };

    const onlineDictCache = new Map();
    let speakSessionId = 0;
    let loopTimer = 0;

    function persist() {
      writeJson(PREF_KEY, {
        view: state.view,
        hl: state.hl,
        fs: state.fs,
        mode: state.mode,
        tocOpenDesktop: state.tocOpenDesktop,
        rate: state.rate
      });
    }

    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    if (mql && mql.addEventListener) {
      mql.addEventListener("change", () => { if (state.mode === "auto") render(); });
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const s = window.speechSynthesis;
      const refresh = () => { s.getVoices(); };
      refresh();
      if (s.addEventListener) s.addEventListener("voiceschanged", refresh);
    }

    function getTheme() {
      const sysDark = !!(mql && mql.matches);
      const dark = state.mode === "dark" || (state.mode === "auto" && sysDark);
      return {
        dark,
        C: dark
          ? {
              bg: "#121417",
              text: "#e8eaed",
              sub: "#b4bac2",
              muted: "#9aa0a6",
              zh: "#d0dae6",
              line: "#262b31",
              bar: "rgba(18,20,23,0.93)",
              btnBg: "#1e2228",
              btnBd: "#343a42",
              card: "#191d22",
              hlText: "#ffd666",
              hlBg: "rgba(255,200,60,0.18)",
              hlLine: "#ffc53d",
              pos: "#ffb74d",
              link: "#8ab4f8",
              sheet: "#1f242b",
              accent: "#8ab4f8",
              accentText: "#0b1a33",
              tocBg: "#171a1f",
              tocActiveBg: "rgba(138,180,248,0.14)",
              hoverBg: "rgba(255,255,255,0.08)",
              speakBg: "rgba(138,180,248,0.10)"
            }
          : {
              bg: "#ffffff",
              text: "#1f2328",
              sub: "#525860",
              muted: "#6b7280",
              zh: "#2c3e50",
              line: "#eceff2",
              bar: "rgba(255,255,255,0.94)",
              btnBg: "#ffffff",
              btnBd: "#d0d7de",
              card: "#f8fafc",
              hlText: "#5c3d00",
              hlBg: "#fff1b8",
              hlLine: "#d4a106",
              pos: "#a05a00",
              link: "#1a5fd0",
              sheet: "#ffffff",
              accent: "#1a73e8",
              accentText: "#ffffff",
              tocBg: "#f8f9fb",
              tocActiveBg: "rgba(26,115,232,0.10)",
              hoverBg: "rgba(0,0,0,0.06)",
              speakBg: "rgba(26,115,232,0.07)"
            }
      };
    }

    // ---------- Paragraph & Continuous TTS Engine ----------
    function stopReading(shouldRender) {
      speakSessionId += 1;
      clearTimeout(loopTimer);
      loopTimer = 0;
      stopWordAudio();
      if (typeof window !== "undefined" && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
      state.speakRow = null;
      state.speakMode = null;
      if (shouldRender) render();
    }

    function splitSentences(text) {
      const clean = String(text || "").replace(/\s+/g, " ").trim();
      if (!clean) return [];
      const chunks = clean.match(/[^.!?]+[.!?]*\s*/g) || [clean];
      // Merge tiny chunks so cadence stays natural
      const merged = [];
      for (const c of chunks) {
        const s = c.trim();
        if (!s) continue;
        if (merged.length && (merged[merged.length - 1].length + s.length < 140)) {
          merged[merged.length - 1] += " " + s;
        } else {
          merged.push(s);
        }
      }
      return merged;
    }

    function readParagraph(rowIdx, mode) {
      if (typeof window === "undefined" || !window.speechSynthesis) {
        state.ttsUnavailable = true;
        render();
        return;
      }
      // Advance past non-text rows
      while (rowIdx < P.length && P[rowIdx][0] === "img") rowIdx++;
      if (rowIdx >= P.length) {
        stopReading(true);
        return;
      }

      speakSessionId += 1;
      const mySession = speakSessionId;
      clearTimeout(loopTimer);
      stopWordAudio();
      try { window.speechSynthesis.cancel(); } catch {}

      state.speakRow = rowIdx;
      state.speakMode = mode;
      render();

      const rowNode = document.getElementById("row-" + rowIdx);
      if (rowNode && mode === "continuous") {
        rowNode.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      const chunks = splitSentences(P[rowIdx][1]);
      let ci = 0;

      function nextChunk() {
        if (mySession !== speakSessionId) return;
        if (ci >= chunks.length) {
          if (mode === "loop") {
            loopTimer = setTimeout(() => {
              if (mySession === speakSessionId) readParagraph(rowIdx, "loop");
            }, 1200);
          } else if (mode === "continuous") {
            loopTimer = setTimeout(() => {
              if (mySession === speakSessionId) readParagraph(rowIdx + 1, "continuous");
            }, 450);
          } else {
            state.speakRow = null;
            state.speakMode = null;
            render();
          }
          return;
        }
        const chunk = chunks[ci++];
        speakTTSOnce(
          chunk,
          state.rate,
          () => { if (mySession === speakSessionId) nextChunk(); },
          () => { if (mySession === speakSessionId) stopReading(true); }
        );
      }
      nextChunk();
    }

    window.addEventListener("beforeunload", () => stopReading(false));

    // ---------- Vocab Notebook Helper ----------
    function isWordSaved(word) {
      const w = String(word || "").toLowerCase();
      return loadVocabBook().some((x) => x.word.toLowerCase() === w);
    }

    function toggleSaveWord(entry) {
      const cur = loadVocabBook();
      const idx = cur.findIndex((x) => x.word.toLowerCase() === entry.word.toLowerCase());
      if (idx >= 0) {
        cur.splice(idx, 1);
      } else {
        cur.unshift({
          word: entry.word,
          ipa: entry.ipa || "",
          pos: entry.pos || "",
          zh: entry.zh || "",
          example: entry.example || "",
          articleNum: META.num,
          articleTitle: META.titleZh,
          addedAt: Date.now(),
          mastered: false
        });
      }
      saveVocabBook(cur);
      render();
    }

    function fetchOnlineDef(word) {
      const lw = word.toLowerCase();
      if (onlineDictCache.has(lw)) {
        if (state.pop && state.pop.word.toLowerCase() === lw) {
          state.pop.dictInfo = onlineDictCache.get(lw);
          state.pop.dictLoading = false;
          render();
        }
        return;
      }
      fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(lw))
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          let info = null;
          if (Array.isArray(data) && data[0]) {
            const first = data[0];
            const ph = first.phonetic || (first.phonetics || []).find((p) => p.text)?.text || "";
            const m = (first.meanings || [])[0];
            const pos = m?.partOfSpeech || "";
            const def = m?.definitions?.[0]?.definition || "";
            if (ph || def) info = { ipa: ph.replace(/^\/|\/$/g, ""), pos, def };
          }
          onlineDictCache.set(lw, info);
          if (state.pop && state.pop.word.toLowerCase() === lw) {
            state.pop.dictInfo = info;
            state.pop.dictLoading = false;
            render();
          }
        })
        .catch(() => {
          onlineDictCache.set(lw, null);
          if (state.pop && state.pop.word.toLowerCase() === lw) {
            state.pop.dictLoading = false;
            render();
          }
        });
    }

    const vocabModal = createVocabModalController(getTheme, () => render());

    function handleWordClick(tok, key, rowIdx, enText) {
      stopReading(false);
      const cleanWord = tok.replace(/[’']s$/, "");
      const speakTarget = key || cleanWord;
      playWord(speakTarget, () => { state.ttsUnavailable = true; render(); });
      state.pop = {
        word: cleanWord,
        key: key || null,
        row: rowIdx,
        enText,
        dictInfo: null,
        dictLoading: !key
      };
      render();
      if (!key) fetchOnlineDef(cleanWord);
    }

    function renderEnNodes(en, row, dark, C) {
      return en.split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/).map((tok) => {
        if (!/[A-Za-z]/.test(tok)) return el("span", null, tok);
        const k = tok.length >= (TOKEN_MIN_LEN || 2) ? lookup(tok) : null;
        if (!k) {
          // Every word is clickable for pronunciation & quick lookup
          return el(
            "span",
            {
              className: "w-plain",
              title: "点击朗读发音",
              onClick: () => handleWordClick(tok, null, row, en)
            },
            tok
          );
        }
        const st = state.hl
          ? {
              cursor: "pointer",
              color: C.hlText,
              background: C.hlBg,
              borderBottom: "2px solid " + C.hlLine,
              borderRadius: "3px",
              padding: "0 2px",
              fontWeight: dark ? "500" : "400"
            }
          : {
              cursor: "pointer",
              borderBottom: "1px dashed " + C.hlLine
            };
        return el(
          "span",
          {
            style: st,
            onClick: () => handleWordClick(tok, k, row, en)
          },
          tok
        );
      });
    }

    function jumpTo(id) {
      state.drawerOpen = false;
      updateDrawerVisuals();
      if (id === "top-start") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function buildTocContent(C, isDrawer) {
      const useEnTitle = state.view === "en";
      const items = [
        el(
          "a",
          {
            className: "toc-item",
            "data-toc-id": "top-start",
            href: "#top-start",
            style: { color: C.sub },
            onClick: (e) => { e.preventDefault(); jumpTo("top-start"); }
          },
          useEnTitle ? "Introduction" : "开篇导言"
        ),
        ...TOC.map((item) =>
          el(
            "a",
            {
              className: "toc-item" + (item.level === 3 ? " lvl-3" : ""),
              "data-toc-id": item.id,
              href: "#" + item.id,
              style: { color: C.sub },
              onClick: (e) => { e.preventDefault(); jumpTo(item.id); }
            },
            useEnTitle ? item.en : item.zh
          )
        ),
        el(
          "a",
          {
            className: "toc-item",
            "data-toc-id": "vocab",
            href: "#vocab",
            style: { color: C.sub, marginTop: "4px" },
            onClick: (e) => { e.preventDefault(); jumpTo("vocab"); }
          },
          (useEnTitle ? "Vocabulary" : "文末词汇表") + "（" + usedWords.length + "）"
        )
      ];

      return [
        el(
          "div",
          { className: "toc-header", style: { borderBottom: "1px solid " + C.line, color: C.text } },
          el("span", null, "章节导航" + (TOC.length ? "（" + TOC.length + "）" : "")),
          el(
            "button",
            {
              type: "button",
              className: "btn",
              style: { padding: "2px 7px", fontSize: "12px", border: "1px solid " + C.btnBd, background: C.btnBg, color: C.muted },
              onClick: () => {
                if (isDrawer) {
                  state.drawerOpen = false;
                  updateDrawerVisuals();
                } else {
                  state.tocOpenDesktop = false;
                  persist();
                  render();
                }
              }
            },
            isDrawer ? "✕" : "收起"
          )
        ),
        el("nav", { className: "toc-list", "aria-label": "章节目录" }, items),
        el(
          "div",
          { className: "toc-footer", style: { borderTop: "1px solid " + C.line } },
          el("a", { className: "toc-foot-link", href: "index.html", style: { color: C.link, background: C.card } }, "📚 全部文章"),
          el(
            "a",
            {
              className: "toc-foot-link",
              href: "#top-start",
              style: { color: C.sub, background: C.card },
              onClick: (e) => { e.preventDefault(); jumpTo("top-start"); }
            },
            "↑ 回顶部"
          )
        )
      ];
    }

    function updateDrawerVisuals() {
      const bd = document.getElementById("drawer-backdrop");
      const dr = document.getElementById("toc-drawer");
      if (bd) bd.classList.toggle("open", state.drawerOpen);
      if (dr) dr.classList.toggle("open", state.drawerOpen);
    }

    function updateScrollSpyAndProgress() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      const bar = document.getElementById("progress-bar");
      if (bar) bar.style.width = pct.toFixed(1) + "%";

      const topFab = document.getElementById("fab-top");
      if (topFab) topFab.classList.toggle("hidden", scrollTop < 320);

      const targets = ["top-start", ...TOC.map((t) => t.id), "vocab"];
      let current = targets[0];
      const offset = 125;
      for (const id of targets) {
        const node = document.getElementById(id);
        if (!node) continue;
        if (node.getBoundingClientRect().top <= offset) current = id;
        else break;
      }
      if (scrollTop + window.innerHeight >= doc.scrollHeight - 40) current = "vocab";
      state.activeSec = current;
      const { C } = getTheme();
      document.querySelectorAll("[data-toc-id]").forEach((a) => {
        const isActive = a.getAttribute("data-toc-id") === current;
        a.style.background = isActive ? C.tocActiveBg : "transparent";
        a.style.color = isActive ? C.accent : C.sub;
        a.style.borderLeftColor = isActive ? C.accent : "transparent";
        a.style.fontWeight = isActive ? "600" : "400";
      });
    }

    let scrollRaf = 0;
    window.addEventListener("scroll", () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateScrollSpyAndProgress();
      });
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (vocabModal.isOpen()) { vocabModal.close(); return; }
        if (state.drawerOpen) { state.drawerOpen = false; updateDrawerVisuals(); return; }
        if (state.pop) { state.pop = null; render(); }
      }
    });

    function toggleToc() {
      if (window.innerWidth >= 1180) {
        state.tocOpenDesktop = !state.tocOpenDesktop;
        persist();
        render();
      } else {
        state.drawerOpen = !state.drawerOpen;
        updateDrawerVisuals();
      }
    }

    function render() {
      const { dark, C } = getTheme();
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
      document.documentElement.style.setProperty("--accent", C.accent);
      document.documentElement.style.setProperty("--hover-bg", C.hoverBg);
      document.documentElement.style.setProperty("--speak-bg", C.speakBg);
      document.body.style.background = C.bg;
      document.body.style.color = C.text;
      document.body.style.fontSize = state.fs + "px";

      const bar = document.getElementById("progress-bar");
      if (bar) bar.style.background = C.accent;

      const app = document.getElementById("app");
      app.innerHTML = "";

      const showEn = state.view !== "zh";
      const showZh = state.view !== "en";
      const isBlind = state.view === "blind";
      const vocabCount = loadVocabBook().length;
      const readMap = loadReadMap();
      const isFinished = !!readMap[META.file];

      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const makeSeg = (active, label, onClick) =>
        el("button", {
          type: "button",
          className: "btn",
          style: {
            background: active ? C.accent : C.btnBg,
            color: active ? C.accentText : C.text,
            fontWeight: active ? "700" : "400"
          },
          onClick
        }, label);

      const sidebar = el(
        "aside",
        {
          className: "toc-sidebar" + (state.tocOpenDesktop ? "" : " collapsed"),
          style: { background: C.tocBg, border: "1px solid " + C.line }
        },
        ...buildTocContent(C, false)
      );

      const backdrop = el("div", {
        id: "drawer-backdrop",
        className: "drawer-backdrop" + (state.drawerOpen ? " open" : ""),
        onClick: () => { state.drawerOpen = false; updateDrawerVisuals(); }
      });
      const drawer = el(
        "aside",
        {
          id: "toc-drawer",
          className: "toc-drawer" + (state.drawerOpen ? " open" : ""),
          style: { background: C.tocBg, borderRight: "1px solid " + C.line }
        },
        ...buildTocContent(C, true)
      );

      const main = el("main", { className: "main-col", id: "top-start" });

      // Top breadcrumb
      main.appendChild(
        el(
          "div",
          { className: "top-crumb" },
          el("a", { href: "index.html", style: { color: C.link, textDecoration: "none", fontWeight: "500" } }, "← 返回总目录"),
          el(
            "div",
            { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" } },
            el("span", { className: "crumb-badge", style: { background: C.card, color: C.sub, border: "1px solid " + C.line } },
              "第 " + META.num + " / " + META.totalCount + " 篇 · 约 " + enWordCount.toLocaleString() + " 英文词"
            ),
            isFinished && el("span", { className: "crumb-badge", style: { background: "rgba(22,163,74,0.14)", color: "#16a34a" } }, "✓ 已读完")
          )
        )
      );

      if (showZh) {
        main.appendChild(
          el("h1", { style: { fontSize: "28px", lineHeight: "1.35", margin: "6px 0 4px", color: C.text } }, META.titleZh)
        );
      }

      if (showEn) {
        main.appendChild(
          el("div", {
            style: {
              fontSize: state.view === "en" ? "27px" : "17.5px",
              fontWeight: state.view === "en" ? "700" : "400",
              margin: state.view === "en" ? "6px 0 4px" : "0 0 2px",
              color: state.view === "en" ? C.text : C.sub,
              lineHeight: "1.4"
            }
          }, META.titleEn)
        );
      }

      main.appendChild(
        el("div", { style: { fontSize: "13.5px", color: C.muted, margin: "6px 0 12px" } },
          META.metaAuthor,
          META.origUrl && el("a", { style: { color: C.link }, href: META.origUrl, target: "_blank", rel: "noreferrer" }, META.linkText)
        )
      );

      // Sticky Toolbar
      const isPlayingAll = state.speakMode === "continuous";
      const toolbar = el(
        "div",
        { className: "toolbar", style: { background: C.bar, borderBottom: "1px solid " + C.line } },
        el("button", { type: "button", className: "btn", style: { ...btnStyle, fontWeight: "600" }, onClick: toggleToc, title: "展开或收起章节快速导航" }, "☰ 目录"),
        el(
          "span",
          { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
          makeSeg(state.view === "both", "中英对照", () => { state.view = "both"; persist(); render(); }),
          makeSeg(state.view === "blind", "盲读(点看)", () => { state.view = "blind"; state.revealedRows.clear(); persist(); render(); }),
          makeSeg(state.view === "en", "纯英文", () => { state.view = "en"; persist(); render(); }),
          makeSeg(state.view === "zh", "纯中文", () => { state.view = "zh"; state.pop = null; persist(); render(); })
        ),
        isBlind && el(
          "button",
          {
            type: "button",
            className: "btn",
            style: btnStyle,
            onClick: () => {
              if (state.revealedRows.size > 0) state.revealedRows.clear();
              else P.forEach((_, idx) => state.revealedRows.add(idx));
              render();
            }
          },
          state.revealedRows.size > 0 ? "全部遮住" : "全部揭晓"
        ),
        showEn && el(
          "button",
          {
            type: "button",
            className: "btn",
            style: isPlayingAll
              ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" }
              : btnStyle,
            onClick: () => {
              if (state.speakMode) stopReading(true);
              else readParagraph(0, "continuous");
            },
            title: "逐段连续听读全文（自动滚屏高亮）"
          },
          state.speakMode ? "⏹ 停止朗读" : "▶ 全文连播"
        ),
        showEn && el(
          "button",
          {
            type: "button",
            className: "btn",
            style: btnStyle,
            title: "切换整段朗读与跟读语速",
            onClick: () => {
              const nextIdx = (SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length;
              state.rate = SPEEDS[nextIdx];
              persist();
              if (state.speakRow !== null) readParagraph(state.speakRow, state.speakMode);
              else render();
            }
          },
          state.rate + "x"
        ),
        el(
          "button",
          { type: "button", className: "btn", style: btnStyle, onClick: () => vocabModal.open("list"), title: "打开全站生词本与闪卡测验" },
          "⭐ 生词本" + (vocabCount ? "(" + vocabCount + ")" : "")
        ),
        el(
          "span",
          { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
          makeSeg(state.mode === "light", "浅", () => { state.mode = "light"; persist(); render(); }),
          makeSeg(state.mode === "dark", "深", () => { state.mode = "dark"; persist(); render(); }),
          makeSeg(state.mode === "auto", "自", () => { state.mode = "auto"; persist(); render(); })
        ),
        el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.fs = Math.max(14, state.fs - 1); persist(); render(); } }, "A−"),
        el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.fs = Math.min(28, state.fs + 1); persist(); render(); } }, "A+"),
        showEn && el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.hl = !state.hl; persist(); render(); } }, state.hl ? "隐藏高亮" : "高亮")
      );
      main.appendChild(toolbar);

      if (showEn) {
        const tip = isBlind
          ? "盲读训练中：先硬读英文理解句意，卡壳时点击右侧模糊译文核对；点击任意英文词可播真人美音并加入生词本；段尾 🔊/🔁 可整段慢速跟读。"
          : "学习提示：点击任意英文单词播标准美音并查词收藏；每段末尾 🔊 听整段、🔁 循环影子跟读；推荐切换「盲读(点看)」高效提分。";
        main.appendChild(el("div", { style: { fontSize: "12.5px", color: C.muted, margin: "4px 0 8px" } }, tip));
      }

      if (COVER && COVER.src) {
        main.appendChild(el("div", { className: "fig" }, el("img", { src: COVER.src, alt: COVER.alt || META.titleZh })));
      }

      // Paragraphs
      P.forEach(([kind, en, zh], i) => {
        if (kind === "img") {
          main.appendChild(el("div", { className: "fig" }, el("img", { src: en, alt: zh || "" })));
          return;
        }
        const isH = kind === "h";
        const isH3 = kind === "h3";
        const isSpeakingThis = state.speakRow === i;
        const rowStyle = {
          borderBottom: "1px solid " + C.line,
          ...(isH ? { fontWeight: "700", fontSize: state.fs + 3 + "px" } : {}),
          ...(isH3 ? { fontWeight: "700", fontSize: state.fs + 1.5 + "px" } : {}),
          ...(kind === "lead" ? { fontWeight: "600" } : {}),
          ...(kind === "li" ? { paddingLeft: "8px" } : {}),
          ...(kind === "cap" ? { fontStyle: "italic", color: C.sub, fontSize: state.fs - 2 + "px", textAlign: "right" } : {})
        };

        const isRevealed = !isBlind || state.revealedRows.has(i);
        const zhNode = showZh
          ? isBlind
            ? el(
                "div",
                {
                  className: "zh-mask-wrap " + (isRevealed ? "revealed" : "masked"),
                  style: { color: isH || isH3 ? C.text : C.zh },
                  title: isRevealed ? "点击重新隐藏译文" : "点击揭晓中文译文",
                  onClick: () => {
                    if (state.revealedRows.has(i)) state.revealedRows.delete(i);
                    else state.revealedRows.add(i);
                    render();
                  }
                },
                el("span", { className: "zh-text" }, kind === "li" ? "• " : "", zh),
                el("span", { className: "zh-mask-hint", style: { background: C.sheet, color: C.accent, border: "1px solid " + C.btnBd } }, "点击看译文")
              )
            : el("div", { style: { color: isH || isH3 ? C.text : C.zh } }, kind === "li" ? "• " : "", zh)
          : null;

        const paraTools = showEn
          ? el(
              "span",
              { className: "para-tools" },
              el(
                "button",
                {
                  type: "button",
                  className: "mini-btn",
                  title: isSpeakingThis && state.speakMode === "single" ? "停止朗读" : "朗读本段（" + state.rate + "x）",
                  onClick: (e) => {
                    e.stopPropagation();
                    if (isSpeakingThis && state.speakMode !== "loop") stopReading(true);
                    else readParagraph(i, "single");
                  }
                },
                isSpeakingThis && state.speakMode !== "loop" ? "⏹" : "🔊"
              ),
              el(
                "button",
                {
                  type: "button",
                  className: "mini-btn",
                  title: isSpeakingThis && state.speakMode === "loop" ? "停止循环跟读" : "循环朗读本段（影子跟读模式）",
                  style: isSpeakingThis && state.speakMode === "loop" ? { color: C.accent, fontWeight: "700" } : null,
                  onClick: (e) => {
                    e.stopPropagation();
                    if (isSpeakingThis && state.speakMode === "loop") stopReading(true);
                    else readParagraph(i, "loop");
                  }
                },
                isSpeakingThis && state.speakMode === "loop" ? "⏹循环" : "🔁"
              )
            )
          : null;

        const rowDiv = el(
          "div",
          {
            id: isH || isH3 ? "sec-" + i : "row-" + i,
            className: "row" + (showEn && showZh ? "" : " one") + (isH ? " is-head" : isH3 ? " is-h3" : "") + (isSpeakingThis ? " speaking" : ""),
            style: rowStyle
          },
          showEn && el("div", { className: "en-cell", id: isH || isH3 ? "row-" + i : null },
            kind === "li" ? el("span", { style: { color: C.muted } }, "• ") : null,
            renderEnNodes(en, i, dark, C),
            paraTools
          ),
          zhNode
        );
        main.appendChild(rowDiv);

        // Word lookup popup card
        if (showEn && state.pop && state.pop.row === i) {
          const hasGlossary = !!(state.pop.key && G[state.pop.key]);
          const d = hasGlossary ? parse(G[state.pop.key]) : null;
          const displayWord = hasGlossary ? state.pop.key : state.pop.word;
          const savedFlag = isWordSaved(displayWord);
          const exampleSent = extractSentence(state.pop.enText, state.pop.word);

          const ipaText = d ? d.ipa : (state.pop.dictInfo?.ipa || "");
          const posText = d ? d.pos : (state.pop.dictInfo?.pos || "");
          const meaningText = d ? d.zh : (state.pop.dictInfo?.def || "");

          const popCard = el(
            "div",
            { className: "pop-card", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
            el(
              "div",
              { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
              el(
                "div",
                { style: { fontSize: "22px", fontWeight: "700", color: dark ? C.hlText : C.text } },
                displayWord,
                hasGlossary && state.pop.word.toLowerCase() !== state.pop.key.toLowerCase() &&
                  el("span", { style: { fontSize: "14px", color: C.muted, fontWeight: "400" } }, "（原文：" + state.pop.word + "）")
              ),
              el(
                "button",
                {
                  type: "button",
                  className: "btn",
                  style: savedFlag
                    ? { background: "#eab308", color: "#1f2328", border: "none", fontWeight: "700" }
                    : { ...btnStyle, fontWeight: "600" },
                  onClick: () => toggleSaveWord({
                    word: displayWord,
                    ipa: ipaText,
                    pos: posText,
                    zh: meaningText,
                    example: exampleSent
                  })
                },
                savedFlag ? "★ 已在生词本" : "☆ 加入生词本"
              )
            ),
            ipaText && el("div", { style: { color: C.sub, margin: "4px 0" } }, "美式音标 /" + ipaText + "/"),
            hasGlossary
              ? el("div", null, el("span", { style: { color: C.pos, marginRight: "6px" } }, d.pos), d.zh)
              : state.pop.dictLoading
                ? el("div", { style: { color: C.muted, fontSize: "14px", marginTop: "4px" } }, "正在查询词典释义…")
                : state.pop.dictInfo
                  ? el("div", { style: { fontSize: "14.5px", marginTop: "4px" } },
                      state.pop.dictInfo.pos && el("span", { style: { color: C.pos, marginRight: "6px" } }, state.pop.dictInfo.pos),
                      state.pop.dictInfo.def
                    )
                  : el("div", { style: { color: C.muted, fontSize: "13.5px", marginTop: "4px" } }, "该词不在本文核心词表中，可直接听真人发音、收藏进生词本，或点击下方词典详查。"),
            state.ttsUnavailable &&
              el("div", { style: { color: C.pos, marginTop: "8px", fontSize: "14px" } }, "当前环境无法播放读音，建议在手机或电脑浏览器中打开本页再试。"),
            el(
              "div",
              { style: { display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" } },
              el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" }, onClick: () => playWord(displayWord) }, "🔊 播放美音"),
              hasGlossary && state.pop.word.toLowerCase() !== displayWord.toLowerCase() &&
                el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(state.pop.word) }, "朗读原词形"),
              el("a", { className: "btn", style: btnStyle, href: "https://dict.youdao.com/result?word=" + encodeURIComponent(displayWord) + "&lang=en", target: "_blank", rel: "noreferrer" }, "有道详查 ↗"),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.pop = null; render(); } }, "关闭")
            )
          );
          main.appendChild(popCard);
        }
      });

      // Reading completion check-in card
      main.appendChild(
        el(
          "div",
          {
            className: "checkin-box",
            style: {
              background: isFinished ? "rgba(22,163,74,0.10)" : C.card,
              border: "1px solid " + (isFinished ? "#16a34a" : C.line)
            }
          },
          el(
            "div",
            null,
            el("div", { style: { fontSize: "16px", fontWeight: "700", color: isFinished ? "#16a34a" : C.text } },
              isFinished ? "🎉 已完成本篇精读打卡！（+" + enWordCount.toLocaleString() + " 英文词）" : "读完这篇文章了吗？打个卡记录你的阅读量！"
            ),
            el("div", { style: { fontSize: "13.5px", color: C.sub, marginTop: "3px" } },
              "本篇共 " + enWordCount.toLocaleString() + " 个英文词，打卡后会自动累加到首页的个人英语成长看板中。"
            )
          ),
          el(
            "button",
            {
              type: "button",
              className: "btn",
              style: isFinished
                ? { ...btnStyle, padding: "8px 16px" }
                : { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "9px 18px", fontSize: "14px" },
              onClick: () => {
                const rm = loadReadMap();
                if (rm[META.file]) delete rm[META.file];
                else rm[META.file] = { wordCount: enWordCount, finishedAt: Date.now() };
                saveReadMap(rm);
                render();
              }
            },
            isFinished ? "取消已读标记" : "✅ 标记本篇已读完"
          )
        )
      );

      // Prev / Next article switcher
      const navBox = el(
        "nav",
        { className: "article-nav", style: { borderTop: "1px solid " + C.line }, "aria-label": "文章切换" },
        META.prev
          ? el("a", { className: "nav-card", href: META.prev.file, style: { background: C.card, border: "1px solid " + C.line, color: C.text } },
              el("span", { className: "nav-label", style: { color: C.muted } }, "← 上一篇（第 " + META.prev.num + " 篇）"),
              el("span", { className: "nav-title" }, META.prev.titleZh)
            )
          : el("div"),
        el("a", { className: "nav-card center", href: "index.html", style: { background: C.card, border: "1px solid " + C.line, color: C.link } },
          el("span", { className: "nav-title" }, "📚 全部 " + META.totalCount + " 篇")
        ),
        META.next
          ? el("a", { className: "nav-card right", href: META.next.file, style: { background: C.card, border: "1px solid " + C.line, color: C.text } },
              el("span", { className: "nav-label", style: { color: C.muted } }, "下一篇（第 " + META.next.num + " 篇） →"),
              el("span", { className: "nav-title" }, META.next.titleZh)
            )
          : el("div")
      );
      main.appendChild(navBox);

      // Vocabulary section
      main.appendChild(
        el("h2", { id: "vocab", style: { marginTop: "36px", color: C.text, fontSize: state.fs + 5 + "px", scrollMarginTop: "84px" } }, "文末核心词汇表（共 " + usedWords.length + " 词）")
      );
      const grid = el(
        "div",
        { className: "vocab-grid" },
        usedWords.map((k) => {
          const d = parse(G[k]);
          const savedFlag = isWordSaved(k);
          return el(
            "div",
            { className: "vocab-card", style: { border: "1px solid " + C.line, background: C.card, color: C.text } },
            el("b", { style: { color: dark ? C.hlText : C.text } }, k),
            " ",
            el("span", { style: { color: C.muted } }, "/" + d.ipa + "/"),
            " ",
            el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "0 6px", fontSize: "12px" }, onClick: () => playWord(k) }, "🔊"),
            " ",
            el("button", {
              type: "button",
              className: "btn",
              style: { ...btnStyle, padding: "0 6px", fontSize: "12px", color: savedFlag ? "#eab308" : C.muted },
              title: savedFlag ? "移出生词本" : "加入生词本",
              onClick: () => toggleSaveWord({ word: k, ipa: d.ipa, pos: d.pos, zh: d.zh, example: "" })
            }, savedFlag ? "★" : "☆"),
            el("br"),
            el("span", { style: { color: C.pos } }, d.pos),
            " ",
            d.zh
          );
        })
      );
      main.appendChild(grid);

      // Floating quick buttons
      const fabWrap = el(
        "div",
        { className: "fab-wrap" },
        el("button", { type: "button", className: "fab-btn", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd }, title: "章节目录", onClick: toggleToc }, "☰"),
        el("button", { type: "button", className: "fab-btn", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd }, title: "生词本 & 闪卡测验", onClick: () => vocabModal.open("list") }, "⭐"),
        el("button", { id: "fab-top", type: "button", className: "fab-btn hidden", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd }, title: "回到顶部", onClick: () => jumpTo("top-start") }, "↑")
      );

      app.appendChild(backdrop);
      app.appendChild(drawer);
      app.appendChild(el("div", { className: "layout" }, sidebar, main));
      app.appendChild(fabWrap);

      updateScrollSpyAndProgress();
    }

    render();
  };
})();
