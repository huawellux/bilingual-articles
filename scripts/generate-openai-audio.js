#!/usr/bin/env node
/**
 * 本地预生成 OpenAI 自然朗读 MP3（前端零 API Key 暴露），并自动使用 ffmpeg 压缩为 48kbps 单声道播客黄金码率。
 *
 * 用法：
 *   node scripts/generate-openai-audio.js --kids [--dry-run]
 *   node scripts/generate-openai-audio.js --kids-words [--dry-run]
 *   node scripts/generate-openai-audio.js --article 01 [--dry-run]
 *   node scripts/generate-openai-audio.js --all [--dry-run]
 *   node scripts/generate-openai-audio.js --compress-existing
 */

const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

// 自动读取本地 .env.local（已被 .gitignore 忽略，绝不打印密钥值）
function loadLocalEnv() {
  const envPath = path.join(rootDir, ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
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
loadLocalEnv();

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const isForce = args.includes("--force");
const doKids = args.includes("--kids");
const doKidsWords = args.includes("--kids-words");
const doAll = args.includes("--all");
const doCompressExisting = args.includes("--compress-existing");
const artFlagIdx = args.indexOf("--article");
const targetArticle = artFlagIdx >= 0 ? String(args[artFlagIdx + 1] || "").padStart(2, "0") : null;

if (!doKids && !doKidsWords && !doAll && !targetArticle && !doCompressExisting) {
  console.log("Usage:");
  console.log("  node scripts/generate-openai-audio.js --kids [--dry-run]");
  console.log("  node scripts/generate-openai-audio.js --kids-words [--dry-run]");
  console.log("  node scripts/generate-openai-audio.js --article 01 [--dry-run]");
  console.log("  node scripts/generate-openai-audio.js --all [--dry-run]");
  console.log("  node scripts/generate-openai-audio.js --compress-existing");
  process.exit(0);
}

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts";
const targetBitrateKbps = Number(process.env.AUDIO_BITRATE_KBPS || 48);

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
const ffmpegBin = resolveFfmpegBin();

function transcodeTo48k(filePath) {
  return new Promise((resolve) => {
    if (!ffmpegBin || !fs.existsSync(filePath)) return resolve(false);
    const tmpPath = filePath + ".tmp48.mp3";
    execFile(
      ffmpegBin,
      ["-y", "-loglevel", "error", "-i", filePath, "-ac", "1", "-ar", "24000", "-b:a", `${targetBitrateKbps}k`, tmpPath],
      (err) => {
        if (err || !fs.existsSync(tmpPath)) {
          try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
          return resolve(false);
        }
        const origSize = fs.statSync(filePath).size;
        const newSize = fs.statSync(tmpPath).size;
        if (newSize > 256 && newSize < origSize * 0.92) {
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
  if (!fs.existsSync(audioRoot)) {
    console.log("No assets/audio directory found.");
    return;
  }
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
  let done = 0;
  let compressed = 0;
  const concurrency = 8;

  async function worker() {
    while (cursor < files.length) {
      const f = files[cursor++];
      const ok = await transcodeTo48k(f);
      if (ok) compressed++;
      done++;
      if (done % 200 === 0 || done === files.length) {
        console.log(`Compressed progress: ${done}/${files.length} (re-encoded: ${compressed})`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, files.length || 1) }, () => worker()));

  let afterBytes = 0;
  for (const f of files) afterBytes += fs.statSync(f).size;
  const savedPct = beforeBytes ? (((beforeBytes - afterBytes) / beforeBytes) * 100).toFixed(1) : "0.0";
  console.log(`Done! Audio size: ${(beforeBytes / 1048576).toFixed(2)} MB -> ${(afterBytes / 1048576).toFixed(2)} MB (saved ${savedPct}%)`);
}

if (!isDryRun && !doCompressExisting && !apiKey) {
  console.error("ERROR: Please set OPENAI_API_KEY in .env.local or environment before running.");
  process.exit(1);
}

async function synthesizeMp3({ text, outPath, voice, instructions }) {
  if (!isForce && fs.existsSync(outPath) && fs.statSync(outPath).size > 400) {
    return { skipped: true, bytes: fs.statSync(outPath).size };
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const body = {
    model,
    voice,
    input: text,
    response_format: "mp3"
  };
  if (model.includes("gpt-4o-mini-tts") && instructions) {
    body.instructions = instructions;
  }

  let lastErr;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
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
      await transcodeTo48k(outPath);
      return { skipped: false, bytes: fs.statSync(outPath).size };
    } catch (err) {
      lastErr = err;
      if (attempt < 4) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastErr;
}

async function runTasks(tasks) {
  const totalChars = tasks.reduce((sum, t) => sum + t.text.length, 0);
  const estUsd = (totalChars / 1000) * 0.015;
  const estMb = (totalChars / 15) * ((targetBitrateKbps * 1000) / 8) / (1024 * 1024);

  console.log(`Planned tasks: ${tasks.length} clips | Total chars: ${totalChars.toLocaleString()} | Est. cost: ~$${estUsd.toFixed(2)} | Est. size (@${targetBitrateKbps}kbps): ~${estMb.toFixed(1)} MB`);
  if (isDryRun) {
    console.log("[DRY RUN] No API calls were made.");
    return;
  }

  let done = 0;
  let skipped = 0;
  let totalBytes = 0;
  const concurrency = Math.max(1, Number(process.env.OPENAI_CONCURRENCY || 6));
  let cursor = 0;

  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++;
      const t = tasks[idx];
      const r = await synthesizeMp3(t);
      done++;
      if (r.skipped) skipped++;
      totalBytes += r.bytes;
      if (done % 15 === 0 || done === tasks.length) {
        console.log(`Progress: ${done}/${tasks.length} (skipped: ${skipped}, size so far: ${(totalBytes / 1048576).toFixed(2)} MB)`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length || 1) }, () => worker()));
  console.log("All audio files generated successfully!");
}

async function main() {
  if (doCompressExisting) {
    await compressExistingMp3Files();
    return;
  }

  const tasks = [];

  if (doKids) {
    const stories = JSON.parse(fs.readFileSync(path.join(dataDir, "kids-stories.json"), "utf8"));
    const voice = process.env.OPENAI_TTS_VOICE || "coral";
    const instructions = "Speak warmly, cheerfully, clearly, and slightly slowly like a friendly kindergarten teacher reading a bedtime picture book to a 5-year-old child.";
    for (const s of stories) {
      s.sentences.forEach((sent, idx) => {
        tasks.push({
          text: sent.en,
          outPath: path.join(rootDir, s.audioDir, `s${idx}.mp3`),
          voice,
          instructions
        });
      });
    }
  }

  if (doKids || doKidsWords) {
    const stories = JSON.parse(fs.readFileSync(path.join(dataDir, "kids-stories.json"), "utf8"));
    const voice = process.env.OPENAI_TTS_VOICE || "coral";
    const wordInstructions = "Pronounce this single English word warmly, clearly, and slightly slowly with natural American pronunciation for a 5-year-old child.";
    const seenWords = new Set();
    for (const s of stories) {
      for (const w of s.words || []) {
        const clean = String(w.word || "").trim().toLowerCase();
        if (!clean || seenWords.has(clean)) continue;
        seenWords.add(clean);
        tasks.push({
          text: clean,
          outPath: path.join(rootDir, "assets/audio/kids/words", `${clean}.mp3`),
          voice,
          instructions: wordInstructions
        });
      }
      // 同时覆盖童话馆句子中的所有单词，让小朋友点任意词都是同一个幼师声音
      for (const sent of s.sentences || []) {
        const toks = String(sent.en || "").match(/[A-Za-z][A-Za-z’'-]*/g) || [];
        for (const raw of toks) {
          const clean = raw.replace(/[’']s$/i, "").toLowerCase();
          if (!clean || seenWords.has(clean)) continue;
          seenWords.add(clean);
          tasks.push({
            text: clean,
            outPath: path.join(rootDir, "assets/audio/kids/words", `${clean}.mp3`),
            voice,
            instructions: wordInstructions
          });
        }
      }
    }
    // 幼师互动表扬语音
    const cheerInstructions = "Speak with warm excitement and encouragement like a cheerful kindergarten teacher praising a 5-year-old child.";
    const sfxList = [
      ["awesome", "Awesome! You got it!"],
      ["sticker", "Yay! Great job! You unlocked a shiny new sticker!"],
      ["try-again", "Almost! Listen one more time, you can do it!"]
    ];
    for (const [slug, phrase] of sfxList) {
      tasks.push({
        text: phrase,
        outPath: path.join(rootDir, "assets/audio/kids/sfx", `${slug}.mp3`),
        voice,
        instructions: cheerInstructions
      });
    }
  }

  if (doAll || targetArticle) {
    const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"));
    const selected = doAll ? catalog : catalog.filter((c) => c.num === targetArticle);
    if (!selected.length) {
      console.error("Article not found in catalog:", targetArticle);
      process.exit(1);
    }
    const voice = process.env.OPENAI_TTS_VOICE || "nova";
    const instructions = "Speak clearly and naturally like a thoughtful English podcast host with crisp pronunciation and gentle pacing suitable for English learners.";
    for (const entry of selected) {
      const dataPath = path.join(dataDir, entry.dataFile);
      const doc = JSON.parse(fs.readFileSync(dataPath, "utf8"));
      const audioDir = `assets/audio/${doc.num}`;
      doc.P.forEach((row, idx) => {
        if (row[0] === "img") return;
        const text = String(row[1] || "").trim();
        if (!text) return;
        tasks.push({
          text,
          outPath: path.join(rootDir, audioDir, `p${String(idx).padStart(3, "0")}.mp3`),
          voice,
          instructions
        });
      });
      if (!isDryRun) {
        doc.audioDir = audioDir;
        fs.writeFileSync(dataPath, JSON.stringify(doc, null, 2), "utf8");
      }
    }
  }

  await runTasks(tasks);

  if (!isDryRun && (doAll || targetArticle)) {
    console.log("Rebuilding HTML site with updated audioDir references...");
    require("./build-site.js");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
