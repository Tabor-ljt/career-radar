(function () {
  "use strict";

  var REG = window.RadarRegistry;
  var STORE = window.RadarStore;
  var SIGNALS = window.RadarSignals;
  var CAND = window.RadarCandidates || { items: [] };

  var LS_PROFILE = "radar.profile.v1";
  var LS_DONE = "radar.actions.v1";
  var LS_CUSTOM = "radar.custom.v1";
  var LS_DISMISS = "radar.cand.dismissed.v1";

  var ICONS = {
    radar: '<path d="M3 12h3.5l2.5-7 4 14 2.5-7H21"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4"/><circle cx="12" cy="17" r=".8" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
    ext: '<path d="M14 5h5v5"/><path d="M19 5 10 14"/><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4"/>',
    reset: '<path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1 1.8 6.2"/>'
  };
  var TAB_ICONS = {
    feed: '<path d="M3 12h4l2.5-7 4 14 2.5-7h5"/>',
    role: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/>',
    paths: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h5a3 3 0 0 0 3-3V7"/>',
    actions: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.4-3.8 4.3-5.8 7.5-5.8s6.1 2 7.5 5.8"/>'
  };
  var TABS = [
    { id: "feed", label: "变化" },
    { id: "role", label: "岗位" },
    { id: "paths", label: "路径" },
    { id: "actions", label: "行动" },
    { id: "profile", label: "档案" }
  ];
  var EXPOSURE_TONE = { "替代": "neg", "压缩": "warn", "增强": "est", "新增": "ok" };
  var EXPOSURE_TEXT = { "替代": "执行被替代", "压缩": "执行被压缩", "增强": "判断被增强", "新增": "新增任务" };
  var EX_W = { "替代": 1, "压缩": 0.9, "增强": 0.55, "新增": 0.35 };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function icon(name, size) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  function tabIcon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (TAB_ICONS[name] || "") + "</svg>";
  }
  function load(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key));
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore */ }
  }
  function tierText(tier) {
    return tier === 1 ? "一手披露" : tier === 2 ? "权威转引" : "弱信号";
  }

  var profile = load(LS_PROFILE, {});
  if (!profile.occupationId || !STORE[profile.occupationId]) profile.occupationId = REG.defaultId;
  if (!profile.themes) profile.themes = [];
  if (!profile.watch) profile.watch = [];
  if (!profile.self) profile.self = {};
  var doneMap = load(LS_DONE, {});
  var customActions = load(LS_CUSTOM, []);
  var dismissed = load(LS_DISMISS, []);
  var state = { tab: "feed", feedFilter: "all", sheet: false, candOpen: false };
  var toastTimer = null;

  function saveProfile() { save(LS_PROFILE, profile); }
  function saveDone() { save(LS_DONE, doneMap); }
  function saveCustom() { save(LS_CUSTOM, customActions); }
  function currentOcc() { return STORE[profile.occupationId]; }
  function currentEvents() {
    var occId = profile.occupationId;
    return SIGNALS.events.filter(function (e) {
      return !e.occupations || e.occupations.indexOf(occId) > -1;
    });
  }
  function isRelated(e) {
    if (!profile.themes.length && !profile.watch.length) return true;
    var hitCompany = (e.companies || []).some(function (c) { return profile.watch.indexOf(c) > -1; });
    var hitTheme = (e.themes || []).some(function (t) { return profile.themes.indexOf(t) > -1; });
    return hitCompany || hitTheme;
  }
  function pendingCandidates(occId) {
    return (CAND.items || []).filter(function (c) {
      return (!c.occupations || c.occupations.indexOf(occId) > -1) && dismissed.indexOf(c.id) === -1;
    });
  }
  function allThemes() {
    var seen = {};
    var out = [];
    SIGNALS.events.forEach(function (e) {
      (e.themes || []).forEach(function (t) {
        if (!seen[t]) { seen[t] = true; out.push(t); }
      });
    });
    return out;
  }
  function allCompanies() {
    return SIGNALS.watchlist.map(function (w) { return w.name; });
  }
  function computeExposure(occ) {
    var self = profile.self[occ.id] || {};
    var hasSelf = Object.keys(self).length > 0;
    var num = 0, den = 0, high = 0;
    occ.tasks.forEach(function (t) {
      var st = self[t.id];
      if (hasSelf && (!st || st === "no")) return;
      var mul = hasSelf ? (st === "occasionally" ? 0.5 : 1) : 1;
      num += EX_W[t.exposure] * (t.automation / 5) * mul;
      den += mul;
      if (t.exposure === "替代" || t.exposure === "压缩") high += 1;
    });
    var score = den ? Math.round(100 * num / den) : 0;
    var label = score >= 50 ? "高" : score >= 36 ? "中高" : score >= 22 ? "中" : "偏低";
    return { score: score, label: label, high: high, total: occ.tasks.length, hasSelf: hasSelf };
  }
  function occActions(occ) {
    var mine = customActions.filter(function (a) { return a.occId === occ.id; });
    return occ.actions.concat(mine);
  }
  function showToast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1700);
  }

  /* ============================ topbar & tabbar ============================ */
  function renderTopbar() {
    var occ = currentOcc();
    $("#topbar").innerHTML =
      '<div class="topbar-inner">' +
        '<div class="brand">' +
          '<span class="logo">' + icon("radar", 22) + '</span>' +
          '<div style="min-width:0">' +
            '<div class="brand-title">职业雷达<span class="dot">·</span><span class="occ">' + esc(occ.shortName) + '</span></div>' +
            '<div class="brand-meta">' + esc(REG.updatedAt) + ' 更新 · 非官方估算 · v' + esc(REG.version) + '</div>' +
          '</div>' +
        '</div>' +
        '<button class="occ-btn" data-act="open-sheet" aria-haspopup="dialog">切换岗位' + icon("chev", 14) + '</button>' +
      '</div>';
  }

  function renderTabbar() {
    $("#tabbar").innerHTML = TABS.map(function (t) {
      return '<button class="tab ' + (state.tab === t.id ? "on" : "") + '" data-act="tab" data-tab="' + t.id + '" aria-current="' + (state.tab === t.id ? "page" : "false") + '">' +
        tabIcon(t.id) + '<span>' + t.label + '</span></button>';
    }).join("");
  }

  /* ============================ feed ============================ */
  function eventCard(e, occ) {
    var imp = (e.impacts && e.impacts[occ.id]) || null;
    var numbers = (e.numbers || []).map(function (n) { return '<span class="num-chip">' + esc(n) + '</span>'; }).join("");
    var extra = (e.extraSources || []).map(function (s) {
      return ' · <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>';
    }).join("");
    var impactHtml = imp ? (
      '<div class="impact ' + esc(imp.tone) + '">' +
        '<div class="impact-label"><span class="badge ' + esc(imp.tone) + '">' + esc(imp.verdict) + '</span>对你的岗位意味着什么</div>' +
        '<p>' + esc(imp.text) + '</p>' +
        (imp.action ? '<p class="impact-action"><b>建议动作</b>：' + esc(imp.action) + '</p>' : '') +
        (e.linkTab === "role" ? '<p class="mt8"><button class="link-btn" data-act="goto-ai">查看对应 AI Skill 解析 →</button></p>' : '') +
      '</div>'
    ) : "";
    return '<article class="card event" id="ev-' + esc(e.id) + '">' +
      '<div class="chips" style="align-items:center">' +
        '<span class="badge type">' + esc(e.type) + '</span>' +
        '<span class="badge ' + esc(e.vTone) + '">' + esc(e.verification) + '</span>' +
        '<span class="tiny muted" style="margin-left:auto">' + esc(e.date) + '</span>' +
      '</div>' +
      '<h3>' + esc(e.title) + '</h3>' +
      '<p class="event-summary">' + esc(e.summary) + '</p>' +
      (numbers ? '<div class="numbers">' + numbers + '</div>' : '') +
      impactHtml +
      '<div class="event-foot">' +
        '<span class="src">来源：' + esc(e.source.name) + ' · ' + tierText(e.source.tier) + extra + '</span>' +
        '<a href="' + esc(e.source.url) + '" target="_blank" rel="noopener">原文</a>' +
      '</div>' +
    '</article>';
  }

  function candidateCard(c) {
    var tags = (c.companies || []).map(function (x) {
      return '<span class="chip" style="height:20px;padding:0 7px;font-size:10.5px">' + esc(x) + '</span>';
    }).concat((c.themes || []).map(function (x) {
      return '<span class="chip accent" style="height:20px;padding:0 7px;font-size:10.5px">' + esc(x) + '</span>';
    }));
    return '<div class="cand-item" data-cand="' + esc(c.id) + '">' +
      '<div class="cand-head">' +
        '<span class="badge ' + (c.priority === "high" ? "neg" : "weak") + '">' + (c.priority === "high" ? "高优先级 · 待审" : "待审") + '</span>' +
        '<span class="badge type">' + esc(c.type || "媒体转引") + '</span>' +
        '<span class="tiny muted" style="margin-left:auto">' + esc(c.date) + '</span>' +
      '</div>' +
      '<a class="cand-title" href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.title) + '</a>' +
      (c.summary ? '<p class="cand-sum">' + esc(c.summary) + '</p>' : '') +
      (tags.length ? '<div class="chips" style="margin-top:6px">' + tags.join("") + '</div>' : '') +
      '<div class="cand-foot">' +
        '<span>来源：' + esc(c.source.name) + '</span>' +
        '<button class="link-btn" data-act="dismiss-cand" data-id="' + esc(c.id) + '">忽略</button>' +
      '</div>' +
    '</div>';
  }

  function renderFeed() {
    var occ = currentOcc();
    var all = currentEvents().slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
    var relatedAll = all.filter(isRelated);
    var list;
    if (state.feedFilter === "related") list = relatedAll;
    else if (state.feedFilter === "ok") list = all.filter(function (e) { return e.vTone === "ok"; });
    else if (state.feedFilter === "est") list = all.filter(function (e) { return e.vTone === "est"; });
    else if (state.feedFilter === "weak") list = all.filter(function (e) { return e.vTone === "weak"; });
    else list = all;

    var high = relatedAll.filter(function (e) { return e.priority === "high"; });
    var watchedCount = profile.watch.length;
    var hasProfile = profile.themes.length || profile.watch.length;
    var candAll = pendingCandidates(occ.id);
    var candList = state.feedFilter === "related" ? candAll.filter(isRelated) : candAll;
    var showCand = candList.length && state.feedFilter !== "ok" && state.feedFilter !== "est";

    var filters = [
      { id: "all", label: "全部 " + all.length },
      { id: "related", label: "与我相关 " + relatedAll.length },
      { id: "ok", label: "已证实" },
      { id: "est", label: "第三方估算" },
      { id: "weak", label: "弱信号" }
    ];

    var html = "";
    html += '<section class="hero">' +
      '<div class="kicker">' + esc(occ.name) + '</div>' +
      '<h2>先看对你岗位的影响，再看发生了什么</h2>' +
      '<p>已按信源分层过滤：一手披露 &gt; 权威转引 &gt; 社媒弱信号。' + (hasProfile ? '当前按你的关注主题与关注公司优先展示。' : '前往「档案」勾选关注主题与公司，可获得个性化过滤。') + '</p>' +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + relatedAll.length + '</b><span>相关信号</span></div>' +
        '<div class="hero-stat"><b>' + high.length + '</b><span>需重点关注</span></div>' +
        '<div class="hero-stat"><b>' + watchedCount + '</b><span>关注公司</span></div>' +
      '</div>' +
    '</section>';

    if (high.length) {
      html += '<section class="section" style="margin-top:12px">' +
        '<div class="alert">' +
          '<span class="alert-ico">' + icon("alert", 15) + '</span>' +
          '<div><b>重点关注 · ' + high.length + ' 条高优先级变化</b><p>' + esc(high[0].title) + '</p></div>' +
        '</div>' +
      '</section>';
    }

    if (showCand) {
      html += '<section class="section">' +
        '<div class="cand-notice">' +
          '<div><b>自动抓取到 ' + candList.length + ' 条待审候选</b><p>来自 RSS 与巨潮公告，未经人工审核，不计入上方信号；点开原文核对后，重要条目再写成正式事件。</p></div>' +
          '<button class="btn accent" data-act="goto-cand">查看待审</button>' +
        '</div>' +
      '</section>';
    }

    html += '<section class="section">' +
      '<div class="section-head">' +
        '<div><div class="section-kicker">SIGNALS</div><div class="section-title">行业动态与变化</div></div>' +
        '<span class="small muted">点击原文核对信源</span>' +
      '</div>' +
      '<div class="filter-row">' +
        filters.map(function (f) {
          return '<button class="filter-btn ' + (state.feedFilter === f.id ? "on" : "") + '" data-act="feed-filter" data-filter="' + f.id + '">' + esc(f.label) + '</button>';
        }).join("") +
      '</div>' +
      (list.length
        ? list.map(function (e) { return eventCard(e, occ); }).join("")
        : '<div class="card empty">当前筛选条件下没有信号。切回「全部」或调整「档案」里的关注主题。</div>') +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head">' +
        '<div><div class="section-kicker">WATCHLIST</div><div class="section-title">关注列表 · 同类目与同模式公司</div></div>' +
      '</div>' +
      '<div class="watch-scroll">' +
        SIGNALS.watchlist.map(function (w) {
          return '<div class="watch-card">' +
            '<div class="watch-top"><span class="watch-name">' + esc(w.name) + '</span>' +
              '<span class="badge ' + (w.listed ? "type" : "neutral") + '">' + (w.listed ? "上市公司" : "非上市") + '</span></div>' +
            '<div class="watch-meta">' + esc(w.mode) + ' · ' + esc(w.category) + '</div>' +
            '<p class="watch-signal">' + esc(w.signal) + '</p>' +
            '<div class="watch-foot">' + esc(w.date) + ' · ' + esc(w.source) + ' · <a href="' + esc(w.url) + '" target="_blank" rel="noopener">原文</a></div>' +
          '</div>';
        }).join("") +
      '</div>' +
      '<p class="section-note">关注列表是“被动监测”的起点：涉及这些公司的信号会优先出现在「与我相关」中。数据随公开报道更新，估算数据已单独标注。</p>' +
    '</section>';

    if (showCand) {
      html += '<section class="section" id="candidates">' +
        '<div class="section-head">' +
          '<div><div class="section-kicker">REVIEW QUEUE</div><div class="section-title">待审候选信号</div></div>' +
          '<span class="small muted">' + candList.length + ' 条 · 自动抓取</span>' +
        '</div>' +
        '<details class="fold" id="cand-details"' + (state.candOpen ? ' open' : '') + '>' +
          '<summary><span class="badge weak">未审核</span><span class="task-name">RSS 与官方公告 · 未人工验证</span><span class="muted">' + icon("chev", 16) + '</span></summary>' +
          '<div class="fold-body">' +
            candList.map(candidateCard).join("") +
            '<p class="section-note">审核流程：点开原文核对 → 值得保留的交给 AI 助手写入 data/signals.js（补写 summary / verification / impacts）→ 写入后采集脚本会按标题去重，不再出现在这里。「忽略」只保存在本机浏览器。</p>' +
            (CAND.checkedAt ? '<p class="section-note">最近自动抓取：' + esc(CAND.checkedAt.slice(0, 10)) + '</p>' : '') +
          '</div>' +
        '</details>' +
      '</section>';
    }

    $('#view').innerHTML = html;
  }

  /* ============================ role ============================ */
  function taskDetails(t) {
    var dots = "";
    for (var i = 1; i <= 5; i++) dots += '<i class="' + (i <= t.automation ? "on" : "") + '"></i>';
    return '<details class="task">' +
      '<summary>' +
        '<span class="badge ' + EXPOSURE_TONE[t.exposure] + '">' + esc(t.exposure) + '</span>' +
        '<span class="task-name">' + esc(t.name) + '</span>' +
        '<span class="tiny muted">' + esc(t.freq) + '频</span>' +
      '</summary>' +
      '<div class="task-body">' +
        '<p>' + esc(t.desc) + '</p>' +
        '<p class="tiny muted" style="margin-top:6px">可自动化程度 <span class="dots">' + dots + '</span> ' + t.automation + '/5 · 影响类型：' + EXPOSURE_TEXT[t.exposure] + '</p>' +
        '<div class="ai-note"><b>AI 影响</b>' + esc(t.aiNote) + '</div>' +
      '</div>' +
    '</details>';
  }

  function renderRole() {
    var occ = currentOcc();
    var exp = computeExposure(occ);
    var t = occ.trend;

    var html = "";
    html += '<section class="hero">' +
      '<div class="kicker">岗位画像 · ' + esc(occ.statusLabel) + '</div>' +
      '<h2>' + esc(occ.name) + '</h2>' +
      '<p>' + esc(occ.tagline) + '</p>' +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + exp.score + '<span style="font-size:12px;font-weight:600"> /100</span></b><span>AI 暴露度 · ' + exp.label + '</span></div>' +
        '<div class="hero-stat"><b>' + exp.high + '<span style="font-size:12px;font-weight:600"> / ' + exp.total + '</span></b><span>易被压缩任务</span></div>' +
        '<div class="hero-stat"><b>' + occ.aiSkills.length + '</b><span>AI Skill 解析</span></div>' +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="card">' +
        '<div class="section-kicker">概览</div>' +
        '<p style="font-size:13px;color:var(--ink-2);line-height:1.65">' + esc(occ.summary) + '</p>' +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head">' +
        '<div><div class="section-kicker">TASK MAP</div><div class="section-title">核心任务与 AI 暴露度</div></div>' +
        '<span class="small muted">共 ' + occ.tasks.length + ' 项</span>' +
      '</div>' +
      occ.tasks.map(function (task) { return taskDetails(task); }).join("") +
      '<p class="section-note">分类说明：替代 = 执行被 AI 接管；压缩 = 做得更快、所需人手变少；增强 = 人机协作放大判断；新增 = 新出现的职责。可自动化程度 1–5 为任务级估算。</p>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">LENS</div><div class="section-title">核心指标与常用工具</div></div></div>' +
      '<div class="card">' +
        '<div class="tiny muted strong" style="margin-bottom:6px">经营指标</div>' +
        '<div class="chips">' + occ.metrics.map(function (m) { return '<span class="chip">' + esc(m) + '</span>'; }).join("") + '</div>' +
        '<div class="tiny muted strong" style="margin:12px 0 6px">工具栈</div>' +
        '<div class="chips">' + occ.tools.map(function (m) { return '<span class="chip">' + esc(m) + '</span>'; }).join("") + '</div>' +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">HIRING TREND</div><div class="section-title">招聘趋势与岗位前景</div></div></div>' +
      '<div class="card">' +
        '<div class="tiny muted strong" style="margin-bottom:2px">公开数据快照 · 同比变化（非官方统计）</div>' +
        t.signals.map(function (s) {
          var w = Math.min(Math.abs(s.change) * 3, 100);
          return '<div class="trend-row">' +
            '<div class="trend-top"><b>' + esc(s.label) + '</b><span class="trend-val down">' + (s.change < 0 ? "−" : "+") + Math.abs(s.change) + '%</span></div>' +
            '<div class="trend-bar"><i class="down" style="width:' + w + '%"></i></div>' +
            '<div class="trend-sub">' + esc(s.raw) + ' · ' + esc(s.period) + ' · <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.source) + '</a></div>' +
          '</div>';
        }).join("") +
        '<div class="tiles" style="margin-top:14px">' +
          t.outlook.map(function (o) {
            return '<div class="tile">' +
              '<div class="tile-label">' + esc(o.label) + '</div>' +
              '<div class="tile-state ' + esc(o.tone) + '">' + esc(o.state) + '</div>' +
              '<p>' + esc(o.note) + '</p>' +
            '</div>';
          }).join("") +
        '</div>' +
        '<p class="section-note">' + esc(t.summary) + '</p>' +
        '<p class="section-note">' + esc(t.methodology) + '</p>' +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">JD SHIFT</div><div class="section-title">JD 在变：要求升了什么、弱化了什么</div></div></div>' +
      '<div class="card">' +
        '<div class="tiny muted strong" style="margin-bottom:2px">要求在升高</div>' +
        '<ul class="jd-list up">' + t.jdChanges.up.map(function (x) {
          return '<li>' + esc(x.text) + '<span class="jd-src"><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.source) + '</a></span></li>';
        }).join("") + '</ul>' +
        '<div class="tiny muted strong" style="margin:14px 0 2px">在弱化 / 被压缩</div>' +
        '<ul class="jd-list down">' + t.jdChanges.down.map(function (x) {
          return '<li>' + esc(x.text) + '<span class="jd-src"><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.source) + '</a></span></li>';
        }).join("") + '</ul>' +
      '</div>' +
    '</section>';

    html += '<section class="section" id="ai-skills">' +
      '<div class="section-head">' +
        '<div><div class="section-kicker">AI SKILLS</div><div class="section-title">AI 技能如何影响这个岗位</div></div>' +
        '<span class="small muted">' + occ.aiSkills.length + ' 条</span>' +
      '</div>' +
      occ.aiSkills.map(function (s) {
        return '<div class="card skill-card">' +
          '<div class="skill-head"><h4>' + esc(s.name) + '</h4>' +
            '<span class="badge ' + (s.maturity === "已落地" ? "ok" : "weak") + '">' + esc(s.maturity) + '</span></div>' +
          '<p class="skill-desc">' + esc(s.desc) + '</p>' +
          '<div class="skill-steps">' +
            '<div class="skill-step"><span class="step-idx">1</span><div class="step-body"><b>输入</b>' + esc(s.input) + '</div></div>' +
            '<div class="skill-step"><span class="step-idx">2</span><div class="step-body"><b>工作流怎么跑</b>' + esc(s.workflow) + '</div></div>' +
            '<div class="skill-step"><span class="step-idx">3</span><div class="step-body"><b>产出</b>' + esc(s.output) + '</div></div>' +
            '<div class="skill-step"><span class="step-idx">4</span><div class="step-body"><b>人的角色变成什么</b>' + esc(s.humanRole) + '</div></div>' +
          '</div>' +
          '<div class="skill-impact">' +
            '<div class="chips">' + s.impact.map(function (i) { return '<span class="chip accent">' + esc(i) + '</span>'; }).join("") + '</div>' +
            '<p>' + esc(s.occupationImpact) + '</p>' +
          '</div>' +
          '<div class="skill-foot">参考：<a href="' + esc(s.sourceUrl) + '" target="_blank" rel="noopener">' + esc(s.sourceName) + '</a></div>' +
        '</div>';
      }).join("") +
      '<p class="section-note">每条 Skill 按“输入 → 工作流 → 产出 → 人的角色”拆解；影响类型用于判断该把时间投向哪里，不代表精确的替代比例。</p>' +
    '</section>';

    $('#view').innerHTML = html;
  }

  /* ============================ paths ============================ */
  function renderPaths() {
    var occ = currentOcc();
    var html = "";
    html += '<section class="hero">' +
      '<div class="kicker">职业路径 · ' + esc(occ.shortName) + '</div>' +
      '<h2>选一条主线，而不是同时补四门课</h2>' +
      '<p>匹配度基于“任务—技能重叠度”估算，仅用于排序参考。每条路径都给出可迁移技能、缺口、3–6 个月计划与可验证产出物。</p>' +
      '<div class="hero-stats">' +
        '<div class="hero-stat"><b>' + occ.paths.length + '</b><span>可选路径</span></div>' +
        '<div class="hero-stat"><b>' + occ.paths[0].fit + '%</b><span>最高匹配度</span></div>' +
        '<div class="hero-stat"><b>' + (profile.targetPath ? "1" : "0") + '</b><span>已锁定方向</span></div>' +
      '</div>' +
    '</section>';

    html += '<section class="section" style="margin-top:14px">' +
      '<div class="section-head"><div><div class="section-kicker">PATHS</div><div class="section-title">按技能相邻度排序的路径</div></div></div>' +
      occ.paths.map(function (p, idx) {
        var isTarget = profile.targetPath === p.id;
        return '<details class="path" ' + (idx === 0 || isTarget ? "open" : "") + '>' +
          '<summary>' +
            '<div class="path-top">' +
              '<div class="fit-ring" style="--fit:' + p.fit + '"><b>' + p.fit + '%</b></div>' +
              '<div class="path-title">' +
                '<h4>' + esc(p.name) + (isTarget ? ' <span class="badge type">目标</span>' : '') + '</h4>' +
                '<p>' + esc(p.summary) + '</p>' +
              '</div>' +
              '<span class="muted">' + icon("chev", 16) + '</span>' +
            '</div>' +
          '</summary>' +
          '<div class="path-body">' +
            '<div class="path-sub">可迁移技能</div>' +
            '<div class="chips">' + p.transferable.map(function (x) { return '<span class="chip accent">' + esc(x) + '</span>'; }).join("") + '</div>' +
            '<div class="path-sub">需要补齐的缺口</div>' +
            '<div class="chips">' + p.gaps.map(function (x) { return '<span class="chip gap">' + esc(x) + '</span>'; }).join("") + '</div>' +
            '<div class="path-sub">3–6 个月行动计划</div>' +
            '<div class="plan">' + p.plan.map(function (ph) {
              return '<div class="plan-item"><b>' + esc(ph.period) + '</b><ul>' + ph.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") + '</ul></div>';
            }).join("") + '</div>' +
            '<div class="path-sub">可验证产出物</div>' +
            '<ul class="proof-list">' + p.proof.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' +
            '<div class="target-hint">常见去向：' + esc(p.targetHint) + '</div>' +
          '</div>' +
        '</details>';
      }).join("") +
      '<p class="section-note">匹配度与缺口来自岗位数据包的技能图谱，可在「档案」中切换目标方向；选定后，行动页会提示对应补课动作。</p>' +
    '</section>';

    $('#view').innerHTML = html;
  }

  /* ============================ actions ============================ */
  function actionItem(a) {
    var done = !!doneMap[a.id];
    return '<div class="action-item ' + (done ? "done" : "") + '">' +
      '<button class="check" data-act="toggle-action" data-id="' + esc(a.id) + '" aria-label="' + (done ? "标记为未完成" : "标记为完成") + '" aria-pressed="' + done + '">' + icon("check", 13) + '</button>' +
      '<div class="action-body">' +
        '<div class="action-title">' + esc(a.title) + '</div>' +
        '<div class="action-why">' + esc(a.why) + '</div>' +
        '<div class="action-meta">' +
          '<span>' + icon("clock", 12) + esc(a.effort) + '</span>' +
          '<span>产出：' + esc(a.output) + '</span>' +
          (a.tags || []).map(function (t) { return '<span class="chip" style="height:20px;padding:0 7px;font-size:10.5px">' + esc(t) + '</span>'; }).join("") +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderActions() {
    var occ = currentOcc();
    var list = occActions(occ);
    var doneCount = list.filter(function (a) { return !!doneMap[a.id]; }).length;
    var pct = list.length ? Math.round(doneCount / list.length * 100) : 0;
    var targetPath = occ.paths.filter(function (p) { return p.id === profile.targetPath; })[0];

    var groups = ["本周", "本月", "我添加的"];
    var html = "";
    html += '<section class="card progress-card">' +
      '<div class="progress-top"><b>我的行动清单</b><span class="small muted">' + doneCount + ' / ' + list.length + ' 已完成</span></div>' +
      '<div class="progress-bar"><i style="width:' + pct + '%"></i></div>' +
      '<p class="section-note">北极星指标：<b style="color:var(--ink-2)">每周完成的有效行动数</b>，而不是阅读量。动作完成后会自动沉淀为简历 / 作品集素材。</p>' +
      (targetPath ? '<p class="section-note">当前目标方向：<b style="color:var(--accent-ink)">' + esc(targetPath.name) + '</b>（缺口：' + esc(targetPath.gaps.join("、")) + '）</p>' : '') +
    '</section>';

    groups.forEach(function (g) {
      var items = list.filter(function (a) { return a.when === g; });
      if (!items.length) return;
      html += '<div class="action-group-title">' + esc(g) + ' · ' + items.length + ' 项</div>' + items.map(actionItem).join("");
    });

    html += '<div class="card" style="margin-top:14px">' +
      '<div class="tiny muted strong">添加一个自己的行动</div>' +
      '<form class="add-form" data-form="add-action">' +
        '<input name="title" maxlength="40" placeholder="例如：拆解一个竞品的售后页" aria-label="行动标题" autocomplete="off">' +
        '<button class="btn accent" type="submit">添加</button>' +
      '</form>' +
    '</div>';

    var doneList = list.filter(function (a) { return !!doneMap[a.id]; });
    html += '<div class="section-head" style="margin-top:22px"><div><div class="section-kicker">PORTFOLIO</div><div class="section-title">作品集 / 简历素材</div></div><span class="small muted">' + doneList.length + ' 条</span></div>' +
      '<div class="card">' +
        (doneList.length
          ? doneList.map(function (a) {
              return '<div class="portfolio-item"><div class="p-title">来自：' + esc(a.title) + '</div><p>' + esc(a.resume) + '</p></div>';
            }).join("")
          : '<div class="empty">完成行动后，这里会自动生成可写进简历的素材。</div>') +
      '</div>';

    html += '<p class="footer-note">所有勾选与自定义行动只保存在本机浏览器（localStorage），不会上传。</p>';
    $('#view').innerHTML = html;
  }

  /* ============================ profile ============================ */
  function renderProfile() {
    var occ = currentOcc();
    var exp = computeExposure(occ);
    var themes = allThemes();
    var companies = allCompanies();
    var self = profile.self[occ.id] || {};
    var opts = ["常做", "偶尔", "不做"];
    var vals = ["often", "occasionally", "no"];

    var html = "";
    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">PROFILE</div><div class="section-title">我的档案</div></div></div>' +
      '<div class="card">' +
        '<div class="field-row">' +
          '<div class="field"><label for="pf-years">相关年限</label><input id="pf-years" data-field="years" type="number" min="0" max="40" inputmode="numeric" placeholder="如 4" value="' + esc(profile.years || "") + '"></div>' +
          '<div class="field"><label for="pf-city">所在城市</label><input id="pf-city" data-field="city" type="text" maxlength="12" placeholder="如 南京" value="' + esc(profile.city || "") + '"></div>' +
        '</div>' +
        '<div class="field"><label for="pf-occ">当前岗位（决定全部页面加载哪个岗位数据包）</label>' +
          '<select id="pf-occ" data-field="occupation">' +
            REG.occupations.map(function (id) {
              var o = STORE[id];
              return '<option value="' + esc(id) + '" ' + (id === profile.occupationId ? "selected" : "") + '>' + esc(o.name) + '（' + esc(o.statusLabel) + '）</option>';
            }).join("") +
          '</select>' +
        '</div>' +
        '<div class="field"><label for="pf-target">目标发展方向</label>' +
          '<select id="pf-target" data-field="targetPath">' +
            '<option value="">暂未确定</option>' +
            occ.paths.map(function (p) {
              return '<option value="' + esc(p.id) + '" ' + (profile.targetPath === p.id ? "selected" : "") + '>' + esc(p.name) + '（匹配度 ' + p.fit + '%）</option>';
            }).join("") +
          '</select>' +
        '</div>' +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">WATCH</div><div class="section-title">关注主题与公司</div></div></div>' +
      '<div class="card">' +
        '<div class="tiny muted strong" style="margin-bottom:6px">关注主题（用于「变化」页的「与我相关」过滤与排序）</div>' +
        '<div class="chips">' + themes.map(function (t) {
          var on = profile.themes.indexOf(t) > -1;
          return '<button class="chip ' + (on ? "accent" : "") + '" data-act="toggle-theme" data-val="' + esc(t) + '" aria-pressed="' + on + '">' + esc(t) + '</button>';
        }).join("") + '</div>' +
        '<div class="tiny muted strong" style="margin:12px 0 6px">关注公司 / 同类目</div>' +
        '<div class="chips">' + companies.map(function (c) {
          var on = profile.watch.indexOf(c) > -1;
          return '<button class="chip ' + (on ? "accent" : "") + '" data-act="toggle-watch" data-val="' + esc(c) + '" aria-pressed="' + on + '">' + esc(c) + '</button>';
        }).join("") + '</div>' +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">SELF CHECK</div><div class="section-title">我的任务自评</div></div></div>' +
      '<div class="card">' +
        '<div class="meter-wrap" style="margin-bottom:6px">' +
          '<div class="meter"><div class="meter-fill ' + (exp.score >= 50 ? "warn" : "") + '" style="width:' + Math.max(exp.score, 4) + '%"></div></div>' +
          '<span class="meter-val">个人 AI 暴露度 ' + exp.score + ' · ' + exp.label + '</span>' +
        '</div>' +
        '<p class="section-note" style="margin-top:4px">按你标记“常做 / 偶尔 / 不做”的任务组合实时估算。' + (exp.hasSelf ? '建议把「压缩 / 替代」类任务交给 AI 工作流，把时间投向「增强 / 新增」类任务。' : '尚未自评，当前按全部任务计算。') + '</p>' +
        occ.tasks.map(function (t) {
          var cur = self[t.id] || "";
          return '<div class="profile-task">' +
            '<div class="pt-name">' + esc(t.name) + ' <span class="badge ' + EXPOSURE_TONE[t.exposure] + '" style="height:18px;font-size:10px;padding:0 6px">' + esc(t.exposure) + '</span></div>' +
            '<div class="seg">' + opts.map(function (label, i) {
              return '<button class="' + (cur === vals[i] ? "on" : "") + '" data-act="self-rate" data-task="' + esc(t.id) + '" data-val="' + vals[i] + '">' + label + '</button>';
            }).join("") + '</div>' +
          '</div>';
        }).join("") +
      '</div>' +
    '</section>';

    html += '<section class="section">' +
      '<div class="section-head"><div><div class="section-kicker">METHOD</div><div class="section-title">数据与方法</div></div></div>' +
      '<div class="card">' +
        '<ul class="method-list">' +
          '<li><b>信源分层</b>：一手披露（公司公告 / 财报 / 官方数据）&gt; 权威转引（媒体 / 行业报告 / 招聘平台公开数据）&gt; 弱信号（自媒体转引 / 社媒讨论）。弱信号只作观察，不作结论。</li>' +
          '<li><b>招聘趋势口径</b>：公开报道与第三方监测的二次转引，非官方统计；不同平台口径（职位量 vs 招聘占比）不可直接相加，仅用于判断方向。</li>' +
          '<li><b>AI 暴露度</b>：任务级估算 = 影响类型权重 × 可自动化程度（1–5），按你自评的任务组合加权，不预测精确替代比例。</li>' +
          '<li><b>多岗位切换</b>：每个岗位是一个独立数据包（data/occupations/*.js），切换后「变化 / 岗位 / 路径 / 行动 / 档案」全部按该数据包重新渲染。当前已注册 ' + REG.occupations.length + ' 个岗位数据包。</li>' +
          '<li><b>自动刷新</b>：每天 08:30（北京时间）由 GitHub Actions 抓取 Google News / Bing News RSS 与巨潮资讯公告，只生成「待审候选」（data/candidates.js），不直接上线；人工核对后再写入 data/signals.js。招聘数据每月 1 日自动创建复核 issue。' + (CAND.checkedAt ? '最近自动抓取：' + esc(CAND.checkedAt.slice(0, 10)) + '。' : '') + '</li>' +
          '<li><b>隐私</b>：档案、自评与行动勾选只保存在本机浏览器 localStorage，不上传。</li>' +
        '</ul>' +
        '<div class="disclaimer">免责声明：本工具为个人职业参考，不构成薪酬、录用或投资建议；第三方估算与社媒信息已标注来源与可信度，请以原始信源为准。版本 v' + esc(REG.version) + ' · 更新于 ' + esc(REG.updatedAt) + '。</div>' +
        '<button class="btn ghost mt12" data-act="reset-profile" style="width:100%">' + icon("reset", 14) + ' 重置本地档案与勾选</button>' +
      '</div>' +
    '</section>';

    $('#view').innerHTML = html;
  }

  /* ============================ sheet ============================ */
  function renderSheet() {
    var root = $("#sheet");
    if (!state.sheet) { root.hidden = true; root.innerHTML = ""; return; }
    root.hidden = false;
    root.innerHTML =
      '<div class="sheet-backdrop" data-act="close-sheet"></div>' +
      '<div class="sheet-panel" role="dialog" aria-modal="true" aria-label="切换岗位">' +
        '<div class="sheet-handle"></div>' +
        '<div class="sheet-title">切换岗位</div>' +
        '<div class="sheet-sub">切换后，全部页面会按所选岗位的数据包重新加载。</div>' +
        REG.occupations.map(function (id) {
          var o = STORE[id];
          var on = id === profile.occupationId;
          return '<button class="sheet-item ' + (on ? "on" : "") + '" data-act="pick-occ" data-id="' + esc(id) + '">' +
            '<div class="si-main">' +
              '<div class="si-name">' + esc(o.name) + ' <span class="badge ' + (o.status === "live" ? "type" : "neutral") + '" style="height:18px;font-size:10px;padding:0 6px;vertical-align:1px">' + esc(o.statusLabel) + '</span></div>' +
              '<div class="si-desc">' + esc(o.tagline) + '</div>' +
            '</div>' +
            '<span class="si-radio"></span>' +
          '</button>';
        }).join("") +
        '<div class="sheet-foot">新增一个岗位 = 在 data/occupations/ 新增一个数据包文件，并在 index.html 与 data/registry.js 中注册。当前为“主数据包 + 1 个示例数据包”，用于验证多岗位切换。</div>' +
      '</div>';
  }

  /* ============================ render & events ============================ */
  function render() {
    document.title = "职业雷达 · " + currentOcc().shortName;
    renderTopbar();
    renderTabbar();
    if (state.tab === "feed") renderFeed();
    else if (state.tab === "role") renderRole();
    else if (state.tab === "paths") renderPaths();
    else if (state.tab === "actions") renderActions();
    else renderProfile();
    renderSheet();
  }
  function rerender(keepScroll) {
    var y = window.scrollY;
    render();
    if (keepScroll) window.scrollTo(0, y);
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");

    if (act === "tab") {
      state.tab = el.getAttribute("data-tab");
      render();
      window.scrollTo(0, 0);
    } else if (act === "open-sheet") {
      state.sheet = true;
      renderSheet();
    } else if (act === "close-sheet") {
      state.sheet = false;
      renderSheet();
    } else if (act === "pick-occ") {
      var id = el.getAttribute("data-id");
      if (STORE[id]) {
        profile.occupationId = id;
        profile.targetPath = "";
        saveProfile();
        state.tab = "feed";
        state.feedFilter = "all";
        state.sheet = false;
        render();
        window.scrollTo(0, 0);
        showToast("已切换到「" + STORE[id].shortName + "」");
      }
    } else if (act === "feed-filter") {
      state.feedFilter = el.getAttribute("data-filter");
      rerender(true);
    } else if (act === "toggle-theme") {
      var tv = el.getAttribute("data-val");
      var ti = profile.themes.indexOf(tv);
      if (ti > -1) profile.themes.splice(ti, 1); else profile.themes.push(tv);
      saveProfile();
      rerender(true);
    } else if (act === "toggle-watch") {
      var wv = el.getAttribute("data-val");
      var wi = profile.watch.indexOf(wv);
      if (wi > -1) profile.watch.splice(wi, 1); else profile.watch.push(wv);
      saveProfile();
      rerender(true);
    } else if (act === "self-rate") {
      var occId = profile.occupationId;
      if (!profile.self[occId]) profile.self[occId] = {};
      var taskId = el.getAttribute("data-task");
      var val = el.getAttribute("data-val");
      if (profile.self[occId][taskId] === val) delete profile.self[occId][taskId];
      else profile.self[occId][taskId] = val;
      saveProfile();
      rerender(true);
    } else if (act === "toggle-action") {
      var aid = el.getAttribute("data-id");
      if (doneMap[aid]) delete doneMap[aid]; else doneMap[aid] = Date.now();
      saveDone();
      rerender(true);
      if (doneMap[aid]) showToast("已完成，素材已加入作品集");
    } else if (act === "goto-cand") {
      state.candOpen = true;
      render();
      var candSec = document.getElementById("candidates");
      if (candSec) candSec.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (act === "dismiss-cand") {
      var cid = el.getAttribute("data-id");
      if (dismissed.indexOf(cid) === -1) dismissed.push(cid);
      save(LS_DISMISS, dismissed);
      rerender(true);
      showToast("已忽略该候选（仅本机）");
    } else if (act === "goto-ai") {
      state.tab = "role";
      render();
      var anchor = document.getElementById("ai-skills");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (act === "reset-profile") {
      if (window.confirm("确定重置本地档案、自评与行动勾选吗？")) {
        try {
          localStorage.removeItem(LS_PROFILE);
          localStorage.removeItem(LS_DONE);
          localStorage.removeItem(LS_CUSTOM);
          localStorage.removeItem(LS_DISMISS);
        } catch (e) { /* ignore */ }
        profile = { occupationId: REG.defaultId, themes: [], watch: [], self: {} };
        doneMap = {};
        customActions = [];
        dismissed = [];
        state.tab = "feed";
        state.feedFilter = "all";
        render();
        window.scrollTo(0, 0);
        showToast("已重置");
      }
    }
  });

  document.addEventListener("change", function (ev) {
    var el = ev.target;
    var field = el.getAttribute && el.getAttribute("data-field");
    if (!field) return;
    if (field === "occupation") {
      if (STORE[el.value]) {
        profile.occupationId = el.value;
        profile.targetPath = "";
        saveProfile();
        state.tab = "feed";
        state.feedFilter = "all";
        render();
        window.scrollTo(0, 0);
        showToast("已切换到「" + STORE[el.value].shortName + "」");
      }
    } else if (field === "targetPath") {
      profile.targetPath = el.value;
      saveProfile();
      rerender(true);
      showToast(el.value ? "已锁定目标方向" : "已取消目标方向");
    } else if (field === "years") {
      profile.years = el.value.trim();
      saveProfile();
    } else if (field === "city") {
      profile.city = el.value.trim();
      saveProfile();
    }
  });

  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (!form.matches || !form.matches('form[data-form="add-action"]')) return;
    ev.preventDefault();
    var input = form.querySelector('input[name="title"]');
    var title = input.value.trim();
    if (!title) return;
    var occId = profile.occupationId;
    customActions.push({
      id: "custom-" + Date.now(),
      occId: occId,
      when: "我添加的",
      title: title,
      why: "我自己添加的行动项，完成后同样会沉淀到作品集素材。",
      effort: "自定",
      output: "自定",
      tags: ["自定义"],
      resume: "完成自定义行动：" + title
    });
    saveCustom();
    rerender(true);
    showToast("已添加");
  });

  document.addEventListener("toggle", function (ev) {
    if (ev.target && ev.target.id === "cand-details") state.candOpen = ev.target.open;
  }, true);

  window.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && state.sheet) { state.sheet = false; renderSheet(); }
  });

  render();
})();
