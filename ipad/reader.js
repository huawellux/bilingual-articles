(function () {
  "use strict";

  const PREF_KEY = "bilingual_reader_prefs_v1";
  const PROFILES_KEY = "bilingual_profiles_v1";
  const VOCAB_BASE = "bilingual_vocab_book_v1";
  const READ_BASE = "bilingual_read_progress_v1";
  const CHAPTER_BASE = "bilingual_chapter_done_v1";
  const QUIZ_BASE = "bilingual_article_quiz_v1";
  const ENCOUNTER_BASE = "bilingual_word_encounters_v1";
  const KIDS_STICKERS_BASE = "bilingual_kids_stickers_v1";
  const TIME_BASE = "bilingual_time_stats_v1";
  const RESUME_BASE = "bilingual_resume_v1";
  const ONLINE_CACHE_KEY = "bilingual_online_dict_cache_v1";
  const SYNC_PREFIX_V1 = "BILINGUAL-SYNC-V1:";
  const SYNC_PREFIX_V2 = "BILINGUAL-SYNC-V2:";
  const R2_AUDIO_ORIGIN = "https://audio.bilingoread.tech";
  const SPEEDS = [0.75, 0.9, 1.0, 1.2];

  function resolveMediaAudioUrl(relPath) {
    const clean = String(relPath || "").replace(/^\/+/, "");
    if (!clean) return "";
    if (/^https?:\/\//i.test(clean)) return clean;
    if (typeof window !== "undefined" && window.location) {
      const proto = window.location.protocol;
      if (proto === "file:") return clean;
    }
    return R2_AUDIO_ORIGIN + "/" + clean;
  }
  const SRS_DAYS = [0, 1, 3, 7, 15];

  const BAD_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|hysterical|deranged|pipe organ|princess)/i;
  const GOOD_VOICES = [
    /^samantha$/i,
    /google us english/i,
    /microsoft (aria|jenny|guy|ana|christopher).*online|natural/i,
    /^(ava|allison|aaron|nicky|alex|evan|zoe|tom|karen|daniel)\b/i,
    /enhanced|premium|natural/i
  ];

  // 高频基础虚词不标顶部微注，保持行内微注清爽聚焦核心实词
  const COMMON_STOP_WORDS = new Set([
    "a","an","the","and","or","but","if","in","on","at","to","for","of","with","by","from","up","out","into","over","after","before","under","about","as","is","am","are","was","were","be","been","being","have","has","had","do","does","did","will","would","can","could","should","may","might","must","i","you","he","she","it","we","they","me","him","her","us","them","my","your","his","its","our","their","this","that","these","those","what","which","who","whom","whose","when","where","why","how","not","no","so","too","very","just","more","most","some","any","all","many","much","other","another","one","two","three","first","new","good","big","small","time","day","way","people","thing","make","go","get","know","take","see","come","think","look","want","give","use","find","tell","ask","work","try","need","feel","let","put","keep","begin","help","talk","turn","start","show","hear","play","run","move","like","live","believe","hold","bring","happen","write","sit","stand","lose","pay","meet","include","continue","set","learn","change","lead","understand","watch","follow","stop","create","speak","read","allow","add","spend","grow","open","walk","win","offer","remember","love","consider","appear","buy","wait","serve","die","send","expect","build","stay","fall","cut","reach","kill","remain","don't","doesn't","didn't","won't","can't","isn't","aren't","wasn't","weren't","it's","that's","you're","we're","they're","i'm","i've","you've","we've","i'll","you'll","let's","there","here","then","than","now","only","also","even","back","well","still","way","because","while"
  ]);

  const POS_ZH = {
    "n.": "n. 名词",
    "v.": "v. 动词",
    "vt.": "vt. 及物动词",
    "vi.": "vi. 不及物动词",
    "aux.": "aux. 助动词",
    "adj.": "adj. 形容词",
    "adv.": "adv. 副词",
    "prep.": "prep. 介词",
    "conj.": "conj. 连词",
    "pron.": "pron. 代词",
    "art.": "art. 冠词",
    "phr.": "phr. 短语搭配",
    "abbr.": "abbr. 缩写",
    "num.": "num. 数词",
    "int.": "int. 感叹词",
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
    if (raw.includes("/")) {
      return raw.split("/").map((p) => POS_ZH[p.trim().toLowerCase()] || p.trim()).join(" / ");
    }
    return raw;
  }

  const PREFIX_HINTS = [
    ["un", "否定/相反"], ["dis", "否定/分离"], ["mis", "错误/不当"], ["re", "再次/重新"],
    ["pre", "预先/在…之前"], ["over", "过度/超出"], ["under", "不足/在…之下"], ["sub", "次级/在…下面"],
    ["inter", "相互/在…之间"], ["anti", "反/对抗"], ["self-", "自我"], ["non-", "非/无"]
  ];
  const SUFFIX_HINTS = [
    ["less", "无…的（形容词）"], ["ful", "充满…的（形容词）"], ["ness", "…的状态（名词）"],
    ["ment", "行为或结果（名词）"], ["able", "能够被…的（形容词）"], ["ible", "能够被…的（形容词）"],
    ["tion", "行为/状态（名词）"], ["sion", "行为/状态（名词）"], ["ize", "使…化（动词）"],
    ["ise", "使…化（动词）"], ["ly", "…地（副词）"]
  ];

  // ---------- 存储与多成员档案管理 ----------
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

  function normalizeVocabItem(it) {
    if (!it || !it.word) return null;
    const mastered = !!it.mastered;
    const srsLevel = mastered ? 5 : Math.min(4, Math.max(0, Number(it.srsLevel) || 0));
    const nextReviewAt = mastered ? 0 : (Number(it.nextReviewAt) || 0);
    return { ...it, mastered, srsLevel, nextReviewAt };
  }

  function loadVocabBook(pid) {
    const arr = readJson(scopedKey(VOCAB_BASE, pid), []);
    return Array.isArray(arr) ? arr.map(normalizeVocabItem).filter(Boolean) : [];
  }
  function saveVocabBook(arr, pid) { writeJson(scopedKey(VOCAB_BASE, pid), arr); }

  function getDueVocab(pid) {
    const now = Date.now();
    return loadVocabBook(pid).filter((it) => !it.mastered && (Number(it.nextReviewAt) || 0) <= now);
  }

  function gradeVocabItem(word, grade, pid) {
    const cur = loadVocabBook(pid);
    const target = cur.find((x) => x.word.toLowerCase() === String(word || "").toLowerCase());
    if (!target) return;
    const now = Date.now();
    if (grade === "master") {
      target.mastered = true;
      target.srsLevel = 5;
      target.nextReviewAt = 0;
    } else if (grade === "again") {
      target.mastered = false;
      target.srsLevel = 0;
      target.nextReviewAt = now;
    } else {
      const nextLv = (Number(target.srsLevel) || 0) + 1;
      if (nextLv >= 5) {
        target.mastered = true;
        target.srsLevel = 5;
        target.nextReviewAt = 0;
      } else {
        target.mastered = false;
        target.srsLevel = nextLv;
        target.nextReviewAt = now + SRS_DAYS[nextLv] * 86400 * 1000;
      }
    }
    target.lastReviewedAt = now;
    saveVocabBook(cur, pid);
  }

  function formatSrsStatus(it) {
    if (it.mastered || it.srsLevel >= 5) return { text: "✓ 已掌握", due: false, mastered: true };
    const now = Date.now();
    const nr = Number(it.nextReviewAt) || 0;
    if (nr <= now) {
      return { text: it.srsLevel > 0 ? "🔔 到期复习 (Lv." + it.srsLevel + ")" : "🔔 待复习", due: true, mastered: false };
    }
    const diffHours = Math.max(1, Math.round((nr - now) / 3600000));
    const label = diffHours < 24 ? diffHours + "小时后复习" : Math.ceil(diffHours / 24) + "天后复习 (Lv." + it.srsLevel + ")";
    return { text: "⏳ " + label, due: false, mastered: false };
  }

  function loadReadMap(pid) {
    const obj = readJson(scopedKey(READ_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveReadMap(obj, pid) { writeJson(scopedKey(READ_BASE, pid), obj); }

  function loadChapterMap(pid) {
    const obj = readJson(scopedKey(CHAPTER_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveChapterMap(obj, pid) { writeJson(scopedKey(CHAPTER_BASE, pid), obj); }

  function loadQuizMap(pid) {
    const obj = readJson(scopedKey(QUIZ_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveQuizMap(obj, pid) { writeJson(scopedKey(QUIZ_BASE, pid), obj); }

  // 跨篇单词自然偶遇追踪器（7 次偶遇内化法则）
  function loadEncounters(pid) {
    const obj = readJson(scopedKey(ENCOUNTER_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveEncounters(obj, pid) { writeJson(scopedKey(ENCOUNTER_BASE, pid), obj); }

  function recordWordEncounter(word, articleNum, incrementBy = 1, pid) {
    const w = String(word || "").trim().toLowerCase();
    if (!w || w.length < 2) return 0;
    const map = loadEncounters(pid);
    const cur = map[w] || { c: 0, arts: [] };
    cur.c = (Number(cur.c) || 0) + incrementBy;
    if (articleNum && Array.isArray(cur.arts) && !cur.arts.includes(articleNum)) {
      cur.arts.push(articleNum);
    }
    map[w] = cur;
    saveEncounters(map, pid);
    return cur.c;
  }

  function recordBatchEncounters(words, articleNum, pid) {
    if (!Array.isArray(words) || !words.length) return;
    const map = loadEncounters(pid);
    for (const raw of words) {
      const w = String(raw || "").trim().toLowerCase();
      if (!w || w.length < 3 || COMMON_STOP_WORDS.has(w)) continue;
      const cur = map[w] || { c: 0, arts: [] };
      if (articleNum && !cur.arts.includes(articleNum)) {
        cur.c = (Number(cur.c) || 0) + 1;
        cur.arts.push(articleNum);
        map[w] = cur;
      }
    }
    saveEncounters(map, pid);
  }

  function loadKidsStickers(pid) {
    const obj = readJson(scopedKey(KIDS_STICKERS_BASE, pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveKidsStickers(obj, pid) { writeJson(scopedKey(KIDS_STICKERS_BASE, pid), obj); }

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

  // 合并计算累计阅读英文词数（兼容 lv1 / lv2 / lv3 各阶梯已读词数与章节打卡词数）
  function computeReadProgressSummary(cards, pid) {
    const readMap = loadReadMap(pid);
    const chapMap = loadChapterMap(pid);
    let finishedCount = 0;
    let inProgressCount = 0;
    let totalReadWords = 0;

    for (const c of cards || []) {
      // 检查 lv1 / lv2 / lv3 任意阶梯完成度
      let artWords = 0;
      let anyDone = false;
      for (const tier of ["lv1", "lv2", "lv3"]) {
        const key = tier === "lv3" ? c.file : c.file + "#" + tier;
        const rmEntry = readMap[key];
        if (rmEntry) {
          anyDone = true;
          const tw = Number(rmEntry.wordCount) || (tier === "lv3" ? Number(c.wordCount) : 0) || 0;
          artWords += tw;
        } else {
          const chObj = chapMap[key];
          if (chObj && typeof chObj === "object") {
            artWords += Object.values(chObj).reduce((s, v) => s + (Number(v) || 0), 0);
          }
        }
      }
      if (anyDone) finishedCount += 1;
      else if (artWords > 0) inProgressCount += 1;
      totalReadWords += artWords;
    }
    return { finishedCount, inProgressCount, totalReadWords };
  }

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

  // ---------- V2 压缩同步码 ----------
  function bytesToBase64(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function base64ToBytes(b64) {
    const std = b64.replace(/-/g, "+").replace(/_/g, "/");
    const pad = std + "===".slice((std.length + 3) % 4);
    const bin = atob(pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function encodeUtf8Base64(str) { return bytesToBase64(new TextEncoder().encode(str)); }
  function decodeUtf8Base64(b64) { return new TextDecoder().decode(base64ToBytes(b64)); }

  async function deflateStringToUrlB64(str) {
    if (typeof CompressionStream === "undefined") return null;
    const input = new TextEncoder().encode(str);
    const cs = new CompressionStream("deflate-raw");
    const writer = cs.writable.getWriter();
    writer.write(input);
    writer.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    return bytesToBase64(new Uint8Array(buf)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  async function inflateUrlB64ToString(b64) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("当前浏览器版本较旧，请使用 JSON 备份文件导入");
    }
    const compressed = base64ToBytes(b64);
    const ds = new DecompressionStream("deflate-raw");
    const writer = ds.writable.getWriter();
    writer.write(compressed);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new TextDecoder().decode(new Uint8Array(buf));
  }

  function exportProfilePayload(pid) {
    const st = loadProfilesState();
    const prof = st.profiles.find((p) => p.id === (pid || st.activeId)) || st.profiles[0];
    return {
      version: 2,
      exportedAt: Date.now(),
      profileName: prof.name,
      vocab: loadVocabBook(prof.id),
      readMap: loadReadMap(prof.id),
      chapterMap: loadChapterMap(prof.id),
      quizMap: loadQuizMap(prof.id),
      encounters: loadEncounters(prof.id),
      kidsStickers: loadKidsStickers(prof.id),
      timeStats: loadTimeStats(prof.id)
    };
  }

  function encodeSyncCode(pid) {
    return SYNC_PREFIX_V1 + encodeUtf8Base64(JSON.stringify(exportProfilePayload(pid)));
  }

  async function encodeSyncCodeAsync(pid) {
    const json = JSON.stringify(exportProfilePayload(pid));
    try {
      const zipped = await deflateStringToUrlB64(json);
      if (zipped) return SYNC_PREFIX_V2 + zipped;
    } catch {}
    return SYNC_PREFIX_V1 + encodeUtf8Base64(json);
  }

  function normalizeParsedPayload(data) {
    if (!data || typeof data !== "object" || (!Array.isArray(data.vocab) && !data.readMap && !data.timeStats && !data.kidsStickers)) {
      throw new Error("同步码格式无效，请检查是否复制完整");
    }
    return {
      profileName: typeof data.profileName === "string" ? data.profileName : "",
      vocab: Array.isArray(data.vocab) ? data.vocab.map(normalizeVocabItem).filter(Boolean) : [],
      readMap: data.readMap && typeof data.readMap === "object" ? data.readMap : {},
      chapterMap: data.chapterMap && typeof data.chapterMap === "object" ? data.chapterMap : {},
      quizMap: data.quizMap && typeof data.quizMap === "object" ? data.quizMap : {},
      encounters: data.encounters && typeof data.encounters === "object" ? data.encounters : {},
      kidsStickers: data.kidsStickers && typeof data.kidsStickers === "object" ? data.kidsStickers : {},
      timeStats: data.timeStats && typeof data.timeStats === "object"
        ? {
            totalSeconds: Number(data.timeStats.totalSeconds) || 0,
            byDate: data.timeStats.byDate && typeof data.timeStats.byDate === "object" ? data.timeStats.byDate : {},
            byArticle: data.timeStats.byArticle && typeof data.timeStats.byArticle === "object" ? data.timeStats.byArticle : {}
          }
        : { totalSeconds: 0, byDate: {}, byArticle: {} }
    };
  }

  async function parseSyncInputAsync(raw) {
    const text = String(raw || "").trim();
    if (!text) throw new Error("请先粘贴学习同步码或选择备份文件");
    let jsonStr = text;
    if (text.startsWith(SYNC_PREFIX_V2)) {
      jsonStr = await inflateUrlB64ToString(text.slice(SYNC_PREFIX_V2.length).replace(/\s+/g, ""));
    } else if (text.startsWith(SYNC_PREFIX_V1)) {
      jsonStr = decodeUtf8Base64(text.slice(SYNC_PREFIX_V1.length).replace(/\s+/g, ""));
    } else if (!text.startsWith("{")) {
      jsonStr = decodeUtf8Base64(text.replace(/\s+/g, ""));
    }
    return normalizeParsedPayload(JSON.parse(jsonStr));
  }

  function importIntoActiveProfile(parsed, mode) {
    if (mode === "overwrite") {
      saveVocabBook(parsed.vocab);
      saveReadMap(parsed.readMap);
      saveChapterMap(parsed.chapterMap || {});
      saveQuizMap(parsed.quizMap || {});
      saveEncounters(parsed.encounters || {});
      saveKidsStickers(parsed.kidsStickers || {});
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
        old.srsLevel = old.mastered ? 5 : Math.max(Number(old.srsLevel) || 0, Number(it.srsLevel) || 0);
        old.nextReviewAt = old.mastered ? 0 : Math.max(Number(old.nextReviewAt) || 0, Number(it.nextReviewAt) || 0);
        if (!old.example && it.example) old.example = it.example;
        if (!old.zh && it.zh) old.zh = it.zh;
        if (!old.ipa && it.ipa) old.ipa = it.ipa;
      } else {
        vMap.set(k, { ...it });
      }
    });
    saveVocabBook(Array.from(vMap.values()).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0)));

    const mergedRead = { ...loadReadMap() };
    Object.entries(parsed.readMap || {}).forEach(([k, v]) => { if (!mergedRead[k]) mergedRead[k] = v; });
    saveReadMap(mergedRead);

    const mergedChap = { ...loadChapterMap() };
    Object.entries(parsed.chapterMap || {}).forEach(([art, chs]) => {
      if (!chs || typeof chs !== "object") return;
      mergedChap[art] = { ...(mergedChap[art] || {}), ...chs };
    });
    saveChapterMap(mergedChap);

    const mergedQuiz = { ...loadQuizMap() };
    Object.entries(parsed.quizMap || {}).forEach(([art, q]) => {
      if (!mergedQuiz[art] || (q && q.score > (mergedQuiz[art].score || 0))) mergedQuiz[art] = q;
    });
    saveQuizMap(mergedQuiz);

    const mergedEnc = { ...loadEncounters() };
    Object.entries(parsed.encounters || {}).forEach(([w, info]) => {
      if (!info) return;
      const old = mergedEnc[w] || { c: 0, arts: [] };
      const unionArts = Array.from(new Set([...(old.arts || []), ...(info.arts || [])]));
      mergedEnc[w] = { c: Math.max(Number(old.c) || 0, Number(info.c) || 0, unionArts.length), arts: unionArts };
    });
    saveEncounters(mergedEnc);

    saveKidsStickers({ ...loadKidsStickers(), ...(parsed.kidsStickers || {}) });

    const curTime = loadTimeStats();
    const byDate = { ...curTime.byDate };
    Object.entries(parsed.timeStats.byDate || {}).forEach(([k, v]) => { byDate[k] = Math.max(Number(byDate[k]) || 0, Number(v) || 0); });
    const byArticle = { ...curTime.byArticle };
    Object.entries(parsed.timeStats.byArticle || {}).forEach(([k, v]) => { byArticle[k] = Math.max(Number(byArticle[k]) || 0, Number(v) || 0); });
    const sumDate = Object.values(byDate).reduce((a, b) => a + (Number(b) || 0), 0);
    saveTimeStats({ totalSeconds: Math.max(curTime.totalSeconds, parsed.timeStats.totalSeconds, sumDate), byDate, byArticle });
  }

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
    const prog = computeReadProgressSummary(cards || []);
    const vocab = loadVocabBook();
    const mastered = vocab.filter((x) => x.mastered).length;
    const encMap = loadEncounters();
    const deepInternalized = Object.values(encMap).filter((x) => (Number(x?.c) || 0) >= 7).length;
    const stickersCount = Object.keys(loadKidsStickers()).length;
    const siteUrl = "https://bilingoread.tech/";

    const lines = [
      "📚 英语阶梯精读打卡（" + prof.name + " · " + today + "）",
      "⏱️ 今日精读：" + formatDuration(todaySec, true) + "｜累计：" + formatDuration(totalSec, true) + "｜连续学习：" + streak + " 天",
      "📖 阅读进度：已通关 " + prog.finishedCount + " / " + (cards ? cards.length : 0) + " 篇｜累计输入 " + prog.totalReadWords.toLocaleString() + " 英文词",
      "⭐ 词汇内化：生词本已掌握 " + mastered + " / " + vocab.length + " 词" + (deepInternalized ? "｜自然偶遇≥7次内化 " + deepInternalized + " 词" : "")
    ];
    if (stickersCount > 0) lines.push("🧸 亲子童话贴纸：已集齐 " + stickersCount + " 枚");
    lines.push("🔗 " + siteUrl);
    return lines.join("\n");
  }

  // ---------- 发音引擎 ----------
  let currentAudio = null;
  let wordAudioTimeout = 0;
  const audioUrlCache = new Map();

  function clearWordAudioTimeout() {
    if (wordAudioTimeout) {
      clearTimeout(wordAudioTimeout);
      wordAudioTimeout = 0;
    }
  }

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
    clearWordAudioTimeout();
    if (currentAudio) {
      try {
        currentAudio.onplaying = null;
        currentAudio.oncanplaythrough = null;
        currentAudio.onerror = null;
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch {}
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
        const onReady = () => {
          if (currentAudio === audio) clearWordAudioTimeout();
        };
        const fallback = () => {
          if (fell || currentAudio !== audio) return;
          fell = true;
          clearWordAudioTimeout();
          try {
            audio.onplaying = null;
            audio.oncanplaythrough = null;
            audio.onerror = null;
            audio.pause();
            audio.src = "";
          } catch {}
          if (currentAudio === audio) currentAudio = null;
          if (!speakTTSOnce(clean, Math.min(0.95, rate)) && onUnavailable) onUnavailable();
        };
        audio.onplaying = onReady;
        audio.oncanplaythrough = onReady;
        audio.onerror = fallback;
        // VPN 下有道超时 1200ms 自动无缝竞速回退本地浏览器 TTS
        wordAudioTimeout = setTimeout(fallback, 1200);
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(fallback);
        return true;
      } catch {
        return speakTTSOnce(clean, Math.min(0.95, rate), null, onUnavailable);
      }
    }
    return speakTTSOnce(clean, Math.min(0.95, rate), null, onUnavailable);
  }

  // ---------- 原生沉浸滚动方向上报（节流+状态去重）与电纸书瞬时翻屏 ----------
  function createScrollDirectionReporter() {
    let lastY = typeof window !== "undefined" ? (window.scrollY || 0) : 0;
    let accum = 0;
    let lastSent = "up";
    let suppressUntil = 0;

    function emit(dir) {
      if (dir === lastSent) return;
      lastSent = dir;
      try {
        if (window.BilingoNative && typeof window.BilingoNative.onScrollDirection === "function") {
          window.BilingoNative.onScrollDirection(dir);
        }
      } catch {}
    }

    return {
      suppress(ms) {
        suppressUntil = Date.now() + (ms || 260);
        lastY = typeof window !== "undefined" ? (window.scrollY || 0) : 0;
        accum = 0;
      },
      resetUp() {
        lastY = typeof window !== "undefined" ? (window.scrollY || 0) : 0;
        accum = 0;
        emit("up");
      },
      update(scrollTop) {
        const y = Math.max(0, Number(scrollTop) || 0);
        if (Date.now() < suppressUntil) {
          lastY = y;
          accum = 0;
          return;
        }
        if (y <= 120) {
          lastY = y;
          accum = 0;
          emit("up");
          return;
        }
        const dy = y - lastY;
        lastY = y;
        if (Math.abs(dy) < 0.5) return;
        if ((dy > 0 && accum < 0) || (dy < 0 && accum > 0)) accum = dy;
        else accum += dy;

        if (accum > 28) {
          accum = 0;
          emit("down");
        } else if (accum < -16) {
          accum = 0;
          emit("up");
        }
      }
    };
  }

  let pageGuideTimer = 0;
  function performInstantPageTurn(dir) {
    if (typeof window === "undefined") return;
    const vh = window.innerHeight || document.documentElement.clientHeight || 600;
    const prevY = window.scrollY || document.documentElement.scrollTop || 0;
    const focus = document.documentElement.classList.contains("pad-focus");
    const inset = (name) => parseFloat(document.documentElement.style.getPropertyValue(name)) || 0;
    const reserved = inset("--native-inset-top") + inset("--native-inset-bottom") + (document.querySelector(".focus-turn") ? 64 : 0);
    const step = Math.round(focus ? Math.max(120, vh - reserved - 54) : vh * 0.85);
    try {
      window.scrollBy({ top: dir * step, behavior: "instant" });
    } catch {
      window.scrollBy(0, dir * step);
    }
    const nextY = window.scrollY || document.documentElement.scrollTop || 0;
    const moved = Math.abs(nextY - prevY);
    if (moved < 20) return;

    const guideTop = dir > 0
      ? Math.max(44, Math.min(vh - 44, vh - moved))
      : Math.max(44, Math.min(vh - 44, moved));

    const old = document.getElementById("bilingo-page-guide");
    if (old) old.remove();
    clearTimeout(pageGuideTimer);
    const guide = document.createElement("div");
    guide.id = "bilingo-page-guide";
    guide.className = "page-turn-guide";
    guide.style.top = Math.round(guideTop) + "px";
    document.body.appendChild(guide);
    pageGuideTimer = setTimeout(() => {
      if (guide.parentNode) guide.remove();
    }, 1050);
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

  function analyzeMorphology(origWord, baseWord, dictLookupFn) {
    const hints = [];
    const ow = String(origWord || "").toLowerCase();
    const bw = String(baseWord || ow).toLowerCase();

    if (ow !== bw) {
      let reason = "词形变化";
      if (ow.endsWith("ing")) reason = "现在分词 / 动名词 (-ing)";
      else if (ow.endsWith("ed") || ow.endsWith("ied")) reason = "过去式 / 过去分词 (-ed)";
      else if (ow.endsWith("est") || ow.endsWith("iest")) reason = "最高级 (-est)";
      else if (ow.endsWith("er") || ow.endsWith("ier")) reason = "比较级 / 名词 (-er)";
      else if (ow.endsWith("ies") || ow.endsWith("es") || ow.endsWith("s")) reason = "复数 / 第三人称单数 (-s)";
      else if (ow.endsWith("ly")) reason = "副词形式 (-ly)";
      else if (ow.endsWith("ment")) reason = "名词形式 (-ment)";
      else if (ow.endsWith("tion")) reason = "名词形式 (-tion)";
      hints.push("词形还原：" + origWord + " → 原型 " + baseWord + "（" + reason + "）");
    }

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

  // ---------- 家庭档案与跨设备同步弹窗 ----------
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
      setMsg("已导出当前成员的完整 JSON 备份文件。", true);
    }

    function setNativeSwipeLock(locked) {
      try {
        if (window.BilingoNative && typeof window.BilingoNative.setSwipeRefreshEnabled === "function") {
          window.BilingoNative.setSwipeRefreshEnabled(!locked);
        }
      } catch {}
    }

    function buildNativeAppSection(C, btnStyle, setMsg) {
      if (typeof window === "undefined" || !window.BilingoNative) return null;
      let stats = { audioCount: 0, audioBytes: 0, webCount: 0, webBytes: 0 };
      try {
        if (typeof window.BilingoNative.getCacheStats === "function") {
          const parsed = JSON.parse(window.BilingoNative.getCacheStats() || "{}");
          stats = {
            audioCount: Number(parsed.audioCount ?? parsed.count ?? 0),
            audioBytes: Number(parsed.audioBytes ?? parsed.bytes ?? 0),
            webCount: Number(parsed.webCount ?? 0),
            webBytes: Number(parsed.webBytes ?? 0)
          };
        }
      } catch {}
      const totalMb = ((stats.audioBytes + stats.webBytes) / (1024 * 1024)).toFixed(1);
      const prefs = readJson(PREF_KEY, {});
      const keepOn = !!prefs.keepScreenOn;

      return el("div", { className: "section-box", style: { background: C.card, border: "1px solid " + C.line } },
        el("div", { style: { fontWeight: "700", marginBottom: "6px" } }, "本机离线缓存"),
        el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px" } },
          "已缓存音频 " + stats.audioCount + " 段 · 网页资源 " + stats.webCount + " 项 · 共占 " + totalMb + " MB（防息屏与刷新请在底部「快捷菜单」中控制）"
        ),
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
          el("button", {
            type: "button", className: "btn", style: btnStyle,
            onClick: () => {
              try {
                if (window.BilingoNative.clearAudioCache) window.BilingoNative.clearAudioCache();
                setMsg("已清空本机离线音频与网页缓存。", true);
              } catch {
                setMsg("清理缓存失败，请稍后重试。", false);
              }
            }
          }, "清空离线缓存")
        )
      );
    }

    function renderModal() {
      let host = document.getElementById("profile-modal-host");
      if (!pState.open) {
        if (host) host.remove();
        setNativeSwipeLock(false);
        return;
      }
      setNativeSwipeLock(true);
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
        const pStickers = Object.keys(loadKidsStickers(p.id)).length;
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
              "已通关 " + pRead + " 次 · 累计 " + formatDuration(pTime, true) + " · 生词 " + pVocab + " 词" + (pStickers ? " · 🧸 贴纸 " + pStickers + " 枚" : "")
            )
          ),
          el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
            !isCurrent && el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
              onClick: () => { st.activeId = p.id; saveProfilesState(st); if (onChangeFn) onChangeFn(); setMsg("已切换到成员：「" + p.name + "」", true); }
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
                  [VOCAB_BASE, READ_BASE, CHAPTER_BASE, QUIZ_BASE, ENCOUNTER_BASE, KIDS_STICKERS_BASE, TIME_BASE, RESUME_BASE].forEach((b) => {
                    localStorage.removeItem(scopedKey(b, p.id));
                  });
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
        type: "text", className: "input-text", placeholder: "输入家人昵称（如：哥哥 / 妹妹 / 爸爸）",
        value: pState.newName, style: { ...inputStyle, flex: "1 1 180px" },
        onInput: (e) => { pState.newName = e.target.value; }
      });

      const syncArea = el("textarea", {
        className: "sync-textarea",
        placeholder: "在这里粘贴另一台设备复制的「压缩同步码（BILINGUAL-SYNC-V2:...）」",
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

      const doImport = async (mode) => {
        try {
          const parsed = await parseSyncInputAsync(pState.importText);
          if (mode === "overwrite" && !confirm("覆盖导入将替换当前成员的全部本机学习数据，确定继续吗？")) return;
          importIntoActiveProfile(parsed, mode);
          pState.importText = "";
          if (onChangeFn) onChangeFn();
          const stCount = Object.keys(parsed.kidsStickers || {}).length;
          setMsg((mode === "merge" ? "已合并导入" : "已覆盖导入") + "学习进度（含生词 " + parsed.vocab.length + " 词" + (stCount ? "、童话贴纸 " + stCount + " 枚" : "") + "）！", true);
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
          el("div", { style: { fontWeight: "700", fontSize: "15px", marginBottom: "6px" } }, "👥 家庭多成员学习档案（双馆互通）"),
          el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px" } }, "每位成员拥有独立的阶梯进度、生词本、单词偶遇次数与 5–6 岁童话贴纸墙。"),
          ...profileRows,
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" } },
            nameInput,
            el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
              onClick: () => {
                const nm = pState.newName.trim().slice(0, 20);
                if (!nm) { setMsg("请先输入成员昵称。", false); return; }
                const id = "p_" + Date.now();
                st.profiles.push({ id, name: nm, createdAt: Date.now() });
                st.activeId = id;
                saveProfilesState(st);
                pState.newName = "";
                if (onChangeFn) onChangeFn();
                setMsg("已创建并切换到新成员：「" + nm + "」", true);
              }
            }, "+ 新建并切换")
          )
        ),
        el("div", { className: "section-box", style: { background: C.card, border: "1px solid " + C.line, marginBottom: "0" } },
          el("div", { style: { fontWeight: "700", fontSize: "15px", marginBottom: "6px" } }, "🔄 跨设备高压缩同步码（当前成员：" + activeProf.name + "）"),
          el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "10px" } }, "V2 无损压缩算法，一键复制发微信到手机/iPad 粘贴即可合并全部成长进度。"),
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" } },
            el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
              onClick: async () => {
                const code = await encodeSyncCodeAsync();
                copyText(code).then((ok) => {
                  if (ok) setMsg("已复制 V2 压缩同步码（仅 " + code.length + " 字符）！发微信到新设备粘贴合并即可。", true);
                  else { pState.importText = code; setMsg("请全选下方文本框手动复制同步码。", false); }
                });
              }
            }, "📋 复制压缩同步码"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: downloadBackupJson }, "⬇ 导出 JSON 备份"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => fileInput.click() }, "📂 从备份文件读取"),
            fileInput
          ),
          syncArea,
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "8px" } },
            el("button", { type: "button", className: "btn", style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "600" }, onClick: () => doImport("merge") }, "合并导入（推荐）"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => doImport("overwrite") }, "覆盖当前成员")
          )
        ),
        buildNativeAppSection(C, btnStyle, setMsg)
      );

      const panel = el("div", { className: "modal-panel", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        el("div", { className: "modal-head", style: { borderBottom: "1px solid " + C.line } },
          el("b", { style: { fontSize: "16px" } }, "👤 家庭学习档案与跨设备同步"),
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

  // ---------- 艾宾浩斯生词本弹窗 ----------
  function createVocabModalController(getThemeFn, onChangeFn) {
    const mState = {
      open: false,
      tab: "list",
      filter: "all",
      quizMode: "flip",
      quizIdx: 0,
      quizFlipped: false,
      quizPicked: null,
      quizChoices: [],
      quizDeck: []
    };

    function getFallbackPool() {
      const pool = [];
      const dict = (typeof window !== "undefined" && window.BILINGUAL_SHARED_DICT) || {};
      const keys = Object.keys(dict);
      const step = Math.max(1, Math.floor(keys.length / 80));
      for (let i = 0; i < keys.length && pool.length < 60; i += step) {
        const w = keys[i];
        const parts = String(dict[w] || "").split("|");
        if (w.length >= 4 && parts[2]) pool.push({ word: w, zh: parts[2] });
      }
      if (pool.length < 6) {
        pool.push(
          { word: "discipline", zh: "自律；纪律" }, { word: "perspective", zh: "视角；观点" },
          { word: "consistent", zh: "始终如一的" }, { word: "transform", zh: "彻底改变" }
        );
      }
      return pool;
    }

    function buildChoicesForCard(card) {
      if (!card) return [];
      const all = loadVocabBook().filter((x) => x.word.toLowerCase() !== card.word.toLowerCase() && x.zh);
      const pool = [...all, ...getFallbackPool().filter((x) => x.word.toLowerCase() !== card.word.toLowerCase())];
      const distractors = [];
      const usedZh = new Set([String(card.zh || "").trim()]);
      const usedWord = new Set([card.word.toLowerCase()]);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      for (const p of pool) {
        if (distractors.length >= 3) break;
        const pzh = String(p.zh || "").trim();
        const pw = String(p.word || "").toLowerCase();
        if (!pzh || usedZh.has(pzh) || usedWord.has(pw)) continue;
        usedZh.add(pzh);
        usedWord.add(pw);
        distractors.push({ word: p.word, zh: pzh, correct: false });
      }
      const choices = [{ word: card.word, zh: card.zh || card.word, correct: true }, ...distractors];
      for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [choices[i], choices[j]] = [choices[j], choices[i]];
      }
      return choices;
    }

    function prepareCurrentQuizCard() {
      mState.quizFlipped = false;
      mState.quizPicked = null;
      const card = mState.quizDeck[mState.quizIdx];
      if (!card) { mState.quizChoices = []; return; }
      mState.quizChoices = buildChoicesForCard(card);
      if (mState.quizMode !== "cloze") playWord(card.word);
    }

    function startQuiz(preferredMode) {
      if (preferredMode) mState.quizMode = preferredMode;
      const all = loadVocabBook();
      const due = getDueVocab();
      const pending = all.filter((x) => !x.mastered);
      mState.quizDeck = (due.length ? due : (pending.length ? pending : all)).slice();
      for (let i = mState.quizDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mState.quizDeck[i], mState.quizDeck[j]] = [mState.quizDeck[j], mState.quizDeck[i]];
      }
      mState.quizIdx = 0;
      mState.tab = "quiz";
      prepareCurrentQuizCard();
      renderModal();
    }

    function exportCsv() {
      const items = loadVocabBook();
      if (!items.length) return;
      const esc = (s) => '"' + String(s || "").replace(/"/g, '""') + '"';
      const rows = [["Word", "IPA", "POS", "Meaning", "Example", "Article", "SRS_Level", "Status"].map(esc).join(",")];
      items.forEach((it) => {
        rows.push([
          it.word, it.ipa ? "/" + it.ipa + "/" : "", it.pos || "", it.zh || "",
          it.example || "", it.articleTitle || "", String(it.srsLevel || 0), it.mastered ? "已掌握" : "学习中"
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

    function maskWordInExample(example, targetWord) {
      if (!example) return "";
      const stem = String(targetWord || "").trim().split(/\s+/)[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!stem) return example;
      const re = new RegExp("\\b" + stem + "[a-z’']*", "gi");
      return re.test(example) ? example.replace(re, "______") : "";
    }

    function renderModal() {
      let host = document.getElementById("vocab-modal-host");
      if (!mState.open) {
        if (host) host.remove();
        try { window.BilingoNative?.setSwipeRefreshEnabled?.(true); } catch {}
        return;
      }
      try { window.BilingoNative?.setSwipeRefreshEnabled?.(false); } catch {}
      if (!host) { host = document.createElement("div"); host.id = "vocab-modal-host"; document.body.appendChild(host); }
      host.innerHTML = "";
      const { dark, C } = getThemeFn();
      const prof = getActiveProfile();
      const items = loadVocabBook();
      const dueItems = getDueVocab();
      const encMap = loadEncounters();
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
          el("div", { style: { fontSize: "14px" } }, "阅读时点击任意单词或短语即可收藏，系统按艾宾浩斯遗忘曲线（1→3→7→15天）提醒复习！")
        );
      } else if (mState.tab === "list") {
        const now = Date.now();
        const filtered = items.filter((x) => {
          if (mState.filter === "due") return !x.mastered && (Number(x.nextReviewAt) || 0) <= now;
          if (mState.filter === "learning") return !x.mastered;
          if (mState.filter === "mastered") return x.mastered;
          return true;
        });
        bodyContent = el("div", null,
          el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "12px" } },
            el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
              makeTabBtn(mState.filter === "all", "全部 (" + items.length + ")", () => { mState.filter = "all"; renderModal(); }),
              makeTabBtn(mState.filter === "due", "🔔 今日待复习 (" + dueItems.length + ")", () => { mState.filter = "due"; renderModal(); }),
              makeTabBtn(mState.filter === "learning", "学习中 (" + (items.length - masteredCount) + ")", () => { mState.filter = "learning"; renderModal(); }),
              makeTabBtn(mState.filter === "mastered", "已掌握 (" + masteredCount + ")", () => { mState.filter = "mastered"; renderModal(); })
            ),
            el("div", { style: { display: "flex", gap: "6px" } },
              dueItems.length > 0 && el("button", {
                type: "button", className: "btn",
                style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700" },
                onClick: () => startQuiz()
              }, "▶ 开始复习 (" + dueItems.length + ")"),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: exportCsv }, "⬇ 导出 CSV")
            )
          ),
          filtered.length === 0
            ? el("div", { style: { textAlign: "center", padding: "30px", color: C.muted } }, mState.filter === "due" ? "🎉 今日到期复习已全部清零！" : "当前分类暂无单词。")
            : filtered.map((it) => {
                const srs = formatSrsStatus(it);
                const encCount = Number(encMap[it.word.toLowerCase()]?.c) || 0;
                return el("div", { className: "nb-item", style: { background: C.card, border: "1px solid " + C.line } },
                  el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
                    el("div", { style: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: "6px" } },
                      el("b", { style: { fontSize: "17px", color: dark ? C.hlText : C.text } }, it.word),
                      it.ipa && el("span", { style: { color: C.muted, fontSize: "13.5px" } }, "/" + it.ipa + "/"),
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "1px 7px", fontSize: "12px" }, onClick: () => playWord(it.word) }, "🔊"),
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "1px 6px", fontSize: "12px" }, onClick: () => playWord(it.word, { rate: 0.72 }) }, "🐢"),
                      el("span", {
                        className: "srs-badge",
                        style: srs.mastered
                          ? { background: "rgba(22,163,74,0.14)", color: "#16a34a" }
                          : srs.due
                            ? { background: "rgba(234,88,12,0.14)", color: "#ea580c" }
                            : { background: C.badgeBg, color: C.accent }
                      }, srs.text),
                      encCount > 0 && el("span", {
                        className: "srs-badge",
                        style: encCount >= 7 ? { background: "rgba(234,179,8,0.2)", color: "#ca8a04" } : { background: C.bg, color: C.muted, border: "1px solid " + C.line }
                      }, encCount >= 7 ? "🏆 偶遇 " + encCount + " 次" : "✨ 偶遇 " + encCount + "/7")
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
                          gradeVocabItem(it.word, it.mastered ? "again" : "master");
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
                  it.example && el("div", { style: { marginTop: "6px", fontSize: "13px", color: C.sub, fontStyle: "italic" } }, "例句：" + it.example)
                );
              })
        );
      } else {
        const modeSwitchBar = el("div", { style: { display: "flex", justifyContent: "center", gap: "6px", flexWrap: "wrap", marginBottom: "12px" } },
          makeTabBtn(mState.quizMode === "flip", "🃏 翻卡记忆", () => { mState.quizMode = "flip"; prepareCurrentQuizCard(); renderModal(); }),
          makeTabBtn(mState.quizMode === "listen", "👂 听音辨义", () => { mState.quizMode = "listen"; prepareCurrentQuizCard(); renderModal(); }),
          makeTabBtn(mState.quizMode === "cloze", "✍️ 原句填空", () => { mState.quizMode = "cloze"; prepareCurrentQuizCard(); renderModal(); })
        );

        const deck = mState.quizDeck;
        if (!deck.length || mState.quizIdx >= deck.length) {
          bodyContent = el("div", null,
            modeSwitchBar,
            el("div", { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
              el("div", { style: { fontSize: "38px" } }, "🎉"),
              el("div", { style: { fontSize: "19px", fontWeight: "700", color: C.text } }, "本轮艾宾浩斯复习完成！"),
              el("div", { style: { fontSize: "14px", color: C.sub } }, "答对单词已自动升阶至下一遗忘周期（1→3→7→15天）。"),
              el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600", padding: "8px 18px" }, onClick: () => startQuiz() }, "再来一轮")
            )
          );
        } else {
          const card = deck[mState.quizIdx];
          const advanceWithGrade = (grade) => {
            gradeVocabItem(card.word, grade);
            if (onChangeFn) onChangeFn();
            mState.quizIdx += 1;
            prepareCurrentQuizCard();
            renderModal();
          };

          let cardInner;
          if (mState.quizMode === "flip") {
            cardInner = el("div", { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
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
                      card.zh || ""
                    ),
                    el("div", { style: { display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" } },
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "8px 14px" }, onClick: () => advanceWithGrade("again") }, "😅 没记住"),
                      el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "8px 16px" }, onClick: () => advanceWithGrade("good") }, "👍 记住了（升一阶）"),
                      el("button", { type: "button", className: "btn", style: { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "8px 16px" }, onClick: () => advanceWithGrade("master") }, "✅ 彻底掌握")
                    )
                  )
            );
          } else if (mState.quizMode === "listen") {
            cardInner = el("div", { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
              el("div", { style: { fontSize: "15px", color: C.sub } }, "👂 听英文发音，选出正确的中文意思："),
              el("div", { style: { display: "flex", gap: "8px" } },
                el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "10px 20px", fontSize: "15px" }, onClick: () => playWord(card.word) }, "🔊 播放单词发音"),
                el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(card.word, { rate: 0.72 }) }, "🐢 慢速听")
              ),
              mState.quizPicked !== null && el("div", { style: { fontSize: "22px", fontWeight: "800", color: dark ? C.hlText : C.text } }, card.word),
              el("div", { className: "mc-grid" },
                mState.quizChoices.map((ch, cIdx) => {
                  const answered = mState.quizPicked !== null;
                  const isPicked = mState.quizPicked === cIdx;
                  let bg = C.btnBg, bd = C.btnBd, col = C.text;
                  if (answered) {
                    if (ch.correct) { bg = "rgba(22,163,74,0.16)"; bd = "#16a34a"; col = "#16a34a"; }
                    else if (isPicked) { bg = "rgba(220,38,38,0.14)"; bd = "#dc2626"; col = "#dc2626"; }
                  }
                  return el("button", {
                    type: "button", className: "mc-choice",
                    style: { background: bg, border: "1.5px solid " + bd, color: col, fontWeight: answered && ch.correct ? "700" : "500" },
                    onClick: () => { if (mState.quizPicked !== null) return; mState.quizPicked = cIdx; renderModal(); }
                  }, (ch.correct && answered ? "✓ " : "") + ch.zh);
                })
              ),
              mState.quizPicked !== null && el("div", { style: { marginTop: "8px" } },
                el("button", {
                  type: "button", className: "btn",
                  style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "8px 22px" },
                  onClick: () => advanceWithGrade(mState.quizChoices[mState.quizPicked]?.correct ? "good" : "again")
                }, "下一题 →")
              )
            );
          } else {
            const maskedSent = maskWordInExample(card.example, card.word);
            cardInner = el("div", { className: "flashcard", style: { background: C.card, border: "1px solid " + C.line } },
              el("div", { style: { fontSize: "14.5px", color: C.sub } },
                maskedSent ? "✍️ 根据中文与原句语境，选出填入横线的英文词：" : "✍️ 根据中文释义，选出对应的英文单词："
              ),
              el("div", { style: { fontSize: "18px", fontWeight: "700", color: C.text } },
                card.pos && el("span", { style: { color: C.pos, marginRight: "6px", fontSize: "14px" } }, formatPos(card.pos)),
                card.zh || ""
              ),
              maskedSent && el("div", { className: "flashcard-example", style: { background: C.bg, border: "1px solid " + C.line, color: C.text, fontSize: "16px" } }, maskedSent),
              el("div", { className: "mc-grid" },
                mState.quizChoices.map((ch, cIdx) => {
                  const answered = mState.quizPicked !== null;
                  const isPicked = mState.quizPicked === cIdx;
                  let bg = C.btnBg, bd = C.btnBd, col = C.text;
                  if (answered) {
                    if (ch.correct) { bg = "rgba(22,163,74,0.16)"; bd = "#16a34a"; col = "#16a34a"; }
                    else if (isPicked) { bg = "rgba(220,38,38,0.14)"; bd = "#dc2626"; col = "#dc2626"; }
                  }
                  return el("button", {
                    type: "button", className: "mc-choice",
                    style: { background: bg, border: "1.5px solid " + bd, color: col, fontWeight: "700", textAlign: "center" },
                    onClick: () => { if (mState.quizPicked !== null) return; mState.quizPicked = cIdx; playWord(card.word); renderModal(); }
                  }, (ch.correct && answered ? "✓ " : "") + ch.word);
                })
              ),
              mState.quizPicked !== null && el("div", { style: { marginTop: "8px" } },
                el("button", {
                  type: "button", className: "btn",
                  style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "8px 22px" },
                  onClick: () => advanceWithGrade(mState.quizChoices[mState.quizPicked]?.correct ? "good" : "again")
                }, "下一题 →")
              )
            );
          }

          bodyContent = el("div", null,
            modeSwitchBar,
            el("div", { style: { fontSize: "13px", color: C.muted, marginBottom: "8px", textAlign: "center" } },
              "进度：" + (mState.quizIdx + 1) + " / " + deck.length + " · 当前阶段 Lv." + (card.srsLevel || 0)
            ),
            cardInner
          );
        }
      }

      const panel = el("div", { className: "modal-panel", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        el("div", { className: "modal-head", style: { borderBottom: "1px solid " + C.line } },
          el("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
            el("b", { style: { fontSize: "16px" } }, "⭐ " + prof.name + " 的生词本（" + masteredCount + "/" + items.length + " 已掌握）"),
            makeTabBtn(mState.tab === "list", "生词列表", () => { mState.tab = "list"; renderModal(); }),
            makeTabBtn(mState.tab === "quiz", "艾宾浩斯自测" + (dueItems.length ? " (" + dueItems.length + ")" : ""), () => startQuiz())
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
    PROFILES_KEY,
    readJson,
    writeJson,
    loadProfilesState,
    saveProfilesState,
    getActiveProfile,
    loadVocabBook,
    saveVocabBook,
    getDueVocab,
    gradeVocabItem,
    loadReadMap,
    saveReadMap,
    loadChapterMap,
    saveChapterMap,
    loadQuizMap,
    saveQuizMap,
    loadEncounters,
    recordWordEncounter,
    loadKidsStickers,
    saveKidsStickers,
    loadTimeStats,
    loadResumeMap,
    computeReadProgressSummary,
    getDateKey,
    formatDuration,
    formatPos,
    analyzeMorphology,
    getStreakDays,
    encodeSyncCode,
    encodeSyncCodeAsync,
    parseSyncInputAsync,
    importIntoActiveProfile,
    copyText,
    buildStudyReport,
    playWord,
    createScrollDirectionReporter,
    performInstantPageTurn,
    createVocabModalController,
    createProfileModalController
  };

  // ---------- 文章精读器（支持 Lv.1 初一 -> Lv.2 初三 -> Lv.3 原版 三阶成长切换 + 微注导读 + 口语录音对比 + 7次偶遇内化） ----------
  window.initBilingualReader = function (cfg) {
    const { P: ORIG_P, G, IRR, PHRASES, GRAMMAR: ORIG_GRAMMAR, QUIZ: ORIG_QUIZ, LEVELS, COVER, META, TOKEN_MIN_LEN } = cfg;
    const SHARED_DICT = (typeof window !== "undefined" && window.BILINGUAL_SHARED_DICT) || {};
    const SHARED_IRR = (typeof window !== "undefined" && window.BILINGUAL_SHARED_IRR) || {};
    const ALL_IRR = { ...SHARED_IRR, ...(IRR || {}) };
    const PHRASE_LIST = Array.isArray(PHRASES) ? PHRASES : [];
    const HAS_GRADED = !!(LEVELS && LEVELS.lv1 && Array.isArray(LEVELS.lv1.P) && LEVELS.lv1.P.length > 0 && LEVELS.lv2 && Array.isArray(LEVELS.lv2.P) && LEVELS.lv2.P.length > 0);

    function parse(v) {
      const [ipa, pos, zh] = String(v || "").split("|");
      return { ipa: ipa || "", pos: pos || "", zh: zh || "" };
    }

    function shortGloss(zh) {
      const first = String(zh || "").replace(/（.*?）|\(.*?\)/g, "").split(/[；;，,、/]/)[0].trim();
      return first.length > 6 ? first.slice(0, 6) : first;
    }

    function lookupInDict(dict, raw) {
      const w = String(raw || "").replace(/’/g, "'").replace(/'s$/i, "").toLowerCase();
      const has = (k) => {
        if (dict[k]) return k;
        const u = k.toUpperCase();
        if (dict[u]) return u;
        return null;
      };
      if (has(w)) return has(w);
      if (ALL_IRR[w] && has(ALL_IRR[w])) return has(ALL_IRR[w]);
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
      if (w.endsWith("er")) {
        cands.push(w.slice(0, -2), w.slice(0, -1));
        if (w.endsWith("ier")) cands.push(w.slice(0, -3) + "y");
      }
      if (w.endsWith("est")) {
        cands.push(w.slice(0, -3), w.slice(0, -2));
        if (w.endsWith("iest")) cands.push(w.slice(0, -4) + "y");
      }
      if (w.endsWith("ly")) cands.push(w.slice(0, -2));
      if (w.endsWith("ment")) cands.push(w.slice(0, -4));
      if (w.endsWith("tion")) cands.push(w.slice(0, -4) + "e", w.slice(0, -4));
      for (const c of cands) if (c.length >= 2 && has(c)) return has(c);
      return null;
    }

    function lookupAnyLocal(raw) {
      const kLocal = lookupInDict(G, raw);
      if (kLocal) return { key: kLocal, ...parse(G[kLocal]), source: "article" };
      const kShared = lookupInDict(SHARED_DICT, raw);
      if (kShared) return { key: kShared, ...parse(SHARED_DICT[kShared]), source: "shared" };
      return null;
    }

    const compiledPhrases = PHRASE_LIST.map((item) => {
      const words = String(item.phrase || "").trim().split(/\s+/).filter(Boolean);
      if (words.length < 2) return null;
      const first = words[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rest = words.slice(1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+");
      const re = new RegExp("\\b(" + first + "(?:s|es|ed|ing)?)\\s+" + rest + "\\b", "i");
      const tokenSet = new Set(words.map((w) => w.toLowerCase()));
      return { ...item, re, tokenSet };
    }).filter(Boolean);

    function findPhrasesInText(enText, clickedWord) {
      const hits = [];
      const cw = clickedWord ? String(clickedWord).toLowerCase() : null;
      const cwBase = cw ? (lookupAnyLocal(cw)?.key || cw).toLowerCase() : null;
      for (const cp of compiledPhrases) {
        if (!cp.re.test(enText)) continue;
        if (!cw || cp.tokenSet.has(cw) || (cwBase && cp.tokenSet.has(cwBase))) hits.push(cp);
      }
      return hits;
    }

    function extractSentence(text, word) {
      const sents = String(text || "").split(/(?<=[.!?])\s+/);
      const re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      const hit = sents.find((s) => re.test(s));
      const chosen = (hit || text || "").trim();
      return chosen.length > 220 ? chosen.slice(0, 217) + "..." : chosen;
    }

    function countWordsOfP(rows) {
      let n = 0;
      for (const r of rows || []) {
        if (r[0] === "img") continue;
        const m = String(r[1] || "").match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g);
        if (m) n += m.length;
      }
      return n;
    }

    const tierWordCounts = {
      lv1: HAS_GRADED ? countWordsOfP(LEVELS.lv1.P) : 0,
      lv2: HAS_GRADED ? countWordsOfP(LEVELS.lv2.P) : 0,
      lv3: countWordsOfP(ORIG_P)
    };

    const saved = readJson(PREF_KEY, {});
    // Per-window preferences keep the original five modes usable on all devices.
    const ipadReader = document.documentElement.classList.contains("ipad-pwa");
    const nativeReader = !ipadReader && document.documentElement.classList.contains("in-native-app");
    const basicViews = ["both", "wise", "blind", "en", "zh"];
    const padKey = "bilingual_pad_layout_v1";
    const ipadWideMin = 1180;
    const ipadPortraitMin = 740;
    function windowKind() {
      if (ipadReader) {
        if (innerWidth >= ipadWideMin) return "ipad-landscape";
        if (innerWidth >= ipadPortraitMin) return "ipad-portrait";
        return "ipad-split";
      }
      if (!nativeReader || innerWidth < 600 || innerHeight < 420) return "compact";
      return innerWidth >= 820 && innerWidth > innerHeight ? "wide" : "narrow";
    }
    let kind = windowKind();
    function availableViews() {
      if (ipadReader) {
        if (kind === "ipad-landscape") return ["study", "both", "focus", "wise", "blind", "en", "zh"];
        return ["both", "focus", "study", "wise", "blind", "en", "zh"];
      }
      if (kind === "wide") return ["study", ...basicViews];
      if (kind === "narrow") return ["focus", ...basicViews];
      return basicViews;
    }
    function layoutPrefs() {
      const stored = kind === "compact" ? readJson(PREF_KEY, {}) : (readJson(padKey, {})[kind] || {});
      const fallback = (!ipadReader && basicViews.includes(saved.view) && saved.view !== "both")
        ? saved.view
        : availableViews()[0];
      const fs = stored.fs ?? saved.fs;
      return {
        view: availableViews().includes(stored.view) ? stored.view : fallback,
        fs: typeof fs === "number" && fs >= 14 && fs <= 28 ? fs : 19,
        columnLayout: ["split", "stack"].includes(stored.columnLayout) ? stored.columnLayout : "auto",
        tapPages: !!stored.tapPages
      };
    }
    const urlTier = new URLSearchParams(window.location.search || "").get("tier");
    const initTier = HAS_GRADED && ["lv1", "lv2", "lv3"].includes(urlTier || saved.tier) ? (urlTier || saved.tier) : "lv3";

    const state = {
      tier: initTier,
      ...layoutPrefs(),
      hl: typeof saved.hl === "boolean" ? saved.hl : true,
      mode: ["light", "dark", "auto"].includes(saved.mode) ? saved.mode : "auto",
      tocOpenDesktop: typeof saved.tocOpenDesktop === "boolean"
        ? saved.tocOpenDesktop
        : (typeof window !== "undefined" ? window.innerWidth >= (ipadReader ? ipadWideMin : 1280) : true),
      studyDrawerCollapsed: false,
      rate: SPEEDS.includes(saved.rate) ? saved.rate : 0.9,
      expandAllGrammar: false,
      openGrammarRows: new Set(),
      openWiseRows: new Set(),
      mobileSettingsOpen: false,
      drawerOpen: false,
      activeSec: "top-start",
      ttsUnavailable: false,
      pop: null,
      revealedRows: new Set(),
      speakRow: null,
      speakMode: null,
      quizShowZh: false,
      quizAnswers: {},
      // 段落口语跟读本地录音（纯本地 Blob，零上传）
      recRow: null,
      isRecording: false,
      recBlobUrl: "",
      recRowSaved: null,
      resumeInfo: null
    };

    function getActiveTierData() {
      if (HAS_GRADED && state.tier === "lv1") {
        return {
          P: LEVELS.lv1.P,
          GRAMMAR: LEVELS.lv1.GRAMMAR || {},
          QUIZ: LEVELS.lv1.QUIZ || [],
          audioDir: LEVELS.lv1.audioDir || "",
          progressKey: META.file + "#lv1"
        };
      }
      if (HAS_GRADED && state.tier === "lv2") {
        return {
          P: LEVELS.lv2.P,
          GRAMMAR: LEVELS.lv2.GRAMMAR || {},
          QUIZ: LEVELS.lv2.QUIZ || [],
          audioDir: LEVELS.lv2.audioDir || "",
          progressKey: META.file + "#lv2"
        };
      }
      return {
        P: ORIG_P,
        GRAMMAR: ORIG_GRAMMAR || {},
        QUIZ: ORIG_QUIZ || [],
        audioDir: META.audioDir || "",
        progressKey: META.file
      };
    }

    function computeTierStructure() {
      const td = getActiveTierData();
      const toc = [];
      const sections = [];
      let totalWords = 0;
      let curSec = { secId: "sec-intro", titleZh: "开篇导言", titleEn: "Introduction", startRow: 0, words: 0, rowTokens: [] };
      sections.push(curSec);

      td.P.forEach(([kind, en, zh], idx) => {
        if (kind === "h") {
          curSec = { secId: "sec-" + idx, titleZh: zh, titleEn: en, startRow: idx, words: 0, rowTokens: [] };
          sections.push(curSec);
        }
        if (kind !== "img") {
          const words = String(en || "").match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g);
          const wc = words ? words.length : 0;
          totalWords += wc;
          curSec.words += wc;
          if (words) curSec.rowTokens.push(...words);
        }
        if (kind === "h" || kind === "h3") {
          toc.push({ id: "sec-" + idx, row: idx, level: kind === "h3" ? 3 : 2, zh, en });
        }
      });

      const activeChaps = sections.filter((s) => s.words > 0);
      const chapByRow = new Map();
      activeChaps.forEach((s, i) => {
        s.order = i + 1;
        chapByRow.set(s.startRow, s);
      });

      const usedWords = (() => {
        const m = new Map();
        td.P.forEach(([k, en]) => {
          if (k === "img") return;
          en.split(/([A-Za-z]+(?:[’'][A-Za-z]+)+|[A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z]+)/).forEach((t) => {
            if (t.length >= (TOKEN_MIN_LEN || 2)) {
              const key = lookupInDict(G, t);
              if (key) m.set(key, (m.get(key) || 0) + 1);
            }
          });
        });
        return Array.from(m.keys()).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
      })();

      return { ...td, TOC: toc, activeChapters: activeChaps, chapterByStartRow: chapByRow, enWordCount: totalWords, usedWords };
    }

    let curTier = computeTierStructure();
    const initialResume = loadResumeMap()[curTier.progressKey] || null;
    if (initialResume && initialResume.pct >= 5 && initialResume.pct < 96) {
      state.resumeInfo = initialResume;
    }

    const persistedOnlineCache = readJson(ONLINE_CACHE_KEY, {});
    let speakSessionId = 0;
    let loopTimer = 0;
    let paraAudio = null;
    let preloadAudio = null;
    let preloadUrl = "";
    let mediaRecorder = null;
    let mediaStream = null;
    let recTimer = 0;

    function clearShadowRecording() {
      const prevRow = state.recRow !== null ? state.recRow : state.recRowSaved;
      clearTimeout(recTimer);
      recTimer = 0;
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        try { mediaRecorder.stop(); } catch {}
      }
      mediaRecorder = null;
      if (mediaStream) {
        try { mediaStream.getTracks().forEach((t) => t.stop()); } catch {}
        mediaStream = null;
      }
      state.isRecording = false;
      state.recRow = null;
      if (state.recBlobUrl) {
        try { URL.revokeObjectURL(state.recBlobUrl); } catch {}
        state.recBlobUrl = "";
      }
      state.recRowSaved = null;
      if (prevRow !== null && prevRow !== undefined) updateRowRecUI(prevRow);
    }

    function buildShadowRecBar(rowIdx) {
      const { C } = getTheme();
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      return el("div", {
        className: "shadow-rec-bar",
        style: { background: C.card, border: "1px solid " + C.accent, color: C.text }
      },
        el("span", { style: { fontWeight: "600" } }, "🎤 口语跟读已录好："),
        el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: playShadowRecorded }, "▶ 听我的发音"),
          el("button", {
            type: "button", className: "btn",
            style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
            onClick: () => {
              readParagraph(rowIdx, "single", () => {
                setTimeout(() => playShadowRecorded(), 350);
              });
            }
          }, "🔄 播客原声 vs 我读"),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => { clearShadowRecording(); } }, "✕")
        )
      );
    }

    function updateRowRecUI(rowIdx) {
      if (rowIdx === null || rowIdx === undefined) return;
      const rowEl = document.getElementById("row-wrap-" + rowIdx);
      if (!rowEl) return;
      if (state.view === "study") { studyTab = "听练"; selectStudy(rowIdx); return; }
      const isRecThis = state.isRecording && state.recRow === rowIdx;
      const hasRecSavedThis = !state.isRecording && state.recRowSaved === rowIdx && !!state.recBlobUrl;
      rowEl.classList.toggle("rec-open", isRecThis || hasRecSavedThis);
      const recBtn = rowEl.querySelector("[data-act='record']");
      if (recBtn) {
        recBtn.classList.toggle("rec-active", isRecThis);
        recBtn.textContent = isRecThis ? "⏹停止录音" : "🎙️";
      }
      const existingBar = rowEl.querySelector(".shadow-rec-bar");
      if (existingBar) existingBar.remove();
      if (hasRecSavedThis) {
        const gDrawer = rowEl.querySelector(".grammar-drawer");
        const bar = buildShadowRecBar(rowIdx);
        if (gDrawer) rowEl.insertBefore(bar, gDrawer);
        else rowEl.appendChild(bar);
      }
    }

    async function toggleParagraphRecord(rowIdx) {
      stopReading(true);
      if (state.isRecording && state.recRow === rowIdx) {
        clearTimeout(recTimer);
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          try { mediaRecorder.stop(); } catch {}
        }
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        alert("当前内置浏览器暂不支持麦克风录音，请使用 Safari 或 Chrome 打开即可体验口语跟读对比！");
        return;
      }
      try {
        clearShadowRecording();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStream = stream;
        const chunks = [];
        const rec = new MediaRecorder(stream);
        mediaRecorder = rec;
        state.recRow = rowIdx;
        state.isRecording = true;
        updateRowRecUI(rowIdx);
        rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
        rec.onstop = () => {
          if (mediaRecorder !== rec) return;
          clearTimeout(recTimer);
          if (mediaStream) {
            try { mediaStream.getTracks().forEach((t) => t.stop()); } catch {}
            mediaStream = null;
          }
          state.isRecording = false;
          if (chunks.length > 0) {
            const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
            state.recBlobUrl = URL.createObjectURL(blob);
            state.recRowSaved = rowIdx;
          }
          updateRowRecUI(rowIdx);
        };
        rec.start();
        recTimer = setTimeout(() => {
          if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch {}
          }
        }, 45000);
      } catch {
        state.isRecording = false;
        state.recRow = null;
        alert("请允许麦克风权限后再进行跟读录音。");
        updateRowRecUI(rowIdx);
      }
    }

    function playShadowRecorded() {
      if (!state.recBlobUrl) return;
      stopReading(true);
      const a = new Audio(state.recBlobUrl);
      paraAudio = a;
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
    }

    // ---------- 活跃阅读时长精准统计 ----------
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
      if (visible && (recentlyActive || !!state.speakMode || state.isRecording)) {
        pendingSec += 1;
        if (pendingSec >= 5) flushReadingTime();
      } else {
        flushReadingTime();
      }
    }, 1000);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        flushReadingTime();
        flushResumePosition();
      } else {
        markActive();
      }
    });
    window.addEventListener("pagehide", () => {
      flushReadingTime();
      flushResumePosition();
    });
    window.addEventListener("beforeunload", () => {
      flushReadingTime();
      flushResumePosition();
      stopReading(false);
      clearShadowRecording();
    });

    function persist() {
      if (kind !== "compact") {
        const {view, fs, columnLayout, tapPages} = state;
        writeJson(padKey, {...readJson(padKey, {}), [kind]: {view, fs, columnLayout, tapPages}});
      }
      const prev = readJson(PREF_KEY, {});
      writeJson(PREF_KEY, {
        ...prev,
        ...(kind === "compact" ? { view: state.view, fs: state.fs } : {}),
        tier: state.tier,
        hl: state.hl,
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
              bg: "#0F1012", text: "#E8E4DA", sub: "#ABA69C", muted: "#7E7A71", zh: "#9F9B91",
              line: "#24272F", bar: "rgba(15,16,18,0.94)", btnBg: "#181B21", btnBd: "#2D313B",
              card: "#16181D", hlText: "#F2CF8D", hlBg: "rgba(229,184,105,0.12)", hlLine: "#D4A657",
              pos: "#E5B869", link: "#7BB0F0", sheet: "#1B1E24", accent: "#7BB0F0", accentText: "#0B192C",
              tocBg: "#14161B", tocActiveBg: "rgba(123,176,240,0.14)", badgeBg: "rgba(123,176,240,0.14)",
              hoverBg: "rgba(255,255,255,0.07)", speakBg: "rgba(123,176,240,0.09)",
              grammarBg: "rgba(20,184,166,0.09)", grammarBd: "rgba(45,212,191,0.30)", grammarAccent: "#5EEAD4"
            }
          : {
              bg: "#FAF7F2", text: "#1C1B18", sub: "#615C52", muted: "#7D776C", zh: "#524E46",
              line: "#E6DFD3", bar: "rgba(250,247,242,0.95)", btnBg: "#FFFFFF", btnBd: "#DCD4C6",
              card: "#FFFFFF", hlText: "#6B3A00", hlBg: "rgba(217,119,6,0.10)", hlLine: "rgba(180,83,9,0.50)",
              pos: "#9A5B13", link: "#1E4E79", sheet: "#FFFFFF", accent: "#1E4E79", accentText: "#FFFFFF",
              tocBg: "#F3EEE4", tocActiveBg: "rgba(30,78,121,0.10)", badgeBg: "rgba(30,78,121,0.09)",
              hoverBg: "rgba(28,27,24,0.05)", speakBg: "rgba(30,78,121,0.07)",
              grammarBg: "#F0F7F6", grammarBd: "#B7DCD7", grammarAccent: "#0F766E"
            }
      };
    }

    function updateVocabCountersUI() {
      const count = loadVocabBook().length;
      const dueCount = getDueVocab().length;
      document.querySelectorAll("[data-vocab-count-btn]").forEach((btn) => {
        if (ipadReader) {
          btn.textContent = dueCount ? "🔔 生词 (" + dueCount + ")" : ("⭐ 生词" + (count ? " (" + count + ")" : ""));
        } else {
          btn.textContent = "⭐ 生词本" + (count ? "(" + count + (dueCount ? "·🔔" + dueCount : "") + ")" : "");
        }
      });
      document.querySelectorAll("[data-vocab-star]").forEach((btn) => {
        const w = btn.getAttribute("data-vocab-star");
        const savedFlag = isWordSaved(w);
        btn.textContent = savedFlag ? "★" : "☆";
        btn.style.color = savedFlag ? "#eab308" : getTheme().C.muted;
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
      if (state.view === "study") {
        if (nextRow !== null) selectStudy(nextRow);
        else paintStudy();
      }
      applyRow(prevRow, false, null);
      applyRow(nextRow, nextRow !== null, nextMode);

      document.querySelectorAll("[data-global-play-btn]").forEach((btn) => {
        const isPlaying = nextRow !== null;
        const idleLabel = btn.getAttribute("data-play-label") || "▶ 听读";
        btn.textContent = isPlaying ? "⏹ 停止" : idleLabel;
        btn.style.background = isPlaying ? C.accent : C.btnBg;
        btn.style.color = isPlaying ? C.accentText : C.text;
        btn.style.borderColor = isPlaying ? C.accent : C.btnBd;
      });
    }

    function stopParaAudio() {
      if (paraAudio) {
        try { paraAudio.pause(); paraAudio.currentTime = 0; } catch {}
        paraAudio = null;
      }
    }

    function preloadNextParagraphAudio(fromIdx) {
      const P = curTier.P;
      const audioDir = curTier.audioDir;
      if (!audioDir) return;
      let nextIdx = fromIdx + 1;
      while (nextIdx < P.length && P[nextIdx][0] === "img") nextIdx++;
      if (nextIdx >= P.length) return;
      const nextUrl = resolveMediaAudioUrl(audioDir.replace(/\/$/, "") + "/p" + String(nextIdx).padStart(3, "0") + ".mp3");
      if (preloadUrl === nextUrl) return;
      preloadUrl = nextUrl;
      // 原生 App 内通过非阻塞异步桥预缓存，杜绝堵死 WebView 拦截线程
      if (window.BilingoNative && typeof window.BilingoNative.preloadAudio === "function") {
        try { window.BilingoNative.preloadAudio(nextUrl); } catch {}
        return;
      }
      if (typeof Audio === "undefined") return;
      try {
        preloadAudio = new Audio();
        preloadAudio.preload = "auto";
        preloadAudio.src = nextUrl;
        preloadAudio.load();
      } catch {}
    }

    function notifyNativeTheme(dark, bg) {
      try {
        if (window.BilingoNative && typeof window.BilingoNative.onThemeChange === "function") {
          window.BilingoNative.onThemeChange(state.mode || "auto", String(bg || ""), !!dark);
        }
      } catch {}
    }

    function notifyNativePageContext() {
      try {
        if (!window.BilingoNative || typeof window.BilingoNative.onPageContext !== "function") return;
        const vocabBook = loadVocabBook();
        const dueCount = getDueVocab().length;
        window.BilingoNative.onPageContext(JSON.stringify({
          page: "article",
          articleNum: META.num || "",
          titleZh: META.titleZh || "",
          tier: state.tier || "lv3",
          hasGraded: !!HAS_GRADED,
          view: state.view || "both",
          canStudy: kind === "wide",
          canFocus: kind === "narrow",
          columnLayout: state.columnLayout,
          tapPages: state.tapPages,
          rate: state.rate || 0.9,
          fs: state.fs || 18,
          mode: state.mode || "auto",
          playing: state.speakRow !== null,
          hasQuiz: !!(curTier && curTier.QUIZ && curTier.QUIZ.length > 0),
          hasPhrases: !!(PHRASE_LIST && PHRASE_LIST.length > 0),
          grammarCount: curTier && curTier.GRAMMAR ? Object.keys(curTier.GRAMMAR).length : 0,
          expandAllGrammar: !!state.expandAllGrammar,
          vocabCount: vocabBook.length,
          dueCount: dueCount,
          prevFile: META.prev ? META.prev.file : "",
          prevTitle: META.prev ? META.prev.titleZh : "",
          nextFile: META.next ? META.next.file : "",
          nextTitle: META.next ? META.next.titleZh : "",
          cacheStatus: nativeCacheState.status || "idle",
          cacheDone: nativeCacheState.done || 0,
          cacheTotal: nativeCacheState.total || 0
        }));
      } catch {}
    }

    function updateRateUI() {
      document.querySelectorAll("[data-rate-btn]").forEach((btn) => {
        const prefix = btn.getAttribute("data-rate-prefix") || "";
        btn.textContent = prefix + state.rate + "x";
      });
      notifyNativePageContext();
    }

    function applyFontSizeLocal(nextFs) {
      const clamped = Math.max(14, Math.min(28, nextFs));
      if (clamped === state.fs) return;
      captureCurrentAnchorFromDom();
      state.fs = clamped;
      persist();
      document.documentElement.style.setProperty("--fs", state.fs + "px");
      document.body.style.fontSize = state.fs + "px";
      document.querySelectorAll("[data-fs-label]").forEach((btn) => {
        btn.textContent = "字号− (" + state.fs + ")";
      });
      document.querySelectorAll("[data-fs-value]").forEach((node) => {
        node.textContent = state.fs + "px";
      });
      syncResponsiveStacking();
      requestAnimationFrame(() => restoreReadingAnchor());
      notifyNativePageContext();
    }

    function toggleAllGrammarLocal() {
      const { C } = getTheme();
      const gMap = curTier ? curTier.GRAMMAR : {};
      const gKeys = Object.keys(gMap);
      state.expandAllGrammar = !state.expandAllGrammar;
      state.openGrammarRows.clear();
      if (state.expandAllGrammar) gKeys.forEach((k) => state.openGrammarRows.add(Number(k)));
      gKeys.forEach((k) => {
        const drawerEl = document.getElementById("grammar-drawer-" + k);
        if (drawerEl) drawerEl.classList.toggle("open", state.expandAllGrammar);
        const btn = document.querySelector("[data-grammar-toggle='" + k + "']");
        if (btn) btn.textContent = state.expandAllGrammar ? "收起拆句 ▲" : "🔍 拆句";
      });
      document.querySelectorAll("[data-grammar-all-btn]").forEach((btn) => {
        const modeLabel = btn.getAttribute("data-grammar-all-btn");
        if (modeLabel === "ipad") {
          btn.textContent = state.expandAllGrammar ? "收起拆句" : "拆句 (" + gKeys.length + ")";
          btn.style.background = state.expandAllGrammar ? C.grammarBg : C.btnBg;
          btn.style.color = state.expandAllGrammar ? C.grammarAccent : C.text;
          btn.style.borderColor = state.expandAllGrammar ? C.grammarBd : C.btnBd;
          btn.style.fontWeight = state.expandAllGrammar ? "700" : "400";
        } else if (modeLabel === "desktop") {
          btn.textContent = state.expandAllGrammar ? "🔍 收起拆句" : "🔍 难句拆解(" + gKeys.length + ")";
          btn.style.background = state.expandAllGrammar ? C.grammarBg : C.btnBg;
          btn.style.color = state.expandAllGrammar ? C.grammarAccent : C.text;
          btn.style.borderColor = state.expandAllGrammar ? C.grammarBd : C.btnBd;
          btn.style.fontWeight = state.expandAllGrammar ? "700" : "400";
        } else {
          btn.textContent = state.expandAllGrammar ? "🔍 收起拆句" : "🔍 全部拆句(" + gKeys.length + ")";
        }
      });
      notifyNativePageContext();
    }

    window.__BILINGO_ACTION = function (action, arg) {
      if (action === "go_home") { window.location.href = "index.html"; return; }
      if (action === "go_kids") { window.location.href = "kids.html"; return; }
      if (action === "toggle_toc") { toggleToc(); return; }
      if (action === "play_pause") { window.__BILINGO_MEDIA_CMD("play_pause"); notifyNativePageContext(); return; }
      if (action === "next_para") { window.__BILINGO_MEDIA_CMD("next"); notifyNativePageContext(); return; }
      if (action === "prev_para") { window.__BILINGO_MEDIA_CMD("prev"); notifyNativePageContext(); return; }
      if (action === "stop_audio") { window.__BILINGO_MEDIA_CMD("stop"); notifyNativePageContext(); return; }
      if (action === "page_down") {
        scrollDirReporter.suppress(200);
        performInstantPageTurn(1);
        return;
      }
      if (action === "page_up") {
        scrollDirReporter.suppress(200);
        performInstantPageTurn(-1);
        return;
      }
      if (action === "restore_anchor") {
        syncResponsiveStacking();
        requestAnimationFrame(() => restoreReadingAnchor());
        return;
      }
      if (action === "cycle_view") { cycleViewMobile(); return; }
      if (action === "set_view") { changeView(arg); return; }
      if (action === "set_columns" && (kind === "narrow" || ipadReader) && ["auto", "split", "stack"].includes(arg)) {
        state.columnLayout = arg;
        changeView("both");
        return;
      }
      if (action === "tap_pages" && state.view === "focus") {
        state.tapPages = arg === "on";
        persist();
        preserveReadingAnchor(renderPage);
        return;
      }
      if (action === "set_tier" && ["lv1", "lv2", "lv3"].includes(arg) && HAS_GRADED) {
        switchTier(arg);
        return;
      }
      if (action === "cycle_rate") {
        state.rate = SPEEDS[(SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length];
        persist();
        if (state.speakRow !== null) readParagraph(state.speakRow, state.speakMode);
        updateRateUI();
        if (state.view === "study") paintStudy();
        return;
      }
      if (action === "font_inc") { applyFontSizeLocal(state.fs + 1); return; }
      if (action === "font_dec") { applyFontSizeLocal(state.fs - 1); return; }
      if (action === "set_mode" && ["light", "dark", "auto"].includes(arg)) {
        preserveReadingAnchor(() => { state.mode = arg; persist(); renderPage(); renderWordSheet(); });
        return;
      }
      if (action === "toggle_grammar") {
        toggleAllGrammarLocal();
        return;
      }
      if (action === "open_vocab") { vocabModal.open(getDueVocab().length ? "quiz" : "list"); return; }
      if (action === "open_profile") { profileModal.open(); return; }
      if (action === "cache_audio") { triggerNativeAudioCache(); return; }
      if (action === "jump_top") { jumpTo("top-start"); return; }
      if (action === "jump_quiz") { jumpTo("quiz-sec"); return; }
      if (action === "jump_phrases") { jumpTo("phrases-sec"); return; }
      if (action === "jump_vocab") { jumpTo("vocab"); return; }
      if (action === "go_prev" && META.prev && META.prev.file) { window.location.href = META.prev.file; return; }
      if (action === "go_next" && META.next && META.next.file) { window.location.href = META.next.file; return; }
    };

    function notifyNativeAudio(playing, rowIdx) {
      try {
        if (!window.BilingoNative || typeof window.BilingoNative.onAudioState !== "function") return;
        const P = curTier ? curTier.P : [];
        let preview = "";
        if (playing && rowIdx !== null && rowIdx >= 0 && rowIdx < P.length) {
          preview = String(P[rowIdx][1] || "").replace(/\s+/g, " ").trim().slice(0, 96);
        }
        window.BilingoNative.onAudioState(JSON.stringify({
          playing: !!playing,
          articleNum: META.num || "",
          titleZh: META.titleZh || "",
          titleEn: META.titleEn || "",
          tier: state.tier || "lv3",
          rowIdx: rowIdx === null ? -1 : rowIdx,
          totalRows: P.length,
          preview
        }));
        notifyNativePageContext();
      } catch {}
    }

    let nativeCacheState = { status: "idle", done: 0, total: 0 };
    window.brAudioSelection = () => ({label:"第 " + META.num + " 篇 · " + state.tier.toUpperCase(), urls:getCurrentTierAudioUrls()});
    window.brNoteContext = () => ({rows:curTier.P, file:META.file, tier:state.tier, profile:getActiveProfile().id});
    function getCurrentTierAudioUrls() {
      const P = curTier ? curTier.P : [];
      const audioDir = curTier ? curTier.audioDir : "";
      if (!audioDir) return [];
      const base = audioDir.replace(/\/$/, "");
      const urls = [];
      for (let i = 0; i < P.length; i++) {
        if (P[i][0] === "img") continue;
        urls.push(resolveMediaAudioUrl(base + "/p" + String(i).padStart(3, "0") + ".mp3"));
      }
      return urls;
    }

    function syncNativeOverlayLock() {
      try {
        if (!window.BilingoNative || typeof window.BilingoNative.setSwipeRefreshEnabled !== "function") return;
        const isTabletSheet = !!(state.pop && window.innerWidth >= 600);
        const locked = !!(state.drawerOpen || (state.pop && !isTabletSheet) || vocabModal.isOpen() || profileModal.isOpen());
        window.BilingoNative.setSwipeRefreshEnabled(!locked);
      } catch {}
    }

    let lastWordSheetOpen = false;
    function notifyNativeWordSheetState(open) {
      const next = !!open;
      if (next === lastWordSheetOpen) return;
      lastWordSheetOpen = next;
      try {
        if (window.BilingoNative && typeof window.BilingoNative.onWordSheetState === "function") {
          window.BilingoNative.onWordSheetState(next);
        }
      } catch {}
    }

    function syncKeepScreenOnPref() {
      try {
        const p = readJson(PREF_KEY, {});
        if (window.BilingoNative && typeof window.BilingoNative.setKeepScreenOn === "function") {
          window.BilingoNative.setKeepScreenOn(!!p.keepScreenOn);
        }
      } catch {}
    }
    syncKeepScreenOnPref();

    let idleCacheHandle = 0;
    function scheduleIdleRefreshCache() {
      if (typeof window === "undefined") return;
      if (idleCacheHandle) {
        if (typeof window.cancelIdleCallback === "function") {
          try { window.cancelIdleCallback(idleCacheHandle); } catch {}
        } else {
          clearTimeout(idleCacheHandle);
        }
        idleCacheHandle = 0;
      }
      const run = () => {
        idleCacheHandle = 0;
        refreshNativeCacheStatus();
      };
      if (typeof window.requestIdleCallback === "function") {
        idleCacheHandle = window.requestIdleCallback(run, { timeout: 600 });
      } else {
        idleCacheHandle = setTimeout(run, 80);
      }
    }

    function refreshNativeCacheStatus() {
      const urls = getCurrentTierAudioUrls();
      if (!urls.length || !window.BilingoNative || typeof window.BilingoNative.checkAudioCachedCount !== "function") {
        nativeCacheState = { status: "idle", done: 0, total: urls.length };
        updateNativeCacheButtons();
        return;
      }
      try {
        const cached = Number(window.BilingoNative.checkAudioCachedCount(JSON.stringify(urls))) || 0;
        if (cached >= urls.length) {
          nativeCacheState = { status: "done", done: cached, total: urls.length };
        } else if (cached > 0) {
          nativeCacheState = { status: "partial", done: cached, total: urls.length };
        } else {
          nativeCacheState = { status: "idle", done: 0, total: urls.length };
        }
      } catch {
        nativeCacheState = { status: "idle", done: 0, total: urls.length };
      }
      updateNativeCacheButtons();
      notifyNativePageContext();
    }

    function updateNativeCacheButtons() {
      document.querySelectorAll("[data-native-cache-btn]").forEach((btn) => {
        if (nativeCacheState.status === "downloading") {
          btn.textContent = "📥 缓存中 " + nativeCacheState.done + "/" + nativeCacheState.total;
          btn.disabled = true;
        } else if (nativeCacheState.status === "done") {
          btn.textContent = "✓ 本档已离线";
          btn.disabled = false;
        } else if (nativeCacheState.status === "partial") {
          btn.textContent = "📥 离线(" + nativeCacheState.done + "/" + nativeCacheState.total + ")";
          btn.disabled = false;
        } else if (nativeCacheState.status === "error") {
          btn.textContent = "⚠ 重试离线缓存";
          btn.disabled = false;
        } else {
          btn.textContent = "📥 离线本档";
          btn.disabled = false;
        }
      });
    }

    function triggerNativeAudioCache() {
      try {
        if (!window.BilingoNative || typeof window.BilingoNative.cacheArticleAudio !== "function") return;
        const urls = getCurrentTierAudioUrls();
        if (!urls.length) return;
        const key = (META.num || "00") + "_" + (state.tier || "lv3");
        nativeCacheState = { status: "downloading", done: 0, total: urls.length };
        updateNativeCacheButtons();
        window.BilingoNative.cacheArticleAudio(key, JSON.stringify(urls));
      } catch {}
    }

    window.__BILINGO_CACHE_PROGRESS = function (key, done, total, status) {
      const curKey = (META.num || "00") + "_" + (state.tier || "lv3");
      if (key && key !== curKey) return;
      nativeCacheState = {
        status: status || (done >= total ? "done" : "downloading"),
        done: Number(done) || 0,
        total: Number(total) || 0
      };
      updateNativeCacheButtons();
      notifyNativePageContext();
    };

    let anchorRowIdx = 0;
    let anchorRowRatio = 0;
    let anchorLockUntil = 0;
    let lastWindowWidth = typeof window !== "undefined" ? window.innerWidth : 0;

    function getAnchorTopOffset() {
      const inNative = document.documentElement.classList.contains("in-native-app");
      if (!inNative) {
        const tb = document.querySelector(".toolbar");
        if (tb) {
          const b = tb.getBoundingClientRect().bottom;
          if (b > 0 && b < 240) return Math.round(b) + 8;
        }
        return 68;
      }
      const inset = parseFloat(document.documentElement.style.getPropertyValue("--native-inset-top")) || 0;
      return Math.max(18, inset + 3);
    }

    function captureCurrentAnchorFromDom() {
      const topOffset = getAnchorTopOffset();
      if (window.scrollY < 20) { anchorRowIdx = 0; anchorRowRatio = 0; return; }
      // 优先读取可见段落，再按屏幕位置二分定位。
      let bestIdx = anchorRowIdx;
      const candidate = document.getElementById("row-wrap-" + bestIdx);
      if (candidate) {
        const rect = candidate.getBoundingClientRect();
        if (rect.bottom > topOffset + 6 && rect.top <= topOffset + 6) {
          anchorRowRatio = rect.height > 1 ? Math.max(0, Math.min(0.95, (topOffset - rect.top) / rect.height)) : 0;
          return;
        }
      }
      // A settled scroll or explicit view switch needs current geometry, not old observer entries.
      const rows = document.querySelectorAll(".row[data-row-idx]");
      let lo = 0, hi = rows.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (rows[mid].getBoundingClientRect().bottom <= topOffset + 6) lo = mid + 1;
        else hi = mid;
      }
      if (lo >= rows.length) return;
      const rect = rows[lo].getBoundingClientRect();
      anchorRowIdx = Number(rows[lo].dataset.rowIdx);
      anchorRowRatio = Math.max(0, Math.min(0.95, (topOffset - rect.top) / Math.max(1, rect.height)));
    }

    function restoreReadingAnchor() {
      if ((window.scrollY || 0) < 20 && anchorRowIdx === 0 && anchorRowRatio <= 0.02) return;
      const node = document.getElementById("row-wrap-" + anchorRowIdx);
      if (!node) return;
      anchorLockUntil = Date.now() + 280;
      scrollDirReporter.suppress(320);
      const topOffset = getAnchorTopOffset();
      const rect = node.getBoundingClientRect();
      const targetY = Math.max(0, Math.round(rect.top + (window.scrollY || 0) + anchorRowRatio * rect.height - topOffset));
      try {
        window.scrollTo({ top: targetY, behavior: "instant" });
      } catch {
        window.scrollTo(0, targetY);
      }
    }

    function findFirstVisibleRow() {
      if (anchorRowIdx >= 0 && document.getElementById("row-wrap-" + anchorRowIdx)) {
        return anchorRowIdx;
      }
      const P = curTier ? curTier.P : [];
      for (let i = 0; i < P.length; i++) {
        if (P[i][0] === "img") continue;
        const node = document.getElementById("row-wrap-" + i);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        if (rect.bottom > 84) return i;
      }
      return 0;
    }

    function preserveReadingAnchor(fn) {
      captureCurrentAnchorFromDom();
      const row = document.getElementById("row-wrap-" + anchorRowIdx);
      const rect = row?.getBoundingClientRect();
      const offset = getAnchorTopOffset();
      const y = scrollY;
      const tail = ["quiz-sec", "phrases-sec", "vocab"].map(id => document.getElementById(id))
        .find(n => n && n.getBoundingClientRect().top <= offset && n.getBoundingClientRect().bottom > offset);
      const tailY = tail?.getBoundingClientRect().top;
      anchorLockUntil = Date.now() + 320;
      fn();
      scrollDirReporter.suppress(320);
      if (tail && document.getElementById(tail.id)) {
        window.scrollBy({top: document.getElementById(tail.id).getBoundingClientRect().top - tailY, behavior:"instant"});
      } else if (y < 20 || !rect || rect.top >= innerHeight) {
        window.scrollTo({top: y, behavior:"instant"});
      } else if (rect.top > offset) {
        const newRow = document.getElementById("row-wrap-" + anchorRowIdx);
        if (newRow) window.scrollBy({top: newRow.getBoundingClientRect().top - rect.top, behavior:"instant"});
      } else restoreReadingAnchor();
    }

    function syncResponsiveStacking() {
      const main = document.querySelector(".main-col");
      if (!main) return;
      if (ipadReader && window.innerWidth < ipadPortraitMin) {
        document.documentElement.classList.add("force-stack-rows");
        return;
      }
      const w = main.clientWidth || window.innerWidth;
      // Protect English line length (~38+ chars) when font size is enlarged on tablet portrait
      const limit = state.columnLayout === "split" ? 12 : ((kind === "narrow" || kind === "ipad-portrait") ? 15 : 17.5);
      const tooNarrowForSplit = state.columnLayout === "stack" || (w * 0.56) / Math.max(14, state.fs) < limit;
      document.documentElement.classList.toggle("force-stack-rows", tooNarrowForSplit);
    }

    let resizeAnchorRaf = 0;
    window.addEventListener("resize", () => {
      const curW = window.innerWidth;
      const widthChanged = Math.abs(curW - lastWindowWidth) >= 2;
      lastWindowWidth = curW;
      const nextKind = windowKind();
      if (nextKind !== kind) {
        if (state.pop) closeWordSheet(false);
        kind = nextKind;
        Object.assign(state, layoutPrefs());
        studyRow = anchorRowIdx;
        studyTab = "译文";
        anchorLockUntil = Date.now() + 400;
        // Rebuilding the page can momentarily reduce scrollY to zero on rotation.
        const savedRow = anchorRowIdx, savedRatio = anchorRowRatio;
        renderPage();
        anchorRowIdx = savedRow;
        anchorRowRatio = savedRatio;
        restoreReadingAnchor();
        requestAnimationFrame(restoreReadingAnchor);
        return;
      }
      syncResponsiveStacking();
      if (widthChanged) {
        anchorLockUntil = Date.now() + 320;
        if (resizeAnchorRaf) cancelAnimationFrame(resizeAnchorRaf);
        resizeAnchorRaf = requestAnimationFrame(() => {
          resizeAnchorRaf = 0;
          restoreReadingAnchor();
        });
      }
      if (state.pop) renderWordSheet();
    });

    window.addEventListener("orientationchange", () => {
      anchorLockUntil = Date.now() + 420;
      requestAnimationFrame(() => {
        syncResponsiveStacking();
        restoreReadingAnchor();
      });
      setTimeout(() => {
        syncResponsiveStacking();
        restoreReadingAnchor();
      }, 140);
    });

    window.__BILINGO_MEDIA_CMD = function (cmd) {
      if (state.isRecording && cmd !== "stop") return;
      if (cmd === "stop") {
        pausedForLookup = null;
        stopReading(true);
      } else if (cmd === "play_pause") {
        if (state.speakRow !== null) {
          pausedForLookup = null;
          stopReading(true);
        } else {
          const startRow = findFirstVisibleRow();
          readParagraph(startRow, "continuous");
        }
      } else if (cmd === "next") {
        const base = state.speakRow !== null ? state.speakRow : findFirstVisibleRow();
        readParagraph(Math.max(0, base + 1), "continuous");
      } else if (cmd === "prev") {
        const P = curTier ? curTier.P : [];
        let prev = (state.speakRow !== null ? state.speakRow : findFirstVisibleRow()) - 1;
        while (prev > 0 && P[prev] && P[prev][0] === "img") prev--;
        readParagraph(Math.max(0, prev), "continuous");
      }
    };

    let lastPlayedRow = 0;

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
      notifyNativeAudio(false, null);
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
        if (merged.length && merged[merged.length - 1].length + s.length < 140) merged[merged.length - 1] += " " + s;
        else merged.push(s);
      }
      return merged;
    }

    function readParagraph(rowIdx, mode, customOnEnd) {
      const P = curTier.P;
      const audioDir = curTier.audioDir;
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
      lastPlayedRow = rowIdx;
      markActive();
      updateSpeakingRowUI(prevRow, rowIdx, mode);
      notifyNativeAudio(true, rowIdx);

      const rowNode = document.getElementById("row-wrap-" + rowIdx);
      if (rowNode && mode === "continuous") {
        rowNode.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      if (mode === "continuous") preloadNextParagraphAudio(rowIdx);

      const onParagraphDone = () => {
        if (mySession !== speakSessionId) return;
        if (customOnEnd) {
          const old = state.speakRow;
          state.speakRow = null;
          state.speakMode = null;
          updateSpeakingRowUI(old, null, null);
          customOnEnd();
          return;
        }
        if (mode === "loop") {
          loopTimer = setTimeout(() => { if (mySession === speakSessionId) readParagraph(rowIdx, "loop"); }, 1200);
        } else if (mode === "continuous") {
          loopTimer = setTimeout(() => { if (mySession === speakSessionId) readParagraph(rowIdx + 1, "continuous"); }, 360);
        } else {
          const old = state.speakRow;
          state.speakRow = null;
          state.speakMode = null;
          notifyNativeAudio(false, null);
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

      if (audioDir && typeof Audio !== "undefined") {
        const audioUrl = resolveMediaAudioUrl(audioDir.replace(/\/$/, "") + "/p" + String(rowIdx).padStart(3, "0") + ".mp3");
        const a = (preloadAudio && preloadUrl === audioUrl) ? preloadAudio : new Audio(audioUrl);
        preloadAudio = null;
        preloadUrl = "";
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
          srsLevel: 0,
          nextReviewAt: Date.now(),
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
      if (keys.length > 300) delete persistedOnlineCache[keys[0]];
      writeJson(ONLINE_CACHE_KEY, persistedOnlineCache);
    }

    let onlineDefAbortController = null;
    let onlineDefTimeout = 0;

    function abortPendingOnlineDef() {
      clearTimeout(onlineDefTimeout);
      onlineDefTimeout = 0;
      if (onlineDefAbortController) {
        try { onlineDefAbortController.abort(); } catch {}
        onlineDefAbortController = null;
      }
    }

    function fetchOnlineBilingualDef(word) {
      abortPendingOnlineDef();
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
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      onlineDefAbortController = controller;
      const fetchOpts = controller ? { signal: controller.signal } : undefined;
      if (controller) {
        onlineDefTimeout = setTimeout(() => {
          try { controller.abort(); } catch {}
        }, 3500);
      }
      const zhPromise = fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(lw) + "&langpair=en|zh-CN", fetchOpts)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { const t = d?.responseData?.translatedText || ""; return /[\u4e00-\u9fff]/.test(t) ? t.trim() : ""; })
        .catch(() => "");
      const enPromise = fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(lw), fetchOpts)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!Array.isArray(data) || !data[0]) return {};
          const first = data[0];
          const ph = first.phonetic || (first.phonetics || []).find((p) => p.text)?.text || "";
          const m = (first.meanings || [])[0];
          return { ipa: ph.replace(/^\/|\/$/g, ""), pos: m?.partOfSpeech || "", def: m?.definitions?.[0]?.definition || "" };
        })
        .catch(() => ({}));
      Promise.all([zhPromise, enPromise]).then(([zh, enObj]) => {
        if (onlineDefAbortController === controller) {
          clearTimeout(onlineDefTimeout);
          onlineDefTimeout = 0;
          onlineDefAbortController = null;
        }
        if (controller && controller.signal.aborted && (!state.pop || state.pop.word.toLowerCase() !== lw)) {
          return;
        }
        const entry = { zh: zh || "", ipa: enObj.ipa || "", pos: enObj.pos || "", def: enObj.def || "" };
        if (entry.zh || entry.def || entry.ipa) saveOnlineCacheEntry(lw, entry);
        if (state.pop && state.pop.word.toLowerCase() === lw) {
          state.pop.onlineZh = entry.zh; state.pop.onlineIpa = entry.ipa; state.pop.onlinePos = entry.pos; state.pop.onlineDef = entry.def; state.pop.loading = false;
          renderWordSheet();
        }
      });
    }

    function renderHighlightedSentence(sentence, targetWord, C) {
      const re = new RegExp("(" + targetWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z’']*)", "gi");
      return String(sentence || "").split(re).map((part, idx) =>
        idx % 2 === 1 ? el("span", { className: "ctx-mark", style: { background: C.hlBg, color: C.hlText } }, part) : el("span", null, part)
      );
    }

    let activeLookupEl = null;

    function setLookupHighlight(elNode) {
      if (activeLookupEl && activeLookupEl !== elNode) {
        activeLookupEl.classList.remove("w-lookup-active");
      }
      activeLookupEl = elNode || null;
      if (activeLookupEl) {
        activeLookupEl.classList.add("w-lookup-active");
      }
    }

    function closeWordSheet(resumeContinuous) {
      abortPendingOnlineDef();
      setLookupHighlight(null);
      const resume = resumeContinuous ? pausedForLookup : null;
      pausedForLookup = null;
      state.pop = null;
      renderWordSheet();
      if (resume && resume.mode === "continuous" && state.speakRow === null) {
        setTimeout(() => {
          if (state.speakRow === null && !state.pop) readParagraph(resume.row, resume.mode);
        }, 180);
      }
    }

    function renderWordSheet() {
      let host = document.getElementById("word-sheet-host");
      const inline = state.view === "study" && document.getElementById("study-content");
      if (!state.pop) {
        if (host) host.remove();
        if (inline) paintStudy();
        setLookupHighlight(null);
        notifyNativeWordSheetState(false);
        syncNativeOverlayLock();
        return;
      }
      notifyNativeWordSheetState(!inline);
      syncNativeOverlayLock();
      if (!host) { host = document.createElement("div"); host.id = "word-sheet-host"; }
      if (inline) inline.replaceChildren(host);
      else document.body.appendChild(host);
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
      const matchedPhrases = findPhrasesInText(pop.enText, pop.word);
      const encInfo = loadEncounters()[displayWord.toLowerCase()] || { c: 1, arts: [META.num] };
      const encCount = Number(encInfo.c) || 1;
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };

      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 800;
      const isTablet = vw >= 600;
      const isWideLandscape = vw >= 900;
      let sheetClass = "word-sheet";
      if (isTablet) {
        const clickedTopHalf = typeof pop.anchorY === "number" ? (pop.anchorY < vh * 0.5) : true;
        sheetClass += " tablet-float " + (clickedTopHalf ? "float-bottom" : "float-top");
        if (isWideLandscape) sheetClass += " float-corner-right";
      }

      const sheet = el(
        "div",
        { className: sheetClass, style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd } },
        el(
          "div",
          { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
          el(
            "div",
            { style: { display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" } },
            el("span", { style: { fontSize: "23px", fontWeight: "800", color: dark ? C.hlText : C.text } }, displayWord),
            ipaText && el("span", { style: { color: C.muted, fontSize: "14.5px" } }, "/" + ipaText + "/"),
            el("span", {
              style: encCount >= 7
                ? { fontSize: "11.5px", padding: "2px 8px", borderRadius: "999px", background: "rgba(234,179,8,0.2)", color: "#ca8a04", fontWeight: "700" }
                : { fontSize: "11.5px", padding: "2px 8px", borderRadius: "999px", background: C.badgeBg, color: C.accent, fontWeight: "600" },
              title: "语言习得7次法则：在不同语境自然偶遇满 7 次即可永久内化"
            }, encCount >= 7 ? "🏆 已偶遇 " + encCount + " 次·深度内化" : "✨ 真实阅读偶遇 " + encCount + "/7 次")
          ),
          el(
            "div",
            { style: { display: "flex", gap: "6px", alignItems: "center" } },
            el("button", {
              type: "button", className: "btn",
              style: savedFlag ? { background: "#eab308", color: "#1f2328", border: "none", fontWeight: "700" } : { ...btnStyle, fontWeight: "600" },
              onClick: () => toggleSaveWord({ word: displayWord, ipa: ipaText, pos: posRaw, zh: zhMeaning || enDef, example: exampleSent })
            }, savedFlag ? "★ 已收藏" : "☆ 生词本"),
            el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => closeWordSheet(false) }, "✕")
          )
        ),
        matchedPhrases.map((mp) => {
          const phraseSaved = isWordSaved(mp.phrase);
          return el("div", {
            className: "phrase-match-banner",
            style: { background: C.grammarBg, border: "1px solid " + C.grammarBd, color: C.text }
          },
            el("div", null,
              el("b", { style: { color: C.grammarAccent } }, "🔗 本句固定搭配：" + mp.phrase),
              " → ",
              el("strong", null, mp.zh),
              mp.tip && el("span", { style: { color: C.sub, fontSize: "12.5px", marginLeft: "6px" } }, "（" + mp.tip + "）")
            ),
            el("button", {
              type: "button", className: "btn",
              style: phraseSaved
                ? { background: "#eab308", color: "#1f2328", border: "none", fontWeight: "700", padding: "3px 9px", fontSize: "12px" }
                : { ...btnStyle, padding: "3px 9px", fontSize: "12px" },
              onClick: () => toggleSaveWord({ word: mp.phrase, ipa: "", pos: "phr.", zh: mp.zh + (mp.tip ? "（" + mp.tip + "）" : ""), example: exampleSent })
            }, phraseSaved ? "★ 短语已藏" : "☆ 收藏短语")
          );
        }),
        el(
          "div",
          { style: { marginTop: "8px", fontSize: "16.5px", lineHeight: "1.55" } },
          posLabel && el("span", { style: { color: C.pos, fontWeight: "600", marginRight: "8px", fontSize: "14px" } }, posLabel),
          zhMeaning
            ? el("span", { style: { fontWeight: "600", color: C.text } }, zhMeaning)
            : pop.loading
              ? el("span", { style: { color: C.muted, fontSize: "14px" } }, "正在查询释义…")
              : el("span", { style: { color: C.muted, fontSize: "14px" } }, "请结合下方语境理解，或点有道详查。")
        ),
        enDef && el("div", { style: { marginTop: "4px", fontSize: "13px", color: C.muted } }, "英英参考：" + enDef),
        morphHints.length > 0 && el("div", null, morphHints.map((h) => el("span", { className: "morph-pill", style: { background: C.card, border: "1px solid " + C.line, color: C.sub } }, "🧩 " + h))),
        el(
          "div",
          { className: "ctx-box", style: { background: C.card, border: "1px solid " + C.line } },
          el("div", { style: { fontSize: "11.5px", fontWeight: "700", color: C.muted, marginBottom: "4px" } }, "📖 文中语境对照"),
          el("div", { style: { color: C.text } }, renderHighlightedSentence(exampleSent, pop.word, C)),
          pop.zhText && el("div", { style: { color: C.zh, marginTop: "4px", fontSize: "13px" } }, pop.zhText.length > 160 ? pop.zhText.slice(0, 157) + "…" : pop.zhText)
        ),
        el(
          "div",
          { style: { display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" } },
          el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" }, onClick: () => playWord(displayWord) }, "🔊 标准美音"),
          el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(displayWord, { rate: 0.72 }) }, "🐢 慢速跟读"),
          pop.word.toLowerCase() !== displayWord.toLowerCase() && el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => playWord(pop.word) }, "朗读原词形"),
          pausedForLookup && el("button", {
            type: "button", className: "btn",
            style: { background: "#0F766E", color: "#fff", border: "none", fontWeight: "600" },
            onClick: () => {
              const resume = pausedForLookup;
              closeWordSheet(false);
              if (resume) readParagraph(resume.row, resume.mode);
            }
          }, "▶ 继续听读"),
          el("a", { className: "btn", style: btnStyle, href: "https://dict.youdao.com/result?word=" + encodeURIComponent(displayWord) + "&lang=en", target: "_blank", rel: "noreferrer" }, "有道详查 ↗")
        )
      );

      // 手机端保留舒适的半透明遮罩；平板端（>=600px）去阻断遮罩，支持直接点下一个生词连续查词
      if (!isTablet) {
        host.appendChild(el("div", {
          className: "word-sheet-backdrop",
          onClick: () => closeWordSheet(true)
        }));
      }
      host.appendChild(sheet);
    }

    const vocabModal = createVocabModalController(getTheme, () => { updateVocabCountersUI(); renderWordSheet(); });
    const profileModal = createProfileModalController(getTheme, () => { renderPage(); renderWordSheet(); });

    let pausedForLookup = null;

    // 平板非阻断查词卡：点击正文空白处立即关闭（连播暂停时自动续播）
    document.addEventListener("click", (e) => {
      if (!state.pop || window.innerWidth < 600) return;
      const t = e.target;
      if (!t || !t.closest) return;
      if (t.closest(".word-sheet, [data-w], #study-panel")) return;
      closeWordSheet(true);
    });

    function handleWordClick(tok, rowIdx, enText, zhText, wordNode) {
      if (state.speakRow !== null && state.speakMode) {
        pausedForLookup = { row: state.speakRow, mode: state.speakMode };
      } else if (!state.pop) {
        pausedForLookup = null;
      }
      if (state.speakRow !== null) stopReading(true);
      markActive();
      const normTok = tok.replace(/’/g, "'");
      const cleanWord = normTok.replace(/'s$/i, "");
      const localHit = lookupAnyLocal(normTok) || lookupAnyLocal(cleanWord);
      const speakTarget = localHit ? localHit.key : cleanWord;
      const anchorRect = wordNode && wordNode.getBoundingClientRect ? wordNode.getBoundingClientRect() : null;
      setLookupHighlight(wordNode);
      recordWordEncounter(speakTarget, META.num, 1);
      playWord(speakTarget, () => { state.ttsUnavailable = true; });
      abortPendingOnlineDef();
      state.pop = {
        word: cleanWord, localHit, row: rowIdx, enText, zhText,
        anchorY: anchorRect ? (anchorRect.top + anchorRect.bottom) / 2 : 0,
        onlineZh: "", onlineIpa: "", onlinePos: "", onlineDef: "", loading: !localHit
      };
      renderWordSheet();
      if (!localHit) fetchOnlineBilingualDef(cleanWord);
    }

    function renderEnNodes(en) {
      const rowPhraseTokens = new Set();
      for (const cp of compiledPhrases) {
        if (cp.re.test(en)) cp.tokenSet.forEach((t) => rowPhraseTokens.add(t));
      }

      const isWise = state.view === "wise";
      const wiseSeen = new Set();

      return en.split(/([A-Za-z]+(?:[’'][A-Za-z]+)+|[A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z]+)/).map((tok) => {
        if (!tok) return null;
        if (!/[A-Za-z]/.test(tok)) return document.createTextNode(tok);
        const lowTok = tok.replace(/’/g, "'").replace(/'s$/i, "").toLowerCase();
        const inPhrase = rowPhraseTokens.has(lowTok);
        const kLocal = tok.length >= (TOKEN_MIN_LEN || 2) ? lookupInDict(G, tok) : null;

        // 💡 微注导读模式：在核心难词头顶标注 2~6 字极简词义，彻底防眼神飘向整段中文！
        if (isWise && wiseSeen.size < 9 && !COMMON_STOP_WORDS.has(lowTok)) {
          let glossHit = kLocal ? parse(G[kLocal]) : null;
          let glossKey = kLocal || lowTok;
          if (!glossHit && state.tier !== "lv3" && lowTok.length >= 6) {
            const sh = lookupAnyLocal(tok);
            if (sh) { glossHit = sh; glossKey = sh.key; }
          }
          if (glossHit && glossHit.zh && !wiseSeen.has(glossKey)) {
            wiseSeen.add(glossKey);
            const gText = shortGloss(glossHit.zh);
            if (gText) {
              const ruby = document.createElement("ruby");
              ruby.className = "wise-ruby";
              ruby.setAttribute("data-w", tok);
              ruby.appendChild(document.createTextNode(tok));
              const rt = document.createElement("rt");
              rt.textContent = gText;
              ruby.appendChild(rt);
              return ruby;
            }
          }
        }

        const sp = document.createElement("span");
        sp.setAttribute("data-w", tok);
        if (!kLocal) {
          sp.className = inPhrase ? "w-plain w-phrase-hint" : "w-plain";
        } else {
          sp.className = "w-hl";
        }
        sp.textContent = tok;
        return sp;
      });
    }

    function updateChapterAndCheckinUI() {
      const { C } = getTheme();
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const readMap = loadReadMap();
      const isFinished = !!readMap[curTier.progressKey];
      const artCh = loadChapterMap()[curTier.progressKey] || {};
      const activeChapters = curTier.activeChapters;
      const doneChapCount = isFinished ? activeChapters.length : activeChapters.filter((s) => !!artCh[s.secId]).length;

      // 1. 更新小节打卡条
      document.querySelectorAll(".chapter-meta-bar[data-sec-id]").forEach((bar) => {
        const secId = bar.getAttribute("data-sec-id");
        const words = Number(bar.getAttribute("data-sec-words")) || 0;
        const done = isFinished || !!artCh[secId];
        bar.style.background = done ? "rgba(22,163,74,0.09)" : C.card;
        bar.style.borderColor = done ? "rgba(22,163,74,0.35)" : C.line;
        const btn = bar.querySelector("button[data-chap-btn]");
        if (btn) {
          btn.textContent = done ? "✓ 本节已读 (+" + words + "词)" : "○ 读完本节打卡";
          if (done) {
            Object.assign(btn.style, { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700" });
          } else {
            Object.assign(btn.style, { ...btnStyle, fontWeight: "600" });
          }
        }
      });

      // 2. 更新顶部章节进度与通关徽章
      const chapBadge = document.getElementById("chap-progress-badge");
      if (chapBadge) {
        chapBadge.textContent = "📑 " + doneChapCount + "/" + activeChapters.length;
        chapBadge.style.color = doneChapCount > 0 ? "#16a34a" : C.sub;
      }
      const finBadge = document.getElementById("finished-crumb-badge");
      if (finBadge) {
        finBadge.style.display = isFinished ? "" : "none";
      }

      // 3. 更新目录（侧边栏 + 抽屉）中的勾选状态
      document.querySelectorAll("[data-toc-sec-check]").forEach((a) => {
        const secId = a.getAttribute("data-toc-sec-check");
        const done = isFinished || !!artCh[secId];
        let dot = a.querySelector(".toc-done-dot");
        if (done && !dot) {
          a.appendChild(el("span", { className: "toc-done-dot" }, "✓"));
        } else if (!done && dot) {
          dot.remove();
        }
      });

      // 4. 局部刷新文末打卡框与顶部阶梯按钮上的“✓ 已读”标签
      const checkinHost = document.getElementById("checkin-box-host");
      if (checkinHost) renderCheckinBoxInto(checkinHost);
      document.querySelectorAll("[data-tier-done-pill]").forEach((pill) => {
        const tk = pill.getAttribute("data-tier-done-pill");
        const pk = tk === "lv3" ? META.file : META.file + "#" + tk;
        pill.style.display = readMap[pk] ? "" : "none";
      });
    }

    function toggleChapterDone(sec) {
      flushReadingTime();
      const pKey = curTier.progressKey;
      const chMap = loadChapterMap();
      const artCh = { ...(chMap[pKey] || {}) };
      if (artCh[sec.secId]) {
        delete artCh[sec.secId];
      } else {
        artCh[sec.secId] = sec.words;
        // 自动记录本节出现的重点词汇偶遇！
        const baseKeys = (sec.rowTokens || []).map((t) => lookupAnyLocal(t)?.key || t);
        recordBatchEncounters(baseKeys, META.num + "-" + state.tier);
      }
      chMap[pKey] = artCh;
      saveChapterMap(chMap);

      const doneCount = curTier.activeChapters.filter((s) => !!artCh[s.secId]).length;
      if (doneCount === curTier.activeChapters.length && curTier.activeChapters.length > 0) {
        const rm = loadReadMap();
        if (!rm[pKey]) {
          rm[pKey] = { wordCount: curTier.enWordCount, finishedAt: Date.now() };
          saveReadMap(rm);
        }
      }
      updateChapterAndCheckinUI();
    }

    function switchTier(nextTier) {
      if (state.tier === nextTier) return;
      flushResumePosition();
      stopReading(false);
      clearShadowRecording();
      closeWordSheet(false);
      studyRow = 0;
      studyTab = "译文";
      state.tier = nextTier;
      state.openGrammarRows.clear();
      state.openWiseRows.clear();
      state.revealedRows.clear();
      state.quizAnswers = {};
      state.expandAllGrammar = false;
      anchorRowIdx = 0;
      anchorRowRatio = 0;
      lastSavedResumeRow = -1;
      lastSavedResumePct = -1;
      curTier = computeTierStructure();
      const res = loadResumeMap()[curTier.progressKey];
      state.resumeInfo = res && res.pct >= 5 && res.pct < 96 ? res : null;
      persist();
      renderPage();
      scrollDirReporter.resetUp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function jumpTo(id) {
      state.drawerOpen = false;
      updateDrawerVisuals();
      if (id === "top-start" || id === "sec-intro") {
        scrollDirReporter.resetUp();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function buildTocContent(C, isDrawer) {
      const useEnTitle = state.view === "en" || state.view === "wise";
      const artCh = loadChapterMap()[curTier.progressKey] || {};
      const isWholeDone = !!loadReadMap()[curTier.progressKey];

      const items = [
        el("a", {
          className: "toc-item", "data-toc-id": "top-start", "data-toc-sec-check": "sec-intro", href: "#top-start", style: { color: C.sub },
          onClick: (e) => { e.preventDefault(); jumpTo("top-start"); }
        },
          el("span", null, useEnTitle ? "Introduction" : "开篇导言"),
          (isWholeDone || artCh["sec-intro"]) && el("span", { className: "toc-done-dot" }, "✓")
        ),
        ...curTier.TOC.map((item) =>
          el("a", {
            className: "toc-item" + (item.level === 3 ? " lvl-3" : ""),
            "data-toc-id": item.id,
            ...(item.level === 2 ? { "data-toc-sec-check": item.id } : {}),
            href: "#" + item.id, style: { color: C.sub },
            onClick: (e) => { e.preventDefault(); jumpTo(item.id); }
          },
            el("span", null, useEnTitle ? item.en : item.zh),
            item.level === 2 && (isWholeDone || artCh[item.id]) && el("span", { className: "toc-done-dot" }, "✓")
          )
        ),
        curTier.QUIZ.length > 0 && el("a", {
          className: "toc-item", "data-toc-id": "quiz-sec", href: "#quiz-sec", style: { color: C.sub, marginTop: "4px" },
          onClick: (e) => { e.preventDefault(); jumpTo("quiz-sec"); }
        }, el("span", null, "🧠 读懂自测（" + curTier.QUIZ.length + "题）")),
        PHRASE_LIST.length > 0 && el("a", {
          className: "toc-item", "data-toc-id": "phrases-sec", href: "#phrases-sec", style: { color: C.sub },
          onClick: (e) => { e.preventDefault(); jumpTo("phrases-sec"); }
        }, el("span", null, "🔗 核心短语（" + PHRASE_LIST.length + "）")),
        el("a", {
          className: "toc-item", "data-toc-id": "vocab", href: "#vocab", style: { color: C.sub },
          onClick: (e) => { e.preventDefault(); jumpTo("vocab"); }
        }, el("span", null, "📖 核心词汇（" + curTier.usedWords.length + "）"))
      ].filter(Boolean);

      const quickChips = [
        curTier.QUIZ.length > 0 && el("a", {
          className: "toc-quick-chip", href: "#quiz-sec",
          style: { background: C.card, border: "1px solid " + C.line, color: C.text },
          onClick: (e) => { e.preventDefault(); jumpTo("quiz-sec"); }
        }, "自测(" + curTier.QUIZ.length + ")"),
        PHRASE_LIST.length > 0 && el("a", {
          className: "toc-quick-chip", href: "#phrases-sec",
          style: { background: C.card, border: "1px solid " + C.line, color: C.text },
          onClick: (e) => { e.preventDefault(); jumpTo("phrases-sec"); }
        }, "短语(" + PHRASE_LIST.length + ")"),
        el("a", {
          className: "toc-quick-chip", href: "#vocab",
          style: { background: C.card, border: "1px solid " + C.line, color: C.text },
          onClick: (e) => { e.preventDefault(); jumpTo("vocab"); }
        }, "词汇(" + curTier.usedWords.length + ")")
      ].filter(Boolean);

      const tocListNav = el("nav", { className: "toc-list", "aria-label": "章节目录" }, items);
      // 横屏侧边目录 / 抽屉目录触摸滚动期间锁定原生下拉刷新，避免误触刷新
      const lockSwipeForToc = () => {
        try {
          if (window.BilingoNative && typeof window.BilingoNative.setSwipeRefreshEnabled === "function") {
            window.BilingoNative.setSwipeRefreshEnabled(false);
          }
        } catch {}
      };
      tocListNav.addEventListener("touchstart", lockSwipeForToc, { passive: true });
      tocListNav.addEventListener("touchend", () => { syncNativeOverlayLock(); }, { passive: true });
      tocListNav.addEventListener("touchcancel", () => { syncNativeOverlayLock(); }, { passive: true });

      return [
        el("div", { className: "toc-header", style: { borderBottom: "1px solid " + C.line, color: C.text } },
          el("span", null, "章节目录（" + curTier.TOC.length + "）"),
          el("button", {
            type: "button", className: "btn",
            style: { padding: "2px 7px", fontSize: "12px", border: "1px solid " + C.btnBd, background: C.btnBg, color: C.muted },
            onClick: () => {
              if (isDrawer) { state.drawerOpen = false; updateDrawerVisuals(); }
              else { toggleToc(); }
            }
          }, isDrawer ? "✕" : "收起")
        ),
        quickChips.length > 0 && el("div", { className: "toc-quick-bar", style: { borderBottom: "1px solid " + C.line } }, ...quickChips),
        tocListNav,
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
      syncNativeOverlayLock();
    }

    // ---------- 120Hz 零回流滚动管道 + IntersectionObserver 章节/锚点追踪 ----------
    const scrollDirReporter = createScrollDirectionReporter();
    let rowObserver = null;
    let tailObserver = null;
    const visibleRowsMap = new Map();
    const visibleTailMap = new Map();
    let tocElsById = new Map();
    let lastActiveTocId = null;
    let lastTopFabHidden = null;
    let lastScrolledDown = null;
    let latestScrollPct = 0;
    let resumeDebounceTimer = 0;
    let lastSavedResumeRow = -1;
    let lastSavedResumePct = -1;

    function setActiveToc(nextId) {
      if (!nextId || nextId === lastActiveTocId) return;
      if (lastActiveTocId && tocElsById.has(lastActiveTocId)) {
        tocElsById.get(lastActiveTocId).forEach((elNode) => elNode.classList.remove("toc-active"));
      }
      lastActiveTocId = nextId;
      state.activeSec = nextId;
      if (tocElsById.has(nextId)) {
        tocElsById.get(nextId).forEach((elNode) => elNode.classList.add("toc-active"));
      }
    }

    function computeActiveSecFromMemory() {
      const vh = window.innerHeight || 800;
      const tailOrder = ["vocab", "phrases-sec", "quiz-sec"];
      for (const tid of tailOrder) {
        const info = visibleTailMap.get(tid);
        if (info && info.top <= Math.min(200, vh * 0.45)) return tid;
      }
      const tocList = curTier ? curTier.TOC : [];
      let current = "top-start";
      for (let i = 0; i < tocList.length; i++) {
        if (tocList[i].row <= anchorRowIdx) current = tocList[i].id;
        else break;
      }
      return current;
    }

    function setupScrollObservers() {
      if (rowObserver) { try { rowObserver.disconnect(); } catch {} rowObserver = null; }
      if (tailObserver) { try { tailObserver.disconnect(); } catch {} tailObserver = null; }
      visibleRowsMap.clear();
      visibleTailMap.clear();
      tocElsById = new Map();
      lastActiveTocId = null;
      lastTopFabHidden = null;
      lastScrolledDown = null;

      document.querySelectorAll("[data-toc-id]").forEach((a) => {
        const id = a.getAttribute("data-toc-id");
        if (!id) return;
        if (!tocElsById.has(id)) tocElsById.set(id, []);
        tocElsById.get(id).push(a);
      });

      if (typeof IntersectionObserver !== "undefined") {
        rowObserver = new IntersectionObserver((entries) => {
          const topOffset = getAnchorTopOffset();
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            const idx = Number(entry.target.getAttribute("data-row-idx"));
            if (Number.isNaN(idx)) continue;
            if (entry.isIntersecting) {
              const r = entry.boundingClientRect;
              visibleRowsMap.set(idx, { top: r.top, bottom: r.bottom, height: r.height });
            } else {
              visibleRowsMap.delete(idx);
            }
          }
          if (Date.now() < anchorLockUntil) return;
          if (visibleRowsMap.size > 0) {
            let bestIdx = -1;
            let bestTop = Infinity;
            let bestInfo = null;
            visibleRowsMap.forEach((info, idx) => {
              if (info.bottom > topOffset && info.top < bestTop) {
                bestTop = info.top;
                bestIdx = idx;
                bestInfo = info;
              }
            });
            if (bestIdx === -1) {
              visibleRowsMap.forEach((info, idx) => {
                if (idx < bestIdx || bestIdx === -1) {
                  bestIdx = idx;
                  bestInfo = info;
                }
              });
            }
            if (bestIdx >= 0 && bestInfo) {
              anchorRowIdx = bestIdx;
              anchorRowRatio = bestInfo.height > 1
                ? Math.max(0, Math.min(0.95, (topOffset - bestInfo.top) / bestInfo.height))
                : 0;
            }
          }
          setActiveToc(computeActiveSecFromMemory());
        }, { threshold: [0, 0.25, 0.5, 0.75, 1] });

        document.querySelectorAll(".row[data-row-idx]").forEach((r) => rowObserver.observe(r));

        tailObserver = new IntersectionObserver((entries) => {
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            const id = entry.target.id;
            if (entry.isIntersecting) {
              visibleTailMap.set(id, { top: entry.boundingClientRect.top });
            } else {
              visibleTailMap.delete(id);
            }
          }
          setActiveToc(computeActiveSecFromMemory());
        }, { threshold: [0, 0.1] });

        ["quiz-sec", "phrases-sec", "vocab"].forEach((id) => {
          const node = document.getElementById(id);
          if (node) tailObserver.observe(node);
        });
      }

      setActiveToc(computeActiveSecFromMemory());
    }

    function flushResumePosition() {
      clearTimeout(resumeDebounceTimer);
      resumeDebounceTimer = 0;
      const pctRounded = Math.round(latestScrollPct);
      if (pctRounded < 3) return;
      if (anchorRowIdx === lastSavedResumeRow && pctRounded === lastSavedResumePct) return;
      lastSavedResumeRow = anchorRowIdx;
      lastSavedResumePct = pctRounded;
      const rm = loadResumeMap();
      rm[curTier.progressKey] = { rowIdx: anchorRowIdx, pct: pctRounded, updatedAt: Date.now() };
      saveResumeMap(rm);
    }

    function scheduleResumeSave(pct) {
      latestScrollPct = pct;
      if (pct < 3) return;
      clearTimeout(resumeDebounceTimer);
      resumeDebounceTimer = setTimeout(() => {
        resumeDebounceTimer = 0;
        if (Date.now() >= anchorLockUntil) captureCurrentAnchorFromDom();
        flushResumePosition();
      }, 800);
    }

    function updateScrollSpyAndProgress() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      const bar = document.getElementById("progress-bar");
      if (bar) bar.style.transform = "scaleX(" + (pct / 100).toFixed(4) + ")";

      const hideTopFab = scrollTop < 320;
      if (hideTopFab !== lastTopFabHidden) {
        lastTopFabHidden = hideTopFab;
        const topFab = document.getElementById("fab-top");
        if (topFab) topFab.classList.toggle("hidden", hideTopFab);
      }
      const isScrolledDown = scrollTop >= 280;
      if (isScrolledDown !== lastScrolledDown) {
        lastScrolledDown = isScrolledDown;
        document.body.classList.toggle("scrolled-down", isScrolledDown);
      }

      scrollDirReporter.update(scrollTop);
      scheduleResumeSave(pct);

      if (scrollTop + window.innerHeight >= doc.scrollHeight - 40) {
        setActiveToc("vocab");
      } else if (scrollTop < 40 && Date.now() >= anchorLockUntil) {
        anchorRowIdx = 0;
        anchorRowRatio = 0;
        setActiveToc("top-start");
      }
    }

    let scrollRaf = 0;
    window.addEventListener("scroll", () => {
      if (nativeReader || ipadReader || state.view === "study") {
        clearTimeout(settledTimer);
        settledTimer = setTimeout(settleReadingRow, 160);
      }
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; updateScrollSpyAndProgress(); });
    }, { passive: true });

    window.addEventListener("keydown", (e) => {
      if (document.querySelector("dialog[open]")) return;
      if (e.isComposing || e.keyCode === 229) return;
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toUpperCase() : "";
      const inEditable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        !!(target && (target.isContentEditable || (target.closest && target.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']"))));

      if (e.key === "Escape") {
        if (profileModal.isOpen()) { profileModal.close(); return; }
        if (vocabModal.isOpen()) { vocabModal.close(); return; }
        if (state.pop) { closeWordSheet(false); return; }
        if (state.mobileSettingsOpen) {
          state.mobileSettingsOpen = false;
          const popEl = document.getElementById("mobile-settings-pop");
          if (popEl) popEl.style.display = "none";
          return;
        }
        if (state.drawerOpen) { state.drawerOpen = false; updateDrawerVisuals(); return; }
        if (inEditable && target && typeof target.blur === "function") target.blur();
        return;
      }
      if (inEditable) return;
      if (profileModal.isOpen() || vocabModal.isOpen()) return;
      if (e.code === "Space" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
        if (tag === "BUTTON" || tag === "A" || tag === "SUMMARY") return;
        e.preventDefault();
        window.__BILINGO_MEDIA_CMD("play_pause");
      } else if (e.key === "ArrowRight" && e.altKey) {
        e.preventDefault();
        window.__BILINGO_MEDIA_CMD("next");
      } else if (e.key === "ArrowLeft" && e.altKey) {
        e.preventDefault();
        window.__BILINGO_MEDIA_CMD("prev");
      }
    });

    function canUseDesktopTocSidebar() {
      if (ipadReader) return window.innerWidth >= ipadWideMin;
      return window.innerWidth >= 1280 && state.view !== "study";
    }

    function toggleToc() {
      if (canUseDesktopTocSidebar()) {
        captureCurrentAnchorFromDom();
        state.tocOpenDesktop = !state.tocOpenDesktop;
        persist();
        const sb = document.querySelector(".toc-sidebar");
        if (sb) {
          sb.classList.toggle("collapsed", !state.tocOpenDesktop);
          document.querySelectorAll("[data-toc-toggle-btn]").forEach((btn) => {
            btn.setAttribute("aria-expanded", String(state.tocOpenDesktop));
            btn.classList.toggle("is-active", state.tocOpenDesktop);
          });
          syncResponsiveStacking();
          requestAnimationFrame(() => restoreReadingAnchor());
        } else {
          renderPage();
        }
      } else {
        state.drawerOpen = !state.drawerOpen;
        updateDrawerVisuals();
      }
    }

    function cycleViewMobile() {
      const order = availableViews();
      changeView(order[(order.indexOf(state.view) + 1) % order.length]);
    }

    function renderCheckinBoxInto(host) {
      if (!host) return;
      host.innerHTML = "";
      const { C } = getTheme();
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const readMap = loadReadMap();
      const isFinished = !!readMap[curTier.progressKey];
      const enWordCount = curTier.enWordCount;
      const prof = getActiveProfile();
      const articleSec = (Number(loadTimeStats().byArticle[META.file]) || 0) + pendingSec;
      const tierNames = { lv1: "🌱 Lv.1 初一桥梁版", lv2: "🌿 Lv.2 初三进阶版", lv3: "🌳 Lv.3 原版深度长文" };
      const nextTierKey = state.tier === "lv1" ? "lv2" : state.tier === "lv2" ? "lv3" : null;

      host.appendChild(
        el("div", {
          className: "checkin-box",
          style: { background: isFinished ? "rgba(22,163,74,0.10)" : C.card, border: "1px solid " + (isFinished ? "#16a34a" : C.line) }
        },
          el("div", null,
            el("div", { style: { fontSize: "16px", fontWeight: "700", color: isFinished ? "#16a34a" : C.text } },
              isFinished
                ? "🎉 已通关【" + tierNames[state.tier] + "】（+" + enWordCount.toLocaleString() + " 英文词）！"
                : "读完【" + tierNames[state.tier] + "】了吗？打卡记录你的阶梯阅读量！"
            ),
            el("div", { style: { fontSize: "13.5px", color: C.sub, marginTop: "3px" } },
              isFinished && nextTierKey && HAS_GRADED
                ? "💡 趁热打铁：核心思想已经读懂啦，要不要点右边按钮往上跳一级挑战【" + tierNames[nextTierKey] + "】？"
                : "当前成员：" + prof.name + " · 本档共 " + enWordCount.toLocaleString() + " 词 · 累计精读 " + formatDuration(articleSec, true)
            )
          ),
          el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
            isFinished && nextTierKey && HAS_GRADED && el("button", {
              type: "button", className: "btn",
              style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "700", padding: "9px 16px" },
              onClick: () => switchTier(nextTierKey)
            }, "🚀 进阶挑战 " + (nextTierKey === "lv2" ? "Lv.2 初三版" : "Lv.3 原版") + " →"),
            el("button", {
              type: "button", className: "btn",
              style: isFinished ? { ...btnStyle, padding: "8px 16px" } : { background: "#16a34a", color: "#fff", border: "none", fontWeight: "700", padding: "9px 18px", fontSize: "14px" },
              onClick: () => {
                flushReadingTime();
                const rm = loadReadMap();
                if (rm[curTier.progressKey]) {
                  delete rm[curTier.progressKey];
                } else {
                  rm[curTier.progressKey] = { wordCount: enWordCount, finishedAt: Date.now() };
                  recordBatchEncounters(curTier.usedWords, META.num + "-" + state.tier);
                }
                saveReadMap(rm);
                updateChapterAndCheckinUI();
              }
            }, isFinished ? "取消本档已读" : "✅ 打卡通关本档位")
          )
        )
      );
    }

    function renderQuizSectionInto(secEl) {
      if (!secEl) return;
      const QUIZ_LIST = curTier.QUIZ;
      if (!QUIZ_LIST || !QUIZ_LIST.length) return;
      secEl.innerHTML = "";
      const { C } = getTheme();
      const btnStyle = { border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text };
      const savedQuiz = loadQuizMap()[curTier.progressKey];
      const answeredCount = Object.keys(state.quizAnswers).length;
      const correctCount = QUIZ_LIST.reduce((acc, q, idx) => acc + (state.quizAnswers[idx] === q.answer ? 1 : 0), 0);

      secEl.appendChild(
        el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
          el("div", null,
            el("h2", { style: { margin: "0", fontSize: "19px", color: C.text } }, "🧠 30 秒读懂自测（匹配当前 " + state.tier.toUpperCase() + " 难度阶梯）"),
            el("div", { style: { fontSize: "13px", color: C.muted, marginTop: "2px" } },
              savedQuiz ? "本档上次最佳成绩：" + savedQuiz.score + " / " + savedQuiz.total + " 题正确" : "检验是否真正靠英文读懂了文章逻辑"
            )
          ),
          el("button", {
            type: "button", className: "btn", style: btnStyle,
            onClick: () => { state.quizShowZh = !state.quizShowZh; renderQuizSectionInto(secEl); }
          }, state.quizShowZh ? "隐藏中文题干" : "显示中文题干")
        )
      );

      QUIZ_LIST.forEach((q, qIdx) => {
        const picked = state.quizAnswers[qIdx];
        const isAnswered = picked !== undefined;
        secEl.appendChild(
          el("div", { className: "quiz-card", style: { background: C.bg, border: "1px solid " + C.line } },
            el("div", { style: { fontWeight: "700", fontSize: "15.5px", color: C.text } }, (qIdx + 1) + ". " + q.qEn),
            (state.quizShowZh || isAnswered) && q.qZh && el("div", { style: { fontSize: "13.5px", color: C.sub, marginTop: "3px" } }, q.qZh),
            el("div", { style: { marginTop: "6px" } },
              q.options.map((opt, oIdx) => {
                let bg = C.btnBg, bd = C.btnBd, col = C.text;
                if (isAnswered) {
                  if (oIdx === q.answer) { bg = "rgba(22,163,74,0.14)"; bd = "#16a34a"; col = "#16a34a"; }
                  else if (oIdx === picked) { bg = "rgba(220,38,38,0.12)"; bd = "#dc2626"; col = "#dc2626"; }
                }
                return el("button", {
                  type: "button", className: "quiz-opt",
                  style: { background: bg, border: "1px solid " + bd, color: col, fontWeight: isAnswered && oIdx === q.answer ? "700" : "400" },
                  onClick: () => {
                    state.quizAnswers[qIdx] = oIdx;
                    if (Object.keys(state.quizAnswers).length === QUIZ_LIST.length) {
                      const sc = QUIZ_LIST.reduce((s, item, k) => s + (state.quizAnswers[k] === item.answer ? 1 : 0), 0);
                      const qm = loadQuizMap();
                      qm[curTier.progressKey] = { score: sc, total: QUIZ_LIST.length, completedAt: Date.now() };
                      saveQuizMap(qm);
                    }
                    renderQuizSectionInto(secEl);
                  }
                }, String.fromCharCode(65 + oIdx) + ". " + opt + (isAnswered && oIdx === q.answer ? "  ✓" : ""));
              })
            ),
            isAnswered && q.explainZh && el("div", {
              style: { marginTop: "8px", fontSize: "13px", color: picked === q.answer ? "#16a34a" : C.sub, padding: "6px 10px", borderRadius: "8px", background: C.card }
            }, (picked === q.answer ? "🎉 答对啦！" : "💡 解析：") + q.explainZh)
          )
        );
      });

      if (answeredCount === QUIZ_LIST.length) {
        secEl.appendChild(
          el("div", { style: { marginTop: "12px", textAlign: "center", fontWeight: "700", color: correctCount === QUIZ_LIST.length ? "#16a34a" : C.accent } },
            "本轮自测得分：" + correctCount + " / " + QUIZ_LIST.length + (correctCount === QUIZ_LIST.length ? " 🌟 满分通关！" : "")
          )
        );
      }
    }

    let studyRow = 0;
    let studyTab = "译文";
    let selectedNode = null;
    function selectStudy(idx) {
      if (state.isRecording && state.recRow !== idx) return;
      if (state.view !== "study" || !curTier.P[idx] || curTier.P[idx][0] === "img") return;
      const row = document.getElementById("row-wrap-" + idx);
      if (!row) return;
      if (selectedNode !== row) {
        selectedNode?.classList.remove("study-selected");
        selectedNode = row;
        row.classList.add("study-selected");
        studyRow = idx;
      }
      paintStudy();
    }

    function studyButton(label, fn, active = false) {
      return el("button", { type: "button", className: "study-button" + (active ? " chosen" : ""), onClick: fn }, label);
    }

    function paintStudy() {
      const pane = document.getElementById("study-panel");
      if (!pane) return;
      const isSplitDrawer = ipadReader && kind === "ipad-split";
      pane.classList.toggle("study-drawer-sheet", isSplitDrawer);
      pane.classList.toggle("study-drawer-collapsed", isSplitDrawer && !!state.studyDrawerCollapsed);
      const row = curTier.P[studyRow];
      if (!row || row[0] === "img") return;
      const [, en, zh] = row;
      const { C } = getTheme();
      const speaking = state.speakRow === studyRow;
      const recording = state.isRecording && state.recRow === studyRow;
      const play = (mode) => {
        if (state.isRecording) return;
        if (speaking && state.speakMode === mode) stopReading(true);
        else readParagraph(studyRow, mode);
      };
      const drawerBar = isSplitDrawer && el("div", { className: "study-drawer-head", style: { borderBottom: state.studyDrawerCollapsed ? "none" : "1px solid " + C.line } },
        el("span", { className: "study-drawer-title", style: { color: C.sub } }, "精读面板 · 第 " + (studyRow + 1) + " 段"),
        el("div", { style: { display: "flex", gap: "6px" } },
          el("button", {
            type: "button", className: "btn",
            style: { padding: "3px 9px", fontSize: "12px", border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text },
            onClick: () => changeView("both")
          }, "单栏对照"),
          el("button", {
            type: "button", className: "btn",
            style: { padding: "3px 9px", fontSize: "12px", border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text },
            onClick: () => { state.studyDrawerCollapsed = !state.studyDrawerCollapsed; paintStudy(); }
          }, state.studyDrawerCollapsed ? "展开 ▲" : "收起 ▼")
        )
      );
      if (isSplitDrawer && state.studyDrawerCollapsed) {
        pane.replaceChildren(drawerBar);
        return;
      }
      const tabs = el("div", { className: "study-tabs" }, ["译文", "词句", "听练"].map(name =>
        studyButton(name, () => {
          if (state.isRecording) return;
          if (state.pop) closeWordSheet(false);
          studyTab = name;
          paintStudy();
        }, name === studyTab)));
      const body = el("div", { id: "study-content" });
      const isContThis = speaking && state.speakMode === "continuous";
      const isSingleThis = speaking && state.speakMode === "single";
      const footer = el("div", { className: "study-actions" },
        recording
          ? studyButton("⏹ 停止录音", () => toggleParagraphRecord(studyRow), true)
          : [
              studyButton(isSingleThis ? "⏹ 停止" : "🔊 听本段", () => isSingleThis ? stopReading(true) : play("single"), isSingleThis || !speaking),
              ipadReader && studyButton(isContThis ? "⏹ 停止连播" : "▶ 连播", () => isContThis ? stopReading(true) : play("continuous"), isContThis),
              studyButton(state.rate + "×", () => {
                window.__BILINGO_ACTION("cycle_rate");
              })
            ].filter(Boolean)
      );
      if (recording) {
        for (const btn of tabs.children) btn.disabled = true;
      }
      pane.replaceChildren(...[drawerBar, tabs, body, footer].filter(Boolean));
      if (studyTab === "译文") {
        body.append(el("div", { className: "study-label" }, "当前段落（#" + (studyRow + 1) + "）"),
          el("div", { className: "study-translation" }, zh || en),
          el("p", { className: "study-note" }, "点正文段落切换译文，点英文单词查看词典与搭配。"));
      } else if (studyTab === "词句") {
        if (state.pop) { renderWordSheet(); return; }
        const note = curTier.GRAMMAR[String(studyRow)];
        const phrases = findPhrasesInText(en);
        body.append(el("div", { className: "study-label" }, "点正文单词查看释义与搭配"));
        for (const phrase of phrases) {
          body.append(el("p", {}, el("strong", {style:{color:C.accent}}, phrase.phrase), "　", phrase.zh));
        }
        if (note) {
          body.append(el("strong", {}, "句子主干"), el("p", {}, note.trunk));
          for (const part of note.parts || []) body.append(el("p", {}, part));
        } else {
          const words = new Set();
          for (const word of (selectedNode ? selectedNode.querySelectorAll(".w-hl") : [])) {
            const hit = lookupAnyLocal(word.textContent);
            if (!hit || words.has(hit.key)) continue;
            words.add(hit.key);
            body.append(studyButton(hit.key + "　" + hit.zh, () => word.click()));
            if (words.size >= 6) break;
          }
          if (!words.size && !phrases.length) body.append(el("p", {}, en));
        }
      } else {
        body.append(el("div", { className: "study-label" }, "先听原声，再跟读复述对比"),
          el("p", {lang:"en"}, en),
          recording ? el("p", {role:"status"}, "正在录音，最长 45 秒。") :
          el("div", { className: "study-actions" },
            studyButton(speaking && state.speakMode === "loop" ? "⏹ 停止循环" : "🔁 循环本段", () => play("loop")),
            studyButton("🎙️ 录音跟读", () => toggleParagraphRecord(studyRow))));
        if (state.recRowSaved === studyRow && state.recBlobUrl && !state.isRecording) body.append(buildShadowRecBar(studyRow));
        body.append(el("details", {}, el("summary", {}, "核对译文"), el("p", {}, zh || en)));
        if (curTier.QUIZ.length) body.append(studyButton("全文理解自测 →", () => jumpTo("quiz-sec")));
      }
    }

    function changeView(next) {
      if (!availableViews().includes(next) || state.isRecording) return;
      if (state.pop) closeWordSheet(false);
      preserveReadingAnchor(() => {
        state.view = next;
        state.revealedRows.clear();
        state.openWiseRows.clear();
        studyRow = anchorRowIdx;
        studyTab = "译文";
        persist();
        renderPage();
      });
    }

    // Only follow the viewport once a scroll settles. Explicit selections stay until scrolled away.
    let settledTimer = 0;
    function settleReadingRow() {
      if (Date.now() < anchorLockUntil) {
        settledTimer = setTimeout(settleReadingRow, 160);
        return;
      }
      captureCurrentAnchorFromDom();
      if (state.view !== "study" || state.pop || state.isRecording || state.speakRow !== null) return;
      const box = selectedNode?.getBoundingClientRect();
      if (!box || box.bottom < 40 || box.top > innerHeight - 90) selectStudy(anchorRowIdx);
    }

    function renderPage() {
      const study = state.view === "study";
      const focus = state.view === "focus";
      document.documentElement.classList.toggle("pad-study", study);
      document.documentElement.classList.toggle("pad-focus", focus);
      selectedNode = null;
      const { dark, C } = getTheme();
      const rootEl = document.documentElement;
      rootEl.style.colorScheme = dark ? "dark" : "light";
      rootEl.style.setProperty("--page-paper", C.bg);
      rootEl.style.setProperty("--accent", C.accent);
      rootEl.style.setProperty("--accent-text", C.accentText);
      rootEl.style.setProperty("--hover-bg", C.hoverBg);
      rootEl.style.setProperty("--speak-bg", C.speakBg);
      rootEl.style.setProperty("--toc-active-bg", C.tocActiveBg);
      rootEl.style.setProperty("--hl-text", C.hlText);
      rootEl.style.setProperty("--hl-bg", C.hlBg);
      rootEl.style.setProperty("--hl-line", C.hlLine);
      rootEl.style.setProperty("--hl-weight", dark ? "500" : "400");
      rootEl.style.setProperty("--wise-text", dark ? C.hlText : C.text);
      rootEl.style.setProperty("--zh-blur-color", dark ? "rgba(159, 155, 145, 0.58)" : "rgba(90, 84, 74, 0.55)");
      rootEl.style.setProperty("--fs", state.fs + "px");
      rootEl.classList.toggle("hl-off", !state.hl);
      document.body.style.background = C.bg;
      document.body.style.color = C.text;
      document.body.style.fontSize = state.fs + "px";
      notifyNativeTheme(dark, C.bg);

      const bar = document.getElementById("progress-bar");
      if (bar) bar.style.background = C.accent;

      const app = document.getElementById("app");
      app.innerHTML = "";
      activeLookupEl = null;

      const P = curTier.P;
      const GRAMMAR_MAP = curTier.GRAMMAR;
      const QUIZ_LIST = curTier.QUIZ;
      const enWordCount = curTier.enWordCount;
      const activeChapters = curTier.activeChapters;
      const chapterByStartRow = curTier.chapterByStartRow;

      const showEn = state.view !== "zh";
      const showZh = state.view === "both" || state.view === "blind" || state.view === "zh";
      const isWise = state.view === "wise";
      const isBlind = state.view === "blind";
      const prof = getActiveProfile();
      const vocabCount = loadVocabBook().length;
      const dueCount = getDueVocab().length;
      const readMap = loadReadMap();
      const isFinished = !!readMap[curTier.progressKey];
      const artCh = loadChapterMap()[curTier.progressKey] || {};
      const doneChapCount = isFinished ? activeChapters.length : activeChapters.filter((s) => !!artCh[s.secId]).length;
      const grammarCount = Object.keys(GRAMMAR_MAP).length;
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
      // 全文章仅 1 个事件委托 click 监听器（取代 7,000+ 单词独立闭包，同时完整兼容微注 <ruby>/<rt>）
      main.addEventListener("click", (e) => {
        const wordNode = e.target && e.target.closest ? e.target.closest("[data-w]") : null;
        if (study && state.isRecording) return;
        if (study && !wordNode) {
          const target = e.target.closest(".row");
          if (target && !e.target.closest("a,button")) {
            if (state.pop) closeWordSheet(false);
            state.studyDrawerCollapsed = false;
            studyTab = "译文";
            selectStudy(Number(target.dataset.rowIdx));
          }
        }
        if (focus && !wordNode && !e.target.closest("button,a")) {
          scrollDirReporter.resetUp();
          const target = e.target.closest(".row");
          if (target && !state.pop) target.querySelector(".focus-translate")?.click();
        }
        if (!wordNode || !main.contains(wordNode)) return;
        const rowEl = wordNode.closest(".row[data-row-idx]");
        if (!rowEl) return;
        const rowIdx = Number(rowEl.getAttribute("data-row-idx"));
        const rowData = curTier && curTier.P ? curTier.P[rowIdx] : null;
        if (!rowData) return;
        if (study) {
          state.studyDrawerCollapsed = false;
          studyTab = "词句";
          selectStudy(rowIdx);
        }
        handleWordClick(wordNode.getAttribute("data-w") || "", rowIdx, rowData[1], rowData[2], wordNode);
      });

      const startContinuousFromCurrent = () => {
        if (state.speakMode) {
          pausedForLookup = null;
          stopReading(true);
          return;
        }
        let startIdx = 0;
        if (state.view === "study" && studyRow >= 0) {
          const node = document.getElementById("row-wrap-" + studyRow);
          const box = node && node.getBoundingClientRect();
          if (box && box.bottom > 0 && box.top < window.innerHeight) startIdx = studyRow;
          else startIdx = findFirstVisibleRow();
        } else {
          startIdx = findFirstVisibleRow();
        }
        readParagraph(startIdx, "continuous");
      };

      const tierMiniLabels = { lv1: "🌱 初一", lv2: "🌿 初三", lv3: "🌳 原版" };
      main.appendChild(
        el("div", { className: "top-crumb" },
          el("a", { className: "top-crumb-home", href: "index.html", style: { color: C.link, textDecoration: "none", fontWeight: "600" } }, ipadReader ? "← 书架" : "← 返回总目录"),
          el("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" } },
            HAS_GRADED && el("button", {
              type: "button", className: "btn app-tier-pill",
              style: { background: C.badgeBg, color: C.accent, border: "1px solid " + C.accent, padding: "2px 9px", fontSize: "12px", fontWeight: "700", borderRadius: "999px", minHeight: "26px" },
              onClick: () => {
                const ord = ["lv1", "lv2", "lv3"];
                switchTier(ord[(ord.indexOf(state.tier) + 1) % ord.length]);
              }
            }, tierMiniLabels[state.tier] + " ▾"),
            el("span", { className: "crumb-badge", style: { background: C.card, color: C.sub, border: "1px solid " + C.line } },
              (ipadReader ? (META.num + "/" + META.totalCount) : ("第 " + META.num + "/" + META.totalCount + " 篇")) + " · " + enWordCount.toLocaleString() + " 词"
            ),
            activeChapters.length > 1 && el("span", { id: "chap-progress-badge", className: "crumb-badge", style: { background: C.card, color: doneChapCount > 0 ? "#16a34a" : C.sub, border: "1px solid " + C.line } },
              "📑 " + doneChapCount + "/" + activeChapters.length
            ),
            el("span", { id: "article-time-badge", className: "crumb-badge", style: { background: C.card, color: C.sub, border: "1px solid " + C.line } },
              "⏱️ " + formatDuration(articleSec, true)
            ),
            el("span", { id: "finished-crumb-badge", className: "crumb-badge", style: { background: "rgba(22,163,74,0.14)", color: "#16a34a", display: isFinished ? "" : "none" } }, ipadReader ? "✓ 已读" : "✓ 已通关"),
            el("button", {
              type: "button", className: "btn top-crumb-profile",
              style: { ...btnStyle, padding: "2px 9px", fontSize: "12px", borderRadius: "999px" },
              onClick: () => profileModal.open()
            }, "👤 " + prof.name)
          )
        )
      );

      main.appendChild(el("h1", { style: { fontSize: "28px", lineHeight: "1.35", margin: "6px 0 4px", color: C.text } }, META.titleZh));
      if (showEn) {
        main.appendChild(el("div", {
          style: { fontSize: "17.5px", margin: "0 0 2px", color: C.sub, lineHeight: "1.4" }
        }, META.titleEn));
      }
      main.appendChild(
        el("div", { style: { fontSize: "13.5px", color: C.muted, margin: "6px 0 8px" } },
          META.metaAuthor,
          META.origUrl && el("a", { style: { color: C.link }, href: META.origUrl, target: "_blank", rel: "noreferrer" }, META.linkText)
        )
      );

      // ---------- 螺旋成长三阶切换器 ----------
      if (HAS_GRADED) {
        if (ipadReader) {
          const makeIpadTierBtn = (tKey, label) => {
            const active = state.tier === tKey;
            const pKey = tKey === "lv3" ? META.file : META.file + "#" + tKey;
            const tierDone = !!readMap[pKey];
            return el("button", {
              type: "button",
              className: "tier-btn ipad-tier-pill",
              style: active
                ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent }
                : { background: C.btnBg, color: C.text, border: "1px solid " + C.btnBd },
              onClick: () => switchTier(tKey)
            },
              el("span", { className: "ipad-tier-label" }, label + " · " + tierWordCounts[tKey].toLocaleString() + "词"),
              el("span", {
                "data-tier-done-pill": tKey,
                style: {
                  display: tierDone ? "" : "none",
                  fontSize: "11px",
                  padding: "1px 6px",
                  borderRadius: "999px",
                  background: active ? "rgba(255,255,255,0.24)" : "rgba(22,163,74,0.15)",
                  color: active ? C.accentText : "#16a34a",
                  fontWeight: "700"
                }
              }, "✓")
            );
          };
          main.appendChild(
            el("div", { className: "tier-bar ipad-tier-bar", style: { background: C.card, border: "1px solid " + C.line } },
              makeIpadTierBtn("lv1", "🌱 Lv.1 基础"),
              makeIpadTierBtn("lv2", "🌿 Lv.2 进阶"),
              makeIpadTierBtn("lv3", "🌳 Lv.3 原版")
            )
          );
        } else {
          const makeTierBtn = (tKey, iconLabel, subDesc) => {
            const active = state.tier === tKey;
            const pKey = tKey === "lv3" ? META.file : META.file + "#" + tKey;
            const tierDone = !!readMap[pKey];
            return el("button", {
              type: "button",
              className: "tier-btn",
              style: active
                ? { background: C.accent, color: C.accentText, border: "1.5px solid " + C.accent }
                : { background: C.btnBg, color: C.text, border: "1px solid " + C.btnBd },
              onClick: () => switchTier(tKey)
            },
              el("div", { className: "tier-btn-title" },
                el("span", null, iconLabel + "（" + tierWordCounts[tKey].toLocaleString() + "词）"),
                el("span", { "data-tier-done-pill": tKey, style: { display: tierDone ? "" : "none", fontSize: "11.5px", padding: "1px 6px", borderRadius: "999px", background: active ? "rgba(255,255,255,0.25)" : "rgba(22,163,74,0.15)", color: active ? C.accentText : "#16a34a" } }, "✓ 已读")
              ),
              el("div", { className: "tier-btn-sub" }, subDesc)
            );
          };

          main.appendChild(
            el("div", { className: "tier-bar", style: { background: C.card, border: "1px solid " + C.line } },
              makeTierBtn("lv1", "🌱 Lv.1 初一桥梁版", "初中核心词 · 短句易懂 · 先抓核心思想"),
              makeTierBtn("lv2", "🌿 Lv.2 初三/高中进阶", "复合从句过渡 · 衔接中考与高考阅读"),
              makeTierBtn("lv3", "🌳 Lv.3 原版深度长文", "母语未删减原文 · 挑战地道深度表达")
            )
          );
        }
      }

      const viewNames = ipadReader
        ? { study: "精读", focus: "沉浸", both: kind === "ipad-split" ? "单栏" : "双栏", wise: "微注", blind: "盲读", en: "纯英", zh: "纯中" }
        : { study: "横屏精读", focus: "沉浸阅读", both: "中英对照", wise: "💡微注(防偷看)", blind: "盲读(点看)", en: "纯英文", zh: "纯中文" };
      const isPlayingAny = state.speakRow !== null;

      const toolbar = ipadReader
        ? el(
            "div",
            { className: "toolbar ipad-toolbar", style: { background: C.bar, borderBottom: "1px solid " + C.line } },
            el("div", { className: "ipad-tb-left" },
              el("button", {
                type: "button",
                className: "btn" + (canUseDesktopTocSidebar() && state.tocOpenDesktop ? " is-active" : ""),
                "data-toc-toggle-btn": "1",
                "aria-expanded": String(canUseDesktopTocSidebar() ? state.tocOpenDesktop : state.drawerOpen),
                style: { ...btnStyle, fontWeight: "600" },
                onClick: toggleToc
              }, "☰ 目录"),
              el("span", { className: "seg-group ipad-view-seg-wide", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.view === "study", "精读", () => changeView("study")),
                makeSeg(state.view === "both", kind === "ipad-split" ? "单栏" : "双栏", () => changeView("both")),
                makeSeg(state.view === "focus", "沉浸", () => changeView("focus")),
                makeSeg(state.view === "wise", "微注", () => changeView("wise")),
                makeSeg(state.view === "blind", "盲读", () => changeView("blind")),
                makeSeg(state.view === "en", "纯英", () => changeView("en")),
                makeSeg(state.view === "zh", "纯中", () => changeView("zh"))
              ),
              el("button", {
                type: "button",
                className: "btn ipad-view-cycle-narrow",
                style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" },
                onClick: cycleViewMobile
              }, (viewNames[state.view] || "模式") + " ▾")
            ),
            el("div", { className: "ipad-tb-right" },
        el("button", { type:"button", className:"btn", id:"br-open-notes", style:btnStyle, onClick:() => window.openBilingoNotes() }, "笔记"),
        el("button", { type:"button", className:"btn", id:"br-open-audio", style:btnStyle, onClick:() => window.openBilingoDownloads() }, "离线"),
              isBlind && el("button", {
                type: "button", className: "btn", style: btnStyle,
                onClick: function () {
                  const revealAll = state.revealedRows.size === 0;
                  state.revealedRows.clear();
                  document.querySelectorAll(".zh-mask-wrap").forEach((wrap) => {
                    const ridx = Number(wrap.getAttribute("data-row-idx"));
                    if (revealAll) state.revealedRows.add(ridx);
                    wrap.classList.toggle("revealed", revealAll);
                    wrap.classList.toggle("masked", !revealAll);
                  });
                  this.textContent = revealAll ? "遮住译文" : "揭晓译文";
                }
              }, state.revealedRows.size > 0 ? "遮住译文" : "揭晓译文"),
              showEn && el("button", {
                type: "button", className: "btn", "data-global-play-btn": "1", "data-play-label": "▶ 连播",
                style: isPlayingAny ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" } : btnStyle,
                onClick: startContinuousFromCurrent
              }, isPlayingAny ? "⏹ 停止" : "▶ 连播"),
              showEn && el("button", {
                type: "button", className: "btn", "data-rate-btn": "1", "data-rate-prefix": "", style: btnStyle,
                onClick: () => window.__BILINGO_ACTION("cycle_rate")
              }, state.rate + "x"),
              showEn && !study && grammarCount > 0 && el("button", {
                type: "button", className: "btn ipad-grammar-btn", "data-grammar-all-btn": "ipad",
                style: state.expandAllGrammar ? { background: C.grammarBg, color: C.grammarAccent, border: "1px solid " + C.grammarBd, fontWeight: "700" } : btnStyle,
                onClick: toggleAllGrammarLocal
              }, state.expandAllGrammar ? "收起拆句" : "拆句 (" + grammarCount + ")"),
              el("button", {
                type: "button", className: "btn", "data-vocab-count-btn": "1",
                style: dueCount ? { background: "rgba(234,88,12,0.14)", color: "#ea580c", border: "1px solid rgba(234,88,12,0.38)", fontWeight: "700" } : btnStyle,
                onClick: () => vocabModal.open(dueCount ? "quiz" : "list")
              }, dueCount ? "🔔 生词 (" + dueCount + ")" : ("⭐ 生词" + (vocabCount ? " (" + vocabCount + ")" : ""))),
              el("button", {
                type: "button", id: "mobile-settings-btn", className: "btn",
                title: "字体、主题与排版设置",
                style: state.mobileSettingsOpen ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "700" } : { ...btnStyle, fontWeight: "700" },
                onClick: function () {
                  state.mobileSettingsOpen = !state.mobileSettingsOpen;
                  const popEl = document.getElementById("mobile-settings-pop");
                  if (popEl) popEl.style.top = "calc(var(--safe-top, 0px) + " + toolbar.offsetHeight + "px)";
                  if (popEl) popEl.style.display = state.mobileSettingsOpen ? "flex" : "none";
                  if (state.mobileSettingsOpen) {
                    Object.assign(this.style, { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "700" });
                  } else {
                    Object.assign(this.style, { ...btnStyle, fontWeight: "700" });
                  }
                }
              }, "Aa")
            )
          )
        : el(
            "div",
            { className: "toolbar", style: { background: C.bar, borderBottom: "1px solid " + C.line } },
            el("button", { type: "button", className: "btn", style: { ...btnStyle, fontWeight: "600" }, onClick: toggleToc }, "☰ 目录"),

            el("span", { className: "toolbar-mobile-only" },
              el("button", { type: "button", className: "btn", style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600" }, onClick: cycleViewMobile }, viewNames[state.view] + " ▾"),
              showEn && el("button", {
                type: "button", className: "btn", "data-global-play-btn": "1",
                style: isPlayingAny ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" } : btnStyle,
                onClick: startContinuousFromCurrent
              }, isPlayingAny ? "⏹ 停止" : "▶ 听读"),
              el("span", { className: "toolbar-tablet-extra" },
                showEn && el("button", {
                  type: "button", className: "btn", "data-rate-btn": "1", "data-rate-prefix": "", style: btnStyle,
                  onClick: () => {
                    state.rate = SPEEDS[(SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length];
                    persist();
                    if (state.speakRow !== null) readParagraph(state.speakRow, state.speakMode);
                    updateRateUI();
                  }
                }, state.rate + "x"),
                el("button", {
                  type: "button", className: "btn", "data-vocab-count-btn": "1", style: btnStyle,
                  onClick: () => vocabModal.open(dueCount ? "quiz" : "list")
                }, "⭐ 生词" + (vocabCount ? "(" + vocabCount + ")" : "")),
                (typeof window !== "undefined" && window.BilingoNative && typeof window.BilingoNative.cacheArticleAudio === "function") && el("button", {
                  type: "button", className: "btn", "data-native-cache-btn": "1", style: btnStyle,
                  onClick: triggerNativeAudioCache
                }, "📥 离线本档")
              ),
              el("button", {
                type: "button", id: "mobile-settings-btn", className: "btn",
                style: state.mobileSettingsOpen ? { background: C.accent, color: C.accentText, border: "none" } : btnStyle,
                onClick: function () {
                  state.mobileSettingsOpen = !state.mobileSettingsOpen;
                  const popEl = document.getElementById("mobile-settings-pop");
                  if (popEl) popEl.style.display = state.mobileSettingsOpen ? "flex" : "none";
                  if (state.mobileSettingsOpen) {
                    Object.assign(this.style, { background: C.accent, color: C.accentText, border: "none" });
                  } else {
                    Object.assign(this.style, btnStyle);
                  }
                }
              }, "⚙ 设置")
            ),

            el("span", { className: "toolbar-desktop-only" },
              el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.view === "both", "中英对照", () => changeView("both")),
                makeSeg(state.view === "wise", "💡微注(防偷看)", () => changeView("wise")),
                makeSeg(state.view === "blind", "盲读(点看)", () => changeView("blind")),
                makeSeg(state.view === "en", "纯英文", () => changeView("en")),
                makeSeg(state.view === "zh", "纯中文", () => changeView("zh"))
              ),
              isBlind && el("button", {
                type: "button", className: "btn", style: btnStyle,
                onClick: function () {
                  const revealAll = state.revealedRows.size === 0;
                  state.revealedRows.clear();
                  document.querySelectorAll(".zh-mask-wrap").forEach((wrap) => {
                    const ridx = Number(wrap.getAttribute("data-row-idx"));
                    if (revealAll) state.revealedRows.add(ridx);
                    wrap.classList.toggle("revealed", revealAll);
                    wrap.classList.toggle("masked", !revealAll);
                  });
                  this.textContent = revealAll ? "全部遮住" : "全部揭晓";
                }
              }, state.revealedRows.size > 0 ? "全部遮住" : "全部揭晓"),
              showEn && el("button", {
                type: "button", className: "btn", "data-global-play-btn": "1",
                style: isPlayingAny ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" } : btnStyle,
                onClick: startContinuousFromCurrent
              }, isPlayingAny ? "⏹ 停止" : "▶ 听读"),
              showEn && el("button", {
                type: "button", className: "btn", "data-rate-btn": "1", "data-rate-prefix": "", style: btnStyle,
                onClick: () => {
                  state.rate = SPEEDS[(SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length];
                  persist();
                  if (state.speakRow !== null) readParagraph(state.speakRow, state.speakMode);
                  updateRateUI();
                }
              }, state.rate + "x"),
              showEn && grammarCount > 0 && el("button", {
                type: "button", className: "btn", "data-grammar-all-btn": "desktop",
                style: state.expandAllGrammar ? { background: C.grammarBg, color: C.grammarAccent, border: "1px solid " + C.grammarBd, fontWeight: "700" } : btnStyle,
                onClick: toggleAllGrammarLocal
              }, state.expandAllGrammar ? "🔍 收起拆句" : "🔍 难句拆解(" + grammarCount + ")"),
              el("button", {
                type: "button", className: "btn", "data-vocab-count-btn": "1", style: btnStyle,
                onClick: () => vocabModal.open(dueCount ? "quiz" : "list")
              }, "⭐ 生词本" + (vocabCount ? "(" + vocabCount + (dueCount ? "·🔔" + dueCount : "") + ")" : "")),
              el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.mode === "light", "浅", () => preserveReadingAnchor(() => { state.mode = "light"; persist(); renderPage(); renderWordSheet(); })),
                makeSeg(state.mode === "dark", "深", () => preserveReadingAnchor(() => { state.mode = "dark"; persist(); renderPage(); renderWordSheet(); })),
                makeSeg(state.mode === "auto", "自", () => preserveReadingAnchor(() => { state.mode = "auto"; persist(); renderPage(); renderWordSheet(); }))
              ),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => applyFontSizeLocal(state.fs - 1) }, "A−"),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => applyFontSizeLocal(state.fs + 1) }, "A+"),
              (typeof window !== "undefined" && window.BilingoNative && typeof window.BilingoNative.cacheArticleAudio === "function") && el("button", {
                type: "button", className: "btn", "data-native-cache-btn": "1", style: btnStyle,
                onClick: triggerNativeAudioCache
              }, "📥 离线本档音频")
            )
          );
      main.appendChild(toolbar);

      main.appendChild(
        ipadReader
          ? el("div", {
              id: "mobile-settings-pop",
              className: "mobile-settings-pop ipad-aa-popover",
              style: { background: C.card, border: "1px solid " + C.line, display: state.mobileSettingsOpen ? "flex" : "none" }
            },
              el("span", { className: "seg-group ipad-view-seg-narrow", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.view === "both", kind === "ipad-split" ? "单栏" : "双栏", () => changeView("both")),
                makeSeg(state.view === "focus", "沉浸", () => changeView("focus")),
                makeSeg(state.view === "study", "精读", () => changeView("study")),
                makeSeg(state.view === "wise", "微注", () => changeView("wise")),
                makeSeg(state.view === "blind", "盲读", () => changeView("blind")),
                makeSeg(state.view === "en", "纯英", () => changeView("en")),
                makeSeg(state.view === "zh", "纯中", () => changeView("zh"))
              ),
              el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.mode === "light", "浅色", () => preserveReadingAnchor(() => { state.mode = "light"; persist(); renderPage(); renderWordSheet(); })),
                makeSeg(state.mode === "dark", "深色", () => preserveReadingAnchor(() => { state.mode = "dark"; persist(); renderPage(); renderWordSheet(); })),
                makeSeg(state.mode === "auto", "自动", () => preserveReadingAnchor(() => { state.mode = "auto"; persist(); renderPage(); renderWordSheet(); }))
              ),
              el("div", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
                el("button", { type: "button", className: "btn", style: { background: C.btnBg, color: C.text }, onClick: () => applyFontSizeLocal(state.fs - 1) }, "A−"),
                el("span", { "data-fs-value": "1", style: { padding: "6px 10px", fontSize: "12.5px", fontWeight: "700", color: C.sub, display: "inline-flex", alignItems: "center", background: C.bg } }, state.fs + "px"),
                el("button", { type: "button", className: "btn", style: { background: C.btnBg, color: C.text }, onClick: () => applyFontSizeLocal(state.fs + 1) }, "A+")
              ),
              showEn && el("button", {
                type: "button", className: "btn", style: btnStyle,
                onClick: function () {
                  state.hl = !state.hl;
                  persist();
                  document.documentElement.classList.toggle("hl-off", !state.hl);
                  this.textContent = state.hl ? "重点词高亮：开" : "重点词高亮：关";
                }
              }, state.hl ? "重点词高亮：开" : "重点词高亮：关"),
              state.view === "both" && kind !== "ipad-split" && el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.columnLayout === "auto" || state.columnLayout === "split", "双栏排版", () => window.__BILINGO_ACTION("set_columns", "split")),
                makeSeg(state.columnLayout === "stack", "上下单栏", () => window.__BILINGO_ACTION("set_columns", "stack"))
              ),
              state.view === "focus" && el("button", {
                type: "button", className: "btn",
                style: state.tapPages ? { background: C.accent, color: C.accentText, border: "1px solid " + C.accent, fontWeight: "600" } : btnStyle,
                onClick: () => window.__BILINGO_ACTION("tap_pages", state.tapPages ? "off" : "on")
              }, state.tapPages ? "翻屏键：开" : "翻屏键：关")
            )
          : el("div", {
              id: "mobile-settings-pop",
              className: "mobile-settings-pop",
              style: { background: C.card, border: "1px solid " + C.line, display: state.mobileSettingsOpen ? "flex" : "none" }
            },
              el("span", { className: "seg-group", style: { border: "1px solid " + C.btnBd } },
                makeSeg(state.mode === "light", "浅色", () => preserveReadingAnchor(() => { state.mode = "light"; persist(); renderPage(); renderWordSheet(); })),
                makeSeg(state.mode === "dark", "深色", () => preserveReadingAnchor(() => { state.mode = "dark"; persist(); renderPage(); renderWordSheet(); })),
                makeSeg(state.mode === "auto", "自动", () => preserveReadingAnchor(() => { state.mode = "auto"; persist(); renderPage(); renderWordSheet(); }))
              ),
              el("button", { type: "button", className: "btn", "data-fs-label": "1", style: btnStyle, onClick: () => applyFontSizeLocal(state.fs - 1) }, "字号− (" + state.fs + ")"),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => applyFontSizeLocal(state.fs + 1) }, "字号+"),
              showEn && el("button", {
                type: "button", className: "btn", "data-rate-btn": "1", "data-rate-prefix": "语速 ", style: btnStyle,
                onClick: () => {
                  state.rate = SPEEDS[(SPEEDS.indexOf(state.rate) + 1) % SPEEDS.length];
                  persist();
                  if (state.speakRow !== null) readParagraph(state.speakRow, state.speakMode);
                  updateRateUI();
                }
              }, "语速 " + state.rate + "x"),
              showEn && grammarCount > 0 && el("button", {
                type: "button", className: "btn", "data-grammar-all-btn": "mobile", style: btnStyle,
                onClick: toggleAllGrammarLocal
              }, state.expandAllGrammar ? "🔍 收起拆句" : "🔍 全部拆句(" + grammarCount + ")"),
              showEn && el("button", {
                type: "button", className: "btn", style: btnStyle,
                onClick: function () {
                  state.hl = !state.hl;
                  persist();
                  document.documentElement.classList.toggle("hl-off", !state.hl);
                  this.textContent = state.hl ? "隐藏高亮" : "开启高亮";
                }
              }, state.hl ? "隐藏高亮" : "开启高亮"),
              el("button", { type: "button", className: "btn", "data-vocab-count-btn": "1", style: btnStyle, onClick: () => vocabModal.open(dueCount ? "quiz" : "list") }, "⭐ 生词本" + (vocabCount ? "(" + vocabCount + ")" : "")),
              el("button", { type: "button", className: "btn", style: btnStyle, onClick: () => profileModal.open() }, "👤 档案与同步"),
              (typeof window !== "undefined" && window.BilingoNative && typeof window.BilingoNative.cacheArticleAudio === "function") && el("button", {
                type: "button", className: "btn", "data-native-cache-btn": "1", style: btnStyle,
                onClick: triggerNativeAudioCache
              }, "📥 离线本档音频")
            )
      );

      if (state.resumeInfo) {
        const ri = state.resumeInfo;
        main.appendChild(
          el("div", { className: "resume-banner", style: { background: C.badgeBg, border: "1px solid " + C.accent, color: C.text } },
            el("span", null, "📍 上次读到本档约 ", el("b", null, ri.pct + "%"), " 处"),
            el("div", { style: { display: "flex", gap: "6px" } },
              el("button", {
                type: "button", className: "btn",
                style: { background: C.accent, color: C.accentText, border: "none", fontWeight: "600", padding: "4px 12px" },
                onClick: () => {
                  const target = document.getElementById("row-wrap-" + ri.rowIdx);
                  state.resumeInfo = null;
                  const banner = document.querySelector(".resume-banner");
                  if (banner) banner.remove();
                  if (study) selectStudy(ri.rowIdx);
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "center" });
                    target.classList.add("resume-flash");
                    setTimeout(() => target.classList.remove("resume-flash"), 1900);
                  }
                }
              }, "继续阅读 →"),
              el("button", {
                type: "button", className: "btn", style: { ...btnStyle, padding: "4px 8px" },
                onClick: () => { state.resumeInfo = null; const banner = document.querySelector(".resume-banner"); if (banner) banner.remove(); }
              }, "✕")
            )
          )
        );
      }

      if (showEn && !ipadReader) {
        const tip = isWise
          ? "💡 微注导读模式（强烈推荐初一/进阶训练）：难词上方已标简明词义，整句译文默认隐藏防止眼神偷瞄中文；卡壳可点段尾「译」或「🔍拆句」。"
          : isBlind
            ? "盲读模式：先读英文，卡壳点模糊中文揭晓；段尾 🎙️ 可录下自己的跟读与播客原声对比。"
            : "助学提示：初一学习者推荐先读「🌱 Lv.1 初一桥梁版」并开启「💡微注(防偷看)」模式；段尾 🎙️ 支持本地录音对比原声。";
        main.appendChild(el("div", { className: "reader-tip-line", style: { fontSize: "12.5px", color: C.muted, margin: "2px 0 8px" } }, tip));
      }

      if (COVER && COVER.src) {
        main.appendChild(el("div", { className: "fig" }, el("img", { src: COVER.src, alt: COVER.alt || META.titleZh, decoding: "async" })));
      }

      function renderChapterBar(sec) {
        if (!sec || activeChapters.length <= 1) return null;
        const done = isFinished || !!artCh[sec.secId];
        const estMin = Math.max(1, Math.round(sec.words / 140));
        return el("div", {
          className: "chapter-meta-bar",
          "data-sec-id": sec.secId,
          "data-sec-words": String(sec.words),
          style: {
            background: done ? "rgba(22,163,74,0.09)" : C.card,
            border: "1px solid " + (done ? "rgba(22,163,74,0.35)" : C.line),
            color: C.sub
          }
        },
          el("span", null, "📑 第 " + sec.order + "/" + activeChapters.length + " 节 · 约 " + sec.words + " 词（约 " + estMin + " 分钟）"),
          el("button", {
            type: "button", className: "btn", "data-chap-btn": "1",
            style: done
              ? { background: "#16a34a", color: "#fff", border: "none", padding: "3px 10px", fontSize: "12px", fontWeight: "700" }
              : { ...btnStyle, padding: "3px 10px", fontSize: "12px", fontWeight: "600" },
            onClick: () => toggleChapterDone(sec)
          }, done ? "✓ 本节已读 (+" + sec.words + "词)" : "○ 读完本节打卡")
        );
      }

      if (chapterByStartRow.has(0)) {
        const introBar = renderChapterBar(chapterByStartRow.get(0));
        if (introBar) main.appendChild(introBar);
      }

      P.forEach(([kind, en, zh], i) => {
        if (kind === "img") {
          main.appendChild(el("div", { className: "fig" }, el("img", { src: en, alt: zh || "", loading: "lazy", decoding: "async" })));
          return;
        }
        const isH = kind === "h";
        const isH3 = kind === "h3";
        const isSpeakingThis = state.speakRow === i;
        const gNote = GRAMMAR_MAP[String(i)] || null;
        const isGrammarOpen = state.openGrammarRows.has(i);
        const isWiseZhOpen = state.openWiseRows.has(i);
        const isRecThis = state.isRecording && state.recRow === i;
        const hasRecSavedThis = !state.isRecording && state.recRowSaved === i && !!state.recBlobUrl;

        const rowStyle = {
          ...(isH && i > 0 ? { borderTop: "1px solid " + C.line, marginTop: "10px" } : {}),
          ...(kind === "cap" ? { color: C.sub } : {})
        };

        const isRevealed = !isBlind || state.revealedRows.has(i);
        const zhNode = showZh
          ? isBlind
            ? el("div", {
                className: "zh-col zh-mask-wrap " + (isRevealed ? "revealed" : "masked"),
                "data-row-idx": String(i),
                style: { color: isH || isH3 ? C.text : C.zh },
                onClick: function () {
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
            : el("div", { className: "zh-col", style: { color: isH || isH3 ? C.text : C.zh } }, kind === "li" ? "• " : "", zh)
          : null;

        const wiseZhDrawer = (isWise || focus) && zh
          ? el("div", {
              id: "wise-zh-" + i,
              className: "wise-zh-drawer" + (isWiseZhOpen ? " open" : ""),
              style: { background: C.card, border: "1px solid " + C.line, color: C.zh }
            }, zh)
          : null;

        const grammarDrawerNode = showEn && gNote
          ? el("div", {
              id: "grammar-drawer-" + i,
              className: "grammar-drawer" + (isGrammarOpen ? " open" : ""),
              style: { background: C.grammarBg, border: "1px solid " + C.grammarBd, color: C.text }
            },
              el("div", { className: "grammar-trunk", style: { borderBottom: "1px dashed " + C.grammarBd, color: C.grammarAccent } }, "🎯 句子主干：" + gNote.trunk),
              el("ul", { className: "grammar-parts", style: { color: C.text } }, (gNote.parts || []).map((pt) => el("li", null, pt)))
            )
          : null;

        const shadowRecBar = hasRecSavedThis ? buildShadowRecBar(i) : null;

        const paraTools = showEn
          ? el("span", { className: "para-tools" },
              el("button", {
                type: "button", className: "mini-btn", "data-act": "single",
                title: "朗读本段（" + state.rate + "x）",
                onClick: (e) => { e.stopPropagation(); if (state.speakRow === i && state.speakMode === "single") stopReading(true); else readParagraph(i, "single"); }
              }, isSpeakingThis && state.speakMode === "single" ? "⏹" : "🔊"),
              el("button", {
                type: "button", className: "mini-btn mini-secondary", "data-act": "continuous",
                title: "从本段开始连播",
                style: isSpeakingThis && state.speakMode === "continuous" ? { color: C.accent } : null,
                onClick: (e) => { e.stopPropagation(); if (state.speakRow === i && state.speakMode === "continuous") stopReading(true); else readParagraph(i, "continuous"); }
              }, isSpeakingThis && state.speakMode === "continuous" ? "⏹" : "▶"),
              el("button", {
                type: "button", className: "mini-btn mini-secondary", "data-act": "loop",
                title: "循环影子跟读",
                style: isSpeakingThis && state.speakMode === "loop" ? { color: C.accent, fontWeight: "700" } : null,
                onClick: (e) => { e.stopPropagation(); if (state.speakRow === i && state.speakMode === "loop") stopReading(true); else readParagraph(i, "loop"); }
              }, isSpeakingThis && state.speakMode === "loop" ? "⏹循环" : "🔁"),
              !isH && !isH3 && el("button", {
                type: "button",
                className: "mini-btn mini-secondary" + (isRecThis ? " rec-active" : ""),
                "data-act": "record",
                title: "录下自己的口语跟读并与原声对比",
                onClick: (e) => { e.stopPropagation(); toggleParagraphRecord(i); }
              }, isRecThis ? "⏹停止录音" : "🎙️"),
              (isWise || focus) && zh && el("button", {
                type: "button",
                className: "grammar-chip-btn focus-translate",
                style: { background: C.card, color: C.sub, border: "1px solid " + C.btnBd },
                title: "展开/收起本段整句译文",
                onClick: function (e) {
                  e.stopPropagation();
                  const zEl = document.getElementById("wise-zh-" + i);
                  const nowOpen = !state.openWiseRows.has(i);
                  if (nowOpen) state.openWiseRows.add(i);
                  else state.openWiseRows.delete(i);
                  if (zEl) zEl.classList.toggle("open", nowOpen);
                  this.textContent = nowOpen ? "收起译文" : "译";
                }
              }, isWiseZhOpen ? "收起译文" : "译"),
              gNote && el("button", {
                type: "button",
                className: "grammar-chip-btn",
                "data-grammar-toggle": String(i),
                style: { background: C.grammarBg, color: C.grammarAccent, border: "1px solid " + C.grammarBd },
                onClick: function (e) {
                  e.stopPropagation();
                  const drawerEl = document.getElementById("grammar-drawer-" + i);
                  const nowOpen = !state.openGrammarRows.has(i);
                  if (nowOpen) state.openGrammarRows.add(i);
                  else state.openGrammarRows.delete(i);
                  if (drawerEl) drawerEl.classList.toggle("open", nowOpen);
                  this.textContent = nowOpen ? "收起拆句 ▲" : "🔍 拆句";
                }
              }, isGrammarOpen ? "收起拆句 ▲" : "🔍 拆句")
            )
          : null;

        const rowClass = "row" +
          (isWise ? " wise-mode" : (showEn && showZh ? "" : " one")) +
          (isH ? " is-head" : isH3 ? " is-h3" : "") +
          (kind === "lead" ? " is-lead" : "") +
          (kind === "li" ? " is-li" : "") +
          (kind === "cap" ? " is-cap" : "") +
          (isSpeakingThis ? " speaking" : "") +
          (isRecThis || hasRecSavedThis ? " rec-open" : "");

        const rowDiv = el(
          "div",
          { id: "row-wrap-" + i, className: rowClass, "data-row-idx": String(i), style: rowStyle },
          showEn && el("div", { className: "en-cell" },
            kind === "li" ? el("span", { style: { color: C.muted } }, "• ") : null,
            renderEnNodes(en),
            study ? el("button", {type: "button", className: "study-select", onClick: () => {
              if (state.isRecording) return;
              if (state.pop) closeWordSheet(false);
              state.studyDrawerCollapsed = false;
              studyTab = "译文";
              selectStudy(i);
            }}, "译 →") : paraTools
          ),
          zhNode,
          wiseZhDrawer,
          shadowRecBar,
          grammarDrawerNode
        );

        if (isH || isH3) {
          const wrap = el("div", { id: "sec-" + i, style: { scrollMarginTop: "76px" } });
          if (isH && i > 0 && chapterByStartRow.has(i)) {
            const chBar = renderChapterBar(chapterByStartRow.get(i));
            if (chBar) wrap.appendChild(chBar);
          }
          wrap.appendChild(rowDiv);
          main.appendChild(wrap);
        } else {
          main.appendChild(rowDiv);
        }
      });

      // 文末 3 道阅读理解题（局部刷新，零全页重建）
      if (QUIZ_LIST.length > 0) {
        const quizSecEl = el("section", {
          id: "quiz-sec",
          className: "quiz-section",
          style: { background: C.card, border: "1px solid " + C.line, scrollMarginTop: "76px" }
        });
        renderQuizSectionInto(quizSecEl);
        main.appendChild(quizSecEl);
      }

      // 当前档位打卡与晋级引导框（局部刷新）
      const checkinHost = el("div", { id: "checkin-box-host" });
      renderCheckinBoxInto(checkinHost);
      main.appendChild(checkinHost);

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

      if (PHRASE_LIST.length > 0) {
        main.appendChild(
          el("section", { id: "phrases-sec", style: { marginTop: "36px" } },
            el("h2", { style: { margin: "0 0 14px", color: C.text, fontSize: "calc(var(--fs, 19px) + 4px)" } },
              "🔗 本篇高频固定短语搭配（共 " + PHRASE_LIST.length + " 组）"
            ),
            el("div", { className: "phrase-grid" },
              PHRASE_LIST.map((p) => {
                const savedFlag = isWordSaved(p.phrase);
                return el("div", { className: "vocab-card", style: { border: "1px solid " + C.line, background: C.card, color: C.text } },
                  el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" } },
                    el("b", { style: { color: C.grammarAccent, fontSize: "15px" } }, p.phrase),
                    el("div", { style: { display: "flex", gap: "4px" } },
                      el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "0 6px", fontSize: "12px" }, onClick: () => playWord(p.phrase) }, "🔊"),
                      el("button", {
                        type: "button", className: "btn", "data-vocab-star": p.phrase,
                        style: { ...btnStyle, padding: "0 6px", fontSize: "12px", color: savedFlag ? "#eab308" : C.muted },
                        onClick: () => toggleSaveWord({ word: p.phrase, ipa: "", pos: "phr.", zh: p.zh + (p.tip ? "（" + p.tip + "）" : ""), example: "" })
                      }, savedFlag ? "★" : "☆")
                    )
                  ),
                  el("div", { style: { marginTop: "3px", fontWeight: "600" } }, p.zh),
                  p.tip && el("div", { style: { fontSize: "12px", color: C.muted, marginTop: "2px" } }, p.tip)
                );
              })
            )
          )
        );
      }

      main.appendChild(
        el("section", { id: "vocab", style: { marginTop: "32px" } },
          el("h2", { style: { margin: "0 0 14px", color: C.text, fontSize: "calc(var(--fs, 19px) + 4px)" } },
            "📖 当前档位核心词汇表（共 " + curTier.usedWords.length + " 词）"
          ),
          el("div", { className: "vocab-grid" },
            curTier.usedWords.map((k) => {
              const d = parse(G[k]);
              const savedFlag = isWordSaved(k);
              return el("div", { className: "vocab-card", style: { border: "1px solid " + C.line, background: C.card, color: C.text } },
                el("b", { style: { color: dark ? C.hlText : C.text } }, k), " ",
                el("span", { style: { color: C.muted } }, "/" + d.ipa + "/"), " ",
                el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "0 6px", fontSize: "12px" }, onClick: () => playWord(k) }, "🔊"), " ",
                el("button", { type: "button", className: "btn", style: { ...btnStyle, padding: "0 5px", fontSize: "12px" }, onClick: () => playWord(k, { rate: 0.72 }) }, "🐢"), " ",
                el("button", {
                  type: "button", className: "btn", "data-vocab-star": k,
                  style: { ...btnStyle, padding: "0 6px", fontSize: "12px", color: savedFlag ? "#eab308" : C.muted },
                  onClick: () => toggleSaveWord({ word: k, ipa: d.ipa, pos: d.pos, zh: d.zh, example: "" })
                }, savedFlag ? "★" : "☆"),
                el("br"),
                el("span", { style: { color: C.pos, fontSize: "12.5px" } }, formatPos(d.pos)), " ", d.zh
              );
            })
          )
        )
      );

      const fabWrap = el("div", { className: "fab-wrap" },
        !ipadReader && el("button", { type: "button", className: "fab-btn", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd }, title: "章节目录", onClick: toggleToc }, "☰"),
        !ipadReader && el("button", { type: "button", className: "fab-btn", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd }, title: "生词本", onClick: () => vocabModal.open(dueCount ? "quiz" : "list") }, dueCount ? "🔔" : "⭐"),
        el("button", { id: "fab-top", type: "button", className: "fab-btn hidden", style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd }, title: "回到顶部", onClick: () => jumpTo("top-start") }, "↑")
      );

      app.appendChild(backdrop);
      app.appendChild(drawer);
      const pane = study && el("aside", {
        id: "study-panel", "aria-label": "精读助手",
        style: {background: C.card, border: "1px solid " + C.line},
        onTouchstart: () => window.BilingoNative?.setSwipeRefreshEnabled?.(false),
        onTouchend: syncNativeOverlayLock, onTouchcancel: syncNativeOverlayLock
      });
      app.appendChild(el("div", { className: "layout" }, sidebar, main, pane));
      if (study) {
        if (state.isRecording) studyTab = "听练";
        const candidate = (state.isRecording ? state.recRow : state.speakRow) ?? studyRow;
        selectStudy(P[candidate] && P[candidate][0] !== "img" ? candidate : P.findIndex(r => r[0] !== "img"));
      }
      if (focus && state.tapPages) {
        for (const [label, action, side] of [["↑ 上一屏", "page_up", "prev"], ["下一屏 ↓", "page_down", "next"]]) {
          app.appendChild(el("button", {className: "focus-turn " + side, type: "button",
            style: {background: C.card, color: C.accent}, onClick: () => window.__BILINGO_ACTION(action)}, label));
        }
      }
      app.appendChild(fabWrap);

      setupScrollObservers();
      scheduleIdleRefreshCache();
      notifyNativePageContext();
      syncResponsiveStacking();
      updateScrollSpyAndProgress();
    }

    renderPage();
    if (initialResume && new URLSearchParams(location.search).get("resume") === "1") {
      const idx = initialResume.rowIdx;
      const target = document.getElementById("row-wrap-" + idx);
      if (target) {
        state.resumeInfo = null;
        document.querySelector(".resume-banner")?.remove();
        anchorRowIdx = idx;
        anchorRowRatio = 0;
        selectStudy(idx);
        requestAnimationFrame(restoreReadingAnchor);
      }
    }
  };
})();
