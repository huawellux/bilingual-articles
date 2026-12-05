# 精选深度长文 · 中英对照英语精读站（含 5–6 岁亲子童话馆）

线上主站地址（中国大陆直连）：**https://bilingoread.tech/**（备份站：https://huawellux.github.io/bilingual-articles/）

面向初中生、英语基础一般者以及家庭共学（≤5 人）打造的中英对照精读学习站。全站中文译文按「信、达、雅」逐段精修，内置完整英语能力进阶闭环：

1. **100% 全词纯离线秒查 + 固定短语识别**：内嵌 4,750+ 词全覆盖离线词库（含音标、中文词性、词形还原、词根词缀拆解），并自动识别文中高频动词短语/习惯搭配，国内手机直连零等待。
2. **长难句「🔍 语法骨架拆解」**：每篇精选 10–15 个复合长难句，一键展开「核心主干 + 大白话分层拆解」，专治“每个词都认识但整句连不起来”。
3. **分章节 10 分钟微闯关 + 文末 30 秒读懂自测**：按小节实时打卡累加阅读词数，文末附 3 道英文阅读理解题检验真实理解度；首页提供难度分级（入门 / 进阶 / 深度）与智能导学建议。
4. **48kbps 播客级自然美音 + 下一段静默预加载**：支持单段听读、循环影子跟读、`0.75x~1.2x` 变速与全文无缝连播。
5. **艾宾浩斯间隔重复（SRS）生词本**：按 `1→3→7→15 天` 遗忘曲线提醒复习，支持**翻卡记忆 / 听音辨义 / 原句填空**三种自测模式及导出 CSV / Anki。
6. **🧸 5–6 岁亲子英语童话馆（`kids.html`）**：12 篇与成人馆主题呼应的 6 句启蒙绘本，配齐水彩插画、全句+全词温柔幼师童声、**宝宝本地跟读录音对比回放**、听音找图与家庭多成员贴纸墙（支持 V2 高压缩同步码跨设备迁移）。

## 目录结构

```text
bilingual-articles/
├── index.html                        # 成人/青少年总目录、智能导学与学习看板
├── kids.html                         # 5–6 岁亲子同主题英语童话馆
├── 01-*.html ~ 12-*.html             # 由 scripts/build-site.js 生成的精读页
├── data/
│   ├── catalog.json                  # 全站文章清单
│   ├── core-dict.json                # 全站 100% 离线基础中文词库
│   ├── core-irregulars.json          # 全站不规则词形还原映射表
│   ├── kids-stories.json             # 5–6 岁亲子童话馆故事数据源
│   └── 01-*.json ~ 12-*.json         # 各篇结构化数据源（正文、词汇、短语、拆句、自测题）
├── assets/
│   ├── reader.css / reader.js        # 精读器样式、助学与艾宾浩斯复习引擎
│   ├── kids.css / kids.js            # 童话馆绘本、录音对比与听音游戏引擎
│   ├── shared-dict.js                # 构建合并生成的全站共享离线词库
│   ├── audio/                        # 48kbps 单声道预生成朗读与童话词句音频
│   └── 02/ ~ 12/, kids/              # 文章配图与童书水彩插画
└── scripts/
    ├── build-site.js                 # 一键全站构建与语法校验脚本
    ├── enrich-learning-data.js       # 离线词库补齐与短语/长难句/自测题 AI 预生成脚本
    ├── generate-openai-audio.js      # OpenAI TTS 预生成与 48kbps 自动压缩脚本
    └── generate-kids-illustrations.js# 童话馆插画预生成脚本
```

## 持续新增文章

```bash
# 1. 写入 data/13-<slug>.json 并追加 data/catalog.json 后：
node scripts/enrich-learning-data.js --dict --article 13
node scripts/generate-openai-audio.js --article 13
node scripts/build-site.js
git add . && git commit -m "Add article 13" && git push
```
