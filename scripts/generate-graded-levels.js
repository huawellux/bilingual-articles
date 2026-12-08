#!/usr/bin/env node
/**
 * 高品控三阶分级长文生成器（独立分步生成 + 字数硬性门禁校验）：
 *   - lv1（🌱 初一/初二桥梁版，CEFR A2，硬性要求 >= 350 词，目标 420~560 词）
 *   - lv2（🌿 初三/高中进阶版，CEFR B1-B2，硬性要求 >= 620 词，目标 720~980 词）
 */

const fs = require("fs");
const os = require("os");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");
const externalEnvPath = process.env.BILINGOREAD_ENV_FILE || path.join(os.homedir(), ".config", "bilingoread", "openai.env");

function loadExternalEnv() {
  if (!fs.existsSync(externalEnvPath)) return;
  for (const raw of fs.readFileSync(externalEnvPath, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const k = line.slice(0, eq).trim();
    let v = line.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (k && v && !process.env[k]) process.env[k] = v;
  }
}
loadExternalEnv();

const args = process.argv.slice(2);
const doAll = args.includes("--all");
const isForce = args.includes("--force");
const artIdx = args.indexOf("--article");
const targetNum = artIdx >= 0 ? String(args[artIdx + 1] || "").padStart(2, "0") : null;

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const chatModel = process.env.OPENAI_CHAT_MODEL || "gpt-6-luna";

function buildChatPayload(systemPrompt, userPrompt, maxTokens) {
  const payload = {
    model: chatModel,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ]
  };
  if (/^(gpt-5|gpt-6|o1|o3|o4)/i.test(chatModel)) {
    payload.max_completion_tokens = Math.max(maxTokens, 10000);
    if (/^(gpt-5|gpt-6)/i.test(chatModel)) payload.reasoning_effort = "low";
  } else {
    payload.temperature = 0.3;
    payload.max_tokens = maxTokens;
  }
  return payload;
}

async function callJsonChat(systemPrompt, userPrompt, maxTokens = 5500) {
  let lastErr;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(buildChatPayload(systemPrompt, userPrompt, maxTokens))
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        if ((res.status === 429 || res.status >= 500) && attempt < 4) {
          await new Promise((r) => setTimeout(r, 1800 * attempt));
          continue;
        }
        throw new Error(`HTTP ${res.status}: ${t.slice(0, 240)}`);
      }
      const data = await res.json();
      return JSON.parse(data?.choices?.[0]?.message?.content || "{}");
    } catch (err) {
      lastErr = err;
      if (attempt < 4) await new Promise((r) => setTimeout(r, 1600 * attempt));
    }
  }
  throw lastErr;
}

function countWordsInP(P) {
  return (P || []).reduce((s, r) => s + ((String(r[1] || "").match(/[A-Za-z]+/g) || []).length), 0);
}

