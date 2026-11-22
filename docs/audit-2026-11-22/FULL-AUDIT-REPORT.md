# resize-it.com — SEO Audit (22 Nov 2026)

Scope: live site `https://www.resize-it.com`, Google Search Console (`sc-domain:resize-it.com`), GA4 (property 488679806), the Agentic SEO skill's baseline scripts (`.claude/skills/seo/scripts`), and URL Inspection on sample pages.
Data windows: GA4 25 Oct – 21 Nov 2026 (28 days); GSC daily 25 Oct – 20 Nov, queries and pages 8–21 Nov.
Business type: free browser-based image/PDF tool site (utility / SaaS-like, no sign-up).

## Executive summary

**SEO health score: ~72 / 100 (Good, at the low end)**. Performance comes from a PageSpeed Insights mobile run the user shared (22 Nov 2026).

| Category | Weight | Score | Confidence |
|---|---|---|---|
| Technical SEO | 25% | 70 | Confirmed |
| Content quality | 20% | 55 | Likely |
| On-page SEO | 15% | 75 | Confirmed |
| Schema | 15% | 70 | Confirmed |
| Performance (CWV) | 10% | 99 | Confirmed (lab data) |
| Images | 10% | 80 | Likely |
| AI search readiness | 5% | 80 | Confirmed |

**Answer to "is my traffic bots?": partly.** About **45% of GA4 sessions are bots**: 687 sessions in the last 28 days, of which roughly 310 show bot patterns. The rest is real and improving. Engaged sessions rose from about **4 a day** (late Oct to mid Nov) to **12–16 a day** since 15 Nov.

### Top 5 issues
1. 🔴 **Google still hasn't recrawled the improved pages.** `/passport/pakistan` is still "Crawled – currently not indexed", with last crawl 25 Sep 2026, before the 9 Nov content. Only 160 of 724 known URLs are indexed.
2. 🔴 **Google non-brand visibility is still near zero.** 8–21 Nov: 59 of ~60 Google clicks came from "resize it" / "resizeit" / "re size it". Generic queries ("image resizer", "photo resizer online", "resize image") show single impressions at positions 30–100.
3. ⚠️ **About 45% of analytics sessions are bots**, which distorts every GA4 metric (details below).
4. ⚠️ **No Open Graph or Twitter Card tags anywhere on the site.** Links shared on WhatsApp, ChatGPT, Facebook or X show no title card or image.
5. ⚠️ **GA4 also records dev and preview traffic** (`localhost`, `192.168.1.x`, `squealing-star.pages.dev`; 12 sessions in 28 days).

### Top 5 quick wins
1. Request indexing in GSC for the passport pages with verified content (Pakistan, Mexico, India, Peru) plus `/compress/20kb`, `/compress/50kb` and `/compress/100kb`.
2. Add `og:*` and `twitter:card` tags in `src/layouts/Layout.astro`.
3. Load the GA4 tag only on the production hostname.
4. Make a GA4 comparison or segment that excludes Direct traffic from China and Singapore with 0 engagement, so you read the real numbers.
5. Let the trailing-slash redirects collapse to one hop. Today `resize-it.com/x/` → `www…/x/` (301) → `www…/x` (308).

---

## 1. Traffic quality (GA4): bots vs real users

### Evidence (28 days, 25 Oct – 21 Nov)

| Segment | Sessions | Engaged | Avg duration | Verdict |
|---|---|---|---|---|
| Direct / China | 153 | 0 | 0.9 s | **Bot** |
| Unassigned / China | 16 | 0 | 0 s | **Bot** |
| Direct / Singapore | 55 | 1 | 0.6 s | **Bot** |
| Direct / United States | 65 | 5 | 8.7 s | Mostly bot |
| Direct / Vietnam, Brazil, Spain, Netherlands | ~24 | 0 | ~0 s | Bot |
| `(not set)` source and landing page | 18 | 0 | 0 s | Bot or measurement noise |
| Organic / India | 68 | 37 | 143 s | **Real** |
| Organic / US | 45 | 20 | 188 s | Real |
| AI Assistant (ChatGPT etc.) / all countries | ~65 | ~45 | 200–800 s | **Real, highly engaged** |
| Organic / Pakistan | 14 | 6 | 158 s | Real |
| Direct / India | 16 | 7 | 735 s | Real, possibly partly you |

