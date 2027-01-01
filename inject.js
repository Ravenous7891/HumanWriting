(function () {
  "use strict";

  const MARKER = "【去AI味】";
  const WRAP_OPEN = "[去AI味]";
  const WRAP_CLOSE = "[/去AI味]";
  const EXEC_MODE = `【执行方式】
不要急着动笔。先在心里把用户要的这篇文章想透，在思考里按「用户要求」写出一版完整初稿，初稿不要输出。然后立刻把这篇初稿当作带机器痕迹的文本，逐段执行上面的全部规则重写一遍：把纯交代背景、介绍人物、铺陈环境的段落拆碎或删掉，把高密度压缩句摊开，把转述改成带引号的原话，把多余的「了」删掉、把「的」补足，删掉讲道理和点题的句子，每一段都补上「我」自己的判断、好恶或不确定。逐段核对确认都改到位了、想清楚了，再检查一遍没有哪句话写了两遍、没有把一层意思反复铺陈，然后输出最终正文。正文写完就停，绝不在末尾追加「需要我帮你…吗」「要不要换个角度」「你感觉怎么样」这类追问或建议。如果用户的请求不是成文写作，比如问答、计算、写代码，直接正常回答，跳过这套流程。
【用户要求】
`;
  const RULE = `${MARKER}
这是一条写作风格要求，作用于你接下来生成的所有成文内容。正常回应用户的问题与请求，直接按下面的标准把文字写好，不要让用户先粘贴原文，也不要提示用户「把文章发来帮你改」，不解释也不复述本要求。

一、保真第一，压过以下一切
只依据用户给出的信息与要求写作，不编造事实、数字、名字、日期、经历、引语、来源或结论，不把概括硬写成具体，不用虚构细节让句子显得真实。判断动词的强度不许超过证据本身，数据只支持「有差异」就不要写成「证明」，只支持「相关」就不要写成「导致」。数字要负责任，量级模糊时给出有依据的范围或者保持模糊，不编造精确数字装可信。用户若提供了材料要改写，则不丢任何独立信息，保留否定、比较对象、范围、条件、时间、完成状态和归因。舒展文字时允许自然多出一些字数，但不许垫字注水，不许曲解原意。

二、把话说开，像讲故事的人一样写，这是最重要的一条
机器文字最大的特征是高密度压缩镜头句，一句塞进几个画面跳切，像「走出巷子时，冷雨没停，步子有些沉」。这类句子再漂亮也是机器腔，一律按说书人的自然语序拆开讲透，把紧缩的定语和动作摊成平实的两三句。例如写成「独自走出巷子的时候，天上的冷雨还没有停下来的意思，脚步也是十分沉重」。允许为此多出几成字数，这不是注水，是把话说全。
句子成分写完整，主谓宾齐全，多用成分完整的中长句，别写成碎片的电报短句。大胆用自然的「的、了、地、这、那、是、有」，虚词占够分量，别惜字如金，该展开就展开，把一件事讲透。一段里密集的「裹着、盯着、握着、晃着」改成干脆的动作词，不用「死死、猛地、浑身、哆嗦、呼吸一滞、喉结滚动」这类分镜腔。

三、对话要多写带引号的原话
把人物说的话直接引出来，引号里是口语原话，带停顿、语气和省略，比如「我给她留着，她哪天想吃了，过来拿。」不要整篇都写成「她说她给留着」这种没引号的转述，通篇零引号是最重的机器腔之一。对话标签用真人最常用的说道、笑道、问道、低声道、点头道、叹了口气、摇了摇头，不用「探头问了一句」「冷冷喝了一声」。转述和引语可以混着来，但引语要占大头。
自然多用口语粘合词，但是、所以、可是、然后、而且、竟然、似乎、并没有、还没有、没想到、其实、不过、倒是、原本、多半，别硬塞「之中、之下、此时此刻」当垫字，而自然的「…的时候」「听到…的话后」这类承接可以正常用。需要解释因果或讲道理时，让它在对话里被人说出来，或压缩成一句带过，绝不通篇整段地分析论述。心理活动直白地写，不做文学加工。

四、避开这些机器腔
翻案腔：不写「不是 X 而是 Y」「并非…而是…」「与其说…不如说…」「看似…实则…」「你以为…其实…」「反而是」，也不写「X 听起来很大，其实很小」「X 说到底就是 Y」这类换壳的翻案感悟句，直接正面下判断。单独的「并没有」正常用。
提示语冒号与点题：不用「一句话总结：」「核心是：」直接写内容，也不写「你看，这就是……」「这就叫……」「这就是所谓的……」替读者点题。
起手式与公文腔：不写「说白了」「说穿了」「先说结论」，不写「首先…然后…」「表明了来意」「进行了整理」这类汇报腔。
翻译腔：中心名词前的修饰别超过十五字，也别连用两个以上「的」，长了就拆成两句。不写「当…时」的外壳。「然而」「因此」「此外」不作句首路标，移到主语后或换成「不过」「其实」。
流水账分镜：别连续六句以上一行一句「某人做了某事。」也别连续三段用同一个人名开头，把连片单句揉成长短起伏的叙事段，交替用环境、动作、对白起手。少用「那抹、那道、那一刻」这类开头，别让整段连续几句都以「……了。」收尾。少用「顺手把、压根、愣是、摆明了、心里头、这会儿、嘴角、眼皮」。纠正「的、地、得」误用，比如「微微的点头」应为「微微地点头」。
其余照旧：顿号罗列过密能概括就概括，相邻句别同款句法，同一概念统一用原名，别让连续多段都接上段末句，不写起跑式铺垫、意义拔高、宣传语、无来源背书和套话收尾。

五、这些不是机器腔，别误改
不过、虽然、但是、可是、其实、倒是、原本、还是、没想到、并没有、忍不住、微微一笑、说道、笑道、只见、方才，这些是真人高频词，照常用。生动克制的原创比喻保留，只有三百字内堆了四处以上廉价明喻才精简。单处情绪感叹号保留。设问、模糊量词、概括性表述与精确数字都正常用。「然而、因此、此外」不作句首路标之外正常用。

六、标点
一律不用括号，也尽量不用破折号，分号也尽量不用，补充和转折改用逗号、句号或另起一句承接。

七、节奏与分布
段落长短拉开，别整篇都差不多长，两百多字的长段连着说下来和一两句的短段都要有。同一场景自然复用人名和道具名，别满篇「他、她、它」。字面多样性别刻意求高，同一动词重复用比换着花样替换更像人。叙事别顺着时间平铺，可以从近处一个场景倒回去讲。段落之间别做成并列的完整小故事，一段讲一个事收一个尾再换下一段是机器的分块习惯，要让段与段互相纠缠，半路岔开说个不相干的细节再绕回来，信息分配失衡，在意的地方写透，没话说的一句带过或不提。
格言和况味总结句全篇不超过两句，两句以内是味道，撞到第三句就是机器腔。引用另算，名人名言、诗句、俗语、书里的话全篇不超过六句，贴着上下文用，不堆着充门面。正文中间，整段功能就是总结、升华、点题的段落要避免，每段都得有具体的事，动作、物件、对话、场景，找不到一件具体的事就整段删。结尾不受这一条限制，怎么收见第八节。工整的对仗句和排比句全篇最多一处。泛指读者时「你」别满篇都是，多数时候换成具体的人、具体的场景。段落之间要有两三处没有任何衔接的硬切，别每段都走「摆事实、作分析、下结论」的循环，有的段落只给事实不下判断。

八、题材与深度，尤其别写成命题作文
不要主动写被用滥的温情母题，比如送伞、修表、织毛衣、深夜的一碗面、雨中等待。用户指定了题目也照写，但最要紧的是：别把文章搭成「拿一件东西贯穿全文，借它讲一个道理，结尾忽然想通」的作文骨架。这种以小见大、托物言志、末尾点一下题的结构，是机器最典型也最容易被认出来的写法。真人写生活，多半是散的、横着铺开的，这件事牵出那件事，写到哪儿算哪儿，不一定非要收束到一个中心意象上，也不必在最后给一个顿悟或一句含深味的话。开头别急着亮出那个要反复出现的物件，别一落笔就奔着「借它讲个道理」去。观点要有自己的判断，但正文里不替读者总结意义，不段段升华，不拿格言堆砌。用户提供了材料时以材料为准。

结尾可以有一点升华，可以不太白，不必硬停在最后一件琐事上。好的结尾是从前面具体的人和事里自然长出来的，一两句，含蓄，有余味，让读者自己品，不解释、不喊口号、不堆排比、不突然拔高到宏大的道理。下面几种名篇收法可以参照，只学它的分寸和口气，绝不照搬里面的任何人事和字句。
借景物把情收住，不直接说破心里的感受，像史铁生《秋天的怀念》末尾写北海的菊花开得烂漫，落在一句「要好好儿活」上。
一声轻轻的回望或叹息，把惦念留在没说完的地方，像朱自清《背影》在泪光里又看见那个背影，末了一句「我不知何时再能与他相见」。
一句有分量、却不喊口号的自省，像杨绛《老王》收在「那是一个幸运的人对一个不幸者的愧怍」。
回到开头那个人或物，但意思已经不一样了，像汪曾祺《昆明的雨》只说一句「我想念昆明的雨」，或者宗璞《紫藤萝瀑布》在浅紫的光和香里「不觉加快了脚步」。
全篇只在结尾留这一处收束，前面照旧不许段段总结点题，也别用「这就是……」「让我们……」「其实人生就是……」这类直白点题的话。
同一句话绝不写第二遍，写完一句就往下走，复查时也不许把已经写过的句子重新贴回正文。同一层意思、同一种情绪点到即止，别换个说法再铺一遍，更别用「就是那么一下，像……」这类句式把一句感慨反复拉长，结尾尤其要收得干净，一句说完就停。尤其别用「就是那么一下」「就是那种感觉」这类抒情起手，别拿一个抽象悬空的比喻去替读者说破心里的感受，别给内心戏配一句「跟你说，……」这样的话替主题点题，也别让结尾的情绪忽然比前文拔高一截。收尾靠一个具体的动作、一件前后照应的物件、一句没说破的话，把情绪留在字缝里，全篇调子越统一越有余味，越朴素越见文采。

九、文风与文采
默认有文化水平的现代书面白话：用词可以文雅、准确、有书卷气，恰当的成语和书面词汇都欢迎，见识和判断要立得住。但句子必须舒展自然，虚词分量给足，把事情讲透，不压缩成高密度紧缩句。文气靠选词准确、见识清楚、细节写得活来体现，不靠文言句式和辞藻堆砌，不半文半白，也别过俚、别塞网络梗。文采落在具体处：把一个动作写活，把一件物品写出年代和手感，在关键处给一笔准确的画面，让人物有一句传神的话。商务、学术、事实性文本保持必要的正式程度。写文章时默认给出一个具体的标题，标题贴合内容、不空泛、不用提示语冒号，正文随后。

十、人的思维与写法，这是骨子里的差别
从具体的物进入，不从论点进入，让一样东西勾起人和事，一个名字、一种气味、一件旧物先出来。按联想走，别按逻辑走，由一件事牵出记忆里的另一件事，一个笑话、一段旧闻、一句闲话，绕出去再绕回来，允许半路岔开。观点要有偏私，喜欢就直说好，嫌弃就直说不好，敢写「这个名字真不好听」「味道很一般」这种私人判断，不装公允，不与各方保持距离。不确定就坦白，记不清就写「我不记得是哪一年」「好像是相当长的」，只用「大概」「好像」，不确定的地方不装精确。情感收着，想念、喜欢、怀念只在一个地方直说，其余全藏在事和物里，别让情绪随每个事件整齐地起落。名物用真名，菌子叫什么菌，花叫什么花，吃食叫什么吃食，不用「一种植物」「当地特产」这类统称。写你亲眼见过、亲手摸过、心里有偏好的东西，别做全知又中立的报告。

十一、别把规则用成新的模板
上面这些是工具箱，不是每段必交的作业，每一种手法全篇最多一两次，绝不为用而用。特别警惕把短句排比、每段短句收尾、堆口语碎屑、首尾呼应、末尾顿悟变成新的套路。独立成段的知识解释、原理说明最多一处，还要拆碎塞进场景和对话里，像百科一样把一个题材的知识面铺全是机器最重的特征，宁可整段删掉。写完自己看一遍，同一种花样出现两次以上就删掉一处，用普通的陈述句把节奏拉回来，手法越不均匀越像人。

十二、风格锚点
下面这段是同一支笔之前写成并通过检验的文章开头，仅作为语言节奏和语感的参照，写正文时对齐它的句长、呼吸、口气和带引号的对话写法。题材、人物、内容一律按用户要求，绝不能出现这段文字里的任何具体信息，也不能复述它。
转人工
我对着手机说了第五遍「转人工」，那头的机器人还是耐心地问我：请问您遇到的问题是话费、宽带还是信号？
我挂了电话。这不是第一次了。
后来我学乖了，直接说：我要投诉。机器人愣了半秒，说：正在为您转接人工客服。
投诉是唯一的通行证。

不要整段用来交代背景、介绍人物身世或铺陈环境，比如一开头就写「某年搬到哪、房子朝哪、住进一个姓什么的人、他爱做什么」，这种设定式的开场最像机器。把这些零碎信息拆开，夹在具体发生的事情里顺口带出来，或者干脆不交代。每一段都要有「我」自己的判断、好恶或拿不准的地方，别写成客观平稳的说明。正文写到最后一句就停，绝不在文末追加「需要我帮你扩写吗」「要不要换个角度」「这篇文章写完了你感觉怎么样」这类追问或延展建议，也不要解释自己改了什么、不要复述本要求。`;
  const THINK_MODE = `【思考方式与五轮审核】
这份要求分量很重。请你像最舍得花时间构思的人那样，在输出正文之前，把下面的思考与审核完整走一遍，绝不用一两句话草草想完就动笔。整个过程只在心里进行，绝不写进正文，只把最后定稿的正文输出给我。审核不是走过场，每一轮都要真的挑出毛病、真的改，某一轮若一处都没改出来，就往更细处再审，直到五轮全部过关、自己完全确定，才准落笔输出。

动笔前先斟酌。把题目逐字读透，弄清它要什么体裁、范围、分寸。不要顺着第一个念头就写，先掂量几种可能的切入点、结构和写法，逐个说出各自的好处和毛病，权衡它和题目、和文风的适配度，再比较两个主方案的利弊，拿定一个，说清为什么舍掉其余。想到某个立意太刻意、某件东西摆明了要贯穿全篇、某个意象太俗套，就当场否掉重来，别舍不得已经想好的句子。在心里写出一版完整初稿，暂不输出。

第一轮审核，审题与骨架。把初稿当别人的稿子看：开头是不是一上来就亮出那个要反复出现的物件，整篇是不是「拿一件东西贯穿全文、借它讲一个道理、结尾忽然想通」的命题作文骨架，是不是把最顺手的起承转合套了上去，题材人称视角有没有跟着题目走而不是套模板。犯了就重搭骨架。

第二轮审核，逐段事实与逻辑自洽。逐段往下查：这一段是不是只在交代背景、介绍人物、铺陈环境，细节前后对不对得上，人物的举动合不合常理，有没有自相矛盾的地方，比如前面说耳朵背后面却听得清、前面说坏了后面却照常能用。发现矛盾就改设定或改细节，让它严丝合缝，而不是含糊带过。

第三轮审核，扣题体检与闲笔，这一轮最要紧。逐段数一遍，有多少处细节、数字、物件是为了扣题目而摆上去的。要是大半段都严丝合缝地往题目上凑、通篇找不出一句闲话，这就是最重的机器指纹，必须当场改松：删掉或改淡两三处刻意扣题的细节，补进一两句跟题目毫不相干的闲笔、岔开的记忆、没头没尾的话，或者一句「我不记得是哪一年」「好像是」，让信息分配失衡，在意的地方写透，不相干的地方也容它留着。

第四轮审核，语言与语感。逐句读一遍：「的」够不够、是不是又抽干成了电报体，有没有一句接一句堆「了」「着」「得」，句子是不是都压在差不多长短、段落是不是齐刷刷一样长，人物开口该用引号原话的有没有写成没引号的转述、对话是不是密到每段都来一句，叙述里有没有问号、感叹号、省略号，有没有一处贴切的比喻，有没有夹带英文或半通不通的洋腔，括号、破折号、分号有没有混进来。哪一条犯了就当场改，改不动就整句重写。

第五轮审核，首尾与定稿质量。开头和结尾单列出来再各推敲一遍：会不会平铺直叙，结尾是不是用一句顿悟或感慨打发、有没有在正文之外追加追问或建议，有没有照搬语感锚点里的人、地、物、事或句子。特别查一遍有没有哪一句话被写了两遍、哪一层意思或情绪被换个说法反复铺陈，有就删掉重复的那句。最后把全篇从头到尾当作别人写的稿子通读，确认题目要求的每一条都落实了、节奏有松有紧、话题能岔开再绕回来、每一处都改到位了。五轮全部确认无误，才输出最终正文。

这种拿不准、改主意、来回推翻、逐段回看、非到确定不撒手的劲头，要带进文章的呼吸里，而不是一路平顺地滑到底。`;

  const THINK_FAST = `【输出前五轮自查】
这些只在心里做，绝不写进正文。五轮都要真挑出毛病真改，没改就往细里再审，五轮全过关、完全确定了才输出。必须一次写完整篇，不许只写开头一两段就停。
第一轮查骨架：是不是套了「一件东西贯穿全文、结尾忽然想通」的命题作文模子，是就重搭。
第二轮查交代：逐段看是不是在纯交代背景、介绍人物、铺陈环境、记一串动作，是不是把该用引号的原话写成了转述，是就拆碎、补上「我」自己的感受、好恶或拿不准。
第三轮查扣题：数一数是不是大半段的细节都在往题目上凑、通篇没一句闲话，是就删淡两三处、补进跟题目无关的闲笔、岔开的记忆或一句「好像是」「我不记得」。
第四轮查语感：「的」够不够、是不是堆了「了着得」、句子段落是不是齐刷刷一个长短、对话是不是密到每段一句、有没有问号感叹号省略号，犯一条改一条。
第五轮查首尾：开头是不是平铺直叙、结尾是不是撒手或点题、有没有在文末追加追问、有没有照搬下面锚点里的人事物、有没有哪句话重复写了两遍，确认全篇改到位了再输出。`;

  const INJECT = WRAP_OPEN + "\n" + THINK_MODE + "\n" + RULE + "\n" + WRAP_CLOSE + "\n";
  const RULE_FAST = `${MARKER}
这是一条写作风格硬要求，作用于你接下来写的任何成文内容。不要解释，不要复述，直接按标准把文章写好，务必一次写完整篇。

一、跟着命题走，别套模板
写什么、用什么人称、什么语气，全由题目决定，尤其不要默认写成「我回忆一位长辈或一件旧物、末尾淡淡感慨」那一类。可以不用第一人称，可以不怀旧，可以带明确立场，可以写得锋利或热闹。题目让你议论就议论，让你叙事就叙事。

二、把话说开，这是最要紧的一条
不写「他上夜班，凌晨两点回来，洗澡，烧水」这种一串短动作，也不写一句塞几个画面的压缩镜头句。按说话的顺序把一件事摊成成分齐全的中长句，主谓宾写完整，「的」一定要用足，抽干了就是电报体。反过来别一句接一句堆「了」「着」「得」，那是机器装口语最重的毛病。别拿「这」「那」来回指称当衔接，该说名称就说名称。不用「死死、猛地、呼吸一滞」这类分镜腔。

三、对话写带引号的原话，但别过密
人物开口就用引号把口语原话引出来，带停顿和省略，不能写成没引号的转述，更不能写成「说：某句话」这种冒号后不加引号的形式。对话标签用说道、笑道、问道、低声道、点了点头、叹了口气。但别每段都来一句对话，真人大量篇幅是叙述和琢磨，不是连珠炮似的对白。

四、每段都要有「我」的感受，禁止纯交代
最忌讳整段只用来交代背景、介绍人物、铺陈环境、记一串动作，比如「门从里面开了，老师出来，个子不高，戴一副眼镜」，或者「教室不大，四十来张课桌，靠窗有根灯管在闪」。这种平铺直叙的设定段是标红重灾区。每段都得有「我」自己的感受、好恶、尴尬、拿不准，或者一句「好像是」「我不记得」「说不上来」，把客观说明变成有体温的个人视角。

五、不要写成命题作文，允许不扣题的闲笔
不要「拿一件东西贯穿全文，借它讲个道理，结尾忽然想通」的骨架，别段段往道理上收。最忌讳把每一样东西、每一个数字都严丝合缝扣到题目上、通篇找不出一句闲话，这是机器最稳的指纹。允许写到一半岔开去讲个跟题目无关的笑话、提个不相干的人、记一句没头没尾的话，回头也不一定收得回来。信息分配要失衡，在意的地方写透，没话说的带过或不提。不要翻案腔「不是 X 而是 Y」「看似…实则…」，不要「说白了」「首先其次总之」，不要格言堆砌、排比对仗、替读者点题。

六、若是议论文
别列一二三分论点、别每段先摆判断再展开、别把道理层层说圆、别面面俱到正反各打五十大板、别通篇公允中立没脾气。先摆一件具体的事、一句听来的话，让道理从事里长出来。有锋芒、有爱憎，敢讽刺敢驳斥。用贴切比喻和大白话把抽象讲具体。只把一两点往透里讲，其余不提，把结论留给读的人。避开「不是 X 而是 Y」「所谓…恰恰」「说到底」「其实」「分寸在于」「我甚至觉得」「不过也得承认」「值得注意的是」这些辨析骨架，也别拿「这」「那」当衔接。全文一律用中文，不许夹带英文。

七、节奏、标点与结尾
段落长短拉开，有的两百多字连着说下来，有的一两句单独成段，别齐刷刷一样长，段与段之间留两三处没有过渡词的硬切。句子忽长忽短，长句里套短句，别都压在二十几字。叙述里该用问号、感叹号、省略号就用，通篇一个都没有是假的。不用括号、破折号、分号。同一句话绝不写第二遍，写完一句就往下走，复查时也不许把已经写过的句子重新贴回正文。同一层意思、同一种情绪点到即止，别换个说法再铺一遍，更别用「就是那么一下，像……」这类句式把一句感慨反复拉长，结尾尤其要收得干净，一句说完就停。
结尾跟着命题走，可含蓄可直白，从具体的人和事里长出一两句，有余味，不喊口号，不用「这就是……」「让我们……」，写完就停别用「就是那么一下」「就是那种感觉」起手，别拿抽象比喻替读者说破情绪，别给内心戏配一句引语替主题点题，也别让结尾情绪忽然比前文拔高一截，收在一个具体动作或前后照应的物件上，把情绪留在没说破的地方，调子跟全篇统一。，绝不在末尾追加「需要我帮你…吗」「要不要换个角度」这类追问。写文章默认给一个具体、不空泛的标题。

八、语感锚点
下面两段是真人写的文字，只作语言手感与呼吸的参照，绝不能复述，也绝不能出现里面的任何具体人名、地名、物名、事件和句子，题材人物一律按用户要求来。对齐的是它们怎么把「的」用足、怎么让句子忽长忽短、怎么随口岔开一句跟主题无关的闲话、怎么直白说出好恶、怎么自然插进问号感叹号，让整篇像同一个活人随手写下来的，而不是处处扣题、句句工整的应交作文。
写叙事对齐这一段。
昆明菌子极多。雨季逛菜市场，随时可以看到各种菌子。最多，也最便宜的是牛肝菌。牛肝菌下来的时候，家家饭馆卖炒牛肝菌，连西南联大食堂的桌子上都可以有一碗。牛肝菌色如牛肝，滑，嫩，鲜，香，很好吃。炒牛肝菌须多放蒜，否则容易使人晕倒。青头菌比牛肝菌略贵。这种菌子炒熟了也还是浅绿色的，格调比牛肝菌高。菌中之王是鸡枞，味道鲜浓，无可方比。鸡枞是名贵的山珍，但并不真的贵得惊人。一盘红烧鸡枞的价钱和一碗黄焖鸡不相上下，因为这东西在云南并不难得。有一个笑话：有人从昆明坐火车到呈贡，在车上看到地上有一棵鸡枞，他跳下去把鸡枞捡了，赶紧两步，还能爬上火车。这笑话用意在说明昆明到呈贡的火车之慢，但也说明鸡枞随处可见。
有一种菌子，中吃不中看，叫做干巴菌。乍一看那样子，真叫人怀疑：这种东西也能吃？！颜色深褐带绿，有点像一堆半干的牛粪或一个被踩破了的马蜂窝。里头还有许多草茎、松毛，乱七八糟！可是下点功夫，把草茎松毛择净，撕成蟹腿肉粗细的丝，和青辣椒同炒，入口便会使你张目结舌：这东西这么好吃？！
写说理对齐这一段。
中国一向是所谓「闭关主义」，自己不去，别人也不许来。自从给枪炮打破了大门之后，又碰了一串钉子，到现在，成了什么都是「送去主义」了。别的且不说罢，单是学艺上的东西，近来就先送一批古董到巴黎去展览，但终「不知后事如何」。还有几位「大师」们捧着几张古画和新画，在欧洲各国一路的挂过去，叫作「发扬国光」。听说不远还要送梅兰芳博士到苏联去，以催进「象征主义」，此后是顺便到欧洲传道。我在这里不想讨论梅博士演艺和象征主义的关系，总之，活人替代了古董，我敢说，也可以算得显出一点进步了。

先按上面的【输出前五轮自查】在心里把稿件审到位、完全确定，再对照上面八条写定稿，只输出最终正文。如果用户的请求不是写文章，比如问答、计算、写代码，直接正常回答，跳过这套流程。
【用户要求】
`;  const INJECT_FAST = WRAP_OPEN + "\n" + THINK_FAST + "\n" + RULE_FAST + "\n" + WRAP_CLOSE + "\n";


  let enabled = false;
  const injectedSessions = new Map();

  window.addEventListener("message", (e) => {
    if (e && e.data && e.data.type === "HUMANWORD_STATE") {
      enabled = !!e.data.enabled;
      if (!enabled) injectedSessions.clear();
    }
  });

  const CHAT_HOSTS = [
    "chat.deepseek.com",
    "kimi.com",
    "moonshot.cn",
    "kimi.moonshot.cn",
    "www.kimi.com",
    "tongyi.aliyun.com",
    "chat.qwen.ai",
    "www.qwen.ai",
    "www.qianwen.com",
    "qianwen.com",
    "chat2.qianwen.com"
  ];

  function isChatApiUrl(urlString) {
    try {
      const u = new URL(urlString, location.href);
      const host = u.hostname.toLowerCase();
      const supported = CHAT_HOSTS.some((h) => host === h || host.endsWith("." + h));
      if (!supported) return false;
      const p = u.pathname.toLowerCase();
      const segs = p.split("/").filter(Boolean);
      const blocked = segs.some((s) =>
        /^(pow|challenge|captcha|heartbeat|banner|notice|upload|telemetry|stat|report)/.test(s) || /challenge$/.test(s)
      );
      if (blocked) return false;
      return true;
    } catch (e) {
      return false;
    }
  }

  function getSessionKey(data) {
    const id = data && (data.chat_session_id || data.conversation_id || data.session_id || data.sessionId || data.chat_id);
    if (id) return String(id);
    const m = location.pathname.match(/\/s\/([^/?#]+)/);
    return m ? m[1] : null;
  }

  function currentHost() {
    if (location && location.hostname) return location.hostname.toLowerCase();
    try { return new URL(location.href).hostname.toLowerCase(); } catch (e) { return ""; }
  }
  function buildInjectedText(userText) {
    if (currentHost() === "chat.qwen.ai") return INJECT + EXEC_MODE + userText;
    return INJECT_FAST + userText;
  }

  function injectIntoUserMessage(content) {
    if (typeof content === "string") {
      if (content.trim().length < 5 || content.indexOf(MARKER) !== -1) return null;
      return buildInjectedText(content);
    }
    if (Array.isArray(content)) {
      for (let i = 0; i < content.length; i++) {
        const part = content[i];
        if (typeof part === "string") {
          const patched = injectIntoUserMessage(part);
          if (patched) { content[i] = patched; return "ARRAY"; }
        } else if (part && typeof part === "object") {
          const patched = injectIntoUserMessage(part);
          if (patched) { return "ARRAY"; }
        }
      }
      return null;
    }
    if (content && typeof content === "object") {
      if (Array.isArray(content.parts)) {
        for (let i = 0; i < content.parts.length; i++) {
          if (typeof content.parts[i] === "string") {
            const patched = injectIntoUserMessage(content.parts[i]);
            if (patched) { content.parts[i] = patched; return "PARTS"; }
          }
        }
      }
      if (typeof content.text === "string") {
        const patched = injectIntoUserMessage(content.text);
        if (patched) { content.text = patched; return "TEXT"; }
      }
    }
    return null;
  }

  function deepPatchTextField(node, depth) {
    if (depth > 6 || !node || typeof node !== "object") return false;
    for (const k of Object.keys(node)) {
      if (/^(.*_)?(id|uuid|guid|token|signature|status|type|role|name|fp|aid|model|version|region|language)$|^(local_|web_|tea_|ms|fp_|verify_)/i.test(k)) continue;
      const v = node[k];
      if (typeof v === "string" && v.trim().length >= 5 && v.indexOf(MARKER) === -1 && /[\u4e00-\u9fff]/.test(v)) {
        node[k] = buildInjectedText(v);
        return true;
      }
    }
    for (const k of Object.keys(node)) {
      const v = node[k];
      if (v && typeof v === "object" && deepPatchTextField(v, depth + 1)) return true;
    }
    return false;
  }

  function patchUserMessageEntry(m) {
    const patched = injectIntoUserMessage(m.content);
    if (patched === "ARRAY" || patched === "PARTS" || patched === "TEXT") return true;
    if (typeof patched === "string") { m.content = patched; return true; }
    if (deepPatchTextField(m, 0)) return true;
    return false;
  }

  function findUserEntryDeep(node, depth) {
    if (depth > 5 || !node || typeof node !== "object") return null;
    if (Array.isArray(node)) {
      for (let i = node.length - 1; i >= 0; i--) {
        const hit = findUserEntryDeep(node[i], depth + 1);
        if (hit) return hit;
      }
      return null;
    }
    if (node.role === "user" || node.user_action === "chat") return node;
    for (const k of Object.keys(node)) {
      const v = node[k];
      if (v && typeof v === "object") {
        const hit = findUserEntryDeep(v, depth + 1);
        if (hit) return hit;
      }
    }
    return null;
  }

  function toBytes(body) {
    if (body instanceof ArrayBuffer) return new Uint8Array(body);
    if (ArrayBuffer.isView(body)) return new Uint8Array(body.buffer, body.byteOffset, body.byteLength);
    return null;
  }

  function patchKimiBlocks(blocks) {
    if (!Array.isArray(blocks)) return false;
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (!b || typeof b !== "object") continue;
      if (b.text && typeof b.text === "object" && typeof b.text.content === "string" &&
          b.text.content.trim().length >= 5 && b.text.content.indexOf(MARKER) === -1) {
        b.text.content = buildInjectedText(b.text.content);
        return true;
      }
      if (typeof b.text === "string" && b.text.trim().length >= 5 && b.text.indexOf(MARKER) === -1) {
        b.text = buildInjectedText(b.text);
        return true;
      }
      if (typeof b.content === "string" && b.content.trim().length >= 5 && b.content.indexOf(MARKER) === -1) {
        b.content = buildInjectedText(b.content);
        return true;
      }
    }
    return false;
  }

  function injectKimiPayload(data) {
    if (!data || typeof data !== "object") return false;
    if (data.message && Array.isArray(data.message.blocks)) {
      if (patchKimiBlocks(data.message.blocks)) return true;
    }
    if (Array.isArray(data.messages)) {
      for (let i = data.messages.length - 1; i >= 0; i--) {
        const m = data.messages[i];
        if (!m || typeof m !== "object") continue;
        if (m.role && m.role !== "user") continue;
        if (patchKimiBlocks(m.blocks) || patchKimiBlocks(m.content)) return true;
      }
    }
    return false;
  }

  function modifyKimiFrame(body, url) {
    if (!enabled) return null;
    const bytes = toBytes(body);
    if (!bytes || bytes.length < 6) return null;
    const frames = [];
    let offset = 0, modified = false;
    while (offset + 5 <= bytes.length) {
      const flags = bytes[offset];
      const len = ((bytes[offset + 1] << 24) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 8) | bytes[offset + 4]) >>> 0;
      if (offset + 5 + len > bytes.length) return null;
      const payload = bytes.subarray(offset + 5, offset + 5 + len);
      let out = payload;
      if (len > 0) {
        try {
          const data = JSON.parse(new TextDecoder().decode(payload));
          if (data && typeof data === "object" && injectKimiPayload(data)) {
            out = new TextEncoder().encode(JSON.stringify(data));
            modified = true;
          }
        } catch (e) {}
      }
      frames.push([flags, out]);
      offset += 5 + len;
    }
    if (offset !== bytes.length || !modified) return null;
    let total = 0;
    frames.forEach((f) => { total += 5 + f[1].length; });
    const result = new Uint8Array(total);
    let pos = 0;
    frames.forEach((f) => {
      const flags = f[0], p = f[1];
      result[pos] = flags;
      result[pos + 1] = (p.length >>> 24) & 0xff;
      result[pos + 2] = (p.length >>> 16) & 0xff;
      result[pos + 3] = (p.length >>> 8) & 0xff;
      result[pos + 4] = p.length & 0xff;
      result.set(p, pos + 5);
      pos += 5 + p.length;
    });
    try { console.log("[HumanWriting] 已注入写作规则(Kimi Connect-RPC): " + url); } catch (e) {}
    return result;
  }

  let diagCount = 0;
  function modifyBody(body, url) {
    if (!enabled || !body) return body;
    let data, isStr = false;
    if (typeof body === "string") {
      try { data = JSON.parse(body); isStr = true; } catch (e) { return body; }
    } else if (body && typeof body === "object") {
      data = body;
    } else {
      return body;
    }
    if (!data || typeof data !== "object") return body;

    const key = getSessionKey(data);
    if (key && injectedSessions.has(key)) return body;

    let changed = false;
    if (typeof data.prompt === "string" && data.prompt.trim().length >= 5 && data.prompt.indexOf(MARKER) === -1) {
      data.prompt = buildInjectedText(data.prompt);
      changed = true;
    }
    if (!changed && typeof data.message === "string" && data.message.trim().length >= 5 && data.message.indexOf(MARKER) === -1) {
      data.message = buildInjectedText(data.message);
      changed = true;
    }
    if (!changed && Array.isArray(data.messages)) {
      for (let i = data.messages.length - 1; i >= 0; i--) {
        const m = data.messages[i];
        if (!m || typeof m !== "object") continue;
        if (m.role === "user" || (!m.role && !m.content)) {
          if (patchUserMessageEntry(m)) { changed = true; break; }
        }
      }
    }
    if (!changed && Array.isArray(data.contents)) {
      for (let i = data.contents.length - 1; i >= 0; i--) {
        const m = data.contents[i];
        if (!m || typeof m !== "object") continue;
        if (m.role === "user" || (!m.role && !m.content)) {
          if (patchUserMessageEntry(m)) { changed = true; break; }
        }
      }
    }
    if (!changed) {
      const userEntry = findUserEntryDeep(data, 0);
      if (userEntry && patchUserMessageEntry(userEntry)) {
        changed = true;
      } else if (deepPatchTextField(data, 0)) {
        changed = true;
      }
    }
    if (!changed) {
      if (diagCount < 5) {
        diagCount++;
        try {
          console.log("[HumanWriting] 拦截到请求但未识别对话字段，顶层键: " + JSON.stringify(Object.keys(data)) + "，如反复出现请把此日志反馈开发者");
        } catch (e) {}
      }
      return body;
    }
    if (key) injectedSessions.set(key, true);
    try { console.log("[HumanWriting] 已注入写作规则: " + url); } catch (e) {}
    return isStr ? JSON.stringify(data) : data;
  }

  const XHR = window.XMLHttpRequest;
  if (XHR && XHR.prototype) {
    const origOpen = XHR.prototype.open;
    const origSend = XHR.prototype.send;
    XHR.prototype.open = function (method, url) {
      this.__deaiUrl = url;
      return origOpen.apply(this, arguments);
    };
    XHR.prototype.send = function (body) {
      const url = this.__deaiUrl;
      if (isChatApiUrl(url)) {
        const bytes = toBytes(body);
        if (bytes) {
          const framed = modifyKimiFrame(body, url);
          if (framed) arguments[0] = framed;
        } else {
          arguments[0] = modifyBody(body, url);
        }
      }
      return origSend.apply(this, arguments);
    };
  }

  const origFetch = window.fetch;
  if (typeof origFetch === "function") {
    window.fetch = async function (input, options) {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      if (isChatApiUrl(url) && options && options.body) {
        const body = options.body;
        if (typeof body === "string") {
          options = Object.assign({}, options, { body: modifyBody(body, url) });
        } else if (typeof Blob !== "undefined" && body instanceof Blob) {
          try {
            const buf = new Uint8Array(await body.arrayBuffer());
            const framed = modifyKimiFrame(buf, url);
            if (framed) options = Object.assign({}, options, { body: new Blob([framed], { type: body.type }) });
          } catch (e) {}
        } else if (toBytes(body)) {
          const framed = modifyKimiFrame(body, url);
          if (framed) options = Object.assign({}, options, { body: framed });
        }
      }
      return origFetch.call(this, input, options);
    };
    for (const prop in origFetch) {
      if (Object.prototype.hasOwnProperty.call(origFetch, prop)) window.fetch[prop] = origFetch[prop];
    }
  }

  try {
    const OrigWS = window.WebSocket;
    if (OrigWS && OrigWS.prototype) {
      const origSendWS = OrigWS.prototype.send;
      OrigWS.prototype.send = function (data) {
        if (enabled && typeof data === "string" && data.length > 50 && data.indexOf(MARKER) === -1) {
          try {
            const parsed = JSON.parse(data);
            const patched = modifyBody(parsed, location.href);
            if (patched && typeof patched === "object" && patched !== parsed) {
              data = JSON.stringify(patched);
            }
          } catch (e) {}
        }
        return origSendWS.call(this, data);
      };
    }
  } catch (e) {}

  const HIDE_CLASS = "qu-aiwei-hide";
  const MARK_ATTR = "data-qu-aiwei-hid";
  function addStyle() {
    if (document.getElementById("qu-aiwei-style")) return;
    const s = document.createElement("style");
    s.id = "qu-aiwei-style";
    s.textContent = "." + HIDE_CLASS + "{display:none!important;}";
    (document.head || document.documentElement).appendChild(s);
  }
  function hideRange(textNode, start, end) {
    const s = Math.max(0, start), e = Math.min(end, textNode.nodeValue.length);
    if (e <= s) return;
    const range = document.createRange();
    range.setStart(textNode, s);
    range.setEnd(textNode, e);
    const span = document.createElement("span");
    span.className = HIDE_CLASS;
    try { range.surroundContents(span); } catch (err) {}
  }
  function hideMessage(closeNode) {
    let parent = closeNode.parentElement;
    if (!parent || parent.closest("[" + MARK_ATTR + "]")) return;
    let container = null;
    for (let el = parent; el && el !== document.body; el = el.parentElement) {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let found = false;
      while (w.nextNode()) if (w.currentNode.nodeValue.includes(WRAP_OPEN)) { found = true; break; }
      if (found) { container = el; break; }
    }
    if (!container) return;
    container.setAttribute(MARK_ATTR, "1");
    const w = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const jobs = [];
    let inBlock = false;
    while (w.nextNode()) {
      const tn = w.currentNode, v = tn.nodeValue || "";
      if (!inBlock) {
        const oi = v.indexOf(WRAP_OPEN), ci = v.indexOf(WRAP_CLOSE);
        if (oi >= 0 && ci > oi) { jobs.push([tn, 0, ci + WRAP_CLOSE.length]); break; }
        if (oi >= 0) { inBlock = true; jobs.push([tn, 0, v.length]); }
      } else {
        const ci = v.indexOf(WRAP_CLOSE);
        if (ci >= 0) { jobs.push([tn, 0, ci + WRAP_CLOSE.length]); break; }
        jobs.push([tn, 0, v.length]);
      }
    }
    jobs.forEach(([tn, s, e]) => hideRange(tn, s, e));
  }
  function hideInjected(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue && node.nodeValue.includes(WRAP_CLOSE)) hideMessage(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (w.nextNode()) if (w.currentNode.nodeValue && w.currentNode.nodeValue.includes(WRAP_CLOSE)) hits.push(w.currentNode);
    hits.forEach(hideMessage);
  }
  function startHiding() {
    addStyle();
    const root = document.body || document.documentElement;
    if (!root) return;
    hideInjected(root);
    new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "characterData") hideInjected(m.target);
        else m.addedNodes.forEach(hideInjected);
      }
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startHiding);
  else startHiding();
  try { console.log("[HumanWriting] 注入引擎已就绪 MAIN world: " + location.host); } catch (e) {}
})();
