#!/usr/bin/env node
/**
 * 双语阅读站发布前只读质检脚本（零副作用、零密钥读取）
 *
 * 用法：
 *   node scripts/verify-site.js
 *   node scripts/verify-site.js --article 16
 *   node scripts/verify-site.js --articles 15,16 --json
 */

"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const DEFAULT_ROOT = path.resolve(__dirname, "..");

const FRAGMENT_SKIP = new Set([
  "re", "ve", "ll", "nt", "don", "doesn", "didn", "isn", "aren",
  "wasn", "weren", "haven", "hasn", "couldn", "wouldn", "shouldn", "won"
]);

// 显式校勘/审校/译注/待办方括号模式
const EXPLICIT_EDITORIAL_BRACKET_RE =
  /(?:\[|【)\s*(?:校勘|校注|译注|译者注|编者按|编注|原文如此|原文|待校|待补|待定|待确认|待核|注[:：]|按[:：]|补充|删改|审校|校对|TODO|FIXME|TBD|NOTE|sic)\b[^\]】]*(?:\]|】)/i;

function normalizeArticleId(raw) {
  const s = String(raw || "").trim();
  if (!/^\d+$/.test(s)) {
    throw new Error(`非法文章编号 "${raw}"（必须是纯数字，如 16 或 01）`);
  }
  return s.padStart(2, "0");
}

