(function () {
  "use strict";

  const PREF_KEY = "bilingual_reader_prefs_v1";
  const PROFILES_KEY = "bilingual_profiles_v1";
  const VOCAB_BASE = "bilingual_vocab_book_v1";
  const READ_BASE = "bilingual_read_progress_v1";
  const TIME_BASE = "bilingual_time_stats_v1";
  const RESUME_BASE = "bilingual_resume_v1";
  const ONLINE_CACHE_KEY = "bilingual_online_dict_cache_v1";
  const SYNC_PREFIX = "BILINGUAL-SYNC-V1:";
  const SPEEDS = [0.75, 0.9, 1.0, 1.2];

  const BAD_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|hysterical|deranged|pipe organ|princess)/i;
  const GOOD_VOICES = [
    /^samantha$/i,
    /google us english/i,
    /microsoft (aria|jenny|guy|ana|christopher).*online|natural/i,
    /^(ava|allison|aaron|nicky|alex|evan|zoe|tom|karen|daniel)\b/i,
    /enhanced|premium|natural/i
  ];

  // Plain-Chinese POS labels for beginner learners
  const POS_ZH = {
    "n.": "n. 名词",
    "v.": "v. 动词",
    "vt.": "vt. 及物动词",
    "vi.": "vi. 不及物动词",
    "adj.": "adj. 形容词",
    "adv.": "adv. 副词",
    "prep.": "prep. 介词",
    "conj.": "conj. 连词",
    "pron.": "pron. 代词",
    "phr.": "phr. 短语",
    "abbr.": "abbr. 缩写",
    "noun": "n. 名词",
    "verb": "v. 动词",
    "adjective": "adj. 形容词",
    "adverb": "adv. 副词",
    "preposition": "prep. 介词",
    "conjunction": "conj. 连词",
    "pronoun": "pron. 代词"
  };

  function formatPos(pos) {
    const raw = String(pos || "").trim();
    if (!raw) return "";
    const low = raw.toLowerCase();
    if (POS_ZH[low]) return POS_ZH[low];
    // Handle compound pos like "n./v." or "v./n."
    if (raw.includes("/")) {
      return raw.split("/").map((p) => POS_ZH[p.trim().toLowerCase()] || p.trim()).join(" / ");
    }
    return raw;
  }

  // Common affix hints (only shown when remaining root is a known dictionary word >= 3 chars)
  const PREFIX_HINTS = [
    ["un", "否定/相反"],
    ["dis", "否定/分离"],
    ["mis", "错误/不当"],
    ["re", "再次/重新"],
    ["pre", "预先/在…之前"],
    ["over", "过度/超出"],
    ["under", "不足/在…之下"],
    ["sub", "次级/在…下面"],
    ["inter", "相互/在…之间"],
    ["anti", "反/对抗"],
    ["self-", "自我"],
    ["non-", "非/无"]
  ];
  const SUFFIX_HINTS = [
    ["less", "无…的/缺乏…的（形容词）"],
    ["ful", "充满…的（形容词）"],
    ["ness", "…的性质/状态（名词）"],
    ["ment", "行为或结果（名词）"],
    ["able", "能够被…的（形容词）"],
    ["ible", "能够被…的（形容词）"],
    ["tion", "行为/状态（名词）"],
    ["sion", "行为/状态（名词）"],
    ["ize", "使…化（动词）"],
    ["ise", "使…化（动词）"],
    ["ly", "…地（副词）"]
  ];

  // ---------- Storage & Multi-Profile Layer ----------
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

  function loadProfilesState() {
    const st = readJson(PROFILES_KEY, null);
    if (st && Array.isArray(st.profiles) && st.profiles.length > 0) {
      if (!st.profiles.some((p) => p.id === st.activeId)) st.activeId = st.profiles[0].id;
      return st;
    }
    const init = {
      activeId: "default",
      profiles: [{ id: "default", name: "默认学习者", createdAt: Date.now() }]
    };
    writeJson(PROFILES_KEY, init);
    return init;
  }
  function saveProfilesState(st) { writeJson(PROFILES_KEY, st); }
  function getActiveProfile() {
    const st = loadProfilesState();
    return st.profiles.find((p) => p.id === st.activeId) || st.profiles[0];
  }
  function scopedKey(base, pid) {
    const id = pid || getActiveProfile().id;
    return id === "default" ? base : base + "__" + id;
  }

  function loadVocabBook(pid) {
    const arr = readJson(scopedKey(VOCAB_BASE, pid), []);
    return Array.isArray(arr) ? arr : [];
  }
  function saveVocabBook(arr, pid) { writeJson(scopedKey(VOCAB_BASE, pid), arr); }

  function loadReadMap(pid) {
    const obj = readJson(scopedKey(READ_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveReadMap(obj, pid) { writeJson(scopedKey(READ_BASE, pid), obj); }

  function loadTimeStats(pid) {
    const obj = readJson(scopedKey(TIME_BASE, pid), null);
    if (obj && typeof obj === "object") {
      return {
        totalSeconds: Number(obj.totalSeconds) || 0,
        byDate: obj.byDate && typeof obj.byDate === "object" ? obj.byDate : {},
        byArticle: obj.byArticle && typeof obj.byArticle === "object" ? obj.byArticle : {}
      };
    }
    return { totalSeconds: 0, byDate: {}, byArticle: {} };
  }
  function saveTimeStats(obj, pid) { writeJson(scopedKey(TIME_BASE, pid), obj); }

  function loadResumeMap(pid) {
    const obj = readJson(scopedKey(RESUME_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveResumeMap(obj, pid) { writeJson(scopedKey(RESUME_BASE, pid), obj); }

  // ---------- Date, Duration & Streak Helpers ----------
  function getDateKey(dateObj) {
    const d = dateObj || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function formatDuration(seconds, compact) {
    const sec = Math.max(0, Math.floor(seconds || 0));
    if (sec < 60) {
      if (sec === 0) return "0 分钟";
      return compact ? "<1 分钟" : sec + " 秒";
    }
    const mins = Math.floor(sec / 60);
    if (mins < 60) return mins + " 分钟";
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? hrs + " 小时 " + rem + " 分钟" : hrs + " 小时";
  }

  function getStreakDays(timeStats) {
    const byDate = (timeStats && timeStats.byDate) || {};
    const isActiveDay = (key) => (Number(byDate[key]) || 0) >= 10;
    const d = new Date();
    if (!isActiveDay(getDateKey(d))) {
      d.setDate(d.getDate() - 1);
      if (!isActiveDay(getDateKey(d))) return 0;
    }
    let streak = 0;
    while (streak < 3650 && isActiveDay(getDateKey(d))) {
      streak += 1;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function addReadingSeconds(articleFile, deltaSec) {
    if (!deltaSec || deltaSec <= 0) return;
    const stats = loadTimeStats();
    const today = getDateKey();
    stats.totalSeconds = (Number(stats.totalSeconds) || 0) + deltaSec;
    stats.byDate[today] = (Number(stats.byDate[today]) || 0) + deltaSec;
    if (articleFile) {
      stats.byArticle[articleFile] = (Number(stats.byArticle[articleFile]) || 0) + deltaSec;
    }
    saveTimeStats(stats);
  }

  // ---------- Sync Code Encode / Decode / Merge ----------
  function encodeUtf8Base64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeUtf8Base64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function exportProfilePayload(pid) {
    const st = loadProfilesState();
    const prof = st.profiles.find((p) => p.id === (pid || st.activeId)) || st.profiles[0];
    return {
      version: 1,
      exportedAt: Date.now(),
      profileName: prof.name,
      vocab: loadVocabBook(prof.id),
      readMap: loadReadMap(prof.id),
      timeStats: loadTimeStats(prof.id)
    };
  }

  function encodeSyncCode(pid) {
    return SYNC_PREFIX + encodeUtf8Base64(JSON.stringify(exportProfilePayload(pid)));
  }

  function parseSyncInput(raw) {
    const text = String(raw || "").trim();
    if (!text) throw new Error("请先粘贴学习同步码或选择备份文件");
    let jsonStr = text;
    if (text.startsWith(SYNC_PREFIX)) {
      jsonStr = decodeUtf8Base64(text.slice(SYNC_PREFIX.length).replace(/\s+/g, ""));
    } else if (!text.startsWith("{")) {
      jsonStr = decodeUtf8Base64(text.replace(/\s+/g, ""));
    }
    const data = JSON.parse(jsonStr);
    if (!data || typeof data !== "object" || (!Array.isArray(data.vocab) && !data.readMap && !data.timeStats)) {
      throw new Error("同步码格式无效，请检查是否复制完整");
    }
    return {
      profileName: typeof data.profileName === "string" ? data.profileName : "",
      vocab: Array.isArray(data.vocab) ? data.vocab : [],
      readMap: data.readMap && typeof data.readMap === "object" ? data.readMap : {},
      timeStats: data.timeStats && typeof data.timeStats === "object"
        ? {
            totalSeconds: Number(data.timeStats.totalSeconds) || 0,
            byDate: data.timeStats.byDate && typeof data.timeStats.byDate === "object" ? data.timeStats.byDate : {},
            byArticle: data.timeStats.byArticle && typeof data.timeStats.byArticle === "object" ? data.timeStats.byArticle : {}
          }
        : { totalSeconds: 0, byDate: {}, byArticle: {} }
    };
  }

  function importIntoActiveProfile(parsed, mode) {
    if (mode === "overwrite") {
      saveVocabBook(parsed.vocab);
      saveReadMap(parsed.readMap);
      saveTimeStats(parsed.timeStats);
      return;
    }
    const curVocab = loadVocabBook();
    const vMap = new Map();
    curVocab.forEach((it) => { if (it && it.word) vMap.set(it.word.toLowerCase(), { ...it }); });
    parsed.vocab.forEach((it) => {
      if (!it || !it.word) return;
      const k = it.word.toLowerCase();
      if (vMap.has(k)) {
        const old = vMap.get(k);
        old.mastered = !!(old.mastered || it.mastered);
        if (!old.example && it.example) old.example = it.example;
        if (!old.zh && it.zh) old.zh = it.zh;
        if (!old.ipa && it.ipa) old.ipa = it.ipa;
      } else {
        vMap.set(k, { ...it });
      }
    });
    saveVocabBook(Array.from(vMap.values()).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));

    const curRead = loadReadMap();
    const mergedRead = { ...curRead };
    Object.entries(parsed.readMap).forEach(([k, v]) => { if (!mergedRead[k]) mergedRead[k] = v; });
    saveReadMap(mergedRead);

    const curTime = loadTimeStats();
    const byDate = { ...curTime.byDate };
    Object.entries(parsed.timeStats.byDate || {}).forEach(([k, v]) => {
      byDate[k] = Math.max(Number(byDate[k]) || 0, Number(v) || 0);
    });
    const byArticle = { ...curTime.byArticle };
    Object.entries(parsed.timeStats.byArticle || {}).forEach(([k, v]) => {
      byArticle[k] = Math.max(Number(byArticle[k]) || 0, Number(v) || 0);
    });
    const sumDate = Object.values(byDate).reduce((a, b) => a + (Number(b) || 0), 0);
    const totalSeconds = Math.max(curTime.totalSeconds, parsed.timeStats.totalSeconds, sumDate);
    saveTimeStats({ totalSeconds, byDate, byArticle });
  }

  // ---------- Clipboard & Study Report ----------
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

  function buildStudyReport(cards) {
    const prof = getActiveProfile();
    const today = getDateKey();
    const timeStats = loadTimeStats();
    const todaySec = Number(timeStats.byDate[today]) || 0;
    const totalSec = Number(timeStats.totalSeconds) || 0;
    const streak = getStreakDays(timeStats);
    const readMap = loadReadMap();
    const finished = (cards || []).filter((c) => !!readMap[c.file]);
    const readWords = finished.reduce((sum, c) => sum + (c.wordCount || 0), 0);
    const vocab = loadVocabBook();
    const mastered = vocab.filter((x) => x.mastered).length;
    const siteUrl = "https://huawellux.github.io/bilingual-articles/";

    return [
      "📚 英语精读打卡（" + prof.name + " · " + today + "）",
      "⏱️ 今日精读：" + formatDuration(todaySec, true) + "｜累计：" + formatDuration(totalSec, true) + "｜连续学习：" + streak + " 天",
      "📖 已精读完：" + finished.length + " / " + (cards ? cards.length : 0) + " 篇（累计 " + readWords.toLocaleString() + " 英文词）",
      "⭐ 生词本：已掌握 " + mastered + " / " + vocab.length + " 词",
      "🔗 " + siteUrl
    ].join("\n");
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
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch {}
      currentAudio = null;
    }
  }

  function playWord(word, optsOrCb) {
    const opts = typeof optsOrCb === "function" ? { onUnavailable: optsOrCb } : (optsOrCb || {});
    const rate = opts.rate || 1.0;
    const onUnavailable = opts.onUnavailable;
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
        audio.playbackRate = rate;
        currentAudio = audio;
        let fell = false;
        const fallback = () => {
          if (fell) return;
          fell = true;
          if (!speakTTSOnce(clean, Math.min(0.95, rate)) && onUnavailable) onUnavailable();
        };
        audio.onerror = fallback;
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(fallback);
        return true;
      } catch {
        return speakTTSOnce(clean, Math.min(0.95, rate), null, onUnavailable);
      }
    }
    return speakTTSOnce(clean, Math.min(0.95, rate), null, onUnavailable);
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

  // ---------- Morphology & Affix Helper ----------
  function analyzeMorphology(origWord, baseWord, dictLookupFn) {
    const hints = [];
    const ow = String(origWord || "").toLowerCase();
    const bw = String(baseWord || ow).toLowerCase();

    if (ow !== bw) {
      let reason = "词形变化";
      if (ow.endsWith("ing")) reason = "现在分词 / 动名词 (-ing)";
      else if (ow.endsWith("ed") || ow.endsWith("ied")) reason = "过去式 / 过去分词 (-ed)";
      else if (ow.endsWith("ies") || ow.endsWith("es") || ow.endsWith("s")) reason = "复数 / 第三人称单数 (-s)";
      else if (ow.endsWith("ly")) reason = "副词形式 (-ly)";
      else if (ow.endsWith("ment")) reason = "名词形式 (-ment)";
      else if (ow.endsWith("tion")) reason = "名词形式 (-tion)";
      hints.push("词形还原：" + origWord + " → 原型 " + baseWord + "（" + reason + "）");
    }

    // Check high-value prefix/suffix only when stripped root exists in our combined dictionary (>= 3 chars)
    if (dictLookupFn && bw.length >= 6) {
      for (const [pre, mean] of PREFIX_HINTS) {
        if (bw.startsWith(pre) && bw.length - pre.length >= 3) {
          const root = bw.slice(pre.length);
          const rootHit = dictLookupFn(root);
          if (rootHit) {
            const rootZh = rootHit.zh ? "（" + rootHit.zh.split(/[；;，,]/)[0] + "）" : "";
            hints.push("构词记忆：" + pre + "-（" + mean + "）+ " + rootHit.key + rootZh);
            break;
          }
        }
      }
      if (hints.length < 2) {
        for (const [suf, mean] of SUFFIX_HINTS) {
          if (bw.endsWith(suf) && bw.length - suf.length >= 3) {
            const stem = bw.slice(0, -suf.length);
            const rootHit = dictLookupFn(stem) || dictLookupFn(stem + "e") || (stem.endsWith("i") ? dictLookupFn(stem.slice(0, -1) + "y") : null);
            if (rootHit && rootHit.key !== bw) {
              const rootZh = rootHit.zh ? "（" + rootHit.zh.split(/[；;，,]/)[0] + "）" : "";
              hints.push("构词记忆：" + rootHit.key + rootZh + " + -" + suf + "（" + mean + "）");
              break;
            }
          }
        }
      }
    }
    return hints;
  }

  // ---------- Shared Profile & Cross-Device Sync Modal ----------
  function createProfileModalController(getThemeFn, onChangeFn) {
    const pState = { open: false, newName: "", importText: "", statusMsg: "", statusOk: true };

    function setMsg(msg, ok) {
      pState.statusMsg = msg;
      pState.statusOk = ok !== false;
      renderModal();
    }

    function downloadBackupJson() {
      const payload = exportProfilePayload();
      const prof = getActiveProfile();
      const safeName = prof.name.replace(/[^\w\u4e00-\u9fa5-]+/g, "_") || "learner";
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "english-study-backup-" + safeName + "-" + getDateKey() + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setMsg("已导出当前档案的 JSON 备份文件。", true);
    }

    function renderModal() {
      let host = document.getElementById("profile-modal-host");
      if (!pState.open) { if (host) host.remove(); return; }
      if (!host) { host = document.createElement("div"); host.id = "profile-modal-host"; document.body.appendChild(host); }
      host.innerHTML = "";
      const { C } = getThemeFn();
      const st = loadProfilesState();
      const activeProf = getActiveProfile();
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const inputStyle = { border: "1px solid " + C.btnBd, background: C.bg, color: C.text };

      const profileRows = st.profiles.map((p) => {
        const isCurrent = p.id === st.activeId;
        const pVocab = loadVocabBook(p.id).length;
        const pRead = Object.keys(loadReadMap(p.id)).length;
        const pTime = loadTimeStats(p.id).totalSeconds;
        return el(
          "div",
          {
            className: "profile-row",
            style: { background: isCurrent ? (C.tocActiveBg || C.badgeBg) : C.card, border: "1px solid " + (isCurrent ? C.accent : C.line) }
          },
          el("div", null,
            el("div", { style: { fontWeight: "700", fontSize: "15px", color: C.text } },
              (isCurrent ? "● " : "") + p.name,
              isCurrent && el("span", { style: { fontSize: "12px", fontWeight: "600", color: C.accent, marginLeft: "6px" } }, "当前使用中")
            ),
            el("div", { style: { fontSize: "12.5px", color: C.muted, marginTop: "2px" } },
              "已读完 " + pRead + " 篇 · 累计 " + formatDuration(pTime, true) + " · 生词本 " + pVocab + " 词"
            )
          ),
          el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
            !isCurrent && el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
              onClick: () => { st.activeId = p.id; saveProfilesState(st); if (onChangeFn) onChangeFn(); setMsg("已切换到学习者：「" + p.name + "」", true); }
            }, "切换"),
            el("button", {
              type: "button", className: "btn", style: btnStyle,
              onClick: () => {
                const next = prompt("请输入新的学习者昵称：", p.name);
                if (next && next.trim()) { p.name = next.trim().slice(0, 20); saveProfilesState(st); if (onChangeFn) onChangeFn(); setMsg("昵称已更新为「" + p.name + "」", true); }
              }
            }, "改名"),
            p.id !== "default" && el("button", {
              type: "button", className: "btn", style: { ...btnStyle, color: "#dc2626" },
              onClick: () => {
                if (!confirm("确定删除档案「" + p.name + "」及其本机学习记录吗？")) return;
                st.profiles = st.profiles.filter((x) => x.id !== p.id);
                if (st.activeId === p.id) st.activeId = st.profiles[0].id;
                try {
                  localStorage.removeItem(scopedKey(VOCAB_BASE, p.id));
                  localStorage.removeItem(scopedKey(READ_BASE, p.id));
                  localStorage.removeItem(scopedKey(TIME_BASE, p.id));
                  localStorage.removeItem(scopedKey(RESUME_BASE, p.id));
                } catch {}
                saveProfilesState(st);
                if (onChangeFn) onChangeFn();
                setMsg("已删除档案「" + p.name + "」", true);
              }
            }, "删除")
          )
        );
      });

      const nameInput = el("input", {
        type: "text", className: "input-text", placeholder: "输入新成员昵称（如：小明）",
        value: pState.newName, style: { ...inputStyle, flex: "1 1 180px" },
        onInput: (e) => { pState.newName = e.target.value; }
      });

      const syncArea = el("textarea", {
        className: "sync-textarea",
        placeholder: "在这里粘贴另一台设备复制的「学习同步码（BILINGUAL-SYNC-V1:...）」",
        style: inputStyle,
        onInput: (e) => { pState.importText = e.target.value; }
      });
      syncArea.value = pState.importText;

      const fileInput = el("input", {
        type: "file", accept: ".json,.txt", style: { display: "none" },
        onChange: (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          const reader = new FileReader();
          reader.onload = () => { pState.importText = String(reader.result || ""); setMsg("已读取备份文件「" + f.name + "」，请点击下方「合并导入」或「覆盖导入」。", true); };
          reader.readAsText(f);
        }
      });

      const doImport = (mode) => {
        try {
          const parsed = parseSyncInput(pState.importText);
          if (mode === "overwrite" && !confirm("覆盖导入将替换当前档案的全部本机学习数据，确定继续吗？")) return;
          importIntoActiveProfile(parsed, mode);
          pState.importText = "";
          if (onChangeFn) onChangeFn();
          setMsg((mode === "merge" ? "已合并导入" : "已覆盖导入") + "学习进度（含生词 " + parsed.vocab.length + " 词与阅读时长记录）！", true);
        } catch (err) {
          setMsg(err.message || "导入失败，请确认同步码完整无误。", false);
        }
      };

      const body = el("div", { className: "modal-body" },
        pState.statusMsg && el("div", {
          style: {
            padding: "9px 12px", borderRadius: "10px", marginBottom: "12px", fontSize: "13.5px",
            background: pState.statusOk ? "rgba(22,163,74,0.12)" : "rgba(220,38,38,0.12)",
            color: pState.statusOk ? "#16a34a" : "#dc2626",
            border: "1px solid " + (pState.statusOk ? "rgba(22,163,74,0.35)" : "rgba(220,38,38,0.35)")
          }
        }, pState.statusMsg),
        el("div", { className: "section-box", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { style: { fontWeight: "700", fontSize: "15px", marginBottom: "6px" } }, "👥 同设备多学习者档案"),
          el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px" } }, "不同设备各自独立；如家人共用同一台 iPad / 电脑，可新建多个档案隔离生词本与阅读时长。"),
          ...profileRows,
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" } },
            nameInput,
            el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
              onClick: () => {
                const nm = pState.newName.trim().slice(0, 20);
                if (!nm) { setMsg("请先输入新成员昵称。", false); return; }
                const id = "p_" + Date.now();
                st.profiles.push({ id, name: nm, createdAt: Date.now() });
                st.activeId = id;
                saveProfilesState(st);
                pState.newName = "";
                if (onChangeFn) onChangeFn();
                setMsg("已创建并切换到新档案：「" + nm + "」", true);
              }
            }, "+ 新建并切换")
          )
        ),
        el("div", { className: "section-box", style: { background: C.card, border: "1px solid " + C.line, marginBottom: "0" } },
          el("div", { style: { fontWeight: "700", fontSize: "15px", marginBottom: "6px" } }, "🔄 跨设备学习同步码（当前档案：" + activeProf.name + "）"),
          el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px" } }, "换手机或在手机与电脑间同步进度时，一键复制同步码发微信到另一台设备粘贴即可，免注册、3 秒同步。"),
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" } },
            el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
              onClick: () => {
                const code = encodeSyncCode();
                copyText(code).then((ok) => {
                  if (ok) setMsg("已复制学习同步码（长度 " + code.length + " 字符）！直接发微信到新设备粘贴导入即可。", true);
                  else { pState.importText = code; setMsg("浏览器拦截了自动复制，已将同步码填入下方文本框，请全选手动复制。", false); }
                });
              }
            }, "📋 复制当前学习同步码"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: downloadBackupJson }, "⬇ 导出 JSON 备份文件"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => fileInput.click() }, "📂 从备份文件读取"),
            fileInput
          ),
          syncArea,
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" } },
            el("button", { type: "button", className: "btn", style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "600" }, onClick: () => doImport("merge") }, "合并导入（推荐，保留两边进度）"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => doImport("overwrite") }, "覆盖当前档案")
          )
        )
      );

      const panel = el("div", { className: "modal-panel", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        el("div", { className: "modal-head", style: { borderBottom: "1px solid " + C.line } },
          el("b", { style: { fontSize: "16px" } }, "👤 学习者档案与跨设备同步"),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { pState.open = false; pState.statusMsg = ""; renderModal(); } }, "✕ 关闭")
        ),
        body
      );

      host.appendChild(el("div", {
        className: "modal-backdrop",
        onClick: (e) => { if (e.target === e.currentTarget) { pState.open = false; pState.statusMsg = ""; renderModal(); } }
      }, panel));
    }

    return {
      open() { pState.open = true; pState.statusMsg = ""; renderModal(); },
      close() { if (!pState.open) return; pState.open = false; renderModal(); },
      isOpen() { return pState.open; }
    };
  }

  // ---------- Shared Vocab Notebook & Flashcard Modal ----------
  function createVocabModalController(getThemeFn, onChangeFn) {
    const mState = { open: false, tab: "list", filter: "all", quizIdx: 0, quizFlipped: false, quizDeck: [] };

    function exportCsv() {
      const items = loadVocabBook();
      if (!items.length) return;
      const esc = (s) => '"' + String(s || "").replace(/"/g, '""') + '"';
      const rows = [["Word", "IPA", "POS", "Meaning", "Example", "Article", "Status"].map(esc).join(",")];
      items.forEach((it) => {
        rows.push([
          it.word, it.ipa ? "/" + it.ipa + "/" : "", it.pos || "", it.zh || "",
          it.example || "", it.articleTitle || "", it.mastered ? "已掌握" : "待巩固"
        ].map(esc).join(","));
      });
      const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "my-english-vocab-book-" + getDateKey() + ".csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function startQuiz() {
      const all = loadVocabBook();
      const pending = all.filter((x) => !x.mastered);
      mState.quizDeck = (pending.length ? pending : all).slice();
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
      if (!mState.open) { if (host) host.remove(); return; }
      if (!host) { host = document.createElement("div"); host.id = "vocab-modal-host"; document.body.appendChild(host); }
      host.innerHTML = "";
      const { dark, C } = getThemeFn();
      const prof = getActiveProfile();
      const items = loadVocabBook();
      const masteredCount = items.filter((x) => x.mastered).length;
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };

      const makeTabBtn = (active, label, onClick) =>
        el("button", {
          type: "button", className: "btn",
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
        bodyContent = el("div", { style: { textAlign: "center", padding: "42px 16px", color: C.sub } },
          el("div", { style: { fontSize: "34px", marginBottom: "10px" } }, "⭐"),
          el("div", { style: { fontSize: "16px", fontWeight: "600", color: C.text, marginBottom: "6px" } }, "「" + prof.name + "」的生词本还是空的"),
          el("div", { style: { fontSize: "14px" } }, "阅读文章时点击任意英文单词，再点「☆ 加入生词本」，就能连同原文例句一起收录进来，随时用闪卡复习！")
        );
      } else if (mState.tab === "list") {
        const filtered = items.filter((x) => mState.filter === "all" ? true : mState.filter === "mastered" ? x.mastered : !x.mastered);
        bodyContent = el("div", null,
          el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "12px" } },
            el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
              makeTabBtn(mState.filter === "all", "全部 (" + items.length + ")", () => { mState.filter = "all"; renderModal(); }),
              makeTabBtn(mState.filter === "learning", "待巩固 (" + (items.length - masteredCount) + ")", () => { mState.filter = "learning"; renderModal(); }),
              makeTabBtn(mState.filter === "mastered", "已掌握 (" + masteredCount + ")", () => { mState.filter = "mastered"; renderModal(); })
            ),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: exportCsv }, "⬇ 导出 CSV / Anki")
          ),
          filtered.length === 0
            ? el("div", { style: { textAlign: "center", padding: "30px", color: C.muted } }, "当前分类下暂无单词。")
            : filtered.map((it) =>
                el("div", { className: "nb-item", style: { background: C.card, border: "1px solid " + C.line } },
                  el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
                    el("div", null,
                      el("b", { style: { fontSize: "17px", color: dark ? C.hlText : C.text } }, it.word),
                      it.ipa && el("span", { style: { color: C.muted, marginLeft: "6px", fontSize: "13.5px" } }, "/" + it.ipa + "/"),
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "1px 7px", fontSize: "12px", marginLeft: "6px" }, onClick: () => playWord(it.word) }, "🔊"),
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "1px 6px", fontSize: "12px", marginLeft: "4px" }, title: "慢速跟读", onClick: () => playWord(it.word, { rate: 0.72 }) }, "🐢")
                    ),
                    el("div", { style: { display: "flex", gap: "6px" } },
                      el("button", {
                        type: "button", className: "btn",
                        style: {
                          ...btnStyle, padding: "3px 9px", fontSize: "12px",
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
                      }, it.mastered ? "✓ 已掌握" : "标为已掌握"),
                      el("button", {
                        type: "button", className: "btn",
                        style: { ...btnStyle, padding: "3px 8px", fontSize: "12px", color: C.muted },
                        onClick: () => {
                          saveVocabBook(loadVocabBook().filter((x) => x.word.toLowerCase() !== it.word.toLowerCase()));
                          if (onChangeFn) onChangeFn();
                          renderModal();
                        }
                      }, "移出")
                    )
                  ),
                  (it.pos || it.zh) && el("div", { style: { marginTop: "6px", fontSize: "14.5px", color: C.text } },
                    it.pos && el("span", { style: { color: C.pos, marginRight: "6px" } }, formatPos(it.pos)),
                    it.zh || ""
                  ),
                  it.example && el("div", { style: { marginTop: "6px", fontSize: "13px", color: C.sub, fontStyle: "italic" } }, "例句：" + it.example),
                  it.articleTitle && el("div", { style: { marginTop: "4px", fontSize: "12px", color: C.muted } }, "来源：第 " + (it.articleNum || "") + " 篇《" + it.articleTitle + "》")
                )
              )
        );
      } else {
        const deck = mState.quizDeck;
        if (!deck.length || mState.quizIdx >= deck.length) {
          bodyContent = el("div", { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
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
            if (mState.quizDeck[mState.quizIdx]) playWord(mState.quizDeck[mState.quizIdx].word);
            renderModal();
          };
          bodyContent = el("div", null,
            el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px", textAlign: "center" } },
              "进度：" + (mState.quizIdx + 1) + " / " + deck.length + "（先听发音、看原句回忆中文，再翻面核对）"
            ),
            el("div", { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
              el("div", { style: { fontSize: "30px", fontWeight: "800", color: dark ? C.hlText : C.text } }, card.word),
              el("div", { style: { display: "flex", gap: "8px" } },
                el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(card.word) }, "🔊 标准美音"),
                el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(card.word, { rate: 0.72 }) }, "🐢 慢速拼读")
              ),
              card.example && el("div", { className: "flashcard-example", style: { background: C.bg, border: "1px solid " + C.line, color: C.sub } }, card.example),
              !mState.quizFlipped
                ? el("button", {
                    type: "button", className: "btn",
                    style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "9px 22px", fontSize: "14.5px", marginTop: "6px" },
                    onClick: () => { mState.quizFlipped = true; renderModal(); }
                  }, "翻面看释义")
                : el("div", { style: { width: "100%", borderTop: "1px dashed " + C.line, paddingTop: "14px", marginTop: "6px" } },
                    card.ipa && el("div", { style: { color: C.muted, fontSize: "14px", marginBottom: "4px" } }, "美式音标 /" + card.ipa + "/"),
                    el("div", { style: { fontSize: "18px", fontWeight: "600", color: C.text, marginBottom: "14px" } },
                      card.pos && el("span", { style: { color: C.pos, marginRight: "6px" } }, formatPos(card.pos)),
                      card.zh || "（无内嵌中文释义，可结合例句回忆）"
                    ),
                    el("div", { style: { display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" } },
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "8px 18px" }, onClick: () => nextCard(false) }, "😅 还需巩固"),
                      el("button", { type: "button", className: "btn", style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "8px 20px" }, onClick: () => nextCard(true) }, "✅ 已掌握，下一张")
                    )
                  )
            )
          );
        }
      }

      const panel = el("div", { className: "modal-panel", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        el("div", { className: "modal-head", style: { borderBottom: "1px solid " + C.line } },
          el("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" } },
            el("b", { style: { fontSize: "16px" } }, "⭐ " + prof.name + " 的生词本（" + masteredCount + "/" + items.length + " 已掌握）"),
            makeTabBtn(mState.tab === "list", "生词列表", () => { mState.tab = "list"; renderModal(); }),
            makeTabBtn(mState.tab === "quiz", "闪卡自测", startQuiz)
          ),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { mState.open = false; renderModal(); } }, "✕ 关闭")
        ),
        el("div", { className: "modal-body" }, bodyContent)
      );

      host.appendChild(el("div", {
        className: "modal-backdrop",
        onClick: (e) => { if (e.target === e.currentTarget) { mState.open = false; renderModal(); } }
      }, panel));
    }

    return {
      open(tab) { mState.open = true; if (tab === "quiz") startQuiz(); else { mState.tab = "list"; renderModal(); } },
      close() { if (!mState.open) return; mState.open = false; renderModal(); },
      isOpen() { return mState.open; }
    };
  }

  window.BilingualShared = {
    PREF_KEY,
    readJson,
    writeJson,
    loadProfilesState,
    getActiveProfile,
    loadVocabBook,
    saveVocabBook,
    loadReadMap,
    saveReadMap,
    loadTimeStats,
    getDateKey,
    formatDuration,
    formatPos,
    analyzeMorphology,
    getStreakDays,
    encodeSyncCode,
    parseSyncInput,
    importIntoActiveProfile,
    copyText,
    buildStudyReport,
    playWord,
    createVocabModalController,
    createProfileModalController
  };

  // ---------- Article Reader Mount ----------
  window.initBilingualReader = function (cfg) {
    const { P, G, IRR, COVER, META, TOKEN_MIN_LEN } = cfg;
    const SHARED_DICT = (typeof window !== "undefined" && window.BILINGUAL_SHARED_DICT) || {};

    function parse(v) {
      const [ipa, pos, zh] = String(v || "").split("|");
      return { ipa: ipa || "", pos: pos || "", zh: zh || "" };
    }

    function lookupInDict(dict, raw) {
      const w = String(raw || "").toLowerCase().replace(/[’']s$/, "");
      const has = (k) => {
        if (dict[k]) return k;
        const u = k.toUpperCase();
        if (dict[u]) return u;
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

    // Lookup in local article glossary first, then full-site shared dictionary (1,647+ entries)
    function lookupAnyLocal(raw) {
      const kLocal = lookupInDict(G, raw);
      if (kLocal) return { key: kLocal, ...parse(G[kLocal]), source: "article" };
      const kShared = lookupInDict(SHARED_DICT, raw);
      if (kShared) return { key: kShared, ...parse(SHARED_DICT[kShared]), source: "shared" };
      return null;
    }

    function extractSentence(text, word) {
      const sents = String(text || "").split(/(?<=[.!?])\s+/);
      const re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      const hit = sents.find((s) => re.test(s));
      const chosen = (hit || text || "").trim();
      return chosen.length > 220 ? chosen.slice(0, 217) + "..." : chosen;
    }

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
            const key = lookupInDict(G, t);
            if (key) m.set(key, (m.get(key) || 0) + 1);
          }
        });
      });
      return Array.from(m.keys()).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    })();

    const saved = readJson(PREF_KEY, {});
    const initialResume = loadResumeMap()[META.file] || null;

    const state = {
      view: ["both", "blind", "en", "zh"].includes(saved.view) ? saved.view : "both",
      hl: typeof saved.hl === "boolean" ? saved.hl : true,
      fs: typeof saved.fs === "number" && saved.fs >= 14 && saved.fs <= 28 ? saved.fs : 19,
      mode: ["light", "dark", "auto"].includes(saved.mode) ? saved.mode : "auto",
      tocOpenDesktop: typeof saved.tocOpenDesktop === "boolean" ? saved.tocOpenDesktop : true,
      rate: SPEEDS.includes(saved.rate) ? saved.rate : 0.9,
      mobileSettingsOpen: false,
      drawerOpen: false,
      activeSec: TOC.length ? TOC[0].id : "top-start",
      ttsUnavailable: false,
      pop: null, // { word, localHit, row, enText, zhText, onlineZh, onlineIpa, onlinePos, onlineDef, loading }
      revealedRows: new Set(),
      speakRow: null,
      speakMode: null, // null | "single" | "loop" | "continuous"
      resumeInfo: initialResume && initialResume.pct >= 5 && initialResume.pct < 96 ? initialResume : null
    };

    const persistedOnlineCache = readJson(ONLINE_CACHE_KEY, {});
    let speakSessionId = 0;
    let loopTimer = 0;
    let paraAudio = null;

    // ---------- Active Reading Time Tracker ----------
    let lastActiveAt = Date.now();
    let pendingSec = 0;
    const markActive = () => { lastActiveAt = Date.now(); };
    ["scroll", "pointerdown", "keydown", "touchstart", "wheel"].forEach((ev) => {
      window.addEventListener(ev, markActive, { passive: true });
    });

    function flushReadingTime() {
      if (pendingSec > 0) {
        addReadingSeconds(META.file, pendingSec);
        pendingSec = 0;
        const badge = document.getElementById("article-time-badge");
        if (badge) {
          const sec = Number(loadTimeStats().byArticle[META.file]) || 0;
          badge.textContent = "⏱️ 本篇已读 " + formatDuration(sec, true);
        }
      }
    }

    setInterval(() => {
      const visible = document.visibilityState === "visible";
      const recentlyActive = Date.now() - lastActiveAt <= 60000;
      if (visible && (recentlyActive || !!state.speakMode)) {
        pendingSec += 1;
        if (pendingSec >= 5) flushReadingTime();
      } else {
        flushReadingTime();
      }
    }, 1000);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushReadingTime();
      else markActive();
    });
    window.addEventListener("beforeunload", () => {
      flushReadingTime();
      stopReading(false);
    });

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
      mql.addEventListener("change", () => { if (state.mode === "auto") { renderPage(); renderWordSheet(); } });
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
              bg: "#121417", text: "#e8eaed", sub: "#b4bac2", muted: "#9aa0a6", zh: "#d0dae6",
              line: "#262b31", bar: "rgba(18,20,23,0.93)", btnBg: "#1e2228", btnBd: "#343a42",
              card: "#191d22", hlText: "#ffd666", hlBg: "rgba(255,200,60,0.18)", hlLine: "#ffc53d",
              pos: "#ffb74d", link: "#8ab4f8", sheet: "#1f242b", accent: "#8ab4f8", accentText: "#0b1a33",
              tocBg: "#171a1f", tocActiveBg: "rgba(138,180,248,0.14)", badgeBg: "rgba(138,180,248,0.14)",
              hoverBg: "rgba(255,255,255,0.08)", speakBg: "rgba(138,180,248,0.10)"
            }
          : {
              bg: "#ffffff", text: "#1f2328", sub: "#525860", muted: "#6b7280", zh: "#2c3e50",
              line: "#eceff2", bar: "rgba(255,255,255,0.94)", btnBg: "#ffffff", btnBd: "#d0d7de",
              card: "#f8fafc", hlText: "#5c3d00", hlBg: "#fff1b8", hlLine: "#d4a106",
              pos: "#a05a00", link: "#1a5fd0", sheet: "#ffffff", accent: "#1a73e8", accentText: "#ffffff",
              tocBg: "#f8f9fb", tocActiveBg: "rgba(26,115,232,0.10)", badgeBg: "rgba(26,115,232,0.10)",
              hoverBg: "rgba(0,0,0,0.06)", speakBg: "rgba(26,115,232,0.07)"
            }
      };
    }

    // ---------- Local Partial DOM Updaters (Zero Full-Page Reflow!) ----------
    function updateVocabCountersUI() {
      const count = loadVocabBook().length;
      document.querySelectorAll("[data-vocab-count-btn]").forEach((btn) => {
        btn.textContent = "⭐ 生词本" + (count ? "(" + count + ")" : "");
      });
      document.querySelectorAll("[data-vocab-star]").forEach((btn) => {
        const w = btn.getAttribute("data-vocab-star");
        const savedFlag = isWordSaved(w);
        btn.textContent = savedFlag ? "★" : "☆";
        btn.style.color = savedFlag ? "#eab308" : getTheme().C.muted;
        btn.title = savedFlag ? "移出生词本" : "加入生词本";
      });
    }

    function updateSpeakingRowUI(prevRow, nextRow, nextMode) {
      const { C } = getTheme();
      const applyRow = (idx, active, mode) => {
        if (idx === null || idx === undefined) return;
        const rowEl = document.getElementById("row-wrap-" + idx);
        if (!rowEl) return;
        rowEl.classList.toggle("speaking", !!active);
        const btnSingle = rowEl.querySelector("[data-act='single']");
        const btnCont = rowEl.querySelector("[data-act='continuous']");
        const btnLoop = rowEl.querySelector("[data-act='loop']");
        if (btnSingle) btnSingle.textContent = active && mode === "single" ? "⏹" : "🔊";
        if (btnCont) {
          btnCont.textContent = active && mode === "continuous" ? "⏹" : "▶";
          btnCont.style.color = active && mode === "continuous" ? C.accent : "";
        }
        if (btnLoop) {
          btnLoop.textContent = active && mode === "loop" ? "⏹循环" : "🔁";
          btnLoop.style.color = active && mode === "loop" ? C.accent : "";
          btnLoop.style.fontWeight = active && mode === "loop" ? "700" : "";
        }
      };
      applyRow(prevRow, false, null);
      applyRow(nextRow, nextRow !== null, nextMode);

      document.querySelectorAll("[data-global-play-btn]").forEach((btn) => {
        const isPlaying = nextRow !== null;
        btn.textContent = isPlaying ? "⏹ 停止" : "▶ 听读";
        btn.style.background = isPlaying ? C.accent : C.btnBg;
        btn.style.color = isPlaying ? C.accentText : C.text;
        btn.style.borderColor = isPlaying ? C.accent : C.btnBd;
      });
    }

    // ---------- Paragraph & Continuous Reading Engine (with optional Pre-generated MP3 Support) ----------
    function stopParaAudio() {
      if (paraAudio) {
        try { paraAudio.pause(); paraAudio.currentTime = 0; } catch {}
        paraAudio = null;
      }
    }

    function stopReading(updateUI) {
      const prev = state.speakRow;
      speakSessionId += 1;
      clearTimeout(loopTimer);
      loopTimer = 0;
      stopWordAudio();
      stopParaAudio();
      if (typeof window !== "undefined" && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
      state.speakRow = null;
      state.speakMode = null;
      if (updateUI) updateSpeakingRowUI(prev, null, null);
    }

    function splitSentences(text) {
      const clean = String(text || "").replace(/\s+/g, " ").trim();
      if (!clean) return [];
      const chunks = clean.match(/[^.!?]+[.!?]*\s*/g) || [clean];
      const merged = [];
      for (const c of chunks) {
        const s = c.trim();
        if (!s) continue;
        if (merged.length && merged[merged.length - 1].length + s.length < 140) {
          merged[merged.length - 1] += " " + s;
        } else {
          merged.push(s);
        }
      }
      return merged;
    }

    function readParagraph(rowIdx, mode) {
      while (rowIdx < P.length && P[rowIdx][0] === "img") rowIdx++;
      if (rowIdx >= P.length) {
        stopReading(true);
        return;
      }

      const prevRow = state.speakRow;
      speakSessionId += 1;
      const mySession = speakSessionId;
      clearTimeout(loopTimer);
      stopWordAudio();
      stopParaAudio();
      if (typeof window !== "undefined" && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch {}
      }

      state.speakRow = rowIdx;
      state.speakMode = mode;
      markActive();
      updateSpeakingRowUI(prevRow, rowIdx, mode);

      const rowNode = document.getElementById("row-wrap-" + rowIdx);
      if (rowNode && mode === "continuous") {
        rowNode.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      const onParagraphDone = () => {
        if (mySession !== speakSessionId) return;
        if (mode === "loop") {
          loopTimer = setTimeout(() => { if (mySession === speakSessionId) readParagraph(rowIdx, "loop"); }, 1200);
        } else if (mode === "continuous") {
          loopTimer = setTimeout(() => { if (mySession === speakSessionId) readParagraph(rowIdx + 1, "continuous"); }, 420);
        } else {
          const old = state.speakRow;
          state.speakRow = null;
          state.speakMode = null;
          updateSpeakingRowUI(old, null, null);
        }
      };

      const startTTSFallback = () => {
        if (mySession !== speakSessionId) return;
        if (typeof window === "undefined" || !window.speechSynthesis) {
          state.ttsUnavailable = true;
          stopReading(true);
          return;
        }
        const chunks = splitSentences(P[rowIdx][1]);
        let ci = 0;
        const nextChunk = () => {
          if (mySession !== speakSessionId) return;
          if (ci >= chunks.length) { onParagraphDone(); return; }
          speakTTSOnce(chunks[ci++], state.rate, () => { if (mySession === speakSessionId) nextChunk(); }, () => { if (mySession === speakSessionId) stopReading(true); });
        };
        nextChunk();
      };

      // Priority 1: Pre-generated OpenAI MP3 if configured on article
      if (META.audioDir && typeof Audio !== "undefined") {
        const audioUrl = META.audioDir.replace(/\/$/, "") + "/p" + String(rowIdx).padStart(3, "0") + ".mp3";
        const a = new Audio(audioUrl);
        a.playbackRate = state.rate;
        paraAudio = a;
        let fell = false;
        const fail = () => { if (fell || mySession !== speakSessionId) return; fell = true; startTTSFallback(); };
        a.onended = onParagraphDone;
        a.onerror = fail;
        const pr = a.play();
        if (pr && typeof pr.catch === "function") pr.catch(fail);
        return;
      }

      startTTSFallback();
    }

    // ---------- Vocab & Online Chinese Lookup ----------
    function isWordSaved(word) {
      const w = String(word || "").toLowerCase();
      return loadVocabBook().some((x) => x.word.toLowerCase() === w);
    }

    function toggleSaveWord(entry) {
      const cur = loadVocabBook();
      const idx = cur.findIndex((x) => x.word.toLowerCase() === entry.word.toLowerCase());
      if (idx >= 0) cur.splice(idx, 1);
      else {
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
      updateVocabCountersUI();
      renderWordSheet();
    }

    function saveOnlineCacheEntry(lw, entry) {
      persistedOnlineCache[lw] = entry;
      const keys = Object.keys(persistedOnlineCache);
      if (keys.length > 300) {
        delete persistedOnlineCache[keys[0]];
      }
      writeJson(ONLINE_CACHE_KEY, persistedOnlineCache);
    }

    function fetchOnlineBilingualDef(word) {
      const lw = word.toLowerCase();
      const cached = persistedOnlineCache[lw];
      if (cached && state.pop && state.pop.word.toLowerCase() === lw) {
        state.pop.onlineZh = cached.zh || "";
        state.pop.onlineIpa = cached.ipa || "";
        state.pop.onlinePos = cached.pos || "";
        state.pop.onlineDef = cached.def || "";
        state.pop.loading = false;
        renderWordSheet();
        return;
      }

      const zhPromise = fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(lw) + "&langpair=en|zh-CN")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const t = d?.responseData?.translatedText || "";
          return /[\u4e00-\u9fff]/.test(t) ? t.trim() : "";
        })
        .catch(() => "");

      const enPromise = fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(lw))
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!Array.isArray(data) || !data[0]) return {};
          const first = data[0];
          const ph = first.phonetic || (first.phonetics || []).find((p) => p.text)?.text || "";
          const m = (first.meanings || [])[0];
          return {
            ipa: ph.replace(/^\/|\/$/g, ""),
            pos: m?.partOfSpeech || "",
            def: m?.definitions?.[0]?.definition || ""
          };
        })
        .catch(() => ({}));

      Promise.all([zhPromise, enPromise]).then(([zh, enObj]) => {
        const entry = { zh: zh || "", ipa: enObj.ipa || "", pos: enObj.pos || "", def: enObj.def || "" };
        if (entry.zh || entry.def || entry.ipa) saveOnlineCacheEntry(lw, entry);
        if (state.pop && state.pop.word.toLowerCase() === lw) {
          state.pop.onlineZh = entry.zh;
          state.pop.onlineIpa = entry.ipa;
          state.pop.onlinePos = entry.pos;
          state.pop.onlineDef = entry.def;
          state.pop.loading = false;
          renderWordSheet();
        }
      });
    }

    // ---------- Floating Bottom Word Sheet (Zero Main-Body Reflow!) ----------
    function renderHighlightedSentence(sentence, targetWord, C) {
      const re = new RegExp("(" + targetWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z’']*)", "gi");
      return String(sentence || "").split(re).map((part, idx) =>
        idx % 2 === 1
          ? el("span", { className: "ctx-mark", style: { background: C.hlBg, color: C.hlText } }, part)
          : el("span", null, part)
      );
    }

    function renderWordSheet() {
      let host = document.getElementById("word-sheet-host");
      if (!state.pop) {
        if (host) host.remove();
        return;
      }
      if (!host) {
        host = document.createElement("div");
        host.id = "word-sheet-host";
        document.body.appendChild(host);
      }
      host.innerHTML = "";

      const { dark, C } = getTheme();
      const pop = state.pop;
      const hit = pop.localHit;
      const displayWord = hit ? hit.key : pop.word;
      const ipaText = hit ? hit.ipa : (pop.onlineIpa || "");
      const posRaw = hit ? hit.pos : (pop.onlinePos || "");
      const posLabel = formatPos(posRaw);
      const zhMeaning = hit ? hit.zh : (pop.onlineZh || "");
      const enDef = !hit ? (pop.onlineDef || "") : "";
      const savedFlag = isWordSaved(displayWord);
      const exampleSent = extractSentence(pop.enText, pop.word);
      const morphHints = analyzeMorphology(pop.word, displayWord, lookupAnyLocal);
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };

      const sheet = el(
        "div",
        { className: "word-sheet", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        // Header row: word + audio + bookmark + close
        el(
          "div",
          { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
          el(
            "div",
            { style: { display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" } },
            el("span", { style: { fontSize: "23px", fontWeight: "800", color: dark ? C.hlText : C.text } }, displayWord),
            ipaText && el("span", { style: { color: C.muted, fontSize: "14.5px" } }, "/" + ipaText + "/"),
            hit && hit.source === "shared" && el("span", { style: { fontSize: "11.5px", padding: "1px 6px", borderRadius: "999px", background: C.badgeBg, color: C.accent } }, "全站词库")
          ),
          el(
            "div",
            { style: { display: "flex", gap: "6px", alignItems: "center" } },
            el("button", {
              type: "button", className: "btn",
              style: savedFlag
                ? { background: "#eab308", color: "#1f2328", border: "none", fontWeight: "700" }
                : { ...btnStyle, fontWeight: "600" },
              onClick: () => toggleSaveWord({
                word: displayWord, ipa: ipaText, pos: posRaw, zh: zhMeaning || enDef, example: exampleSent
              })
            }, savedFlag ? "★ 已收藏" : "☆ 生词本"),
            el("button", {
              type: "button", className: "btn", style: btnStyle,
              onClick: () => { state.pop = null; renderWordSheet(); }
            }, "✕")
          )
        ),
        // Chinese meaning (primary!)
        el(
          "div",
          { style: { marginTop: "8px", fontSize: "16.5px", lineHeight: "1.55" } },
          posLabel && el("span", { style: { color: C.pos, fontWeight: "600", marginRight: "8px", fontSize: "14px" } }, posLabel),
          zhMeaning
            ? el("span", { style: { fontWeight: "600", color: C.text } }, zhMeaning)
            : pop.loading
              ? el("span", { style: { color: C.muted, fontSize: "14px" } }, "正在查询中文释义…")
              : el("span", { style: { color: C.muted, fontSize: "14px" } }, "暂未获取到在线中文释义，可参考下方语境对照或点有道详查。")
        ),
        // Optional short English definition
        enDef && el("div", { style: { marginTop: "4px", fontSize: "13px", color: C.muted } }, "英英参考：" + enDef),
        // Morphology & Affix pills
        morphHints.length > 0 && el(
          "div",
          null,
          morphHints.map((h) => el("span", { className: "morph-pill", style: { background: C.card, border: "1px solid " + C.line, color: C.sub } }, "🧩 " + h))
        ),
        // Context bilingual box (English sentence + corresponding Chinese translation)
        el(
          "div",
          { className: "ctx-box", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { style: { fontSize: "11.5px", fontWeight: "700", color: C.muted, marginBottom: "4px" } }, "📖 文中语境对照"),
          el("div", { style: { color: C.text } }, renderHighlightedSentence(exampleSent, pop.word, C)),
          pop.zhText && el("div", { style: { color: C.zh, marginTop: "4px", fontSize: "13px" } }, pop.zhText.length > 160 ? pop.zhText.slice(0, 157) + "…" : pop.zhText)
        ),
        // Audio & external dictionary actions
        el(
          "div",
          { style: { display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" } },
          el("button", {
            type: "button", className: "btn",
            style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
            onClick: () => playWord(displayWord)
          }, "🔊 标准美音"),
          el("button", {
            type: "button", className: "btn", style: btnStyle,
            title: "0.72 倍慢速清晰跟读，听清每个音节",
            onClick: () => playWord(displayWord, { rate: 0.72 })
          }, "🐢 慢速跟读"),
          pop.word.toLowerCase() !== displayWord.toLowerCase() && el("button", {
            type: "button", className: "btn", style: btnStyle,
            onClick: () => playWord(pop.word)
          }, "朗读原词形"),
          el("a", {
            className: "btn", style: btnStyle,
            href: "https://dict.youdao.com/result?word=" + encodeURIComponent(displayWord) + "&lang=en",
            target: "_blank", rel: "noreferrer"
          }, "有道详查 ↗")
        )
      );

      host.appendChild(el("div", {
        className: "word-sheet-backdrop",
        onClick: () => { state.pop = null; renderWordSheet(); }
      }));
      host.appendChild(sheet);
    }

    const vocabModal = createVocabModalController(getTheme, () => { updateVocabCountersUI(); renderWordSheet(); });
    const profileModal = createProfileModalController(getTheme, () => { renderPage(); renderWordSheet(); });

    function handleWordClick(tok, rowIdx, enText, zhText) {
      stopReading(true);
      markActive();
      const cleanWord = tok.replace(/[’']s$/, "");
      const localHit = lookupAnyLocal(cleanWord);
      const speakTarget = localHit ? localHit.key : cleanWord;
      playWord(speakTarget, () => { state.ttsUnavailable = true; });
      state.pop = {
        word: cleanWord,
        localHit,
        row: rowIdx,
        enText,
        zhText,
        onlineZh: "",
        onlineIpa: "",
        onlinePos: "",
        onlineDef: "",
        loading: !localHit
      };
      renderWordSheet();
      if (!localHit) fetchOnlineBilingualDef(cleanWord);
    }

    function renderEnNodes(en, zh, row, dark, C) {
      return en.split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/).map((tok) => {
        if (!/[A-Za-z]/.test(tok)) return el("span", null, tok);
        const k = tok.length >= (TOKEN_MIN_LEN || 2) ? lookupInDict(G, tok) : null;
        if (!k) {
          return el("span", {
            className: "w-plain",
            title: "点击听美音并查中文释义",
            onClick: () => handleWordClick(tok, row, en, zh)
          }, tok);
        }
        const st = state.hl
          ? {
              cursor: "pointer", color: C.hlText, background: C.hlBg,
              borderBottom: "2px solid " + C.hlLine, borderRadius: "3px",
              padding: "0 2px", fontWeight: dark ? "500" : "400"
            }
          : { cursor: "pointer", borderBottom: "1px dashed " + C.hlLine };
        return el("span", { style: st, onClick: () => handleWordClick(tok, row, en, zh) }, tok);
      });
    }

    function jumpTo(id) {
      state.drawerOpen = false;
      updateDrawerVisuals();
      if (id === "top-start") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function buildTocContent(C, isDrawer) {
      const useEnTitle = state.view === "en";
      const items = [
        el("a", {
          className: "toc-item", "data-toc-id": "top-start", href: "#top-start", style: { color: C.sub },
          onClick: (e) => { e.preventDefault(); jumpTo("top-start"); }
        }, useEnTitle ? "Introduction" : "开篇导言"),
        ...TOC.map((item) =>
          el("a", {
            className: "toc-item" + (item.level === 3 ? " lvl-3" : ""),
            "data-toc-id": item.id, href: "#" + item.id, style: { color: C.sub },
            onClick: (e) => { e.preventDefault(); jumpTo(item.id); }
          }, useEnTitle ? item.en : item.zh)
        ),
        el("a", {
          className: "toc-item", "data-toc-id": "vocab", href: "#vocab", style: { color: C.sub, marginTop: "4px" },
          onClick: (e) => { e.preventDefault(); jumpTo("vocab"); }
        }, (useEnTitle ? "Vocabulary" : "文末词汇表") + "（" + usedWords.length + "）")
      ];

      return [
        el("div", { className: "toc-header", style: { borderBottom: "1px solid " + C.line, color: C.text } },
          el("span", null, "章节导航" + (TOC.length ? "（" + TOC.length + "）" : "")),
          el("button", {
            type: "button", className: "btn",
            style: { padding: "2px 7px", fontSize: "12px", border: "1px solid " + C.btnBd, background: C.btnBg, color: C.muted },
            onClick: () => {
              if (isDrawer) { state.drawerOpen = false; updateDrawerVisuals(); }
              else { state.tocOpenDesktop = false; persist(); renderPage(); }
            }
          }, isDrawer ? "✕" : "收起")
        ),
        el("nav", { className: "toc-list", "aria-label": "章节目录" }, items),
        el("div", { className: "toc-footer", style: { borderTop: "1px solid " + C.line } },
          el("a", { className: "toc-foot-link", href: "index.html", style: { color: C.link, background: C.card } }, "📚 全部文章"),
          el("a", {
            className: "toc-foot-link", href: "#top-start", style: { color: C.sub, background: C.card },
            onClick: (e) => { e.preventDefault(); jumpTo("top-start"); }
          }, "↑ 回顶部")
        )
      ];
    }

    function updateDrawerVisuals() {
      const bd = document.getElementById("drawer-backdrop");
      const dr = document.getElementById("toc-drawer");
      if (bd) bd.classList.toggle("open", state.drawerOpen);
      if (dr) dr.classList.toggle("open", state.drawerOpen);
    }

    // ---------- ScrollSpy, Progress Bar & Auto-Save Resume Position ----------
    let lastResumeSave = 0;
    function saveResumePosition(pct) {
      const now = Date.now();
      if (now - lastResumeSave < 1800) return;
      lastResumeSave = now;
      if (pct < 3) return;
      // Find first visible paragraph row
      let visibleRow = 0;
      for (let i = 0; i < P.length; i++) {
        const node = document.getElementById("row-wrap-" + i);
        if (!node) continue;
        if (node.getBoundingClientRect().top >= 60) { visibleRow = i; break; }
      }
      const rm = loadResumeMap();
      rm[META.file] = { rowIdx: visibleRow, pct: Math.round(pct), updatedAt: now };
      saveResumeMap(rm);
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

      saveResumePosition(pct);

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
      scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; updateScrollSpyAndProgress(); });
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (profileModal.isOpen()) { profileModal.close(); return; }
        if (vocabModal.isOpen()) { vocabModal.close(); return; }
        if (state.pop) { state.pop = null; renderWordSheet(); return; }
        if (state.drawerOpen) { state.drawerOpen = false; updateDrawerVisuals(); }
      }
    });

    function toggleToc() {
      if (window.innerWidth >= 1180) {
        state.tocOpenDesktop = !state.tocOpenDesktop;
        persist();
        renderPage();
      } else {
        state.drawerOpen = !state.drawerOpen;
        updateDrawerVisuals();
      }
    }

    function cycleViewMobile() {
      const order = ["both", "blind", "en", "zh"];
      const next = order[(order.indexOf(state.view) + 1) % order.length];
      state.view = next;
      if (next === "blind") state.revealedRows.clear();
      if (next === "zh") { state.pop = null; renderWordSheet(); }
      persist();
      renderPage();
    }

    function renderPage() {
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
      const prof = getActiveProfile();
      const vocabCount = loadVocabBook().length;
      const readMap = loadReadMap();
      const isFinished = !!readMap[META.file];
      const articleSec = (Number(loadTimeStats().byArticle[META.file]) || 0) + pendingSec;

      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const makeSeg = (active, label, onClick) =>
        el("button", {
          type: "button", className: "btn",
          style: { background: active ? C.accent : C.btnBg, color: active ? C.accentText : C.text, fontWeight: active ? "700" : "400" },
          onClick
        }, label);

      const sidebar = el("aside", {
        className: "toc-sidebar" + (state.tocOpenDesktop ? "" : " collapsed"),
        style: { background: C.tocBg, border: "1px solid " + C.line }
      }, ...buildTocContent(C, false));

      const backdrop = el("div", {
        id: "drawer-backdrop",
        className: "drawer-backdrop" + (state.drawerOpen ? " open" : ""),
        onClick: () => { state.drawerOpen = false; updateDrawerVisuals(); }
      });
      const drawer = el("aside", {
        id: "toc-drawer",
        className: "toc-drawer" + (state.drawerOpen ? " open" : ""),
        style: { background: C.tocBg, borderRight: "1px solid " + C.line }
      }, ...buildTocContent(C, true));

      const main = el("main", { className: "main-col", id: "top-start" });

      // Top breadcrumb
      main.appendChild(
        el("div", { className: "top-crumb" },
          el("a", { href: "index.html", style: { color: C.link, textDecoration: "none", fontWeight: "500" } }, "← 返回总目录"),
          el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" } },
            el("span", { className: "crumb-badge", style: { background: C.card, color: C.sub, border: "1px solid " + C.line } },
              "第 " + META.num + "/" + META.totalCount + " 篇 · " + enWordCount.toLocaleString() + " 词"
            ),
            el("span", { id: "article-time-badge", className: "crumb-badge", style: { background: C.card, color: C.sub, border: "1px solid " + C.line } },
              "⏱️ 本篇已读 " + formatDuration(articleSec, true)
            ),
            isFinished && el("span", { className: "crumb-badge", style: { background: "rgba(22,163,74,0.14)", color: "#16a34a" } }, "✓ 已读完"),
            el("button", {
              type: "button", className: "btn",
              style: { ...btnStyle, padding: "2px 9px", fontSize: "12px", borderRadius: "999px" },
              onClick: () => profileModal.open()
            }, "👤 " + prof.name)
          )
        )
      );

      if (showZh) main.appendChild(el("h1", { style: { fontSize: "28px", lineHeight: "1.35", margin: "6px 0 4px", color: C.text } }, META.titleZh));
      if (showEn) {
        main.appendChild(el("div", {
          style: {
            fontSize: state.view === "en" ? "27px" : "17.5px",
            fontWeight: state.view === "en" ? "700" : "400",
            margin: state.view === "en" ? "6px 0 4px" : "0 0 2px",
            color: state.view === "en" ? C.text : C.sub, lineHeight: "1.4"
          }
        }, META.titleEn));
      }
      main.appendChild(
        el("div", { style: { fontSize: "13.5px", color: C.muted, margin: "6px 0 10px" } },
          META.metaAuthor,
          META.origUrl && el("a", { style: { color: C.link }, href: META.origUrl, target: "_blank", rel: "noreferrer" }, META.linkText)
        )
      );

      // View mode short labels for mobile single-line bar
      const viewNames = { both: "中英对照", blind: "盲读(点看)", en: "纯英文", zh: "纯中文" };
      const isPlayingAny = state.speakRow !== null;

      // Sticky Toolbar (desktop full / mobile compact 4-button single row)
      const toolbar = el(
        "div",
        { className: "toolbar", style: { background: C.bar, borderBottom: "1px solid " + C.line } },
        el("button", { type: "button", className: "btn", style: { ...btnStyle, fontWeight: "600" }, onClick: toggleToc }, "☰ 目录"),

        // Mobile compact controls
        el("span", { className: "toolbar-mobile-only" },
          el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" }, onClick: cycleViewMobile }, viewNames[state.view] + " ▾"),
          showEn && el("button", {
            type: "button", className: "btn", "data-global-play-btn": "1",
            style: isPlayingAny ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" } : btnStyle,
            onClick: () => { if (state.speakMode) stopReading(true); else readParagraph(0, "continuous"); }
          }, isPlayingAny ? "⏹ 停止" : "▶ 听读"),
          el("button", {
            type: "button", className: "btn",
            style: state.mobileSettingsOpen ? { background: C.accent, color: C.accentText, border: "none" } : btnStyle,
            onClick: () => { state.mobileSettingsOpen = !state.mobileSettingsOpen; renderPage(); }
          }, "⚙ 设置")
        ),

        // Desktop full controls
        el("span", { className: "toolbar-desktop-only" },
          el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(state.view === "both", "中英对照", () => { state.view = "both"; persist(); renderPage(); }),
            makeSeg(state.view === "blind", "盲读(点看)", () => { state.view = "blind"; state.revealedRows.clear(); persist(); renderPage(); }),
            makeSeg(state.view === "en", "纯英文", () => { state.view = "en"; persist(); renderPage(); }),
            makeSeg(state.view === "zh", "纯中文", () => { state.view = "zh"; state.pop = null; renderWordSheet(); persist(); renderPage(); })
          ),
          isBlind && el("button", {
            type: "button", className: "btn", style: btnStyle,
            onClick: () => {
              const revealAll = state.revealedRows.size === 0;
              state.revealedRows.clear();
              document.querySelectorAll(".zh-mask-wrap").forEach((wrap) => {
                const ridx = Number(wrap.getAttribute("data-row-idx"));
                if (revealAll) state.revealedRows.add(ridx);
                wrap.classList.toggle("revealed", revealAll);
                wrap.classList.toggle("masked", !revealAll);
              });
              renderPage();
            }
          }, state.revealedRows.size > 0 ? "全部遮住" : "全部揭晓"),
          showEn && el("button", {
            type: "button", className: "btn", "data-global-play-btn": "1",
            style: isPlayingAny ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" } : btnStyle,
            onClick: () => { if (state.speakMode) stopReading(true); else readParagraph(0, "continuous"); }
          }, isPlayingAny ? "⏹ 停止" : "▶ 听读"),
          showEn && el("button", {
            type: "button", className: "btn", style: btnStyle,
            title: "切换朗读语速",
            onClick: () => {
              state.rate = SPEEDS[(SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length];
              persist();
              if (state.speakRow !== null) readParagraph(state.speakRow, state.speakMode);
              else renderPage();
            }
          }, state.rate + "x"),
          el("button", {
            type: "button", className: "btn", "data-vocab-count-btn": "1", style: btnStyle,
            onClick: () => vocabModal.open("list")
          }, "⭐ 生词本" + (vocabCount ? "(" + vocabCount + ")" : "")),
          el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
            makeSeg(state.mode === "light", "浅", () => { state.mode = "light"; persist(); renderPage(); renderWordSheet(); }),
            makeSeg(state.mode === "dark", "深", () => { state.mode = "dark"; persist(); renderPage(); renderWordSheet(); }),
            makeSeg(state.mode === "auto", "自", () => { state.mode = "auto"; persist(); renderPage(); renderWordSheet(); })
          ),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.fs = Math.max(14, state.fs - 1); persist(); renderPage(); } }, "A−"),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.fs = Math.min(28, state.fs + 1); persist(); renderPage(); } }, "A+"),
          showEn && el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.hl = !state.hl; persist(); renderPage(); } }, state.hl ? "隐藏高亮" : "高亮")
        )
      );
      main.appendChild(toolbar);

      // Mobile expanded settings popover
      if (state.mobileSettingsOpen) {
        main.appendChild(
          el("div", { className: "mobile-settings-pop", style: { background: C.card, border: "1px solid " + C.line } },
            el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
              makeSeg(state.mode === "light", "浅色", () => { state.mode = "light"; persist(); renderPage(); renderWordSheet(); }),
              makeSeg(state.mode === "dark", "深色", () => { state.mode = "dark"; persist(); renderPage(); renderWordSheet(); }),
              makeSeg(state.mode === "auto", "自动", () => { state.mode = "auto"; persist(); renderPage(); renderWordSheet(); })
            ),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.fs = Math.max(14, state.fs - 1); persist(); renderPage(); } }, "字号− (" + state.fs + ")"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.fs = Math.min(28, state.fs + 1); persist(); renderPage(); } }, "字号+"),
            showEn && el("button", {
              type: "button", className: "btn", style: btnStyle,
              onClick: () => { state.rate = SPEEDS[(SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length]; persist(); renderPage(); }
            }, "语速 " + state.rate + "x"),
            showEn && el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { state.hl = !state.hl; persist(); renderPage(); } }, state.hl ? "隐藏高亮" : "开启高亮"),
            el("button", { type: "button", className: "btn", "data-vocab-count-btn": "1", style: btnStyle, onClick: () => vocabModal.open("list") }, "⭐ 生词本" + (vocabCount ? "(" + vocabCount + ")" : "")),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => profileModal.open() }, "👤 档案与同步")
          )
        );
      }

      // Resume reading banner if user read this article previously
      if (state.resumeInfo) {
        const ri = state.resumeInfo;
        main.appendChild(
          el("div", { className: "resume-banner", style: { background: C.badgeBg, border: "1px solid " + C.accent, color: C.text } },
            el("span", null, "📍 上次精读到约 ", el("b", null, ri.pct + "%"), " 的位置"),
            el("div", { style: { display: "flex", gap: "6px" } },
              el("button", {
                type: "button", className: "btn",
                style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600", padding: "4px 12px" },
                onClick: () => {
                  const target = document.getElementById("row-wrap-" + ri.rowIdx);
                  state.resumeInfo = null;
                  const banner = document.querySelector(".resume-banner");
                  if (banner) banner.remove();
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "center" });
                    target.classList.add("resume-flash");
                    setTimeout(() => target.classList.remove("resume-flash"), 1900);
                  }
                }
              }, "继续阅读 →"),
              el("button", {
                type: "button", className: "btn", style: { ...btnStyle, padding: "4px 8px" },
                onClick: () => {
                  state.resumeInfo = null;
                  const banner = document.querySelector(".resume-banner");
                  if (banner) banner.remove();
                }
              }, "✕")
            )
          )
        );
      }

      if (showEn) {
        const tip = isBlind
          ? "盲读模式：先读英文，卡壳时轻点模糊中文即可揭晓；点任意英文词底部弹出中文精解与美音；段尾 🔊 读本段 / ▶ 从此连播 / 🔁 循环跟读。"
          : "提示：点任意英文单词立刻听真人美音并看中文精解与原句语境；段尾 🔊 读本段、▶ 从此连播、🔁 循环跟读。";
        main.appendChild(el("div", { style: { fontSize: "12.5px", color: C.muted, margin: "2px 0 8px" } }, tip));
      }

      if (COVER && COVER.src) {
        main.appendChild(el("div", { className: "fig" }, el("img", { src: COVER.src, alt: COVER.alt || META.titleZh, decoding: "async" })));
      }

      // Paragraphs (with lazy images & 0-reflow blind toggle & per-row playback)
      P.forEach(([kind, en, zh], i) => {
        if (kind === "img") {
          main.appendChild(el("div", { className: "fig" }, el("img", { src: en, alt: zh || "", loading: "lazy", decoding: "async" })));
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
            ? el("div", {
                className: "zh-mask-wrap " + (isRevealed ? "revealed" : "masked"),
                "data-row-idx": String(i),
                style: { color: isH || isH3 ? C.text : C.zh },
                onClick: function () {
                  // Zero full-page reflow toggle! (<1ms)
                  const nowRevealed = !state.revealedRows.has(i);
                  if (nowRevealed) state.revealedRows.add(i);
                  else state.revealedRows.delete(i);
                  this.classList.toggle("revealed", nowRevealed);
                  this.classList.toggle("masked", !nowRevealed);
                }
              },
                el("span", { className: "zh-text" }, kind === "li" ? "• " : "", zh),
                el("span", { className: "zh-mask-hint", style: { background: C.sheet, color: C.accent, border: "1px solid " + C.btnBd } }, "点击看译文")
              )
            : el("div", { style: { color: isH || isH3 ? C.text : C.zh } }, kind === "li" ? "• " : "", zh)
          : null;

        const paraTools = showEn
          ? el("span", { className: "para-tools" },
              el("button", {
                type: "button", className: "mini-btn", "data-act": "single",
                title: "朗读本段（" + state.rate + "x）",
                onClick: (e) => { e.stopPropagation(); if (state.speakRow === i && state.speakMode === "single") stopReading(true); else readParagraph(i, "single"); }
              }, isSpeakingThis && state.speakMode === "single" ? "⏹" : "🔊"),
              el("button", {
                type: "button", className: "mini-btn", "data-act": "continuous",
                title: "从本段开始往下连播",
                style: isSpeakingThis && state.speakMode === "continuous" ? { color: C.accent } : null,
                onClick: (e) => { e.stopPropagation(); if (state.speakRow === i && state.speakMode === "continuous") stopReading(true); else readParagraph(i, "continuous"); }
              }, isSpeakingThis && state.speakMode === "continuous" ? "⏹" : "▶"),
              el("button", {
                type: "button", className: "mini-btn", "data-act": "loop",
                title: "循环跟读本段（影子跟读）",
                style: isSpeakingThis && state.speakMode === "loop" ? { color: C.accent, fontWeight: "700" } : null,
                onClick: (e) => { e.stopPropagation(); if (state.speakRow === i && state.speakMode === "loop") stopReading(true); else readParagraph(i, "loop"); }
              }, isSpeakingThis && state.speakMode === "loop" ? "⏹循环" : "🔁")
            )
          : null;

        const rowDiv = el(
          "div",
          {
            id: "row-wrap-" + i,
            className: "row" + (showEn && showZh ? "" : " one") + (isH ? " is-head" : isH3 ? " is-h3" : "") + (isSpeakingThis ? " speaking" : ""),
            style: rowStyle
          },
          (isH || isH3) && el("span", { id: "sec-" + i, style: { position: "absolute", width: "0", height: "0", scrollMarginTop: "76px" } }),
          showEn && el("div", { className: "en-cell" },
            kind === "li" ? el("span", { style: { color: C.muted } }, "• ") : null,
            renderEnNodes(en, zh, i, dark, C),
            paraTools
          ),
          zhNode
        );
        if (isH || isH3) {
          rowDiv.id = "sec-" + i;
          rowDiv.setAttribute("data-row-wrap", String(i));
          // Keep row-wrap id accessible via wrapper or handle both ids cleanly:
        }
        // Use clean single id on heading anchor + always keep row-wrap-i on outer container
        if (isH || isH3) {
          const wrap = el("div", { id: "sec-" + i, style: { scrollMarginTop: "76px" } });
          rowDiv.id = "row-wrap-" + i;
          // remove dummy span inside
          if (rowDiv.firstChild && rowDiv.firstChild.tagName === "SPAN" && rowDiv.firstChild.id === "sec-" + i) {
            rowDiv.removeChild(rowDiv.firstChild);
          }
          wrap.appendChild(rowDiv);
          main.appendChild(wrap);
        } else {
          main.appendChild(rowDiv);
        }
      });

      // Reading completion check-in card
      main.appendChild(
        el("div", {
          className: "checkin-box",
          style: { background: isFinished ? "rgba(22,163,74,0.10)" : C.card, border: "1px solid " + (isFinished ? "#16a34a" : C.line) }
        },
          el("div", null,
            el("div", { style: { fontSize: "16px", fontWeight: "700", color: isFinished ? "#16a34a" : C.text } },
              isFinished ? "🎉 已完成本篇精读打卡！（+" + enWordCount.toLocaleString() + " 英文词）" : "读完这篇文章了吗？打个卡记录你的阅读量！"
            ),
            el("div", { style: { fontSize: "13.5px", color: C.sub, marginTop: "3px" } },
              "当前学习者：" + prof.name + " · 本篇共 " + enWordCount.toLocaleString() + " 英文词 · 本篇累计精读 " + formatDuration(articleSec, true)
            )
          ),
          el("button", {
            type: "button", className: "btn",
            style: isFinished ? { ...btnStyle, padding: "8px 16px" } : { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "9px 18px", fontSize: "14px" },
            onClick: () => {
              flushReadingTime();
              const rm = loadReadMap();
              if (rm[META.file]) delete rm[META.file];
              else rm[META.file] = { wordCount: enWordCount, finishedAt: Date.now() };
              saveReadMap(rm);
              renderPage();
            }
          }, isFinished ? "取消已读标记" : "✅ 标记本篇已读完")
        )
      );

      // Prev / Next switcher
      main.appendChild(
        el("nav", { className: "article-nav", style: { borderTop: "1px solid " + C.line }, "aria-label": "文章切换" },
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
        )
      );

      // Vocabulary section
      main.appendChild(
        el("h2", { id: "vocab", style: { marginTop: "36px", color: C.text, fontSize: state.fs + 5 + "px", scrollMarginTop: "76px" } }, "文末核心词汇表（共 " + usedWords.length + " 词）")
      );
      const grid = el("div", { className: "vocab-grid" },
        usedWords.map((k) => {
          const d = parse(G[k]);
          const savedFlag = isWordSaved(k);
          return el("div", { className: "vocab-card", style: { border: "1px solid " + C.line, background: C.card, color: C.text } },
            el("b", { style: { color: dark ? C.hlText : C.text } }, k),
            " ",
            el("span", { style: { color: C.muted } }, "/" + d.ipa + "/"),
            " ",
            el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "0 6px", fontSize: "12px" }, onClick: () => playWord(k) }, "🔊"),
            " ",
            el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "0 5px", fontSize: "12px" }, title: "慢速跟读", onClick: () => playWord(k, { rate: 0.72 }) }, "🐢"),
            " ",
            el("button", {
              type: "button", className: "btn", "data-vocab-star": k,
              style: { ...btnStyle, padding: "0 6px", fontSize: "12px", color: savedFlag ? "#eab308" : C.muted },
              title: savedFlag ? "移出生词本" : "加入生词本",
              onClick: () => toggleSaveWord({ word: k, ipa: d.ipa, pos: d.pos, zh: d.zh, example: "" })
            }, savedFlag ? "★" : "☆"),
            el("br"),
            el("span", { style: { color: C.pos, fontSize: "12.5px" } }, formatPos(d.pos)),
            " ",
            d.zh
          );
        })
      );
      main.appendChild(grid);

      const fabWrap = el("div", { className: "fab-wrap" },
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

    renderPage();
  };
})();
