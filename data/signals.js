(function () {
  var S = window.RadarSignals;
  var BOTH = ["dtc-site-operator", "amazon-platform-operator"];

  S.events = [
    {
      id: "ev-saiwei", date: "2026-10-16", type: "上市公司", priority: "high",
      title: "赛维时代 2025 年营收 118 亿、净利 +32%，但员工一年减少 576 人",
      summary: "公司营收与利润双增，同期员工从 3284 人降至 2706 人，营销岗从 1667 人减到 1201 人、技术岗从 271 人减到 161 人；独立站收入占比从 2020 年的 15.21% 降至 2025 年不足 3%。",
      numbers: ["营收 118 亿元（+15%）", "净利 +32%", "员工 3284 → 2706", "营销岗 1667 → 1201", "独立站占比 < 3%"],
      verification: "已证实", vTone: "ok",
      source: { name: "雪球 / 今日头条（转引年报与报道）", tier: 2, url: "https://xueqiu.com/9647502056/412661754" },
      extraSources: [{ name: "今日头条", url: "https://m.toutiao.com/article/7714977450677109284/" }],
      companies: ["赛维时代"], themes: ["岗位收缩", "财报与经营", "独立站模式"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "分化", tone: "mix", text: "头部大卖更赚钱却更少人：标准化运营执行岗被压缩，独立站投入也在收缩（占比不足 3%）。能直接对转化与利润负责的复合型运营更值钱，纯执行的岗位在变薄。", action: "把业绩写成可量化结果（指标变化、实验、金额），让自己不落在“可被合并”的范畴里。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "平台型卖家利润改善来自效率而非扩编；平台运营岗也在向“一人管多链接 + AI 工具”演化。", action: "把 AI 工具接入广告与报表流程，并把效率提升量化出来。" }
      }
    },
    {
      id: "ev-zibuyu", date: "2026-09-06", type: "上市公司", priority: "normal",
      title: "子不语 2026H1 营收 28.27 亿（+44.2%）、净利 +30%、毛利率 74.8%",
      summary: "在服装跨境整体承压的背景下，子不语靠女装鞋履的高附加值产品实现增长与高毛利，与赛维形成“翻身者 vs 负重者”的对照。",
      numbers: ["营收 28.27 亿元（+44.2%）", "净利 1.38 亿元（+30%）", "毛利率 74.8%"],
      verification: "已证实", vTone: "ok",
      source: { name: "搜狐（转引中报）", tier: 2, url: "https://m.sohu.com/a/1072462843_121124375" },
      companies: ["子不语"], themes: ["财报与经营", "独立站模式"], occupations: ["dtc-site-operator", "amazon-platform-operator"],
      impacts: {
        "dtc-site-operator": { verdict: "正面", tone: "pos", text: "女装出海仍有高增长、高毛利样本：高毛利来自品牌化、系列化与复购，而不是低价铺量。品牌站内运营经验在对标公司是核心能力。", action: "在自己的复盘里补上“复购 / 客单 / 毛利”视角，而不只讲流量和活动。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "高毛利同样建立在产品与品牌力上，对平台运营的启示是把 Listing 与选品从“跟卖思路”转向品牌化表达。", action: "把一个主力链接按品牌化思路重写卖点与视觉，记录点击与转化变化。" }
      }
    },
    {
      id: "ev-cupshe", date: "2026-10-01", type: "非上市同类目", priority: "normal",
      title: "CUPSHE：2025 年全渠道约 4.2 亿美元，约 70% 营收来自独立站",
      summary: "据电商数据机构 ECDB 估算，泳装品牌 CUPSHE 2025 年全渠道规模约 4.2 亿美元（约 28 亿元），约 70% 来自独立站、30% 来自亚马逊，预计 2026 年保持 10–15% 增长；业务覆盖 40 多个国家，已进入 Target、Nordstrom 等线下渠道。",
      numbers: ["约 4.2 亿美元（ECDB 估算）", "独立站占比约 70%", "预计 2026 增长 10–15%", "覆盖 40+ 国家"],
      verification: "第三方估算", vTone: "est",
      source: { name: "新浪财经（转引 ECDB 估算）", tier: 2, url: "https://k.sina.cn/article_5953189932_162d6782c067050h3o.html" },
      companies: ["CUPSHE"], themes: ["财报与经营", "独立站模式", "竞品动态"], occupations: ["dtc-site-operator", "amazon-platform-operator"],
      impacts: {
        "dtc-site-operator": { verdict: "正面", tone: "pos", text: "同品类里独立站占比高的 DTC 品牌仍在增长：站内经营、会员积分与私域复购构成护城河。CRO、CRM、站内体验优化正是这类公司最看重的岗位能力。", action: "以 CUPSHE 为对标做一次站内页面与促销机制拆解，记录 3 条可借鉴做法。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "同一品牌 30% 营收来自平台：平台运营在其体系里是“第二阶段放大器”，而非主战场。", action: "理解平台渠道与独立站的定位差异，避免用单一平台思维看品牌增长。" }
      }
    },
    {
      id: "ev-zaful", date: "2026-09-06", type: "上市公司", priority: "high",
      title: "ZAFUL 母公司被裁定破产清算：月活从 1779 万跌到 32 万",
      summary: "2026 年 1 月，跨境通全资子公司深圳飒芙被法院裁定破产清算；独立站标杆 ZAFUL 月活从 1779 万暴跌 98% 至 32 万，被媒体总结为“私域和内容双输”。",
      numbers: ["月活 1779 万 → 32 万（−98%）", "2026 年 1 月破产清算"],
      verification: "已证实", vTone: "ok",
      source: { name: "搜狐", tier: 2, url: "https://m.sohu.com/a/1072462843_121124375" },
      companies: ["跨境通 · ZAFUL"], themes: ["财报与经营", "独立站模式", "岗位收缩"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "警示", tone: "neg", text: "独立站流量模式老化的代价：靠铺量、折扣和低价引流难以为继。CRO、复购与品牌资产成为岗位硬要求，只会配活动、发券的运营会被首先淘汰。", action: "检查自己站点的复购与自然流量占比：如果只靠促销拉动，补一套留存 / CRM 动作。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "平台依赖与站内能力缺失的风险同样存在：单一渠道红利消失时，没有用户资产就很难转身。", action: "关注自己负责链接的复购与品牌搜索量，而不只是广告单量。" }
      }
    },
    {
      id: "ev-shein", date: "2026-09-29", type: "上市公司", priority: "normal",
      title: "SHEIN 2026H1 净收入 201 亿美元、净利 23 亿美元（+111.7%）",
      summary: "SHEIN 2026 年上半年净收入 201 亿美元（同比 +1%），净利润 23 亿美元（同比 +111.7%）；完成 5.49 亿笔订单，活跃客户 2.91 亿。",
      numbers: ["净收入 201 亿美元（+1%）", "净利 23 亿美元（+111.7%）", "5.49 亿单", "活跃客户 2.91 亿"],
      verification: "已证实", vTone: "ok",
      source: { name: "腾讯新闻（转引半年报）", tier: 2, url: "https://news.qq.com/rain/a/20260929A07I9H00" },
      companies: ["SHEIN"], themes: ["财报与经营", "竞品动态"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "中性", tone: "neutral", text: "平台化巨头增速放缓但盈利暴涨，服装出海的天花板仍在；独立站的差异化只能是品牌、体验与用户资产，这恰好是站点运营的主场。", action: "在自己的站点上找一个“平台做不到”的体验点（会员、售后、内容），把它做成实验。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "小单快反的供应链效率仍是平台卖家的竞争底色，运营需更关注库存与周转指标。", action: "复盘一次返单 / 断货事件，给出补货节奏改进建议。" }
      }
    },
    {
      id: "ev-hiring-2026", date: "2026-09-28", type: "AI 技能 · 招聘", priority: "high",
      title: "2026 跨境招聘：亚马逊运营职位量 −13%、美工 −25%，本科与 AI 能力成新门槛",
      summary: "职友集数据显示，2026 年亚马逊运营招聘职位量降至 16527 个（同比 −13%），跨境电商美工招聘量同比 −25%（深圳 −45%）；学历要求从“大专最多”变为“本科最多”，不少企业明确要求 AI 应用能力，“用 AI 做过什么”成为面试必问题。",
      numbers: ["亚马逊运营 16,527 个（−13%）", "跨境电商美工 −25%", "深圳美工 −45%", "本科成主流门槛"],
      verification: "已证实", vTone: "ok",
      source: { name: "AMZ123", tier: 2, url: "https://m.amz123.com/b/HQcBUtnk" },
      companies: [], themes: ["招聘门槛", "岗位收缩", "AI 技能"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "分化", tone: "mix", text: "岗位总量收缩，但门槛在抬升：企业不再为“只会执行”的人付溢价，更看重全链路经营、实验与 AI 应用能力。对你是挤压，也是把执行型同行筛掉的机会。", action: "准备一个“用 AI 改造过的工作流”案例（输入→流程→产出→效果），面试可直接讲。" },
        "amazon-platform-operator": { verdict: "分化", tone: "mix", text: "平台运营是收缩最明显的运营岗之一；会用 AI 做投放与数据分析的人更稳，只会手动调价上架的人被压缩。", action: "把 AI 工具接入广告与报表流程，并记录前后对比数据。" }
      }
    },
    {
      id: "ev-51job", date: "2026-10-22", type: "行业招聘", priority: "normal",
      title: "前程无忧 2026Q3：跨境电商运营仍是热招职能，但薪酬在分化",
      summary: "前程无忧 51job 发布 2026 年第三季度电商招聘数据：电商行业前十大热招职能包括电商运营、跨境电商运营、内容运营、客服、数据分析、市场推广/流量投放等；基础执行岗受 AI 工具替代影响薪酬增长乏力，算法、数据分析、跨境电商运营等复合型岗位走俏。",
      numbers: ["跨境电商运营进入十大热招职能", "基础执行岗薪酬增长乏力", "复合型岗位走俏"],
      verification: "已证实", vTone: "ok",
      source: { name: "东方财富（转引前程无忧 51job 数据）", tier: 2, url: "https://wap.eastmoney.com/a/202610223904557912.html" },
      companies: [], themes: ["招聘门槛", "岗位收缩"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "中性", tone: "neutral", text: "需求仍在，但钱只流向复合能力：数据分析 + 跨境运营 + AI 应用。单纯“会做活动”的定价权在下降。", action: "在简历与作品集里把“数据结论 → 动作 → 结果”写完整，弱化纯执行描述。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "运营岗仍是热招职能，分化来自能力结构：能控利润与投放效率的人更值钱。", action: "补一项数据分析或 AI 工具能力，并在简历中给出具体案例。" }
      }
    },
    {
      id: "ev-weak-signal", date: "2026-12-08", type: "社媒弱信号", priority: "normal",
      title: "社媒讨论：深圳跨境运营求职反馈变慢，“投几十份简历已读不回”",
      summary: "从业者统计帖称 2026 年 7 月跨境电商运营整体招聘职位量同比下降 3%，并引述深圳多位运营“投几十份简历石沉大海”的反馈。口径未披露，属单一来源转引，需谨慎看待。",
      numbers: ["自称职位量 −3%", "多名运营反馈投递无回应"],
      verification: "未证实 · 多源待核", vTone: "weak",
      source: { name: "今日头条（从业者帖，自媒体）", tier: 3, url: "https://m.toutiao.com/article/7714977450677109284/" },
      companies: [], themes: ["岗位收缩", "招聘门槛"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "谨慎参考", tone: "mix", text: "这是体感信号，不是统计数据：可用来观察求职情绪，但不应据此下结论。真正值得关注的是它反映的“执行型运营供过于求”。", action: "把它当情绪指标；行动上仍以可验证的能力证据（作品集、实验数据）为主。" },
        "amazon-platform-operator": { verdict: "谨慎参考", tone: "mix", text: "同上：求职端体感变差，但口径不明，仅作弱信号观察。", action: "以可验证的能力证据为主，不因单条帖子调整判断。" }
      }
    },
    {
      id: "ev-dtc-report", date: "2026-08-27", type: "行业报告", priority: "normal",
      title: "霞光智库：独立站占跨境电商出口比重突破 35%，客单价高出平台 0.5–0.8 倍",
      summary: "《2026 DTC 独立站品牌出海报告》指出，独立站占跨境电商出口比重已突破 35%，客单价高出平台店铺 0.5–0.8 倍；独立站背后是覆盖选品、建站、引流、转化、履约的完整链路。",
      numbers: ["独立站占比 > 35%", "客单价高 0.5–0.8 倍"],
      verification: "第三方估算", vTone: "est",
      source: { name: "广告门（转引霞光智库报告）", tier: 2, url: "https://www.adquan.com/article/363065" },
      companies: [], themes: ["独立站模式", "财报与经营"], occupations: BOTH,
      impacts: {
        "dtc-site-operator": { verdict: "正面", tone: "pos", text: "独立站份额与客单价持续上行，站内体验、转化与复购岗位的价值基础在扩大；行业越重视独立站，CRO 与链路经营能力越稀缺。", action: "把“站内转化链路”写进自己的个人定位，并配一组可验证的指标结果。" },
        "amazon-platform-operator": { verdict: "中性", tone: "neutral", text: "独立站扩容意味着平台运营转独立站/品牌方向仍有窗口，但需要补 CRO 与用户资产能力。", action: "在「我的路径」中选择“独立站 / 品牌运营”，对照缺口表补 2 项能力。" }
      }
    },
    {
      id: "ev-agent-skills", date: "2026-06-26", type: "AI 技能", priority: "normal",
      title: "Agent 技能生态兴起：上架、调价、客服回复开始被“技能包”接管",
      summary: "行业观察显示，Agent 与技能商店生态正在把电商运营的标准化环节打包成可复用技能：自动运营店铺（上架、调价、客服回复）、自动内容分发等，中小企业可用低成本“数字员工”替代部分初级岗位。",
      numbers: ["上架 / 调价 / 客服可自动化", "单 Agent 月成本降至约 50 美元（行业观察）"],
      verification: "未证实 · 行业观察", vTone: "weak",
      source: { name: "行业观察（OpenClaw 与 Skills 生态）", tier: 3, url: "https://www.hke123.com/nxkc/c_detail.asp?id=64683" },
      companies: [], themes: ["AI 技能", "岗位收缩"], occupations: BOTH, linkTab: "role", linkAnchor: "ai-skills",
      impacts: {
        "dtc-site-operator": { verdict: "分化", tone: "mix", text: "被 Skill 化的都是标准化任务（文案、报表、客服、竞品收集）；流程编排、审校判断与实验决策反而更值钱。具体拆解见「我的岗位 → AI 技能解析」。", action: "挑 1 条 Skill 接进自己的工作流，记录省下的时间与质量控制方法。" },
        "amazon-platform-operator": { verdict: "分化", tone: "mix", text: "上架、调价、客服等任务已可被 Skill 接管；广告结构策略、库存与合规判断仍靠人。详见「我的岗位 → AI 技能解析」。", action: "挑 1 条 Skill 接进广告或报表流程，量化前后差异。" }
      }
    }
  ];

  S.watchlist = [
    { name: "CUPSHE", mode: "独立站 DTC", category: "泳装 · 女装", listed: false, signal: "2025 年全渠道约 4.2 亿美元（ECDB 估算），约 70% 营收来自独立站，预计 2026 年增长 10–15%", date: "2026-10-01", source: "新浪财经", url: "https://k.sina.cn/article_5953189932_162d6782c067050h3o.html" },
    { name: "SHEIN", mode: "平台 + 独立站", category: "快时尚", listed: false, signal: "2026H1 净收入 201 亿美元（+1%），净利 23 亿美元（+111.7%）", date: "2026-09-29", source: "腾讯新闻", url: "https://news.qq.com/rain/a/20260929A07I9H00" },
    { name: "子不语", mode: "平台 + 独立站", category: "女装 · 鞋履", listed: true, signal: "2026H1 营收 28.27 亿元（+44.2%），净利 1.38 亿元（+30%），毛利率 74.8%", date: "2026-09-06", source: "搜狐", url: "https://m.sohu.com/a/1072462843_121124375" },
    { name: "赛维时代", mode: "平台为主", category: "服饰", listed: true, signal: "2025 年营收 118 亿元（+15%），员工 3284 → 2706，独立站收入占比不足 3%", date: "2026-10-16", source: "雪球 / 今日头条", url: "https://xueqiu.com/9647502056/412661754" },
    { name: "跨境通 · ZAFUL", mode: "独立站", category: "快时尚", listed: true, signal: "子公司深圳飒芙 2026 年 1 月被裁定破产清算；ZAFUL 月活 1779 万 → 32 万", date: "2026-09-06", source: "搜狐", url: "https://m.sohu.com/a/1072462843_121124375" }
  ];
})();
