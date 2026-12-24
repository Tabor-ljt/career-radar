// 抓取公开 RSS 与巨潮资讯公告，生成「待审候选信号」：
//   - 读取 scripts/state/candidates.json（已见 id 与待审条目）
//   - 写入 scripts/state/candidates.json 与 data/candidates.js（站点加载）
// 不依赖任何第三方包，Node 20+ 直接运行：node scripts/collect-signals.mjs

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, appendFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  FEEDS, CNINFO_COMPANIES, CNINFO_TITLE_FILTER, COMPANIES, THEME_RULES, NOISE_RULES,
  DTC_HINTS, AMAZON_HINTS, KEEP_DAYS, MAX_ITEMS, MAX_AGE_DAYS
} from "./sources.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANDIDATES_FILE = path.join(ROOT, "data", "candidates.js");
const STATE_FILE = path.join(ROOT, "scripts", "state", "candidates.json");
const SIGNALS_FILE = path.join(ROOT, "data", "signals.js");
const OCC_BOTH = ["dtc-site-operator", "amazon-platform-operator"];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 career-radar/1.1";

function decodeEntities(s) {
  return String(s == null ? "" : s)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(parseInt(d, 10)); })
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function stripHtml(s) {
  const once = decodeEntities(String(s == null ? "" : s)).replace(/<[^>]*>/g, " ");
  return decodeEntities(once).replace(/\s+/g, " ").trim();
}

function tag(block, name) {
  const re = new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + name + ">", "i");
  const m = block.match(re);
  return m ? stripHtml(m[1]) : "";
}

export function feedUrl(feed) {
  if (feed.type === "bing-news") {
    return "https://www.bing.com/news/search?q=" + encodeURIComponent(feed.query) + "&format=RSS";
  }
  const lang = feed.lang === "en" ? "en-US&gl=US&ceid=US:en" : "zh-CN&gl=CN&ceid=CN:zh-Hans";
  return "https://news.google.com/rss/search?q=" + encodeURIComponent(feed.query) + "&hl=" + lang;
}