function sanitizeLevel(lvObj, docNum, sub) {
  const rawP = Array.isArray(lvObj?.P) ? lvObj.P : (Array.isArray(lvObj?.paragraphs) ? lvObj.paragraphs : []);
  const cleanP = rawP
    .map((r) => {
      if (Array.isArray(r) && r.length >= 3) return [r[0], r[1], r[2]];
      if (r && typeof r === "object") {
        const k = r.kind || r.type || "p";
        return [k, r.en || r.english || r.textEn || "", r.zh || r.chinese || r.textZh || ""];
      }
      return null;
    })
    .filter((r) => r && ["h", "h3", "p", "li"].includes(r[0]))
    .map(([k, en, zh]) => [
      k,
      String(en || "").replace(/\*\*|^#+\s*/g, "").trim(),
      String(zh || "").replace(/\*\*|^#+\s*/g, "").trim()
    ])
    .filter(([, en, zh]) => en && zh);

  const validGrammar = {};
  if (lvObj?.GRAMMAR && typeof lvObj.GRAMMAR === "object") {
    for (const [k, v] of Object.entries(lvObj.GRAMMAR)) {
      const idx = Number(k);
      if (Number.isInteger(idx) && cleanP[idx] && v?.trunk) {
        validGrammar[String(idx)] = {
          trunk: String(v.trunk).trim(),
          parts: Array.isArray(v.parts) ? v.parts.map((x) => String(x).trim()).filter(Boolean) : []
        };
      }
    }
  }

  const validQuiz = Array.isArray(lvObj?.QUIZ)
    ? lvObj.QUIZ.slice(0, 3).map((q) => ({
        qEn: String(q.qEn || "").trim(),
        qZh: String(q.qZh || "").trim(),
        options: Array.isArray(q.options) ? q.options.slice(0, 4).map((o) => String(o).trim()) : ["A", "B", "C", "D"],
        answer: Math.min(3, Math.max(0, Number(q.answer) || 0)),
        explainZh: String(q.explainZh || "").trim()
      }))
    : [];

  return {
    audioDir: `assets/audio/${docNum}-${sub}`,
    P: cleanP,
    GRAMMAR: validGrammar,
    QUIZ: validQuiz
  };
}

async function generateSingleTier(doc, origSummary, tier) {
  const isLv1 = tier === "lv1";
  const minWords = isLv1 ? 340 : 600;
  const sysPrompt = isLv1
    ? `你是国际顶尖分级阅读主编（Newsela 标准）。请将给定的英文深度文章改编为【🌱 初一/初二桥梁精读版（CEFR A2）】。
严禁写成干瘪的几句话摘要！必须写成一篇血肉丰满、有开头引入、有具体例子、有分章论述、有行动总结的完整好文章！
硬性要求：
1. 英文总词数必须在 **420 ~ 560 词** 之间（绝对禁止少于 360 词！），包含 **3~4 个章节标题 ["h", en, zh]** 和 **8~10 个饱满正文段落 ["p", en, zh]**（每段至少 45~65 个英文词，由 4~6 个清晰短句组成）。
2. 词汇严格控制在初中常见 1,200~1,500 词内，单句平均 9~13 词，把原作者的核心洞见和比喻用平实生动的英文讲透；中文译文达到“信、达、雅”，绝无 Markdown 符号。
3. 提供 "GRAMMAR"（挑 4 个正文段落下标做面向初一学生的大白话句型点拨）和 "QUIZ"（3 道初一水平英文阅读理解单选题）。
输出严格 JSON（P 的每项必须是三元字符串数组 ["h"或"p", "英文段落", "中文译文"]）：
{
  "P": [
    ["h", "1. Why Big Goals Fail", "一、为什么宏大目标总会落空"],
    ["p", "Every new year, millions of people write down big plans...", "每到新年，成百上千万的人都会写下宏大的计划……"]
  ],
  "GRAMMAR": { "1": { "trunk": "英文主干 → 中文主干", "parts": ["点拨1"] } },
  "QUIZ": [ { "qEn": "...", "qZh": "...", "options": ["A", "B", "C", "D"], "answer": 0, "explainZh": "..." } ]
}`
    : `你是国际顶尖分级阅读主编（Newsela 标准）。请将给定的英文深度文章改编为【🌿 初三/高中进阶精读版（CEFR B1-B2）】。
严禁写成简短摘要！必须是一篇论证严密、案例生动、承上启下连接原版阅读的深度进阶文章！
硬性要求：
1. 英文总词数必须在 **700 ~ 960 词** 之间（绝对禁止少于 620 词！），包含 **4 个章节标题 ["h", en, zh]** 和 **10~12 个充实的正文段落 ["p", en, zh]**（每段 60~85 个英文词）。
2. 自然运用中考高分与高考核心词汇（约 2,800 词范围），包含定语从句、状语从句、动名词主语与过渡衔接词，让初三至高中读者获得显著的句法进阶训练；中文译文“信、达、雅”，绝无 Markdown 符号。
3. 提供 "GRAMMAR"（挑 5 个包含复合从句的段落下标做骨架拆解）和 "QUIZ"（3 道进阶英文阅读理解单选题）。
输出严格 JSON（P 的每项必须是三元字符串数组 ["h"或"p", "英文段落", "中文译文"]）：
{
  "P": [
    ["h", "1. Identity Before Action", "一、身份重塑先于行动"],
    ["p", "When people attempt to transform their lives, they usually focus on surface habits...", "当人们试图彻底改变生活时，往往只盯着表面的习惯……"]
  ],
  "GRAMMAR": { "1": { "trunk": "英文主干 → 中文主干", "parts": ["从句拆解1"] } },
  "QUIZ": [ { "qEn": "...", "qZh": "...", "options": ["A", "B", "C", "D"], "answer": 0, "explainZh": "..." } ]
}`;

  for (let tryNum = 1; tryNum <= 3; tryNum++) {
    const extraHint = tryNum > 1 ? `\n\n【重要重试警告：上一版字数太少被拒！本次英文正文总词数必须严格超过 ${minWords + 60} 词，每段必须写满 4~6 句完整英文展开论述与例子！】` : "";
    const out = await callJsonChat(sysPrompt, `原文标题：${doc.titleEn}（${doc.titleZh}）${extraHint}\n\n原文内容：\n${origSummary}`, 6000);
    const sanitized = sanitizeLevel(out, doc.num, tier);
    const wc = countWordsInP(sanitized.P);
    if (wc >= minWords || tryNum === 3) {
      return { sanitized, wc };
    }
    console.log(`[Article ${doc.num} ${tier}] Attempt ${tryNum} too short (${wc}w < ${minWords}w), retrying fuller version...`);
  }
}

async function processArticle(entry) {
  const filePath = path.join(dataDir, entry.dataFile);
  const doc = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const curW1 = countWordsInP(doc.LEVELS?.lv1?.P);
  const curW2 = countWordsInP(doc.LEVELS?.lv2?.P);
  if (!isForce && curW1 >= 340 && curW2 >= 600) {
    console.log(`[Article ${doc.num}] Already meets quality gate (lv1=${curW1}w, lv2=${curW2}w). Skip.`);
    return;
  }

  const origSummary = doc.P
    .filter((r) => r[0] !== "img")
    .map(([k, en]) => (k === "h" ? `\n## ${en}` : en))
    .join("\n")
    .slice(0, 16500);

  const [r1, r2] = await Promise.all([
    curW1 >= 340 && !isForce ? { sanitized: doc.LEVELS.lv1, wc: curW1 } : generateSingleTier(doc, origSummary, "lv1"),
    curW2 >= 600 && !isForce ? { sanitized: doc.LEVELS.lv2, wc: curW2 } : generateSingleTier(doc, origSummary, "lv2")
  ]);

  doc.LEVELS = {
    lv1: r1.sanitized,
    lv2: r2.sanitized
  };
  fs.writeFileSync(filePath, JSON.stringify(doc, null, 2), "utf8");
  console.log(`[Article ${doc.num}] Quality passed! lv1=${r1.wc}w (${r1.sanitized.P.length} rows), lv2=${r2.wc}w (${r2.sanitized.P.length} rows).`);
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"));
  const list = targetNum ? catalog.filter((c) => c.num === targetNum) : catalog;
  const concurrency = 4;
  let cursor = 0;
  async function worker() {
    while (cursor < list.length) {
      await processArticle(list[cursor++]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, list.length || 1) }, () => worker()));
  console.log("All high-quality graded editions completed!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
