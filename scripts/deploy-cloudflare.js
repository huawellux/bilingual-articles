#!/usr/bin/env node
/**
 * 一键云端双通道安全发布脚本（显式公开前端资源白名单 + 敏感内容深度扫描 + 本地锁定 Wrangler 二进制门禁）：
 * 1. 先执行 scripts/sync-r2-audio.js（增量同步新增音频至 Cloudflare R2 -> https://audio.bilingoread.tech）；
 * 2. 将静态网页产物按显式公开白名单复制到系统临时目录：
 *    - 根目录仅允许白名单公开 HTML 页面（index.html、404.html、<NN>-*.html、kids*.html）与站点元数据（_headers、_redirects、robots.txt、sitemap.xml、favicon*）；
 *    - assets/ 顶层仅允许显式批准的公开前端代码文件（reader.css, kids.css, reader.js, kids.js, shared-dict.js）及公开图标/图片/字体；
 *    - assets/<subdir>/（非 audio）子目录仅允许公开静态图片/图标/字体扩展名，拒绝任何子目录代码/配置/证书/数据库/脚本文件；
 *    - 对打包目录内所有可读文本文件执行敏感凭据内容深度扫描，命中即抛错阻断；
 * 3. 部署阶段强制只使用项目本地 node_modules/.bin/wrangler 并核验 --version 与 package.json 精确锁定版本一致，
 *    缺失或版本不符立即硬停报错，严禁回退 npx 或全局未锁定 wrangler。
 *
 * 选项：
 *   --pages-only                 仅打包并部署 Cloudflare Pages（跳过 R2 音频同步）
 *   --dry-run                    仅执行白名单打包与安全门禁校验并打印文件清单，不实际部署
 *   --verify-wrangler            在 --dry-run 时同步强制核验本地锁定 node_modules/.bin/wrangler
 *   --root <dir>                 指定项目根目录
 *   --wrangler-bin <absPath>     接收预检阶段锁定透传的本地 wrangler 绝对路径（内部二次核验必须为本项目 node_modules/.bin/wrangler）
 *   --wrangler-version <X.Y.Z>   接收预检阶段锁定透传的精确版本号（内部二次核验与 package.json 及 --version 一致）
 */

"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ipad = require("./stage-ipad");
const rootDir = path.resolve(__dirname, "..");

const ALLOWED_ROOT_EXACT = new Set([
  "index.html",
  "404.html",
  "_headers",
  "_redirects",
  "robots.txt",
  "sitemap.xml"
]);

const ALLOWED_ROOT_FAVICON_RE =
  /^(?:favicon(?:-[A-Za-z0-9._-]+)?\.(?:ico|svg|png|webp)|apple-touch-icon\.png)$/i;

const ALLOWED_ROOT_HTML_RE =
  /^(?:\d{2,}-[A-Za-z0-9._-]+|kids(?:-[A-Za-z0-9._-]+)?)\.html$/;

// assets/ 顶层显式批准的公开前端 CSS / JS 文件
const ALLOWED_ASSETS_TOP_CODE_FILES = new Set([
  "reader.css",
  "kids.css",
  "reader.js",
  "kids.js",
  "shared-dict.js"
]);

// assets/ 顶层及非 audio 子目录允许的公开静态图片/图标/字体扩展名
const ALLOWED_PUBLIC_MEDIA_FONT_EXTENSIONS = new Set([
  ".woff2",
  ".woff",
  ".ttf",
  ".ico",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".avif",
  ".gif"
]);

// 可读文本文件扩展名（进入 stageDir 后必须通过敏感凭据内容深度扫描）
const SCANNABLE_TEXT_EXTENSIONS = new Set([
  "",
  ".html",
  ".htm",
  ".js",
  ".mjs",
  ".cjs",
  ".css",
  ".txt",
  ".xml",
  ".svg",
  ".json",
  ".webmanifest",
  ".md",
  ".toml",
  ".yaml",
  ".yml",
  ".env",
  ".pem",
  ".key",
  ".sql",
  ".map",
  ".ts",
  ".sh"
]);

