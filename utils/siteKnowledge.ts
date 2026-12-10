// Detailed knowledge about each page of yunwustudio.com, for the AI chat assistant
// (functions/api/chat.ts). The assistant's main instructions only carry a short overview of
// the site; when a visitor asks about a page, the matching card(s) below are added to the
// instructions for that answer. Keep these in step with the pages when they change.

export interface KnowledgeCard {
  id: string;
  /** words that mean the visitor is asking about this page (English and Chinese) */
  keywords: RegExp;
  en: string;
  zh: string;
}

export const SITE_CARDS: KnowledgeCard[] = [
  {
    id: 'about',
    keywords:
      /\b(about|bio|background|who is yun|ebay|solarheart|services?)\b|关于|简介|背景|店铺|服务/i,
    en: `About page: Yun says she focuses on visual storytelling through photography and interactive design, and explores the intersection of nature, technology and human emotion from Seattle. Her earlier work talking with clients, and as a consultant, made her good at understanding what people need and solving problems. Favorite quote on the page: "Design is not just what it looks like and feels like. Design is how it works." (Steve Jobs). She loves films, documentaries and Animal World, shares carefully chosen photos of her life almost every week, and runs an eBay store called Solarheart Studio. Services: Video (story-led photo and video campaigns for brands), Photography (social media activation and brand representation, 100,000+ followers) Design (long-term partnerships with brands that share her values), Interactive Web Projects (websites and small tools like the Math, Writing Lab and Trouble Maker pages) and Consulting (creative, design and business: brand story, website or app reviews, the online side of a small business). The Project Flow page's FAQ: short projects take about 2 weeks and longer ones up to 6 months, prices depend on scope and are quoted after talking details, remote work is fine, she has worked across health, government, e-commerce, automotive and insurance, she offers consulting from a one-off review to ongoing support, she works in English and Chinese, and to start working together you email a few lines about your goals to Yunwustudio@gmail.com, then she follows up with a chat, a plan and a quote.`,
    zh: `关于页面：伍芸专注于通过摄影和互动设计进行视觉叙事，在西雅图探索自然、技术和人类情感的交集。之前与客户沟通、做顾问的经验让她擅长理解需求、解决问题。页面上的名言：“设计不仅仅是外观和感觉，设计是如何工作。”（史蒂夫·乔布斯）。她喜欢电影、纪录片和《动物世界》，几乎每周精选分享生活照片，还经营一家 eBay 店铺 Solarheart Studio。服务：影片（为品牌打造以故事为主导的照片和视频活动）、摄影（社交媒体推广和品牌代言，10 万以上粉丝）、设计（与价值观一致的品牌长期合作）、互动网页项目（比如本网站上的数学、写作练习和麻烦公司页面）、咨询（创意、设计和商业：品牌故事、网站或 App 审查、小企业的线上业务）。项目流程页面的常见问题：短期项目约 2 周，长期最多 6 个月；价格取决于范围，先谈细节再报价；可以远程合作；做过健康、政府、电商、汽车、保险等领域；提供咨询，可以一次性审查也可以长期合作；可以用中文和英文合作；想开始合作，就把目标简单写几句发到 Yunwustudio@gmail.com，她会先和你聊聊，再给出计划和报价。`,
  },
  {
    id: 'design',
    keywords:
      /\b(design|designs|ui|ux|app|apps|website design|portfolio|projects?|prototype)\b|设计|作品|项目|界面|原型/i,
    en: `Design page: Yun says her creative process is about building functional solutions, not just looks: tackling structural challenges, improving user experience through quick prototypes, and building digital products from the ground up. Projects shown (with screenshots): websites Math, Eye Care, Let's Game, HUADI, Hctcchina / Hctc China, COC, Get Fun, and Luna Kitchen and Bath (social media design, Seattle); apps 创客集成 (Chuangke), Get Fun, COC and Easy Go; systems COC Backend and the Shanbei China FlowNav Demo; the Beauty mini program; CGH (EHCS); plus game icons, other icons and posters. Her role is Designer or UI/UX Designer.`,
    zh: `设计页面：伍芸说她的创意过程不只关乎美观，更在于构建实用的方案：应对结构性挑战，用快速迭代的原型优化用户体验，从零开始打造数字产品。展示的项目（附截图）：网站有数学、护眼训练、游戏时间、HUADI、Hctcchina / Hctc China、COC、Get Fun，以及 Luna Kitchen and Bath（社交媒体设计，西雅图）；App 有创客集成、Get Fun、COC、Easy Go；系统有 COC 后台和陕北 FlowNav 演示；Beauty 小程序；CGH（EHCS）；还有游戏图标、其他图标和海报。她的角色是设计师或 UI/UX 设计师。`,
  },
  {
    id: 'video',
    keywords: /\b(video|videos|film|films|youtube|cinematic)\b|影片|视频|电影作品/i,
    en: `Video page: "A collection of cinematic work exploring visual storytelling through film and video." The videos come from Yun's YouTube channel and show with their titles and descriptions; visitors can play them right on the page.`,
    zh: `影片页面：“通过影片和视频探索视觉叙事的作品集。”视频来自伍芸的 YouTube 频道，显示标题和简介，可以直接在页面上播放。`,
  },
  {
    id: 'gallery',
    keywords:
      /\b(gallery|photos?|photography|pictures?|prints?|shop|buy|purchase|price|cost)\b|画廊|摄影|照片|相片|购买|商店|价格|多少钱/i,
    en: `Gallery page: Yun's photography, which visitors can filter by season and open full size. Photo Shop: open the shop, select the photos you want (or Select All), and check out. Each photo is 25 US dollars. Pay with one of the methods shown (you can scan to pay), then email Yunwustudio@gmail.com with your order details and Yun sends the high-resolution photos.`,
    zh: `画廊页面：伍芸的摄影作品，可以按季节筛选，点开看大图。照片商店：打开商店，选择想买的照片（或全选），然后结账。每张 25 美元。用页面上的方式付款（可以扫码），付款后把订单信息发到 Yunwustudio@gmail.com，伍芸会发送高清照片。`,
  },
  {
    id: 'time',
    keywords:
      /\b(time page|client gallery|access code|download my photos|my photos)\b|时光|访问码|客户相册|下载照片/i,
    en: `Time page: a private gallery for Yun's photography clients. Enter the access code Yun gave you to see your photos and download them one by one. Lost the code? Email Yunwustudio@gmail.com.`,
    zh: `时光页面：伍芸摄影客户的私人相册。输入伍芸给你的访问码，就能看到自己的照片并逐张下载。访问码丢了？发邮件到 Yunwustudio@gmail.com。`,
  },
  {
    id: 'process',
    keywords:
      /\b(process|project flow|workflow|how does yun work|how do you work|steps?|progress page)\b|流程|过程|步骤|怎么合作|进度/i,
    en: `Project Flow page (title "Progress"): Yun's design process, shown as an interactive 3D view. 1. Understanding What You Need: goals, user research, competitor analysis, core requirements. 2. Brainstorming Ideas: user scenarios and feature priorities. 3. Workshop Vibes: if it fits, a quick workshop with collaborative sketching or mood boards. 4. Prototyping Magic: low-fi prototypes, process review and wireframes; demo and iterate fast. 5. Hi-Fi Polish: full color, style guides, fonts, icons and the finishing details.`,
    zh: `项目流程页面（标题“进度”）：用 3D 互动展示伍芸的设计流程。1. 了解需求：目标、用户研究、竞品分析、核心需求。2. 头脑风暴：用户场景和功能优先级。3. 工作坊：合适的话，一起画草图、做情绪板。4. 原型：低保真原型、梳理流程、线框图，快速演示和迭代。5. 高保真打磨：完整配色、风格指南、字体、图标和细节。`,
  },
  {
    id: 'math',
    keywords:
      /\b(math|maths|drill|reaction|arithmetic|algebra|calculus|trig|trigonometry|logs?|aleks|discrete|binary|hex|big-?o|statistics|probability)\b|数学|反应|算术|代数|微积分|三角|对数|离散|二进制|概率|统计|练习题/i,
    en: `Math Reaction page: tests how FAST you can answer, not just whether you can; knowing an answer but needing 5 seconds is slow on a test. Pick a quick set or your own categories, choose how many questions (20, 40 or all) and press Start. Quick sets: Daily warm-up (arithmetic and signs, 15), Sign-error drill (20), ALEKS sprint (equations, exponents, conversions, formulas, 30), December push (radicals, trig, logs, 20), CS essentials (bases, Boolean, Big-O, bits, mod, 20) and Discrete math (logic, sets, counting, mod, graphs, 20). Categories: arithmetic (times tables, division, squares, square roots), signs and trap questions, algebra basics, conversions, formula recall, functions and algebra (MATH 141), trigonometry (MATH 142), calculus and series, discrete math, probability and statistics, linear algebra, and CS essentials (binary, hexadecimal, Boolean logic, Big-O, powers of two). Answer with the number pad or by choosing an option (keys 1 to 4). Results show your average reaction time, each answer, the very slow ones, and a list to practice weak ones; history is saved only in your own browser and the website collects none of it. The History section has a By topic table (weakest first, with a Practice button), a Download button (a spreadsheet file), related practice (miss 7 × 8 and it also drills 56 ÷ 7 and 56 ÷ 8) and a suggestion for the next topic once one is solid. Added in Dec 2026: even & odd functions, polynomial end behavior, rational functions, inequalities & absolute value, compound interest & growth (MATH 141); phase shift, law of sines & cosines, trig equations, vectors, polar coordinates (MATH 142); slope from two points, negative & zero exponents, scientific notation (placement test). Every answer that can be computed is checked automatically. Tip on the page: 11 times a two-digit number, spread the digits and add the middle (11 x 16 = 176).`,
    zh: `数学反应页面：测的不是会不会，而是算得多快；会做但要想 5 秒，在考场上就是慢。选一个快捷套题或自选类别，选题数（20、40 或全部），按开始。快捷套题：每日热身（算术和正负号，15 题）、符号防错专项（20 题）、ALEKS 冲刺（方程、指数、换算、公式，30 题）、十二月冲刺（根式、三角、对数，20 题）、CS 必备（进制、布尔、大 O、位、取模，20 题）、离散数学（逻辑、集合、排列组合、取模、图，20 题）。类别：算术（乘法表、除法、平方、平方根）、正负号和陷阱题、代数基础、换算、公式记忆、函数与代数（MATH 141）、三角（MATH 142）、微积分和级数、离散数学、概率统计、线性代数、CS 必备（二进制、十六进制、布尔逻辑、大 O、2 的幂）。用数字键盘作答，或选选项（按 1 到 4）。结果会显示平均反应时间、每题答案、特别慢的题，还能只练薄弱题；记录只保存在你自己的浏览器里，网站不收集。记录区有「按类别看」（最弱的排前面，可以直接练）、下载记录（表格文件），答错一题会顺便练同一组数的相关题（7 × 8 错了会练 56 ÷ 7），某类很稳时会建议下一类。2026 年 12 月新增：奇偶函数、多项式两端走向、有理函数、不等式与绝对值、复利与增长（MATH 141）；相位平移、正弦余弦定理、三角方程、向量、极坐标（MATH 142）；两点求斜率、负指数和零次方、科学计数法（分级考）。所有能算的答案都有自动检查。页面小技巧：11 乘两位数，把两位拉开、中间放两数之和（11 × 16 = 176）。`,
  },
  {
    id: 'writing',
    keywords:
      /\b(writing|write|essay|english practice|awl|vocabulary|word list|mistake log)\b|写作|作文|英文写作|英语写作|单词|词汇|错题本|学术词汇/i,
    en: `Writing Lab page: a daily English writing plan. Pick the level you can still do on your most tired day, and tap a time to start a countdown (a gentle chime plays at the end; the speaker button turns it off). Light, 15 minutes (finals or sick days): write 100 words, then read the mistake log; the only goal is not breaking the streak. Standard, 30 minutes, recommended: write 150 words, read the mistake log, then 10 minutes of AWL words or one English article; do two full weeks before moving up. Push, 50 minutes: write 200 words, rewrite yesterday's corrected paragraph from memory, AWL words, and reading. Every Sunday read the whole mistake log; weekly real-English reading suggestions: Hacker News comments, r/homelab, Tasmota docs and the Home Assistant community. One rule for every level: no dictionary and no AI while writing; write around words you don't know, and look things up only afterwards. Today's topic card: a new writing topic every day, changing by itself (no updates needed). The weekday sets the kind: Sunday look back on the week, Monday school, Tuesday a big question, Wednesday a news issue, Thursday explain something, Friday a story, Saturday history (with a link to Wikipedia's "On this day"). Chips switch to another kind, "Another one" shows a different topic, and "Write now" starts the countdown for the chosen level's writing time. The card also links to news for English learners (BBC Learning English, Breaking News English, News in Levels, VOA Learning English): pick a headline and write what happened, why it matters and what you think. More topic ideas: a problem you solved today, explaining something to a beginner, the hardest thing in class this week, a decision you regret, describing something on your desk without "good", "nice" or "very". The mistake log has three columns (what I wrote, what's correct, why), with common types like tense, singular and plural, stative verbs, comma splices and prepositions. Connecting words section: transitions grouped by job (adding: in addition, furthermore, moreover; contrast: however, on the other hand, whereas, although; cause: because, because of, since, due to; result: therefore, as a result, consequently; example: for example, such as; order: first, then, finally; similarity: similarly, likewise; concluding: in conclusion, overall), each with an example sentence, plus common mistakes: "I like it, however it is expensive" (use a period or semicolon before however), "Although…, but…" (use only one), a because clause on its own, "due to I was sick" (due to and because of take a noun), "at last" for a final point (use finally), beside vs besides, and on the other hand for a simple contrast (use however). The Today's topic card suggests two connecting words to use each day; 3 to 5 in 150 words is plenty. The AWL page has the whole Academic Word List, 570 words in 10 sublists (tabs 1 to 10; Sublist 1 is the most common, start there and work down; 60 words each, 30 in Sublist 10): pick 5 words a week, use them every day, then mark them Mastered; each sublist's progress is saved separately in the browser. The Mine tab (My words) lets you add your own words: the word, similar words, and how they're different (for example schedule = when things happen, calendar = the dates, agenda = topics for a meeting), with the same Practicing / Mastered buttons, Edit and Delete; the site doesn't explain words automatically: you write the difference yourself, using two links on each card, Look it up (Cambridge Dictionary, English–Chinese when the page is in Chinese) and Compare (Merriam-Webster, which often explains how similar words differ); it also shows which of them are AWL words and in which sublist. Your words stay only in your browser; Download my words saves a backup file and Load my words brings it back, or moves it to another device.`,
    zh: `写作练习页面：每天的英文写作计划。挑你最累的那天也做得到的强度，点时间开始倒计时（结束时轻轻响一声，喇叭按钮可以关掉）。轻量 15 分钟（期末或生病时）：写 100 词，再读一遍错题本，唯一目标是不断档。标准 30 分钟（推荐）：写 150 词，读错题本，再用 10 分钟练 AWL 单词或读一篇英文文章；先连续做满两周再升级。加速 50 分钟：写 200 词，凭记忆重写昨天改过的段落，再练 AWL 单词和阅读。每周日把整本错题本读一遍；每周读真实英文的推荐：Hacker News 评论、r/homelab、Tasmota 文档和 Home Assistant 社区。所有强度的规矩：写的时候不查词典、不用 AI；不会的词就绕着写，写完再查。今日题目卡：每天自动换一个写作题目，不用手动更新。按星期分类：周日回顾这周、周一学校、周二想一想（大问题）、周三新闻话题、周四讲清楚一件事、周五讲故事、周六历史（附维基百科「历史上的今天」链接）。点上面的小标签可以换类别，「换一个」换题目，「现在写」按所选强度的写作时间开始倒计时。卡片下方还有适合英语学习者的新闻网站（BBC Learning English、Breaking News English、News in Levels、VOA Learning English）：挑一条标题，写发生了什么、为什么重要、你怎么看。更多题目点子：今天解决了什么问题、给新手讲一件你懂的事、这周课上最难的是什么、一个后悔的决定、不用 good、nice、very 描述桌上的东西。错题本分三栏（我写的、正确的、为什么），常见类型有时态、单复数、状态动词、逗号连句、介词。连接词部分：按用途分组（补充 in addition、furthermore、moreover；转折 however、on the other hand、whereas、although；原因 because、because of、since、due to；结果 therefore、as a result、consequently；举例 for example、such as；顺序 first、then、finally；相似 similarly、likewise；总结 in conclusion、overall），每组有例句；还有常见错误：用逗号接 however（要用句号或分号）、although 和 but 一起用（只能用一个）、because 半句单独成句、due to 后面接句子（due to 和 because of 接名词）、用 at last 表示最后一点（用 finally）、beside 和 besides 混用、简单转折用 on the other hand（用 however）。今日题目卡每天给两个连接词；150 词用 3 到 5 个就够。AWL 页面有完整的学术词汇表，570 个词分 10 组（上方 1 到 10 的标签；第 1 组最常用，从它开始往下学；每组 60 个，第 10 组 30 个）：每周挑 5 个，天天用，掌握了就标“已掌握”；每组进度分开保存在浏览器里。「我的」标签（我的词）可以加你自己学到的词：写下这个词、意思相近的词、它们有什么不同（例如 schedule 是什么时候做什么，calendar 是日期，agenda 是会议要讨论的事），一样可以标在练、拿下，也能修改和删除；网站不会自动解释新词，区别要自己写，每张卡有两个链接帮你查：「查词典」（Cambridge 词典，中文页面用英汉版）和「比较近义词」（Merriam-Webster，很多词会讲近义词的区别）；还会标出哪些是 AWL 词、在第几组。你的词只存在浏览器里；「下载我的词」存一个备份文件，「载入我的词」可以恢复，或搬到另一台设备。`,
  },
  {
    id: 'eyes',
    keywords: /\b(eye|eyes|eye care|vision|screen time)\b|护眼|眼睛|视力|眼保健/i,
    en: `Eye Care page: interactive exercises for the eye muscles. Pick one and press Start Training: Fixation (keep your gaze locked on targets that flash and change position, for focus), Saccades (track targets that pop up in different places quickly, for fast eye movements) and Pursuits (follow a ball along circles and waves, for smooth eye movements). These are for relaxing and practice, not medical treatment; for eye problems, see an eye doctor.`,
    zh: `护眼训练页面：眼部肌肉的互动练习。选一个，按“开始训练”：注视（盯住闪烁并换位置的目标，练专注）、扫视（快速追踪在不同位置出现的目标，练快速眼动）、追踪（跟着小球沿圆形和波浪移动，练平滑眼动）。这些是放松和练习，不是医疗；眼睛有问题请看眼科医生。`,
  },
  {
    id: 'game',
    keywords: /\b(let'?s game|game|play|cat game|snacks?)\b|游戏|小猫|玩游戏/i,
    en: `Let's Game page: help the cat collect snacks and dodge obstacles. Move with the left and right arrow keys or A and D, jump with Space, the up arrow or a click; on phones use the on-screen joystick. Good snacks score, bad food hurts. It has arcade music and sound effects (a speaker button mutes them), a pause button, platforms, and special looks on holidays such as Christmas, Valentine's Day, Chinese New Year and Thanksgiving, and on friends' birthdays.`,
    zh: `游戏时间页面：帮小猫收集零食、躲开障碍。用左右方向键或 A、D 移动，空格、上方向键或点击跳跃；手机上用屏幕摇杆。好吃的加分，坏食物扣分。有街机音乐和音效（喇叭按钮可静音）、暂停按钮、平台，还会在圣诞、情人节、春节、感恩节等节日和朋友生日时换上特别主题。`,
  },
  {
    id: 'trouble',
    keywords:
      /\b(trouble|troubles|trouble maker|bored|boring|crystal ball|spin|spins|constellation|black holes?)\b|麻烦|无聊|水晶球|星座|黑洞/i,
    en: `Trouble Maker page ("Life boring? Get into Trouble."): four level cards (Small, Medium, Big and Story Trouble); any of them opens the crystal-ball game. Spin the crystal ball to get a trouble: small (about 5 minutes, done on your honor), medium (half a day) or big (a day); medium and big ask for a photo with a daily code, and the photo stays on your device, never uploaded. Odds: small 55 percent, medium 35, big 10. Everyone gets 3 free spins a day, then 2 more every 6 hours after running out. Skipping adds a black hole; three black holes bring a super trouble that cannot be skipped. A star host with five moods (mystic, playful, snarky, gentle, drama) talks to you. Every finished trouble lights a star with a shape for its level (dot, four-point sparkle, five-point star, eight-point burst), and the stars draw pictures in "Your Trouble Constellation": heart, crystal ball, cat, moon, math sign, dinosaur, Big Dipper, computer, code prompt, hero, rabbit, code symbol and star; hover a star to see its trouble. Titles grow with finished troubles: Bored Stardust, Newborn Star, Apprentice Wizard (5), Interstellar Prankster (10), Lord of the Trouble Galaxy (20), Nebula Builder (50), Comet Rider (100), Keeper of the Constellations (200), Legend of the Trouble Universe (500). The pictures belong to families that take turns and grow: the simple picture, then a detailed one (the cat gets a face, the heart gets Cupid's arrow), then new members, then a group picture. The animal family adds a dog, bird and fish and ends with Animal Friends; the body family adds lungs, a brain and a hand and ends with The Body; the hero family adds a flying hero and a shield hero and ends with a Hero Team. A picture that starts on a holiday becomes a holiday guest (Christmas tree, fireworks, lantern, two hearts, mooncake, pumpkin, maple leaf, birthday cake), and finishing a super trouble summons the next hero. Pictures that come back can be smaller, elsewhere in the sky, or facing the other way. New limited-time holiday and trending troubles are added on the 10th and 25th of each month. The page dresses up for Christmas, New Year, Lunar New Year, Valentine's Day, Mid-Autumn, Halloween, Thanksgiving and birthdays, and plays original background music (speaker button to turn it off). Progress is saved in your browser. Troubles are always safe, legal, cheap and never bother strangers.`,
    zh: `麻烦公司页面（“生活太无聊？来找点麻烦！”）：四张等级卡片（小麻烦、中麻烦、大麻烦、剧情麻烦），点任何一张都进入水晶球游戏。转动水晶球领取一个麻烦：小麻烦（约 5 分钟，靠诚信）、中麻烦（半天）、大麻烦（一天）；中和大要拍照证明，照片里要有当天的暗号，照片只留在你的设备上，不会上传。概率：小 55%、中 35%、大 10%。每人每天先送 3 次，用完后每 6 小时再送 2 次。跳过会多一个黑洞，三个黑洞会转出不能跳过的超级麻烦。星际主持人有五种性格（神秘、调皮、毒舌、温柔、戏精）。每完成一个麻烦点亮一颗星，形状代表等级（圆点、四角星、五角星、八角光芒），星星会在「你的麻烦星座」里拼出图案：爱心、水晶球、猫咪、月亮、数学符号、恐龙、北斗七星、电脑、命令行、英雄、兔子、代码符号和星星；把鼠标移到星星上能看到对应的麻烦。称号随完成数升级：无聊的尘埃、新生星辰、见习魔法师（5）、星际捣蛋师（10）、麻烦银河之主（20）、星云建筑师（50）、彗星骑士（100）、星座守护者（200）、麻烦宇宙传说（500）。图案按家族轮流出现并逐步成长：先是简单版，再是精细版（猫咪有了脸，爱心多了丘比特之箭），然后是新成员，最后是合照。动物家族会加入小狗、小鸟和小鱼，最后是“动物朋友”；身体家族会加入肺、大脑和手，最后是“身体”；英雄家族会加入飞翔的英雄和持盾英雄，最后是“英雄小队”。节日里开始的新图案会变成节日来客（圣诞树、烟花、灯笼、两颗心、月饼、南瓜灯、枫叶、生日蛋糕），完成超级麻烦会召唤下一位英雄。再次出现的图案可能更小、换个位置，或者朝向另一边。每月 10 日和 25 日会加入新的节日和热门话题限时麻烦。圣诞、新年、春节、情人节、中秋、万圣节、感恩节和生日时页面会换装，还有原创背景音乐（喇叭按钮可关）。进度保存在浏览器里。所有麻烦都安全、合法、花费很少，不打扰陌生人。`,
  },
];

/**
 * The detailed cards for what the visitor is asking about: matched on their latest message,
 * or, for a follow-up like "how do I use it?", on their previous one. At most `max` cards.
 */
export function siteKnowledgeFor(userMessages: string[], language: 'en' | 'zh', max = 2): string {
  const latest = userMessages[userMessages.length - 1] ?? '';
  const previous = userMessages[userMessages.length - 2] ?? '';
  let cards = SITE_CARDS.filter((c) => c.keywords.test(latest));
  if (cards.length === 0) cards = SITE_CARDS.filter((c) => c.keywords.test(previous));
  if (cards.length === 0) return '';
  const heading =
    language === 'zh' ? '## 页面详情（回答时参考）' : '## Page details (use these to answer)';
  const body = cards
    .slice(0, max)
    .map((c) => (language === 'zh' ? c.zh : c.en))
    .join('\n\n');
  return `\n\n${heading}\n${body}`;
}
