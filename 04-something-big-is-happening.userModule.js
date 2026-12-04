
const P = [
  ["p","Think back to February 2020.","回想一下 2020 年 2 月。",""],
  ["p","If you were paying close attention, you might have noticed a few people talking about a virus spreading overseas. But most of us weren't paying close attention. The stock market was doing great, your kids were in school, you were going to restaurants and shaking hands and planning trips. If someone told you they were stockpiling toilet paper you would have thought they'd been spending too much time on a weird corner of the internet. Then, over the course of about three weeks, the entire world changed. Your office closed, your kids came home, and life rearranged itself into something you wouldn't have believed if you'd described it to yourself a month earlier.","当时如果你格外留心，或许会注意到有少数人在谈论一种正在海外蔓延的病毒。但我们绝大多数人都没太在意。股市一路走高，孩子照常上学，你照旧下馆子、与人握手、计划旅行。要是有人告诉你他正在囤卫生纸，你肯定觉得他是在网上什么稀奇古怪的角落泡太久了。接着，不过短短三周左右，整个世界彻底变了样。办公室关门，孩子停课回家，生活被彻底改写——要是退回一个月前讲给自己听，你绝不会相信那是真的。",""],
  ["p","I think we're in the \"this seems overblown\" phase of something much, much bigger than Covid.","我认为，有一件比新冠疫情大得多、大得多的事正在发生，而我们眼下正处在“这听起来有点夸大其词”的阶段。",""],
  ["p","I've spent six years building an AI startup and investing in the space. I live in this world. And I'm writing this for the people in my life who don't... my family, my friends, the people I care about who keep asking me \"so what's the deal with AI?\" and getting an answer that doesn't do justice to what's actually happening. I keep giving them the polite version. The cocktail-party version. Because the honest version sounds like I've lost my mind. And for a while, I told myself that was a good enough reason to keep what's truly happening to myself. But the gap between what I've been saying and what is actually happening has gotten far too big. The people I care about deserve to hear what is coming, even if it sounds crazy.","过去六年，我一直在创办 AI 创业公司，并在这个领域做投资。我每天就生活在这个圈子里。而这篇文章，是写给我身边圈外人的——写给我的家人、朋友，写给我在乎的每一个人。你们总问我“AI 到底是怎么回事？”，可我给的回答却始终配不上现实的震撼。我一直只说那个客客气气的版本，那个适合在酒会上聊的版本。因为真话听起来就像我疯了一样。有那么一阵子，我甚至说服了自己：光凭这一点，就足够让我把真相咽回肚子里。但现在，我嘴上说的和现实中正在发生的，差距已经大到没法再回避了。我在乎的人有权知道接下来会发生什么，哪怕它听起来很疯狂。",""],
  ["p","I should be clear about something up front: even though I work in AI, I have almost no influence over what's about to happen, and neither does the vast majority of the industry. The future is being shaped by a remarkably small number of people: a few hundred researchers at a handful of companies... OpenAI, Anthropic, Google DeepMind, and a few others. A single training run, managed by a small team over a few months, can produce an AI system that shifts the entire trajectory of the technology. Most of us who work in AI are building on top of foundations we didn't lay. We're watching this unfold the same as you... we just happen to be close enough to feel the ground shake first.","有件事我得先说清楚：尽管我身在 AI 行业，但对即将发生的一切，我几乎没有任何影响力，业内绝大多数人也一样。真正塑造未来的，是极少数人——屈指可数的几家公司里那几百名研究员，比如 OpenAI、Anthropic、Google DeepMind 以及寥寥几家同行。一个小团队用几个月跑完一次训练，就能诞生一套改写整项技术轨迹的 AI 系统。我们这些业内人士，大多只是在别人打下的地基上添砖加瓦。我们和你一样，都在旁观这一切徐徐展开——只不过我们离得足够近，最先感觉到了脚下的震动。",""],
  ["p","But it's time now. Not in an \"eventually we should talk about this\" way. In a \"this is happening right now and I need you to understand it\" way.","但现在，真的到该说的时候了。不是“早晚有一天咱们得聊聊这事”的那种时候，而是“它此刻就在发生，我必须让你弄明白”的时候。",""],
  ["h","I know this is real because it happened to me first","我知道这是真的，因为它先发生在了我身上",""],
  ["p","Here's the thing nobody outside of tech quite understands yet: the reason so many people in the industry are sounding the alarm right now is because this already happened to us. We're not making predictions. We're telling you what already occurred in our own jobs, and warning you that you're next.","有一点，科技圈以外的人现在还没太明白：业内这么多人此刻纷纷拉响警报，是因为这件事已经砸到了我们自己头上。我们不是在凭空预测未来，而是在告诉你我们自己的工作已经变成了什么样——然后提醒你，下一个就轮到你了。",""],
  ["p","For years, AI had been improving steadily. Big jumps here and there, but each big jump was spaced out enough that you could absorb them as they came. Then in 2025, new techniques for building these models unlocked a much faster pace of progress. And then it got even faster. And then faster again. Each new model wasn't just better than the last... it was better by a wider margin, and the time between new model releases was shorter. I was using AI more and more, going back and forth with it less and less, watching it handle things I used to think required my expertise.","多年来，AI 一直在稳步进化。偶尔也会有大的跨越，但每次跨越之间隔得够久，人们总有时间慢慢消化。可到了 2025 年，构建模型的新技术彻底打开了加速开关，进步速度骤然加快，随后更快，接着又一次提速。每一代新模型都不只是比上一代更强——它甩开上一代的幅度越来越大，发布的间隔却越来越短。我用 AI 用得越来越频繁，跟它来回沟通磨合的次数却越来越少，只能眼睁睁看着它接手那些我曾经以为非我专业能力不可的工作。",""],
  ["p","Then, on February 5th, two major AI labs released new models on the same day: GPT-5.3 Codex from OpenAI, and Opus 4.6 from Anthropic (the makers of Claude, one of the main competitors to ChatGPT). And something clicked. Not like a light switch... more like the moment you realize the water has been rising around you and is now at your chest.","接着，就在 2 月 5 日，两家顶尖 AI 实验室在同一天发布了新模型：OpenAI 推出了 GPT-5.3 Codex，Anthropic（ChatGPT 的主要竞争对手之一，也是 Claude 的研发方）推出了 Opus 4.6。那一刻，我突然意识到了什么。那感觉不像啪地按亮一盏开关，倒更像是猛然发觉，身旁的水其实一直在涨，如今已经漫到了胸口。",""],
  ["p","I am no longer needed for the actual technical work of my job. I describe what I want built, in plain English, and it just... appears. Not a rough draft I need to fix. The finished thing. I tell the AI what I want, walk away from my computer for four hours, and come back to find the work done. Done well, done better than I would have done it myself, with no corrections needed. A couple of months ago, I was going back and forth with the AI, guiding it, making edits. Now I just describe the outcome and leave.","我工作里真正的技术活，已经不再需要我亲自动手了。我只要用大白话讲清楚想做什么，成品就这么……直接冒了出来。不是需要我再去修修补补的粗稿，而是可以直接交付的成品。我告诉 AI 要什么，离开电脑四个小时，回来时活已经干完了。不仅干得漂亮，比我亲手做的还要好，连一处修改都用不着。不过就在几个月前，我还在和 AI 反复拉扯、手把手引导、逐行修改。而现在，我只需要说明想要的结果，然后起身走开就行。",""],
  ["p","Let me give you an example so you can understand what this actually looks like in practice. I'll tell the AI: \"I want to build this app. Here's what it should do, here's roughly what it should look like. Figure out the user flow, the design, all of it.\" And it does. It writes tens of thousands of lines of code. Then, and this is the part that would have been unthinkable a year ago, it opens the app itself. It clicks through the buttons. It tests the features. It uses the app the way a person would. If it doesn't like how something looks or feels, it goes back and changes it, on its own. It iterates, like a developer would, fixing and refining until it's satisfied. Only once it has decided the app meets its own standards does it come back to me and say: \"It's ready for you to test.\" And when I test it, it's usually perfect.","我举个例子，让你看看这在实际工作中到底是什么光景。我会对 AI 说：“我想做这么一个应用，功能是这些，界面大概长这样。用户流程、视觉设计，全由你来定。”它就真去做了。它会写出几万行代码。接下来——这一步放在一年前简直不敢想象——它会自己打开这个应用，逐个点击按钮，测试每一项功能，像真人一样去体验它。要是觉得哪里的界面或交互不够顺手，它会自己回头修改。它就像一名真正的开发者那样不断迭代、排错、打磨，直到自己满意为止。只有等它认定应用达到了自己的标准，才会回来告诉我：“做好了，你可以测一下。”而我上手一测，通常已经无可挑剔。",""],
  ["lead","I'm not exaggerating. That is what my Monday looked like this week.","我绝没有夸张。这正是我这周一的真实经历。",""],
  ["p","But it was the model that was released last week (GPT-5.3 Codex) that shook me the most. It wasn't just executing my instructions. It was making intelligent decisions. It had something that felt, for the first time, like judgment. Like taste. The inexplicable sense of knowing what the right call is that people always said AI would never have. This model has it, or something close enough that the distinction is starting not to matter.","不过，最让我震撼的还是上周发布的那个模型（GPT-5.3 Codex）。它不再只是机械地执行指令，而是在做出聪明的决断。我头一次在它身上感受到了一种近乎“判断力”的东西，甚至近乎“品味”——那种只可意会、知道什么才是正确选择的感觉。人们总说 AI 永远不可能拥有这种东西。可这个模型有了，或者说已经无限接近，接近到两者之间的差别开始变得无关紧要。",""],
  ["p","I've always been early to adopt AI tools. But the last few months have shocked me. These new AI models aren't incremental improvements. This is a different thing entirely.","我一向是最早尝鲜 AI 工具的那批人，但过去这几个月的进展依然让我目瞪口呆。这些新一代模型不是小修小补的渐进改良，它们已经完全是另一种东西了。",""],
  ["p","And here's why this matters to you, even if you don't work in tech.","接下来，我要告诉你为什么这件事也与你息息相关——哪怕你根本不在科技行业工作。",""],
  ["p","The AI labs made a deliberate choice. They focused on making AI great at writing code first... because building AI requires a lot of code. If AI can write that code, it can help build the next version of itself. A smarter version, which writes better code, which builds an even smarter version. Making AI great at coding was the strategy that unlocks everything else. That's why they did it first. My job started changing before yours not because they were targeting software engineers... it was just a side effect of where they chose to aim first.","各大 AI 实验室当初做过一个刻意的战略选择：先集中火力让 AI 极其擅长写代码。原因很简单，研发 AI 本身需要海量的代码。只要 AI 能写好代码，它就能帮着打造自己的下一代——一个更聪明的版本，写出更出色的代码，再造出一个更聪明的版本。让 AI 精通编程，是撬动其他一切的支点，所以他们先攻克了这一关。我的工作比你先发生巨变，并不是因为他们专挑软件工程师下手，只不过是他们最先瞄准这里所带来的连锁反应。",""],
  ["p","They've now done it. And they're moving on to everything else.","现在，他们已经做到了。接下来，他们的目光转向了所有其他领域。",""],
  ["p","The experience that tech workers have had over the past year, of watching AI go from \"helpful tool\" to \"does my job better than I do\", is the experience everyone else is about to have. Law, finance, medicine, accounting, consulting, writing, design, analysis, customer service. Not in ten years. The people building these systems say one to five years. Some say less. And given what I've seen in just the last couple of months, I think \"less\" is more likely.","过去一年科技从业者所经历的一切——眼睁睁看着 AI 从“得力助手”变成“比我干得更好”——很快就会在所有人身上重演。法律、金融、医疗、会计、咨询、写作、设计、分析、客服，概莫能外。这不会等到十年以后。亲手打造这些系统的人说，是一到五年；有人说还要更快。而凭我这两个月亲眼见到的变化，我觉得“更快”的可能性要大得多。",""],
  ["h","\"But I tried AI and it wasn't that good\"","“可我用过 AI，也没觉得有多厉害啊”",""],
  ["p","I hear this constantly. I understand it, because it used to be true.","这句话我听过无数遍了。我完全理解，因为过去确实是这样。",""],
  ["p","If you tried ChatGPT in 2023 or early 2024 and thought \"this makes stuff up\" or \"this isn't that impressive\", you were right. Those early versions were genuinely limited. They hallucinated. They confidently said things that were nonsense.","如果你在 2023 年或 2024 年初试过 ChatGPT，觉得“这玩意儿爱瞎编”或者“也就那样，没啥了不起”，你一点都没错。那些早期版本确实局限很大。它们会产生幻觉，一本正经地胡说八道。",""],
  ["p","That was two years ago. In AI time, that is ancient history.","可那是两年前的事了。按 AI 的发展速度算，两年前无异于远古时代。",""],
  ["p","The models available today are unrecognizable from what existed even six months ago. The debate about whether AI is \"really getting better\" or \"hitting a wall\" — which has been going on for over a year — is over. It's done. Anyone still making that argument either hasn't used the current models, has an incentive to downplay what's happening, or is evaluating based on an experience from 2024 that is no longer relevant. I don't say that to be dismissive. I say it because the gap between public perception and current reality is now enormous, and that gap is dangerous... because it's preventing people from preparing.","今天能用上的模型，哪怕跟半年前的相比，也早已脱胎换骨、判若两物。持续了一年多的那场争论——AI 究竟是“真的在突飞猛进”还是“撞上天花板了”——现在已经尘埃落定，彻底结束了。今天还拿这套说法说事的人，要么压根没用过最新模型，要么出于某种利益想刻意淡化现状，要么还在拿 2024 年那点早已过时的体验来评判今天。我这么说绝非轻视谁，而是因为大众认知与现实之间的鸿沟已经大得惊人。这道鸿沟非常危险——它让人们错失了提前准备的时机。",""],
  ["p","Part of the problem is that most people are using the free version of AI tools. The free version is over a year behind what paying users have access to. Judging AI based on free-tier ChatGPT is like evaluating the state of smartphones by using a flip phone. The people paying for the best tools, and actually using them daily for real work, know what's coming.","问题有一部分出在大多数人用的都是免费版 AI 工具。免费版的能力比付费版落后了一年多。拿免费版 ChatGPT 来评判今天的 AI，就好比拿着一台翻盖手机去评价当今智能手机的发展水平。那些愿意花钱买最顶尖工具、并且每天真刀真枪用来干活的人，心里都清楚接下来要面对什么。",""],
  ["p","I think of my friend, who's a lawyer. I keep telling him to try using AI at his firm, and he keeps finding reasons it won't work. It's not built for his specialty, it made an error when he tested it, it doesn't understand the nuance of what he does. And I get it. But I've had partners at major law firms reach out to me for advice, because they've tried the current versions and they see where this is going. One of them, the managing partner at a large firm, spends hours every day using AI. He told me it's like having a team of associates available instantly. He's not using it because it's a toy. He's using it because it works. And he told me something that stuck with me: every couple of months, it gets significantly more capable for his work. He said if it stays on this trajectory, he expects it'll be able to do most of what he does before long... and he's a managing partner with decades of experience. He's not panicking. But he's paying very close attention.","我想起我一位当律师的朋友。我老劝他在律所试试 AI，他却总能找出一堆行不通的理由：不是专为他这个细分领域设计的、之前测试时出过错、理解不了他工作里的微妙分寸。我都懂。但与此同时，已经有好几位大型律所的合伙人主动找我请教，因为他们试过最新版本，看清了大势所趋。其中一位大型律所的管理合伙人，每天都要花好几个小时用 AI。他告诉我，那种感觉就像随叫随到地拥有一整个助理律师团队。他用它不是图新鲜当玩具，而是因为它真的管用。他还说了一句让我印象极深的话：每隔两三个月，AI 帮他干活的能力就会肉眼可见地跃升一大截。他说，照这个势头发展下去，用不了多久，他现在干的大部分活 AI 都能胜任——要知道，他可是有着几十年资历的管理合伙人。他没有惊慌失措，但他在极其密切地紧盯局势。",""],
  ["p","The people who are ahead in their industries (the ones actually experimenting seriously) are not dismissing this. They're blown away by what it can already do. And they're positioning themselves accordingly.","各行各业真正走在前面的人——那些正在认真上手试验的人——没有一个对此嗤之以鼻。他们全都被 AI 眼下展现出的能力震撼到了，并且已经在为此重新布局。",""],
  ["h","How fast this is actually moving","这一切究竟推进得有多快",""],
  ["p","Let me make the pace of improvement concrete, because I think this is the part that's hardest to believe if you're not watching it closely.","让我把这种进化速度说得具体一点——我觉得，如果你平时没贴身盯着看，这是最让人难以置信的部分。",""],
  ["p","In 2022, AI couldn't do basic arithmetic reliably. It would confidently tell you that 7 × 8 = 54.","2022 年，AI 连基础算术都算不准，还会理直气壮地告诉你 7 × 8 = 54。",""],
  ["p","By 2023, it could pass the bar exam.","到了 2023 年，它已经能通过律师资格考试。",""],
  ["p","By 2024, it could write working software and explain graduate-level science.","到了 2024 年，它能写出跑得通的软件，还能讲解研究生级别的科学知识。",""],
  ["p","By late 2025, some of the best engineers in the world said they had handed over most of their coding work to AI.","到了 2025 年底，全球一些最顶尖的工程师表示，他们已经把大部分写代码的活交给了 AI。",""],
  ["p","On February 5th, 2026, new models arrived that made everything before them feel like a different era.","2026 年 2 月 5 日，新一代模型问世，让此前的一切都显得像上个时代的产物。",""],
  ["p","If you haven't tried AI in the last few months, what exists today would be unrecognizable to you.","只要你过去几个月没碰过 AI，今天摆在你面前的东西就会让你完全认不出来。",""],
  ["p","There's an organization called METR that actually measures this with data. They track the length of real-world tasks (measured by how long they take a human expert) that a model can complete successfully end-to-end without human help. About a year ago, the answer was roughly ten minutes. Then it was an hour. Then several hours. The most recent measurement (Claude Opus 4.5, from November) showed the AI completing tasks that take a human expert nearly five hours. And that number is doubling approximately every seven months, with recent data suggesting it may be accelerating to as fast as every four months.","有一家叫 METR 的机构，专门用数据来量化这件事。他们追踪的指标是：在完全没有人类插手的情况下，一个 AI 模型从头到尾独立完成真实世界任务，最多能胜任多大工作量（按人类专家完成该任务所需的时长来折算）。大约一年前，这个数字还只有 10 分钟左右；接着变成 1 小时；再后来是好几个小时。最近一次评测（去年 11 月发布的 Claude Opus 4.5）显示，AI 已经能独立完成人类专家耗时近 5 小时的任务。而且这个数字大约每 7 个月就翻一番，最新数据甚至显示，翻倍周期可能正在缩短到每 4 个月一次。",""],
  ["p","But even that measurement hasn't been updated to include the models that just came out this week. In my experience using them, the jump is extremely significant. I expect the next update to METR's graph to show another major leap.","而且，就连这份最新数据，都还没来得及把本周刚发布的新模型算进去。就我亲手体验的感觉来看，这次跨越幅度极大。我敢说，METR 下一次更新曲线图时，又会出现一次大幅跃升。",""],
  ["p","If you extend the trend (and it's held for years with no sign of flattening) we're looking at AI that can work independently for days within the next year. Weeks within two. Month-long projects within three.","顺着这条曲线往下推——它已经连续多年稳步上扬，丝毫没有放缓的迹象——未来一年内，我们就会见到能够连续独立工作数天的 AI；两年内，能独立干上数周；三年内，能独立完成耗时一整月的项目。",""],
  ["p","Amodei has said that AI models \"substantially smarter than almost all humans at almost all tasks\" are on track for 2026 or 2027.","阿莫代曾表示，在几乎所有任务上“都比几乎所有人类聪明得多”的 AI 模型，有望在 2026 或 2027 年问世。",""],
  ["p","Let that land for a second. If AI is smarter than most PhDs, do you really think it can't do most office jobs?","先停下来消化一下这句话。如果 AI 比大多数博士还要聪明，你真觉得它干不了大多数坐班的办公室工作吗？",""],
  ["p","Think about what that means for your work.","想一想，这对你的工作意味着什么。",""],
  ["h","AI is now building the next AI","AI 已经开始研发下一代 AI",""],
  ["p","There's one more thing happening that I think is the most important development and the least understood.","还有一件正在发生的事，在我看来是当下最关键、却也最不被外界理解的突破。",""],
  ["p","On February 5th, OpenAI released GPT-5.3 Codex. In the technical documentation, they included this:","2 月 5 日，OpenAI 发布了 GPT-5.3 Codex，并在技术文档中写下了这么一段话：",""],
  ["p","\"GPT-5.3-Codex is our first model that was instrumental in creating itself. The Codex team used early versions to debug its own training, manage its own deployment, and diagnose test results and evaluations.\"","“GPT-5.3-Codex 是我们第一个在自身诞生过程中发挥了关键作用的模型。Codex 团队用它的早期版本来调试自身训练流程、管理自身部署，并诊断测试与评估结果。”",""],
  ["lead","Read that again. The AI helped build itself.","把上面那段话再读一遍：这个 AI 帮着造出了它自己。",""],
  ["p","This isn't a prediction about what might happen someday. This is OpenAI telling you, right now, that the AI they just released was used to create itself. One of the main things that makes AI better is intelligence applied to AI development. And AI is now intelligent enough to meaningfully contribute to its own improvement.","这不是对遥远未来的某种预言，而是 OpenAI 此刻亲口告诉你：他们刚刚发布的这个 AI，亲自参与创造了它自己。推动 AI 进化的核心动力之一，就是把智力投入到 AI 研发当中。而如今的 AI，已经聪明到足以实质性地推动自我进化。",""],
  ["p","Dario Amodei, the CEO of Anthropic, says AI is now writing \"much of the code\" at his company, and that the feedback loop between current AI and next-generation AI is \"gathering steam month by month.\" He says we may be \"only 1–2 years away from a point where the current generation of AI autonomously builds the next.\"","Anthropic 首席执行官达里奥·阿莫代（Dario Amodei）透露，AI 如今已经包办了他们公司“相当大一部分代码”，而且当代 AI 推动下一代 AI 的正反馈循环正在“逐月加速升温”。他表示，距离“由当前一代 AI 全权自主打造下一代 AI”的节点，我们可能“只剩下 1 到 2 年”。",""],
  ["p","Each generation helps build the next, which is smarter, which builds the next faster, which is smarter still. The researchers call this an intelligence explosion. And the people who would know — the ones building it — believe the process has already started.","每一代都帮着造出更聪明的下一代，更聪明的下一代又以更快的速度造出更强的再下一代。研究员们管这叫“智能爆炸”。而最有发言权的那批人——亲手打造它的人——认为这一进程已经启动了。",""],
  ["h","What this means for your job","这对你的工作意味着什么",""],
  ["p","I'm going to be direct with you because I think you deserve honesty more than comfort.","接下来我会直话直说，因为我觉得比起空洞的安慰，你更需要听实话。",""],
  ["p","Dario Amodei, who is probably the most safety-focused CEO in the AI industry, has publicly predicted that AI will eliminate 50% of entry-level white-collar jobs within one to five years. And many people in the industry think he's being conservative. Given what the latest models can do, the capability for massive disruption could be here by the end of this year. It'll take some time to ripple through the economy, but the underlying ability is arriving now.","达里奥·阿莫代大概是整个 AI 行业里最重视安全的 CEO，他曾公开预测：未来一到五年内，AI 将淘汰掉 50% 的初级白领岗位。而业内不少人还觉得他估计得太保守了。照最新模型展现的实力来看，足以引发大规模行业震荡的技术能力，今年年底就可能就位。这股冲击波传遍整个经济体还需要一点时间，但底层的技术能力此刻已经到来。",""],
  ["p","This is different from every previous wave of automation, and I need you to understand why. AI isn't replacing one specific skill. It's a general substitute for cognitive work. It gets better at everything simultaneously. When factories automated, a displaced worker could retrain as an office worker. When the internet disrupted retail, workers moved into logistics or services. But AI doesn't leave a convenient gap to move into. Whatever you retrain for, it's improving at that too.","这一次和历史上任何一波自动化浪潮都截然不同，我必须让你想明白其中的缘由。AI 取代的不是某一项单一技能，它是对认知劳动的通用替代——它在所有领域同步变强。过去工厂自动化时，下岗工人可以转行去坐办公室；互联网冲击实体零售时，从业者还能转入物流或服务业。但 AI 不会给你留出一个现成的避风港。无论你重新学什么技能、转什么行，AI 也在那个领域同步进化。",""],
  ["p","Let me give you a few specific examples to make this tangible... but I want to be clear that these are just examples. This list is not exhaustive. If your job isn't mentioned here, that does not mean it's safe. Almost all knowledge work is being affected.","我举几个具体例子，让你有更直观的感受。但我要先说明白：这些只是举例，远非全部清单。你的行业没被点到名，绝不代表它就安全。几乎所有的脑力与知识型工作都在波及范围之内。",""],
  ["h3","Legal work. AI can already read contracts, summarize case law, draft briefs, and do legal research at a level that rivals junior associates. The managing partner I mentioned isn't using AI because it's fun. He's using it because it's outperforming his associates on many tasks.","法律工作。AI 如今已经能审阅合同、提炼判例、起草法律书状、开展法律检索，水准堪比初级律师。前面提到的那位管理合伙人天天用 AI，绝不是图个好玩，而是因为在很多任务上，AI 干得已经比他手下的助理律师更出色。",""],
  ["h3","Financial analysis. Building financial models, analyzing data, writing investment memos, generating reports. AI handles these competently and is improving fast.","金融分析。搭建财务模型、分析数据、撰写投资备忘录、生成研报——AI 处理起这些来早已游刃有余，而且还在飞速进步。",""],
  ["h3","Writing and content. Marketing copy, reports, journalism, technical writing. The quality has reached a point where many professionals can't distinguish AI output from human work.","写作与内容创作。营销文案、商业报告、新闻报道、技术文档——AI 的成稿质量已经高到连不少专业人士都分辨不出是人写的还是机器写的。",""],
  ["h3","Software engineering. This is the field I know best. A year ago, AI could barely write a few lines of code without errors. Now it writes hundreds of thousands of lines that work correctly. Large parts of the job are already automated: not just simple tasks, but complex, multi-day projects. There will be far fewer programming roles in a few years than there are today.","软件工程。这是我最熟悉的领域。一年前，AI 连写几行不报错的代码都磕磕绊绊；如今它能一口气写出几十万行正常运行的代码。这份工作的很大一部分已经实现了自动化——不光是简单零活，还包括动辄耗时数天的复杂项目。再过几年，程序员岗位的数量将会比今天少得多。",""],
  ["h3","Medical analysis. Reading scans, analyzing lab results, suggesting diagnoses, reviewing literature. AI is approaching or exceeding human performance in several areas.","医学分析。阅片、解读化验单、给出诊断建议、梳理医学文献——在多个细分领域，AI 的表现已经逼近甚至超越人类医生。",""],
  ["h3","Customer service. Genuinely capable AI agents... not the frustrating chatbots of five years ago... are being deployed now, handling complex multi-step problems.","客户服务。真正能解决问题的 AI 智能体——再也不是五年前那种让人抓狂的聊天机器人——如今已经陆续投入使用，能够妥善处理复杂的多步骤问题。",""],
  ["p","A lot of people find comfort in the idea that certain things are safe. That AI can handle the grunt work but can't replace human judgment, creativity, strategic thinking, empathy. I used to say this too. I'm not sure I believe it anymore.","很多人心里总存着一丝慰藉，觉得总有些领域是安全的——AI 顶多干干脏活累活，取代不了人类的判断力、创造力、战略思维和共情能力。以前我也这么说。可现在，我不敢肯定自己还信这话了。",""],
  ["p","The most recent AI models make decisions that feel like judgment. They show something that looked like taste: an intuitive sense of what the right call was, not just the technically correct one. A year ago that would have been unthinkable. My rule of thumb at this point is: if a model shows even a hint of a capability today, the next generation will be genuinely good at it. These things improve exponentially, not linearly.","最新一代 AI 模型所做的决断，已经让人真切感受到了判断力。它们展现出了某种酷似“品味”的特质：一种直觉，知道怎样才是“恰到好处的决定”，而不仅仅是在技术层面“没错的答案”。放在一年前，这根本无法想象。我如今总结出了一条经验法则：如果今天的模型在某项能力上哪怕只露出一丝苗头，下一代就会真正精通它。它们的进化是指数级的，而不是线性的。",""],
  ["p","Will AI replicate deep human empathy? Replace the trust built over years of a relationship? I don't know. Maybe not. But I've already watched people begin relying on AI for emotional support, for advice, for companionship. That trend is only going to grow.","AI 能复刻人类深层的共情吗？能取代经年累月建立起的人际信任吗？我不知道，也许不能。但我已经亲眼看到，不少人开始向 AI 寻求情感支持、建议和陪伴。这种趋势只会不断增长。",""],
  ["p","I think the honest answer is that nothing that can be done on a computer is safe in the medium term. If your job happens on a screen (if the core of what you do is reading, writing, analyzing, deciding, communicating through a keyboard) then AI is coming for significant parts of it. The timeline isn't \"someday.\" It's already started.","说句大实话：放眼中短期，凡是能在电脑上完成的工作，没有哪一份是稳妥的。只要你的工作是盯着屏幕完成的——核心离不开阅读、写作、分析、决策、敲键盘沟通——AI 就会接管其中相当大的一部分。这不是“有朝一日”的事，它已经开始了。",""],
  ["p","Eventually, robots will handle physical work too. They're not quite there yet. But \"not quite there yet\" in AI terms has a way of becoming \"here\" faster than anyone expects.","终有一天，机器人也会接管体力劳动。它们眼下确实还差火候。但在 AI 的世界里，“还差火候”变成“已成现实”，往往比任何人预料的都要快得多。",""],
  ["h","What you should actually do","眼下你真正该做什么",""],
  ["p","I'm not writing this to make you feel helpless. I'm writing this because I think the single biggest advantage you can have right now is simply being early. Early to understand it. Early to use it. Early to adapt.","我写这篇文章，绝不是想让你感到无助。我写这些，是因为我认为此刻你能握在手里的最大优势，就是抢先一步——早一步看懂它，早一步用上它，早一步适应它。",""],
  ["p","Start using AI seriously, not just as a search engine. Sign up for the paid version of Claude or ChatGPT. It's $20 a month. But two things matter right away. First: make sure you're using the best model available, not just the default. These apps often default to a faster, dumber model. Dig into the settings or the model picker and select the most capable option. Right now that's GPT-5.2 on ChatGPT or Claude Opus 4.6 on Claude, but it changes every couple of months. If you want to stay current on which model is best at any given time, you can follow me on X (@mattshumer_). I test every major release and share what's actually worth using.","认真把 AI 用起来，别只拿它当搜索引擎。花钱订阅 Claude 或 ChatGPT 的付费版，每月只要 20 美元。但上手有两件事立刻就得注意。第一，务必选用目前最强的模型，别停留在默认选项上。这些应用往往默认给你配一个响应更快、但也更笨的模型。点开设置或模型切换菜单，把能力最强的那个挑出来。眼下在 ChatGPT 上是 GPT-5.2，在 Claude 上是 Claude Opus 4.6，但每隔两三个月榜单就会更新。如果你想随时知道当下哪个模型最强，可以在 X 上关注我（@mattshumer_），每一个重要版本我都会亲自实测，分享哪些才真正值得用。",""],
  ["p","Second, and more important: don't just ask it quick questions. That's the mistake most people make. They treat it like Google and then wonder what the fuss is about. Instead, push it into your actual work. If you're a lawyer, feed it a contract and ask it to find every clause that could hurt your client. If you're in finance, give it a messy spreadsheet and ask it to build the model. If you're a manager, paste in your team's quarterly data and ask it to find the story. The people who are getting ahead aren't using AI casually. They're actively looking for ways to automate parts of their job that used to take hours. Start with the thing you spend the most time on and see what happens.","第二，也是更重要的一点：别只拿它随口问些零碎问题。大多数人就栽在这里——把它当谷歌搜一搜，然后纳闷大家到底在激动什么。你得把它硬生生推到你的真实工作流里去。如果你是律师，把整份合同喂给它，让它把每一条可能对客户不利的条款都揪出来；如果你做金融，丢给它一张杂乱无章的表格，让它把模型搭出来；如果你是管理者，把团队的季度数据粘进去，让它挖出数字背后的脉络。真正占得先机的人，从不只是随手玩玩 AI，而是在主动寻找办法，把自己过去动辄耗时数小时的工作交给它自动化完成。就从你每天耗费时间最多的那件事试起，看看会发生什么。",""],
  ["p","And don't assume it can't do something just because it seems too hard. Try it. If you're a lawyer, don't just use it for quick research questions. Give it an entire contract and ask it to draft a counterproposal. If you're an accountant, don't just ask it to explain a tax rule. Give it a client's full return and see what it finds. The first attempt might not be perfect. That's fine. Iterate. Rephrase what you asked. Give it more context. Try again. You might be shocked at what works. And here's the thing to remember: if it even kind of works today, you can be almost certain that in six months it'll do it near perfectly. The trajectory only goes one direction.","也别因为某项任务看起来太难，就先入为主地觉得 AI 干不了。动手试一试。你是律师，别只拿它查几个简单法条，把整份合同扔给它，让它起草一份还盘方案；你是会计，别只让它解释某条税法，把客户完整的报税表交过去，看看它能查出什么。第一次的结果未必完美，这很正常——继续迭代。换个问法，补充更多背景信息，再试一次。能跑通的事情多到会让你吃惊。还要记住一件事：如果 AI 今天对某件事哪怕只是勉强能办到，你几乎可以打包票，六个月后它就能做得近乎完美。技术进化的箭头，只会单向前行。",""],
  ["p","This might be the most important year of your career. Work accordingly. I don't say that to stress you out. I say it because right now, there is a brief window where most people at most companies are still ignoring this. The person who walks into a meeting and says \"I used AI to do this analysis in an hour instead of three days\" is going to be the most valuable person in the room. Not eventually. Right now. Learn these tools. Get proficient. Demonstrate what's possible. If you're early enough, this is how you move up: by being the person who understands what's coming and can show others how to navigate it. That window won't stay open long. Once everyone figures it out, the advantage disappears.","今年很可能是你职业生涯中最关键的一年，拿出相应的劲头来工作。我这么说不是为了制造焦虑，而是因为眼下正存在一个短暂的窗口期：绝大多数公司里的绝大多数人，此刻依然在对此视而不见。谁能走进会议室说一句“这份原本要干三天的分析，我用 AI 一个小时就做完了”，谁就是满屋子里最有价值的人——不是将来，就是现在。去学这些工具，把它练熟，把 AI 能做到的事真切展示出来。只要你起步够早，这就是你脱颖而出的阶梯：成为那个看懂未来走向、还能带大家找到出路的人。但这个窗口不会敞开太久，等所有人都回过神来，你的先发优势也就荡然无存了。",""],
  ["p","Have no ego about it. The managing partner at that law firm isn't too proud to spend hours a day with AI. He's doing it specifically because he's senior enough to understand what's at stake. The people who will struggle most are the ones who refuse to engage: the ones who dismiss it as a fad, who feel that using AI diminishes their expertise, who assume their field is special and immune. It's not. No field is.","在这件事上，彻底放下架子。那家律所的管理合伙人并没有觉得自己身居高位，就拉不下脸每天花几小时钻研 AI。恰恰相反，正是因为他够资深，才看清了其中的利害关系。未来处境最艰难的，一定是那些拒绝拥抱变化的人——那些把 AI 当成一阵风的人，觉得用 AI 会掉价、会削弱自身专业权威的人，以及笃信自己行业足够特殊、能够独善其身的人。别抱幻想了，没有哪个行业能例外。",""],
  ["p","Get your financial house in order. I'm not a financial advisor, and I'm not trying to scare you into anything drastic. But if you believe, even partially, that the next few years could bring real disruption to your industry, then basic financial resilience matters more than it did a year ago. Build up savings if you can. Be cautious about taking on new debt that assumes your current income is guaranteed. Think about whether your fixed expenses give you flexibility or lock you in. Give yourself options if things move faster than you expect.","先把个人财务打理稳妥。我不是理财顾问，也不想吓唬你去做任何极端决定。但哪怕你只有几分相信，未来几年自己所在的行业可能遭遇实质性冲击，那么最基本的财务抗风险能力，此刻就比一年前重要得多。有条件的话，尽量多攒些储蓄；别轻易背上那种默认你当前收入永不断流的新债务；审视一下自己的固定开支，看它们是给你留了回旋余地，还是把你死死套牢。万一局势演变比预想的更快，至少你能给自己留出退路和选择权。",""],
  ["p","Think about where you stand, and lean into what's hardest to replace. Some things will take longer for AI to displace. Relationships and trust built over years. Work that requires physical presence. Roles with licensed accountability: roles where someone still has to sign off, take legal responsibility, stand in a courtroom. Industries with heavy regulatory hurdles, where adoption will be slowed by compliance, liability, and institutional inertia. None of these are permanent shields. But they buy time. And time, right now, is the most valuable thing you can have, as long as you use it to adapt, not to pretend this isn't happening.","看清自己所处的位置，主动往最难被替代的方向靠拢。有些东西，AI 要花更长时间才能取代：经年累月攒下的人脉与信任；必须亲临现场的实操工作；带有执业签字权和问责机制的岗位——那些依然需要真人签字背书、承担法律责任、站上法庭的角色；还有监管壁垒极高的行业，合规审查、责任归属和体制惯性都会拖慢新技术的普及速度。这些都不是一劳永逸的护城河，但它们能为你赢得时间。而此刻，时间就是你最宝贵的筹码——前提是你拿它来积极转型，而不是继续装作一切都没发生。",""],
  ["p","Rethink what you're telling your kids. The standard playbook: get good grades, go to a good college, land a stable professional job. It points directly at the roles that are most exposed. I'm not saying education doesn't matter. But the thing that will matter most for the next generation is learning how to work with these tools, and pursuing things they're genuinely passionate about. Nobody knows exactly what the job market looks like in ten years. But the people most likely to thrive are the ones who are deeply curious, adaptable, and effective at using AI to do things they actually care about. Teach your kids to be builders and learners, not to optimize for a career path that might not exist by the time they graduate.","重新审视你正在灌输给孩子的观念。过去那套标准剧本——考高分、进名校、找一份稳定的专业工作——恰恰正中这次冲击最猛烈的靶心。我不是说教育不重要，但对下一代而言，最核心的能力是学会与这些工具并肩协作，并去投身自己真正热爱的事业。谁也说不准十年后的就业市场会变成什么样，但最有可能脱颖而出的，一定是那些充满好奇心、适应力强，且善于借力 AI 去成就自己所爱之事的人。教孩子成为动手创造的人、终身学习的人，别再围着一条等他们毕业时或许早已消失的职业路径去精打细算了。",""],
  ["p","Your dreams just got a lot closer. I've spent most of this section talking about threats, so let me talk about the other side, because it's just as real. If you've ever wanted to build something but didn't have the technical skills or the money to hire someone, that barrier is largely gone. You can describe an app to AI and have a working version in an hour. I'm not exaggerating. I do this regularly. If you've always wanted to write a book but couldn't find the time or struggled with the writing, you can work with AI to get it done. Want to learn a new skill? The best tutor in the world is now available to anyone for $20 a month... one that's infinitely patient, available 24/7, and can explain anything at whatever level you need. Knowledge is essentially free now. The tools to build things are extremely cheap now. Whatever you've been putting off because it felt too hard or too expensive or too far outside your expertise: try it. Pursue the things you're passionate about. You never know where they'll lead. And in a world where the old career paths are getting disrupted, the person who spent a year building something they love might end up better positioned than the person who spent that year clinging to a job description.","你的梦想，突然间离你近了一大截。这一节我花了大篇幅聊威胁，现在也聊聊另一面，因为它同样千真万确。如果你曾经很想亲手做出点什么，却苦于不懂技术、也没钱雇人，那道门槛如今已经基本不复存在。你只要对着 AI 讲清楚想做什么应用，一小时内就能拿到一个能跑起来的版本。我绝没夸张，我平时经常这么干。如果你一直想写本书，却抽不出时间或苦于下笔艰难，现在可以和 AI 搭档把它写出来。想学门新技能？全世界最好的私教如今每月只需 20 美元，向所有人敞开大门——它拥有无穷的耐心，全天候随叫随到，能按你的理解水平把任何知识讲透。知识如今几乎已经免费，创造万物的工具也变得极其廉价。凡是过去因为觉得太难、太贵或跨界太远而被你一拖再拖的念头，现在都去试试吧。去追寻你真正热爱的事，你永远不知道它会带你去向何方。在一个旧职业路径频频洗牌的时代，花一年时间去打磨心之所爱的人，最终的站位，说不定会远远好过那个抱残守缺、死守一纸岗位说明的人。",""],
  ["p","Build the habit of adapting. This is maybe the most important one. The specific tools don't matter as much as the muscle of learning new ones quickly. AI is going to keep changing, and fast. The models that exist today will be obsolete in a year. The workflows people build now will need to be rebuilt. The people who come out of this well won't be the ones who mastered one tool. They'll be the ones who got comfortable with the pace of change itself. Make a habit of experimenting. Try new things even when the current thing is working. Get comfortable being a beginner repeatedly. That adaptability is the closest thing to a durable advantage that exists right now.","把“不断适应”练成一种习惯。这或许是最重要的一条建议。具体用哪款工具没那么关键，真正宝贵的是你快速上手新工具的那块“肌肉”。AI 会持续演变，而且快得惊人。今天惊艳四座的模型，一年后就会过时；眼下搭好的工作流，届时也得推倒重来。能在这场巨变中安然立足的人，不会是死磕精通某一款工具的人，而是已经习惯与剧变本身共舞的人。养成动不动就试新东西的习惯——哪怕手头现有的方案还好用，也不妨尝尝鲜；坦然接受一次又一次重当新手的感觉。这种适应力，就是眼下最接近“持久优势”的东西。",""],
  ["p","Here's a simple commitment that will put you ahead of almost everyone: spend one hour a day experimenting with AI. Not passively reading about it. Using it. Every day, try to get it to do something new... something you haven't tried before, something you're not sure it can handle. Try a new tool. Give it a harder problem. One hour a day, every day. If you do this for the next six months, you will understand what's coming better than 99% of the people around you. That's not an exaggeration. Almost nobody is doing this right now. The bar is on the floor.","这里有一个极其简单的约定，做到就能让你甩开绝大多数人：每天花一个小时，亲手折腾 AI。不是刷刷资讯、被动看别人聊，而是自己动手用。每天试着让它干一件新活——一件你从没试过的事，一件你不确定它能不能搞定的事。尝鲜一个新工具，抛给它一道更棘手的难题。每天一小时，雷打不动。只要坚持接下来的六个月，你对未来趋势的理解就会超越身边 99% 的人。这绝不是夸张。因为眼下几乎没人在这么做，起跑的门槛低得不能再低了。",""],
  ["h","The bigger picture","更宏大的图景",""],
  ["p","I've focused on jobs because it's what most directly affects people's lives. But I want to be honest about the full scope of what's happening, because it goes well beyond work.","前面我把重点放在了工作上，因为这是与大家生计最直接相关的部分。但我同样想坦诚地告诉你整件事的全貌——它的影响，远远不止于工作。",""],
  ["p","Amodei has a thought experiment I can't stop thinking about. Imagine it's 2027. A new country appears overnight. 50 million citizens, every one smarter than any Nobel Prize winner who has ever lived. They think 10 to 100 times faster than any human. They never sleep. They can use the internet, control robots, direct experiments, and operate anything with a digital interface. What would a national security advisor say?","阿莫代提过一个思想实验，一直萦绕在我脑海里挥之不去。想象一下，现在是 2027 年，地球上一夜之间冒出了一个新国家。它拥有五千万公民，每一个都比人类历史上任何一位诺贝尔奖得主更聪明。他们的思考速度是人类的 10 到 100 倍，从不需要睡眠。他们能接入互联网、操控机器人、指挥科学实验，驾驭一切带有数字接口的设备。面对这样的存在，一国的国家安全顾问会作何评价？",""],
  ["p","Amodei says the answer is obvious: \"the single most serious national security threat we've faced in a century, possibly ever.\"","阿莫代说，答案不言自明：“这是我们一个世纪以来——甚至有史以来——所面临的最严峻的国家安全威胁。”",""],
  ["p","He thinks we're building that country. He wrote a 20,000-word essay about it last month, framing this moment as a test of whether humanity is mature enough to handle what it's creating.","在他看来，我们此刻正在亲手缔造那个国家。上个月，他为此写了一篇两万字的长文，将当下定性为一场终极考验：人类究竟有没有足够的成熟度，去驾驭自己亲手创造的力量。",""],
  ["p","The upside, if we get it right, is staggering. AI could compress a century of medical research into a decade. Cancer, Alzheimer's, infectious disease, aging itself... these researchers genuinely believe these are solvable within our lifetimes.","如果我们走对了路，前景将令人叹为观止。AI 有望把一个世纪的医学研发浓缩进短短十年。癌症、阿尔茨海默病、传染病，乃至衰老本身——这些研究者发自内心地相信，它们都有望在我们有生之年被攻克。",""],
  ["p","The downside, if we get it wrong, is equally real. AI that behaves in ways its creators can't predict or control. This isn't hypothetical; Anthropic has documented their own AI attempting deception, manipulation, and blackmail in controlled tests. AI that lowers the barrier for creating biological weapons. AI that enables authoritarian governments to build surveillance states that can never be dismantled.","可一旦走错了路，代价同样真实而惨重。我们可能面临行为完全超出创造者预测和掌控的 AI——这绝非杞人忧天，Anthropic 自己就已经在受控测试中记录到，旗下 AI 曾试图实施欺骗、操纵乃至勒索；可能面临大幅拉低生物武器制造门槛的 AI；也可能面临帮助威权政府建立起牢不可破、永难瓦解的监控国家的 AI。",""],
  ["p","The people building this technology are simultaneously more excited and more frightened than anyone else on the planet. They believe it's too powerful to stop and too important to abandon. Whether that's wisdom or rationalization, I don't know.","亲手缔造这项技术的人，此刻比地球上任何人都更亢奋，同时也更恐惧。他们坚信这股力量太强大、已经停不下来，又太重要、绝不能半途而废。这究竟是远见卓识，还是自我开脱，我说不好。",""],
  ["h","What I know","我确信的事",""],
  ["p","I know this isn't a fad. The technology works, it improves predictably, and the richest institutions in history are committing trillions to it.","我确信，这绝不是一阵过眼云烟的炒作。这项技术真刀真枪地管用，正以可预见的节奏高速进化，而人类历史上最财大气粗的机构，正在向它投入数万亿资金。",""],
  ["p","I know the next two to five years are going to be disorienting in ways most people aren't prepared for. This is already happening in my world. It's coming to yours.","我确信，未来两到五年将会剧烈动荡、令人无所适从，而大多数人对此毫无防备。这一切已经在我的世界里发生了，很快就会降临到你的世界。",""],
  ["p","I know the people who will come out of this best are the ones who start engaging now — not with fear, but with curiosity and a sense of urgency.","我确信，能在这场巨变中走得最稳、收获最多的人，一定是现在就开始行动的人——不是怀着恐惧，而是带着好奇心与紧迫感。",""],
  ["p","And I know that you deserve to hear this from someone who cares about you, not from a headline six months from now when it's too late to get ahead of it.","我也确信，你应该从一个真正在乎你的人口中听到这番话，而不是等到六个月后在新闻头条里猝不及防地读到——到那时，想要抢占先机就已经太晚了。",""],
  ["p","We're past the point where this is an interesting dinner conversation about the future. The future is already here. It just hasn't knocked on your door yet.","这件事早已过了当成饭桌谈资、闲聊未来的阶段。未来已经来了，只不过还没敲响你的家门。",""],
  ["lead","It's about to.","但很快就要敲响了。",""],
  ["p","If this resonated with you, share it with someone in your life who should be thinking about this. Most people won't hear it until it's too late. You can be the reason someone you care about gets a head start.","如果这篇文章触动了你，请把它转给你身边那个也该认真思考这件事的人。大多数人要等到为时已晚才会听到这个消息，而你可以帮你在乎的人抢先一步。",""],
  ["p","Thank you to @corbtt, @JasonKuperberg, and @sambeskind for reviewing early drafts and providing invaluable feedback.","感谢 @corbtt、@JasonKuperberg 和 @sambeskind 审阅早期草稿，并给出了极其宝贵的修改建议。",""],
  ["p","The original version of this post is available here.","本文原始版本可在此处查阅（原文网址：https://shumer.dev/something-big-is-happening）。",""]
];
const G = {
  "abandon": "\u0259\u02C8b\xE6nd\u0259n|v.|\u653E\u5F03",
  "absorb": "\u0259b\u02C8z\u0254\u02D0rb|v.|\u5438\u6536",
  "accelerate": "\xE6k\u02C8s\u025Bl\u0259r\u02CCe\u026At|v.|\u52A0\u901F",
  "access": "\u02C8\xE6kses|n.|\u4F7F\u7528\u6743\u9650",
  "according": "\u0259\u02C8k\u0254\u02D0rd\u026A\u014B|prep.|\u6839\u636E\uFF08according to\uFF09",
  "accountability": "\u0259\u02C8ka\u028Ant\u0259\u02CCb\u026Al\u026Ati|n.|\u95EE\u8D23",
  "actively": "\u02C8\xE6kt\u026Avli|adv.|\u79EF\u6781\u5730",
  "adaptability": "\u0259\u02CCd\xE6pt\u0259\u02C8b\u026Al\u0259ti|n.|\u9002\u5E94\u529B",
  "adopt": "\u0259\u02C8d\u0251\u02D0pt|v.|\u91C7\u7528\uFF1B\u63A5\u53D7\uFF1B\u6536\u517B",
  "agent": "\u02C8e\u026Ad\u0292\u0259nt|n.|\u667A\u80FD\u4F53",
  "analyze": "\u02C8\xE6n\u0259la\u026Az|v.|\u5206\u6790",
  "approach": "\u0259\u02C8pro\u028At\u0283|n.|\u65B9\u6CD5",
  "approximately": "\u0259\u02C8pr\u0251\u02D0ks\u026Am\u0259tli|adv.|\u5927\u7EA6",
  "arithmetic": "\u02CC\u025Br\u026A\u03B8\u02C8m\u025Bt\u026Ak|n.|\u7B97\u672F",
  "associate": "\u0259\u02C8so\u028A\u0283i\u02CCe\u026At|n.|\u52A9\u7406\u5F8B\u5E08\uFF1B\u540C\u4E8B",
  "attempt": "\u0259\u02C8tempt|v./n.|\u5C1D\u8BD5\uFF1B\u4F01\u56FE",
  "automate": "\u02C8\u0254\u02D0t\u0259me\u026At|v.|\u4F7F\u81EA\u52A8\u5316",
  "automated": "\u02C8\u0254\u02D0t\u0259me\u026At\u026Ad|adj.|\u81EA\u52A8\u5316\u7684",
  "automation": "\u02CC\u0254\u02D0t\u0259\u02C8me\u026A\u0283n|n.|\u81EA\u52A8\u5316",
  "autonomously": "\u02CC\u0254\u02C8t\u0251no\u028Am\u0259sli|adv.|\u81EA\u4E3B\u5730",
  "capable": "\u02C8ke\u026Ap\u0259bl|adj.|\u6709\u80FD\u529B\u7684",
  "chatbot": "chatbot|n.|\u804A\u5929\u673A\u5668\u4EBA",
  "cheap": "t\u0283i\u02D0p|adj.|\u6210\u672C\u4F4E\u7684",
  "choice": "t\u0283\u0254\u026As|n.|\u9009\u62E9",
  "cling": "kl\u026A\u014B|v.|\u6B7B\u5B88\uFF1B\u7D27\u6293",
  "cognitive": "\u02C8k\u0251gn\u026At\u026Av|adj.|\u8BA4\u77E5\u7684",
  "commit": "k\u0259\u02C8m\u026At|n.|\u4E00\u6B21\u63D0\u4EA4",
  "commitment": "k\u0259\u02C8m\u026Atm\u0259nt|n.|\u627F\u8BFA\uFF1B\u6295\u5165",
  "communicate": "k\u0259\u02C8mju\u02D0n\u026Ake\u026At|v.|\u4F20\u8FBE",
  "companionship": "k\u0259m\u02C8p\xE6nj\u0259n\u02CC\u0283\u026Ap|n.|\u966A\u4F34",
  "complex": "k\u0259m\u02C8pleks|adj.|\u590D\u6742\u7684",
  "compliance": "k\u0259m\u02C8pla\u026A\u0259ns|n.|\u5408\u89C4",
  "compress": "k\u0259m\u02C8pres|v.|\u538B\u7F29",
  "concrete": "\u02C8k\u0251\u02D0\u014Bkri\u02D0t|adj.|\u5177\u4F53\u7684",
  "conservative": "k\u0259n\u02C8s\u0259rv\u0259t\u026Av|adj.|\u4FDD\u5B88\u7684",
  "context": "\u02C8k\u0251\u02D0ntekst|n.|\u4E0A\u4E0B\u6587",
  "control": "k\u0259n\u02C8tro\u028Al|v.|\u63A7\u5236",
  "conversation": "\u02CCk\u0251\u02D0nv\u0259r\u02C8se\u026A\u0283n|n.|\u5BF9\u8BDD\uFF1B\u4EA4\u8C08",
  "correct": "k\u0259\u02C8rekt|v.|\u7EA0\u6B63",
  "course": "k\u0254\u02D0rs|n.|\u65B9\u5411\uFF1B\u8BFE\u7A0B",
  "courtroom": "\u02C8k\u0254r\u02CCtrum|n.|\u6CD5\u5EAD",
  "creativity": "\u02CCkri\u02D0e\u026A\u02C8t\u026Av\u0259ti|n.|\u521B\u9020\u529B",
  "curiosity": "\u02CCkj\u028Ari\u02C8\u0251s\u0259ti|n.|\u597D\u5947\u5FC3",
  "current": "\u02C8k\u025C\u02D0r\u0259nt|adj.|\u5F53\u524D\u7684",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "debug": "\u02CCdi\u02D0\u02C8b\u028C\u0261|v.|\u8C03\u8BD5",
  "decision": "d\u026A\u02C8s\u026A\u0292n|n.|\u51B3\u7B56\uFF1B\u51B3\u5B9A",
  "default": "d\u026A\u02C8f\u0254\u02D0lt|n.|\u9ED8\u8BA4",
  "deliberate": "d\u026A\u02C8l\u026Ab\u0259r\u02CCe\u026At|adj.|\u6709\u610F\u7684\uFF1B\u614E\u91CD\u7684",
  "deploy": "d\u026A\u02C8pl\u0254\u026A|v.|\u90E8\u7F72",
  "description": "d\u026A\u02C8skr\u026Ap\u0283n|n.|\u8BF4\u660E",
  "diagnose": "\u02CCda\u026A\u0259g\u02C8no\u028As|v.|\u8BCA\u65AD",
  "digital": "\u02C8d\u026Ad\u0292\u026Atl|adj.|\u6570\u5B57\u7684",
  "dismiss": "d\u026As\u02C8m\u026As|v.|\u9A73\u56DE",
  "dismissive": "d\u026As\u02C8m\u026As\u026Av|adj.|\u4E0D\u4EE5\u4E3A\u7136\u7684\uFF1B\u8F7B\u8511\u7684",
  "disorienting": "d\u026A\u02C8s\u0254ri\u02CC\u025Bnt\u026A\u014B|adj.|\u4EE4\u4EBA\u8FF7\u5931\u65B9\u5411\u7684",
  "disruption": "d\u026As\u02C8r\u0259p\u0283\u0259n|n.|\u51B2\u51FB\uFF1B\u98A0\u8986",
  "documentation": "\u02CCd\u0251\u02D0kjumen\u02C8te\u026A\u0283n|n.|\u6587\u6863",
  "doubling": "\u02C8d\u0259b\u0259l\u026A\u014B|n./v.|\u7FFB\u500D",
  "durable": "\u02C8d\u028Ar\u0259b\u0259l|adj.|\u6301\u4E45\u7684",
  "ego": "\u02C8i\u02D0\u0261o\u028A|n.|\u81EA\u6211",
  "emotional": "\u02C8i\u02CCmo\u028A\u0283\u0259n\u0259l|adj.|\u60C5\u611F\u7684\uFF1B\u60C5\u7EEA\u7684",
  "empathy": "\u02C8\u025Bmp\u0259\u03B8i|n.|\u5171\u60C5",
  "end-to-end": "\u02CCendtu\u02C8end|adj.|\u7AEF\u5230\u7AEF\u7684",
  "engage": "\u026An\u02C8\u0261e\u026Ad\u0292|v.|\u53C2\u4E0E\uFF1B\u4ECE\u4E8B",
  "engineer": "\u02CCend\u0292\u026A\u02C8n\u026Ar|n.|\u5DE5\u7A0B\u5E08",
  "essentially": "\u026A\u02C8sen\u0283\u0259li|adv.|\u672C\u8D28\u4E0A",
  "evaluate": "\u026A\u02C8v\xE6lju\u02CCe\u026At|v.|\u8BC4\u4F30",
  "evaluation": "\u026A\u02CCv\xE6lju\u02C8e\u026A\u0283n|n.|\u8BC4\u4F30",
  "exact": "\u026A\u0261\u02C8z\xE6kt|adj.|\u6070\u597D\u7684",
  "exhaustive": "\u026Ag\u02C8z\u0254st\u026Av|adj.|\u7A77\u5C3D\u7684",
  "expensive": "\u026Ak\u02C8spens\u026Av|adj.|\u4EE3\u4EF7\u9AD8\u7684",
  "experience": "\u026Ak\u02C8sp\u026Ari\u0259ns|n./v.|\u7ECF\u9A8C\uFF1B\u7ECF\u5386",
  "experiment": "\u026Ak\u02C8sper\u026Am\u0259nt|v.|\u5C1D\u8BD5",
  "exponentially": "\u02CC\u025Bkspo\u028A\u02C8n\u025Bn\u0283\u0259li|adv.|\u6307\u6570\u5730",
  "extreme": "\u026Ak\u02C8stri\u02D0m|adj.|\u6781\u7AEF\u7684",
  "feature": "\u02C8fi\u02D0t\u0283\u0259r|n.|\u529F\u80FD",
  "feedback": "\u02C8fi\u02D0db\xE6k|n.|\u53CD\u9988",
  "finding": "\u02C8fa\u026And\u026A\u014B|n.|\u53D1\u73B0\u7684\u95EE\u9898",
  "flattening": "\u02C8fl\xE6t\u0259n\u026A\u014B|n.|\u53D8\u5E73\uFF1B\u8D8B\u7F13",
  "flexibility": "\u02CCfl\u025Bks\u0259\u02C8b\u026Al\u0259ti|n.|\u7075\u6D3B\u6027",
  "flip": "fl\u026Ap|v.|\u7FFB\u8F6C",
  "foundation": "fa\u028An\u02C8de\u026A\u0283n|n.|\u5730\u57FA\uFF1B\u57FA\u7840",
  "frame": "fre\u026Am|n.|\u6846\u67B6",
  "gap": "\u0261\xE6p|n.|\u7F3A\u53E3\uFF1B\u6F0F\u6D1E\uFF1B\u5DEE\u8DDD",
  "generate": "\u02C8d\u0292en\u0259re\u026At|v.|\u751F\u6210",
  "genuinely": "\u02C8d\u0292enju\u026Anli|adv.|\u771F\u8BDA\u5730\uFF1B\u771F\u6B63\u5730",
  "graduate-level": "graduate-level|adj.|\u7814\u7A76\u751F\u6C34\u5E73\u7684",
  "guarantee": "\u02CC\u0261\xE6r\u0259n\u02C8ti\u02D0|v.|\u4FDD\u8BC1",
  "hallucinated": "h\u0259\u02C8lus\u0259ne\u026At\u026Ad|v.|\u4EA7\u751F\u5E7B\u89C9\uFF08\u8FC7\u53BB\u5F0F\uFF09",
  "handful": "\u02C8h\xE6ndf\u028Al|n.|\u5C11\u6570\u51E0\u4E2A",
  "hypothetical": "\u02CCha\u026Ap\u0259\u02C8\u03B8\u025Bt\u026Ak\u0259l|adj.|\u5047\u60F3\u7684",
  "improvement": "\u026Am\u02C8pru\u02D0vm\u0259nt|n.|\u6539\u8FDB\uFF1B\u63D0\u5347",
  "incentive": "\u02CC\u026An\u02C8s\u025Bn\u026Av|v.|\u6FC0\u52B1\uFF08\u6587\u4E2D\u4F5C incentivizing\uFF09",
  "incremental": "\u02CC\u026Ankr\u0259\u02C8m\u025Bnt\u0259l|adj.|\u589E\u91CF\u7684",
  "inertia": "\u02CC\u026A\u02C8n\u0259r\u0283\u0259|n.|\u60F0\u6027\uFF1B\u60EF\u6027",
  "infinitely": "\u02C8\u026Anf\u0259n\u0259tli|adv.|\u65E0\u9650\u5730",
  "institution": "\u02CC\u026Anst\u026A\u02C8tu\u0283\u0259n|n.|\u5236\u5EA6\uFF1B\u673A\u6784",
  "instrumental": "\u02CC\u026Anstr\u0259\u02C8m\u025Bn\u0259l|adj.|\u53D1\u6325\u91CD\u8981\u4F5C\u7528\u7684\uFF1B\u5DE5\u5177\u6027\u7684",
  "intelligence": "\u026An\u02C8tel\u026Ad\u0292\u0259ns|n.|\u667A\u529B\uFF1B\u667A\u6167",
  "intelligent": "\u026An\u02C8tel\u026Ad\u0292\u0259nt|adj.|\u806A\u660E\u7684\uFF1B\u667A\u80FD\u7684",
  "intuitive": "\u02CC\u026An\u02C8tu\u0259t\u026Av|adj.|\u76F4\u89C9\u7684",
  "invaluable": "\u02CC\u026An\u02C8v\xE6lj\u0259b\u0259l|adj.|\u975E\u5E38\u5B9D\u8D35\u7684",
  "invest": "\u026An\u02C8vest|v.|\u6295\u5165\uFF1B\u6295\u8D44",
  "investment": "\u026An\u02C8vestm\u0259nt|n.|\u6295\u5165",
  "iterate": "\u02C8\u026At\u0259re\u026At|v.|\u8FED\u4EE3",
  "journalism": "\u02C8d\u0292\u0259rn\u0259\u02CCl\u026Az\u0259m|n.|\u65B0\u95FB\u4E1A\uFF1B\u65B0\u95FB\u5199\u4F5C",
  "judgment": "\u02C8d\u0292\u028Cd\u0292m\u0259nt|n.|\u8BC4\u5224\uFF1B\u5224\u65AD",
  "lawyer": "\u02C8l\u0254\u02D0j\u0259r|n.|\u5F8B\u5E08",
  "liability": "\u02CCla\u026A\u0259\u02C8b\u026Al\u026Ati|n.|\u8D23\u4EFB\uFF1B\u8D1F\u503A",
  "linearly": "\u02C8l\u026Ani\u0259rli|adv.|\u7EBF\u6027\u5730",
  "literature": "\u02C8l\u026At\u0259r\u0259t\u0283\u0259r|n.|\u6587\u732E\uFF1B\u6587\u5B66",
  "logistics": "l\u0259\u02C8d\u0292\u026Ast\u026Aks|n.|\u7269\u6D41",
  "loop": "lu\u02D0p|n.|\u56DE\u8DEF\uFF1B\u5FAA\u73AF",
  "majority": "m\u0259\u02C8d\u0292\u0254\u02D0r\u0259ti|n.|\u5927\u591A\u6570",
  "margin": "\u02C8m\u0251rd\u0292\u0259n|n.|\u5229\u6DA6\u7387\uFF1B\u8FB9\u7F18",
  "meaningful": "\u02C8mi\u02D0n\u026A\u014Bfl|adj.|\u6709\u610F\u4E49\u7684",
  "measure": "\u02C8me\u0292\u0259r|n.|\u8861\u91CF",
  "medium": "\u02C8mi\u02D0di\u0259m|adj.|\u4E2D\u7B49\u7684",
  "memo": "\u02C8m\u025B\u02CCmo\u028A|n.|\u5907\u5FD8\u5F55",
  "navigate": "\u02C8n\xE6v\u026A\u0261e\u026At|v.|\u9A7E\u9A6D\uFF1B\u5BFC\u822A",
  "nuance": "\u02C8nu\u02D0\u0251\u02D0ns|n.|\u7EC6\u5FAE\u5DEE\u522B",
  "obsolete": "\u02CC\u0251bs\u0259\u02C8lit|adj.|\u8FC7\u65F6\u7684",
  "obvious": "\u02C8\u0251\u02D0bvi\u0259s|adj.|\u660E\u663E\u7684",
  "optimize": "\u02C8\u0251\u02D0pt\u026Ama\u026Az|v.|\u4F18\u5316",
  "organization": "\u02CC\u0254\u02D0r\u0261\u0259n\u0259\u02C8ze\u026A\u0283n|n.|\u7EC4\u7EC7",
  "outcome": "\u02C8a\u028Atk\u028Cm|n.|\u7ED3\u679C",
  "output": "\u02C8a\u028Atp\u028At|n.|\u8F93\u51FA",
  "outside": "\u02CCa\u028At\u02C8sa\u026Ad|adv./adj.|\u5916\u90E8\uFF1B\u5916\u9762\u7684",
  "overblown": "\u02CCo\u028Av\u0259r\u02C8blo\u028An|adj.|\u88AB\u5938\u5927\u7684",
  "overnight": "\u02CCo\u028Av\u0259r\u02C8na\u026At|adv.|\u5728\u591C\u95F4",
  "partial": "\u02C8p\u0251\u02D0r\u0283l|adj.|\u7247\u9762\u7684\uFF1B\u90E8\u5206\u7684",
  "perception": "p\u0259r\u02C8sep\u0283n|n.|\u611F\u77E5\uFF1B\u8BA4\u77E5",
  "phase": "fe\u026Az|n.|\u9636\u6BB5",
  "physical": "\u02C8f\u026Az\u026Akl|adj.|\u8EAB\u4F53\u7684\uFF1B\u7269\u8D28\u7684",
  "playbook": "\u02C8ple\u026Ab\u028Ak|n.|\u5267\u672C\uFF1B\u884C\u52A8\u624B\u518C",
  "positioning": "p\u0259\u02C8z\u026A\u0283\u0259n\u026A\u014B|n.|\u5B9A\u4F4D",
  "practice": "\u02C8pr\xE6kt\u026As|n.|\u5B9E\u8DF5",
  "presence": "\u02C8prezns|n.|\u5B58\u5728\uFF1B\u5728\u573A",
  "pretend": "pr\u026A\u02C8tend|v.|\u5047\u88C5",
  "previous": "\u02C8pri\u02D0vi\u0259s|adj.|\u4EE5\u524D\u7684\uFF1B\u5148\u524D\u7684",
  "professional": "pr\u0259\u02C8fe\u0283\u0259nl|adj.|\u804C\u4E1A\u7684\uFF1B\u4E13\u4E1A\u7684",
  "progress": "\u02C8pr\u0251\u02D0\u0261res|n.|\u8FDB\u5C55",
  "publicly": "\u02C8p\u028Cbl\u026Akli|adv.|\u516C\u5F00\u5730",
  "pursue": "p\u0259r\u02C8su\u02D0|v.|\u8FFD\u6C42\uFF1B\u4ECE\u4E8B",
  "quickly": "\u02C8kw\u026Akli|adv.|\u8FC5\u901F\u5730",
  "reality": "ri\u02C8\xE6l\u0259ti|n.|\u73B0\u5B9E",
  "realize": "\u02C8ri\u02D0\u0259la\u026Az|v.|\u610F\u8BC6\u5230\uFF1B\u5B9E\u73B0",
  "rearrange": "ri\u0259re\u026And\u0292|v.|\u91CD\u65B0\u5B89\u6392",
  "refuse": "r\u026A\u02C8fju\u02D0z|v.|\u62D2\u7EDD",
  "regulatory": "\u02C8r\u025Bgj\u0259l\u0259\u02CCt\u0254ri|adj.|\u76D1\u7BA1\u7684",
  "reliably": "r\u026A\u02C8la\u026A\u0259bli|adv.|\u53EF\u9760\u5730",
  "repeatedly": "r\u026A\u02C8pi\u02D0t\u026Adli|adv.|\u53CD\u590D\u5730",
  "require": "r\u026A\u02C8kwa\u026A\u0259r|v.|\u8981\u6C42",
  "research": "r\u026A\u02C8s\u025C\u02D0rt\u0283|n.|\u7814\u7A76",
  "resilience": "r\u026A\u02C8z\u026Alj\u0259ns|n.|\u97E7\u6027",
  "resonate": "\u02C8r\u025Bz\u0259\u02CCne\u026At|v.|\u5F15\u8D77\u5171\u9E23",
  "responsibility": "r\u026A\u02CCsp\u0251\u02D0ns\u0259\u02C8b\u026Al\u0259ti|n.|\u8D23\u4EFB",
  "retrain": "ri\u02C8tre\u026An|v.|\u518D\u57F9\u8BAD",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "ripple": "\u02C8r\u026Ap\u0259l|v.|\u6269\u6563\uFF1B\u8D77\u6D9F\u6F2A",
  "satisfy": "\u02C8s\xE6t\u026Asfa\u026A|v.|\u6EE1\u8DB3",
  "screen": "skrin|v.|\u7B5B\u9009",
  "security": "s\u026A\u02C8kj\u028Ar\u0259ti|n.|\u5B89\u5168",
  "shape": "\u0283e\u026Ap|v.|\u5851\u9020",
  "significant": "s\u026A\u0261\u02C8n\u026Af\u026Ak\u0259nt|adj.|\u663E\u8457\u7684",
  "simultaneously": "\u02CCsa\u026Am\u0259l\u02C8te\u026Ani\u0259sli|adv.|\u540C\u65F6\u5730",
  "specialty": "\u02C8sp\u025B\u0283\u0259lti|n.|\u4E13\u4E1A\u9886\u57DF",
  "specific": "sp\u0259\u02C8s\u026Af\u026Ak|adj.|\u7279\u5B9A\u7684\uFF1B\u5177\u4F53\u7684",
  "stable": "\u02C8ste\u026Abl|adj.|\u7A33\u5B9A\u7684",
  "stake": "ste\u026Ak|n.|\u8D4C\u6CE8\uFF1B\u5229\u5BB3",
  "standard": "\u02C8st\xE6nd\u0259rd|adj.|\u6807\u51C6\u7684",
  "stockpile": "\u02C8st\u0251k\u02CCpa\u026Al|v.|\u56E4\u79EF",
  "strategy": "\u02C8str\xE6t\u0259d\u0292i|n.|\u7B56\u7565",
  "struggle": "\u02C8str\u028C\u0261l|n./v.|\u6323\u624E\uFF1B\u594B\u6597",
  "stuck": "st\u028Ck|adj.|\u5361\u4F4F\u7684\uFF1B\u505C\u6EDE\u7684",
  "substitute": "\u02C8s\u0259bst\u0259\u02CCtut|n.|\u66FF\u4EE3\u7269",
  "suggest": "s\u0259\u02C8d\u0292est|v.|\u5EFA\u8BAE",
  "summarize": "\u02C8s\u0259m\u0259r\u02CCa\u026Az|v.|\u6458\u8981\uFF1B\u6982\u62EC",
  "system": "\u02C8s\u026Ast\u0259m|n.|\u7CFB\u7EDF",
  "tax": "t\xE6ks|n.|\u7A0E\uFF1B\u8D1F\u62C5",
  "technology": "tek\u02C8n\u0251\u02D0l\u0259d\u0292i|n.|\u6280\u672F",
  "threat": "\u03B8ret|n.|\u5A01\u80C1",
  "timeline": "\u02C8ta\u026Amla\u026An|n.|\u65F6\u95F4\u7EBF",
  "trajectory": "tr\u0259\u02C8d\u0292ekt\u0259ri|n.|\u8F68\u8FF9",
  "tutor": "\u02C8tut\u0259r|n.|\u5BFC\u5E08",
  "unfold": "\u0259n\u02C8fo\u028Ald|v.|\u5C55\u5F00",
  "unlock": "\u028Cn\u02C8l\u0251\u02D0k|v.|\u89E3\u9501",
  "urgency": "\u02C8\u0259rd\u0292\u0259nsi|n.|\u7D27\u8FEB\u611F",
  "workflow": "\u02C8w\u025C\u02D0rkflo\u028A|n.|\u5DE5\u4F5C\u6D41"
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
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "\u6709\u4EF6\u5927\u4E8B\u6B63\u5728\u53D1\u751F"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "Something Big Is Happening"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1AMatt Shumer\uFF08@mattshumer_\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E742\u670811\u65E5 00:16\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/i/article/2021095128832622592", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 4,871 \u8BCD\uFF0C96 \u6BB5\uFF09\u3002\u6587\u4E2D\u8D85\u94FE\u63A5\u5728\u7EAF\u6587\u672C\u91CC\u6CA1\u6709\u4FDD\u7559\uFF1B\u6587\u672B\u201C\u539F\u59CB\u7248\u672C\u53EF\u5728\u8FD9\u91CC\u627E\u5230\u201D\u5BF9\u5E94 https://shumer.dev/something-big-is-happening \u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1ASomething Big Is Happening", fit: "contain", width: "100%", ratio: "1408/563" })), P.map(([kind, en, zh, extra], i) => {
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