export function parseFeed(xml, type) {
  const blocks = String(xml || "").match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
  return blocks.map(function (block) {
    let title = tag(block, "title");
    let media = "";
    let url = "";
    if (type === "bing-news") {
      media = tag(block, "News:Source");
      const rawLink = stripHtml((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || "");
      const m = rawLink.match(/[?&]url=([^&]+)/);
      url = m ? decodeURIComponent(m[1]) : rawLink;
    } else {
      media = tag(block, "source");
      url = tag(block, "link");
      const suffix = " - " + media;
      if (media && title.endsWith(suffix)) title = title.slice(0, -suffix.length);
    }
    const summary = tag(block, "description");
    return {
      title: title.trim(),
      url: url.trim(),
      media: media.trim(),
      summary: summary === title ? "" : summary,
      pubDate: tag(block, "pubDate")
    };
  }).filter(function (it) { return it.title && /^https?:\/\//i.test(it.url); });
}

export function dateInBeijing(value) {
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(d);
}

function daysBetween(fromDateStr, toDateStr) {
  const a = new Date(fromDateStr + "T00:00:00Z").getTime();
  const b = new Date(toDateStr + "T00:00:00Z").getTime();
  return Math.round((b - a) / 86400000);
}

export function hashId(title) {
  const norm = String(title || "").toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");
  return "cand-" + createHash("sha1").update(norm).digest("hex").slice(0, 10);
}

function shingles(s) {
  const t = String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const set = new Set();
  if (/[\u4e00-\u9fff]/.test(t)) {
    const z = t.replace(/\s+/g, "");
    for (let i = 0; i < z.length - 1; i++) set.add(z.slice(i, i + 2));
  } else {
    t.split(" ").forEach(function (w) { if (w.length >= 3) set.add(w); });
  }
  return set;
}

function overlap(a, b) {
  if (!a.size || !b.size) return 0;
  let hit = 0;
  a.forEach(function (x) { if (b.has(x)) hit++; });
  return hit / Math.min(a.size, b.size);
}

export function classify(text, forcedCompany) {
  const lower = String(text || "").toLowerCase();
  const companies = COMPANIES.filter(function (c) { return lower.indexOf(c.toLowerCase()) > -1; });
  if (forcedCompany && companies.indexOf(forcedCompany) === -1) companies.push(forcedCompany);
  const themes = Object.keys(THEME_RULES).filter(function (t) { return THEME_RULES[t].test(text); });
  const occupations = [];
  if (DTC_HINTS.test(text)) occupations.push("dtc-site-operator");
  if (AMAZON_HINTS.test(text)) occupations.push("amazon-platform-operator");
  if (!occupations.length) occupations.push.apply(occupations, OCC_BOTH);
  const highRisk = /裁员|破产|清算|退市|降薪|欠薪|停业|业绩预告|风险警示|立案|监管措施|layoffs?|job cuts|bankrupt/i.test(text);
  return { companies: companies, themes: themes, occupations: occupations, priority: highRisk ? "high" : "normal" };
}

function cleanSummary(summary, title) {
  let s = String(summary || "").replace(/\s+/g, " ").trim();
  if (!s || s.indexOf(title) === 0) return "";
  if (s.length > 150) s = s.slice(0, 150) + "…";
  return s;
}

async function loadState() {
  try {
    const raw = JSON.parse(await readFile(STATE_FILE, "utf8"));
    return { seen: raw.seen || {}, items: raw.items || [] };
  } catch (e) {
    return { seen: {}, items: [] };
  }
}

async function loadExistingEvents() {
  try {
    const src = await readFile(SIGNALS_FILE, "utf8");
    const win = { RadarSignals: { events: [], watchlist: [] } };
    new Function("window", src)(win);
    return win.RadarSignals.events || [];
  } catch (e) {
    return [];
  }
}

function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

async function fetchFeeds(fetchImpl, log) {
  const out = [];
  for (const feed of FEEDS) {
    let items = null;
    let err = "";
    for (let attempt = 1; attempt <= 2 && items === null; attempt++) {
      try {
        const res = await fetchImpl(feedUrl(feed), {
          headers: { "user-agent": UA, "accept": "application/rss+xml, application/xml, text/xml, */*" },
          signal: AbortSignal.timeout(20000)
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        items = parseFeed(await res.text(), feed.type);
      } catch (e) {
        err = e && e.message;
        if (attempt < 2) await sleep(3000);
      }
    }
    if (items === null) {
      log.push("- " + feed.name + "：抓取失败（" + err + "，已重试）");
    } else {
      log.push("- " + feed.name + "：" + items.length + " 条");
      items.forEach(function (it) { out.push(Object.assign({ feed: feed }, it, { kind: "媒体转引" })); });
    }
    await sleep(400);
  }
  return out;
}

async function fetchCninfo(fetchImpl, log) {
  const out = [];
  try {
    const stock = CNINFO_COMPANIES.map(function (c) { return c.code + "," + c.orgId; }).join(";");
    const body = new URLSearchParams({
      stock: stock, tabName: "fulltext", pageSize: "30", pageNum: "1", column: "szse",
      category: "", plate: "", se: "", searchkey: "", secid: "", sortName: "", sortType: "", isHLtitle: "true"
    });
    const res = await fetchImpl("http://www.cninfo.com.cn/new/hisAnnouncement/query", {
      method: "POST",
      headers: {
        "user-agent": UA,
        "referer": "http://www.cninfo.com.cn/",
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8"
      },
      body: body.toString(),
      signal: AbortSignal.timeout(20000)
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    const list = (json.announcements || []).filter(function (a) {
      return a && a.announcementTitle && a.adjunctUrl && CNINFO_TITLE_FILTER.test(a.announcementTitle);
    });
    log.push("- 巨潮资讯 · 关注公司公告：" + list.length + " 条（原始 " + ((json.announcements || []).length) + " 条）");
    list.forEach(function (a) {
      out.push({
        title: String(a.announcementTitle).trim(),
        url: "https://static.cninfo.com.cn/" + a.adjunctUrl,
        media: "巨潮资讯 · " + (a.secName || ""),
        summary: "",
        pubDate: a.announcementTime,
        forcedCompany: a.secName || "",
        feed: { id: "cninfo-announcements", name: "巨潮资讯官方公告", query: "关注公司公告" },
        kind: "上市公司公告"
      });
    });
  } catch (e) {
    log.push("- 巨潮资讯 · 关注公司公告：抓取失败（" + (e && e.message) + "）");
  }
  return out;
}

export function renderCandidatesJs(checkedAt, items) {
  return "/* 由 scripts/collect-signals.mjs 自动生成，请勿手改；审核后把事件写入 data/signals.js */\n" +
    "(function () {\n" +
    "  var C = window.RadarCandidates = window.RadarCandidates || { items: [] };\n" +
    "  C.checkedAt = " + JSON.stringify(checkedAt) + ";\n" +
    "  C.windowDays = " + KEEP_DAYS + ";\n" +
    "  C.items = " + JSON.stringify(items, null, 2) + ";\n" +
    "})();\n";
}

export async function run(options) {
  const opts = options || {};
  const fetchImpl = opts.fetch || fetch;
  const now = opts.now ? new Date(opts.now) : new Date();
  const today = dateInBeijing(now);
  const checkedAt = now.toISOString();
  const state = opts.state || await loadState();
  const existingEvents = await loadExistingEvents();
  const existingShingles = existingEvents.map(function (e) { return shingles(e.title); });
  const existingUrls = new Set(existingEvents.map(function (e) { return e.source && e.source.url; }).filter(Boolean));

  const log = [];
  const raw = (await fetchFeeds(fetchImpl, log)).concat(await fetchCninfo(fetchImpl, log));

  const fresh = [];
  const batchIds = new Set();
  const kept = state.items.filter(function (it) {
    const d = it.firstSeen || it.date;
    return d && daysBetween(d, today) <= KEEP_DAYS;
  });
  const batchShingles = kept.map(function (it) { return shingles(it.title); });
  for (const it of raw) {
    const date = dateInBeijing(it.pubDate);
    const maxAge = it.kind === "上市公司公告" ? 30 : MAX_AGE_DAYS;
    if (!date || daysBetween(date, today) > maxAge) continue;
    if (NOISE_RULES.test(it.title)) continue;
    const id = hashId(it.title);
    if (state.seen[id] || batchIds.has(id) || existingUrls.has(it.url)) continue;
    const text = it.title + " " + (it.summary || "");
    const cls = classify(text, it.forcedCompany);
    if (!cls.themes.length) {
      if (it.kind === "上市公司公告") cls.themes.push(/辞任|辞职|离任|聘任|总经理|员工持股/.test(it.title) ? "竞品动态" : "财报与经营");
      else if (!cls.companies.length) continue;
    }
    const sh = shingles(it.title);
    const dup = existingShingles.concat(batchShingles).some(function (es) { return overlap(sh, es) >= 0.45; });
    if (dup) continue;
    batchIds.add(id);
    batchShingles.push(sh);
    fresh.push({
      id: id,
      date: date,
      firstSeen: today,
      type: it.kind,
      priority: cls.priority,
      title: it.title,
      summary: cleanSummary(it.summary, it.title),
      source: { name: it.media || "未知来源", feed: it.feed.id, query: it.feed.query },
      url: it.url,
      companies: cls.companies,
      themes: cls.themes,
      occupations: cls.occupations
    });
  }

  fresh.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  fresh.forEach(function (it) { state.seen[it.id] = today; });

  const merged = fresh.concat(kept).sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  }).slice(0, MAX_ITEMS);

  const seenPruned = {};
  Object.keys(state.seen).forEach(function (id) {
    if (daysBetween(state.seen[id], today) <= 180) seenPruned[id] = state.seen[id];
  });
  const nextState = { updatedAt: checkedAt, seen: seenPruned, items: merged };

  const stateText = JSON.stringify(nextState, null, 2) + "\n";
  const candidatesText = renderCandidatesJs(checkedAt, merged);
  if (!opts.dryRun) {
    await mkdir(path.dirname(STATE_FILE), { recursive: true });
    await writeFile(STATE_FILE, stateText);
    await writeFile(CANDIDATES_FILE, candidatesText);
  }

  return {
    ok: log.some(function (l) { return l.indexOf("抓取失败") === -1; }),
    today: today,
    checkedAt: checkedAt,
    added: fresh.length,
    total: merged.length,
    items: fresh,
    log: log,
    state: nextState
  };
}

async function main() {
  const r = await run();
  const md = [
    "## 职业雷达 · 候选信号采集",
    "",
    "- 日期：" + r.today,
    "- 新增候选：" + r.added + " 条",
    "- 待审总数：" + r.total + " 条",
    "",
    "### 数据源",
    r.log.join("\n"),
    "",
    "### 新增候选（待人工审核，未上线）",
    r.items.length
      ? r.items.slice(0, 15).map(function (i) { return "- " + i.title + "（" + i.source.name + "）"; }).join("\n")
      : "无新增。",
    ""
  ].join("\n");
  console.log(md);
  if (typeof process !== "undefined" && process.env && process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, md + "\n");
  }
  if (!r.ok) {
    console.error("所有数据源均抓取失败");
    if (typeof process !== "undefined") process.exitCode = 1;
  }
}

if (typeof process !== "undefined" && process.argv && process.argv[1] &&
    import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
