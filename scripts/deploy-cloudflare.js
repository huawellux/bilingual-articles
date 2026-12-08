#!/usr/bin/env node
/**
 * 一键云端双通道安全发布脚本（严格白名单打包，绝不直接部署项目根目录）：
 * 1. 先执行 scripts/sync-r2-audio.js（增量同步新增音频至 Cloudflare R2 -> https://audio.bilingoread.tech）；
 * 2. 将静态网页产物按严格白名单复制到系统临时目录（仅 *.html、_headers 等根静态文件与 assets/ 中除 audio/ 外的资源），
 *    经安全门禁校验绝无 .env* / scripts/ / data/ / 隐藏文件后，再执行 wrangler pages deploy 发布至 https://bilingoread.tech/。
 *
 * 选项：
 *   --pages-only   仅打包并部署 Cloudflare Pages（跳过 R2 音频同步）
 *   --dry-run      仅执行白名单打包与安全门禁校验并打印文件清单，不实际部署
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");

const ALLOWED_ROOT_EXACT = new Set([
  "_headers",
  "_redirects",
  "robots.txt",
  "sitemap.xml",
  "favicon.ico",
  "favicon.svg"
]);

const FORBIDDEN_TOP_DIRS = new Set([
  ".git",
  ".wrangler",
  "node_modules",
  "scripts",
  "data"
]);

const FORBIDDEN_EXTENSIONS = new Set([
  ".md",
  ".mp3",
  ".toml",
  ".env",
  ".log",
  ".bak"
]);

function isAllowedRootFile(name) {
  if (!name || name.startsWith(".")) return false;
  if (ALLOWED_ROOT_EXACT.has(name)) return true;
  if (name.endsWith(".html")) return true;
  return false;
}

function copyDirFiltered(srcDir, dstDir, options = {}) {
  const { skipSubdirs = new Set(), copiedFiles = [], baseDir = dstDir } = options;
  fs.mkdirSync(dstDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const ent of entries) {
    // 严禁复制任何隐藏文件/目录（.env*, .DS_Store, .git 等）或符号链接
    if (ent.name.startsWith(".")) continue;
    if (ent.isSymbolicLink()) continue;
    const srcPath = path.join(srcDir, ent.name);
    const dstPath = path.join(dstDir, ent.name);
    if (ent.isDirectory()) {
      if (skipSubdirs.has(ent.name)) continue;
      copyDirFiltered(srcPath, dstPath, {
        skipSubdirs: new Set(),
        copiedFiles,
        baseDir
      });
    } else if (ent.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
      copiedFiles.push(path.relative(baseDir, dstPath).replace(/\\/g, "/"));
    }
  }
}

function assertSafePagesBundle(stageDir) {
  const violations = [];
  const allFiles = [];

  function walk(dir, relPrefix = "") {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const rel = relPrefix ? `${relPrefix}/${ent.name}` : ent.name;
      const topSegment = rel.split("/")[0];

      if (ent.name.startsWith(".")) {
        violations.push(`发现隐藏文件/目录: ${rel}`);
        continue;
      }
      if (ent.isSymbolicLink()) {
        violations.push(`发现符号链接: ${rel}`);
        continue;
      }
      if (FORBIDDEN_TOP_DIRS.has(topSegment)) {
        violations.push(`发现禁止目录: ${rel}`);
        continue;
      }
      if (rel === "assets/audio" || rel.startsWith("assets/audio/")) {
        violations.push(`发现未排除的 R2 音频路径: ${rel}`);
        continue;
      }

      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full, rel);
      } else if (ent.isFile()) {
        const lower = ent.name.toLowerCase();
        const ext = path.extname(lower);
        if (lower.includes(".env") || lower.endsWith(".usermodule.js") || FORBIDDEN_EXTENSIONS.has(ext)) {
          violations.push(`发现禁止上传的文件类型: ${rel}`);
        }
        if (!relPrefix && !isAllowedRootFile(ent.name)) {
          violations.push(`根目录出现非白名单文件: ${rel}`);
        }
        allFiles.push(rel);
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
    // 1. 仅复制白名单根目录静态文件（*.html + _headers 等）
    const rootEntries = fs.readdirSync(sourceRoot, { withFileTypes: true });
    for (const ent of rootEntries) {
      if (!ent.isFile() || ent.isSymbolicLink()) continue;
      if (!isAllowedRootFile(ent.name)) continue;
      fs.copyFileSync(path.join(sourceRoot, ent.name), path.join(stageDir, ent.name));
      copiedFiles.push(ent.name);
    }

    // 2. 仅复制 assets/ 下除 audio/ 之外的前端静态资源
    const assetsSrc = path.join(sourceRoot, "assets");
    if (fs.existsSync(assetsSrc)) {
      copyDirFiltered(assetsSrc, path.join(stageDir, "assets"), {
        skipSubdirs: new Set(["audio"]),
        copiedFiles,
        baseDir: stageDir
      });
    }

    // 3. 强制执行安全门禁扫描
    const verifiedFiles = assertSafePagesBundle(stageDir);
    return { stageDir, files: verifiedFiles };
  } catch (err) {
    fs.rmSync(stageDir, { recursive: true, force: true });
    throw err;
  }
}

function resolveWranglerCommand(sourceRoot = rootDir) {
  const pkgPath = path.join(sourceRoot, "package.json");
  let pinnedVersion = "4.171.0";
  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      const declared = pkg?.devDependencies?.wrangler || pkg?.dependencies?.wrangler;
      if (declared && /^\d+\.\d+\.\d+$/.test(declared)) {
        pinnedVersion = declared;
      }
    } catch {}
  }

  const localBin = path.join(sourceRoot, "node_modules", ".bin", "wrangler");
  if (fs.existsSync(localBin)) {
    return { cmd: localBin, baseArgs: [], version: pinnedVersion };
  }

  const npxCacheRoot = path.join(os.homedir(), ".npm", "_npx");
  if (fs.existsSync(npxCacheRoot)) {
    for (const ent of fs.readdirSync(npxCacheRoot, { withFileTypes: true })) {
      if (!ent.isDirectory()) continue;
      const cachedPkg = path.join(npxCacheRoot, ent.name, "node_modules", "wrangler", "package.json");
      const cachedBin = path.join(npxCacheRoot, ent.name, "node_modules", ".bin", "wrangler");
      if (fs.existsSync(cachedPkg) && fs.existsSync(cachedBin)) {
        try {
          const info = JSON.parse(fs.readFileSync(cachedPkg, "utf8"));
          if (info.version === pinnedVersion) {
            return { cmd: cachedBin, baseArgs: [], version: pinnedVersion };
          }
        } catch {}
      }
    }
  }

  return { cmd: "npx", baseArgs: ["--yes", `wrangler@${pinnedVersion}`], version: pinnedVersion };
}

function deployPagesFromStage(sourceRoot = rootDir, options = {}) {
  const { dryRun = false, wranglerOverride = null } = options;
  const { stageDir, files } = stagePagesBundle(sourceRoot);
  try {
    console.log(`[Pages] 白名单安全打包通过：共 ${files.length} 个公开静态文件（已排除 .env*、scripts/、data/、assets/audio/ 等非公开文件）。`);
    if (dryRun) {
      console.log(`[Pages] DRY-RUN 临时目录: ${stageDir}`);
      for (const f of files) console.log(`  + ${f}`);
      return { files, dryRun: true };
    }

    const wrangler = wranglerOverride || resolveWranglerCommand(sourceRoot);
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
    return { files, dryRun: false };
  } finally {
    fs.rmSync(stageDir, { recursive: true, force: true });
  }
}

module.exports = {
  stagePagesBundle,
  assertSafePagesBundle,
  deployPagesFromStage,
  isAllowedRootFile
};

if (require.main === module) {
  const cliArgs = process.argv.slice(2);
  const pagesOnly = cliArgs.includes("--pages-only");
  const dryRun = cliArgs.includes("--dry-run");
  const rootFlagIdx = cliArgs.indexOf("--root");
  const targetRoot = rootFlagIdx >= 0 && cliArgs[rootFlagIdx + 1]
    ? path.resolve(cliArgs[rootFlagIdx + 1])
    : rootDir;

  if (!pagesOnly && !dryRun) {
    console.log("=== Step 1/2: Syncing incremental audio to Cloudflare R2 (audio.bilingoread.tech) ===");
    execFileSync(process.execPath, [path.join(__dirname, "sync-r2-audio.js")], { stdio: "inherit", cwd: targetRoot });
  }

  console.log(`\n=== ${pagesOnly ? "Pages-Only" : "Step 2/2"}: Deploying allowlisted static bundle to Cloudflare Pages (bilingoread.tech) ===`);
  deployPagesFromStage(targetRoot, { dryRun });
}
