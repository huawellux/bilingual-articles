#!/usr/bin/env node
/**
 * 本地 AI 助学数据增强流水线（零前端密钥暴露）：
 * 1. --dict      扫描全站所有文章，自动将未覆盖的英文单词补齐至 data/core-dict.json 与 data/core-irregulars.json（实现全站 100% 离线秒查中文释义与美式音标）
 * 2. --articles  为全部（或 --article NN 指定）文章自动提炼：
 *      - PHRASES：16~22 个文中高频动词短语/习惯搭配（供句中识别与词卡联动展示）
 *      - GRAMMAR：12~16 个复合长难句的「主干提炼 + 大白话分层拆解」（供初中生/英语基础薄弱者一键拆句）
 *      - QUIZ：   3 道紧扣文章核心逻辑的英文阅读理解微测题（附中文翻译与解析）
 */

const fs = require("fs");
const os = require("os");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");
const externalEnvPath = process.env.BILINGOREAD_ENV_FILE || path.join(os.homedir(), ".config", "bilingoread", "openai.env");

function loadExternalEnv() {
  if (!fs.existsSync(externalEnvPath)) return;
  const lines = fs.readFileSync(externalEnvPath, "utf8").split(/\r?\n/);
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
loadExternalEnv();

const args = process.argv.slice(2);
const doDict = args.includes("--dict");
const doArticles = args.includes("--articles");
const isForce = args.includes("--force");
const artIdx = args.indexOf("--article");
const targetArticle = artIdx >= 0 ? String(args[artIdx + 1] || "").padStart(2, "0") : null;

if (!doDict && !doArticles && !targetArticle) {
  console.log("Usage:");
  console.log("  node scripts/enrich-learning-data.js --dict");
  console.log("  node scripts/enrich-learning-data.js --articles [--force]");
  console.log("  node scripts/enrich-learning-data.js --article 01 [--force]");
  process.exit(0);
}

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
const chatModel = process.env.OPENAI_CHAT_MODEL || "gpt-6-luna";

if (!apiKey) {
  console.error(`ERROR: OPENAI_API_KEY not found in ${externalEnvPath} (chmod 600) or environment.`);
  process.exit(1);
}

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
    payload.temperature = 0.2;
    payload.max_tokens = maxTokens;
  }
  return payload;
}

async function callJsonChat(systemPrompt, userPrompt, maxTokens = 4096) {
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
        throw new Error(`Chat HTTP ${res.status}: ${t.slice(0, 260)}`);
      }
      const data = await res.json();
      const content = (data?.choices?.[0]?.message?.content || "").trim();
      if (!content) {
        const fr = data?.choices?.[0]?.finish_reason || "unknown";
        throw new Error(`Empty JSON content from ${chatModel} (finish_reason=${fr})`);
      }
      return JSON.parse(content);
    } catch (err) {
      lastErr = err;
      if (attempt < 4) await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  throw lastErr;
}

function lookupLocalTest(dict, irr, raw) {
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
  for (const c of cands) if (c.length >= 2 && has(c)) return true;
  return false;
}

