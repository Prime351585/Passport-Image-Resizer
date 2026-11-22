# resize-it.com — Action Plan (22 Nov 2026)

Companion to `FULL-AUDIT-REPORT.md`. Content priorities are in `docs/content-plan-2026-11.md`. This plan covers technical, measurement and quick-win items.

## Critical (this week)

| # | Action | Who | Effort |
|---|---|---|---|
| 1 | GSC → URL inspection → **Request indexing**: `/passport/pakistan`, `/passport/mexico`, `/passport/india`, `/passport/peru`, `/compress/50kb`, `/compress/100kb`, `/blogs/3000x3000-image-guide`. Pakistan was last crawled 25 Sep and still shows the old thin version. | You (GSC UI, max ~10/day) | 5 min |

## High (within 1–2 weeks)

| # | Action | Where | Effort |
|---|---|---|---|
| 2 | **Done 22 Nov (text tags; not deployed yet):** `og:site_name/type/title/description/url` + `twitter:card=summary` on all pages via `Layout.astro`, with optional `ogImage`/`ogType` props. **Still open:** a 1200×630 share image (design decision). Original item: Add Open Graph + Twitter Card tags (`og:title`, `og:description`, `og:url`, `og:type`, `og:image` 1200×630, `twitter:card=summary_large_image`) to the shared layout, reusing each page's title, description and canonical. Needs one default share image (design decision with you). | `src/layouts/Layout.astro` | S |
| 3 | **Done 22 Nov (not deployed yet):** Load GA4 only on `www.resize-it.com` (check `location.hostname` before injecting gtag), so `localhost`, LAN and `*.pages.dev` stop polluting data. | `src/layouts/Layout.astro:74-80` | S |
| 4 | In GA4, save a comparison excluding Direct + Country in (China, Singapore). Judge growth by **engaged sessions**. | You (GA4 UI) | 5 min |
| 5 | Start the passport rewrites Google is rejecting (Spain, Netherlands, Japan, Portugal, Sweden, Schengen), from official sources only. | `src/i18n/passport/*.json` | M each |

## Medium (within 1 month)

| # | Action | Where | Effort |
|---|---|---|---|
| 6 | Collapse the 2-hop redirect: make the apex → www rule go straight to the slashless URL (Cloudflare redirect rule or `_redirects`). | Cloudflare / `public/_redirects` | S |
| 7 | ~~Measure CWV~~ Done: homepage mobile scores 99 (LCP 1.7 s, TBT 80 ms, CLS 0.001). Optional: spot-check one heavy tool page (e.g. `/compress`) the same way. | You | S |
| 8 | Optional bot reduction: Cloudflare Bot Fight Mode, or a WAF challenge for no-referrer traffic from CN/SG. Verify Googlebot and Bingbot stay allowed. | You (Cloudflare settings) | S |
| 9 | Strengthen or merge the two crawled-not-indexed guides (`twitter-image-size-guide`, `passport-photo-requirements-guide`). | blogs | M |

## Low (backlog)

| # | Action |
|---|---|
| 10 | Add `includeSubDomains` to HSTS (only if every subdomain is HTTPS). |
| 11 | Consider `llms-full.txt` (optional). |
| 12 | FAQPage schema on the homepage earns no rich result (restricted type). Keep it or drop it; no SEO effect either way. |

## Watch, don't act (next 2–4 weeks)
- GSC Pages report: "Duplicate, Google chose different canonical" (258) should fall and "Alternate page with proper canonical tag" should rise. Click **Validate fix** only after the count starts dropping.
- GSC impressions for non-brand queries. They're appearing again at positions 30–50. Read success as impressions first, then position, then clicks.
- GA4 engaged sessions/day (now ~12–16, up from ~4).
