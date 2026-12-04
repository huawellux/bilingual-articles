# 项目上下文：中英对照精选深度长文阅读站（bilingual-articles）

本仓库托管于 GitHub Pages：
- **线上网址**：`https://huawellux.github.io/bilingual-articles/`
- **GitHub 仓库**：`huawellux/bilingual-articles`（`main` 分支根目录直接发布）
- **本地路径**：`/Users/leo/bilingual-articles`
- **项目目标**：面向英语基础一般及初中生以上学习者，通过高质量中英对照深度长文、盲读训练、整段变速跟读、任意词真人美音、全站生词本与闪卡测验，持续扩大英文阅读量、提升真实英语能力。

## 目录结构
- `data/catalog.json`：全站文章顺序清单（每新增一篇在此追加一条）。
- `data/<NN>-<slug>.json`：每篇文章的单一数据源（含元信息、`P` 段落数组、`G` 核心词汇表、`IRR` 不规则动词表、`cover` 封面配置）。
- `assets/reader.css` & `assets/reader.js`：全站共享阅读器样式与交互引擎（章节快速导航、盲读点看、整段朗读/循环跟读/全文连播、任意词真人美音+查词、全站生词本与闪卡自测、阅读打卡看板）。
- `assets/<NN>/`：各篇文章的封面图及内文插图。
- `scripts/build-site.js`：一键读取 `data/catalog.json` 与 `data/kids-stories.json`，重新生成全部 `<NN>-<slug>.html`、`index.html`、`kids.html` 与全站共享词库 `assets/shared-dict.js`。
- `data/kids-stories.json` & `assets/kids.css` / `assets/kids.js`：专为 5–6 岁儿童打造的亲子同主题 6 句童话馆（与成人馆一一呼应，带听音找图游戏、贴纸墙与家长伴读小抄）。
- `scripts/generate-openai-audio.js` & `scripts/generate-kids-illustrations.js`：本机读取 `.env.local` 中的 `OPENAI_API_KEY`（已被 `.gitignore` 忽略，绝不提交密钥）预生成高质量静态 MP3（默认模型 `gpt-4o-mini-tts`）与童书水彩插画（默认模型 `gpt-image-2.6-sunburst`，快速草图可用 `gpt-image-2.6-flare`）。

## 新增一篇文章的标准流程（必须严格遵守）
1. **获取原文与配图**：
   - **常见方式（英文 + 配图 Markdown 文件）**：读取用户提供的 `.md` 文件，保留英文原文结构（标题 `#`/`##`/`###`、列表、引用、正文），将其中的本地/远程配图统一复制到 `assets/<NN>/`（封面图命名为 `cover.<ext>` 或正文图按顺序命名），并在 `P` 数组中转为 `["img", "assets/<NN>/xxx", "中文图片说明"]`。
   - **若提供 `*.pages.grok.bot` 链接**：从 shell 页面提取 `iframe src`，带 `Sec-Fetch-Dest: iframe` 请求 frame HTML 并解压 `window.__sharedCanvasPayload.appJsB64`；若有 `PENDING` 图片资源，带 `?rev=<REVISION>&v=<version>` 下载到 `assets/<NN>/`。
   - **若提供普通文章链接或纯英文文本**：整理为标准段落，并为其生成核心词汇表 `G`（格式 `"美式音标|词性|中文释义"`，约 100–350 词，覆盖初中生及英语基础一般者易卡壳的高频实用词与核心难词）。
2. **中文译文“信、达、雅”逐段精修**：
   - 严禁修改、增删英文原文；
   - 彻底消除欧化长定语、被动直译、机翻腔与 `【注：……】` 校勘方括号；
   - 绝不在字符串中混入 Markdown 符号（`**`、`##`）；
   - 精修完成后做一轮信度自查，杜绝误译与过度增饰。
3. **写入数据源**：创建 `data/<NN>-<slug>.json`（`P` 每项格式 `["p"|"h"|"h3"|"lead"|"li"|"cap"|"img", enOrAssetPath, zh]`），并在 `data/catalog.json` 末尾追加记录；同时产出对应的 `<NN>-<slug>.md` 审阅稿。
4. **一键构建与校验**：在仓库根目录执行 `node scripts/build-site.js`，确保语法校验与字数统计全部通过。
5. **发布上线**：执行 `git add . && git commit -m "Add article <NN>: <标题>" && git push`，约 15–30 秒后线上站点自动更新。
