#!/usr/bin/env node
/**
 * Pre-generate warm watercolor storybook illustrations for the 5-6yo Kids Hall using OpenAI gpt-image-1.
 *
 * Usage:
 *   OPENAI_API_KEY="sk-..." node scripts/generate-kids-illustrations.js --dry-run
 *   OPENAI_API_KEY="sk-..." node scripts/generate-kids-illustrations.js --story 01
 *   OPENAI_API_KEY="sk-..." node scripts/generate-kids-illustrations.js --all
 *
 * Optional env vars:
 *   OPENAI_BASE_URL     default: https://api.openai.com/v1
 *   OPENAI_IMAGE_MODEL  default: gpt-image-1
 *   OPENAI_IMAGE_QUAL   default: medium (low | medium | high)
 */

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const stories = JSON.parse(fs.readFileSync(path.join(rootDir, "data/kids-stories.json"), "utf8"));

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const isForce = args.includes("--force");
const doAll = args.includes("--all");
const sIdx = args.indexOf("--story");
const targetNum = sIdx >= 0 ? String(args[sIdx + 1] || "").padStart(2, "0") : null;

const selected = doAll ? stories : targetNum ? stories.filter((s) => s.num === targetNum) : stories;
if (!doAll && !targetNum && !isDryRun) {
  console.log("Usage:");
  console.log("  node scripts/generate-kids-illustrations.js --dry-run");
  console.log("  node scripts/generate-kids-illustrations.js --story 01");
  console.log("  node scripts/generate-kids-illustrations.js --all");
  process.exit(0);
}

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";
const quality = process.env.OPENAI_IMAGE_QUAL || "medium";

if (!isDryRun && !apiKey) {
  console.error("ERROR: Please set OPENAI_API_KEY in your local environment before running.");
  process.exit(1);
}

async function main() {
  console.log(`Target stories: ${selected.length} | Model: ${model} | Quality: ${quality} | Size: 1536x1024`);
  if (isDryRun) {
    selected.forEach((s) => console.log(`  [${s.num}] ${s.titleEn} -> ${s.imagePath}`));
    console.log("[DRY RUN] No API calls were made.");
    return;
  }

  for (const s of selected) {
    const outPath = path.join(rootDir, s.imagePath);
    if (!isForce && fs.existsSync(outPath) && fs.statSync(outPath).size > 2048) {
      console.log(`[${s.num}] Skip existing ${s.imagePath}`);
      continue;
    }
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    console.log(`[${s.num}] Generating illustration for "${s.titleEn}"...`);
    const res = await fetch(`${baseUrl}/images/generations`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        prompt: s.imagePrompt,
        size: "1536x1024",
        quality
      })
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`OpenAI Image HTTP ${res.status}: ${errText.slice(0, 300)}`);
    }
    const data = await res.json();
    const b64 = data?.data?.[0]?.b64_json;
    const url = data?.data?.[0]?.url;
    let buf;
    if (b64) {
      buf = Buffer.from(b64, "base64");
    } else if (url) {
      const r2 = await fetch(url);
      buf = Buffer.from(await r2.arrayBuffer());
    } else {
      throw new Error("No image payload returned");
    }
    fs.writeFileSync(outPath, buf);
    console.log(`[${s.num}] Saved ${s.imagePath} (${(buf.length / 1024).toFixed(1)} KB)`);
  }
  console.log("Done generating kids storybook illustrations!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
