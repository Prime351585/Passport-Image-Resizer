# Competitor blog and content-gap research (Dec 2026)

Prepared 2026-12-06. Scope: informational queries around resize-it.com's tools (resize, crop, compress, KB presets, passport, converters, round corners, filters, merge/compress PDF). This builds on `docs/content-plan-2026-11.md` and does not repeat its items. Where a finding adds evidence to an item already in that plan, it says "extends plan §N".

**Method and limits**
- About 30 web searches (US results, standard mode), one snapshot on 2026-12-06. "Ranks on page 1" means the URL appeared in that result set. It is not a tracked rank, and there is no search-volume data.
- 31 competitor or official pages were fetched for structure. Word counts are estimates by the fetch tool, ±20%. Some sites blocked automated fetches (403/429): Shotkit, PetaPixel, Warby Parker, Wayfair, Piktochart, CD Baby, Canva. For those, only the SERP data was used.
- Our own word counts come from tag-stripped `.astro` files. They include some markup noise, so treat them as upper bounds.
- All competitor content is summarised in my own words. No competitor text is reproduced.

---

## 0. The 10 highest-impact actions

| # | Action | Why (evidence) | Effort |
|---|---|---|---|
| 1 | **Fix `/blogs/blur-photo-guide`. It promises a blur tool we don't have.** The guide sends readers to an "Image Filters tool" to blur, but `FilterToolContainer` only does invert, lighten and saturate. The page has no working tool links (only `/` and `/blogs`). Either ship a blur filter (whole-image blur, plus a "blurred padding" option for square-fit), or rewrite the guide around what exists. Otherwise noindex it. | The SERP is dominated by Adobe Express, Canva, remove.bg, Fotor and Photopea, all with working one-click tools. A guide whose CTA doesn't work is a likely "crawled – not indexed" candidate. | S (rewrite) / M (tool) |
| 2 | **Correct the `facebook-cover` preset (1200×630).** Meta's Help Center gives **851×315** (min 400×150, sRGB JPG under 100 KB; 16:9 frame on desktop, 2.4:1 on mobile). 1200×630 is the link-share (OG) size. Rename the preset to "Facebook link image", or change it to 851×315 and add a true cover preset. | Every page-1 result (Buffer, HubSpot, Sprout, Adobe) uses 851×315. A wrong preset undermines any Facebook content. | S |
| 3 | **Correct the platform claims in `/blogs/3000x3000-image-guide`.** It says Spotify and Apple Music "recommend or require" 3000×3000. Official pages say otherwise: Spotify accepts 640–10000 px square; DistroKid requires at least 1000×1000 and recommends 3000×3000; Apple's asset guide recommends 3000×3000 (minimum 1400), while the Apple Music for Artists page asks for at least 4000×4000. Replace this with a per-platform table that links each official page. Also remove the first-person "12 years as a professional photographer" persona unless it is real and attributable. | This is our best historical page (plan §1). Competitors such as Musosoup give specs without official links, so a sourced table is a clear differentiator, and fabricated expertise is an E-E-A-T risk. | S–M |
| 4 | **Rewrite `/blogs/twitter-image-size-guide` as an "X (Twitter) image sizes 2026" page.** Remove the "8 years managing accounts" persona. Cite help.x.com: header 1500×500, and X notes about 60 px may be cropped top and bottom; no animated GIF for header or profile. Add the cards table (summary 144×144 minimum, large image 1200×628) and an 8–11 question FAQ. Extends plan §2c. | Influencer Marketing Hub (about 3,300 words, updated Sep 2026, 11 FAQs, cheat sheet, cards and ads) and Snappa (safe-zone diagram, free header maker) set the bar. Ours still says "2025". | M |
| 5 | **Fix the broken internal links in `/blogs/passport-photo-requirements-guide`.** It links to `/blogs/image-formats-explained` and `/blogs/instagram-image-sizes-2025`, and neither page exists. Do this whichever consolidation option from plan §2c is chosen. | Broken links on a page Google already rejects. | XS |
| 6 | **Add a "Pixels needed at 300 / 200 PPI" table and A-series sizes to `/blogs/standard-photo-print-sizes`, and remove its off-topic "TikTok Profile Picture Size" H2.** | PicMonkey's ranking page is short (about 450 words) but wins on an inches-to-pixels table plus an ISO A0–A7 table. Nations Photo Lab has a 58-row size chart but no pixels. Combining both is a clear gap. The TikTok section dilutes the page's topic. | S |
| 7 | **Use one "Sources and last checked" pattern on every size guide**, with an official help-page link next to each figure and a visible checked date (see §5 for the URLs). | The guides that rank and stay fresh do this. Manypixels (LinkedIn) and Buffer (Facebook cover) link the platform help pages, and Sprout and Hootsuite show "updated December 2026". Our guides cite no official sources and carry dates from Feb or Aug 2026. | S per guide |
| 8 | **New guide: "How to compress a PDF on iPhone (no app, no upload)" → `/compress-pdf`.** | Adobe's ranking page (about 700 words, no FAQ) covers only Adobe's own tools and no native iOS route. Smallpdf and Xodo push apps. A browser-only, private method plus native options is an open angle with a tool CTA we already have. | M |
| 9 | **New guide: "Signature size for online forms: scan, crop and get it to 10–20 KB" → `/crop`, `/compress/20kb`.** Extends plan §5 with a how-to page, not a size table. | Page 1 is held by small tool sites and coaching portals (edesy.in, about 750 words; pw.live, about 1,000 words). **None of them links the official notice.** UPSC's own instruction PDF is easy to cite (§5). This is low difficulty and fits our KB pages exactly. | M |
| 10 | **New guide: "JPG vs PNG vs WebP: which to use, and how to convert" → all 6 converter pages.** | WPBeginner (about 1,900 words, updated Jan 2026) and Bluehost rank with no test data of their own. Our converters run in the browser, so we can publish our own measured before/after file sizes, which no ranking page offers. | M |

---

## 1. Who ranks: SERP snapshot by query (2026-12-06)

