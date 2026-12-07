# Content rewrite plan, December 2026

Based on the three research files in `docs/competitor-research-2026-12/` (image-tools.md, pdf-and-passport.md, blogs.md). Nothing here is committed or deployed until the site owner approves.

## Ground rules (every workstream)

1. **Copy only promises what the tool does.** Check the component code before writing. Features competitors have and we lack go in the "Product gaps" list at the end of this file, never in copy.
2. **Facts need official sources.** Passport and ID rules come from the issuing government. Platform image sizes come from the platform's own help centre. Link the source in `requirements.sources` (tools and presets can reuse this block) or in the article, with a "checked" month.
3. **No copied competitor text.** Competitors guided structure, topic coverage and FAQ themes only.
4. **No invented authority.** No fake personas, years of experience or test results we didn't run.
5. **English first.** The locale files are untouched; untranslated locale pages point their canonical to English.
6. **Lead with our real differentiator:** files are processed in the browser and never uploaded, with batch ZIP on resize/compress, and no sign-up or watermark.

## Template additions (done)

`src/layouts/ToolPageLayout.astro` now has two optional blocks, which content JSON can use:
- `sections`: `[{ h2, paragraphs?[], list?[], table?: { headers[], rows[][] } }]`, rendered after How-to and before FAQ.
- `related_tools`: `{ h2, links: [{ label, href, text? }] }`, rendered after FAQ.

FAQ uses `faq.items: [{q, a}]` (any count). The `requirements` block (table, notes, sources, checked) works for any page.

## Workstreams and file ownership

| # | Workstream | Owns these files |
|---|---|---|
| 1 | Core tool copy | `src/i18n/tools/{resize,crop,compress,jpeg-to-png,jpeg-to-webp,png-to-webp,webp-to-jpeg,webp-to-png,invert,lighten,saturate,round-corners}-en.json` |
| 2 | Presets and KB-size pages | `src/i18n/presets/*-en.json`, `src/i18n/compress-sizes/*`, `src/pages/compress/[size].astro`, `src/pages/compress.astro` (size links only), preset dimensions in `src/utils/i18n.ts` and `src/components/ImageResizer.tsx` (only to fix verified wrong sizes) |
| 3 | PDF tools and passport hub | `src/i18n/tools/{compress-pdf,merge-pdf}-en.json`, `src/pages/passport.astro` |
| 4 | Blog fixes and new guides | `src/pages/blogs/*` |
| 5 | Passport countries A | `src/i18n/passport/{india,bangladesh,japan}.json` |
| 6 | Passport countries B | `src/i18n/passport/{portugal,sweden,germany,philippines}.json` |

Done before this plan: `spain.json`, `netherlands.json` (official sources, December 2026).

## Priority content changes

- Remove over-promises: resize (target KB, quality slider, GIF, print sizes at 96 dpi), crop (circle crop, 3:1), compress (PNG lossless), compress-pdf (Low/Medium/High), merge-pdf (drag and drop).
- Expand thin pages: `/resize` 1,200–1,800 words, `/compress` 900–1,200, presets 600–900, converters and filters 600–900, each with 6–10 FAQs and related tools.
- Tool-intent H1s ("Invert Image Colors Online", not "How to Invert a Photo").
- Fix preset specs against platform help pages (Facebook cover, Instagram portrait, Pinterest mismatch).
- New KB pages: 10, 30, 200 and 500 KB (the compressor already supports any target).
- Blogs: remove invented personas and wrong platform claims, fix dead links and links to tools that don't exist, add a size table, an updated date and official links. Add new guides only where a real tool is the CTA.
- Passport hub: body copy, FAQ, links to verified country pages.

## Not in this round (needs the owner's decision)

- New routes for pixel-size presets (600x600, 1080x1350, 1920x1080, 2x2 in): these touch the multi-language preset system.
- Exam-form pages (SSC, UPSC): every spec must come from a current official notice; plan separately.
- Compress-to-PDF-size pages, image-to-PDF and screenshot-to-PDF tools: these need tool work.

## Product gaps (do not claim in copy)

Background removal and auto face-crop for passport photos; HEIC input; quality slider on resize and converters; compression levels, target size and grayscale for PDF; drag-and-drop reorder in merge; circle crop and numeric crop; DPI choice for print sizes; lossless WebP; a KB range (min–max).
