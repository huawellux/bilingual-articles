# Claude Code 团队如何做代码审查

> **英文原标题**：How the Claude Code team does code review  
> **来源**：作者：Addy Osmani（@addyosmani）· 发布于 2026年10月26日 14:27（北京时间，UTC+8）· [查看 X 原文](https://x.com/addyosmani/status/2114604912520921136)  
> **版本说明**：中文译文已按“信、达、雅”与中文深度阅读习惯全篇 154 段逐段精修，英文原文一字未改。

---

我们此前提到过，Claude Code 大约 90% 的代码都是由 Claude 编写的。那么，在这种体量下，我们是怎么做代码审查的？究竟谁在读这些代码？万一代码出了问题又该如何应对？

<details><summary>English</summary>

We previously mentioned that Claude writes about 90 percent of the code for Claude Code. So how do we do code review at this scale? Who reads code anyway? What happens if code goes wrong?

</details>

本文介绍 Claude Code 团队的代码审查流程，以及我们是如何持续改进它的。6 月至 9 月间，合入 Claude Code 代码库的 PR 数量翻了一番多，而需要回滚的 PR 占比下降了 40% 以上。

<details><summary>English</summary>

This post describes our team's code review process at Claude Code and how we have improved it. Between June and September, we saw more than double the number of pull requests that were merged to the codebase for Claude Code, while the share of pull requests that had to be reverted fell by more than 40 percent.

</details>

我们并没有放弃代码审查，而是把绝大部分代码阅读工作交给了自动化，并围绕“节省人的时间与精力”持续调优。同时，我们也投入了大量精力，让错误回滚变得更迅速、更轻松。

<details><summary>English</summary>

We didn't stop doing code review. Instead, we've automated the majority of reading and tuned it to optimize for human time and effort. We've also made significant investments into improving the speed and ease of reverting mistakes.

</details>

## 重新审视代码审查的目标

*Rethinking the goal of code review*

由智能体编写代码后，变更量激增。在我们的 monorepo 中，日均合入的变更数从 5 月的约 2,500 笔，飙升至今年 9 月的 30,000 笔以上。

<details><summary>English</summary>

With agents writing code, the volume of changes increases rapidly. In our monorepo, we went from approximately 2,500 changes merging each day in May to over 30,000 in September of this year.

</details>

虽然 Claude Code 并不在这个 monorepo 中，但它承受的迭代压力同样巨大。在这种节奏下，靠人工逐行审查代码变得愈发艰难，甚至根本行不通。

<details><summary>English</summary>

While Claude Code is not in our monorepo, it has a lot of pressure on it as well. When you're moving fast like that, it becomes increasingly hard, if not impossible, to do code review manually, line by line.

</details>

**代码审查服务于两个目标：**

<details><summary>English</summary>

Code review serves two purposes:

</details>

- 在上线前发现并修复缺陷
  > EN: Detect and correct bugs before they ship

- 建立团队对代码库的共识与理解
  > EN: Develop a shared understanding of the codebase

本文主要聚焦第一个目标，第二个目标则留到文末再谈。

<details><summary>English</summary>

While this article focuses primarily on the first goal, we'll discuss the second goal toward the end of the post.

</details>

在我们看来，“有没有人读过这段代码？”并不是一个精准的衡量标准；真正该问的是：“这次变更可能出什么问题？哪一种检查——自动化的还是人工的——最适合把它拦截下来？”

<details><summary>English</summary>

We view "did someone read the code?" as an imprecise measure of "what could go wrong with this change, and what check - automated or human - is the right one to catch it?"

</details>

这个视角也改变了代码审查的时机。传统做法是事后把关：写完代码、提交 PR，然后坐等同事来审。我们则把代码审查直接嵌进了开发流程，让它更像写作时实时运行的拼写检查。

<details><summary>English</summary>

This question also changed the timing of code review. Traditionally, code review was a check performed after the fact, when the code was written, the PR was filed, and someone waited for someone else to take a look. Instead, we've integrated code review into the workflow. It's more like a spellcheck that you continuously do while writing.

</details>

大多数变更在交给人审阅之前，至少已经由 Claude 审查并修正过一轮。这样一来，绝大多数常规缺陷都能提前拦截，人的注意力得以留给更高层次的判断。

<details><summary>English</summary>

The majority of changes have already been reviewed and corrected by Claude, at least once, before a human is asked to take a look. In this way, we catch most of the routine bugs and reserve human attention for more high-level considerations.

</details>

## 人的时间与注意力

*Human time and attention*

我们希望把人的时间与注意力留给只有人类才能胜任的工作，其余部分则交由完备的自动化机制兜底。即便以当前的开发节奏来看，仍需要人去处理的事情依然多得惊人——团队几乎每天都在面对全新的、前所未见的挑战。

<details><summary>English</summary>

We want to reserve human time and attention for things only humans can handle, while making sure we have enough automation to cover the rest. Even at our current pace, there is still an incredible amount of work for humans to do, and our team is encountering new and novel challenges almost every day.

</details>

正因如此，人力时间是一笔双面账：我们既要算花在代码审查上的时间，也要算清理劣质代码所引入缺陷的时间。如果只压低了前者，却没能压低后者，那其实并没有真正省下人的时间。

<details><summary>English</summary>

For this reason, human time is a dual-sided cost. Not only do we count the time people spend doing code review, but also the time that they spend fixing bugs that are introduced by bad code. If we reduce the first without reducing the second, we're not really saving human time.

</details>

因此，我们定下的目标是：在 Claude Code 的各个代码库（涵盖 CLI、桌面端、Web 端以及移动端应用）中，绝大多数 PR 最多只需一人参与（可以是作者本人）即可完成合入，且不能导致回滚或事故上升。

<details><summary>English</summary>

So, our goal is that the majority of pull requests in our Claude Code repos (the CLI, the desktop and web apps, and the mobile apps) should merge with a maximum of one person in the loop (who could be the author) without an increase in reverts or incidents.

</details>

我们通过几项指标追踪人力投入：每份 PR 的人工批准数中位数（以及 P95 分位值）、人工评论数，以及 PR 等待人工处理的耗时。同时，我们以回滚率和事故率作为护栏——一旦这些指标抬头，就说明我们并没有省下人的时间，只是把它转移到了别处。

<details><summary>English</summary>

We track our human time in terms of median human approvals per PR (along with the 95th percentile), the number of human comments, and how long a PR waits on a person. We use the revert and incident rates as a guardrail: if these metrics increase, we haven't reduced human time, just relocated it.

</details>

## 一次变更的完整旅程

*What's the journey of a change?*

一次典型的代码变更，无论发起于工程师的笔记本电脑，还是 Slack 里的某次 Claude 会话，都会历经多层审查。

<details><summary>English</summary>

A typical change, whether it's from an engineer's laptop or a Claude session in Slack, goes through multiple layers of review.

</details>

![流程图《一次变更的完整历程》：展示一次典型的 Claude Code 变更从作者本地走向用户的全流程，依次经过 PR 提交前验证、CI 检查、Claude 代码审查、安全审查、按风险分级批准、合入队列、功能开关与分阶段发布，以及上线观察、向前修复或回滚。](assets/02/journey.jpg)

上图展示了一次典型的 Claude Code 变更从作者环境一路推进到生产环境的过程。整条流水线绝大部分环节都已自动化，人的注意力只集中在真正有风险的部分。

<details><summary>English</summary>

Above is the typical Claude Code change, from the author's environment to production. Most of this process is automated, with human attention focused on the risky part.

</details>

我们构建了六层检查防线，并在最后配套了回滚机制，专门兜底任何漏网的问题。

<details><summary>English</summary>

We have six layers of checks with a rollback mechanism to handle any issues that get through.

</details>

![示意图《层层设防，而非单点把关》：展示六层检查（提交前验证、必跑 CI、AI 审查、安全审查、人工批准、合入队列与功能开关），以及位于底部的快速回滚兜底机制。](assets/02/layers.jpg)

每一层都会拦截一部分缺陷，也难免漏掉另一部分。极少有缺陷能穿透全部防线；即便真有漏网之鱼，我们也有回滚机制随时兜底。

<details><summary>English</summary>

Each layer catches some bugs while missing others. Few bugs get through all of the layers, and if some do, we have a rollback mechanism in place.

</details>

## 1. PR 提交前验证

*1.Pre-PR verification:*

我们绝大部分审查工作在创建 PR 之前就已经完成了。我们会让 Claude 执行可运行的验证操作——比如跑测试、做构建，或者把界面截图与设计稿进行比对。我们不满足于听它说“任务完成了”，而是要求它拿出可验证的结果。随后，再由一个子智能体带着全新的上下文独立审查 diff。这两项策略都已收录在我们的最佳实践指南中。

<details><summary>English</summary>

Most of our review is done before we create a PR. We ask Claude to do something runnable, such as running tests, the build, or comparing a screenshot to the design. Instead of saying the task is done, we ask it to show us the result. Then, a subagent reviews the diff with fresh context. Both these strategies are part of our guide to best practices.

</details>

发起 PR 之前，团队里很多人还会运行一组内部技能，涵盖缺陷排查、精简 diff、端到端验证，以及对照设计规范核查 UI 改动。

<details><summary>English</summary>

Before opening a PR, many of us also run a handful of internal skills -- bug hunting, diff reduction, end-to-end validation, and checking our UI changes against our design guidelines.

</details>

Claude Code 的创始人 Boris Cherny 认为，为 Claude 配备验证流程，很可能是提升产出质量最关键的一招。

<details><summary>English</summary>

According to Boris Cherny, who created Claude Code, equipping Claude with a verification process is probably the biggest key to higher quality outcomes.

</details>

据他估算，引入验证流程能让 Claude 的产出质量提升两到三倍。

<details><summary>English</summary>

He estimates that a verification process improves the quality of Claude's output by a factor of two to three.

</details>

**具体到不同领域，验证方式往往大相径庭：**

<details><summary>English</summary>

The verification process for any given domain can be very different:

</details>

有时简单到只需跑一条 bash 命令，有时需要运行一整套测试套件，有时则要在浏览器或手机模拟器中实测应用。

<details><summary>English</summary>

Sometimes it's as simple as running a bash command. Sometimes it's running a test suite. Sometimes it's testing the app in a browser or phone simulator.

</details>

如果自动审查系统反复报出同一类问题，我们就会从源头根治——直接改进技能本身、增补一条 lint 规则，或者更新以下这类文档：

<details><summary>English</summary>

If the automated reviewer is consistently flagging the same issue, we fix it at the source -- via the skill itself, a lint rule, or updating documentation files like:

</details>

CLAUDE.md——用于向 Claude 交代项目背景的说明文件（包括技术栈、开发约定、目标与非目标）。Claude Code 每次审查都会加载这份文件，因此在大型代码库里，我们会把它写得尽量精简，只在其中索引其他文档。一旦代码违背了文件里的约定，或是某次改动导致文档内容过时，审查系统就会及时标出。

<details><summary>English</summary>

CLAUDE.md -- The project description file that you can use to give Claude context about the project (technology stack, conventions, goals, non-goals). Claude Code pulls this file in for every single review, so we keep it brief for large codebases and reference the rest of the documentation here. When code breaks a convention in this file, or an update makes something in it out of date, the reviewer flags it.

</details>

**REVIEW.md——代码负责人用来告诉审查系统“自己所负责模块里哪些事情最关键”的文件。我们还会单独核验审查系统是否真的落实了这些准则。一份优秀的 REVIEW.md 应当言简意赅，重点涵盖以下几点：**

<details><summary>English</summary>

REVIEW.md -- The file where code owners tell the reviewer what matters in their part of the code. We separately verify whether the reviewer is actually following these guidelines. Good ones are brief and focus on:

</details>

- 界定什么是不可接受的失误（例如文档不得与事实不符，配置不得出现错误路由）
  > EN: Defining project failure (the docs should not lie; the config should not misroute)

- 克制细枝末节的挑刺
  > EN: Limiting nitpicking

- 明确无需审查的忽略路径
  > EN: Defining ignored paths

- 要求精确标注文件路径与行号，禁止臆测文件名
  > EN: Requiring file + line reference, not guessing filenames

- 要求提供顶层摘要，列出问题总数，若无异常则明确写明“没有问题”
  > EN: Requiring top-level summary including count and clear statement of "no issues"

## 2. 每份 PR 必经 AI 审查

*2. AI review on every pull request*

每份 PR 在进入人工审查之前，都会先由 Claude 审查一遍。

<details><summary>English</summary>

Every PR receives a Claude review before a human review.

</details>

**系统会结合整个代码库以及作者陈述的 PR 意图来分析 diff，重点核查：**

<details><summary>English</summary>

The diff is analyzed against the entire codebase and the intent of the PR as stated by the PR author. It checks that:

</details>

- 变更是否真正解决了目标问题
  > EN: the change actually addresses the issue

- 变更是否与整体系统架构相契合
  > EN: the change fits into the larger system

- 变更不会破坏代码库的其他部分
  > EN: the change does not break other parts of the codebase

审查缺陷修复类 PR 时，审查机器人还会深挖问题的根因。

<details><summary>English</summary>

When reviewing a bug fix, the bot tries to find the root cause.

</details>

我们对外发布的产品 Code Review for Claude Code 现已向所有 Team 和 Enterprise 客户开放，同时也提供面向本地开发的轻量版命令 /code-review。

<details><summary>English</summary>

Our public product, Code Review for Claude Code, is now available to all Team and Enterprise customers. There is a lighter version for local use as well -- /code-review.

</details>

自研究预览版发布以来，内部 PR 获得实质性审查意见的比例已从 16% 跃升至 54%。对于超过 1,000 行的大型 PR，Code Review 能在大多数情况下揪出问题；而对大多数小型 PR，则会返回无异常的结果。管理员可以按代码库配置 Quick、Standard 或 Deep 三种模式——当漏掉哪怕一个缺陷的代价都远高于审查耗时，Deep 模式就能派上大用场。

<details><summary>English</summary>

Since we released the research preview, the share of our internal PRs getting substantive review comments has gone from 16% to 54%. Code Review detects issues on the majority of PRs with more than 1,000 lines and returns clean results on most smaller PRs. Repos can be configured by admins to use Quick, Standard, or Deep modes. Deep is useful in cases where the cost of missing a single bug is higher than the time spent reviewing code.

</details>

**检出的问题在呈现给人之前，还会先经过多个其他智能体的交叉审核：**

<details><summary>English</summary>

Findings are vetted by multiple other agents before human review:

</details>

- 多个智能体并行检索缺陷
  > EN: Multiple agents run in parallel to hunt for bugs

- 通过一轮独立投票判定检出项究竟是真问题还是误报，只有达到票数门槛的才会被确认
  > EN: A separate vote decides if a finding is valid or a false positive, only confirming the findings that have enough votes

- 过滤掉仅涉及代码风格、诊断信息或代码清理的意见（这些过滤规则在全面推广前，都先在我们的内部 PR 上经过了 A/B 测试）
  > EN: Findings that are only style/diagnostics/cleanup related are filtered out (we A/B tested these filters on our own PRs before rolling them out)

**留存下来的问题会以行内评论的形式展示，按严重程度排序，并分为三个等级：**

<details><summary>English</summary>

The remaining findings are presented as inline comments, ordered by severity level and marked as:

</details>

- 重要（Important）
  > EN: Important

- 细节建议（Nit）
  > EN: Nit

- 既有问题（Pre-existing）——避免让作者替并非本 PR 引入的旧缺陷背锅
  > EN: Pre-existing (so we don't unfairly penalize the author for bugs that were not introduced by the PR)

所有审查意见都必须闭环处理——要么直接修复，要么说明理由后关闭讨论串。很多时候，智能体会在夜间把问题修掉，等作者回来时，看到的已经是又过了一轮审查的 PR。

<details><summary>English</summary>

All findings must be addressed -- fixed or the thread is resolved with a reason. In many cases, an agent will fix the problem overnight so the author returns to a PR that's already been through another review pass.

</details>

## 3. 具备阻断能力的安全审查

*3. Security review that can block*

我们还会运行自动化安全审查。无论是代码审查还是安全审查，只要还有未解决的问题，PR 就无法合入。作者既可以选择修复，也可以附上简短理由关闭讨论串——这就是我们处理误报的方式。

<details><summary>English</summary>

We also run an automated security review. No PR can be merged while there is still an open finding (either from the code review or the security review). The author can either fix the issue or close the thread with a short reason (how we deal with a false positive).

</details>

一旦后续提交解决了相应问题，该条审查意见就会自动关闭。你可以借助开源的安全审查 GitHub Action 或 /security-review 命令搭建同样的流程，具体配置方法可参阅 Claude Code 自动化安全审查指南。

<details><summary>English</summary>

A finding will be auto-closed if a subsequent commit addresses the problem. You can set up the same thing with the open-source security review GitHub Action, or the /security-review command. See automated security reviews in Claude Code for a guide on how to set this up.

</details>

## 4. 具备阻断能力的自动检查

*4. Automated checks that block*

标准检查涵盖 lint、类型检查、全平台测试以及构建（关于我们如何扩展 CI，此前已有专文介绍）。一份典型的 CLI PR 在进入人工视野之前，往往已经跑完了几十项检查。PR 模板中还要求填写测试方式和回滚方案——Claude 可以代为作答，但最终把关的责任仍在作者本人。

<details><summary>English</summary>

Standard checks: lint, type checks, tests on all platforms, build. (We wrote about how we scaled CI here.) A typical CLI PR can have dozens of checks run before anyone looks at it. The PR template has questions about how the change was tested and how to revert it. Claude can answer those for you, but the author is responsible for reviewing them.

</details>

## 5. 按风险分级的人工批准

*5. Human approval, scaled by risk*

不同变更的风险差异很大（比如修改文档与改动自动更新程序完全不是一个量级），因此所需的审查力度也各不相同。

<details><summary>English</summary>

Some changes are more risky than others (e.g. a docs fix vs. an auto-updater change), so they require different levels of review.

</details>

![风险分级示意图：低风险变更（文档、文案、纯内部功能、置于功能开关后的增量改动）在自动审查与安全检查通过后无需人工批准；中风险变更（常规产品改动，以及缓存、自动更新程序或系统提示词等敏感区域）需要一人批准；高风险变更（最高风险代码，外加少量始终要求双人复核的路径）需要两人批准。](assets/02/tiers.jpg)

风险等级由变更本身决定，而非由作者决定。一个分类器负责根据变更内容判定风险级别，另一个分类器则判断即便当前级别未作要求，某项特定变更是否仍需额外增加一次批准。此外，有些路径始终需要额外审批，包括被代码负责人标记为敏感的任何代码，以及所有 CI 工作流文件。

<details><summary>English</summary>

The tier is determined by the change, not the author. A classifier determines the risk level based on the change. Another classifier determines if a particular change actually requires another approval, even if the tier does not say it does. Some paths always require another approval -- anything marked as sensitive by owners, and any CI workflow file.

</details>

只有列入代码库受信名单的作者才能适用放宽后的审查规则，这类人员通常就是该代码库的归属团队；其他所有贡献者都需要第二人批准。智能体的批准不能算作人工批准——自动审查可以放行低风险变更，但凡是明确需要人工把关的环节，它绝不能越俎代庖。

<details><summary>English</summary>

Only authors on the repo's trusted list receive relaxed review requirements, and that's generally the team that owns the repo. All others require a second person to approve. Agent approvals don't count as human approvals. Automated review can clear a low-risk change, but it can't stand in for a human when one is required.

</details>

变更作者必须对改动负责，因此只要 PR 是由智能体发起的，驱动该智能体的操作者就始终算作必选审查人之一。每次 PR 批准仅针对单次提交有效——一旦有不可信的新提交进入（例如智能体推送了代码，或有人手动解决了合并冲突），整份 PR 就必须重新获得批准。

<details><summary>English</summary>

The author of the change is responsible for it, so if an agent authors a PR the operator of the agent is always counted as one of the required reviewers. A PR approval is only good for one commit. If a new commit lands that can't be trusted (e.g. an agent pushed something, or someone resolved a merge by hand), the PR must be reapproved.

</details>

## 6. 合入队列、功能开关与分阶段发布

*6. Merge queue, feature flags and staged rollouts*

合入队列会确保所有检查都在应用了当前变更的 main 分支上重新运行，从而避免两份各自通过检查的 PR 合并到一起后反而把 main 分支搞坏。通常，新功能都会藏在功能开关之后，率先向 Anthropic 内部员工开放。由于我们自己是这款产品的重度用户，往往能在外部用户察觉之前就发现回归缺陷。

<details><summary>English</summary>

The merge queue ensures that all the checks run on main with the change applied. This prevents merging two successful PRs into a broken main. Typically, new features are rolled out behind a feature flag, with Anthropic employees getting access first. Because we use the product extensively, we often notice regressions before our users do.

</details>

面向公众发布时，变更会先推送到 latest 通道，stable 通道随后跟进。

<details><summary>English</summary>

When we roll out publicly, changes go to the latest channel first, and the stable channel trails behind.

</details>

## 7. 快速反馈与回滚

*7. Fast feedback and rollback*

有问题的合入终究难免会有漏网之鱼。这是我们的最后一道防线，核心在于以最快速度将其识别出来。置于功能开关后的变更，甚至无需重新部署就能直接关闭。

<details><summary>English</summary>

Some bad merges will inevitably make it through. This is our last line of defense, focused on identifying these as quickly as possible. Changes behind feature flags can be disabled without deploying.

</details>

Claude Code 团队实行每周轮值制度，每次事故复盘都会追问：这个问题原本该由哪一层防线拦下？除了紧盯回滚与事故监控面板之外，识别有问题的合入目前仍主要依赖作者和值班工程师。我们尚未上线根据这些指标动态调整审批要求的熔断机制，不过随着团队持续向“减少合入环节人工干预”的目标迈进，这正是我们正在探索的方向。

<details><summary>English</summary>

Claude Code runs a weekly on-call rotation and any incident reviews involve looking back to see what layer should have caught the problem. It's still up to the author and on-call to notice bad merges, in addition to monitoring the revert and incident dashboards. We don't yet have circuit breaker mechanisms that adjust approval requirements based on these, but it's something we're looking into as we're making progress toward less human intervention in merging.

</details>

有团队成员指出，放慢节奏、减少产出确实能提升准确率，但这多半只是因为总体工作量变小了。我们真正优先投入的，是提升快速发现并修复问题的能力。

<details><summary>English</summary>

One team member noted that slowing down and reducing output can actually improve accuracy, but that's mostly because the amount of work being done decreases overall. Our priority is really on improving our ability to identify and correct issues quickly.

</details>

## 我们如何持续打磨审查系统

*How we make the reviewer better*

**我们的代码审查流程是一个持续演进的闭环：**

<details><summary>English</summary>

Our code review process is an ongoing cycle of improvement:

</details>

我们以事故作为评估标尺。团队收集了所有引发事故的 PR 及其对应的向前修复与回滚记录，再交由熟悉代码库的工程师逐一核验每个缺陷的准确位置与定性。这套审查系统每天都会基于这份样本集跑一遍评估。

<details><summary>English</summary>

We use incidents as an evaluation metric. The team collected incident-causing PRs, their fix-forwards and reverts, and had the engineers who understand the codebase verify the location and correctness of each bug. The review system is evaluated daily against this collection.

</details>

![示意图《事故即评估集》：由历史事故与回滚记录构成，每日自动运行。闭环流程为：事故或回滚 → 经专家核验的案例 → 纳入评估集；每当改动审查系统（提示词、工具或底层模型）时，每日对照全量案例打分，得分提升则保留，否则弃用，并进入下一轮迭代。](assets/02/evals.jpg)

每发生一起新事故，就会被沉淀进这份样本集；对审查系统所做的每一次改动，也都会对照全量样本接受检验。

<details><summary>English</summary>

Every incident adds to the collection and every change to the review system is evaluated against the entire collection.

</details>

为了度量噪声水平，我们追踪开发者对每条审查意见的实际反应。如果放任系统把大量非缺陷也当成问题报出来，拉高检出率轻而易举，因此必须严加约束。我们按开发者的处理方式将每条审查意见归为四类：按建议修复、直接驳回、说明系有意为之，或判定无关紧要。此外，我们还会拿已知无问题的 PR 测试审查系统，观察它多频繁会报出一旦采纳反而有害的建议。

<details><summary>English</summary>

To measure noise, we observe how humans react to the review comments. It's easy to improve our bug-finding rate if we're okay with reporting lots of non-bugs, so this needs to be regulated. We categorize each review comment into how the person on the PR handled it: fixed the issue, rejected it, clarified it as intentional, or decided it didn't matter. Additionally, we run the review system on PRs we know to be clean and observe how often the system reports something that would have resulted in a harmful change.

</details>

我们的优先级非常明确：第一是揪出真正的缺陷，第二是压缩审查轮次。

<details><summary>English</summary>

Our stated priorities are first, detecting real bugs, and second, reducing the number of review cycles.

</details>

当 PR 作者是智能体时，消化一条审查意见的代价会高得多。人类工程师花一秒钟就能随手划掉一条无关痛痒的细节建议，但若交给智能体去处理，就会触发一次新提交，紧接着又是一轮全新的审查。

<details><summary>English</summary>

It's more costly for an author to have to deal with a review comment when they're an agent. It only takes a second for a human to dismiss a nit, but when an agent has to address it, this results in another commit, and another cycle of review.

</details>

审查流程必须能够收敛，否则智能体作者与智能体审查者很可能陷入无休止的死循环。我们就曾在 CLI 项目里见过一份 PR，因为双方来回拉锯，一夜之间跑了五十多轮审查——最后还是靠人工强行叫停，否则它大概率会一直循环下去。

<details><summary>English</summary>

The review process must converge. It's possible for an agent author and an agent reviewer to cycle forever. We observed one PR in our CLI project cycle more than fifty times overnight, due to the back-and-forth between the agent author and the agent reviewer. This cycle was stopped manually, but it could have gone on indefinitely.

</details>

我们用 git blame 溯源审查系统反复报出的问题，发现其中约 59% 指向的都是从第一轮审查起就原封不动的代码。说白了，系统很少在发现新引入的缺陷，只是每一轮都在旧代码里多挑出几个原先没报出来的毛病。

<details><summary>English</summary>

When we ran git blame on what the review system kept flagging, ~59% of it was code that had been there since its first pass. Essentially, the review system was rarely finding new bugs, but finding a few more old ones on each cycle.

</details>

**更雪上加霜的是，我们过去习惯默认多跑几轮审查，指望每一轮都能捞出不同的缺陷。这对高风险变更或许有价值，却没必要套用在每份 PR 上。于是团队在召回率之外新增了“通过所需轮次”指标，并对复审机制做了如下调整：**

<details><summary>English</summary>

We made this worse because we had gotten into the habit of running several review cycles by default, because each cycle can find a different bug. While it can be useful to iterate through several review cycles for a high-risk change, it's not needed for every PR. Our team started tracking the number of cycles-to-pass in addition to recall, and updated re-review to:

</details>

- 限制审查轮次：超过三轮后，审查系统会要求作者重新审视整体方案。
  > EN: Limit the number of cycles. The review system asks the author to re-evaluate the approach after three cycles.

- 初期轮次过后，复审仅针对新增 diff 进行。
  > EN: Limit re-review to just diff after the initial cycles.

- 明确指出缺陷所属类型，让作者一并根治同类问题，而不是头痛医头地只改某一行。
  > EN: Specify the class of bugs, so the author can correct all of them, not just one line.

- 避免反复上报此前已经检出过的问题。
  > EN: Avoid re-reporting issues already observed.

此外，审查智能体还会在夜间扫描现有代码库，帮我们在历史缺陷进一步扩散之前提前将其揪出。

<details><summary>English</summary>

The review agents are also run on the current codebase overnight, helping us identify historical bugs before they propagate.

</details>

![数据图表《可收敛的审查》：对比内部 PR 在引入 Convergence 机制前后的表现。经一轮审查并修复即通过的比例从 65% 升至 78%；耗时五轮及以上的比例从 8.9% 骤降至 1.5%；平均通过所需审查轮次从 2.08 降至 1.32。](assets/02/convergence.jpg)

*引入 Convergence 后，每份内部 PR 平均审查轮次的下降情况。*（Reduction in the average number of review rounds per internal pull request after Convergence.）

## 人在回路中

*Humans in the loop*

**与自动化检查相比，让一位资深工程师停下手头工作去审查常规低级错误，代价实在太高。但在以下几类任务中，人工审查依然无可替代：**

<details><summary>English</summary>

Having a senior engineer stop working to review a common error is an expensive process compared to automating that process. Human reviewers are still essential for some tasks:

</details>

- 这东西到底该不该做？判断某项需求是否值得投入，为产品定下愿景、品味与方向。
  > EN: Should we even build this? Deciding whether or not to build something, setting the vision, taste, and goals for the product.

即便有团队宣称已经彻底攻克了代码审查瓶颈，面对来自团队外部的变更时，他们依然会坚持人工审查，只为确认这件事本身确实值得做。

<details><summary>English</summary>

One team that claims they have solved the bottleneck of code review still performs human review for changes from outside the team to ensure that it is the right thing to build.

</details>

- 审计高危代码（计费、自动更新程序、CI 工作流）。
  > EN: Auditing dangerous code (billing, auto-updater, CI workflows).

- 架构审查——因为架构决策会奠定后续所有人遵循的规范。
  > EN: Architecture review, because those choices set the conventions others follow.

- 核验验证证据（测试输出、执行过的命令、截图以及审查意见）。如果连你自己都说不清现有检查可能会漏掉什么，就别只图别人随手点个 👍，你需要的是一次货真价实的审查！
  > EN: Verifying proofs (test output, commands run, screenshots, reviewer comments). If you can't describe what the checks would miss, don't ask for a 👍, you need a real review!

- 承担责任。无论代码是谁敲出来的，每一次上线的变更都必须有具体的人来担责。
  > EN: Taking responsibility. A person answers for every change that ships, whoever typed it.

## 团队共享上下文

*Team context*

代码审查向来还肩负着另一重使命：在团队内部同步代码库的演进。阅读同事提交的 diff，曾是大家了解改动内容、摸清代码库运作方式的主要途径。既然绝大部分代码阅读现在都交给了机器，人又该如何熟悉代码库呢？

<details><summary>English</summary>

Code review has always served the dual purpose of communicating codebase changes. Reading the diff of a colleague's change is how people usually understand what has changed, and how the codebase works. If the bulk of the reading is done by machines, what becomes the way to learn the codebase?

</details>

对此我们并没有设立什么正式机制。团队里没有谁在脑子里装着 Claude Code 完整的心智模型，我们也不认为有必要如此。每当有人想了解代码库的某个模块，直接让 Claude 针对那一小块生成一份讲解即可——只需几分钟，而且内容永远与最新代码同步。

<details><summary>English</summary>

We don't have any formal mechanism for this. No member of the team has a full mental model of Claude Code in their head, nor do we think anyone needs to. Rather, when anyone wants to learn about a piece of the codebase, they ask Claude to generate an explainer about that exact slice. It only takes a few minutes and the explainer is always up to date.

</details>

![示意图《在团队中共享上下文》：既然大部分代码阅读交给了机器，人该如何学习代码库？没有人在脑子里背下完整的心智模型；你只需针对特定模块向 Claude 提问（例如“Claude Code 如何读取托管设置？”），它就能在几分钟内生成一份贴合当前代码的讲解；部分成员还会更进一步，让 Claude 生成小型可视化 Artifact。为即将动手的模块生成专属讲解，远比逐行硬啃琐碎的 diff 更有收获。](assets/02/explainer.jpg)

我们当中有些人还会再迈一步，让 Claude 生成一个小型的可视化 Artifact，以自己偏好的方式把这块逻辑讲透。

<details><summary>English</summary>

For some of us, we go the extra step and have Claude generate a mini artifact that visualizes this area and teaches it in our preferred style.

</details>

相比逐行阅读那些营养寥寥的琐碎 diff（比如只改了一行文案），这种做法能把人的注意力花在刀刃上。在动手修改某个模块前先为它生成一份讲解，往往能让你收获颇丰。

<details><summary>English</summary>

This is a better way to focus our human attention than reading trivial diffs line by line, which teaches you very little (e.g. a one-line copy change). Creating an explainer about the module you're going to change teaches you a lot.

</details>

此外，我们整体奉行“默认公开”的协作方式，日常工作都在公开的 Slack 频道中推进，大家随时都能看到彼此正在构建什么。

<details><summary>English</summary>

Plus, we're generally open by default, working in open Slack channels, and seeing what others are building as they build it.

</details>

## “谁合入，谁负责”

*"You land it, you own it"*

**如果你合入了一项中小型变更却依然出了问题，团队的默认共识是你自己负责修好。这种模式之所以不会失控，原因有几点：**

<details><summary>English</summary>

If you merge a small or medium change, and something still goes wrong, the general expectation is that you usually fix it yourself. There are a few reasons why this doesn't spiral out of control:

</details>

- 单次变更粒度小，便于审查、排查与回滚。
  > EN: Small changes that are easy to review, debug, and revert.

- 一切皆可回滚。借助功能开关、快速回滚和分阶段发布，绝大多数失误都能在几分钟内撤回。
  > EN: Everything can be reverted. Feature flags, reverts, and staged rollouts can reverse most mistakes in minutes.

- 爆炸半径决定审查门槛。一旦出错代价高昂的代码，自然会配以更多双眼睛和更严格的验证。
  > EN: Blast radius sets the bar. More expensive code gets more eyes and validation.

- 借助遥测数据与内部重度使用，回归缺陷会被迅速暴露出来。
  > EN: Regressions are surfaced quickly by telemetry and internal usage.

- 这不是一场互相推诿的追责游戏。由修复者来主导处理，纯粹是因为他们掌握着最充分的上下文；而事故复盘关注的始终是系统本身。
  > EN: It's not a blame game. The person who fixes the issue owns it because they have the most context. Incident reviews consider the system.

而且，团队里相当一部分责任是通过在公开频道协作来共同分担的。所有人都能看到同事正在做什么，随时参与讨论，或者让 Claude 顺手查缺补漏。很多反馈也来自并非代码负责人的成员。正是这种开放透明，让我们无需对每一行代码都层层设卡，依然能维持高水准的质量。

<details><summary>English</summary>

Plus, much of the team shares responsibilities by working in open channels. Anyone can see what others are building, join in on the conversation, or have Claude look for gaps. Feedback also comes from non-code owners. That openness is a big part of why quality stays high without a gate on every line.

</details>

## 及时转向

*Changing course*

有了智能体之后，启动一项新工作的成本极低，但有时候其实不该贸然动工。常见情形是：频道里有人指出某个提议的方向行不通（比如援引过往决策，或给出更优方案），作者便会果断关闭 PR 或调整实现。

<details><summary>English</summary>

With agents, it is cheap to start new work, but sometimes you shouldn't. This typically arises when someone in the channel calls out the proposed change as an invalid path (citing previous decisions or suggesting a better path), and the author either closes the PR or changes the implementation.

</details>

正因为最初写代码本身就没费多少劲，直接关掉 PR 也不会让人觉得可惜。关键在于讨论初期就及早调头，而不是拖到最后，才在一份已经定稿的 PR 上抛出阻断性意见。

<details><summary>English</summary>

Because it was easy to write the code in the first place, it doesn't feel like a loss to close the PR. The key is to pivot early in the thread, instead of waiting until the end to make a blocking comment on a finalized PR.

</details>

## 如何落地实践

*How to implement*

这套体系中的绝大多数环节，你的团队现在就能直接用起来。

<details><summary>English</summary>

Most of the components of this approach are already available to your team.

</details>

### 提交 PR 之前

*Before the pull request*

- 给智能体一份可执行的检查清单，并整理进精简的 CLAUDE.md 文件中
  > EN: Give the agent a checklist of checks it can run. List these checks in a short CLAUDE.md file

- 配置智能体通过钩子自动调用代码格式化工具与 linter
  > EN: Set up the agent to call formatters and linters via hooks

- 在本地运行 /code-review 和 /security-review，或交由携带全新上下文的子智能体独立审查变更
  > EN: Run /code-review and /security-review locally or have a new-context subagent review the changes

- 创建一份 REVIEW.md，持续记录审查中反复暴露的问题
  > EN: Create a REVIEW.md, and use it to track recurring review issues

### 针对每一份 PR

*On every pull request*

- 强制执行 CI 检查
  > EN: Enforce CI

- 在 PR 模板中加入“测试”“风险”与“如何回滚”三项
  > EN: Update your PR template with "Testing", "Risk" and "How to revert"

- 先挑选单个代码库接入 AI 审查（Code Review for Claude Code 或 Claude Code GitHub Action），持续打磨 REVIEW.md 数周后，再向更多代码库推广。
  > EN: On one repo, add an AI reviewer (Code Review for Claude Code, or the Claude Code GitHub Action), and iterate on your REVIEW.md for a few weeks before rolling it out to more repos.

- 引入自动化安全审查
  > EN: Add an automated security review

- 要求合入前必须关闭所有审查讨论串
  > EN: Require that all review threads be resolved before merging

- 按风险高低分级把关：常规变更快速过一遍即可，高风险区域（缺陷代价高昂之处）则要深度审查。Code Review 提供了 Quick、Standard 和 Deep 三档模式。
  > EN: Apply review rigor according to risk: a quick pass for routine changes, and a thorough review for high-risk areas (where bugs are expensive). Code Review has Quick, Standard and Deep levels.

- 为审查轮次设定上限，跑完最初几轮后仅针对新增 diff 进行复审。
  > EN: Limit the number of review rounds, and after a few rounds, just review the new diff.

### 审批机制

*Approval*

- 制定风险分级标准，依据变更本身而非作者来划定等级；初期从严执行，待积累足够证据后再逐步放宽。
  > EN: Define risk levels, which are set based on the change, not the author. Start strict, and progressively relax as you see evidence.

- 仅向受信作者开放宽松的审批通道。
  > EN: Reserve lenient approval paths for trusted authors.

- 机器人的批准不能抵充必需的人工审批；一旦有新提交推送，自动撤销此前的所有批准。
  > EN: Bot approvals cannot be used to satisfy a required approval. Dismiss any approvals when new commits are pushed.

- 借助 CODEOWNERS 与分支保护规则，强制指定由人工审批涉及鉴权、计费、CI、发布流程以及安装程序的代码与策略。
  > EN: Designate humans as the approvers for code and policies controlling auth, billing, CI, and release workflows, as well as installers. Use CODEOWNERS and branch protection for this.

### 合入与上线之后

*Merging and post-merge*

- 搭建合入队列
  > EN: Set up a merge queue

- 尝试引入功能开关
  > EN: Experiment with feature flags

- 优先向内部用户发布
  > EN: Launch to internal users first

- 分阶段逐步放量
  > EN: Roll out in stages

- 打造一键回滚机制
  > EN: Create a one-step revert mechanism

- 通过沉淀事故与回滚记录，构建专属评估集
  > EN: Build a set of evals by logging incidents and reverts

- 每次调整审查系统的提示词、工具或模型后，都重新跑一遍评分
  > EN: Rescore the reviewer any time you change its prompts, tools or model

- 持续追踪人力投入，并以回滚率和事故率作为护栏
  > EN: Track human effort, using reverts and incident rates as guardrails

## 未来的演进方向

*Where this is headed*

Code Review 发布时的初衷，仍是把最终批准权交给人，产品本身只负责提交审查发现。不过在内部代码库中，我们走得更远一步：代码负责人正在界定哪些低风险变更在通过所有自动检查后可以直接自动合入。这条人机边界未来还将持续演进。

<details><summary>English</summary>

Code Review was announced with the intention that the final approval decision would still be made by a human. All the product does is post its findings. But in our own repos, we are going further: Owners are deciding which low-risk changes can be merged automatically when the automated checks pass. And this boundary will continue to evolve.

</details>

因此，每当审查系统出现漏报，我们都会追问“模型的上下文里缺了什么”，然后把它固化为 CLAUDE.md 规则、一项技能或一条新检查。我们的核心目标始终未变：在不推高现有回滚率的前提下，持续降低单次变更所需的人力投入。

<details><summary>English</summary>

So whenever our reviewers miss something, we ask ourselves what wasn't in the model's context, and turn that into a CLAUDE.md file, a skill or a new check. And we haven't changed our goal: To reduce the amount of human effort per change while keeping our revert rate no higher than it is now.

</details>

如果你们同样允许智能体发起 PR，欢迎和我们分享：你们把哪些检查自动化了？哪些环节仍离不开人工？以及我们还有哪些地方做错了？

<details><summary>English</summary>

So if you also allow agents to create pull requests, please let us know what checks you've automated, what requires a human, and what we're getting wrong.

</details>

本文基于我们此前的原文改写，并已通过 Pangram 检测。

<details><summary>English</summary>

A rewrite of our original article and checked with Pangram.

</details>

