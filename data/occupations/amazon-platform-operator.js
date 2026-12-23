window.RadarStore["amazon-platform-operator"] = {
  id: "amazon-platform-operator",
  name: "亚马逊平台运营",
  shortName: "平台运营",
  status: "demo",
  statusLabel: "示例数据包",
  tagline: "以 Listing、广告与库存周转驱动平台店铺增长",
  summary: "负责亚马逊店铺的商品上架与 Listing 优化、站内广告投放、库存与补货计划、评论与账号健康。该数据包用于演示多岗位切换架构，内容为初版，可按真实岗位继续补充。",
  updatedAt: "2026-12-23",
  themes: ["岗位收缩", "招聘门槛", "AI 技能", "财报与经营", "竞品动态"],

  metrics: ["GMV", "CVR", "ACOS / TACOS", "ROAS", "自然流量占比", "库存周转", "断货率", "退货率", "账号健康分"],
  tools: ["Seller Central", "广告后台", "Helium10 / Jungle Scout", "Excel / BI", "FBA / 海外仓 ERP", "评论管理工具"],

  tasks: [
    {
      id: "listing", name: "选品与 Listing 优化", freq: "高", automation: 4, exposure: "压缩",
      desc: "关键词调研、标题五点描述、A+ 页面与主图优化。",
      aiNote: "关键词整理、标题五点、A+ 文案与图片素材生成高度自动化；人选词策略与差异化卖点。",
      tags: ["Listing", "关键词"]
    },
    {
      id: "ads", name: "广告投放与调价", freq: "高", automation: 4, exposure: "压缩",
      desc: "广告活动搭建、预算与竞价调整、否定词管理、ACOS / TACOS 控制。",
      aiNote: "预算调价、否定词与报表归因可由工具自动完成；人负责目标与结构策略、异常判断。",
      tags: ["广告投放", "ROAS"]
    },
    {
      id: "inventory", name: "库存与补货计划", freq: "高", automation: 3, exposure: "增强",
      desc: "根据销量与时效制定补货计划，平衡断货与滞销。",
      aiNote: "AI 可做销量预测与补货建议；供应商沟通、头程安排与异常处理仍靠人。",
      tags: ["库存", "供应链"]
    },
    {
      id: "reviews", name: "评论与客服管理", freq: "中", automation: 4, exposure: "替代",
      desc: "回复买家消息、处理差评与退换货、维护评分。",
      aiNote: "多语种回复与差评分类可被自动化；人处理争议与账号风险升级。",
      tags: ["评论", "客服"]
    },
    {
      id: "promo", name: "站内活动与促销报名", freq: "中", automation: 3, exposure: "压缩",
      desc: "秒杀、优惠券、会员折扣等活动的报名与配置。",
      aiNote: "报名节奏与配置可由工具提醒并自动填充；人判断是否参与与折扣底线。",
      tags: ["促销", "活动"]
    },
    {
      id: "review-analysis", name: "数据复盘与经营分析", freq: "高", automation: 4, exposure: "压缩",
      desc: "监控销售、流量、转化、广告与库存数据，定位问题并复盘。",
      aiNote: "自动日报与异动归因已成熟；人负责问题定义与经营决策。",
      tags: ["数据分析", "复盘"]
    },
    {
      id: "compliance", name: "合规与账号健康", freq: "中", automation: 1, exposure: "增强",
      desc: "处理商品合规、知识产权、绩效通知与申诉。",
      aiNote: "政策检索与申诉材料起草被增强；风险判断与责任决策不可替代。",
      tags: ["合规", "账号健康"]
    },
    {
      id: "supplier", name: "供应链与工厂对接", freq: "中", automation: 1, exposure: "增强",
      desc: "跟进打样、交期、品质与成本谈判。",
      aiNote: "AI 辅助比价、文档与沟通草稿；谈判与关系维护仍是人的核心价值。",
      tags: ["供应链", "谈判"]
    }
  ],

  trend: {
    summary: "平台运营岗位量收缩最明显、门槛抬升；标准化执行（上架、调价、客服）被工具接管，经营型与合规型能力更稳。",
    signals: [
      { label: "亚马逊平台运营职位量", change: -13, raw: "16,527 个", period: "2026 年同比", source: "职友集数据，转引自 AMZ123", url: "https://m.amz123.com/b/HQcBUtnk" },
      { label: "跨境电商运营职位量", change: -3, raw: "整体招聘职位量", period: "2026 年 7 月同比", source: "从业者统计帖（自媒体），口径未披露", url: "https://m.toutiao.com/article/7714977450677109284/" },
      { label: "跨境电商美工招聘量", change: -25, raw: "深圳降幅达 45%", period: "2026 年同比", source: "职友集数据，转引自 AMZ123", url: "https://m.amz123.com/b/HQcBUtnk" }
    ],
    outlook: [
      { label: "招聘需求量", state: "下降", tone: "down", note: "亚马逊运营职位量 −13%，为监测口径中降幅最大的运营类岗位之一。" },
      { label: "招聘门槛", state: "上升", tone: "up", note: "学历要求从“大专最多”变为“本科最多”；AI 应用能力成为面试必问。" },
      { label: "薪酬水平", state: "分化", tone: "flat", note: "基础执行岗薪酬增长乏力；能把控利润与投放效率的运营走高。" },
      { label: "AI 暴露度", state: "高", tone: "warn", note: "上架、调价、客服、报表高度自动化；经营决策、供应链与合规难替代。" }
    ],
    jdChanges: {
      up: [
        { text: "本科及以上成为基础门槛（安克创新、追觅、传音等头部企业已提高要求）", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" },
        { text: "“用 AI 做过什么”成为面试必问题，期待用于广告投放、数据分析等全流程", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" },
        { text: "能用 AI 提效整套投放与数据流程，而不只是写文案", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" }
      ],
      down: [
        { text: "只会修图套版的视觉执行（岗位量 −25%，部分并入运营岗）", source: "AMZ123 2026-09-28", url: "https://m.amz123.com/b/HQcBUtnk" },
        { text: "只做上架、调价、回消息的纯执行型运营", source: "跨境运营岗没消失，消失的是只会铺货的那个人", url: "https://m.toutiao.com/article/7714977450677109284/" }
      ]
    },
    methodology: "招聘信号来自公开报道与第三方监测的二次转引，非官方统计；仅用于判断方向。"
  },

  aiSkills: [
    {
      id: "amz-ads", name: "广告自动调价与否定词 Skill", maturity: "已落地",
      desc: "按目标 ACOS / TACOS 自动调整预算与竞价，自动归纳高花费零转化词并加入否定。",
      input: "广告活动报表、目标 ACOS、利润底线",
      workflow: "按规则扫描高花费低转化词 → 调整竞价与预算 → 生成否定词清单 → 人工审核结构策略",
      output: "调价记录、否定词清单、每周广告健康报告",
      humanRole: "策略制定者 + 异常审核者（定目标、看结构、防误伤）",
      impact: ["广告执行被压缩", "经营分析被增强"],
      occupationImpact: "对平台运营：日常调价工时下降，价值转向广告结构设计与利润管理。",
      sourceName: "行业观察（AI 自动运营店铺：上架、调价、客服回复）", sourceUrl: "https://www.hke123.com/nxkc/c_detail.asp?id=64683"
    },
    {
      id: "amz-listing", name: "Listing 与 A+ 生成 Skill", maturity: "已落地",
      desc: "根据竞品与关键词数据生成多语言标题、五点描述、A+ 文案与主图素材。",
      input: "关键词表、竞品 Listing、产品卖点、图片素材",
      workflow: "关键词归类 → 生成多版本标题与五点 → 人工审校合规与本地化 → 上线测点击与转化",
      output: "多版本 Listing 草稿、A+ 文案、主图素材",
      humanRole: "选词与差异化策略的决策者、合规审校者",
      impact: ["上架与文案执行被替代", "素材设计被压缩"],
      occupationImpact: "对平台运营：比“会写 Listing”更重要的是“知道为什么这样写、怎么测”。",
      sourceName: "AI 替代岗位观察（基础商品上架、页面优化逐步自动化）", sourceUrl: "https://www.toutiao.com/a7721651404817613352/"
    },
    {
      id: "amz-review", name: "评论与差评洞察 Skill", maturity: "已落地",
      desc: "聚类评论主题与情绪，识别差评原因与产品改进点，生成客服回复草稿。",
      input: "评论导出、退货原因、买家消息",
      workflow: "聚类主题 → 标注情绪与场景 → 输出问题排行与回复草稿 → 人工处理争议与升级",
      output: "差评原因排行、改进建议、多语种回复草稿",
      humanRole: "争议处理者 + 产品改进推动者",
      impact: ["评论与客服执行被替代", "产品洞察被增强"],
      occupationImpact: "对平台运营：从“回消息”转向“用评论驱动产品与 Listing 改进”。",
      sourceName: "行业观察（评论分析、客服被 AI 接管）", sourceUrl: "https://m.toutiao.com/article/7714977450677109284/"
    }
  ],

  paths: [
    {
      id: "amz-lead", name: "平台运营负责人 / 店长", fit: 76,
      summary: "从管链接到管店铺利润：对 GMV、广告效率与库存周转整体负责。",
      transferable: ["广告与投放分析", "库存与补货", "数据复盘", "合规与账号健康"],
      gaps: ["店铺 P&L 与利润管理", "团队管理与投放策略", "选品与供应链议价"],
      plan: [
        { period: "1–3 个月", items: ["独立做一份店铺利润拆解（毛利 / 广告 / 退货 / 仓储费）", "把 AI 工具接入广告与报表流程并记录效果"] },
        { period: "4–6 个月", items: ["申请负责一个品类或站点的经营指标"] }
      ],
      proof: ["一份店铺或品类的利润改善复盘"],
      targetHint: "同公司晋升或精品卖家店铺负责人"
    },
    {
      id: "amz-brand", name: "独立站 / 品牌运营", fit: 62,
      summary: "从平台逻辑转向用户资产逻辑，补齐站内体验与私域能力。",
      transferable: ["选品与市场调研", "广告投放思维", "数据复盘"],
      gaps: ["独立站冷启动经验", "CRO 与 A/B 测试", "CRM 与生命周期运营", "用户资产思维"],
      plan: [
        { period: "1–3 个月", items: ["拆解 2 个同品类独立站的页面与促销机制", "学 GA4 漏斗与基础 CRO 方法"] },
        { period: "4–6 个月", items: ["参与一个独立站落地页或活动页项目，形成案例"] }
      ],
      proof: ["一份独立站竞品拆解 + 一个站内优化案例"],
      targetHint: "同品类 DTC 品牌独立站团队"
    },
    {
      id: "amz-pm", name: "跨境项目 / 供应链运营", fit: 66,
      summary: "把库存、供应链与合规经验转向项目管理与履约方向。",
      transferable: ["库存与补货", "供应链对接", "合规与账号健康"],
      gaps: ["项目管理方法", "物流与海外仓方案", "英文商务汇报"],
      plan: [
        { period: "1–3 个月", items: ["学项目管理基础并整理一个跨部门项目案例", "梳理头程 / 海外仓的成本与时效结构"] },
        { period: "4–6 个月", items: ["主动承接一次新品上线或换仓项目"] }
      ],
      proof: ["一个完整项目复盘（目标 / 节点 / 风险 / 结果）"],
      targetHint: "出海品牌项目运营、供应链运营岗"
    }
  ],

  actions: [
    { id: "amz-act-1", when: "本周", title: "完成一次「任务 AI 暴露度」自评", why: "先分清哪些任务在被工具接管、哪些在被增强。", effort: "30 分钟", output: "个人风险雷达截图", tags: ["AI 暴露度"], resume: "能基于任务级评估识别岗位 AI 暴露度并制定升级路径" },
    { id: "amz-act-2", when: "本周", title: "把 1 条 AI Skill 接进广告或报表流程", why: "招聘已把“用 AI 做过什么”变成必问题，需要具体流程与效果。", effort: "2 小时", output: "工作流改造前后对比", tags: ["AI 技能"], resume: "将 AI 工作流引入广告与报表流程并量化效果" },
    { id: "amz-act-3", when: "本月", title: "做一份店铺利润拆解表", why: "从“看 ACOS”升级到“看利润”，是走向负责人的第一步。", effort: "半天", output: "毛利 / 广告 / 退货 / 仓储费拆解", tags: ["经营分析"], resume: "独立完成店铺利润拆解并识别利润改善点" },
    { id: "amz-act-4", when: "本月", title: "选定 1 个转岗方向并勾出 2 项补课任务", why: "路径要收窄才可执行。", effort: "45 分钟", output: "发展方向与季度学习计划", tags: ["职业路径"], resume: "基于技能相邻度制定个人发展方向与学习计划" }
  ]
};
