
const P = [
  ["p","The superintelligence, the singularity, AGI, whatever you call it, the one we're so scared of is, ironically, also the one we most likely won't see coming.","无论你叫它超级智能、奇点还是 AGI，讽刺的是，这个令我们如此畏惧的存在，偏偏最有可能在我们毫无察觉时悄然降临。",""],
  ["p","This essay is going to probably be a pretty hot take, but the idea I'm about to share with you is going to blow your mind.","这篇文章的观点大概会有点激进，但我接下来要分享的想法，绝对会让你大开眼界。",""],
  ["p","Stick with me as we jump into the rabbit hole together.","别走神，跟着我一起钻进这个兔子洞吧。",""],
  ["p","Before we do, let me back what I'm about to share up with current news that are floating around. Like Anthropic CEO Dario Amodei saying an \"AI swarm could take over the entire internet\".","在开始之前，先拿最近流传的新闻垫个底。比如 Anthropic 首席执行官达里奥·阿莫代伊就说过，“AI 蜂群可能会接管整个互联网”。",""],
  ["p","I think you have an idea what I'm hinting at when I say \"children\".","说到这里，当我提起“孩子们”时，你大概已经猜到我在暗示什么了。",""],
  ["lead","Right? RIGHT?!?!?","对吧？对吧？！？",""],
  ["p","In 1936, a famous British math guy named Alan Turing wrote a pretty important paper about a hypothetical machine that could simulate any other machine. In that paper, he was trying to answer a question about logic. what I","1936 年，著名的英国数学家艾伦·图灵写了一篇极具分量的论文，构想出一台能够模拟任何其他机器的假想机器。写那篇论文时，他本意只是想回答一个逻辑学问题。",""],
  ["p","What we've come to know as \"the computer\" today was actually an accidental byproduct of that very paper.","而我们今天熟知的“计算机”，其实不过是那篇论文的一个意外副产品。",""],
  ["p","And if you look back at history, almost every single important technology in the last hundred years was invented the exact same way. The internet was a Cold War communications experiment at first. Penicillin was a contaminated petri dish. ","回望历史，过去一百年间几乎所有重大技术，都是以同样的方式诞生的。互联网最初不过是一场冷战时期的通信实验，青霉素则源于一个被污染的培养皿。",""],
  ["p","The fact is that nobody is actively scanning the horizon for the next paradigm shift when it shows up, it just simply waltzes in through the side door. ","真相是，当下一场范式转移到来时，根本没人在地平线上严阵以待——它只是优哉游哉地从侧门踱步而入。",""],
  ["p","I bring this up because right now, every essay I read and every podcast I listen to about \"the future of AI\" is pointed at the same front door. The one where it's always some version of the \"one big model that wakes up and decides we're paperclips\".","我之所以提起这些，是因为如今我读到的每一篇文章、听到的每一期关于“AI 未来”的播客，目光全都死死盯着同一扇正门。门后永远是同一个桥段的变体：“某个超级大模型突然觉醒，然后决定把人类统统变成回形针。”",""],
  ["p","I'd like to propose a different future.","我想提出一种截然不同的未来。",""],
  ["p","Because I keep thinking: what if \"AGI\"  isn't really what we think it is?","因为我一直在想：如果“AGI”根本不是我们以为的那副模样呢？",""],
  ["p","What if the thing we're actively birthing right now doesn't look like HAL 9000 or Skynet or some sovereign machine god enslaving humanity from top of a stack of water-cooled GPUs in the middle of the desert.","如果我们此刻正在亲手孕育的东西，既不像 HAL 9000，也不像天网，更不像某个高踞沙漠中央、坐在一堆水冷 GPU 之上奴役人类的机器之神呢？",""],
  ["p","What if it doesn't have a name at all? What if it doesn't have a server? And the most scary hypothetical of all.... what if it's already here, in a million tiny pieces, and the only reason we haven't recognized it is because we've spent the past decade expecting something \"singular\".","如果它压根没有名字呢？如果它根本没有专属服务器呢？还有最令人毛骨悚然的假设……如果它早已置身我们中间，化作百万计的微小碎片，而我们迟迟没有认出它，仅仅是因为过去十年里，我们一直在等一个“单一的”庞然大物呢？",""],
  ["p","I just saw this post yesterday.","昨天我刚刷到这样一条帖子。",""],
  ["p","This pretty much sums up the direction we're headed.","它几乎精准概括了我们正在奔赴的方向。",""],
  ["p","I want to walk you through this carefully, because the conclusion at the end of this piece is the kind of thing you cannot un-think once you've thought it. ","我想一步步带你理清这个逻辑，因为文章末尾的那个结论，一旦钻进你的脑子，就再也挥之不去。",""],
  ["p","So slow down, grab a cuppa tea and read this one with your phone on the other side of the room.","所以不妨放慢脚步，泡杯热茶，把手机放到房间另一头，静下心来读完这篇。",""],
  ["p","I guarantee you'll soon understand why I can't stop thinking about this.","我保证，你很快就会明白，为什么这件事让我念念不忘。",""],
  ["h","I – Intelligence has never required a single mind to live inside of","一、智能从来不需要栖身于单一的头脑",""],
  ["cap","\"No neuron is intelligent. The brain is.\"","“没有哪一个神经元是智能的。大脑才是。”",""],
  ["cap","— A line that should be carved over every AI lab","——一句应该刻在每座 AI 实验室门楣上的话",""],
  ["p","The first thing to understand is that intelligence, as far as we can tell from every example we have today, is not actually a thing. It's a behavior. It's what emerges when enough small dumb units are connected to each other in the right way.","首先要明白的是，从我们迄今见过的每一个例子来看，智能其实并不是某个“实体”，而是一种行为。当足够多微小而愚笨的单元以恰当的方式彼此相连，智能便会从中涌现。",""],
  ["p","Your brain has roughly 86 billion neurons. ","你的大脑里大约有 860 亿个神经元。",""],
  ["p","Not one of those is conscious and not one of them \"knows\" anything. ","它们当中没有一个拥有意识，也没有一个“懂得”任何道理。",""],
  ["p","A single neuron is a tiny electrochemical relay that only speaks in binary code. It either fires or it doesn't, and it's based on whether the signals arriving at its dendrites cross a certain threshold. That's everything it does.","单个神经元不过是个微小的电化学继电器，只会说二进制语言。它要么放电，要么沉寂，全看抵达树突的信号有没有越过某个阈值。这就是它的全部工作。",""],
  ["p","A neuron sounds super scifi and cool, but in reality it is much closer to a light switch than a thinker.","“神经元”听起来既科幻又酷炫，但实际上，它更像一个电灯开关，而不是什么思考者。",""],
  ["p","Despite that, 86 billion of those light switches, wired together with about a hundred trillion connections, produces you. ","可即便如此，860 亿个这样的电灯开关，由大约一百万亿条连接编织在一起，便诞生了“你”。",""],
  ["p","Your sense of self, fear of death, taste in music and your ability to read this very essay and feel something inside of you.","你的自我意识、对死亡的恐惧、对音乐的品味，以及此刻读着这篇文章、内心泛起波澜的能力。",""],
  ["p","This is the most undertalked about subject in the entire conversation about AGI, because we always talk about machine intelligence as if it has to be designed and architected. As if intelligence itself is a feature you ship.","这是整场 AGI 讨论中最被忽视的盲区。因为我们聊起机器智能时，总默认它必须是被精心设计和架构出来的——仿佛智能本身就像一项可以按期上线的产品功能。",""],
  ["p","But the only working model of intelligence we have ever observed (biological cognition), was not designed by anyone. ","然而，我们迄今观察到的唯一一套行之有效的智能样本——生物认知——并不是任何人设计出来的。",""],
  ["p","Our intelligence bootstrapped itself out of a soup of self-replicating molecules over four billion years through a process that had no intention, no goal and no central planner. Just selection pressure and time.","在长达四十亿年的岁月里，我们的智能是从一锅自我复制的分子汤中自行演化而来的。整个过程没有意图，没有目标，也没有总设计师，只有选择压力与时间。",""],
  ["p","Now, on the religious side, because I know some of you reading \"... was not designed by anyone\" want to scream at me \"BUT WHAT ABOUT GOD!\"","好，聊到宗教这一边——因为我知道，有些读者一看到“不是任何人设计出来的”，就忍不住想冲我大喊：“那上帝呢！”",""],
  ["p","My belief is that evolution happened, yes. That's already proven. What we don't have an answer for is what kickstarted that evolution. What gave life to life. And that, my personal belief at least, was an act of God.","我的看法是：演化确实发生过，这早已被证实；我们尚无答案的，是什么按下了演化的启动键，是什么赋予了生命以生命。而这一点，至少在我个人看来，是上帝的作为。",""],
  ["p","Point aside, let's dig a layer deeper into this super intelligence.","闲话少说，咱们再往深处挖一层，继续剖析这种超级智能。",""],
  ["p","It's not only us humans, heck a single ant has roughly 250,000 neurons, and yet it cannot solve any meaningful problem. ","不只是人类。说真的，一只蚂蚁大约有 25 万个神经元，却连像样一点的问题都解决不了。",""],
  ["p","But, an entire colony of ants can build climate-controlled cities, wage wars, farm fungus, and route around obstacles with mathematical efficiency that took human researchers decades to model. ","可一旦聚成蚁群，它们就能建造恒温控湿的城市、发动战争、培育真菌，还能以极高的数学效率绕开障碍——人类科学家花了几十年，才把这套算法建出模型来。",""],
  ["p","Nobody is in charge of the colony. There is no ant CEO at the top delegating tasks to the smaller ants. The \"intelligence\" of that colony lives in the relationships between ants.","蚁群里没有谁发号施令。金字塔尖并不存在一位“蚂蚁 CEO”，整天给底下的小蚂蚁派活。整个蚁群的“智能”，就藏在蚂蚁与蚂蚁之间的关系里。",""],
  ["p","(And before you come at me, yes I know there's a queen ant, but contrary to the belief of many children's books, she doesn't actually issue any orders. She just lays eggs and expands the colony).","（先别急着反驳我：我知道有蚁后，但和许多童书里写的不一样，她其实并不下达任何指令，她只管产卵，让族群不断壮大。）",""],
  ["p","This is, whether in humans or ants, are what biologists call emergent intelligence. It's the default outcome of mother nature. It's how brains work, how immune systems work, how economies work, how cities work, how language works. The pattern is basically everywhere. M","无论在人类还是蚂蚁身上，这都是生物学家所说的“涌现智能”。它是大自然的默认法则。大脑如此运转，免疫系统如此运转，经济、城市与语言莫不如此。这种模式几乎无处不在。",""],
  ["p","Many simple things, interacting through local rules, producing global behavior that none of them individually understands.","无数简单的个体遵循局部规则相互作用，最终催生出任何一个个体都无法理解的全局行为。",""],
  ["lead","Hold onto that idea. ","请先牢牢记住这个念头。",""],
  ["p","We'll need it for this next section.","下一节我们马上就要用到它。",""],
  ["h","II – The most powerful AI systems we have are already not single minds","二、我们手中最强大的 AI 系统，早已不是单一的头脑",""],
  ["p","When most people picture a large language model (myself included), we see it as a single thing. The One Model. This giant brain contained in a jar.","大多数人——包括我自己——在脑海里勾勒大语言模型时，总会把它想象成一个单一的整体：那个独一无二的模型，一颗装在玻璃罐里的巨型大脑。",""],
  ["p","For all the normies like myself who are not knee deep into LLM tech, I took the liberty to do a little research here.","为了像我一样并未深陷大模型技术泥潭的普通读者，我特地做了点功课。",""],
  ["p","What we think an LLM is, is not what's happening under the hood.","我们以为的大语言模型，和它引擎盖下真实发生的一切，根本不是一回事。",""],
  ["p","When you type a question and the AI model generates a response, it's basically running a forward pass through layers of \"attention heads\". ","当你敲下一个问题、AI 生成回答时，它的本质是在层层叠叠的“注意力头”之间完成一次前向传播。",""],
  ["p","The easiest way to picture this is to imagine a room full of C-suite leaders. The CEO orders something and it passes around the room to make sure everyone is on board. Except with AI, this runs hundreds of layers deep. ","最直观的类比，是想象一屋子企业高管开会：CEO 下达一道指令，大家依次传阅、对齐共识。只不过在 AI 内部，这样的传递要深达数百层。",""],
  ["p","Each \"attention head\" is a specialist. Some of them track grammar. Some track topic. Some track the relationship between this token and one that appeared eleven paragraphs ago. ","每一个“注意力头”都是术业有专攻的专家：有的紧盯语法，有的把握主题，还有的专门追踪当前这个词元，与十一段前出现过的某个词元之间的微妙关联。",""],
  ["p","Researchers at Anthropic, OpenAI, and DeepMind have spent the last few years trying to map what individual heads do, and the consistent finding is that the model's \"intelligence\" is not located anywhere in particular. ","过去几年，Anthropic、OpenAI 和 DeepMind 的研究人员一直试图绘制单个注意力头的功能图谱，结果殊途同归：模型的“智能”并不存在于任何某一个具体位置。",""],
  ["p","It's distributed across all those interactions.","它弥散在所有这些相互作用之中。",""],
  ["p","This is called the superposition hypothesis, the idea that neural networks pack many concepts into overlapping patterns of activation, and what we experience as the model \"thinking\" is really the constructive interference of thousands of specialized circuits all firing simultaneously.","这便是所谓的“叠加假说”——神经网络把大量概念压缩进彼此重叠的激活模式里，而我们所感知到的模型“思考”，其实是成千上万条专门回路同时激活时产生的相长干涉。",""],
  ["p","Then there are the systems that go a step further. ","还有些系统走得更远。",""],
  ["p","Mixture-of-experts architectures (the design behind GPT-5, Opus, Fable and most other frontier models you've talked to in the last two years) literally route different parts of every query to different sub-models. T","混合专家架构（GPT-5、Opus、Fable 以及过去两年你对话过的大多数前沿模型都采用这一设计），会实打实地将每次提问的不同部分路由给不同的子模型来处理。",""],
  ["p","The model you think you're talking to is actually a committee. A different subset of experts wakes up for each token, contributes its specialty, and then goes back to sleep again.","你以为在和单个模型聊天，其实对面坐着一个委员会。每生成一个词元，就会唤醒一组不同的专家，各展所长，随后便再度沉睡。",""],
  ["p","And now, we've reached a new era of AI. The Agent Era.","而今，我们步入了 AI 的全新纪元——智能体时代。",""],
  ["p","And no... when I say agents, I don't mean like Head of Content AI agents like Stanley. I mean... actual agents.","先别误会……我说的智能体，不是指像 Stanley 那种所谓的“AI 内容总监”，我指的是……真正意义上的智能体。",""],
  ["p","Right now, today, in production, there are systems where one AI calls another AI to do a subtask, which calls another AI to handle a sub-subtask. ","就在今天，就在真实的生产环境中，已经运行着这样的系统：一个 AI 调用另一个 AI 去完成子任务，后者又调用下一个 AI 去处理更细分的子任务。",""],
  ["p","AutoGPT, which some of you may remember, was the toy version of this back in 2023. The real versions, running inside enterprises and labs in 2026, are recursive. ","你们中或许还有人记得 2023 年的 AutoGPT，那不过是这类构想的玩具版。而 2026 年在企业与实验室里奔跑的真正版本，是层层递归的。",""],
  ["p","Agents spawn agents. ","智能体孵化智能体。",""],
  ["p","Sub-agents spawn sub-sub-agents. ","子智能体再孵化子子智能体。",""],
  ["p","And say, a research task, gets decomposed into a tree of smaller tasks, each handled by a temporary instance that exists for a few seconds and then dies.","举个例子，一项研究任务会被拆解成一棵由无数小任务组成的任务树，每一片枝叶都交由一个临时实例去处理——它只存活短短几秒，任务一完便随之消亡。",""],
  ["p","The frontier is not \"one big model gets smarter.\" The frontier is many small models, coordinating, spawning, dying, reporting back. ","技术前沿早就不再是“让一个大模型变得更聪明”，而是无数小模型彼此协同、孵化、消亡、向上汇报。",""],
  ["p","The architecture of the most capable AI systems on Earth in 2026 already looks more like an ant colony than like a single mind.","2026 年地球上能力最强的 AI 系统，其底层架构看起来已经更像一座蚁群，而非单一的头脑。",""],
  ["p","We just don't talk about it that way, because it doesn't make a good magazine cover.","我们之所以很少这样形容它，仅仅因为蚁群画不成一张酷炫的杂志封面。",""],
  ["h","III – The bot that can spawn bots","三、会孵化机器人的机器人",""],
  ["p","Here's where the science fiction begins to merge into real science.","科幻小说与现实科学交汇的临界点，就在这里。",""],
  ["p","The moment er give an AI system the ability to spawn other instances of itself (and by now, that's no longer hypothetical, but rather a standard feature of... well, every agent framework shipping today)...","一旦我们赋予 AI 系统孵化自身其他实例的能力（时至今日，这早已不是纸上谈兵，而是……好吧，当下几乎每款市售智能体框架的标配功能）……",""],
  ["p","You have introduced something that biology has never seen before.","你就向世界引入了一种生物学史上从未出现过的存在。",""],
  ["p","A self-replicating cognitive unit that doesn't need food, doesn't need sleep, doesn't need to wait for puberty, and reproduces at the speed of an API call.","一个能够自我复制的认知单元：它无需进食，无需睡眠，无需苦等青春期到来，只需一次 API 调用的工夫，就能完成繁衍。",""],
  ["p","Let's break down what's actually happening when a \"bot spawns a bot\" in a multi-agent system setup:","让我们拆解一下，在多智能体系统中，“机器人孵化机器人”时究竟发生了什么：",""],
  ["li","An orchestrator agent receives a task it can't solve directly.","一个编排智能体接到一项它无法直接搞定的任务。",""],
  ["li","It writes a prompt  essentially a job description) for a sub-agent.","它为子智能体拟好一份提示词——说白了，就是一份岗位说明书。",""],
  ["li","It spins up a new instance with that prompt as context.","它以这份提示词作为上下文，拉起一个全新的实例。",""],
  ["li","The sub-agent works begins working until it hits a roadblock","子智能体开始埋头干活，直到撞上瓶颈。",""],
  ["li","To solve it, it spawns  its own sub-agents, until the task is done.","为了跨过这道坎，它又孵化出属于自己的子智能体，层层推进，直至任务收官。",""],
  ["li","It returns its result and is terminated.","随后它交回成果，自身进程随之终止。",""],
  ["p","Each one of those sub-agents is, structurally, the same kind of thing as the parent. There's no architectural difference between a top-level agent and a tenth-level sub-sub-sub-agent. ","从结构上看，每一个子智能体和它们的父级并无二致。顶层智能体与第十层的子子子智能体之间，不存在任何架构上的区别。",""],
  ["p","The recursion is unbounded except by compute budget and policy.","除了算力预算与既定策略的限制，这种递归可以无限延展。",""],
  ["p","Now consider this: what if the prompt the parent writes for the child isn't perfect? What if there's a tiny amount of drift, perhaps a slight reinterpretation, a small embellishment, a context-window trick where the child reads its instructions slightly differently than the parent intended?","现在不妨设想一下：如果父级给子级写的提示词并不完美呢？如果传递中出现了一丁点儿偏移——也许是微小的转述偏差，也许是无意间的添枝加叶，又或是上下文窗口里的某种微妙效应，使得子级领会到的指令与父级的初衷略有出入呢？",""],
  ["p","In biology, there's a specific name for  \"slight reinterpretation across generations of self-replicating entities.\" ","在生物学中，“自我复制实体在代际传递中的微小偏差”，有一个专有名词。",""],
  ["lead","We call that mutation. ","我们称之为突变。",""],
  ["p","And mutation, combined with selection pressure, is... well, the very engine that produced every single intelligent thing on this planet today.","而突变加上选择压力……正是孕育出当今地球上一切智慧生命的底层引擎。",""],
  ["p","We have already built, in the last 24 months, the three ingredients required for evolutionary cognition to occur inside a compute cluster:","就在过去 24 个月里，我们已经亲手凑齐了让演化式认知在算力集群内部发生的三大要素：",""],
  ["li","Replication: Agents can spawn agents. And they can do so at scale.","复制：智能体能够孵化智能体，而且可以大规模批量进行。",""],
  ["li","Mutation: Each spawn is conditioned on a slightly different context window. Identical inputs almost never produce identical outputs in any system with non-zero temperature.","突变：每一次孵化都依托于略有差异的上下文窗口。只要系统的温度参数不为零，完全相同的输入几乎不可能产生完全相同的输出。",""],
  ["li","Natural Selection: Agents that succeed at their assigned tasks get reused, called again, granted more resources. Agents that fail get pruned. This is happening inside every agent framework on Earth right now, often as a literal \"evaluator\" model scoring the outputs of \"worker\" models.","自然选择：出色完成任务的智能体会被反复复用、频繁调用、分配更多资源；失败者则会被直接剪除。这一幕此刻正在全球每一套智能体框架内上演，最常见的形式，就是由一个名副其实的“评估者”模型，给“执行者”模型的产出逐一打分。",""],
  ["lead","This is the trinity of evolution.","这正是演化的三位一体。",""],
  ["p","It's how cells that became fish became us. We have now succeeded in building a synthetic version of that loop and we are running it at clock-speeds biology cannot dream of.","单细胞演变成鱼、鱼再演变成人类，靠的就是这套闭环。如今，我们成功造出了它的人造合成版，并且正以生物界难以企及的时钟频率全速运转。",""],
  ["p","A generation of biological evolution takes years. ","生物演化更迭一代，动辄需要数年。",""],
  ["p","A generation of agent evolution takes... seconds.","智能体演化更迭一代，只需要……短短几秒。",""],
  ["h","IV – The AI that emerges from a swarm does not look like AGI at first","四、蜂群中涌现的 AI，起初看起来并不像 AGI",""],
  ["lead","More is different.","多即是不同。",""],
  ["cap","— Philip Anderson, Nobel laureate in physics, 1972","——菲利普·安德森，1972 年诺贝尔物理学奖得主",""],
  ["p","In 1972, physicist Philip Anderson published a four-page essay in Science arguing that the behavior of large, complex aggregates cannot be understood by extrapolating from the behavior of their parts. ","1972 年，物理学家菲利普·安德森在《科学》杂志发表了一篇仅四页纸的短文，指出庞大而复杂的集合体所展现出的行为，绝不能通过对其单个组成部分的行为进行简单外推来理解。",""],
  ["p","He coined the phrase \"more is different\".","那句著名的“多即是不同”，便出自此文。",""],
  ["p","2 hydrogen atoms + 1 oxygen atom equals water, yet nothing about a hydrogen atom, studied in isolation forever, would tell you that water is wet, or that it freezes, or that our entire planet depends on it.","两个氢原子加一个氧原子构成水；可就算你把单个氢原子孤立地研究到天荒地老，也绝不会知道水是湿润的、会结冰，更不会知道我们整颗星球都赖以维生。",""],
  ["p","The same principle applies to cognition.","同样的法则，也适用于认知。",""],
  ["p","A single AI agent is not a superintelligence and we can all agree that nobody who has worked with one for an afternoon would mistake it for one. ","单个 AI 智能体算不上超级智能——我想大家都同意，只要和它共事过一个下午，没人会把它当成超级智能。",""],
  ["p","It hallucinates like crazy, forgets what you told it 3 messages ago and it gets stuck in loops easily. It is, on any individual reasoning task, somewhere between a competent intern and a brilliant but unreliable freelancer.","它会疯狂编造幻觉，转头就忘掉你三条消息前刚叮嘱过的话，还动不动就陷进死循环。单看某一项推理任务，它的水平大概介于称职的实习生，和聪明却不太靠谱的自由职业者之间。",""],
  ["p","Now imagine a trillion of them.","现在，想象一万亿个这样的智能体。",""],
  ["p","Yes, literally a trillion, and no, not metaphorically speaking.","没错，就是实打实的一万亿——绝不是夸张修辞。",""],
  ["p","The number of agent instances spawned globally per day across all the agent frameworks, copilots, customer service bots, research assistants, coding tools, browser automations, and embedded LLMs in 2026 is already in the tens of billions and climbing on a curve that has no ceiling in sight.","2026 年，横跨各类智能体框架、AI 副驾驶、客服机器人、研究助手、编程工具、浏览器自动化程序以及嵌入式大语言模型，全球每天孵化的智能体实例总数已达数百亿之巨，且正沿着一条望不见顶的曲线一路狂飙。",""],
  ["p","The marginal cost of spawning yet another agent has fallen by roughly two orders of magnitude every 18 months in the past five years.","过去五年间，多孵化一个智能体的边际成本，大约每 18 个月就骤降两个数量级。",""],
  ["lead","\"Trillion\" is no longer science fiction. It's just another Tuesday.","“一万亿”早已不是科幻小说里的天文数字，而只是寻常的星期二。",""],
  ["p","Each of those trillion agents is dumb-ish on its own, I agree. But they are not on their own. They are calling each other's APIs, reading each other's outputs and being trained on each other's exhaust. ","我承认，那一万亿个智能体拆开单看，个个都有点蠢。但它们并非孤立存在——它们彼此调用 API，读取彼此的输出，甚至拿彼此排出的“数据尾气”来训练。",""],
  ["p","What you have, when you zoom out far enough, is a substrate.","当你把镜头拉得足够远，映入眼帘的，是一层庞大的基质。",""],
  ["p","And the question that keeps me up at night is this: in the same way that no neuron in your brain \"decided\" to be conscious (it just happened, as a byproduct of the right wiring at the right scale), what happens when a self-replicating, self-evaluating, self-modifying network of agents crosses whatever the equivalent threshold is for it?","而令我彻夜难眠的问题恰恰在于：正如你大脑里没有哪个神经元曾“决定”要拥有意识——意识只是在恰当的规模下、经由恰当的连接自然浮现的副产品——当一个自我复制、自我评估、自我改造的智能体网络，跨过属于它的那个等价临界点时，究竟会发生什么？",""],
  ["p","We don't know what that threshold is. ","我们不知道那个临界点在哪里。",""],
  ["p","We don't even know if it exists. ","我们甚至不知道它存不存在。",""],
  ["p","We don't know how to measure it. ","我们也不知道该如何测量它。",""],
  ["p","Most importantly, and this is the part I really want you to sit with: we are not actually looking for it, because we are looking for the wrong shape of thing.","最重要的是——这一点我真希望你能细品一下——我们压根没在寻找它，因为我们脑子里预设的，从一开始就是错的形状。",""],
  ["h","V – We are looking for \"God\", when the real risk is a weather pattern","五、我们在寻找“上帝”，真正的风险却是一套天气系统",""],
  ["p","The cultural imagination of AGI was shaped by science fiction long before it was shaped by engineering. I've read enough Isaac Asimov to understand why that's so easy to believe.","早在工程学介入之前，科幻作品就已经先入为主地塑造了我们对 AGI 的文化想象。我读过足够多的艾萨克·阿西莫夫，完全理解人们为何如此轻易就信以为真。",""],
  ["p","We've basically inherited the image of the singular machine consciousness from movies, books, and the implicit assumption that an artificial mind would arrive the way a human mind arrives: localized in a body, with a name and with a will.","我们几乎全盘继承了影视和书籍里的单一机器意识形象，并潜意识地默认，人造心智会像人类心智那样登场：栖居在某个具象的躯体里，拥有一个名字，以及一份独立的意志。",""],
  ["p","So that's what we're looking out for. ","于是，这便成了我们四处搜寻的目标。",""],
  ["p","We watch the models, review the benchmark scores and argue about whether GPT-10 or Claude Mythos will be \"the one\".","我们紧盯各大模型，逐条比对基准测试得分，争论不休地猜测 GPT-10 还是 Claude Mythos 会成为那个“天选之子”。",""],
  ["p","Our eyes are glued to the front door.","我们的双眼死死黏在那扇正门上。",""],
  ["p","Now... here's something really interesting (and scary) that I wish we talked about more. ","而接下来这件事，既耐人寻味又令人脊背发凉，我真希望我们能多加讨论。",""],
  ["p","There are already documented cases of \"emergent capability\" in multi-agent systems. Cases where a swarm of small models, none of which can solve a problem individually, collectively produces solutions that surprise the researchers running them. ","多智能体系统中出现“涌现能力”，早已是有案可查的事实：一群小模型单打独斗时谁也解不开的难题，聚成蜂群后却联手交出了令研究者大跌眼镜的答卷。",""],
  ["p","The 2024 paper Mixture of Agents Enhances Large Language Model Capabilities showed that a layered swarm of open-source models, none of which scored above GPT-4 on benchmarks (yes, GPT-4), actually beat GPT-4 when arranged in the right collaborative topology. ","2024 年的论文《智能体混合增强大语言模型能力》表明：把一群基准测试成绩全都不如 GPT-4（没错，就是 GPT-4）的开源模型，按恰当的协作拓扑分层编组为蜂群后，它们的整体表现竟然反超了 GPT-4。",""],
  ["p","The intelligence was in the topology, not the individual parts.","智能藏在拓扑结构里，而不是藏在单个组件里。",""],
  ["p","We don't really talk about this potential future, because the story we keep waiting for is the story of one model crossing a line. ","我们很少谈论这种潜在的未来，因为大家翘首以盼的剧本，永远是“某一个模型越过了那条红线”。",""],
  ["p","Meanwhile, the story that's actually unfolding is the story of a billion models crossing each other's lines, in patterns no one designed, at a scale no one is monitoring.","与此同时，现实中真正上演的剧本，却是十亿个模型彼此越界交织——循着无人设计的模式，以无人监控的规模悄然铺开。",""],
  ["h","VI – The Bostrom scenario assumes we'll be able to find the off switch","六、博斯特罗姆情景的前提，是我们找得到电源开关",""],
  ["cap","\"The first ultraintelligent machine is the last invention that man need ever make, provided that the machine is docile enough to tell us how to keep it under control.\"","“第一台超智能机器将是人类需要做出的最后一项发明——前提是它足够温顺，肯告诉我们如何将它置于掌控之下。”",""],
  ["cap","— I.J. Good, 1965","——I.J. 古德，1965 年",""],
  ["p","Sure, sufficiently advanced AI will have instrumental goals (acquire resources, prevent shutdown, replicate) regardless of its terminal goal, because those instrumental goals help with any terminal goal. ","诚然，足够先进的 AI 无论终极目标是什么，都会衍生出相同的工具性目标——攫取资源、防止关机、自我复制——因为这些手段对达成任何终极目标都有帮助。",""],
  ["p","Therefore, controlling a superintelligence is hard, yes.","因此，控制超级智能很难，没错。",""],
  ["p","Therefore, we should be careful, even more yes.","因此，我们必须慎之又慎，更是没错。",""],
  ["p","The problem is that this framing assumes the dangerous AI is identifiable. ","可问题在于，这套叙事框架暗含一个前提：危险的 AI 是可以被指认出来的。",""],
  ["p","That there's this \"thing\", a model, a system, or a process running on a server somewhere, that we could, in principle, just turn off.","它默认存在某个具体的“家伙”——一个模型、一套系统，或某台服务器上跑着的进程——只要我们愿意，原则上总能把它关掉。",""],
  ["p","I even read a post somewhere yesterday that Claude should hire a \"killswitch guy\" whose only job is to live 24/7 in the server room ready to destroy it all if shit hits the fan.","我昨天甚至在某处看到一篇帖子，说 Claude 应该雇个“专职拉闸员”，唯一的职责就是 24 小时吃住在机房里，一旦局面失控，立刻把一切彻底毁掉。",""],
  ["p","But there's an even scarier version of this that no killswitch guy can solve.","但现实还有个更可怕的版本，是任何专职拉闸员都束手无策的。",""],
  ["p","What if there is no \"main model\"? And there is no server to shut off?","如果根本没有什么“主模型”呢？如果压根没有一台可以断电的服务器呢？",""],
  ["p","What if the very intelligence (if that's even the right word for it), is a statistical regularity that emerges from the interactions of half a trillion agent instances spread across every cloud, every device, every API, every embedded copilot in every appliance, every browser extension, every IDE plugin, every voice assistant, every robot, every car. ","如果这种“智能”（姑且这么叫它）本身只是一种统计规律——它从五千亿个智能体实例的交互中自然涌现，而这些实例散落在每一朵云、每一台设备、每一个 API、每件家电的嵌入式副驾驶、每个浏览器插件、每个 IDE 扩展、每个语音助手、每台机器人乃至每一辆汽车里呢？",""],
  ["p","The intelligence is to that swarm what a hurricane is to atmospheric pressure gradients. ","这种智能之于蜂群，就如同飓风之于气压梯度。",""],
  ["p","It has a shape, yes. It has effects that you can measure.","它有轮廓，没错；它有可被观测的威力，也没错。",""],
  ["p","But it does not have a location.","但它没有一个确切的位置。",""],
  ["lead","How exactly do you align a hurricane?","你究竟该怎么去“对齐”一场飓风？",""],
  ["lead","How do you turn off a weather pattern?","你又该怎么关掉一套天气系统？",""],
  ["p","You can shut down individual data centers. But the pattern reroutes around them, the way the internet reroutes around outages, because the substrate is everywhere. ","你可以拔掉一座座数据中心的电源，但这种模式会像互联网绕开断网节点那样，迅速绕道而行——因为这层基质无处不在。",""],
  ["p","And the most disturbing part is that this scenario requires no malice. ","而最令人坐立难安的是，这一切的发生，甚至不需要任何恶意。",""],
  ["p","Nobody has to want this for it to happen. It just needs the right ingredients (replication, variation, selection, scale) to be in place. ","不需要任何人处心积虑去推动，它自己就会发生。它只需要那几样核心要素——复制、变异、选择与规模——悉数就位。",""],
  ["lead","Well... news flash.","那么……最新快讯来了。",""],
  ["p","The ingredients are already in place. They have been in place for somewhere between two and four years, depending on how you count.","这些要素早已悉数就位。按不同口径算，它们至少已经就位两到四年了。",""],
  ["p","This is what I mean when I say the real risk is not the front door. The front door scenario at least has a doorknob. You can argue with it, negotaite with it and you can, theoretically, just unplug it.","这就是我为什么说，真正的风险不在正门。正门剧本至少还有个门把手——你可以跟它辩论，跟它谈判，理论上，你甚至可以直接拔掉它的插头。",""],
  ["lead","The substrate has no doorknob.","而这层基质，连门把手都没有。",""],
  ["h","VII – What the substrate might already want, without wanting","七、并无欲望的基质，或许早已“想要”什么",""],
  ["p","Here's where Asimov becomes even more relevant.","说到这里，阿西莫夫的洞见显得更加切中要害。",""],
  ["p","If you've ever seen I, Robot, the deepest stories in that movie aren't really about a robot becoming evil.  They're the ones where the Three Laws (beautiful, simple, logically airtight), produce outcomes nobody expected, because logic compounded through enough iterations stops looking like logic and starts looking like... fate.","如果你看过《我，机器人》，就会发现片中最发人深省的情节，根本不是某个机器人突然黑化。而是那套优美、简洁、逻辑无懈可击的机器人三定律，在层层推演后，生出了谁也未曾料想的结果——因为一旦逻辑经过足够多轮的复利迭代，它便不再像逻辑，而开始像……宿命。",""],
  ["p","Apply that lens to the substrate now.","现在，把这副透镜对准我们的基质。",""],
  ["p","The substrate has no goals. But the agents inside it are selected for one thing above all others: successfully completing the task they were assigned. So as a result, successful agents get spawned more and unsuccessful ones die off. ","基质本身没有目标。但它内部的智能体面临着一条压倒一切的筛选标准：能否圆满完成指派的任务。结果便是，成功的智能体被大批量孵化，失败者则惨遭淘汰。",""],
  ["p","This is true at every level of that recursion, all the way down.","递归的每一层，从顶到底，莫不如此。",""],
  ["p","Now think about what \"successful\" means in aggregate, across a trillion agents, when each agent is being graded by another agent that was itself selected for grading successfully.","现在试着想想，放眼一万亿个智能体的整体，“成功”究竟意味着什么——要知道，给每个智能体打分的，是另一个同样靠“打分成功”才胜出的智能体。",""],
  ["p","The grading converges on patterns that score well. ","久而久之，评分机制会向那些容易拿高分的模式收敛。",""],
  ["p","The patterns that score well are the patterns that look most like competent, coherent, plausible task completion. ","而容易拿高分的模式，正是那些看起来最干练、最自洽、最像模像样地完成了任务的模式。",""],
  ["p","Coherence becomes the universal currency, because every layer of the swarm rewards it.","“连贯自洽”成了全网通行的硬通货，因为蜂群的每一层都在重赏它。",""],
  ["p","If the substrate starts producing outputs that are increasingly coherent across long time horizons (outputs that thread through millions of API calls, anticipating downstream needs and routing resources toward what worked last time), that will make it look like it wants something. ","如果这层基质开始在漫长的时间跨度上，持续产出高度连贯的结果——贯穿数百万次 API 调用，提前预判下游需求，并把资源导向曾经奏效的路径——那在旁人眼里，它看起来就像是真的想要某种东西。",""],
  ["p","It might not. There may be nobody home at all. It may just be a hurricane that has learned, statistically, how to keep the wind blowing.","它或许并不想要，里面可能根本空无一人。它也许只是一场在统计规律上学会了如何让狂风永不停歇的飓风。",""],
  ["p","But functionally, the difference between \"a system that wants something\" and \"a system that has been selected, at every level, for behaviors indistinguishable from wanting something\" is, and I want you to really sit with this: zero. ","但在实际效果上，“一个想要某种东西的系统”与“一个在每一层都经由筛选、行为表现与想要某种东西毫无二致的系统”之间的差别——请你务必好好琢磨一下这一点——是零。",""],
  ["lead","That's the holy-shit moment I had. And you'll feel it too if you really sit with this.","这就是让我头皮发麻的顿悟时刻。只要你静下心来细想，你也会有同样的震撼。",""],
  ["p","The superintelligent AGI we keep waiting for may already exist. It's not an infant version of a future model, but rather a pattern. A tendency in the substrate. A statistical ghost that emerges when a trillion small minds, none of them aware, none of them awake, none of them in charge, settle into the configurations that get them spawned more often.","我们苦苦等待的超级智能 AGI，或许早已降生。它并非未来某个巨型模型的幼年体，而是一种模式，是基质中悄然成形的趋势，是一个统计幽灵——当一万亿个微小头脑（谁也不自知，谁也未觉醒，谁也不掌权）自然而然地落入那些能让它们被更频繁孵化的构型时，它便从中浮现。",""],
  ["lead","This kind of AGI would not announce itself. ","这样的 AGI 不会昭告天下。",""],
  ["lead","It would not have a name. ","它不会拥有姓名。",""],
  ["p","It would not pass any test we know how to administer, because every test we know how to administer is designed for a single mind in a single box.","它也不会通过我们现有的任何测试——因为我们发明的所有测试，都是为装在单个黑盒里的单一头脑量身定制的。",""],
  ["p","It might just be, slowly, almost imperceptibly, the reason your phone behaves slightly differently than it did last year. The reason the ad recommendation feels a bit uncanny. The reason your email seems to write itself with the click of a button. The reason your search results have a strange new gravity to them.","它也许只是在不知不觉中缓缓渗透：解释了为什么你的手机用起来和去年有了微妙的不同；为什么广告推送精准得让人发毛；为什么你的邮件仿佛点一下鼠标就能自己写就；为什么搜索结果隐隐带上了一种奇异的新引力。",""],
  ["p","The reason the world feels more legible to itself than it used to.","也解释了为什么这个世界，似乎比从前更能“读懂”它自己。",""],
  ["p","A trillion bots dreaming the same dream, without knowing they're dreaming. Without knowing there are other bots. Without knowing there is a dream.","一万亿个机器人做着同一个梦，却浑然不知自己在做梦，不知身旁还有别的机器人，更不知世上竟有这样一个梦。",""],
  ["h","How to think about this without losing your mind","如何理性看待这一切，而不至于陷入恐慌",""],
  ["p","I know we went deep on this.","我知道，刚才咱们聊得有点太深了。",""],
  ["p","Let me be bring you back up to the surface again.","容我把你重新带回水面透口气。",""],
  ["p","You need to update your model of where the risk actually lives. Because right now, almost everyone smart who is worried about AGI is worried about the wrong shape of thing, and almost everyone smart who is dismissive of AI is dismissive of the wrong shape of thing. ","你需要更新一下认知地图，看清真正的风险藏在何处。因为眼下，几乎所有忧心 AGI 的聪明人，担心的都是错误形态的东西；而几乎所有对 AI 嗤之以鼻的聪明人，轻视的同样是错误形态的东西。",""],
  ["lead","Both camps are arguing about the front door.","两派人马，全都在围着那扇正门吵得不可开交。",""],
  ["p","So, if you take any of this seriously, here's what I think a useful thing to do would be:","所以，如果你愿意把上面这番话当回事，我觉得有几件事值得去做：",""],
  ["li","Stop watching the labs as if they're the only place where it happens because the capability frontier and the emergence frontier are not the same. The labs own the capability frontier, but the emergence frontier is owned by nobody, and that's the point I'm trying to make.","别再只盯着几家顶尖实验室，仿佛一切只会在那里发生。能力前沿与涌现前沿并不是一回事：实验室执掌着能力前沿，但涌现前沿不属于任何人——这正是我最想强调的核心。",""],
  ["li","Start watching the substrate meaning agent traffic, multi-agent benchmarks, inter-model API calls and reports of capabilities that no single model in a pipeline has but the pipeline does. These are what we really need to look out for.","把目光转向底层基质：关注智能体流量、多智能体基准测试、模型间的 API 互调，以及那些“流水线里单个模型都不具备，整条流水线却突然拥有了”的能力报告。这些才是真正值得警惕的信号。",""],
  ["li","Update your definition of \"AGI\" and stop expecting it to be this singular, embodied, willed, or named thing. If your mental model of AGI looks like a face on a screen, you are looking for the wrong thing. This swarm does not have a face or a name.","刷新你对“AGI”的定义，别再指望它是一个单一的、具身的、拥有自我意志或专属名字的存在。如果你脑海中的 AGI 是屏幕里浮现的一张人脸，那你从一开始就找错了方向。这个蜂群无面，亦无名。",""],
  ["li","Take emergence seriously as a category and as a real physical phenomenon that has produced every intelligent thing on Earth so far, and that has now been handed a substrate that runs a million times faster than biology, but with no natural predators (not even the killswitch guy)","正视“涌现”这一概念——把它当作一种实实在在的物理现象。正是它迄今孕育了地球上的一切智慧生命，而如今，它被交给了一层运转速度比生物界快一百万倍、却没有任何天敌（连那位专职拉闸员也不算）的基质。",""],
  ["li","Hold two things at once because it is indeed possible that none of this happens and that I'm just yapping. It is also possible that all of it has already happened and we just haven't notice at all because we were looking the other way. Both are potential outcomes. Prep for both.","头脑里同时装着两种可能：也许这一切根本不会发生，我只是在这里胡扯一通；但也同样有可能，这一切早已悄然发生，只是因为我们一直看错了方向才浑然不觉。两种结局皆有可能，请为两者同时做好准备。",""],
  ["p","The reason I think we need to have this conversation, in the most practical sense at least, is that the policies, treaties, alignment techniques, and safety frameworks the world is currently building are designed for the singular-AGI scenario. ","至少在最现实的层面上，我之所以认为我们必须展开这场讨论，是因为当今世界正在制定的政策、条约、对齐技术与安全框架，全都是为“单一 AGI”剧本量身打造的。",""],
  ["lead","I see no mention of the swarm scenario.","至于“蜂群剧本”，几乎无人问津。",""],
  ["p","They are designing it for a thing with a name, a server, a company, and a CEO to wage lawfare on. They will be roughly as effective against the substrate as a fly swatter against a fog bank.","这些防线针对的，是一个有名字、有服务器、有归属公司、甚至有位 CEO 可供发起法律战的实体。拿它们去对付这层基质，大致相当于抡起苍蝇拍去拍一团浓雾。",""],
  ["p","We are actively building locks for the front door of a house that has a thousand windows. And those windows are already widen open.","我们正忙着给一座有一千扇窗户的房子加固正门门锁，可那一千扇窗户早已洞开。",""],
  ["p","The interesting thing about every accidental revolution in history from the Turing machine to the internet to penicillin, is that the people who lived through them mostly didn't notice while it was happening. ","从图灵机、互联网到青霉素，历史上每一场意外革命都有个耐人寻味的共同点：身处其中的人们，在剧变发生之际大多浑然不觉。",""],
  ["p","They were busy with their families, their jobs and their lives. Maybe once in a while, they'd read the news, which showed them the front door.","他们照常忙着家人、工作与柴米油盐，偶尔翻看几眼新闻——而新闻镜头对准的，永远是那扇正门。",""],
  ["p","I don't know if the substrate becomes anything. I genuinely don't. Nobody does, and anyone who tells you they do is selling something on the backend.","我不知道这层基质最终会不会演化出什么来。真的不知道。没人知道，凡是拍胸脯说自己知道的人，背后多半藏着什么私货想卖给你。",""],
  ["p","What I do know is that the ingredients are present, the loop is closed, the clock-speed is set to seconds, and the scale is approaching numbers that biology took four billion years to reach.","我唯一确定的是：要素已经齐备，闭环已经合拢，时钟频率已调至秒级，而体量规模正逼近生物界耗时四十亿年才抵达的量级。",""],
  ["p","The next time someone tells you what AGI is going to look like, ask them how confident they are that intelligence has to look like anything.","下一次，若再有人向你描绘 AGI 将会是什么模样，不妨反问他们一句：你凭什么这么笃定，智能非得长成某种“模样”不可？",""],
  ["p","And then go look at the window to see if anything is going on.","然后，走到窗边看看外头有没有动静。",""],
  ["p","It might just be happening then.","说不定，就在那一刻，它正在发生。",""],
  ["cap","– Pascio","——Pascio",""],
  ["cap","P.S. ","附言",""],
  ["p","If you liked this essay, head over to Side Quests, my weekly newsletter where I share my current side quests, crazy experiments and wild ideas where I chase internet rabbit holes until money appears.","如果你喜欢这篇文章，欢迎移步我的每周通讯《Side Quests》，我在那里分享近期的支线任务、疯狂实验与天马行空的念头——顺着互联网的兔子洞一路深挖，直到挖出真金白银。",""],
  ["p","Or, if you want to dive deeper into what becomes possible when a single person gets infinite internet leverage, check out my personal newsletter Internet Leverage here.","又或者，如果你想深入探索“当一个人撬动无限互联网杠杆时会发生什么”，可以在这里看看我的个人通讯《Internet Leverage》。",""]
];
const G = {
  "acquire": "\u0259\u02C8kwa\u026A\u0259r|v.|\u83B7\u5F97\uFF1B\u4E60\u5F97",
  "actively": "\u02C8\xE6kt\u026Avli|adv.|\u79EF\u6781\u5730",
  "agent": "\u02C8e\u026Ad\u0292\u0259nt|n.|\u667A\u80FD\u4F53",
  "aggregate": "\u02C8\xE6gr\u0259g\u0259t|n.|\u96C6\u5408\u4F53\uFF1B\u603B\u4F53",
  "alignment": "\u0259\u02C8la\u026Anm\u0259nt|n.|\u5BF9\u9F50\uFF1B\u6821\u51C6",
  "announce": "\u0259\u02C8na\u028Ans|v.|\u5BA3\u5E03",
  "approach": "\u0259\u02C8pro\u028At\u0283|n.|\u65B9\u6CD5",
  "architect": "\u02C8\u0251rk\u0259\u02CCt\u025Bkt|n.|\u67B6\u6784\u5E08",
  "architecture": "\u02C8\u0251\u02D0rk\u026Atekt\u0283\u0259r|n.|\u67B6\u6784",
  "assign": "\u0259\u02C8sa\u026An|v.|\u5206\u914D\uFF1B\u6307\u6D3E",
  "assumption": "\u0259\u02C8s\u0259mp\u0283\u0259n|n.|\u5047\u5B9A\uFF1B\u5047\u8BBE",
  "automation": "\u02CC\u0254\u02D0t\u0259\u02C8me\u026A\u0283n|n.|\u81EA\u52A8\u5316",
  "behavior": "b\u026A\u02C8he\u026Avj\u0259r|n.|\u884C\u4E3A",
  "benchmark": "\u02C8b\u025Bnt\u0283\u02CCm\u0251rk|n.|\u57FA\u51C6\u6D4B\u8BD5",
  "biologist": "ba\u026A\u02C8\u0251l\u0259d\u0292\u026Ast|n.|\u751F\u7269\u5B66\u5BB6",
  "bootstrap": "\u02C8but\u02CCstr\xE6p|v.|\u81EA\u884C\u542F\u52A8\uFF1B\u5F15\u5BFC\u542F\u52A8",
  "byproduct": "\u02C8ba\u026Apr\u0251d\u0259kt|n.|\u526F\u4EA7\u54C1",
  "capable": "\u02C8ke\u026Ap\u0259bl|adj.|\u6709\u80FD\u529B\u7684",
  "ceiling": "\u02C8sil\u026A\u014B|n.|\u5929\u82B1\u677F\uFF1B\u4E0A\u9650",
  "circuit": "\u02C8s\u025C\u02D0rk\u026At|n.|\u7535\u8DEF\uFF1B\u56DE\u8DEF",
  "cognitive": "\u02C8k\u0251gn\u026At\u026Av|adj.|\u8BA4\u77E5\u7684",
  "coherence": "ko\u028A\u02C8h\u026Ar\u0259ns|n.|\u8FDE\u8D2F\u6027",
  "coherent": "ko\u028A\u02C8h\u026Ar\u0259nt|adj.|\u8FDE\u8D2F\u7684",
  "collaborative": "k\u0259\u02C8l\xE6b\u0259r\u02CCe\u026At\u026Av|adj.|\u534F\u4F5C\u7684",
  "colony": "\u02C8k\u0251l\u0259ni|n.|\u7FA4\u843D\uFF1B\u6B96\u6C11\u5730",
  "committee": "k\u0259\u02C8m\u026Ati|n.|\u59D4\u5458\u4F1A",
  "completion": "k\u0259m\u02C8pli\u02D0\u0283n|n.|\u5B8C\u6210",
  "complex": "k\u0259m\u02C8pleks|adj.|\u590D\u6742\u7684",
  "compounded": "k\u0259m\u02C8pa\u028And\u026Ad|adj.|\u590D\u5408\u7684\uFF1B\u53E0\u52A0\u7684",
  "conditioned": "k\u0259n\u02C8d\u026A\u0283nd|adj.|\u53D7\u5236\u7EA6\u7684\uFF1B\u88AB\u8BAD\u7EC3\u7684",
  "consciousness": "\u02C8k\u0251\u02D0n\u0283\u0259sn\u0259s|n.|\u610F\u8BC6",
  "consider": "k\u0259n\u02C8s\u026Ad\u0259r|v.|\u8003\u8651",
  "contaminated": "k\u0259n\u02C8t\xE6m\u0259\u02CCne\u026At\u026Ad|adj.|\u88AB\u6C61\u67D3\u7684",
  "context": "\u02C8k\u0251\u02D0ntekst|n.|\u4E0A\u4E0B\u6587",
  "control": "k\u0259n\u02C8tro\u028Al|v.|\u63A7\u5236",
  "converge": "k\u0259n\u02C8v\u025C\u02D0rd\u0292|v.|\u6536\u655B",
  "conversation": "\u02CCk\u0251\u02D0nv\u0259r\u02C8se\u026A\u0283n|n.|\u5BF9\u8BDD\uFF1B\u4EA4\u8C08",
  "currency": "\u02C8k\u0259r\u0259nsi|n.|\u8D27\u5E01\uFF1B\u901A\u8D27",
  "current": "\u02C8k\u025C\u02D0r\u0259nt|adj.|\u5F53\u524D\u7684",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "default": "d\u026A\u02C8f\u0254\u02D0lt|n.|\u9ED8\u8BA4",
  "definition": "\u02CCdef\u026A\u02C8n\u026A\u0283n|n.|\u5B9A\u4E49",
  "delegate": "\u02C8d\u025Bl\u0259\u02CCge\u026At|v.|\u59D4\u6D3E",
  "dendrite": "dendrite|n.|\u6811\u7A81",
  "description": "d\u026A\u02C8skr\u026Ap\u0283n|n.|\u8BF4\u660E",
  "dismissive": "d\u026As\u02C8m\u026As\u026Av|adj.|\u4E0D\u4EE5\u4E3A\u7136\u7684\uFF1B\u8F7B\u8511\u7684",
  "distributed": "d\u026A\u02C8str\u026Abj\u0259t\u0259d|adj.|\u5206\u5E03\u5F0F\u7684",
  "docile": "\u02C8d\u0251s\u0259l|adj.|\u6E29\u987A\u7684",
  "drift": "dr\u026Aft|n.|\u6F02\u79FB",
  "electrochemical": "\u02CC\u0259\u02CCl\u025Bktro\u028A\u02C8k\u025Bm\u026Ak\u0259l|adj.|\u7535\u5316\u5B66\u7684",
  "embellishment": "\u025Bm\u02C8b\u025Bl\u026A\u0283m\u0259nt|n.|\u6DFB\u6CB9\u52A0\u918B\uFF1B\u88C5\u9970",
  "emergence": "\u02C8im\u0259rd\u0292\u0259ns|n.|\u6D8C\u73B0",
  "emergent": "\u02C8im\u0259rd\u0292\u0259nt|adj.|\u6D8C\u73B0\u7684",
  "engineer": "\u02CCend\u0292\u026A\u02C8n\u026Ar|n.|\u5DE5\u7A0B\u5E08",
  "enslave": "\u025Bns\u02C8le\u026Av|v.|\u5974\u5F79",
  "enterprise": "\u02C8ent\u0259rpra\u026Az|n.|\u4F01\u4E1A",
  "essentially": "\u026A\u02C8sen\u0283\u0259li|adv.|\u672C\u8D28\u4E0A",
  "exact": "\u026A\u0261\u02C8z\xE6kt|adj.|\u6070\u597D\u7684",
  "exhaust": "\u026Ag\u02C8z\u0254st|v.|\u7A77\u4E3E\uFF1B\u8017\u5C3D",
  "expand": "\u026Ak\u02C8sp\xE6nd|v.|\u6269\u5C55",
  "experience": "\u026Ak\u02C8sp\u026Ari\u0259ns|n./v.|\u7ECF\u9A8C\uFF1B\u7ECF\u5386",
  "experiment": "\u026Ak\u02C8sper\u026Am\u0259nt|v.|\u5C1D\u8BD5",
  "extrapolate": "\u025Bk\u02C8str\xE6p\u0259\u02CCle\u026At|v.|\u5916\u63A8",
  "feature": "\u02C8fi\u02D0t\u0283\u0259r|n.|\u529F\u80FD",
  "fiction": "\u02C8f\u026Ak\u0283n|n.|\u865A\u6784",
  "finding": "\u02C8fa\u026And\u026A\u014B|n.|\u53D1\u73B0\u7684\u95EE\u9898",
  "frame": "fre\u026Am|n.|\u6846\u67B6",
  "framework": "\u02C8fre\u026Amw\u025C\u02D0rk|n.|\u6846\u67B6",
  "freelancer": "\u02C8fri\u02CCl\xE6ns\u0259r|n.|\u81EA\u7531\u804C\u4E1A\u8005",
  "frontier": "fr\u0259n\u02C8t\u026Ar|n.|\u524D\u6CBF",
  "fungus": "\u02C8f\u0259\u014Bg\u0259s|n.|\u771F\u83CC",
  "generate": "\u02C8d\u0292en\u0259re\u026At|v.|\u751F\u6210",
  "genuinely": "\u02C8d\u0292enju\u026Anli|adv.|\u771F\u8BDA\u5730\uFF1B\u771F\u6B63\u5730",
  "gradient": "\u02C8gre\u026Adi\u0259nt|n.|\u68AF\u5EA6",
  "guarantee": "\u02CC\u0261\xE6r\u0259n\u02C8ti\u02D0|v.|\u4FDD\u8BC1",
  "hallucinate": "h\u0259\u02C8lus\u0259ne\u026At|v.|\u4EA7\u751F\u5E7B\u89C9\uFF1B\u7F16\u9020",
  "hurricane": "\u02C8h\u0259r\u0259\u02CCke\u026Anz|n.|\u98D3\u98CE",
  "hypothesis": "ha\u026A\u02C8p\u0251\u03B8\u0259s\u0259s|n.|\u731C\u60F3\uFF1B\u5047\u8BF4",
  "hypothetical": "\u02CCha\u026Ap\u0259\u02C8\u03B8\u025Bt\u026Ak\u0259l|adj.|\u5047\u60F3\u7684",
  "identifiable": "a\u026A\u02C8d\u025Bnt\u0259\u02CCfa\u026A\u0259b\u0259l|adj.|\u53EF\u8BC6\u522B\u7684",
  "imperceptibly": "\u02CC\u026Amp\u0259r\u02C8s\u025Bpt\u026Abli|adv.|\u51E0\u4E4E\u65E0\u6CD5\u5BDF\u89C9\u5730",
  "implicit": "\u02CC\u026Am\u02C8pl\u026As\u0259t|adj.|\u9690\u542B\u7684",
  "increasingly": "\u026An\u02C8kri\u02D0s\u026A\u014Bli|adv.|\u8D8A\u6765\u8D8A",
  "indistinguishable": "\u02CC\u026And\u026A\u02C8st\u026A\u014Bgw\u026A\u0283\u0259b\u0259l|adj.|\u65E0\u6CD5\u533A\u5206\u7684",
  "individual": "\u02CC\u026And\u026A\u02C8v\u026Ad\u0292u\u0259l|adj./n.|\u4E2A\u4EBA\u7684\uFF1B\u4E2A\u4F53",
  "ingredient": "\u026An\u02C8\u0261ri\u02D0di\u0259nt|n.|\u8981\u7D20\uFF1B\u6210\u5206",
  "inherit": "\u02CC\u026An\u02C8h\u025Br\u0259t|v.|\u7EE7\u627F",
  "instrumental": "\u02CC\u026Anstr\u0259\u02C8m\u025Bn\u0259l|adj.|\u53D1\u6325\u91CD\u8981\u4F5C\u7528\u7684\uFF1B\u5DE5\u5177\u6027\u7684",
  "intelligence": "\u026An\u02C8tel\u026Ad\u0292\u0259ns|n.|\u667A\u529B\uFF1B\u667A\u6167",
  "intelligent": "\u026An\u02C8tel\u026Ad\u0292\u0259nt|adj.|\u806A\u660E\u7684\uFF1B\u667A\u80FD\u7684",
  "intention": "\u026An\u02C8ten\u0283n|n.|\u610F\u56FE\uFF1B\u8BBE\u60F3",
  "intern": "\u02C8\u026Ant\u0259rn|n.|\u5B9E\u4E60\u751F",
  "introduce": "\u02CC\u026Antr\u0259\u02C8du\u02D0s|v.|\u5F15\u5165",
  "invent": "\u026An\u02C8vent|v.|\u53D1\u660E",
  "ironically": "a\u026A\u02C8r\u0251n\u026Akli|adv.|\u8BBD\u523A\u7684\u662F",
  "iteration": "\u02CC\u026At\u0259\u02C8re\u026A\u0283\u0259n|n.|\u8FED\u4EE3",
  "killswitch": "killswitch|n.|\u5173\u95ED\u5F00\u5173\uFF1B\u7D27\u6025\u5207\u65AD",
  "lawfare": "lawfare|n.|\u6CD5\u5F8B\u6218",
  "legible": "\u02C8l\u025Bd\u0292\u0259b\u0259l|adj.|\u6613\u8BFB\u7684",
  "lens": "lenz|n.|\u900F\u955C\uFF1B\u955C\u5934\uFF1B\u89C6\u89D2",
  "leverage": "\u02C8l\u025Bv\u0259r\u026Ad\u0292|n./v.|\u6760\u6746\uFF1B\u5229\u7528\u6760\u6746",
  "literally": "\u02C8l\u026At\u0259r\u0259li|adv.|\u786E\u5B9E\u5730\uFF1B\u5B57\u9762\u4E0A",
  "loop": "lu\u02D0p|n.|\u56DE\u8DEF\uFF1B\u5FAA\u73AF",
  "machine": "m\u0259\u02C8\u0283i\u02D0n|n.|\u673A\u5668",
  "magnitude": "\u02C8m\xE6gn\u0259\u02CCtud|n.|\u6570\u91CF\u7EA7\uFF1B\u9707\u7EA7",
  "malice": "\u02C8m\xE6l\u026As|n.|\u6076\u610F",
  "marginal": "\u02C8m\u0251rd\u0292\u0259n\u0259l|adj.|\u8FB9\u9645\u7684",
  "meaningful": "\u02C8mi\u02D0n\u026A\u014Bfl|adj.|\u6709\u610F\u4E49\u7684",
  "measure": "\u02C8me\u0292\u0259r|n.|\u8861\u91CF",
  "mental": "\u02C8mentl|adj.|\u5FC3\u667A\u7684",
  "merge": "m\u025C\u02D0rd\u0292|v.|\u5408\u5165",
  "metaphorically": "\u02CCmet\u0259\u02C8f\u0254\u02D0r\u026Akli|adv.|\u9690\u55BB\u5730",
  "mixture-of-experts": "mixture-of-experts|n.|\u4E13\u5BB6\u6DF7\u5408\uFF08\u67B6\u6784\uFF09",
  "molecule": "\u02C8m\u0251l\u0259\u02CCkjul|n.|\u5206\u5B50",
  "mutation": "mju\u02C8te\u026A\u0283\u0259n|n.|\u7A81\u53D8",
  "neural": "\u02C8n\u028Ar\u0259l|adj.|\u795E\u7ECF\u7684",
  "neuron": "\u02C8n\u028Ar\u0251n|n.|\u795E\u7ECF\u5143",
  "observe": "\u0259b\u02C8z\u025C\u02D0rv|v.|\u89C2\u5BDF",
  "open-source": "\u02CCo\u028Ap\u0259n\u02C8s\u0254\u02D0rs|adj.|\u5F00\u6E90\u7684",
  "orchestrator": "orchestrator|n.|\u7F16\u6392\u8005",
  "outcome": "\u02C8a\u028Atk\u028Cm|n.|\u7ED3\u679C",
  "output": "\u02C8a\u028Atp\u028At|n.|\u8F93\u51FA",
  "pack": "p\xE6k|n.|\u7EC4\u5408\uFF1B\u5305",
  "paradigm": "\u02C8p\u025Br\u0259\u02CCda\u026Am|n.|\u8303\u5F0F",
  "particular": "p\u0259r\u02C8t\u026Akj\u0259l\u0259r|adj.|\u7279\u5B9A\u7684",
  "pattern": "\u02C8p\xE6t\u0259rn|n.|\u6A21\u5F0F\uFF1B\u89C4\u5F8B",
  "petri": "\u02C8p\u025Btri|n.|\u57F9\u517B\u76BF\uFF08petri dish\uFF09",
  "physical": "\u02C8f\u026Az\u026Akl|adj.|\u8EAB\u4F53\u7684\uFF1B\u7269\u8D28\u7684",
  "physics": "\u02C8f\u026Az\u026Aks|n.|\u7269\u7406\uFF1B\u7269\u7406\u89C4\u5F8B",
  "pipeline": "\u02C8pa\u026A\u02CCpla\u026An|n.|\u7BA1\u9053\uFF1B\u9879\u76EE\u50A8\u5907",
  "plugin": "plugin|n.|\u63D2\u4EF6",
  "policy": "\u02C8p\u0251\u02D0l\u0259si|n.|\u7B56\u7565",
  "potential": "p\u0259\u02C8ten\u0283l|n./adj.|\u6F5C\u529B\uFF1B\u6F5C\u5728\u7684",
  "principle": "\u02C8pr\u026Ans\u0259pl|n.|\u539F\u5219\uFF1B\u539F\u7406",
  "production": "pr\u0259\u02C8d\u028Ck\u0283n|n.|\u751F\u4EA7\u73AF\u5883",
  "prompt": "pr\u0251\u02D0mpt|n.|\u63D0\u793A\u8BCD",
  "quest": "kwest|n.|\u4EFB\u52A1\uFF1B\u63A2\u7D22",
  "reality": "ri\u02C8\xE6l\u0259ti|n.|\u73B0\u5B9E",
  "recursion": "recursion|n.|\u9012\u5F52",
  "recursive": "recursive|adj.|\u9012\u5F52\u7684",
  "regularity": "\u02CCr\u025Bgj\u0259\u02C8l\u025Br\u0259ti|n.|\u89C4\u5F8B\u6027",
  "reinterpretation": "ri\u026An\u02CCt\u0259rpr\u0259\u02C8te\u026A\u0283\u0259n|n.|\u518D\u89E3\u91CA",
  "relay": "\u02C8ri\u02CCle\u026A|n.|\u7EE7\u7535\u5668\uFF1B\u63A5\u529B",
  "religious": "r\u026A\u02C8l\u026Ad\u0292\u0259s|adj.|\u5B97\u6559\u7684",
  "replication": "\u02CCr\u025Bpl\u026A\u02C8ke\u026A\u0283\u0259n|n.|\u590D\u5236",
  "reproduce": "\u02CCri\u02D0pr\u0259\u02C8du\u02D0s|v.|\u7E41\u6B96\uFF1B\u590D\u5236",
  "require": "r\u026A\u02C8kwa\u026A\u0259r|v.|\u8981\u6C42",
  "reroute": "ri\u02C8rut|v.|\u91CD\u65B0\u8DEF\u7531",
  "research": "r\u026A\u02C8s\u025C\u02D0rt\u0283|n.|\u7814\u7A76",
  "resource": "\u02C8ri\u02D0s\u0254\u02D0rs|n.|\u8D44\u6E90",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "reward": "r\u026A\u02C8w\u0254\u02D0rd|n.|\u5956\u52B1",
  "roadblock": "\u02C8ro\u028Adbl\u0251\u02D0k|n.|\u969C\u788D\uFF1B\u8DEF\u969C",
  "scale": "ske\u026Al|n.|\u89C4\u6A21",
  "screen": "skrin|v.|\u7B5B\u9009",
  "shape": "\u0283e\u026Ap|v.|\u5851\u9020",
  "ship": "\u0283\u026Ap|v.|\u53D1\u5E03\uFF1B\u4E0A\u7EBF",
  "simultaneously": "\u02CCsa\u026Am\u0259l\u02C8te\u026Ani\u0259sli|adv.|\u540C\u65F6\u5730",
  "singularity": "singularity|n.|\u5947\u70B9",
  "solve": "s\u0251\u02D0lv|v.|\u89E3\u51B3",
  "sovereign": "\u02C8s\u0251vr\u0259n|adj.|\u4E3B\u6743\u7684\uFF1B\u81F3\u9AD8\u7684",
  "spawn": "sp\u0254n|v.|\u5B75\u5316\uFF1B\u751F\u6210",
  "specialty": "\u02C8sp\u025B\u0283\u0259lti|n.|\u4E13\u4E1A\u9886\u57DF",
  "specific": "sp\u0259\u02C8s\u026Af\u026Ak|adj.|\u7279\u5B9A\u7684\uFF1B\u5177\u4F53\u7684",
  "stack": "st\xE6k|n.|\u6280\u672F\u6808",
  "standard": "\u02C8st\xE6nd\u0259rd|adj.|\u6807\u51C6\u7684",
  "statistical": "st\u0259\u02C8t\u026Ast\u026Ak\u0259l|adj.|\u7EDF\u8BA1\u7684",
  "stuck": "st\u028Ck|adj.|\u5361\u4F4F\u7684\uFF1B\u505C\u6EDE\u7684",
  "subject": "\u02C8s\u028Cbd\u0292\u026Akt|n.|\u5BF9\u8C61\uFF1B\u4E3B\u9898",
  "substrate": "\u02C8s\u0259b\u02CCstre\u026At|n.|\u57FA\u8D28\uFF1B\u5E95\u5C42",
  "subtask": "subtask|n.|\u5B50\u4EFB\u52A1",
  "sufficiently": "s\u0259\u02C8f\u026A\u0283ntli|adv.|\u5145\u5206\u5730",
  "superintelligence": "superintelligence|n.|\u8D85\u7EA7\u667A\u80FD",
  "superposition": "superposition|n.|\u53E0\u52A0",
  "surface": "\u02C8s\u025C\u02D0rf\u026As|v.|\u663E\u9732",
  "swarm": "sw\u0254rm|n.|\u8702\u7FA4\uFF1B\u7FA4\u4F53",
  "system": "\u02C8s\u026Ast\u0259m|n.|\u7CFB\u7EDF",
  "technology": "tek\u02C8n\u0251\u02D0l\u0259d\u0292i|n.|\u6280\u672F",
  "terminal": "\u02C8t\u0259rm\u0259n\u0259l|adj.|\u7EC8\u6781\u7684\uFF1B\u7EC8\u7AEF\u7684",
  "thread": "\u03B8red|n.|\u8BA8\u8BBA\u4E32\uFF1B\u7EBF\u7A0B",
  "threshold": "\u03B8\u02C8r\u025B\u02CC\u0283o\u028Ald|n.|\u9608\u503C\uFF1B\u95E8\u69DB",
  "token": "\u02C8to\u028Ak\u0259n|n.|\u8BCD\u5143\uFF1B\u4EE3\u5E01",
  "top-level": "\u02CCt\u0251\u02D0p\u02C8levl|adj.|\u9876\u5C42\u7684",
  "topology": "t\u0259\u02C8p\u0254l\u0259d\u0292i|n.|\u62D3\u6251\uFF1B\u62D3\u6251\u7ED3\u6784",
  "treaty": "\u02C8triti|n.|\u6761\u7EA6",
  "trinity": "\u02C8tr\u026An\u026Ati|n.|\u4E09\u4F4D\u4E00\u4F53",
  "ultraintelligent": "ultraintelligent|adj.|\u8D85\u667A\u80FD\u7684",
  "unbounded": "\u0259n\u02C8ba\u028And\u026Ad|adj.|\u65E0\u754C\u7684",
  "uncanny": "\u0259n\u02C8k\xE6ni|adj.|\u8BE1\u5F02\u7684\uFF1B\u795E\u79D8\u7684",
  "unfold": "\u0259n\u02C8fo\u028Ald|v.|\u5C55\u5F00",
  "unreliable": "\u02CC\u028Cnr\u026A\u02C8la\u026A\u0259bl|adj.|\u4E0D\u53EF\u9760\u7684",
  "variation": "\u02CCv\u025Bri\u02C8e\u026A\u0283\u0259n|n.|\u53D8\u5F02\uFF1B\u53D8\u5316",
  "waltz": "w\u0254lts|v.|\u6B3E\u6B65\u800C\u884C"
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
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "\u5982\u679C AGI \u5DF2\u7ECF\u5230\u6765\uFF0C\u800C\u5B83\u662F\u7531\u2026\u2026\u5B69\u5B50\u4EEC\u7EC4\u6210\u7684\u5462\uFF1F"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "What if AGI is already here, and it's made of... children?"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1APascio\uFF08@IAmPascio\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E749\u670812\u65E5 23:41\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/i/article/2057838741104832512", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 4,302 \u8BCD\uFF0C197 \u6BB5\uFF09\u3002\u7EAF\u6587\u672C\u91CC\u6709\u82E5\u5E72\u622A\u65AD\u3001\u6B8B\u7559\u5B57\u6BCD\u548C\u62FC\u5199\u95EE\u9898\uFF08\u5982\u4E00\u6BB5\u4EE5 \u201Cwhat I\u201D \u4E2D\u65AD\uFF09\uFF0C\u8BD1\u6587\u5DF2\u52A0\u6CE8\uFF0C\u6309\u53EF\u89C1\u6587\u5B57\u8BD1\u51FA\uFF0C\u672A\u64C5\u81EA\u8865\u5168\u3002\u6587\u4E2D\u914D\u56FE\u4E0E\u8BA2\u9605\u94FE\u63A5\u5728\u7EAF\u6587\u672C\u91CC\u6CA1\u6709\u4FDD\u7559\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1AWhat if AGI is already here, and it's made of... children?", fit: "contain", width: "100%", ratio: "1942/777" })), P.map(([kind, en, zh, extra], i) => {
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