async function buildFullOfflineDict() {
  const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"));
  const coreDictPath = path.join(dataDir, "core-dict.json");
  const coreIrrPath = path.join(dataDir, "core-irregulars.json");

  const coreDict = fs.existsSync(coreDictPath) ? JSON.parse(fs.readFileSync(coreDictPath, "utf8")) : {};
  const coreIrr = fs.existsSync(coreIrrPath) ? JSON.parse(fs.readFileSync(coreIrrPath, "utf8")) : {};

  const combinedDict = { ...coreDict };
  const combinedIrr = { ...coreIrr };

  for (const entry of catalog) {
    const doc = JSON.parse(fs.readFileSync(path.join(dataDir, entry.dataFile), "utf8"));
    for (const [k, v] of Object.entries(doc.G || {})) {
      if (v && v.includes("|")) combinedDict[k.toLowerCase()] = v;
    }
    for (const [k, v] of Object.entries(doc.IRR || {})) {
      combinedIrr[k.toLowerCase()] = String(v).toLowerCase();
    }
  }

  // 扫描全站全部英文词（跳过缩写残片如 re/ve/ll/don/doesn 等，单独写清晰词条）
  const contractionDefaults = {
    "don't": "doʊnt|aux.|不，不要（do not 的缩写）",
    "doesn't": "ˈdʌzənt|aux.|不（does not 的缩写）",
    "didn't": "ˈdɪdənt|aux.|没有（did not 的缩写）",
    "won't": "woʊnt|aux.|不会，不愿（will not 的缩写）",
    "can't": "kænt|aux.|不能，不会（cannot 的缩写）",
    "isn't": "ˈɪzənt|v.|不是（is not 的缩写）",
    "aren't": "ɑːrnt|v.|不是（are not 的缩写）",
    "wasn't": "ˈwʌzənt|v.|不是（was not 的缩写）",
    "weren't": "wɜːrnt|v.|不是（were not 的缩写）",
    "haven't": "ˈhævənt|aux.|还没有（have not 的缩写）",
    "hasn't": "ˈhæzənt|aux.|还没有（has not 的缩写）",
    "couldn't": "ˈkʊdənt|aux.|不能，无法（could not 的缩写）",
    "wouldn't": "ˈwʊdənt|aux.|不会（would not 的缩写）",
    "shouldn't": "ˈʃʊdənt|aux.|不应该（should not 的缩写）",
    "it's": "ɪts|phr.|它是（it is / it has 的缩写）",
    "that's": "ðæts|phr.|那是（that is 的缩写）",
    "there's": "ðerz|phr.|有，存在（there is 的缩写）",
    "what's": "wʌts|phr.|是什么（what is 的缩写）",
    "you're": "jʊr|phr.|你是（you are 的缩写）",
    "we're": "wɪr|phr.|我们是（we are 的缩写）",
    "they're": "ðer|phr.|他们是（they are 的缩写）",
    "i'm": "aɪm|phr.|我是（I am 的缩写）",
    "i've": "aɪv|phr.|我已经（I have 的缩写）",
    "you've": "juːv|phr.|你已经（you have 的缩写）",
    "we've": "wiːv|phr.|我们已经（we have 的缩写）",
    "i'll": "aɪl|phr.|我将要（I will 的缩写）",
    "you'll": "juːl|phr.|你将要（you will 的缩写）",
    "we'll": "wiːl|phr.|我们将要（we will 的缩写）",
    "they'll": "ðeɪl|phr.|他们将要（they will 的缩写）",
    "it'll": "ˈɪtəl|phr.|它将要（it will 的缩写）",
    "that'll": "ˈðætəl|phr.|那将会（that will 的缩写）",
    "i'd": "aɪd|phr.|我会；我已经（I would / had 的缩写）",
    "you'd": "juːd|phr.|你会；你已经（you would / had 的缩写）",
    "they'd": "ðeɪd|phr.|他们会；他们已经（they would / had 的缩写）",
    "that'd": "ðætəd|phr.|那将会（that would 的缩写）",
    "how'd": "haʊd|phr.|怎么会；如何（how did / would 的缩写）",
    "they've": "ðeɪv|phr.|他们已经（they have 的缩写）",
    "would've": "ˈwʊdəv|phr.|本会（would have 的缩写）",
    "hadn't": "ˈhædənt|aux.|还没有（had not 的缩写）",
    "let's": "lets|phr.|让我们（let us 的缩写）",
    "a": "ə|art.|一（个）；每一",
    "i": "aɪ|pron.|我；罗马数字 1"
  };
  for (const [k, v] of Object.entries(contractionDefaults)) {
    coreDict[k] = v;
    combinedDict[k] = v;
  }

  const fragmentSkip = new Set(["re", "ve", "ll", "nt", "don", "doesn", "didn", "isn", "aren", "wasn", "weren", "haven", "hasn", "couldn", "wouldn", "shouldn", "won"]);
  const wordSet = new Set();

  for (const entry of catalog) {
    const doc = JSON.parse(fs.readFileSync(path.join(dataDir, entry.dataFile), "utf8"));
    const allRows = [
      ...(doc.P || []),
      ...(doc.LEVELS?.lv1?.P || []),
      ...(doc.LEVELS?.lv2?.P || [])
    ];
    for (const row of allRows) {
      if (row[0] === "img") continue;
      const tokens = String(row[1] || "").split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/);
      for (const tok of tokens) {
        if (!/[A-Za-z]/.test(tok)) continue;
        const norm = tok.replace(/’/g, "'").replace(/'s$/i, "").toLowerCase();
        if (norm.length < 2 || fragmentSkip.has(norm)) continue;
        if (!lookupLocalTest(combinedDict, combinedIrr, norm)) {
          wordSet.add(norm);
        }
      }
    }
  }

  const missingList = Array.from(wordSet).sort();
  console.log(`[Dict] Missing words to enrich: ${missingList.length}`);
  if (!missingList.length) {
    fs.writeFileSync(coreDictPath, JSON.stringify(coreDict, null, 2), "utf8");
    fs.writeFileSync(coreIrrPath, JSON.stringify(coreIrr, null, 2), "utf8");
    return;
  }

  const batchSize = 85;
  const batches = [];
  for (let i = 0; i < missingList.length; i += batchSize) {
    batches.push(missingList.slice(i, i + batchSize));
  }

  const sysPrompt = `你是面向中国初中生及英语基础薄弱学习者的双语词典编纂专家。
给定一批英文词（可能包含原形、不规则过去式/复数、连字符复合词或专有名词），请输出严格 JSON 对象：
{
  "entries": {
    "单词原形或该词本身(小写)": "标准美式KK/IPA音标(不含斜杠)|简明词性(如 n. / v. / adj. / adv. / prep. / conj. / pron. / phr.)|地道简明的常用中文释义（不超过22个汉字，多义用；隔开）"
  },
  "irregulars": {
    "不规则变形词(小写，如 went/built/children/better)": "对应的词典原形(小写，如 go/build/child/good)"
  }
}
规则：
1. 若输入词是不规则变形（如 went, wrote,mice, worse, led, kept），既要在 irregulars 中映射回原形，也要确保该原形（或该词本身）在 entries 中有完整词条！
2. 若输入词是规则变形（如 running, walked, bigger, cities），请直接把它的原形（run, walk, big, city）放入 entries，必要时也在 irregulars 中映射以确保100%命中。
3. 音标使用标准美式音标（不要加 / 斜杠），中文释义通俗易懂，杜绝生硬机翻。`;

  let doneBatches = 0;
  const concurrency = 6;
  let cursor = 0;

  async function worker() {
    while (cursor < batches.length) {
      const bIdx = cursor++;
      const words = batches[bIdx];
      const res = await callJsonChat(sysPrompt, `请处理以下 ${words.length} 个英文词：\n${JSON.stringify(words)}`, 4096);
      if (res && res.entries && typeof res.entries === "object") {
        for (const [k, v] of Object.entries(res.entries)) {
          const lk = String(k || "").trim().toLowerCase();
          const sv = String(v || "").trim();
          if (lk && sv.includes("|")) {
            coreDict[lk] = sv;
            combinedDict[lk] = sv;
          }
        }
      }
      if (res && res.irregulars && typeof res.irregulars === "object") {
        for (const [k, v] of Object.entries(res.irregulars)) {
          const lk = String(k || "").trim().toLowerCase();
          const lv = String(v || "").trim().toLowerCase();
          if (lk && lv && lk !== lv) {
            coreIrr[lk] = lv;
            combinedIrr[lk] = lv;
          }
        }
      }
      doneBatches++;
      if (doneBatches % 5 === 0 || doneBatches === batches.length) {
        console.log(`[Dict] Batch progress: ${doneBatches}/${batches.length} (core-dict entries: ${Object.keys(coreDict).length})`);
        fs.writeFileSync(coreDictPath, JSON.stringify(coreDict, null, 2), "utf8");
        fs.writeFileSync(coreIrrPath, JSON.stringify(coreIrr, null, 2), "utf8");
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, batches.length) }, () => worker()));

  // 第二轮兜底检查：若还有个别变形词未直接命中，直接为其本身补齐词条
  const stillMissing = [];
  for (const w of missingList) {
    if (!lookupLocalTest(combinedDict, combinedIrr, w)) stillMissing.push(w);
  }
  if (stillMissing.length > 0) {
    console.log(`[Dict] Second-pass direct entries for ${stillMissing.length} remaining words...`);
    for (let i = 0; i < stillMissing.length; i += 80) {
      const chunk = stillMissing.slice(i, i + 80);
      const res = await callJsonChat(
        `请为列表中的每一个英文词本身（不要改写词形，key 必须与输入完全一致）提供美式音标、词性与简明中文释义（如是变形可注明，例如 "went": "went|v.|去（go 的过去式）"）。输出 JSON: { "entries": { "word": "ipa|pos|zh" } }`,
        JSON.stringify(chunk),
        4096
      );
      if (res && res.entries) {
        for (const [k, v] of Object.entries(res.entries)) {
          const lk = String(k || "").trim().toLowerCase();
          if (lk && String(v || "").includes("|")) {
            coreDict[lk] = String(v).trim();
            combinedDict[lk] = String(v).trim();
          }
        }
      }
    }
  }

  fs.writeFileSync(coreDictPath, JSON.stringify(coreDict, null, 2), "utf8");
  fs.writeFileSync(coreIrrPath, JSON.stringify(coreIrr, null, 2), "utf8");
  console.log(`[Dict] Saved ${Object.keys(coreDict).length} entries to data/core-dict.json and ${Object.keys(coreIrr).length} irregulars.`);
}

