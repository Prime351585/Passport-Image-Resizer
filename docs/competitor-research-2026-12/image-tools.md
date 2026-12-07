# Competitor content research: core image tools

Date: 6 Dec 2026. Scope: /resize, /crop, /compress (+ /compress/20kb, /50kb, /100kb), the five converters, /invert, /lighten, /saturate, /round-corners, the resize presets and the crop presets.

Method: standard web searches on 1-3 head queries per tool (the search tool returns US-leaning results, so Indian-market pages such as imresizer, simpleimageresizer and onlineresult.in were also checked directly, because our GSC queries skew towards exam forms and KB targets). Each ranking page was fetched and summarised. All findings below are paraphrased. Word counts are estimates of main content, excluding nav and footer. Schema could not be read from rendered text on any page, so "schema" is noted only where it was visible.

Our own copy was read from `src/i18n/tools/*-en.json`, `src/i18n/presets/*-en.json` and `src/i18n/compress-sizes/*.json`, and capabilities were checked in `src/components/*.tsx` and `src/pages/*.astro`.

---

## Top 10 highest-impact changes

1. **Remove promises the tools cannot keep. These are accuracy bugs, not just SEO issues.** (Details are in "Our real capabilities" below.)
   - `/resize` copy promises a target file size, a "Quality slider" and GIF input. None of these exist on that tool.
   - `/crop` promises a "Circular Crop" option. There is none.
   - `/compress` says PNG is compressed losslessly or to indexed colours. In fact it is converted to JPEG or WebP.
   - `/resize` presents inches and cm as print sizes, but they are converted at 96 dpi. A "4x6 in" resize gives 384x576 px, which is useless for print.
2. **Rebuild `/resize` as a hub of roughly 1,200-1,800 words.** imresizer (about 2,000 words with 13 H2s) and Adobe (about 1,600 words with 13 FAQs) are the depth benchmarks. Add these sections: resize vs compress, the DPI and print maths, how to avoid stretching (our Exact/Fit/Fill/Crop modes), upscaling limits, and when you need both pixels and KB. Also add a "Popular sizes" link grid.
3. **Build a pixel-size and use-case page cluster from the existing preset engine.** imresizer and instasize each have 30-130 size and ratio pages, for example 600x600, 1920x1080, 1080x1350, 2x2 in, 3.5x4.5 cm, 4x6 in and A4. We have 6 resize presets.
   - Highest-value additions: 600x600, 1080x1350 (Instagram portrait), 1920x1080, 2x2 inch / 600x600 (US passport-style), 3.5x4.5 cm, and 1:1 / 16:9 / 4:5 ratio pages.
4. **Add exam-form landing pages (photo and signature for SSC, UPSC and similar), linked from `/compress/20kb` and `/compress/50kb`.**
   - Competitors: onlineresult.in has about 46 presets, simpleimageresizer has SSC CGL and CHSL pages, and imresizer has KB pages plus passport pages.
   - Our 20/50 KB pages already explain what fits better than any competitor. What they lack is the exam names and spec tables that searchers type.
5. **Expand the `/compress` hub from about 280 words to about 900-1,200.** It is our thinnest page.
   - Content to add: a quality vs target-size explainer, what "Auto (smallest file)" does, a JPEG vs WebP vs PNG table, KB = 1000 vs 1024 bytes, why PNG becomes JPEG, and a links block to 20/50/100 KB.
   - Also add 10, 30, 200 and 500 KB pages. Cloudinary has 20 KB-target pages and W3Schools and Zamzar about 10 each. The tool's chips already offer 200 and 500.
6. **Rewrite titles and H1s to lead with the head query and a differentiator that only we can claim:** in-browser, no upload, batch with ZIP. Change the "How to Invert a Photo" and "How to Lighten a Photo" H1s to tool-intent H1s ("Invert Image Colors Online", "Brighten / Lighten Photo Online"), and move the how-to wording into an H2.
7. **Fix the social preset specs and widen the preset set.**
   - Our "Facebook cover" preset is 1200x630, which is the link/post-share size. Buffer gives 820x312 for covers.
   - Instagram's preferred feed size is now 4:5 (1080x1350). Buffer lists it, and so does Adobe.
   - The Pinterest size differs between `ImageResizer.tsx` (735x1102) and `PRESET_DIMENSIONS` (1000x1500).
   - Every competitor preset page carries a spec table: size, ratio, minimum width, max upload MB and formats.
8. **Raise preset pages from about 220 words to 600-900 words with a 6-10 question FAQ.**
   - imresizer's YouTube page has 12 FAQs, including why YouTube rejects a thumbnail, the 2 MB cap and non-16:9 sources.
   - imresizer's 3000x3000 page has 8 FAQs.
   - Our presets have 2-4 FAQs, and one crop FAQ says "YouTube posts" instead of thumbnails.
9. **Make the privacy claim specific and put it in every title, meta description and first paragraph.**
   - Only a few competitors process images in the browser: imresizer, BIRME, W3Schools, ezgif in local mode, Buffer and onlineresult.
   - Big players upload files and auto-delete them: ezgif after 1 h, TinyPNG after 48 h, simpleimageresizer after 24 h, Convertio within 24 h.
   - "Never uploaded" combined with "batch ZIP" and "no sign-up or watermark" is a three-part angle that only BIRME and imresizer match.
10. **Add Organization, FAQPage-ready markup consistency and a "last checked" date on spec-bearing pages (presets, KB, exam).** Competitors with specs (onlineresult, simpleimageresizer, Buffer) were criticised for having no sources or dates. We already have `sources` / `checked` fields in the JSON schema but they are empty everywhere. Fill them for platform specs, citing YouTube, Meta and Pinterest help pages.

---

## Our real capabilities (copy must stay inside these)

