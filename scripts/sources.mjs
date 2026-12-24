// 候选信号采集源与分类规则：增删关键词、媒体查询、关注公司只改这个文件。
// 采集结果只进入「待审候选」，不会直接写入 data/signals.js。

export const FEEDS = [
  { id: "gnews-crossborder", name: "Google News · 跨境电商", type: "google-news", query: "跨境电商 财报 OR 裁员 OR 招聘 OR 独立站" },
  { id: "gnews-dtc", name: "Google News · 独立站 DTC", type: "google-news", query: "独立站 DTC 品牌 OR Shopify OR 转化率 OR 复购" },
  { id: "gnews-companies", name: "Google News · 关注公司", type: "google-news", query: "\"CUPSHE\" OR \"SHEIN\" OR \"赛维时代\" OR \"子不语\" OR \"致欧科技\" OR \"安克创新\" OR \"跨境通\" OR \"华凯易佰\"" },
  { id: "gnews-ai", name: "Google News · 电商 AI", type: "google-news", query: "电商 AI Agent OR 智能体 运营 OR 营销 自动化 OR 裁员" },
  { id: "gnews-global", name: "Google News · 全球 DTC", type: "google-news", lang: "en", query: "DTC brand layoffs OR hiring OR Shopify brand" },
  { id: "bing-crossborder", name: "Bing News · 跨境电商", type: "bing-news", query: "跨境电商 裁员 招聘" }
];

// 巨潮资讯（A 股官方披露）关注公司。orgId 来自 cninfo 股票列表接口，长期稳定。
export const CNINFO_COMPANIES = [
  { name: "赛维时代", code: "301381", orgId: "gfbj0839586" },
  { name: "跨境通", code: "002640", orgId: "9900021795" },
  { name: "安克创新", code: "300866", orgId: "gfbj0839473" },
  { name: "致欧科技", code: "301376", orgId: "9900047632" },
  { name: "华凯易佰", code: "300592", orgId: "9900030303" },
  { name: "三态股份", code: "301558", orgId: "gfbj0430754" }
];

// 公告标题过滤：只留与经营、组织、业绩、资本动作、风险相关的公告，过滤质押/担保/法律意见书等例行文件。
export const CNINFO_TITLE_FILTER = /年度报告|半年度报告|季度报告|业绩预告|业绩快报|投资者关系|收购|出售|重大合同|对外投资|设立|终止|诉讼|仲裁|破产|重整|退市|风险警示|裁员|员工持股计划|激励计划（草案）|辞职|辞任|离任|聘任|总经理|经营|行政处罚|监管措施|立案/;

// 行情、例行公告类噪音，直接丢弃（对岗位判断无信息量）。
export const NOISE_RULES = /主力资金|融资融券|融资净|融资余额|融券卖出|融券余额|大宗交易|龙虎榜|资金流向|净买入|净卖出|换手率|市盈率|涨超|涨跌|涨停|跌停|早盘|午盘|尾盘|收盘|开盘|盘中|股价|个股|行情|币价|市值|CoinMarketCap|质押|解除质押|限售|上市流通|解禁|券商|目标价|评级|研报|获推荐|股东总户数|专利|法律意见书|受托管理|临时股东会|股东会决议|董事会决议|募集说明书|公司章程|管理办法|权益变动|非交易过户|stock price|shares (rise|fall|jump|drop|gain|slide)|price target|analyst|market cap/i;

export const COMPANIES = [
  "CUPSHE", "SHEIN", "子不语", "赛维时代", "跨境通", "ZAFUL",
  "安克创新", "致欧科技", "华凯易佰", "三态股份", "Temu", "TikTok Shop", "Shopify"
];

// 主题规则与站点「变化」页筛选主题保持一致（data/signals.js 里出现过的 themes）。
export const THEME_RULES = {
  "财报与经营": /财报|营收|营业收入|净利|净利润|利润|毛利率|年报|中报|季报|半年报|业绩|亏损|盈利|earnings|revenue|profit/i,
  "独立站模式": /独立站|DTC|品牌站|自建站|Shopify|Shopline|Shopyy|官网/i,
  "岗位收缩": /裁员|减员|收缩|关停|破产|清算|退市|降本|优化人员|layoffs?|job cuts|bankrupt/i,
  "招聘门槛": /招聘|职位|岗位|用工|薪资|薪酬|hiring|jobs?/i,
  "AI 技能": /AI|人工智能|大模型|Agent|智能体|Skill|自动化|GPT|Claude|数字员工/i,
  "竞品动态": /扩张|融资|上市|IPO|收购|并购|新品|进军|开店|门店|出海|海外市场|诉讼|仲裁|索赔|处罚|监管|调查|expan|acquisition|funding|lawsuit/i
};

export const DTC_HINTS = /独立站|DTC|Shopify|品牌站|官网|自建站|CRO|复购/i;
export const AMAZON_HINTS = /亚马逊|Amazon|Temu|TikTok Shop|平台卖家/i;

export const KEEP_DAYS = 14;   // 待审候选保留天数（从 firstSeen 起算）
export const MAX_ITEMS = 40;   // 待审候选上限
export const MAX_AGE_DAYS = 10; // 过滤发布时间过旧的条目
