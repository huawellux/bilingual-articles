#!/usr/bin/env node
/**
 * 升级 5–6 岁少儿童话馆为「⭐ 1星启蒙 → ⭐⭐ 2星多角色绘本剧 → ⭐⭐⭐ 3星幼小衔接桥梁」成长阶梯体系：
 * 1. 为现有 01~12 篇补充 level=1、自然拼读押韵词族 phonics 与剧情理解问答 storyQuiz；
 * 2. 新增 13~16 篇（⭐⭐ 2星 · 10~11句 · 多角色不同音色广播剧对白 + 悬念幽默反转 + 自然拼读）；
 * 3. 新增 17~20 篇（⭐⭐⭐ 3星 · 14句 · 幼小衔接复合句 because/when/so + 趣味探险剧情 + 自然拼读 + 剧情小侦探问答）。
 */

const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const storiesPath = path.join(rootDir, "data/kids-stories.json");
const stories = JSON.parse(fs.readFileSync(storiesPath, "utf8"));

// 为前 12 篇 1 星故事补充自然拼读韵律家族（Phonics Word Family）与 1 道故事理解小问答
const lv1Extras = {
  "01": {
    phonics: { family: "-un", tipZh: "听一听，它们尾巴都发 /ʌn/ 的音哦！", rhymingWords: ["sun", "run", "fun", "bun"] },
    storyQuiz: { qEn: "What does Bunny do right after making his bed?", qZh: "小兔子铺好小床后接着做了什么呀？", options: ["🪥 Brushes his teeth", "🍎 Eats a big apple", "🚲 Rides a bike"], answer: 0 }
  },
  "02": {
    phonics: { family: "-og", tipZh: "圆圆嘴巴发 /ɑːɡ/，一起来拼读！", rhymingWords: ["log", "frog", "dog", "jog"] },
    storyQuiz: { qEn: "Why does Beaver check the bridge carefully?", qZh: "小海狸为什么要仔细检查木桥呢？", options: ["🦆 So friends can cross safely", "🐟 To catch a big fish", "🌧️ To hide from the rain"], answer: 0 }
  },
  "03": {
    phonics: { family: "-ox", tipZh: "张大嘴巴 /ɑːks/，小狐狸藏在盒子里！", rhymingWords: ["fox", "box", "socks", "rocks"] },
    storyQuiz: { qEn: "How does Owl make the story exciting?", qZh: "猫头鹰是怎么把故事讲得超吸引人的？", options: ["🎭 Starts with a fun mystery", "😴 Speaks very quietly", "🏃 Runs around the tree"], answer: 0 }
  },
  "04": {
    phonics: { family: "-at", tipZh: "扁扁嘴巴 /æt/，最经典的三字母拼读！", rhymingWords: ["cat", "hat", "mat", "bat"] },
    storyQuiz: { qEn: "What grows from the tiny caterpillar?", qZh: "小小的毛毛虫最后变成了什么？", options: ["🦋 A bright butterfly", "🐝 A busy bee", "🐦 A blue bird"], answer: 0 }
  },
  "05": {
    phonics: { family: "-op", tipZh: "轻轻爆破 /ɑːp/，蹦蹦跳跳停下来！", rhymingWords: ["hop", "pop", "top", "mop"] },
    storyQuiz: { qEn: "What happens if Bear never cleans his room?", qZh: "如果小熊从来不收拾房间会怎样？", options: ["🧸 Toys get messy everywhere", "✨ Toys clean themselves", "🎈 Toys fly into the sky"], answer: 0 }
  },
  "06": {
    phonics: { family: "-ig", tipZh: "短促微笑音 /ɪɡ/，大大的小猪挖呀挖！", rhymingWords: ["big", "pig", "dig", "wig"] },
    storyQuiz: { qEn: "How did Little Squirrel build such a great treehouse?", qZh: "小松鼠是怎么搭出这么棒的树屋的？", options: ["🧱 Practicing one small step each day", "🪄 Waving a magic wand", "💤 Sleeping all afternoon"], answer: 0 }
  },
  "07": {
    phonics: { family: "-ug", tipZh: "温暖短音 /ʌɡ/，给小虫子一个拥抱！", rhymingWords: ["bug", "hug", "mug", "rug"] },
    storyQuiz: { qEn: "How can tiny ants move a huge apple?", qZh: "小小的蚂蚁们是怎么搬动大苹果的？", options: ["🤝 Working together as a team", "🐘 Calling an elephant", "🌬️ Waiting for the wind"], answer: 0 }
  },
  "08": {
    phonics: { family: "-en", tipZh: "自然开口 /en/，十只母鸡拿钢笔！", rhymingWords: ["hen", "ten", "pen", "men"] },
    storyQuiz: { qEn: "What makes Puppy a great band leader?", qZh: "小狗为什么能当好乐队小指挥？", options: ["🎵 Giving clear signals and listening", "🥁 Playing all drums alone", "📢 Shouting louder than everyone"], answer: 0 }
  },
  "09": {
    phonics: { family: "-ay", tipZh: "长音滑梯 /eɪ/，开心玩耍每一天！", rhymingWords: ["day", "play", "say", "way"] },
    storyQuiz: { qEn: "Why could Little Bird fly to the high mountain?", qZh: "小鸟为什么能飞上高高的山顶？", options: ["🌟 Because she dared to dream big", "🚀 She rode a toy rocket", "🎈 She held three balloons"], answer: 0 }
  },
  "10": {
    phonics: { family: "-ip", tipZh: "轻快短音 /ɪp/，小船轻轻摇！", rhymingWords: ["ship", "tip", "zip", "skip"] },
    storyQuiz: { qEn: "What does Little Hedgehog do before believing a rumor?", qZh: "小刺猬听到传言后会先怎么做？", options: ["🔍 Looks closely and thinks for himself", "🏃 Runs away crying", "📢 Tells everyone right away"], answer: 0 }
  },
  "11": {
    phonics: { family: "-ot", tipZh: "圆润短音 /ɑːt/，热乎乎的小锅！", rhymingWords: ["pot", "hot", "dot", "cot"] },
    storyQuiz: { qEn: "How did Octopus make such a special party?", qZh: "小章鱼是怎么办出这么特别的派对的？", options: ["🎨 Mixing painting, music, and baking", "📺 Just watching cartoons", "🍰 Buying one plain cake"], answer: 0 }
  },
  "12": {
    phonics: { family: "-ed", tipZh: "微笑短音 /ed/，红色小床真舒服！", rhymingWords: ["red", "bed", "sled", "fed"] },
    storyQuiz: { qEn: "Why did everyone love Little Lamb's lemonade?", qZh: "大家为什么都喜欢小羊做的柠檬水？", options: ["🍋 She helped thirsty friends wholeheartedly", "💰 She made it super salty", "🧊 She forgot to add lemons"], answer: 0 }
  }
};

