
const P = [
  ["p","A few days ago, I wrote an article about how I get Claude, GPT, and Gemini to work together.","前几天，我写了一篇文章，分享我是怎么让 Claude、GPT 和 Gemini 协同工作的。",""],
  ["p","At the end of that piece, I mentioned in passing that I think, in the future, every one of us may have to learn a bit of an entirely new discipline: AI management.","那篇文章的最后，我随口提了一句：我觉得未来我们每个人，可能都得学一点全新的学问——AI 管理学。",""],
  ["p","I didn't expect so many people to be so interested in this idea of AI management.","没想到，大家对「AI 管理学」这个概念这么感兴趣。",""],
  ["p","I've been thinking about it these past few days. We can already direct one agent to work for us. Stronger users can handle three or five without much trouble, and some can even direct a dozen agents at once.","这几天我也一直在想这件事。我们现在已经可以指挥 1 个 Agent 帮自己干活了；强一点的，带 3 个、5 个也没什么问题，甚至有人能同时指挥十几个 Agent。",""],
  ["p","So what if, one day, the cavalry arrives, and you suddenly have 3,000 agents? You can direct 3,000 agents to work at the same time.","那如果有一天，神兵天降，你突然手握 3000 个 Agent 呢？你可以同时指挥 3000 个 Agent 一起干活。",""],
  ["p","To be frank, I've realized that with my current abilities, I have no idea how I would actually command those 3,000 agents.","坦率地讲，我发现以自己现在的能力，根本不知道该怎么驾驭这 3000 个 Agent。",""],
  ["p","Even if you handed me 3,000 world-class intelligences right now and told me to use them freely, with no quota, in that moment I might not even know what to have them do.","哪怕你现在就给我 3000 个世界顶级的智能，告诉我随便用、不限额度，那一瞬间，我可能都不知道该让它们干什么。",""],
  ["p","That is actually quite terrifying.","这件事其实挺恐怖的。",""],
  ["p","We may be gaining productive power far beyond our ability to command it, at a speed we have never seen before.","我们可能正以前所未有的速度，获得远超自身驾驭能力的生产力。",""],
  ["p","And in that process, a new field of knowledge may be coming into being.","而在这个过程中，一门全新的学问，或许正在诞生。",""],
  ["p","That is what I've been thinking about lately, and what I want to share with you.","这就是我这段时间一直在思考、也想和大家分享的内容。",""],
  ["h","AI management.","AI 管理学。",""],
  ["p","This piece is nearly 7,000 Chinese characters long. I hope it offers some food for thought.","全文近 7000 字，希望能给大家带来一点启发。",""],
  ["h","I. The disconnect between intelligence and human beings","一、智能与人类的脱节",""],
  ["p","Most of human education, historically, has been trying to solve one problem: how to make a person more capable.","人类过去绝大多数的教育，都在解决同一个问题：如何让一个人变得更有能力。",""],
  ["p","We spend more than a decade learning math, language, and knowledge, then another decade or more accumulating experience at work.","我们花十几年学习数学、语言和各类知识，再花十几年在职场里积累经验。",""],
  ["p","The more skills a person masters, and the richer their experience, the more valuable they usually become.","一个人掌握的技能越多、经验越丰富，通常就越有价值。",""],
  ["p","This logic has held for thousands of years, because a person's abilities are bound to their physical body. If you want an ability, you have to invest time to learn it; if you want many abilities at once, you have to invest even more time. There has never been an exception in the human world.","这套逻辑延续了几千年，因为人的能力是和肉身绑在一起的。想获得一种能力，就得投入时间去学；想同时拥有多种能力，就得投入更多时间。人类世界从来没有例外。",""],
  ["p","And a person's lifespan is limited.","而人的寿命，偏偏是有限的。",""],
  ["p","So great humans invented the division of labor, and on top of that, organizations, to break through the upper limit of an individual's ability.","于是，伟大的人类发明了分工，又在分工的基础上发明了组织，以此突破个体的能力上限。",""],
  ["p","One person cannot build a car, but tens of thousands of people, organized into a company, can.","一个人造不出汽车，但几万人组成一家公司，就能造出汽车。",""],
  ["p","In a sense, the history of human civilization is a history of continually expanding the scale of collaboration.","某种意义上，人类文明的发展史，就是一部不断扩大协作规模的历史。",""],
  ["p","The arrival of AI is now changing the most fundamental assumption behind all of this.","而 AI 的出现，正在改写这一切最底层的假设。",""],
  ["p","Because capability can now be called up on demand.","因为能力开始可以被即时调用了。",""],
  ["p","You need a developer: a few seconds. You need a data analyst: also a few seconds.","需要一名开发者，几秒钟；需要一名数据分析师，也是几秒钟。",""],
  ["p","You need a hundred researchers to study the same problem from a hundred different angles. In theory, as long as compute and budget allow, that can get started quickly too.","需要一百名研究员从一百个不同角度剖析同一个问题，理论上，只要算力和预算允许，同样能立刻启动。",""],
  ["p","Capabilities that once took decades to train can now be obtained in a nearly instantaneous way.","过去需要几十年才能培养出来的能力，如今几乎可以瞬时获得。",""],
  ["p","But there is a very large problem in this.","但这里面藏着一个非常大的问题。",""],
  ["p","The supply of capability can grow exponentially, while the human ability to command that capability grows extremely slowly.","能力的供给可以指数级暴涨，可人类驾驭能力的水平，增长得却极其缓慢。",""],
  ["p","Give a person who has been driving for ten years an airplane and tell them to fly it, and they almost certainly cannot—unless they are James Bond.","一个开了十年车的人，突然塞给他一架飞机让他开，他大概率是开不了的——除非他是 007。",""],
  ["p","So the situation we now face may be like this: someone who has just learned to drive is told, two years later, that they have to fly a plane, and two years after that, that they now have to command an entire air fleet.","所以我们现在面对的处境，很像一个刚学会开车的人：过两年，突然被告知要去开飞机；再过两年，又被告知要指挥一整支航空舰队。",""],
  ["p","The tools are evolving frantically. The person using them is still that carbon-based creature who has only 24 hours in a day, extremely limited working memory, and who still falls ill from time to time.","工具在疯狂进化，使用工具的人，却依旧是那个每天只有 24 小时、工作记忆极其有限、还会时不时生病的碳基生物。",""],
  ["p","That is why I also believe that a very large bottleneck in the AI field in the future will inevitably appear on the human side.","所以我觉得，未来 AI 领域一个非常大的瓶颈，必然会出现在人身上。",""],
  ["p","The intelligence we possess has already begun to exceed the intelligence we can use effectively.","我们拥有的智能，已经开始超过我们能够有效利用的智能了。",""],
  ["h","II. From 3 to 3,000","二、从 3 个到 3000 个",""],
  ["p","We can run a very simple thought experiment, the one I mentioned at the beginning.","我们可以做一个很简单的思想实验，就是开头提到的那个。",""],
  ["p","Suppose that in the future the cost of AI is already low enough, and each of us can now call on 3,000 agents at the same time.","假设未来 AI 的成本已经足够低，我们每个人都能同时调用 3000 个 Agent 了。",""],
  ["p","What, exactly, do 3,000 agents mean?","3000 个 Agent 究竟意味着什么？",""],
  ["p","If each agent, after finishing its work, needs you to spend one minute reviewing it, then a single round of review alone would take 50 hours.","如果每个 Agent 干完活，都需要你花一分钟验收，光验收一轮，就得耗掉 50 个小时。",""],
  ["p","If each agent has only a 1% chance of running into a question that needs your decision, you would still have to make 30 decisions in every round of work.","如果每个 Agent 只有 1% 的概率遇到需要你拍板的问题，每一轮任务，你依然得做 30 个决策。",""],
  ["p","Not to mention the dependencies among them, the need to keep information in sync, the competition for resources, the duplicated work, and the possibility that they all make the same mistake together.","更别说它们之间还有依赖关系、信息同步、资源竞争和重复劳动，甚至可能集体犯下同一个错误。",""],
  ["p","So even if you were given 3,000 extremely high-IQ agents, the number you could actually put to use might still be only three or five.","所以，哪怕给你 3000 个智商极高的 Agent，你真正能用起来的，可能依旧只有三五个。",""],
  ["p","This has in fact already happened in human society.","这件事，在人类社会里其实早就发生过了。",""],
  ["p","If one person manages three subordinates, they can talk with each of them every day, check progress, and solve problems as they come up.","一个人带 3 个下属，可以每天跟每个人聊一聊、看看进度，遇到问题随手解决。",""],
  ["p","Manage 30 people, and you need processes, people in charge, and standards.","带 30 个人，就得有流程、有负责人、有标准。",""],
  ["p","Manage 3,000 people, and believe me, you will not even know most of their names.","带 3000 个人，相信我，你连大多数人的名字都叫不上来。",""],
  ["p","You can only influence these people you have never met through a whole system of institutions, so that they move in some common direction.","你只能通过一整套制度，去影响这些素未谋面的人，让他们朝着共同的方向行动。",""],
  ["p","At that scale, the most important work of a manager has already undergone a qualitative change.","到了这个规模，管理者最核心的工作已经发生了质变。",""],
  ["p","Every decision they make has to take into account what will happen after that decision propagates through the entire organization.","他每做一个决定，都必须考虑这个决定在整个组织里层层传导之后，会引发什么样的后果。",""],
  ["p","A single sentence from them may become the next month of work for 3,000 people.","他的一句话，可能就会变成 3000 个人接下来一整月的工作。",""],
  ["p","And AI will amplify this to a very extreme degree.","而 AI 会把这种效应放大到极其极端的程度。",""],
  ["p","In a human organization, carrying out a wrong decision may take months.","在人类组织里，执行一个错误决定可能需要几个月。",""],
  ["p","For 3,000 agents, carrying out a wrong decision may take only a few minutes.","而 3000 个 Agent 执行一个错误决定，可能只需要几分钟。",""],
  ["p","The speed is so fast that you may not even have time to realize you were wrong before a large volume of wrong results has already been produced, leaving you no room to adjust.","这个速度快到你还没来得及意识到自己错了，大量错误的结果就已经产出，连给你调整的余地都没有。",""],
  ["p","So in the future, how much intelligence a person can command may have little to do with how many chat windows they can open at once.","所以，未来一个人能驾驭多少智能，和他能同时开多少个对话框，可能没太大关系。",""],
  ["lead","The real measure should be this:","真正的衡量标准应该是：",""],
  ["p","Without adding to the burden on their own attention, how much intelligence can they keep creating value, continuously and correctly, for a single goal.","在不增加自身注意力负担的前提下，他能让多少智能持续、正确地为同一个目标创造价值。",""],
  ["p","For now, I will call this a person's ability to organize intelligence.","我暂且把它称作一个人的「智能组织能力」。",""],
  ["p","What, then, should the capability profile of someone with an extremely strong ability to organize intelligence look like?","那么，具备极强智能组织能力的人，究竟应该拥有怎样的能力画像？",""],
  ["p","I've thought about this for a long time over the past few days, and I believe there may be several especially important dimensions:","我这几天想了很久，觉得有几个尤为关键的维度：",""],
  ["p","Problem definition, systems abstraction, the construction of ground truth, resource allocation, institutional design, and the governance of values.","问题定义、系统抽象、真值构建、资源配置、制度设计、价值治理。",""],
  ["p","Let me take them one by one.","咱们一个一个来说。",""],
  ["h","III. The ability to define problems","三、定义问题的能力",""],
  ["p","In the past, there was something people were especially likely to overlook: the cost of execution itself was helping humans screen their demands.","过去有一件事特别容易被忽略：执行成本本身，其实一直在帮人类筛选需求。",""],
  ["p","You suddenly have an idea and want to build an app. You ask about the development cost: 500,000. Forget it.","你突然冒出一个念头想做个 App，一打听开发成本：50 万。算了。",""],
  ["p","You want to make a documentary. You ask, and it will take half a year to shoot. Forget it too.","想拍部纪录片，一问得拍半年，也算了。",""],
  ["p","You want to study an industry, then realize you would have to read hundreds of documents. Forget it, better to go to sleep.","想研究一个行业，发现要读几百份资料，算了算了，不如睡觉。",""],
  ["p","You see: in the past, a huge number of ideas were filtered out by the cost of execution before there was even a chance to test whether they were worthwhile.","你看，过去大量想法还没来得及验证值不值得做，就已经被执行成本过滤掉了。",""],
  ["p","As AI gets stronger, that filter is slowly disappearing.","而随着 AI 越来越强，这个过滤器正在慢慢消失。",""],
  ["p","More and more of the things you want to make can actually be made.","你想做的东西，越来越多都能做出来了。",""],
  ["p","Then the question changes.","于是问题就变了。",""],
  ["p","What, exactly, is worth doing?","到底什么才值得做？",""],
  ["p","Suppose I am an AI blogger, and I now have 3,000 agents.","假设我是一名 AI 博主，现在手握 3000 个 Agent。",""],
  ["p","I can have them track tens of thousands of AI products around the world every day, have them study thousands of papers, and have them develop hundreds of tools at the same time.","我可以让它们每天追踪全球几万款 AI 产品，研究几千篇论文，还可以同时开发上百个工具。",""],
  ["p","And then what?","然后呢？",""],
  ["p","How much value do these things actually have for my readers, for my company, and for my own life?","这些东西对我的读者、对我的公司、对我自己的人生，究竟有多大价值？",""],
  ["p","If I haven't thought that question through, 3,000 agents will only help me produce, without end, 3,000 pieces of meaningless junk.","如果我没想明白这个问题，3000 个 Agent 只会帮我源源不断地生产出 3000 份毫无意义的垃圾。",""],
  ["p","And there is a deeper problem.","而且，这里还有一个更深层的问题。",""],
  ["p","The demand most people express is really only their preliminary understanding of the problem.","绝大多数人表达出来的需求，其实只是他们对问题的初步理解。",""],
  ["p","For example, someone says, I want the company's sales to grow by 30%.","比如有人说：我想让公司销售额增长 30%。",""],
  ["p","AI can give them 100 kinds of plans.","AI 可以给他 100 种方案。",""],
  ["p","But is sales growth what they truly need? If the price of that growth is falling profit, lost customers, and an exhausted team, does the goal still hold?","但销售额增长真是他需要的吗？如果增长的代价是利润下滑、客户流失、团队精疲力竭，这个目标还成立吗？",""],
  ["p","Their real problem may even just be that the company's current cash flow is not stable enough.","甚至，他真正的问题可能只是公司目前的现金流不够稳定。",""],
  ["p","The same stated demand may conceal completely different problems.","同样一句需求，背后可能藏着截然不同的问题。",""],
  ["p","In the future, outstanding people should be very good at turning the vague, messy, not-yet-fully-understood problems of the real world into a set of problems worth solving.","未来，真正优秀的人，会非常擅长把现实世界中那些模糊、混乱、尚未被充分理解的问题，转化为一组值得求解的问题。",""],
  ["p","That ability is far harder than simply writing a prompt.","这种能力，比单纯写一个 Prompt 要难太多了。",""],
  ["p","It requires you to understand the real world, to understand people, to understand business, to understand cause and effect, and to have fairly strong self-knowledge.","它要求你理解现实世界、理解人、理解商业、理解事物之间的因果逻辑，还得有相当强的自我认知。",""],
  ["p","So when the ability to solve problems can be purchased in large quantities, the quality of the questions you set will directly determine how much value the intelligence you buy can ultimately create.","所以，当解题能力可以被批量购买时，出题的水平，将直接决定你买来的智能最终能创造多少价值。",""],
  ["p","It is like the recent case of AI proving the Riemann hypothesis.","就像前段时间 AI 证明黎曼猜想一样。",""],
  ["p","To be honest, although I think it is a great thing for AI to prove the Riemann hypothesis, the truly great figure in human history is Riemann, who proposed the hypothesis in 1859.","坦诚地讲，我虽然觉得 AI 证明黎曼猜想很伟大，但 1859 年提出这一猜想的黎曼，才是人类历史上真正伟大的人。",""],
  ["h","IV. The ability to take the complex world apart","四、拆开复杂世界的能力",""],
  ["p","Let's continue the experiment. Suppose you are now given a task: study the next five years of the entire global AI industry. You have 3,000 agents. How do you divide the work?","我们继续做实验。假设现在给你一个任务：研究全球整个 AI 产业的未来五年。你手上有 3000 个 Agent，该怎么分工？",""],
  ["p","You could of course have 3,000 agents study different companies, but they might end up repeating a great deal of the same research on the same technologies and background.","你当然可以让 3000 个 Agent 分别去研究不同的公司，但它们很可能会在相同的技术和行业背景上做大量重复劳动。",""],
  ["p","You could also split the work by domains such as models, compute, applications, and policy, but there are very complex intersections among these domains.","你也可以按模型、算力、应用、政策等领域拆分，但这些领域之间又存在着极其复杂的交叉关系。",""],
  ["p","If you split too finely, each agent sees only a fragment of the world.","拆得太细，每个 Agent 看到的都只是世界的一块碎片。",""],
  ["p","If you split too coarsely, the 3,000 agents cannot bring their value into play at all.","拆得太粗，3000 个 Agent 又根本发挥不出应有的价值。",""],
  ["p","This is in fact an extremely complex problem.","这其实是个极其复杂的问题。",""],
  ["p","Many people think management is just breaking a large task into dozens of small ones and sending them out separately.","很多人以为，管理就是把一个大任务拆成几十个小任务，再分别派出去。",""],
  ["p","But the truly difficult part is understanding the internal structure of that large task.","但真正难的，是看懂这个大任务的内部结构。",""],
  ["li","Which things can be done at the same time?","哪些事情可以同时做？",""],
  ["li","Which things cannot start until earlier results are in?","哪些事情必须等前面的结果出来才能开始？",""],
  ["li","Which questions need shared context?","哪些问题需要共享上下文？",""],
  ["li","Which questions, on the contrary, need isolated context, so that different intelligences can keep thinking independently?","哪些问题反而需要隔离上下文，让不同的智能保持独立思考？",""],
  ["li","Which pieces of work can eventually be fitted together, and which pieces must be done by the same agent from the start?","哪些工作最终能够拼在一起，哪些工作从一开始就必须由同一个 Agent 完成？",""],
  ["p","When I work with multiple models together, I have a habit: for a major plan, I will have Claude and Gemini each produce a version independently. I deliberately do not let Gemini see Claude's first draft.","我自己做多模型协同时有个习惯：遇到重要方案，会让 Claude 和 Gemini 各自独立出一版，并且刻意不让 Gemini 看到 Claude 的初稿。",""],
  ["p","Because if it sees that draft, its thinking is easily influenced by the framework Claude has already built, and the independence of the two models is destroyed.","因为一旦看到初稿，它的思路就很容易被 Claude 搭好的框架带偏，两个模型的独立性也就被破坏了。",""],
  ["p","Sometimes, sharing information can improve efficiency.","有些时候，信息共享能提升效率。",""],
  ["p","Sometimes, only isolating information can create value.","有些时候，信息隔离才能创造价值。",""],
  ["p","This then involves the design of the organization.","这就涉及到组织设计了。",""],
  ["p","And not every problem is suited to unlimited parallelism. Some things have a natural sequence; in some things, the difficulty is concentrated in a few key decisions, and throwing in more agents will not let you go around them.","而且，并非所有问题都适合无限并行。有些事情有天然的先后顺序；有些事情的难点就卡在几个关键决策上，投入再多 Agent 也绕不过去。",""],
  ["p","So a very important ability in the future will be abstracting the complex problems of the real world into a structure that intelligence can solve through large-scale collaboration.","所以，未来一项很重要的能力，就是把现实世界的复杂问题，抽象成可供智能大规模协作求解的结构。",""],
  ["p","I even think that future managers may need to have a fairly strong systems-architect way of thinking.","我甚至觉得，未来的管理者可能需要具备相当强的系统架构师思维。",""],
  ["p","Because what they have to design is, in essence, a computing system made of intelligence.","因为他们要设计的，本质上是一套由智能构成的计算系统。",""],
  ["p","In the past we would say someone has a global view.","过去我们常说一个人有全局观。",""],
  ["p","The global view of the future may be like Napoleon's in his day: the ability to build a sufficiently clear map of the world in one's mind, and then to know where, on that map, to place the intelligence resources one has, in order to reach the truly optimal solution.","未来的全局观，或许就像当年的拿破仑一样：能够在脑海中绘出一张足够清晰的世界地图，并精准知道该把手头的智能资源投放到地图的哪些位置，才能抵达真正的最优解。",""],
  ["h","V. The ability to establish ground truth","五、建立真值的能力",""],
  ["p","This may be, of all these abilities, the one I think people are most likely to overlook.","在所有这些能力中，这可能是我觉得最容易被大家忽略的一项。",""],
  ["p","The stronger AI becomes, and the more it generates, the more serious one problem we face becomes.","AI 越强、产出的内容越多，我们面临的一个问题就越严峻。",""],
  ["p","How do we know it got it right? This is also a difficulty I now encounter in developing my own products.","我们怎么知道它做对了？这也是我如今在开发自己产品时，切身遇到的困境。",""],
  ["p","Take writing a research report as an example. In the past, you asked AI to write a report, read through it once, and that was roughly enough.","拿写研究报告来举例。以前让 AI 写一篇报告，你通读一遍就差不多了。",""],
  ["p","Now you still have 3,000 agents at your disposal, generating hundreds of thousands of pages of reports a day, changing tens of millions of lines of code, and producing thousands of analyses. You simply cannot read it all.","现在依然是 3000 个 Agent 供你调遣，每天生成几十万页报告、修改上千万行代码、产出几千份分析，你根本不可能全部看完。",""],
  ["p","And there is something rather bleak: in almost every professional domain, these 3,000 agents already surpass you.","更残酷的是，在几乎所有专业领域里，这 3000 个 Agent 的能力都已经超过了你。",""],
  ["p","You yourself may not have the specialized knowledge to judge whether they are right or wrong at all.","你自己甚至可能完全不具备判断它们对错的专业知识。",""],
  ["p","So there is something crucial here, called the cost of verification.","所以这里有一个非常关键的概念，叫「验证成本」。",""],
  ["p","If a piece of work takes AI one minute to finish, but takes a human one hour to verify, then the scale of that work will forever be constrained by human beings.","如果一项工作 AI 一分钟就能做完，人类却要花一小时去验证，那这类工作的规模就永远受制于人。",""],
  ["p","But if AI finishes it in one minute, and the system can verify it in one second, then the work has a chance to be replicated at large scale.","而如果 AI 一分钟做完，系统一秒钟就能验证完毕，这件事就有机会被大规模复制。",""],
  ["p","That is an important reason why coding and mathematics are currently the fields where agents are developing especially fast: code and math naturally contain a great deal that can be verified automatically.","这也是为什么 Coding 和数学是目前 Agent 发展尤其迅猛的领域——一个很重要的原因在于，代码和数学天然包含大量可以自动验证的部分。",""],
  ["p","Does it compile? Do the tests pass? Does the interface return the correct data? Does performance meet expectations? Many things have relatively clear feedback.","能不能编译？测试能不能通过？接口有没有返回正确的数据？性能有没有达到预期？很多环节都有相对明确的反馈。",""],
  ["p","But in business strategy, artistic taste, scientific research, and content creation, verification is far more difficult.","但在商业策略、艺术审美、科学研究和内容创作这些领域，验证就困难太多了。",""],
  ["p","A business plan can be written beautifully—will anyone actually pay for it in the end? A video can be reviewed by three models that all think it is excellent—will anyone actually watch it once it is posted? A scientific hypothesis can be endorsed by a hundred AIs—can the experiment be reproduced?","一个商业方案写得极其漂亮，最后到底有没有人愿意买单？一条视频经过三个模型评审都觉得非常出色，发出去之后有没有人愿意看？一个科学假说得到一百个 AI 的认同，实验能不能复现？",""],
  ["p","Only the real world knows the answer.","只有现实世界知道答案。",""],
  ["p","So in the future, an outstanding AI manager may spend a great deal of energy building all kinds of verification mechanisms.","所以未来，优秀的 AI 管理者可能会花大量精力去搭建各种各样的验证机制。",""],
  ["p","Tests, experiments, data feedback, sampling, independent review, and real user evaluation.","测试、实验、数据反馈、抽样、独立审查、真实用户评价。",""],
  ["p","Let AI create value, and at the same time let the real world continuously provide feedback to this system.","在让 AI 创造价值的同时，也让现实世界源源不断地给这套系统提供反馈。",""],
  ["p","There is another pitfall here.","这里还有一个坑。",""],
  ["p","Suppose 3,000 agents all make decisions on the basis of the same wrong data. Even if the conclusions of 3,000 reports are highly consistent, that conclusion may still be completely wrong.","假设 3000 个 Agent 都基于同一份错误的数据做决策，哪怕 3000 份报告的结论高度一致，这个结论依然可能完全错误。",""],
  ["p","Consistency has never meant correctness.","一致性，从来不意味着正确性。",""],
  ["p","We need independent evidence, different paths of verification, and a system that is allowed to overturn a consensus already reached.","我们需要独立的证据、不同的验证路径，也需要一套允许推翻既有共识的机制。",""],
  ["p","So an extremely important human ability in the future will be knowing what can serve as ground truth, knowing how to obtain it, and knowing under what conditions one's own judgment should be overturned.","所以，未来人类一项极其重要的能力，就是知道什么可以作为真值、知道如何获取真值，以及知道在什么条件下应该推翻自己的判断。",""],
  ["p","When production approaches infinity, verification becomes the boundary of production.","当生产趋近于无限，验证将成为生产的边界。",""],
  ["h","VI. The ability to allocate intelligence","六、配置智能的能力",""],
  ["p","The experiment continues. We still have 3,000 agents on hand. They are not unlimited at the moment; their time and compute are still finite.","实验继续。我们手上还是有 3000 个 Agent，但目前它们并非无限——它们的时间和算力依然是有限的。",""],
  ["p","Say, right now, you have only 100 billion tokens.","比如，你现在只有 1000 亿 Token。",""],
  ["p","How, exactly, should you allocate them?","你究竟该怎么分配？",""],
  ["p","A small task that is already very clearly defined and very low-risk: spending 100 billion tokens on it would be an absolute waste—you might not even be able to spend them all.","一个需求非常明确、风险极低的小任务，往上面砸 1000 亿 Token 绝对是浪费——你甚至根本花不完。",""],
  ["p","But for a question that will decide a company's technical path for the next three years, spending 100 billion tokens on deep research may, I think, be extremely cheap.","但对于一个决定公司未来三年技术路线的问题，花 1000 亿 Token 做深度研究，我觉得可能就极其划算了。",""],
  ["p","The same tokens, invested in different places, produce value that differs by a world.","同样是 Token，投在不同的地方，产出的价值天差地别。",""],
  ["p","When I was previously developing a finance-and-legal assistant for our company, there was a merge request that GPT sent back for three rounds in a row.","之前我给公司开发一个财法助手时，有一个合并请求，被 GPT 连续打回了三轮。",""],
  ["p","The first round had 12 issues, the second 10, the third 8. Later I realized that many of the issues in the later two rounds were extensions of the first, involving some extremely rare edge cases.","第一轮挑出 12 个问题，第二轮 10 个，第三轮 8 个。后来我发现，后两轮的很多问题都只是第一轮的延伸，涉及的都是一些极其罕见的边缘情况。",""],
  ["p","This was quite interesting.","这件事就很有意思了。",""],
  ["p","We could of course have kept reviewing. The code might indeed have become more rigorous.","我们当然可以继续审下去，代码也确实会变得更严谨。",""],
  ["p","But by then, the benefit of investing another round of review was, to be honest, already small enough to ignore.","但到这时候，再投入一轮审查所带来的收益，说实话已经小到可以忽略不计。",""],
  ["p","And should my precious token resources for Claude and GPT really have been invested in a place like that? In my mind, they should have been used to solve other, more important problems for the company.","我手头宝贵的 Claude 和 GPT Token 资源，真的该消耗在这种地方吗？在我看来，它们更应该用来解决公司里其他更重要的问题。",""],
  ["p","So later I added a rule to the review: the depth of review would be decided by risk, the number of rounds would be capped, and only truly serious issues would block a release.","所以后来我给审查立了一条规则：按风险决定审查深度，限定审查轮次，只有真正严重的问题才拦截上线。",""],
  ["p","This was, in fact, a reallocation of intelligence resources.","这其实就是一次对智能资源的重新配置。",""],
  ["p","In the future, a person's level of skill in using AI may depend, to a large extent, on whether they understand the marginal return of investing intelligence.","未来一个人使用 AI 的水平，很大程度上取决于他是否理解智能投入的边际收益。",""],
  ["li","Which problems are worth exhausting every possibility, and which only need an answer that is good enough.","哪些问题值得穷举，哪些问题只需要一个足够好的答案。",""],
  ["li","Which things are worth calling a thousand agents to explore, and which can be left to a cheap small model.","哪些事情值得调用一千个 Agent 去探索，哪些事情交给一个便宜的小模型就够了。",""],
  ["li","When you should keep investing, and when you should cut your losses in time.","什么时候应该继续投入，什么时候应该及时止损。",""],
  ["li","Even when you should have all 3,000 agents stop, and rethink the direction.","甚至什么时候应该让全部 3000 个 Agent 停下来，重新思考方向。",""],
  ["p","In the past, people with money needed to learn how to allocate capital.","过去有钱人需要学习如何配置资本。",""],
  ["p","In the future, people who have large intelligence resources will also need to learn how to allocate intelligence.","未来拥有大量智能资源的人，也需要学习如何配置智能。",""],
  ["p","And intelligence resources may have a characteristic that is somewhat different from capital.","而且，智能资源还有一个跟资本不太一样的特点。",""],
  ["p","If you have not figured out today what they should do, you can still call them again tomorrow.","如果今天没想清楚让它们干什么，明天依然可以随时调用。",""],
  ["p","So allowing some productive capacity to sit idle is sometimes a very important management skill as well.","所以，允许一部分生产力闲置，有时候也是一种极其重要的管理能力。",""],
  ["p","An excellent manager does not need all agents to be working at all times.","优秀的管理者，并不需要让所有 Agent 始终处于工作状态。",""],
  ["p","Wasting resources is more frightening than leaving resources unused.","浪费资源，比空置资源更可怕。",""],
  ["h","VII. The ability to compile judgment into institutions","七、把判断编译成制度的能力",""],
  ["p","If a company has 3,000 people, and every problem every employee encounters has to go to the boss for a decision, that company is basically finished.","如果一家公司有 3000 人，每个员工遇到的每个问题都得找老板拍板，那这家公司基本就完蛋了。",""],
  ["p","It is the same with agents.","Agent 也一样。",""],
  ["p","Suppose you have 3,000 agents, and they are asking you for instructions every day. You will find that, at that point, you yourself have become the least efficient link in the entire system.","假设你有 3000 个 Agent，每天都在找你请示，你会发现，这时候你自己就成了整个系统里效率最低的那个环节。",""],
  ["p","So an excellent manager, every time they solve a problem, should ask themselves one more question:","所以，优秀的管理者每解决一个问题，都应该多问自己一句：",""],
  ["p","Will this problem still need me to solve it in the future?","这个问题，以后还需要我来解决吗？",""],
  ["p","I now have a practice I particularly like.","我现在有一个自己特别喜欢的做法。",""],
  ["p","Every time AI makes a certain kind of mistake, I do my best to turn that kind of mistake into an automatic check, a test, or a system-level constraint.","每次 AI 犯了某一类错误，我都会尽量把这类错误转化为一条自动检查、一个测试，或者一个系统层面的约束。",""],
  ["p","Only when none of those is possible will I write it into a rule in words, because a rule in words still has to be read, understood, and followed by AI, and so is not executed 100 percent of the time.","只有这些都做不到时，我才会把它写进文字规则里——因为文字规则依然要靠 AI 去阅读、理解和遵守，没法保证 100% 得到执行。",""],
  ["p","A good system constraint, by contrast, can make certain mistakes simply unable to occur.","而好的系统约束，可以直接让某些错误根本无法发生。",""],
  ["p","After doing this for a long time, I realized I was actually doing something very interesting.","这件事做久了，我发现自己其实在干一件非常有意思的事。",""],
  ["p","I was compiling my management experience into a system that can be executed.","我正在把自己的管理经验，编译成一套可执行的系统。",""],
  ["p","Today I spend ten minutes making a judgment; tomorrow that judgment can be reused by 3,000 agents at the same time. The day after, I discover a problem with the judgment, correct it, and the whole system gets an upgrade.","今天我花十分钟做出一个判断，明天这个判断就能被 3000 个 Agent 同时复用；后天我发现这个判断有问题，及时修正，整个系统就随之完成了一次升级。",""],
  ["p","This is, in fact, an extremely large lever.","这其实是一个极其巨大的杠杆。",""],
  ["p","In the past, a formidable manager's experience lived in their head. They could pass some of it on to others through training and by teaching through example, but the process was slow, and there was loss.","过去，一个厉害的管理者，他的经验都装在脑子里。他可以通过培训、言传身教把一部分经验传给别人，但这个过程既缓慢，又有损耗。",""],
  ["p","Now we have a chance to turn that experience into code, skills, workflows, permissions, knowledge bases, and evaluation standards.","现在，我们有机会把这些经验沉淀为代码、Skill、工作流、权限、知识库和评估标准。",""],
  ["p","These things can come apart from our physical bodies and keep playing their role.","这些东西可以脱离我们的肉身，持续发挥作用。",""],
  ["p","Even if today's models are all retired and a batch of entirely new models arrives tomorrow, as long as these institutions remain, the organization can inherit a considerable part of its past capability.","哪怕今天的模型全部淘汰、明天换上一批全新的模型，只要这些制度还在，这个组织依然能继承过去相当一部分能力。",""],
  ["p","This is organizational intelligence in the true sense, and I think it may be a very important form of compounding in the AI era.","这才是真正意义上的组织智能，也是我认为 AI 时代非常重要的一种复利。",""],
  ["p","Progress in models comes from the technical accumulation of humanity as a whole.","模型的进步，来自全人类的技术积累。",""],
  ["p","Progress in the organization you have can come from the experience you yourself accumulate every day.","而你所拥有的组织的进步，可以来自你自己每一天的经验积累。",""],
  ["p","But the things about a person that can be copied without limit also include their biases, errors, and cognitive limits.","不过，一个人能被无限复制的，也包括他的偏见、错误和认知局限。",""],
  ["p","So this system of institutions must also allow questioning, allow correction, and allow itself to be falsified by the real world.","所以，这套制度还必须允许质疑、允许修正、允许被现实世界证伪。",""],
  ["p","A mature organization of intelligence must both be able to inherit your experience and have the chance to go beyond it.","一个成熟的智能组织，既要能继承你的经验，也要有机会超越你的经验。",""],
  ["h","VIII. The end point of management is governance","八、管理的终局是治理",""],
  ["p","Everything above can, in fact, be abstracted up one more level.","前面聊的这些，其实还可以再往上抽象一层。",""],
  ["p","What if, in the future, AI is strong enough that problem decomposition, resource allocation, quality acceptance, institutional design, and even the management of other AIs, are things it can also do very well? And that answer is almost inevitable.","假如未来 AI 足够强大，连问题拆解、资源配置、质量验收、制度设计，甚至管理其他 AI 这件事，它自己也能做得非常好呢？而这个答案，几乎是必然的。",""],
  ["p","Then what value is left for people?","那人还剩下什么价值？",""],
  ["p","I think there is an important distinction here.","我觉得这里有一个很重要的区分。",""],
  ["p","Management studies how a thing can be completed efficiently.","管理研究的，是一件事如何高效完成。",""],
  ["p","Governance, on the other hand, studies who has the authority to decide that this thing should be completed, and under what constraints it should be completed.","而治理研究的，则是谁有权决定这件事该被完成，以及它应该在什么样的约束下完成。",""],
  ["p","Suppose I have an extremely powerful AI organization that can run a company for me.","假设我拥有一个极其强大的 AI 组织，能够替我经营公司。",""],
  ["p","I give it the goal of maximizing profit.","我给它定下的目标是利润最大化。",""],
  ["p","It may accomplish that goal outstandingly well.","它可能会极其出色地完成这个目标。",""],
  ["p","But for the sake of profit, may I sacrifice users' interests? May I overdraw the company's credit? May I make every colleague thoroughly miserable?","但为了利润，我能不能牺牲用户的利益？能不能透支公司的信用？能不能让所有同事都过得极其痛苦？",""],
  ["p","What am I willing to trade for growth? And what is there that, no matter how much growth I could get, I would never exchange?","我愿意拿什么去换取增长？又有什么东西，无论能换来多少增长，我都绝不愿意交换？",""],
  ["p","Behind these questions lies a person's values.","这些问题背后，藏着一个人的价值观。",""],
  ["p","And once you have 3,000 agents, your values will be amplified to a very large scale.","而当你拥有 3000 个 Agent 之后，你的价值观会被放大到一个极其庞大的尺度。",""],
  ["p","Your goodwill will be amplified, your greed will be amplified, and your ignorance will be amplified too.","你的善意会被放大，你的贪婪会被放大，你的无知同样会被放大。",""],
  ["p","If these agents are already able to affect the real world, their actions will also affect many people who have nothing to do with you.","如果这些 Agent 已经能够作用于现实世界，它们的行动就会波及许多与你毫不相干的人。",""],
  ["p","So commanding such vast intelligence resources requires, besides intellect and management skill, an understanding of power, restraint, and a sense of responsibility.","所以，驾驭如此庞大的智能资源，除了智力和管理能力，还需要对权力的理解、需要克制、需要责任感。",""],
  ["p","What a person can have their AI organization do matters a great deal.","一个人能让自己的 AI 组织做什么，很重要。",""],
  ["p","What a person decides their AI organization must never be allowed to do matters just as much.","一个人决定永远不允许自己的 AI 组织做什么，同样重要。",""],
  ["p","I even think that, in the end, AI management will inevitably intersect very deeply with political science, economics, law, philosophy, and the like.","我甚至觉得，AI 管理学发展到最后，必然会与政治学、经济学、法学、哲学等学科产生极其深刻的交叉。",""],
  ["p","In the past, these fields studied how to organize large numbers of people with independent wills, how to allocate power, how to constrain power, and how to build a stable society.","过去，这些学问研究的是如何组织大量拥有独立意志的人、如何分配权力、如何约束权力、如何建立一个稳定的社会。",""],
  ["p","In the future, we may also need to study how to govern an organization jointly constituted by humans and a large amount of non-human intelligence.","未来，我们可能还需要研究，如何治理一个由人类与大量非人类智能共同构成的组织。",""],
  ["p","This will be a very large new proposition.","这将会是一个非常庞大的新命题。",""],
  ["h","A closing note","写在最后",""],
  ["p","I spent a day finally finishing this piece, and let out a long breath.","花了一整天时间，总算把这篇文章写完了，长舒一口气。",""],
  ["p","Writing this kind of thing is, much of the time, also a way of forcing myself to think and to sort through all of my ideas.","写这种内容，很多时候也是逼着自己思考，把所有思路梳理清楚。",""],
  ["p","I have no idea how long it will be before we can truly enable an ordinary person to dispatch 3,000 high-level agents at once. At least, I myself, as I am now, am completely unable to do it.","我也不知道还要多久，才能真正让一个普通人同时调度 3000 个高水平的 Agent。至少当下的我自己，完全做不到。",""],
  ["p","It may be three years, or five, or even longer.","可能三年，可能五年，也可能更久。",""],
  ["p","But I think we can already start thinking ahead about what kind of person this era will need.","但我觉得，我们已经可以提前思考，这个时代究竟需要什么样的人。",""],
  ["li","They will need an extremely strong ability to define problems, and to know what is worth doing.","他需要有极强的问题定义能力，知道什么值得做。",""],
  ["li","A systematic ability to abstract, so they can turn a complex world into a structure that can be collaborated on.","有系统性的抽象能力，能把复杂世界转化为可协作的结构。",""],
  ["li","The ability to establish ground truth, so the whole system can keep approaching what is correct.","有建立真值的能力，能让整个系统不断逼近正确。",""],
  ["li","The ability to allocate resources, and to know where intelligence should be invested.","有资源配置能力，知道该把智能投入到哪些地方。",""],
  ["li","The ability to design institutions, so that their experience can come apart from themselves and keep producing value.","有制度设计能力，能让自己的经验脱离自身，持续产生价值。",""],
  ["li","And values clear enough to know what this power should be used for.","还有足够清晰的价值观，知道这份力量应该用来做什么。",""],
  ["p","And among these abilities, many differ greatly from the education we received in the past.","而这些能力之中，有很多都与我们过去接受的教育大相径庭。",""],
  ["p","There is also something especially paradoxical here.","而且，这里还有个特别吊诡的地方。",""],
  ["p","If education in the future becomes nothing more than letting AI think, read, and decide for us, we may precisely lose the abilities we most need in order to command these AIs.","如果未来的教育彻底变成让 AI 替我们思考、阅读和决策，那我们恰恰会失去驾驭这些 AI 最需要的能力。",""],
  ["p","Without having personally understood a complex problem, it is hard to know how to take it apart.","没有亲自理解过一个复杂问题，就很难知道该如何拆解它。",""],
  ["p","Without having personally gone through failure, it is hard to understand what risk really means.","没有亲自经历过失败，就很难理解风险的真正含义。",""],
  ["p","In the age of AI, human beings will still need to read, to learn, to practice, and to keep an extremely vigorous curiosity about the world.","AI 时代，人类依然需要读书、需要学习、需要实践，需要保持对世界极其旺盛的好奇心。",""],
  ["p","They may need this even more than in any previous era.","甚至可能比过去任何一个时代都更加需要。",""],
  ["p","Humanity spent thousands of years learning how to organize people.","人类花了几千年，学习如何组织人。",""],
  ["p","Next, we may need decades to relearn how to organize intelligence.","接下来，我们可能要用几十年时间，重新学习如何组织智能。",""],
  ["p","And our generation is both very lucky and very unlucky.","而我们这一代人，很幸运，也很倒霉。",""],
  ["p","We may be the first who have to learn this discipline without a textbook.","我们可能是第一批必须在没有教科书的情况下，学会这门学问的人。",""],
  ["p","That is all. Since you have read this far, if you found it worthwhile, please consider liking, commenting, and reposting. That helps us a great deal.","以上。既然看到这里了，如果觉得不错，随手点赞、评论、转发三连吧，这对我们有很大的帮助。",""],
  ["p","Thank you for reading my article. Until next time.","谢谢你读完我的文章，我们下次再见。",""]
];
const G = {
  "abstract": "\u02C8\xE6b\u02CCstr\xE6kt|v./adj.|\u62BD\u8C61\uFF1B\u62BD\u8C61\u7684",
  "abstraction": "\xE6b\u02C8str\xE6k\u0283\u0259n|n.|\u62BD\u8C61",
  "accomplish": "\u0259\u02C8k\u0251\u02D0mpl\u026A\u0283|v.|\u5B8C\u6210",
  "agent": "\u02C8e\u026Ad\u0292\u0259nt|n.|\u667A\u80FD\u4F53",
  "allocation": "\u02CC\xE6l\u0259\u02C8ke\u026A\u0283\u0259n|n.|\u914D\u7F6E\uFF1B\u5206\u914D",
  "amplify": "\u02C8\xE6mpl\u0259\u02CCfa\u026A|v.|\u653E\u5927",
  "approach": "\u0259\u02C8pro\u028At\u0283|n.|\u65B9\u6CD5",
  "assumption": "\u0259\u02C8s\u0259mp\u0283\u0259n|n.|\u5047\u5B9A\uFF1B\u5047\u8BBE",
  "authority": "\u0259\u02C8\u03B8\u0254r\u0259ti|n.|\u6743\u5A01\uFF1B\u6743\u9650",
  "automatic": "\u02CC\u0254\u02D0t\u0259\u02C8m\xE6t\u026Ak|adj.|\u81EA\u52A8\u7684",
  "automatically": "\u02CC\u0254\u02D0t\u0259\u02C8m\xE6t\u026Akli|adv.|\u81EA\u52A8\u5730",
  "bias": "\u02C8ba\u026A\u0259s|n.|\u504F\u89C1",
  "bleak": "blik|adj.|\u9EEF\u6DE1\u7684\uFF1B\u53EF\u60B2\u7684",
  "block": "bl\u0251\u02D0k|v.|\u963B\u65AD",
  "bottleneck": "\u02C8b\u0251\u02D0tlnek|n.|\u74F6\u9888",
  "boundary": "\u02C8ba\u028Andri|n.|\u8FB9\u754C",
  "capable": "\u02C8ke\u026Ap\u0259bl|adj.|\u6709\u80FD\u529B\u7684",
  "carbon-based": "carbon-based|adj.|\u78B3\u57FA\u7684",
  "cheap": "t\u0283i\u02D0p|adj.|\u6210\u672C\u4F4E\u7684",
  "cognitive": "\u02C8k\u0251gn\u026At\u026Av|adj.|\u8BA4\u77E5\u7684",
  "colleague": "\u02C8k\u0251\u02D0li\u02D0\u0261|n.|\u540C\u4E8B",
  "comment": "\u02C8k\u0251\u02D0ment|n.|\u8BC4\u8BBA",
  "competition": "\u02CCk\u0251mp\u0259\u02C8t\u026A\u0283\u0259n|n.|\u7ADE\u4E89",
  "compile": "k\u0259m\u02C8pa\u026Al|v.|\u7F16\u8BD1",
  "complex": "k\u0259m\u02C8pleks|adj.|\u590D\u6742\u7684",
  "compounding": "k\u0259m\u02C8pa\u028And\u026A\u014B|n.|\u590D\u5229\uFF1B\u590D\u5229\u589E\u957F",
  "concentrate": "\u02C8k\u0251\u02D0nsntre\u026At|v.|\u96C6\u4E2D",
  "consensus": "k\u0259n\u02C8s\u025Bns\u0259s|n.|\u5171\u8BC6",
  "consider": "k\u0259n\u02C8s\u026Ad\u0259r|v.|\u8003\u8651",
  "consistency": "k\u0259n\u02C8s\u026Ast\u0259nsi|n.|\u4E00\u81F4\u6027",
  "constraint": "k\u0259n\u02C8stre\u026Ant|n.|\u7EA6\u675F\uFF1B\u9650\u5236",
  "context": "\u02C8k\u0251\u02D0ntekst|n.|\u4E0A\u4E0B\u6587",
  "continuously": "k\u0259n\u02C8t\u026Anju\u0259sli|adv.|\u6301\u7EED\u5730",
  "contrast": "k\u0259n\u02C8tr\xE6st|v./n.|\u5BF9\u6BD4\uFF1B\u5BF9\u7167",
  "correct": "k\u0259\u02C8rekt|v.|\u7EA0\u6B63",
  "correctness": "k\u0259\u02C8rektn\u0259s|n.|\u6B63\u786E\u6027",
  "course": "k\u0254\u02D0rs|n.|\u65B9\u5411\uFF1B\u8BFE\u7A0B",
  "curiosity": "\u02CCkj\u028Ari\u02C8\u0251s\u0259ti|n.|\u597D\u5947\u5FC3",
  "current": "\u02C8k\u025C\u02D0r\u0259nt|adj.|\u5F53\u524D\u7684",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "decision": "d\u026A\u02C8s\u026A\u0292n|n.|\u51B3\u7B56\uFF1B\u51B3\u5B9A",
  "define": "d\u026A\u02C8fa\u026An|v.|\u5B9A\u4E49",
  "definition": "\u02CCdef\u026A\u02C8n\u026A\u0283n|n.|\u5B9A\u4E49",
  "deliberate": "d\u026A\u02C8l\u026Ab\u0259r\u02CCe\u026At|adj.|\u6709\u610F\u7684\uFF1B\u614E\u91CD\u7684",
  "dependency": "d\u026A\u02C8p\u025Bnd\u0259nsi|n.|\u4F9D\u8D56\u5173\u7CFB",
  "determine": "d\u026A\u02C8t\u025C\u02D0rm\u026An|v.|\u5224\u5B9A",
  "discipline": "\u02C8d\u026As\u0259pl\u026An|n./v.|\u81EA\u5F8B\uFF1B\u7EAA\u5F8B\uFF1B\u8BAD\u7EC3",
  "dispatch": "d\u026A\u02C8sp\xE6t\u0283|v.|\u8C03\u5EA6\uFF1B\u6D3E\u9063",
  "domain": "do\u028A\u02C8me\u026An|n.|\u9886\u57DF",
  "employee": "\u026Am\u02C8pl\u0254\u026Ai|n.|\u5458\u5DE5",
  "encounter": "\u026An\u02C8ka\u028Ant\u0259r|v.|\u9047\u5230",
  "evaluation": "\u026A\u02CCv\xE6lju\u02C8e\u026A\u0283n|n.|\u8BC4\u4F30",
  "evidence": "\u02C8ev\u026Ad\u0259ns|n.|\u8BC1\u636E",
  "evolving": "",
  "exact": "\u026A\u0261\u02C8z\xE6kt|adj.|\u6070\u597D\u7684",
  "execution": "\u02CC\u025Bks\u0259\u02C8kju\u0283\u0259n|n.|\u6267\u884C",
  "exhaust": "\u026Ag\u02C8z\u0254st|v.|\u7A77\u4E3E\uFF1B\u8017\u5C3D",
  "expand": "\u026Ak\u02C8sp\xE6nd|v.|\u6269\u5C55",
  "expectation": "\u02CCekspek\u02C8te\u026A\u0283n|n.|\u9884\u671F",
  "experience": "\u026Ak\u02C8sp\u026Ari\u0259ns|n./v.|\u7ECF\u9A8C\uFF1B\u7ECF\u5386",
  "experiment": "\u026Ak\u02C8sper\u026Am\u0259nt|v.|\u5C1D\u8BD5",
  "exponentially": "\u02CC\u025Bkspo\u028A\u02C8n\u025Bn\u0283\u0259li|adv.|\u6307\u6570\u5730",
  "extreme": "\u026Ak\u02C8stri\u02D0m|adj.|\u6781\u7AEF\u7684",
  "failure": "\u02C8fe\u026Alj\u0259r|n.|\u5931\u8D25",
  "falsified": "\u02C8f\u0254ls\u0259\u02CCfa\u026Ad|adj.|\u88AB\u8BC1\u4F2A\u7684",
  "feedback": "\u02C8fi\u02D0db\xE6k|n.|\u53CD\u9988",
  "filter": "\u02C8f\u026Alt\u0259r|v.|\u8FC7\u6EE4",
  "fragment": "\u02C8fr\xE6gm\u0259nt|n.|\u788E\u7247",
  "framework": "\u02C8fre\u026Amw\u025C\u02D0rk|n.|\u6846\u67B6",
  "fundamental": "\u02CCf\u028Cnd\u0259\u02C8mentl|adj.|\u6839\u672C\u7684\uFF1B\u57FA\u7840\u7684",
  "generate": "\u02C8d\u0292en\u0259re\u026At|v.|\u751F\u6210",
  "goodwill": "\u02C8g\u028Ad\u02C8w\u026Al|n.|\u5584\u610F",
  "governance": "\u02C8g\u0259v\u0259rn\u0259ns|n.|\u6CBB\u7406",
  "greed": "grid|n.|\u8D2A\u5A6A",
  "high-level": "\u02CCha\u026A\u02C8levl|adj.|\u9AD8\u5C42\u6B21\u7684",
  "historical": "h\u026A\u02C8st\u0254\u02D0r\u026Akl|adj.|\u65E2\u5F80\u7684",
  "hypothesis": "ha\u026A\u02C8p\u0251\u03B8\u0259s\u0259s|n.|\u731C\u60F3\uFF1B\u5047\u8BF4",
  "idle": "\u02C8a\u026Ad\u0259l|adj.|\u95F2\u7740\u7684",
  "ignorance": "\u02C8\u026Agn\u0259r\u0259ns|n.|\u65E0\u77E5",
  "individual": "\u02CC\u026And\u026A\u02C8v\u026Ad\u0292u\u0259l|adj./n.|\u4E2A\u4EBA\u7684\uFF1B\u4E2A\u4F53",
  "inevitably": "\u026An\u02C8ev\u026At\u0259bli|adv.|\u4E0D\u53EF\u907F\u514D\u5730",
  "inherit": "\u02CC\u026An\u02C8h\u025Br\u0259t|v.|\u7EE7\u627F",
  "institution": "\u02CC\u026Anst\u026A\u02C8tu\u0283\u0259n|n.|\u5236\u5EA6\uFF1B\u673A\u6784",
  "intelligence": "\u026An\u02C8tel\u026Ad\u0292\u0259ns|n.|\u667A\u529B\uFF1B\u667A\u6167",
  "internal": "\u026An\u02C8t\u025C\u02D0rnl|adj.|\u5185\u90E8\u7684",
  "intersect": "\u02CC\u026Ant\u0259r\u02C8s\u025Bkt|v.|\u4EA4\u53C9\uFF1B\u76F8\u4EA4",
  "invent": "\u026An\u02C8vent|v.|\u53D1\u660E",
  "invest": "\u026An\u02C8vest|v.|\u6295\u5165\uFF1B\u6295\u8D44",
  "judgment": "\u02C8d\u0292\u028Cd\u0292m\u0259nt|n.|\u8BC4\u5224\uFF1B\u5224\u65AD",
  "junk": "d\u0292\u0259\u014Bk|n.|\u5783\u573E",
  "lever": "\u02C8lev\u0259r|n.|\u6760\u6746",
  "lifespan": "\u02C8la\u026Af\u02CCsp\xE6n|n.|\u5BFF\u547D",
  "loss": "l\u0254\u02D0s|n.|\u635F\u5931",
  "low-risk": "\u02CClo\u028A\u02C8r\u026Ask|adj.|\u4F4E\u98CE\u9669\u7684",
  "marginal": "\u02C8m\u0251rd\u0292\u0259n\u0259l|adj.|\u8FB9\u9645\u7684",
  "maximize": "\u02C8m\xE6ks\u0259\u02CCma\u026Az|v.|\u6700\u5927\u5316",
  "measure": "\u02C8me\u0292\u0259r|n.|\u8861\u91CF",
  "mechanism": "\u02C8mek\u0259n\u026Az\u0259m|n.|\u673A\u5236",
  "merge": "m\u025C\u02D0rd\u0292|v.|\u5408\u5165",
  "multiple": "\u02C8m\u028Clt\u026Apl|adj.|\u591A\u4E2A\u7684",
  "optimal": "\u02C8\u0251\u02D0pt\u026Am\u0259l|adj.|\u6700\u4F73\u7684",
  "organization": "\u02CC\u0254\u02D0r\u0261\u0259n\u0259\u02C8ze\u026A\u0283n|n.|\u7EC4\u7EC7",
  "overdraw": "\u02C8o\u028Av\u0259r\u02CCdr\u0254|v.|\u900F\u652F",
  "overturn": "\u02C8o\u028Av\u0259r\u02CCt\u0259rn|v.|\u63A8\u7FFB",
  "paradoxical": "\u02CCp\u025Br\u0259\u02C8d\u0251ks\u026Ak\u0259l|adj.|\u540A\u8BE1\u7684\uFF1B\u6096\u8BBA\u7684",
  "particular": "p\u0259r\u02C8t\u026Akj\u0259l\u0259r|adj.|\u7279\u5B9A\u7684",
  "percent": "p\u0259r\u02C8sent|n.|\u767E\u5206\u6BD4",
  "permission": "p\u0259r\u02C8m\u026A\u0283\u0259n|n.|\u6743\u9650",
  "philosophy": "f\u0259\u02C8l\u0251\u02D0s\u0259fi|n.|\u54F2\u5B66\uFF1B\u4EBA\u751F\u89C2",
  "physical": "\u02C8f\u026Az\u026Akl|adj.|\u8EAB\u4F53\u7684\uFF1B\u7269\u8D28\u7684",
  "policy": "\u02C8p\u0251\u02D0l\u0259si|n.|\u7B56\u7565",
  "political": "p\u0259\u02C8l\u026At\u026Akl|adj.|\u653F\u6CBB\u7684",
  "practice": "\u02C8pr\xE6kt\u026As|n.|\u5B9E\u8DF5",
  "preliminary": "pr\u026A\u02C8l\u026Am\u0259\u02CCn\u025Bri|adj.|\u521D\u6B65\u7684",
  "previous": "\u02C8pri\u02D0vi\u0259s|adj.|\u4EE5\u524D\u7684\uFF1B\u5148\u524D\u7684",
  "previously": "\u02C8pri\u02D0vi\u0259sli|adv.|\u5148\u524D",
  "production": "pr\u0259\u02C8d\u028Ck\u0283n|n.|\u751F\u4EA7\u73AF\u5883",
  "productive": "pr\u0259\u02C8d\u028Ckt\u026Av|adj.|\u9AD8\u6548\u7684\uFF1B\u591A\u4EA7\u7684",
  "professional": "pr\u0259\u02C8fe\u0283\u0259nl|adj.|\u804C\u4E1A\u7684\uFF1B\u4E13\u4E1A\u7684",
  "progress": "\u02C8pr\u0251\u02D0\u0261res|n.|\u8FDB\u5C55",
  "prompt": "pr\u0251\u02D0mpt|n.|\u63D0\u793A\u8BCD",
  "propagate": "\u02C8pr\u0251\u02D0p\u0259\u0261e\u026At|v.|\u6269\u6563",
  "proposed": "pr\u0259\u02C8po\u028Azd|adj.|\u62DF\u8BAE\u7684",
  "proposition": "\u02CCpr\u0251p\u0259\u02C8z\u026A\u0283\u0259n|n.|\u547D\u9898\uFF1B\u63D0\u8BAE",
  "qualitative": "k\u02C8w\u0251l\u0259\u02CCte\u026At\u026Av|adj.|\u8D28\u7684\uFF1B\u5B9A\u6027\u7684",
  "quickly": "\u02C8kw\u026Akli|adv.|\u8FC5\u901F\u5730",
  "quota": "k\u02C8wo\u028At\u0259|n.|\u989D\u5EA6\uFF1B\u914D\u989D",
  "realize": "\u02C8ri\u02D0\u0259la\u026Az|v.|\u610F\u8BC6\u5230\uFF1B\u5B9E\u73B0",
  "reallocation": "ri\u02CC\xE6l\u0259\u02C8ke\u026A\u0283\u0259n|n.|\u91CD\u65B0\u914D\u7F6E",
  "remain": "r\u026A\u02C8me\u026An|v.|\u4FDD\u6301\uFF1B\u4ECD\u7136",
  "reproduce": "\u02CCri\u02D0pr\u0259\u02C8du\u02D0s|v.|\u7E41\u6B96\uFF1B\u590D\u5236",
  "request": "r\u026A\u02C8kwest|n.|\u8BF7\u6C42",
  "require": "r\u026A\u02C8kwa\u026A\u0259r|v.|\u8981\u6C42",
  "research": "r\u026A\u02C8s\u025C\u02D0rt\u0283|n.|\u7814\u7A76",
  "resource": "\u02C8ri\u02D0s\u0254\u02D0rs|n.|\u8D44\u6E90",
  "responsibility": "r\u026A\u02CCsp\u0251\u02D0ns\u0259\u02C8b\u026Al\u0259ti|n.|\u8D23\u4EFB",
  "restraint": "r\u026A\u02C8stre\u026Ant|n.|\u514B\u5236",
  "retire": "r\u026A\u02C8ta\u026A\u0259r|v.|\u9000\u4F11",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "rigorous": "\u02C8r\u026Ag\u0259r\u0259s|adj.|\u4E25\u8C28\u7684",
  "round": "ra\u028And|n.|\u8F6E\u6B21",
  "sacrifice": "\u02C8s\xE6kr\u026Afa\u026As|v./n.|\u727A\u7272",
  "sampling": "\u02C8s\xE6mpl\u026A\u014B|n.|\u62BD\u6837",
  "scale": "ske\u026Al|n.|\u89C4\u6A21",
  "screen": "skrin|v.|\u7B5B\u9009",
  "self-knowledge": "self-knowledge|n.|\u81EA\u6211\u8BA4\u77E5",
  "separately": "\u02C8sepr\u0259tli|adv.|\u5355\u72EC\u5730\uFF1B\u53E6\u884C",
  "sequence": "\u02C8si\u02D0kw\u0259ns|n.|\u987A\u5E8F\uFF1B\u5E8F\u5217",
  "shared": "\u0283erd|adj.|\u5171\u540C\u7684\uFF1B\u5171\u4EAB\u7684",
  "solve": "s\u0251\u02D0lv|v.|\u89E3\u51B3",
  "stable": "\u02C8ste\u026Abl|adj.|\u7A33\u5B9A\u7684",
  "standard": "\u02C8st\xE6nd\u0259rd|adj.|\u6807\u51C6\u7684",
  "stated": "ste\u026At\u026Ad|adj.|\u6240\u9648\u8FF0\u7684\uFF1B\u8868\u660E\u7684",
  "strategy": "\u02C8str\xE6t\u0259d\u0292i|n.|\u7B56\u7565",
  "structure": "\u02C8str\u028Ckt\u0283\u0259r|v./n.|\u6784\u5EFA\uFF1B\u7ED3\u6784",
  "sufficiently": "s\u0259\u02C8f\u026A\u0283ntli|adv.|\u5145\u5206\u5730",
  "suite": "swi\u02D0t|n.|\u4E00\u5957\uFF08\u6D4B\u8BD5\uFF09",
  "system": "\u02C8s\u026Ast\u0259m|n.|\u7CFB\u7EDF",
  "technology": "tek\u02C8n\u0251\u02D0l\u0259d\u0292i|n.|\u6280\u672F",
  "textbook": "\u02C8t\u025Bkst\u02CCb\u028Ak|n.|\u6559\u79D1\u4E66",
  "theory": "\u02C8\u03B8i\u02D0\u0259ri|n.|\u7406\u8BBA",
  "thorough": "\u02C8\u03B8\u025C\u02D0ro\u028A|adj.|\u5F7B\u5E95\u7684",
  "token": "\u02C8to\u028Ak\u0259n|n.|\u8BCD\u5143\uFF1B\u4EE3\u5E01",
  "ultimately": "\u02C8\u028Clt\u026Am\u0259tli|adv.|\u6700\u7EC8",
  "value": "\u02C8v\xE6lju\u02D0|n.|\u4EF7\u503C\u89C2\uFF1B\u4EF7\u503C",
  "verification": "\u02CCver\u026Af\u026A\u02C8ke\u026A\u0283n|n.|\u9A8C\u8BC1",
  "verify": "\u02C8ver\u026Afa\u026A|v.|\u6838\u5B9E",
  "vigorous": "\u02C8v\u026Ag\u0259r\u0259s|adj.|\u65FA\u76DB\u7684\uFF1B\u6709\u529B\u7684",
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
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "Prompt\u548CSkill\u4E4B\u540E\uFF0C\u6211\u4EEC\u53EF\u80FD\u90FD\u5F97\u5B66\u4E00\u70B9\u300CAI\u7BA1\u7406\u5B66\u300D\u3002"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "After Prompts and Skills, We May All Need to Learn a Bit of AI Management"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1A\u6570\u5B57\u751F\u547D\u5361\u5179\u514B\uFF08@Khazix0918\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E7412\u67082\u65E5 12:04\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/i/article/2127976614151798785", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u4E2D\u6587\u539F\u6587\u7EA6 6,356 \u5B57\uFF0C239 \u6BB5\uFF1B\u4F5C\u8005\u81EA\u79F0\u8FD1 7000 \u5B57\uFF09\u3002\u672C\u9875\u4EE5\u4E2D\u6587\u4E3A\u539F\u6587\u680F\uFF0C\u53F3\u4FA7\u4E3A\u5FE0\u5B9E\u82F1\u6587\u8BD1\u6587\uFF1B\u9AD8\u4EAE\u4E0E\u6717\u8BFB\u4F5C\u7528\u5728\u82F1\u6587\u8BD1\u6587\u4E2D\u7684\u8BCD\u6C47\u4E0A\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u82F1\u6587\u4E2D\u7684\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1AAfter Prompts and Skills, We May All Need to Learn a Bit of AI Management", fit: "contain", width: "100%", ratio: "1280/512" })), P.map(([kind, en, zh, extra], i) => {
    if (kind === "img") {
      return /* @__PURE__ */ React.createElement("div", { key: "p-" + i }, /* @__PURE__ */ React.createElement("div", { className: "fig" }, /* @__PURE__ */ React.createElement(Image, { src: en, alt: zh, fit: "contain", width: "100%", ratio: extra })));
    }
    const st = kind === "h" ? { fontWeight: 700, fontSize: fs + 3, marginTop: 16 } : kind === "h3" ? { fontWeight: 700, fontSize: fs + 2, marginTop: 12 } : kind === "lead" ? { fontWeight: 600 } : kind === "li" ? { paddingLeft: 8 } : kind === "cap" ? { fontStyle: "italic", color: C.sub, fontSize: fs - 2, textAlign: "center" } : {};
    return /* @__PURE__ */ React.createElement("div", { key: "p-" + i }, /* @__PURE__ */ React.createElement("div", { className: "row" + (showEn && showZh ? "" : " one"), style: st }, showZh && /* @__PURE__ */ React.createElement("div", null, kind === "li" ? "\u2022 " : "", zh), showEn && /* @__PURE__ */ React.createElement("div", null, kind === "li" ? /* @__PURE__ */ React.createElement("span", { style: { color: C.muted } }, "\u2022 ") : null, renderEn(en, i))), showEn && pop && pop.row === i && (() => {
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
