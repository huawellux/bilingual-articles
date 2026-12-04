
const P = [
  ["p","Back in the day, critical thinking was taught as approaching new info with humble curiosity and a healthy dose of skepticism - take in different views, form your own opinion. Still true, but increasingly, nothing in my day-to-day forces critical thinking on me now that so much of my work runs through agents. For the engineers and product people who have fully bought into agentic workflows (running multiple sessions in parallel and expecting the models to improve), I'm here to say: I'm a big fan of these tools. I'm not writing this to advocate for less agentic workflows.","过去我们学到的批判性思维，是指带着谦逊的好奇心与适度的怀疑去面对新信息——兼听不同观点，形成独立判断。这至今依然成立。但如今我的大量工作都交由智能体流转，日常工作中已经越来越少有什么会倒逼我做批判性思考了。对于那些已经全盘拥抱智能体工作流的工程师和产品人（同时并行多个会话，并期待模型持续进化），我想先说一句：我本人也是这些工具的忠实拥趸。我写这篇文章，绝不是为了劝大家少用智能体工作流。",""],
  ["p","My goal is to help you maintain critical thinking in a world where it's easy to offload anything to an agent.","我的目的，是在这样一个随时可以把任何事都丢给智能体的世界里，帮你守住自己的批判性思维。",""],
  ["p","In the past, most of our cognitive and aesthetic processing happened in the space between question and answer. That space is now measured in seconds. The more you use agentic workflows, the more difficult it becomes (though not in the way I think people expected): as the models improve, the percentage of obvious errors is lower. Many (most?) outputs will be well-written and mostly correct, but they won't demand a second look.","过去，我们的绝大多数认知加工与审美判断，都发生在“提出问题”到“得出答案”之间的留白里。而如今，这段间隙已被压缩到以秒计。你越常使用智能体工作流，保持批判性思维就越困难——只是难的方式恐怕出乎大多数人的意料：随着模型越来越强，明显错误的占比越来越低。许多（甚至绝大多数？）产出写得流畅工整、大体正确，却根本不会迫使你再多看一眼。",""],
  ["p","Even if you are running many agents at a time, you still only have one pair of eyes on the outputs.","就算你同时开着一堆智能体干活，盯着产出把关的，终究只有你这一双眼睛。",""],
  ["p","You have to build critical thinking into your day, because by default nothing will do it for you.","你必须主动把批判性思维嵌入日常工作，因为在默认状态下，没有任何机制会替你做到这一点。",""],
  ["p","Part of the reason it's hard to self-correct for this is that agentic workflows are pleasant. Getting fast, pleasant, often-correct answers is refreshing in a busy day, but that's also why it's easy to relax your vigilance.","这种习惯之所以难以自我纠偏，部分原因在于智能体工作流的体验实在太惬意了。在忙碌的一天里，能迅速拿到令人舒心、且往往正确的答案，确实让人倍感畅快；但恰恰也是这份顺畅，最容易让人放松警惕。",""],
  ["h","Offloading, deferral and surrender","卸载、让渡与投降",""],
  ["p","When discussing this with people, I describe it as a spectrum:","和别人聊起这件事时，我常把它描绘成一条连续的谱系：",""],
  ["p","At the top: cognitive offloading, the act of delegating tasks to the AI, but maintaining ownership of the result. I do this all day. You should, too. In the middle: deferral, where the output of the tool becomes your new input; the result has ceased to be a hypothesis. At the bottom: cognitive surrender - the AI's output quietly becomes your own, you feel no need to check it.","最上端是“认知卸载”：把具体任务委派给 AI，但仍保留对结果的所有权。我整天都在这么干，你也应该如此。中间是“让渡”：工具的产出直接成了你的新输入，它给出的结果不再只是一个待验证的假说。最下端则是“认知投降”：AI 的产出悄然变成了你自己的观点，你甚至觉得毫无核查的必要。",""],
  ["p","Cognitive surrender is a term coined by Steven Shaw and Gideon Nave at Wharton. It fits neatly what I've been seeing: as trust (or laziness) increases, people drift down the spectrum. The transition is rarely observed, because the steps are each gradual and seem reasonable. You read the last answer well, so you skim the next one. You just scan the skeleton of the one after that. Then you get asked about a line and can't explain it, even with your agent's help.","“认知投降”这一概念由沃顿商学院的史蒂文·肖（Steven Shaw）和吉迪恩·纳夫（Gideon Nave）提出，恰好精准概括了我一直以来的观察：随着信任（或是惰性）的累积，人们会不知不觉沿着这条谱系一路下滑。这个过程极难察觉，因为每一步都是循序渐进的，且看似合情合理。上一次的回答你读得很仔细，下一次便只匆匆略读；再下一次，就只扫一眼大纲框架。直到某天有人指着其中一行问你，你却答不上来——哪怕让智能体帮忙也解释不清。",""],
  ["p","That's cognitive surrender. It's how cognitive debt accumulates. It's usually discovered when you try to apply a mental model of the system and it doesn't exist. Margaret-Anne Storey has written about how this shows up in teams as an eroding understanding of a shared system theory. I've written about the code equivalent, comprehension debt (a term coined by Jeremy Twei). In the moment, it's completely invisible. The codebase looks pristine and the tests pass. It doesn't become obvious until you have to make a change to the system and realize that nobody understands it anymore. The same applies when you've read the table of contents of a strategy doc or spec and signed off on it.","这就是认知投降，认知债务也正是这样一点点累积起来的。你往往要等到想调用对系统的心智模型、却发现脑中空空如也时，才会惊觉它的存在。玛格丽特-安妮·斯托里（Margaret-Anne Storey）曾撰文指出，这种现象在团队中表现为成员对共享系统理论的理解不断流失。我也写过它在代码层面的对应物——“理解债务”（comprehension debt，这一术语由 Jeremy Twei 提出）。在当下，它完全无迹可寻：代码库看起来一尘不染，测试也全部通过。直到必须动手修改系统时，问题才会浮出水面——你猛然意识到，已经没人真正懂它了。只看了一眼战略文档或规格说明书的目录就签字放行，也是同样的道理。",""],
  ["p","To be clear, I'm not advocating for the impossible. It's impossible to maintain the full mental model of a large modern codebase. The Claude Code team has said publicly that they rebuild understanding on demand: when they need to understand a part, they ask Claude to explain that slice, rather than holding the full model in their heads. As I've written about before, this sort of debt is more recoverable than most engineers expect. You don't need to maintain the full model as long as you can rebuild it locally as needed. You just need to know what you don't have.","需要说明的是，我并不是在鼓吹不切实际的要求。要在脑中维系一个大型现代代码库的完整心智模型，本就不可能。Claude Code 团队曾公开表示，他们采用的是“按需重建理解”的做法：需要搞懂哪一部分，就让 Claude 专门讲解那一块，而不是把整套模型硬装在脑子里。正如我此前写过的，这类债务比大多数工程师想象的更容易补救。你不必时刻维持全局模型，只要能在需要时就地重建局部理解就行——前提是，你得清楚自己到底缺了哪一块。",""],
  ["p","Where the stakes are low, feel free to delegate entirely. When you can't explain the answer to a question, even by way of your agent, you've ceded ownership. ","在风险很低的事情上，尽管放心全权委派。但如果你连借助智能体都无法把答案解释清楚，那就意味着你已经交出了所有权。",""],
  ["p","This isn't always a problem, either. Just recently, I was recording a course and had to select one out of three similarly-rated hotels to use as a recording location. I didn't have time to manually review all the reviews, so I delegated the decision to an AI. It worked, and I'd do the same thing again. However, I wouldn't do that when deciding how to invest our money, how to advise our kids on their careers, or at work: what we should build, what changes affect what users, whether it's safe to ship. Take the handoff where being wrong is cheap, keep the reasoning where others will have to deal with the consequences.","这倒也并非总是坏事。就在前阵子，我要录制一门课程，得从三家评分相近的酒店里挑一家作录制场地。我没工夫逐条翻看评论，索性把决定权交给了 AI。结果很管用，以后遇到类似情况我还会照做。但换作决定如何打理家庭投资、给孩子提职业建议，或是在工作中判断该做什么、哪些改动会影响哪些用户、现在发布是否安全——我就绝不会这么做。犯错代价低的事情，大可放心交棒；后果须由他人承担的事情，推理过程必须留在自己手里。",""],
  ["h","The questions I ask myself","我常问自己的问题",""],
  ["p","When I didn't know what I thought, I'd usually go back to a basic list of questions like these: How do I know that I'm working on the right problem? How do I know that I'm solving it the right way? Is there evidence that supports my conclusion? How do I know that I'm finished? Most times, this is just who, what, where, why, when and how. When written out, it looks absurdly child-like, but it forces you to think in terms of categories that you'd otherwise ignore. These days, it's too easy to simply skip all of this and ask your agent what it thinks you should do. These are the new versions of these questions that I ask myself now.","每当理不清自己的想法时，我通常会退回到一张最基础的问题清单：我怎么确定自己在解决对的问题？我怎么确定自己用的是对的方法？有没有证据支撑我的结论？我又怎么判断事情已经做完了？多数时候，这不过就是“谁、什么、哪里、为什么、何时、如何”。白纸黑字写下来，显得幼稚得可笑，却能倒逼你顾及那些平时容易忽略的思考维度。可如今，人们实在太容易跳过这一切，直接去问智能体该怎么做。下面这些，就是我现在问自己的新版问题。",""],
  ["h3","Did I formulate a hypothesis before asking? Before I run an agent on any non-trivial task, I write down, even just in my head, what I think the answer might be. It's OK if it's a bad guess. You're always welcome to change your mind in light of new information. Once you've read a well-written response, though, it's hard to imagine any other possibility. If you have no guidance whatsoever, ask for what Thariq Shihipar calls a blind spot pass: give the model what you know and have it find your unknown unknowns.","提问前，我先提出假说了吗？在把任何稍具分量的任务交给智能体之前，我都会先写下——哪怕只是在心里默想一遍——自己预期的答案可能是什么。猜错也没关系，有了新信息，随时可以推翻重来。可一旦先读了模型写得滴水不漏的回答，你就很难再跳出来想象别的可能了。如果实在毫无头绪，不妨请模型做一次 Thariq Shihipar 所说的“盲点排查”：把你已知的信息交给它，让它帮你找出那些“未知的未知”。",""],
  ["h3","Am I asking it to help me think or to offload thinking from me? Both are OK, as long as you know which one you're doing.","我是让它辅助我思考，还是把思考整个卸给它？两者都可以，只要你清楚自己当下在做的是哪一种。",""],
  ["h3","What would have to be true for this to be wrong? Then go find out. A model's self-assessment of confidence is much less valuable than an actual test you can perform, so give it one.","满足什么条件时，这个结论会是错的？然后亲自去查证。模型对自身置信度的自评，远不如一项你能实际执行的测试有价值，所以直接拿测试去验它。",""],
  ["h3","Have I heard the counter argument from a different angle? When I've taken a hard stance on something that's somewhat open-ended, I'll ask more than one model to argue the opposite side, then review the output and form my own opinion. This takes longer, but I end up knowing much more about the subject.","我听过换个角度的反方意见吗？每当我对一个尚有讨论空间的问题持强硬立场时，都会让不止一个模型站在对立面去反驳，再仔细审读它们的论据，形成自己的判断。这样做确实更花时间，但最终我对这个议题的理解会深厚得多。",""],
  ["h3","Would I bet on this in front of the person who has to maintain it? This applies to code and to anything else that you're delivering. I believe that this is the bar for answerability.","当着日后要接手维护的人的面，我敢不敢为它押注？这不仅适用于代码，也适用于你交付的一切成果。在我看来，这就是问责的底线。",""],
  ["h3","What am I no longer practicing? Maybe it's some of the routine debugging. I'm OK with letting some of that go, but I want it to be intentional.","哪些技能我已经不再亲手操练了？也许是一些例行调试。放掉其中一部分我完全可以接受，但这种取舍必须是有意识的选择。",""],
  ["h","Verification as a habit","让验证成为习惯",""],
  ["p","I've been writing a lot about verification lately because I believe that the bottleneck has shifted from coding to being sure you're right. When you give an agent the means to verify what it's doing, whether that be by way of end-to-end tests, property tests, or by way of actual app interactions, it can make a change, run the verification test, read the output, and attempt again all before you've looked at anything. This is what Boris Cherny calls \"give Claude a way to verify its work\" and I believe that this is one of the most critical components of achieving great results. Rather than reading every line, you'll be building these loops and reviewing the evidence.","近来我写了不少关于验证的文章，因为我相信，如今的瓶颈已经从“把代码写出来”转移到了“确信自己做对了”。只要你为智能体配好验证手段——无论是端到端测试、属性测试，还是真实的应用交互——它就能在你介入查看之前，自行完成修改、运行测试、读取结果并再次尝试。这就是鲍里斯·彻尼（Boris Cherny）所说的“给 Claude 一种验证自己工作的方式”，在我看来，这也是拿到出色成果最核心的一环。你不再需要逐行细读代码，而是去搭建这些验证闭环，然后审查它交出的证据。",""],
  ["p","You can also surrender verification. \"Is there evidence that supports my conclusion?\" becomes \"Did the check turn green?\" Agents make it so cheap to create tests that you'll see a lot of green, and you could have a passing test that doesn't catch a broken feature. If the test is written with the same mistake as the feature, it'll pass. And a green check only conveys one property. It's too easy to imagine it covers everything.","不过，验证本身也可能沦为“认知投降”的对象。“有没有证据支撑我的结论？”很容易退化成“检查变绿了吗？”智能体把编写测试的成本压得极低，于是你会看到满屏绿灯；但测试通过，未必就能拦住已经坏掉的功能。如果测试本身就带着和功能一样的错误，它照样会顺利通过。况且，一个绿色对勾只说明了某一项特性成立，我们却太容易误以为它覆盖了全部。",""],
  ["p","When a check goes green, ask what it proved. Then ask what it didn't.","每当一项检查亮起绿灯，先问它证明了什么，再问它没能证明什么。",""],
  ["lead","Define \"verified\" upfront, because post-facto, you'll rationalize any outcome. ","事先界定好什么才算“已验证”，因为事后你会把任何结果都合理化。",""],
  ["p","The finish line for agent work should be something tangible: a test passing, a screenshot, a log or trace. This ensures that the criteria for finishing the work is factual, and not up for interpretation (and surrender) based on something like \"it looks like it's done.\" When you receive a finish notification from an agent, before you look at the summary, first review the code snippet of the command executed and its output.","智能体工作的终点，应当落脚在实打实的产出上：一项通过的测试、一张截图、一段日志或追踪记录。这样一来，完工标准就建立在事实之上，而不会沦为凭一句“看起来差不多了”就能随意解读（继而交出判断权）的模糊地带。当你收到智能体的完工通知时，先别急着看摘要，先去核查它实际执行的命令片段以及对应的输出结果。",""],
  ["p","Claude Code can also self-critique (via a subagent in a fresh context) its own work as a sanity check, and it's worth baking that into the loop so it runs every time, not just when you remember. I still ask at the end \"Did I miss anything?\" That sounds silly, but so often, when I finish some complex feature work using a frontier model, look at it, review it, and then ask, \"Did I miss anything?\" It will then come back with two or three more things. That's why I always ask.","Claude Code 还能通过新上下文里的子智能体对自己的产出做自我批判，充当一次基本合理性检查。这一步值得直接写进工作闭环，让它每次自动执行，而不是等你想起来才跑。而我自己在收尾时，依然习惯追问一句：“我还漏掉了什么吗？”这话听着或许有些傻气，但很多时候，哪怕我用前沿模型做完一个复杂功能、亲自看过也审查过了，只要再补问这一句，它往往还能拎出两三个遗漏点。正因如此，我次次必问。",""],
  ["p","None of this needs to be the norm, of course; knowing when to go deep is a skill. My favorite rule of thumb from our write-up on how the Claude Code team does code review is: \"If you can't say what the checks would miss, ask for a real review rather than a quick approval.\"","当然，这些做法不必事事奉为常态；懂得何时该深挖，本身就是一门功力。在关于 Claude Code 团队如何做代码审查的那篇文章里，我最喜欢的一条经验法则是：“如果你说不出这套检查可能会漏掉什么，那就申请一次真正的代码审查，别急着草草放行。”",""],
  ["p","This applies beyond code as well. If an agent has synthesized fifty customer calls for you, or a competitive analysis, check a couple of the source documents to make sure the summary is accurate. Check a number that your recommendation depends on to make sure it's being calculated correctly.","这条原则同样适用于代码之外的工作。如果智能体替你梳理了五十通客户通话，或是整理了一份竞品分析，不妨抽查几份原始材料，核实摘要是否准确；也核对一下支撑你建议的某个关键数字，确认它的计算无误。",""],
  ["p","Agents have made verification cheap to set up. What's difficult for you is knowing what good verification looks like.","智能体大幅降低了搭建验证机制的成本。真正考验你的，是知道“好的验证”究竟该长什么样。",""],
  ["h","Actually paying attention to what's generated","真正留心它生成了什么",""],
  ["p","Say an agent gives you a 600-line PR. You roughly look at the structure. You don't read every line. The variable names look reasonable and the tests pass, so you approve it. But somewhere in the middle there's a subtle ordering change in a transaction boundary, or a flipped default on an edge case you never thought about. You did review it, I guess, but only for what you already knew you'd find.","假设智能体交给你一个 600 行的 PR。你粗略扫了眼结构，没逐行细读；变量命名看着挺合理，测试也都过了，于是随手点了批准。可偏偏在代码中间某处，事务边界里的执行顺序悄悄变了，或者某个你压根没想到的边界条件下，默认值被反了过来。你说自己确实审过了——或许吧，但你只审了那些你本来就预料会看到的东西。",""],
  ["p","Writing code and reviewing it are different skills, and there's a point where reviewing turns into rubber stamping. So read the diff as if the AI didn't write it, and then look past the diff at what the agent decided. Over a long session it makes a lot of small decisions for you: the defaults, what's out of scope, which requirement it reinterprets when two of them clash.","写代码和审代码本就是两套不同的本事，而审查一旦过了某个临界点，就会退化成走过场式的盖章放行。因此，读 diff 时不妨忘掉它是 AI 写的，随后再跳出 diff 本身，去追问智能体究竟替你做了哪些决策。在一次漫长的会话里，它会默默替你拍板许多细节：选什么默认值、把什么划到范围之外、两条需求相互冲突时又重新解读了哪一条。",""],
  ["p","You won't see any of that in a summary that says everything went well, so ask it to list the decisions and assumptions it made. Then quiz yourself. Pick a few lines at random and ask, what about this line? What about that one? For a document, close it and try to write out the main argument from memory. Some have a habit I like for long sessions: have Claude write a report on the change, and then give you a quiz at the bottom, where the rule is \"I only merge after I pass the quiz perfectly.\"","在一份报喜称“一切顺利”的摘要里，你根本看不到这些隐性取舍。所以，让它把做过的所有决策和假设逐条列出来，然后再考考自己：随机挑几行代码，自问这一行是干什么的？那一行又是为何？如果是文档，就合上屏幕，试着凭记忆写出核心论点。有些人在长会话里养成了一个我很欣赏的习惯：让 Claude 针对本次变更写一份报告，并在文末附上一套小测验，同时立下规矩——“测验满分通过，我才合并代码。”",""],
  ["p","Understand what you're shipping well enough to defend it. Because at some point, someone could ask.","对你即将交付的东西，务必理解到能理直气壮为之辩护的程度——因为迟早会有人来追问。",""],
  ["p","Agents can also guard your attention. For example, I have an open source project that receives a lot of pull requests. I'll use agents to help determine what's incoming, what's contrary to our guidelines, and where my attention is likely required. I rarely let the agents self-determine this, but they can narrow it down to where I should focus my attention, and then I can actually think about whether these changes are solving the right problem in the right way.","智能体同样可以替你守护注意力。比方说，我维护着一个经常收到大量 PR 的开源项目。我会用智能体帮忙梳理新提交的内容：判断进来的是什么、哪些违背了项目规范、哪些地方可能需要我重点关注。我很少让智能体自行拍板，但它们能帮我把范围收窄到最需要聚焦的地方，让我真正沉下心来思考：这些改动究竟是不是在用正确的方式解决正确的问题。",""],
  ["p","Then there's volume, and you have to be honest with yourself about it. I've called this the orchestration tax. It's the gap between what your agents generate and what you'd feel comfortable putting your name on. If finished work is piling up faster than you can get through it, another session won't help until you've fixed that: tighten the checks so less of it needs you, or slow down.","此外还有产出规模的问题，你必须对此保持诚实。我称之为“编排税”——也就是智能体的产出量，与你能心安理得署上自己名字的成果之间的落差。如果完工待审的任务越积越多，速度已经超过你的消化能力，再多开一个会话也无济于事。你得先把这个缺口堵上：要么收紧自动化检查，减少需要你人工介入的环节；要么干脆放慢节奏。",""],
  ["lead","When you're producing more than you can stand behind, you're no longer reviewing. You're hoping.","当你的产出超出了自己能兜底的范围，你其实已经不在审查了——你只是在祈祷好运。",""],
  ["h","Quality in, quality out","输入的质量，决定输出的质量",""],
  ["p","The human mental model is still involved, but instead of in the middle, it's at the front and end. You're putting your energy into the front-end of the task description and context, as well as the back-end of reviewing the output. This is why good input is so important to the quality of output, and I view good prompting as a critical thinking skill.","人类的心智模型并未退场，只是从中间执行环节移到了首尾两端：你把精力倾注在前端的任务描述与上下文搭建上，以及后端对产出的审查把关上。正因如此，优质输入对产出质量才至关重要，我也把写好提示词视为一种实打实的批判性思维能力。",""],
  ["p","Historically, if you made a non-specific request, someone would challenge it, and you might realize, \"Oh wait, I actually didn't figure this out.\" An agent often won't stop you there. It fills in what you left out and hands back something that looks done, even though the idea behind it is still fuzzy. I've written about this as intent debt, the implicit goals, constraints and rationale that may exist in artifacts you didn't write. Unlike other kinds of debt, nobody else can fix this one for you. The intent has to come from you.","过去，你若提了个含糊其辞的需求，总会有人当面追问质疑，你便会恍然大悟：“等等，我其实还没想明白。”可智能体往往不会在此时拦住你。它会顺手补齐你漏掉的空白，交回一份乍看已完工的成果，尽管它背后的构想依然模糊不清。我曾撰文将其称为“意图债务”——在那些并非由你亲手写就的产物背后，暗藏着无数隐性的目标、约束与考量。与其他债务不同，这笔债没人能替你偿还，意图只能源自你自己。",""],
  ["p","Your prompt is a reflection of your understanding of the problem, and if you can't express it clearly, it may not be clear in your own mind.","提示词就是你对问题理解深度的镜子；如果你连写都写不清楚，往往说明你自己心里也还没理顺。",""],
  ["p","Write your own request brief in your own words before you ask for help. Describe the audience, out-of-scope items, and the definition of done. When your second round of corrections hasn't got you there, stop tweaking and rewrite your prompt.","开口求助前，先用自己的话拟一份需求简报，写明目标受众、不纳入范围的事项，以及“完成”的标准。如果修补了两轮仍达不到预期，别再小打小闹地打补丁了，停下来重写提示词。",""],
  ["p","You can have the agent help you with this too. I like the distinction Andy Clark makes between delegating to an AI system and collaborating with it. In the latter case, you're in a virtuous cycle of mutual amplification: your prompts sharpen your output, sharpen your next prompt and sharpen your mental model of the problem. If it's not clear, ask the agent to interview you about what it doesn't understand. If you close the session having refined your own mental model, that's a sign of success.","这件事同样可以让智能体协助你。我很赞同安迪·克拉克（Andy Clark）对“向 AI 委派任务”与“与 AI 深度协作”所做的区分。在后一种模式里，双方会进入相互增益的良性循环：你的提示词让产出更精准，产出又反过来打磨你的下一轮提问，进而让你对问题的心智模型愈发清晰。如果思路尚不明确，不妨让智能体就它没听懂的地方反向访谈你。如果一轮会话结束后，连你自己脑中的心智模型都变得更透彻了，那就是成功的标志。",""],
  ["p","Also be careful about the input. It's easy for each agent to just pass the previous agent's summary into its context, and before long the third agent hasn't read the original document.","此外，还要警惕输入链路失真。接力协作时，每个智能体都很容易只把上一个智能体的摘要塞进自己的上下文，没传几棒，到第三个智能体时，它压根就没读过原始文档了。",""],
  ["p","You also need your own standards for output. I've played around with AI in lots of different creative mediums, and most of it never gets shown because it doesn't meet my standards. Things are all coming out nicely formatted and confident, so polish is no longer a useful signal.","对产出，你还得有自己的一套标准。我在各种创意媒介里都折腾过 AI，但绝大多数成品从未公开露面，只因它们过不了我这一关。如今 AI 吐出的东西个个排版考究、语气笃定，“看起来很精致”早已不再是可靠的品质信号。",""],
  ["p","AI may have made it faster to produce, but if I wouldn't feel comfortable attributing the output to myself, I won't output it.","AI 或许大幅加快了生产速度，但只要我没法心安理得地署上自己的名字，这份产出我就绝不会发出去。",""],
  ["p","When something doesn't meet your standards, note why in shared config, a hook or a test so that it doesn't happen again. That's how taste compounds, and noting why something didn't make the cut is good practice on its own.","一旦有产出未达标准，就把原因沉淀进共享配置、钩子或测试用例里，避免同类问题重演。品味正是这样产生复利效应的——况且，把“为什么没过关”记录下来，这件事本身就是个好习惯。",""],
  ["h","\"But the models will be better at this than me\"","“可模型以后会比我更擅长这些”",""],
  ["p","If you're as bullish on the future of this space as many people around me are, you've probably had this thought for a couple of sections. In a year or two, the model will be able to detect what I'd be able to detect, so why bother maintaining the skill?","如果你像我身边的许多人一样，对这个领域的未来极度乐观，前面读这几节时，脑子里大概早已冒出过这个念头：再过一两年，我能查出来的问题模型全都能查出来，那我还费劲维持这项技能干什么？",""],
  ["p","You may be right on a lot of that detection, and I've been arguing for increasingly pushing detection to agents myself. But here's why I think it still matters: at the end of the day, someone is responsible for what ships. Regardless of how much AI helped, a human has to take responsibility.","在很多问题检测环节上，你说得或许没错，我自己也一直主张把越来越多的检测工作交给智能体。但我之所以认为人的判断力依然不可或缺，理由很简单：归根结底，总得有人为上线的成果担责。不管 AI 帮了多大忙，最终拍板担责的只能是人。",""],
  ["p","The question of how much to trust an agent for any given task is itself a judgment call. Part of staying calibrated is reviewing the work, because what the models get wrong keeps changing. Anthropic's own research on its engineers and researchers calls out the trap as the paradox of supervision: \"supervising Claude requires the very coding skills that may atrophy from AI overuse.\"","面对一项具体任务，究竟该在多大程度上信任智能体，这件事本身就是一种判断。而保持这种判断力的校准，离不开亲手审查产出——因为模型容易出错的地方一直在变。Anthropic 针对自家工程师与研究员展开的一项研究，把这种困境命名为“监督悖论”：“监督 Claude 所需的，恰恰是那些可能因过度使用 AI 而萎缩的编码技能。”",""],
  ["p","These are some of the things that matter most to me and that a better model won't solve: what are you building, why is it worth it, who does it impact and what are you willing to sacrifice? Those are all questions you need to answer. An agent can be helpful in working them through, and I would like it to be, but ultimately they're still yours.","在我看来，以下这些是最核心、也绝非更强的模型就能代劳的问题：你究竟在做什么？为什么值得做？它会影响到谁？你又愿意为此舍弃什么？这些问题都必须由你亲自作答。智能体可以帮你把思路推演清楚——我也乐见它发挥作用——但说到底，这些仍是属于你的问题。",""],
  ["lead","You may offload the work and much of the auditing, but not the accountability.","你可以把具体执行和大部分核查卸载出去，但责任卸载不掉。",""],
  ["h","Practices for the everyday","融入日常的实践",""],
  ["p","You don't need to do all this rigorously. Just plug in what works for your workflow.","你不必把下面每一条都奉为圭臬，挑出契合自己工作流的做法嵌进去即可。",""],
  ["p","Once a week, write a bit of code without an agent, or do one real thing that would suck if you forgot how to do it. (I've called this a calibration exercise, but I don't mean it as a moral one.) Once a month, write down what you've stopped doing and decide which of those you're okay not doing. One question from an old blog post of mine remains as valid as ever: How lost would you be if AI didn't exist?","每周抽出一次时间，脱离智能体亲手写点代码，或者完成一件“一旦生疏就会很糟糕”的实际工作。（我把这称为“校准练习”，并不带任何道德说教的意味。）每月盘点一次，写下自己已经不再亲手做的事，再明确决定哪些可以放心放手。我早年一篇博客里提过的问题，放到今天依然掷地有声：如果 AI 突然消失，你会手足无措到什么程度？",""],
  ["p","If something is above your comprehension, go learn it. If I'm writing and I run into a phrase I haven't seen before, I could Google a one-line explanation and include it. I prefer to do a little research to properly understand it, so I can see where it fits.","遇到超出自己理解范围的东西，就踏踏实实去学。比如写作时碰上个陌生词组，我大可以随手搜一行释义就往文章里塞；但我更愿意花点工夫做些功课，真正把它吃透，弄明白它究竟适合用在什么语境里。",""],
  ["p","Checking the machine properly is real work, and pretending otherwise is how teams end up not doing it. It isn't free, so schedule it as a line item and you'll actually get it done.","认真核查机器的产出，本身就是一份实打实的工作；假装它不费工夫，团队最终就会彻底把它抛在脑后。审查是有成本的，把它当成正式事项排进日程，你才能真正落到实处。",""],
  ["p","Skills that you stop exercising are going to go away, and probably faster than you might guess. Keep doing the ones you're not willing to let go.","不再操练的技能终会退化，而且流失的速度多半比你想象得更快。那些你不愿失去的本领，就请继续亲手练下去。",""],
  ["h","What to bring with you","值得带走的要点",""],
  ["p","Be intentional. An agent can quiz you, interview you and show you its evidence, but only if you set that up. So set it up.","保持刻意与自觉。智能体可以考你、反向访谈你、向你亮出证据，前提是你主动把这些机制搭好。所以，去搭好它。",""],
  ["p","Be honest about your place on the spectrum. If you can't explain the answer, even with an agent's help, you've surrendered it.","诚实面对自己正处在这条谱系的哪一端。如果连借助智能体都讲不清答案的来龙去脉，你就已经交械投降了。",""],
  ["p","Have a hypothesis. Formulate one before asking, even if it's bad.","先立假说。提问之前先形成自己的预判，哪怕猜得很离谱。",""],
  ["p","A green check means one thing. What did it check? What did it not check?","一个绿色对勾只代表一件事：它验证了什么？又漏掉了什么？",""],
  ["p","Look for evidence. Read what it ran and what it returned before reading the summary.","紧盯证据。先看它跑了什么命令、返回了什么结果，再看它写的摘要。",""],
  ["p","Read to know what decisions it made. What did it decide for you?","带着找决策的眼光去读。它到底替你拍了哪些板？",""],
  ["p","Craft your prompt. How you write what you prompt shows how much you understood the problem.","用心打磨提示词。你怎么写提示词，直接反映出你对问题的理解有多深。",""],
  ["p","Set a bar, and stick to it. If you wouldn't put your name on it, it doesn't go out.","立下标准，并严守底线。只要你不愿署上自己的名字，就绝不放行。",""],
  ["p","Keep yourself in the game by manually applying the skills that matter. One thing you could do: Before you ask, write down what you think will happen, and after the agent is done, write down one thing it didn't check. Let me know if that changes the way you read the output. Think independently. Ask better questions. Take responsibility for the outcome.","亲手运用那些真正关键的技能，让自己始终置身局中。你可以立刻试一件小事：提问前，先写下你预计会发生什么；智能体完工后，再记下一件它没检查到的事。如果这改变了你审视产出的方式，欢迎告诉我。独立思考，提出更好的问题，为最终结果负起责任。",""]
];
const G = {
  "absurdly": "\u0259b\u02C8s\u0259rdli|adv.|\u8352\u8C2C\u5730",
  "accountability": "\u0259\u02C8ka\u028Ant\u0259\u02CCb\u026Al\u026Ati|n.|\u95EE\u8D23",
  "achieve": "\u0259\u02C8t\u0283i\u02D0v|v.|\u5B9E\u73B0\uFF1B\u8FBE\u5230",
  "aesthetic": "\u025Bs\u02C8\u03B8\u025Bt\u026Ak|adj./n.|\u5BA1\u7F8E\u7684\uFF1B\u5BA1\u7F8E",
  "agent": "\u02C8e\u026Ad\u0292\u0259nt|n.|\u667A\u80FD\u4F53",
  "agentic": "agentic|adj.|\u6709\u884C\u52A8\u529B\u7684\uFF1B\u667A\u80FD\u4F53\u7684",
  "amplification": "\u02CC\xE6mpl\u0259f\u0259\u02C8ke\u026A\u0283\u0259n|n.|\u653E\u5927",
  "answerability": "answerability|n.|\u53EF\u95EE\u8D23\u6027",
  "approach": "\u0259\u02C8pro\u028At\u0283|n.|\u65B9\u6CD5",
  "approval": "\u0259\u02C8pru\u02D0vl|n.|\u6279\u51C6",
  "artifact": "\u02C8\u0251\u02D0rt\u026Af\xE6kt|n.|\u4EA7\u7269",
  "assumption": "\u0259\u02C8s\u0259mp\u0283\u0259n|n.|\u5047\u5B9A\uFF1B\u5047\u8BBE",
  "atrophy": "\u02C8\xE6tr\u0259fi|v./n.|\u840E\u7F29",
  "attempt": "\u0259\u02C8tempt|v./n.|\u5C1D\u8BD5\uFF1B\u4F01\u56FE",
  "audience": "\u02C8\u0254di\u0259ns|n.|\u53D7\u4F17\uFF1B\u89C2\u4F17",
  "auditing": "\u02C8\u0251d\u0259t\u026A\u014B|n.|\u5BA1\u8BA1",
  "bottleneck": "\u02C8b\u0251\u02D0tlnek|n.|\u74F6\u9888",
  "boundary": "\u02C8ba\u028Andri|n.|\u8FB9\u754C",
  "broken": "\u02C8bro\u028Ak\u0259n|adj.|\u635F\u574F\u7684\uFF1B\u51FA\u6545\u969C\u7684",
  "bullish": "\u02C8b\u028Al\u026A\u0283|adj.|\u770B\u597D\u7684\uFF1B\u770B\u6DA8\u7684",
  "calibrate": "\u02C8k\xE6l\u0259\u02CCbre\u026At|v.|\u6821\u51C6",
  "calibration": "\u02CCk\xE6l\u0259\u02C8bre\u026A\u0283\u0259n|n.|\u6821\u51C6",
  "cede": "sid|v.|\u4EA4\u51FA\uFF1B\u5272\u8BA9",
  "challenge": "\u02C8t\u0283\xE6l\u026And\u0292|n.|\u6311\u6218",
  "cheap": "t\u0283i\u02D0p|adj.|\u6210\u672C\u4F4E\u7684",
  "codebase": "\u02C8ko\u028Adbe\u026As|n.|\u4EE3\u7801\u5E93",
  "cognitive": "\u02C8k\u0251gn\u026At\u026Av|adj.|\u8BA4\u77E5\u7684",
  "competitive": "k\u0259m\u02C8p\u025Bt\u026At\u026Av|adj.|\u7ADE\u4E89\u7684\uFF1B\u7ADE\u54C1\u7684",
  "complex": "k\u0259m\u02C8pleks|adj.|\u590D\u6742\u7684",
  "component": "k\u0259m\u02C8po\u028An\u0259nt|n.|\u7EC4\u6210\u90E8\u5206",
  "compound": "k\u0259m\u02C8pa\u028And|v.|\u590D\u5408\uFF1B\u7D2F\u79EF",
  "comprehension": "\u02CCk\u0251mpri\u02C8h\u025Bn\u0283\u0259n|n.|\u7406\u89E3",
  "config": "k\u0259n\u02C8f\u026A\u0261|n.|\u914D\u7F6E\uFF08configuration \u7684\u7F29\u5199\uFF09",
  "consequence": "\u02C8k\u0251ns\u0259kw\u0259ns|n.|\u540E\u679C",
  "constraint": "k\u0259n\u02C8stre\u026Ant|n.|\u7EA6\u675F\uFF1B\u9650\u5236",
  "context": "\u02C8k\u0251\u02D0ntekst|n.|\u4E0A\u4E0B\u6587",
  "correct": "k\u0259\u02C8rekt|v.|\u7EA0\u6B63",
  "course": "k\u0254\u02D0rs|n.|\u65B9\u5411\uFF1B\u8BFE\u7A0B",
  "curiosity": "\u02CCkj\u028Ari\u02C8\u0251s\u0259ti|n.|\u597D\u5947\u5FC3",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "cycle": "\u02C8sa\u026Akl|n.|\u8F6E\u6B21\uFF1B\u5FAA\u73AF",
  "debugging": "di\u02C8b\u0259g\u026A\u014B|n.|\u8C03\u8BD5",
  "decision": "d\u026A\u02C8s\u026A\u0292n|n.|\u51B3\u7B56\uFF1B\u51B3\u5B9A",
  "default": "d\u026A\u02C8f\u0254\u02D0lt|n.|\u9ED8\u8BA4",
  "defend": "d\u026A\u02C8fend|v.|\u634D\u536B\uFF1B\u8FA9\u62A4",
  "deferral": "d\u026A\u02C8f\u0259r\u0259l|n.|\u8BA9\u6E21\uFF1B\u63A8\u8FDF",
  "define": "d\u026A\u02C8fa\u026An|v.|\u5B9A\u4E49",
  "definition": "\u02CCdef\u026A\u02C8n\u026A\u0283n|n.|\u5B9A\u4E49",
  "delegate": "\u02C8d\u025Bl\u0259\u02CCge\u026At|v.|\u59D4\u6D3E",
  "description": "d\u026A\u02C8skr\u026Ap\u0283n|n.|\u8BF4\u660E",
  "detect": "d\u026A\u02C8tekt|v.|\u53D1\u73B0",
  "determine": "d\u026A\u02C8t\u025C\u02D0rm\u026An|v.|\u5224\u5B9A",
  "diff": "d\u026Af|n.|\u5DEE\u5F02\u5BF9\u6BD4\uFF08diff\uFF09",
  "dose": "do\u028As|n.|\u5242\u91CF",
  "drift": "dr\u026Aft|n.|\u6F02\u79FB",
  "end-to-end": "\u02CCendtu\u02C8end|adj.|\u7AEF\u5230\u7AEF\u7684",
  "engineer": "\u02CCend\u0292\u026A\u02C8n\u026Ar|n.|\u5DE5\u7A0B\u5E08",
  "ensure": "\u026An\u02C8\u0283\u028Ar|v.|\u786E\u4FDD",
  "eroding": "\u026A\u02C8ro\u028Ad\u026A\u014B|adj.|\u6B63\u5728\u4FB5\u8680\u7684",
  "evidence": "\u02C8ev\u026Ad\u0259ns|n.|\u8BC1\u636E",
  "feature": "\u02C8fi\u02D0t\u0283\u0259r|n.|\u529F\u80FD",
  "flip": "fl\u026Ap|v.|\u7FFB\u8F6C",
  "format": "\u02C8f\u0254r\u02CCm\xE6t|n.|\u5F62\u5F0F\uFF1B\u683C\u5F0F",
  "fresh": "fre\u0283|adj.|\u5168\u65B0\u7684\uFF1B\u65B0\u9C9C\u7684",
  "frontier": "fr\u0259n\u02C8t\u026Ar|n.|\u524D\u6CBF",
  "fuzzy": "\u02C8f\u0259zi|adj.|\u6A21\u7CCA\u7684",
  "gap": "\u0261\xE6p|n.|\u7F3A\u53E3\uFF1B\u6F0F\u6D1E\uFF1B\u5DEE\u8DDD",
  "generate": "\u02C8d\u0292en\u0259re\u026At|v.|\u751F\u6210",
  "gradual": "\u02C8gr\xE6d\u0292u\u0259l|adj.|\u6E10\u8FDB\u7684",
  "guard": "\u0261\u0251\u02D0rd|v.|\u5B88\u536B",
  "guideline": "\u02C8\u0261a\u026Adla\u026An|n.|\u89C4\u8303\uFF1B\u6307\u5F15",
  "handoff": "handoff|n.|\u79FB\u4EA4",
  "historical": "h\u026A\u02C8st\u0254\u02D0r\u026Akl|adj.|\u65E2\u5F80\u7684",
  "hook": "h\u028Ak|n.|\u94A9\u5B50\uFF08\u7A0B\u5E8F\uFF09",
  "hypothesis": "ha\u026A\u02C8p\u0251\u03B8\u0259s\u0259s|n.|\u731C\u60F3\uFF1B\u5047\u8BF4",
  "implicit": "\u02CC\u026Am\u02C8pl\u026As\u0259t|adj.|\u9690\u542B\u7684",
  "impossible": "\u026Am\u02C8p\u0251\u02D0s\u0259bl|adj.|\u4E0D\u53EF\u80FD\u7684",
  "incoming": "\u02C8\u026An\u02CCk\u0259m\u026A\u014B|adj.|\u8FDB\u6765\u7684\uFF1B\u5230\u6765\u7684",
  "increasingly": "\u026An\u02C8kri\u02D0s\u026A\u014Bli|adv.|\u8D8A\u6765\u8D8A",
  "intent": "\u026An\u02C8tent|n.|\u610F\u56FE",
  "intentional": "\u026An\u02C8ten\u0283\u0259nl|adj.|\u6709\u610F\u7684",
  "invest": "\u026An\u02C8vest|v.|\u6295\u5165\uFF1B\u6295\u8D44",
  "judgment": "\u02C8d\u0292\u028Cd\u0292m\u0259nt|n.|\u8BC4\u5224\uFF1B\u5224\u65AD",
  "laziness": "\u02C8le\u026Azin\u0259s|n.|\u61D2\u60F0",
  "loop": "lu\u02D0p|n.|\u56DE\u8DEF\uFF1B\u5FAA\u73AF",
  "machine": "m\u0259\u02C8\u0283i\u02D0n|n.|\u673A\u5668",
  "maintain": "me\u026An\u02C8te\u026An|v.|\u7EF4\u6301\uFF1B\u4FDD\u6301",
  "manually": "\u02C8m\xE6nju\u0259li|adv.|\u624B\u52A8\u5730",
  "measure": "\u02C8me\u0292\u0259r|n.|\u8861\u91CF",
  "medium": "\u02C8mi\u02D0di\u0259m|adj.|\u4E2D\u7B49\u7684",
  "mental": "\u02C8mentl|adj.|\u5FC3\u667A\u7684",
  "merge": "m\u025C\u02D0rd\u0292|v.|\u5408\u5165",
  "miss": "m\u026As|v.|\u6F0F\u6389\uFF1B\u9519\u8FC7",
  "multiple": "\u02C8m\u028Clt\u026Apl|adj.|\u591A\u4E2A\u7684",
  "observe": "\u0259b\u02C8z\u025C\u02D0rv|v.|\u89C2\u5BDF",
  "obvious": "\u02C8\u0251\u02D0bvi\u0259s|adj.|\u660E\u663E\u7684",
  "offload": "offload|v.|\u5378\u8F7D\uFF1B\u5378\u4E0B",
  "orchestration": "\u02CC\u0254rk\u0259\u02C8stre\u026A\u0283\u0259n|n.|\u7F16\u6392\uFF1B\u534F\u8C03",
  "outcome": "\u02C8a\u028Atk\u028Cm|n.|\u7ED3\u679C",
  "output": "\u02C8a\u028Atp\u028At|n.|\u8F93\u51FA",
  "ownership": "\u02C8o\u028An\u0259r\u02CC\u0283\u026Ap|n.|\u6240\u6709\u6743",
  "paradox": "\u02C8p\u025Br\u0259\u02CCd\u0251ks|n.|\u6096\u8BBA",
  "parallel": "\u02C8p\xE6r\u0259lel|adv.|\u5E76\u884C\u5730",
  "pile": "pa\u026Al|v.|\u5806\u79EF",
  "pleasant": "\u02C8pl\u025Bz\u0259nt|adj.|\u4EE4\u4EBA\u6109\u5FEB\u7684",
  "polish": "\u02C8p\u0251l\u026A\u0283|n.|\u5149\u9C9C\uFF1B\u6253\u78E8",
  "PR": "\u02CCpi\u02D0\u02C8\u0251\u02D0r|n.|Pull Request\uFF08\u62C9\u53D6\u8BF7\u6C42\uFF09\u7684\u7F29\u5199",
  "practice": "\u02C8pr\xE6kt\u026As|n.|\u5B9E\u8DF5",
  "pretend": "pr\u026A\u02C8tend|v.|\u5047\u88C5",
  "previous": "\u02C8pri\u02D0vi\u0259s|adj.|\u4EE5\u524D\u7684\uFF1B\u5148\u524D\u7684",
  "pristine": "\u02C8pr\u026Astin|adj.|\u4E00\u5C18\u4E0D\u67D3\u7684\uFF1B\u5D2D\u65B0\u7684",
  "processing": "\u02C8pr\u0251s\u025Bs\u026A\u014B|n.|\u52A0\u5DE5\uFF1B\u5904\u7406",
  "prompt": "pr\u0251\u02D0mpt|n.|\u63D0\u793A\u8BCD",
  "property": "\u02C8pr\u0251\u02D0p\u0259rti|n.|\u7279\u6027\uFF1B\u8D22\u4EA7",
  "publicly": "\u02C8p\u028Cbl\u026Akli|adv.|\u516C\u5F00\u5730",
  "quiz": "kw\u026Az|n./v.|\u6D4B\u9A8C\uFF1B\u8003\u95EE",
  "random": "\u02C8r\xE6nd\u0259m|adj.|\u968F\u673A\u7684",
  "rarely": "\u02C8rerli|adv.|\u5F88\u5C11",
  "rationale": "\u02CCr\xE6\u0283\u0259\u02C8n\xE6l|n.|\u7406\u7531\uFF1B\u7406\u636E",
  "realize": "\u02C8ri\u02D0\u0259la\u026Az|v.|\u610F\u8BC6\u5230\uFF1B\u5B9E\u73B0",
  "recoverable": "r\u026A\u02C8k\u0259v\u0259r\u0259b\u0259l|adj.|\u53EF\u633D\u56DE\u7684",
  "relax": "r\u026A\u02C8l\xE6ks|v.|\u653E\u5BBD",
  "remain": "r\u026A\u02C8me\u026An|v.|\u4FDD\u6301\uFF1B\u4ECD\u7136",
  "request": "r\u026A\u02C8kwest|n.|\u8BF7\u6C42",
  "require": "r\u026A\u02C8kwa\u026A\u0259r|v.|\u8981\u6C42",
  "requirement": "r\u026A\u02C8kwa\u026A\u0259rm\u0259nt|n.|\u8981\u6C42",
  "research": "r\u026A\u02C8s\u025C\u02D0rt\u0283|n.|\u7814\u7A76",
  "responsibility": "r\u026A\u02CCsp\u0251\u02D0ns\u0259\u02C8b\u026Al\u0259ti|n.|\u8D23\u4EFB",
  "responsible": "r\u026A\u02C8sp\u0251\u02D0ns\u0259bl|adj.|\u9700\u8D1F\u8D23\u7684",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "rewrite": "\u02C8ri\u02D0ra\u026At|n.|\u91CD\u5199",
  "rigorously": "\u02C8r\u026Ag\u0259r\u0259sli|adv.|\u4E00\u4E1D\u4E0D\u82DF\u5730",
  "round": "ra\u028And|n.|\u8F6E\u6B21",
  "routine": "ru\u02D0\u02C8ti\u02D0n|adj.|\u5E38\u89C4\u7684",
  "sacrifice": "\u02C8s\xE6kr\u026Afa\u026As|v./n.|\u727A\u7272",
  "sanity": "\u02C8s\xE6n\u0259ti|n.|\u5065\u5168\u5FC3\u667A\uFF1B\u6E05\u9192",
  "schedule": "\u02C8sked\u0292u\u02D0l|n./v.|\u65E5\u7A0B\uFF1B\u5B89\u6392",
  "screenshot": "\u02C8skri\u02D0n\u0283\u0251\u02D0t|n.|\u622A\u56FE",
  "session": "\u02C8se\u0283n|n.|\u4F1A\u8BDD",
  "shared": "\u0283erd|adj.|\u5171\u540C\u7684\uFF1B\u5171\u4EAB\u7684",
  "ship": "\u0283\u026Ap|v.|\u53D1\u5E03\uFF1B\u4E0A\u7EBF",
  "skepticism": "\u02C8sk\u025Bpt\u026A\u02CCs\u026Az\u0259m|n.|\u6000\u7591\u6001\u5EA6",
  "solve": "s\u0251\u02D0lv|v.|\u89E3\u51B3",
  "spec": "sp\u025Bk|n.|\u89C4\u683C\uFF1B\u89C4\u683C\u8BF4\u660E\u4E66",
  "spectrum": "\u02C8sp\u025Bktr\u0259m|n.|\u8C31\u7CFB\uFF1B\u8303\u56F4",
  "stake": "ste\u026Ak|n.|\u8D4C\u6CE8\uFF1B\u5229\u5BB3",
  "stance": "st\xE6ns|n.|\u7ACB\u573A",
  "standard": "\u02C8st\xE6nd\u0259rd|adj.|\u6807\u51C6\u7684",
  "strategy": "\u02C8str\xE6t\u0259d\u0292i|n.|\u7B56\u7565",
  "structure": "\u02C8str\u028Ckt\u0283\u0259r|v./n.|\u6784\u5EFA\uFF1B\u7ED3\u6784",
  "subagent": "\u02C8s\u028Cb\u02CCe\u026Ad\u0292\u0259nt|n.|\u5B50\u667A\u80FD\u4F53",
  "subject": "\u02C8s\u028Cbd\u0292\u026Akt|n.|\u5BF9\u8C61\uFF1B\u4E3B\u9898",
  "subtle": "\u02C8s\u0259t\u0259l|adj.|\u7EC6\u5FAE\u7684\uFF1B\u5FAE\u5999\u7684",
  "summary": "\u02C8s\u028Cm\u0259ri|n.|\u6458\u8981",
  "supervision": "\u02CCsup\u0259r\u02C8v\u026A\u0292\u0259n|n.|\u76D1\u7763",
  "surrender": "s\u0259r\u02C8\u025Bnd\u0259r|n./v.|\u6295\u964D\uFF1B\u4EA4\u51FA",
  "synthesize": "\u02C8s\u026An\u03B8\u0259sa\u026Az|v.|\u7EFC\u5408\uFF1B\u6574\u5408",
  "system": "\u02C8s\u026Ast\u0259m|n.|\u7CFB\u7EDF",
  "tax": "t\xE6ks|n.|\u7A0E\uFF1B\u8D1F\u62C5",
  "theory": "\u02C8\u03B8i\u02D0\u0259ri|n.|\u7406\u8BBA",
  "transaction": "tr\xE6n\u02C8z\xE6k\u0283\u0259n|n.|\u4EA4\u6613",
  "ultimately": "\u02C8\u028Clt\u026Am\u0259tli|adv.|\u6700\u7EC8",
  "verification": "\u02CCver\u026Af\u026A\u02C8ke\u026A\u0283n|n.|\u9A8C\u8BC1",
  "verify": "\u02C8ver\u026Afa\u026A|v.|\u6838\u5B9E",
  "vigilance": "\u02C8v\u026Ad\u0292\u0259l\u0259ns|n.|\u8B66\u89C9\uFF1B\u8B66\u60D5",
  "virtuous": "\u02C8v\u0259rt\u0283u\u0259s|adj.|\u826F\u6027\u7684\uFF1B\u54C1\u5FB7\u9AD8\u5C1A\u7684",
  "volume": "\u02C8v\u0251\u02D0lju\u02D0m|n.|\u6570\u91CF",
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
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "\u5F53\u667A\u80FD\u4F53\u6765\u5E72\u6D3B\u65F6\uFF0C\u5982\u4F55\u4FDD\u6301\u6279\u5224\u6027\u601D\u7EF4"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "Critical thinking when agents do the work"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1AAddy Osmani\uFF08@addyosmani\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E7411\u67083\u65E5 15:01\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/i/article/2116367635365695488", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 3,279 \u8BCD\uFF0C72 \u6BB5\uFF09\u3002\u6587\u4E2D\u8D85\u94FE\u63A5\u5728\u7EAF\u6587\u672C\u91CC\u6CA1\u6709\u4FDD\u7559\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1ACritical thinking when agents do the work", fit: "contain", width: "100%", ratio: "3000/1200" })), P.map(([kind, en, zh, extra], i) => {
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