- **Bot signature:** Direct channel, 1 page per session, under 1 s, 0 engaged, 100% new users, concentrated in data-centre countries (China, Singapore, US). Spike on 15–16 Oct (63 and 78 sessions) with only 8 and 14 engaged.
- **Real-user trend:** daily engaged sessions:
  - 25 Oct – 14 Nov: 1–12 a day, mostly 2–7.
  - 15–21 Nov: 15, 13, 16, 14, 12, 6, 9.

  That is roughly a 3× rise, starting the day the canonical/locale fix (958dfc7) went live. Confidence: *Likely*; one week is a short window.
- **AI assistants are now the #2 real source:** `chatgpt.com → /` had 71 sessions, 49 engaged, average 5.6 minutes, the best engagement of any source. Bing, Yahoo and DuckDuckGo send small but real traffic to `/blogs/whatsapp-dp-size-guide`, `/round-corners` and `/passport/malaysia`.
- **Search-engine junk:** `m.baidu.com → /blogs/twitter-image-size-guide` (4 sessions, 2 s, 0 engaged) and `sogou → /zh/resize` (0 engaged) look like crawler or click bots. `gipkd.com` (1 session, 0 engaged) is referral spam.
- **Internal traffic:** `localhost` 5, `192.168.1.5:4321` / `192.168.1.6` (your dev server on the LAN) and `squealing-star.pages.dev` (Cloudflare preview) 6. The GA tag in `src/layouts/Layout.astro:74-80` fires on every host.

### What to do
- GA4 already filters *known* bots. These are unknown bots, which GA4 can't block retroactively. Use a saved comparison: exclude `Session default channel group = Direct` AND `Country in (China, Singapore)`. Better: look at **engaged sessions**, not sessions.
- Optional: Cloudflare → Security → Bots → "Bot Fight Mode", or a WAF rule challenging China/Singapore traffic with no referrer. Check first that it doesn't block Googlebot or Bingbot; those are verified bots and are allowed by default. This is a settings change you'd make yourself.
- Guard the GA snippet to production only (code change, see action plan).

---

## 2. Search performance (GSC)

| Window | Clicks/day | Impressions/day | Notes |
|---|---|---|---|
| 25 Oct – 14 Nov | 1–9 (avg ~4) | 4–24 | brand only |
| 15–20 Nov | 4–11 (avg ~7) | 16–30 | still brand only; 20 Nov best day (11 clicks) |

- **Queries, 8–21 Nov:** "resize it" 42 clicks, 97 impressions, position 1.2; "resizeit" 13 clicks; "re size it" 4 clicks. Every generic query had 1–3 impressions at positions 30–100.
- **Pages:** the homepage gets 69 of 71 clicks. `/compress`, `/crop` and `/invert` show ~35 impressions at positions 1.7–2.4, almost certainly brand/sitelink impressions, with 0 clicks. `/lighten` has 20 impressions at position 13. `/blogs/3000x3000-image-guide` has 10 impressions at position 28.7, down from position ~9 before August.
- **Interpretation:** Google's site-level trust hasn't recovered yet from the August URL migration plus canonical churn (see `docs/content-plan-2026-11.md` §0). The fixes are live; recovery depends on recrawl. Expect 2–6 weeks.

---

## 3. Technical SEO — 70

| Check | Result | Severity |
|---|---|---|
| HTTPS, HSTS, CSP frame-ancestors, XFO, nosniff, Referrer-Policy, Permissions-Policy | All present (score 100) | ✅ |
| HSTS `includeSubDomains` | Missing | ℹ️ Low |
| robots.txt | `Allow: /`, sitemap declared | ✅ |
| Sitemap | 238 URLs (now includes `/compress/20kb`, `/50kb`, `/100kb`) | ✅ |
| Homepage redirect | 0 hops | ✅ |
| Apex + trailing slash | `resize-it.com/passport/india/` → 301 → `www…/india/` → 308 → `www…/india` (2 hops) | ⚠️ |
| Broken links on homepage | 0 of 38 | ✅ |
| Canonicals | Correct on all sampled pages (locale pages without a translation → English) | ✅ |
| Index coverage | 160 indexed / 724 known; 258 duplicates and 30 crawled-not-indexed are leftovers from before 15 Nov | ⚠️ Recovering |
| `/passport/pakistan` | Still crawled-not-indexed, last crawl 25 Sep | 🔴 |
| `/compress/20kb` | Indexed, crawled 17 Nov | ✅ |
| Preview domain `squealing-star.pages.dev` | Serves the full site but canonicals point to www | ℹ️ Low |

