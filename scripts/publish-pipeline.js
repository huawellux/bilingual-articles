#!/usr/bin/env node
/**
 * 双语阅读站统一单命令编排发布 CLI（bilingo-publish）
 *
 * 安全默认：
 *   - 默认运行在 --dry-run 安全演习模式（只做预检、运行 verify-site.js 并打印精确计划步骤，零写入、零付费 API、零线上变更）。
 *   - 仅当显式传入 --apply 时才执行本地分级/词库/音频生成与站点构建。
 *   - 仅当显式同时传入 --apply --deploy 时才允许同步 R2 并部署至 Cloudflare Pages。
 *   - 绝不读取或打印任何 .env* / wrangler.toml 凭据或 token。
 *
 * 用法：
 *   bilingo-publish [--dry-run] [--article 16 | --articles 15,16] [--skip-audio] [--json]
 *   bilingo-publish --apply [--article 16] [--skip-audio]
 *   bilingo-publish --apply --deploy (--audio 16 | --skip-audio)   # 禁止与 --article/--articles 同用（须先提交本地生成结果，再全站部署）
 */

"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const { parseAudioArgs, planAudio } = require("./sync-r2-audio");
const { verifySite, formatHumanReport, normalizeArticleId } = require("./verify-site");
const { resolveFfmpegBin } = require("./generate-openai-audio");
const {
  getPinnedWranglerVersion,
  resolveWranglerCommand,
  stagePagesBundle
} = require("./deploy-cloudflare");

const DEFAULT_ROOT = path.resolve(__dirname, "..");
const VALID_ROW_KINDS = new Set(["h", "h3", "lead", "p", "li", "cap", "img"]);

function parseCliArgs(argv) {
  const opts = {
    rootDir: DEFAULT_ROOT,
    articles: [],
    audioArgs: [],
    skipAudio: false,
    explicitDryRun: false,
    apply: false,
    deploy: false,
    json: false,
    help: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--dry-run") {
      opts.explicitDryRun = true;
    } else if (arg === "--apply") {
      opts.apply = true;
    } else if (arg === "--deploy") {
      opts.deploy = true;
    } else if (arg === "--audio") {
      opts.audioArgs.push(arg, argv[++i]);
    } else if (arg === "--replace-audio") {
      opts.audioArgs.push(arg);
    } else if (arg === "--skip-audio") {
      opts.skipAudio = true;
    } else if (arg === "--json") {
      opts.json = true;
    } else if (arg === "--root") {
      const val = argv[++i];
      if (!val) throw new Error("--root 缺少目录参数");
      opts.rootDir = path.resolve(val);
    } else if (arg === "--article") {
      const val = argv[++i];
      if (!val) throw new Error("--article 缺少文章编号参数");
      for (const part of String(val).split(",")) {
        if (part.trim()) opts.articles.push(normalizeArticleId(part));
      }
    } else if (arg.startsWith("--article=")) {
      const val = arg.slice("--article=".length);
      for (const part of val.split(",")) {
        if (part.trim()) opts.articles.push(normalizeArticleId(part));
      }
    } else if (arg === "--articles") {
      const val = argv[++i];
      if (!val) throw new Error("--articles 缺少文章编号列表参数");
      for (const part of String(val).split(",")) {
        if (part.trim()) opts.articles.push(normalizeArticleId(part));
      }
    } else if (arg.startsWith("--articles=")) {
      const val = arg.slice("--articles=".length);
      for (const part of val.split(",")) {
        if (part.trim()) opts.articles.push(normalizeArticleId(part));
      }
    } else {
      throw new Error(`未知参数：${arg}`);
    }
  }

  opts.articles = Array.from(new Set(opts.articles)).sort();

  if (opts.explicitDryRun && opts.apply) {
    throw new Error("参数冲突：--dry-run 与 --apply 不能同时指定");
  }

  if (opts.deploy && !opts.apply && !opts.explicitDryRun) {
    throw new Error(
      "安全拦截：禁止单独使用 --deploy！仅在显式同时指定 --apply --deploy 时才允许线上部署；如需只读演习部署预检，请使用 --dry-run --deploy。"
    );
  }

  if (opts.deploy && opts.articles.length > 0) {
    throw new Error(
      "安全拦截：禁止将 --deploy 与 --article/--articles 同用！请先运行 `bilingo-publish --article <NN> --apply` 完成本地生成并执行 git commit，再单独运行 `bilingo-publish --apply --deploy --audio <NN>` 部署全站（避免重复调用计费 API 或弄脏工作区）。"
    );
  }

  if (opts.audioArgs.length && (!opts.deploy || opts.skipAudio)) {
    throw new Error("音频范围仅用于 --deploy，不能与 --skip-audio 同用");
  }
  if (opts.audioArgs.length || (opts.deploy && opts.apply && !opts.skipAudio)) {
    parseAudioArgs(opts.audioArgs);
  }
  opts.dryRun = !opts.apply;
  return opts;
}

