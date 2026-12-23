window.RadarStore["dtc-site-operator"] = {
  id: "dtc-site-operator",
  name: "独立站 DTC 站点运营",
  shortName: "DTC 站点运营",
  status: "live",
  statusLabel: "主数据包",
  tagline: "以站内购物流链路为中心，对网站经营与转化结果负责",
  summary: "负责品牌独立站的活动营销策划、购物流链路巡查、CRO 与体验优化、售后合规本地化、海外仓上线部署与促销前台交互升级。岗位价值不在“上架发券”，而在把流量变成可复购的用户资产。",
  updatedAt: "2026-12-23",
  themes: ["岗位收缩", "招聘门槛", "AI 技能", "独立站模式", "财报与经营", "竞品动态"],

  metrics: ["Sessions", "加购率", "CVR", "AOV", "弃购率", "CAC", "ROAS", "MER", "退货率", "复购率", "贡献毛利", "LCP 加载"],
  tools: ["Shopify", "GA4", "Search Console", "Klaviyo / Shopify Email", "Hotjar / Clarity", "Looker Studio", "Shopify Flow", "A/B 测试工具", "Shopify Markets", "ERP / 海外仓系统"],

  tasks: [
    {
      id: "campaign", name: "活动营销策划（站内促销 / 节点活动）", freq: "高", automation: 3, exposure: "压缩",
      desc: "根据销售目标与海外节点策划站内促销、专题页与折扣玩法，联动设计、内容、投放落地。",
      aiNote: "方案初稿、多语言文案、活动配置可由 AI 快速生成，纯策划执行被压缩；价值上移到目标拆解、玩法组合与效果判断。",
      tags: ["活动策划", "促销机制"]
    },
    {
      id: "funnel", name: "购物流链路巡查（PDP → 加购 → 结算 → 支付）", freq: "高", automation: 3, exposure: "增强",
      desc: "定期巡查全链路页面与流程，发现断点、报错与体验损耗，推动修复与优化。",
      aiNote: "AI 可以自动扫漏斗异常、生成归因假设与巡检报告；人负责判断优先级、跨团队推动修复。",
      tags: ["链路巡检", "漏斗分析"]
    },
    {
      id: "cro", name: "CRO 与 A/B 实验", freq: "中", automation: 2, exposure: "增强",
      desc: "基于数据提出转化假设，设计并复盘 A/B 实验，持续提升页面与流程转化率。",
      aiNote: "AI 能列假设、写变体文案与布局草稿；实验设计、样本量判断、上线决策与复盘仍由人负责。",
      tags: ["CRO", "实验"]
    },
    {
      id: "ui", name: "站内促销前台交互 / UI 优化", freq: "中", automation: 3, exposure: "压缩",
      desc: "优化首页、PDP、购物车、促销模块的交互与视觉呈现，提升信息传达与操作效率。",
      aiNote: "AI 生成原型、页面模块与文案变体的速度已超过设计排期；审美判断、品牌一致性与前端验收成为人的核心工作。",
      tags: ["体验优化", "UI"]
    },
    {
      id: "aftersales", name: "售后体验与合规本地化", freq: "中", automation: 1, exposure: "增强",
      desc: "基于当地合规与本土习惯优化退换货政策、售后页、客服 SOP 与配送承诺。",
      aiNote: "政策检索、多语言翻译、SOP 起草被 AI 增强；合规风险判断与跨部门落地难替代。",
      tags: ["售后体验", "合规本地化"]
    },
    {
      id: "fulfillment", name: "海外仓搭建上线与站内部署", freq: "中", automation: 2, exposure: "增强",
      desc: "推进品牌海外仓上线，在站内完成运费规则、时效展示、库存同步与履约配置。",
      aiNote: "AI 可辅助方案比选、库存预测与文档产出；供应商协调、上线验收与异常处理仍靠人。",
      tags: ["海外仓", "履约"]
    },
    {
      id: "analytics", name: "站内数据分析与复盘", freq: "高", automation: 4, exposure: "压缩",
      desc: "用 GA4 / Shopify 数据监控销售、流量、转化、客单价与单品表现，定位问题并输出复盘。",
      aiNote: "日报、周报、指标异动归因高度自动化；竞争力转向“问对问题”和“把结论变成动作”。",
      tags: ["数据分析", "复盘"]
    },
    {
      id: "research", name: "竞品与本土市场调研", freq: "中", automation: 4, exposure: "压缩",
      desc: "拆解海外 DTC 竞品的选品、定价、页面、促销玩法与用户评价，反哺自身站点。",
      aiNote: "信息收集、评论聚类、竞品页面拆解已被 AI 大幅压缩；差异化在洞察与取舍。",
      tags: ["竞品调研", "本土市场"]
    },
    {
      id: "project", name: "跨部门项目推进（设计 / 开发 / 投放 / 供应链）", freq: "高", automation: 1, exposure: "增强",
      desc: "对齐目标、拆解里程碑、推进跨团队协作并管理风险。",
      aiNote: "AI 承担会议纪要、文档与进度同步；信任、博弈与优先级协调不可替代，是转向管理/项目岗的核心资产。",
      tags: ["项目管理", "协作"]
    },
    {
      id: "geo", name: "AI 搜索 / 购物入口适配（GEO）", freq: "低", automation: 1, exposure: "新增",
      desc: "让品牌站点与商品内容更容易被 AI 助手、AI 购物入口检索和引用。",
      aiNote: "新出现的任务：结构化内容、品牌事实一致性、AI 可见性监测，目前没有成熟标准，先行者有红利。",
      tags: ["GEO", "AI 可见性"]
    }
  ],

  trend: {
    summary: "岗位总量在收缩、门槛在抬升、薪酬在分化：只会执行的部分被压缩，能对转化与利润负责的复合型运营更值钱。",
    signals: [
      { label: "亚马逊平台运营职位量", change: -13, raw: "16,527 个", period: "2026 年同比", source: "职友集数据，转引自 AMZ123", url: "https://m.amz123.com/b/HQcBUtnk" },
      { label: "跨境电商运营职位量", change: -3, raw: "整体招聘职位量", period: "2026 年 7 月同比", source: "从业者统计帖（自媒体），口径未披露", url: "https://m.toutiao.com/article/7714977450677109284/" },
      { label: "跨境电商美工招聘量", change: -25, raw: "深圳降幅达 45%", period: "2026 年同比", source: "职友集数据，转引自 AMZ123", url: "https://m.amz123.com/b/HQcBUtnk" }
    ],
    outlook: [
      { label: "招聘需求量", state: "下降", tone: "down", note: "平台运营职位量 −13%，跨境电商运营 −3%；但跨境电商运营仍在前程无忧 2026Q3 电商十大热招职能之列。" },
      { label: "招聘门槛", state: "上升", tone: "up", note: "学历要求从“大专最多”变为“本科最多”；“用 AI 做过什么”成面试必问；全链路经营经验优先。" },
      { label: "薪酬水平", state: "分化", tone: "flat", note: "基础执行岗薪酬增长乏力；算法、数据分析、跨境电商运营等复合型岗位持续走俏。" },
      { label: "AI 暴露度", state: "中高", tone: "warn", note: "文案、报表、竞品收集、客服等标准化任务被压缩；CRO 判断、合规本地化、跨部门推进难替代。" }
    ],
    jdChanges: {
      up: [
        { text: "本科及以上成为基础门槛（安克创新、追觅、传音等头部企业已提高要求）", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" },
        { text: "“用 AI 做过什么”成为面试必问题，期待用于投放、数据分析等全流程", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" },
        { text: "能沿漏斗定位问题，并把提升 AOV / CVR 的想法拆成“测试 → 上线 → 判断 → 复盘”", source: "独立站运营 JD 示例（JJC）", url: "https://www.job5156.com/shenzhen/job_MtIszBWDdi4GDPHnE18INg" },
        { text: "GA4 / 数据工具、CRM 自动化（Klaviyo 等）、A/B 测试、用户分层能力", source: "51job 独立站运营 JD 与猎头观察", url: "https://jobs.51job.com/hj32012083/" }
      ],
      down: [
        { text: "只会修图套版的视觉执行（岗位量 −25%，部分并入运营岗）", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" },
        { text: "只会铺货、上架、发券的纯执行型运营（头部大卖营销岗持续收缩）", source: "跨境运营岗没消失，消失的是只会铺货的那个人", url: "https://m.toutiao.com/article/7714977450677109284/" },
        { text: "用“懂亚马逊运营”套独立站岗位的旧画像（猎头总结的高频踩坑）", source: "尚贤达猎头 2026-09-17", url: "https://baijiahao.baidu.com/s?id=1876565853665042091" }
      ]
    },
    methodology: "招聘信号来自公开报道与第三方监测的二次转引，非官方统计；不同平台口径（职位量 vs 招聘占比）不可直接相加。用途是判断方向，不用于精确预测。"
  },

  aiSkills: [
    {
      id: "skill-copy", name: "商品文案与活动页生成 Skill", maturity: "已落地",
      desc: "把 SKU 卖点、历史高转化文案与本地化规范打包成可复用能力，批量产出多语言商品描述与活动页面草稿。",
      input: "SKU 卖点表、历史高转化文案、目标市场语言与合规禁用词",
      workflow: "按模板生成多版本标题 / 描述 / 广告语与页面模块草稿 → 人工审校与本地化 → 上线做 A/B 测试 → 结果回写为新的范例",
      output: "多语言 PDP 文案、活动页模块草稿、多版本标题",
      humanRole: "审校者 + 实验设计者（把关本地化语气、合规与品牌一致性）",
      impact: ["文案执行被替代", "活动策划与 UI 压缩", "CRO 被增强"],
      occupationImpact: "对 DTC 站点运营：写文案、拼活动页的工时被压缩，价值转移到“提假设 → 设计实验 → 判断结果”。",
      sourceName: "AMZ123（AI 已成跨境招聘必问项）", sourceUrl: "https://m.amz123.com/b/HQcBUtnk"
    },
    {
      id: "skill-funnel", name: "漏斗巡检与归因报告 Skill", maturity: "已落地",
      desc: "自动读取 GA4 / Shopify 数据，扫描 Sessions → 加购 → 结算 → 支付各层异常，生成日报与归因假设清单。",
      input: "GA4 / Shopify 导出数据、历史同期基准、活动日历",
      workflow: "按漏斗分层对比基准 → 标出异常断点 → 生成可能原因与待验证假设 → 人工确认优先级并派发修复",
      output: "漏斗日报 / 周报、异常清单、归因假设",
      humanRole: "问题定义者 + 优先级判断者（AI 给候选，人做取舍和推动）",
      impact: ["数据分析与报表被压缩", "购物流链路巡查被增强"],
      occupationImpact: "对 DTC 站点运营：日常巡店和报表工时下降，留出时间做真正影响转化的实验与跨团队推进。",
      sourceName: "行业观察（AI 自动监控店铺数据、调整活动）", sourceUrl: "https://www.toutiao.com/a7721651404817613352/"
    },
    {
      id: "skill-voice", name: "评论与用户声音洞察 Skill", maturity: "已落地",
      desc: "把商品评论、退货原因、客服工单聚类成主题与情绪，提炼高频问题，反哺选品、页面与售后。",
      input: "评论导出、退货原因、客服工单、竞品评论区",
      workflow: "清洗与聚类 → 标注主题 / 情绪 / 场景 → 输出问题排行与原文引用 → 人工转化为页面或售后改进行动",
      output: "用户声音洞察报告、退货原因排行、页面优化建议",
      humanRole: "洞察转化为动作的人（决定改哪个页面、哪条政策、哪个 SKU）",
      impact: ["竞品调研与评论分析被压缩", "售后体验被增强"],
      occupationImpact: "对 DTC 站点运营：调研时间大幅缩短，但需要更强的“从洞察到实验”的落地能力。",
      sourceName: "AI 电商运营效率案例（评论词云 / 竞品优劣）", sourceUrl: "https://m.toutiao.com/w/1878106912242700/"
    },
    {
      id: "skill-cs", name: "客服自动回复与售后 SOP Skill", maturity: "已落地",
      desc: "结合订单状态、物流信息与售后政策库，自动生成多语种回复与退换货引导。",
      input: "订单 / 物流状态、退换货政策库、历史工单话术",
      workflow: "识别意图 → 匹配政策与订单状态 → 生成回复或自助引导 → 例外与争议升级给人工兜底",
      output: "多语种自动回复、售后自助引导、SOP 草案",
      humanRole: "例外处理者 + 合规兜底者（政策解释权与客诉升级仍在人）",
      impact: ["基础客服执行被替代", "售后合规判断被增强"],
      occupationImpact: "对 DTC 站点运营：售后页与 SOP 的“起草”变快，懂当地合规与本土习惯的人更值钱。",
      sourceName: "Agent 技能生态观察（自动运营店铺：上架、调价、客服回复）", sourceUrl: "https://www.hke123.com/nxkc/c_detail.asp?id=64683"
    },
    {
      id: "skill-cro", name: "CRO 实验生成 Skill", maturity: "已落地",
      desc: "输入当前页面结构与目标指标，自动提出转化假设并生成文案 / 布局变体草稿。",
      input: "目标页面 URL / 截图、当前转化数据、目标指标（CVR / AOV）",
      workflow: "识别页面阻力点 → 生成假设清单 → 产出变体文案与布局建议 → 人确定样本量与实验设计 → 上线验证",
      output: "假设清单、页面变体草稿、实验方案初稿",
      humanRole: "实验负责人（决定测什么、测多久、如何判断）",
      impact: ["CRO 被增强", "UI 执行被压缩"],
      occupationImpact: "对 DTC 站点运营：这是从“执行者”转向“操盘手”的关键杠杆——实验数量与质量会比以前高一个量级。",
      sourceName: "薪资报告中的复合型岗位信号（分析 + 实验能力走俏）", sourceUrl: "https://wap.eastmoney.com/a/202610223904557912.html"
    },
    {
      id: "skill-geo", name: "AI 搜索可见性（GEO）审计 Skill", maturity: "试验中",
      desc: "检测品牌站点内容被 AI 助手 / AI 购物入口引用的情况，给出结构化内容与事实一致性建议。",
      input: "品牌站核心页面、品类关键词、竞品站点",
      workflow: "模拟用户提问 → 记录 AI 回答引用来源 → 找出未被引用的内容缺口 → 生成结构化内容改写建议",
      output: "GEO 审计报告、内容缺口清单、页面改写建议",
      humanRole: "新任务的先行者（目前无成熟标准，谁先跑出方法谁有红利）",
      impact: ["新增任务", "内容与 SEO 协作方式改变"],
      occupationImpact: "对 DTC 站点运营：这是一个还在形成中的新职责，尽早纳入自己的作品集，是差异化筹码。",
      sourceName: "行业报告（AI 购物入口适配成为 DTC 新增长路径）", sourceUrl: "https://www.uweb.net.cn/zhishiku/dianshangchuhaidulizhan/39972.html"
    }
  ],

  paths: [
    {
      id: "path-owner", name: "独立站负责人 / DTC 操盘手", fit: 78,
      summary: "从“管链路”升级为“管经营”：对一个站点或品类的增长与利润负责。",
      transferable: ["全链路转化经验", "活动策划与促销机制", "CRO 与 A/B 实验", "海外仓与履约落地", "跨部门项目推进"],
      gaps: ["投放预算与 ROAS 管理", "贡献毛利 / P&L 口径", "选品与供应链判断", "团队管理与带教"],
      plan: [
        { period: "1–3 个月", items: ["补齐贡献毛利与 MER 口径，能独立拆一张站点 P&L 简表", "主导一次大促或专题活动，从目标拆解到复盘闭环"] },
        { period: "4–6 个月", items: ["主动申请带一个小品类或单一市场的经营指标", "把一次实验项目写成可复用的复盘模板"] }
      ],
      proof: ["一份站点增长复盘（背景 / 指标 / 实验 / 结果 / 归因）", "一张可对外讲的站点经营看板"],
      targetHint: "同公司晋升或同品类 DTC 品牌站点负责人"
    },
    {
      id: "path-growth", name: "品牌增长 / 投放运营", fit: 66,
      summary: "把站内承接能力与投放结合起来，离流量和预算更近。",
      transferable: ["数据与漏斗分析", "落地页与承接体验", "促销玩法设计", "竞品与市场调研"],
      gaps: ["Meta / Google 广告账户实操", "素材与渠道策略", "归因模型与预算分配"],
      plan: [
        { period: "1–3 个月", items: ["完成广告基础认证，拆解 3 个在投素材", "记录自己站点的投放 → 落地页承接数据链路"] },
        { period: "4–6 个月", items: ["申请参与一次小预算投放测试，做投放 + 承接联动实验"] }
      ],
      proof: ["一份“投放 + 落地页”联动实验报告（CAC / ROAS / CVR 变化）"],
      targetHint: "DTC 品牌增长团队或出海投放岗"
    },
    {
      id: "path-crm", name: "CRM 与生命周期运营", fit: 64,
      summary: "聚焦用户资产：用分层、自动化与复购提升 LTV，与 CRO 能力天然相邻。",
      transferable: ["用户数据与漏斗分析", "促销与会员机制", "售后体验优化", "多语言内容判断"],
      gaps: ["用户分层与生命周期模型", "EDM / 自动化流搭建（Klaviyo）", "复购与留存指标口径"],
      plan: [
        { period: "1–3 个月", items: ["梳理现有 Welcome / 弃购 / 购后自动化流并补一版优化方案", "建立复购率与留存的基础看板"] },
        { period: "4–6 个月", items: ["上线一条新的自动化流，记录打开率与转化提升"] }
      ],
      proof: ["一套自动化流设计 + 上线前后数据对比"],
      targetHint: "DTC 品牌 CRM / 私域运营岗"
    },
    {
      id: "path-pm", name: "出海品牌 运营项目 / 产品运营（项目管理方向）", fit: 70,
      summary: "把跨部门推进、海外仓上线、合规本地化沉淀成项目管理能力，走向出海硬件 / 消费品牌。",
      transferable: ["跨部门项目推进", "海外仓上线与履约配置", "售后合规本地化", "需求文档与验收", "英文资料阅读"],
      gaps: ["硬件产品与供应链基础", "项目管理办法（里程碑 / 风险 / 干系人）", "英文商务沟通与汇报", "行业知识（如储能 / 机器人 / 消费硬件）"],
      plan: [
        { period: "1–3 个月", items: ["系统学一遍项目管理基础（范围 / 进度 / 风险 / 干系人）", "把海外仓上线项目整理成带里程碑与风险的案例"] },
        { period: "4–6 个月", items: ["选 1 个目标出海硬件赛道，做一份市场与用户研究小报告", "用现岗位主动接一个跨部门项目，形成可讲的 PM 故事"] }
      ],
      proof: ["海外仓上线项目复盘（目标 / 节点 / 问题 / 结果）", "一份目标赛道的市场研究小报告", "标准化需求文档样例"],
      targetHint: "储能 / 机器人 / 消费硬件等出海品牌的项目管理、运营对接岗"
    }
  ],

  actions: [
    { id: "act-self-assess", when: "本周", title: "完成一次「任务 AI 暴露度」自评", why: "先知道自己哪些任务在被压缩、哪些在被增强，后面的学习才有优先级。", effort: "30 分钟", output: "个人风险雷达截图", tags: ["AI 暴露度"], resume: "能够基于任务级评估识别岗位 AI 暴露度并制定能力升级路径" },
    { id: "act-funnel-snapshot", when: "本周", title: "给当前站点做一次购物流漏斗快照", why: "漏斗断点是 CRO 与链路巡查的起点，也是面试里最能证明“真正经营过一个站”的素材。", effort: "1 小时", output: "一页漏斗记录（含 1 个可实验断点）", tags: ["CRO", "漏斗分析"], resume: "定期巡查站内购物流漏斗并定位可实验的转化断点" },
    { id: "act-ai-workflow", when: "本周", title: "把 1 条 AI Skill 接进日常工作流并记录前后对比", why: "招聘已把“用 AI 做过什么”变成必问题，需要拿得出具体流程和效果。", effort: "2 小时", output: "工作流改造前后耗时 / 质量对比", tags: ["AI 技能"], resume: "将 AI 工作流引入站点运营流程，并量化效率与质量变化" },
    { id: "act-cro-proposal", when: "本月", title: "写一份 CRO 实验提案并申请上线", why: "实验能力是从执行者转向操盘手的分水岭，也是晋升与转岗最硬的证据。", effort: "半天", output: "实验提案（假设 / 变量 / 样本量 / 成功指标）", tags: ["CRO", "实验"], resume: "独立设计并推动站内 CRO 实验，形成“假设—上线—复盘”闭环" },
    { id: "act-path-choice", when: "本月", title: "选定 1 个目标方向，对照缺口表勾出 2 项补课任务", why: "路径要收窄才可执行；先选一条主线，避免同时补四门课。", effort: "45 分钟", output: "个人发展方向与 2 项季度补课任务", tags: ["职业路径"], resume: "基于技能相邻度制定个人发展方向与季度学习计划" },
    { id: "act-portfolio", when: "本月", title: "整理一份「独立站运营成果作品集」", why: "简历之外，一份指标 + 动作 + 证据的作品集，是跨公司、跨行业转岗时最有说服力的材料。", effort: "2 小时", output: "作品集草稿（指标变化 + 你的动作 + 证据链接）", tags: ["作品集", "履历"], resume: "沉淀站点运营成果作品集（指标变化、关键动作与数据证据）" }
  ]
};