| Tool | What it really does | What the copy currently over-promises |
|---|---|---|
| Resize (`ImageToolContainer` + `ImageResizer`) | Batch (multiple files, ZIP). Units px / % / mm / cm / in, with in, cm and mm converted at **96 dpi**. Lock aspect ratio. Methods: Exact, Fit (pads with **white and forces JPEG**), Fill, Crop (centre). 10 built-in presets. Output keeps the **source format** at fixed 92% quality. Input JPG / PNG / WebP, max 20 MB each. | "file size" in the meta description, "Smart Compression (Reduce File Size/KB)", a "Quality slider" FAQ, GIF input, "print" sizes, "bicubic" claim |
| Crop (`CropToolContainer`) | **Single image.** Free, 1:1, 16:9, 4:3, 3:2, 9:16 plus a preset ratio. Drag handles. Preset pages scale the output to exact px. Keeps format, JPEG at 95%. 20 MB. | "Circular Crop for Profile Pictures" (feature list and FAQ q3), "Twitter/X Header (3:1)" preset (no 3:1 button). Pixel X/Y/W/H numeric entry does not exist. |
| Compress (`CompressToolContainer`) | Batch + ZIP. "By quality" slider or "To a file size" (max KB, chips for 20/50/100/200/500, 1 KB = 1000 B, quality floor 60%, auto-downscales and reports the new px). Output: Auto / JPEG / WebP / PNG. PNG is converted to JPEG, or to WebP if it has transparency. **No minimum-KB option.** | FAQ on "PNG lossless / indexed colours" and "optimizes file structure and metadata" |
| Converters (`ConvertToolContainer`) | Batch + ZIP. Output JPEG / PNG / WebP at fixed quality 0.9. Input JPG / PNG / WebP. | Fine (recently rewritten) |
| Invert / Lighten / Saturate (`FilterToolContainer`) | Batch + ZIP. Intensity slider: invert 0-100%, lighten 0-200%, saturate 0-300%. Keeps format, JPEG at 92%. | Fine |
| Round corners (`RoundCornerToolContainer`) | Batch. One radius slider (% of half the short side), all four corners equal. PNG output with transparent corners. | Fine |

**Product gaps that come up repeatedly in competitor pages** (do not write these as copy):

