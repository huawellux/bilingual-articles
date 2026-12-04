#!/usr/bin/env node
/**
 * Pre-generate natural OpenAI TTS MP3 files locally (zero API key exposure in frontend!).
 *
 * Usage:
 *   OPENAI_API_KEY="sk-..." node scripts/generate-openai-audio.js --kids --dry-run
 *   OPENAI_API_KEY="sk-..." node scripts/generate-openai-audio.js --kids
 *   OPENAI_API_KEY="sk-..." node scripts/generate-openai-audio.js --article 01
 *   OPENAI_API_KEY="sk-..." node scripts/generate-openai-audio.js --all
 *
 * Optional env vars:
 *   OPENAI_BASE_URL   Custom proxy / compatible base URL (default: https://api.openai.com/v1)
 *   OPENAI_TTS_MODEL  default: gpt-4o-mini-tts (fallback: tts-1)
 *   OPENAI_TTS_VOICE  default: coral (kids) / alloy or nova (adult)
 */

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

// Auto-load local .env.local (ignored by git) without printing secret values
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
const doAll = args.includes("--all");
const artFlagIdx = args.indexOf("--article");
const targetArticle = artFlagIdx >= 0 ? String(args[artFlagIdx + 1] || "").padStart(2, "0") : null;

if (!doKids && !doAll && !targetArticle) {
  console.log("Usage:");
  console.log("  node scripts/generate-openai-audio.js --kids [--dry-run]");
  console.log("  node scripts/generate-openai-audio.js --article 01 [--dry-run]");
  console.log("  node scripts/generate-openai-audio.js --all [--dry-run]");
  process.exit(0);
}

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts";

if (!isDryRun && !apiKey) {
  console.error("ERROR: Please set OPENAI_API_KEY in your local environment before running.");
  console.error('Example: OPENAI_API_KEY="sk-..." node scripts/generate-openai-audio.js --kids');
  process.exit(1);
}

async function synthesizeMp3({ text, outPath, voice, instructions }) {
  if (!isForce && fs.existsSync(outPath) && fs.statSync(outPath).size > 512) {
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
      return { skipped: false, bytes: buf.length };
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
  // Reference estimate: tts-1 is ~$15 / 1M chars (~$0.015 per 1k chars); gpt-4o-mini-tts is similar/cheaper per minute
  const estUsd = (totalChars / 1000) * 0.015;
  const estMb = (totalChars / 15) * (64000 / 8) / (1024 * 1024); // ~15 chars/sec at 64kbps

  console.log(`Planned tasks: ${tasks.length} clips | Total chars: ${totalChars.toLocaleString()} | Est. cost: ~$${estUsd.toFixed(2)} | Est. size: ~${estMb.toFixed(1)} MB`);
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

  await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker()));
  console.log("All audio files generated successfully!");
}

async function main() {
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
