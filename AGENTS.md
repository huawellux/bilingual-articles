# 项目上下文：中英对照螺旋阶梯精读学习站（bilingual-articles）

本仓库采用 **Cloudflare Pages（网页）+ Cloudflare R2（音频媒资分离）+ GitHub（代码与备份）** 架构：
- **国内直连主站（首选）**：`https://bilingoread.tech/`（及 `https://www.bilingoread.tech/`）
- **独立音频加速域名（Cloudflare R2 `bilingoread-audio` 桶，10GB 免费额度）**：`https://audio.bilingoread.tech/`
- **GitHub Pages 备份站**：`https://huawellux.github.io/bilingual-articles/`（同样自动读取 R2 云端音频）
- **统一发布入口** `bilingo-publish`。Pages 只从经过校验的临时目录部署公开静态文件（HTML、`_headers` 与非音频 assets 白名单）。严禁直接对仓库根目录运行 `wrangler pages deploy`，防止泄漏凭据和脚本。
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
- `scripts/generate-openai-audio.js`：默认调用 OpenAI `gpt-realtime-2.1-mini`（Realtime WebSocket API）生成 48kbps 单声道 MP3（支持 `--article <NN>`、`--graded`、`--kids` 多音色广播剧、`--kids-words` 单词与拼读音）。**密钥仅从项目目录外的 `~/.config/bilingoread/openai.env`（权限 `600`）读取，严禁在仓库目录内存放任何 `.env*` 密钥文件**。
- `scripts/generate-kids-illustrations.js`：历史第三方生图脚本（已停用；新增童书插画与文章配图**一律优先使用助手内置 `image-generator` 生成**，不再调用第三方生图 API）。
- `scripts/build-site.js`：一键构建全站 HTML 与 `assets/shared-dict.js`。

## 从备稿到上线

本项目由 Antigravity 主导中英文处理、生成、质检和发布，沿用本端模型与推理设置。用户的当次范围优先。

- “先看看 / 草稿”只在本地准备原版 JSON、检查格式和内容。未登记的草稿不强求通过成品质检。不付费、不提交、不发布。
- “完整生成，暂不上线”可调用既有常规 API，完成本地生成、构建与质检，停在本地。仅说“别上线”时按已指定的生成范围处理。
- “把这篇加到双语站 / 润色上线”包含既有常规 API 调用和验收通过后的提交、推送、同步与上线，无需重复询问。功能修改不由此获得发布授权。
- 大批重做历史内容、全站重刷音频、费用明显异常或切换更贵的服务另行确认。历史音频覆盖须有明确重做范围。

### 交付与验收

1. Lv.3 保留英文原文，逐段精修中文，整理 `G` 和配图。完整生成时写入 `data/<NN>-<slug>.json` 并登记 `data/catalog.json`。运行 `bilingo-publish --article <NN> --apply` 完成 Lv.1/2 分级、词库、短语、语法、测验、三档 48kbps 音频、构建与检查。仅在输入已登记时用 `--dry-run` 辅助排查，未生成的产物会报缺失。
2. 获准新增绘本时登记 `data/kids-stories.json`，优先二星多角色对白或三星桥梁故事，含插画、phonics、storyQuiz 和多音色音频。先核对生成范围，避免重做无关绘本及共享素材。
3. 发布前运行 `node scripts/verify-site.js`，全站通过后仅 `git add -- <本次文件>`。核对实际暂存差异，尤其是共享清单、词库和构建文件中的每项改动。只提交本次内容。核对待推送提交、目标分支及静态包，工作区须干净。遇无关改动不代提交、不暂存移走、不覆盖。可隔离到干净环境时继续，无法隔离时只暂停受影响的发布。
4. 先 `bilingo-publish --dry-run --deploy --audio <NN>` 预检，通过后推送并运行 `bilingo-publish --apply --deploy --audio <NN>`。绘本用 `--audio kids-01`，多篇用逗号分隔。部署不带 `--article`。仅无音频变更的网页发布用 `--skip-audio`。R2 按篇目精确同步新增音频。已知历史文件大小变化会拦截，明确获准重做指定篇目时才加 `--replace-audio`，共享词音不覆盖。清单缺失、远端结果不明时先核实，勿直接重试。
5. 核对推送结果、线上目标页面和音频可访问性。分别说明成功和未核实部分。