function parseCliArgs(argv) {
  const opts = {
    rootDir: DEFAULT_ROOT,
    articles: [],
    json: false,
    help: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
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
  return opts;
}

function readJsonSafe(filePath) {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return { ok: true, data: JSON.parse(raw) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

function readIgnoreEntries(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  const entries = new Set();
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    entries.add(line.replace(/\/+$/, ""));
  }
  return entries;
}

function lookupLocalDict(dict, irr, raw) {
  const w = String(raw || "").toLowerCase().replace(/[’']s$/, "");
  const has = (k) => dict[k] || dict[k.toUpperCase()] || null;
  if (has(w)) return true;
  if (irr[w] && has(irr[w])) return true;

  const cands = [];
  if (w.endsWith("ies")) cands.push(w.slice(0, -3) + "y");
  if (w.endsWith("ied")) cands.push(w.slice(0, -3) + "y");
  if (w.endsWith("es")) cands.push(w.slice(0, -2));
  if (w.endsWith("s")) cands.push(w.slice(0, -1));
  if (w.endsWith("ed")) {
    cands.push(w.slice(0, -2), w.slice(0, -1));
    if (/(.)\1ed$/.test(w)) cands.push(w.slice(0, -3));
  }
  if (w.endsWith("ing")) {
    cands.push(w.slice(0, -3), w.slice(0, -3) + "e");
    if (/(.)\1ing$/.test(w)) cands.push(w.slice(0, -4));
  }
  if (w.endsWith("ly")) cands.push(w.slice(0, -2));
  if (w.endsWith("er")) {
    cands.push(w.slice(0, -2), w.slice(0, -1));
    if (w.endsWith("ier")) cands.push(w.slice(0, -3) + "y");
  }
  if (w.endsWith("est")) {
    cands.push(w.slice(0, -3), w.slice(0, -2));
    if (w.endsWith("iest")) cands.push(w.slice(0, -4) + "y");
  }
  if (w.endsWith("ment")) cands.push(w.slice(0, -4));
  if (w.endsWith("tion")) cands.push(w.slice(0, -4) + "e", w.slice(0, -4));

  for (const c of cands) {
    if (c.length >= 2 && has(c)) return true;
  }
  return false;
}

function checkIgnoreRules(rootDir) {
  const details = [];
  const required = [".env*", "scripts", "data"];

  for (const filename of [".assetsignore", ".cfignore"]) {
    const filePath = path.join(rootDir, filename);
    const entries = readIgnoreEntries(filePath);
    if (!entries) {
      details.push(`缺少忽略配置文件：${filename}`);
      continue;
    }
    for (const req of required) {
      if (!entries.has(req)) {
        details.push(`${filename} 缺少防泄露规则：${req}`);
      }
    }
    if (!entries.has("assets/audio")) {
      details.push(`${filename} 缺少大音频排除规则：assets/audio`);
    }
  }

  const gitignorePath = path.join(rootDir, ".gitignore");
  const gitEntries = readIgnoreEntries(gitignorePath);
  if (!gitEntries) {
    details.push("缺少 .gitignore");
  } else if (!gitEntries.has(".env*") && !gitEntries.has(".env.local")) {
    details.push(".gitignore 缺少 .env.local 或 .env* 防提交规则");
  }

  return {
    id: "ignore_rules",
    name: "敏感文件防泄露规则（.assetsignore / .cfignore / .gitignore）",
    status: details.length === 0 ? "pass" : "fail",
    summary:
      details.length === 0
        ? ".assetsignore、.cfignore 均已排除 .env* / scripts / data / assets/audio，且 .gitignore 已防护 .env"
        : `发现 ${details.length} 项忽略规则缺陷`,
    details
  };
}

function checkKeyIsolation(rootDir) {
  const details = [];
  const warnings = [];

  // 1. 阻断仓库根目录出现任何含真实键值的 .env* 文件（只报告文件名/行号/键名，绝不打印值）
  let rootEntries = [];
  try {
    rootEntries = fs.readdirSync(rootDir, { withFileTypes: true });
  } catch (err) {
    details.push(`无法读取站点根目录以校验 .env 隔离: ${err.message}`);
  }

  const validKeyRe = /^[A-Za-z_][A-Za-z0-9_]*$/;
  const isSecretFileName = (name) =>
    name === ".env" ||
    name.startsWith(".env.") ||
    name === ".dev.vars" ||
    name.startsWith(".dev.vars.") ||
    name.endsWith(".env");

  for (const entry of rootEntries) {
    if (!entry.isFile() && !entry.isSymbolicLink()) continue;
    if (!isSecretFileName(entry.name)) continue;
    if (entry.name === ".env.example") continue;
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isSymbolicLink()) {
      details.push(`禁止在仓库根目录存在密钥文件软链接 ${entry.name}，请移除`);
      continue;
    }
    let raw = "";
    try {
      raw = fs.readFileSync(fullPath, "utf8");
    } catch (err) {
      details.push(`无法读取 ${entry.name}: ${err.message}`);
      continue;
    }
    const lines = raw.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].trim();
      if (!s || s.startsWith("#")) continue;
      const eqIdx = s.indexOf("=");
      if (eqIdx > 0) {
        const rawKey = s.slice(0, eqIdx).replace(/^export\s+/, "").trim();
        const safeKey = validKeyRe.test(rawKey) ? rawKey : "<非法键名已隐藏>";
        const valPart = s
          .slice(eqIdx + 1)
          .replace(/\s+#.*$/, "")
          .trim()
          .replace(/^(['"])(.*)\1$/, "$2")
          .trim();
        if (valPart.length > 0) {
          details.push(
            `禁止在仓库根目录 ${entry.name}:${i + 1} 存放非空键值（${safeKey}=***），请移至 ~/.config/bilingoread/openai.env`
          );
        }
      } else {
        details.push(`仓库根目录 ${entry.name}:${i + 1} 存在非注释内容，请清理或移出仓库`);
      }
    }
  }

  // 2. 校验仓库外私有密钥目录与文件权限（仅 stat 权限位，绝不读取文件内容）
  const extDir = path.join(os.homedir(), ".config", "bilingoread");
  const extEnv = path.join(extDir, "openai.env");
  if (fs.existsSync(extDir)) {
    try {
      const dirMode = fs.statSync(extDir).mode & 0o777;
      if ((dirMode & 0o077) !== 0) {
        details.push(`私有密钥目录 ~/.config/bilingoread 权限过宽（${dirMode.toString(8)}），请执行 chmod 700`);
      }
    } catch (err) {
      warnings.push(`无法校验 ~/.config/bilingoread 权限: ${err.message}`);
    }
  }
  if (fs.existsSync(extEnv)) {
    try {
      const fileMode = fs.statSync(extEnv).mode & 0o777;
      if ((fileMode & 0o177) !== 0) {
        details.push(`私有密钥文件 ~/.config/bilingoread/openai.env 权限应为 600 或 400（当前 ${fileMode.toString(8)}），请执行 chmod 600`);
      }
    } catch (err) {
      warnings.push(`无法校验 ~/.config/bilingoread/openai.env 权限: ${err.message}`);
    }
  }

  const status = details.length > 0 ? "fail" : warnings.length > 0 ? "warn" : "pass";
  return {
    id: "key_isolation",
    name: "密钥外置隔离与防复发门禁（仓库零密钥 + 600 权限）",
    status,
    summary:
      status === "pass"
        ? "仓库根目录无含值 .env* 密钥文件，且外部私有密钥路径权限合规（700/600）"
        : status === "warn"
        ? `发现 ${warnings.length} 项权限校验提醒`
        : `发现 ${details.length} 项密钥隔离违规`,
    details: [...details, ...warnings]
  };
}

function checkCatalogAndArtifacts(rootDir, targetArticleIds) {
  const dataDir = path.join(rootDir, "data");
  const catalogPath = path.join(dataDir, "catalog.json");
  const details = [];

  if (!fs.existsSync(catalogPath)) {
    return {
      check: {
        id: "catalog_and_artifacts",
        name: "catalog.json 结构与源文件/构建产物完整性",
        status: "fail",
        summary: "缺少 data/catalog.json",
        details: ["未找到 data/catalog.json"]
      },
      catalog: [],
      selectedEntries: [],
      loadedDocs: new Map()
    };
  }

  const parsedCatalog = readJsonSafe(catalogPath);
  if (!parsedCatalog.ok || !Array.isArray(parsedCatalog.data) || parsedCatalog.data.length === 0) {
    return {
      check: {
        id: "catalog_and_artifacts",
        name: "catalog.json 结构与源文件/构建产物完整性",
        status: "fail",
        summary: "data/catalog.json 非法或为空数组",
        details: [parsedCatalog.ok ? "catalog.json 必须是非空数组" : `JSON 解析失败：${parsedCatalog.error}`]
      },
      catalog: [],
      selectedEntries: [],
      loadedDocs: new Map()
    };
  }

  const catalog = parsedCatalog.data;
  const seenNum = new Set();
  const seenSlug = new Set();
  const seenFile = new Set();
  const seenDataFile = new Set();
  const byNum = new Map();

  catalog.forEach((entry, idx) => {
    if (!entry || typeof entry !== "object") {
      details.push(`catalog[${idx}] 不是有效对象`);
      return;
    }
    for (const field of ["num", "slug", "file", "dataFile"]) {
      if (typeof entry[field] !== "string" || !entry[field].trim()) {
        details.push(`catalog[${idx}] 缺少非空字符串字段 ${field}`);
      }
    }
    if (entry.num) {
      if (!/^\d{2,}$/.test(entry.num)) {
        details.push(`catalog[${idx}].num 格式异常："${entry.num}"（应为两位及以上数字）`);
      }
      if (seenNum.has(entry.num)) details.push(`catalog.json 存在重复编号：${entry.num}`);
      seenNum.add(entry.num);
      byNum.set(entry.num, entry);
    }
    if (entry.slug) {
      if (seenSlug.has(entry.slug)) details.push(`catalog.json 存在重复 slug：${entry.slug}`);
      seenSlug.add(entry.slug);
    }
    if (entry.file) {
      if (seenFile.has(entry.file)) details.push(`catalog.json 存在重复 HTML 文件名：${entry.file}`);
      seenFile.add(entry.file);
    }
    if (entry.dataFile) {
      if (seenDataFile.has(entry.dataFile)) details.push(`catalog.json 存在重复 dataFile：${entry.dataFile}`);
      seenDataFile.add(entry.dataFile);
    }
  });

  let selectedEntries = catalog;
  if (targetArticleIds.length > 0) {
    selectedEntries = [];
    for (const id of targetArticleIds) {
      const hit = byNum.get(id);
      if (!hit) {
        details.push(`目标文章编号 ${id} 不存在于 data/catalog.json`);
      } else {
        selectedEntries.push(hit);
      }
    }
  }

  // 加载全站文章 JSON（词库合并需要全站数据，但结构错误只对目标范围严格计入，同时检查全站可读性）
  const loadedDocs = new Map();
  for (const entry of catalog) {
    if (!entry || !entry.dataFile) continue;
    const srcPath = path.join(dataDir, entry.dataFile);
    const isTarget = selectedEntries.includes(entry);
    if (!fs.existsSync(srcPath)) {
      if (isTarget) details.push(`文章 ${entry.num} 缺少数据源文件：data/${entry.dataFile}`);
      continue;
    }
    const parsedDoc = readJsonSafe(srcPath);
    if (!parsedDoc.ok || !parsedDoc.data || typeof parsedDoc.data !== "object") {
      if (isTarget) details.push(`文章 ${entry.num} 源文件 JSON 非法（data/${entry.dataFile}）：${parsedDoc.error || "无效对象"}`);
      continue;
    }
    const doc = parsedDoc.data;
    loadedDocs.set(entry.num, doc);

    if (isTarget) {
      if (doc.num !== entry.num) details.push(`文章 ${entry.num} 数据字段 num="${doc.num}" 与 catalog 不一致`);
      if (doc.file !== entry.file) details.push(`文章 ${entry.num} 数据字段 file="${doc.file}" 与 catalog 不一致`);
      if (!doc.titleZh || !doc.titleEn) details.push(`文章 ${entry.num} 缺少 titleZh 或 titleEn`);
      if (!Array.isArray(doc.P) || doc.P.length === 0) details.push(`文章 ${entry.num} 缺少非空原版段落数组 P`);
      if (!doc.LEVELS || !Array.isArray(doc.LEVELS.lv1?.P) || doc.LEVELS.lv1.P.length === 0) {
        details.push(`文章 ${entry.num} 缺少 Lv.1 阶梯版段落 LEVELS.lv1.P`);
      }
      if (!doc.LEVELS || !Array.isArray(doc.LEVELS.lv2?.P) || doc.LEVELS.lv2.P.length === 0) {
        details.push(`文章 ${entry.num} 缺少 Lv.2 阶梯版段落 LEVELS.lv2.P`);
      }

      const htmlPath = path.join(rootDir, entry.file);
      if (!fs.existsSync(htmlPath)) {
        details.push(`文章 ${entry.num} 缺少构建产物 HTML：${entry.file}`);
      } else if (fs.statSync(htmlPath).size === 0) {
        details.push(`文章 ${entry.num} 构建产物 HTML 为空文件：${entry.file}`);
      }
    }
  }

  // 核心站点构建产物检查
  const coreArtifacts = [
    "index.html",
    "assets/shared-dict.js",
    "assets/reader.js",
    "assets/reader.css"
  ];
  if (fs.existsSync(path.join(dataDir, "kids-stories.json"))) {
    coreArtifacts.push("kids.html", "assets/kids.js", "assets/kids.css");
  }
  for (const rel of coreArtifacts) {
    const full = path.join(rootDir, rel);
    if (!fs.existsSync(full)) {
      details.push(`缺少核心站点产物：${rel}`);
    } else if (fs.statSync(full).size === 0) {
      details.push(`核心站点产物为空文件：${rel}`);
    }
  }

  return {
    check: {
      id: "catalog_and_artifacts",
      name: "catalog.json 结构与源文件/构建产物完整性",
      status: details.length === 0 ? "pass" : "fail",
      summary:
        details.length === 0
          ? `catalog.json 合法（共 ${catalog.length} 篇，校验 ${selectedEntries.length} 篇），源文件、三阶结构与 HTML 产物全部齐全`
          : `发现 ${details.length} 项目录结构或产物缺失问题`,
      details
    },
    catalog,
    selectedEntries,
    loadedDocs
  };
}

function checkOfflineDictCoverage(rootDir, selectedEntries, loadedDocs) {
  const dataDir = path.join(rootDir, "data");
  const details = [];

  const coreDictPath = path.join(dataDir, "core-dict.json");
  const coreIrrPath = path.join(dataDir, "core-irregulars.json");
  const sharedDictJsPath = path.join(rootDir, "assets/shared-dict.js");

  const coreDictRes = fs.existsSync(coreDictPath) ? readJsonSafe(coreDictPath) : { ok: false, error: "文件不存在" };
  const coreIrrRes = fs.existsSync(coreIrrPath) ? readJsonSafe(coreIrrPath) : { ok: false, error: "文件不存在" };

  if (!coreDictRes.ok) details.push(`无法读取 data/core-dict.json：${coreDictRes.error}`);
  if (!coreIrrRes.ok) details.push(`无法读取 data/core-irregulars.json：${coreIrrRes.error}`);

  if (fs.existsSync(sharedDictJsPath)) {
    try {
      const code = fs.readFileSync(sharedDictJsPath, "utf8");
      new Function(code);
    } catch (err) {
      details.push(`assets/shared-dict.js 语法错误：${err.message}`);
    }
  } else {
    details.push("缺少构建产物 assets/shared-dict.js");
  }

  const combinedDict = coreDictRes.ok ? { ...coreDictRes.data } : {};
  const combinedIrr = coreIrrRes.ok ? { ...coreIrrRes.data } : {};

  for (const doc of loadedDocs.values()) {
    for (const [k, v] of Object.entries(doc.G || {})) {
      if (v && String(v).includes("|")) combinedDict[k.toLowerCase()] = v;
    }
    for (const [k, v] of Object.entries(doc.IRR || {})) {
      if (k && v) combinedIrr[k.toLowerCase()] = String(v).toLowerCase();
    }
  }

  const allUniqueWords = new Set();
  const missingWords = new Set();

  for (const entry of selectedEntries) {
    const doc = loadedDocs.get(entry.num);
    if (!doc) continue;
    const allRows = [
      ...(doc.P || []),
      ...(doc.LEVELS?.lv1?.P || []),
      ...(doc.LEVELS?.lv2?.P || [])
    ];
    for (const row of allRows) {
      if (!Array.isArray(row) || row[0] === "img") continue;
      const tokens = String(row[1] || "").split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/);
      for (const tok of tokens) {
        if (!/[A-Za-z]/.test(tok)) continue;
        const norm = tok.replace(/’/g, "'").replace(/'s$/i, "").toLowerCase();
        if (norm.length < 2 || FRAGMENT_SKIP.has(norm)) continue;
        allUniqueWords.add(norm);
        if (!lookupLocalDict(combinedDict, combinedIrr, norm)) {
          missingWords.add(norm);
        }
      }
    }
  }

  const total = allUniqueWords.size;
  const missingList = Array.from(missingWords).sort();
  const covered = total - missingList.length;
  const coveragePct = total === 0 ? 100 : Number(((covered / total) * 100).toFixed(2));

  if (missingList.length > 0) {
    details.push(
      `离线词库未覆盖 ${missingList.length}/${total} 个唯一英文词（覆盖率 ${coveragePct}%），示例：${missingList.slice(0, 30).join(", ")}`
    );
  }

  return {
    id: "offline_dict_coverage",
    name: "离线词库覆盖率检查（三阶全文）",
    status: details.length === 0 ? "pass" : "fail",
    summary:
      details.length === 0
        ? `离线词库覆盖率 ${coveragePct}%（${covered}/${total} 唯一词，词库总词条 ${Object.keys(combinedDict).length}）`
        : `离线词库覆盖率 ${coveragePct}%（缺失 ${missingList.length} 词）`,
    metrics: {
      totalUniqueWords: total,
      coveredWords: covered,
      missingWordsCount: missingList.length,
      coveragePct,
      dictEntries: Object.keys(combinedDict).length
    },
    details
  };
}

function checkContentMarkupArtifacts(selectedEntries, loadedDocs) {
  const details = [];

  for (const entry of selectedEntries) {
    const doc = loadedDocs.get(entry.num);
    if (!doc) continue;

    const layers = [
      ["lv3", doc.P || []],
      ["lv1", doc.LEVELS?.lv1?.P || []],
      ["lv2", doc.LEVELS?.lv2?.P || []]
    ];

    for (const [tier, rows] of layers) {
      rows.forEach((row, idx) => {
        if (!Array.isArray(row) || row[0] === "img") return;
        const en = String(row[1] || "");
        const zh = String(row[2] || "");
        const loc = `文章 ${entry.num} (${tier}[${idx}])`;

        if (/\*\*/.test(en)) details.push(`${loc} 英文残留 Markdown 粗体标记 "**"`);
        if (/\*\*/.test(zh)) details.push(`${loc} 中文残留 Markdown 粗体标记 "**"`);
        if (/(?:^|\n)\s*#{1,6}\s/.test(en)) details.push(`${loc} 英文残留 Markdown 标题标记 "#"`);
        if (/(?:^|\n)\s*#{1,6}\s/.test(zh)) details.push(`${loc} 中文残留 Markdown 标题标记 "#"`);

        const enEditMatch = en.match(EXPLICIT_EDITORIAL_BRACKET_RE);
        if (enEditMatch) details.push(`${loc} 英文残留校勘/待办方括号：${enEditMatch[0]}`);
        const zhEditMatch = zh.match(EXPLICIT_EDITORIAL_BRACKET_RE);
        if (zhEditMatch) details.push(`${loc} 中文残留校勘/待办方括号：${zhEditMatch[0]}`);

        // 中文出现方括号 [...] 但英文段落本身不包含方括号（排除原文自带的代码/占位符如 [name]/[date]）
        const zhBracketMatch = zh.match(/\[[^\]\n]{1,40}\]/);
        if (zhBracketMatch && !en.includes("[")) {
          details.push(`${loc} 中文存在疑似校勘方括号（英文无对应方括号）：${zhBracketMatch[0]}`);
        }
      });
    }
  }

  return {
    id: "content_markup_artifacts",
    name: "正文残留标记检查（** / ## / 校勘方括号）",
    status: details.length === 0 ? "pass" : "fail",
    summary:
      details.length === 0
        ? `已检查 ${selectedEntries.length} 篇文章的三阶中英文正文，未发现残留 Markdown 或校勘方括号`
        : `发现 ${details.length} 处正文残留标记`,
    details: details.slice(0, 50)
  };
}

function checkAudioIntegrity(rootDir, selectedEntries, loadedDocs, isFullSite) {
  const details = [];
  let totalChecked = 0;
  let missingCount = 0;
  let zeroByteCount = 0;
  let tinyCount = 0;

  const inspectFile = (relPath, label) => {
    totalChecked++;
    const full = path.join(rootDir, relPath);
    if (!fs.existsSync(full)) {
      missingCount++;
      if (details.length < 40) details.push(`缺少音频（${label}）：${relPath}`);
      return;
    }
    const size = fs.statSync(full).size;
    if (size === 0) {
      zeroByteCount++;
      if (details.length < 40) details.push(`音频为 0 字节（${label}）：${relPath}`);
    } else if (size <= 256) {
      tinyCount++;
      if (details.length < 40) details.push(`音频异常过小（${size} 字节，${label}）：${relPath}`);
    }
  };

  for (const entry of selectedEntries) {
    const doc = loadedDocs.get(entry.num);
    if (!doc) continue;

    const lv3Dir = doc.audioDir || `assets/audio/${doc.num}`;
    (doc.P || []).forEach((row, idx) => {
      if (!Array.isArray(row) || row[0] === "img") return;
      if (!String(row[1] || "").trim()) return;
      inspectFile(`${lv3Dir}/p${String(idx).padStart(3, "0")}.mp3`, `文章 ${doc.num} lv3`);
    });

    if (doc.LEVELS?.lv1?.P) {
      const lv1Dir = doc.LEVELS.lv1.audioDir || `assets/audio/${doc.num}-lv1`;
      doc.LEVELS.lv1.P.forEach((row, idx) => {
        if (!Array.isArray(row) || row[0] === "img") return;
        if (!String(row[1] || "").trim()) return;
        inspectFile(`${lv1Dir}/p${String(idx).padStart(3, "0")}.mp3`, `文章 ${doc.num} lv1`);
      });
    }

    if (doc.LEVELS?.lv2?.P) {
      const lv2Dir = doc.LEVELS.lv2.audioDir || `assets/audio/${doc.num}-lv2`;
      doc.LEVELS.lv2.P.forEach((row, idx) => {
        if (!Array.isArray(row) || row[0] === "img") return;
        if (!String(row[1] || "").trim()) return;
        inspectFile(`${lv2Dir}/p${String(idx).padStart(3, "0")}.mp3`, `文章 ${doc.num} lv2`);
      });
    }
  }

  if (isFullSite) {
    const kidsPath = path.join(rootDir, "data/kids-stories.json");
    if (fs.existsSync(kidsPath)) {
      const parsedKids = readJsonSafe(kidsPath);
      if (parsedKids.ok && Array.isArray(parsedKids.data)) {
        for (const story of parsedKids.data) {
          (story.sentences || []).forEach((_, idx) => {
            inspectFile(`${story.audioDir}/s${idx}.mp3`, `少儿馆 ${story.id}`);
          });
          if (story.storyQuiz && story.storyQuiz.qEn) {
            inspectFile(`${story.audioDir}/quiz.mp3`, `少儿馆 ${story.id} quiz`);
          }
        }
      } else {
        details.push(`无法解析 data/kids-stories.json：${parsedKids.error || "无效数组"}`);
      }
    }
  }

  const badTotal = missingCount + zeroByteCount + tinyCount;
  if (badTotal > 40) {
    details.push(`... 其余 ${badTotal - 40} 条音频问题已省略`);
  }

  return {
    id: "audio_integrity",
    name: "音频文件存在性与基本完整性校验",
    status: details.length === 0 ? "pass" : "fail",
    summary:
      details.length === 0
        ? `已校验 ${totalChecked} 个 MP3 音频文件，全部存在且非空有效`
        : `共检查 ${totalChecked} 个音频：缺失 ${missingCount}，0 字节 ${zeroByteCount}，异常过小 ${tinyCount}`,
    metrics: {
      totalChecked,
      missingCount,
      zeroByteCount,
      tinyCount
    },
    details
  };
}

function isLocalRelativeRef(ref) {
  if (!ref) return false;
  const trimmed = String(ref).trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  if (/^(?:https?:|mailto:|tel:|javascript:|data:|\/\/)/i.test(trimmed)) return false;
  return true;
}

function stripQueryAndHash(ref) {
  return String(ref).split("#")[0].split("?")[0];
}

function checkHtmlLinksAndScripts(rootDir, selectedEntries, loadedDocs, isFullSite) {
  const details = [];
  let htmlFilesChecked = 0;
  let refsChecked = 0;

  const verifyLocalRef = (sourceLabel, rawRef) => {
    if (!isLocalRelativeRef(rawRef)) return;
    const cleanRel = stripQueryAndHash(rawRef);
    if (!cleanRel) return;
    refsChecked++;
    const resolved = path.resolve(rootDir, cleanRel);
    // 防路径穿越出项目目录
    const normalizedRoot = path.resolve(rootDir) + path.sep;
    if (resolved !== path.resolve(rootDir) && !resolved.startsWith(normalizedRoot)) {
      details.push(`${sourceLabel} 引用越界路径：${rawRef}`);
      return;
    }
    if (!fs.existsSync(resolved)) {
      details.push(`${sourceLabel} 存在坏链：${rawRef}`);
    }
  };

  const inspectHtmlFile = (relHtml) => {
    const fullPath = path.join(rootDir, relHtml);
    if (!fs.existsSync(fullPath)) return; // 已在 catalog_and_artifacts 报缺失
    htmlFilesChecked++;
    const html = fs.readFileSync(fullPath, "utf8");

    // 校验外部资源链接：<link href=...>, <script src=...>, <img src=...>, <a href=...>
    const attrRegex = /<(?:link|script|img|a)\b[^>]*?\b(?:href|src)\s*=\s*(?:"([^"]+)"|'([^']+)')/gi;
    let m;
    while ((m = attrRegex.exec(html)) !== null) {
      const ref = m[1] || m[2];
      verifyLocalRef(relHtml, ref);
    }

    // 校验内联 <script> 语法合法性
    const inlineScriptRegex = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
    let scriptIdx = 0;
    while ((m = inlineScriptRegex.exec(html)) !== null) {
      const fullTag = m[0];
      if (/\bsrc\s*=/.test(fullTag.slice(0, fullTag.indexOf(">")))) continue;
      const code = m[1];
      scriptIdx++;
      try {
        new Function(code);
      } catch (err) {
        details.push(`${relHtml} 内联 <script>#${scriptIdx} 语法错误：${err.message}`);
      }
    }
  };

  for (const entry of selectedEntries) {
    inspectHtmlFile(entry.file);
    const doc = loadedDocs.get(entry.num);
    if (doc) {
      if (doc.cover && doc.cover.src) {
        verifyLocalRef(`data/${entry.dataFile} (cover)`, doc.cover.src);
      }
      for (const row of doc.P || []) {
        if (Array.isArray(row) && row[0] === "img" && row[1]) {
          verifyLocalRef(`data/${entry.dataFile} (img)`, row[1]);
        }
      }
    }
  }

  if (isFullSite) {
    inspectHtmlFile("index.html");
    if (fs.existsSync(path.join(rootDir, "kids.html"))) {
      inspectHtmlFile("kids.html");
    }
    const kidsPath = path.join(rootDir, "data/kids-stories.json");
    if (fs.existsSync(kidsPath)) {
      const parsedKids = readJsonSafe(kidsPath);
      if (parsedKids.ok && Array.isArray(parsedKids.data)) {
        for (const story of parsedKids.data) {
          if (story.cover) verifyLocalRef(`kids-stories (${story.id} cover)`, story.cover);
          if (story.image) verifyLocalRef(`kids-stories (${story.id} image)`, story.image);
        }
      }
    }
  }

  return {
    id: "html_links_and_scripts",
    name: "本地构建产物 HTML 关键路径无坏链与脚本语法校验",
    status: details.length === 0 ? "pass" : "fail",
    summary:
      details.length === 0
        ? `已检查 ${htmlFilesChecked} 个 HTML 文件与 ${refsChecked} 条本地关键资源路径，0 坏链且内联脚本语法全部通过`
        : `发现 ${details.length} 处坏链或内联脚本错误`,
    metrics: {
      htmlFilesChecked,
      refsChecked
    },
    details: details.slice(0, 50)
  };
}

function verifySite(options = {}) {
  const rootDir = path.resolve(options.rootDir || DEFAULT_ROOT);
  const targetArticleIds = Array.isArray(options.articles) ? options.articles : [];
  const isFullSite = targetArticleIds.length === 0;

  const checks = [];
  checks.push(checkIgnoreRules(rootDir));
  checks.push(checkKeyIsolation(rootDir));

  const catalogRes = checkCatalogAndArtifacts(rootDir, targetArticleIds);
  checks.push(catalogRes.check);

  checks.push(checkOfflineDictCoverage(rootDir, catalogRes.selectedEntries, catalogRes.loadedDocs));
  checks.push(checkContentMarkupArtifacts(catalogRes.selectedEntries, catalogRes.loadedDocs));
  checks.push(checkAudioIntegrity(rootDir, catalogRes.selectedEntries, catalogRes.loadedDocs, isFullSite));
  checks.push(checkHtmlLinksAndScripts(rootDir, catalogRes.selectedEntries, catalogRes.loadedDocs, isFullSite));

  const passed = checks.filter((c) => c.status === "pass").length;
  const warned = checks.filter((c) => c.status === "warn").length;
  const failed = checks.filter((c) => c.status === "fail").length;

  return {
    ok: failed === 0,
    rootDir,
    scope: isFullSite ? "full-site" : `articles:${targetArticleIds.join(",")}`,
    timestamp: new Date().toISOString(),
    summary: {
      passed,
      warned,
      failed,
      total: checks.length
    },
    checks
  };
}

function formatHumanReport(report) {
  const lines = [];
  lines.push("============================================================");
  lines.push(`双语阅读站发布前只读质检报告 (${report.scope})`);
  lines.push(`站点目录: ${report.rootDir}`);
  lines.push("============================================================");
  for (const c of report.checks) {
    const tag = c.status === "pass" ? "[PASS]" : c.status === "warn" ? "[WARN]" : "[FAIL]";
    lines.push(`${tag} ${c.name}`);
    lines.push(`       ${c.summary}`);
    if (c.details && c.details.length > 0) {
      for (const d of c.details) {
        lines.push(`         - ${d}`);
      }
    }
  }
  lines.push("------------------------------------------------------------");
  lines.push(
    `总结：${report.ok ? "ALL PASS" : "FAILED"} | 通过 ${report.summary.passed}/${report.summary.total}，警告 ${report.summary.warned}，失败 ${report.summary.failed}`
  );
  return lines.join("\n");
}

function printHelp() {
  console.log(`用法:
  node scripts/verify-site.js [选项]

选项:
  --article <id>        仅质检指定单篇文章（如 --article 16）
  --articles <1,2,3>    仅质检逗号分隔的多篇文章
  --json                输出严格 JSON 格式结果
  --root <dir>          指定站点根目录（默认自动定位仓库根目录）
  -h, --help            显示此帮助信息
`);
}

module.exports = {
  verifySite,
  formatHumanReport,
  normalizeArticleId,
  parseCliArgs
};

if (require.main === module) {
  try {
    const opts = parseCliArgs(process.argv.slice(2));
    if (opts.help) {
      printHelp();
      process.exit(0);
    }
    const report = verifySite(opts);
    if (opts.json) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log(formatHumanReport(report));
    }
    process.exit(report.ok ? 0 : 1);
  } catch (err) {
    console.error(`[verify-site] 参数或执行错误: ${err.message}`);
    process.exit(2);
  }
}