// 敏感凭据内容扫描规则（命中时仅报告规则 ID、说明、文件与行号，绝不打印凭据明文）
const SENSITIVE_CONTENT_RULES = [
  {
    id: "api_secret_key_sk",
    label: "疑似 API Secret Key (sk-...)",
    re: /\bsk-(?:proj-|ant-|live-|test-)?[A-Za-z0-9_-]{20,}\b/
  },
  {
    id: "google_api_key",
    label: "疑似 Google API Key (AIza...)",
    re: /\bAIza[0-9A-Za-z_-]{35}\b/
  },
  {
    id: "pem_private_key",
    label: "PEM 私钥头 (BEGIN ... PRIVATE KEY)",
    re: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/
  },
  {
    id: "openai_api_key_assignment",
    label: "OPENAI_API_KEY 敏感凭据赋值",
    re: /["']?\bOPENAI_API_KEY\b["']?\s*[:=]\s*(?:["'][^"'\r\n]+["']|[A-Za-z0-9_-]{12,})/
  },
  {
    id: "cloudflare_or_r2_secret_assignment",
    label: "Cloudflare API Token / OAuth / R2 Access Key 敏感凭据赋值",
    re: /["']?\b(?:CLOUDFLARE_API_TOKEN|CF_API_TOKEN|CLOUDFLARE_GLOBAL_API_KEY|R2_ACCESS_KEY_ID|R2_SECRET_ACCESS_KEY|AWS_SECRET_ACCESS_KEY|oauth_token|refresh_token)\b["']?\s*[:=]\s*(?:["'][A-Za-z0-9._~+/=-]{16,}["']|[A-Za-z0-9._~+/=-]{20,})/i
  },
  {
    id: "json_quoted_credential_key",
    label: "JSON 带引号凭据键名（api_key/access_token/client_secret 等）赋值",
    re: /["'](?:api_key|api_secret|access_token|secret_key|private_key|client_secret|auth_token|bearer_token)["']\s*:\s*["'][A-Za-z0-9._~+/=-]{16,}["']/i
  },
  {
    id: "aws_or_r2_access_key_id",
    label: "疑似 AWS/R2 Access Key ID (AKIA.../ASIA...)",
    re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/
  },
  {
    id: "github_pat",
    label: "疑似 GitHub Personal Access Token",
    re: /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/
  }
];

function hasForbiddenNamePattern(name) {
  const lower = String(name || "").toLowerCase();
  return lower.startsWith(".") || lower.includes(".env") || lower.endsWith(".usermodule.js");
}

function isAllowedRootFile(name) {
  if (!name || typeof name !== "string") return false;
  if (name.includes("/") || name.includes("\\")) return false;
  if (hasForbiddenNamePattern(name)) return false;
  if (ALLOWED_ROOT_EXACT.has(name)) return true;
  if (ALLOWED_ROOT_FAVICON_RE.test(name)) return true;
  if (ALLOWED_ROOT_HTML_RE.test(name)) return true;
  return false;
}

function isAllowedAssetSubdirSegment(segment) {
  if (!segment || typeof segment !== "string") return false;
  if (segment.startsWith(".")) return false;
  if (segment.toLowerCase() === "audio") return false;
  return /^[A-Za-z0-9_-]+$/.test(segment);
}

/**
 * 判定相对于 assets/ 的文件路径是否在显式公开前端白名单中：
 * - assets/<file> 顶层：仅允许 ALLOWED_ASSETS_TOP_CODE_FILES 或公开图标/图片/字体扩展名；
 * - assets/<subdir>/...（非 audio）：仅允许公开静态图片/图标/字体扩展名，严禁任何 .js/.json/.pem/.key 等非媒体文件。
 */
function isAllowedAssetRelativePath(relFromAssets) {
  if (!relFromAssets || typeof relFromAssets !== "string") return false;
  const normalized = relFromAssets.replace(/\\/g, "/");
  const segments = normalized.split("/");
  if (segments.some((seg) => !seg || seg === "." || seg === ".." || seg.startsWith("."))) {
    return false;
  }
  if (segments[0].toLowerCase() === "audio") {
    return false;
  }

  const fileName = segments[segments.length - 1];
  if (hasForbiddenNamePattern(fileName)) {
    return false;
  }
  const ext = path.extname(fileName).toLowerCase();

  if (segments.length === 1) {
    if (ALLOWED_ASSETS_TOP_CODE_FILES.has(fileName)) return true;
    return ALLOWED_PUBLIC_MEDIA_FONT_EXTENSIONS.has(ext);
  }

  const dirSegments = segments.slice(0, -1);
  if (!dirSegments.every(isAllowedAssetSubdirSegment)) {
    return false;
  }
  return ALLOWED_PUBLIC_MEDIA_FONT_EXTENSIONS.has(ext);
}

function scanTextForSensitiveSecrets(content, relPath) {
  const hits = [];
  const lines = String(content || "").split(/\r?\n/);
  for (const rule of SENSITIVE_CONTENT_RULES) {
    for (let i = 0; i < lines.length; i++) {
      if (rule.re.test(lines[i])) {
        hits.push(`敏感内容扫描阻断 [${rule.id}] ${rule.label}: ${relPath}:${i + 1}`);
        break;
      }
    }
  }
  return hits;
}

function verifyStaticAssetMagicBytes(buf, fileName) {
  const ext = path.extname(String(fileName || "")).toLowerCase();
  if (!ALLOWED_PUBLIC_MEDIA_FONT_EXTENSIONS.has(ext)) {
    return null;
  }
  if (!Buffer.isBuffer(buf) || buf.length === 0) {
    return "静态资源文件为空 (0 bytes)";
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
      return "JPEG 魔数头校验失败（非真实 FF D8 FF JPEG 图像，禁止将文本/凭据伪装为 .jpg/.jpeg）";
    }
    return null;
  }
  if (ext === ".png") {
    const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    if (buf.length < 8 || !buf.subarray(0, 8).equals(pngSig)) {
      return "PNG 魔数头校验失败（非真实 89 50 4E 47 PNG 图像）";
    }
    return null;
  }
  if (ext === ".gif") {
    const hdr = buf.length >= 6 ? buf.subarray(0, 6).toString("ascii") : "";
    if (hdr !== "GIF87a" && hdr !== "GIF89a") {
      return "GIF 魔数头校验失败（非真实 GIF87a/GIF89a 图像）";
    }
    return null;
  }
  if (ext === ".webp") {
    if (
      buf.length < 12 ||
      buf.subarray(0, 4).toString("ascii") !== "RIFF" ||
      buf.subarray(8, 12).toString("ascii") !== "WEBP"
    ) {
      return "WebP 魔数头校验失败（非真实 RIFF....WEBP 图像）";
    }
    return null;
  }
  if (ext === ".ico") {
    if (buf.length < 4 || buf[0] !== 0x00 || buf[1] !== 0x00 || buf[2] !== 0x01 || buf[3] !== 0x00) {
      return "ICO 魔数头校验失败（非真实 00 00 01 00 图标文件）";
    }
    return null;
  }
  if (ext === ".avif") {
    const ftyp = buf.length >= 12 ? buf.subarray(4, 8).toString("ascii") : "";
    const brand = buf.length >= 12 ? buf.subarray(8, 12).toString("ascii") : "";
    if (ftyp !== "ftyp" || !["avif", "avis", "mif1"].includes(brand)) {
      return "AVIF 魔数头校验失败（非真实 ISO BMFF ftyp avif 图像）";
    }
    return null;
  }
  if (ext === ".woff") {
    if (buf.length < 4 || buf.subarray(0, 4).toString("ascii") !== "wOFF") {
      return "WOFF 字体魔数头校验失败（非真实 wOFF 字体）";
    }
    return null;
  }
  if (ext === ".woff2") {
    if (buf.length < 4 || buf.subarray(0, 4).toString("ascii") !== "wOF2") {
      return "WOFF2 字体魔数头校验失败（非真实 wOF2 字体）";
    }
    return null;
  }
  if (ext === ".ttf") {
    const tag = buf.length >= 4 ? buf.subarray(0, 4).toString("ascii") : "";
    const isTrueType =
      buf.length >= 4 &&
      ((buf[0] === 0x00 && buf[1] === 0x01 && buf[2] === 0x00 && buf[3] === 0x00) ||
        tag === "true" ||
        tag === "OTTO");
    if (!isTrueType) {
      return "TTF 字体魔数头校验失败（非真实 TrueType/OpenType 字体）";
    }
    return null;
  }
  if (ext === ".svg") {
    const svgText = buf.toString("utf8");
    if (!/<svg[\s>]/i.test(svgText)) {
      return "SVG 格式校验失败（缺少合法 <svg> 根节点）";
    }
    if (/<script[\s>]/i.test(svgText) || /\bon[a-z]+\s*=/i.test(svgText) || /javascript:/i.test(svgText)) {
      return "SVG 安全校验失败（禁止内嵌 <script> 或事件处理器）";
    }
    return null;
  }
  return "未知静态媒体/字体扩展名";
}

function copyAssetsAllowlisted(assetsSrcDir, assetsDstDir, options = {}) {
  const { copiedFiles = [], baseDir = path.dirname(assetsDstDir) } = options;

  function walkAssets(curSrc, relFromAssets = "") {
    const entries = fs.readdirSync(curSrc, { withFileTypes: true });
    for (const ent of entries) {
      if (ent.name.startsWith(".")) continue;
      const srcPath = path.join(curSrc, ent.name);
      const lstat = fs.lstatSync(srcPath);
      if (lstat.isSymbolicLink()) continue;

      const nextRel = relFromAssets ? `${relFromAssets}/${ent.name}` : ent.name;
      if (lstat.isDirectory()) {
        if (ent.name.toLowerCase() === "audio") continue;
        if (!isAllowedAssetSubdirSegment(ent.name)) continue;
        walkAssets(srcPath, nextRel);
      } else if (lstat.isFile()) {
        if (!isAllowedAssetRelativePath(nextRel)) continue;
        const dstPath = path.join(assetsDstDir, nextRel);
        fs.mkdirSync(path.dirname(dstPath), { recursive: true });
        fs.copyFileSync(srcPath, dstPath);
        copiedFiles.push(path.relative(baseDir, dstPath).replace(/\\/g, "/"));
      }
    }
  }

  const rootStat = fs.lstatSync(assetsSrcDir);
  if (rootStat.isSymbolicLink()) {
    throw new Error("安全阻断：assets 目录本身禁止为符号链接");
  }
  walkAssets(assetsSrcDir, "");
}

function assertSafePagesBundle(stageDir) {
  const violations = [];
  const allFiles = [];

  if (!fs.existsSync(stageDir)) {
    throw new Error(`Pages 安全门禁阻断部署：打包目录不存在 (${stageDir})`);
  }
  if (fs.lstatSync(stageDir).isSymbolicLink()) {
    throw new Error(`Pages 安全门禁阻断部署：打包根目录禁止为符号链接 (${stageDir})`);
  }

  function walk(dir, relPrefix = "") {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name;
      const full = path.join(dir, ent.name);
      const lstat = fs.lstatSync(full);

      if (ent.name.startsWith(".")) {
        violations.push(`发现隐藏文件/目录: ${rel}`);
        continue;
      }
      if (ent.isSymbolicLink() || lstat.isSymbolicLink()) {
        violations.push(`发现符号链接: ${rel}`);
        continue;
      }

      const segments = rel.split("/");
      const topSegment = segments[0];

      if (lstat.isDirectory()) {
        if (topSegment === "ipad" && segments.length !== 1) {
          violations.push(`iPad 目录禁止嵌套: ${rel}`);
          continue;
        }
        if (segments.length === 1 && topSegment !== "assets" && topSegment !== "ipad") {
          violations.push(`发现非白名单顶层目录: ${rel}`);
          continue;
        }
        if (rel === "assets/audio" || rel.startsWith("assets/audio/")) {
          violations.push(`发现未排除的 R2 音频目录: ${rel}`);
          continue;
        }
        if (topSegment === "assets" && segments.length >= 2) {
          const subSeg = segments[segments.length - 1];
          if (!isAllowedAssetSubdirSegment(subSeg)) {
            violations.push(`assets 下出现非白名单子目录: ${rel}`);
            continue;
          }
        }
        walk(full, rel);
      } else if (lstat.isFile()) {
        if (!relPrefix) {
          if (!isAllowedRootFile(ent.name)) {
            violations.push(`根目录出现非白名单文件: ${rel}`);
          }
        } else if (topSegment === "ipad") {
          if (segments.length !== 2 || !ipad.permitted(ent.name)) {
            violations.push(`iPad 非白名单文件: ${rel}`);
          }
        } else if (topSegment === "assets") {
          const relFromAssets = segments.slice(1).join("/");
          if (!isAllowedAssetRelativePath(relFromAssets)) {
            violations.push(`assets 下出现非白名单文件: ${rel}`);
          }
        } else {
          violations.push(`非白名单路径文件: ${rel}`);
        }

        // 双重硬门禁：
        // 1) 所有媒体/图标/字体扩展名必须通过二进制文件头魔数/结构校验（防止凭据文本改名 assets/test.jpg 混入）；
        // 2) 对 stageDir 内【每一个文件】（零扩展名豁免，二进制按 latin1 解码）执行敏感凭据深度扫描，拦截文件头拼接夹带。
        let rawBuf = null;
        try {
          rawBuf = fs.readFileSync(full);
        } catch (err) {
          violations.push(`无法读取打包文件进行安全校验: ${rel} (${err.message})`);
        }
        if (rawBuf !== null) {
          const magicErr = verifyStaticAssetMagicBytes(rawBuf, ent.name);
          if (magicErr) {
            violations.push(`静态资源格式校验阻断 (${rel}): ${magicErr}`);
          }
          const extLow = path.extname(ent.name).toLowerCase();
          const decodedText = SCANNABLE_TEXT_EXTENSIONS.has(extLow)
            ? rawBuf.toString("utf8")
            : rawBuf.toString("latin1");
          const secretHits = scanTextForSensitiveSecrets(decodedText, rel);
          for (const hit of secretHits) {
            violations.push(hit);
          }
        }

        allFiles.push(rel);
      } else {
        violations.push(`发现非常规文件系统条目: ${rel}`);
      }
    }
  }

  walk(stageDir);

  if (!allFiles.includes("index.html")) {
    violations.push("打包目录缺少核心入口文件: index.html");
  }

  if (violations.length > 0) {
    throw new Error(`Pages 安全门禁阻断部署：\n  - ${violations.join("\n  - ")}`);
  }

  return allFiles.sort();
}

function stagePagesBundle(sourceRoot = rootDir) {
  const stageDir = fs.mkdtempSync(path.join(os.tmpdir(), "bilingoread-pages-"));
  const copiedFiles = [];
  try {
    // 1. 仅复制白名单根目录静态文件（index.html、<NN>-*.html、kids*.html、_headers 等）
    const rootEntries = fs.readdirSync(sourceRoot, { withFileTypes: true });
    for (const ent of rootEntries) {
      const fullPath = path.join(sourceRoot, ent.name);
      const lstat = fs.lstatSync(fullPath);
      if (!lstat.isFile() || lstat.isSymbolicLink()) continue;
      if (!isAllowedRootFile(ent.name)) continue;
      fs.copyFileSync(fullPath, path.join(stageDir, ent.name));
      copiedFiles.push(ent.name);
    }

    // 2. 仅按显式白名单复制 assets/ 下的公开前端静态资源（排除 audio/ 及一切未批准文件类型）
    const assetsSrc = path.join(sourceRoot, "assets");
    if (fs.existsSync(assetsSrc)) {
      copyAssetsAllowlisted(assetsSrc, path.join(stageDir, "assets"), {
        copiedFiles,
        baseDir: stageDir
      });
    }

    ipad.stageIpad(sourceRoot, stageDir, copiedFiles);

    // 3. 强制执行白名单门禁与敏感凭据内容深度扫描
    const verifiedFiles = assertSafePagesBundle(stageDir);
    return { stageDir, files: verifiedFiles };
  } catch (err) {
    fs.rmSync(stageDir, { recursive: true, force: true });
    throw err;
  }
}

function getPinnedWranglerVersion(sourceRoot = rootDir) {
  const pkgPath = path.join(sourceRoot, "package.json");
  if (!fs.existsSync(pkgPath)) {
    throw new Error(`缺少 package.json（${pkgPath}），无法确认锁定的 wrangler 版本`);
  }
  let pkg;
  try {
    pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  } catch (err) {
    throw new Error(`package.json 解析失败（${pkgPath}）：${err.message}`);
  }
  const declared = String(pkg?.devDependencies?.wrangler || pkg?.dependencies?.wrangler || "").trim();
  if (!declared) {
    throw new Error(`package.json 未声明锁定的 wrangler 依赖版本`);
  }
  if (!/^\d+\.\d+\.\d+$/.test(declared)) {
    throw new Error(
      `package.json 中 wrangler 版本 "${declared}" 未精确锁定（必须为 X.Y.Z，禁止 ^ / ~ / latest / 范围符号）`
    );
  }
  return declared;
}

/**
 * 强制只解析项目本地 node_modules/.bin/wrangler 并核验其实际 `--version` 输出与 package.json 精确一致。
 * 若本地二进制缺失、路径不符或版本不一致立即抛错硬停，严禁回退至 npx、~/.npm/_npx 或全局未锁定 wrangler。
 */
function resolveWranglerCommand(sourceRoot = rootDir, options = {}) {
  const { expectedBin = null, expectedVersion = null } = options;
  const resolvedRoot = path.resolve(sourceRoot);
  const pinnedVersion = getPinnedWranglerVersion(resolvedRoot);

  if (expectedVersion && String(expectedVersion).trim() !== pinnedVersion) {
    throw new Error(
      `Wrangler 锁定版本不一致：传入 "${expectedVersion}"，但 ${path.join(resolvedRoot, "package.json")} 锁定为 "${pinnedVersion}"`
    );
  }

  const nodeModulesDir = path.join(resolvedRoot, "node_modules");
  const localBin = path.join(nodeModulesDir, ".bin", "wrangler");
  const localPkgDir = path.join(nodeModulesDir, "wrangler");
  const localPkgPath = path.join(localPkgDir, "package.json");

  if (!fs.existsSync(localBin)) {
    throw new Error(
      `缺少项目本地锁定 Wrangler 二进制：${localBin}（要求版本 v${pinnedVersion}；已严禁回退至 npx 或全局 wrangler，请先在项目目录显式安装精确版本依赖）`
    );
  }

  // 强制要求本地 node_modules/wrangler/package.json 真实存在、非符号链接且包名与版本精确匹配
  if (!fs.existsSync(localPkgDir) || !fs.existsSync(localPkgPath)) {
    throw new Error(
      `安全阻断：缺少项目本地 Wrangler 包目录或元数据 (${localPkgPath})，拒绝信任孤立的 .bin 包装器`
    );
  }
  const pkgStat = fs.lstatSync(localPkgPath);
  if (pkgStat.isSymbolicLink() || !pkgStat.isFile()) {
    throw new Error(`安全阻断：本地 ${localPkgPath} 必须为真实普通文件，禁止为符号链接`);
  }

  let localPkg;
  try {
    localPkg = JSON.parse(fs.readFileSync(localPkgPath, "utf8"));
  } catch (err) {
    throw new Error(`本地 node_modules/wrangler/package.json 解析失败：${err.message}`);
  }
  if (localPkg.name !== "wrangler") {
    throw new Error(
      `安全阻断：本地 node_modules/wrangler/package.json 的 name 必须为 "wrangler"（实际为 "${localPkg.name || ""}"）`
    );
  }
  if (localPkg.version !== pinnedVersion) {
    throw new Error(
      `本地 node_modules/wrangler 版本不匹配：期望 v${pinnedVersion}，实际 package.json 为 v${localPkg.version || "unknown"}`
    );
  }

  const declaredBinRel =
    typeof localPkg.bin === "string"
      ? localPkg.bin
      : localPkg.bin && typeof localPkg.bin === "object"
        ? localPkg.bin.wrangler
        : "";
  if (!declaredBinRel || typeof declaredBinRel !== "string") {
    throw new Error(`安全阻断：本地 node_modules/wrangler/package.json 缺少合法的 bin.wrangler 入口声明`);
  }

  const realNodeModulesDir = fs.realpathSync(nodeModulesDir);
  const realWranglerPkgDir = fs.realpathSync(localPkgDir);
  if (!realWranglerPkgDir.startsWith(realNodeModulesDir + path.sep)) {
    throw new Error(
      `安全阻断：node_modules/wrangler 真实路径 (${realWranglerPkgDir}) 越出项目本地 node_modules (${realNodeModulesDir})`
    );
  }

  const expectedEntryRealPath = fs.realpathSync(path.resolve(realWranglerPkgDir, declaredBinRel));
  if (!expectedEntryRealPath.startsWith(realWranglerPkgDir + path.sep)) {
    throw new Error(
      `安全阻断：wrangler bin 入口 (${expectedEntryRealPath}) 越出 node_modules/wrangler 包目录`
    );
  }

  const realBinTarget = fs.realpathSync(localBin);
  if (realBinTarget !== expectedEntryRealPath) {
    throw new Error(
      `安全阻断：${localBin} 的真实目标 (${realBinTarget}) 未指向本地 wrangler 包入口 (${expectedEntryRealPath})，拒绝执行外部或伪造包装器`
    );
  }

  if (expectedBin) {
    const resolvedExpected = path.resolve(expectedBin);
    let realExpected = null;
    if (fs.existsSync(resolvedExpected)) {
      realExpected = fs.realpathSync(resolvedExpected);
    }
    if (
      (resolvedExpected !== localBin && resolvedExpected !== realBinTarget) ||
      (realExpected !== null && realExpected !== realBinTarget)
    ) {
      throw new Error(
        `安全阻断：禁止使用非项目本地锁定 wrangler 路径 "${expectedBin}"（必须指向 ${realBinTarget}）`
      );
    }
  }

  let versionOut = "";
  try {
    versionOut = execFileSync(realBinTarget, ["--version"], {
      cwd: resolvedRoot,
      stdio: "pipe",
      encoding: "utf8",
      timeout: 15000
    });
  } catch (err) {
    throw new Error(`执行本地锁定 wrangler --version 校验失败（${realBinTarget}）：${err.message}`);
  }

  const semverMatch = String(versionOut || "").match(/\b(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\b/);
  const actualVersion = semverMatch ? semverMatch[1] : "";
  if (actualVersion !== pinnedVersion) {
    throw new Error(
      `本地 wrangler --version 输出版本不匹配：期望 v${pinnedVersion}，实际输出 "${String(versionOut || "").trim()}"`
    );
  }

  return {
    cmd: realBinTarget,
    binLink: localBin,
    baseArgs: [],
    version: pinnedVersion,
    source: "local-node_modules"
  };
}

function deployPagesFromStage(sourceRoot = rootDir, options = {}) {
  const {
    dryRun = false,
    verifyWrangler = false,
    wranglerBin = null,
    wranglerVersion = null
  } = options;
  const { stageDir, files } = stagePagesBundle(sourceRoot);
  try {
    console.log(
      `[Pages] 白名单安全打包与敏感内容深度扫描通过：共 ${files.length} 个公开静态文件（已严格排除 .env*、scripts/、data/、assets/audio/ 及未授权文件）。`
    );
    if (dryRun && !verifyWrangler) {
      console.log(`[Pages] DRY-RUN 临时目录: ${stageDir}`);
      for (const f of files) console.log(`  + ${f}`);
      return { files, dryRun: true };
    }

    const wrangler = resolveWranglerCommand(sourceRoot, {
      expectedBin: wranglerBin,
      expectedVersion: wranglerVersion
    });

    if (dryRun) {
      console.log(`[Pages] DRY-RUN 临时目录: ${stageDir}`);
      console.log(`[Pages] 本地 Wrangler 核验通过: ${wrangler.cmd} (v${wrangler.version})`);
      for (const f of files) console.log(`  + ${f}`);
      return { files, dryRun: true, wrangler };
    }

    const args = [
      ...wrangler.baseArgs,
      "pages",
      "deploy",
      stageDir,
      "--project-name=bilingoread",
      "--branch=main",
      "--profile=bilingoread-pages"
    ];
    execFileSync(wrangler.cmd, args, { stdio: "inherit", cwd: sourceRoot });
    return { files, dryRun: false, wrangler };
  } finally {
    fs.rmSync(stageDir, { recursive: true, force: true });
  }
}

function parseDeployCliArgs(argv) {
  const opts = {
    pagesOnly: false,
    dryRun: false,
    verifyWrangler: false,
    targetRoot: rootDir,
    wranglerBin: null,
    wranglerVersion: null
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--pages-only") {
      opts.pagesOnly = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--verify-wrangler") {
      opts.verifyWrangler = true;
    } else if (arg === "--root") {
      const val = argv[++i];
      if (!val) throw new Error("--root 缺少目录参数");
      opts.targetRoot = path.resolve(val);
    } else if (arg === "--wrangler-bin") {
      const val = argv[++i];
      if (!val) throw new Error("--wrangler-bin 缺少路径参数");
      opts.wranglerBin = path.resolve(val);
    } else if (arg === "--wrangler-version") {
      const val = argv[++i];
      if (!val) throw new Error("--wrangler-version 缺少版本号参数");
      opts.wranglerVersion = String(val).trim();
    } else {
      throw new Error(`deploy-cloudflare.js 未知参数: ${arg}`);
    }
  }
  return opts;
}

module.exports = {
  stagePagesBundle,
  assertSafePagesBundle,
  deployPagesFromStage,
  isAllowedRootFile,
  isAllowedAssetRelativePath,
  verifyStaticAssetMagicBytes,
  scanTextForSensitiveSecrets,
  getPinnedWranglerVersion,
  resolveWranglerCommand,
  resolveLockedWrangler: resolveWranglerCommand,
  parseDeployCliArgs
};

if (require.main === module) {
  let cliOpts;
  try {
    cliOpts = parseDeployCliArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[deploy-cloudflare] ${err.message}`);
    process.exit(2);
  }

  try {
    if (!cliOpts.pagesOnly && !cliOpts.dryRun) {
      // 在执行 R2 同步前先核验本地锁定 Wrangler 二进制已就绪，防止半途失败
      resolveWranglerCommand(cliOpts.targetRoot, {
        expectedBin: cliOpts.wranglerBin,
        expectedVersion: cliOpts.wranglerVersion
      });
      console.log("=== Step 1/2: Syncing incremental audio to Cloudflare R2 (audio.bilingoread.tech) ===");
      execFileSync(process.execPath, [path.join(__dirname, "sync-r2-audio.js")], {
        stdio: "inherit",
        cwd: cliOpts.targetRoot
      });
    }

    console.log(
      `\n=== ${cliOpts.pagesOnly ? "Pages-Only" : "Step 2/2"}: Deploying allowlisted static bundle to Cloudflare Pages (bilingoread.tech) ===`
    );
    deployPagesFromStage(cliOpts.targetRoot, {
      dryRun: cliOpts.dryRun,
      verifyWrangler: cliOpts.verifyWrangler,
      wranglerBin: cliOpts.wranglerBin,
      wranglerVersion: cliOpts.wranglerVersion
    });
  } catch (err) {
    console.error(`[deploy-cloudflare] ${err.message}`);
    process.exit(1);
  }
}
