# 职业雷达 · DTC 站点运营

以岗位为中心的出海职业情报站：把行业信号翻译成「对我岗位意味着什么 + 我这周该做什么」。当前上线岗位为 **独立站 DTC 站点运营**，架构支持按岗位数据包切换（内附 1 个示例数据包：亚马逊平台运营）。

零构建纯静态站点（HTML + CSS + 原生 JS），无需 Node / Python，手机与电脑浏览器直接打开或由 GitHub Pages 托管。

## 页面结构

| 入口 | 内容 |
|---|---|
| 变化 | 行业事件卡片（事实 + 信源分层 + 可信度 + 对你的岗位的影响 + 建议动作）、筛选（全部 / 与我相关 / 已证实 / 第三方估算 / 弱信号）、同类目关注列表、待审候选信号（自动抓取的原始条目，人工审核后才升级为正式事件） |
| 岗位 | 核心任务画像（AI 暴露类型：替代 / 压缩 / 增强 / 新增、可自动化度）、指标与工具、招聘趋势与四因子前景、JD 变化、AI Skill 逐条四段式解析（输入 → 工作流 → 产出 → 人的角色） |
| 路径 | 转岗 / 晋升路径（技能相邻度匹配、可迁移技能、缺口、3–6 个月计划、可验证产出物） |
| 行动 | 每周 / 每月行动清单（勾选持久化）、自定义行动、自动沉淀的简历 / 作品集素材 |
| 档案 | 基本设定、关注主题与公司、任务自评（实时计算个人 AI 暴露度）、数据与方法说明 |

## 本地打开

- 电脑：直接双击 `index.html`。
- 手机（同一 Wi-Fi）：双击 `start-local.bat`，按窗口提示在手机浏览器输入 `http://<电脑局域网IP>:8080/`。若 Windows 防火墙弹窗请选择“允许”。
- 无需安装任何依赖。

## 目录

```
index.html                 页面骨架（引入数据脚本与 app.js）
assets/styles.css          移动端优先样式
assets/app.js              渲染与交互（localStorage 持久化档案 / 勾选 / 自定义行动）
data/registry.js           岗位注册表、信号容器
data/occupations/*.js      岗位数据包（每个岗位一个文件）
data/signals.js            行业事件与关注列表（跨岗位共享，按 occupations 字段过滤；人工审核后的正式数据）
data/candidates.js         待审候选信号（由 scripts/collect-signals.mjs 自动生成，勿手改）
scripts/sources.mjs        采集源查询词、关注公司、主题规则、噪音过滤词（增删改只动这里）
scripts/collect-signals.mjs 抓取 RSS + 巨潮资讯公告 → 去重分类 → 写入 candidates.js
scripts/state/candidates.json 采集状态（已见 id 与待审条目，自动提交）
.github/workflows/refresh-signals.yml 每日抓取候选 + 每月招聘复核提醒
.github/hiring-review-checklist.md 每月复核 issue 的正文模板
scripts/start-local.ps1    局域网静态服务器（PowerShell TcpListener）
start-local.bat            一键启动本地预览
```

## 内容如何刷新（自动抓取 + 人工审核）

| 内容 | 更新方式 | 频率 |
|---|---|---|
| 行业事件 `data/signals.js` | 人工审核后写入（补 summary、verification、impacts） | 随审核 |
| 待审候选 `data/candidates.js` | GitHub Actions 自动抓取并 commit，只进入「变化」页底部「待审候选」区 | 每天 08:30（北京时间） |
| 招聘趋势 `trend.*` | 各招聘平台有登录墙与反爬，不自动抓取；每月 1 日 Workflow 自动开 issue 提醒人工复核 | 每月 |
| 个人档案 / 自评 / 行动勾选 | 浏览器 localStorage | 实时 |

- 抓取源：Google News（跨境电商 / 独立站 DTC / 关注公司 / 电商 AI / 全球 DTC）、Bing News、巨潮资讯 A 股关注公司官方公告。查询词、公司名单、主题规则、噪音过滤词都在 `scripts/sources.mjs`。
- 自动抓取结果带「待审 / 未审核」标记，**不会**进入正式信号和「与我相关」统计；在「变化」页底部展开待审区，点开原文核对后，把值得保留的条目交给 AI 助手写入 `data/signals.js`（或自行编辑），写入后采集脚本会按标题相似度去重。
- 也可在仓库 Actions 页手动触发：`职业雷达 · 信号刷新` → Run workflow → 选 `daily` 或 `monthly`。
- 改动 `scripts/**` 或工作流文件时，推送会自动跑一次候选采集作为自检（仅这些路径触发，日常改站点内容不会触发）。
- GitHub 会在仓库 60 天无提交后暂停定时工作流；每日自动提交会持续刷新活跃状态，无需额外操作。

## 新增一个岗位数据包

1. 复制 `data/occupations/amazon-platform-operator.js` 为 `data/occupations/<your-job-id>.js`，修改 `window.RadarStore["<your-job-id>"] = { ... }`，字段包含：
   `name / shortName / tagline / summary / metrics / tools / tasks / trend / aiSkills / paths / actions`。
2. 在 `index.html` 中加一行 `<script src="data/occupations/<your-job-id>.js"></script>`（放在 `registry.js` 之后、`signals.js` 之前）。
3. 在 `data/registry.js` 的 `occupations` 数组中加入 `<your-job-id>`。
4. 在 `data/signals.js` 给需要展示的事件 `occupations` 字段加上该 id，并在 `impacts` 中补充该岗位的解读。

切换岗位后，五个页面会全部按新数据包重新渲染。

## 数据口径与声明

- 信源分层：一手披露（公告 / 财报 / 官方数据）> 权威转引（媒体 / 行业报告 / 招聘平台公开数据）> 弱信号（自媒体转引 / 社媒讨论）。
- 招聘数据为公开报道二次转引（职友集、前程无忧 51job、行业媒体），非官方统计，仅用于判断方向。
- 第三方估算（如 ECDB 对 CUPSHE 的规模估算）与社媒传闻均已单独标注。
- AI 暴露度为任务级估算，不构成精确替代预测；本工具不构成薪酬、录用或投资建议。
- 档案与行动数据只保存在本机浏览器 localStorage。

## 部署

推送到 GitHub 后，在仓库 Settings → Pages 选择 `main` 分支根目录，即可通过 `https://<用户名>.github.io/career-radar/` 访问。