// 更新前 12 篇元数据
const base12 = stories.slice(0, 12).map((s) => {
  const ex = lv1Extras[s.num] || {};
  return {
    ...s,
    level: 1,
    levelLabel: "⭐ 1星 · 启蒙点读",
    phonics: ex.phonics || s.phonics,
    storyQuiz: ex.storyQuiz || s.storyQuiz
  };
});

// 新增 4 篇 ⭐⭐ 2星（多角色广播剧对白 + 悬念幽默反转，10~11 句）+ 4 篇 ⭐⭐⭐ 3星（幼小衔接桥梁探险，14 句）
const advanced8 = [
  {
    num: "13",
    id: "kids-13",
    level: 2,
    levelLabel: "⭐⭐ 2星 · 多角色绘本剧",
    titleEn: "Who Ate the Blueberry Pie?",
    titleZh: "谁偷吃了蓝莓派？（多角色破案剧）",
    heroEmoji: "🥧",
    themeBg: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 55%, #fae8ff 100%)",
    accent: "#7c3aed",
    sticker: "🕵️",
    stickerName: "蓝莓小侦探",
    parentFile: "10-critical-thinking-with-agents.html",
    parentTitle: "延伸呼应：像侦探一样独立观察找证据",
    moralZh: "遇到疑问先别着急怪别人，仔细观察小线索，真相自己会说话！",
    imagePath: "assets/kids/13.jpg",
    audioDir: "assets/audio/kids/13",
    imagePrompt: "Warm children's picture book watercolor illustration, Mama Bear holding an empty pie plate by a kitchen window, a cute little squirrel detective with a magnifying glass looking at purple blueberry footprints leading to a giggling little raccoon with purple berry stains on his nose, cozy woodland kitchen, soft pastel colors, no text",
    phonics: { family: "-ake", tipZh: "神奇不发音 e，让 a 读字母本音 /eɪk/！", rhymingWords: ["cake", "bake", "make", "lake"] },
    words: [
      { word: "pie", ipa: "paɪ", zh: "果派；馅饼", emoji: "🥧" },
      { word: "clue", ipa: "kluː", zh: "线索", emoji: "🔍" },
      { word: "nose", ipa: "noʊz", zh: "鼻子", emoji: "👃" },
      { word: "share", ipa: "ʃer", zh: "分享", emoji: "🤝" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Mama Bear bakes a sweet blueberry pie and puts it by the window.", zh: "熊妈妈烤了一个香甜的蓝莓派，放在窗台边晾凉。" },
      { speaker: "熊妈妈", voice: "ballad", en: "\"Oh no! My pie is gone! Who ate my blueberry pie?\" cries Mama Bear.", zh: "“哎呀！我的派不见啦！是谁偷吃了我的蓝莓派？”熊妈妈惊呼道。" },
      { speaker: "侦探小松鼠", voice: "shimmer", en: "\"Don't worry! Let's look for clues!\" says Detective Pip.", zh: "“别着急！我们一起来找线索吧！”小侦探皮普说。" },
      { speaker: "侦探小松鼠", voice: "shimmer", en: "\"Did you eat the pie, Little Duck?\" asks Pip.", zh: "“小鸭子，是你吃了蓝莓派吗？”皮普问。" },
      { speaker: "小鸭子", voice: "ash", en: "\"Quack, no! My beak is clean and yellow!\" says Little Duck.", zh: "“嘎嘎，不是我呀！我的扁嘴巴干干净净黄澄澄的！”小鸭子说。" },
      { speaker: "旁白老师", voice: "coral", en: "Tap, tap, tap! Pip spots tiny purple footprints on the floor!", zh: "啪嗒、啪嗒！皮普突然发现地板上有一串紫色的小脚印！" },
      { speaker: "旁白老师", voice: "coral", en: "Behind the sofa, Little Raccoon is hiding and giggling.", zh: "沙发后面，小浣熊正捂着肚子偷偷咯咯笑呢。" },
      { speaker: "侦探小松鼠", voice: "shimmer", en: "\"Aha! Look at the purple juice on your nose, Raccoon!\" laughs Pip.", zh: "“啊哈！小浣熊，看看你鼻尖上的紫蓝莓汁吧！”皮普笑着说。" },
      { speaker: "小浣熊", voice: "ash", en: "\"Oops! It smelled so yummy! I am sorry, Mama Bear,\" says Raccoon.", zh: "“哎呀穿帮啦！它闻起来太香了嘛！对不起，熊妈妈。”小浣熊不好意思地说。" },
      { speaker: "旁白老师", voice: "coral", en: "Together they bake a new pie and share every warm slice!", zh: "大家一起动手重新烤了一个大果派，开心地分享每一块热乎乎的美味！" }
    ],
    storyQuiz: {
      qEn: "How did Detective Pip find out Raccoon ate the pie?",
      qZh: "小侦探皮普是怎么发现是小浣熊偷吃了蓝莓派的？",
      options: ["🟣 Purple footprints and berry juice on his nose", "🦆 Little Duck saw him eat it", "📷 Mama Bear took a photo"],
      answer: 0
    },
    parentTips: [
      "What color was the juice on Raccoon's nose?（小浣熊鼻子上的果汁是什么颜色的呀？）",
      "Can you act out \"Oh no! My pie is gone!\" with me?（跟爸爸妈妈一起演一演熊妈妈惊讶的样子吧！）"
    ]
  },
  {
    num: "14",
    id: "kids-14",
    level: 2,
    levelLabel: "⭐⭐ 2星 · 多角色绘本剧",
    titleEn: "Fox's Super Paper Plane",
    titleZh: "小狐狸的飞天纸飞机（失败三次也不怕）",
    heroEmoji: "✈️",
    themeBg: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 55%, #e0f2fe 100%)",
    accent: "#0284c7",
    sticker: "🛩️",
    stickerName: "小小飞行家",
    parentFile: "06-how-smart-people-win-next-decade.html",
    parentTitle: "延伸呼应：不断迭代试错才能越飞越高",
    moralZh: "第一次失败没关系，每调整一点点，纸飞机就能飞得更远！",
    imagePath: "assets/kids/14.jpg",
    audioDir: "assets/audio/kids/14",
    imagePrompt: "Warm children's picture book watercolor illustration, a cheerful little red fox and a wise little turtle on a grassy hill launching a big white paper airplane soaring high into a bright blue sky with fluffy clouds, soft storybook watercolor style, no text",
    phonics: { family: "-ing", tipZh: "轻轻鼻音 /ɪŋ/，张开翅膀飞上天！", rhymingWords: ["wing", "sing", "king", "ring"] },
    words: [
      { word: "plane", ipa: "pleɪn", zh: "飞机", emoji: "✈️" },
      { word: "wing", ipa: "wɪŋ", zh: "机翼；翅膀", emoji: "🪽" },
      { word: "fold", ipa: "foʊld", zh: "折叠", emoji: "📄" },
      { word: "high", ipa: "haɪ", zh: "高高地", emoji: "🌤️" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Little Fox folds a shiny red paper plane on the hill.", zh: "小狐狸在山坡上折了一架闪亮的红纸飞机。" },
      { speaker: "小狐狸", voice: "ash", en: "\"Watch this! One, two, three, fly!\" shouts Fox.", zh: "“看我的！一、二、三，起飞！”小狐狸大喊。" },
      { speaker: "旁白老师", voice: "coral", en: "Plop! The plane spins in a circle and drops into the grass.", zh: "啪叽！纸飞机在空中打了个转，一头栽进了草丛里。" },
      { speaker: "小狐狸", voice: "ash", en: "\"Aw, this paper is silly! It cannot fly at all!\" sighs Fox.", zh: "“唉，这张纸真笨！根本飞不起来嘛！”小狐狸叹气道。" },
      { speaker: "乌龟爷爷", voice: "ballad", en: "\"Try folding the wings neat and even, little friend,\" smiles Grandpa Turtle.", zh: "“试试把两边机翼折得平平整整、一模一样对称吧，小朋友。”乌龟爷爷微笑着说。" },
      { speaker: "旁白老师", voice: "coral", en: "Fox presses the wings flat and tries a second throw.", zh: "小狐狸把机翼压得平平的，开始了第二次试飞。" },
      { speaker: "旁白老师", voice: "coral", en: "Swish! This time it glides past the big oak tree!", zh: "嗖——！这一次，纸飞机稳稳滑过了大橡树！" },
      { speaker: "小狐狸", voice: "ash", en: "\"Whoa! What if I lift the wing tips up just a tiny bit?\" wonders Fox.", zh: "“哇！要是把机翼尖尖稍微往上翘一点点会怎样呢？”小狐狸好奇地想。" },
      { speaker: "旁白老师", voice: "coral", en: "Whoosh! Up, up, up! The red plane dances high in the breeze!", zh: "呼——！越飞越高！红纸飞机乘着微风在高高的蓝天上翩翩起舞！" },
      { speaker: "乌龟爷爷", voice: "ballad", en: "\"See? Every small mistake teaches you how to soar!\" cheers Turtle.", zh: "“瞧！每一次小小失误，都在教你怎样飞得更高呀！”乌龟爷爷欢呼道。" }
    ],
    storyQuiz: {
      qEn: "What helped Fox's paper plane finally fly high?",
      qZh: "是什么帮小狐狸的纸飞机最终飞上了高空？",
      options: ["🪽 Folding even wings and adjusting step by step", "💨 Waiting for a giant storm", "🖍️ Painting it blue"],
      answer: 0
    },
    parentTips: [
      "What sound did the plane make when it fell? Plop!（飞机掉下来是什么声音呀？啪叽 Plop！）",
      "After reading, let's fold a real paper plane together and test it!（读完故事，我们真的一起折一架纸飞机试试翘机翼吧！）"
    ]
  },
  {
    num: "15",
    id: "kids-15",
    level: 2,
    levelLabel: "⭐⭐ 2星 · 多角色绘本剧",
    titleEn: "The Grumpy Rain Cloud",
    titleZh: "爱生闷气的小乌云（情绪转换剧）",
    heroEmoji: "🌧️",
    themeBg: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 55%, #fef9c3 100%)",
    accent: "#0369a1",
    sticker: "🌈",
    stickerName: "彩虹魔法师",
    parentFile: "03-narrative-psychology.html",
    parentTitle: "延伸呼应：换个视角讲故事，坏心情也能变彩虹",
    moralZh: "每个人都有难过想哭的时候，眼泪落下之后，也能架起美丽的彩虹！",
    imagePath: "assets/kids/15.jpg",
    audioDir: "assets/audio/kids/15",
    imagePrompt: "Warm children's picture book watercolor illustration, a cute fluffy gray rain cloud with a shy smile watering happy yellow sunflowers in a meadow while a golden sun peeks out creating a glowing pastel rainbow, gentle storybook illustration, no text",
    phonics: { family: "-ain", tipZh: "ai 手拉手发 /eɪn/，小雨淅沥沥下下来！", rhymingWords: ["rain", "train", "main", "chain"] },
    words: [
      { word: "cloud", ipa: "klaʊd", zh: "云朵", emoji: "☁️" },
      { word: "rain", ipa: "reɪn", zh: "雨水；下雨", emoji: "🌧️" },
      { word: "flower", ipa: "ˈflaʊər", zh: "花朵", emoji: "🌻" },
      { word: "rainbow", ipa: "ˈreɪnboʊ", zh: "彩虹", emoji: "🌈" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "High in the sky floats a puffy gray cloud named Puff.", zh: "高高的天空上，飘着一朵胖乎乎的灰云朵，名叫泡芙。" },
      { speaker: "小乌云泡芙", voice: "ballad", en: "\"Nobody likes me! White clouds are pretty, I am just dark and heavy!\" pouts Puff.", zh: "“没人喜欢我！白云朵那么漂亮，我又黑又沉！”泡芙噘着嘴说。" },
      { speaker: "旁白老师", voice: "coral", en: "Drip, drop, splash! Big warm tears fall from Puff's cheeks.", zh: "滴答、滴答、哗啦！大颗温暖的眼泪从泡芙脸颊落了下来。" },
      { speaker: "小花苗", voice: "shimmer", en: "\"Hooray! Cool sweet water! Thank you, kind cloud!\" sings a thirsty sunflower.", zh: "“太好啦！清凉甘甜的雨水！谢谢你呀，善良的小云朵！”口渴的向日葵唱起歌来。" },
      { speaker: "小青蛙", voice: "ash", en: "\"Ribbit, ribbit! Best puddle party ever!\" cheers Little Frog.", zh: "“呱呱、呱呱！这是最棒的水坑派对啦！”小青蛙开心地蹦起来。" },
      { speaker: "小乌云泡芙", voice: "ballad", en: "\"Wait... you really like my rain?\" asks Puff in surprise.", zh: "“等等……你们真的喜欢我的雨水吗？”泡芙惊讶地问。" },
      { speaker: "太阳姐姐", voice: "coral", en: "\"Of course! Without your rain, gardens cannot grow!\" beams Sister Sun.", zh: "“当然啦！没有你的雨水，花园可长不高呢！”太阳姐姐笑眯眯地说。" },
      { speaker: "旁白老师", voice: "coral", en: "Sister Sun shines right through Puff's last tiny raindrops.", zh: "太阳姐姐把温暖的金光，洒向泡芙最后几颗小雨滴。" },
      { speaker: "旁白老师", voice: "coral", en: " Zing! A giant seven-color rainbow stretches across the meadow!", zh: "叮——！一道巨大的七色国度彩虹横跨整片草地！" },
      { speaker: "小乌云泡芙", voice: "ballad", en: "\"Wow! Together we made magic in the sky!\" laughs Puff.", zh: "“哇！我们一起在天空中变出了魔法！”泡芙开心地笑了起来。" }
    ],
    storyQuiz: {
      qEn: "Why did the sunflower say thank you to Puff the cloud?",
      qZh: "向日葵为什么要对灰云朵泡芙说谢谢呢？",
      options: ["🌻 Puff's rain gave cool water to thirsty flowers", "🎈 Puff gave her a red balloon", "❄️ Puff made cold snow"],
      answer: 0
    },
    parentTips: [
      "What sound does Little Frog make in English? Ribbit, ribbit!（英语里小青蛙怎么叫呀？Ribbit, ribbit!）",
      "What makes a rainbow appear? Sun + Rain!（什么加什么能变出彩虹呀？太阳加小雨！）"
    ]
  },
  {
    num: "16",
    id: "kids-16",
    level: 2,
    levelLabel: "⭐⭐ 2星 · 多角色绘本剧",
    titleEn: "Penguin's Mixing Shop",
    titleZh: "小企鹅的奇妙调色铺（跨界创意剧）",
    heroEmoji: "🐧",
    themeBg: "linear-gradient(135deg, #fce7f3 0%, #fbcfe8 55%, #fef3c7 100%)",
    accent: "#db2777",
    sticker: "🎨",
    stickerName: "创意调色家",
    parentFile: "11-multiple-interests-next-2-3-years.html",
    parentTitle: "延伸呼应：把不同东西组合起来就能创造惊喜",
    moralZh: "当颜料不够用时，动动脑筋把两种颜色混在一起，就能变出全新的色彩！",
    imagePath: "assets/kids/16.jpg",
    audioDir: "assets/audio/kids/16",
    imagePrompt: "Warm children's picture book watercolor illustration, a cute little penguin wearing a colorful painter beret mixing yellow and blue paint on a wooden palette to make bright green for a happy little bunny holding a leaf picture, cozy art studio, pastel storybook style, no text",
    phonics: { family: "-ix", tipZh: "x 结尾发 /ɪks/，搅一搅混一混！", rhymingWords: ["mix", "fix", "six", "box"] },
    words: [
      { word: "paint", ipa: "peɪnt", zh: "颜料；画画", emoji: "🎨" },
      { word: "mix", ipa: "mɪks", zh: "混合；调配", emoji: "🥣" },
      { word: "green", ipa: "ɡriːn", zh: "绿色", emoji: "🌿" },
      { word: "purple", ipa: "ˈpɜːrpl", zh: "紫色", emoji: "🍇" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Pippin the Penguin opens a tiny paint shop on Iceberg Street.", zh: "小企鹅皮平在冰山街开了一家小小的颜料铺。" },
      { speaker: "旁白老师", voice: "coral", en: "uh-oh! On his shelf sit only three jars: Red, Yellow, and Blue!", zh: "哎呀！货架上居然只有三罐颜料：红色、黄色和蓝色！" },
      { speaker: "小兔子", voice: "shimmer", en: "\"Hello! May I have green paint for my spring tree?\" asks Bunny.", zh: "“你好呀！我想要绿颜料画春天的树，请问有吗？”小兔子问。" },
      { speaker: "小企鹅皮平", voice: "ash", en: "\"Hmm, no green jar... Wait! Let's mix Yellow and Blue!\" says Pippin.", zh: "“唔，没有现成的绿罐子……等等！我们把黄色和蓝色混在一起试试！”皮平说。" },
      { speaker: "旁白老师", voice: "coral", en: "Swirl, swirl, swirl! Yellow plus Blue turns into bright leaf green!", zh: "转呀转、搅呀搅！黄色加蓝色，瞬间变成了鲜亮的嫩叶绿！" },
      { speaker: "小熊", voice: "ballad", en: "\"Knock, knock! Do you have purple paint for my sweet grapes?\" asks Bear.", zh: "“咚咚咚！请问有画甜葡萄的紫颜料吗？”小熊走进来问。" },
      { speaker: "小企鹅皮平", voice: "ash", en: "\"Let's experiment! A scoop of Red and a scoop of Blue!\" grins Pippin.", zh: "“来做个小实验吧！一勺红色，再加一勺蓝色！”皮平咧嘴笑道。" },
      { speaker: "旁白老师", voice: "coral", en: "Swish, swish! Shiny royal purple fills the little cup!", zh: "刷刷刷！闪亮的葡萄紫装满了小杯子！" },
      { speaker: "小兔子", voice: "shimmer", en: "\"Three colors can make a whole world of colors!\" claps Bunny.", zh: "“原来三种颜色，能变出整个五彩缤纷的世界呀！”小兔子拍手叫好。" },
      { speaker: "小企鹅皮平", voice: "ash", en: "\"Try mixing new ideas, and you will never run out of magic!\" cheers Pippin.", zh: "“勇敢把新点子组合起来，你的魔法就永远用不完！”皮平欢呼道。" }
    ],
    storyQuiz: {
      qEn: "Which two colors did Pippin mix to make green?",
      qZh: "小企鹅皮平把哪两种颜色混在一起变出了绿色？",
      options: ["💛💙 Yellow and Blue", "❤️💛 Red and Yellow", "❤️💙 Red and Blue"],
      answer: 0
    },
    parentTips: [
      "What do Red and Blue make when mixed together? Purple!（红色加蓝色会变出什么颜色呀？紫色！）",
      "What about Red plus Yellow? Can you guess? Orange!（那红色加黄色呢？猜一猜！是橙色哦！）"
    ]
  },
  {
    num: "17",
    id: "kids-17",
    level: 3,
    levelLabel: "⭐⭐⭐ 3星 · 幼小衔接桥梁书",
    titleEn: "The Mystery Knock on Stormy Night",
    titleZh: "暴风雨之夜的神秘敲门声（勇敢与善意）",
    heroEmoji: "🏮",
    themeBg: "linear-gradient(135deg, #fef3c7 0%, #fde68a 55%, #fed7aa 100%)",
    accent: "#b45309",
    sticker: "🏮",
    stickerName: "温暖小灯笼",
    parentFile: "04-something-big-is-happening.html",
    parentTitle: "延伸呼应：面对未知的害怕时，点亮灯看清真相",
    moralZh: "未知的声音听起来吓人，但当我们点亮小灯看清楚，往往会收获温暖的新朋友。",
    imagePath: "assets/kids/17.jpg",
    audioDir: "assets/audio/kids/17",
    imagePrompt: "Warm children's picture book watercolor illustration, inside a glowing cozy wooden burrow with warm lantern light, a brave little badger and a little mole opening the round wooden door to welcome a tiny shivering wet lost robin bird out of the gentle night rain, heartwarming storybook art, no text",
    phonics: { family: "-ight", tipZh: "igh 组合发长音 /aɪt/，点亮黑夜的小灯光！", rhymingWords: ["light", "night", "bright", "right"] },
    words: [
      { word: "storm", ipa: "stɔːrm", zh: "暴风雨", emoji: "⛈️" },
      { word: "lantern", ipa: "ˈlæntərn", zh: "手提灯笼", emoji: "🏮" },
      { word: "brave", ipa: "breɪv", zh: "勇敢的", emoji: "🦁" },
      { word: "towel", ipa: "ˈtaʊəl", zh: "干毛巾", emoji: "🧺" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Outside the cozy burrow, the night wind blows: Whoooo, whoooo!", zh: "温暖的树洞外，夜晚的大风呼呼地吹着：呼——呼——！" },
      { speaker: "旁白老师", voice: "coral", en: "Little Badger and Little Mole are drinking warm honey milk by the fire.", zh: "小獾和小鼹鼠正围着壁炉，喝着热乎乎的蜂蜜牛奶。" },
      { speaker: "旁白老师", voice: "coral", en: "Suddenly—Tap, tap, tap! Something knocks softly on the round wooden door!", zh: "突然——笃、笃、笃！有什么东西轻轻敲响了圆圆的木门！" },
      { speaker: "小鼹鼠", voice: "shimmer", en: "\"Eek! Is it a giant forest monster?\" whispers Mole under his blanket.", zh: "“呀！会不会是森林里的大怪兽呀？”小鼹鼠钻进毯子底下小声说。" },
      { speaker: "小獾", voice: "ballad", en: "\"A giant monster would go BOOM, not a tiny tap,\" thinks Badger calmly.", zh: "“大怪兽敲门会发出咚咚巨响，可不会这么轻轻敲哦。”小獾冷静地想了想。" },
      { speaker: "小獾", voice: "ballad", en: "\"Let's light our yellow lantern so we can check through the window!\" says Badger.", zh: "“我们点亮黄灯笼，先从窗户往外看一看吧！”小獾提议道。" },
      { speaker: "旁白老师", voice: "coral", en: "With a brave breath, they tiptoe to the door and peek outside.", zh: "他们鼓起勇气深吸一口气，踮着脚尖走到门边往外瞧。" },
      { speaker: "小鼹鼠", voice: "shimmer", en: "\"Oh! It is not a monster at all! It is a tiny wet robin!\" gasps Mole.", zh: "“噢！根本不是怪兽！是一只淋湿了的小知更鸟呀！”小鼹鼠惊呼道。" },
      { speaker: "旁白老师", voice: "coral", en: "Badger opens the door right away because the little bird is shivering in the cold rain.", zh: "小獾连忙打开门，因为小鸟正在冰冷的雨水里瑟瑟发抖呢。" },
      { speaker: "小知更鸟", voice: "ash", en: "\"Chirp, thank you! The wind blew me away from my nest,\" says Baby Robin.", zh: "“啾啾，太谢谢你们啦！大风把我从鸟巢里吹跑了。”小知更鸟说。" },
      { speaker: "旁白老师", voice: "coral", en: "Mole wraps Robin in a soft dry towel while Badger shares warm berry soup.", zh: "小鼹鼠用柔软的干毛巾裹住知更鸟，小獾则端来热腾腾的浆果汤。" },
      { speaker: "旁白老师", voice: "coral", en: "Soon, Baby Robin sings the sweetest lullaby beside the crackling fire.", zh: "不一会儿，小知更鸟就在噼啪作响的炉火旁，唱起了最甜美的摇篮曲。" },
      { speaker: "小鼹鼠", voice: "shimmer", en: "\"I am so glad we checked instead of hiding in fear!\" smiles Mole.", zh: "“幸好我们勇敢去看清了真相，没有吓得一直躲起来！”小鼹鼠开心地笑了。" },
      { speaker: "旁白老师", voice: "coral", en: "When morning sun arrives, three new friends wave goodbye under a clear blue sky.", zh: "当清晨的阳光升起，三个好朋友在晴朗的蓝天下挥手道别。" }
    ],
    storyQuiz: {
      qEn: "Why did Badger know it was NOT a giant monster at the door?",
      qZh: "小獾为什么判断门外绝不是大怪兽呢？",
      options: ["👂 Because the knock was a tiny gentle tap, not a loud BOOM", "🔮 Because he had magic glasses", "🐶 Because a dog told him"],
      answer: 0
    },
    parentTips: [
      "Why was Baby Robin knocking on the door?（小知更鸟为什么要敲门求助呀？）",
      "Next time you hear a strange sound at night, how can we think calmly like Badger?（下次晚上听到奇怪声音，我们怎么像小獾一样冷静观察呢？）"
    ]
  },
  {
    num: "18",
    id: "kids-18",
    level: 3,
    levelLabel: "⭐⭐⭐ 3星 · 幼小衔接桥梁书",
    titleEn: "The Lost Key to Treasure Box",
    titleZh: "宝箱钥匙不见啦！（逆向回想记忆法）",
    heroEmoji: "🗝️",
    themeBg: "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 55%, #fef9c3 100%)",
    accent: "#15803d",
    sticker: "🗝️",
    stickerName: "金钥匙寻宝王",
    parentFile: "01-how-to-fix-your-entire-life-in-1-day.html",
    parentTitle: "延伸呼应：乱糟糟找不着时，安静下来一步步复盘",
    moralZh: "东西找不到时，乱翻一气只会更乱；静下心倒着回想走过的路，马上就能找到！",
    imagePath: "assets/kids/18.jpg",
    audioDir: "assets/audio/kids/18",
    imagePrompt: "Warm children's picture book watercolor illustration, a cute little puppy and a smart little cat finding a shiny golden key hanging on a low berry bush branch in a sunny garden, holding a wooden treasure box of shiny stickers, soft storybook watercolor style, no text",
    phonics: { family: "-ock", tipZh: "ck 干脆利落发 /ɑːk/，咔哒打开小门锁！", rhymingWords: ["lock", "rock", "sock", "clock"] },
    words: [
      { word: "key", ipa: "kiː", zh: "钥匙", emoji: "🗝️" },
      { word: "lock", ipa: "lɑːk", zh: "锁；锁上", emoji: "🔒" },
      { word: "pocket", ipa: "ˈpɑːkɪt", zh: "衣袋；口袋", emoji: "👖" },
      { word: "treasure", ipa: "ˈtreʒər", zh: "宝藏；珍宝", emoji: "💎" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Toby the Puppy has a wooden treasure box full of shiny star cards.", zh: "小狗托比有一个木头百宝箱，里面装满了闪亮的星星卡。" },
      { speaker: "小狗托比", voice: "ash", en: "\"Come see my treasure, Kitty! Wait... where is my golden key?\" cries Toby.", zh: "“猫咪快来看我的宝贝！咦……我的金钥匙去哪儿了？”托比急得叫起来。" },
      { speaker: "旁白老师", voice: "coral", en: "Toby pats his left pocket and his right pocket, but both pockets are empty!", zh: "托比拍拍左口袋，又摸摸右口袋，可两个口袋都空空如也！" },
      { speaker: "旁白老师", voice: "coral", en: "He dumps out his toy basket in a hurry, making a giant mess.", zh: "他慌慌张张把玩具筐倒了个底朝天，弄得满地乱七八糟。" },
      { speaker: "小猫咪", voice: "shimmer", en: "\"Stop and take a slow breath, Toby! Let's walk backward in our minds,\" says Kitty.", zh: "“先停下来深呼吸，托比！我们在脑海里倒着走一遍今天的路吧。”小猫咪说。" },
      { speaker: "小猫咪", voice: "shimmer", en: "\"Where did you still have the key this morning?\" asks Kitty.", zh: "“今天早上你在哪儿的时候，钥匙还在手里呀？”小猫咪问。" },
      { speaker: "小狗托比", voice: "ash", en: "\"I locked the box after breakfast, and then I ran to the garden!\" remembers Toby.", zh: "“吃完早饭我锁好箱子，然后就跑到花园里去啦！”托比想了起来。" },
      { speaker: "小猫咪", voice: "shimmer", en: "\"What fun thing did you do in the garden?\" asks Kitty with a smile.", zh: "“那你在花园里做了什么好玩的事呢？”小猫咪笑着追问。" },
      { speaker: "小狗托比", voice: "ash", en: "\"I did three big somersaults beside the blueberry bush!\" gasps Toby.", zh: "“我在蓝莓灌木丛旁边，连翻了三个大跟头！”托比猛地一拍脑袋。" },
      { speaker: "旁白老师", voice: "coral", en: "Together they race out to the sunny blueberry bush.", zh: "两人一溜烟跑到洒满阳光的蓝莓灌木丛旁。" },
      { speaker: "旁白老师", voice: "coral", en: "Clink! Something bright is twinkling right under a green leaf!", zh: "叮当！一片绿叶下面，正有个亮晶晶的东西在闪光呢！" },
      { speaker: "小狗托比", voice: "ash", en: "\"My golden key! It slipped out when I flipped upside down!\" cheers Toby.", zh: "“是我的金钥匙！准是我倒立翻跟头时从口袋滑出来的！”托比欢呼起来。" },
      { speaker: "旁白老师", voice: "coral", en: "Click! The lock pops open, and Toby gives Kitty his biggest star card.", zh: "咔哒！小锁弹开了，托比把最大的一张星星卡送给了聪明的小猫咪。" },
      { speaker: "小猫咪", voice: "shimmer", en: "\"A calm mind is always the best key finder!\" purrs Kitty.", zh: "“平静清晰的头脑，才是最棒的寻宝小雷达呀！”小猫咪咪咪笑道。" }
    ],
    storyQuiz: {
      qEn: "How did Kitty help Toby find the lost key?",
      qZh: "小猫咪是用什么好办法帮托比找回钥匙的？",
      options: ["🧠 Calming down and retracing his steps backward", "🐕 Digging holes all over the yard", "🛒 Buying a new lock"],
      answer: 0
    },
    parentTips: [
      "What happened when Toby flipped upside down in the garden?（托比在花园翻跟头时发生了什么呀？）",
      "Next time we misplace a toy, let's play Kitty's \"rewind movie\" game!（下次找不到玩具时，我们也来玩小猫咪的“倒放电影”游戏吧！）"
    ]
  },
  {
    num: "19",
    id: "kids-19",
    level: 3,
    levelLabel: "⭐⭐⭐ 3星 · 幼小衔接桥梁书",
    titleEn: "Chef Koala's Pancake Tower",
    titleZh: "考拉小主厨的松饼高塔（学会拆解大目标）",
    heroEmoji: "🥞",
    themeBg: "linear-gradient(135deg, #ffedd5 0%, #fed7aa 55%, #fef3c7 100%)",
    accent: "#ea580c",
    sticker: "🥞",
    stickerName: "金牌小主厨",
    parentFile: "08-ai-management-after-prompt-skill.html",
    parentTitle: "延伸呼应：贪多一次全倒进去会糊锅，分步有序才成功",
    moralZh: "想完成厉害的大作品，不能心急一口吃成胖子，一次做好一小块，叠起来就是高塔！",
    imagePath: "assets/kids/19.jpg",
    audioDir: "assets/audio/kids/19",
    imagePrompt: "Warm children's picture book watercolor illustration, an adorable koala wearing a white chef hat in a sunny kitchen stacking golden fluffy pancakes with strawberries and maple syrup while a kangaroo mama smiles beside him, soft pastel storybook art, no text",
    phonics: { family: "-an", tipZh: "鼻子轻轻哼 /æn/，平底锅里煎松饼！", rhymingWords: ["pan", "can", "fan", "man"] },
    words: [
      { word: "pan", ipa: "pæn", zh: "平底锅", emoji: "🍳" },
      { word: "spoon", ipa: "spuːn", zh: "勺子", emoji: "🥄" },
      { word: "flip", ipa: "flɪp", zh: "翻面", emoji: "🔄" },
      { word: "tower", ipa: "ˈtaʊər", zh: "高塔", emoji: "🗼" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Koko the Koala puts on his tall chef hat because today is Auntie Roo's birthday!", zh: "小考拉可可戴上高高的厨师帽，因为今天是袋鼠阿姨的生日！" },
      { speaker: "小考拉可可", voice: "ash", en: "\"I will make the tallest pancake in the whole forest!\" declares Koko.", zh: "“我要做出整座森林里最高最大的松饼！”可可自豪地宣布。" },
      { speaker: "旁白老师", voice: "coral", en: "Impatient Koko pours the entire bowl of batter into the pan all at once!", zh: "心急的可可把整整一大碗面糊，一股脑儿全倒进了平底锅里！" },
      { speaker: "旁白老师", voice: "coral", en: "Sizzle, splat! The giant blob is burned on the bottom and runny on top!", zh: "滋啦、啪唧！巨无霸面糊底下焦黑了，上面却还稀糊糊的！" },
      { speaker: "小考拉可可", voice: "ash", en: "\"Oh dear! When I try to flip it, it breaks into mush!\" sighs Koko.", zh: "“天哪！我一翻面，它就碎成一团糊糊啦！”可可沮丧地叹气。" },
      { speaker: "袋鼠阿姨", voice: "coral", en: "\"Big towers are built from small, golden circles, little chef,\" smiles Auntie Roo.", zh: "“高高的大塔，都是由一块块小巧金黄的圆饼叠起来的呀，小主厨。”袋鼠阿姨笑着说。" },
      { speaker: "袋鼠阿姨", voice: "coral", en: "\"Use just one spoon of batter each time, and wait for tiny bubbles,\" she adds.", zh: "“每次只舀一勺面糊，耐心等表面冒出小泡泡再翻面。”她补充道。" },
      { speaker: "旁白老师", voice: "coral", en: "Koko mixes a fresh bowl and pours one neat round spoonful into the pan.", zh: "可可重新调了一碗面糊，稳稳地往锅里舀了圆圆的一勺。" },
      { speaker: "旁白老师", voice: "coral", en: "Pop, pop! Tiny bubbles appear, so Koko gives the pan a gentle flick!", zh: "啵、啵！小泡泡冒出来啦，可可手腕轻轻一颠！" },
      { speaker: "旁白老师", voice: "coral", en: "Hup! The little golden pancake lands right in the middle!", zh: "嘿！金黄松软的小圆饼稳稳落回锅中央！" },
      { speaker: "小考拉可可", voice: "ash", en: "\"One pancake, two pancakes, three, four, five!\" counts Koko happily.", zh: "“一块松饼、两块松饼、三块、四块、五块！”可可开心地数着。" },
      { speaker: "旁白老师", voice: "coral", en: "He stacks six fluffy pancakes high and crowns them with red strawberries.", zh: "他把六块蓬松的松饼高高叠起，还在塔尖戴上红草莓皇冠。" },
      { speaker: "小考拉可可", voice: "ash", en: "\"One small step at a time builds the yummiest tower!\" beams Chef Koko.", zh: "“一步做好一小块，就能搭出最美味的高塔！”考拉小主厨笑得合不拢嘴。" },
      { speaker: "旁白老师", voice: "coral", en: "Auntie Roo takes a big sweet bite and gives Koko a warm birthday hug.", zh: "袋鼠阿姨大大咬了一口香甜的松饼，给了可可一个温暖的生日拥抱。" }
    ],
    storyQuiz: {
      qEn: "Why did Koko's first giant pancake fail?",
      qZh: "可可做的第一块巨无霸松饼为什么失败了？",
      options: ["🥣 He poured the whole bowl in at once instead of one spoonful at a time", "🧂 He put too much salt in it", "🔥 He forgot to turn on the stove"],
      answer: 0
    },
    parentTips: [
      "When do we flip a pancake? When tiny bubbles pop up!（什么时候该给松饼翻面呀？冒出小泡泡的时候！）",
      "Let's count with Koko from one pancake to six pancakes!（跟可可一起用英文从一块松饼数到六块吧！）"
    ]
  },
  {
    num: "20",
    id: "kids-20",
    level: 3,
    levelLabel: "⭐⭐⭐ 3星 · 幼小衔接桥梁书",
    titleEn: "Elephant's Whispering Shell",
    titleZh: "小象的传声海螺（倾听与表达的力量）",
    heroEmoji: "🐚",
    themeBg: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 55%, #cffafe 100%)",
    accent: "#4338ca",
    sticker: "🐚",
    stickerName: "大海倾听者",
    parentFile: "12-getting-rich-is-a-skill.html",
    parentTitle: "延伸呼应：真正厉害的人先用心倾听别人的需要",
    moralZh: "光顾着自己大声嚷嚷交不到知心朋友，安静倾听别人的心声，大家都会愿意靠近你。",
    imagePath: "assets/kids/20.jpg",
    audioDir: "assets/audio/kids/20",
    imagePrompt: "Warm children's picture book watercolor illustration, a gentle baby elephant on a sunny sandy beach holding a glowing pink spiral seashell near his big ear while a little crab and a little sea turtle smile happily beside gentle ocean waves, pastel storybook art, no text",
    phonics: { family: "-ell", tipZh: "舌尖轻抵上齿龈 /el/，海螺讲着大海的故事！", rhymingWords: ["shell", "bell", "tell", "well"] },
    words: [
      { word: "beach", ipa: "biːtʃ", zh: "海滩", emoji: "🏖️" },
      { word: "shell", ipa: "ʃel", zh: "贝壳；海螺", emoji: "🐚" },
      { word: "listen", ipa: "ˈlɪsn", zh: "倾听", emoji: "👂" },
      { word: "quiet", ipa: "ˈkwaɪət", zh: "安静的", emoji: "🤫" }
    ],
    sentences: [
      { speaker: "旁白老师", voice: "coral", en: "Bobo the Baby Elephant has the loudest trumpet voice on Sunny Beach.", zh: "小象波波拥有阳光海滩上最响亮的大嗓门。" },
      { speaker: "小象波波", voice: "ballad", en: "\"PA-WOOO! Look at me! Come play MY game right now!\" trumpets Bobo.", zh: "“啪呜——！快看我！现在快来玩我想玩的游戏！”波波扯着长鼻子大喊。" },
      { speaker: "旁白老师", voice: "coral", en: "Scuttle, scuttle! Little Crab hides in the sand because Bobo's shout is too loud.", zh: "沙沙沙！小螃蟹吓得钻进了沙子里，因为波波喊得实在太响啦。" },
      { speaker: "小象波波", voice: "ballad", en: "\"Why does everyone run away when I call them?\" wonders Bobo sadly.", zh: "“为什么我一叫大家，大家都跑开了呢？”波波难过地想。" },
      { speaker: "旁白老师", voice: "coral", en: "By the waves, Wise Seagull points to a rosy spiral shell on the sand.", zh: "海浪边，聪明的海鸥指了指沙滩上一只粉红色的螺旋大海螺。" },
      { speaker: "海鸥老师", voice: "coral", en: "\"Hold this shell gently to your big ear and stay very quiet, Bobo,\" says Seagull.", zh: "“把这只海螺轻轻贴在你的大耳朵边，保持安安静静的，波波。”海鸥说。" },
      { speaker: "旁白老师", voice: "coral", en: "Bobo stops shouting, closes his eyes, and listens with all his heart.", zh: "波波停下嚷嚷，闭上眼睛，全神贯注地用心倾听。" },
      { speaker: "旁白老师", voice: "coral", en: "Shhhhhh... Inside the shell sings the soft, gentle song of the ocean!", zh: "嘘——海螺里面，竟然唱着大海温柔又轻盈的歌声！" },
      { speaker: "旁白老师", voice: "coral", en: "Because Bobo is so calm now, he also hears a tiny voice beside his foot.", zh: "正因为波波安静了下来，他还听见脚边传来一个细细小小的声音。" },
      { speaker: "小螃蟹", voice: "shimmer", en: "\"Excuse me, Bobo... my sandcastle wall is falling. Could you block the wind?\" asks Crab.", zh: "“打扰一下，波波……我的沙堡城墙快被吹倒了，你能帮我挡挡风吗？”小螃蟹小声问。" },
      { speaker: "小象波波", voice: "ballad", en: "\"Of course, Little Crab! Tell me where to sit,\" replies Bobo in a warm, gentle voice.", zh: "“当然可以呀，小螃蟹！告诉我坐在哪儿最合适吧。”波波用温暖轻柔的声音回答。" },
      { speaker: "旁白老师", voice: "coral", en: "Bobo sits like a cozy wall while Crab and Starfish decorate a grand sandcastle.", zh: "波波像一面温暖的挡风墙稳稳坐好，小螃蟹和小海星开心地装饰起宏伟的沙堡。" },
      { speaker: "小螃蟹", voice: "shimmer", en: "\"You have the kindest big ears on the beach, Bobo!\" cheers Crab.", zh: "“波波，你有一双全海滩最温柔善解人意的大耳朵！”小螃蟹欢呼道。" },
      { speaker: "小象波波", voice: "ballad", en: "\"Big ears are not for shouting—they are for listening to friends!\" smiles Bobo.", zh: "“大耳朵可不是用来乱嚷嚷的——是用来倾听好朋友心声的呀！”波波幸福地笑了。" }
    ],
    storyQuiz: {
      qEn: "What happened after Bobo became quiet and listened?",
      qZh: "当小象波波安静下来用心倾听后，发生了什么美好的事？",
      options: ["🦀 He heard Little Crab's small voice and helped save the sandcastle", "🌊 He swam across the ocean alone", "🎺 He shouted even louder"],
      answer: 0
    },
    parentTips: [
      "What did Bobo hear inside the pink shell? The song of the ocean!（波波在粉海螺里听到了什么呀？大海的歌声！）",
      "Let's practice speaking in a \"big loud elephant voice\" vs. a \"warm gentle friend voice\"!（我们来玩“大嗓门”和“温柔好朋友声音”切换游戏吧！）"
    ]
  }
];

const finalStories = [...base12, ...advanced8];
fs.writeFileSync(storiesPath, JSON.stringify(finalStories, null, 2), "utf8");
console.log(`Updated data/kids-stories.json: total ${finalStories.length} stories (12 Lv.1 + 4 Lv.2 multi-voice + 4 Lv.3 bridge)!`);
