#!/usr/bin/env node
/**
 * 仅同步本次指定且已登记的文章或绘本 MP3 至 Cloudflare R2 存储桶（bilingoread-audio -> https://audio.bilingoread.tech）。
 * - 自动读取本机 Wrangler OAuth 配置（若过期自动使用 refresh_token 静默续期，绝不打印密钥）；
 * - 本地维护 .r2-manifest.json（已被 .gitignore 忽略），默认只新增。经授权按指定篇目重做时才可覆盖历史音频。
 *
 * 用法：
 *   node scripts/sync-r2-audio.js --audio 01,kids-02 [--replace-audio]
 */

const fs = require("fs");
const os = require("os");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const manifestPath = path.join(rootDir, ".r2-manifest.json");

const ACCOUNT_ID = "4753944125d32351c43b2a27caa06697";
const BUCKET_NAME = "bilingoread-audio";
const WRANGLER_CLIENT_ID = "54d11594-84e4-41aa-b438-e81b8fa78ee7";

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

// 从本次目标推导精确对象键，不遍历工作区中的其他音频。
function parseAudioArgs(args) {
  let targets;
  let replace = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--replace-audio") replace = true;
    else if (args[i] === "--audio" && !targets && args[i + 1]) {
      targets = [...new Set(args[++i].split(","))];
    } else throw new Error("未知、重复或缺值的音频参数");
  }
  if (!targets || targets.some(id => !/^(kids-)?\d{2,}$/.test(id))) {
    throw new Error("请显式指定本次音频范围，例如 --audio 01,kids-02");
  }
  return { targets, replace };
}