| Query | Page-1 results seen (blogs/guides) | Pattern |
|---|---|---|
| instagram image size 2026 | Buffer, Linearity, Hootsuite, Stan, Influencer Marketing Hub, Metricool, Sked, HeyOrca | SaaS blogs with dated titles. The 3:4 vs 4:5 grid change is the freshness hook. |
| social media image sizes | Hootsuite (Dec 2026), Sprout Social (updated 3 Dec 2026), Buffer, PetaPixel, Elementor, SocialPilot | Very high-authority, refreshed monthly. Hard. |
| youtube thumbnail size | Shopify, Adobe Express, TechSmith, Descript, Piktochart, QuillBot, Oberlo, Imagine.art, Movavi, Shotkit | Most still lead with 1280×720. YouTube Help now recommends 3840×2160. |
| facebook cover photo size | Adobe Express, HubSpot, Figma, Linearity, Sprout (Jan 2024), Buffer (Oct 2026), IONOS, SocialBee, Brandwatch | The Meta figure is consistent (851×315). Event and group sizes conflict across sites. |
| linkedin banner size | Figma, Linearity, Manypixels (Oct 2026), Neal Schaffer, Skylum, Fotor, lemlist, Picsart, Snappa | Company-page size is disputed (1128×191 vs 1512×256). |
| whatsapp dp size | Spurnow, Clipping Expert Asia, Guiding Tech (Jul 2024), Chatarmin, Instasize, imresizer, iformat, several tool pages | **Weak SERP**: small sites, tool pages, a Blogspot post. There is no official size, and figures conflict (192 / 500 / 640 / 1080). |
| twitter header size | Adobe, InMotion, ShareThis (2018), Venngage, Linearity, Photofeeler, Snappa (Jan 2026), Influencer Marketing Hub, Figma | Many stale pages still rank, which makes this winnable with a fresh, sourced page. |
| photo print sizes (chart) | Wikipedia, PicMonkey, ShootProof, Kate Backdrop, Parabo, Vistaprint, Shutterfly, Nations Photo Lab, Mpix, Shotkit | Labs plus Wikipedia. The winners have tables. |
| aspect ratio calculator | CalculatorSoup, Omni, Inch Calculator, W3Schools, Rows, many small calculators | Tool intent. A guide alone won't rank; it needs an interactive calculator. |
| what is dpi / resolution for print | Adobe, Wikipedia, Vistaprint, Cloudinary, CU Boulder print lab PDF, instantprint | Explainers. Vistaprint has no pixel table and no FAQ. |
| how to reduce image size in kb | Cloudinary tool, Adobe Community, USF, Microsoft Q&A, Imagify, W3Schools 10 KB tool, dev.to (Pixotter) | Mixed tool and forum results. Pixotter (a browser-only competitor like us) syndicates a 4,000-word guide on dev.to. |
| jpg vs png vs webp | Bluehost, WFU, dev.to ×3, Contentful, WPBeginner, IONOS, WPMU DEV | Hosting and WordPress blogs. None has original test data. |
| how to make a photo 2x2 | WPS, CapCut, Cutout.pro, PicWish, PhotoAid, passport-photo.online, Pixa, HitPaw | Commercial photo-service landing pages. PhotoAid's FAQ has a mm/cm error. |
| how to take passport photo at home | Picsart, PetaPixel, Kayak, MacPaw, PhotoAid, Fotor, NerdWallet, The Points Guy | Travel media plus photo apps. |
| signature size for online forms | Cloudinary tool, Wondershare, edesy.in, imageonline, examdetail, many small Pages/Vercel tools | **Weak SERP**, dominated by small tools. |
| photo size for govt exam forms | Vajiram & Ravi, PW, CollegeDekho, Adda247, iformat, Vision IAS, many tiny tool sites | Coaching portals. **No ranking page links the official notice.** |
| screenshot to pdf | Adobe ×4, Smallpdf, TechSmith, Xodo, WPS, Setapp, PDFelement, IronPDF, UPDF | PDF vendors, each with its own image→PDF tool (we have none). |
| how to compress pdf on iphone | Adobe ×3, Smallpdf, Xodo, PDF Expert, many App Store listings | Vendors. No native-iOS or browser-private angle. |
| 3000x3000 album cover | Adobe Community, CD Baby, TuneCore, Apple Discussions, Musosoup, Linearity, DigDis, eMastered | Official distributor help pages rank. Musosoup is the only long-form blog. |
| blur photo online | Adobe Express, Photopea, Canva, VistaCreate, Fotor, remove.bg, CapCut, Cutout.pro | All have working blur tools. |
| make image square without cropping | CapCut/Dreamina, Adobe Community, App Store, TechWiser, Wondershare | Weak blog competition. Forums rank. |
| round corners image | Cloudinary, ezgif, wallpapers.com, Fotor, onlinetools, miniwebtool, Kapwing (2021) | Tool pages. Kapwing's guide is from 2021 with 3 H2s. |
| optimize images for web | Adobe, MDN, Google PageSpeed docs, Mailchimp, DreamHost, Kinsta, Cloudinary, WP Rocket, WP Engine | Very strong domains. |
| picture frame sizes | Wayfair, Shotkit, Adobe Express, Primark, Posterjack, ExpertPhotography, Fracture, Shutterfly | Retailers. Adobe's page has no pixel or DPI guidance. |
| passport photo glasses / what to wear | Warby Parker, EyeBuyDirect, Zenni, Glasses Direct, Cutout.pro, passport-photo.online | Eyewear retailers, few official links. |
| passport photo size by country | passport-photo.online, PhotoAid, Remitly, cutout.pro, plus several public Claude artifact pages | Commercial plus thin AI pages. |

---

## 2. Competitor article profiles (fetched)

Column key: **Words** ≈ body word count. **Fresh** = date shown. **Visuals** = tables, diagrams, templates. **Tool/CTA**. **FAQ** = number of FAQ items and their themes.

