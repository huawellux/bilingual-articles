# 项目上下文：中英对照精选深度长文阅读站（bilingual-articles）

本仓库采用 **GitHub + Cloudflare Pages（`bilingoread`）** 双端发布：
- **国内直连主站（首选）**：`https://bilingoread.tech/`（及 `https://www.bilingoread.tech/`）
- **GitHub Pages 备份站**：`https://huawellux.github.io/bilingual-articles/`
- **GitHub 仓库**：`huawellux/bilingual-articles`（`main` 分支）
- **Cloudflare Pages 项目名**：`bilingoread`（通过 `npx wrangler pages deploy . --project-name=bilingoread --branch=main` 本地直推发布）
- **本地路径**：`/Users/leo/bilingual-articles`
- **项目目标**：面向初中生、英语基础一般者及家庭共学（≤5 人，含 5–6 岁儿童启蒙），通过「信、达、雅」精修长文、100% 全词离线秒查、长难句语法拆解、固定短语搭配、分节微闯关打卡、艾宾浩斯三模式闪卡及亲子童话馆，持续扩大英文阅读量并实质性提升英语能力。

## 目录结构
- `data/catalog.json`：全站文章顺序清单（每新增一篇在此追加一条）。
- `data/<NN>-<slug>.json`：每篇文章的单一数据源（含元信息、`P` 段落数组、`G` 核心词汇表、`IRR` 不规则动词表、`PHRASES` 固定短语搭配、`GRAMMAR` 长难句骨架拆解、`QUIZ` 3 道英文阅读理解题、`cover` 封面与 `audioDir`）。
- `data/core-dict.json` & `data/core-irregulars.json`：全站基础离线词库与不规则变形表，由 `scripts/build-site.js` 合并输出至 `assets/shared-dict.js`（实现全站 100% 单词纯离线毫秒级查中文与音标，适应中国大陆直连网络）。
- `assets/reader.css` & `assets/reader.js`：全站共享精读引擎（章节导航、盲读点看、整段朗读+下一段预加载、长难句拆解抽屉、短语联动提示、分节打卡、艾宾浩斯 SRS 翻卡/听音辨义/原句填空、V2 压缩跨设备同步）。
- `data/kids-stories.json` & `assets/kids.css` / `assets/kids.js`：5–6 岁亲子同主题 6 句童话馆（全句+全词 `coral` 幼师童声 MP3、本地跟读录音对比回放、听音找图贴纸墙、多成员贴纸互通）。
- `scripts/enrich-learning-data.js`：本地调用 OpenAI API 补齐新文章离线生词（`--dict`）及自动生成 `PHRASES / GRAMMAR / QUIZ`（`--article <NN>`）。
- `scripts/generate-openai-audio.js` & `scripts/generate-kids-illustrations.js`：本机读取 `.env.local` 中的 `OPENAI_API_KEY`（严禁提交密钥）预生成 48kbps 单声道高清晰度 MP3（默认 `gpt-4o-mini-tts` + `ffmpeg` 自动瘦身）与童书水彩插画（默认 `gpt-image-2.6-sunburst`）。
- `scripts/build-site.js`：一键构建全部 `<NN>-<slug>.html`、`index.html`、`kids.html` 与 `assets/shared-dict.js`。

## 新增一篇文章的标准流程（必须严格遵守）
1. **获取原文与配图**：读取用户提供的 `.md` 文件或链接，保留英文原文一字不改，配图存入 `assets/<NN>/`。
2. **中文译文“信、达、雅”逐段精修**：消除欧化长定语与机翻腔，严禁混入 Markdown 符号或校勘方括号，完成后做信度自查。
3. **写入数据源**：创建 `data/<NN>-<slug>.json`（含精选词汇表 `G`），追加至 `data/catalog.json`，并同步产出 `<NN>-<slug>.md`（如需同步新增对应第 `<NN>` 篇童话故事，追加至 `data/kids-stories.json`）。
4. **AI 助学增强与语音预生成**：
   - 运行 `node scripts/enrich-learning-data.js --dict --article <NN>`（自动补齐 100% 离线词库并生成固定短语、长难句拆解与 3 道自测题）；
   - 运行 `node scripts/generate-openai-audio.js --article <NN>`（如需生成童话馆新增音频加 `--kids --kids-words`，自动压制为 48kbps MP3）。
5. **一键构建与校验**：执行 `node scripts/build-site.js`，确保语法校验与离线词库合并全部通过。
6. **发布上线**：`git add . && git commit -m "Add article <NN>: <标题>" && git push`（确保绝不暂存 `.env.local`）。