## 4. Content quality — 55

- 16 passport pages have verified requirements (official sources). The other ~38 are thin, and Google is rejecting several of them: Japan, Spain, Portugal, Netherlands, Sweden, Schengen. The plan is in `docs/content-plan-2026-11.md`.
- New `/compress/20kb`, `/50kb` and `/100kb` landing pages are live and indexed. Their success depends on the compressor actually reaching those sizes (flagged in the content plan).
- Two blog guides are crawled-not-indexed: `passport-photo-requirements-guide` and `twitter-image-size-guide`.

## 5. On-page SEO — 75

- Homepage: title "Resize-It: Free Online Image Resizer, Compressor & Converter" (61 chars ✅). Meta description is 145 chars and specific ✅. One H1 ✅. Logical H2s ✅.
- Homepage internal links: 38, all healthy.
- Two homepage images have generic alt text ("Logo", "logo"). Fine for logos.

## 6. Schema — 70

- Homepage: `WebSite`, `Organization`, `FAQPage`. FAQ rich results are restricted to government/health sites, so this earns no rich result. It's harmless, but don't expect FAQ snippets.
- `BreadcrumbList` on inner pages is valid. The live JSON-LD has a `name` on every item. GSC's API label "Unnamed item" is how the API summarises breadcrumbs, **not a bug** (this corrects the earlier note).
- WebApplication schema was removed in bc99f7a (deliberate).

## 7. Performance — 99

Source: PageSpeed Insights, mobile, Lighthouse 13.6.0 (emulated Moto G Power, slow 4G), homepage, 22 Nov 2026 4:15 PM IST. The API run from the script was rate-limited; the user ran it manually.

| Metric | Value | Threshold (good) | |
|---|---|---|---|
| First Contentful Paint | 1.7 s | ≤ 1.8 s | ✅ |
| Largest Contentful Paint | 1.7 s | ≤ 2.5 s | ✅ |
| Total Blocking Time (lab proxy for INP) | 80 ms | ≤ 200 ms | ✅ |
| Cumulative Layout Shift | 0.001 | ≤ 0.1 | ✅ |
| Speed Index | 1.7 s | ≤ 3.4 s | ✅ |

Other categories: Accessibility 100, Best Practices 96, SEO 100, Agentic Browsing 4/4.

Small leftovers (none affect rankings in practice):
- Render-blocking requests: ~160 ms possible saving.
- Unused JavaScript: ~110 KiB possible saving.
- Legacy JavaScript: ~21 KiB possible saving.
- Cache lifetimes: ~8 KiB possible saving.
- 2 long main-thread tasks.
- Best Practices flags: low-resolution image served, CSP not strict enough against XSS, HSTS policy not strong enough (no `includeSubDomains`/`preload`), no Trusted Types.

This is lab data. Real-user (CrUX) field data is likely unavailable at this traffic level. **Performance is not why the site isn't ranking.**

## 8. Images — 80

Homepage images are WebP with width/height and lazy loading. Tool pages weren't audited image-by-image (the site's images are mostly UI).

## 9. AI search readiness — 80

- `llms.txt` present and well structured; `llms-full.txt` 404 (optional).
- robots.txt doesn't name AI crawlers individually. Everything is allowed via `*`, which is the right choice given ChatGPT is your best-engaged source. No change needed; the script's warning is informational.
- ChatGPT referrals are real and growing. This is the site's strongest non-brand channel today.

## Social / sharing

- **No `og:title`, `og:description`, `og:image`, `og:url`, `og:type` or `twitter:card` on any page** (checked live and in `src/`). Shares on WhatsApp (big for the India audience), Facebook, X, LinkedIn, Slack and in chat apps show a bare link. Not a ranking factor, but it lowers click-through on every share.

## Environment limitations
- PageSpeed Insights API: rate-limited from the script; replaced with the user's manual run (homepage, mobile only; tool pages not measured).
- GSC Pages-report totals come from the screenshot the user shared on 17 Nov; the API can't fetch report totals.
- Scripts ran against the homepage only, apart from the redirect sample; no full 500-page crawl.