/**
 * 强制只解析项目本地 node_modules/.bin/wrangler 并核验其实际 `--version` 输出与 package.json 锁定版本一致。
 * 若本地二进制缺失或版本不符立即抛错硬停，严禁回退至 npx、~/.npm/_npx 或全局未锁定 wrangler。
 */
function resolveLockedWrangler(rootDir, pinnedVersion = null) {
  return resolveWranglerCommand(rootDir, {
    expectedVersion: pinnedVersion || null
  });
}

function preflightFfmpeg() {
  const bin = resolveFfmpegBin();
  if (!bin) {
    return {
      id: "ffmpeg",
      ok: false,
      detail: "未找到可用的 ffmpeg（已检查 FFMPEG_BIN、~/.local/bin/ffmpeg、/opt/homebrew/bin/ffmpeg、/usr/local/bin/ffmpeg、PATH）"
    };
  }
  try {
    const out = execFileSync(bin, ["-version"], { stdio: "pipe", encoding: "utf8" });
    const firstLine = String(out || "").split(/\r?\n/)[0] || "ffmpeg available";
    return {
      id: "ffmpeg",
      ok: true,
      bin,
      detail: firstLine.trim()
    };
  } catch (err) {
    return {
      id: "ffmpeg",
      ok: false,
      bin,
      detail: `ffmpeg -version 执行失败（${bin}）：${err.message}`
    };
  }
}

function preflightArticleInputs(rootDir, targetArticleIds) {
  const dataDir = path.join(rootDir, "data");
  const catalogPath = path.join(dataDir, "catalog.json");
  if (!fs.existsSync(catalogPath)) {
    return { id: "input_articles", ok: false, detail: "缺少 data/catalog.json" };
  }

  let catalog;
  try {
    catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  } catch (err) {
    return { id: "input_articles", ok: false, detail: `data/catalog.json JSON 解析失败：${err.message}` };
  }
  if (!Array.isArray(catalog) || catalog.length === 0) {
    return { id: "input_articles", ok: false, detail: "data/catalog.json 必须是非空数组" };
  }

  const byNum = new Map();
  for (const entry of catalog) {
    if (entry && entry.num) byNum.set(entry.num, entry);
  }

  const targets = targetArticleIds.length > 0 ? targetArticleIds : [];
  const errors = [];

  for (const id of targets) {
    const entry = byNum.get(id);
    if (!entry) {
      errors.push(`文章编号 ${id} 未在 data/catalog.json 中注册`);
      continue;
    }
    const dataPath = path.join(dataDir, entry.dataFile || "");
    if (!fs.existsSync(dataPath)) {
      errors.push(`文章 ${id} 缺少数据源文件：data/${entry.dataFile}`);
      continue;
    }
    let doc;
    try {
      doc = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    } catch (err) {
      errors.push(`文章 ${id} 数据文件 JSON 非法：${err.message}`);
      continue;
    }
    if (!doc || typeof doc !== "object") {
      errors.push(`文章 ${id} 数据文件根节点不是对象`);
      continue;
    }
    for (const reqField of ["num", "slug", "file", "titleZh", "titleEn"]) {
      if (typeof doc[reqField] !== "string" || !doc[reqField].trim()) {
        errors.push(`文章 ${id} 缺少必填字段 ${reqField}`);
      }
    }
    if (!Array.isArray(doc.P) || doc.P.length === 0) {
      errors.push(`文章 ${id} 缺少非空原版段落数组 P`);
    } else {
      doc.P.forEach((row, idx) => {
        if (!Array.isArray(row) || row.length < 2) {
          errors.push(`文章 ${id} P[${idx}] 格式非法（必须为数组）`);
          return;
        }
        if (!VALID_ROW_KINDS.has(row[0])) {
          errors.push(`文章 ${id} P[${idx}] 类型非法："${row[0]}"`);
        }
        if (row[0] !== "img" && (!String(row[1] || "").trim() || !String(row[2] || "").trim())) {
          errors.push(`文章 ${id} P[${idx}] 缺少英文或中文正文`);
        }
      });
    }
  }

  if (errors.length > 0) {
    return {
      id: "input_articles",
      ok: false,
      detail: errors.slice(0, 10).join("；")
    };
  }

  return {
    id: "input_articles",
    ok: true,
    detail:
      targets.length > 0
        ? `已校验 ${targets.length} 篇目标文章输入格式（${targets.join(", ")}），全部合法`
        : `全站模式：data/catalog.json 合法（共 ${catalog.length} 篇文章）`
  };
}

