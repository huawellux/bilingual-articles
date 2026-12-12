(function () {
  "use strict";
  try {
    if (typeof window !== "undefined" && window.BilingoNative && typeof window.BilingoNative.onThemeChange === "function") {
      window.BilingoNative.onThemeChange("light", "#fffbeb", false);
    }
  } catch {}

  const PROFILES_KEY = "bilingual_profiles_v1";
  const KIDS_PROGRESS_BASE = "bilingual_kids_stickers_v1";
  const R2_AUDIO_ORIGIN = "https://audio.bilingoread.tech";

  function resolveKidsAudioUrl(relPath) {
    const clean = String(relPath || "").replace(/^\/+/, "");
    if (!clean) return "";
    if (/^https?:\/\//i.test(clean)) return clean;
    if (typeof window !== "undefined" && window.location) {
      const proto = window.location.protocol;
      if (proto === "file:") return clean;
    }
    return R2_AUDIO_ORIGIN + "/" + clean;
  }
  const BAD_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|hysterical|deranged|pipe organ|princess)/i;
  const GOOD_VOICES = [
    /^samantha$/i,
    /google us english/i,
    /microsoft (aria|jenny|ana).*online|natural/i,
    /^(ava|allison|nicky|karen|zoe|alex)\b/i,
    /enhanced|premium|natural/i
  ];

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
  function stickerKeyForProfile(pid) {
    const id = pid || getActiveProfile().id;
    return id === "default" ? KIDS_PROGRESS_BASE : KIDS_PROGRESS_BASE + "__" + id;
  }

  function loadStickers(pid) {
    const obj = readJson(stickerKeyForProfile(pid), {});
    return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
  }
  function saveSticker(storyId) {
    const obj = loadStickers();
    obj[storyId] = Date.now();
    writeJson(stickerKeyForProfile(), obj);
  }

  let curAudio = null;
  let youdaoWordTimer = 0;
  function clearYoudaoWordTimer() {
    if (youdaoWordTimer) {
      clearTimeout(youdaoWordTimer);
      youdaoWordTimer = 0;
    }
  }
  function stopAllAudio() {
    clearYoudaoWordTimer();
    if (curAudio) {
      try {
        curAudio.onplaying = null;
        curAudio.oncanplaythrough = null;
        curAudio.onended = null;
        curAudio.onerror = null;
        curAudio.pause();
        curAudio.currentTime = 0;
      } catch {}
      curAudio = null;
    }
    if (typeof window !== "undefined" && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function pickWarmVoice() {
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
    return enUs[0] || enAll[0] || null;
  }

  function speakKidsTTS(text, rate, onEnd) {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      if (onEnd) onEnd();
      return;
    }
    try {
      const s = window.speechSynthesis;
      s.resume();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate || 0.84;
      u.pitch = 1.08;
      const v = pickWarmVoice();
      if (v) u.voice = v;
      if (onEnd) u.onend = onEnd;
      u.onerror = () => { if (onEnd) onEnd(); };
      s.speak(u);
      s.resume();
    } catch {
      if (onEnd) onEnd();
    }
  }

  function getKidsWordMp3Url(word) {
    const clean = String(word || "").replace(/’/g, "'").replace(/'s$/i, "").replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "").toLowerCase();
    if (!clean) return "";
    return "assets/audio/kids/words/" + encodeURIComponent(clean) + ".mp3";
  }

  function playAudioOrFallback(mp3Url, fallbackText, isSingleWord, onEnd) {
    stopAllAudio();
    const rawRel = mp3Url || (isSingleWord ? getKidsWordMp3Url(fallbackText) : "");
    const resolvedUrl = resolveKidsAudioUrl(rawRel);

    const playFallback = () => {
      if (isSingleWord && typeof Audio !== "undefined") {
        const yUrl = "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(fallbackText) + "&type=2";
        const a = new Audio(yUrl);
        a.playbackRate = 0.92;
        curAudio = a;
        let yFell = false;
        const onReady = () => {
          if (curAudio === a) clearYoudaoWordTimer();
        };
        const yFail = () => {
          if (yFell || curAudio !== a) return;
          yFell = true;
          clearYoudaoWordTimer();
          try {
            a.onplaying = null;
            a.oncanplaythrough = null;
            a.onended = null;
            a.onerror = null;
            a.pause();
            a.src = "";
          } catch {}
          if (curAudio === a) curAudio = null;
          speakKidsTTS(fallbackText, 0.82, onEnd);
        };
        a.onplaying = onReady;
        a.oncanplaythrough = onReady;
        a.onended = () => { clearYoudaoWordTimer(); if (onEnd) onEnd(); };
        a.onerror = yFail;
        // VPN 下有道超时 1200ms 自动无缝竞速回退本地 TTS
        youdaoWordTimer = setTimeout(yFail, 1200);
        const p = a.play();
        if (p && p.catch) p.catch(yFail);
      } else {
        speakKidsTTS(fallbackText, 0.84, onEnd);
      }
    };

    if (!resolvedUrl || typeof Audio === "undefined") {
      playFallback();
      return;
    }
    const a = new Audio(resolvedUrl);
    curAudio = a;
    let fell = false;
    const fail = () => {
      if (fell) return;
      fell = true;
      playFallback();
    };
    a.onended = () => { if (onEnd) onEnd(); };
    a.onerror = fail;
    const p = a.play();
    if (p && p.catch) p.catch(fail);
  }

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

  window.initKidsHall = function (STORIES) {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }

    const isIpadPwa = typeof document !== "undefined" && document.documentElement.classList.contains("ipad-pwa");

    const state = {
      levelFilter: 0, // 0 = 全部, 1 = 1星, 2 = 2星, 3 = 3星
      storyIdx: null,
      pageIdx: 0,
      soloMode: false,
      autoPlaying: false,
      showParent: false,
      showZh: false,
      showProfileBox: false,
      newChildName: "",
      gameMode: false,
      gameRound: 0,
      gameQuestions: [], // 3 道听词找图 + 1 道剧情小侦探理解题
      gameFeedback: "",
      gameResult: null,
      gamePickedIdx: null,
      gameShowQuizZh: false,
      gameDone: false,
      isRecording: false,
      recordedBlobUrl: "",
      recordHint: ""
    };

    let autoTimer = 0;
    let playSeq = 0;
    let mediaRecorder = null;
    let mediaStream = null;
    let recordStopTimer = 0;

    function clearRecording() {
      clearTimeout(recordStopTimer);
      recordStopTimer = 0;
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        try { mediaRecorder.stop(); } catch {}
      }
      mediaRecorder = null;
      if (mediaStream) {
        try { mediaStream.getTracks().forEach((t) => t.stop()); } catch {}
        mediaStream = null;
      }
      state.isRecording = false;
      if (state.recordedBlobUrl) {
        try { URL.revokeObjectURL(state.recordedBlobUrl); } catch {}
        state.recordedBlobUrl = "";
      }
      state.recordHint = "";
    }

    async function toggleKidRecording() {
      stopAuto();
      if (state.isRecording) {
        clearTimeout(recordStopTimer);
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          try { mediaRecorder.stop(); } catch {}
        }
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
        state.recordHint = "当前浏览器暂不支持录音，换用系统 Safari 或 Chrome 即可跟读录音哦！";
        render();
        return;
      }
      try {
        if (state.recordedBlobUrl) {
          URL.revokeObjectURL(state.recordedBlobUrl);
          state.recordedBlobUrl = "";
        }
        state.recordHint = "";
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStream = stream;
        const chunks = [];
        const rec = new MediaRecorder(stream);
        mediaRecorder = rec;
        rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
        rec.onstop = () => {
          if (mediaStream) {
            try { mediaStream.getTracks().forEach((t) => t.stop()); } catch {}
            mediaStream = null;
          }
          state.isRecording = false;
          if (chunks.length > 0) {
            const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
            state.recordedBlobUrl = URL.createObjectURL(blob);
            state.recordHint = "🎉 录好啦！点右边按钮听听自己的英文发音吧！";
          }
          render();
        };
        rec.start();
        state.isRecording = true;
        state.recordHint = "🎙️ 正在录音中，请大声读出上面的英文句子…";
        render();
        recordStopTimer = setTimeout(() => {
          if (mediaRecorder && mediaRecorder.state !== "inactive") {
            try { mediaRecorder.stop(); } catch {}
          }
        }, 12000);
      } catch {
        state.isRecording = false;
        state.recordHint = "请允许麦克风权限后再试一次哦！";
        render();
      }
    }

    function playRecordedVoice(onEnd) {
      if (!state.recordedBlobUrl) return;
      stopAllAudio();
      const a = new Audio(state.recordedBlobUrl);
      curAudio = a;
      a.onended = () => { if (onEnd) onEnd(); };
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
    }

    function notifyKidsContext() {
      try {
        if (!window.BilingoNative || typeof window.BilingoNative.onPageContext !== "function") return;
        const st = state.storyIdx !== null ? STORIES[state.storyIdx] : null;
        window.BilingoNative.onPageContext(JSON.stringify({
          page: "kids",
          inStory: st !== null,
          titleZh: st ? st.titleZh : "少儿童话馆",
          levelFilter: state.levelFilter,
          playing: !!(state.autoPlaying || curAudio),
          pageIdx: state.pageIdx,
          totalRows: st && st.sentences ? st.sentences.length : 0
        }));
      } catch {}
    }

    window.__BILINGO_ACTION = function (action, arg) {
      if (action === "go_home") { stopAuto(); window.location.href = "index.html"; return; }
      if (action === "kids_back_list") {
        stopAuto(); clearRecording(); state.storyIdx = null; state.gameMode = false; render(); return;
      }
      if (action === "play_pause") { window.__BILINGO_MEDIA_CMD("play_pause"); notifyKidsContext(); return; }
      if (action === "next_para") { window.__BILINGO_MEDIA_CMD("next"); notifyKidsContext(); return; }
      if (action === "prev_para") { window.__BILINGO_MEDIA_CMD("prev"); notifyKidsContext(); return; }
      if (action === "page_down" || action === "page_up") {
        const dir = action === "page_down" ? 1 : -1;
        if (state.storyIdx !== null && !state.gameMode) {
          window.__BILINGO_MEDIA_CMD(dir > 0 ? "next" : "prev");
          notifyKidsContext();
        } else {
          const step = Math.round((window.innerHeight || 600) * 0.85);
          try { window.scrollBy({ top: dir * step, behavior: "instant" }); } catch { window.scrollBy(0, dir * step); }
        }
        return;
      }
      if (action === "set_kids_level") {
        const lv = Number(arg) || 0;
        stopAuto(); clearRecording(); state.storyIdx = null; state.levelFilter = lv; render(); return;
      }
      if (action === "jump_top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    };

    function notifyKidsAudio(playing, story, idx) {
      try {
        if (!window.BilingoNative || typeof window.BilingoNative.onAudioState !== "function") return;
        const s = story && story.sentences ? story.sentences[idx] : null;
        window.BilingoNative.onAudioState(JSON.stringify({
          playing: !!playing,
          articleNum: "童话",
          titleZh: story ? story.titleZh : "少儿童话馆",
          titleEn: story ? story.titleEn : "",
          tier: story ? (story.level + "星") : "KIDS",
          rowIdx: typeof idx === "number" ? idx : -1,
          totalRows: story && story.sentences ? story.sentences.length : 0,
          preview: s ? String(s.en || "").slice(0, 90) : ""
        }));
        notifyKidsContext();
      } catch {}
    }

    function stopAuto() {
      playSeq += 1;
      clearTimeout(autoTimer);
      autoTimer = 0;
      state.autoPlaying = false;
      stopAllAudio();
      notifyKidsAudio(false, null, -1);
    }

    window.__BILINGO_MEDIA_CMD = function (cmd) {
      if (state.storyIdx === null) return;
      const story = STORIES[state.storyIdx];
      if (!story) return;
      if (cmd === "stop") {
        stopAuto();
        render();
      } else if (cmd === "play_pause") {
        if (state.autoPlaying || curAudio) {
          stopAuto();
          render();
        } else {
          startAutoPlay(story);
        }
      } else if (cmd === "next") {
        stopAuto();
        clearRecording();
        state.pageIdx = Math.min(story.sentences.length - 1, state.pageIdx + 1);
        render();
        playCurrentSentence(story, state.pageIdx);
      } else if (cmd === "prev") {
        stopAuto();
        clearRecording();
        state.pageIdx = Math.max(0, state.pageIdx - 1);
        render();
        playCurrentSentence(story, state.pageIdx);
      }
    };

    const imgValidMap = new Map();
    function buildArtNode(story, isStage) {
      const container = el("div", {
        className: isStage ? "stage-art" : "k-card-art",
        style: { background: story.themeBg }
      });
      const emojiFallback = el("div", { className: isStage ? "stage-emoji-big" : "k-hero-emoji" }, story.heroEmoji);

      if (imgValidMap.get(story.imagePath) === false) {
        container.appendChild(emojiFallback);
        return container;
      }

      const img = el("img", {
        src: story.imagePath,
        alt: story.titleZh,
        loading: isStage ? "eager" : "lazy",
        decoding: "async",
        style: { display: imgValidMap.get(story.imagePath) === true ? "block" : "none" }
      });
      img.onload = () => {
        imgValidMap.set(story.imagePath, true);
        img.style.display = "block";
        if (isStage) container.classList.add("has-img");
        if (emojiFallback.parentNode) emojiFallback.remove();
      };
      img.onerror = () => {
        imgValidMap.set(story.imagePath, false);
        img.remove();
      };
      if (imgValidMap.get(story.imagePath) === true && isStage) container.classList.add("has-img");
      container.appendChild(img);
      if (imgValidMap.get(story.imagePath) !== true) container.appendChild(emojiFallback);
      return container;
    }

    function playCurrentSentence(story, idx, onEnd) {
      const s = story.sentences[idx];
      if (!s) return;
      notifyKidsAudio(true, story, idx);
      const mp3 = story.audioDir ? story.audioDir + "/s" + idx + ".mp3" : "";
      if (story.audioDir && idx + 1 < story.sentences.length) {
        const nextUrl = resolveKidsAudioUrl(story.audioDir + "/s" + (idx + 1) + ".mp3");
        if (window.BilingoNative && typeof window.BilingoNative.preloadAudio === "function") {
          try { window.BilingoNative.preloadAudio(nextUrl); } catch {}
        } else if (typeof Audio !== "undefined") {
          try {
            const pre = new Audio();
            pre.preload = "auto";
            pre.src = nextUrl;
          } catch {}
        }
      }
      playAudioOrFallback(mp3, s.en, false, () => {
        if (!state.autoPlaying) notifyKidsAudio(false, story, idx);
        if (onEnd) onEnd();
      });
    }

    function playPhonicsChant(rhymingWords) {
      stopAuto();
      const mySeq = playSeq;
      let idx = 0;
      function step() {
        if (mySeq !== playSeq || idx >= rhymingWords.length) return;
        const w = rhymingWords[idx++];
        playAudioOrFallback("", w, true, () => {
          if (mySeq !== playSeq) return;
          autoTimer = setTimeout(step, 420);
        });
      }
      step();
    }

    function startAutoPlay(story) {
      stopAuto();
      clearRecording();
      state.autoPlaying = true;
      const mySeq = playSeq;
      render();

      function step(idx) {
        if (mySeq !== playSeq) return;
        if (idx >= story.sentences.length) {
          state.autoPlaying = false;
          notifyKidsAudio(false, story, -1);
          render();
          return;
        }
        state.pageIdx = idx;
        render();
        playCurrentSentence(story, idx, () => {
          if (mySeq !== playSeq) return;
          autoTimer = setTimeout(() => step(idx + 1), 820);
        });
      }
      step(state.pageIdx >= story.sentences.length - 1 ? 0 : state.pageIdx);
    }

    function openStory(idx) {
      stopAuto();
      clearRecording();
      state.storyIdx = idx;
      state.pageIdx = 0;
      state.gameMode = false;
      state.gameDone = false;
      state.showZh = false;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      playCurrentSentence(STORIES[idx], 0);
    }

    function playQuestionAudio(story, q) {
      if (!q) return;
      if (q.kind === "storyQuiz") {
        const qMp3 = story.audioDir ? story.audioDir + "/quiz.mp3" : "";
        playAudioOrFallback(qMp3, q.qEn, false);
      } else {
        playAudioOrFallback("", q.target.word, true);
      }
    }

    function startGame(story) {
      stopAuto();
      clearRecording();
      const words = story.words.slice();
      for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
      }
      const rounds = words.slice(0, 3).map((target) => {
        const others = story.words.filter((w) => w.word !== target.word).slice(0, 2);
        const choices = [target, ...others].map((c) => ({ ...c, isCorrect: c.word === target.word }));
        for (let i = choices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [choices[i], choices[j]] = [choices[j], choices[i]];
        }
        return { kind: "word", target, choices };
      });

      // 第 4 关：故事小侦探英文剧情理解关！
      if (story.storyQuiz && Array.isArray(story.storyQuiz.options)) {
        const sq = story.storyQuiz;
        const qChoices = sq.options.map((label, idx) => ({
          label,
          isCorrect: idx === (sq.answer || 0)
        }));
        for (let i = qChoices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [qChoices[i], qChoices[j]] = [qChoices[j], qChoices[i]];
        }
        rounds.push({
          kind: "storyQuiz",
          qEn: sq.qEn,
          qZh: sq.qZh || "",
          choices: qChoices
        });
      }

      state.gameMode = true;
      state.gameRound = 0;
      state.gameQuestions = rounds;
      state.gameFeedback = "";
      state.gameResult = null;
      state.gamePickedIdx = null;
      state.gameShowQuizZh = false;
      state.gameDone = false;
      render();
      playQuestionAudio(story, rounds[0]);
    }

    function renderProfileBox() {
      if (!state.showProfileBox) return null;
      const st = loadProfilesState();
      return el("div", { className: "k-profile-box" },
        el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" } },
          el("b", { style: { color: "#78350f", fontSize: "15px" } }, "👶 选择小读者档案（与成人馆互通，不同小朋友贴纸分开攒）"),
          el("button", { type: "button", className: "k-pill", style: { padding: "3px 10px", fontSize: "12px" }, onClick: () => { state.showProfileBox = false; render(); } }, "收起 ▲")
        ),
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" } },
          st.profiles.map((p) => {
            const active = p.id === st.activeId;
            const cnt = Object.keys(loadStickers(p.id)).length;
            return el("button", {
              type: "button",
              className: "k-pill",
              style: active
                ? { background: "#f59e0b", color: "#fff", borderColor: "#d97706" }
                : { background: "#fffbeb" },
              onClick: () => {
                st.activeId = p.id;
                saveProfilesState(st);
                render();
              }
            }, (active ? "● " : "") + p.name + "（" + cnt + "⭐）");
          })
        ),
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" } },
          el("input", {
            type: "text",
            placeholder: "输入宝贝小名（如：团团）",
            value: state.newChildName,
            style: { padding: "7px 12px", borderRadius: "999px", border: "2px solid #fde68a", fontSize: "14px", outline: "none" },
            onInput: (e) => { state.newChildName = e.target.value; }
          }),
          el("button", {
            type: "button",
            className: "k-pill",
            style: { background: "#dcfce7", borderColor: "#86efac", color: "#166534" },
            onClick: () => {
              const nm = state.newChildName.trim().slice(0, 16);
              if (!nm) return;
              const id = "p_" + Date.now();
              st.profiles.push({ id, name: nm, createdAt: Date.now() });
              st.activeId = id;
              saveProfilesState(st);
              state.newChildName = "";
              render();
            }
          }, "+ 新建小读者")
        )
      );
    }

    function renderBookshelf(root) {
      const prof = getActiveProfile();
      const stickers = loadStickers();
      const earnedCount = STORIES.filter((s) => !!stickers[s.id]).length;
      const lvCounts = {
        1: STORIES.filter((s) => (s.level || 1) === 1).length,
        2: STORIES.filter((s) => s.level === 2).length,
        3: STORIES.filter((s) => s.level === 3).length
      };

      const top = el("div", { className: "k-top" },
        el("a", { className: "k-pill", href: "index.html" }, isIpadPwa ? "← 返回书架" : "← 切换回初中/成人精读馆"),
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
          el("button", {
            type: "button", className: "k-pill",
            onClick: () => { state.showProfileBox = !state.showProfileBox; render(); }
          }, "👶 小读者：" + prof.name + " ▾"),
          el("span", { className: "k-pill", style: { background: "#fef9c3", cursor: "default" } },
            "⭐ 已集齐 " + earnedCount + " / " + STORIES.length + " 枚贴纸"
          )
        )
      );

      const hero = el("section", { className: "k-hero" },
        el("h1", null, isIpadPwa ? "🧸 阶梯英语绘本馆" : "🧸 5–6 岁亲子阶梯英语童话馆（⭐ 1星 → ⭐⭐⭐ 3星）"),
        el("p", null, isIpadPwa
          ? "点读任意单词即发声 · 支持亲子共读录音对比与自主点读 · 闯关收集故事贴纸"
          : "从 6 句启蒙点读，一路进阶到多角色不同音色广播剧与 14 句幼小衔接探险书！配自然拼读押韵词族 + 宝宝录音对比 + 故事小侦探闯关。"
        ),
        el("div", { className: "sticker-wall" },
          STORIES.map((s) =>
            el("span", { className: "sticker-chip" + (stickers[s.id] ? "" : " locked") },
              s.sticker + " " + s.stickerName
            )
          )
        )
      );

      const makeLvTab = (lv, label) => el("button", {
        type: "button",
        className: "k-level-tab" + (state.levelFilter === lv ? " active" : ""),
        onClick: () => { state.levelFilter = lv; render(); }
      }, label);

      const levelTabs = el("div", { className: "k-level-tabs" },
        makeLvTab(0, "🌈 全部绘本 (" + STORIES.length + ")"),
        makeLvTab(1, "⭐ 1星·启蒙点读 (" + lvCounts[1] + ")"),
        makeLvTab(2, "⭐⭐ 2星·多角色绘本剧 (" + lvCounts[2] + ")"),
        makeLvTab(3, "⭐⭐⭐ 3星·幼小衔接桥梁 (" + lvCounts[3] + ")")
      );

      const visibleStories = STORIES
        .map((s, realIdx) => ({ s, realIdx }))
        .filter(({ s }) => state.levelFilter === 0 || (s.level || 1) === state.levelFilter);

      const grid = el("div", { className: "k-grid" },
        visibleStories.map(({ s, realIdx }) => {
          const done = !!stickers[s.id];
          const art = buildArtNode(s, false);
          art.appendChild(el("span", { className: "k-lvl-badge" }, s.levelLabel || "⭐ 1星 · 启蒙"));
          if (done) art.appendChild(el("span", { className: "k-done-badge" }, s.sticker + " 已集贴纸"));
          return el("article", { className: "k-card", onClick: () => openStory(realIdx) },
            art,
            el("div", { className: "k-card-body" },
              el("div", { className: "k-card-num", style: { color: s.accent } },
                "故事 " + s.num + " · 共 " + s.sentences.length + " 句" + (s.phonics ? " · 拼读 " + s.phonics.family : "")
              ),
              el("div", { className: "k-card-en" }, s.titleEn),
              el("div", { className: "k-card-zh" }, s.titleZh),
              el("div", { className: "k-word-pills" },
                s.words.map((w) => el("span", { className: "k-word-pill" }, w.emoji + " " + w.word))
              )
            )
          );
        })
      );

      root.appendChild(el("div", { className: "k-wrap" }, top, renderProfileBox(), hero, levelTabs, grid));
    }

    function renderGame(root, story) {
      const totalRounds = state.gameQuestions.length;
      const top = el("div", { className: "k-top" },
        el("button", { type: "button", className: "k-pill", onClick: () => { state.gameMode = false; render(); } }, "← 返回绘本"),
        el("span", { className: "k-pill", style: { background: "#fef9c3", cursor: "default" } },
          "🎮 闯关夺贴纸 · 第 " + Math.min(state.gameRound + 1, totalRounds) + " / " + totalRounds + " 关"
        )
      );

      let box;
      if (state.gameDone) {
        box = el("div", { className: "game-box" },
          el("div", { style: { fontSize: "76px", marginBottom: "8px" } }, story.sticker),
          el("h2", { style: { fontSize: "28px", margin: "0 0 8px", color: "#15803d" } }, "🎉 闯关大满贯！解锁新贴纸！"),
          el("p", { style: { fontSize: "17px", color: "#4b5563", margin: "0 0 20px" } },
            "成功拿下【" + story.sticker + " " + story.stickerName + "】！学会了魔法词 " + story.words.map((w) => w.word).join(" / ") + "！"
          ),
          el("div", { style: { display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" } },
            el("button", {
              type: "button", className: "k-big-btn",
              style: { background: story.accent, color: "#fff" },
              onClick: () => openStory((state.storyIdx + 1) % STORIES.length)
            }, "挑战下一篇故事 →"),
            el("button", {
              type: "button", className: "k-big-btn",
              style: { background: "#fef3c7", color: "#92400e" },
              onClick: () => { state.storyIdx = null; state.gameMode = false; render(); }
            }, "看看我的贴纸墙 ⭐")
          )
        );
      } else {
        const q = state.gameQuestions[state.gameRound];
        const isStoryQuiz = q.kind === "storyQuiz";

        box = el("div", { className: "game-box" },
          el("div", { style: { display: "inline-block", padding: "3px 12px", borderRadius: "999px", background: isStoryQuiz ? "#ede9fe" : "#fef3c7", color: isStoryQuiz ? "#6d28d9" : "#92400e", fontWeight: "800", fontSize: "13px", marginBottom: "8px" } },
            isStoryQuiz ? "🕵️ 终极关 · 故事小侦探（考验有没有听懂故事哦）" : "👂 单词关 · 听音找图"
          ),
          el("h2", { style: { fontSize: "23px", margin: "0 0 8px", color: "#78350f" } },
            isStoryQuiz ? q.qEn : "听老师读，哪一张是这个单词？"
          ),
          isStoryQuiz && state.gameShowQuizZh && q.qZh && el("div", { style: { fontSize: "15px", color: "#6b7280", marginBottom: "10px" } }, q.qZh),
          el("div", { style: { display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" } },
            el("button", {
              type: "button", className: "k-big-btn",
              style: { background: story.accent, color: "#fff", fontSize: "17px", padding: "12px 24px" },
              onClick: () => playQuestionAudio(story, q)
            }, isStoryQuiz ? "🔊 再听一遍问题" : "🔊 再听一遍单词"),
            isStoryQuiz && q.qZh && el("button", {
              type: "button", className: "k-big-btn",
              style: { background: "#f3f4f6", color: "#374151", fontSize: "14px", padding: "10px 16px" },
              onClick: () => { state.gameShowQuizZh = !state.gameShowQuizZh; render(); }
            }, state.gameShowQuizZh ? "隐藏中文提示" : "💡 看看中文意思")
          ),
          state.gameFeedback && el("div", {
            style: {
              marginTop: "12px", fontSize: "18px", fontWeight: "800",
              color: state.gameResult === "right" ? "#16a34a" : "#ea580c"
            }
          }, state.gameFeedback),
          el("div", { className: "game-choices" },
            q.choices.map((ch, idx) => {
              const cls = "game-choice" + (
                state.gamePickedIdx === idx
                  ? (state.gameResult === "right" ? " right" : " wrong")
                  : ""
              );
              return el("button", {
                type: "button",
                className: cls,
                onClick: () => {
                  if (state.gameResult === "right") return;
                  state.gamePickedIdx = idx;
                  if (ch.isCorrect) {
                    state.gameResult = "right";
                    state.gameFeedback = isStoryQuiz ? "🎉 真聪明！完全听懂故事啦！" : "🎉 答对啦！Awesome! It's " + ch.word + "!";
                    render();
                    playAudioOrFallback("assets/audio/kids/sfx/awesome.mp3", "Awesome! You got it!", false, () => {
                      setTimeout(() => {
                        if (state.gameRound + 1 >= totalRounds) {
                          saveSticker(story.id);
                          state.gameDone = true;
                          render();
                          playAudioOrFallback("assets/audio/kids/sfx/sticker.mp3", "Great job! You unlocked a shiny new sticker!", false);
                        } else {
                          state.gameRound += 1;
                          state.gameResult = null;
                          state.gamePickedIdx = null;
                          state.gameFeedback = "";
                          state.gameShowQuizZh = false;
                          render();
                          playQuestionAudio(story, state.gameQuestions[state.gameRound]);
                        }
                      }, 400);
                    });
                  } else {
                    state.gameResult = "wrong";
                    state.gameFeedback = "差一点点！再仔细听一听试一次哦 💪";
                    render();
                    playAudioOrFallback("assets/audio/kids/sfx/try-again.mp3", "Almost! Listen one more time!", false, () => {
                      playQuestionAudio(story, q);
                    });
                  }
                }
              },
                isStoryQuiz
                  ? el("div", { style: { fontSize: "18px", fontWeight: "800", color: "#1f2937", lineHeight: "1.4" } }, ch.label)
                  : [
                      el("div", { style: { fontSize: "56px", lineHeight: "1.2" } }, ch.emoji),
                      el("div", { style: { fontSize: "19px", fontWeight: "800", marginTop: "6px", color: "#1f2937" } }, ch.word),
                      el("div", { style: { fontSize: "13px", color: "#6b7280", marginTop: "2px" } }, ch.zh)
                    ]
              );
            })
          )
        );
      }

      root.appendChild(el("div", { className: "k-wrap" }, top, box));
    }

    let mountedStory = null;

    function buildSentenceNodes(enText) {
      return String(enText || "").split(/([A-Za-z][A-Za-z’'-]*)/).map((tok) => {
        if (!tok) return null;
        if (!/[A-Za-z]/.test(tok)) return document.createTextNode(tok);
        return el("span", {
          className: "k-tap-word",
          title: "点一下听老师慢读这个词",
          onClick: function () {
            stopAuto();
            this.classList.add("pop");
            setTimeout(() => this.classList.remove("pop"), 320);
            playAudioOrFallback("", tok.replace(/[’']s$/i, ""), true);
          }
        }, tok);
      });
    }

    function patchStoryStage(story) {
      if (!mountedStory || mountedStory.storyId !== story.id) return false;
      const sent = story.sentences[state.pageIdx];
      if (!sent) return false;
      const isLastPage = state.pageIdx >= story.sentences.length - 1;

      // 1. 顶部显示中文切换按钮
      if (mountedStory.showZhBtn) {
        mountedStory.showZhBtn.style.background = state.showZh ? "#fef3c7" : "#ffffff";
        mountedStory.showZhBtn.textContent = state.showZh ? "隐藏中文" : "显示中文";
      }

      // 2. 圆点进度局部更新（不重建按钮）
      mountedStory.dotBtns.forEach((btn, i) => {
        const act = i === state.pageIdx;
        btn.classList.toggle("active", act);
        btn.style.background = act ? story.accent : "";
      });

      // 3. 句号与角色名局部更新
      mountedStory.metaLine.textContent = story.titleEn + " · 第 " + (state.pageIdx + 1) + " / " + story.sentences.length + " 句（点任意单词都会发声）";
      mountedStory.speakerWrap.innerHTML = "";
      if (sent.speaker) {
        mountedStory.speakerWrap.style.display = "";
        mountedStory.speakerWrap.appendChild(el("span", { className: "speaker-pill" }, "🎭 " + sent.speaker));
      } else {
        mountedStory.speakerWrap.style.display = "none";
      }

      // 4. 英文句与中文译文局部更新
      if (mountedStory.sentenceWrap.dataset.page !== String(state.pageIdx)) {
        mountedStory.sentenceWrap.dataset.page = String(state.pageIdx);
        mountedStory.sentenceWrap.parentElement.scrollTop = 0;
      }
      mountedStory.sentenceWrap.innerHTML = "";
      buildSentenceNodes(sent.en).forEach((node) => { if (node) mountedStory.sentenceWrap.appendChild(node); });

      if (state.showZh) {
        mountedStory.zhWrap.style.display = "";
        mountedStory.zhWrap.textContent = sent.zh || "";
      } else {
        mountedStory.zhWrap.style.display = "none";
      }

      // 5. 控制按钮局部更新
      mountedStory.controlsWrap.innerHTML = "";
      mountedStory.controlsWrap.append(
        el("button", {
          type: "button", className: "k-big-btn",
          style: { background: "#f3f4f6", color: "#374151" },
          disabled: state.pageIdx === 0,
          onClick: () => { stopAuto(); clearRecording(); state.pageIdx = Math.max(0, state.pageIdx - 1); patchStoryStage(story); playCurrentSentence(story, state.pageIdx); }
        }, "← 上一句"),
        el("button", {
          type: "button", className: "k-big-btn",
          style: { background: story.accent, color: "#ffffff" },
          onClick: () => { stopAuto(); playCurrentSentence(story, state.pageIdx); }
        }, "🔊 听这一句"),
        el("button", {
          type: "button", className: "k-big-btn",
          style: state.autoPlaying
            ? { background: "#dc2626", color: "#ffffff" }
            : { background: "#fef3c7", color: "#92400e" },
          onClick: () => { if (state.autoPlaying) { stopAuto(); patchStoryStage(story); } else startAutoPlay(story); }
        }, state.autoPlaying ? "⏹ 停止连播" : "▶ 自动演广播剧"),
        !isLastPage
          ? el("button", {
              type: "button", className: "k-big-btn",
              style: { background: "#16a34a", color: "#ffffff" },
              onClick: () => { stopAuto(); clearRecording(); state.pageIdx += 1; patchStoryStage(story); playCurrentSentence(story, state.pageIdx); }
            }, "下一句 →")
          : el("button", {
              type: "button", className: "k-big-btn",
              style: { background: "#eab308", color: "#1f2937" },
              onClick: () => startGame(story)
            }, "🎮 闯关拿贴纸 →")
      );

      // 6. 录音区局部更新
      mountedStory.recordStrip.innerHTML = "";
      const recNodes = [
        el("button", {
          type: "button",
          className: "k-big-btn" + (state.isRecording ? " rec-pulse" : ""),
          style: state.isRecording
            ? { background: "#dc2626", color: "#ffffff", fontSize: "15px", padding: "10px 18px" }
            : { background: "#fce7f3", color: "#9d174d", border: "2px solid #f9a8d4", fontSize: "15px", padding: "9px 18px" },
          onClick: toggleKidRecording
        }, state.isRecording ? "⏹ 读完点这里停止" : "🎙️ 我来跟读演一遍"),
        state.recordedBlobUrl && el("button", {
          type: "button",
          className: "k-big-btn",
          style: { background: "#e0f2fe", color: "#075985", fontSize: "15px", padding: "9px 18px" },
          onClick: () => playRecordedVoice()
        }, "👧 听听我的声音"),
        state.recordedBlobUrl && el("button", {
          type: "button",
          className: "k-big-btn",
          style: { background: "#dcfce7", color: "#166534", fontSize: "15px", padding: "9px 18px" },
          onClick: () => {
            playCurrentSentence(story, state.pageIdx, () => {
              setTimeout(() => playRecordedVoice(), 400);
            });
          }
        }, "👩‍🏫 角色原声 vs 我读"),
        state.recordHint && el("div", { style: { width: "100%", textAlign: "center", fontSize: "13.5px", color: "#9d174d", fontWeight: "700" } }, state.recordHint)
      ].filter(Boolean);
      recNodes.forEach((n) => mountedStory.recordStrip.appendChild(n));

      // 7. 家长小抄局部展开/收起与自主点读状态同步
      if (mountedStory.stage) mountedStory.stage.classList.toggle("story-solo", !!state.soloMode);
      if (mountedStory.soloBtn) {
        mountedStory.soloBtn.textContent = state.soloMode ? "亲子共读" : "自主点读";
        mountedStory.soloBtn.setAttribute("aria-pressed", String(!!state.soloMode));
      }
      if (mountedStory.parentArrow) mountedStory.parentArrow.textContent = state.showParent ? "收起 ▲" : "展开 ▼";
      if (mountedStory.parentContent) mountedStory.parentContent.style.display = state.showParent ? "" : "none";

      notifyKidsContext();
      return true;
    }

    window.brAudioSelection = () => {
      const story = STORIES[state.storyIdx];
      return story ? {label:story.titleZh, urls:story.sentences.map((_,i) => resolveKidsAudioUrl(story.audioDir + "/s" + i + ".mp3"))} : null;
    };
    function renderStory(root, story) {
      const showZhBtn = el("button", {
        type: "button", className: "k-pill",
        style: { background: state.showZh ? "#fef3c7" : "#ffffff" },
        onClick: () => { state.showZh = !state.showZh; patchStoryStage(story); }
      }, state.showZh ? "隐藏中文" : "显示中文");

      const solo = el("button", {
        type: "button",
        className: "k-pill solo-toggle",
        "aria-pressed": String(!!state.soloMode),
        onClick: () => {
          if (state.isRecording) return;
          if (state.autoPlaying) { stopAuto(); }
          state.soloMode = !state.soloMode;
          patchStoryStage(story);
        }
      }, state.soloMode ? "亲子共读" : "自主点读");
      const top = el("div", { className: "k-top story-top" },
        el("button", { type: "button", className: "k-pill", onClick: () => { stopAuto(); clearRecording(); state.storyIdx = null; render(); } }, "← 返回绘本架"),
        solo,
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
          el("span", { className: "k-pill", style: { background: "#fffbeb", cursor: "default" } }, story.levelLabel || "⭐ 1星"),
          showZhBtn,
          el("button", { type:"button", className:"k-pill", id:"br-open-audio", onClick:() => window.openBilingoDownloads() }, "离线"),
          el("button", {
            type: "button", className: "k-pill",
            style: { background: "#dcfce7", borderColor: "#86efac", color: "#166534" },
            onClick: () => startGame(story)
          }, "🎮 闯关拿贴纸")
        )
      );

      const dotBtns = story.sentences.map((_, i) =>
        el("button", {
          type: "button",
          className: "stage-dot" + (i === state.pageIdx ? " active" : ""),
          style: i === state.pageIdx ? { background: story.accent } : null,
          onClick: () => { stopAuto(); clearRecording(); state.pageIdx = i; patchStoryStage(story); playCurrentSentence(story, i); }
        })
      );
      const dotsWrap = el("div", { className: "stage-dots" }, dotBtns);
      const metaLine = el("div", { style: { textAlign: "center", fontSize: "13px", fontWeight: "700", color: story.accent, marginTop: "4px" } });
      const speakerWrap = el("div", { style: { textAlign: "center" } });
      const sentenceWrap = el("div", { className: "stage-sentence" });
      const zhWrap = el("div", { className: "stage-zh" });
      const controlsWrap = el("div", { className: "stage-controls" });
      const recordStrip = el("div", { className: "record-strip" });

      const stage = el("section", { className: "stage-card" + (state.soloMode ? " story-solo" : "") },
        buildArtNode(story, true),
        el("div", { className: "story-page" },
          el("div", { className: "story-copy" }, dotsWrap, metaLine, speakerWrap, sentenceWrap, zhWrap),
          controlsWrap,
          recordStrip
        )
      );

      const wordsSection = el("div", null,
        el("div", { style: { fontSize: "15px", fontWeight: "800", color: "#78350f", marginTop: "20px" } }, "🌟 本篇 4 个魔法单词（点一点，大声跟读）"),
        el("div", { className: "pic-words-grid" },
          story.words.map((w) =>
            el("button", {
              type: "button",
              className: "pic-word-card",
              onClick: () => { stopAuto(); playAudioOrFallback("", w.word, true); }
            },
              el("div", { className: "pic-word-emoji" }, w.emoji),
              el("div", { className: "pic-word-en" }, w.word),
              el("div", { style: { fontSize: "12px", color: "#9ca3af" } }, "/" + w.ipa + "/"),
              el("div", { className: "pic-word-zh" }, w.zh)
            )
          )
        )
      );

      // 自然拼读 Phonics 押韵词族互动卡
      const phonicsSection = story.phonics && el("section", { className: "phonics-box" },
        el("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" } },
          el("div", null,
            el("b", { style: { fontSize: "16px", color: "#14532d" } }, "🔤 自然拼读小耳朵：" + story.phonics.family + " 押韵家族"),
            el("div", { style: { fontSize: "13.5px", color: "#166534", marginTop: "2px" } }, story.phonics.tipZh)
          ),
          el("button", {
            type: "button",
            className: "k-pill",
            style: { background: "#16a34a", color: "#fff", borderColor: "#15803d" },
            onClick: () => playPhonicsChant(story.phonics.rhymingWords)
          }, "🎵 连读押韵节奏")
        ),
        el("div", { className: "phonics-chips" },
          (story.phonics.rhymingWords || []).map((rw) =>
            el("button", {
              type: "button",
              className: "phonics-chip",
              onClick: () => { stopAuto(); playAudioOrFallback("", rw, true); }
            }, rw)
          )
        )
      );

      const parentArrow = el("span", null, state.showParent ? "收起 ▲" : "展开 ▼");
      const parentContent = el("div", { style: { marginTop: "12px", fontSize: "14px", color: "#334155", lineHeight: "1.7", display: state.showParent ? "" : "none" } },
        el("div", { style: { marginBottom: "8px" } }, el("b", null, "💡 亲子寓意："), story.moralZh),
        el("div", { style: { marginBottom: "8px" } },
          el("b", null, "🗣️ 可以这样和孩子互动提问："),
          el("ul", { style: { margin: "4px 0 0 18px", padding: "0" } },
            story.parentTips.map((t) => el("li", null, t))
          )
        ),
        el("div", { style: { marginTop: "10px", paddingTop: "10px", borderTop: "1px solid #e2e8f0" } },
          "📚 对应初中/成人文章：",
          el("a", { href: story.parentFile, style: { color: "#1d4ed8", fontWeight: "700" } }, story.parentTitle + " →")
        )
      );

      const parentBox = el("section", { className: "parent-box" },
        el("button", {
          type: "button", className: "parent-toggle",
          onClick: () => { state.showParent = !state.showParent; patchStoryStage(story); }
        },
          el("span", null, "👨‍👩‍👧 家长伴读小抄（故事寓意 + 亲子英文提问 + 对应深度文章）"),
          parentArrow
        ),
        parentContent
      );

      root.appendChild(el("div", { className: "k-wrap" }, top, stage, wordsSection, phonicsSection, parentBox));
      mountedStory = {
        storyId: story.id,
        stage,
        soloBtn: solo,
        showZhBtn,
        dotBtns,
        metaLine,
        speakerWrap,
        sentenceWrap,
        zhWrap,
        controlsWrap,
        recordStrip,
        parentArrow,
        parentContent
      };
      patchStoryStage(story);
    }

    function render() {
      const root = document.getElementById("kids-root");
      if (state.storyIdx !== null && !state.gameMode) {
        const story = STORIES[state.storyIdx];
        if (mountedStory && mountedStory.storyId === story.id && root.contains(mountedStory.stage)) {
          patchStoryStage(story);
          return;
        }
      }
      mountedStory = null;
      root.innerHTML = "";
      if (state.storyIdx === null) {
        renderBookshelf(root);
      } else if (state.gameMode) {
        renderGame(root, STORIES[state.storyIdx]);
      } else {
        renderStory(root, STORIES[state.storyIdx]);
      }
      notifyKidsContext();
    }

    window.addEventListener("keydown", (e) => {
      if (e.isComposing || e.keyCode === 229 || document.querySelector("dialog[open]")) return;
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toUpperCase() : "";
      const inEditable =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        !!(target && (target.isContentEditable || (target.closest && target.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']"))));

      if (e.key === "Escape") {
        if (state.showProfileBox) {
          state.showProfileBox = false;
          render();
          return;
        }
        if (inEditable && target && typeof target.blur === "function") target.blur();
        return;
      }
      if (inEditable) return;
      if (state.storyIdx !== null && !state.gameMode && !state.isRecording) {
        if (e.code === "Space" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
          if (tag === "BUTTON" || tag === "A" || tag === "SUMMARY") return;
          e.preventDefault();
          window.__BILINGO_MEDIA_CMD("play_pause");
        } else if (e.key === "ArrowRight" && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          window.__BILINGO_MEDIA_CMD("next");
        } else if (e.key === "ArrowLeft" && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          window.__BILINGO_MEDIA_CMD("prev");
        }
      }
    });

    render();
  };
})();