| URL | Title / H1 (paraphrased) | Words | H2 outline (short) | Fresh | Visuals | Tool / CTA | FAQ |
|---|---|---|---|---|---|---|---|
| https://buffer.com/resources/instagram-image-size/ | Instagram image size guide 2026: post, Story, Reels | ~2,200 | How sizes work; feed; carousel; Story; Reels; profile; ads; mixing types; FAQ | Mar 2026 | Summary table, size diagram, examples | Free Instagram resizer, scheduler sign-up | 5: Story size, Reels size, profile size, 4:5 vs 3:4 grid, fit without cropping |
| https://sproutsocial.com/insights/social-media-image-sizes-guide/ | Always up-to-date social media image sizes | ~5,000+ | Why it matters; cheat sheet; 11 networks (FB, IG, LinkedIn, Pinterest, Snapchat, TikTok, Threads, Bluesky, X, YouTube, Google Business Profile); resizing; FAQ | Updated 3 Dec 2026 | Master cheat-sheet table | Free resizer "Landscape", trial | 8: universal size, IG 2026, FB 2026, wrong size, best format, 4:3 vs 16:9, how often specs change, one image everywhere |
| https://blog.hootsuite.com/social-media-image-sizes-guide/ | Social media image sizes for all networks (Dec 2026) | ~3,000 | Quick sizes; 10 networks; why it matters; FAQ | 1 Dec 2026 | Per-network infographics | Product resizer, trial | 5 |
| https://snappa.com/blog/twitter-header-size/ | The perfect X header size (2026) | ~500 | X guidelines; profile-pic overlap; best size; make with templates | Jan 2026 | Safe-zone diagram, desktop/mobile screenshots | **Free header maker with safe-zone overlay** | none |
| https://influencermarketinghub.com/twitter-image-size/ | X image sizes 2026: profile, header, post, ads | ~3,300 | Cheat sheet; profile; header; post; ads; cards; best practices; FAQ | Sep 2026 | Cheat-sheet graphic, layout diagram | Resizer, PDF checklist ebook | 11 (blurry images, compression, max file size, vertical size, cards) |
| https://www.guidingtech.com/what-is-whatsapp-profile-picture-size/ | WhatsApp profile picture size and how to fit any photo | ~800 | Best size; make photo fit; FAQ | Jul 2024 | 6 screenshots | Third-party resizers, No Crop app | 3: group icon size, restrictions, compression |
| https://www.nationsphotolab.com/blogs/blog/perfect-prints-size-guide | Print size guide | ~1,000 | 4×6; how big is 4×6; uses; wall art; canvas; pro sizes; travel | Mar 2025 | 58-row inch/cm table, **no pixels** | Shop prints | none |
| https://www.picmonkey.com/standard-photo-print-sizes | Standard photo print sizes [chart] | ~450 | Popular sizes; pixels-to-inches chart; resize; crop; ISO-to-pixels | none | **Inches→px @300 table, A0–A7 px table** | Resizer trial | none |
| https://www.shopify.com/blog/best-aspect-ratio-for-photos | Image aspect ratio guide for social and web | ~1,600 | What is it; ratio vs size; social; websites; FAQ | Dec 2026 | Video, resizer screenshot | Free resizer | 3 |
| https://www.vistaprint.com/hub/what-is-dpi | What is DPI and why it matters | ~1,900 | Understanding DPI; quality; choosing; per product; screens; changing DPI; mistakes | Nov 2025 | 72 vs 300 graphic; DPI by viewing distance | Product pages | none |
| https://www.wpbeginner.com/beginners-guide/webp-vs-png-vs-jpeg/ | WebP vs PNG vs JPEG for WordPress | ~1,900 | Intro; file size; quality; best for WP; rule of thumb; tips; FAQ | Jan 2026 | Example images only | Plugins, affiliate | 3 |
| https://dev.to/pixotter/how-to-reduce-image-size-5-methods-that-actually-work-3h98 | Reduce image size: 5 methods | ~4,000 | Why; overview; compress; resize; convert; crop; pipeline; by use case; tool comparison; how much; mistakes; quick ref; FAQ | Mar 2026 | **~11 tables, own test data** | Pixotter browser tools (client-side) | 8 |
| https://photoaid.com/photo-2x2-inches | 2x2 photo converter | ~1,600 | How app works; size and use; how to use; why us; reviews; where to print; FAQ | Sep 2025 | Template with head-size guides | Upload tool, apps, phone line | 6 (print on 4×6, cm size; it states 51×51 **cm**, an error) |
| https://edesy.in/blog/resize-photo-and-signature-for-online-application-forms | Resize photo and signature for online forms | ~750 | Read the rules; photo px/DPI/KB; signature; combined image; thumb impression; PDFs; final check | Nov 2026 | Rule-format table, cm→px example | Many KB tools | none; **no official links** |
| https://www.pw.live/ssc/exams/ssc-cgl-photo-and-signature-size-2026 | SSC CGL photo and signature size 2026 | ~1,000 | Overview; photo; signature; upload rules; importance; dates; FAQ | May 2026 | 3 tables | Course ads | 4; **no official link** |
| https://www.adobe.com/acrobat/hub/how-to-compress-pdfs-iphone.html | Compress PDFs on iPhone | ~700 | Why smaller; how; apps | none | 1 image | Acrobat online, app | none; **no native iOS method** |
| https://xodo.com/blog/how-to-turn-screenshot-into-pdf | Turn a screenshot into a PDF on any device | ~950 | Why; online; Windows; Mac; iPhone/Android | Mar 2024 | 4 step screenshots | Xodo converter, merge, compress | none |
| https://musosoup.com/blog/spotify-album-cover-size | Spotify album cover size guide | ~2,000 | Key takeaways; official dimensions; formats; colour; ratio; design; restrictions; text; mistakes; upload; FAQ | none | Spec table as an image | Submit music | 4; **no official links** |
| https://www.adobe.com/uk/express/learn/blog/what-size-picture-frame-do-i-need | What size picture frame do I need? | ~900 | Measuring; standard sizes; templates; fitting; doesn't fit; tips | May 2025 | Frame chart image | Templates, resizer | 5 (A4/A5/A3 frame, popular sizes); **no pixel/DPI info** |
| https://kinsta.com/blog/optimize-images-for-web/ | How to optimize images for web and performance | ~3,200 | What is it; formats; how; case study; SVG; best practices; plugins | Mar 2026 | ~25 screenshots, case study | Hosting, plugins | none; no AVIF, no LCP |
| https://buffer.com/library/facebook-cover-photo/ | Ideal Facebook cover photo size 2026 + 11 ideas | ~2,300 | Key takeaways; ideal size; crop on mobile/desktop; design tips; 11 examples; FAQ | Oct 2026 | Spec table, crop illustrations | Scheduler; links Meta Help | 7 (16:9?, no-crop size, minimum, file type, event, group, fit) |
| https://www.manypixels.co/blog/social-media-design/linkedin-banner-size | LinkedIn banner size 2026: safe zones and templates | ~2,500 | Size; personal 1584×396; company size out of date; safe zone; export settings; event/group/newsletter; templates; mistakes; FAQ | Oct 2026 | 3 tables, safe-zone diagrams, **downloadable overlays** | Links LinkedIn Help | 6 |
| https://quillbot.com/blog/image-tools/youtube-thumbnail-size/ | YouTube thumbnail size in 2026 | ~800 | Vertical format; templates; FAQ | Jul 2026 | Dimensions table | Templates, AI image gen | 2; gives 3840×2160, 50 MB / 2 MB on mobile; no YouTube Help link |
| https://www.kapwing.com/resources/how-to-add-rounded-corners-to-photo-or-video-without-photoshop | Add rounded corners without Photoshop | ~600 | Upload; add corners; download | Jan 2021 | 3 screenshots | Editor, sign-in for no watermark | none |