function preflightGitClean(rootDir) {
  try {
    const out = execFileSync("git", ["--no-optional-locks", "status", "--porcelain"], {
      cwd: rootDir,
      stdio: "pipe",
      encoding: "utf8"
    });
    const dirtyLines = String(out || "")
      .split(/\r?\n/)
      .filter((l) => l.trim().length > 0);
    if (dirtyLines.length > 0) {
      const sample = dirtyLines
        .slice(0, 8)
        .map((l) => l.slice(0, 3) + path.basename(l.slice(3).trim()))
        .join(", ");
      return {
        id: "git_clean",
        ok: false,
        detail: `Git 工作区不干净（${dirtyLines.length} 项未提交变更，如 ${sample}）；执行 --deploy 前必须先 commit 保持工作区干净`
      };
    }
    return {
      id: "git_clean",
      ok: true,
      detail: "git status --porcelain 工作区干净"
    };
  } catch (err) {
    return {
      id: "git_clean",
      ok: false,
      detail: `无法检查 Git 工作区状态：${err.message}`
    };
  }
}

function buildExecutionPlan(opts, wranglerInfo) {
  const steps = [];
  const nodeBin = process.execPath;

  if (opts.articles.length > 0) {
    for (const id of opts.articles) {
      steps.push({
        id: `graded-${id}`,
        phase: "local",
        label: `生成文章 ${id} 的 Lv.1 / Lv.2 分级版本`,
        cmd: nodeBin,
        args: ["scripts/generate-graded-levels.js", "--article", id],
        displayCmd: `node scripts/generate-graded-levels.js --article ${id}`,
        skipped: false
      });
      steps.push({
        id: `enrich-${id}`,
        phase: "local",
        label: `补齐文章 ${id} 的离线词库与助学数据`,
        cmd: nodeBin,
        args: ["scripts/enrich-learning-data.js", "--dict", "--article", id],
        displayCmd: `node scripts/enrich-learning-data.js --dict --article ${id}`,
        skipped: false
      });
      steps.push({
        id: `audio-${id}`,
        phase: "local",
        label: `预生成文章 ${id} 的 48kbps 单声道 MP3 音频`,
        cmd: nodeBin,
        args: ["scripts/generate-openai-audio.js", "--article", id],
        displayCmd: `node scripts/generate-openai-audio.js --article ${id}`,
        skipped: opts.skipAudio,
        skipReason: opts.skipAudio ? "--skip-audio" : null
      });
    }
  }

  steps.push({
    id: "build-site",
    phase: "local",
    label: "构建全站 HTML 与离线词库 assets/shared-dict.js",
    cmd: nodeBin,
    args: ["scripts/build-site.js"],
    displayCmd: "node scripts/build-site.js",
    skipped: false
  });

  const verifyArgs = ["scripts/verify-site.js"];
  if (!opts.deploy && opts.articles.length > 0) {
    verifyArgs.push("--articles", opts.articles.join(","));
  }
  steps.push({
    id: "verify-site",
    phase: "verify",
    label: opts.deploy ? "全站发布前只读质检（100% PASS 门禁）" : "发布前只读质检",
    cmd: nodeBin,
    args: verifyArgs,
    displayCmd: `node ${verifyArgs.join(" ")}`,
    skipped: false
  });

  if (opts.deploy) {
    steps.push({
      id: "sync-r2",
      phase: "deploy",
      label: "增量同步新增 MP3 音频至 Cloudflare R2 (bilingoread-audio)",
      cmd: nodeBin,
      args: ["scripts/sync-r2-audio.js", ...opts.audioArgs],
      displayCmd: ["node scripts/sync-r2-audio.js", ...opts.audioArgs].join(" "),
      skipped: !opts.audioArgs.length,
      skipReason: opts.skipAudio ? "--skip-audio" : opts.audioArgs.length ? null : "未指定本次音频范围，仅演习"
    });

    const lockedBin = wranglerInfo
      ? wranglerInfo.cmd
      : path.join(opts.rootDir, "node_modules", ".bin", "wrangler");
    const lockedVer = wranglerInfo ? wranglerInfo.version : "unverified";
    const pagesScriptArgs = [
      "scripts/deploy-cloudflare.js",
      "--pages-only",
      "--root",
      opts.rootDir,
      "--wrangler-bin",
      lockedBin,
      "--wrangler-version",
      lockedVer
    ];

    steps.push({
      id: "deploy-pages",
      phase: "deploy",
      label: `白名单安全打包并部署至 Cloudflare Pages (锁定本地 ${lockedBin} @ v${lockedVer})`,
      cmd: nodeBin,
      args: pagesScriptArgs,
      displayCmd: `node scripts/deploy-cloudflare.js --pages-only --root ${opts.rootDir} --wrangler-bin ${lockedBin} --wrangler-version ${lockedVer}`,
      skipped: false
    });
  }

  return steps;
}

