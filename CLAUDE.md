# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev              # Start Vite dev server (localhost:3000)

# Build & Quality
npm run build            # Lint + typecheck + production build
npm run typecheck        # TypeScript type checking only
npm run lint             # ESLint check
npm run lint:fix         # ESLint with auto-fix
npm run format           # Format code with Prettier
npm run format:check     # Check formatting without writing

# Preview & Testing
npm run preview          # Preview production build locally
npx playwright test      # Run E2E tests
npm run build && npx wrangler pages dev dist  # Test Cloudflare Pages Functions locally
```

## Architecture

### Backend / Infrastructure
- Cloudflare Pages for hosting (deployed at yunwustudio.com)
- Cloudflare Pages Functions (serverless API in `functions/` directory)
- Cloudflare R2 for image storage (media served from media.yunwustudio.com)
- Cloudflare KV for metadata storage

### Key Patterns

**View State Management**: The `ViewState` enum in `types.ts` defines all page views. URL paths are mapped to views via the `viewToPath` record in `App.tsx`. Navigation uses React Router's `useNavigate`.

**Styling**: Tailwind utility classes throughout with centralized design tokens in `styles.ts` (TYPOGRAPHY, COLORS). Custom colors: `coral`, `offwhite`, `darkgray`.

**State Persistence**:
- Language preference: `localStorage`
- Splash screen shown state: `sessionStorage`

**Splash/Content Transition**: The app uses scroll/swipe gesture detection in `App.tsx` to transition between splash screen overlay and main content. Thresholds are configured in `constants.ts`.

## Dependency maintenance

- **Updates**: Dependabot (`.github/dependabot.yml`) opens grouped minor/patch PRs weekly, and `.github/workflows/dependabot-auto-merge.yml` merges them. Major versions are never auto-merged; review those by hand.
- **CI**: `.github/workflows/ci.yml` runs `npm ci && npm run build` on every PR. To make auto-merge wait for it, require the `build` check on `main` (GitHub Settings > Branches).
- **Security alerts**: run `npm audit` (add `--omit=dev` to see only what can ship to visitors). Fix with `npm audit fix`, which only touches `package-lock.json`. Never use `--force`; it can bump major versions and break the build. After fixing, run `npm run build` and open `/project-flow` (Three.js) to check it still renders.
- **Transitive dependencies** (e.g. `js-yaml` via ESLint, `fflate` via drei) are not covered by Dependabot version updates; they need "Dependabot security updates" turned on in the repo's Code security settings, or a manual `npm audit fix`.
- **Node version**: CI and `deploy.yml` use Node 22 because some dependencies (e.g. `camera-controls`) require it. Use the same locally.

## 部署
main 分支即线上。合并后自动部署，有 build 检查。

## 提交规则
判断标准：这个改动会不会进构建、会不会影响线上页面。

- 不进构建的（CLAUDE.md、README、注释、.gitignore）→ 直接提交 main
- 只改内容（文字、图片、链接）→ 直接提交 main
  - 直接提交的 JSON（如 `public/special-days.json`、手改的 `events.json`）提交前先检查一次格式：`python3 -m json.tool 文件 > /dev/null`。build 不检查 `public/` 里的文件，少一个逗号线上就坏
- 新增或删除页面、改组件或样式、动 package.json 或构建配置 → 开分支 + PR，等 build 绿了再合
- 推完把 PR 链接给我
- 大改动（新页面、一次改很多文件）前，先给我分步计划，等我确认再动手（我也可以按 Shift+Tab 进 Plan Mode）
- 一件事做完、要换新任务时，提醒我用 /clear 开新对话（对话太长会变慢）
- 工作记录只写在这个 CLAUDE.md（不另建工作日志或其他文档）：每做完一件事，在「页面」下对应页面补一两行 —— 做了什么、为什么、以后要注意什么

## 页面
- 各工具页（/math、/writing-lab 等）顶部介绍要长得一样：一段文字、同样大小和灰色、重点词用珊瑚色粗体，不要再加一行小字。改完和 /math 截图对比。样式在各页面自己的 HTML 里（不在 TSX 或 `styles.ts`）：照抄 `public/math-drill/index.html` 的 `.intro` CSS
- /math — 数学反应速度测试，单文件，无依赖（`public/math-drill/index.html`，由 `components/MathDrill.tsx` 用 iframe 嵌入）
  - 题库写在页面代码里（各 `xxxBank()`），不会自动更新，也**不做自动加题**（错的答案会让人记错）。加题/改题：写进对应 bank，跑 `npx playwright test tests/math-answers.spec.ts`（自动重算能算的答案），并把页面上的「题库更新于」日期（`updated:` 文案）改成当月；走分支 + PR
  - 记录只存在访客自己的浏览器（`mathdrill.v1`），网站不收集任何答题数据；「按类别看」、下载记录、相关题（同一组数）、下一步建议都只用本地记录
  - Mac 上每学期前提醒检查课程内容：`~/Library/LaunchAgents/com.yunwustudio.math-quarter-reminder.plist`（12/28、3/23、6/15、9/14 10:00，只弹提示，不改任何东西）
- /writing-lab — 写作练习，两个独立页面（`public/writing-lab-app/index.html` 和 `awl.html`，由 `components/WritingLab.tsx` 用 iframe 嵌入）。文件夹名不能和页面路径相同，否则直接打开 /writing-lab 会进到文件夹，不是网站页面
  - 连接词（`#connect`，在错题本和单词之间）：8 组按用途分 + 常见错误表。「今日题目」卡每天从表里不同的两组各挑一个词（读的是表里 `td.cw`，只有这一份词表，改表就行）。页面用美式拼写
  - AWL 单词页（`awl.html`）：全部 570 词分 10 组（标签 1–10）。第 1 组写在页面里，2–10 组在 `awl-words.json`（打开第 2 组以后才下载，约 15 KB）。词表固定不变（Coxhead 2000），不用更新；词和组号对照过 EAP Foundation 和昆士兰大学 PDF 两个来源，词族只用官方词族里的词形。进度每组一个 key：`awl1.local` … `awl10.local`，当前组 `awl.sublist`（数字或 `mine`）。`tests/awl-words.spec.ts` 检查数量和不重复，也测「我的词」
  - 「我的词」（AWL 页最后一个标签「Mine / 我的」）：访客自己加课外学到的词 —— 词、意思相近的词、有什么不同（近义词常常不完全一样，所以要写区别），也能标在练/拿下、修改、删除。会标出哪些是 AWL 词、在第几组（美式拼写也认得，如 analyze → analyse）。只存在访客浏览器 `mywords.v1`，网站不收集；「下载我的词 / 载入我的词」是备份和换设备用的 .json 文件
  - 网站不自动解释新词（AI 可能错、要把词发到外部、要花钱；自己写区别才记得住）。每张卡和「新词」框旁有两个链接，点了才打开新分页：「查词典」→ Cambridge（中文页面用英汉版，英文页面用英英版）、「比较近义词」→ Merriam-Webster（很多词有 Choose the Right Synonym 段）。Merriam-Webster 挡自动检查（403），要人在浏览器里点开确认
  - 注意：点某张卡的状态按钮会重画所有卡，之前先 `flush()` 保存所有卡上刚打的句子（以前会丢）
  - 「今日题目」卡：按日期自动换题，不用更新。星期决定类别（日 回顾、一 学校、二 想一想、三 新闻话题、四 讲清楚、五 讲故事、六 历史），周数决定是哪一题（每类约 16 题，约 4 个月一轮）。题库在页面代码的 `KINDS`；新闻和「历史上的今天」靠链接到每天更新的网站，页面本身不抓新闻。什么都不存
