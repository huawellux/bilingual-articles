
const P = [
  ["p","The 10-100x more ambitious version of your goals may be more achievable with today's models than you think. You may be holding yourself back. That's because you need to overcome not just your own but also the model's estimate of its capabilities. If you do, you will rarely be blocked by its ability to do the work; you'll be blocked by the need to verify it, make decisions about it, or kill it. So the essay is mostly about these.","借助今天的模型，把你的目标放大 10 到 100 倍，实现起来可能远比你想象的容易。眼下拖后腿的，很可能是你自己。因为你要突破的，不仅是你对模型能力的预判，还有模型对自身能力的保守估计。一旦跨过这道坎，真正卡住你的，很少会是模型“干不了这活”，而是你必须去验证产出、做出取舍，或在不对路时果断砍掉它。这篇文章，重点聊的正是这几件事。",""],
  ["h","The engine and the motor","引擎与电机",""],
  ["p","Starting around 1900, US factories began swapping steam engines for electric motors. But many kept the old layout which was line shafts and belts running through the building and multiple floors to keep every machine close to a shaft. Productivity didn't change much!","大约从 1900 年起，美国工厂开始用电动机取代蒸汽机。但许多工厂沿用了旧格局：传动轴和皮带贯穿整栋多层厂房，好让每台机器都紧挨着一根主轴。结果，生产率几乎没什么变化！",""],
  ["p","It wasn't until the 1920s that factories were widely built around the motor (one per machine), single stories, and layouts designed for the workflow. The economic historian Paul David uses this example in his 1990 paper The Dynamo and the Computer to explain why computers were also failing to turn up in productivity stats.","直到 20 世纪 20 年代，工厂才普遍围绕电动机重新设计——每台机器各配一台电机，厂房改成单层，布局完全按工艺流程排布。经济史学家保罗·戴维（Paul David）在 1990 年的论文《发电机与计算机》（The Dynamo and the Computer）中就借这个例子，解释了为什么计算机当年也迟迟没有在生产率统计数据中显现出成效。",""],
  ["lead","If you put a new motor in the same building as the old engine, you get the same old results.","把新电机装进旧引擎的老厂房，换来的还是老样子。",""],
  ["p","The common take is about process. David's explanation is partly economic: it often didn't pay to replace a plant that still worked. The factory owners weren't stupid. But I think there's a lesson about courage here for us, because trying a new design now costs far less than rebuilding a factory. Swapping the engine still feels like the obvious choice, and a completely new design still feels unreasonable. Every week, I see teams do the same with agents: \"We'll get a 3x speedup, this is going to take 30 days instead of 90.\" They keep the same plan, same three features, but faster. They give the agent the same small task they'd give an intern, and judge it by its performance on that.","大家常从流程的角度解读这段历史。戴维的解释则部分出于经济账：推倒一座还能运转的工厂重来，往往并不划算。工厂主们并不傻。但在我看来，这对今天的我们是一堂关于勇气的课——如今尝试一种全新设计，成本远低于重建一座工厂。可即便如此，只换掉引擎依然显得顺理成章，推翻重来却总显得不合常理。每周，我都能看到各个团队在用智能体时重演这一幕：“我们能提速 3 倍，这事从 90 天缩到 30 天。”计划不变，还是那三个功能，只是做得快了些。他们交给智能体的，依然是原本派给实习生的小活，还凭这表现来评判智能体的能耐。",""],
  ["p","Astro Teller, who runs X, Alphabet's moonshot factory, has been saying for years that a 10x improvement is often easier than a 10% one. A 10% improvement is in the same framework, but a 10x is a different framework. There was a time when this was advice for a few moonshot teams. It's now normal for any team building a product. So the essay says plainly: be more ambitious than feels reasonable with agents. Often, you can get the 10x or 100x version of your goal with today's models, but both you and the model think it won't work. We'll explore why and what you have to build to make sure it doesn't end up as scaled-up slop.","掌管 Alphabet 登月工厂 X 的阿斯特罗·特勒（Astro Teller）多年来一直强调：实现 10 倍的跨越，往往比实现 10% 的改进更容易。10% 的改进仍在旧框架里打转，而 10 倍则意味着换一套新框架。过去，这只是给少数登月团队的忠告；如今，对任何做产品的团队来说，这都成了新常态。所以这篇文章直截了当地提出一个主张：用智能体时，野心要比你觉得“合理”的更大一点。很多时候，用今天的模型就已经能实现目标的 10 倍甚至 100 倍版本，只不过你和模型都先入为主地觉得行不通。接下来我们会探讨背后的原因，以及你必须搭建哪些机制，才能确保最终产出的不是规模化的垃圾产出（slop）。",""],
  ["p","10x production is easy these days, but I'd say 10x validated production is the goal now. By validation, I mean doing well on three things: verifying that the work is right, deciding whether it's worth shipping and killing it when it isn't. colleague Felix Rieseberg's essay, How to be more ambitious: A tutorial for humans with models)","如今，实现 10 倍产出轻而易举，但我认为，真正的目标应该是“10 倍经过验证的产出”。我所说的验证，是指做好三件事：核实产出是否正确、判断它是否值得上线，以及在不值得时果断砍掉。（参见同事菲利克斯·里泽伯格（Felix Rieseberg）的文章《如何更有野心：写给与模型共事者的教程》）",""],
  ["h","You're usually the limiting factor","瓶颈通常出在你自己身上",""],
  ["p","There's a pattern I've seen dozens of times. Someone asks an agent to do something small, benign and bounded. The agent does well, so they feel good and ask it to do another small, benign task. Six months later, they describe the agent as \"good for small stuff.\" Your agent is only 'good for small stuff' because that's all you've asked it to do.","有种模式我见过不下几十次。有人让智能体干一件微小、安全、边界清晰的小活。智能体完成得不错，于是他们很满意，接着又派给它另一件无伤大雅的小任务。半年后，他们给智能体下了定论：“这东西就适合干点小活。”你的智能体之所以“只适合干小活”，不过是因为你从来只让它干小活。",""],
  ["p","We tend to hobble our agents by being under ambitious with the tasks we give them. The job we give an agent is the ceiling for what we can discover about its ability. If we only ever ask for something small, we won't discover the ability to build the more ambitious features or products. If we don't try to discover that ability, it looks like it doesn't exist.","我们常常因为派出的任务过于保守，亲手束缚了智能体的手脚。你交给它的任务，直接决定了你能探明的能力上限。如果永远只提小需求，你就永远发现不了它构建复杂功能乃至完整产品的潜力；而一旦你不去试探，这种能力看起来就像根本不存在一样。",""],
  ["p","Pretend your agent is a superintelligence. It doesn't matter if you believe it's true, just run that superintelligent version of the task. If you assume they have super intelligence (whether you believe that or not), more often than not they can surprise you at what they can complete.","不妨把你的智能体当成超级智能来用。你内心信不信都无所谓，直接把任务按“超级智能规格”丢给它跑就行。只要你先假设它具备超级智能（不管你是不是真这么认为），它最终交出的成果往往会让你大吃一惊。",""],
  ["p","The model's own estimates are another thing to watch out for. Models learned what work is from humans, so at times they just recite our memory of how long things take. The same inheritance makes models modest about scope. Sometimes it's an intelligent thing to do, but often it's just the reflex of cautious humans who wrote the texts they learned from. You should push models further than even they might suggest they can go. So there are two estimates to get past both yours and the model's. Give the agent the bigger goal, guardrails, and a clear definition of done. Don't script the steps. Let a real thought out check help decide.","另一点需要警惕的，是模型自己的估计。模型是从人类身上学会“工作是怎么回事”的，所以有时它不过是在复述人类对“一件事要耗时多久”的旧记忆。同样的思维惯性，也让模型在划定任务范围时趋于保守。这种克制有时是明智的，但更多时候，只是训练语料背后那些谨慎人类留下的条件反射。你要把模型往前推，推得比它自己宣称能走得更远。因此，摆在你面前的有两道预判要突破：一道是你的，一道是模型的。给智能体一个更大的目标、明确的安全护栏和清晰的完成标准。别替它写死每一步操作，让一套经过深思熟虑的校验机制来把关裁决。",""],
  ["h","Slop also scales","垃圾产出同样会规模化",""],
  ["p","This subject is awkwardly symmetric: any factor that reduces the cost of getting things right also reduces the cost of getting things wrong - and, actually, more than reduces it, because no one is validating anything. There is plenty of evidence that slop is now 1000x cheaper to build than it was two years ago.","这件事呈现出一种令人尴尬的对称性：任何能降低“做对”成本的因素，同样会降低“做错”的成本——事实上降低得还要更厉害，因为压根没人在做验证。已有大量证据表明，如今制造垃圾产出的成本，比两年前低了 1000 倍。",""],
  ["p","Ambition sets the target you're after and verification helps the agent know how well its reached it.","野心定下你要奔赴的目标，验证则让智能体知道自己离目标还有多远。",""],
  ["p","In fact, we've seen this before. It was some decades after the invention of the printing press that books became cheap, but it took the same amount of time for confident gibberish to also become cheap. And then it took another couple centuries to build the infrastructure for validating good books (editors, trustworthy publishers, eventually peer-reviewed scientific publications) — the bottleneck moved from production to validation.","其实，历史早就上演过这一幕。印刷术发明几十年后，书籍变得廉价，可就在同样的时间里，言之凿凿的胡言乱语也一样变得廉价。此后人类又花了几个世纪，才搭建起甄别好书的基础设施——编辑、可信赖的出版商，直到后来的同行评议科学期刊。瓶颈就这样从生产转移到了验证。",""],
  ["p","For product teams, validation means more than the tests passing:","对产品团队而言，验证远不止“测试全绿”那么简单：",""],
  ["p","Many of the \"AI just produces slop\" complaints I hear are from orgs who don't have a spec for what \"good\" is, so there's nothing to check the result against and the model guesses.","我听到的许多“AI 只会制造垃圾”的抱怨，往往出自那些连“什么是好”都没有明确标准的组织——既然没有标尺可供对照，模型自然只能靠猜。",""],
  ["p","If an agent wrote fifty reasonable-looking features for you, how many of those would you be able to ship to production this Friday and say \"this is my product, I stand by it\"? Not fifty. That's your real velocity.","假如智能体一口气替你写了五十个看着像模像样的功能，这周五你能真正发到生产环境、并拍着胸脯说“这是我的产品，我为它负责”的，能有几个？肯定不是五十个。那个数字，才是你真正的交付速度。",""],
  ["h","The ladder: 2x, 5x, 10x, 100x","阶梯：2 倍、5 倍、10 倍、100 倍",""],
  ["p","When I get asked how to be more ambitious, I ask the person to choose a multiplier. Not as a productivity statement, but as a question: if this was 2x, 5x, 10x or 100x cheaper to make, what would I do? What is helpful about using multipliers is that they break at different points. ","每当有人问我如何提升野心，我都会让他们先选一个倍数——不是把它当成效率口号，而是当成一个追问：如果把这件事做出来的成本便宜 2 倍、5 倍、10 倍，甚至 100 倍，我会怎么干？用倍数思考的妙处在于，不同量级会在不同的节点上把现有做法逼到极限。",""],
  ["p","You can't get to 5x if you just double down on the 2x approach. You have to change something. What that something is is a sign of where the bottleneck actually is.","光靠把 2 倍的打法加倍用力，你永远走不到 5 倍。你必须改变点什么。而那个“必须改变的东西”，恰好指明了真正的瓶颈所在。",""],
  ["p","The bottleneck column is really a plot of the next few years of software. Two rows line up with Felix's framing: 2x (doing the same thing faster) is his Speed, and 100x (asking different questions) is close to his Range.","“瓶颈”那一列，其实就是软件行业未来几年的演进路线图。其中两行正好对应 Felix 的框架：2 倍（把同样的事做得更快）对应他所说的“速度（Speed）”，而 100 倍（提出截然不同的问题）则接近他所说的“广度（Range）”。",""],
  ["p","Every zero is a new bottleneck to go hunt. Ambition is the habit of finding the bottleneck.","每多加一个零，就多出一个新的瓶颈等你去攻克。所谓野心，就是不断把瓶颈找出来的习惯。",""],
  ["p","A few takeaways from the table above:","从上表可以得出几点启示：",""],
  ["p","Most people I talk to are at 2x but they think they're at 10x. I don't mean this as a criticism. 2x is real and important, and that's where everyone starts. But if a team is at 2x but thinks they're at 10x, they'll never build the verification needed to be at 10x, then conclude that AI just produces slop.","和我聊过的大多数人，其实还停留在 2 倍阶段，却以为自己已经到了 10 倍。这并非批评。2 倍的收益真实且重要，每个人都是从这里起步的。可一旦团队身处 2 倍却误以为身处 10 倍，他们就不会去搭建 10 倍阶段必需的验证体系，最后只会得出结论：AI 只会制造垃圾。",""],
  ["p","Start with the hardest version you can check. You can skip rungs, but you can't skip the checks. A team that jumps straight to twenty experiments but doesn't have a way to coordinate them will get eaten alive by coordination problems. A team that tries 10x but doesn't have automated validation will get eaten alive by review problems.","从你能验证得了的最难版本起步。阶梯可以跨级跳，但校验绝不能跳。一支缺乏统筹机制就贸然铺开二十个实验的团队，会被协调成本彻底拖垮；一支没有自动化验证就硬冲 10 倍产出的团队，则会被代码审查压得喘不过气。",""],
  ["p","The top two rows are the product world. 2x and 5x are just a faster pair of hands. At 10x, the plan changes. At 100x, the company changes. It's a product problem, not an engineering problem.","最顶上那两级，进入的已是产品世界。2 倍和 5 倍，不过是多了双更快的手；到了 10 倍，变的是产品规划；到了 100 倍，变的是整家公司。这本质上是产品问题，而非工程问题。",""],
  ["h","Why not tomorrow?","为什么不能是明天？",""],
  ["p","When people talk about ambitious things, it usually translates to a \"respectable\" discount. \"With AI, we can build this in 30 days instead of 90.\" Everyone nods. It sounds ambitious, but it's usually a 3x efficiency gain on a human-typing approach, and nobody questions why it can't be done in three days.","人们一聊起“大胆目标”，往往只是给工期打个“体面”的折扣。“用上 AI，这事不用 90 天，30 天就能搞定。”大家纷纷点头。听上去挺有魄力，可说到底，这不过是在“纯靠人敲代码”的旧思路上提速 3 倍，却没人追问一句：为什么不能三天做完？",""],
  ["p","Estimates are a recollection of the past. Everything you've ever heard about \"how long something takes\" is a series of stories based on how many sprints it took to do the same thing before, which were based on how long it takes a human to type. But if implementation costs go down, your estimates don't update automatically; they just get discounted.","工期估算，本质上是对过去的记忆。你听过的所有“这活要干多久”的经验，说白了都是一连串旧故事：以前做类似的事花了几个迭代，而那背后算的又是工程师手敲代码要花多少时间。当实现成本骤降，你的估算并不会自动重置，它只会被顺手打个折。",""],
  ["p","Here's an exercise you can use on any individual estimate. Take the estimate and divide by 30: three months becomes three days, three weeks becomes tomorrow. Don't commit to this estimate, instead ask yourself \"what would it take to make this happen by (date)?\" Write down all the answers, and notice that they fall into three categories:","这里有个小练习，适用于任何一项具体的工作量估算。把原本的工期直接除以 30：三个月压缩成三天，三周压缩成明天。别急着对这个新日期立军令状，而是反问自己：“如果要赶在（某日期）前做成，得具备哪些条件？”把所有答案都写下来，你会发现它们恰好归入三类：",""],
  ["p","Let's take a very boring example: adding SSO to support enterprise customers. The project is scoped for a quarter. Divided by 30, it's clear that the development portion isn't the constraint - an agent can have a working integration with a test IdP in a day. The real constraints are security review and coordination with your enterprise customers' IT admins. You can start on those today. The assumed constraint is a two-round design doc process, designed for a feature you couldn't prototype. The missing verification is automated tests against real IdP sandboxes. It might take two weeks instead of three days, but it definitely isn't a quarter, and now you know why.","举个再枯燥不过的例子：为企业客户接入单点登录（SSO）。项目原定排期一个季度。除以 30 后，真相一目了然——写代码根本不是瓶颈，智能体一天就能跑通与测试身份提供商（IdP）的集成。真正的约束，是安全评审，以及和企业客户 IT 管理员的对接协调；这两件事你今天就完全可以启动。而“假想约束”，是那套需要走两轮的设计文档评审流程——它原本是为那些无法快速出原型的功能准备的。至于“缺失的验证”，则是针对真实 IdP 沙箱环境的自动化测试。这么一来，整个项目或许需要两周而非三天，但绝不需要一个季度——而且现在你清清楚楚为什么。",""],
  ["p","The Empire State Building took about thirteen months to build. In fact, the steel framework went up several floors a week. That wasn't because of some super-human engineering feat; it was because the entire project was designed for speed. Materials were carefully timed to arrive on-site when they were needed. Components were pre-cut and designed for a fast assembly. Work was coordinated so that workers weren't waiting on each other. Speed was a property of the plan, not of the people.","帝国大厦从动工到落成只花了约十三个月，钢结构甚至每周就能往上盖好几层。这并非什么超乎常人的工程神迹，而是因为整个项目从头到尾就是为速度设计的：建材精准卡点运抵工地，构件提前切割完毕以便快速装配，各道工序严丝合缝，工人无需彼此干等。速度，是计划本身的属性，而不是人的属性。",""],
  ["p","A few caveats. First, don't see this as a commitment; it's an experiment. Try the \"tomorrow\" version under the radar. At minimum, it will show you where the three weeks of work was. It's better than you can hope for with most estimates. Second, remember that speed matters because of what it means. If you can ship in a day instead of a month, you'll have a month of real users, not a month of speculating.","有几点需要提醒。第一，别把这当成死命令，把它当成一次实验。不妨私下悄悄跑一遍“明天上线”版本。哪怕没成，它至少也能让你看清那三周的工作量到底耗在了哪里——这本身就已经胜过绝大多数工期估算了。第二，记住速度之所以重要，在于它背后换来的东西：如果你能用一天而非一个月上线，你换来的是整整一个月的真实用户反馈，而不是整整一个月的纸上谈兵。",""],
  ["lead","Speed isn't the point. It gets you evidence sooner, so you can decide sooner what to keep and what to kill.","快本身不是目的。快能让你更早拿到证据，从而更早决定该留下什么、该砍掉什么。",""],
  ["h","Product ambition 1: Clear out your agreed-upon backlog","产品野心 1：清空已达成共识的待办清单",""],
  ["p","All product teams have a backlog. The backlog is a prioritized list of items that have been specified, estimated, and agreed upon. Your backlog is a list of things you already decided were worth doing, and then didn't. It was a capacity issue, and that capacity changed.","每个产品团队都有一份待办清单——里面按优先级排满了需求明确、估过工期、也达成共识的事项。说白了，待办清单就是一张“你们早就认定值得做、却一直没顾上做”的列表。过去拦住你们的是产能，而如今产能已经变了。",""],
  ["p","Instead of asking \"which three can we do next?\", the ambitious question is \"what would it take to ship the top fifty items on our backlog in a month?\" Once you really think about it, you'll see a lot of things that stand in the way of next month's top fifty. Fifty code reviews. Vague specifications (\"improve onboarding\"). Conflicting requirements. Customers who can't absorb fifty changes. None of these are \"write the code.\"","别再问“下阶段我们能挑哪三项来做？”，更有野心的问法是：“要想在一个月内把待办清单里排名前五十的事项全上线，得解决什么问题？”只要顺着这个思路深想下去，你会立刻看清拦在路上的真正障碍：五十场代码审查、含糊不清的需求描述（比如“优化新手引导”）、彼此打架的业务逻辑、还有根本消化不了五十项变更的客户。这里头，没有一项是“把代码写出来”。",""],
  ["p","Try organizing your backlog by priority, but also by risk and verification.","整理待办清单时，除了按优先级排，不妨同时按风险高低和验证难易度来分类。",""],
  ["p","So much of the backlog is the top left. Teams often go years without working on it because it feels too small to bring up in sprint planning. Many companies try to make up for it with a yearly \"fixit week\". But with agents and good verification you can make this a nightly habit. The point isn't to ship 50 things for the sake of it. It's to let good verification carry the 45 routine ones, so your judgment goes to the 5 that need it.","待办清单里，有大量事项都落在左上角那个象限。团队往往几年都不会碰它们，因为每件都太小，在迭代规划会上根本拿不上台面。不少公司只好靠一年一度的“修复周（Fixit Week）”来补课。可一旦有了智能体和可靠的验证机制，你完全可以把清理这类事项变成每晚的日常。重点并不是为了凑数而一口气发 50 个变更，而是让扎实的验证兜住那 45 项常规改动，好把你宝贵的判断力集中到真正需要拿主意的那 5 项上。",""],
  ["h","Product ambition 2: Experiment 20 times, don't argue once","产品野心 2：做 20 次实验，别争论 1 次",""],
  ["p","We've all been here: a meeting to decide on a new onboarding UX, where there are three ideas under consideration. The designer has created two wireframes, and a senior leader has a hard belief in the third. Four meetings over three weeks end with a decision to ship one of the three. The next sprint is spent building that one, and we never find out if the other two ideas would have been better.","这种场景我们都经历过：开会定夺一套新的新手引导方案，桌上摆着三个点子。设计师出了两版线框图，一位高管则对第三个想法深信不疑。三周内开了四场会，最终拍板做其中一版。接下来一整个迭代都耗在了这个方案上，至于另外两个点子会不会更好，我们永远无从得知。",""],
  ["p","This model made sense when it took a sprint to build a variant. It makes less sense when it takes an afternoon. When build time < meeting time, don't have the meeting.","当年做一个备选方案要花一整个迭代，这套决策流程合情合理；可如今只要一个下午就能做出来，它就没那么说得通了。当构建时间短于开会时间，就别开会了。",""],
  ["p","It's embarrassing to learn, but Ronny Kohavi, who ran personalization at Amazon and Microsoft, says that more than half of the changes Amazon tested didn't move the metrics they were trying to move. And these were changes that had already passed the prioritization filter. Booking.com took this level of humility and embedded it in their product culture. As their engineers describe it, they're running over a thousand tests at any given time.","有个事实听起来颇令人难堪：曾在亚马逊和微软掌管个性化业务的罗尼·科哈维（Ronny Kohavi）透露，亚马逊上线测试的改动里，超过一半根本没能撬动预期指标——而且这些都还是已经通过优先级层层筛选的想法。Booking.com 把这份谦卑深深融进了产品文化：据其工程师介绍，他们在任意时刻都同时跑着上千项实验。",""],
  ["p","But we aren't all Booking.com. In the past, this was a good enough answer. But now that build time is no longer the constraint, the only legitimate objection is \"but you probably don't have enough traffic to run twenty different A/B tests\". Which is true. So don't. But test in a funnel. Use a cheaper test at each stage:","“可我们又不是 Booking.com。”放在过去，这句话足以终结讨论。但在构建时间不再是瓶颈的今天，唯一站得住脚的反驳只剩下一句：“可你大概没有足够流量去同时跑二十个 A/B 测试。”这话没错，所以别这么干——改用漏斗式测试，在每一层用更低成本的手段做筛选：",""],
  ["li","Build ten real prototypes, not wireframes. They should be real code, with a working UI, real backend interactions, running in a sandbox.","做出十个真正的原型，而不是静态线框图——要有真实代码、可交互的界面、真实的后端联动，直接跑在沙箱环境里。",""],
  ["li","Dogfood all ten for a day. Chances are you'll kill five of them, and probably for reasons you wouldn't have imagined from the wireframes.","把这十个原型全部内部试用一天。十有八九你会当场砍掉一半，而且原因多半是看线框图时根本想不到的。",""],
  ["li","Run five real-user tests for each of the remaining. The classic Jakob Nielsen wisdom that you find most usability problems when you test five users still holds up, though he has always been more focused on the cheap iterations than the number five.","剩下的五个原型，每个找五位真实用户做测试。雅各布·尼尔森（Jakob Nielsen）的经典论断——测五位用户就能暴露绝大多数可用性问题——至今依然管用，不过他真正看重的从来是低成本快速迭代，而非“五”这个数字本身。",""],
  ["li","Test the final two or three with a fake-door or small cohort test and track early metrics.","留到最后的两三个方案，用假门测试或小范围用户群测试来验证，并追踪早期指标。",""],
  ["li","A/B test the final one against the current version, with the traffic you have.","用现有的流量，把最终胜出的那一个方案与线上版本做 A/B 测试。",""],
  ["p","Most ideas get cut at the top, in the dogfooding and five-user-test stage. You're not a spec-writer anymore. You're designing the test funnel, setting the thresholds and success criteria. The prototype is your spec. The learning log becomes your PRD.","绝大多数点子在漏斗顶部——内部试用和五人用户测试阶段——就已经被淘汰了。你的角色不再是埋头写需求文档的人，而是设计测试漏斗、划定阈值与成功标准的人。原型就是你的规格说明，实验记录就是你的产品需求文档（PRD）。",""],
  ["h","Product ambition 3: Build what you don't know","产品野心 3：做出你还拿不准的东西",""],
  ["p","Product orgs often have a list of possible features they might do in the future. Should we have a public API? Should we build a mobile app? Three of our competitors have done a Slack integration, so should we?","产品团队手里通常都攥着一份“将来或许会做”的功能清单：我们要不要开放公开 API？要不要做移动应用？三家竞品都做了 Slack 集成，我们要不要跟进？",""],
  ["p","It sits in the planning docs for months or years. In the past, the cost of discovery was nearly equal to the cost of commitment. So we made decisions by arguing and analogizing. \"Competitor X has this, so we should do this too.\" Analogy, not data. They're going all-in for their users. But now, the cost of discovery is almost zero. Just build a decent guess, flag it, show it to the users who asked for it, and you know a week later.","这份清单常常在规划文档里一躺就是几个月甚至好几年。过去，探索的成本几乎等同于长期投入的成本，所以我们只能靠争论和类比来拍板：“竞品 X 做了这个，那我们也得做。”靠的是类比，而不是数据——要知道，人家是在为自己的用户押注。但现在，探索的成本几乎归零。先按靠谱的假设做出一版，加上功能开关，放给提过需求的用户用，一周后答案自然见分晓。",""],
  ["p","Being cheap to build means being cheap to know. Now, for the real counter and counter-counter-argument: being cheap to build does not mean being cheap to maintain. Every feature you build, you're also adding support ticket volume, documentation, edge cases, security exposure, and one more thing that your users are going to ignore. It's rare for a product to be expensive to build, but it's common for a product to be expensive to maintain. That means that any organization that builds everything that's cheap to build is quickly going to be left with a bunch of features, a bunch of confusion, and a bunch of incomprehensible product.","造得便宜，意味着弄清楚真相也变得便宜。现在来谈谈真正的反方意见，以及针对反方的回应：造得便宜，绝不等于维护起来也便宜。你每多做一个功能，就会随之增加一波客服工单、一堆配套文档、各种边缘场景、新的安全隐患，以及又一个用户根本不会点开的按钮。一款产品很少会因为“开发太贵”而垮掉，却常常因为“维护太贵”而积重难返。这意味着，任何见着便宜就什么都做的组织，很快就会落得满手冗余功能、满屏混乱，以及一款谁也用不明白的产品。",""],
  ["lead","Code is cheap. Promises aren't.","代码很便宜，承诺却很贵。",""],
  ["p","Here's a path forward that explicitly distinguishes between build for learning and build for maintaining:","下面这套做法，可以把“为了验证认知而造”和“为了长期维护而造”清楚地划分开来：",""],
  ["li","Put your metrics upfront: \"If 15% of requesters are actively using this weekly after 30 days, we'll keep it.\" Document the metric. Date it. Before you launch.","先把指标定在前面：“如果上线 30 天后，有 15% 提过该需求的用户保持每周活跃使用，我们就保留它。”把指标白纸黑字写下来，标明日期——而且必须在上线之前。",""],
  ["li","Put a kill date on it: \"If we don't keep it by [date], it gets killed.\" And by default, it gets killed. If you've planned for it, killing is cheap too.","给它设个淘汰截止日：“如果到 [某日期] 仍未决定保留，就自动下线。”而且默认走向就是砍掉。只要提前设计好退出机制，砍掉一样很便宜。",""],
  ["li","Minimize blast radius: Mark it, put it in a cohort, label it \"experimental,\" make it explicit.","把影响范围压到最小：做好标记，放进小范围实验用户群，贴上“实验性”标签，把这一点明明白白讲清楚。",""],
  ["li","Celebrate the kill: Teller's lab at X is famous for incentivizing people to kill their own ideas early, rather than the norm across companies of quietly frowning on it. If killing is a career-impacting activity, nobody is going to really run an experiment.","为果断砍项而庆祝：特勒掌管的 X 实验室素以重奖员工尽早枪毙自己的项目而闻名，与多数公司对此暗自皱眉的常态截然相反。如果砍掉一个项目会连累职业发展，那就不会有人敢真正去做实验。",""],
  ["h","Product ambition 4: The next product, the next business","产品野心 4：下一个产品，下一门生意",""],
  ["p","In 1985, Intel was in a deep hole. Their core business – the memory chip market they'd started in – was becoming a commodity, an unprofitable death spiral. So Andy Grove asked Gordon Moore the question that is now management legend: if we got fired, and the board hired a new CEO, what would they do? Moore answered instantly: they'd get out of the memory business. Grove then said basically, \"why don't we just get up from our desks, walk out of the room, come back in, and do that?\"","1985 年，英特尔深陷泥潭。他们起家的核心业务——存储芯片市场——正沦为同质化的低价商品，滑向无利可图的死亡螺旋。于是安迪·格鲁夫（Andy Grove）向戈登·摩尔（Gordon Moore）抛出了那个后来传为管理学佳话的问题：“如果我们俩被炒了鱿鱼，董事会请来一位新 CEO，他会怎么做？”摩尔脱口而出：“他会退出存储业务。”格鲁夫顺势说道：“那我们何不现在就站起身，走出这扇门，再走回来，亲手干了这件事？”",""],
  ["p","And that's how Intel became a microprocessor business. That's the 100x question: what would a new team in your market build? Not another feature – but a new product if you started today?","英特尔就这样转身成了一家微处理器巨头。这正是那个 100 倍级的问题：如果一支全新团队今天闯进你的市场，他们会做什么？不是再添一个功能，而是从今天重新起跑，会造出一个什么样的新产品？",""],
  ["p","Look at the internal tools that are secretly products (Slack started as a chat tool for a failing game studio, Basecamp as a project tool for a web design agency), and at the workarounds your customers run around you: the Monday CSV export, the Zapier automation, the intern manually porting data between your product and the other one. Every workaround is a half-assed product someone really needed.","不妨看看那些暗藏产品潜力的内部工具——Slack 最初是一家濒临失败的游戏工作室的内部聊天软件，Basecamp 最初是一家网页设计公司的项目管理工具；再看看客户为了绕开你的产品短板而折腾出的土办法：每周一手动导出 CSV、自己搭一条 Zapier 自动化流程、派实习生在你的产品和另一个系统之间人工倒腾数据。每一种凑合的变通方案背后，都藏着一个用户真正渴求、却只做了半截的产品。",""],
  ["p","And look at the startup that'd run you out of town. Imagine you were a startup today. How'd you pitch the company that'd take you out of business? Imagine that startup had a small team, and AI agents built into the core. Now imagine what that startup's early prototype would look like. Not a strategy slide deck, but a piece of code that you prototype over a few weeks, with one or two engineers. Run that up against your product and see what you learn. If you learn that someone could build a better product, that's the single most important thing you learn this year. It's way better to learn that than to watch someone's launch. Build the company that'll replace you before someone else does.","再想想那家可能把你扫地出门的创业公司。假设你今天重新创业，你会怎么向投资人推销一家能把现在的你干翻的公司？想象它只有一支精干的小团队，从底层就把 AI 智能体嵌入产品核心。再想象它最早的原型会长什么样——不是一份漂亮的战略 PPT，而是派一两名工程师、花几周时间写出来的可运行代码。拿它和你们现有产品真刀真枪地比一比，看看能发现什么。如果你由此意识到别人真能做出更好的产品，那这就是你今年收获的最重要的认知——总比眼睁睁看着竞争对手开新品发布会强得多。在别人动手之前，先自己造出那家会取代你的公司。",""],
  ["p","Obviously you can fool yourself here. It's still hard work to do the expensive parts: distribution, trust, sales, support, and a thousand other judgment calls on what not to build. Building was never the only hard part. Now it's a much smaller one. Now, you don't have to raise money or spin up a division to explore if a new idea is worth the expensive parts.","当然，在这里你也很容易自欺欺人。真正昂贵的环节依然步步维艰：渠道分发、客户信任、销售体系、售后支持，还有成百上千次关于“什么坚决不做”的艰难取舍。把东西做出来从来都不是唯一的难关，如今它所占的分量更是大大缩小。不同的是，现在你不必先去融资、也不必另立新部门，就能低成本验证一个新想法究竟值不值得你投入那些真正昂贵的资源。",""],
  ["h","What actually stops you at 10x and 100x","到了 10 倍和 100 倍，真正卡住你的是什么",""],
  ["p","As building gets cheaper, the constraint moves to verifying the work, deciding what deserves to ship, and killing what doesn't. Agents can help with all three, but people still own the judgment. This is the factory floor we opened with. Spin up the motor, leave the floor alone, and here's where you run into the walls.","随着开发越来越便宜，约束重心转移到了三件事上：验证产出、决断什么值得发布，以及砍掉不值得留下的东西。智能体在这三件事上都能搭把手，但最终的判断权依然握在人手里。这正是文章开头那座工厂车间的情景：光把新电机转起来，却不改车间布局，你撞上的就是这几堵墙。",""],
  ["p","Lean manufacturing has a great phrase for the second row: \"inventory\". The stuff that's done, but hasn't shipped yet. Not a great thing to leave sitting there, not going anywhere, until it expires. Many of the teams taking this path are about to find out they're actually operating a warehouse.","精益生产对第二行有个绝妙的称呼——“库存”，也就是已经造出来、却还没发出去的货。让它们原封不动地堆在那里，哪儿也不去，直到慢慢过期，绝不是什么好事。许多沿着这条路往前冲的团队很快就会惊觉：自己其实是在经营一座大仓库。",""],
  ["p","The row I think about most is the last one. When it was expensive to build, scarcity did a lot of our decision-making for us. It made sense that we didn't build everything. Now we don't have to rely on scarcity. We need new ways to force discipline, and they're all rooted in humans with judgment, and the guts to use it.","我琢磨得最多的是最后一行。过去开发很贵，资源稀缺替我们挡掉了大量决策——我们没法什么都做，这顺理成章。如今稀缺不再是天然的防火墙，我们必须建立新的机制来倒逼自律，而这一切的根基，终究是有判断力的人，以及敢于动用判断力的胆魄。",""],
  ["lead","The stuff you choose not to build is the product.","你选择不做的东西，才是产品本身。",""],
  ["h","Earning each zero","配得上每一个零",""],
  ["p","Track one signal for each constraint: revert rate for verification, time from evidence to decision for deciding, and the share of missed-threshold experiments you actually kill on time for killing. ","针对每一类约束，各盯紧一个核心指标：验证环节看回滚率，决策环节看从拿到证据到拍板耗时多久，止损环节看那些未达阈值的实验里，有多少比例被你按时真正砍掉了。",""],
  ["lead","Revert rate is your slop meter, so watch it first. ","回滚率就是你的垃圾产出晴雨表，最先该盯紧它。",""],
  ["p","If you're adding a zero and the revert rate is climbing, go back a level and build the checks you skipped. Only add zeros as fast as your checks can keep up.","如果你正试图给目标多加一个零，回滚率却开始抬头，那就退回上一级，把跳过的校验补齐。目标后面加零的速度，绝不能超过校验体系跟得上的速度。",""],
  ["h","Keep an impossible list","维护一份“不可能清单”",""],
  ["p","Keep an IMPOSSIBLE.md in your repo: what your agent tried and failed at, with the task, the prompt, the context and the check that failed. When someone asks you, \"but can the AI really make the leap?\", the best thing you can say is your impossible list and how your list has evolved. Models are changing every few months. If someone says confidently \"this agent can't do X\" it's likely that in three months they will be wrong. The next time you re-run your impossible list, try a better input and a better check, because many things that are impossible are simply underspecified.","在你的代码库里建一份 IMPOSSIBLE.md，专门记录智能体尝试过却失败的任务，连同具体任务内容、提示词、上下文以及没通过的那项校验一并记下来。以后若有人问你：“AI 真的能跨出这一步吗？”最有说服力的回答，就是拿出这份“不可能清单”，给他们看它是如何一路演变的。模型每隔几个月就在迭代。如果有人今天信誓旦旦地断言“这个智能体做不了 X”，三个月后多半会被打脸。下次重跑这份清单时，试着给更清晰的输入和更扎实的校验——因为许多看似“不可能”的事，其实只是需求没交代清楚。",""],
  ["p","Your impossible list tests both estimates, yours and the model's, against what actually happened. As models and your checks improve, rerun it and let your ambition rise with the results.","这份“不可能清单”，相当于拿真实结果同时检验两套预判——你的，以及模型的。随着模型能力与校验手段不断进步，定期重跑这份清单，让你的野心跟着实测结果水涨船高。",""],
  ["p","Some prompts I'd use to push a plan:","下面是我用来拉高计划上限的几条提示：",""],
  ["h","Move the machines","重新布置机器",""],
  ["p","Pick a project soon, ideally one you've been putting off because it seems too big. Take the estimate and divide it by a number like 30. Then ask what would have to be true to hit that date. Write down everything in the way. ","尽快挑一个项目动手，最好是你因为觉得盘子太大而一拖再拖的那个。把原定工期除以 30 左右的一个数，然后追问自己：要赶上那个日期，必须先满足哪些前提？把挡在路上的所有障碍一一列出来。",""],
  ["p","Start on those today. Some of it will be there because building used to be slow. Try the project without those steps. The rest will be checks you don't have yet. Build those first. Then give the agent the goal, along with guardrails, a clear definition of done and a way to check its work. See how far it gets.","今天就从这些障碍着手。其中一部分流程之所以存在，纯粹是因为过去开发太慢——试着甩掉它们来推进项目；剩下的，则是你目前还缺的校验机制——先把这些机制搭起来。然后把目标交给智能体，附上安全护栏、清晰的完成标准，以及验证产出的方法，看看它究竟能走多远。",""],
  ["lead","If it works, try something bigger! If it doesn't, find out why. ","成了，就挑战更大的目标；没成，就查清楚原因。",""],
  ["p","Maybe the goal was vague, the checks were missing or the model can't do it yet. Fix what you can, add the rest to IMPOSSIBLE.md, and try again when the next model comes out. Keep an eye on your revert rate, how long decisions take, and whether you kill things on time. If reverts start climbing, fix your checks before you add another zero.","原因无非几种：目标太含糊、校验有缺失，或者模型目前确实还做不到。能补的先补上，其余的记进 IMPOSSIBLE.md，等下一代模型发布时再战。始终盯紧你的回滚率、决策耗时，以及是否按时砍掉了该砍的项目。一旦回滚率开始攀升，先修好校验机制，再去给目标加下一个零。",""],
  ["p","Electric motors helped factories, but many still had layouts built around the old shafts. To get more out of the motors, they had to move the machines.","电动机确实帮了工厂的忙，但不少厂房的布局依然围着旧传动轴转。要想真正发挥出电动机的威力，他们必须重新布置机器。",""],
  ["p","Your plan was probably made when building was expensive. Before you ask an agent to do it faster, ask if you'd still make the same plan today. If you wouldn't, start there.","你手头那份计划，多半是在开发还很昂贵的年代定下的。在让智能体替你加速之前，先问自己一句：换作今天，你还会定出同样的计划吗？如果答案是否定的，那就从推翻旧计划开始。",""],
  ["p","I know I'm writing this from the perspective of someone at an AI lab and most folks have to think about a token budget. I'm not suggesting you burn through these. Pick one ambitious task on your existing plan that would teach you most about what your agent can do and start there.","我知道，自己毕竟是站在 AI 实验室从业者的角度写下这些的，而大多数人还得精打细算 token 预算。我并不是劝你把预算烧光。从你现有的计划里，挑一件最有野心、也最能帮你摸清智能体能力边界的任务，就从那里开始。",""]
];
const G = {
  "absorb": "\u0259b\u02C8z\u0254\u02D0rb|v.|\u5438\u6536",
  "actively": "\u02C8\xE6kt\u026Avli|adv.|\u79EF\u6781\u5730",
  "admin": "\u02C8\xE6dm\u026An|n.|\u7BA1\u7406\u5458",
  "agency": "\u02C8e\u026Ad\u0292\u0259nsi|n.|\u80FD\u52A8\u6027\uFF1B\u4EE3\u7406\u673A\u6784",
  "agent": "\u02C8e\u026Ad\u0292\u0259nt|n.|\u667A\u80FD\u4F53",
  "ambition": "\xE6m\u02C8b\u026A\u0283\u0259n|n.|\u91CE\u5FC3\uFF1B\u96C4\u5FC3",
  "ambitious": "\xE6m\u02C8b\u026A\u0283\u0259s|adj.|\u96C4\u5FC3\u52C3\u52C3\u7684",
  "analogy": "\u0259\u02C8n\xE6l\u0259d\u0292i|n.|\u7C7B\u6BD4",
  "approach": "\u0259\u02C8pro\u028At\u0283|n.|\u65B9\u6CD5",
  "automated": "\u02C8\u0254\u02D0t\u0259me\u026At\u026Ad|adj.|\u81EA\u52A8\u5316\u7684",
  "automatically": "\u02CC\u0254\u02D0t\u0259\u02C8m\xE6t\u026Akli|adv.|\u81EA\u52A8\u5730",
  "automation": "\u02CC\u0254\u02D0t\u0259\u02C8me\u026A\u0283n|n.|\u81EA\u52A8\u5316",
  "backlog": "\u02C8b\xE6\u02CCkl\u0254g|n.|\u5F85\u529E\u4E8B\u9879\uFF1B\u79EF\u538B",
  "blast": "bl\xE6st|n.|\u7206\u70B8",
  "block": "bl\u0251\u02D0k|v.|\u963B\u65AD",
  "bottleneck": "\u02C8b\u0251\u02D0tlnek|n.|\u74F6\u9888",
  "ceiling": "\u02C8sil\u026A\u014B|n.|\u5929\u82B1\u677F\uFF1B\u4E0A\u9650",
  "cheap": "t\u0283i\u02D0p|adj.|\u6210\u672C\u4F4E\u7684",
  "choice": "t\u0283\u0254\u026As|n.|\u9009\u62E9",
  "cohort": "\u02C8ko\u028Ah\u0254rt|n.|\u7FA4\u4F53\uFF1B\u961F\u5217",
  "colleague": "\u02C8k\u0251\u02D0li\u02D0\u0261|n.|\u540C\u4E8B",
  "commit": "k\u0259\u02C8m\u026At|n.|\u4E00\u6B21\u63D0\u4EA4",
  "commitment": "k\u0259\u02C8m\u026Atm\u0259nt|n.|\u627F\u8BFA\uFF1B\u6295\u5165",
  "commodity": "k\u0259\u02C8m\u0251d\u0259ti|n.|\u5927\u5B97\u5546\u54C1",
  "complaint": "k\u0259m\u02C8ple\u026Ant|n.|\u62B1\u6028",
  "component": "k\u0259m\u02C8po\u028An\u0259nt|n.|\u7EC4\u6210\u90E8\u5206",
  "conclude": "k\u0259n\u02C8klu\u02D0d|v.|\u5F97\u51FA\u7ED3\u8BBA",
  "conflict": "\u02C8k\u0251\u02D0nfl\u026Akt|v./n.|\u51B2\u7A81",
  "consideration": "k\u0259n\u02CCs\u026Ad\u0259\u02C8re\u026A\u0283n|n.|\u8003\u91CF",
  "constraint": "k\u0259n\u02C8stre\u026Ant|n.|\u7EA6\u675F\uFF1B\u9650\u5236",
  "context": "\u02C8k\u0251\u02D0ntekst|n.|\u4E0A\u4E0B\u6587",
  "coordination": "ko\u028A\u02CC\u0254rd\u0259\u02C8ne\u026A\u0283\u0259n|n.|\u534F\u8C03",
  "courage": "\u02C8k\u025C\u02D0r\u026Ad\u0292|n.|\u52C7\u6C14",
  "current": "\u02C8k\u025C\u02D0r\u0259nt|adj.|\u5F53\u524D\u7684",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "decision": "d\u026A\u02C8s\u026A\u0292n|n.|\u51B3\u7B56\uFF1B\u51B3\u5B9A",
  "default": "d\u026A\u02C8f\u0254\u02D0lt|n.|\u9ED8\u8BA4",
  "definition": "\u02CCdef\u026A\u02C8n\u026A\u0283n|n.|\u5B9A\u4E49",
  "discipline": "\u02C8d\u026As\u0259pl\u026An|n./v.|\u81EA\u5F8B\uFF1B\u7EAA\u5F8B\uFF1B\u8BAD\u7EC3",
  "discount": "\u02C8d\u026Aska\u028Ant|n./v.|\u6298\u6263\uFF1B\u6253\u6298",
  "distribution": "\u02CCd\u026Astr\u0259\u02C8bju\u0283\u0259n|n.|\u5206\u53D1\uFF1B\u5206\u9500",
  "documentation": "\u02CCd\u0251\u02D0kjumen\u02C8te\u026A\u0283n|n.|\u6587\u6863",
  "dogfood": "dogfood|v.|\u5185\u90E8\u8BD5\u7528\uFF08\u5403\u81EA\u5DF1\u7684\u72D7\u7CAE\uFF09",
  "dynamo": "\u02C8da\u026An\u0259\u02CCmo\u028A|n.|\u53D1\u7535\u673A",
  "embarrassing": "\u026Am\u02C8b\xE6r\u0259s\u026A\u014B|adj.|\u4EE4\u4EBA\u5C34\u5C2C\u7684",
  "engineer": "\u02CCend\u0292\u026A\u02C8n\u026Ar|n.|\u5DE5\u7A0B\u5E08",
  "enterprise": "\u02C8ent\u0259rpra\u026Az|n.|\u4F01\u4E1A",
  "estimate": "\u02C8est\u026Ame\u026At|v.|\u4F30\u8BA1",
  "evidence": "\u02C8ev\u026Ad\u0259ns|n.|\u8BC1\u636E",
  "evolve": "\u026A\u02C8v\u0251\u02D0lv|v.|\u6F14\u8FDB",
  "expensive": "\u026Ak\u02C8spens\u026Av|adj.|\u4EE3\u4EF7\u9AD8\u7684",
  "experiment": "\u026Ak\u02C8sper\u026Am\u0259nt|v.|\u5C1D\u8BD5",
  "exposure": "\u026Ak\u02C8spo\u028A\u0292\u0259r|n.|\u66B4\u9732\uFF1B\u63A5\u89E6",
  "factor": "\u02C8f\xE6kt\u0259r|n.|\u500D\u6570",
  "feature": "\u02C8fi\u02D0t\u0283\u0259r|n.|\u529F\u80FD",
  "filter": "\u02C8f\u026Alt\u0259r|v.|\u8FC7\u6EE4",
  "finding": "\u02C8fa\u026And\u026A\u014B|n.|\u53D1\u73B0\u7684\u95EE\u9898",
  "flag": "fl\xE6\u0261|n.|\u5F00\u5173\uFF1B\u6807\u8BB0",
  "frame": "fre\u026Am|n.|\u6846\u67B6",
  "framework": "\u02C8fre\u026Amw\u025C\u02D0rk|n.|\u6846\u67B6",
  "funnel": "\u02C8f\u0259n\u0259l|n.|\u6F0F\u6597",
  "gibberish": "\u02C8g\u026Ab\u0259r\u026A\u0283|n.|\u80E1\u8A00\u4E71\u8BED",
  "guardrail": "\u02C8\u0261\u0251\u02D0rdre\u026Al|n.|\u62A4\u680F",
  "humility": "hju\u02C8m\u026Al\u026Ati|n.|\u8C26\u900A",
  "hunt": "h\u028Cnt|v.|\u641C\u5BFB",
  "implementation": "\u02CC\u026Ampl\u026Amen\u02C8te\u026A\u0283n|n.|\u5B9E\u73B0",
  "impossible": "\u026Am\u02C8p\u0251\u02D0s\u0259bl|adj.|\u4E0D\u53EF\u80FD\u7684",
  "improvement": "\u026Am\u02C8pru\u02D0vm\u0259nt|n.|\u6539\u8FDB\uFF1B\u63D0\u5347",
  "incentivize": "incentivize|v.|\u6FC0\u52B1",
  "individual": "\u02CC\u026And\u026A\u02C8v\u026Ad\u0292u\u0259l|adj./n.|\u4E2A\u4EBA\u7684\uFF1B\u4E2A\u4F53",
  "infrastructure": "\u02CC\u026Anfr\u0259\u02C8str\u0259kt\u0283\u0259r|n.|\u57FA\u7840\u8BBE\u65BD",
  "intelligence": "\u026An\u02C8tel\u026Ad\u0292\u0259ns|n.|\u667A\u529B\uFF1B\u667A\u6167",
  "intelligent": "\u026An\u02C8tel\u026Ad\u0292\u0259nt|adj.|\u806A\u660E\u7684\uFF1B\u667A\u80FD\u7684",
  "intern": "\u02C8\u026Ant\u0259rn|n.|\u5B9E\u4E60\u751F",
  "internal": "\u026An\u02C8t\u025C\u02D0rnl|adj.|\u5185\u90E8\u7684",
  "inventory": "\u02CC\u026Anv\u0259n\u02C8t\u0254ri|n.|\u5E93\u5B58",
  "iteration": "\u02CC\u026At\u0259\u02C8re\u026A\u0283\u0259n|n.|\u8FED\u4EE3",
  "judgment": "\u02C8d\u0292\u028Cd\u0292m\u0259nt|n.|\u8BC4\u5224\uFF1B\u5224\u65AD",
  "ladder": "\u02C8l\xE6d\u0259r|n.|\u68AF\u5B50",
  "launch": "l\u0254\u02D0nt\u0283|v.|\u53D1\u5E03",
  "layout": "le\u026Aa\u028At|n.|\u5E03\u5C40",
  "machine": "m\u0259\u02C8\u0283i\u02D0n|n.|\u673A\u5668",
  "maintain": "me\u026An\u02C8te\u026An|v.|\u7EF4\u6301\uFF1B\u4FDD\u6301",
  "manually": "\u02C8m\xE6nju\u0259li|adv.|\u624B\u52A8\u5730",
  "metric": "\u02C8metr\u026Ak|n.|\u6307\u6807",
  "miss": "m\u026As|v.|\u6F0F\u6389\uFF1B\u9519\u8FC7",
  "modest": "\u02C8m\u0251d\u0259st|adj.|\u8C26\u900A\u7684\uFF1B\u9002\u5EA6\u7684",
  "moonshot": "moonshot|n.|\u767B\u6708\u5F0F\u5927\u80C6\u5C1D\u8BD5",
  "multiple": "\u02C8m\u028Clt\u026Apl|adj.|\u591A\u4E2A\u7684",
  "multiplier": "\u02C8m\u0259lt\u0259\u02CCpla\u026A\u0259r|n.|\u4E58\u6570",
  "obvious": "\u02C8\u0251\u02D0bvi\u0259s|adj.|\u660E\u663E\u7684",
  "onboarding": "onboarding|n.|\u65B0\u624B\u5F15\u5BFC\uFF1B\u5165\u804C",
  "organization": "\u02CC\u0254\u02D0r\u0261\u0259n\u0259\u02C8ze\u026A\u0283n|n.|\u7EC4\u7EC7",
  "owner": "\u02C8o\u028An\u0259r|n.|\u8D1F\u8D23\u4EBA",
  "pattern": "\u02C8p\xE6t\u0259rn|n.|\u6A21\u5F0F\uFF1B\u89C4\u5F8B",
  "peer-reviewed": "peer-reviewed|adj.|\u540C\u884C\u8BC4\u8BAE\u7684",
  "personalization": "\u02CCp\u0259rs\u0259n\u0259l\u0259\u02C8ze\u026A\u0283\u0259n|n.|\u4E2A\u6027\u5316",
  "perspective": "p\u0259r\u02C8spekt\u026Av|n.|\u89C6\u89D2\uFF1B\u89C2\u70B9",
  "pretend": "pr\u026A\u02C8tend|v.|\u5047\u88C5",
  "prioritize": "pra\u026A\u02C8\u0254r\u0259\u02CCta\u026Az|v.|\u6309\u4F18\u5148\u7EA7\u6392\u5217",
  "priority": "pra\u026A\u02C8\u0254\u02D0r\u0259ti|n.|\u4F18\u5148\u4E8B\u9879",
  "production": "pr\u0259\u02C8d\u028Ck\u0283n|n.|\u751F\u4EA7\u73AF\u5883",
  "productivity": "\u02CCpro\u028Ad\u028Ck\u02C8t\u026Av\u0259ti|n.|\u751F\u4EA7\u529B\uFF1B\u6548\u7387",
  "prompt": "pr\u0251\u02D0mpt|n.|\u63D0\u793A\u8BCD",
  "property": "\u02C8pr\u0251\u02D0p\u0259rti|n.|\u7279\u6027\uFF1B\u8D22\u4EA7",
  "prototype": "\u02C8pro\u028Ato\u028A\u02CCta\u026Ap|n./v.|\u539F\u578B\uFF1B\u505A\u539F\u578B",
  "quickly": "\u02C8kw\u026Akli|adv.|\u8FC5\u901F\u5730",
  "radius": "\u02C8re\u026Adi\u0259s|n.|\u534A\u5F84\uFF1B\u5F71\u54CD\u8303\u56F4",
  "rarely": "\u02C8rerli|adv.|\u5F88\u5C11",
  "recollection": "\u02CCr\u025Bk\u0259\u02C8l\u025Bk\u0283\u0259n|n.|\u56DE\u5FC6",
  "reflex": "\u02C8rifl\u025Bks|n.|\u53CD\u5C04\uFF1B\u672C\u80FD\u53CD\u5E94",
  "remaining": "r\u026A\u02C8me\u026An\u026A\u014B|adj.|\u5269\u4E0B\u7684",
  "repo": "\u02C8ri\u02D0po\u028A|n.|\u4EE3\u7801\u5E93\uFF08repository \u7684\u7F29\u5199\uFF09",
  "requirement": "r\u026A\u02C8kwa\u026A\u0259rm\u0259nt|n.|\u8981\u6C42",
  "revert": "r\u026A\u02C8v\u025C\u02D0rt|v./n.|\u56DE\u6EDA",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "routine": "ru\u02D0\u02C8ti\u02D0n|adj.|\u5E38\u89C4\u7684",
  "sandbox": "\u02C8s\xE6nd\u02CCb\u0251ks|n.|\u6C99\u7BB1",
  "scale": "ske\u026Al|n.|\u89C4\u6A21",
  "scarcity": "\u02C8sk\u025Brs\u026Ati|n.|\u7A00\u7F3A",
  "script": "skr\u026Apt|n./v.|\u811A\u672C\uFF1B\u5199\u811A\u672C",
  "security": "s\u026A\u02C8kj\u028Ar\u0259ti|n.|\u5B89\u5168",
  "shaft": "\u0283\xE6ft|n.|\u4F20\u52A8\u8F74\uFF1B\u7AD6\u4E95",
  "ship": "\u0283\u026Ap|v.|\u53D1\u5E03\uFF1B\u4E0A\u7EBF",
  "slack": "sl\xE6k|n.|\u4F59\u91CF\uFF1B\u677E\u5F1B",
  "slop": "sl\u0251p|n.|\u7CCA\u5F04\u4E4B\u4F5C\uFF1B\u52A3\u8D28\u4EA7\u51FA",
  "spec": "sp\u025Bk|n.|\u89C4\u683C\uFF1B\u89C4\u683C\u8BF4\u660E\u4E66",
  "specify": "\u02C8spes\u026Afa\u026A|v.|\u6307\u660E",
  "spiral": "\u02C8spa\u026Ar\u0259l|v.|\u5931\u63A7\u52A0\u5267",
  "sprint": "spr\u026Ant|n.|\u51B2\u523A\uFF08\u8FED\u4EE3\uFF09",
  "statement": "\u02C8ste\u026Atm\u0259nt|n.|\u9648\u8FF0",
  "strategy": "\u02C8str\xE6t\u0259d\u0292i|n.|\u7B56\u7565",
  "subject": "\u02C8s\u028Cbd\u0292\u026Akt|n.|\u5BF9\u8C61\uFF1B\u4E3B\u9898",
  "suggest": "s\u0259\u02C8d\u0292est|v.|\u5EFA\u8BAE",
  "superintelligence": "superintelligence|n.|\u8D85\u7EA7\u667A\u80FD",
  "threshold": "\u03B8\u02C8r\u025B\u02CC\u0283o\u028Ald|n.|\u9608\u503C\uFF1B\u95E8\u69DB",
  "ticket": "\u02C8t\u026Ak\u026At|n.|\u5DE5\u5355\uFF1B\u7968",
  "token": "\u02C8to\u028Ak\u0259n|n.|\u8BCD\u5143\uFF1B\u4EE3\u5E01",
  "underspecified": "underspecified|adj.|\u89C4\u683C\u4E0D\u591F\u6E05\u695A\u7684",
  "usability": "usability|n.|\u53EF\u7528\u6027",
  "validation": "\u02CCv\xE6l\u026A\u02C8de\u026A\u0283n|n.|\u9A8C\u8BC1",
  "variant": "\u02C8v\u025Bri\u0259nt|n.|\u53D8\u4F53",
  "velocity": "v\u0259\u02C8l\u0251s\u0259ti|n.|\u901F\u5EA6\uFF1B\u901F\u7387",
  "verification": "\u02CCver\u026Af\u026A\u02C8ke\u026A\u0283n|n.|\u9A8C\u8BC1",
  "verify": "\u02C8ver\u026Afa\u026A|v.|\u6838\u5B9E",
  "volume": "\u02C8v\u0251\u02D0lju\u02D0m|n.|\u6570\u91CF",
  "warehouse": "\u02C8w\u025B\u02CCrha\u028As|n.|\u4ED3\u5E93",
  "wireframe": "wireframe|n.|\u7EBF\u6846\u56FE",
  "workaround": "workaround|n.|\u53D8\u901A\u529E\u6CD5",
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
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "\u4F60\u7684\u91CE\u5FC3\uFF0C\u624D\u662F\u667A\u80FD\u4F53\u7684\u74F6\u9888"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "Your Ambition is your Agent's Bottleneck."), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1AAddy Osmani\uFF08@addyosmani\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E7412\u67082\u65E5 15:19\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/i/article/2127631642999336960", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 3,915 \u8BCD\uFF0C90 \u6BB5\uFF09\u3002\u539F\u6587\u63D0\u5230\u201C\u4E0A\u8868\u201D\u53CA\u82E5\u5E72\u914D\u56FE\uFF0C\u7EAF\u6587\u672C\u4E2D\u6CA1\u6709\u8868\u683C\u548C\u56FE\u4F4D\uFF0C\u9664\u5C01\u9762\u5916\u672A\u63D2\u5165\u6587\u4E2D\u793A\u610F\u56FE\uFF1B\u6709\u4E00\u5904\u62EC\u53F7\u6587\u5B57\u7591\u4F3C\u7F3A\u4E86\u5F00\u5934\uFF0C\u8BD1\u6587\u5DF2\u52A0\u6CE8\uFF0C\u672A\u64C5\u81EA\u8865\u5168\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1AYour Ambition is your Agent's Bottleneck.", fit: "contain", width: "100%", ratio: "3000/1200" })), P.map(([kind, en, zh, extra], i) => {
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