**Cross-cutting patterns**
1. **Freshness is visible.** The year is in the H1 or title, and an "updated" date sits near the top. Sprout and Hootsuite update monthly.
2. **A summary table near the top** (cheat sheet, spec table) appears on almost every winning size page.
3. **FAQ blocks of 5–11 questions** that mirror long-tail queries (blurry, without cropping, minimum, file size).
4. **The tool CTA is native**: a free resizer or maker with a platform preset, sometimes with a safe-zone overlay (Snappa, Manypixels).
5. **Few cite official sources.** Exceptions are Buffer (Meta) and Manypixels (LinkedIn), and both rank strongly. This is our cheapest differentiator.
6. **Original test data is rare.** Only Pixotter has its own measurements. We can generate them with our own tools.
7. **Competitor tools upload files to servers or require sign-in** (Kapwing watermark, Smallpdf deletion after an hour). Our "runs in your browser, no upload" claim is a real differentiator for passport, ID and signature content.

---

## 3. Gap analysis: our 14 guides vs the top 3 competitors

Our word counts are approximate. "Tool links" lists the internal tool URLs found in the guide.

| Our guide (≈words, date) | Main query | Top 3 competitors compared | Concrete gaps |
|---|---|---|---|
| **3000x3000-image-guide** (~1,600, Dec 2025) | 3000x3000 image / album cover | CD Baby support, Apple Music spec/artists page, Musosoup | (1) Platform claims are wrong or unsourced (Action 3). (2) No per-distributor table (Spotify, Apple, DistroKid, CD Baby, TuneCore, Amazon) with min, recommended, max, format, colour mode, file-size cap and an official link. (3) No section on the distributor rejection error, the content rules (no URLs, QR codes or social handles) or the "no borders/letterboxing" rule. (4) No megapixel or 300-DPI print-size FAQ (plan §1). (5) Persona claim. (6) "Pro tips from years of experience" H2 is thin and unverifiable. |
| **blur-photo-guide** (~540, Aug 2026) | blur photo online / blur background | Adobe Express, Canva, remove.bg | (1) **The CTA tool doesn't exist** (Action 1). (2) Thin, with 3 H2s. (3) No face or plate blur (privacy use case), no background vs whole-image distinction with examples, no before/after visuals, no FAQ. (4) Competitors offer AI background blur, which we can't match, so position on privacy instead (blur before sharing, no upload). |
| **image-aspect-ratio-guide** (~990, Feb 2026) | aspect ratio guide / calculator | Shopify (Dec 2026), Omni calculator, CalculatorSoup | (1) No interactive calculator. Page 1 for "aspect ratio calculator" is all calculators, so a small inline JS widget (W×H → ratio; ratio + width → height) would let this page compete. Product decision. (2) No "ratio vs size" section (Shopify has one). (3) No per-platform ratio table with links to crop presets. (4) Not refreshed for Instagram's 3:4 grid change. (5) Links `/resize` only; add `/crop` with ratio presets. |
| **optimize-images-for-web** (~580, Nov 2025) | how to optimize images for web | Kinsta (~3,200), MDN, Google/web.dev | (1) Thin and old: 3 steps. (2) Missing AVIF, srcset/sizes, lazy loading, LCP/Core Web Vitals (Kinsta also omits LCP and AVIF, which is a gap we can fill), and alt text. (3) No measured before/after example. (4) Links only `/resize`; add `/compress`, `/jpeg-to-webp`, `/png-to-webp`. (5) No FAQ. High-authority SERP, so treat this as a supporting page and don't expect it to rank. |
| **passport-photo-dress-code** (~925, Feb 2026) | what to wear for passport photo / glasses | Warby Parker, EyeBuyDirect, passport-photo.online | (1) No official links. The US rules (glasses off; no app, filter or AI edits) are on travel.state.gov, and the UK rules on GOV.UK. (2) No country comparison table (US / UK / India / Canada) for glasses, headwear, makeup and uniforms. (3) No "photo edited with apps or AI" section. The US page now explicitly bans this, and it matters for tool-made photos. (4) Overlaps `/passport/guides/what-to-wear` and `/passport/guides/makeup-rules`. Check for cannibalisation and consider consolidating into those. |
| **passport-photo-requirements-guide** (~1,960, Dec 2025) | passport photo requirements | passport-photo.online, PhotoAid requirements, Remitly | (1) Broken links (Action 5). (2) Plan §2c already recommends consolidating it. (3) If kept, it needs a sourced per-country table linking our 16 verified country pages, which competitors lack (they have no official links). |
| **photo-frame-sizes-guide** (~1,090, Feb 2026) | standard picture frame sizes | Wayfair, Adobe Express, Shotkit | (1) No "frame size vs print size vs mat opening" explanation. Wayfair and others explain that the frame size is the opening and a mat makes the print smaller. (2) No pixels-needed column. Adobe has none either, so this is a gap we can own. (3) No A4/A3/A5 frame FAQ (Adobe UK's FAQ covers these). (4) No CTA to resize or crop to the frame ratio (e.g. 5×7 = 5:7). |
| **round-corners-image-guide** (~490, Aug 2026) | round corners of image | Kapwing (2021), ezgif, Cloudinary | (1) Thin, with 2 H2s. (2) No "radius = 50% on a square = circle" explanation, and no transparent PNG vs JPG background note. JPG can't hold transparency, a common user error. (3) No use cases (app icons, profile pictures, slides, email). (4) No FAQ. The SERP is weak (a 2021 Kapwing post), so a better ~1,000-word page could compete. |
| **screenshot-to-pdf-guide** (~930, Feb 2026) | screenshot to pdf | Adobe, Smallpdf, Xodo | (1) Every competitor has an image→PDF tool and we don't (plan §6). Our `PDFGenerator` already builds PDFs for passport sheets, so a reusable "Images to PDF" tool may be cheap. Product decision. (2) Steps need re-checking for current iOS/Android/Windows. (3) Links `/compress`, but not `/merge-pdf` or `/compress-pdf`, the natural next steps for multi-screenshot PDFs. |
| **square-fit-photo-tutorial** (~635, Jul 2026) | square fit / make photo square without cropping | Dreamina, TechWiser, Adobe Community threads | (1) Overlaps `square-image-online-guide`, a cannibalisation risk; merge them into one page. (2) The tool pads with white only. Competitors offer blurred or colour backgrounds, so add a colour option or don't imply one. (3) No platform-specific section (Instagram, WhatsApp DP). (4) No FAQ. |
| **square-image-online-guide** (~855, Jul 2026) | make image square online | same as above | Merge with the square-fit tutorial. Keep the stronger URL and 301 the other. Add a table of square sizes by platform, with links to `/resize/square` and `/resize/instagram-post`. |
| **standard-photo-print-sizes** (~750, Feb 2026) | photo print sizes chart | PicMonkey, Nations Photo Lab, Wikipedia | Action 6: pixel table, A-series table, cm/mm column, remove the TikTok H2. Also add a "will my photo print sharply?" worked example (px ÷ 300 = inches) and the 3:2 vs 4:5 cropping problem (8×10 crops a camera photo). |
| **twitter-image-size-guide** (~1,830, Dec 2025) | twitter / X image size, twitter header size | Influencer Marketing Hub, Snappa, Hootsuite | Action 4. Also: the title must say "X (Twitter)"; add a safe-zone diagram (profile-photo overlap at bottom left; 60 px top and bottom crop); cite help.x.com for every figure. |
| **whatsapp-dp-size-guide** (~545, Aug 2026) | whatsapp dp size | Guiding Tech (2024), Spurnow, iformat | (1) States "minimum 192×192" and "recommended 500×500" as specs, but WhatsApp's FAQ publishes no size, so reword them as recommendations and say so. That honesty is itself a differentiator in a SERP full of conflicting numbers. (2) Mentions "blurred borders", which our tool doesn't offer. (3) No group-icon, WhatsApp Business or "why is my DP blurry/compressed" sections (Guiding Tech's FAQ covers these). (4) No FAQ. (5) Thin. The SERP is weak, so this is a quick win (plan §7 already notes its Bing traffic). |

---

## 4. New blog topics (not in the Nov plan), ranked by opportunity

Opportunity = (weak or stale SERP + our tool fits exactly) ÷ difficulty. Difficulty is judged from the domains seen on page 1. There is no volume data, so treat every topic as **external demand, unverified**.

### 1. How to compress a PDF on iPhone (no app, no upload)
- **Target query:** `how to compress pdf on iphone` (+ `reduce pdf size iphone`, `compress pdf on ipad`)
- **Difficulty:** medium (Adobe, Smallpdf, Xodo, App Store). **Fit:** exact, via `/compress-pdf`.
- **Angle:** the only page that compares (a) built-in iOS routes, (b) a browser tool that never uploads the file, and (c) apps. It also explains why some PDFs barely shrink (text-only or already compressed).
- **H2s:** Quick answer · Method 1: compress in Safari without uploading (our tool) · Method 2: built-in iOS options (verify on current iOS before writing; don't assert unverified steps) · Method 3: apps (neutral) · Why your PDF didn't get smaller · Compress a PDF for email or upload limits (e.g. under 1 MB / 200 KB) · FAQ
- **Links:** `/compress-pdf`, `/merge-pdf`, `/blogs/screenshot-to-pdf-guide`

### 2. Signature size for online forms: scan, crop and compress to 10–20 KB
- **Target query:** `signature size for online form`, `resize signature to 20kb`, `signature 140x60 pixels`
- **Difficulty:** low (small tool sites, coaching portals). **Fit:** exact, via `/crop` and `/compress/20kb`.
- **Angle:** a practical how-to (paper, pen, lighting, crop tight, white background, exact pixels, then KB) with one official example per exam, linked. Competitors link no official notices. This complements plan §5's size-table hub without repeating it.
- **H2s:** What forms usually ask for (and why you must read your notice) · Sign and photograph it properly · Crop to the exact pixels · Get it under 10/20/50 KB · KB vs KiB, and why "19.9 KB" can still fail · Example: UPSC's official signature instructions (linked) · Common rejection reasons · FAQ
- **Links:** `/crop`, `/compress/20kb`, `/compress/50kb`, `/resize`

### 3. JPG vs PNG vs WebP: which format, with our own file-size tests
- **Target query:** `jpg vs png vs webp`, `webp vs jpg`, `png vs jpg for logo`
- **Difficulty:** medium. **Fit:** high (6 converter pages).
- **Angle:** original measurements. Run 3 sample images (photo, screenshot, logo) through our converters and publish the before/after table. Add "which format will this upload form accept?"
- **H2s:** Quick answer table · How each format compresses · Our test: same image, three formats · Transparency · When WebP causes problems (old software, forms, email) · How to convert (links) · FAQ
- **Links:** `/jpeg-to-webp`, `/webp-to-jpeg`, `/png-to-webp`, `/webp-to-png`, `/jpeg-to-png`, `/compress`

### 4. "Why can't I open this WebP?" How to save WebP as JPG or PNG
- **Target query:** `how to save webp as jpg`, `webp to jpg on windows/mac/iphone`, `can't open webp`
- **Difficulty:** low–medium. **Fit:** exact, via `/webp-to-jpeg` and `/webp-to-png`.
- **H2s:** Why sites serve WebP · Convert in your browser (no upload) · Built-in options on Windows / Mac / iPhone / Android (verify per OS) · When to pick PNG instead of JPG · FAQ
- **Links:** `/webp-to-jpeg`, `/webp-to-png`

### 5. Pixels to print size: what resolution do I need? (with chart)
- **Target query:** `what resolution do i need to print 8x10`, `pixels to inches for print`, `what is dpi`
- **Difficulty:** medium (Adobe, Vistaprint, Cloudinary). **Fit:** good, via `/resize`.
- **Angle:** a lookup table (print size × 300 / 240 / 150 PPI) plus "will my phone photo print at 16×20?" worked examples. Vistaprint has no table and no FAQ. Explain that changing the DPI metadata adds no detail.
- **H2s:** DPI vs PPI in one paragraph · Pixels needed per print size (table) · What PPI is good enough at viewing distance · Check your photo: px ÷ PPI = inches · Changing DPI vs adding pixels · Upscaling limits · FAQ
- **Links:** `/resize`, `/blogs/standard-photo-print-sizes`, `/blogs/photo-frame-sizes-guide`

### 6. How to make a 2x2 photo at home and print it (free, private)
- **Target query:** `how to make a photo 2x2`, `2x2 photo in pixels`, `print 2x2 photo on 4x6`
- **Difficulty:** medium (commercial passport-photo services). **Fit:** exact, via `/passport` (US preset; A4/Letter sheet output).
- **Angle:** free and no upload, with exact numbers (600×600 px at 300 DPI; head 1 to 1⅜ in) sourced to travel.state.gov. Be explicit that the US now bans photos altered with apps, filters or AI: our tool should only crop and resize. Our sheets are A4/Letter, so cover printing at 100% scale (don't "fit to page") and don't promise 4×6 unless the tool supports it.
- **H2s:** 2x2 in inches, mm and pixels · Take the photo (light, background, distance) · Crop to 2x2 with the head the right size · Print on Letter/A4 at actual size · Where 2x2 is used (US passport, visa, others) and where it isn't (Canada 50×70 mm, UK 35×45 mm) · What you must not edit · FAQ
- **Links:** `/passport`, `/passport/united-states` (check the slug), `/blogs/passport-photo-dress-code`

### 7. WhatsApp-adjacent quick wins: "WhatsApp group icon size" and "why is my WhatsApp DP blurry"
- Better as **H2s and FAQ items in the existing WhatsApp guide** than as new URLs. Listed here only to record the demand signals (Guiding Tech's FAQ, iformat's "blurry" angle). No new page.

### 8. YouTube thumbnail size 2026 (3840×2160 vs 1280×720 explained)
- **Target query:** `youtube thumbnail size`, `youtube thumbnail size 2026`
- **Difficulty:** high. **Fit:** exact, via `/resize/youtube-thumbnail` and `/crop/youtube-thumbnail`.
- **Angle:** freshness and correctness. YouTube Help now recommends 3840×2160 (min width 640; mobile upload cap 2 MB), while many ranking pages still lead with 1280×720. Explain both: 1280×720 is a safe, light file; larger is now preferred. Also note that Shorts don't take custom thumbnails (verify).
- **H2s:** Size, ratio, file limits (table, linked to YouTube Help) · Which resolution should you upload? · Text and face safe area (timestamp overlay bottom right) · Podcast (1:1) thumbnails · How to resize or crop yours · FAQ
- **Links:** `/resize/youtube-thumbnail`, `/crop/youtube-thumbnail`, `/compress`
- **Prerequisite:** decide whether the preset should stay at 1280×720 or offer 1920×1080 / 3840×2160.

### 9. Facebook cover photo size (desktop vs mobile crop)
- **Target query:** `facebook cover photo size`, `facebook cover size mobile`
- **Difficulty:** medium–high. **Fit:** good **after fixing the preset** (Action 2).
- **Angle:** one page that gets the Meta Help Center figures right (851×315; 16:9 desktop; 2.4:1 mobile; profile picture overlaps the left side) and shows the crop on both. Many pages still list 820×312, so add a "why other sites list different numbers" box.
- **H2s:** Official size (linked) · How it crops on desktop vs mobile · Safe area · Page vs profile vs group vs event covers (verify each) · File format for text/logos (PNG) · FAQ
- **Links:** `/crop/facebook-cover`, `/resize/facebook-cover` (after the fix)

### 10. LinkedIn banner size (personal and company page)
- **Target query:** `linkedin banner size`, `linkedin background photo size`
- **Difficulty:** medium. **Fit:** medium. There is no preset today; `/crop` free ratio works, but a 4:1 preset at 1584×396 would make it exact.
- **Angle:** personal 1584×396 / under 8 MB (LinkedIn Help); the company-page size is disputed across sources (1128×191 vs 1512×256), so verify against LinkedIn's page-image help before writing. Add a headshot-overlap safe zone.
- **H2s:** Sizes at a glance (table, linked) · Personal banner and safe zone · Company page cover · Event, group and newsletter covers (verify) · Why banners look blurry · FAQ
- **Links:** `/crop`, `/resize`, `/compress`

### 11. Pinterest pin size (2:3, 1000×1500)
- **Target query:** `pinterest pin size`, `pinterest image size`
- **Difficulty:** medium. **Fit:** exact, via `/resize/pinterest-pin` and `/crop/pinterest-pin`.
- **Angle:** Pinterest's own help gives 2:3 / 1000×1500 and warns that taller pins get truncated. Cover square and carousel (1:1 or 2:3 only), and profile cover.
- **H2s:** Standard pin size (linked) · Why 2:3 · What happens to taller pins · Carousel and square pins · Text placement · FAQ
- **Links:** `/resize/pinterest-pin`, `/crop/pinterest-pin`

### 12. How to merge PDFs on iPhone and Android (no app)
- **Target query:** `how to merge pdf on iphone`, `combine pdf on android`
- **Difficulty:** medium (same vendors as #1). **Fit:** exact, via `/merge-pdf`.
- **Angle:** same as #1: private, no upload, works in the mobile browser. A natural pair with #1, with cross-links.
- **H2s:** Quick answer · Merge in your browser (no upload) · Built-in options (verify per OS) · Reorder pages · Then compress the result · FAQ
- **Links:** `/merge-pdf`, `/compress-pdf`

### 13. Instagram post size 2026 (1:1, 4:5 or the new 3:4 grid)
- **Target query:** `instagram post size 2026`, `instagram 3:4`
- **Difficulty:** high (Buffer, Hootsuite, Sprout). **Fit:** partial. `/resize/instagram-post` is 1080×1080 only, so a 4:5 and/or 3:4 preset is needed to make the CTA match.
- **Angle:** Instagram Help caps width at 1080 px, and its supported-ratio wording has changed between versions (1.91:1 to 3:4 vs to 4:5). Explain the grid change with a verified source, or don't claim it.
- **H2s:** Sizes table (feed 1:1, 4:5, 3:4; Stories and Reels 9:16) · The 1080-px rule · Will my photo be cropped in the grid? · Carousel rules · Fit without cropping · FAQ
- **Links:** `/resize/instagram-post`, `/crop/instagram-post`, `/blogs/square-image-online-guide`

### 14. Social media image sizes 2026: one table, one-click presets
- **Target query:** `social media image sizes 2026`
- **Difficulty:** very high (Sprout, Hootsuite, Buffer refresh monthly). **Fit:** high as an internal hub.
- **Angle:** don't expect it to rank soon. Build it as the hub that links every platform guide and preset, with each table row linking to a tool. Do it last, after #8–#13 exist.
- **H2s:** Master table (platform × asset × px × ratio × tool link × official source) · Universal safe sizes (1080×1080, 1080×1920, 1920×1080) · Per platform (short, linking out) · FAQ

---

## 5. Facts that must be checked against official pages before publishing

| Fact (as used by us or competitors) | Status found | Official page to verify against |
|---|---|---|
| Instagram feed: 1080 px max width; supported ratio range (1.91:1 to 4:5, or to 3:4) | Help Center versions conflict on 4:5 vs 3:4 | https://help.instagram.com/1631821640426723 |
| Instagram Reels 9:16 / 1080×1920 | Not checked in full | https://help.instagram.com/1038071743007909 |
| Instagram profile picture "320×320" | **No official figure found.** Third-party sites disagree (320 vs 110). | https://help.instagram.com/557544397610546 (how to change it; no size) |
| X header 1500×500, about 60 px top/bottom may crop, no animated GIF | Confirmed in SERP summary of help.x.com | https://help.x.com/en/managing-your-account/how-to-customize-your-profile |
| X profile photo 400×400, 2 MB; post images 5 MB (our guide says so) | Verify | https://help.x.com/en/managing-your-account/common-issues-when-uploading-profile-photo and https://help.x.com/en/using-x/posting-gifs-and-pictures |
| X card images (summary 144×144 min, large 1200×628) | Third-party only | X developer docs on cards (find the current docs.x.com URL) |
| YouTube thumbnail: recommended 3840×2160, min width 640, 2 MB on mobile (50 MB desktop per some versions) | Help page versions differ | https://support.google.com/youtube/answer/72431 |
| Facebook cover 851×315, min 400×150, sRGB JPG <100 KB, 16:9 desktop / 2.4:1 mobile | Confirmed in Help Center snippet. **Our preset is 1200×630.** | https://www.facebook.com/help/125379114252045 |
| Facebook group (1640×856) and event (1920×1005 or 1200×628) covers | Sources conflict | Meta Help Center (find the group/event cover articles) |
| LinkedIn personal background 1584×396, JPG/PNG <8 MB | Confirmed | https://www.linkedin.com/help/linkedin/answer/a568217 |
| LinkedIn company-page cover (1128×191 vs 1512×256) | **Disputed.** Find LinkedIn's Page image specifications article. | LinkedIn Help ("Page image specifications") |
| Pinterest pin 2:3 / 1000×1500; carousel 1:1 or 2:3 | Confirmed | https://help.pinterest.com/en/article/review-pin-specs and https://help.pinterest.com/en/business/article/pinterest-product-specs |
| WhatsApp DP size (192 / 500 / 640 / 1080) | **No official size published.** The FAQ covers only how to change it. | https://faq.whatsapp.com/859240711908360/?cms_platform=web |
| WhatsApp Status 1080×1920 (our guide) | No official figure found | as above |
| Spotify cover art: square, 640–10000 px, TIFF/PNG/JPG | Official, **contradicts our 3000 guide** | https://support.spotify.com/us/artists/article/cover-art-requirements/ |
| DistroKid: at least 1000×1000, recommends 3000×3000 JPG, RGB | Official | https://support.distrokid.com/hc/en-us/articles/360013534334-What-Are-the-Requirements-for-Album-Artwork |
| Apple Music: 3000×3000 recommended (min 1400) vs 4000×4000 on the artists page | **Apple pages conflict** | https://artists.apple.com/support/1120-cover-art and https://help.apple.com/itc/musicstyleguide/en.lproj/static.html |
| CD Baby: 1400 min / 3000 max, RGB, 25 MB | Blocked (403); SERP snippet only | https://support.cdbaby.com/hc/en-us/articles/360037660592-Artwork-Requirements |
| US passport 2×2 in, head 1–1⅜ in, white/off-white, ≤6 months, no glasses, **no app/filter/AI edits** | Confirmed | https://travel.state.gov/en/passports/apply/help/photos.html |
| US visa digital photo (600–1200 px, head 50–69%) | Confirmed in snippet | https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html |
| Canada passport 50×70 mm | Official PDF (2015 edition; check for newer) | https://www.canada.ca/content/dam/ircc/migration/ircc/english/pdf/pub/pass-photo-spec-eng.pdf |
| UK glasses rule (avoid unless needed; no tinted lenses) | Third-party summary | GOV.UK "Photos for passports" page (find the current URL) |
| UPSC photo 20–200 KB, signature 20–100 KB (2026 notices); older FAQ says 300 KB | **Varies by notice** | https://upsconline.nic.in/ngrp/assets/PDF/instruction-photo-signature-upload-upsc.pdf plus each exam's notice on upsc.gov.in |
| SSC photo/signature (e.g. signature 4×2 cm, 10–20 KB; CGL photo now captured live) | Coaching sites only; no official link found | ssc.gov.in notice for each exam (not found in this search) |
| IBPS/SBI signature 140×60 px, 10–20 KB | Tool sites only | ibps.in notice per recruitment |
| TikTok profile picture 400×400 (in our print-sizes guide) | Unverified and off-topic | Remove, or source from TikTok Help |
| Print-size pixel math (inches × 300) and ISO A-sizes | Arithmetic; A-sizes per ISO 216 | No platform page needed; state the formula |

---

## 6. Other site issues noticed while reading our guides

- **Tool and claim mismatches:** blur (no blur tool); "blurred borders" in the WhatsApp guide (fit pads with white only, as the `ImageResizer` comment confirms); the WhatsApp guide's "9:16 preset" in the cropper does exist (`BASE_RATIOS` includes 9:16), so that one is fine.
- **Invented expertise:** "12 years as a professional photographer" (3000x3000 guide) and "8 years managing accounts" (Twitter guide), while other guides are bylined "Resize-It Editorial Team". Pick one honest byline policy.
- **Thin guides with no FAQ and no `dateModified`:** blur, round corners, square-fit, WhatsApp and optimize-images are all under 650 words. Schema only sets `datePublished`; add `dateModified` when guides are refreshed.
- **Cannibalisation pairs:** square-fit-photo-tutorial vs square-image-online-guide; passport-photo-dress-code vs `/passport/guides/what-to-wear` and `/passport/guides/makeup-rules`; passport-photo-requirements-guide vs `/passport` (plan §2c).
- **Competitor to watch:** Pixotter (browser-only image tools, like us) syndicates long guides with test tables on dev.to and links to about 30 of its own size guides. It is the closest model for our positioning.

---

## 7. All URLs analysed

**Fetched for structure:**
- https://buffer.com/resources/instagram-image-size/
- https://sproutsocial.com/insights/social-media-image-sizes-guide/
- https://blog.hootsuite.com/social-media-image-sizes-guide/
- https://snappa.com/blog/twitter-header-size/
- https://influencermarketinghub.com/twitter-image-size/
- https://www.guidingtech.com/what-is-whatsapp-profile-picture-size/
- https://www.nationsphotolab.com/blogs/blog/perfect-prints-size-guide
- https://www.shopify.com/blog/best-aspect-ratio-for-photos
- https://www.vistaprint.com/hub/what-is-dpi
- https://www.wpbeginner.com/beginners-guide/webp-vs-png-vs-jpeg/
- https://dev.to/pixotter/how-to-reduce-image-size-5-methods-that-actually-work-3h98
- https://photoaid.com/photo-2x2-inches
- https://edesy.in/blog/resize-photo-and-signature-for-online-application-forms
- https://www.pw.live/ssc/exams/ssc-cgl-photo-and-signature-size-2026
- https://www.adobe.com/acrobat/hub/how-to-compress-pdfs-iphone.html
- https://xodo.com/blog/how-to-turn-screenshot-into-pdf
- https://musosoup.com/blog/spotify-album-cover-size
- https://www.adobe.com/uk/express/learn/blog/what-size-picture-frame-do-i-need
- https://www.picmonkey.com/standard-photo-print-sizes
- https://kinsta.com/blog/optimize-images-for-web/
- https://buffer.com/library/facebook-cover-photo/
- https://www.manypixels.co/blog/social-media-design/linkedin-banner-size
- https://quillbot.com/blog/image-tools/youtube-thumbnail-size/
- https://www.kapwing.com/resources/how-to-add-rounded-corners-to-photo-or-video-without-photoshop
- https://smallpdf.com/blog/how-to-save-screenshot-as-pdf (the body was truncated; title only)
- https://smallpdf.com/blog/how-to-compress-pdf-on-iphone (the body was truncated; title only)

**Fetch blocked (403/429), so only the SERP was used:** https://shotkit.com/photo-print-sizes/ · https://petapixel.com/how-to-take-passport-photo-at-home/ · https://support.cdbaby.com/hc/en-us/articles/360037660592-Artwork-Requirements · https://www.wayfair.com/sca/ideas-and-advice/guides/a-guide-to-standard-picture-frame-sizes-t145 · https://www.warbyparker.com/learn/can-you-wear-glasses-in-passport-photo · https://piktochart.com/blog/youtube-thumbnail-size/ · https://www.canva.com/features/photo-blur/

**Official pages consulted (via search snippets):** every URL in §5.

**SERP-only (appeared on page 1, not fetched):** Linearity (instagram, facebook, linkedin, x size pages), Stan, Influencer Marketing Hub (instagram), Metricool, Sked, HeyOrca, PetaPixel social sizes, Elementor, SocialPilot, Shopify YouTube thumbnail, Adobe Express size pages (YouTube, Facebook, Twitter), TechSmith, Descript, Oberlo, Imagine.art, Movavi, HubSpot (Facebook cover), Figma resource library (Facebook, LinkedIn, Twitter), Sprout (Facebook cover, Jan 2024), IONOS, SocialBee, Brandwatch, Neal Schaffer, Skylum, Fotor (LinkedIn), lemlist, Picsart, Snappa (LinkedIn), Spurnow, Clipping Expert Asia, Chatarmin, Instasize, imresizer, iformat, InMotion, ShareThis, Venngage, Photofeeler, Wikipedia (photo print sizes, DPI), ShootProof, Kate Backdrop, Parabo, Vistaprint AU, Shutterfly, Mpix, CalculatorSoup, Omni Calculator, Inch Calculator, W3Schools, Adobe (DPI), Cloudinary (DPI, reduce KB tools), CU Boulder print lab PDF, instantprint, Imagify, Bluehost, IONOS (jpg vs png), Contentful, WPMU DEV, WPS, CapCut, Cutout.pro, PicWish, passport-photo.online, Pixa, HitPaw, Picsart (passport), Kayak, MacPaw, NerdWallet, The Points Guy, Wondershare, imageonline, examdetail, Vajiram & Ravi, CollegeDekho, Adda247, Vision IAS, Adobe (screenshot-to-pdf), TechSmith, WPS, Setapp, PDFelement, IronPDF, UPDF, PDF Expert, TuneCore, Apple Discussions, DigDis, eMastered, Photopea, VistaCreate, remove.bg, Dreamina, TechWiser, ezgif, wallpapers.com, onlinetools, miniwebtool, MDN, Google PageSpeed docs, Mailchimp, DreamHost, WP Rocket, WP Engine, Primark, Posterjack, ExpertPhotography, Fracture, EyeBuyDirect, Zenni, Glasses Direct, Remitly.
