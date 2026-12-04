(function () {
  "use strict";

  const KIDS_PROGRESS_KEY = "bilingual_kids_stickers_v1";
  const BAD_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|hysterical|deranged|pipe organ|princess)/i;
  const GOOD_VOICES = [
    /^samantha$/i,
    /google us english/i,
    /microsoft (aria|jenny|ana).*online|natural/i,
    /^(ava|allison|nicky|karen|zoe|alex)\b/i,
    /enhanced|premium|natural/i
  ];

  function loadStickers() {
    try {
      const obj = JSON.parse(localStorage.getItem(KIDS_PROGRESS_KEY) || "{}");
      return obj && typeof obj === "object" ? obj : {};
    } catch {
      return {};
    }
  }
  function saveSticker(storyId) {
    try {
      const obj = loadStickers();
      obj[storyId] = Date.now();
      localStorage.setItem(KIDS_PROGRESS_KEY, JSON.stringify(obj));
    } catch {}
  }

  let curAudio = null;
  function stopAllAudio() {
    if (curAudio) {
      try { curAudio.pause(); curAudio.currentTime = 0; } catch {}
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
      u.pitch = 1.08; // slightly warmer & brighter for 5-6 year olds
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

  // Try pre-generated OpenAI MP3 first; gracefully fall back to natural warm TTS / Youdao word audio
  function playAudioOrFallback(mp3Url, fallbackText, isSingleWord, onEnd) {
    stopAllAudio();
    const playFallback = () => {
      if (isSingleWord && typeof Audio !== "undefined") {
        const yUrl = "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(fallbackText) + "&type=2";
        const a = new Audio(yUrl);
        a.playbackRate = 0.92;
        curAudio = a;
        a.onended = () => { if (onEnd) onEnd(); };
        a.onerror = () => speakKidsTTS(fallbackText, 0.82, onEnd);
        const p = a.play();
        if (p && p.catch) p.catch(() => speakKidsTTS(fallbackText, 0.82, onEnd));
      } else {
        speakKidsTTS(fallbackText, 0.84, onEnd);
      }
    };

    if (!mp3Url || typeof Audio === "undefined") {
      playFallback();
      return;
    }
    const a = new Audio(mp3Url);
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

    const state = {
      storyIdx: null, // null = bookshelf, number = reading story
      pageIdx: 0,
      autoPlaying: false,
      showParent: false,
      showZh: false,
      gameMode: false,
      gameRound: 0,
      gameQuestions: [],
      gameFeedback: "",
      gameResult: null, // null | "right" | "wrong"
      gamePickedWord: null,
      gameDone: false
    };

    let autoTimer = 0;
    let playSeq = 0;

    function stopAuto() {
      playSeq += 1;
      clearTimeout(autoTimer);
      autoTimer = 0;
      state.autoPlaying = false;
      stopAllAudio();
    }

    // Check which optional AI illustrations exist (gracefully falls back to emoji card if not yet generated)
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
      const mp3 = story.audioDir ? story.audioDir + "/s" + idx + ".mp3" : "";
      playAudioOrFallback(mp3, s.en, false, onEnd);
    }

    function startAutoPlay(story) {
      stopAuto();
      state.autoPlaying = true;
      const mySeq = playSeq;
      render();

      function step(idx) {
        if (mySeq !== playSeq) return;
        if (idx >= story.sentences.length) {
          state.autoPlaying = false;
          render();
          return;
        }
        state.pageIdx = idx;
        render();
        playCurrentSentence(story, idx, () => {
          if (mySeq !== playSeq) return;
          autoTimer = setTimeout(() => step(idx + 1), 900);
        });
      }
      step(state.pageIdx >= story.sentences.length - 1 ? 0 : state.pageIdx);
    }

    function openStory(idx) {
      stopAuto();
      state.storyIdx = idx;
      state.pageIdx = 0;
      state.gameMode = false;
      state.gameDone = false;
      state.showZh = false;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      playCurrentSentence(STORIES[idx], 0);
    }

    function startGame(story) {
      stopAuto();
      const words = story.words.slice();
      // Pick 3 distinct target words for 3 fun rounds
      for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
      }
      const rounds = words.slice(0, 3).map((target) => {
        const others = story.words.filter((w) => w.word !== target.word).slice(0, 2);
        const choices = [target, ...others];
        for (let i = choices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [choices[i], choices[j]] = [choices[j], choices[i]];
        }
        return { target, choices };
      });

      state.gameMode = true;
      state.gameRound = 0;
      state.gameQuestions = rounds;
      state.gameFeedback = "";
      state.gameResult = null;
      state.gamePickedWord = null;
      state.gameDone = false;
      render();
      playAudioOrFallback("", rounds[0].target.word, true);
    }

    function renderBookshelf(root) {
      const stickers = loadStickers();
      const earnedCount = STORIES.filter((s) => !!stickers[s.id]).length;

      const top = el("div", { className: "k-top" },
        el("a", { className: "k-pill", href: "index.html" }, "← 切换回成人/青少年精读馆"),
        el("span", { className: "k-pill", style: { background: "#fef9c3", cursor: "default" } },
          "⭐ 已集齐 " + earnedCount + " / " + STORIES.length + " 枚故事贴纸"
        )
      );

      const hero = el("section", { className: "k-hero" },
        el("h1", null, "🧸 5–6 岁亲子英语童话馆"),
        el("p", null, "12 个超萌小动物英文故事，与成人馆 12 篇主题一一呼应！每篇 6 句短句 + 点词发声 + 听音找图小游戏 + 家长伴读小抄。"),
        el("div", { className: "sticker-wall" },
          STORIES.map((s) =>
            el("span", { className: "sticker-chip" + (stickers[s.id] ? "" : " locked") },
              s.sticker + " " + s.stickerName
            )
          )
        )
      );

      const grid = el("div", { className: "k-grid" },
        STORIES.map((s, idx) => {
          const done = !!stickers[s.id];
          const art = buildArtNode(s, false);
          if (done) art.appendChild(el("span", { className: "k-done-badge" }, s.sticker + " 已集贴纸"));
          return el("article", { className: "k-card", onClick: () => openStory(idx) },
            art,
            el("div", { className: "k-card-body" },
              el("div", { className: "k-card-num", style: { color: s.accent } }, "故事 " + s.num + " · 6 句启蒙"),
              el("div", { className: "k-card-en" }, s.titleEn),
              el("div", { className: "k-card-zh" }, s.titleZh),
              el("div", { className: "k-word-pills" },
                s.words.map((w) => el("span", { className: "k-word-pill" }, w.emoji + " " + w.word))
              )
            )
          );
        })
      );

      root.appendChild(el("div", { className: "k-wrap" }, top, hero, grid));
    }

    function renderGame(root, story) {
      const top = el("div", { className: "k-top" },
        el("button", { type: "button", className: "k-pill", onClick: () => { state.gameMode = false; render(); } }, "← 返回故事书"),
        el("span", { className: "k-pill", style: { background: "#fef9c3", cursor: "default" } },
          "🎮 听音找图 · 第 " + Math.min(state.gameRound + 1, 3) + " / 3 关"
        )
      );

      let box;
      if (state.gameDone) {
        box = el("div", { className: "game-box" },
          el("div", { style: { fontSize: "76px", marginBottom: "8px" } }, story.sticker),
          el("h2", { style: { fontSize: "28px", margin: "0 0 8px", color: "#15803d" } }, "🎉 太棒啦！获得新贴纸！"),
          el("p", { style: { fontSize: "17px", color: "#4b5563", margin: "0 0 20px" } },
            "解锁【" + story.sticker + " " + story.stickerName + "】！今天学会了 " + story.words.map((w) => w.word).join(" / ") + "！"
          ),
          el("div", { style: { display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" } },
            el("button", {
              type: "button", className: "k-big-btn",
              style: { background: story.accent, color: "#fff" },
              onClick: () => {
                const nextIdx = (state.storyIdx + 1) % STORIES.length;
                openStory(nextIdx);
              }
            }, "下一篇故事 →"),
            el("button", {
              type: "button", className: "k-big-btn",
              style: { background: "#fef3c7", color: "#92400e" },
              onClick: () => { state.storyIdx = null; state.gameMode = false; render(); }
            }, "看看我的贴纸墙 ⭐")
          )
        );
      } else {
        const q = state.gameQuestions[state.gameRound];
        box = el("div", { className: "game-box" },
          el("h2", { style: { fontSize: "24px", margin: "0 0 10px", color: "#78350f" } }, "👂 听一听，哪一张是这个单词？"),
          el("button", {
            type: "button", className: "k-big-btn",
            style: { background: story.accent, color: "#fff", fontSize: "18px", padding: "14px 28px" },
            onClick: () => playAudioOrFallback("", q.target.word, true)
          }, "🔊 再听一遍声音"),
          state.gameFeedback && el("div", {
            style: {
              marginTop: "12px", fontSize: "18px", fontWeight: "800",
              color: state.gameResult === "right" ? "#16a34a" : "#ea580c"
            }
          }, state.gameFeedback),
          el("div", { className: "game-choices" },
            q.choices.map((ch) => {
              const cls = "game-choice" + (
                state.gamePickedWord === ch.word
                  ? (state.gameResult === "right" ? " right" : " wrong")
                  : ""
              );
              return el("button", {
                type: "button",
                className: cls,
                onClick: () => {
                  if (state.gameResult === "right") return;
                  state.gamePickedWord = ch.word;
                  if (ch.word === q.target.word) {
                    state.gameResult = "right";
                    state.gameFeedback = "🎉 答对啦！Awesome! It's " + ch.word + "!";
                    render();
                    speakKidsTTS("Awesome! " + ch.word + "!", 0.92, () => {
                      setTimeout(() => {
                        if (state.gameRound + 1 >= state.gameQuestions.length) {
                          saveSticker(story.id);
                          state.gameDone = true;
                          render();
                          speakKidsTTS("Great job! You got a new sticker!", 0.9);
                        } else {
                          state.gameRound += 1;
                          state.gameResult = null;
                          state.gamePickedWord = null;
                          state.gameFeedback = "";
                          render();
                          playAudioOrFallback("", state.gameQuestions[state.gameRound].target.word, true);
                        }
                      }, 450);
                    });
                  } else {
                    state.gameResult = "wrong";
                    state.gameFeedback = "再听一遍试一试哦，你一定可以的！💪";
                    render();
                    playAudioOrFallback("", q.target.word, true);
                  }
                }
              },
                el("div", { style: { fontSize: "58px", lineHeight: "1.2" } }, ch.emoji),
                el("div", { style: { fontSize: "19px", fontWeight: "800", marginTop: "6px", color: "#1f2937" } }, ch.word),
                el("div", { style: { fontSize: "13px", color: "#6b7280", marginTop: "2px" } }, ch.zh)
              );
            })
          )
        );
      }

      root.appendChild(el("div", { className: "k-wrap" }, top, box));
    }

    function renderStory(root, story) {
      const sent = story.sentences[state.pageIdx];
      const top = el("div", { className: "k-top" },
        el("button", { type: "button", className: "k-pill", onClick: () => { stopAuto(); state.storyIdx = null; render(); } }, "← 返回 12 篇童话书架"),
        el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
          el("button", {
            type: "button", className: "k-pill",
            style: { background: state.showZh ? "#fef3c7" : "#ffffff" },
            onClick: () => { state.showZh = !state.showZh; render(); }
          }, state.showZh ? "隐藏中文" : "显示中文"),
          el("button", {
            type: "button", className: "k-pill",
            style: { background: "#dcfce7", borderColor: "#86efac", color: "#166534" },
            onClick: () => startGame(story)
          }, "🎮 听音找图拿贴纸")
        )
      );

      // Clickable words inside the big English sentence
      const wordNodes = sent.en.split(/([A-Za-z][A-Za-z’'-]*)/).map((tok) => {
        if (!/[A-Za-z]/.test(tok)) return el("span", null, tok);
        return el("span", {
          className: "k-tap-word",
          title: "点一下大声读这个词",
          onClick: function () {
            stopAuto();
            this.classList.add("pop");
            setTimeout(() => this.classList.remove("pop"), 320);
            playAudioOrFallback("", tok.replace(/[’']s$/, ""), true);
          }
        }, tok);
      });

      const isLastPage = state.pageIdx >= story.sentences.length - 1;
      const stage = el("section", { className: "stage-card" },
        buildArtNode(story, true),
        el("div", { className: "stage-dots" },
          story.sentences.map((_, i) =>
            el("button", {
              type: "button",
              className: "stage-dot" + (i === state.pageIdx ? " active" : ""),
              style: i === state.pageIdx ? { background: story.accent } : null,
              onClick: () => { stopAuto(); state.pageIdx = i; render(); playCurrentSentence(story, i); }
            })
          )
        ),
        el("div", { style: { textAlign: "center", fontSize: "13px", fontWeight: "700", color: story.accent, marginTop: "4px" } },
          story.titleEn + " · 第 " + (state.pageIdx + 1) + " / " + story.sentences.length + " 句（点任意单词都会发声）"
        ),
        el("div", { className: "stage-sentence" }, wordNodes),
        state.showZh && el("div", { className: "stage-zh" }, sent.zh),
        el("div", { className: "stage-controls" },
          el("button", {
            type: "button", className: "k-big-btn",
            style: { background: "#f3f4f6", color: "#374151" },
            disabled: state.pageIdx === 0,
            onClick: () => { stopAuto(); state.pageIdx = Math.max(0, state.pageIdx - 1); render(); playCurrentSentence(story, state.pageIdx); }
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
            onClick: () => { if (state.autoPlaying) { stopAuto(); render(); } else startAutoPlay(story); }
          }, state.autoPlaying ? "⏹ 停止连播" : "▶ 自动讲完整故事"),
          !isLastPage
            ? el("button", {
                type: "button", className: "k-big-btn",
                style: { background: "#16a34a", color: "#ffffff" },
                onClick: () => { stopAuto(); state.pageIdx += 1; render(); playCurrentSentence(story, state.pageIdx); }
              }, "下一句 →")
            : el("button", {
                type: "button", className: "k-big-btn",
                style: { background: "#eab308", color: "#1f2937" },
                onClick: () => startGame(story)
              }, "🎮 玩游戏拿贴纸 →")
        )
      );

      // 4 picture words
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

      // Parent cheat sheet
      const parentBox = el("section", { className: "parent-box" },
        el("button", {
          type: "button", className: "parent-toggle",
          onClick: () => { state.showParent = !state.showParent; render(); }
        },
          el("span", null, "👨‍👩‍👧 家长伴读小抄（故事寓意 + 亲子英文提问 + 对应成人文章）"),
          el("span", null, state.showParent ? "收起 ▲" : "展开 ▼")
        ),
        state.showParent && el("div", { style: { marginTop: "12px", fontSize: "14px", color: "#334155", lineHeight: "1.7" } },
          el("div", { style: { marginBottom: "8px" } }, el("b", null, "💡 亲子寓意："), story.moralZh),
          el("div", { style: { marginBottom: "8px" } },
            el("b", null, "🗣️ 可以这样和孩子互动提问："),
            el("ul", { style: { margin: "4px 0 0 18px", padding: "0" } },
              story.parentTips.map((t) => el("li", null, t))
            )
          ),
          el("div", { style: { marginTop: "10px", paddingTop: "10px", borderTop: "1px solid #e2e8f0" } },
            "📚 对应成人深度长文：",
            el("a", { href: story.parentFile, style: { color: "#1d4ed8", fontWeight: "700" } }, story.parentTitle + " →")
          )
        )
      );

      root.appendChild(el("div", { className: "k-wrap" }, top, stage, wordsSection, parentBox));
    }

    function render() {
      const root = document.getElementById("kids-root");
      root.innerHTML = "";
      if (state.storyIdx === null) {
        renderBookshelf(root);
      } else if (state.gameMode) {
        renderGame(root, STORIES[state.storyIdx]);
      } else {
        renderStory(root, STORIES[state.storyIdx]);
      }
    }

    render();
  };
})();