async function enrichOneArticle(entry) {
  const filePath = path.join(dataDir, entry.dataFile);
  const doc = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (!isForce && Array.isArray(doc.PHRASES) && doc.PHRASES.length >= 8 && doc.GRAMMAR && Object.keys(doc.GRAMMAR).length >= 6 && Array.isArray(doc.QUIZ) && doc.QUIZ.length >= 3) {
    console.log(`[Article ${doc.num}] Already enriched (${doc.PHRASES.length} phrases, ${Object.keys(doc.GRAMMAR).length} grammar notes, ${doc.QUIZ.length} quiz). Skip.`);
    return;
  }

  // 挑选适合做长难句拆解的候选段落（词数 >= 26 或包含从句连接词/破折号/分号的正文段落）
  const longCandidates = [];
  doc.P.forEach((row, idx) => {
    if (row[0] !== "p" && row[0] !== "lead" && row[0] !== "li") return;
    const en = String(row[1] || "").trim();
    const wc = (en.match(/[A-Za-z]+/g) || []).length;
    if (wc >= 26) {
      longCandidates.push({ idx, words: wc, en, zh: row[2] });
    }
  });
  // 均匀抽样最多 28 个长段落供模型挑选最典型的 12~15 个做拆解
  const step = Math.max(1, Math.floor(longCandidates.length / 26));
  const sampledParas = longCandidates.filter((_, i) => i % step === 0).slice(0, 26);

  // 全文摘要文本供提炼高频短语与阅读理解题
  const sampleFullText = doc.P
    .filter((r) => r[0] !== "img")
    .slice(0, 120)
    .map((r, i) => `[${i}] ${r[1]}`)
    .join("\n")
    .slice(0, 18000);

  const sysPrompt = `你是资深中国中学与成人英语精读教练。目标读者英语基础较弱（初中至高中水平），正在阅读深度英文长文。
请根据提供的文章内容与候选长难句段落，输出严格 JSON 对象，包含以下三个字段：

1. "PHRASES"（数组，16 到 20 个文中真实出现的高价值固定短语/动词词组/习惯搭配，必须能在原文中直接匹配到，如 "go about", "set aside", "hold true", "in terms of", "fall into" 等）：
   每项格式：{ "phrase": "英文短语原形或文中形式(2~4个词)", "zh": "在文中的精准中文意思", "tip": "一句话用法或记忆点拨（不超过24字）" }

2. "GRAMMAR"（对象，从给定的候选段落列表中挑选对基础薄弱者最难读懂的 12 到 15 个段落，key 必须是候选段落的 idx 字符串）：
   每项格式：
   {
     "trunk": "提炼出的最简英文主干（如 Most people go about changing their lives in the wrong way.） → 对应简明中文主干",
     "parts": [
       "【主干/从句/修饰拆解1】用通俗大白话讲清哪半句修饰哪个词、破折号或 which/that/what 从句怎么断句（不堆砌晦涩术语）",
       "【拆解2】...",
       "【拆解3（可选）】..."
     ]
   }

3. "QUIZ"（数组，恰好 3 道检验是否真正读懂英文核心思想的单选题，难度适中、清晰不绕弯）：
   每项格式：
   {
     "qEn": "英文问题",
     "qZh": "问题中文翻译",
     "options": ["A选项(中英或简明英文)", "B选项", "C选项", "D选项"],
     "answer": 0, // 正确选项下标 0~3
     "explainZh": "简明中文解析（说明原文依据，鼓励学习者）"
   }`;

  const userPrompt = `文章标题：${doc.titleEn}（${doc.titleZh}）

=== 候选长难句段落（请从中选 12~15 个最值得拆解的 idx） ===
${JSON.stringify(sampledParas, null, 2)}

=== 文章正文节选（用于提取真实出现的固定短语与出 3 道理解题） ===
${sampleFullText}`;

  console.log(`[Article ${doc.num}] Generating PHRASES, GRAMMAR & QUIZ...`);
  const out = await callJsonChat(sysPrompt, userPrompt, 4096);

  const validGrammar = {};
  if (out.GRAMMAR && typeof out.GRAMMAR === "object") {
    for (const [k, v] of Object.entries(out.GRAMMAR)) {
      const idx = Number(k);
      if (Number.isInteger(idx) && doc.P[idx] && doc.P[idx][0] !== "img" && v && v.trunk && Array.isArray(v.parts)) {
        validGrammar[String(idx)] = {
          trunk: String(v.trunk).trim(),
          parts: v.parts.map((x) => String(x).trim()).filter(Boolean)
        };
      }
    }
  }

  const validPhrases = Array.isArray(out.PHRASES)
    ? out.PHRASES
        .filter((p) => p && p.phrase && p.zh)
        .map((p) => ({
          phrase: String(p.phrase).trim(),
          zh: String(p.zh).trim(),
          tip: String(p.tip || "").trim()
        }))
    : [];

  const validQuiz = Array.isArray(out.QUIZ)
    ? out.QUIZ
        .filter((q) => q && q.qEn && Array.isArray(q.options) && q.options.length >= 3)
        .slice(0, 3)
        .map((q) => ({
          qEn: String(q.qEn).trim(),
          qZh: String(q.qZh || "").trim(),
          options: q.options.slice(0, 4).map((o) => String(o).trim()),
          answer: Math.min(Math.max(0, Number(q.answer) || 0), q.options.length - 1),
          explainZh: String(q.explainZh || "").trim()
        }))
    : [];

  doc.PHRASES = validPhrases;
  doc.GRAMMAR = validGrammar;
  doc.QUIZ = validQuiz;

  fs.writeFileSync(filePath, JSON.stringify(doc, null, 2), "utf8");
  console.log(`[Article ${doc.num}] Done! Phrases: ${validPhrases.length}, Grammar: ${Object.keys(validGrammar).length}, Quiz: ${validQuiz.length}`);
}

async function main() {
  if (doDict) {
    await buildFullOfflineDict();
  }
  if (doArticles || targetArticle) {
    const catalog = JSON.parse(fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"));
    const list = targetArticle ? catalog.filter((c) => c.num === targetArticle) : catalog;
    const concurrency = 4;
    let cursor = 0;
    async function worker() {
      while (cursor < list.length) {
        const item = list[cursor++];
        await enrichOneArticle(item);
      }
    }
    await Promise.all(Array.from({ length: Math.min(concurrency, list.length || 1) }, () => worker()));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
