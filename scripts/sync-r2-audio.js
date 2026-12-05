#!/usr/bin/env node
/**
 * 增量并发同步本地 assets/audio/ 下的全部 MP3 至 Cloudflare R2 存储桶（bilingoread-audio -> https://audio.bilingoread.tech）。
 * - 自动读取本机 Wrangler OAuth 配置（若过期自动使用 refresh_token 静默续期，绝不打印密钥）；
 * - 本地维护 .r2-manifest.json（已被 .gitignore 忽略），已上传且文件大小未变的音频 0 秒跳过，仅增量上传新增/修改音频！
 *
 * 用法：
 *   node scripts/sync-r2-audio.js [--force]
 */

const fs = require("fs");
const os = require("os");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const audioRoot = path.join(rootDir, "assets/audio");
const manifestPath = path.join(rootDir, ".r2-manifest.json");

const ACCOUNT_ID = "4753944125d32351c43b2a27caa06697";
const BUCKET_NAME = "bilingoread-audio";
const WRANGLER_CLIENT_ID = "54d11594-84e4-41aa-b438-e81b8fa78ee7";

const isForce = process.argv.includes("--force");

function findWranglerToml() {
  const candidates = [
    path.join(os.homedir(), ".wrangler/config/bilingoread-pages.toml"),
    path.join(os.homedir(), ".wrangler/config/default.toml"),
    path.join(os.homedir(), "Library/Preferences/.wrangler/config/bilingoread-pages.toml"),
    path.join(os.homedir(), "Library/Preferences/.wrangler/config/default.toml")
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function getValidCloudflareToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN;
  const tomlPath = findWranglerToml();
  if (!tomlPath) throw new Error("Wrangler config not found. Run: npx wrangler login");

  const raw = fs.readFileSync(tomlPath, "utf8");
  const oauthMatch = raw.match(/oauth_token\s*=\s*"([^"]+)"/);
  const expMatch = raw.match(/expiration_time\s*=\s*"([^"]+)"/);
  const refMatch = raw.match(/refresh_token\s*=\s*"([^"]+)"/);

  if (!oauthMatch) throw new Error("No oauth_token in " + tomlPath);
  let token = oauthMatch[1];
  const expTime = expMatch ? Date.parse(expMatch[1]) : 0;

  // 若距离过期不足 3 分钟且存在 refresh_token，自动静默续期并写回 toml
  if (refMatch && expTime && Date.now() > expTime - 180000) {
    const body = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refMatch[1],
      client_id: WRANGLER_CLIENT_ID
    });
    const res = await fetch("https://dash.cloudflare.com/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    });
    if (res.ok) {
      const d = await res.json();
      if (d.access_token) {
        token = d.access_token;
        const nextExp = new Date(Date.now() + (Number(d.expires_in) || 3600) * 1000).toISOString();
        let updated = raw.replace(/oauth_token\s*=\s*"[^"]+"/, `oauth_token = "${d.access_token}"`);
        updated = updated.replace(/expiration_time\s*=\s*"[^"]+"/, `expiration_time = "${nextExp}"`);
        if (d.refresh_token) {
          updated = updated.replace(/refresh_token\s*=\s*"[^"]+"/, `refresh_token = "${d.refresh_token}"`);
        }
        fs.writeFileSync(tomlPath, updated, { mode: 0o600 });
        console.log("[R2] Silently refreshed Cloudflare OAuth token.");
      }
    }
  }
  return token;
}

function collectAudioFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) collectAudioFiles(full, out);
    else if (ent.isFile() && ent.name.endsWith(".mp3")) {
      const relKey = path.relative(rootDir, full).split(path.sep).join("/");
      const stat = fs.statSync(full);
      out.push({ full, key: relKey, size: stat.size });
    }
  }
  return out;
}

async function uploadOne(token, item) {
  const encodedKey = item.key.split("/").map(encodeURIComponent).join("/");
  const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/r2/buckets/${BUCKET_NAME}/objects/${encodedKey}`;
  const buf = fs.readFileSync(item.full);

  let lastErr;
  for (let attempt = 1; attempt <= 8; attempt++) {
    try {
      const res = await fetch(url, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=31536000, immutable"
        },
        body: buf
      });
      if (res.ok) return;
      const errTxt = await res.text().catch(() => "");
      if ((res.status === 429 || res.status >= 500) && attempt < 8) {
        const retryAfter = Number(res.headers.get("retry-after")) || 0;
        const waitMs = retryAfter > 0 ? retryAfter * 1000 : Math.min(35000, 3000 * Math.pow(1.7, attempt - 1));
        await new Promise((r) => setTimeout(r, waitMs));
        continue;
      }
      throw new Error(`R2 PUT HTTP ${res.status} for ${item.key}: ${errTxt.slice(0, 200)}`);
    } catch (err) {
      lastErr = err;
      if (attempt < 8) await new Promise((r) => setTimeout(r, 2500 * attempt));
    }
  }
  throw lastErr;
}

async function main() {
  const token = await getValidCloudflareToken();
  const allFiles = collectAudioFiles(audioRoot);
  const manifest = (!isForce && fs.existsSync(manifestPath)) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};

  const pending = allFiles.filter((f) => manifest[f.key] !== f.size);
  const totalMb = (pending.reduce((s, x) => s + x.size, 0) / 1048576).toFixed(2);
  console.log(`[R2] Total local MP3s: ${allFiles.length} | Already synced: ${allFiles.length - pending.length} | To upload: ${pending.length} (${totalMb} MB)`);

  if (!pending.length) {
    console.log("[R2] Everything is already up to date in R2!");
    return;
  }

  let cursor = 0;
  let done = 0;
  const concurrency = 8;
  const startAt = Date.now();

  async function worker() {
    while (cursor < pending.length) {
      const item = pending[cursor++];
      await uploadOne(token, item);
      manifest[item.key] = item.size;
      done++;
      if (done % 100 === 0 || done === pending.length) {
        const sec = ((Date.now() - startAt) / 1000).toFixed(1);
        console.log(`[R2] Uploaded ${done}/${pending.length} (${sec}s elapsed)`);
        fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, () => worker()));
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");
  console.log(`[R2] All ${pending.length} audio files synced to https://audio.bilingoread.tech/ in ${((Date.now() - startAt) / 1000).toFixed(1)}s!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