- HEIC input (imresizer, simpleimageresizer, Adobe, TinyPNG, ezgif)
- GIF and animated input (iLoveIMG, ezgif)
- Minimum and maximum KB range (onlineresult, ExamDetail)
- Pixels plus KB in one step (imresizer's "resize and reduce")
- Real DPI choice of 72 / 150 / 300 (imresizer)
- Per-corner radius and a circle preset (Cloudinary, Miniwebtool)
- Channel-specific invert (ezgif, imageonline.io)
- Crop by numeric px (iLoveIMG, Cloudinary)
- Batch crop
- Focal-point / smart crop (BIRME, Adobe)
- Quality slider on converters (ezgif, CloudConvert)
- Background colour for transparent-to-JPG (ezgif)
- Name and date strip for exam photos (onlineresult)
- Import by URL or paste (ezgif, iLoveIMG Drive/Dropbox)

---

## 1. /resize: "resize image online", "image resizer free", "photo resizer", "picture resize", "make picture smaller", "shrink image"

**SERP observed:** Adobe Express / Firefly (many country copies), Wix, Shutterstock, Canva, Freepik, imgflip, Fotor, WPS, imresizer, BIRME, simpleimageresizer, iLoveIMG, imageresizer.com. The "make picture smaller" and "shrink image" queries return informational guides (Cloudinary, CorelDRAW, Computer Hope, askleo), which shows mixed intent.

| Page | Title / H1 pattern | Words | Outline (H2s) | Tool above the fold | FAQ topics | Angles / trust |
|---|---|---|---|---|---|---|
| https://imresizer.com/image-tools/resize | "Image Resize Tools — Pixels, Inches, CM, MM"; H1 "Resize Images Online" | ~2,000 | Core tools; Use cases (web / print / ID); Templates; Popular pixel sizes; Aspect ratios; Print sizes; ID photo sizes; By format; Tips (unit, DPI, no-stretch, upscaling, size + KB); Blog; FAQ; More tools | px / in / cm / mm, 134 templates, width + height + max KB in one step, batch of 12, format change | Unit tools vs main tool; resize vs compress; batch; blurry print; formats; signup | Local in-browser processing, no login, no watermark, "since 2015", Trustpilot link. Huge internal-link grid to size pages. |
| https://www.adobe.com/express/feature/image/resize (now Firefly) | "Free Image Resizer \| Adobe Firefly"; H1 is a benefit sentence | ~1,600 | Resize for any project; How to (5 steps); Why use; More features; FAQ (13) | JPG / PNG / WebP up to 50 MB, single file, ratio presets + social presets, px / in / cm / mm, quality toggle, focal point, rotate / flip | How to; exact dimensions; keep aspect ratio; social; product images; quality; formats; phone; free | Brand, needs an Adobe account for full use |
| https://www.iloveimg.com/resize-image | H1 "Resize IMAGE" | ~130 | One H2 only | By px or %, "max size" vs exact, keep ratio, do not enlarge, 25 / 50 / 75% shortcuts, batch, Drive / Dropbox | none | Ranks on brand and links; per-format child pages (/resize-jpg, /resize-png …) |
| https://imageresizer.com/ | "Image Resizer \| Easily Resize Images Online for FREE"; H1 "Image Resizer" | ~330 | Six benefit H2s (quality, fast, easy, anywhere, privacy, free); How to | Single image (bulk on a separate page) | none | Uploads with SSL and 6 h deletion, "since 2012" |
| https://www.birme.net/ | "Bulk Image Resizer Online - Resize Multiple Images Free"; H1 "Bulk Image Resizing Made Easy" | ~1,600 | About; FAQ (12) | Batch, smart focal crop, borders, watermark, rename pattern, JPEG / WebP / AVIF + quality, ZIP | Batch, uploads, formats, ZIP, quality, price, focal | No upload (repeated), 50k+ monthly users, desktop-first |
| https://www.simpleimageresizer.com/ | "Simple Image Resizer - Resize Images Online Free Without Losing Quality" | ~380 | Free online photo resizer; Resize photos; FAQ (3) | % or px, Stretch / Auto crop / Manual crop / Fit with white / black / blur fill, 3 files free, 7 formats incl. HEIC | Free; mobile; quality | Uploads deleted after 24 h. Links to KB, dimensions, print, social, SSC CHSL pages. |

**(a) What top pages cover that we don't**
- A "Resize vs compress" explanation (pixels vs KB).
- DPI maths: px = inches x dpi, with a table such as 4x6 in at 300 dpi = 1200x1800.
- Upscaling limits.
- A "Popular sizes" and "ratios" link grid.
- Use-case blocks for web, social, print and forms.
- Per-format resize mentions.
- 8-13 FAQs.
- Explicit file-size and format limits.

**(b) Title / H1 / meta**
- Title: `Image Resizer – Resize Photos in px, %, cm or inches, Free | Resize-It` (keep it under about 60 characters; drop "Securely").
- H1: `Resize Image Online`
- Subtitle: say batch and no upload in one line.
- Meta: say "Resize one photo or a whole batch to exact pixels or a percentage. Runs in your browser, nothing uploaded, no sign-up." Do **not** say file size.

**(c) H2 outline**
1. Resize images (tool)
2. How to resize an image (4 steps, using our real UI names)
3. Exact, Fit, Fill or Crop: which mode to use (table). Note that Fit pads with white and saves JPEG.
4. Resize vs compress: making a picture smaller in pixels or in KB, with links to /compress and /compress/20kb. This targets "make picture smaller" and "shrink image".
5. Popular sizes and presets (link grid: existing presets + new size pages)
6. Pixels, %, cm and inches: what the units mean. State honestly that cm and inches are converted at 96 dpi (screen size), and that for print you should enter pixels (e.g. 1200x1800 for 4x6 in at 300 dpi).
7. FAQ

FAQs to include:
- Will resizing reduce quality or blur?
- Can I enlarge a small image?
- How do I resize without stretching?
- How do I resize many photos at once? (yes, ZIP)
- Can I make the file smaller in KB? (point to the compressor)
- How many pixels do I need for a 4x6 / A4 print?
- Which formats are supported? (JPG, PNG, WebP, up to 20 MB)
- Does it work on a phone?
- Are my photos uploaded?

**(d) Word count:** 1,200-1,800.

**(e) Features to state:**
- Batch + ZIP. Competitors limit or upsell it: simpleimageresizer allows 3 free, imresizer caps at 12, Adobe takes 1, and imageresizer.com puts bulk on a separate page.
- % scaling.
- Four resize modes.
- Lock ratio.
- 10 social presets.
- No upload, no sign-up, no watermark.

Product gaps:
- Quality slider and output-format choice on resize
- Max-KB-while-resizing
- Real DPI selection
- "Don't enlarge" option
- HEIC
- Focal-point crop

---

## 2. /crop: "crop image online"

**SERP observed:** Adobe Express / Firefly, Cloudinary, Pixlr, Wondershare, Fotor, img2go, Photopea tutorial, Kapwing, QuillBot, iLoveIMG blog, Picsart, Freepik, MyEdit (social presets), visualwatermark (batch of 10), resizepixel.

| Page | Title / H1 | Words | Outline | Tool | FAQ | Angles |
|---|---|---|---|---|---|---|
| https://www.adobe.com/express/feature/image/crop | "Free Crop Image Tool \| Adobe Firefly" | ~1,500 | Quickly crop; How to (steps); Why use; Testimonials; More; FAQ (10) | Preset ratios, freeform, custom dims, lock; JPG / PNG / WebP, 50 MB | How to; screenshot; PDF; quality; uses; free; pro use; vs others; Mac | No watermark, quality preserved |
| https://cloudinary.com/tools/crop-image | H1 "Crop Image" | ~800 | Upload; At scale; Why (browser, precise, ratio presets, quality, scale, formats); 3 steps; Beyond; FAQ (5) | Free / 1:1 / 4:3 / 3:2 / 16:9 / 9:16, numeric X / Y / W / H, output Auto / JPG / PNG / WebP | What is it; how; free; API; uses | 5.0 rating (25), ISO / SOC seals, no watermark. No platform crop pages. |
| https://www.iloveimg.com/crop-image | H1 "Crop IMAGE" | ~35 unique | 1 H2 | Numeric W / H / X / Y in px, JPG / PNG / GIF | none | Brand only |

**(a) Gaps vs ours:**
- Competitors cover cropping screenshots, quality after crop, crop vs resize, and choosing a ratio per platform. They also include a ratio table (1:1, 4:5, 16:9, 9:16, 3:2, 2:3) with typical uses.
- Our page lists Twitter 3:1 and a circular crop, neither of which exists.

**(b) Title / H1 / meta**
- Title: `Crop Image Online – Free Photo Cropper, No Upload | Resize-It`
- H1: `Crop Image Online` (keep).
- Meta: say "Crop to 1:1, 16:9, 4:3, 3:2 or 9:16, or freehand. Runs in your browser, no sign-up, no watermark."

**(c) H2s**
1. Crop your image (tool)
2. How to crop a photo
3. Which aspect ratio to choose (table of ratio, typical use and link to the crop preset page)
4. Crop for social media (links to the 4 crop presets + new ones)
5. Crop vs resize (link /resize)
6. FAQ

FAQs to include:
- Does cropping reduce quality?
- How do I crop a screenshot?
- How do I crop to a square for Instagram or a profile photo?
- Can I make a circular profile picture? (Yes: crop 1:1 here, then use /round-corners at 100%. This is a real two-step workflow.)
- What formats?
- Uploaded?

**(d) Words:** 700-1,000.

**(e) State:** ratios including 9:16, drag handles, original format kept, preset pages that output exact px, no watermark, no sign-up.

**Product gaps:**
- Circle crop
- Numeric px entry
- Batch crop
- Rotate / flip
- 4:5 and 3:1 ratio buttons

**Crop presets** (`crop-*-en.json`, about 218 words each). Raise to 500-700 words. Add a spec table (target px, ratio, safe zone) and 5-6 FAQs. Fix "official size for YouTube posts", which should say thumbnails. Add crop-instagram-portrait (4:5) and crop-instagram-story (9:16) pages.

---

## 3. /compress: "compress image online", "reduce image size"

**SERP observed:** Adobe Express, Cloudinary, img2go, Picsart, Wondershare, Wix, Gumlet, Fotor, xconvert, Watermarkly, TinyPNG, iLoveIMG.

| Page | Title / H1 | Words | Outline | Tool | FAQ | Angles |
|---|---|---|---|---|---|---|
| https://tinypng.com/ | "TinyPNG – Image Compressor: AVIF, JPEG XL, WebP, PNG, JPEG"; H1 is about smart compression for faster websites | ~1,500 | Compare slider; Testimonials; FAQ (~20); How it works; Pricing | 20 images / 5 MB free, many formats | Why compress; WebP; formats; privacy; lossy; PNG / JPG how; metadata; free | Customer logos, 4.0 (236), deletes after 48 h |
| https://cloudinary.com/tools/compress-image | H1 "Compress Image" | ~800 | Upload; Programmatic; Why; How; Beyond; FAQ (7) | Upload only | What is compression; why; safe; target size; formats; specific size | Links to 20 KB-target pages + 20 JPG-target pages. Format lists contradict each other. |
| https://www.iloveimg.com/compress-image | H1 "Compress IMAGE" | ~80 | 1 H2 | Batch, JPG / PNG / SVG / GIF | none | Brand |

**(a) Gaps vs ours:** our hub is about 280 words with 3 FAQs. Competitors explain:
- lossy vs lossless
- what quality % means
- metadata
- "target size" (Cloudinary has this as an FAQ)
- format choice (TinyPNG's "smallest format")
- a deep KB-page link block

**(b) Title / H1 / meta**
- Title: `Compress Image to a Target KB or by Quality – Free | Resize-It`
- H1: `Compress Image Online`
- Meta: say "Shrink JPG, PNG or WebP by quality, or to an exact maximum KB (20, 50, 100 KB…). Batch with ZIP. Nothing is uploaded."

**(c) H2s**
1. Compress images (tool)
2. How to compress (two modes)
3. By quality or to a file size: which to use
4. Output format: Auto, JPEG, WebP or PNG (table: when each is smallest, transparency). State that PNG input is converted.
5. Compress to a specific size (cards for 20 / 50 / 100 + new 10 / 30 / 200 / 500 KB pages)
6. Tips: crop first, resize first, plain backgrounds
7. FAQ

FAQs to include:
- Will it look blurry? (quality floor of 60%)
- Why did my image get smaller in pixels?
- Why is my PNG now a JPG?
- KB 1000 vs 1024
- Can I compress many images at once?
- Can I compress a PDF? (link /compress-pdf)
- Uploaded?

**(d) Words:** 900-1,200.

**(e) State:**
- Exact max-KB mode with honest pixel reporting. Cloudinary is vague here, and W3Schools does it single-image only.
- Batch ZIP.
- Auto smallest format.
- No upload.

**Gaps:**
- Min-KB
- HEIC / GIF / AVIF input
- Metadata / EXIF strip control
- Per-file before/after size list

---

## 4. /compress/20kb, /50kb, /100kb: "compress image to 20kb / 50kb / 100kb"

**SERP observed:** Cloudinary (20 / 50 / 100 + JPG and PNG variants), W3Schools, CapCut articles, Zamzar, WPS, Fotor, Wondershare, Smallpdf blog, originality.ai, wavespeed, a Product Hunt tool for SSC / passport, a Chrome extension.

| Page | Title / H1 | Words | Notes |
|---|---|---|---|
| https://cloudinary.com/tools/compress-image-to-20kb | H1 "Compress image to 20kb" | ~950 (~350 tool-specific) | Templated. Copy mentions 50 KB by mistake and the 100 KB page refers to "80KB". 4-6 FAQs. No exam or government angle. |
| https://cloudinary.com/tools/compress-image-to-100kb | H1 "Compress image to 100 kb" | ~1,100 | Same template, title typo. |
| https://www.w3schools.com/tools/tool_image_compress_20kb.php | "Compress Image to 20 KB - W3Schools" | ~180 | In-browser, single image, output JPEG / WebP, auto-downscale, honest limitation note. No FAQ. Nav links to 10 / 50 / 100 / 200 / 500 KB, 1 / 2 MB. |
| https://imresizer.com/resize-image-to-20kb | "Resize Image to 20kb Online Free" | ~1,200 | 12 FAQs (WhatsApp DP, avatars, HEIC, already under 20 KB, government portal). Batch 12. Modes Auto / Scale / Fixed. Links to 15 / 50 / 100 / 200 / 500 KB + increase-size-in-KB. |
| https://www.zamzar.com/tools/compress-jpg-50kb/ | "Compress JPG to 50kb for Free Online" | ~420 | Use cases: job portals, sellers, intranet. Size chips 10 KB-2 MB. No FAQ. "760 million files since 2006". |

**(a) Gaps vs ours:** ours are already among the most useful pages in this group, because they show measured results and explain KB = 1000 bytes. What is missing:
- Named use cases people search for: SSC / UPSC / bank / railway forms, signatures, WhatsApp DP, job portals, scholarship forms.
- Sibling sizes: 10, 15, 30, 40, 200, 500 KB, 1 MB.
- "Increase image size in KB" for forms with a minimum (imresizer has this page).
- An "already under X KB" FAQ.
- HEIC / iPhone guidance.

**(b) Pattern:** keep `Compress Image to 20 KB Online, Free | Resize-It`. Add "Photo & Signature" to the H1 subtitle or meta. Example meta: "...for SSC, UPSC, bank and job forms. No upload."

**(c) H2s:** keep the current structure and add:
- "Common forms that ask for 20 KB": a table of form, photo px / KB and signature px / KB, with links to official notices and a checked date. Wording must avoid sounding official.
- "Signature to 10-20 KB" (sub-section)

FAQs to add:
- My image is already under 20 KB, what happens?
- Can I compress an iPhone (HEIC) photo? (Convert first; HEIC is a product gap.)
- My form needs at least 10 KB; how do I increase the size? (Use the quality mode at a higher %, or resize up. Be honest.)
- 20 KB vs 20 KiB (already covered)

**(d) Words:** 800-1,100.

**(e) State:**
- Lands under the limit with both the 1000 and 1024 conventions (unique and true).
- Quality floor of 60%.
- Reports the new pixel size.
- Batch.
- In-browser, which matters for ID photos.

**Gaps:**
- Min-max KB range
- Pixels + KB in one pass (e.g. 200x230 px and 20-50 KB)
- Name and date strip

---

## 5. /jpeg-to-png: "jpg to png"

**SERP observed:** Adobe (Express + Photoshop online), Cloudinary, Zamzar, W3Schools, Pixlr, Wix, Convertio, Wondershare, CloudConvert, Soda PDF, wallpapers.com.

| Page | Title / H1 | Words | Outline | Tool | FAQ / explainer | Trust |
|---|---|---|---|---|---|---|
| https://convertio.co/jpg-png/ | "JPG to PNG Converter — Online Tool — Convertio" | ~1,000 | Transform (lossless, private, everywhere); How to; About formats; FAQ (6); Related; Specific converters | 1 GB, batch, Drive / Dropbox / URL | Why convert; programs; quality myth; size; batch; price | 4.6 from about 420k votes, files-converted counter, deletes within 24 h |
| https://cloudinary.com/tools/jpg-to-png | H1 "JPG to PNG" | ~1,400 | Upload; Programmatic; Why; How; Beyond; FAQ (5) | Batch | What is JPG / PNG; batch; optimise; other tools | Ratings, ISO / SOC seals |
| https://cloudconvert.com/jpg-to-png | "JPG to PNG \| CloudConvert" | ~240 | Select file; JPG / PNG boxes | Resolution / quality / size options | none | Munich GmbH, security page |

**(a)** Ours (about 550 words, with a comparison table and quality-myth FAQ) is already better than CloudConvert and matches Convertio's best angle. Missing:
- the "transparent background" FAQ (we cover it in notes; promote it to an FAQ)
- "Which programs open PNG"
- a "related conversions" link block (all 5 converters + compress)
- file limit (20 MB) and supported input stated

**(b)** Keep the title. H1 `JPG to PNG Converter`. Meta: add "batch ZIP" (already there).

**(c)** Add an H2 "Other converters" (link grid) and FAQs:
- Does PNG make a transparent background?
- Max file size / how many at once?
- Can I convert PNG back to JPG? (Yes; the format dropdown has JPEG)
- Does it work on iPhone / Android?

**(d)** 600-900.

**(e) State:** batch, ZIP, format dropdown on the same page, no upload, no watermark.

**Gaps:** HEIC input (Adobe accepts it), URL import, transparency tools.

---

## 6. /jpeg-to-webp and /png-to-webp: "png to webp", "jpg to webp"

**SERP observed:** WPS, Cloudinary, Zamzar, ezgif, W3Schools, Pixlr, Smashing Magazine (cwebp), CloudConvert, Kapwing, FreeConvert, Convertio, Wondershare, Pixelcut, inPixio.

| Page | Title / H1 | Words | Outline | Tool | FAQ |
|---|---|---|---|---|---|
| https://ezgif.com/png-to-webp | H1 "PNG to WebP image converter" | ~700 | Convert PNG / APNG; How; Why; Quality setting (tiers: 90-100 graphics, 75-89 photos, 50-74 thumbs); FAQ (5) | Quality 0-100, APNG to animated WebP, batch local mode, ZIP, 200 MB | What is WebP; loses quality?; transparency kept?; APNG; free |
| https://pixlr.com/converter/png-to-webp | H1 "Free PNG To WEBP Converter" | ~800 | Popular conversions; Why (speed, batch, easy); How (3 steps + benefit H3s: site speed, crisp, storage, bulk); More; FAQ (5) | 20 files / 20 MB, ZIP | What is WebP; PNG vs WebP; why WebP; free; transparency + animation |
| https://cloudconvert.com/png-to-webp | "PNG to WEBP \| CloudConvert" | ~170 | thin | options not described | none |

**(a) Gaps:**
- Quality guidance by content type.
- Expected savings. Our own measured savings, as on the KB pages, would be stronger than the unsourced percentages competitors use.
- Browser/app support for WebP (where WebP still fails: some upload forms, older Office, email clients).
- Animated PNG / WebP behaviour. We should state that animation is not preserved, and we must check what our canvas does with APNG (it gives a first frame).

**(b)**
- Title: `PNG to WebP Converter – Smaller Files, Keeps Transparency | Resize-It` (keep the essence).
- H1: `PNG to WebP Converter`.

**(c)** Add H2s:
- "How much smaller will it be?" (measured examples)
- "Where WebP works and where it doesn't"

FAQs to add:
- Is WebP lossless here? (No: fixed quality of 90%, lossy WebP. Be honest.)
- Will animated PNG / GIF stay animated? (No)
- Does WordPress / Shopify accept WebP?

**(d)** 600-900.

**(e) State:** transparency kept, batch ZIP, no upload.

**Gaps:**
- Quality slider and lossless WebP option (ezgif and CloudConvert offer this; it is the main feature competitors highlight)
- Animated WebP
- AVIF output (TinyPNG, BIRME)

---

## 7. /webp-to-jpeg and /webp-to-png: "webp to jpg", "webp to png"

**SERP observed:** Adobe Express, Cloudinary (tool + long guide), ezgif, W3Schools, Zamzar, Wix, Canva, Tom's Guide, MakeTechEasier, wallpapers.com, Kapwing, Android Authority, Convertio, Movavi.

| Page | Title / H1 | Words | Outline | Tool | FAQ |
|---|---|---|---|---|---|
| https://ezgif.com/webp-to-jpg | "Online WebP to JPG Converter"; H1 "Convert WebP to JPG" | ~680 | H2 free + no watermark; How to; When to convert; Batch; FAQ (6) | Single or local batch, ZIP, animated WebP split into frames, JPG quality, background colour for transparency, 200 MB, URL import | What is WebP; why convert; multiple; free; quality loss; can the browser do it without a tool |
| https://www.adobe.com/express/feature/image/convert/webp-to-jpg | "Convert WebP to JPG Images for Free \| Adobe Express" | ~650 | How (3); Easily turn; Share; Go further; FAQ (5) | PNG / WebP to 40 MB | What are JPG; how free; other formats; phone; free plan |
| https://cloudinary.com/tools/webp-to-png | H1 "WEBP to PNG" | ~1,200 | template | batch | What is PNG / WebP; batch; optimise; other tools |

**(a)** Ours already has a "Why can't I open a WebP file?" FAQ, which neither Adobe nor Cloudinary has. Missing:
- the "save as JPG from browser" alternative (ezgif answers it, a good snippet target)
- animated WebP behaviour
- "When to convert" use cases (email, Word / PowerPoint, print shops, upload forms that reject WebP)
- a related-converters block

**(b)**
- Title: `WebP to JPG Converter – Open WebP Anywhere, Free | Resize-It`
- H1 `WebP to JPG Converter`.

**(c)** Add:
- H2 "When you need JPG instead of WebP"
- FAQ "Why does my browser save images as WebP?"
- FAQ "Can I save a WebP as JPG without a converter?"
- FAQ "Animated WebP?" (first frame only; verify)
- FAQ "What colour do transparent areas become?" (verify that the canvas fills white or black)

**(d)** 600-900.

**(e)** State batch, ZIP, no upload.

**Gaps:** background colour choice, JPG quality slider, animated-frame extraction.

---

## 8. /invert: "invert image colors", "invert photo"

**SERP observed:** Cloudinary, ezgif, Canva, Fotor, Kapwing, wallpapers.com, imageonline.co, Zight, Evoto, imgocr, imagetotext.info, raw.pics.io, codeitbro, imageonline.io, imagy.app.

| Page | Title / H1 | Words | Outline | Tool | FAQ |
|---|---|---|---|---|---|
| https://www.fotor.com/features/invert-colors/ | "Color Inverter: Invert Image Colors & Create Negative Images \| Fotor"; H1 "Invert Image Colors Online for Free" | ~880 | What is an inverter; How to; Create negative; When to use (effects, contrast, art, film negatives, accessibility); Highlights; More colour tools; FAQ (6); CTA | Editor Adjust > Invert; JPG / PNG / WebP / HEIF | What does invert mean; on phone; opposite of red; inverse of yellow; photo to negative; RGB |
| https://ezgif.com/invert-colors | "Invert Image Colors Online (Negative Effect)" | ~200 | Full vs channel inversion; Preserve transparency; Formats | Full or R / G / B channel; keeps alpha; animated GIF / WebP / APNG; 200 MB | none |
| https://cloudinary.com/tools/color-inverter | H1 "Color Inverter" | ~800 | template | Output format + quality, single image | What / how / free / API / uses |

**(a) Gaps:**
- "What colour is the opposite of X" (Fotor gets snippet-style queries such as the opposite of red or yellow), plus a colour pairs table.
- "How to invert on iPhone / Android / Windows / Mac" (built-in options; informational and helpful).
- "Invert a scanned document or a dark-mode screenshot".
- Our H1 "How to Invert a Photo" is a how-to phrasing on a tool page. Search intent is tool-first.

**(b)**
- Title: `Invert Image Colors Online – Free Photo Negative Maker | Resize-It`
- H1: `Invert Image Colors`
- Meta: mention batch, partial intensity and kept transparency.

**(c)** H2s:
1. Tool
2. How to invert an image
3. What inverting does (keep the current table)
4. Colour opposites (table: red-cyan, green-magenta, blue-yellow, black-white)
5. Common uses (keep)
6. Invert on phone or computer without an app (short)
7. FAQ (add "opposite of red / yellow", "turn a negative into a photo" (exists) and "invert a PDF or screenshot")

**(d)** 700-1,000.

**(e) State:** partial-intensity slider (Fotor, Cloudinary and Canva do not have one), batch ZIP, transparency kept, no upload.

**Gaps:** channel-specific invert, animated GIF.

---

## 9. /lighten: "how to lighten a photo", "brighten photo"

**SERP observed:** Adobe Express brighten (many country copies), Adobe HelpX (Photoshop web dodge), Adobe "image brightener" discover pages, CapCut guide, Adobe Learn tutorial. Adobe dominates.

| Page | Title / H1 | Words | Outline | Tool | FAQ |
|---|---|---|---|---|---|
| https://www.adobe.com/express/feature/image/brighten | "Brighten Images Online for Free \| Adobe Express"; H1 "Brighten your photos for free online." | ~700 | How to (3); Auto brighten; More; FAQ (5) | Brightness slider + auto + contrast / highlights / shadows / saturation / warmth | Phone; social; specific part; does size / quality change; free |

**(a) Gaps:**
- The intent splits between "brighten photo online" (tool) and "how to lighten a photo" (tutorial). Adobe takes the tool intent with a brighten title. We should target both: H1 on brighten / lighten, and an H2 with the how-to.
- Missing:
  - "brighten vs exposure vs shadows" explanation
  - "lighten only part of a photo" (honest: our tool is global; suggest crop or use an editor)
  - "brighten a dark scanned document"
  - "lighten a photo for a passport or ID form" (we already warn about background colour, a strong and unique angle)

**(b)**
- Title: `Brighten / Lighten Photo Online – Free, No Upload | Resize-It`
- H1: `Lighten a Photo Online`
- Keep "How to lighten a photo" as an H2.

**(c)** H2s:
1. Tool
2. How to lighten a photo
3. How the brightness slider works (keep table)
4. Fix a dark photo: tips (keep)
5. Brightness vs exposure vs contrast (short)
6. FAQ (add "Does brightening reduce quality or size?", "Can I brighten just the face/background?" (no, global only), "Lighten a scanned document")

**(d)** 700-1,000.

**(e) State:** batch, also darkens, keeps format, no account. Adobe requires a sign-in to edit.

**Gaps:** auto-enhance, contrast / shadows / highlights sliders, before/after preview toggle (check whether ours has one).

---

## 10. /saturate: "saturate image", "increase saturation"

**SERP observed:** Kapwing (many locales), Fotor, wallpapers.com, Dreamina (CapCut), Adobe HelpX.

| Page | Title / H1 | Words | Outline | Tool | FAQ |
|---|---|---|---|---|---|
| https://www.kapwing.com/tools/saturate/image | "Saturate Image — Change Photo Saturation Online" | ~1,200 | Hero H3s; Industries; How to; What's different; FAQ (8) | Saturation, warmth, tint, exposure… Watermark on free exports | Free?; watermark?; what is saturation; quality; formats; brightness effect; keep editing; video |
| https://www.fotor.com/features/image-saturation/ | "Image Saturator - Change Saturation of Image Online Free" | ~630 | How (3); Easy; Increase intensity; Desaturate; Designs; More; FAQ (2); CTA | Slider + numeric | What is saturation; vibrance vs saturation |

**(a) Gaps:**
- "Saturation vs vibrance".
- "Desaturate / black and white". We have it as an FAQ; Fotor gives it a whole H2.
- Use cases: product photos, real estate, landscapes.
- A "no watermark" statement. Kapwing's free tier watermarks exports, which is a direct differentiator.

**(b)**
- Title: `Saturate Image Online – Boost or Remove Colour, Free | Resize-It`
- H1: `Change Image Saturation` (or keep "Image Saturation Tool" but add "saturate").

**(c)** Add:
- H2 "Increase saturation" / "Desaturate or make black and white"
- H2 "Saturation vs vibrance" (explain that our slider is plain saturation)
- FAQ "Is there a watermark?"

**(d)** 600-900.

**(e) State:** 0-300% range (0% = greyscale), batch, no watermark, no upload.

**Gaps:** vibrance, warmth / tint.

---

## 11. /round-corners: "round corners image", "rounded corners image"

**SERP observed:** Cloudinary, ezgif, wallpapers.com, Fotor (the URL now redirects to a photo-frame editor), onlinetools.com, dev.to tutorial, Miniwebtool, WaveSpeed, cocoshot, GIMP docs.

| Page | Title / H1 | Words | Outline | Tool | FAQ |
|---|---|---|---|---|---|
| https://cloudinary.com/tools/round-corners-image | H1 "Round Corners Image" | ~900 (~400 on-topic) | Upload; Bulk; Why; 3 steps; Beyond; FAQ (5) | Presets (subtle → pill, circle), **per-corner** values, output Auto / PNG / JPG / WebP, quality | What / how / free / API / uses |
| https://ezgif.com/rounded-corners | H1 "Round corners of GIF, image, or animation" | ~300 | How to; Corner radius; Background colour | Radius in px or %, transparent / white / black / custom background, animated | none |
| https://www.fotor.com/features/round-corners/ | Redirects to "Photo Frame Editor" | n/a | n/a | Fotor folded this into a frames page. The query is up for grabs. |

**(a) Gaps:**
- A preset vocabulary (subtle / medium / large / pill / circle).
- "Round corners for app icons / iOS squircle".
- "CSS border-radius equivalent" (Miniwebtool gives CSS; useful for developers).
- "Rounded corners in Word / PowerPoint / Canva".
- Ours is already accurate. Add a radius cheat sheet in px for common sizes.

**(b)**
- Title: `Round Image Corners Online – Transparent PNG, Free | Resize-It`
- H1: `Round Corners of an Image`

**(c)** Add:
- H2 "Make a circle profile picture" (crop 1:1 → 100%)
- H2 "Rounded corners for app icons, cards and thumbnails"

FAQs to add:
- Round only one corner? (Not supported; this is a product gap. Answer "all four corners are rounded equally".)
- Animated GIF? (no)
- Get the CSS value? (radius % → border-radius %)

Link to the existing blog `/blogs/round-corners-image-guide`.

**(d)** 600-900.

**(e) State:** transparent PNG output, batch ZIP, % radius consistent across sizes, no upload.

**Gaps:** per-corner radius, background colour option, WebP output.

---

## 12. Resize presets

### /resize/3000x3000: "resize to 3000x3000"

**SERP observed:** Fotor 3000 converter, Wondershare, instasize (tool + size guide), imresizer (2 URLs), Adobe community threads, resizebox, Google Groups spam.

| Page | Title / H1 | Words | Notes |
|---|---|---|---|
| https://imresizer.com/resize-image-to-3000x3000 | "Resize image to 3000x3000 pixels online free" | ~550 | 3-step H2, 8 "why" H3s, related tools, 8 FAQs (how; batch; aspect ratio; quality; free; DPI 72 / 150 / 300; formats; privacy). No album-cover angle. |
| https://www.fotor.com/features/3000-3000-image-converter/ | "3000×3000 Image Converter: Resize Image to 3000×3000 Pixels Online Free" | ~500 | Print materials angle, batch, 2 FAQs, keyword-stuffed |
| https://instasize.com/tools/image-resizer/pixels/3000x3000 | H1 "3000 x 3000 Resizer" | ~750 | Print-size-at-DPI table, a cited source, 4 FAQs (print size; digital displays; enough for print; best format), grid of about 37 other pixel pages |

**Our page (about 295 words, 4 FAQs) has the album-cover angle, which no competitor uses. Keep it and deepen it:**
- Spotify / Apple Music / DistroKid / CD Baby artwork rules: 3000x3000 minimum on some services, RGB JPG/PNG, no blurriness, max MB. Cite the services and add a checked date.
- A print-size table (3000 px = 10 in at 300 dpi, 20 in at 150 dpi).
- "What if my image is smaller than 3000 px?" (upscaling honesty).
- "Fit (white padding) vs Fill (crop)" for non-square sources. These are our real modes: Fit → white padding saved as JPEG.
- Fix FAQ q3/q4, which read as keyword stuffing ("best 3000x3000 image converter").

Recommended:
- Title `Resize Image to 3000x3000 px – Album Cover & Print, Free | Resize-It`
- H1 `Resize Image to 3000x3000 Pixels`
- 700-1,000 words, 7-8 FAQs

### /resize/youtube-thumbnail

Competitors:
- https://imresizer.com/resize-image-to-youtube-thumbnail: about 1,400 words, 12 FAQs, specs of 1280x720 / 640 min width / 2 MB, fit modes, links to 9 platform pages.
- https://buffer.com/free-tools/image-resizer/youtube: about 300 words, spec block, 4 FAQs, local processing claim.

Add:
- A spec table (1280x720, 16:9, min 640 px wide, ≤2 MB, JPG / PNG / GIF).
- "Why YouTube rejects my thumbnail" (over 2 MB → link /compress with a 2000 KB target; our target field accepts any KB).
- "Non-16:9 source" (Fill crops the centre).
- "Text readability at small size".

600-900 words.

### /resize/instagram-post

Competitors:
- https://buffer.com/free-tools/image-resizer/instagram lists 1080x1080, 1080x1350 (4:5), 1080x1920 and 1080x566, with width limits and 8 MB.
- https://www.adobe.com/express/feature/image/resize/instagram has 5 FAQs and a profile size of 110x110.

**Gap:** our preset is square-only. Instagram's recommended feed format is portrait 4:5. Add /resize/instagram-portrait (1080x1350) and /resize/instagram-story (1080x1920). The story preset already exists in `ImageResizer.tsx` presets but has no landing page. Add a spec table to each.

### /resize/facebook-cover

**Accuracy issue:** our "Facebook cover" is 1200x630. Buffer lists covers at 820x312 and posts at 1200x630.
- Either rename the page to "Facebook post / link image (1200x630)" and create a true cover page, or change the preset.
- The slug and titles target "Facebook cover", so the dimensions should change. Use a cover size checked against Meta's help page and note the mobile safe area.
- This needs a product decision. Flag it to the owner.

### /resize/pinterest-pin

`PRESET_DIMENSIONS` (1000x1500) is correct, but the quick-preset list in `ImageResizer.tsx` uses 735x1102. Align these. Add 2:3 explainer and spec FAQs.

### /resize/square

Competitors (imresizer /resize-1-1-ratio, instasize) target "square image", "1:1 ratio" and "make photo square without cropping". Our square preset pads with white (Fit), so "square without cropping" is a true and strong angle. Put it in the title: `Make Image Square Without Cropping – Free | Resize-It`.

**All preset pages: target 600-1,000 words and 6-10 FAQs, each with a spec table and a "checked" date.**

---

## 13. Page-gap opportunities (dedicated landing pages competitors have and we lack)

| Proposed page | Target query | Who has it | Feasible with current tools? |
|---|---|---|---|
| /resize/600x600 | resize image to 600x600 | imresizer (4 URLs), instasize, ExamDetail, pixa | Yes (preset) |
| /resize/1080x1350 (Instagram portrait) | instagram 4:5 size, 1080x1350 | instasize, Buffer, Adobe | Yes |
| /resize/1920x1080 | resize image to 1920x1080 | imresizer, instasize | Yes |
| /resize/instagram-story (1080x1920) | instagram story size resize | imresizer, Buffer | Yes (already in the preset list) |
| /resize/whatsapp-dp | whatsapp dp size | imresizer | Yes (640x640 already a preset; blog exists) |
| /resize/linkedin-banner, /resize/twitter-header (1500x500) | linkedin cover size, twitter header size | imresizer, Buffer | Yes (twitter 1500x500 is in the preset list; blog exists) |
| /resize/2x2-inch, /resize/3.5x4.5-cm, /resize/35x45mm | resize image to 2x2 inch / 3.5x4.5 cm | imresizer | Partly. Must be px-based (600x600, 413x531 at 300 dpi) because our unit conversion is 96 dpi. Overlaps /passport, so link rather than duplicate. |
| /resize/4x6-inch, /resize/a4 | resize image to 4x6 / A4 size | imresizer, simpleimageresizer (print page) | Only as px presets at 300 dpi (1200x1800, 2480x3508) |
| /resize/ratio/16-9, 4-3, 4-5, 9-16 | resize image to 16:9 | imresizer (6 ratio pages) | Yes (Fill/Crop) |
| /compress/10kb, /30kb, /200kb, /500kb, /1mb | compress image to 10kb / 200kb / 500kb | Cloudinary (20), W3Schools, Zamzar, imresizer | Yes (the target field is free-form; the chips already include 200 / 500) |
| /compress/signature (10-20 KB) | compress signature to 20kb, signature resize | onlineresult, simpleimageresizer, imresizer FAQ | Yes (compress + crop). Exact px needs the resize step first. |
| /exam/ssc-photo-signature, /exam/upsc-photo-signature (or a single "Exam form photo & signature" hub) | ssc photo resize 20-50kb, upsc photo size | onlineresult (about 46 presets), simpleimageresizer (SSC CGL, CHSL), spmiasacademy, docset | Partly: a 2-step flow (resize to px → compress to KB). Spec tables must cite official notices with a checked date. Product gap: one-step px + KB and min KB. |
| /increase-image-size-kb | increase image size in kb | imresizer | No: we have no "increase KB" mode. This is a product gap. |
| /resize/jpg, /resize/png, /resize/webp (format variants) | resize jpg / resize png | iLoveIMG, imresizer, simpleimageresizer | Yes, but low priority (thin-duplicate risk) |
| /crop/instagram-portrait (4:5), /crop/instagram-story (9:16), /crop/circle (after the product feature) | crop for instagram 4:5, crop image circle | MyEdit, Fotor (circle shape) | 4:5 and 9:16 yes. Circle needs a feature. |
| /bulk-image-resizer | bulk image resizer, resize multiple images | BIRME (whole site), imresizer, imageresizer.com, Cloudinary | Yes: our resize is batch. A dedicated page with a "bulk" title is low effort. |

---

## 14. Cross-cutting patterns (all tools)

- **Length.** Ranking tool pages fall into two groups:
  - Brand-led and thin: iLoveIMG has 35-130 words, CloudConvert about 200.
  - Content-led: about 600-2,000 words (Adobe, imresizer, Convertio, Fotor, Kapwing).
  - Without brand authority we should follow the content-led pattern.
- **Common section order:** tool → how-to steps → why / benefits → use cases → explainer / table → related tools → FAQ (5-13). Ours already follows this. The main thing we lack is related-tool link grids and FAQ depth.
- **Recurring FAQ themes:** is it free; sign-up / watermark; uploads / privacy; quality loss; formats; file-size limit; batch; phone use; "what is X format"; platform spec questions.
- **Trust signals used:**
  - ratings widgets (Cloudinary 4.5-5.0 from 20-50 reviews, Convertio 4.6 from 420k)
  - "since 20XX" and usage counts (imresizer, Zamzar, BIRME)
  - ISO / SOC / GDPR seals (Cloudinary)
  - auto-deletion windows (ezgif, TinyPNG, Convertio, simpleimageresizer)
  - customer logos (TinyPNG)
  - We cannot honestly claim counts or ratings we lack. Our strongest true signal is that nothing is uploaded, and readers can verify it themselves (e.g. it works offline once loaded, if true; verify before claiming).
- **Templated-page quality issues seen in competitors:**
  - Cloudinary's KB pages say 50 KB / 80 KB on the wrong pages.
  - Cloudinary's webp-to-png FAQ intro mentions "chat software".
  - Adobe's FAQ headings don't match their answers.
  - Build KB, preset and exam pages from data and check each for wrong numbers before publishing.

---

## URLs analysed

- https://www.iloveimg.com/resize-image
- https://imresizer.com/image-tools/resize
- https://www.adobe.com/express/feature/image/resize
- https://imageresizer.com/
- https://www.birme.net/
- https://www.simpleimageresizer.com/
- https://www.iloveimg.com/compress-image
- https://cloudinary.com/tools/compress-image
- https://tinypng.com/
- https://cloudinary.com/tools/compress-image-to-20kb
- https://www.w3schools.com/tools/tool_image_compress_20kb.php
- https://cloudinary.com/tools/compress-image-to-100kb
- https://imresizer.com/resize-image-to-20kb
- https://www.zamzar.com/tools/compress-jpg-50kb/
- https://www.iloveimg.com/crop-image
- https://www.adobe.com/express/feature/image/crop
- https://cloudinary.com/tools/crop-image
- https://cloudconvert.com/jpg-to-png
- https://cloudinary.com/tools/jpg-to-png
- https://convertio.co/jpg-png/
- https://ezgif.com/webp-to-jpg
- https://www.adobe.com/express/feature/image/convert/webp-to-jpg
- https://ezgif.com/png-to-webp
- https://cloudconvert.com/png-to-webp
- https://cloudinary.com/tools/webp-to-png
- https://pixlr.com/converter/png-to-webp
- https://cloudinary.com/tools/color-inverter
- https://ezgif.com/invert-colors
- https://www.fotor.com/features/invert-colors/
- https://www.adobe.com/express/feature/image/brighten
- https://www.fotor.com/features/image-saturation/
- https://www.kapwing.com/tools/saturate/image
- https://cloudinary.com/tools/round-corners-image
- https://ezgif.com/rounded-corners
- https://www.fotor.com/features/round-corners/ (now serves a photo-frame page)
- https://imresizer.com/resize-image-to-3000x3000
- https://www.fotor.com/features/3000-3000-image-converter/
- https://instasize.com/tools/image-resizer/pixels/3000x3000
- https://imresizer.com/resize-image-to-youtube-thumbnail
- https://buffer.com/free-tools/image-resizer/youtube
- https://buffer.com/free-tools/image-resizer/instagram
- https://buffer.com/free-tools/image-resizer/facebook
- https://www.adobe.com/express/feature/image/resize/instagram
- https://simpleimageresizer.com/ssc-cgl-photo-and-signature-resizer
- https://www.onlineresult.in/tools/exam-photo-resizer?preset=ssc

These appeared in search results and were used for SERP composition only, not fetched: Wix, Shutterstock, Canva, Freepik, imgflip, Fotor resize, WPS, ExamDetail, ExamMint, CapCut articles, Wondershare, Smallpdf blog, Pixlr crop, Kapwing crop / webp, MyEdit, visualwatermark, Miniwebtool, WaveSpeed, onlinetools.com, imageonline.co / .io, docset.in, spmiasacademy.com.
