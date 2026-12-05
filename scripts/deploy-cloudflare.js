#!/usr/bin/env node
/**
 * 一键云端双通道自动发布脚本：
 * 1. 先执行 scripts/sync-r2-audio.js（自动用 refresh_token 静默续期 OAuth，并将新增音频增量同步至 Cloudflare R2 -> https://audio.bilingoread.tech）；
 * 2. 紧接着执行 wrangler pages deploy 将轻量网页与插画包（已排除 assets/audio）秒级发布至 https://bilingoread.tech/。
 */

const { execFileSync } = require("child_process");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");

console.log("=== Step 1/2: Syncing incremental audio to Cloudflare R2 (audio.bilingoread.tech) ===");
execFileSync(process.execPath, [path.join(__dirname, "sync-r2-audio.js")], { stdio: "inherit", cwd: rootDir });

console.log("\n=== Step 2/2: Deploying slimmed HTML/JS/CSS site to Cloudflare Pages (bilingoread.tech) ===");
execFileSync(
  "npx",
  ["--yes", "wrangler", "pages", "deploy", rootDir, "--project-name=bilingoread", "--branch=main", "--profile=bilingoread-pages"],
  { stdio: "inherit", cwd: rootDir }
);