- /design 页卡片的图都在 R2：`photography` 桶 `public/design/`，文件名＝「标题 类型.扩展名」（如 `Math Web.gif`），`Design.tsx` 按 title/type/imageType 自动拼网址。换图：在 Cloudflare 后台上传同名文件，代码不用改；换扩展名才要改 `imageType`。Trouble Maker、Math、Eye Care、Let's Game 四张是屏幕录像动图（各约 0.7–2.8 MB）。`link: null` 的卡点了不打开东西；CGH 卡以前链接到自己的大图，没必要，已改成 null。图最好正好 16:10（如 1280×800），不然会被裁：太宽裁两边、太高裁下面；海报类太高的图可以两边用自己背景模糊补宽（`Other Poster.jpg` 就是这样做的）
  - 录像转动图（`/design` 卡片）：512 宽、每秒 10 格、全片共用一套 256 色。颜色多的画面（如游戏）要从多帧取色、用 octree 取法，不然亮色（黄按钮、绿水管）会变灰；每帧各自取色颜色最准但文件会大好几倍（17 MB）
- 时间到提示音：/writing-lab 和 /eye-care 共用同一个提示音 `public/shared/chime.js`（代码现场生成，没有音频文件）；🔊/🔇 各自记住（`writinglab.tone`、`eyecare.tone`）
- /trouble-maker — 麻烦公司（Trouble Maker），React 页面 `components/TroubleMaker.tsx`，四张等级卡片，中英双语。点任何一张都进入游戏 `public/trouble-maker-app/index.html`（水晶球，claude.ai artifact「麻烦公司 原型」的独立版，中英双语，跟网站同一个 localStorage `language`）。规则：每天 3 次，用完后每 6 小时再送 2 次；进度存在访客浏览器 `trouble-v1`。背景音乐是页面用代码现场生成的原创曲子（没有音乐文件），🔊/🔇 开关记在 `trouble-music`。「你的麻烦星座」：完成的麻烦一颗颗点亮图案。图案按家族轮流出现（身体、魔法、动物、天空、数学、恐龙、北斗、科技、命令行、英雄、兔子、代码、星星），每个家族逐步成长：简单版 → 精细版 → 新成员 → 合照（如动物朋友、身体、英雄小队）。节日开始新图案时会换成节日图案（圣诞树、烟花、灯笼、两颗心、月饼、南瓜灯、枫叶、生日蛋糕）；完成超级麻烦会召唤下一位英雄。再次出现的图案大小、位置、朝向会变。每个玩家的图案顺序存在 `trouble-v1` 的 `seq`。图案定义在游戏页的 `def(...)` / `FAMILIES`。不要用有版权的角色（例如复仇者联盟）当图案。节日和生日主题按日期自动切换，生日和农历日期在 `public/special-days.json`（Let's Game 也用这个文件）。
  - 看有多少人玩：Cloudflare 后台 → Web Analytics，按路径 `/trouble-maker-app/` 看 Visits（2026-12-10 打开，之前的没有数据）。全站都统计，不用 cookie，由 Cloudflare 自动加脚本，代码里没有。数的是「打开游戏的次数」，不是准确人数，也不知道有没有玩完
  - 限时麻烦在 `public/trouble-maker-app/events.json`（每条：id、lv s/m/b、ev/ev_en 活动名、text/text_en 任务、from/to 日期 YYYY-MM-DD）。每周定时任务只往里**新增**，不改不删；属于内容改动，可直接提交 main
  - 每周一 14:17 Mac 上的定时任务（`com.yunwustudio.trouble-maker-weekly`，脚本在 `~/Library/Application Support/trouble-maker-monthly/`）加**下一周**的 4–6 条，id `auto-YYYY-Www-NN`。2026-12-13 起取代每月 10 日、25 日两次；为了让我能先看、出错少，改成：写完由第二个 Claude 查事实、安全、好不好玩，改小错、删坏的（剩不到 2 条就整周不更新）；下周一才给玩家看。之后 Mac 弹通知、浏览器打开清单页，每周一页存在 `~/Documents/Trouble Maker new troubles`
  - 我说「删掉某条」时：只删还没开始（from 在今天之后）的那条，直接改 events.json 提交 main。这是「不改不删」唯一的例外
  - Mac 关机那天会跳过；Claude 登录过期也会失败（通知会说「没有更新」），用 `claude setup-token` 给定时任务一个长期登录
  - /design 页第一张卡就是 Trouble Maker（`components/Design.tsx` 的 `projects`，最新的放最前），图是 R2 的 `Trouble Maker Web.gif`
  - /design 卡片里的图：只有长图（高 ÷ 宽 > 1.2，整页截图）会上下滚动，其他图（含 gif）铺满小屏幕、不动 —— 短图滚动会滑出屏幕、很怪。判断在 `Design.tsx` 的 `LONG_PICTURE_RATIO`，图载入后自动量，不用每张标。长图滚到底刚好停在图的底边（`src/index.css` 的 `laptop-scroll` 用 `100cqh` = 小屏幕高度；以前写死 100px，滚过头、下半截白）
