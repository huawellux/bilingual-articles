# 项目上下文：中英对照螺旋阶梯精读学习站（bilingual-articles）

本仓库采用 **GitHub + Cloudflare Pages（`bilingoread`）** 双端发布：
- **国内直连主站（首选）**：`https://bilingoread.tech/`（及 `https://www.bilingoread.tech/`）
- **GitHub Pages 备份站**：`https://huawellux.github.io/bilingual-articles/`
- **GitHub 仓库**：`huawellux/bilingual-articles`（`main` 分支）
- **Cloudflare Pages 项目名**：`bilingoread`（通过 `npx wrangler pages deploy . --project-name=bilingoread --branch=main` 发布）
- **核心设计哲学（第一性原理 · 动态成长阶梯）**：
  - **初中/成人馆三阶爬坡**：每篇文章均提供 `🌱 Lv.1 初一/初二桥梁版 (~450词)` → `🌿 Lv.2 初三/高中进阶版 (~800词)` → `🌳 Lv.3 母语未删减原版` 三档一键切换，配合 `💡 微注导读（防偷看整段中文）`、`🎙️ 口语跟读录音对比`、`✨ 7次自然偶遇计数器` 与艾宾浩斯三模式自测，陪伴学习者从初一稳步成长至原版阅读；
  - **5–6 岁少儿童话馆三星阶梯**：提供 `⭐ 1星启蒙点读 (6句)` → `⭐⭐ 2星多角色广播剧绘本 (10句，多音色对白+悬念反转)` → `⭐⭐⭐ 3星幼小衔接桥梁书 (14句，复合句+故事小侦探)`，配齐自然拼读（Phonics）押韵词族与跟读录音对比。

## 目录结构
- `data/catalog.json`：全站文章顺序清单。
- `data/<NN>-<slug>.json`：单篇文章数据源（含 `P` 原版段落、`LEVELS.lv1 / lv2` 初中阶梯改编版、`G` 词汇表、`PHRASES` 短语搭配、`GRAMMAR` 长难句拆解、`QUIZ` 理解自测）。
- `data/core-dict.json` & `data/core-irregulars.json`：全站 100% 离线中文词库与不规则变形表。
- `data/kids-stories.json`：少儿馆一至三星阶梯绘本库（含每句 `speaker` & `voice` 多音色配置、`phonics` 自然拼读词族、`storyQuiz` 剧情理解问答）。
- `scripts/generate-graded-levels.js`：自动为新文章生成饱满的 `Lv.1 初一桥梁版` 与 `Lv.2 初三进阶版`。
- `scripts/enrich-learning-data.js`：补齐 100% 离线词库（`--dict`，覆盖全部三个难度阶梯）并生成原版 `PHRASES / GRAMMAR / QUIZ`。
- `scripts/generate-openai-audio.js`：生成 48kbps 单声道 MP3（支持 `--article <NN>`、`--graded`、`--kids` 多音色广播剧、`--kids-words` 单词与拼读音）。
- `scripts/generate-kids-illustrations.js`：生成童书水彩插画（默认 `gpt-image-2.6-sunburst`）。
- `scripts/build-site.js`：一键构建全站 HTML 与 `assets/shared-dict.js`。

## 新增一篇文章的标准全阶梯流程
1. **精修原版（Lv.3）**：保留英文原文 0 改动，逐段按“信、达、雅”精修中文，写入 `data/<NN>-<slug>.json` 并追加 `data/catalog.json`。
2. **生成初中阶梯版（Lv.1 & Lv.2）**：运行 `node scripts/generate-graded-levels.js --article <NN>`。
3. **补齐离线词库与助学数据**：运行 `node scripts/enrich-learning-data.js --dict --article <NN>`。
4. **预生成全档位 48kbps 播客音频**：运行 `node scripts/generate-openai-audio.js --article <NN>`（自动含原版与 lv1/lv2 分级音频）。
5. **（可选）若同步新增少儿馆进阶绘本**：优先按 **⭐⭐ 2星（10~12句多角色对白）** 或 **⭐⭐⭐ 3星（14~16句桥梁探险）** 标准创作，带 `phonics` 词族与 `storyQuiz`，生成插画与 `--kids --kids-words` 多音色音频。
6. **构建与双端发布**：运行 `node scripts/build-site.js` 校验无误后，`git push` 并用 Wrangler 部署至 `https://bilingoread.tech/`。