function planAudio(root, args) {
  const { targets, replace } = parseAudioArgs(args);
  root = fs.realpathSync(root);
  function local(key) {
    const full = path.join(root, key);
    if (fs.realpathSync(full) !== full || !fs.statSync(full).isFile()) {
      throw new Error(`非本地常规文件: ${key}`);
    }
    return full;
  }
  const read = key => JSON.parse(fs.readFileSync(local(key), "utf8"));
  const manifest = read(".r2-manifest.json");
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest) ||
      !Object.keys(manifest).length || !Object.values(manifest).every(n => Number.isSafeInteger(n) && n > 0)) {
    throw new Error("R2 历史清单无效，请先核对并恢复");
  }
  const keys = new Set();
  const shared = new Set();
  function lookup(records, field, id) {
    const found = records.filter(item => item[field] === id);
    if (found.length !== 1) throw new Error(`未登记或重复登记: ${id}`);
    return found[0];
  }
  for (const id of targets) {
    if (id.startsWith("kids-")) {
      const story = lookup(read("data/kids-stories.json"), "id", id);
      const dir = `assets/audio/kids/${id.slice(5)}`;
      if (story.audioDir !== dir || !story.sentences?.length) throw new Error(`绘本目录或数据不符: ${id}`);
      const words = [...(story.words || []).map(w => w.word), ...(story.phonics?.rhymingWords || [])];
      story.sentences.forEach((s, i) => {
        keys.add(`${dir}/s${i}.mp3`);
        words.push(...(String(s.en || "").match(/[A-Za-z][A-Za-z’'-]*/g) || []));
      });
      if (story.storyQuiz?.qEn) keys.add(`${dir}/quiz.mp3`);
      for (const raw of words) {
        const word = String(raw || "").replace(/’/g, "'").replace(/'s$/i, "").replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, "").toLowerCase();
        if (/^[a-z][a-z'-]*$/.test(word)) shared.add(`assets/audio/kids/words/${word}.mp3`);
      }
    } else {
      const entry = lookup(read("data/catalog.json"), "num", id);
      if (path.basename(entry.dataFile) !== entry.dataFile || !entry.dataFile.endsWith(".json")) {
        throw new Error(`文章文件路径无效: ${id}`);
      }
      const doc = read(`data/${entry.dataFile}`);
      if (doc.num !== id || !doc.P?.length) throw new Error(`文章编号或段落不符: ${id}`);
      for (const [suffix, level] of [["", doc], ["-lv1", doc.LEVELS?.lv1], ["-lv2", doc.LEVELS?.lv2]]) {
        if (!level) continue;
        const dir = `assets/audio/${id}${suffix}`;
        if (level.audioDir && level.audioDir !== dir) throw new Error(`音频目录不符: ${id}`);
        level.P.forEach(([kind, text], i) => {
          if (kind !== "img" && String(text || "").trim()) keys.add(`${dir}/p${String(i).padStart(3, "0")}.mp3`);
        });
      }
    }
  }
  if (!keys.size) throw new Error("本次目标无可同步的音频段落");
  const pending = [];
  for (const key of [...keys, ...shared]) {
    // 共享词音只补新增，重做单篇也不能覆盖其他绘本使用的词音。
    if (shared.has(key) && manifest[key]) continue;
    const full = local(key);
    const size = fs.statSync(full).size;
    if (size <= 256) throw new Error(`音频文件过小: ${key}`);
    if (manifest[key] && !replace) {
      if (manifest[key] !== size) throw new Error(`历史音频有变化，未获指定重做前禁止覆盖: ${key}`);
      continue;
    }
    pending.push({ key, full, size });
  }
  return { manifest, pending };
}

async function uploadOne(token, item) {
  const encodedKey = item.key.split("/").map(encodeURIComponent).join("/");
  const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/r2/buckets/${BUCKET_NAME}/objects/${encodedKey}`;
  const buf = fs.readFileSync(item.full, { flag: fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW });
  if (buf.length !== item.size) throw new Error(`文件已改变: ${item.key}`);
  const request = {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=31536000, immutable"
    },
    body: buf
  };
  // 仅对明确拒绝的限流响应退避。超时、断线或未知写入结果须先核对远端。
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, request);
    if (res.ok) return;
    if (res.status !== 429 || attempt >= 8) throw new Error(`R2 PUT HTTP ${res.status}`);
    const retryAfter = Number(res.headers.get("retry-after"));
    const waitMs = retryAfter > 0 ? retryAfter * 1000 : Math.min(35000, 3000 * Math.pow(1.7, attempt - 1));
    await new Promise(resolve => setTimeout(resolve, waitMs));
  }
}

async function main() {
  const { manifest, pending } = planAudio(rootDir, process.argv.slice(2));
  console.log(`[R2] 本次待上传 ${pending.length} 个音频文件`);
  if (!pending.length) return;
  const token = await getValidCloudflareToken();

  let cursor = 0;
  let done = 0;
  const concurrency = 8;
  const startAt = Date.now();

  const failures = [];
  async function worker() {
    while (!failures.length && cursor < pending.length) {
      const item = pending[cursor++];
      try {
        await uploadOne(token, item);
      } catch (err) {
        failures.push(`${item.key} (${err.message})`);
        return;
      }
      manifest[item.key] = item.size;
      done++;
      if (done % 100 === 0 || done === pending.length) {
        const sec = ((Date.now() - startAt) / 1000).toFixed(1);
        console.log(`[R2] Uploaded ${done}/${pending.length} (${sec}s elapsed)`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, () => worker()));
  if (done) {
    const temp = `${manifestPath}.${process.pid}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(manifest, null, 2), { flag: "wx" });
    fs.renameSync(temp, manifestPath);
  }
  if (failures.length) throw new Error(`上传受阻，请先核对远端: ${failures.join(", ")}`);
  console.log(`[R2] All ${pending.length} audio files synced to https://audio.bilingoread.tech/ in ${((Date.now() - startAt) / 1000).toFixed(1)}s!`);
}

module.exports = { parseAudioArgs, planAudio };

if (require.main === module) main().catch((err) => {
  console.error(err);
  process.exit(1);
});
