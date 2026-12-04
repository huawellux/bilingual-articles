
const P = [
  ["p","After 30, unless you lift heavy things regularly, you lose muscle mass every year.","过了 30 岁，除非你定期做负重训练，否则肌肉量每年都在流失。",""],
  ["p","You wake up to 40 unread emails. You haven’t called your friends since spring. If they remember you, they remember someone else - someone you used to be. Customers leave without explanation. Ideas that could have helped thousands languish in notebooks you haven’t opened in months.","一觉醒来，收件箱里躺着 40 封未读邮件。自打春天过后，你就再没给朋友打过电话。就算他们还记得你，记住的也是另一个人——过去的那个你。客户不辞而别，连句解释都没有。那些本可以帮到成千上万人的好点子，静静躺在几个月没翻开过的笔记本里蒙尘。",""],
  ["lead","Nothing above is your fault. ","以上种种，都不是你的错。",""],
  ["lead","To a degree - it's nature. ","某种程度上——这就是自然规律。",""],
  ["lead","But doing something about it is up to you.","但要不要有所作为，取决于你自己。",""],
  ["p","The physicist’s term for disorder is entropy. Entropy can be fought off, but only if you continually pour energy into a system. Cease, and you’ll fall behind. Clean your room, and a week later socks litter the floor. Make a pot of coffee, answer the phone, and twenty minutes later you’re still drinking it, cold. Plant tomatoes, neglect weeding for a month, and when you return, thistles await.","物理学家把这种无序称作“熵”。熵增并非不可抵挡，前提是你得源源不断地向系统注入能量。一旦停手，你就会掉队。刚收拾好的房间，一周后袜子又散落一地；刚煮好一壶咖啡，转身接了个电话，二十分钟后再喝，早已凉透；种下番茄，一个月不去拔草，再回来时，迎面便是满地蓟草。",""],
  ["p","We all succumb to entropy. Even billionaires. Even the world’s largest companies—every quarter they shed customers and spend millions clawing them back. Even governments—they let bridges deteriorate, only to shell out ten times more later to build replacements.","我们都会向熵低头。亿万富翁也不例外。全球最大的公司也是如此——它们每个季度都在流失客户，然后再砸下数百万去把人拉回来。政府同样如此——任由桥梁年久失修，事后再掏十倍的钱另建新桥。",""],
  ["p","Which is why I like to operate under the assumption of entropy.","正因如此，我习惯先假定熵增，再照此行事。",""],
  ["p","Assume that everything you create will degrade over time. Budget time, energy, and resources to maintain what matters. If you fall behind, expect to lose ground. And when you do lose ground, don’t act surprised.","假定你创造的一切都会随时间退化。为真正重要的事物预留时间、精力和资源。一旦掉队，就要料到会失去阵地；真到失守那天，也别大惊小怪。",""],
  ["p","Paradoxically, assuming entropy has made my life less surprising.","颇具悖论意味的是，先假定熵增，反而让我的生活少了许多意外。",""],
  ["p","We love beginnings—weddings, new homes, business launches, job changes, ink on contracts—but not endings. No one throws a party celebrating a decade of date nights, their fortieth oil change, or a company founder who has spent ten years answering customer support emails each morning. We hand out awards to bridge builders, but can’t name the bridge inspectors.","我们迷恋一切开端——婚礼、新居、创业开业、跳槽履新、合同落笔的那一刻——却对收尾提不起兴致。没人会开派对庆祝坚持十年的约会之夜、第四十次给车换机油，或是某位十年如一日每天清晨回复客服邮件的创始人。我们把奖杯颁给造桥的人，却连巡桥员的名字都叫不出来。",""],
  ["p","We’re bad at noticing gradual changes—the battery that degrades over six months (but the day the car won’t start registers), friendships that wither over a year (but the day a friend stopped returning calls registers).","我们向来不善于察觉渐进的变化——电池在半年里慢慢衰减（直到某天车子打不着火，我们才猛然意识到），友谊在一年间悄然枯萎（直到某天朋友不再回电话，我们才终于察觉）。",""],
  ["p","And we’re optimists. When we start things, we envision the end product, and we envision it in all its glory…","再加上我们天生乐观。每当开启一件事，脑海里浮现的总是最终成品，而且是它最光彩夺目的模样……",""],
  ["h","Decay is the default","衰退才是默认状态",""],
  ["p","You spend six months getting in shape, and six months sitting on the couch takes you most of the way back. Twenty pounds off, twelve pounds creep back on without you noticing. A bad quarter, and that sleep schedule you worked so hard to perfect slips away. It’s not that doctors don’t understand the hard work that went into getting you healthy. They just know that staying healthy takes work too.","辛辛苦苦练了半年好身材，在沙发上窝上六个月，多半又打回原形。好不容易减掉二十磅，一不留神就悄悄反弹回十二磅。只要挨过一个糟糕的季度，费尽心力调好的睡眠作息便荡然无存。医生并非不明白你为恢复健康吃了多少苦，他们只是清楚，维持健康同样需要下功夫。",""],
  ["p","You spend a Sunday cleaning the kitchen, and by Wednesday night you’re elbow-deep in pots and pans again. Fix one thing around the house, and something else will inevitably break. Bleached fence you just painted. Bathroom door that’s developed a squeak. Leaky faucet you thought you fixed. People who think owning a house means they’re done working on it are the ones who get frustrated on their weekends. People who know there will always be something to do around the house are people who fix things on their weekends.","周日花了一整天把厨房擦洗干净，到了周三晚上，你又得卷起袖子面对一池锅碗瓢盆。家里修好这一处，另一处难免又坏掉：刚刷过漆却被晒褪色的围栏、开始吱呀作响的浴室门、你以为修好了却又滴水的水龙头。以为买了房就一劳永逸的人，周末只会满心懊恼；深知家里永远有活可干的人，周末则顺手把坏掉的东西修好。",""],
  ["p","Free trials you forget about and end up paying for two years later. Savings accounts that inch closer and closer to zero in real terms thanks to inflation. January budgets that are abandoned by April. People who think not paying attention to their finances means standing still are inching their way backward.","忘了取消的免费试用，结果白白扣了两年费。储蓄账户在通胀侵蚀下，实际价值一点点滑向归零。一月定好的预算，到了四月早已束之高阁。以为放着财务不管不过是原地踏步的人，其实正在一点点往后退。",""],
  ["p","Friends you don’t talk to anymore and discover a year later have moved away. Partners who stop asking each other questions and start leaving important things unsaid. Grudges that build from disagreements you never addressed. Friendships aren’t usually ended with a bang. They fizzle away from a lack of attention.","久未联络的朋友，隔了一年才听说对方早已搬走。伴侣之间不再互相关切发问，开始把要紧的话咽回肚里。悬而未决的分歧，日积月累酿成心结。友谊很少在剧烈冲突中轰然断绝，更多时候，是在疏于照料中悄无声息地熄灭。",""],
  ["p","Languages you studied in school and have mostly forgotten by the time you’re thirty. Writing that gets harder the longer you go without doing it.","在学校里学过的语言，到了三十岁大多已经忘得差不多了。写作也是如此，搁笔越久，再动笔就越艰难。",""],
  ["p","Imagine a boat owner who buys a boat and doesn’t realize there will be a monthly payment for years to come. Or a podcast host who launches a show without expecting to have to record a new episode every week for who knows how long. Most people understand this intuitively, of course. But for everything else, they envision a spotless kitchen, a full client list, a newsletter read by fifty thousand people, and a body they’re proud of. What they don’t envision is coming back to that kitchen every week for the rest of their lives. Coming back to write another issue of the newsletter. Recording another episode of the show when they don’t feel like it. Maintaining that body for as long as they live.","试想一下，有人买了艘船，却没意识到往后多年每个月都要月供；或者有位播客主播开了档节目，却没想到接下来不知多少年，每周都得录一期新节目。当然，在这两件事上，大多数人凭直觉都能想明白。可一换成别的事，他们脑海里只浮现出一尘不染的厨房、排得满满当当的客户名单、五万人订阅的专栏通讯，以及一副引以为傲的好身材。他们偏偏没有想到，余生的每一个星期，自己都得重新回到那个厨房；得坐下来再写下一期通讯；得在毫无兴致的时候照常录下一期节目；得用整整一辈子去维持那副好身材。",""],
  ["lead","When the bill finally comes due, some people treat it like an emergency. Others feel betrayed. Still others take it as evidence that they’re failures. But of course it was part of the deal all along. It’s just that nobody told you. So I will: Decay is the default.","等这笔账终于到期时，有人如临大敌，当成突发危机；有人倍感委屈，仿佛遭到了背叛；还有人干脆将其视为自己一无是处的铁证。可这从一开始就是这笔交易的附带条款，只不过从来没人告诉过你罢了。那就由我来告诉你：衰退才是默认状态。",""],
  ["p","If you stop talking to people, you find it’s harder to strike up a conversation next time. Musicians practice scales every day, because their fingers will forget. If you stop selling, you’ll find it hard to get going again.","只要停下与人交谈，下次再想攀谈就会变得更难开口。音乐家每天雷打不动地练音阶，因为手指会遗忘。只要停下做销售，再想重新找回状态就会举步维艰。",""],
  ["p","In your job, if you write documentation on a process, your colleagues will have forgotten it a month later. Websites rot – links die, plugins need updating, someone has to remember to change the copyright date in the footer. People rot – even if you’ve hired great people, if you don’t keep an eye on things, they’ll eventually leave. (Programmers know this rot too: if you don’t regularly work on a piece of software, it can still break because everything else changes around it.)","在工作中，即便你为某个流程写了文档，一个月后同事照样会忘。网站会腐坏——链接失效、插件需要更新，还得有人记得改掉页脚里的版权年份。人也会流失——即便你招来了很优秀的人，只要疏于照看，他们早晚还是会走。（程序员也深知这种腐坏：哪怕一段软件你放着不动，只要不定期维护，它照样会崩，因为周围的一切都在变化。）",""],
  ["p","If you stop putting yourself out there, people forget about you. Write a brilliant article and people will talk about it for a week or so. Take six months off blogging and many of the people who read your next piece will have never heard of you before. Win an award and in three years’ time hardly anyone will remember. People don’t remember you for the things you’ve done – they remember you for the things you continually do.","一旦不再抛头露面，人们很快就会把你遗忘。写出一篇精彩绝伦的文章，大家最多热议一周左右；博客断更半年，等你发出下一篇时，读到它的人里大多压根没听说过你；拿过一座大奖，三年后几乎无人再提。人们记住你，靠的不是你曾经做过什么，而是你一直在持续做什么。",""],
  ["p","If you stop thinking, you’ll hold opinions at 40 that you formulated at 25, without questioning whether the evidence still supports them. If you stop looking after yourself, gradually – one late night at a time – your morning routine will disintegrate. Make resolutions in January, and by June you won’t even remember them.","一旦停止思考，你到了 40 岁还会死守着 25 岁时的旧观念，从不追问如今的证据是否依然站得住脚。一旦疏于照顾自己，一次又一次的熬夜，就会让你的晨间作息一点点土崩瓦解。一月立下的决心，到了六月你连自己许过什么都想不起来。",""],
  ["p","I could go on. The examples are endless, because the principle has no exceptions: everything you care about will decay unless you (or someone you pay) continually put effort into it.","这样的例子我还能一直举下去，数不胜数，因为这条规律毫无例外：凡是你在乎的一切，只要你（或者你花钱请来的人）不再持续投入心力，它就必然走向衰退。",""],
  ["h","Most of life is maintenance","人生的大半都在做维护",""],
  ["li","Get up","起床",""],
  ["li","Brush teeth","刷牙",""],
  ["li","Have a shower","洗澡",""],
  ["li","Make breakfast","做早餐",""],
  ["li","Wash up","洗碗",""],
  ["li","Answer emails","回邮件",""],
  ["li","Pay an invoice","付清一笔账单",""],
  ["li","Go to the gym (or feel bad about not going to the gym)","去健身房（或者因为没去而心怀内疚）",""],
  ["li","Answer a client’s email","回复客户邮件",""],
  ["li","Fix a typo on your website","改掉网站上的一个错别字",""],
  ["li","Check in with your partner","和伴侣聊聊近况",""],
  ["li","Do the laundry","洗衣服",""],
  ["li","Go to bed (preferably not too late, because you’ll have to do most of these things again tomorrow)","上床睡觉（最好别太晚，因为明天这些事大多还得重来一遍）",""],
  ["lead","Barely any of this involves creating anything new. Nearly all of it is maintenance.","这些事里，几乎没有哪件是在开创新事物；绝大多数，全都是维护。",""],
  ["p","Maintenance is what gets in the way of ‘real’ work, for many people. ‘Real’ work is starting a business, writing a book, launching a product, etc. Everything else is seen as getting in the way of that.","在许多人眼里，维护只是挡在“真正的工作”面前的绊脚石。所谓“真正的工作”，是创办公司、写一本书、发布新产品等等；除此之外的一切，全被视为碍事的干扰。",""],
  ["p","I think this is backward. Maintenance is ‘real’ work, and creating new things is the exception. Most adults spend most of their time doing maintenance, and once you accept that, you’re less likely to be irritated by your life. (Being irritated about your life is tiring – you end up spending the day annoyed at invoices, follow-up emails and washing up.)","我觉得这恰恰搞反了。维护才是“真正的工作”，开创新事物反倒是例外。绝大多数成年人的大半时间都花在维护上，一旦坦然接受这一点，你就没那么容易被自己的生活惹毛了。（总是嫌生活烦人其实很累——到头来，你一整天都会耗在对账单、跟进邮件和洗碗生闷气上。）",""],
  ["p","If you can answer that question and the answer scares you, then you’ve just avoided a leaky boat.","如果你能答出那个问题，而且答案让你心生畏惧，那你刚刚躲开了一条会漏水的船。",""],
  ["p","If you can’t answer it, you’re not ready to say yes yet.","如果你答不上来，说明你还没准备好点头答应。",""],
  ["h","Everything you add to your life demands a price for keeping it","往生活里每添一样东西，都要付出维持的代价",""],
  ["p","Take on a new hobby or side project, and you’ll also take on the cost of hosting, software, renewals, follow-through. Adopt a dog, and you’ll also take on fifteen years of walks, vet bills, and finding a sitter when you go away. Buy a second car, and you’ll also take on another round of insurance, service, registration, and tire change costs.","添一个新爱好或副业项目，你也一并揽下了服务器托管、软件订阅、到期续费以及后续跟进的开销。领养一只狗，你也一并接下了未来十五年的遛狗日常、宠物医院账单，以及每次出远门找人照看的麻烦。买下第二辆车，你也跟着背上了又一份车险、保养、注册登记和换胎的费用。",""],
  ["p","The cost of adding things up front is often modest and easy to understand. The cost of keeping them is less clear because it’s broken into small payments spread out over months and years. Twenty dollars a month for this subscription service, twenty for that one. Fifteen of those subscriptions and suddenly it’s expensive. The side project you started is still collecting dust (or emails), nudging you with its potential. Do six of those and suddenly you’re exhausted, but you can’t remember when it started.","添置东西的前期成本往往不高，也一目了然；维持它们的成本却没那么显眼，因为它被化整为零，摊进了往后数月乃至数年的细碎支出里。这个订阅服务每月二十美元，那个也是二十美元，攒上十五个，账单陡然就沉重起来。当初开启的那个副业项目如今仍在角落吃灰（或者不停攒着未读邮件），时不时拿它尚未兑现的潜力戳你一下。这样的摊子铺上六个，你忽然间便筋疲力尽，却根本想不起疲惫是从哪一天开始的。",""],
  ["p","Successful people understand that saying yes to one thing means saying no to others. That’s how they end up with more energy in the end — not some secret trick, just less stuff to drain them.","成功人士都明白，答应一件事，就意味着对其他事说“不”。他们之所以始终精力充沛，靠的并非什么秘诀，只不过是消耗自己的杂事更少罢了。",""],
  ["lead","If you don’t own it, you don’t have to maintain it. That’s the cheapest maintenance trick there is.","不曾拥有，就不必维护。这是天底下最省钱的维护诀窍。",""],
  ["h","Maintenance is boring","维护枯燥乏味",""],
  ["p","The trick is to expect it and build it into your system.","应对的窍门在于：提前预见到这份枯燥，并把它内嵌进你的系统。",""],
  ["p","Willpower only gets you so far (and mine’s usually shot by 2 pm), so the best operators I know build systems to support the behaviors they want, and then maintain those systems. They expect to tidy their inboxes on Monday morning, review their progress on Friday afternoon. They expect to refresh their offer once a year, their website once every few years, and reassess their goals and habits every season. And because they expect it, they plan for it, and it doesn’t overwhelm them.","意志力能带你走的路实在有限（我的意志力通常撑到下午两点就见底了），因此我所认识最出色的实干家，都会先搭起一套系统来支撑自己想要的行为，再反过来维护这套系统。他们早就习以为常：周一早上清理收件箱，周五下午复盘进展；每年更新一次产品方案，每隔几年改版一次网站，每逢换季重新审视自己的目标与习惯。正因为早有预期，他们都会提前安排妥当，自然也就不会被这些事务压垮。",""],
  ["p","Tackling maintenance tasks without making a fuss about it is a skill that pays dividends. You get through them faster when you’re not fighting yourself about having to do them in the first place.","波澜不惊地把维护事务处理掉，是一项回报丰厚的本事。当你不再先跟自己较劲、纠结为什么非做不可时，手头的活反而干得更快。",""],
  ["p","Motivation is a lousy system because it runs out when you’re tired, stressed, hungry, or bored. If you’re counting on motivation to keep your life together, then you’ll flake the first week you’re sick with the flu.","靠“动力”来做系统实在靠不住，因为你一疲惫、压力大、饿肚子或者犯无聊，动力就会瞬间归零。指望靠动力维持生活秩序，赶上得流感的第一周，你就得彻底掉链子。",""],
  ["p","People who get things done, on the other hand, lean on systems.","相反，真正能成事的人，倚仗的是系统。",""],
  ["p","They have checklists so they don’t have to remember things. They have things scheduled so they don’t have to make decisions. They have defaults so good things happen unless they decide otherwise (a regular bedtime, for example, or a savings account transfer). They automate things so the system takes care of itself while they sleep.","他们列好检查清单，省得事事靠脑子硬记；他们把任务排进日程，省得临时反复纠结；他们设好默认选项，只要不特意更改，好事就会照常发生（比如固定的作息时间，或是定期自动转入储蓄账户的存款）；他们把流程自动化，好让系统在自己熟睡时也能自行运转。",""],
  ["p","Pilots use checklists every time they fly a plane even after they’ve been flying for twenty years. Surgeons use checklists before performing surgery. These aren’t dumb people who forget things. They know that even smart people forget things, especially when they’re tired or rushed. They’d rather trust a checklist than trust themselves.","飞行员每次执飞前都要核对清单，哪怕已经飞了二十年。外科医生每台手术前同样照单核查。他们绝不是丢三落四的蠢人，只是深知再聪明的人也会疏漏，尤其在疲惫或赶时间的时候。比起相信自己的记性，他们宁可信赖一张清单。",""],
  ["p","You can do this, too. You can have:","你也可以如法炮制。你可以为自己准备：",""],
  ["li","a business checklist (things you want to remember to do every week—send invoices, follow up with leads, post one blog post, look at your numbers, etc.)","一份业务清单（每周务必记得去做的事——发送账单、跟进潜在客户、发一篇博客、查看关键数据等）",""],
  ["li","a life checklist (things you want to remember to do every month—call your parents, back up your computer, cancel subscriptions you’re not using, clean out your refrigerator, etc.)","一份生活清单（每月务必记得去做的事——给父母打通电话、备份电脑、取消闲置订阅、清理冰箱等）",""],
  ["li","a long game checklist (things you want to remember to do every year—schedule a physical, make sure your insurance is still right for you, update your will, increase your prices, etc.)","一份长远清单（每年务必记得去做的事——预约体检、核查保险是否依然合身、更新遗嘱、上调报价等）",""],
  ["h","Systems need systems, too","系统本身也需要系统",""],
  ["p","The problem with most productivity advice is that it forgets that systems need systems, too.","绝大多数效率指南的通病，在于忘了系统本身也需要系统来维护。",""],
  ["p","You implement a to-do system, but in six weeks you’re not even opening the app anymore. You write a checklist, but in six months you’re still using it even though half the items no longer apply. You automate something, but a year later you've forgotten you even automated it, so when it malfunctions and sends three hundred customers the wrong email, you have no idea what’s going on. You develop a morning routine, but when you have your second kid, you still try to do it even though you’re exhausted and your kids wake you up at 6 a.m.","你搭起一套待办事项系统，六周后连那个应用都懒得打开。你拟了一份检查清单，半年后还在照搬，尽管里面一半条目早已过时。你给某个流程设了自动化，一年后压根忘了这回事，等它出了故障、给三百位客户发错邮件时，你完全一头雾水。你养成了一套晨间作息，可生了二胎之后，明明已经精疲力竭、每天早上六点就被孩子吵醒，却还硬着头皮照旧执行。",""],
  ["lead","The solution? Maintain your systems.","破解之道是什么？维护你的系统。",""],
  ["p","Every week, go through your to-do list and delete anything you know you won't do. Every three months, go through your checklists and cross out anything that no longer applies. Every year, take a step back and make sure your system actually works for the type of life you’re living.","每周梳理一遍待办清单，把你明知自己绝不会去做的事项统统删掉。每三个月核对一遍各类检查清单，划掉不再适用的条目。每年跳出来审视一次，确认这套系统依然契合你当下的生活状态。",""],
  ["p","If you don’t do this, you’ll wind up with an ever-growing list of systems you’re not using, checklists you’re only half following, and an ever-increasing feeling that you’re just not organized enough. But the truth is, you’re not disorganized enough. You just forgot that systems need systems, too.","要是不这么做，你手头只会攒下一串越拉越长的闲置系统、一堆只照做一半的检查清单，外加越来越强烈的挫败感，觉得自己天生缺乏条理。但真相并非你缺乏条理——你只是忘了，系统本身也需要系统。",""],
  ["h","Your audience forgets you","受众会遗忘你",""],
  ["p","If you create anything for other people—whether it’s music, movies, writing, products or services—you’re battling entropy in public.","只要你在为他人创作任何作品——无论是音乐、电影、文章、产品还是服务——你都是在众目睽睽之下与熵增博弈。",""],
  ["p","It takes two days for your masterpiece to be forgotten. It takes a month for your fans to forget you exist. It takes six months for your industry to forget your name.","只要两天，你的呕心之作便会被遗忘；只要一个月，粉丝就会淡忘你的存在；只要半年，整个行业都会忘了你的名字。",""],
  ["p","If you’re tired of starting from zero each time you publish something, this is for you. You put your heart and soul into that last blog post, tweet, or Instagram caption. For a week, people comment, share, and follow you. Then you take a month off to focus on your day job or business, and when you come back, you have to do it all over again.","如果你已经厌倦了每次发声都得从零起步，下面这段就是写给你的。上一篇博客、推文或 Instagram 帖子，你倾注了全部心血。接下来的一周里，评论、转发和新增关注接踵而至。随后你停更一个月，专心忙本职工作或手头生意；等你再回来时，一切又得重头再来。",""],
  ["p","This is because algorithms are designed to promote consistency. The more often you post, the more likely you are to show up in other people’s feeds. Even if you have 100,000 followers, without consistency you’ll only be seen by a fraction of them.","这是因为算法生来偏爱稳定输出。发布得越勤，出现在他人信息流里的概率就越高。即便坐拥 10 万粉丝，只要断了节奏，能刷到你的也不过是其中一小部分。",""],
  ["lead","It’s exhausting, until you realize that you don’t actually have to create masterpieces every time. You just have to show up, brush your teeth style. Not every time you brush your teeth will be memorable, but that doesn’t mean you should skip a day. Consistently mediocre is better than intermittently great.","这听起来确实令人疲惫，直到你想通一件事：你根本不必次次都拿出传世杰作，只要像每天刷牙那样按时露面就够了。并非每一次刷牙都令人难忘，可你总不能因此跳过一天。持续的平庸，胜过间歇的惊艳。",""],
  ["p","The same goes for your reputation. It’s built brick by brick as you deliver on your promises, again and again and again. And it crumbles if you break them, or if you walk away long enough for people to forget what you promised in the first place.","声誉也是同一个道理。它靠你一次又一次兑现承诺，一砖一瓦垒砌起来；可一旦失信，或是销声匿迹太久、久到大家忘了你当初许过什么诺言，它就会轰然倒塌。",""],
  ["p","Think of all the companies that used to be the gold standard, but have fallen off since their heyday. People aren’t interested in supporting a legacy brand. They want to know what you’re building now.","想想那些曾经堪称行业标杆、鼎盛过后却一落千丈的公司吧。人们没兴趣为一个吃老本的昔日品牌买单，他们只关心你此刻正在打造什么。",""],
  ["h","Your business is leaking","你的生意正在渗漏",""],
  ["p","Clients will churn. Some will find a cheaper vendor. Some will get laid off or have their budget slashed. Some will simply feel like you’ve stopped caring about them a few months into working together. They may not tell you why they're leaving, but if you expect them all to stick around, you’ll be caught off guard when they don’t. But if you assume a certain churn rate, you’ll keep making sales even when you’re slammed with work, and you won’t freak out when someone leaves.","客户总会流失。有的找到了报价更低的供应商，有的遭遇裁员或预算削减，还有的只是在合作几个月后，隐隐觉得你没那么上心了。他们或许不会向你说明去意；可如果你天真地指望所有客户都能一直留下来，真到有人离开时，你就会措手不及。反过来，只要提前假定一个合理的流失率，就算手头忙得不可开交，你依然会坚持拓客，有人走时也不会自乱阵脚。",""],
  ["p","Sales will dry up. I see this happen a lot with freelancers and consultants: they hustle to get a couple of big-fish clients, then stop hustling because they’re too busy doing the work.","客源也会枯竭。我在自由职业者和咨询顾问身上见多了这种情形：拼尽全力签下几个大客户，转头便因为忙于交付，彻底停下了拓客的脚步。",""],
  ["p","Every three months, your projects end, your pipeline is empty, and you have to start from scratch.","每隔三个月，手头项目一收尾，客源管线便彻底见底，你又得从零重新来过。",""],
  ["h","Everything decays if you let it","只要放任不管，一切终将衰退",""],
  ["p","You built your offer around what your ideal customer needed and wanted at the time. Your competitors have since copied everything that worked. Two years on, your customers’ needs have changed, and what they want now is no longer what you offer.","当初，你是围绕理想客户那时的需要与期待，打磨出了这套产品方案。此后，竞争对手把所有管用的招数都学了去。两年过去，客户的需求早已改变，他们如今想要的，已经不再是你所提供的东西。",""],
  ["p","You haven’t increased your prices since you started your business, despite higher costs, more skill, and greater value delivered. Inflation steals a piece of your income each year.","创业以来你从未涨过价，哪怕成本水涨船高、手艺愈发精进、交付的价值也越来越大。而通货膨胀，每年都在悄悄啃掉你的一块收入。",""],
  ["p","You knew exactly who you helped and how you helped them when you started out. Since then, you’ve done some work outside those parameters (hey, the money was good!), and now you can’t sum up your offering in one sentence.","起步之初，你一清二楚自己服务的是谁、能替他们解决什么问题。可后来你陆续接了些超出原本边界的活（嘿，给的钱确实香！），结果到了现在，你连用一句话说清自己的业务都做不到了。",""],
  ["p","You’ve set goals with your team. It’s March now, and you’re surprised you’re still talking about the goals you set in January.","你曾和团队一起定过目标。如今已是三月，你却惊讶于自己居然还得跟他们重提一月定下的目标。",""],
  ["lead","All of these things decay without intervention. If you ignore entropy, you will feast, then starve.","凡此种种，只要不加干预，都会走向衰退。对熵增视而不见，你的生意便注定饱一顿、饥一顿。",""],
  ["p","If you acknowledge entropy, you will ask your customers what they need regularly, you will revisit your offer, you will increase your prices at least annually, you will revisit your positioning regularly and remove anything that doesn’t sit nicely within it, and you will remind your team of your goals until you’re sick of reminding them because you know they’ve forgotten.","正视熵增之后，你会定期询问客户的新需求，反复审视自己的产品方案，至少每年上调一次报价，定期重审业务定位并果断砍掉所有格格不入的枝蔓，还会一遍遍向团队重申目标，直到连你自己都说腻了——因为你心里清楚，他们早就忘得差不多了。",""],
  ["h","Relationships wither without tending","关系疏于照料便会枯萎",""],
  ["p","Friendships rarely end in dramatic fights. They end because of an absence of communication. Circumstances change – you move house or change jobs, and it’s no longer convenient to meet up as regularly – and before you know it, it’s been months since you last spoke to someone. You make plans to catch up, but it never eventuates. Before you know it, it’s been years since you last spoke to someone, and you see pictures of them at weddings you weren’t invited to, and you realize you haven’t even spoken since before the pandemic.","友谊很少终结于激烈的争吵，更多时候，是败给了久不联络。境遇变了——你搬了家或换了工作，不再像从前那样方便常聚——回过神来，彼此已经几个月没说过话。嘴上约着改天叙旧，却始终没能成行。再一晃神，便是几年过去，直到在照片里看见他们参加了一场没请你去的婚礼，你才猛然惊觉，你们甚至自疫情之前就再没聊过天。",""],
  ["p","No one’s behavior was poor. Both of you just stopped putting energy in. Relationships decay if you let them.","谁也没有做错什么，只不过彼此都停止了投入心力。人际关系只要放任不管，就会自然衰退。",""],
  ["p","Marriages and long-term partnerships work the same way. The couples who talked for hours when they first met are now discussing who will remember to buy milk on the way home from work. The people who always made time for date night now can’t remember the last time they planned anything together. They slowly, one night at a time, let the small actions that brought them together fade away.","婚姻和长期伴侣关系亦复如是。初识时能促膝长谈几个小时的两个人，如今聊的只剩谁下班顺路记得买牛奶。曾经总能为约会之夜腾出空档的伴侣，如今怎么也想不起上一次共同策划些什么是在何时。一夜复一夜，他们就这样在不知不觉中，任由当初让彼此走近的细微举动一点点消逝。",""],
  ["p","Assume entropy, and friendships and partnerships become something you actively maintain. Calls with friends get added to the calendar. Reminders to text a friend get set for the first of the month. Date nights with your significant other get scheduled and defended like important work meetings. Birthdays get written down. That text you’ve been meaning to send gets sent.","一旦先假定熵增，友谊和亲密关系就会变成需要你主动维系的事。你会把给朋友打电话写进日程，设好每月一号发消息问候的提醒；和另一半的约会之夜不仅提前排定，还会像重要工作会议一样不容侵占；亲友的生日郑重记下，那条一直想发的消息也终于按下了发送键。",""],
  ["p","Some would say that sounds anything but romantic, that if a friendship or partnership required that much work to maintain it wasn’t really all that great to begin with. Love shouldn’t be that much work. I get it. But I’ve noticed those same people tend to also have fewer friends at fifty.","有人会说，这听起来未免太不浪漫了——如果一段友情或感情非得花这么大功夫才能维系，那它打一开始就没多深厚。爱不该如此费力。这种想法我理解。但我发现，抱有这种想法的人，到了五十岁往往也没剩下几个朋友。",""],
  ["p","Relationships don’t get less meaningful because you actively maintained them. Those actions are what made the relationship meaningful. The people we value most in our lives are the ones we kept choosing, again and again, despite schedules, obligations, and miles.","感情并不会因为你的刻意维系而失色；恰恰相反，正是这些举动本身，赋予了这段关系以意义。生命中我们最珍视的人，正是那些纵使日程紧凑、俗务缠身、相隔千里，我们依然一次又一次选择的人。",""],
  ["h","Your skills fade, and your beliefs harden","技能会生疏，信念会僵化",""],
  ["p","It’s easy to lose skills without even realizing it’s happening. You learned to code but started doing management so you don’t write code as often. Five years later, you try to start a small coding project and can barely remember syntax. You used to do public speaking but haven’t given a talk in a few years. You climb on stage, and your hands shake like it’s your first speech ever.","技能的荒废往往悄无声息，连你自己都浑然不觉。你学过编程，后来转做管理，写代码越来越少；五年后再想动手写个小项目，连基础语法都几乎忘光。你从前常做公开演讲，可几年没登过台，再一次站上去时，双手抖得就像生平头一回发言。",""],
  ["p","Skills require practice to be maintained. Fortunately, it’s usually not much practice. Musicians who practice twenty minutes each day retain much more skill than those who practice three hours once a month. Writers who write a couple hundred words every morning maintain skills that writers who only write when inspired lose. Identify the minimal amount of practice that will keep the skill alive and do that.","技能需要靠练习来保鲜。好在，通常并不需要练太多。每天练习二十分钟的音乐人，技艺保持得远比每月突击练三小时的人扎实得多；每天清晨动笔写上几百字的写作者，能稳稳守住手感，而那些只等灵感降临才提笔的人，手感早晚会丢。找出能让这项技能保持鲜活的最小练习量，然后坚持做下去。",""],
  ["p","Beliefs don’t fade away, though. They harden. You had beliefs about your industry, politics, health, and what you’re capable of that you formed at some point in your life. At first you put them to the test, but eventually you stopped testing them and started defending them. Years passed. The world changed. Data came in that contradicted what you believed. But those beliefs were so intertwined with your identity that you kept on defending them anyway.","信念却不会消退，只会日益僵化。在人生的某个阶段，你对所处的行业、政治、健康乃至自己的能力，都曾形成过一套笃信的看法。起初你还会拿现实去检验它们，久而久之，你却不再检验，转而誓死捍卫。光阴流转，世界变了，与你固有认知相悖的新数据也摆在了眼前；可这些信念早已与你的自我认同牢牢捆绑，你便索性继续替它们辩护下去。",""],
  ["p","Beliefs are subject to entropy too. They’ll ossify into whatever they were when you stopped putting energy into them.","信念同样逃不过熵增法则。你何时停止往里注入思考的能量，它们就会彻底钙化定型在那一刻的模样。",""],
  ["p","Schedule time to read stuff written by people you disagree with. Ask friends to point out places where you’re full of shit. Pick an opinion you’ve had for 10 years and see if you’d still come to the same conclusion today if you had to reason your way back to it from scratch. More often than not, you will. Occasionally you won’t, and it’s good to know that before some stranger points it out at a party.","专门留出时间，去读那些与你意见相左之人的文章。请朋友直言不讳地指出你哪儿在胡说八道。挑一个你深信了十年的观点，试试看如果今天让你从头推演一遍，你是否还能得出同样的结论。多数时候答案是肯定的；但偶尔也会推翻自己——能赶在派对上被陌生人当面戳穿之前先发现这一点，总归是件好事。",""],
  ["h","Stop personalizing entropy","别把熵增当成个人问题",""],
  ["p","If everything decays without active intervention, then a lot of stuff stops being a personal indictment. Your house is messy because you’ve been living in it. You’re out of shape because you haven’t been to the gym. You’ve lost a customer because you haven’t spoken to them in a while (or because that’s what customers do). You’ve fallen out with a mate because you’ve both been meaning to get in touch.","既然万物不加干预都会衰退，许多事也就不再是对你个人的审判。屋子乱了，只是因为你一直住在里面；身材走样，只是因为你没去健身房；丢了一个客户，只是因为你有一阵子没联系他们（或者客户本来就会来来去去）；和老友生分了，也不过是因为你们俩都在心里盘算着“改天一定联系”。",""],
  ["p","This isn’t an all-encompassing defense against slovenliness, laziness, being a shit businessman or a neglectful friend. Someone’s got to do the washing up, someone’s got to drag their arse back to the gym, pick up the phone and ring that customer, fire off a text to that mate. But at least it means you can do those things without simultaneously convincing yourself that you’re a slob, a lazy fuck, shit at business, a shitty friend.","这当然不是替邋遢、懒散、生意做砸或冷落朋友找万能借口。碗总得有人洗，身子总得自己拖回健身房，电话总得打给客户，消息总得发给朋友。可这至少意味着，你可以坦然去做这些事，而不必一边动手，一边在心里给自己定罪，认定自己就是个邋遢鬼、大懒虫、经商废柴或糟糕透顶的朋友。",""],
  ["p","By the same token, ‘I’m organized’ isn’t a state you can achieve and then sit back and enjoy. There’s no ‘I’m in shape’ switch you can flick on and leave on. ‘My business is going well’ doesn’t mean you can stop paying attention to your business. There’s no end point at which you can congratulate yourself and decide you’re done.","同理，“我很有条理”绝不是一种一经达成便能高枕无忧的状态。世上也没有一个叫作“身材达标”的开关，拨上去就万事大吉。“生意红火”更不代表你可以撒手不管。这里根本没有终点线，让你能够拍手庆贺、宣布大功告成。",""],
  ["lead","This is liberating in a way – there’s no end point means there’s no end point you can fail to reach. You can only ask yourself whether you’ve been doing X this week.","从某种意义上说，这反而是一种解脱——既然没有终点，也就谈不上“没能抵达终点”。你唯一需要问自己的，不过是：这周你有没有在做 X。",""],
  ["p","And if you embrace the idea that there’s no end point, you might even find you enjoy doing X for its own sake.","而当你真正接纳了“没有终点”这一念头，你甚至可能会发现，自己单纯因为 X 本身，就开始享受做 X 的过程。",""],
  ["h","It’s better to choose what will rot","不如主动选择让哪些东西腐烂",""],
  ["p","This idea comes from The Checklist Manifesto:","这个观点出自《清单革命》（The Checklist Manifesto）：",""],
  ["p","If you try to maintain everything, you won’t do a good job of maintaining anything. Things will start rotting, and instead of one thing rotting at a time, everything will start rotting at once.","假如你妄图面面俱到、维护好每一件事，结果只会是哪一件都维护不好。事物终将开始腐烂——而且不是一件接一件地烂，而是所有东西一齐烂掉。",""],
  ["p","Think about everything in your life that needs maintenance: your health, your house, your finances, your relationships, your business, your skills, your tools, your projects…","盘点一下你生活里所有需要维护的东西：健康、房产、财务、人际关系、生意、技能、工具、项目……",""],
  ["p","If you don’t pay attention to any of them for 90 days, what would start to fall apart?","如果连续 90 天撒手不管，其中哪些会最先散架？",""],
  ["p","I can bet my bookshelf would be fine after 90 days of not paying attention to it.","我敢打赌，我的书架就算 90 天不打理也安然无恙。",""],
  ["p","But other things would absolutely fall apart: my business’ sales pipeline, my closest relationships, my sleep, etc.","但另一些东西铁定会散架：生意的销售管线、最亲密的人际关系、我的睡眠，诸如此类。",""],
  ["h","Set a maintenance budget","定一笔维护预算",""],
  ["p","I like to block off Friday afternoons to do maintenance. It’s when I’m done with my deep work and have less energy for hard work, so I can use that time to make sure everything else is in good shape.","我习惯专门留出周五下午来做维护。那会儿一周的深度工作已经告一段落，精力也撑不起高难度任务，正好趁这段时间把其他一切拾掇妥当。",""],
  ["lead","What will you maintain?","你打算维护什么？",""],
  ["p","Once you know what’s important to maintain, you can focus your energy there.","一旦明晰什么真正值得维护，你就能把精力精准倾注在那里。",""],
  ["p","Make a list of everything that needs your attention.","把所有需要你操心的事，一一列成清单。",""],
  ["p","Go through it and ask yourself:","逐项审视，问问自己：",""],
  ["li","Does this actually matter to me?","这件事对我而言真的重要吗？",""],
  ["li","Would I be upset if this fell apart?","要是它散架了，我会难过吗？",""],
  ["p","If the answer to either question is no, consider abandoning it.","只要其中任何一个问题的答案是否定的，就不妨考虑放手。",""],
  ["p","Maybe it’s a side project that needs occasional attention. Shut it down and let the five people using it know.","也许是某个时不时还得花心思的副业项目。关掉它，通知一下那五个还在用的人。",""],
  ["p","Maybe it’s a subscription you signed up for months ago. Cancel it.","也许是几个月前开通的一个订阅服务。取消它。",""],
  ["p","Maybe it’s a regular meeting with someone that you haven’t cared about attending for the last year. Cancel it.","也许是一场过去一年你早已无心参加的例会。取消它。",""],
  ["p","Maybe it’s the guitar you swore you’d learn how to play. Sell it to someone who will actually play it.","也许是那把你发誓要学会的吉他。卖给一个真正会弹它的人吧。",""],
  ["p","You’re letting some things rot in your life. Accept that fact and be intentional about what those things are. Otherwise, you’re leaving it up to chance.","你的生活里，本来就在任由某些东西腐烂。坦然接受这一事实，并且有意识地决定究竟让哪些东西烂掉。否则，你就只能听凭运气发落。",""],
  ["p","The best founders I know have two lists: a short list of things they’re maintaining and a longer list of things they’ve intentionally decided to let rot. They revisit these lists every few months.","我认识最顶尖的创始人手里都有两份清单：一份很短，列着他们倾力维护的核心事项；另一份长得多，列着他们刻意决定任其腐烂的事物。每隔几个月，他们就会把这两份清单拿出来重新审视一遍。",""],
  ["h","3. Find the smallest effective dose","3. 找到最小有效剂量",""],
  ["p","Once you’ve decided what to maintain, decide on the smallest effective dose of maintenance. For example:","敲定要维护的对象之后，接着就要摸清维持它所需的最小有效剂量。比如：",""],
  ["li","Two strength training sessions a week maintain most muscle mass.","每周两次力量训练，足以保住绝大部分肌肉量。",""],
  ["li","Writing to a friend once a month maintains most friendships.","每月给朋友写封信，足以维系绝大多数友谊。",""],
  ["li","Practicing a skill for 20 minutes a day maintains most skills.","每天花 20 分钟练习，足以让大多数技能保持不退步。",""],
  ["li","Writing once a week maintains most readers’ interest.","每周更新一篇，足以留住大多数读者的兴趣。",""],
  ["li","Looking at your finances for an hour a month finds most problems early enough to avoid catastrophic costs.","每月花一小时盘点财务，就能把绝大多数隐患扼杀在萌芽状态，免于酿成灾难性损失。",""],
  ["p","The smallest effective dose will vary depending on the situation and what you’re maintaining, but it’ll almost always be less than you think. And it’s almost always more likely to stick than an overly ambitious maintenance plan.","具体所需的最小有效剂量，取决于你所处的境况以及维护的对象，但它几乎总是比你预想的要少得多——而且比起那些野心勃勃的维护计划，它几乎总能让你坚持得更久。",""],
  ["h","4. Run a pre-mortem on anything new","4. 给所有新念头做一次“事前验尸”",""],
  ["p","If you’re thinking about starting something new — a business, blog, app, book, etc. — do a pre-mortem. Pretend it’s a year from now and you’ve failed to make it a success. Write down all the reasons why.","每当你萌生开启一件新事的念头——一门生意、一个博客、一款应用、一本书，诸如此类——先做一次“事前验尸”。假想现在已是一年之后，而这件事彻底失败了。把所有导致失败的原因一一写下来。",""],
  ["p","I bet a few of the reasons you come up with will involve maintenance: you got bored, you neglected to market it, you ran out of time to keep it up to date, you didn’t realize how much customer support it would entail, etc.","我敢打赌，你写下的原因里肯定有几条绕不开维护：新鲜劲过了觉得无聊、疏于推广、没空持续更新、没料到客服支持会耗费这么多精力，等等。",""],
  ["p","If you realize there are maintenance requirements, decide whether you’re willing to accept those costs before you begin—and make a plan to handle them. Otherwise, don’t bother starting.","一旦看清背后隐藏的维护需求，务必在动手之前就想清楚自己愿不愿意承担这些代价，并提前拟好应对方案。要是不愿意，干脆别开这个头。",""],
  ["h","5. Build slack into everything","5. 凡事留出余量",""],
  ["p","The busier your schedule, the less time you’ll have for maintenance. The closer you budget to spending everything, the less money you’ll have when your car breaks down. The more efficient a system is, the sooner it’ll fail because there’s no slack to absorb problems.","日程排得越满，留给维护的时间就越少。预算卡得越紧、花得越逼近见底，车子突然抛锚时你手里能动用的钱就越捉襟见肘。一个系统被压榨得越“高效”，崩溃得也就越快——因为它毫无缓冲余量来吸收意外冲击。",""],
  ["p","Build slack into your schedule, budget, and plans. It may seem wasteful when things are going well, but it’ll seem prudent the first time something inevitably falls apart.","在你的日程、预算和计划里都留出余量。风平浪静时，这看上去或许有些浪费；可一旦某件事不可避免地出了岔子，这份余量便显得高明而稳妥。",""],
  ["h","6. Make the upkeep visible","6. 让维护工作看得见",""],
  ["p","What isn’t visible doesn’t get maintained. If you have tasks that need to be repeated, add them to a checklist or calendar so they’re visible. Especially the ones that happen infrequently, like renewing your insurance, revising your will, raising your prices, scheduling a medical exam, etc.","看不见的东西，就得不到维护。凡是需要周期性重复的事项，统统放进清单或日历，让它们明明白白地摆在眼前——尤其是那些低频却要紧的事，比如续保、修订遗嘱、调整报价、预约体检等。",""],
  ["h","Budget for the maintenance","把维护算进预算",""],
  ["p","Maintenance is what happens after the excitement wears off. It’s the follow-up email. The second draft. Reaching out to that friend you haven’t talked to in a while. Regular exercise. Taking your kid to another soccer practice.","维护，是在最初的兴奋褪去之后发生的一切。是那封跟进邮件，是第二稿，是联系那位许久未见的朋友，是规律锻炼，也是又一次送孩子去参加足球训练。",""],
  ["p","Maintenance is the thankless, unglamorous grunt work that actually moves the needle. Maintenance is the inbox zero that lets you keep it that way.","维护正是那种吃力不讨好、毫不光鲜的脏活累活，却恰恰能真正撬动结果。维护，就是让收件箱得以长久清零的那次次清空。",""],
  ["p","The trouble is that maintenance is often invisible – until it isn’t. You don’t notice maintenance until it’s sorely lacking.","棘手之处在于，维护往往隐于无形——直到问题藏不住的那一刻。只有当维护严重缺位时，你才会猛然察觉它的存在。",""],
  ["p","So here’s my advice: Budget for the maintenance in everything you do. What do I mean by that?","所以我的建议很简单：无论做什么事，都要把维护算进预算里。具体是什么意思呢？",""],
  ["li","Budget for the audit. In my business, I do a full audit of my finances, goals, dreams, and life each quarter. It’s an hour or two of soul-searching and number-crunching that keeps me from waking up in five years wondering where the hell it all went. Budget an hour every quarter to ask yourself: how am I doing on the things that matter to me?","为盘点留出预算。在我的事业中，每个季度我都会对自己的财务、目标、梦想与生活做一次全面盘点。花上一两个小时剖白内心、核对数字，正是为了避免五年后猛然惊醒，茫然追问这些年到底都折腾去了哪里。每个季度专门预留一小时，问问自己：在那些我真正看重的事情上，我做得怎么样？",""],
  ["li","Budget for the to-do list. The answer to doing everything you’re supposed to do is to write it all down. Make a list of what you need to do, then actually do it.","为待办清单留出预算。想把该做的事一一落到实处，法子很简单：统统写下来。列清楚你必须做的事，然后踏踏实实去做。",""],
  ["li","Budget for follow-through. For example, I know if I want to keep in touch with people I care about, I need to actually pick up the phone or send that damn email. So I budget time for that. I schedule it. I make time to reach out to the people I care about because I know if I don’t, I’ll drift apart.","为跟进留出预算。比方说，我心里明白，想和在乎的人保持热络，就得实打实地拿起电话，或者把那封该死的邮件发出去。于是我专门为此预留时间，排进日程。我特意腾出空档去联系我在乎的人，因为我知道，只要一松懈，彼此就会渐行渐远。",""],
  ["li","Budget for starting over. This one’s tough. Sometimes you do everything right and still fail. Budget time to get back up off the mat and start over.","为重头再来留出预算。这一条最难。有时你把每一步都做对了，结果依然以失败告终。留出时间，好让自己从垫子上爬起来，重新开始。",""],
  ["li","Budget for rebuilding. Nothing lasts forever. Things will break. Relationships fray. Businesses go under. Budget time to rebuild when (not if) shit hits the fan.","为重建留出预算。世上没有永恒不变的东西。器物会损毁，关系会磨损，生意也会垮台。当一地鸡毛砸下来的时候——记住，这不是“万一”，而是“迟早”——提前留出重建的时间。",""],
  ["li","Budget for entropy. Entropy is the tendency of all things to fall apart. Budget time each day to fight entropy in one area of your life. For example, I want to maintain my writing chops. So I budget twenty minutes every day to practice. Twenty minutes a day to fight entropy.","为对抗熵增留出预算。熵增，就是万物趋于分崩离析的天性。每天都预留一点时间，在生活的某一个领域里迎战熵增。比如，我想保住写作的功底，便每天留出二十分钟来练笔。每天二十分钟，用来对抗熵增。",""],
  ["p","It’s not sexy and won’t impress anyone on Twitter, but without it, everything you do will feel like spinning your wheels.","这既不酷炫，发到 Twitter 上也引不来旁人的赞叹；可一旦少了它，你所做的一切都会沦为原地空转。",""],
  ["lead","Assume entropy happens.","先假定熵增必然发生。",""],
  ["lead","What you do about it counts.","真正作数的，是你对此做了什么。",""]
];
const G = {
  "abandon": "\u0259\u02C8b\xE6nd\u0259n|v.|\u653E\u5F03",
  "absorb": "\u0259b\u02C8z\u0254\u02D0rb|v.|\u5438\u6536",
  "achieve": "\u0259\u02C8t\u0283i\u02D0v|v.|\u5B9E\u73B0\uFF1B\u8FBE\u5230",
  "acknowledge": "\xE6k\u02C8n\u0251l\u026Ad\u0292|v.|\u627F\u8BA4",
  "actively": "\u02C8\xE6kt\u026Avli|adv.|\u79EF\u6781\u5730",
  "address": "\u0259\u02C8dres|v.|\u89E3\u51B3",
  "adopt": "\u0259\u02C8d\u0251\u02D0pt|v.|\u91C7\u7528\uFF1B\u63A5\u53D7\uFF1B\u6536\u517B",
  "algorithm": "\u02C8\xE6lg\u0259r\u02CC\u026A\xF0\u0259m|n.|\u7B97\u6CD5",
  "ambitious": "\xE6m\u02C8b\u026A\u0283\u0259s|adj.|\u96C4\u5FC3\u52C3\u52C3\u7684",
  "assumption": "\u0259\u02C8s\u0259mp\u0283\u0259n|n.|\u5047\u5B9A\uFF1B\u5047\u8BBE",
  "audience": "\u02C8\u0254di\u0259ns|n.|\u53D7\u4F17\uFF1B\u89C2\u4F17",
  "audit": "\u02C8\u0254\u02D0d\u026At|v.|\u5BA1\u8BA1",
  "automate": "\u02C8\u0254\u02D0t\u0259me\u026At|v.|\u4F7F\u81EA\u52A8\u5316",
  "automated": "\u02C8\u0254\u02D0t\u0259me\u026At\u026Ad|adj.|\u81EA\u52A8\u5316\u7684",
  "avoid": "\u0259\u02C8v\u0254\u026Ad|v.|\u907F\u514D\uFF1B\u9003\u907F",
  "behavior": "b\u026A\u02C8he\u026Avj\u0259r|n.|\u884C\u4E3A",
  "block": "bl\u0251\u02D0k|v.|\u963B\u65AD",
  "bookshelf": "\u02C8b\u028Ak\u02CC\u0283\u025Blf|n.|\u4E66\u67B6",
  "broken": "\u02C8bro\u028Ak\u0259n|adj.|\u635F\u574F\u7684\uFF1B\u51FA\u6545\u969C\u7684",
  "calendar": "\u02C8k\xE6l\u026And\u0259r|n.|\u65E5\u5386",
  "capable": "\u02C8ke\u026Ap\u0259bl|adj.|\u6709\u80FD\u529B\u7684",
  "catastrophic": "\u02CCk\xE6t\u0259\u02C8str\u0251f\u026Ak|adj.|\u707E\u96BE\u6027\u7684",
  "checklist": "\u02C8t\u0283ekl\u026Ast|n.|\u6E05\u5355",
  "churn": "t\u0283\u0259rn|n./v.|\u6D41\u5931\uFF1B\u7FFB\u6405",
  "circumstance": "\u02C8s\u025C\u02D0rk\u0259mst\xE6ns|n.|\u73AF\u5883\uFF1B\u60C5\u51B5",
  "colleague": "\u02C8k\u0251\u02D0li\u02D0\u0261|n.|\u540C\u4E8B",
  "comment": "\u02C8k\u0251\u02D0ment|n.|\u8BC4\u8BBA",
  "consider": "k\u0259n\u02C8s\u026Ad\u0259r|v.|\u8003\u8651",
  "consistency": "k\u0259n\u02C8s\u026Ast\u0259nsi|n.|\u4E00\u81F4\u6027",
  "consistently": "k\u0259n\u02C8s\u026Ast\u0259ntli|adv.|\u4E00\u8D2F\u5730",
  "consultant": "k\u0259n\u02C8s\u0259lt\u0259nt|n.|\u54A8\u8BE2\u987E\u95EE",
  "contradict": "\u02CCk\u0251ntr\u0259\u02C8d\u026Akt|v.|\u4E0E\u2026\u2026\u77DB\u76FE",
  "conversation": "\u02CCk\u0251\u02D0nv\u0259r\u02C8se\u026A\u0283n|n.|\u5BF9\u8BDD\uFF1B\u4EA4\u8C08",
  "convince": "k\u0259n\u02C8v\u026Ans|v.|\u8BF4\u670D\uFF1B\u4F7F\u76F8\u4FE1",
  "copyright": "\u02C8k\u0251pi\u02CCra\u026At|n.|\u7248\u6743",
  "course": "k\u0254\u02D0rs|n.|\u65B9\u5411\uFF1B\u8BFE\u7A0B",
  "crumble": "\u02C8kr\u0259mb\u0259l|v.|\u5D29\u584C\uFF1B\u788E\u88C2",
  "customer": "\u02C8k\u028Cst\u0259m\u0259r|n.|\u5BA2\u6237",
  "decay": "d\u026A\u02C8ke\u026A|n./v.|\u8870\u9000\uFF1B\u8150\u70C2",
  "decision": "d\u026A\u02C8s\u026A\u0292n|n.|\u51B3\u7B56\uFF1B\u51B3\u5B9A",
  "default": "d\u026A\u02C8f\u0254\u02D0lt|n.|\u9ED8\u8BA4",
  "defend": "d\u026A\u02C8fend|v.|\u634D\u536B\uFF1B\u8FA9\u62A4",
  "defense": "d\u026A\u02C8fens|n.|\u9632\u7EBF",
  "degrade": "d\u026A\u02C8gre\u026Ad|v.|\u9000\u5316\uFF1B\u964D\u89E3",
  "disintegrate": "d\u026A\u02C8s\u026Ant\u0259\u02CCgre\u026At|v.|\u74E6\u89E3\uFF1B\u89E3\u4F53",
  "documentation": "\u02CCd\u0251\u02D0kjumen\u02C8te\u026A\u0283n|n.|\u6587\u6863",
  "dose": "do\u028As|n.|\u5242\u91CF",
  "drift": "dr\u026Aft|n.|\u6F02\u79FB",
  "embrace": "\u026Am\u02C8bre\u026As|v.|\u62E5\u62B1\uFF1B\u63A5\u53D7",
  "entropy": "\u02C8\u025Bntr\u0259pi|n.|\u71B5\uFF1B\u65E0\u5E8F\u7A0B\u5EA6",
  "envision": "\u025Bn\u02C8v\u026A\u0292\u0259n|v.|\u8BBE\u60F3\uFF1B\u60F3\u8C61",
  "eventuate": "eventuate|v.|\u6700\u7EC8\u53D1\u751F\uFF1B\u6210\u771F",
  "evidence": "\u02C8ev\u026Ad\u0259ns|n.|\u8BC1\u636E",
  "exact": "\u026A\u0261\u02C8z\xE6kt|adj.|\u6070\u597D\u7684",
  "exhaust": "\u026Ag\u02C8z\u0254st|v.|\u7A77\u4E3E\uFF1B\u8017\u5C3D",
  "expensive": "\u026Ak\u02C8spens\u026Av|adj.|\u4EE3\u4EF7\u9AD8\u7684",
  "failure": "\u02C8fe\u026Alj\u0259r|n.|\u5931\u8D25",
  "finding": "\u02C8fa\u026And\u026A\u014B|n.|\u53D1\u73B0\u7684\u95EE\u9898",
  "fizzle": "\u02C8f\u026Az\u0259l|v.|\u9010\u6E10\u7184\u706D\uFF1B\u864E\u5934\u86C7\u5C3E",
  "flake": "fle\u026Ak|v.|\u6389\u94FE\u5B50\uFF1B\u653E\u9E3D\u5B50",
  "follow-through": "follow-through|n.|\u8DDF\u8FDB\uFF1B\u8D2F\u5F7B\u5230\u5E95",
  "founder": "\u02C8fa\u028And\u0259r|n.|\u521B\u59CB\u4EBA",
  "freelancer": "\u02C8fri\u02CCl\xE6ns\u0259r|n.|\u81EA\u7531\u804C\u4E1A\u8005",
  "gradual": "\u02C8gr\xE6d\u0292u\u0259l|adj.|\u6E10\u8FDB\u7684",
  "grudge": "gr\u0259d\u0292|n.|\u79EF\u6028\uFF1B\u6028\u6068",
  "guard": "\u0261\u0251\u02D0rd|v.|\u5B88\u536B",
  "harden": "\u02C8h\u0251rd\u0259n|v.|\u53D8\u786C\uFF1B\u53D8\u5F97\u987D\u56FA",
  "heyday": "\u02C8he\u026A\u02CCde\u026A|n.|\u9F0E\u76DB\u65F6\u671F",
  "hobby": "\u02C8h\u0251bi|n.|\u7231\u597D",
  "hustle": "\u02C8h\u0259s\u0259l|v./n.|\u62FC\u547D\u5954\u5FD9\uFF1B\u5FD9\u788C",
  "identify": "a\u026A\u02C8dent\u026Afa\u026A|v.|\u8BC6\u522B",
  "identity": "a\u026A\u02C8dent\u0259ti|n.|\u8EAB\u4EFD\uFF1B\u8BA4\u540C",
  "implement": "\u02C8\u026Ampl\u026Ament|v.|\u843D\u5B9E",
  "impress": "\u02CC\u026Am\u02C8pr\u025Bs|v.|\u7ED9\u2026\u2026\u7559\u4E0B\u5370\u8C61\uFF1B\u6253\u52A8",
  "indictment": "\u02CC\u026An\u02C8da\u026Atm\u0259nt|n.|\u63A7\u8BC9\uFF1B\u8D77\u8BC9",
  "inevitably": "\u026An\u02C8ev\u026At\u0259bli|adv.|\u4E0D\u53EF\u907F\u514D\u5730",
  "inflation": "\u02CC\u026An\u02C8fle\u026A\u0283\u0259n|n.|\u901A\u8D27\u81A8\u80C0",
  "intentional": "\u026An\u02C8ten\u0283\u0259nl|adj.|\u6709\u610F\u7684",
  "intermittently": "\u02CC\u026Ant\u0259r\u02C8m\u026At\u0259ntli|adv.|\u95F4\u6B47\u5730",
  "intertwined": "\u02CC\u026Ant\u0259rt\u02C8wa\u026And|adj.|\u7F20\u7ED5\u5728\u4E00\u8D77\u7684",
  "intervention": "\u02CC\u026Ant\u0259r\u02C8ven\u0283n|n.|\u5E72\u9884",
  "intuitively": "\u02CC\u026An\u02C8tu\u026At\u026Avli|adv.|\u76F4\u89C9\u4E0A",
  "invoice": "\u02C8\u026Anv\u0254\u026As|n.|\u53D1\u7968",
  "irritated": "\u02C8\u026Ar\u0259\u02CCte\u026At\u0259d|adj.|\u607C\u706B\u7684",
  "launch": "l\u0254\u02D0nt\u0283|v.|\u53D1\u5E03",
  "laziness": "\u02C8le\u026Azin\u0259s|n.|\u61D2\u60F0",
  "legacy": "\u02C8l\u025Bg\u0259si|n./adj.|\u9057\u4EA7\uFF1B\u9057\u7559\u7684",
  "liberating": "\u02C8l\u026A\u02CCb\u0259r\u02CCe\u026At\u026A\u014B|adj.|\u4EE4\u4EBA\u89E3\u653E\u7684",
  "maintain": "me\u026An\u02C8te\u026An|v.|\u7EF4\u6301\uFF1B\u4FDD\u6301",
  "maintenance": "\u02C8me\u026Ant\u0259n\u0259ns|n.|\u7EF4\u62A4\uFF1B\u4FDD\u517B",
  "malfunction": "m\xE6l\u02C8f\u0259\u014Bk\u0283\u0259n|v./n.|\u51FA\u6545\u969C",
  "manifesto": "\u02CCm\xE6n\u026A\u02C8f\u025B\u02CCsto\u028A|n.|\u5BA3\u8A00\uFF1B\u5BA3\u8A00\u4E66",
  "meaningful": "\u02C8mi\u02D0n\u026A\u014Bfl|adj.|\u6709\u610F\u4E49\u7684",
  "mediocre": "\u02CCmidi\u02C8o\u028Ak\u0259r|adj.|\u5E73\u5EB8\u7684",
  "modest": "\u02C8m\u0251d\u0259st|adj.|\u8C26\u900A\u7684\uFF1B\u9002\u5EA6\u7684",
  "motivation": "\u02CCmo\u028At\u026A\u02C8ve\u026A\u0283n|n.|\u52A8\u673A\uFF1B\u52A8\u529B",
  "neglect": "n\u026A\u02C8gl\u025Bkt|v./n.|\u5FFD\u89C6\uFF1B\u758F\u5FFD",
  "operator": "\u02C8\u0251\u02D0p\u0259re\u026At\u0259r|n.|\u64CD\u4F5C\u8005",
  "optimist": "\u02C8\u0251pt\u026Am\u026Ast|n.|\u4E50\u89C2\u4E3B\u4E49\u8005",
  "ossify": "\u02C8\u0251s\u0259\u02CCfa\u026A|v.|\u786C\u5316\uFF1B\u50F5\u5316",
  "outside": "\u02CCa\u028At\u02C8sa\u026Ad|adv./adj.|\u5916\u90E8\uFF1B\u5916\u9762\u7684",
  "overwhelm": "\u02CCo\u028Av\u0259r\u02C8w\u025Blm|v.|\u538B\u57AE\uFF1B\u4F7F\u5E94\u63A5\u4E0D\u6687",
  "owner": "\u02C8o\u028An\u0259r|n.|\u8D1F\u8D23\u4EBA",
  "paradoxically": "\u02CCp\u025Br\u0259\u02C8d\u0251ks\u0259k\u0259li|adv.|\u6096\u8BBA\u5730\uFF1B\u4F3C\u975E\u800C\u662F\u5730",
  "partnership": "\u02C8p\u0251rtn\u0259r\u02CC\u0283\u026Ap|n.|\u4F34\u4FA3\u5173\u7CFB\uFF1B\u5408\u4F19",
  "physical": "\u02C8f\u026Az\u026Akl|adj.|\u8EAB\u4F53\u7684\uFF1B\u7269\u8D28\u7684",
  "pipeline": "\u02C8pa\u026A\u02CCpla\u026An|n.|\u7BA1\u9053\uFF1B\u9879\u76EE\u50A8\u5907",
  "plugin": "plugin|n.|\u63D2\u4EF6",
  "positioning": "p\u0259\u02C8z\u026A\u0283\u0259n\u026A\u014B|n.|\u5B9A\u4F4D",
  "potential": "p\u0259\u02C8ten\u0283l|n./adj.|\u6F5C\u529B\uFF1B\u6F5C\u5728\u7684",
  "pounds": "",
  "practice": "\u02C8pr\xE6kt\u026As|n.|\u5B9E\u8DF5",
  "pre-mortem": "pre-mortem|n.|\u4E8B\u524D\u9A8C\u5C38\uFF1B\u9884\u5148\u63A8\u6F14\u5931\u8D25",
  "pretend": "pr\u026A\u02C8tend|v.|\u5047\u88C5",
  "principle": "\u02C8pr\u026Ans\u0259pl|n.|\u539F\u5219\uFF1B\u539F\u7406",
  "productivity": "\u02CCpro\u028Ad\u028Ck\u02C8t\u026Av\u0259ti|n.|\u751F\u4EA7\u529B\uFF1B\u6548\u7387",
  "progress": "\u02C8pr\u0251\u02D0\u0261res|n.|\u8FDB\u5C55",
  "prudent": "\u02C8prud\u0259nt|adj.|\u8C28\u614E\u7684",
  "rarely": "\u02C8rerli|adv.|\u5F88\u5C11",
  "realize": "\u02C8ri\u02D0\u0259la\u026Az|v.|\u610F\u8BC6\u5230\uFF1B\u5B9E\u73B0",
  "renewal": "r\u026A\u02C8nu\u0259l|n.|\u7EED\u8D39\uFF1B\u66F4\u65B0",
  "reputation": "\u02CCr\u025Bpj\u0259\u02C8te\u026A\u0283\u0259n|n.|\u540D\u58F0\uFF1B\u58F0\u8A89",
  "require": "r\u026A\u02C8kwa\u026A\u0259r|v.|\u8981\u6C42",
  "requirement": "r\u026A\u02C8kwa\u026A\u0259rm\u0259nt|n.|\u8981\u6C42",
  "resolution": "\u02CCrez\u0259\u02C8lu\u02D0\u0283n|n.|\u51B3\u5FC3\uFF1B\u51B3\u8BAE\uFF1B\u89E3\u51B3",
  "resource": "\u02C8ri\u02D0s\u0254\u02D0rs|n.|\u8D44\u6E90",
  "review": "r\u026A\u02C8vju\u02D0|n./v.|\u5BA1\u67E5",
  "rot": "r\u0251t|v./n.|\u8150\u70C2",
  "rotting": "\u02C8r\u0251\u02D0t\u026A\u014B|adj.|\u8150\u70C2\u7684",
  "round": "ra\u028And|n.|\u8F6E\u6B21",
  "routine": "ru\u02D0\u02C8ti\u02D0n|adj.|\u5E38\u89C4\u7684",
  "scale": "ske\u026Al|n.|\u89C4\u6A21",
  "schedule": "\u02C8sked\u0292u\u02D0l|n./v.|\u65E5\u7A0B\uFF1B\u5B89\u6392",
  "scratch": "skr\xE6t\u0283|v.|\u6320\uFF1B\u6293",
  "session": "\u02C8se\u0283n|n.|\u4F1A\u8BDD",
  "shape": "\u0283e\u026Ap|v.|\u5851\u9020",
  "shell": "\u0283el|n.|\u58F3",
  "significant": "s\u026A\u0261\u02C8n\u026Af\u026Ak\u0259nt|adj.|\u663E\u8457\u7684",
  "simultaneously": "\u02CCsa\u026Am\u0259l\u02C8te\u026Ani\u0259sli|adv.|\u540C\u65F6\u5730",
  "slack": "sl\xE6k|n.|\u4F59\u91CF\uFF1B\u677E\u5F1B",
  "slash": "sl\xE6\u0283|v.|\u5927\u5E45\u524A\u51CF",
  "slovenliness": "s\u02C8l\u0259v\u0259nlin\u0259s|n.|\u61D2\u6563\uFF1B\u908B\u9062",
  "standard": "\u02C8st\xE6nd\u0259rd|adj.|\u6807\u51C6\u7684",
  "subject": "\u02C8s\u028Cbd\u0292\u026Akt|n.|\u5BF9\u8C61\uFF1B\u4E3B\u9898",
  "subscription": "s\u0259b\u02C8skr\u026Ap\u0283\u0259n|n.|\u8BA2\u9605",
  "succumb": "s\u0259\u02C8k\u0259m|v.|\u5C48\u670D\uFF1B\u5C48\u4ECE",
  "syntax": "\u02C8s\u026An\u02CCt\xE6ks|n.|\u8BED\u6CD5\uFF1B\u53E5\u6CD5",
  "system": "\u02C8s\u026Ast\u0259m|n.|\u7CFB\u7EDF",
  "thistles": "\u02C8\u03B8\u026As\u0259lz|n.|\u84DF\u8349\uFF08\u590D\u6570\uFF09",
  "token": "\u02C8to\u028Ak\u0259n|n.|\u8BCD\u5143\uFF1B\u4EE3\u5E01",
  "unglamorous": "\u0259n\u02C8gl\xE6m\u0259r\u0259s|adj.|\u6BEB\u65E0\u5149\u9C9C\u7684",
  "upkeep": "\u02C8\u0259p\u02CCkip|n.|\u7EF4\u62A4\uFF1B\u4FDD\u517B\u8D39\u7528",
  "value": "\u02C8v\xE6lju\u02D0|n.|\u4EF7\u503C\u89C2\uFF1B\u4EF7\u503C",
  "vendor": "\u02C8v\u025Bnd\u0259r|n.|\u4F9B\u5E94\u5546",
  "vet": "vet|v.|\u5BA1\u6838",
  "willpower": "\u02C8w\u026Al\u02CCpa\u028A\u0259r|n.|\u610F\u5FD7\u529B",
  "wither": "\u02C8w\u026A\xF0\u0259r|v.|\u67AF\u840E\uFF1B\u51CB\u8C22"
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
  return /* @__PURE__ */ React.createElement("div", { style: box }, /* @__PURE__ */ React.createElement("style", null, `.row{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:10px 0;border-bottom:1px solid ${C.line}}.row.one{grid-template-columns:1fr}@media(max-width:720px){.row{grid-template-columns:1fr;gap:4px}}.fig{width:100%;margin:8px 0 4px;border-radius:10px;overflow:hidden;border:1px solid ${C.line}}`), showZh && /* @__PURE__ */ React.createElement("h1", { style: { fontSize: fs + 7, margin: "8px 0 4px", color: C.text, lineHeight: 1.3 } }, "\u5148\u5047\u5B9A\u71B5\u589E"), showEn && /* @__PURE__ */ React.createElement("div", { style: { fontSize: view === "en" ? fs + 7 : fs + 1, fontWeight: view === "en" ? 700 : void 0, margin: view === "en" ? "8px 0 4px" : void 0, color: view === "en" ? C.text : C.sub, lineHeight: view === "en" ? 1.3 : void 0 } }, "Assume Entropy."), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: C.muted, margin: "6px 0 10px" } }, "\u4F5C\u8005\uFF1AJA Westenberg\uFF08@jawestenberg\uFF09 \xB7 \u53D1\u5E03\u4E8E 2026\u5E7411\u670824\u65E5 05:08\uFF08\u5317\u4EAC\u65F6\u95F4\uFF0CUTC+8\uFF09 \xB7 ", /* @__PURE__ */ React.createElement("a", { style: { color: C.link }, href: "https://x.com/jawestenberg/status/2124973478927642760", target: "_blank", rel: "noreferrer" }, "\u67E5\u770B X \u539F\u6587")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: C.muted, margin: "0 0 12px" } }, "\u5168\u6587\u53D6\u81EA X \u63A5\u53E3\u7684 article.plain_text\uFF08\u7EA6 5,034 \u8BCD\uFF0C159 \u6BB5\uFF09\u3002\u539F\u6587\u540E\u534A\u90E8\u5206\u6761\u76EE\u4ECE\u201C3.\u201D\u8D77\u7F16\u53F7\uFF0C\u7EAF\u6587\u672C\u4E2D\u672A\u89C1\u7B2C 1\u30012 \u6761\u7684\u663E\u5F0F\u7F16\u53F7\uFF1B\u6709\u4E00\u5904\u63D0\u5230\u201C\u90A3\u4E2A\u95EE\u9898\u201D\u4F46\u95EE\u9898\u6B63\u6587\u672A\u89C1\uFF0C\u8BD1\u6587\u5DF2\u52A0\u6CE8\uFF0C\u672A\u64C5\u81EA\u8865\u5168\u3002"), /* @__PURE__ */ React.createElement("div", { style: { background: C.bar, borderBottom: "1px solid " + C.line, padding: "8px 0", display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, seg("light", "\u6D45\u8272"), seg("dark", "\u6DF1\u8272"), seg("auto", "\u8DDF\u968F\u7CFB\u7EDF")), /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", flexWrap: "wrap", borderRadius: 8, overflow: "hidden", border: "1px solid " + C.btnBd } }, viewSeg("both", "\u4E2D\u82F1\u5BF9\u7167"), viewSeg("en", "\u9690\u85CF\u4E2D\u6587"), viewSeg("zh", "\u9690\u85CF\u82F1\u6587")), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.max(14, fs - 1)) }, "A\u2212"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14 } }, "\u5B57\u53F7 ", fs), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setFs(Math.min(28, fs + 1)) }, "A+"), /* @__PURE__ */ React.createElement("button", { style: btn, onClick: () => setHl(!hl) }, hl ? "\u5173\u95ED\u9AD8\u4EAE" : "\u5F00\u542F\u9AD8\u4EAE"), /* @__PURE__ */ React.createElement("a", { style: { ...btn, textDecoration: "none" }, href: "#vocab" }, "\u8BCD\u6C47\u8868\uFF08", used.length, "\uFF09"), showEn && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, color: C.muted } }, "\u70B9\u51FB\u9AD8\u4EAE\u5355\u8BCD\u67E5\u770B\u97F3\u6807\u3001\u8BCD\u6027\u3001\u91CA\u4E49\u5E76\u6717\u8BFB")), /* @__PURE__ */ React.createElement("div", { className: "fig", style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Image, { src: "asset:cover.jpg", alt: "\u6587\u7AE0\u5C01\u9762\uFF1AAssume Entropy.", fit: "contain", width: "100%", ratio: "1280/512" })), P.map(([kind, en, zh, extra], i) => {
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
