# 当智能体来干活时，如何保持批判性思维

> **英文原标题**：Critical thinking when agents do the work  
> **来源**：作者：Addy Osmani（@addyosmani） · 发布于 2026年11月3日 15:01（北京时间，UTC+8） · [查看 X 原文](https://x.com/i/article/2116367635365695488)  
> **版本说明**：中文译文已按“信、达、雅”与中文深度阅读习惯全篇 72 段逐段精修，英文原文一字未改。

---

过去我们学到的批判性思维，是指带着谦逊的好奇心与适度的怀疑去面对新信息——兼听不同观点，形成独立判断。这至今依然成立。但如今我的大量工作都交由智能体流转，日常工作中已经越来越少有什么会倒逼我做批判性思考了。对于那些已经全盘拥抱智能体工作流的工程师和产品人（同时并行多个会话，并期待模型持续进化），我想先说一句：我本人也是这些工具的忠实拥趸。我写这篇文章，绝不是为了劝大家少用智能体工作流。

<details><summary>English</summary>

Back in the day, critical thinking was taught as approaching new info with humble curiosity and a healthy dose of skepticism - take in different views, form your own opinion. Still true, but increasingly, nothing in my day-to-day forces critical thinking on me now that so much of my work runs through agents. For the engineers and product people who have fully bought into agentic workflows (running multiple sessions in parallel and expecting the models to improve), I'm here to say: I'm a big fan of these tools. I'm not writing this to advocate for less agentic workflows.

</details>

我的目的，是在这样一个随时可以把任何事都丢给智能体的世界里，帮你守住自己的批判性思维。

<details><summary>English</summary>

My goal is to help you maintain critical thinking in a world where it's easy to offload anything to an agent.

</details>

过去，我们的绝大多数认知加工与审美判断，都发生在“提出问题”到“得出答案”之间的留白里。而如今，这段间隙已被压缩到以秒计。你越常使用智能体工作流，保持批判性思维就越困难——只是难的方式恐怕出乎大多数人的意料：随着模型越来越强，明显错误的占比越来越低。许多（甚至绝大多数？）产出写得流畅工整、大体正确，却根本不会迫使你再多看一眼。

<details><summary>English</summary>

In the past, most of our cognitive and aesthetic processing happened in the space between question and answer. That space is now measured in seconds. The more you use agentic workflows, the more difficult it becomes (though not in the way I think people expected): as the models improve, the percentage of obvious errors is lower. Many (most?) outputs will be well-written and mostly correct, but they won't demand a second look.

</details>

就算你同时开着一堆智能体干活，盯着产出把关的，终究只有你这一双眼睛。

<details><summary>English</summary>

Even if you are running many agents at a time, you still only have one pair of eyes on the outputs.

</details>

你必须主动把批判性思维嵌入日常工作，因为在默认状态下，没有任何机制会替你做到这一点。

<details><summary>English</summary>

You have to build critical thinking into your day, because by default nothing will do it for you.

</details>

这种习惯之所以难以自我纠偏，部分原因在于智能体工作流的体验实在太惬意了。在忙碌的一天里，能迅速拿到令人舒心、且往往正确的答案，确实让人倍感畅快；但恰恰也是这份顺畅，最容易让人放松警惕。

<details><summary>English</summary>

Part of the reason it's hard to self-correct for this is that agentic workflows are pleasant. Getting fast, pleasant, often-correct answers is refreshing in a busy day, but that's also why it's easy to relax your vigilance.

</details>

## 卸载、让渡与投降

*Offloading, deferral and surrender*

和别人聊起这件事时，我常把它描绘成一条连续的谱系：

<details><summary>English</summary>

When discussing this with people, I describe it as a spectrum:

</details>

最上端是“认知卸载”：把具体任务委派给 AI，但仍保留对结果的所有权。我整天都在这么干，你也应该如此。中间是“让渡”：工具的产出直接成了你的新输入，它给出的结果不再只是一个待验证的假说。最下端则是“认知投降”：AI 的产出悄然变成了你自己的观点，你甚至觉得毫无核查的必要。

<details><summary>English</summary>

At the top: cognitive offloading, the act of delegating tasks to the AI, but maintaining ownership of the result. I do this all day. You should, too. In the middle: deferral, where the output of the tool becomes your new input; the result has ceased to be a hypothesis. At the bottom: cognitive surrender - the AI's output quietly becomes your own, you feel no need to check it.

</details>

“认知投降”这一概念由沃顿商学院的史蒂文·肖（Steven Shaw）和吉迪恩·纳夫（Gideon Nave）提出，恰好精准概括了我一直以来的观察：随着信任（或是惰性）的累积，人们会不知不觉沿着这条谱系一路下滑。这个过程极难察觉，因为每一步都是循序渐进的，且看似合情合理。上一次的回答你读得很仔细，下一次便只匆匆略读；再下一次，就只扫一眼大纲框架。直到某天有人指着其中一行问你，你却答不上来——哪怕让智能体帮忙也解释不清。

<details><summary>English</summary>

Cognitive surrender is a term coined by Steven Shaw and Gideon Nave at Wharton. It fits neatly what I've been seeing: as trust (or laziness) increases, people drift down the spectrum. The transition is rarely observed, because the steps are each gradual and seem reasonable. You read the last answer well, so you skim the next one. You just scan the skeleton of the one after that. Then you get asked about a line and can't explain it, even with your agent's help.

</details>

这就是认知投降，认知债务也正是这样一点点累积起来的。你往往要等到想调用对系统的心智模型、却发现脑中空空如也时，才会惊觉它的存在。玛格丽特-安妮·斯托里（Margaret-Anne Storey）曾撰文指出，这种现象在团队中表现为成员对共享系统理论的理解不断流失。我也写过它在代码层面的对应物——“理解债务”（comprehension debt，这一术语由 Jeremy Twei 提出）。在当下，它完全无迹可寻：代码库看起来一尘不染，测试也全部通过。直到必须动手修改系统时，问题才会浮出水面——你猛然意识到，已经没人真正懂它了。只看了一眼战略文档或规格说明书的目录就签字放行，也是同样的道理。

<details><summary>English</summary>

That's cognitive surrender. It's how cognitive debt accumulates. It's usually discovered when you try to apply a mental model of the system and it doesn't exist. Margaret-Anne Storey has written about how this shows up in teams as an eroding understanding of a shared system theory. I've written about the code equivalent, comprehension debt (a term coined by Jeremy Twei). In the moment, it's completely invisible. The codebase looks pristine and the tests pass. It doesn't become obvious until you have to make a change to the system and realize that nobody understands it anymore. The same applies when you've read the table of contents of a strategy doc or spec and signed off on it.

</details>

需要说明的是，我并不是在鼓吹不切实际的要求。要在脑中维系一个大型现代代码库的完整心智模型，本就不可能。Claude Code 团队曾公开表示，他们采用的是“按需重建理解”的做法：需要搞懂哪一部分，就让 Claude 专门讲解那一块，而不是把整套模型硬装在脑子里。正如我此前写过的，这类债务比大多数工程师想象的更容易补救。你不必时刻维持全局模型，只要能在需要时就地重建局部理解就行——前提是，你得清楚自己到底缺了哪一块。

<details><summary>English</summary>

To be clear, I'm not advocating for the impossible. It's impossible to maintain the full mental model of a large modern codebase. The Claude Code team has said publicly that they rebuild understanding on demand: when they need to understand a part, they ask Claude to explain that slice, rather than holding the full model in their heads. As I've written about before, this sort of debt is more recoverable than most engineers expect. You don't need to maintain the full model as long as you can rebuild it locally as needed. You just need to know what you don't have.

</details>

在风险很低的事情上，尽管放心全权委派。但如果你连借助智能体都无法把答案解释清楚，那就意味着你已经交出了所有权。

<details><summary>English</summary>

Where the stakes are low, feel free to delegate entirely. When you can't explain the answer to a question, even by way of your agent, you've ceded ownership. 

</details>

这倒也并非总是坏事。就在前阵子，我要录制一门课程，得从三家评分相近的酒店里挑一家作录制场地。我没工夫逐条翻看评论，索性把决定权交给了 AI。结果很管用，以后遇到类似情况我还会照做。但换作决定如何打理家庭投资、给孩子提职业建议，或是在工作中判断该做什么、哪些改动会影响哪些用户、现在发布是否安全——我就绝不会这么做。犯错代价低的事情，大可放心交棒；后果须由他人承担的事情，推理过程必须留在自己手里。

<details><summary>English</summary>

This isn't always a problem, either. Just recently, I was recording a course and had to select one out of three similarly-rated hotels to use as a recording location. I didn't have time to manually review all the reviews, so I delegated the decision to an AI. It worked, and I'd do the same thing again. However, I wouldn't do that when deciding how to invest our money, how to advise our kids on their careers, or at work: what we should build, what changes affect what users, whether it's safe to ship. Take the handoff where being wrong is cheap, keep the reasoning where others will have to deal with the consequences.

</details>

## 我常问自己的问题

*The questions I ask myself*

每当理不清自己的想法时，我通常会退回到一张最基础的问题清单：我怎么确定自己在解决对的问题？我怎么确定自己用的是对的方法？有没有证据支撑我的结论？我又怎么判断事情已经做完了？多数时候，这不过就是“谁、什么、哪里、为什么、何时、如何”。白纸黑字写下来，显得幼稚得可笑，却能倒逼你顾及那些平时容易忽略的思考维度。可如今，人们实在太容易跳过这一切，直接去问智能体该怎么做。下面这些，就是我现在问自己的新版问题。

<details><summary>English</summary>

When I didn't know what I thought, I'd usually go back to a basic list of questions like these: How do I know that I'm working on the right problem? How do I know that I'm solving it the right way? Is there evidence that supports my conclusion? How do I know that I'm finished? Most times, this is just who, what, where, why, when and how. When written out, it looks absurdly child-like, but it forces you to think in terms of categories that you'd otherwise ignore. These days, it's too easy to simply skip all of this and ask your agent what it thinks you should do. These are the new versions of these questions that I ask myself now.

</details>

### 提问前，我先提出假说了吗？在把任何稍具分量的任务交给智能体之前，我都会先写下——哪怕只是在心里默想一遍——自己预期的答案可能是什么。猜错也没关系，有了新信息，随时可以推翻重来。可一旦先读了模型写得滴水不漏的回答，你就很难再跳出来想象别的可能了。如果实在毫无头绪，不妨请模型做一次 Thariq Shihipar 所说的“盲点排查”：把你已知的信息交给它，让它帮你找出那些“未知的未知”。

*Did I formulate a hypothesis before asking? Before I run an agent on any non-trivial task, I write down, even just in my head, what I think the answer might be. It's OK if it's a bad guess. You're always welcome to change your mind in light of new information. Once you've read a well-written response, though, it's hard to imagine any other possibility. If you have no guidance whatsoever, ask for what Thariq Shihipar calls a blind spot pass: give the model what you know and have it find your unknown unknowns.*

### 我是让它辅助我思考，还是把思考整个卸给它？两者都可以，只要你清楚自己当下在做的是哪一种。

*Am I asking it to help me think or to offload thinking from me? Both are OK, as long as you know which one you're doing.*

### 满足什么条件时，这个结论会是错的？然后亲自去查证。模型对自身置信度的自评，远不如一项你能实际执行的测试有价值，所以直接拿测试去验它。

*What would have to be true for this to be wrong? Then go find out. A model's self-assessment of confidence is much less valuable than an actual test you can perform, so give it one.*

### 我听过换个角度的反方意见吗？每当我对一个尚有讨论空间的问题持强硬立场时，都会让不止一个模型站在对立面去反驳，再仔细审读它们的论据，形成自己的判断。这样做确实更花时间，但最终我对这个议题的理解会深厚得多。

*Have I heard the counter argument from a different angle? When I've taken a hard stance on something that's somewhat open-ended, I'll ask more than one model to argue the opposite side, then review the output and form my own opinion. This takes longer, but I end up knowing much more about the subject.*

### 当着日后要接手维护的人的面，我敢不敢为它押注？这不仅适用于代码，也适用于你交付的一切成果。在我看来，这就是问责的底线。

*Would I bet on this in front of the person who has to maintain it? This applies to code and to anything else that you're delivering. I believe that this is the bar for answerability.*

### 哪些技能我已经不再亲手操练了？也许是一些例行调试。放掉其中一部分我完全可以接受，但这种取舍必须是有意识的选择。

*What am I no longer practicing? Maybe it's some of the routine debugging. I'm OK with letting some of that go, but I want it to be intentional.*

## 让验证成为习惯

*Verification as a habit*

近来我写了不少关于验证的文章，因为我相信，如今的瓶颈已经从“把代码写出来”转移到了“确信自己做对了”。只要你为智能体配好验证手段——无论是端到端测试、属性测试，还是真实的应用交互——它就能在你介入查看之前，自行完成修改、运行测试、读取结果并再次尝试。这就是鲍里斯·彻尼（Boris Cherny）所说的“给 Claude 一种验证自己工作的方式”，在我看来，这也是拿到出色成果最核心的一环。你不再需要逐行细读代码，而是去搭建这些验证闭环，然后审查它交出的证据。

<details><summary>English</summary>

I've been writing a lot about verification lately because I believe that the bottleneck has shifted from coding to being sure you're right. When you give an agent the means to verify what it's doing, whether that be by way of end-to-end tests, property tests, or by way of actual app interactions, it can make a change, run the verification test, read the output, and attempt again all before you've looked at anything. This is what Boris Cherny calls "give Claude a way to verify its work" and I believe that this is one of the most critical components of achieving great results. Rather than reading every line, you'll be building these loops and reviewing the evidence.

</details>

不过，验证本身也可能沦为“认知投降”的对象。“有没有证据支撑我的结论？”很容易退化成“检查变绿了吗？”智能体把编写测试的成本压得极低，于是你会看到满屏绿灯；但测试通过，未必就能拦住已经坏掉的功能。如果测试本身就带着和功能一样的错误，它照样会顺利通过。况且，一个绿色对勾只说明了某一项特性成立，我们却太容易误以为它覆盖了全部。

<details><summary>English</summary>

You can also surrender verification. "Is there evidence that supports my conclusion?" becomes "Did the check turn green?" Agents make it so cheap to create tests that you'll see a lot of green, and you could have a passing test that doesn't catch a broken feature. If the test is written with the same mistake as the feature, it'll pass. And a green check only conveys one property. It's too easy to imagine it covers everything.

</details>

每当一项检查亮起绿灯，先问它证明了什么，再问它没能证明什么。

<details><summary>English</summary>

When a check goes green, ask what it proved. Then ask what it didn't.

</details>

**事先界定好什么才算“已验证”，因为事后你会把任何结果都合理化。**

<details><summary>English</summary>

Define "verified" upfront, because post-facto, you'll rationalize any outcome. 

</details>

智能体工作的终点，应当落脚在实打实的产出上：一项通过的测试、一张截图、一段日志或追踪记录。这样一来，完工标准就建立在事实之上，而不会沦为凭一句“看起来差不多了”就能随意解读（继而交出判断权）的模糊地带。当你收到智能体的完工通知时，先别急着看摘要，先去核查它实际执行的命令片段以及对应的输出结果。

<details><summary>English</summary>

The finish line for agent work should be something tangible: a test passing, a screenshot, a log or trace. This ensures that the criteria for finishing the work is factual, and not up for interpretation (and surrender) based on something like "it looks like it's done." When you receive a finish notification from an agent, before you look at the summary, first review the code snippet of the command executed and its output.

</details>

Claude Code 还能通过新上下文里的子智能体对自己的产出做自我批判，充当一次基本合理性检查。这一步值得直接写进工作闭环，让它每次自动执行，而不是等你想起来才跑。而我自己在收尾时，依然习惯追问一句：“我还漏掉了什么吗？”这话听着或许有些傻气，但很多时候，哪怕我用前沿模型做完一个复杂功能、亲自看过也审查过了，只要再补问这一句，它往往还能拎出两三个遗漏点。正因如此，我次次必问。

<details><summary>English</summary>

Claude Code can also self-critique (via a subagent in a fresh context) its own work as a sanity check, and it's worth baking that into the loop so it runs every time, not just when you remember. I still ask at the end "Did I miss anything?" That sounds silly, but so often, when I finish some complex feature work using a frontier model, look at it, review it, and then ask, "Did I miss anything?" It will then come back with two or three more things. That's why I always ask.

</details>

当然，这些做法不必事事奉为常态；懂得何时该深挖，本身就是一门功力。在关于 Claude Code 团队如何做代码审查的那篇文章里，我最喜欢的一条经验法则是：“如果你说不出这套检查可能会漏掉什么，那就申请一次真正的代码审查，别急着草草放行。”

<details><summary>English</summary>

None of this needs to be the norm, of course; knowing when to go deep is a skill. My favorite rule of thumb from our write-up on how the Claude Code team does code review is: "If you can't say what the checks would miss, ask for a real review rather than a quick approval."

</details>

这条原则同样适用于代码之外的工作。如果智能体替你梳理了五十通客户通话，或是整理了一份竞品分析，不妨抽查几份原始材料，核实摘要是否准确；也核对一下支撑你建议的某个关键数字，确认它的计算无误。

<details><summary>English</summary>

This applies beyond code as well. If an agent has synthesized fifty customer calls for you, or a competitive analysis, check a couple of the source documents to make sure the summary is accurate. Check a number that your recommendation depends on to make sure it's being calculated correctly.

</details>

智能体大幅降低了搭建验证机制的成本。真正考验你的，是知道“好的验证”究竟该长什么样。

<details><summary>English</summary>

Agents have made verification cheap to set up. What's difficult for you is knowing what good verification looks like.

</details>

## 真正留心它生成了什么

*Actually paying attention to what's generated*

假设智能体交给你一个 600 行的 PR。你粗略扫了眼结构，没逐行细读；变量命名看着挺合理，测试也都过了，于是随手点了批准。可偏偏在代码中间某处，事务边界里的执行顺序悄悄变了，或者某个你压根没想到的边界条件下，默认值被反了过来。你说自己确实审过了——或许吧，但你只审了那些你本来就预料会看到的东西。

<details><summary>English</summary>

Say an agent gives you a 600-line PR. You roughly look at the structure. You don't read every line. The variable names look reasonable and the tests pass, so you approve it. But somewhere in the middle there's a subtle ordering change in a transaction boundary, or a flipped default on an edge case you never thought about. You did review it, I guess, but only for what you already knew you'd find.

</details>

写代码和审代码本就是两套不同的本事，而审查一旦过了某个临界点，就会退化成走过场式的盖章放行。因此，读 diff 时不妨忘掉它是 AI 写的，随后再跳出 diff 本身，去追问智能体究竟替你做了哪些决策。在一次漫长的会话里，它会默默替你拍板许多细节：选什么默认值、把什么划到范围之外、两条需求相互冲突时又重新解读了哪一条。

<details><summary>English</summary>

Writing code and reviewing it are different skills, and there's a point where reviewing turns into rubber stamping. So read the diff as if the AI didn't write it, and then look past the diff at what the agent decided. Over a long session it makes a lot of small decisions for you: the defaults, what's out of scope, which requirement it reinterprets when two of them clash.

</details>

在一份报喜称“一切顺利”的摘要里，你根本看不到这些隐性取舍。所以，让它把做过的所有决策和假设逐条列出来，然后再考考自己：随机挑几行代码，自问这一行是干什么的？那一行又是为何？如果是文档，就合上屏幕，试着凭记忆写出核心论点。有些人在长会话里养成了一个我很欣赏的习惯：让 Claude 针对本次变更写一份报告，并在文末附上一套小测验，同时立下规矩——“测验满分通过，我才合并代码。”

<details><summary>English</summary>

You won't see any of that in a summary that says everything went well, so ask it to list the decisions and assumptions it made. Then quiz yourself. Pick a few lines at random and ask, what about this line? What about that one? For a document, close it and try to write out the main argument from memory. Some have a habit I like for long sessions: have Claude write a report on the change, and then give you a quiz at the bottom, where the rule is "I only merge after I pass the quiz perfectly."

</details>

对你即将交付的东西，务必理解到能理直气壮为之辩护的程度——因为迟早会有人来追问。

<details><summary>English</summary>

Understand what you're shipping well enough to defend it. Because at some point, someone could ask.

</details>

智能体同样可以替你守护注意力。比方说，我维护着一个经常收到大量 PR 的开源项目。我会用智能体帮忙梳理新提交的内容：判断进来的是什么、哪些违背了项目规范、哪些地方可能需要我重点关注。我很少让智能体自行拍板，但它们能帮我把范围收窄到最需要聚焦的地方，让我真正沉下心来思考：这些改动究竟是不是在用正确的方式解决正确的问题。

<details><summary>English</summary>

Agents can also guard your attention. For example, I have an open source project that receives a lot of pull requests. I'll use agents to help determine what's incoming, what's contrary to our guidelines, and where my attention is likely required. I rarely let the agents self-determine this, but they can narrow it down to where I should focus my attention, and then I can actually think about whether these changes are solving the right problem in the right way.

</details>

此外还有产出规模的问题，你必须对此保持诚实。我称之为“编排税”——也就是智能体的产出量，与你能心安理得署上自己名字的成果之间的落差。如果完工待审的任务越积越多，速度已经超过你的消化能力，再多开一个会话也无济于事。你得先把这个缺口堵上：要么收紧自动化检查，减少需要你人工介入的环节；要么干脆放慢节奏。

<details><summary>English</summary>

Then there's volume, and you have to be honest with yourself about it. I've called this the orchestration tax. It's the gap between what your agents generate and what you'd feel comfortable putting your name on. If finished work is piling up faster than you can get through it, another session won't help until you've fixed that: tighten the checks so less of it needs you, or slow down.

</details>

**当你的产出超出了自己能兜底的范围，你其实已经不在审查了——你只是在祈祷好运。**

<details><summary>English</summary>

When you're producing more than you can stand behind, you're no longer reviewing. You're hoping.

</details>

## 输入的质量，决定输出的质量

*Quality in, quality out*

人类的心智模型并未退场，只是从中间执行环节移到了首尾两端：你把精力倾注在前端的任务描述与上下文搭建上，以及后端对产出的审查把关上。正因如此，优质输入对产出质量才至关重要，我也把写好提示词视为一种实打实的批判性思维能力。

<details><summary>English</summary>

The human mental model is still involved, but instead of in the middle, it's at the front and end. You're putting your energy into the front-end of the task description and context, as well as the back-end of reviewing the output. This is why good input is so important to the quality of output, and I view good prompting as a critical thinking skill.

</details>

过去，你若提了个含糊其辞的需求，总会有人当面追问质疑，你便会恍然大悟：“等等，我其实还没想明白。”可智能体往往不会在此时拦住你。它会顺手补齐你漏掉的空白，交回一份乍看已完工的成果，尽管它背后的构想依然模糊不清。我曾撰文将其称为“意图债务”——在那些并非由你亲手写就的产物背后，暗藏着无数隐性的目标、约束与考量。与其他债务不同，这笔债没人能替你偿还，意图只能源自你自己。

<details><summary>English</summary>

Historically, if you made a non-specific request, someone would challenge it, and you might realize, "Oh wait, I actually didn't figure this out." An agent often won't stop you there. It fills in what you left out and hands back something that looks done, even though the idea behind it is still fuzzy. I've written about this as intent debt, the implicit goals, constraints and rationale that may exist in artifacts you didn't write. Unlike other kinds of debt, nobody else can fix this one for you. The intent has to come from you.

</details>

提示词就是你对问题理解深度的镜子；如果你连写都写不清楚，往往说明你自己心里也还没理顺。

<details><summary>English</summary>

Your prompt is a reflection of your understanding of the problem, and if you can't express it clearly, it may not be clear in your own mind.

</details>

开口求助前，先用自己的话拟一份需求简报，写明目标受众、不纳入范围的事项，以及“完成”的标准。如果修补了两轮仍达不到预期，别再小打小闹地打补丁了，停下来重写提示词。

<details><summary>English</summary>

Write your own request brief in your own words before you ask for help. Describe the audience, out-of-scope items, and the definition of done. When your second round of corrections hasn't got you there, stop tweaking and rewrite your prompt.

</details>

这件事同样可以让智能体协助你。我很赞同安迪·克拉克（Andy Clark）对“向 AI 委派任务”与“与 AI 深度协作”所做的区分。在后一种模式里，双方会进入相互增益的良性循环：你的提示词让产出更精准，产出又反过来打磨你的下一轮提问，进而让你对问题的心智模型愈发清晰。如果思路尚不明确，不妨让智能体就它没听懂的地方反向访谈你。如果一轮会话结束后，连你自己脑中的心智模型都变得更透彻了，那就是成功的标志。

<details><summary>English</summary>

You can have the agent help you with this too. I like the distinction Andy Clark makes between delegating to an AI system and collaborating with it. In the latter case, you're in a virtuous cycle of mutual amplification: your prompts sharpen your output, sharpen your next prompt and sharpen your mental model of the problem. If it's not clear, ask the agent to interview you about what it doesn't understand. If you close the session having refined your own mental model, that's a sign of success.

</details>

此外，还要警惕输入链路失真。接力协作时，每个智能体都很容易只把上一个智能体的摘要塞进自己的上下文，没传几棒，到第三个智能体时，它压根就没读过原始文档了。

<details><summary>English</summary>

Also be careful about the input. It's easy for each agent to just pass the previous agent's summary into its context, and before long the third agent hasn't read the original document.

</details>

对产出，你还得有自己的一套标准。我在各种创意媒介里都折腾过 AI，但绝大多数成品从未公开露面，只因它们过不了我这一关。如今 AI 吐出的东西个个排版考究、语气笃定，“看起来很精致”早已不再是可靠的品质信号。

<details><summary>English</summary>

You also need your own standards for output. I've played around with AI in lots of different creative mediums, and most of it never gets shown because it doesn't meet my standards. Things are all coming out nicely formatted and confident, so polish is no longer a useful signal.

</details>

AI 或许大幅加快了生产速度，但只要我没法心安理得地署上自己的名字，这份产出我就绝不会发出去。

<details><summary>English</summary>

AI may have made it faster to produce, but if I wouldn't feel comfortable attributing the output to myself, I won't output it.

</details>

一旦有产出未达标准，就把原因沉淀进共享配置、钩子或测试用例里，避免同类问题重演。品味正是这样产生复利效应的——况且，把“为什么没过关”记录下来，这件事本身就是个好习惯。

<details><summary>English</summary>

When something doesn't meet your standards, note why in shared config, a hook or a test so that it doesn't happen again. That's how taste compounds, and noting why something didn't make the cut is good practice on its own.

</details>

## “可模型以后会比我更擅长这些”

*"But the models will be better at this than me"*

如果你像我身边的许多人一样，对这个领域的未来极度乐观，前面读这几节时，脑子里大概早已冒出过这个念头：再过一两年，我能查出来的问题模型全都能查出来，那我还费劲维持这项技能干什么？

<details><summary>English</summary>

If you're as bullish on the future of this space as many people around me are, you've probably had this thought for a couple of sections. In a year or two, the model will be able to detect what I'd be able to detect, so why bother maintaining the skill?

</details>

在很多问题检测环节上，你说得或许没错，我自己也一直主张把越来越多的检测工作交给智能体。但我之所以认为人的判断力依然不可或缺，理由很简单：归根结底，总得有人为上线的成果担责。不管 AI 帮了多大忙，最终拍板担责的只能是人。

<details><summary>English</summary>

You may be right on a lot of that detection, and I've been arguing for increasingly pushing detection to agents myself. But here's why I think it still matters: at the end of the day, someone is responsible for what ships. Regardless of how much AI helped, a human has to take responsibility.

</details>

面对一项具体任务，究竟该在多大程度上信任智能体，这件事本身就是一种判断。而保持这种判断力的校准，离不开亲手审查产出——因为模型容易出错的地方一直在变。Anthropic 针对自家工程师与研究员展开的一项研究，把这种困境命名为“监督悖论”：“监督 Claude 所需的，恰恰是那些可能因过度使用 AI 而萎缩的编码技能。”

<details><summary>English</summary>

The question of how much to trust an agent for any given task is itself a judgment call. Part of staying calibrated is reviewing the work, because what the models get wrong keeps changing. Anthropic's own research on its engineers and researchers calls out the trap as the paradox of supervision: "supervising Claude requires the very coding skills that may atrophy from AI overuse."

</details>

在我看来，以下这些是最核心、也绝非更强的模型就能代劳的问题：你究竟在做什么？为什么值得做？它会影响到谁？你又愿意为此舍弃什么？这些问题都必须由你亲自作答。智能体可以帮你把思路推演清楚——我也乐见它发挥作用——但说到底，这些仍是属于你的问题。

<details><summary>English</summary>

These are some of the things that matter most to me and that a better model won't solve: what are you building, why is it worth it, who does it impact and what are you willing to sacrifice? Those are all questions you need to answer. An agent can be helpful in working them through, and I would like it to be, but ultimately they're still yours.

</details>

**你可以把具体执行和大部分核查卸载出去，但责任卸载不掉。**

<details><summary>English</summary>

You may offload the work and much of the auditing, but not the accountability.

</details>

## 融入日常的实践

*Practices for the everyday*

你不必把下面每一条都奉为圭臬，挑出契合自己工作流的做法嵌进去即可。

<details><summary>English</summary>

You don't need to do all this rigorously. Just plug in what works for your workflow.

</details>

每周抽出一次时间，脱离智能体亲手写点代码，或者完成一件“一旦生疏就会很糟糕”的实际工作。（我把这称为“校准练习”，并不带任何道德说教的意味。）每月盘点一次，写下自己已经不再亲手做的事，再明确决定哪些可以放心放手。我早年一篇博客里提过的问题，放到今天依然掷地有声：如果 AI 突然消失，你会手足无措到什么程度？

<details><summary>English</summary>

Once a week, write a bit of code without an agent, or do one real thing that would suck if you forgot how to do it. (I've called this a calibration exercise, but I don't mean it as a moral one.) Once a month, write down what you've stopped doing and decide which of those you're okay not doing. One question from an old blog post of mine remains as valid as ever: How lost would you be if AI didn't exist?

</details>

遇到超出自己理解范围的东西，就踏踏实实去学。比如写作时碰上个陌生词组，我大可以随手搜一行释义就往文章里塞；但我更愿意花点工夫做些功课，真正把它吃透，弄明白它究竟适合用在什么语境里。

<details><summary>English</summary>

If something is above your comprehension, go learn it. If I'm writing and I run into a phrase I haven't seen before, I could Google a one-line explanation and include it. I prefer to do a little research to properly understand it, so I can see where it fits.

</details>

认真核查机器的产出，本身就是一份实打实的工作；假装它不费工夫，团队最终就会彻底把它抛在脑后。审查是有成本的，把它当成正式事项排进日程，你才能真正落到实处。

<details><summary>English</summary>

Checking the machine properly is real work, and pretending otherwise is how teams end up not doing it. It isn't free, so schedule it as a line item and you'll actually get it done.

</details>

不再操练的技能终会退化，而且流失的速度多半比你想象得更快。那些你不愿失去的本领，就请继续亲手练下去。

<details><summary>English</summary>

Skills that you stop exercising are going to go away, and probably faster than you might guess. Keep doing the ones you're not willing to let go.

</details>

## 值得带走的要点

*What to bring with you*

保持刻意与自觉。智能体可以考你、反向访谈你、向你亮出证据，前提是你主动把这些机制搭好。所以，去搭好它。

<details><summary>English</summary>

Be intentional. An agent can quiz you, interview you and show you its evidence, but only if you set that up. So set it up.

</details>

诚实面对自己正处在这条谱系的哪一端。如果连借助智能体都讲不清答案的来龙去脉，你就已经交械投降了。

<details><summary>English</summary>

Be honest about your place on the spectrum. If you can't explain the answer, even with an agent's help, you've surrendered it.

</details>

先立假说。提问之前先形成自己的预判，哪怕猜得很离谱。

<details><summary>English</summary>

Have a hypothesis. Formulate one before asking, even if it's bad.

</details>

一个绿色对勾只代表一件事：它验证了什么？又漏掉了什么？

<details><summary>English</summary>

A green check means one thing. What did it check? What did it not check?

</details>

紧盯证据。先看它跑了什么命令、返回了什么结果，再看它写的摘要。

<details><summary>English</summary>

Look for evidence. Read what it ran and what it returned before reading the summary.

</details>

带着找决策的眼光去读。它到底替你拍了哪些板？

<details><summary>English</summary>

Read to know what decisions it made. What did it decide for you?

</details>

用心打磨提示词。你怎么写提示词，直接反映出你对问题的理解有多深。

<details><summary>English</summary>

Craft your prompt. How you write what you prompt shows how much you understood the problem.

</details>

立下标准，并严守底线。只要你不愿署上自己的名字，就绝不放行。

<details><summary>English</summary>

Set a bar, and stick to it. If you wouldn't put your name on it, it doesn't go out.

</details>

亲手运用那些真正关键的技能，让自己始终置身局中。你可以立刻试一件小事：提问前，先写下你预计会发生什么；智能体完工后，再记下一件它没检查到的事。如果这改变了你审视产出的方式，欢迎告诉我。独立思考，提出更好的问题，为最终结果负起责任。

<details><summary>English</summary>

Keep yourself in the game by manually applying the skills that matter. One thing you could do: Before you ask, write down what you think will happen, and after the agent is done, write down one thing it didn't check. Let me know if that changes the way you read the output. Think independently. Ask better questions. Take responsibility for the outcome.

</details>

