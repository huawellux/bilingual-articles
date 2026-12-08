#!/usr/bin/env node
/**
 * 本地预生成 OpenAI 自然朗读 MP3（支持多角色童话广播剧音色 & 初中 lv1/lv2 分级朗读），并自动使用 ffmpeg 压制为 48kbps 单声道。
 * 默认使用 OpenAI 官方最新替代模型 gpt-realtime-2.1-mini（Realtime WebSocket API，输出 24kHz PCM16 并经 ffmpeg 压为 48kbps 单声道 MP3）；
 * 如通过 OPENAI_TTS_MODEL 指定旧版 tts-1 / gpt-4o-mini-tts，则自动回退到 /v1/audio/speech REST 接口。
 *
 * 用法：
 *   node scripts/generate-openai-audio.js --kids [--dry-run]
 *   node scripts/generate-openai-audio.js --kids-words [--dry-run]
 *   node scripts/generate-openai-audio.js --graded [--article 01] [--dry-run]
 *   node scripts/generate-openai-audio.js --article 01 [--dry-run]
 *   node scripts/generate-openai-audio.js --all [--dry-run]
 *   node scripts/generate-openai-audio.js --compress-existing
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFile, execFileSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");
const externalEnvPath = process.env.BILINGOREAD_ENV_FILE || path.join(os.homedir(), ".config", "bilingoread", "openai.env");

function loadExternalEnv() {
  if (!fs.existsSync(externalEnvPath)) return;
  const lines = fs.readFileSync(externalEnvPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const k = line.slice(0, eq).trim();
    let v = line.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (k && v && !process.env[k]) process.env[k] = v;
  }
}
loadExternalEnv();

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const isForce = args.includes("--force");
const doKids = args.includes("--kids");
const doKidsWords = args.includes("--kids-words");
const doGraded = args.includes("--graded");
const doAll = args.includes("--all");
const doCompressExisting = args.includes("--compress-existing");
const artFlagIdx = args.indexOf("--article");
const targetArticle = artFlagIdx >= 0 ? String(args[artFlagIdx + 1] || "").padStart(2, "0") : null;

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const model = process.env.OPENAI_TTS_MODEL || "gpt-realtime-2.1-mini";
const targetBitrateKbps = Number(process.env.AUDIO_BITRATE_KBPS || 48);
const REALTIME_VOICES = new Set(["alloy", "ash", "ballad", "coral", "echo", "sage", "shimmer", "verse", "marin", "cedar"]);

function isRealtimeAudioModel(modelName) {
  return /realtime/i.test(String(modelName || ""));
}

function resolveRealtimeVoice(voice) {
  const v = String(voice || "").trim().toLowerCase();
  if (REALTIME_VOICES.has(v)) return v;
  // 旧版 TTS 音色（如 nova）平滑映射到 Realtime 官方推荐高质量女声 marin
  return "marin";
}

function toRealtimeWsUrl(httpBase, modelName) {
  const wsBase = httpBase.replace(/^https:\/\//i, "wss://").replace(/^http:\/\//i, "ws://");
  return `${wsBase}/realtime?model=${encodeURIComponent(modelName)}`;
}

function resolveFfmpegBin() {
  const candidates = [
    process.env.FFMPEG_BIN,
    "/Users/leo/.local/bin/ffmpeg",
    "/opt/homebrew/bin/ffmpeg",
    "/usr/local/bin/ffmpeg",
    "ffmpeg"
  ].filter(Boolean);
  for (const bin of candidates) {
    if (bin === "ffmpeg" || fs.existsSync(bin)) return bin;
  }
  return null;
}

function createFatalError(message) {
  const err = new Error(message);
  err.fatal = true;
  return err;
}

function assertFfmpegAvailable(binOverride) {
  const bin = binOverride || resolveFfmpegBin();
  if (!bin) {
    throw createFatalError("ffmpeg binary not found (checked FFMPEG_BIN, ~/.local/bin/ffmpeg, /opt/homebrew/bin/ffmpeg, /usr/local/bin/ffmpeg, PATH).");
  }
  try {
    execFileSync(bin, ["-version"], { stdio: "pipe", encoding: "utf8" });
    return bin;
  } catch (err) {
    throw createFatalError(`ffmpeg is not executable (${bin}): ${err.message}`);
  }
}

function transcodeTo48k(filePath, options = {}) {
  return new Promise((resolve, reject) => {
    const bin = options.ffmpegBin || resolveFfmpegBin();
    if (!bin) {
      return reject(createFatalError(`ffmpeg binary not found; refusing to leave uncompressed MP3: ${filePath}`));
    }
    if (!fs.existsSync(filePath)) {
      return reject(createFatalError(`Source MP3 not found for transcode: ${filePath}`));
    }
    const bitrate = Number(options.bitrateKbps || targetBitrateKbps);
    const replaceAlways = Boolean(options.replaceAlways);
    const tmpPath = filePath + ".tmp48.mp3";
    execFile(
      bin,
      ["-y", "-loglevel", "error", "-i", filePath, "-ac", "1", "-ar", "24000", "-b:a", `${bitrate}k`, tmpPath],
      (err, _stdout, stderr) => {
        if (err || !fs.existsSync(tmpPath)) {
          try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
          const detail = [err && err.message, stderr && String(stderr).trim()].filter(Boolean).join(" | ");
          return reject(createFatalError(`ffmpeg transcode failed for ${filePath}: ${detail || "output file missing"}`));
        }
        const origSize = fs.statSync(filePath).size;
        const newSize = fs.statSync(tmpPath).size;
        if (newSize <= 256) {
          try { fs.unlinkSync(tmpPath); } catch {}
          return reject(createFatalError(`ffmpeg transcode produced invalid/empty MP3 (${newSize} bytes) for ${filePath}`));
        }
        if (replaceAlways || newSize < origSize * 0.92) {
          fs.renameSync(tmpPath, filePath);
          return resolve(true);
        }
        try { fs.unlinkSync(tmpPath); } catch {}
        resolve(false);
      }
    );
  });
}

async function compressExistingMp3Files() {
  const audioRoot = path.join(rootDir, "assets/audio");
  if (!fs.existsSync(audioRoot)) return;
  const files = [];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (ent.isFile() && ent.name.endsWith(".mp3")) files.push(full);
    }
  }
  walk(audioRoot);

  let beforeBytes = 0;
  for (const f of files) beforeBytes += fs.statSync(f).size;
  console.log(`Found ${files.length} MP3 files (${(beforeBytes / 1048576).toFixed(2)} MB). Compressing to ${targetBitrateKbps}kbps mono...`);

  let cursor = 0;
  const concurrency = 8;
  async function worker() {
    while (cursor < files.length) {
      await transcodeTo48k(files[cursor++]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, files.length || 1) }, () => worker()));

  let afterBytes = 0;
  for (const f of files) afterBytes += fs.statSync(f).size;
  console.log(`Done! Audio size: ${(beforeBytes / 1048576).toFixed(2)} MB -> ${(afterBytes / 1048576).toFixed(2)} MB`);
}

function transcodePcm24kTo48kMp3(pcmBuffer, outPath, options = {}) {
  return new Promise((resolve, reject) => {
    const bin = options.ffmpegBin || resolveFfmpegBin();
    if (!bin) {
      return reject(createFatalError(`ffmpeg binary not found; cannot encode PCM to MP3: ${outPath}`));
    }
    if (!pcmBuffer || pcmBuffer.length < 480) {
      return reject(new Error(`Realtime API returned empty/too-short PCM audio (${pcmBuffer ? pcmBuffer.length : 0} bytes)`));
    }
    const bitrate = Number(options.bitrateKbps || targetBitrateKbps);
    const tmpPath = outPath + ".tmp48.mp3";
    const child = execFile(
      bin,
      ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "pipe:0", "-ac", "1", "-ar", "24000", "-b:a", `${bitrate}k`, tmpPath],
      (err, _stdout, stderr) => {
        if (err || !fs.existsSync(tmpPath)) {
          try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
          const detail = [err && err.message, stderr && String(stderr).trim()].filter(Boolean).join(" | ");
          return reject(createFatalError(`ffmpeg PCM->MP3 encode failed for ${outPath}: ${detail || "output file missing"}`));
        }
        const newSize = fs.statSync(tmpPath).size;
        if (newSize <= 256) {
          try { fs.unlinkSync(tmpPath); } catch {}
          return reject(createFatalError(`ffmpeg PCM->MP3 produced invalid/empty MP3 (${newSize} bytes) for ${outPath}`));
        }
        fs.renameSync(tmpPath, outPath);
        resolve(newSize);
      }
    );
    child.stdin.on("error", () => {});
    child.stdin.end(pcmBuffer);
  });
}

function synthesizePcmViaRealtime({ text, voice, instructions }) {
  return new Promise((resolve, reject) => {
    if (typeof WebSocket !== "function") {
      return reject(createFatalError("Node.js global WebSocket is unavailable (requires Node 22+)."));
    }
    const wsUrl = toRealtimeWsUrl(baseUrl, model);
    const rtVoice = resolveRealtimeVoice(voice);
    const fullInstructions = [
      "You are a strict verbatim audiobook narrator.",
      "Read the user's text aloud word for word in English. Do NOT add greetings, explanations, commentary, translations, or extra words. Do NOT skip or alter any words.",
      instructions || ""
    ].filter(Boolean).join(" ");

    const ws = new WebSocket(wsUrl, {
      headers: {
        Authorization: `Bearer ${apiKey}`
      }
    });

    const pcmChunks = [];
    let settled = false;
    let promptSent = false;
    const timeoutMs = Number(process.env.OPENAI_REALTIME_TIMEOUT_MS || 90000);
    const timer = setTimeout(() => {
      finishError(new Error(`OpenAI Realtime TTS timed out after ${timeoutMs}ms`));
    }, timeoutMs);

    function cleanup() {
      clearTimeout(timer);
      try {
        if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
          ws.close(1000);
        }
      } catch {}
    }

    function finishOk() {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(Buffer.concat(pcmChunks));
    }

    function finishError(err) {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    }

    ws.addEventListener("error", (ev) => {
      const msg = (ev && (ev.message || (ev.error && ev.error.message))) || "WebSocket connection error";
      finishError(new Error(`OpenAI Realtime WebSocket error: ${msg}`));
    });

    ws.addEventListener("close", (ev) => {
      if (!settled) {
        finishError(new Error(`OpenAI Realtime WebSocket closed unexpectedly (code=${ev.code}, reason=${ev.reason || "none"})`));
      }
    });

    ws.addEventListener("message", (ev) => {
      let event;
      try {
        event = JSON.parse(typeof ev.data === "string" ? ev.data : Buffer.from(ev.data).toString("utf8"));
      } catch {
        return;
      }

      if (event.type === "error") {
        const msg = event.error?.message || JSON.stringify(event.error || event).slice(0, 300);
        const code = event.error?.code || "";
        const err = new Error(`OpenAI Realtime error${code ? ` (${code})` : ""}: ${msg}`);
        if (/invalid_api_key|authentication|insufficient_quota|model_not_found/i.test(`${code} ${msg}`)) {
          err.fatal = true;
        }
        return finishError(err);
      }

      if (event.type === "session.created") {
        ws.send(JSON.stringify({
          type: "session.update",
          session: {
            type: "realtime",
            model,
            output_modalities: ["audio"],
            audio: {
              output: {
                format: { type: "audio/pcm", rate: 24000 },
                voice: rtVoice
              }
            },
            instructions: fullInstructions
          }
        }));
        return;
      }

      if (event.type === "session.updated" && !promptSent) {
        promptSent = true;
        ws.send(JSON.stringify({
          type: "conversation.item.create",
          item: {
            type: "message",
            role: "user",
            content: [
              {
                type: "input_text",
                text: `Read the following text aloud verbatim without adding or removing anything:\n\n${text}`
              }
            ]
          }
        }));
        ws.send(JSON.stringify({
          type: "response.create",
          response: {
            output_modalities: ["audio"]
          }
        }));
        return;
      }

      if (event.type === "response.output_audio.delta" || event.type === "response.audio.delta") {
        if (event.delta) {
          pcmChunks.push(Buffer.from(event.delta, "base64"));
        }
        return;
      }

      if (event.type === "response.done") {
        const status = event.response?.status;
        if (status && status !== "completed") {
          const detail = event.response?.status_details ? JSON.stringify(event.response.status_details).slice(0, 260) : status;
          return finishError(new Error(`OpenAI Realtime response not completed (${status}): ${detail}`));
        }
        return finishOk();
      }
    });
  });
}

async function synthesizeMp3({ text, outPath, voice, instructions }) {
  if (!isForce && fs.existsSync(outPath) && fs.statSync(outPath).size > 400) {
    return { skipped: true, bytes: fs.statSync(outPath).size };
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  let lastErr;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      if (isRealtimeAudioModel(model)) {
        const pcmBuf = await synthesizePcmViaRealtime({ text, voice, instructions });
        const bytes = await transcodePcm24kTo48kMp3(pcmBuf, outPath);
        return { skipped: false, bytes };
      }

      const body = {
        model,
        voice,
        input: text,
        response_format: "mp3"
      };
      if (model.includes("gpt-4o-mini-tts") && instructions) {
        body.instructions = instructions;
      }

      const res = await fetch(`${baseUrl}/audio/speech`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        if ((res.status === 429 || res.status >= 500) && attempt < 4) {
          await new Promise((r) => setTimeout(r, 1500 * attempt));
          continue;
        }
        throw new Error(`OpenAI TTS HTTP ${res.status}: ${errText.slice(0, 300)}`);
      }

      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(outPath, buf);
      try {
        await transcodeTo48k(outPath, { replaceAlways: true });
      } catch (transcodeErr) {
        // 转码失败时清理未压缩原文件，避免未压缩 MP3 被后续同步至 R2
        try { if (fs.existsSync(outPath)) fs.unlinkSync(outPath); } catch {}
        throw transcodeErr;
      }
      return { skipped: false, bytes: fs.statSync(outPath).size };
    } catch (err) {
      if (err && err.fatal) throw err;
      lastErr = err;
      if (attempt < 4) await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  throw lastErr;
}

async function runTasks(tasks) {
  const totalChars = tasks.reduce((sum, t) => sum + t.text.length, 0);
  const estUsd = (totalChars / 1000) * 0.015;
  const estMb = (totalChars / 15) * ((targetBitrateKbps * 1000) / 8) / (1024 * 1024);

  console.log(`Audio model: ${model} (${isRealtimeAudioModel(model) ? "Realtime WebSocket API" : "Speech REST API"})`);
  console.log(`Planned tasks: ${tasks.length} clips | Total chars: ${totalChars.toLocaleString()} | Est. cost: ~$${estUsd.toFixed(2)} | Est. new size (@${targetBitrateKbps}kbps): ~${estMb.toFixed(1)} MB`);
  if (isDryRun || tasks.length === 0) return;

  let done = 0;
  let skipped = 0;
  let totalBytes = 0;
  const defaultConcurrency = isRealtimeAudioModel(model) ? 3 : 6;
  const concurrency = Math.max(1, Number(process.env.OPENAI_CONCURRENCY || defaultConcurrency));
  let cursor = 0;

  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++;
      const t = tasks[idx];
      const r = await synthesizeMp3(t);
      done++;
      if (r.skipped) skipped++;
      totalBytes += r.bytes;
      if (done % 25 === 0 || done === tasks.length) {
        console.log(`Progress: ${done}/${tasks.length} (skipped existing: ${skipped}, total size: ${(totalBytes / 1048576).toFixed(2)} MB)`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker()));
  console.log("Audio synthesis batch completed!");
}

function getKidsVoiceInstruction(voice, speaker) {
  if (voice === "shimmer") {
    return `Act as a cute, curious, lively little woodland character (${speaker || "little friend"}) in a children's audiobook. Speak clearly, expressively, and slightly slowly so a 5-year-old can understand every word.`;
  }
  if (voice === "ash") {
    return `Act as a playful, energetic, cheerful little animal character (${speaker || "playful friend"}) in a children's picture book drama. Speak with fun emotion, clear articulation, and child-friendly pacing.`;
  }
  if (voice === "ballad") {
    return `Act as a warm, gentle, kind-hearted big bear or wise grandpa character (${speaker || "gentle elder"}) in a bedtime storybook. Speak clearly, warmly, and unhurriedly for a 5-6 year old listener.`;
  }
  return "Speak warmly, cheerfully, clearly, and slightly slowly like a friendly kindergarten teacher reading an expressive bedtime picture book to a 5-year-old child.";
}

async function main() {
  if (!doKids && !doKidsWords && !doGraded && !doAll && !targetArticle && !doCompressExisting) {
    console.log("Usage:");
    console.log("  node scripts/generate-openai-audio.js --kids [--dry-run]");
    console.log("  node scripts/generate-openai-audio.js --kids-words [--dry-run]");
    console.log("  node scripts/generate-openai-audio.js --graded [--article 01]");
    console.log("  node scripts/generate-openai-audio.js --article 01 [--dry-run]");
    console.log("  node scripts/generate-openai-audio.js --all [--dry-run]");
    console.log("  node scripts/generate-openai-audio.js --compress-existing");
    process.exit(0);
  }

  if (!isDryRun && !doCompressExisting && !apiKey) {
    console.error(`ERROR: Please set OPENAI_API_KEY in ${externalEnvPath} (chmod 600) or environment.`);
    process.exit(1);
  }

  if (!isDryRun) {
    assertFfmpegAvailable();
  }

  if (doCompressExisting) {
    await compressExistingMp3Files();
    return;
  }

  const tasks = [];

  if (doKids) {
    const stories = JSON.parse(fs.readFileSync(path.join(dataDir, "kids-stories.json"), "utf8"));
    const defaultVoice = process.env.OPENAI_TTS_VOICE || "coral";
    for (const s of stories) {
      s.sentences.forEach((sent, idx) => {
        const v = sent.voice || defaultVoice;
        tasks.push({
          text: sent.en,
          outPath: path.join(rootDir, s.audioDir, `s${idx}.mp3`),
          voice: v,
          instructions: getKidsVoiceInstruction(v, sent.speaker)
        });
      });
      // 若有剧情小侦探问题音频，也一并生成！
      if (s.storyQuiz && s.storyQuiz.qEn) {
        tasks.push({
          text: s.storyQuiz.qEn,
          outPath: path.join(rootDir, s.audioDir, "quiz.mp3"),
          voice: "coral",
          instructions: "Ask this fun storybook comprehension question warmly, clearly, and encouragingly to a 6-year-old child."
        });
      }
    }
  }

  if (doKids || doKidsWords) {
    const stories = JSON.parse(fs.readFileSync(path.join(dataDir, "kids-stories.json"), "utf8"));
    const voice = "coral";
    const wordInstructions = "Pronounce this single English word warmly, clearly, and slightly slowly with crisp American phonics articulation for a 5-year-old child.";
    const seenWords = new Set();
    const addWordTask = (raw) => {
      const clean = String(raw || "").replace(/’/g, "'").replace(/'s$/i, "").replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "").toLowerCase();
      if (!clean || seenWords.has(clean)) return;
      seenWords.add(clean);
      tasks.push({
        text: clean,
        outPath: path.join(rootDir, "assets/audio/kids/words", `${clean}.mp3`),
        voice,
        instructions: wordInstructions
      });
    };

    for (const s of stories) {
      for (const w of s.words || []) addWordTask(w.word);
      if (s.phonics && Array.isArray(s.phonics.rhymingWords)) {
        for (const rw of s.phonics.rhymingWords) addWordTask(rw);
      }
      for (const sent of s.sentences || []) {
        const toks = String(sent.en || "").match(/[A-Za-z][A-Za-z’'-]*/g) || [];
        for (const tok of toks) addWordTask(tok);
      }
    }

    const cheerInstructions = "Speak with warm excitement and encouragement like a cheerful kindergarten teacher praising a 5-year-old child.";
    for (const [slug, phrase] of [
      ["awesome", "Awesome! You got it!"],
      ["sticker", "Yay! Great job! You unlocked a shiny new sticker!"],
      ["try-again", "Almost! Listen one more time, you can do it!"]
    ]) {
      tasks.push({
        text: phrase,
        outPath: path.join(rootDir, "assets/audio/kids/sfx", `${slug}.mp3`),
        voice,
        instructions: cheerInstructions
      });
    }
  }

  if (doAll || targetArticle || doGraded) {
    const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"));
    const selected = (doAll || (doGraded && !targetArticle)) ? catalog : catalog.filter((c) => c.num === targetArticle);
    const voice = process.env.OPENAI_TTS_VOICE || (isRealtimeAudioModel(model) ? "marin" : "nova");

    for (const entry of selected) {
      const dataPath = path.join(dataDir, entry.dataFile);
      const doc = JSON.parse(fs.readFileSync(dataPath, "utf8"));

      // 原版长文音频（除非只指定了 --graded）
      if (!doGraded) {
        const audioDir = `assets/audio/${doc.num}`;
        doc.P.forEach((row, idx) => {
          if (row[0] === "img") return;
          const text = String(row[1] || "").trim();
          if (!text) return;
          tasks.push({
            text,
            outPath: path.join(rootDir, audioDir, `p${String(idx).padStart(3, "0")}.mp3`),
            voice,
            instructions: "Speak clearly and naturally like a thoughtful English podcast host with crisp pronunciation and gentle pacing suitable for English learners."
          });
        });
        if (!isDryRun) doc.audioDir = audioDir;
      }

      // 分级阶梯版音频（lv1 初一慢速清晰导读 + lv2 初三自然进阶导读）
      if (doc.LEVELS) {
        if (doc.LEVELS.lv1 && Array.isArray(doc.LEVELS.lv1.P)) {
          const lv1Dir = doc.LEVELS.lv1.audioDir || `assets/audio/${doc.num}-lv1`;
          doc.LEVELS.lv1.audioDir = lv1Dir;
          doc.LEVELS.lv1.P.forEach((row, idx) => {
            const text = String(row[1] || "").trim();
            if (!text) return;
            tasks.push({
              text,
              outPath: path.join(rootDir, lv1Dir, `p${String(idx).padStart(3, "0")}.mp3`),
              voice,
              instructions: "Speak clearly, warmly, and at an unhurried, beginner-friendly pace with crisp American articulation for a 7th-grade English learner."
            });
          });
        }
        if (doc.LEVELS.lv2 && Array.isArray(doc.LEVELS.lv2.P)) {
          const lv2Dir = doc.LEVELS.lv2.audioDir || `assets/audio/${doc.num}-lv2`;
          doc.LEVELS.lv2.audioDir = lv2Dir;
          doc.LEVELS.lv2.P.forEach((row, idx) => {
            const text = String(row[1] || "").trim();
            if (!text) return;
            tasks.push({
              text,
              outPath: path.join(rootDir, lv2Dir, `p${String(idx).padStart(3, "0")}.mp3`),
              voice,
              instructions: "Speak clearly and naturally like an engaging English teacher/podcast host at a moderate, comfortable pace for intermediate teen learners."
            });
          });
        }
      }

      if (!isDryRun) {
        fs.writeFileSync(dataPath, JSON.stringify(doc, null, 2), "utf8");
      }
    }
  }

  await runTasks(tasks);
}

module.exports = {
  resolveFfmpegBin,
  assertFfmpegAvailable,
  transcodeTo48k,
  transcodePcm24kTo48kMp3,
  isRealtimeAudioModel,
  resolveRealtimeVoice,
  synthesizeMp3
};

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