function formatPlanReport(result) {
  const lines = [];
  const modeLabel = result.mode === "dry-run"
    ? "DRY-RUN 安全演习模式（只读预检，零写入、零外部 API/线上变更）"
    : result.deploy
      ? "APPLY + DEPLOY 正式构建与线上发布模式"
      : "APPLY 本地生成与构建模式（不发布线上）";

  lines.push("============================================================");
  lines.push("bilingo-publish · 双语阅读站发布编排流水线");
  lines.push(`运行模式: ${modeLabel}`);
  lines.push(`站点目录: ${result.rootDir}`);
  lines.push(`目标范围: ${result.articles.length > 0 ? `文章 ${result.articles.join(", ")}` : "全站"}`);
  if (result.skipAudio) lines.push("音频选项: --skip-audio（跳过音频生成与 R2 同步）");
  if (result.wrangler) {
    lines.push(`Wrangler: 锁定版本 v${result.wrangler.version}（来源: ${result.wrangler.source}）`);
  }
  lines.push("============================================================");

  lines.push("\n[1/3] 预检结果（Preflight）:");
  for (const item of result.preflight) {
    const tag = item.ok ? "[PASS]" : "[FAIL]";
    lines.push(`  ${tag} ${item.id}: ${item.detail}`);
  }

  lines.push("\n[2/3] 编排步骤清单:");
  result.steps.forEach((step, idx) => {
    const num = `${idx + 1}/${result.steps.length}`;
    if (step.skipped) {
      lines.push(`  [${num}] [SKIP] ${step.label} (${step.skipReason})`);
    } else if (result.mode === "dry-run") {
      lines.push(`  [${num}] [PLAN] ${step.label}`);
      lines.push(`         $ ${step.displayCmd}`);
    } else {
      const tag = step.executed ? "[DONE]" : "[WAIT]";
      lines.push(`  [${num}] ${tag} ${step.label}`);
    }
  });

  if (result.verifyReport) {
    lines.push("\n[3/3] 只读质检摘要（verify-site.js）:");
    for (const c of result.verifyReport.checks) {
      const tag = c.status === "pass" ? "[PASS]" : c.status === "warn" ? "[WARN]" : "[FAIL]";
      lines.push(`  ${tag} ${c.name} — ${c.summary}`);
      if (c.status !== "pass" && c.details && c.details.length > 0) {
        for (const d of c.details.slice(0, 10)) {
          lines.push(`         - ${d}`);
        }
      }
    }
  }

  lines.push("------------------------------------------------------------");
  lines.push(`最终状态: ${result.ok ? "OK" : "BLOCKED / FAILED"}${result.error ? ` — ${result.error}` : ""}`);
  return lines.join("\n");
}

