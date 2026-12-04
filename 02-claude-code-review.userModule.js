
const P = [
  ["p","We previously mentioned that Claude writes about 90 percent of the code for Claude Code. So how do we do code review at this scale? Who reads code anyway? What happens if code goes wrong?","我们此前提到过，Claude Code 大约 90% 的代码都是由 Claude 编写的。那么，在这种体量下，我们是怎么做代码审查的？究竟谁在读这些代码？万一代码出了问题又该如何应对？",""],
  ["p","This post describes our team's code review process at Claude Code and how we have improved it. Between June and September, we saw more than double the number of pull requests that were merged to the codebase for Claude Code, while the share of pull requests that had to be reverted fell by more than 40 percent.","本文介绍 Claude Code 团队的代码审查流程，以及我们是如何持续改进它的。6 月至 9 月间，合入 Claude Code 代码库的 PR 数量翻了一番多，而需要回滚的 PR 占比下降了 40% 以上。",""],
  ["p","We didn't stop doing code review. Instead, we've automated the majority of reading and tuned it to optimize for human time and effort. We've also made significant investments into improving the speed and ease of reverting mistakes.","我们并没有放弃代码审查，而是把绝大部分代码阅读工作交给了自动化，并围绕“节省人的时间与精力”持续调优。同时，我们也投入了大量精力，让错误回滚变得更迅速、更轻松。",""],
  ["h","Rethinking the goal of code review","重新审视代码审查的目标",""],
  ["p","With agents writing code, the volume of changes increases rapidly. In our monorepo, we went from approximately 2,500 changes merging each day in May to over 30,000 in September of this year.","由智能体编写代码后，变更量激增。在我们的 monorepo 中，日均合入的变更数从 5 月的约 2,500 笔，飙升至今年 9 月的 30,000 笔以上。",""],
  ["p","While Claude Code is not in our monorepo, it has a lot of pressure on it as well. When you're moving fast like that, it becomes increasingly hard, if not impossible, to do code review manually, line by line.","虽然 Claude Code 并不在这个 monorepo 中，但它承受的迭代压力同样巨大。在这种节奏下，靠人工逐行审查代码变得愈发艰难，甚至根本行不通。",""],
  ["lead","Code review serves two purposes:","代码审查服务于两个目标：",""],
  ["li","Detect and correct bugs before they ship","在上线前发现并修复缺陷",""],
  ["li","Develop a shared understanding of the codebase","建立团队对代码库的共识与理解",""],
  ["p","While this article focuses primarily on the first goal, we'll discuss the second goal toward the end of the post.","本文主要聚焦第一个目标，第二个目标则留到文末再谈。",""],
  ["p","We view \"did someone read the code?\" as an imprecise measure of \"what could go wrong with this change, and what check - automated or human - is the right one to catch it?\"","在我们看来，“有没有人读过这段代码？”并不是一个精准的衡量标准；真正该问的是：“这次变更可能出什么问题？哪一种检查——自动化的还是人工的——最适合把它拦截下来？”",""],
  ["p","This question also changed the timing of code review. Traditionally, code review was a check performed after the fact, when the code was written, the PR was filed, and someone waited for someone else to take a look. Instead, we've integrated code review into the workflow. It's more like a spellcheck that you continuously do while writing.","这个视角也改变了代码审查的时机。传统做法是事后把关：写完代码、提交 PR，然后坐等同事来审。我们则把代码审查直接嵌进了开发流程，让它更像写作时实时运行的拼写检查。",""],
  ["p","The majority of changes have already been reviewed and corrected by Claude, at least once, before a human is asked to take a look. In this way, we catch most of the routine bugs and reserve human attention for more high-level considerations.","大多数变更在交给人审阅之前，至少已经由 Claude 审查并修正过一轮。这样一来，绝大多数常规缺陷都能提前拦截，人的注意力得以留给更高层次的判断。",""],
  ["h","Human time and attention","人的时间与注意力",""],
  ["p","We want to reserve human time and attention for things only humans can handle, while making sure we have enough automation to cover the rest. Even at our current pace, there is still an incredible amount of work for humans to do, and our team is encountering new and novel challenges almost every day.","我们希望把人的时间与注意力留给只有人类才能胜任的工作，其余部分则交由完备的自动化机制兜底。即便以当前的开发节奏来看，仍需要人去处理的事情依然多得惊人——团队几乎每天都在面对全新的、前所未见的挑战。",""],
  ["p","For this reason, human time is a dual-sided cost. Not only do we count the time people spend doing code review, but also the time that they spend fixing bugs that are introduced by bad code. If we reduce the first without reducing the second, we're not really saving human time.","正因如此，人力时间是一笔双面账：我们既要算花在代码审查上的时间，也要算清理劣质代码所引入缺陷的时间。如果只压低了前者，却没能压低后者，那其实并没有真正省下人的时间。",""],
  ["p","So, our goal is that the majority of pull requests in our Claude Code repos (the CLI, the desktop and web apps, and the mobile apps) should merge with a maximum of one person in the loop (who could be the author) without an increase in reverts or incidents.","因此，我们定下的目标是：在 Claude Code 的各个代码库（涵盖 CLI、桌面端、Web 端以及移动端应用）中，绝大多数 PR 最多只需一人参与（可以是作者本人）即可完成合入，且不能导致回滚或事故上升。",""],
  ["p","We track our human time in terms of median human approvals per PR (along with the 95th percentile), the number of human comments, and how long a PR waits on a person. We use the revert and incident rates as a guardrail: if these metrics increase, we haven't reduced human time, just relocated it.","我们通过几项指标追踪人力投入：每份 PR 的人工批准数中位数（以及 P95 分位值）、人工评论数，以及 PR 等待人工处理的耗时。同时，我们以回滚率和事故率作为护栏——一旦这些指标抬头，就说明我们并没有省下人的时间，只是把它转移到了别处。",""],
  ["h","What's the journey of a change?","一次变更的完整旅程",""],
  ["p","A typical change, whether it's from an engineer's laptop or a Claude session in Slack, goes through multiple layers of review.","一次典型的代码变更，无论发起于工程师的笔记本电脑，还是 Slack 里的某次 Claude 会话，都会历经多层审查。",""],
  ["img","asset:journey.jpg","流程图《一次变更的完整历程》：展示一次典型的 Claude Code 变更从作者本地走向用户的全流程，依次经过 PR 提交前验证、CI 检查、Claude 代码审查、安全审查、按风险分级批准、合入队列、功能开关与分阶段发布，以及上线观察、向前修复或回滚。","1370/1236"],
  ["p","Above is the typical Claude Code change, from the author's environment to production. Most of this process is automated, with human attention focused on the risky part.","上图展示了一次典型的 Claude Code 变更从作者环境一路推进到生产环境的过程。整条流水线绝大部分环节都已自动化，人的注意力只集中在真正有风险的部分。",""],
  ["p","We have six layers of checks with a rollback mechanism to handle any issues that get through.","我们构建了六层检查防线，并在最后配套了回滚机制，专门兜底任何漏网的问题。",""],
  ["img","asset:layers.jpg","示意图《层层设防，而非单点把关》：展示六层检查（提交前验证、必跑 CI、AI 审查、安全审查、人工批准、合入队列与功能开关），以及位于底部的快速回滚兜底机制。","1370/930"],
  ["p","Each layer catches some bugs while missing others. Few bugs get through all of the layers, and if some do, we have a rollback mechanism in place.","每一层都会拦截一部分缺陷，也难免漏掉另一部分。极少有缺陷能穿透全部防线；即便真有漏网之鱼，我们也有回滚机制随时兜底。",""],
  ["h","1.Pre-PR verification:","1. PR 提交前验证",""],
  ["p","Most of our review is done before we create a PR. We ask Claude to do something runnable, such as running tests, the build, or comparing a screenshot to the design. Instead of saying the task is done, we ask it to show us the result. Then, a subagent reviews the diff with fresh context. Both these strategies are part of our guide to best practices.","我们绝大部分审查工作在创建 PR 之前就已经完成了。我们会让 Claude 执行可运行的验证操作——比如跑测试、做构建，或者把界面截图与设计稿进行比对。我们不满足于听它说“任务完成了”，而是要求它拿出可验证的结果。随后，再由一个子智能体带着全新的上下文独立审查 diff。这两项策略都已收录在我们的最佳实践指南中。",""],
  ["p","Before opening a PR, many of us also run a handful of internal skills -- bug hunting, diff reduction, end-to-end validation, and checking our UI changes against our design guidelines.","发起 PR 之前，团队里很多人还会运行一组内部技能，涵盖缺陷排查、精简 diff、端到端验证，以及对照设计规范核查 UI 改动。",""],
  ["p","According to Boris Cherny, who created Claude Code, equipping Claude with a verification process is probably the biggest key to higher quality outcomes.","Claude Code 的创始人 Boris Cherny 认为，为 Claude 配备验证流程，很可能是提升产出质量最关键的一招。",""],
  ["p","He estimates that a verification process improves the quality of Claude's output by a factor of two to three.","据他估算，引入验证流程能让 Claude 的产出质量提升两到三倍。",""],
  ["lead","The verification process for any given domain can be very different:","具体到不同领域，验证方式往往大相径庭：",""],
  ["p","Sometimes it's as simple as running a bash command. Sometimes it's running a test suite. Sometimes it's testing the app in a browser or phone simulator.","有时简单到只需跑一条 bash 命令，有时需要运行一整套测试套件，有时则要在浏览器或手机模拟器中实测应用。",""],
  ["p","If the automated reviewer is consistently flagging the same issue, we fix it at the source -- via the skill itself, a lint rule, or updating documentation files like:","如果自动审查系统反复报出同一类问题，我们就会从源头根治——直接改进技能本身、增补一条 lint 规则，或者更新以下这类文档：",""],
  ["p","CLAUDE.md -- The project description file that you can use to give Claude context about the project (technology stack, conventions, goals, non-goals). Claude Code pulls this file in for every single review, so we keep it brief for large codebases and reference the rest of the documentation here. When code breaks a convention in this file, or an update makes something in it out of date, the reviewer flags it.","CLAUDE.md——用于向 Claude 交代项目背景的说明文件（包括技术栈、开发约定、目标与非目标）。Claude Code 每次审查都会加载这份文件，因此在大型代码库里，我们会把它写得尽量精简，只在其中索引其他文档。一旦代码违背了文件里的约定，或是某次改动导致文档内容过时，审查系统就会及时标出。",""],
  ["lead","REVIEW.md -- The file where code owners tell the reviewer what matters in their part of the code. We separately verify whether the reviewer is actually following these guidelines. Good ones are brief and focus on:","REVIEW.md——代码负责人用来告诉审查系统“自己所负责模块里哪些事情最关键”的文件。我们还会单独核验审查系统是否真的落实了这些准则。一份优秀的 REVIEW.md 应当言简意赅，重点涵盖以下几点：",""],
  ["li","Defining project failure (the docs should not lie; the config should not misroute)","界定什么是不可接受的失误（例如文档不得与事实不符，配置不得出现错误路由）",""],
  ["li","Limiting nitpicking","克制细枝末节的挑刺",""],
  ["li","Defining ignored paths","明确无需审查的忽略路径",""],
  ["li","Requiring file + line reference, not guessing filenames","要求精确标注文件路径与行号，禁止臆测文件名",""],
  ["li","Requiring top-level summary including count and clear statement of \"no issues\"","要求提供顶层摘要，列出问题总数，若无异常则明确写明“没有问题”",""],
  ["h","2. AI review on every pull request","2. 每份 PR 必经 AI 审查",""],
  ["p","Every PR receives a Claude review before a human review.","每份 PR 在进入人工审查之前，都会先由 Claude 审查一遍。",""],
  ["lead","The diff is analyzed against the entire codebase and the intent of the PR as stated by the PR author. It checks that:","系统会结合整个代码库以及作者陈述的 PR 意图来分析 diff，重点核查：",""],
  ["li","the change actually addresses the issue","变更是否真正解决了目标问题",""],
  ["li","the change fits into the larger system","变更是否与整体系统架构相契合",""],
  ["li","the change does not break other parts of the codebase","变更不会破坏代码库的其他部分",""],
  ["p","When reviewing a bug fix, the bot tries to find the root cause.","审查缺陷修复类 PR 时，审查机器人还会深挖问题的根因。",""],
  ["p","Our public product, Code Review for Claude Code, is now available to all Team and Enterprise customers. There is a lighter version for local use as well -- /code-review.","我们对外发布的产品 Code Review for Claude Code 现已向所有 Team 和 Enterprise 客户开放，同时也提供面向本地开发的轻量版命令 /code-review。",""],
  ["p","Since we released the research preview, the share of our internal PRs getting substantive review comments has gone from 16% to 54%. Code Review detects issues on the majority of PRs with more than 1,000 lines and returns clean results on most smaller PRs. Repos can be configured by admins to use Quick, Standard, or Deep modes. Deep is useful in cases where the cost of missing a single bug is higher than the time spent reviewing code.","自研究预览版发布以来，内部 PR 获得实质性审查意见的比例已从 16% 跃升至 54%。对于超过 1,000 行的大型 PR，Code Review 能在大多数情况下揪出问题；而对大多数小型 PR，则会返回无异常的结果。管理员可以按代码库配置 Quick、Standard 或 Deep 三种模式——当漏掉哪怕一个缺陷的代价都远高于审查耗时，Deep 模式就能派上大用场。",""],
  ["lead","Findings are vetted by multiple other agents before human review:","检出的问题在呈现给人之前，还会先经过多个其他智能体的交叉审核：",""],
  ["li","Multiple agents run in parallel to hunt for bugs","多个智能体并行检索缺陷",""],
  ["li","A separate vote decides if a finding is valid or a false positive, only confirming the findings that have enough votes","通过一轮独立投票判定检出项究竟是真问题还是误报，只有达到票数门槛的才会被确认",""],
  ["li","Findings that are only style/diagnostics/cleanup related are filtered out (we A/B tested these filters on our own PRs before rolling them out)","过滤掉仅涉及代码风格、诊断信息或代码清理的意见（这些过滤规则在全面推广前，都先在我们的内部 PR 上经过了 A/B 测试）",""],
  ["lead","The remaining findings are presented as inline comments, ordered by severity level and marked as:","留存下来的问题会以行内评论的形式展示，按严重程度排序，并分为三个等级：",""],
  ["li","Important","重要（Important）",""],
  ["li","Nit","细节建议（Nit）",""],
  ["li","Pre-existing (so we don't unfairly penalize the author for bugs that were not introduced by the PR)","既有问题（Pre-existing）——避免让作者替并非本 PR 引入的旧缺陷背锅",""],
  ["p","All findings must be addressed -- fixed or the thread is resolved with a reason. In many cases, an agent will fix the problem overnight so the author returns to a PR that's already been through another review pass.","所有审查意见都必须闭环处理——要么直接修复，要么说明理由后关闭讨论串。很多时候，智能体会在夜间把问题修掉，等作者回来时，看到的已经是又过了一轮审查的 PR。",""],
  ["h","3. Security review that can block","3. 具备阻断能力的安全审查",""],
  ["p","We also run an automated security review. No PR can be merged while there is still an open finding (either from the code review or the security review). The author can either fix the issue or close the thread with a short reason (how we deal with a false positive).","我们还会运行自动化安全审查。无论是代码审查还是安全审查，只要还有未解决的问题，PR 就无法合入。作者既可以选择修复，也可以附上简短理由关闭讨论串——这就是我们处理误报的方式。",""],
  ["p","A finding will be auto-closed if a subsequent commit addresses the problem. You can set up the same thing with the open-source security review GitHub Action, or the /security-review command. See automated security reviews in Claude Code for a guide on how to set this up.","一旦后续提交解决了相应问题，该条审查意见就会自动关闭。你可以借助开源的安全审查 GitHub Action 或 /security-review 命令搭建同样的流程，具体配置方法可参阅 Claude Code 自动化安全审查指南。",""],
  ["h","4. Automated checks that block","4. 具备阻断能力的自动检查",""],
  ["p","Standard checks: lint, type checks, tests on all platforms, build. (We wrote about how we scaled CI here.) A typical CLI PR can have dozens of checks run before anyone looks at it. The PR template has questions about how the change was tested and how to revert it. Claude can answer those for you, but the author is responsible for reviewing them.","标准检查涵盖 lint、类型检查、全平台测试以及构建（关于我们如何扩展 CI，此前已有专文介绍）。一份典型的 CLI PR 在进入人工视野之前，往往已经跑完了几十项检查。PR 模板中还要求填写测试方式和回滚方案——Claude 可以代为作答，但最终把关的责任仍在作者本人。",""],
  ["h","5. Human approval, scaled by risk","5. 按风险分级的人工批准",""],
  ["p","Some changes are more risky than others (e.g. a docs fix vs. an auto-updater change), so they require different levels of review.","不同变更的风险差异很大（比如修改文档与改动自动更新程序完全不是一个量级），因此所需的审查力度也各不相同。",""],
  ["img","asset:tiers.jpg","风险分级示意图：低风险变更（文档、文案、纯内部功能、置于功能开关后的增量改动）在自动审查与安全检查通过后无需人工批准；中风险变更（常规产品改动，以及缓存、自动更新程序或系统提示词等敏感区域）需要一人批准；高风险变更（最高风险代码，外加少量始终要求双人复核的路径）需要两人批准。","1324/562"],
  ["p","The tier is determined by the change, not the author. A classifier determines the risk level based on the change. Another classifier determines if a particular change actually requires another approval, even if the tier does not say it does. Some paths always require another approval -- anything marked as sensitive by owners, and any CI workflow file.","风险等级由变更本身决定，而非由作者决定。一个分类器负责根据变更内容判定风险级别，另一个分类器则判断即便当前级别未作要求，某项特定变更是否仍需额外增加一次批准。此外，有些路径始终需要额外审批，包括被代码负责人标记为敏感的任何代码，以及所有 CI 工作流文件。",""],
  ["p","Only authors on the repo's trusted list receive relaxed review requirements, and that's generally the team that owns the repo. All others require a second person to approve. Agent approvals don't count as human approvals. Automated review can clear a low-risk change, but it can't stand in for a human when one is required.","只有列入代码库受信名单的作者才能适用放宽后的审查规则，这类人员通常就是该代码库的归属团队；其他所有贡献者都需要第二人批准。智能体的批准不能算作人工批准——自动审查可以放行低风险变更，但凡是明确需要人工把关的环节，它绝不能越俎代庖。",""],
  ["p","The author of the change is responsible for it, so if an agent authors a PR the operator of the agent is always counted as one of the required reviewers. A PR approval is only good for one commit. If a new commit lands that can't be trusted (e.g. an agent pushed something, or someone resolved a merge by hand), the PR must be reapproved.","变更作者必须对改动负责，因此只要 PR 是由智能体发起的，驱动该智能体的操作者就始终算作必选审查人之一。每次 PR 批准仅针对单次提交有效——一旦有不可信的新提交进入（例如智能体推送了代码，或有人手动解决了合并冲突），整份 PR 就必须重新获得批准。",""],
  ["h","6. Merge queue, feature flags and staged rollouts","6. 合入队列、功能开关与分阶段发布",""],
  ["p","The merge queue ensures that all the checks run on main with the change applied. This prevents merging two successful PRs into a broken main. Typically, new features are rolled out behind a feature flag, with Anthropic employees getting access first. Because we use the product extensively, we often notice regressions before our users do.","合入队列会确保所有检查都在应用了当前变更的 main 分支上重新运行，从而避免两份各自通过检查的 PR 合并到一起后反而把 main 分支搞坏。通常，新功能都会藏在功能开关之后，率先向 Anthropic 内部员工开放。由于我们自己是这款产品的重度用户，往往能在外部用户察觉之前就发现回归缺陷。",""],
  ["p","When we roll out publicly, changes go to the latest channel first, and the stable channel trails behind.","面向公众发布时，变更会先推送到 latest 通道，stable 通道随后跟进。",""],
  ["h","7. Fast feedback and rollback","7. 快速反馈与回滚",""],
  ["p","Some bad merges will inevitably make it through. This is our last line of defense, focused on identifying these as quickly as possible. Changes behind feature flags can be disabled without deploying.","有问题的合入终究难免会有漏网之鱼。这是我们的最后一道防线，核心在于以最快速度将其识别出来。置于功能开关后的变更，甚至无需重新部署就能直接关闭。",""],
  ["p","Claude Code runs a weekly on-call rotation and any incident reviews involve looking back to see what layer should have caught the problem. It's still up to the author and on-call to notice bad merges, in addition to monitoring the revert and incident dashboards. We don't yet have circuit breaker mechanisms that adjust approval requirements based on these, but it's something we're looking into as we're making progress toward less human intervention in merging.","Claude Code 团队实行每周轮值制度，每次事故复盘都会追问：这个问题原本该由哪一层防线拦下？除了紧盯回滚与事故监控面板之外，识别有问题的合入目前仍主要依赖作者和值班工程师。我们尚未上线根据这些指标动态调整审批要求的熔断机制，不过随着团队持续向“减少合入环节人工干预”的目标迈进，这正是我们正在探索的方向。",""],
  ["p","One team member noted that slowing down and reducing output can actually improve accuracy, but that's mostly because the amount of work being done decreases overall. Our priority is really on improving our ability to identify and correct issues quickly.","有团队成员指出，放慢节奏、减少产出确实能提升准确率，但这多半只是因为总体工作量变小了。我们真正优先投入的，是提升快速发现并修复问题的能力。",""],
  ["h","How we make the reviewer better","我们如何持续打磨审查系统",""],
  ["lead","Our code review process is an ongoing cycle of improvement:","我们的代码审查流程是一个持续演进的闭环：",""],
  ["p","We use incidents as an evaluation metric. The team collected incident-causing PRs, their fix-forwards and reverts, and had the engineers who understand the codebase verify the location and correctness of each bug. The review system is evaluated daily against this collection.","我们以事故作为评估标尺。团队收集了所有引发事故的 PR 及其对应的向前修复与回滚记录，再交由熟悉代码库的工程师逐一核验每个缺陷的准确位置与定性。这套审查系统每天都会基于这份样本集跑一遍评估。",""],
  ["img","asset:evals.jpg","示意图《事故即评估集》：由历史事故与回滚记录构成，每日自动运行。闭环流程为：事故或回滚 → 经专家核验的案例 → 纳入评估集；每当改动审查系统（提示词、工具或底层模型）时，每日对照全量案例打分，得分提升则保留，否则弃用，并进入下一轮迭代。","1370/584"],
  ["p","Every incident adds to the collection and every change to the review system is evaluated against the entire collection.","每发生一起新事故，就会被沉淀进这份样本集；对审查系统所做的每一次改动，也都会对照全量样本接受检验。",""],
  ["p","To measure noise, we observe how humans react to the review comments. It's easy to improve our bug-finding rate if we're okay with reporting lots of non-bugs, so this needs to be regulated. We categorize each review comment into how the person on the PR handled it: fixed the issue, rejected it, clarified it as intentional, or decided it didn't matter. Additionally, we run the review system on PRs we know to be clean and observe how often the system reports something that would have resulted in a harmful change.","为了度量噪声水平，我们追踪开发者对每条审查意见的实际反应。如果放任系统把大量非缺陷也当成问题报出来，拉高检出率轻而易举，因此必须严加约束。我们按开发者的处理方式将每条审查意见归为四类：按建议修复、直接驳回、说明系有意为之，或判定无关紧要。此外，我们还会拿已知无问题的 PR 测试审查系统，观察它多频繁会报出一旦采纳反而有害的建议。",""],
  ["p","Our stated priorities are first, detecting real bugs, and second, reducing the number of review cycles.","我们的优先级非常明确：第一是揪出真正的缺陷，第二是压缩审查轮次。",""],
  ["p","It's more costly for an author to have to deal with a review comment when they're an agent. It only takes a second for a human to dismiss a nit, but when an agent has to address it, this results in another commit, and another cycle of review.","当 PR 作者是智能体时，消化一条审查意见的代价会高得多。人类工程师花一秒钟就能随手划掉一条无关痛痒的细节建议，但若交给智能体去处理，就会触发一次新提交，紧接着又是一轮全新的审查。",""],
  ["p","The review process must converge. It's possible for an agent author and an agent reviewer to cycle forever. We observed one PR in our CLI project cycle more than fifty times overnight, due to the back-and-forth between the agent author and the agent reviewer. This cycle was stopped manually, but it could have gone on indefinitely.","审查流程必须能够收敛，否则智能体作者与智能体审查者很可能陷入无休止的死循环。我们就曾在 CLI 项目里见过一份 PR，因为双方来回拉锯，一夜之间跑了五十多轮审查——最后还是靠人工强行叫停，否则它大概率会一直循环下去。",""],
  ["p","When we ran git blame on what the review system kept flagging, ~59% of it was code that had been there since its first pass. Essentially, the review system was rarely finding new bugs, but finding a few more old ones on each cycle.","我们用 git blame 溯源审查系统反复报出的问题，发现其中约 59% 指向的都是从第一轮审查起就原封不动的代码。说白了，系统很少在发现新引入的缺陷，只是每一轮都在旧代码里多挑出几个原先没报出来的毛病。",""],
  ["lead","We made this worse because we had gotten into the habit of running several review cycles by default, because each cycle can find a different bug. While it can be useful to iterate through several review cycles for a high-risk change, it's not needed for every PR. Our team started tracking the number of cycles-to-pass in addition to recall, and updated re-review to:","更雪上加霜的是，我们过去习惯默认多跑几轮审查，指望每一轮都能捞出不同的缺陷。这对高风险变更或许有价值，却没必要套用在每份 PR 上。于是团队在召回率之外新增了“通过所需轮次”指标，并对复审机制做了如下调整：",""],
  ["li","Limit the number of cycles. The review system asks the author to re-evaluate the approach after three cycles.","限制审查轮次：超过三轮后，审查系统会要求作者重新审视整体方案。",""],
  ["li","Limit re-review to just diff after the initial cycles.","初期轮次过后，复审仅针对新增 diff 进行。",""],
  ["li","Specify the class of bugs, so the author can correct all of them, not just one line.","明确指出缺陷所属类型，让作者一并根治同类问题，而不是头痛医头地只改某一行。",""],
  ["li","Avoid re-reporting issues already observed.","避免反复上报此前已经检出过的问题。",""],
  ["p","The review agents are also run on the current codebase overnight, helping us identify historical bugs before they propagate.","此外，审查智能体还会在夜间扫描现有代码库，帮我们在历史缺陷进一步扩散之前提前将其揪出。",""],
  ["img","asset:convergence.jpg","数据图表《可收敛的审查》：对比内部 PR 在引入 Convergence 机制前后的表现。经一轮审查并修复即通过的比例从 65% 升至 78%；耗时五轮及以上的比例从 8.9% 骤降至 1.5%；平均通过所需审查轮次从 2.08 降至 1.32。","1370/698"],
  ["cap","Reduction in the average number of review rounds per internal pull request after Convergence.","引入 Convergence 后，每份内部 PR 平均审查轮次的下降情况。",""],
  ["h","Humans in the loop","人在回路中",""],
  ["lead","Having a senior engineer stop working to review a common error is an expensive process compared to automating that process. Human reviewers are still essential for some tasks:","与自动化检查相比，让一位资深工程师停下手头工作去审查常规低级错误，代价实在太高。但在以下几类任务中，人工审查依然无可替代：",""],
  ["li","Should we even build this? Deciding whether or not to build something, setting the vision, taste, and goals for the product.","这东西到底该不该做？判断某项需求是否值得投入，为产品定下愿景、品味与方向。",""],
  ["p","One team that claims they have solved the bottleneck of code review still performs human review for changes from outside the team to ensure that it is the right thing to build.","即便有团队宣称已经彻底攻克了代码审查瓶颈，面对来自团队外部的变更时，他们依然会坚持人工审查，只为确认这件事本身确实值得做。",""],
  ["li","Auditing dangerous code (billing, auto-updater, CI workflows).","审计高危代码（计费、自动更新程序、CI 工作流）。",""],
  ["li","Architecture review, because those choices set the conventions others follow.","架构审查——因为架构决策会奠定后续所有人遵循的规范。",""],
  ["li","Verifying proofs (test output, commands run, screenshots, reviewer comments). If you can't describe what the checks would miss, don't ask for a 👍, you need a real review!","核验验证证据（测试输出、执行过的命令、截图以及审查意见）。如果连你自己都说不清现有检查可能会漏掉什么，就别只图别人随手点个 👍，你需要的是一次货真价实的审查！",""],
  ["li","Taking responsibility. A person answers for every change that ships, whoever typed it.","承担责任。无论代码是谁敲出来的，每一次上线的变更都必须有具体的人来担责。",""],
  ["h","Team context","团队共享上下文",""],
  ["p","Code review has always served the dual purpose of communicating codebase changes. Reading the diff of a colleague's change is how people usually understand what has changed, and how the codebase works. If the bulk of the reading is done by machines, what becomes the way to learn the codebase?","代码审查向来还肩负着另一重使命：在团队内部同步代码库的演进。阅读同事提交的 diff，曾是大家了解改动内容、摸清代码库运作方式的主要途径。既然绝大部分代码阅读现在都交给了机器，人又该如何熟悉代码库呢？",""],
  ["p","We don't have any formal mechanism for this. No member of the team has a full mental model of Claude Code in their head, nor do we think anyone needs to. Rather, when anyone wants to learn about a piece of the codebase, they ask Claude to generate an explainer about that exact slice. It only takes a few minutes and the explainer is always up to date.","对此我们并没有设立什么正式机制。团队里没有谁在脑子里装着 Claude Code 完整的心智模型，我们也不认为有必要如此。每当有人想了解代码库的某个模块，直接让 Claude 针对那一小块生成一份讲解即可——只需几分钟，而且内容永远与最新代码同步。",""],
  ["img","asset:explainer.jpg","示意图《在团队中共享上下文》：既然大部分代码阅读交给了机器，人该如何学习代码库？没有人在脑子里背下完整的心智模型；你只需针对特定模块向 Claude 提问（例如“Claude Code 如何读取托管设置？”），它就能在几分钟内生成一份贴合当前代码的讲解；部分成员还会更进一步，让 Claude 生成小型可视化 Artifact。为即将动手的模块生成专属讲解，远比逐行硬啃琐碎的 diff 更有收获。","3200/1800"],
  ["p","For some of us, we go the extra step and have Claude generate a mini artifact that visualizes this area and teaches it in our preferred style.","我们当中有些人还会再迈一步，让 Claude 生成一个小型的可视化 Artifact，以自己偏好的方式把这块逻辑讲透。",""],
  ["p","This is a better way to focus our human attention than reading trivial diffs line by line, which teaches you very little (e.g. a one-line copy change). Creating an explainer about the module you're going to change teaches you a lot.","相比逐行阅读那些营养寥寥的琐碎 diff（比如只改了一行文案），这种做法能把人的注意力花在刀刃上。在动手修改某个模块前先为它生成一份讲解，往往能让你收获颇丰。",""],
  ["p","Plus, we're generally open by default, working in open Slack channels, and seeing what others are building as they build it.","此外，我们整体奉行“默认公开”的协作方式，日常工作都在公开的 Slack 频道中推进，大家随时都能看到彼此正在构建什么。",""],
  ["h","\"You land it, you own it\"","“谁合入，谁负责”",""],
  ["lead","If you merge a small or medium change, and something still goes wrong, the general expectation is that you usually fix it yourself. There are a few reasons why this doesn't spiral out of control:","如果你合入了一项中小型变更却依然出了问题，团队的默认共识是你自己负责修好。这种模式之所以不会失控，原因有几点：",""],
  ["li","Small changes that are easy to review, debug, and revert.","单次变更粒度小，便于审查、排查与回滚。",""],
  ["li","Everything can be reverted. Feature flags, reverts, and staged rollouts can reverse most mistakes in minutes.","一切皆可回滚。借助功能开关、快速回滚和分阶段发布，绝大多数失误都能在几分钟内撤回。",""],
  ["li","Blast radius sets the bar. More expensive code gets more eyes and validation.","爆炸半径决定审查门槛。一旦出错代价高昂的代码，自然会配以更多双眼睛和更严格的验证。",""],
  ["li","Regressions are surfaced quickly by telemetry and internal usage.","借助遥测数据与内部重度使用，回归缺陷会被迅速暴露出来。",""],
  ["li","It's not a blame game. The person who fixes the issue owns it because they have the most context. Incident reviews consider the system.","这不是一场互相推诿的追责游戏。由修复者来主导处理，纯粹是因为他们掌握着最充分的上下文；而事故复盘关注的始终是系统本身。",""],
  ["p","Plus, much of the team shares responsibilities by working in open channels. Anyone can see what others are building, join in on the conversation, or have Claude look for gaps. Feedback also comes from non-code owners. That openness is a big part of why quality stays high without a gate on every line.","而且，团队里相当一部分责任是通过在公开频道协作来共同分担的。所有人都能看到同事正在做什么，随时参与讨论，或者让 Claude 顺手查缺补漏。很多反馈也来自并非代码负责人的成员。正是这种开放透明，让我们无需对每一行代码都层层设卡，依然能维持高水准的质量。",""],
  ["h","Changing course","及时转向",""],
  ["p","With agents, it is cheap to start new work, but sometimes you shouldn't. This typically arises when someone in the channel calls out the proposed change as an invalid path (citing previous decisions or suggesting a better path), and the author either closes the PR or changes the implementation.","有了智能体之后，启动一项新工作的成本极低，但有时候其实不该贸然动工。常见情形是：频道里有人指出某个提议的方向行不通（比如援引过往决策，或给出更优方案），作者便会果断关闭 PR 或调整实现。",""],
  ["p","Because it was easy to write the code in the first place, it doesn't feel like a loss to close the PR. The key is to pivot early in the thread, instead of waiting until the end to make a blocking comment on a finalized PR.","正因为最初写代码本身就没费多少劲，直接关掉 PR 也不会让人觉得可惜。关键在于讨论初期就及早调头，而不是拖到最后，才在一份已经定稿的 PR 上抛出阻断性意见。",""],
  ["h","How to implement","如何落地实践",""],
  ["p","Most of the components of this approach are already available to your team.","这套体系中的绝大多数环节，你的团队现在就能直接用起来。",""],
  ["h3","Before the pull request","提交 PR 之前",""],
  ["li","Give the agent a checklist of checks it can run. List these checks in a short CLAUDE.md file","给智能体一份可执行的检查清单，并整理进精简的 CLAUDE.md 文件中",""],
  ["li","Set up the agent to call formatters and linters via hooks","配置智能体通过钩子自动调用代码格式化工具与 linter",""],
  ["li","Run /code-review and /security-review locally or have a new-context subagent review the changes","在本地运行 /code-review 和 /security-review，或交由携带全新上下文的子智能体独立审查变更",""],
  ["li","Create a REVIEW.md, and use it to track recurring review issues","创建一份 REVIEW.md，持续记录审查中反复暴露的问题",""],
  ["h3","On every pull request","针对每一份 PR",""],
  ["li","Enforce CI","强制执行 CI 检查",""],
  ["li","Update your PR template with \"Testing\", \"Risk\" and \"How to revert\"","在 PR 模板中加入“测试”“风险”与“如何回滚”三项",""],
  ["li","On one repo, add an AI reviewer (Code Review for Claude Code, or the Claude Code GitHub Action), and iterate on your REVIEW.md for a few weeks before rolling it out to more repos.","先挑选单个代码库接入 AI 审查（Code Review for Claude Code 或 Claude Code GitHub Action），持续打磨 REVIEW.md 数周后，再向更多代码库推广。",""],
  ["li","Add an automated security review","引入自动化安全审查",""],
  ["li","Require that all review threads be resolved before merging","要求合入前必须关闭所有审查讨论串",""],
  ["li","Apply review rigor according to risk: a quick pass for routine changes, and a thorough review for high-risk areas (where bugs are expensive). Code Review has Quick, Standard and Deep levels.","按风险高低分级把关：常规变更快速过一遍即可，高风险区域（缺陷代价高昂之处）则要深度审查。Code Review 提供了 Quick、Standard 和 Deep 三档模式。",""],
  ["li","Limit the number of review rounds, and after a few rounds, just review the new diff.","为审查轮次设定上限，跑完最初几轮后仅针对新增 diff 进行复审。",""],
  ["h3","Approval","审批机制",""],
  ["li","Define risk levels, which are set based on the change, not the author. Start strict, and progressively relax as you see evidence.","制定风险分级标准，依据变更本身而非作者来划定等级；初期从严执行，待积累足够证据后再逐步放宽。",""],
  ["li","Reserve lenient approval paths for trusted authors.","仅向受信作者开放宽松的审批通道。",""],
  ["li","Bot approvals cannot be used to satisfy a required approval. Dismiss any approvals when new commits are pushed.","机器人的批准不能抵充必需的人工审批；一旦有新提交推送，自动撤销此前的所有批准。",""],
  ["li","Designate humans as the approvers for code and policies controlling auth, billing, CI, and release workflows, as well as installers. Use CODEOWNERS and branch protection for this.","借助 CODEOWNERS 与分支保护规则，强制指定由人工审批涉及鉴权、计费、CI、发布流程以及安装程序的代码与策略。",""],
  ["h3","Merging and post-merge","合入与上线之后",""],
  ["li","Set up a merge queue","搭建合入队列",""],
  ["li","Experiment with feature flags","尝试引入功能开关",""],
  ["li","Launch to internal users first","优先向内部用户发布",""],
  ["li","Roll out in stages","分阶段逐步放量",""],
  ["li","Create a one-step revert mechanism","打造一键回滚机制",""],
  ["li","Build a set of evals by logging incidents and reverts","通过沉淀事故与回滚记录，构建专属评估集",""],
  ["li","Rescore the reviewer any time you change its prompts, tools or model","每次调整审查系统的提示词、工具或模型后，都重新跑一遍评分",""],
  ["li","Track human effort, using reverts and incident rates as guardrails","持续追踪人力投入，并以回滚率和事故率作为护栏",""],
  ["h","Where this is headed","未来的演进方向",""],
  ["p","Code Review was announced with the intention that the final approval decision would still be made by a human. All the product does is post its findings. But in our own repos, we are going further: Owners are deciding which low-risk changes can be merged automatically when the automated checks pass. And this boundary will continue to evolve.","Code Review 发布时的初衷，仍是把最终批准权交给人，产品本身只负责提交审查发现。不过在内部代码库中，我们走得更远一步：代码负责人正在界定哪些低风险变更在通过所有自动检查后可以直接自动合入。这条人机边界未来还将持续演进。",""],
  ["p","So whenever our reviewers miss something, we ask ourselves what wasn't in the model's context, and turn that into a CLAUDE.md file, a skill or a new check. And we haven't changed our goal: To reduce the amount of human effort per change while keeping our revert rate no higher than it is now.","因此，每当审查系统出现漏报，我们都会追问“模型的上下文里缺了什么”，然后把它固化为 CLAUDE.md 规则、一项技能或一条新检查。我们的核心目标始终未变：在不推高现有回滚率的前提下，持续降低单次变更所需的人力投入。",""],
  ["p","So if you also allow agents to create pull requests, please let us know what checks you've automated, what requires a human, and what we're getting wrong.","如果你们同样允许智能体发起 PR，欢迎和我们分享：你们把哪些检查自动化了？哪些环节仍离不开人工？以及我们还有哪些地方做错了？",""],
  ["p","A rewrite of our original article and checked with Pangram.","本文基于我们此前的原文改写，并已通过 Pangram 检测。",""]
];
const G = {
  "access": "\u02C8\xE6kses|n.|\u4F7F\u7528\u6743\u9650",
  "according": "\u0259\u02C8k\u0254\u02D0rd\u026A\u014B|prep.|\u6839\u636E\uFF08according to\uFF09",
  "accuracy": "\u02C8\xE6kj\u0259r\u0259si|n.|\u51C6\u786E\u6027",
  "additionally": "\u0259\u02C8d\u026A\u0283\u0259n\u0259li|adv.|\u6B64\u5916",
  "address": "\u0259\u02C8dres|v.|\u89E3\u51B3",
  "admin": "\u02C8\xE6dm\u026An|n.|\u7BA1\u7406\u5458",
  "agent": "\u02C8e\u026Ad\u0292\u0259nt|n.|\u667A\u80FD\u4F53",
  "announce": "\u0259\u02C8na\u028Ans|v.|\u5BA3\u5E03",
  "approach": "\u0259\u02C8pro\u028At\u0283|n.|\u65B9\u6CD5",
  "approval": "\u0259\u02C8pru\u02D0vl|n.|\u6279\u51C6",
  "approximately": "\u0259\u02C8pr\u0251\u02D0ks\u026Am\u0259tli|adv.|\u5927\u7EA6",
  "architecture": "\u02C8\u0251\u02D0rk\u026Atekt\u0283\u0259r|n.|\u67B6\u6784",
  "artifact": "\u02C8\u0251\u02D0rt\u026Af\xE6kt|n.|\u4EA7\u7269",
  "audit": "\u02C8\u0254\u02D0d\u026At|v.|\u5BA1\u8BA1",
  "auth": "\u0254\u02D0\u03B8|n.|\u9274\u6743",
  "auto-updater": "\u02C8\u0254\u02D0to\u028A\u02CC\u028Cpde\u026At\u0259r|n.|\u81EA\u52A8\u66F4\u65B0\u7A0B\u5E8F",
  "automate": "\u02C8\u0254\u02D0t\u0259me\u026At|v.|\u4F7F\u81EA\u52A8\u5316",
  "automated": "\u02C8\u0254\u02D0t\u0259me\u026At\u026Ad|adj.|\u81EA\u52A8\u5316\u7684",
  "automatically": "\u02CC\u0254\u02D0t\u0259\u02C8m\xE6t\u026Akli|adv.|\u81EA\u52A8\u5730",
  "automation": "\u02CC\u0254\u02D0t\u0259\u02C8me\u026A\u0283n|n.|\u81EA\u52A8\u5316",
  "average": "\u02C8\xE6v\u0259r\u026Ad\u0292|n.|\u5E73\u5747",
  "back-and-forth": "\u02CCb\xE6k\u0259nd\u02C8f\u0254\u02D0r\u03B8|n.|\u6765\u56DE\u62C9\u952F",
  "billing": "\u02C8b\u026Al\u026A\u014B|n.|\u8BA1\u8D39",
  "blame": "ble\u026Am|n.|\u5F52\u548E\uFF1B\uFF08git blame\uFF09\u8FFD\u6EAF",
  "blast": "bl\xE6st|n.|\u7206\u70B8",
  "block": "bl\u0251\u02D0k|v.|\u963B\u65AD",
  "blocking": "\u02C8bl\u0251\u02D0k\u026A\u014B|adj.|\u963B\u65AD\u6027\u7684",
  "bottleneck": "\u02C8b\u0251\u02D0tlnek|n.|\u74F6\u9888",
  "boundary": "\u02C8ba\u028Andri|n.|\u8FB9\u754C",
  "branch": "br\xE6nt\u0283|n.|\u5206\u652F",
  "breaker": "\u02C8bre\u026Ak\u0259r|n.|\u65AD\u8DEF\u5668",
  "broken": "\u02C8bro\u028Ak\u0259n|adj.|\u635F\u574F\u7684\uFF1B\u51FA\u6545\u969C\u7684",
  "bulk": "b\u028Clk|n.|\u5927\u90E8\u5206",
  "categorize": "\u02C8k\xE6t\u0259\u0261\u0259ra\u026Az|v.|\u5206\u7C7B",
  "challenge": "\u02C8t\u0283\xE6l\u026And\u0292|n.|\u6311\u6218",
  "channel": "\u02C8t\u0283\xE6nl|n.|\u901A\u9053",
  "cheap": "t\u0283i\u02D0p|adj.|\u6210\u672C\u4F4E\u7684",
  "checklist": "\u02C8t\u0283ekl\u026Ast|n.|\u6E05\u5355",
  "choice": "t\u0283\u0254\u026As|n.|\u9009\u62E9",
  "CI": "\u02CCsi\u02D0\u02C8a\u026A|n.|\u6301\u7EED\u96C6\u6210\uFF08Continuous Integration\uFF09",
  "circuit": "\u02C8s\u025C\u02D0rk\u026At|n.|\u7535\u8DEF\uFF1B\u56DE\u8DEF",
  "cite": "sa\u026At|v.|\u5F15\u7528",
  "clarify": "\u02C8kl\xE6r\u0259fa\u026A|v.|\u6F84\u6E05",
  "classifier": "\u02C8kl\xE6s\u026Afa\u026A\u0259r|n.|\u5206\u7C7B\u5668",
  "cleanup": "\u02C8kli\u02D0n\u028Cp|n.|\u6E05\u7406",
  "CLI": "\u02CCsi\u02D0\u02CCel\u02C8a\u026A|n.|\u547D\u4EE4\u884C\u754C\u9762\uFF08Command Line Interface\uFF09",
  "codebase": "\u02C8ko\u028Adbe\u026As|n.|\u4EE3\u7801\u5E93",
  "colleague": "\u02C8k\u0251\u02D0li\u02D0\u0261|n.|\u540C\u4E8B",
  "comment": "\u02C8k\u0251\u02D0ment|n.|\u8BC4\u8BBA",
  "commit": "k\u0259\u02C8m\u026At|n.|\u4E00\u6B21\u63D0\u4EA4",
  "communicate": "k\u0259\u02C8mju\u02D0n\u026Ake\u026At|v.|\u4F20\u8FBE",
  "component": "k\u0259m\u02C8po\u028An\u0259nt|n.|\u7EC4\u6210\u90E8\u5206",
  "config": "k\u0259n\u02C8f\u026A\u0261|n.|\u914D\u7F6E\uFF08configuration \u7684\u7F29\u5199\uFF09",
  "configure": "k\u0259n\u02C8f\u026A\u0261j\u0259r|v.|\u914D\u7F6E",
  "consider": "k\u0259n\u02C8s\u026Ad\u0259r|v.|\u8003\u8651",
  "consideration": "k\u0259n\u02CCs\u026Ad\u0259\u02C8re\u026A\u0283n|n.|\u8003\u91CF",
  "consistently": "k\u0259n\u02C8s\u026Ast\u0259ntli|adv.|\u4E00\u8D2F\u5730",
  "context": "\u02C8k\u0251\u02D0ntekst|n.|\u4E0A\u4E0B\u6587",
  "continuously": "k\u0259n\u02C8t\u026Anju\u0259sli|adv.|\u6301\u7EED\u5730",
  "control": "k\u0259n\u02C8tro\u028Al|v.|\u63A7\u5236",
  "convention": "k\u0259n\u02C8ven\u0283n|n.|\u7EA6\u5B9A",
  "converge": "k\u0259n\u02C8v\u025C\u02D0rd\u0292|v.|\u6536\u655B",
  "convergence": "k\u0259n\u02C8v\u025C\u02D0rd\u0292\u0259ns|n.|\u6536\u655B\uFF1B\u8D8B\u8FD1",
  "conversation": "\u02CCk\u0251\u02D0nv\u0259r\u02C8se\u026A\u0283n|n.|\u5BF9\u8BDD\uFF1B\u4EA4\u8C08",
  "correct": "k\u0259\u02C8rekt|v.|\u7EA0\u6B63",
  "correctness": "k\u0259\u02C8rektn\u0259s|n.|\u6B63\u786E\u6027",
  "costly": "\u02C8k\u0254\u02D0stli|adj.|\u4EE3\u4EF7\u9AD8\u7684",
  "course": "k\u0254\u02D0rs|n.|\u65B9\u5411\uFF1B\u8BFE\u7A0B",
  "current": "\u02C8k\u025C\u02D0r\u0259nt|adj.|\u5F53\u524D\u7684",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "cycle": "\u02C8sa\u026Akl|n.|\u8F6E\u6B21\uFF1B\u5FAA\u73AF",
  "dashboard": "\u02C8d\xE6\u0283b\u0254\u02D0rd|n.|\u4EEA\u8868\u76D8",
  "debug": "\u02CCdi\u02D0\u02C8b\u028C\u0261|v.|\u8C03\u8BD5",
  "decision": "d\u026A\u02C8s\u026A\u0292n|n.|\u51B3\u7B56\uFF1B\u51B3\u5B9A",
  "default": "d\u026A\u02C8f\u0254\u02D0lt|n.|\u9ED8\u8BA4",
  "defense": "d\u026A\u02C8fens|n.|\u9632\u7EBF",
  "define": "d\u026A\u02C8fa\u026An|v.|\u5B9A\u4E49",
  "deploy": "d\u026A\u02C8pl\u0254\u026A|v.|\u90E8\u7F72",
  "description": "d\u026A\u02C8skr\u026Ap\u0283n|n.|\u8BF4\u660E",
  "designate": "\u02C8dez\u026A\u0261ne\u026At|v.|\u6307\u5B9A",
  "detect": "d\u026A\u02C8tekt|v.|\u53D1\u73B0",
  "determine": "d\u026A\u02C8t\u025C\u02D0rm\u026An|v.|\u5224\u5B9A",
  "diagnostics": "\u02CCda\u026A\u0259\u0261\u02C8n\u0251\u02D0st\u026Aks|n.|\u8BCA\u65AD\u4FE1\u606F",
  "diff": "d\u026Af|n.|\u5DEE\u5F02\u5BF9\u6BD4\uFF08diff\uFF09",
  "disable": "d\u026As\u02C8e\u026Abl|v.|\u505C\u7528",
  "dismiss": "d\u026As\u02C8m\u026As|v.|\u9A73\u56DE",
  "documentation": "\u02CCd\u0251\u02D0kjumen\u02C8te\u026A\u0283n|n.|\u6587\u6863",
  "domain": "do\u028A\u02C8me\u026An|n.|\u9886\u57DF",
  "dual-sided": "\u02CCdu\u02D0\u0259l\u02C8sa\u026Ad\u026Ad|adj.|\u53CC\u9762\u7684",
  "employee": "\u026Am\u02C8pl\u0254\u026Ai|n.|\u5458\u5DE5",
  "encounter": "\u026An\u02C8ka\u028Ant\u0259r|v.|\u9047\u5230",
  "end-to-end": "\u02CCendtu\u02C8end|adj.|\u7AEF\u5230\u7AEF\u7684",
  "enforce": "\u026An\u02C8f\u0254\u02D0rs|v.|\u5F3A\u5236\u6267\u884C",
  "engineer": "\u02CCend\u0292\u026A\u02C8n\u026Ar|n.|\u5DE5\u7A0B\u5E08",
  "ensure": "\u026An\u02C8\u0283\u028Ar|v.|\u786E\u4FDD",
  "enterprise": "\u02C8ent\u0259rpra\u026Az|n.|\u4F01\u4E1A",
  "environment": "\u026An\u02C8va\u026Ar\u0259nm\u0259nt|n.|\u73AF\u5883",
  "equip": "\u026A\u02C8kw\u026Ap|v.|\u914D\u5907",
  "essential": "\u026A\u02C8sen\u0283l|adj.|\u5FC5\u4E0D\u53EF\u5C11\u7684",
  "essentially": "\u026A\u02C8sen\u0283\u0259li|adv.|\u672C\u8D28\u4E0A",
  "estimate": "\u02C8est\u026Ame\u026At|v.|\u4F30\u8BA1",
  "eval": "\u026A\u02C8v\xE6l|n.|\u8BC4\u4F30\u96C6\uFF1B\u8BC4\u4F30",
  "evaluate": "\u026A\u02C8v\xE6lju\u02CCe\u026At|v.|\u8BC4\u4F30",
  "evaluation": "\u026A\u02CCv\xE6lju\u02C8e\u026A\u0283n|n.|\u8BC4\u4F30",
  "evidence": "\u02C8ev\u026Ad\u0259ns|n.|\u8BC1\u636E",
  "evolve": "\u026A\u02C8v\u0251\u02D0lv|v.|\u6F14\u8FDB",
  "exact": "\u026A\u0261\u02C8z\xE6kt|adj.|\u6070\u597D\u7684",
  "expectation": "\u02CCekspek\u02C8te\u026A\u0283n|n.|\u9884\u671F",
  "expensive": "\u026Ak\u02C8spens\u026Av|adj.|\u4EE3\u4EF7\u9AD8\u7684",
  "experiment": "\u026Ak\u02C8sper\u026Am\u0259nt|v.|\u5C1D\u8BD5",
  "explainer": "\u026Ak\u02C8sple\u026An\u0259r|n.|\u8BB2\u89E3",
  "extensively": "\u026Ak\u02C8stens\u026Avli|adv.|\u5E7F\u6CDB\u5730",
  "factor": "\u02C8f\xE6kt\u0259r|n.|\u500D\u6570",
  "failure": "\u02C8fe\u026Alj\u0259r|n.|\u5931\u8D25",
  "false": "f\u0254\u02D0ls|adj.|\u9519\u8BEF\u7684\uFF1B\u865A\u5047\u7684",
  "feature": "\u02C8fi\u02D0t\u0283\u0259r|n.|\u529F\u80FD",
  "feedback": "\u02C8fi\u02D0db\xE6k|n.|\u53CD\u9988",
  "filename": "\u02C8fa\u026Alne\u026Am|n.|\u6587\u4EF6\u540D",
  "filter": "\u02C8f\u026Alt\u0259r|v.|\u8FC7\u6EE4",
  "finalized": "\u02C8fa\u026An\u0259la\u026Azd|adj.|\u5DF2\u5B9A\u7A3F\u7684",
  "finding": "\u02C8fa\u026And\u026A\u014B|n.|\u53D1\u73B0\u7684\u95EE\u9898",
  "fix-forward": "\u02C8f\u026Aks\u02CCf\u0254\u02D0rw\u0259rd|n.|\u5411\u524D\u4FEE\u590D",
  "flag": "fl\xE6\u0261|n.|\u5F00\u5173\uFF1B\u6807\u8BB0",
  "formatter": "\u02C8f\u0254\u02D0rm\xE6t\u0259r|n.|\u683C\u5F0F\u5316\u5DE5\u5177",
  "fresh": "fre\u0283|adj.|\u5168\u65B0\u7684\uFF1B\u65B0\u9C9C\u7684",
  "gap": "\u0261\xE6p|n.|\u7F3A\u53E3\uFF1B\u6F0F\u6D1E\uFF1B\u5DEE\u8DDD",
  "gate": "\u0261e\u026At|n.|\u5173\u5361",
  "generate": "\u02C8d\u0292en\u0259re\u026At|v.|\u751F\u6210",
  "guardrail": "\u02C8\u0261\u0251\u02D0rdre\u026Al|n.|\u62A4\u680F",
  "guideline": "\u02C8\u0261a\u026Adla\u026An|n.|\u89C4\u8303\uFF1B\u6307\u5F15",
  "handful": "\u02C8h\xE6ndf\u028Al|n.|\u5C11\u6570\u51E0\u4E2A",
  "harmful": "\u02C8h\u0251\u02D0rmfl|adj.|\u6709\u5BB3\u7684",
  "high-level": "\u02CCha\u026A\u02C8levl|adj.|\u9AD8\u5C42\u6B21\u7684",
  "high-risk": "\u02CCha\u026A\u02C8r\u026Ask|adj.|\u9AD8\u98CE\u9669\u7684",
  "historical": "h\u026A\u02C8st\u0254\u02D0r\u026Akl|adj.|\u65E2\u5F80\u7684",
  "hook": "h\u028Ak|n.|\u94A9\u5B50\uFF08\u7A0B\u5E8F\uFF09",
  "hunt": "h\u028Cnt|v.|\u641C\u5BFB",
  "identify": "a\u026A\u02C8dent\u026Afa\u026A|v.|\u8BC6\u522B",
  "implement": "\u02C8\u026Ampl\u026Ament|v.|\u843D\u5B9E",
  "implementation": "\u02CC\u026Ampl\u026Amen\u02C8te\u026A\u0283n|n.|\u5B9E\u73B0",
  "impossible": "\u026Am\u02C8p\u0251\u02D0s\u0259bl|adj.|\u4E0D\u53EF\u80FD\u7684",
  "imprecise": "\u02CC\u026Ampr\u026A\u02C8sa\u026As|adj.|\u4E0D\u7CBE\u786E\u7684",
  "improvement": "\u026Am\u02C8pru\u02D0vm\u0259nt|n.|\u6539\u8FDB\uFF1B\u63D0\u5347",
  "incident": "\u02C8\u026Ans\u026Ad\u0259nt|n.|\u4E8B\u6545",
  "increasingly": "\u026An\u02C8kri\u02D0s\u026A\u014Bli|adv.|\u8D8A\u6765\u8D8A",
  "incredible": "\u026An\u02C8kred\u0259bl|adj.|\u60CA\u4EBA\u7684",
  "indefinitely": "\u026An\u02C8def\u026An\u0259tli|adv.|\u65E0\u9650\u671F\u5730",
  "inevitably": "\u026An\u02C8ev\u026At\u0259bli|adv.|\u4E0D\u53EF\u907F\u514D\u5730",
  "initial": "\u026A\u02C8n\u026A\u0283l|adj.|\u6700\u521D\u7684",
  "inline": "\u02C8\u026Anla\u026An|adj.|\u884C\u5185\u7684",
  "installer": "\u026An\u02C8st\u0254\u02D0l\u0259r|n.|\u5B89\u88C5\u7A0B\u5E8F",
  "integrate": "\u02C8\u026Ant\u026A\u0261re\u026At|v.|\u878D\u5165",
  "intent": "\u026An\u02C8tent|n.|\u610F\u56FE",
  "intention": "\u026An\u02C8ten\u0283n|n.|\u610F\u56FE\uFF1B\u8BBE\u60F3",
  "intentional": "\u026An\u02C8ten\u0283\u0259nl|adj.|\u6709\u610F\u7684",
  "internal": "\u026An\u02C8t\u025C\u02D0rnl|adj.|\u5185\u90E8\u7684",
  "intervention": "\u02CC\u026Ant\u0259r\u02C8ven\u0283n|n.|\u5E72\u9884",
  "introduce": "\u02CC\u026Antr\u0259\u02C8du\u02D0s|v.|\u5F15\u5165",
  "invalid": "\u026An\u02C8v\xE6l\u026Ad|adj.|\u65E0\u6548\u7684",
  "investment": "\u026An\u02C8vestm\u0259nt|n.|\u6295\u5165",
  "iterate": "\u02C8\u026At\u0259re\u026At|v.|\u8FED\u4EE3",
  "journey": "\u02C8d\u0292\u025C\u02D0rni|n.|\u65C5\u7A0B",
  "laptop": "\u02C8l\xE6pt\u0251\u02D0p|n.|\u7B14\u8BB0\u672C\u7535\u8111",
  "launch": "l\u0254\u02D0nt\u0283|v.|\u53D1\u5E03",
  "lenient": "\u02C8li\u02D0ni\u0259nt|adj.|\u5BBD\u677E\u7684",
  "linter": "\u02C8l\u026Ant\u0259r|n.|\u4EE3\u7801\u68C0\u67E5\u5DE5\u5177",
  "logging": "\u02C8l\u0254\u02D0\u0261\u026A\u014B|n.|\u8BB0\u5F55\uFF1B\u65E5\u5FD7\u8BB0\u5F55",
  "loop": "lu\u02D0p|n.|\u56DE\u8DEF\uFF1B\u5FAA\u73AF",
  "loss": "l\u0254\u02D0s|n.|\u635F\u5931",
  "low-risk": "\u02CClo\u028A\u02C8r\u026Ask|adj.|\u4F4E\u98CE\u9669\u7684",
  "machine": "m\u0259\u02C8\u0283i\u02D0n|n.|\u673A\u5668",
  "majority": "m\u0259\u02C8d\u0292\u0254\u02D0r\u0259ti|n.|\u5927\u591A\u6570",
  "manually": "\u02C8m\xE6nju\u0259li|adv.|\u624B\u52A8\u5730",
  "maximum": "\u02C8m\xE6ks\u026Am\u0259m|n.|\u6700\u591A",
  "measure": "\u02C8me\u0292\u0259r|n.|\u8861\u91CF",
  "mechanism": "\u02C8mek\u0259n\u026Az\u0259m|n.|\u673A\u5236",
  "median": "\u02C8mi\u02D0di\u0259n|n.|\u4E2D\u4F4D\u6570",
  "medium": "\u02C8mi\u02D0di\u0259m|adj.|\u4E2D\u7B49\u7684",
  "mental": "\u02C8mentl|adj.|\u5FC3\u667A\u7684",
  "merge": "m\u025C\u02D0rd\u0292|v.|\u5408\u5165",
  "metric": "\u02C8metr\u026Ak|n.|\u6307\u6807",
  "misroute": "\u02CCm\u026As\u02C8ru\u02D0t|v.|\u8BEF\u8DEF\u7531",
  "miss": "m\u026As|v.|\u6F0F\u6389\uFF1B\u9519\u8FC7",
  "module": "\u02C8m\u0251\u02D0d\u0292u\u02D0l|n.|\u6A21\u5757",
  "monorepo": "\u02C8m\u0251\u02D0no\u028A\u02CCrepo\u028A|n.|\u5355\u4E00\u4EE3\u7801\u4ED3\u5E93",
  "multiple": "\u02C8m\u028Clt\u026Apl|adj.|\u591A\u4E2A\u7684",
  "nit": "n\u026At|n.|\u5439\u6BDB\u6C42\u75B5\u7684\u5C0F\u610F\u89C1",
  "nitpicking": "\u02C8n\u026Atp\u026Ak\u026A\u014B|n.|\u5439\u6BDB\u6C42\u75B5",
  "noise": "n\u0254\u026Az|n.|\u566A\u58F0",
  "non-bugs": "\u02C8n\u0251\u02D0nb\u028C\u0261z|n.|\u5E76\u975E\u7F3A\u9677\u7684\u5185\u5BB9",
  "non-code": "\u02C8n\u0251\u02D0nko\u028Ad|adj.|\u975E\u4EE3\u7801\u7684",
  "non-goals": "\u02C8n\u0251\u02D0n\u0261o\u028Alz|n.|\u975E\u76EE\u6807",
  "novel": "\u02C8n\u0251\u02D0vl|adj.|\u65B0\u5947\u7684",
  "observe": "\u0259b\u02C8z\u025C\u02D0rv|v.|\u89C2\u5BDF",
  "on-call": "\u02CC\u0251\u02D0n\u02C8k\u0254\u02D0l|adj.|\u503C\u73ED\u7684",
  "one-step": "\u02C8w\u028Cnstep|adj.|\u4E00\u952E\u7684\uFF1B\u4E00\u6B65\u7684",
  "ongoing": "\u02C8\u0251\u02D0n\u0261o\u028A\u026A\u014B|adj.|\u6301\u7EED\u8FDB\u884C\u7684",
  "open-source": "\u02CCo\u028Ap\u0259n\u02C8s\u0254\u02D0rs|adj.|\u5F00\u6E90\u7684",
  "openness": "\u02C8o\u028Ap\u0259nn\u0259s|n.|\u5F00\u653E\u6027",
  "operator": "\u02C8\u0251\u02D0p\u0259re\u026At\u0259r|n.|\u64CD\u4F5C\u8005",
  "optimize": "\u02C8\u0251\u02D0pt\u026Ama\u026Az|v.|\u4F18\u5316",
  "outcome": "\u02C8a\u028Atk\u028Cm|n.|\u7ED3\u679C",
  "output": "\u02C8a\u028Atp\u028At|n.|\u8F93\u51FA",
  "outside": "\u02CCa\u028At\u02C8sa\u026Ad|adv./adj.|\u5916\u90E8\uFF1B\u5916\u9762\u7684",
  "overnight": "\u02CCo\u028Av\u0259r\u02C8na\u026At|adv.|\u5728\u591C\u95F4",
  "owner": "\u02C8o\u028An\u0259r|n.|\u8D1F\u8D23\u4EBA",
  "parallel": "\u02C8p\xE6r\u0259lel|adv.|\u5E76\u884C\u5730",
  "particular": "p\u0259r\u02C8t\u026Akj\u0259l\u0259r|adj.|\u7279\u5B9A\u7684",
  "penalize": "\u02C8pi\u02D0n\u0259la\u026Az|v.|\u60E9\u7F5A",
  "percent": "p\u0259r\u02C8sent|n.|\u767E\u5206\u6BD4",
  "percentile": "p\u0259r\u02C8senta\u026Al|n.|\u767E\u5206\u4F4D",
  "pivot": "\u02C8p\u026Av\u0259t|v.|\u8F6C\u5411",
  "platform": "\u02C8pl\xE6tf\u0254\u02D0rm|n.|\u5E73\u53F0",
  "policy": "\u02C8p\u0251\u02D0l\u0259si|n.|\u7B56\u7565",
  "positive": "\u02C8p\u0251\u02D0z\u0259t\u026Av|n./adj.|\u9633\u6027\uFF1B\u6B63\u9762\u7684\uFF1B\uFF08false positive\uFF09\u8BEF\u62A5",
  "post-merge": "\u02CCpo\u028Ast\u02C8m\u025C\u02D0rd\u0292|n.|\u5408\u5165\u4E4B\u540E",
  "PR": "\u02CCpi\u02D0\u02C8\u0251\u02D0r|n.|Pull Request\uFF08\u62C9\u53D6\u8BF7\u6C42\uFF09\u7684\u7F29\u5199",
  "practice": "\u02C8pr\xE6kt\u026As|n.|\u5B9E\u8DF5",
  "pre-existing": "\u02CCpri\u02D0\u026A\u0261\u02C8z\u026Ast\u026A\u014B|adj.|\u65E2\u6709\u7684",
  "preferred": "pr\u026A\u02C8f\u025C\u02D0rd|adj.|\u504F\u597D\u7684",
  "preview": "\u02C8pri\u02D0vju\u02D0|n.|\u9884\u89C8\u7248",
  "previous": "\u02C8pri\u02D0vi\u0259s|adj.|\u4EE5\u524D\u7684\uFF1B\u5148\u524D\u7684",
  "previously": "\u02C8pri\u02D0vi\u0259sli|adv.|\u5148\u524D",
  "primarily": "pra\u026A\u02C8mer\u0259li|adv.|\u4E3B\u8981\u5730",
  "priority": "pra\u026A\u02C8\u0254\u02D0r\u0259ti|n.|\u4F18\u5148\u4E8B\u9879",
  "production": "pr\u0259\u02C8d\u028Ck\u0283n|n.|\u751F\u4EA7\u73AF\u5883",
  "progress": "\u02C8pr\u0251\u02D0\u0261res|n.|\u8FDB\u5C55",
  "progressively": "pr\u0259\u02C8\u0261res\u026Avli|adv.|\u9010\u6B65\u5730",
  "prompt": "pr\u0251\u02D0mpt|n.|\u63D0\u793A\u8BCD",
  "proof": "pru\u02D0f|n.|\u8BC1\u636E",
  "propagate": "\u02C8pr\u0251\u02D0p\u0259\u0261e\u026At|v.|\u6269\u6563",
  "proposed": "pr\u0259\u02C8po\u028Azd|adj.|\u62DF\u8BAE\u7684",
  "protection": "pr\u0259\u02C8tek\u0283n|n.|\u4FDD\u62A4",
  "publicly": "\u02C8p\u028Cbl\u026Akli|adv.|\u516C\u5F00\u5730",
  "queue": "kju\u02D0|n.|\u961F\u5217",
  "quickly": "\u02C8kw\u026Akli|adv.|\u8FC5\u901F\u5730",
  "radius": "\u02C8re\u026Adi\u0259s|n.|\u534A\u5F84\uFF1B\u5F71\u54CD\u8303\u56F4",
  "rapidly": "\u02C8r\xE6p\u026Adli|adv.|\u8FC5\u901F\u5730",
  "rarely": "\u02C8rerli|adv.|\u5F88\u5C11",
  "re-evaluate": "\u02CCri\u02D0\u026A\u02C8v\xE6lju\u02CCe\u026At|v.|\u91CD\u65B0\u8BC4\u4F30",
  "re-reporting": "\u02CCri\u02D0r\u026A\u02C8p\u0254\u02D0rt\u026A\u014B|n.|\u91CD\u590D\u62A5\u544A",
  "re-review": "\u02CCri\u02D0r\u026A\u02C8vju\u02D0|n.|\u590D\u5BA1",
  "reapproved": "\u02CCri\u02D0\u0259\u02C8pru\u02D0vd|v.|\u91CD\u65B0\u6279\u51C6",
  "recall": "\u02C8ri\u02D0k\u0254\u02D0l|n.|\u53EC\u56DE\u7387",
  "recurring": "r\u026A\u02C8k\u025C\u02D0r\u026A\u014B|adj.|\u53CD\u590D\u51FA\u73B0\u7684",
  "reduction": "r\u026A\u02C8d\u028Ck\u0283n|n.|\u51CF\u5C11",
  "reference": "\u02C8ref\u0259r\u0259ns|n.|\u5F15\u7528",
  "regression": "r\u026A\u02C8\u0261re\u0283n|n.|\u56DE\u9000",
  "regulate": "\u02C8re\u0261jule\u026At|v.|\u7EA6\u675F",
  "relax": "r\u026A\u02C8l\xE6ks|v.|\u653E\u5BBD",
  "relaxed": "r\u026A\u02C8l\xE6kst|adj.|\u653E\u5BBD\u7684\uFF1B\u653E\u677E\u7684",
  "relocate": "\u02CCri\u02D0lo\u028A\u02C8ke\u026At|v.|\u8F6C\u79FB",
  "remaining": "r\u026A\u02C8me\u026An\u026A\u014B|adj.|\u5269\u4E0B\u7684",
  "repo": "\u02C8ri\u02D0po\u028A|n.|\u4EE3\u7801\u5E93\uFF08repository \u7684\u7F29\u5199\uFF09",
  "request": "r\u026A\u02C8kwest|n.|\u8BF7\u6C42",
  "require": "r\u026A\u02C8kwa\u026A\u0259r|v.|\u8981\u6C42",
  "requirement": "r\u026A\u02C8kwa\u026A\u0259rm\u0259nt|n.|\u8981\u6C42",
  "rescore": "\u02CCri\u02D0\u02C8sk\u0254\u02D0r|v.|\u91CD\u65B0\u8BC4\u5206",
  "research": "r\u026A\u02C8s\u025C\u02D0rt\u0283|n.|\u7814\u7A76",
  "resolve": "r\u026A\u02C8z\u0251\u02D0lv|v.|\u89E3\u51B3\uFF1B\u5173\u95ED",
  "responsibility": "r\u026A\u02CCsp\u0251\u02D0ns\u0259\u02C8b\u026Al\u0259ti|n.|\u8D23\u4EFB",
  "responsible": "r\u026A\u02C8sp\u0251\u02D0ns\u0259bl|adj.|\u9700\u8D1F\u8D23\u7684",
  "rethinking": "\u02CCri\u02D0\u02C8\u03B8\u026A\u014Bk\u026A\u014B|n.|\u91CD\u65B0\u601D\u8003",
  "reverse": "r\u026A\u02C8v\u025C\u02D0rs|v.|\u64A4\u9500",
  "revert": "r\u026A\u02C8v\u025C\u02D0rt|v./n.|\u56DE\u6EDA",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "rewrite": "\u02C8ri\u02D0ra\u026At|n.|\u91CD\u5199",
  "rigor": "\u02C8r\u026A\u0261\u0259r|n.|\u4E25\u683C\u7A0B\u5EA6",
  "risky": "\u02C8r\u026Aski|adj.|\u6709\u98CE\u9669\u7684",
  "roll": "ro\u028Al|v.|\u63A8\u51FA\uFF08roll out\uFF09",
  "rollback": "\u02C8ro\u028Alb\xE6k|n.|\u56DE\u6EDA",
  "rollout": "\u02C8ro\u028Ala\u028At|n.|\u53D1\u5E03\uFF1B\u63A8\u51FA",
  "rotation": "ro\u028A\u02C8te\u026A\u0283n|n.|\u8F6E\u503C",
  "round": "ra\u028And|n.|\u8F6E\u6B21",
  "routine": "ru\u02D0\u02C8ti\u02D0n|adj.|\u5E38\u89C4\u7684",
  "runnable": "\u02C8r\u028Cn\u0259bl|adj.|\u53EF\u8FD0\u884C\u7684",
  "satisfy": "\u02C8s\xE6t\u026Asfa\u026A|v.|\u6EE1\u8DB3",
  "scale": "ske\u026Al|n.|\u89C4\u6A21",
  "scaled": "ske\u026Ald|adj.|\u6309\u6BD4\u4F8B\u8C03\u6574\u7684\uFF1B\u89C4\u6A21\u5316\u7684",
  "screenshot": "\u02C8skri\u02D0n\u0283\u0251\u02D0t|n.|\u622A\u56FE",
  "security": "s\u026A\u02C8kj\u028Ar\u0259ti|n.|\u5B89\u5168",
  "sensitive": "\u02C8sens\u0259t\u026Av|adj.|\u654F\u611F\u7684",
  "separately": "\u02C8sepr\u0259tli|adv.|\u5355\u72EC\u5730\uFF1B\u53E6\u884C",
  "session": "\u02C8se\u0283n|n.|\u4F1A\u8BDD",
  "severity": "s\u0259\u02C8ver\u0259ti|n.|\u4E25\u91CD\u7A0B\u5EA6",
  "shared": "\u0283erd|adj.|\u5171\u540C\u7684\uFF1B\u5171\u4EAB\u7684",
  "ship": "\u0283\u026Ap|v.|\u53D1\u5E03\uFF1B\u4E0A\u7EBF",
  "significant": "s\u026A\u0261\u02C8n\u026Af\u026Ak\u0259nt|adj.|\u663E\u8457\u7684",
  "simulator": "\u02C8s\u026Amj\u0259le\u026At\u0259r|n.|\u6A21\u62DF\u5668",
  "specify": "\u02C8spes\u026Afa\u026A|v.|\u6307\u660E",
  "spellcheck": "\u02C8spelt\u0283ek|n.|\u62FC\u5199\u68C0\u67E5",
  "spiral": "\u02C8spa\u026Ar\u0259l|v.|\u5931\u63A7\u52A0\u5267",
  "stable": "\u02C8ste\u026Abl|adj.|\u7A33\u5B9A\u7684",
  "stack": "st\xE6k|n.|\u6280\u672F\u6808",
  "staged": "ste\u026Ad\u0292d|adj.|\u5206\u9636\u6BB5\u7684",
  "standard": "\u02C8st\xE6nd\u0259rd|adj.|\u6807\u51C6\u7684",
  "stated": "ste\u026At\u026Ad|adj.|\u6240\u9648\u8FF0\u7684\uFF1B\u8868\u660E\u7684",
  "statement": "\u02C8ste\u026Atm\u0259nt|n.|\u9648\u8FF0",
  "strategy": "\u02C8str\xE6t\u0259d\u0292i|n.|\u7B56\u7565",
  "strict": "str\u026Akt|adj.|\u4E25\u683C\u7684",
  "subagent": "\u02C8s\u028Cb\u02CCe\u026Ad\u0292\u0259nt|n.|\u5B50\u667A\u80FD\u4F53",
  "subsequent": "\u02C8s\u028Cbs\u026Akw\u0259nt|adj.|\u968F\u540E\u7684",
  "substantive": "\u02C8s\u028Cbst\u0259nt\u026Av|adj.|\u5B9E\u8D28\u6027\u7684",
  "suggest": "s\u0259\u02C8d\u0292est|v.|\u5EFA\u8BAE",
  "suite": "swi\u02D0t|n.|\u4E00\u5957\uFF08\u6D4B\u8BD5\uFF09",
  "summary": "\u02C8s\u028Cm\u0259ri|n.|\u6458\u8981",
  "surface": "\u02C8s\u025C\u02D0rf\u026As|v.|\u663E\u9732",
  "system": "\u02C8s\u026Ast\u0259m|n.|\u7CFB\u7EDF",
  "technology": "tek\u02C8n\u0251\u02D0l\u0259d\u0292i|n.|\u6280\u672F",
  "telemetry": "t\u0259\u02C8lem\u0259tri|n.|\u9065\u6D4B",
  "template": "\u02C8templ\u0259t|n.|\u6A21\u677F",
  "thorough": "\u02C8\u03B8\u025C\u02D0ro\u028A|adj.|\u5F7B\u5E95\u7684",
  "thread": "\u03B8red|n.|\u8BA8\u8BBA\u4E32\uFF1B\u7EBF\u7A0B",
  "tier": "t\u026Ar|n.|\u7B49\u7EA7",
  "timing": "\u02C8ta\u026Am\u026A\u014B|n.|\u65F6\u673A",
  "top-level": "\u02CCt\u0251\u02D0p\u02C8levl|adj.|\u9876\u5C42\u7684",
  "traditionally": "tr\u0259\u02C8d\u026A\u0283\u0259n\u0259li|adv.|\u4F20\u7EDF\u4E0A",
  "trivial": "\u02C8tr\u026Avi\u0259l|adj.|\u7410\u788E\u7684",
  "trusted": "\u02C8tr\u028Cst\u026Ad|adj.|\u53D7\u4FE1\u7684",
  "typical": "\u02C8t\u026Ap\u026Akl|adj.|\u5178\u578B\u7684",
  "typically": "\u02C8t\u026Ap\u026Akli|adv.|\u901A\u5E38\uFF1B\u5178\u578B\u5730",
  "unfairly": "\u028Cn\u02C8ferli|adv.|\u4E0D\u516C\u5E73\u5730",
  "usage": "\u02C8ju\u02D0s\u026Ad\u0292|n.|\u4F7F\u7528\u60C5\u51B5",
  "validation": "\u02CCv\xE6l\u026A\u02C8de\u026A\u0283n|n.|\u9A8C\u8BC1",
  "verification": "\u02CCver\u026Af\u026A\u02C8ke\u026A\u0283n|n.|\u9A8C\u8BC1",
  "verify": "\u02C8ver\u026Afa\u026A|v.|\u6838\u5B9E",
  "vet": "vet|v.|\u5BA1\u6838",
  "vision": "\u02C8v\u026A\u0292n|n.|\u613F\u666F",
  "visualize": "\u02C8v\u026A\u0292u\u0259la\u026Az|v.|\u53EF\u89C6\u5316",
  "volume": "\u02C8v\u0251\u02D0lju\u02D0m|n.|\u6570\u91CF",
  "vote": "vo\u028At|n.|\u6295\u7968",
  "workflow": "\u02C8w\u025C\u02D0rkflo\u028A|n.|\u5DE5\u4F5C\u6D41"
};
const IRR = { wrote: "write", written: "write", ran: "run", saw: "see", fell: "fall", gotten: "get", spent: "spend", caught: "catch", built: "build", thought: "think", broken: "broken" };
function parse(v) {
  const [ipa, pos, zh] = v.split("|");
  return { ipa, pos, zh };
}
function lookup(raw) {
  const w = raw.toLowerCase().replace(/[’']s$/, "");
  const has = (k) => {
    if (G[k]) return k;
    const u = k.toUpperCase();
    if ((u === "PR" || u === "CI" || u === "CLI") && G[u]) return u;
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
  const box = { margin: 0, padding: "16px max(14px, calc((100% - 1072px) / 2)) 80px", boxSizing: "border-box", width: "100%", fontFamily: '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif', color: C.text, background: C.bg, overflowX: "hidden", overflowWrap: "anywhere", WebkitTextSizeAdjust: "100%", lineHeight: 1.75, fontSize: fs, colorScheme: dark ? "dark" : "light" };
  const btn = { padding: "6px 12px", borderRadius: 8, border: "1px solid " + C.btnBd, background: C.btnBg, color: C.text, cursor: "pointer", fontSize: 14 };
  const seg = (m, label) => /* @__PURE__ */ React.createElement("button", { key: m, style: { ...btn, borderRadius: 0, margin: 0, background: mode === m ? C.accent : C.btnBg, color: mode === m ? C.accentText : C.text, fontWeight: mode === m ? 700 : 400 }, onClick: () => setMode(m) }, label);
  const viewSeg = (m, label) => /* @__PURE__ */ React.createElement("button", { key: m, style: { ...btn, borderRadius: 0, margin: 0, background: view === m ? C.accent : C.btnBg, color: view === m ? C.accentText : C.text, fontWeight: view === m ? 700 : 400 }, onClick: () => {
    setView(m);
    if (m === "zh") setPop(null);
  } }, label);
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: 26, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "Claude Code \u56E2\u961F\u5982\u4F55\u505A\u4EE3\u7801\u5BA1\u67E5"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? 26 : 18, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "How the Claude Code team does code review"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1AAddy Osmani\uFF08@addyosmani\uFF09\xB7 \u53D1\u5E03\u4E8E 2026\u5E7410\u670826\u65E5 14:27\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09\xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/addyosmani/status/2114604912520921136", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 3,523 \u8BCD\uFF09\u3002\u539F\u6587\u7EAF\u6587\u672C\u4E2D\u6709\u51E0\u5904\u5217\u8868\u88AB\u8FDE\u5728\u540C\u4E00\u884C\uFF0C\u8FD9\u91CC\u6309\u8BED\u4E49\u62C6\u5F00\u6392\u5217\uFF0C\u6CA1\u6709\u589E\u8865\u8BCD\u8BED\uFF1B\u6587\u4E2D\u7684\u8D85\u94FE\u63A5\u5728\u7EAF\u6587\u672C\u91CC\u6CA1\u6709\u4FDD\u7559\u3002\u914D\u56FE\u6765\u81EA\u539F\u6587\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1AHow the Claude Code team does Code Review", fit: "contain", width: "100%", ratio: "3000/1200" })), P.map(([kind, en, zh, extra], i) => {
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
