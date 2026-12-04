
const P = [
  ["p","One of the first brands I edited videos for was a Japanese restaurant.","我最早接手剪视频的品牌之一，是一家日本餐厅。",""],
  ["p","I made them beautiful videos. Gorgeous shots, nice music, Food Network quality. Despite all this effort, they got maybe 200 or 300 views.","我给这家店剪了不少漂亮的片子：镜头考究、配乐精致，拍出了美食频道（Food Network）的质感。可费了这么大劲，播放量也不过两三百。",""],
  ["p","Then I found a format that was already going viral. Someone walks up to a chef and asks, “Hey chef, can you make me something gourmet?”","后来，我找到一种正在爆火的视频形式：有人走到厨师面前问：“嘿，大厨，能给我做道精致料理吗？”",""],
  ["p","The first video we made using that format got 1.8 million views. The second one got 2 million.","我们用这种形式做的第一条视频，播放量就冲到了 180 万；第二条更是拿下了 200 万。",""],
  ["p","All we did was change the story.","我们做的，不过是换了个故事讲法。",""],
  ["p","I've done over 4 billion views since then, mostly for brands people call boring, like instant ramen, software and phone plans.","从那以后，我操盘的视频累计播放量已经超过 40 亿，而且大多服务于公认“无聊”的品牌——比如方便面、软件和手机套餐。",""],
  ["p","And after 10 years of doing this across dozens of clients, I've realized that a video people can't stop watching has very little to do with how good it looks, and a lot to do with what the story does inside their brain.","干了十年、服务过几十家客户之后，我悟出一个道理：一条让人欲罢不能的视频，跟画面好不好看关系不大，关键在于故事在观众大脑里触发了什么。",""],
  ["p","Every viral video gets people through 5 steps:","每一条爆款视频，都会牵着观众走完这 5 步：",""],
  ["h","1. Stop: Get them to stop scrolling","1. 停下：让他们停下划屏",""],
  ["p","People don't choose what to watch. Their brains choose for them, and it happens in under a second.","看什么，从来不是人自己选的，而是大脑替他们做的决定——整个过程不到一秒。",""],
  ["p","Every viral video follows a format. A reaction video is a format. So is a challenge, or someone walking up to a stranger with a question.","每一条爆款视频，背后都有固定形式。反应视频是一种，挑战赛是一种，上前向陌生人提问也是一种。",""],
  ["p","You can invent a new format, or take one that's already pulling millions of views and put your brand inside it.","你可以自创一种新形式，也可以挑一种已经动辄斩获百万播放的现成形式，把你的品牌装进去。",""],
  ["p","Taking a format that already works is what I call a “format steal.”","借用已经跑通的形式，我称之为“形式借用”（format steal）。",""],
  ["p","A lot of brands try to invent their own but in my experience, original formats fail far more often. When your brain sees a format it has never seen before, it doesn't get excited. It gets confused.","很多品牌总想另起炉灶、自创形式，但按我的经验，原创形式失败的概率高得多。大脑遇到前所未见的形式时，第一反应不是兴奋，而是困惑。",""],
  ["p","In the 1960s, the psychologist Robert Zajonc showed people made-up words and Chinese characters over and over, and the more often they saw one, the more they liked it. He called it the mere exposure effect. Formats work the same way.","20 世纪 60 年代，心理学家罗伯特·扎荣茨（Robert Zajonc）反复向人们展示一些生造词和汉字，结果某个字词出现得越频繁，人们就越喜欢它。他把这种现象称为“单纯曝光效应”。视频形式也是这个道理。",""],
  ["p","But a familiar shape on its own gets boring fast.","但光靠一个熟悉的外壳，很快就会让人腻味。",""],
  ["p","If people can guess exactly how a video ends, they have no reason to stay.","要是观众一眼就能猜中结局，就没理由留下来看了。",""],
  ["p","Your brain is always predicting what comes next. When a video plays out exactly the way it predicted, it stops paying close attention. When something breaks the prediction, the attention comes right back.","你的大脑无时无刻不在预测下一秒会发生什么。如果视频严丝合缝地按预想发展，大脑就会松懈下来；可一旦有什么打破了预期，注意力瞬间就被拉了回来。",""],
  ["p","Scientists call this predictive processing. Will Storr explains it in The Science of Storytelling: our brains watch for unexpected change, because change is where both danger and opportunity come from.","科学家把这称为“预测加工”。威尔·斯托尔（Will Storr）在《故事的科学》（The Science of Storytelling）中解释过：人类大脑时刻警觉着意料之外的变化，因为危险与机遇，皆源于变化。",""],
  ["p","So the videos people can't stop watching do both.","所以，让人欲罢不能的视频，两件事都做到了。",""],
  ["p","They use a familiar setup.","它们先用一个熟悉的开场。",""],
  ["p","They break the pattern","再打破既有的套路。",""],
  ["p","The chef video did exactly that. Viewers had seen someone walk up to a chef before and enjoyed it, so they stopped. What they couldn't predict was what the chef would make.","厨师那条视频正是如此。观众以前见过上前找厨师的桥段，也爱看这一套，所以顺理成章停了下来；他们猜不透的，是厨师究竟会做出什么。",""],
  ["p","We've put much bigger brands into familiar formats the same way:","我们也用同样的路子，把体量大得多的品牌装进了熟悉的形式里：",""],
  ["p","Buldak, the Korean instant ramen brand, was stuck. Its content was about ingredients and how the noodles get made, and it had stopped going viral.","韩国方便面品牌三养火鸡面（Buldak）当时就陷入了瓶颈。它的内容整天围着配料和制面工艺打转，再也出不了爆款。",""],
  ["p","So we used formats people already loved in the food space, like spicy challenges and reaction videos. People know how a spice challenge works. What they can't predict is how the person will handle it.","于是，我们借用了美食区观众本来就爱看的形式，比如吃辣挑战和反应视频。大家都懂吃辣挑战的套路，却猜不到当事人会怎么招架。",""],
  ["cap","Two Buldak TikToks: 30.7M and 12.2M views","两条三养火鸡面 TikTok 视频：播放量分别达 3070 万和 1220 万",""],
  ["p","The account did over 900 million views in 12 months.","这个账号在 12 个月内斩获了超过 9 亿次播放。",""],
  ["p","Stan is a creator platform, and we were helping its CEO, John Hu, grow his personal brand.","Stan 是一个创作者平台，当时我们正帮它的 CEO John Hu 打造个人品牌。",""],
  ["p","We took a question people had already seen in viral videos, “How much do you pay for rent?”, and turned it into a tour of their office. The office tour got 1.1 million views on TikTok.","我们借用了一个爆款视频里常见的问题——“你房租交多少？”——顺势做成了一条办公室探访。这条视频在 TikTok 上收获了 110 万次播放。",""],
  ["h","2. Stay: Give them a reason to keep watching","2. 留下：给他们看下去的理由",""],
  ["p","I've looked at hundreds of brands, and the most common mistake is leading with the product in the hook. The moment your brain sees a product, it files the video as an ad, and you scroll past without thinking about it.","我研究过几百家品牌，最常见的错误，就是在开头钩子里直接推产品。大脑一看见产品，立刻就会把这条视频归为广告，你连想都不想就划走了。",""],
  ["p","The best hooks trigger curiosity, disbelief or a sense of “that's me” instead. Curiosity works because your brain notices a gap between what it knows and what it wants to know, and it's hard to scroll away until that gap is filled.","相反，最顶级的钩子靠的是勾起好奇、难以置信，或是那种“这说的就是我”的共鸣。好奇心之所以管用，是因为大脑察觉到“已知”与“想知道”之间有一道缺口；这道缺口没填上之前，你很难划走。",""],
  ["p","In 1994, the economist George Loewenstein called this the information gap theory of curiosity. He said the gap feels like missing out on something.","1994 年，经济学家乔治·洛文斯坦（George Loewenstein）将其命名为好奇心的“信息缺口理论”。他说，这种缺口会让人隐隐觉得自己正错过什么。",""],
  ["p","So open a question in the first 2 seconds and hold the answer until the end. Answer it too early and people leave.","所以，前 2 秒就要抛出一个问题，并把答案牢牢捂到最后。揭晓得太早，观众转头就走。",""],
  ["p","The second job of those 2 seconds is orientation. Before anyone can get into a story, their brain needs quick answers:","这前 2 秒的第二个任务，是帮观众完成定位。在真正进入故事之前，大脑需要迅速弄清几个问题：",""],
  ["li","Where are we?","这是在哪儿？",""],
  ["li","Who is this?","这是谁？",""],
  ["li","What's the vibe?","这是什么画风？",""],
  ["li","What should I pay attention to?","我该关注什么？",""],
  ["p","Social media is shallow, and I don't mean that as an insult. Your brain doesn't have time to judge every video carefully, so it answers those questions with shortcuts, and the biggest one is authority.","社交媒体天生是浅层的，这么说并无贬义。大脑根本没工夫细细评判每一条视频，于是只能走捷径来回答这些问题——而最大的一条捷径，就是权威。",""],
  ["p","I call this the authority shortcut. When you see a credential in the first 2 seconds, like “Thai chef” or “Harvard student,” your brain doesn't stop to check whether that person is credible. It accepts the credential and decides the video is worth watching.","我把这叫做“权威捷径”。只要前 2 秒亮出一个身份标签，比如“泰国主厨”或“哈佛学生”，大脑根本不会停下来核实此人靠不靠谱，而是直接认下这个头衔，判定这条视频值得一看。",""],
  ["p","In the chef video, one frame answered all 4 questions. When viewers saw a chef in a chef's outfit, standing in a professional kitchen, they knew where they were, who he was, what kind of video it was and what to watch for: the dish.","在厨师那条视频里，仅仅一个镜头就回答了全部 4 个问题。观众一看到身穿厨师服的大厨站在专业后厨里，瞬间就明白了这是在哪儿、眼前是谁、视频是什么画风，以及接下来该盯紧什么——那道菜。",""],
  ["p","In the first 2 seconds, open a question and answer “where am I, and why should I trust this?”","开篇前 2 秒，既要抛出一个问题，也要回答清楚：“这是在哪儿？我凭什么信这个？”",""],
  ["h","3. Feel: Make them care about the story","3. 动心：让他们在乎这个故事",""],
  ["p","When people are inside a story, they tend to push back less on what they're hearing. That's the best moment for your brand to show up.","一旦沉浸到故事里，人们对听到的内容就没那么抵触了。而这，正是你的品牌登场的最佳时机。",""],
  ["p","The psychologists Melanie Green and Timothy Brock studied this in 2000 and called it narrative transportation. People who got lost in a story were more likely to agree with it. Later studies found the effect varies, so treat it as a tendency, not a law.","2000 年，心理学家梅拉妮·格林（Melanie Green）和蒂莫西·布洛克（Timothy Brock）研究过这一现象，称之为“叙事传输”。越是沉溺于故事的人，越容易认同其中的观点。不过后续研究表明，这种效应的强弱并不稳定，因此只宜视作一种倾向，而非铁律。",""],
  ["p","You can even watch it happen in a brain scanner. A Princeton team led by Uri Hasson scanned a woman telling a story, then scanned people listening to it, including a version in a language they couldn't understand. They called what they found neural coupling.","你甚至能在脑扫描仪上亲眼见证这一过程。普林斯顿大学乌里·哈森（Uri Hasson）领衔的团队做过一项实验：他们先扫描了一位讲故事女性的大脑，再去扫描听众的大脑，其中还包括一个听众听不懂的语言版本。他们将观测到的现象称为“神经耦合”。",""],
  ["p","There are 2 ways to keep people inside the story.","让观众一直留在故事里，有两个办法。",""],
  ["p","Use words people can picture. Close your eyes while someone reads your script out loud. If you can't picture anything, rewrite it.","用有画面感的词。找人把你的脚本大声念出来，你闭上眼睛听——要是脑海里浮现不出任何画面，就重写。",""],
  ["p","Make the story about them, not your product. Marketing researchers have used means-end chain theory since the 1980s to explain why people buy what they buy.","让故事围绕观众展开，而不是围着你的产品打转。自 20 世纪 80 年代以来，营销学者一直用“手段—目的链理论”来解释人们为什么会买单。",""],
  ["p","Take a supplement brand like AG1. If you make content about the supplement, you're stuck on layer 1. Keep asking why someone cares, and you end up making content about sleep, stress and discipline.","以 AG1 这类营养补剂品牌为例。如果只讲补剂本身，内容就困在了第一层；不断追问用户为什么在乎它，你最终做出的内容，自然会落到睡眠、压力与自律上。",""],
  ["p","When your content is about the viewer's life instead of your features, it stops feeling like an ad.","当内容讲的是观众自己的生活，而非你的产品卖点时，它也就不再像一条广告了。",""],
  ["h","4. Finish: Pay off everything you set up","4. 看完：兑现你埋下的每一处伏笔",""],
  ["p","When you show something in a story, the viewer expects it to matter. The playwright Anton Chekhov put it this way: if a gun is hanging on the wall in the first act, it has to go off by the third. Writers still call it Chekhov's gun. When everything you show pays off, viewers trust that each detail matters and lean in.","你在故事里亮出的每一样东西，观众都会期待它派上用场。剧作家安东·契诃夫说过：如果第一幕墙上挂了一把枪，到第三幕它就必须打响。作家们至今仍将此称为“契诃夫之枪”。当你铺陈的一切都能兑现，观众就会相信每个细节都不白给，身子也会不由自主地往前倾。",""],
  ["p","So we edit by one rule. If a frame isn't giving the viewer new information, it gets cut.","因此，我们剪辑只认一条铁律：只要某一帧没能给观众提供新信息，直接剪掉。",""],
  ["p","I pulled up the timeline of one of our videos that did 2.2 million views. Every clip was barely a few seconds long, and every clip gave you something new, with no dead space.","我调出一条我们做的 220 万播放视频的剪辑时间线。每个镜头片段都只有短短几秒，段段都有新东西，绝无半点无效空档。",""],
  ["p","Trey Parker and Matt Stone, the creators of South Park, use a simple rule they call “but” and “therefore”: every beat connects to the next with “but” or “therefore,” never “and then.”","《南方公园》的两位主创特雷·帕克（Trey Parker）和马特·斯通（Matt Stone），奉行一条简单的“但是”与“因此”法则：前后两个情节点之间，必须用“但是”或“因此”衔接，绝不用“然后”。",""],
  ["p","Zoom out far enough and a whole story has a shape. Kurt Vonnegut used to sketch these shapes on a chalkboard, and decades later, researchers tested his idea on real data. They found 6 emotional arcs that most stories follow, and some hold readers better than others.","把镜头拉得足够远，你会发现整个故事是有形状的。库尔特·冯内古特（Kurt Vonnegut）当年常在黑板上勾勒这些形状；几十年后，研究者用真实数据验证了他的设想，发现绝大多数故事都遵循 6 种情感弧线，其中有几种明显更能留住读者。",""],
  ["p","If a detail doesn't pay off, cut it. If a beat doesn't connect with “but” or “therefore,” rewrite it.","没有兑现的细节，剪掉；无法用“但是”或“因此”衔接的情节点，重写。",""],
  ["h","5. Send: Make it worth sending to a friend","5. 转发：让它值得发给朋友",""],
  ["p","Getting someone to share your video is a different game from getting them to watch it.","让人转发你的视频，和让人看你的视频，完全是两套玩法。",""],
  ["p","People don't share what they like. They share what makes them look good.","人们转发的，从来不是自己喜欢的东西，而是能给自己加分的东西。",""],
  ["p","Jonah Berger, a Wharton professor who studies why things catch on, calls this social currency: what you share says something about you.","沃顿商学院教授乔纳·伯杰（Jonah Berger）专门研究爆款传播，他把这称为“社交货币”：你转发什么，就在向外界昭示你是什么样的人。",""],
  ["p","Think of yourself as the viewer's wingman. Your job is to make the person who shares your video look like they have great taste.","把自己当成观众的僚机。你的任务，就是让转发这条视频的人显得极有品位。",""],
  ["p","That means 2 things:","这意味着必须做到两点：",""],
  ["li","The story has to be easy to retell in one sentence. If someone can't describe your video to a friend quickly, they won't share it.","故事必须能用一句话讲清楚。要是观众没法迅速向朋友概括这条视频，压根就不会转发。",""],
  ["li","The emotion has to be strong. In our videos, humor and surprise are what make people pass something along.","情绪必须足够强烈。在我们的视频里，幽默与惊讶，才是真正让人忍不住转给别人的动力。",""],
  ["p","The second point lines up with one of the best-known studies on sharing. Berger and fellow Wharton professor Katherine Milkman looked at almost 7,000 New York Times articles and found that the ones people shared most triggered high-energy emotions.","第二点，正好印证了关于分享行为最著名的一项研究。伯杰与同为沃顿商学院教授的凯瑟琳·米尔克曼（Katherine Milkman）分析了近 7000 篇《纽约时报》文章，发现转发量最高的，正是那些能触发高能量情绪的文章。",""],
  ["p","Every time I create a piece of content now, I ask myself one question:","如今，我每做一条内容，都会问自己一个问题：",""],
  ["p","what does the person who shares this get to say about themselves by sharing it?","转发这条内容的人，能借此向别人展现怎样的自己？",""],
  ["p","You're not trying to impress the viewer. You're trying to impress the viewer's friend.","你要打动的，不是观众本人，而是观众的朋友。",""],
  ["h","TL;DR","太长不看",""],
  ["p","If you want to create your next viral video, take the 5 steps below and run your next video through them.","如果你想打造下一条爆款，就用下面这 5 步，把你的新视频从头过一遍。",""],
  ["p","And if you enjoyed this, don't forget to follow me @Tuanle so you catch the next one :)","如果你喜欢这篇内容，别忘了关注我 @Tuanle，这样才不会错过下一篇 :)",""]
];
const G = {
  "arc": "\u0251rk|n.|\u5F27\u7EBF\uFF1B\u5F27",
  "authority": "\u0259\u02C8\u03B8\u0254r\u0259ti|n.|\u6743\u5A01\uFF1B\u6743\u9650",
  "chalkboard": "chalkboard|n.|\u9ED1\u677F",
  "challenge": "\u02C8t\u0283\xE6l\u026And\u0292|n.|\u6311\u6218",
  "chef": "\u0283\u025Bf|n.|\u53A8\u5E08\uFF1B\u4E3B\u53A8",
  "coupling": "\u02C8k\u0259pl\u026A\u014B|n.|\u8026\u5408\uFF1B\u8054\u7ED3",
  "credential": "kr\u026A\u02C8d\u025Bn\u0283\u0259l|n.|\u8EAB\u4EFD\u8D44\u8D28\uFF1B\u8BC1\u4E66",
  "curiosity": "\u02CCkj\u028Ari\u02C8\u0251s\u0259ti|n.|\u597D\u5947\u5FC3",
  "currency": "\u02C8k\u0259r\u0259nsi|n.|\u8D27\u5E01\uFF1B\u901A\u8D27",
  "disbelief": "\u02CCd\u026Asb\u026A\u02C8lif|n.|\u96BE\u4EE5\u7F6E\u4FE1\uFF1B\u4E0D\u4FE1",
  "discipline": "\u02C8d\u026As\u0259pl\u026An|n./v.|\u81EA\u5F8B\uFF1B\u7EAA\u5F8B\uFF1B\u8BAD\u7EC3",
  "emotion": "\u026A\u02C8mo\u028A\u0283n|n.|\u60C5\u7EEA",
  "emotional": "\u02C8i\u02CCmo\u028A\u0283\u0259n\u0259l|adj.|\u60C5\u611F\u7684\uFF1B\u60C5\u7EEA\u7684",
  "exact": "\u026A\u0261\u02C8z\xE6kt|adj.|\u6070\u597D\u7684",
  "experience": "\u026Ak\u02C8sp\u026Ari\u0259ns|n./v.|\u7ECF\u9A8C\uFF1B\u7ECF\u5386",
  "exposure": "\u026Ak\u02C8spo\u028A\u0292\u0259r|n.|\u66B4\u9732\uFF1B\u63A5\u89E6",
  "feature": "\u02C8fi\u02D0t\u0283\u0259r|n.|\u529F\u80FD",
  "format": "\u02C8f\u0254r\u02CCm\xE6t|n.|\u5F62\u5F0F\uFF1B\u683C\u5F0F",
  "frame": "fre\u026Am|n.|\u6846\u67B6",
  "gap": "\u0261\xE6p|n.|\u7F3A\u53E3\uFF1B\u6F0F\u6D1E\uFF1B\u5DEE\u8DDD",
  "gourmet": "\u02C8g\u028Ar\u02CCme\u026A|adj./n.|\u7CBE\u81F4\u7F8E\u98DF\u7684\uFF1B\u7F8E\u98DF\u5BB6",
  "hook": "h\u028Ak|n.|\u94A9\u5B50\uFF08\u7A0B\u5E8F\uFF09",
  "humor": "\u02C8hjum\u0259r|n.|\u5E7D\u9ED8",
  "impress": "\u02CC\u026Am\u02C8pr\u025Bs|v.|\u7ED9\u2026\u2026\u7559\u4E0B\u5370\u8C61\uFF1B\u6253\u52A8",
  "ingredient": "\u026An\u02C8\u0261ri\u02D0di\u0259nt|n.|\u8981\u7D20\uFF1B\u6210\u5206",
  "invent": "\u026An\u02C8vent|v.|\u53D1\u660E",
  "mere": "m\u026Ar|adj.|\u4EC5\u4EC5\u7684\uFF1B\u7EAF\u7CB9\u7684",
  "miss": "m\u026As|v.|\u6F0F\u6389\uFF1B\u9519\u8FC7",
  "narrative": "\u02C8n\u025Br\u0259t\u026Av|n./adj.|\u53D9\u4E8B\uFF1B\u53D9\u4E8B\u7684",
  "neural": "\u02C8n\u028Ar\u0259l|adj.|\u795E\u7ECF\u7684",
  "opportunity": "\u02CC\u0251\u02D0p\u0259r\u02C8tu\u02D0n\u0259ti|n.|\u673A\u4F1A",
  "orientation": "\u02CC\u0254ri\u025Bn\u02C8te\u026A\u0283\u0259n|n.|\u5B9A\u5411\uFF1B\u5B9A\u4F4D\uFF1B\u4ECB\u7ECD",
  "pattern": "\u02C8p\xE6t\u0259rn|n.|\u6A21\u5F0F\uFF1B\u89C4\u5F8B",
  "platform": "\u02C8pl\xE6tf\u0254\u02D0rm|n.|\u5E73\u53F0",
  "playwright": "\u02C8ple\u026A\u02CCra\u026At|n.|\u5267\u4F5C\u5BB6",
  "predictive": "pr\u026A\u02C8d\u026Akt\u026Av|adj.|\u9884\u6D4B\u7684",
  "processing": "\u02C8pr\u0251s\u025Bs\u026A\u014B|n.|\u52A0\u5DE5\uFF1B\u5904\u7406",
  "professional": "pr\u0259\u02C8fe\u0283\u0259nl|adj.|\u804C\u4E1A\u7684\uFF1B\u4E13\u4E1A\u7684",
  "psychologist": "sa\u026A\u02C8k\u0251l\u0259d\u0292\u0259st|n.|\u5FC3\u7406\u5B66\u5BB6",
  "quickly": "\u02C8kw\u026Akli|adv.|\u8FC5\u901F\u5730",
  "realize": "\u02C8ri\u02D0\u0259la\u026Az|v.|\u610F\u8BC6\u5230\uFF1B\u5B9E\u73B0",
  "retell": "ri\u02C8t\u025Bl|v.|\u590D\u8FF0",
  "rewrite": "\u02C8ri\u02D0ra\u026At|n.|\u91CD\u5199",
  "scanner": "\u02C8sk\xE6n\u0259r|n.|\u626B\u63CF\u4EEA",
  "script": "skr\u026Apt|n./v.|\u811A\u672C\uFF1B\u5199\u811A\u672C",
  "shape": "\u0283e\u026Ap|v.|\u5851\u9020",
  "shared": "\u0283erd|adj.|\u5171\u540C\u7684\uFF1B\u5171\u4EAB\u7684",
  "shortcut": "\u02C8\u0283\u0254rt\u02CCk\u0259t|n.|\u6377\u5F84",
  "storytelling": "\u02C8st\u0254ri\u02CCt\u025Bl\u026A\u014B|n.|\u8BB2\u6545\u4E8B\uFF1B\u53D9\u4E8B",
  "stuck": "st\u028Ck|adj.|\u5361\u4F4F\u7684\uFF1B\u505C\u6EDE\u7684",
  "supplement": "\u02CCs\u0259pl\u0259\u02C8m\u025Bnt|n.|\u8865\u5242\uFF1B\u8865\u5145",
  "theory": "\u02C8\u03B8i\u02D0\u0259ri|n.|\u7406\u8BBA",
  "timeline": "\u02C8ta\u026Amla\u026An|n.|\u65F6\u95F4\u7EBF",
  "transportation": "\u02CCtr\xE6nsp\u0259r\u02C8te\u026A\u0283\u0259n|n.|\u8FD0\u8F93\uFF1B\uFF08\u53D9\u4E8B\uFF09\u6C89\u6D78\u5E26\u5165",
  "vibe": "va\u026Ab|n.|\u6C1B\u56F4\uFF1B\u611F\u89C9",
  "viewer": "vju\u0259r|n.|\u89C2\u4F17",
  "viral": "\u02C8va\u026Ar\u0259l|adj.|\u75C5\u6BD2\u5F0F\u4F20\u64AD\u7684\uFF1B\u7206\u6B3E\u7684",
  "wingman": "\u02C8w\u026A\u014Bm\u0259n|n.|\u50DA\u673A\uFF1B\u5E2E\u624B"
};
const IRR = { wrote: "write", written: "write", ran: "run", saw: "see", fell: "fall", gotten: "get", spent: "spend", caught: "catch", built: "build", thought: "think", broken: "broken", felt: "feel", kept: "keep", held: "hold", made: "make", came: "come", went: "go", took: "take", gave: "give", knew: "know", told: "tell", became: "become", began: "begin", brought: "bring", bought: "buy", chose: "choose", did: "do", drew: "draw", driven: "drive", drove: "drive", eaten: "eat", ate: "eat", forgotten: "forget", forgot: "forget", grew: "grow", grown: "grow", heard: "hear", hidden: "hide", hid: "hide", hit: "hit", left: "leave", lost: "lose", meant: "mean", met: "meet", paid: "pay", put: "put", sold: "sell", sent: "send", shown: "show", sat: "sit", spoken: "speak", spoke: "speak", stood: "stand", stolen: "steal", stuck: "stick", swum: "swim", taught: "teach", thrown: "throw", understood: "understand", worn: "wear", won: "win", withdrawn: "withdraw" };
function parse(v) {
  const [ipa, pos, zh] = v.split("|");
  return { ipa, pos, zh };
}
function lookup(raw) {
  const w = raw.toLowerCase().replace(/[’']s$/, "");
  const has = (k) => {
    if (G[k]) return k;
    const u = k.toUpperCase();
    if (G[u]) return u;
    return null;
  };
  if (has(w)) return has(w);
  if (IRR[w] && has(IRR[w])) return has(IRR[w]);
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
  if (w.endsWith("ment")) cands.push(w.slice(0, -4));
  if (w.endsWith("tion")) cands.push(w.slice(0, -4) + "e", w.slice(0, -4));
  for (const c of cands) if (has(c)) return has(c);
  return null;
}
function canSpeak() {
  return typeof window !== "undefined" && !!window.speechSynthesis;
}
function pickVoice(s) {
  const voices = s.getVoices();
  return voices.find((x) => x.lang === "en-US") || voices.find((x) => x.lang.startsWith("en"));
}
function speak(t) {
  if (!canSpeak()) return false;
  try {
    const s = window.speechSynthesis;
    s.resume();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "en-US";
    u.rate = 0.9;
    u.volume = 1;
    const v = pickVoice(s);
    if (v) u.voice = v;
    if (s.speaking || s.pending) s.cancel();
    s.speak(u);
    s.resume();
    return true;
  } catch {
    return false;
  }
}
function Page() {
  const [view, setView] = useState("both");
  const [hl, setHl] = useState(true);
  const [fs, setFs] = useState(19);
  const [mode, setMode] = useState("auto");
  const [ttsUnavailable, setTtsUnavailable] = useState(false);
  const hostTheme = useGrokTheme();
  const sysDark = hostTheme?.kind === "dark";
  const dark = mode === "dark" || mode === "auto" && sysDark;
  const C = dark ? {
    bg: "#121417",
    text: "#e8eaed",
    sub: "#b4bac2",
    muted: "#9aa0a6",
    zh: "#c9d4e0",
    line: "#2a2e34",
    bar: "rgba(18,20,23,0.96)",
    btnBg: "#22262c",
    btnBd: "#3a3f47",
    card: "#1b1e23",
    hlText: "#ffd666",
    hlBg: "rgba(255,200,60,0.18)",
    hlLine: "#ffc53d",
    pos: "#ffb74d",
    link: "#8ab4f8",
    sheet: "#1f2328",
    accent: "#8ab4f8",
    accentText: "#0b1a33"
  } : {
    bg: "#ffffff",
    text: "#1f2328",
    sub: "#555",
    muted: "#6b7280",
    zh: "#33465a",
    line: "#eef0f2",
    bar: "rgba(250,250,250,0.97)",
    btnBg: "#ffffff",
    btnBd: "#cfd4da",
    card: "#ffffff",
    hlText: "#5c3d00",
    hlBg: "#fff1b8",
    hlLine: "#d4a106",
    pos: "#a05a00",
    link: "#1a5fd0",
    sheet: "#ffffff",
    accent: "#1a73e8",
    accentText: "#ffffff"
  };
  const [pop, setPop] = useState(null);
  const showEn = view !== "zh";
  const showZh = view !== "en";
  useEffect(() => {
    if (!canSpeak()) {
      setTtsUnavailable(true);
      return;
    }
    const s = window.speechSynthesis;
    const refresh = () => {
      s.getVoices();
    };
    refresh();
    s.addEventListener("voiceschanged", refresh);
    return () => s.removeEventListener("voiceschanged", refresh);
  }, []);
  const play = (t) => {
    if (!speak(t)) setTtsUnavailable(true);
  };
  const used = useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    P.forEach(([k, en]) => {
      if (k === "img") return;
      en.split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/).forEach((t) => {
        if (t.length >= 2) {
          const key = lookup(t);
          if (key) m.set(key, (m.get(key) || 0) + 1);
        }
      });
    });
    return Array.from(m.keys()).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  }, []);
  const renderEn = (en, row) => en.split(/([A-Za-z]+(?:-[A-Za-z]+)*|[A-Za-z][A-Za-z’']*)/).map((tok, i) => {
    const k = tok.length >= 2 && /[A-Za-z]/.test(tok) ? lookup(tok) : null;
    if (!k) return /* @__PURE__ */ React.createElement("span", { key: i }, tok);
    return /* @__PURE__ */ React.createElement("span", { key: i, onClick: () => {
      setPop({ word: tok.replace(/[’']s$/, ""), key: k, row });
      play(k);
    }, style: hl ? { cursor: "pointer", color: C.hlText, background: C.hlBg, borderBottom: "2px solid " + C.hlLine, borderRadius: 3, padding: "0 2px", fontWeight: dark ? 500 : 400 } : { cursor: "pointer", borderBottom: "1px dashed " + C.hlLine } }, tok);
  });
  const box = { margin: 0, padding: "16px max(14px, calc((100% - 1072px) / 2)) 48px", boxSizing: "border-box", width: "100%", fontFamily: '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif', color: C.text, background: C.bg, overflowX: "hidden", overflowWrap: "anywhere", WebkitTextSizeAdjust: "100%", lineHeight: 1.75, fontSize: fs, colorScheme: dark ? "dark" : "light" };
  const btn = { padding: "6px 12px", borderRadius: 8, border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text, cursor: "pointer", fontSize: 14 };
  const seg = (m, label) => /* @__PURE__ */ React.createElement("button", { key: m, style: { ...btn, borderRadius: 0, margin: 0, background: mode === m ? C.accent : C.btnBg, color: mode === m ? C.accentText : C.text, fontWeight: mode === m ? 700 : 400 }, onClick: () => setMode(m) }, label);
  const viewSeg = (m, label) => /* @__PURE__ */ React.createElement("button", { key: m, style: { ...btn, borderRadius: 0, margin: 0, background: view === m ? C.accent : C.btnBg, color: view === m ? C.accentText : C.text, fontWeight: view === m ? 700 : 400 }, onClick: () => {
    setView(m);
    if (m === "zh") setPop(null);
  } }, label);
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "\u8BA9\u4EBA\u6B32\u7F62\u4E0D\u80FD\u7684\u53D9\u4E8B\u5FC3\u7406\u5B66\u5927\u5E08\u8BFE"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "A Masterclass On The Psychology Behind Addictive Storytelling"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1ATuan Le\uFF08@tuanle\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E7411\u670830\u65E5 01:35\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/i/article/2127094039191437312", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 1,637 \u8BCD\uFF0C75 \u6BB5\uFF09\u3002\u6587\u4E2D\u914D\u56FE\u9664\u5C01\u9762\u5916\uFF0C\u56E0\u7EAF\u6587\u672C\u6CA1\u6709\u56FE\u4F4D\u4FE1\u606F\uFF0C\u672A\u6309\u539F\u6587\u63D2\u5165\uFF1B\u6587\u4E2D\u8D85\u94FE\u63A5\u5728\u7EAF\u6587\u672C\u91CC\u6CA1\u6709\u4FDD\u7559\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1AA Masterclass On The Psychology Behind Addictive Storytelling", fit: "contain", width: "100%", ratio: "2250/900" })), P.map(([kind, en, zh, extra], i) => {
    if (kind === "img") {
      return /* @__PURE__ */ React.createElement("div", { key: "p-" + i }, /* @__PURE__ */ React.createElement("div", { className: "fig" }, /* @__PURE__ */ React.createElement(Image, { src: en, alt: zh, fit: "contain", width: "100%", ratio: extra })));
    }
    const st = kind === "h" ? { fontWeight: 700, fontSize: fs + 3, marginTop: 16 } : kind === "h3" ? { fontWeight: 700, fontSize: fs + 2, marginTop: 12 } : kind === "lead" ? { fontWeight: 600 } : kind === "li" ? { paddingLeft: 8 } : kind === "cap" ? { fontStyle: "italic", color: C.sub, fontSize: fs - 2, textAlign: "center" } : {};
    return /* @__PURE__ */ React.createElement("div", { key: "p-" + i }, /* @__PURE__ */ React.createElement("div", { className: "row" + (showEn && showZh ? "" : " one"), style: st }, showEn && /* @__PURE__ */ React.createElement("div", null, kind === "li" ? /* @__PURE__ */ React.createElement("span", { style: { color: C.muted } }, "\u2022 ") : null, renderEn(en, i)), showZh && /* @__PURE__ */ React.createElement("div", { style: { color: C.zh } }, kind === "li" ? "\u2022 " : "", zh)), showEn && pop && pop.row === i && (() => {
      const d = parse(G[pop.key]);
      return /* @__PURE__ */ React.createElement("div", { style: { background: C.sheet, color: C.text, border: "1px solid " + C.btnBd, borderRadius: 12, padding: 14, margin: "6px 0 10px", fontSize: 16 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 22, fontWeight: 700, color: dark ? C.hlText : C.text } }, pop.key, pop.word.toLowerCase() !== pop.key.toLowerCase() && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14, color: C.muted, fontWeight: 400 } }, "\uFF08\u539F\u6587\uFF1A", pop.word, "\uFF09")), /* @__PURE__ */ React.createElement("div", { style: { color: C.sub, margin: "4px 0" } }, "\u7F8E\u5F0F\u97F3\u6807 /", d.ipa, "/"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { style: { color: C.pos, marginRight: 6 } }, d.pos), d.zh), ttsUnavailable && /* @__PURE__ */ React.createElement("div", { style: { color: C.pos, marginTop: 8, fontSize: 14 } }, "\u5F53\u524D\u73AF\u5883\u65E0\u6CD5\u64AD\u653E\u8BFB\u97F3\u3002\u53EF\u5728\u624B\u673A\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u672C\u9875\u518D\u8BD5\u3002"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("button", { style: { ...btn, background: C.accent, color: C.accentText, border: "none", fontWeight: 600 }, onClick: () => play(pop.key) }, "\u{1F50A} \u64AD\u653E\u8BFB\u97F3"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => play(pop.word) }, "\u6717\u8BFB\u539F\u8BCD\u5F62"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setPop(null) }, "\u5173\u95ED")));
    })());
  }), /* @__PURE__ */ React.createElement("h2", { id: "vocab", style: { marginTop: 30, color: C.text, fontSize: fs + 5 } }, "\u8BCD\u6C47\u8868\uFF08\u5171 ", used.length, " \u8BCD\uFF09"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 8 } }, used.map((k) => {
    const d = parse(G[k]);
    return /* @__PURE__ */ React.createElement("div", { key: k, style: { border: "1px solid " + C.line, background: C.card, color: C.text, borderRadius: 8, padding: "6px 10px", fontSize: 14 } }, /* @__PURE__ */ React.createElement("b", { style: { color: dark ? C.hlText : C.text } }, k), " ", /* @__PURE__ */ React.createElement("span", { style: { color: C.muted } }, "/", d.ipa, "/"), " ", /* @__PURE__ */ React.createElement("button", { style: { ...btn, padding: "0 6px", fontSize: 12 }, onClick: () => play(k) }, "\u{1F50A}"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("span", { style: { color: C.pos } }, d.pos), " ", d.zh);
  })));
}
export {
  Page as default
};