function runPipeline(opts) {
  const preflight = [];

  // 1. 强制检查 ffmpeg -version（不可用则硬停）
  const ffmpegCheck = preflightFfmpeg();
  preflight.push(ffmpegCheck);

  // 2. 校验输入文章格式与 catalog.json
  const inputCheck = preflightArticleInputs(opts.rootDir, opts.articles);
  preflight.push(inputCheck);

  // 3. 解析并核验项目本地锁定版本 node_modules/.bin/wrangler（严禁回退 npx 或全局未锁定二进制）
  let wranglerInfo = null;
  let wranglerErr = null;
  let pinnedVersion = null;
  try {
    pinnedVersion = getPinnedWranglerVersion(opts.rootDir);
  } catch (err) {
    wranglerErr = err.message;
  }

  if (!wranglerErr) {
    try {
      wranglerInfo = resolveLockedWrangler(opts.rootDir, pinnedVersion);
      preflight.push({
        id: "wrangler_pin",
        ok: true,
        detail: `已锁定本地二进制 ${wranglerInfo.cmd} (v${wranglerInfo.version}，已通过 --version 一致性核验)`
      });
    } catch (err) {
      if (opts.deploy) {
        wranglerErr = err.message;
        preflight.push({
          id: "wrangler_pin",
          ok: false,
          detail: err.message
        });
      } else {
        preflight.push({
          id: "wrangler_pin",
          ok: true,
          detail: `package.json 已精确锁定 wrangler@${pinnedVersion}（当前非 --deploy 模式不调用 wrangler；执行 --deploy 时强制核验项目本地 node_modules/.bin/wrangler@${pinnedVersion}，严禁回退 npx）`
        });
      }
    }
  } else {
    preflight.push({
      id: "wrangler_pin",
      ok: false,
      detail: wranglerErr
    });
  }

  // 4. 如传入 --deploy，强制检查 git 工作区干净 + 预演白名单打包与敏感内容深度扫描
  if (opts.deploy) {
    preflight.push(preflightGitClean(opts.rootDir));
    if (!opts.skipAudio && (opts.apply || opts.audioArgs.length)) {
      try {
        const { pending } = planAudio(opts.rootDir, opts.audioArgs);
        preflight.push({ id: "audio_scope", ok: true, detail: `本次待上传 ${pending.length} 个音频文件` });
      } catch (err) {
        preflight.push({ id: "audio_scope", ok: false, detail: err.message });
      }
    }
    try {
      const staged = stagePagesBundle(opts.rootDir);
      const count = staged.files.length;
      fs.rmSync(staged.stageDir, { recursive: true, force: true });
      preflight.push({
        id: "pages_bundle_allowlist",
        ok: true,
        detail: `白名单打包与敏感凭据扫描预检通过（共 ${count} 个公开静态文件）`
      });
    } catch (err) {
      preflight.push({
        id: "pages_bundle_allowlist",
        ok: false,
        detail: err.message
      });
    }
  }

  const steps = buildExecutionPlan(opts, wranglerInfo);

  // 若核心预检失败（或 --deploy 模式下任一部署预检门禁未过），立刻硬停阻断
  const hasBlockingPreflightFailure =
    !ffmpegCheck.ok ||
    !inputCheck.ok ||
    Boolean(wranglerErr) ||
    (opts.deploy && preflight.some((p) => !p.ok));
  if (hasBlockingPreflightFailure) {
    const firstFail = preflight.find((p) => !p.ok);
    return {
      ok: false,
      mode: opts.dryRun ? "dry-run" : "apply",
      deploy: opts.deploy,
      rootDir: opts.rootDir,
      articles: opts.articles,
      skipAudio: opts.skipAudio,
      wrangler: wranglerInfo
        ? { cmd: wranglerInfo.cmd, version: wranglerInfo.version, source: wranglerInfo.source }
        : null,
      preflight,
      steps,
      verifyReport: null,
      error: firstFail ? firstFail.detail : "预检未通过"
    };
  }

  // DRY-RUN 模式：只跑只读 verify-site.js，绝不写任何文件、绝不调用付费/线上命令
  if (opts.dryRun) {
    const verifyReport = verifySite({
      rootDir: opts.rootDir,
      articles: opts.deploy ? [] : opts.articles
    });
    const gitFailed = preflight.some((p) => !p.ok);
    const allOk = !gitFailed && verifyReport.ok;
    const error = gitFailed
      ? preflight.find((p) => !p.ok).detail
      : !verifyReport.ok
        ? `发布前质检未通过（失败 ${verifyReport.summary.failed} 项）`
        : null;

    return {
      ok: allOk,
      mode: "dry-run",
      deploy: opts.deploy,
      rootDir: opts.rootDir,
      articles: opts.articles,
      skipAudio: opts.skipAudio,
      wrangler: wranglerInfo ? { version: wranglerInfo.version, source: wranglerInfo.source } : null,
      preflight,
      steps,
      verifyReport,
      error
    };
  }

  // APPLY 模式（仅在显式 --apply 时进入）
  // 如果同时带了 --deploy，在任何写入前先检查 git 工作区干净门禁
  if (opts.deploy) {
    const gitItem = preflight.find((p) => p.id === "git_clean");
    if (gitItem && !gitItem.ok) {
      return {
        ok: false,
        mode: "apply",
        deploy: true,
        rootDir: opts.rootDir,
        articles: opts.articles,
        skipAudio: opts.skipAudio,
        wrangler: wranglerInfo ? { version: wranglerInfo.version, source: wranglerInfo.source } : null,
        preflight,
        steps,
        verifyReport: null,
        error: gitItem.detail
      };
    }
  }

  // 执行本地阶段步骤
  for (const step of steps) {
    if (step.phase !== "local") continue;
    if (step.skipped) continue;
    if (!opts.json) {
      console.log(`\n>>> [EXEC] ${step.label}`);
      console.log(`    $ ${step.displayCmd}`);
    }
    execFileSync(step.cmd, step.args, {
      cwd: opts.rootDir,
      stdio: opts.json ? "pipe" : "inherit"
    });
    step.executed = true;
  }

  // 本地构建完成后运行只读质检门禁
  const verifyReport = verifySite({
    rootDir: opts.rootDir,
    articles: opts.deploy ? [] : opts.articles
  });
  const verifyStep = steps.find((s) => s.id === "verify-site");
  if (verifyStep) verifyStep.executed = true;

  if (!verifyReport.ok) {
    return {
      ok: false,
      mode: "apply",
      deploy: opts.deploy,
      rootDir: opts.rootDir,
      articles: opts.articles,
      skipAudio: opts.skipAudio,
      wrangler: wranglerInfo ? { version: wranglerInfo.version, source: wranglerInfo.source } : null,
      preflight,
      steps,
      verifyReport,
      error: `发布前质检未通过（失败 ${verifyReport.summary.failed} 项），已阻断后续步骤`
    };
  }

  // 若显式同时传入 --apply --deploy，在部署前再次确认 git 工作区干净
  if (opts.deploy) {
    const recheckGit = preflightGitClean(opts.rootDir);
    if (!recheckGit.ok) {
      return {
        ok: false,
        mode: "apply",
        deploy: true,
        rootDir: opts.rootDir,
        articles: opts.articles,
        skipAudio: opts.skipAudio,
        wrangler: wranglerInfo ? { version: wranglerInfo.version, source: wranglerInfo.source } : null,
        preflight: [...preflight, { ...recheckGit, id: "git_clean_post_build" }],
        steps,
        verifyReport,
        error: `本地构建产生了未提交改动，请先 commit 后再执行 --apply --deploy（${recheckGit.detail}）`
      };
    }

    for (const step of steps) {
      if (step.phase !== "deploy") continue;
      if (step.skipped) continue;
      if (!opts.json) {
        console.log(`\n>>> [DEPLOY] ${step.label}`);
        console.log(`    $ ${step.displayCmd}`);
      }
      execFileSync(step.cmd, step.args, {
        cwd: opts.rootDir,
        stdio: opts.json ? "pipe" : "inherit"
      });
      step.executed = true;
    }
  }

  return {
    ok: true,
    mode: "apply",
    deploy: opts.deploy,
    rootDir: opts.rootDir,
    articles: opts.articles,
    skipAudio: opts.skipAudio,
    wrangler: wranglerInfo ? { version: wranglerInfo.version, source: wranglerInfo.source } : null,
    preflight,
    steps,
    verifyReport,
    error: null
  };
}

function printHelp() {
  console.log(`bilingo-publish · 双语阅读站一键编排发布与发布前质检 CLI

用法:
  bilingo-publish [选项]

默认行为:
  不带 --apply 时默认运行在 --dry-run 安全演习模式：只执行预检与只读质检
  （scripts/verify-site.js）并打印精确计划步骤，绝不写本地、绝不调外部 API、绝不发布线上。

选项:
  --dry-run             安全演习模式（默认）
  --apply               执行本地生成（分级/词库/音频）与站点构建，并运行质检
  --deploy              部署至 Cloudflare R2 与 Pages（仅在显式同时带 --apply --deploy 时生效，
                        且禁止与 --article/--articles 同用；搭配 --dry-run --deploy 可只读演习部署前全部门禁校验）
  --article <id>        指定单篇文章编号（如 --article 16）
  --articles <1,2,3>    指定多篇文章编号（逗号分隔）
  --audio 16,kids-02    仅同步指定篇目的登记音频，部署时与 --skip-audio 二选一\n  --replace-audio       仅用于授权重做指定篇目的历史音频，不覆盖共享词音\n  --skip-audio          跳过音频生成与 R2 音频同步
  --json                以 JSON 格式输出预检、计划步骤与质检结果
  --root <dir>          指定站点根目录（默认自动定位 /Users/leo/bilingual-articles）
  -h, --help            显示此帮助信息
`);
}

module.exports = {
  parseCliArgs,
  buildExecutionPlan,
  runPipeline,
  preflightFfmpeg,
  preflightArticleInputs,
  preflightGitClean,
  getPinnedWranglerVersion,
  resolveLockedWrangler
};

if (require.main === module) {
  let opts;
  try {
    opts = parseCliArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[bilingo-publish] ${err.message}`);
    process.exit(2);
  }

  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  try {
    const result = runPipeline(opts);
    if (opts.json) {
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.log(formatPlanReport(result));
    }
    process.exit(result.ok ? 0 : 1);
  } catch (err) {
    console.error(`[bilingo-publish] 执行失败: ${err.message}`);
    process.exit(1);
  }
}
