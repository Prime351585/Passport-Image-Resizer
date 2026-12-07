# Competitor research: PDF tools and passport photo tools

Date: 6 December 2026. Scope: `/compress-pdf`, `/merge-pdf`, `/passport`, `/passport/<country>`.
Method: US web search (standard mode) for each head query, then a fetch of the ranking pages. Everything below is a summary in our own words. Word counts are estimates of body copy, not counting nav or footer. Search results are US-only, so Indian, Pakistani and other local SERPs may differ. Check them in GSC before acting.

---

## Top 10 highest-impact changes

1. **Fix copy that promises features the tool lacks (compress-pdf).** `compress-pdf-en.json` says users pick Low, Medium or High compression. `PDFCompressToolContainer.tsx` uses one fixed setting (JPEG 0.7, long side capped at 2200 px). Either add the three levels, which every competitor has, or rewrite step 2 today. The merge copy also says "drag and drop the file cards", but the tool uses up and down buttons. Reword that too.
2. **Build PDF size-target pages: `/compress-pdf/100kb`, `/200kb`, `/500kb`, `/1mb`, plus `/50kb` and `/2mb`.** Adobe has about 15 of these and Smallpdf, Zamzar, Wondershare and HiPDF each have several. They are mostly Indian exam, KYC and government-portal queries. We already have the `/compress/[size]` image template to reuse. The PDF tool needs a "target size" mode first (see product gaps).
3. **Make the passport hub a real landing page.** Today it is an H1, the tool and a grid of country slugs (the label is `slug.replace("-", " ")`, which also breaks names with two hyphens), with no body copy and no FAQ. Competitors run 700 to 1,200 words with how-to steps, a printing section, a sizes table and an FAQ. Proposed outline in section C3.
4. **Finish the verified-format rollout to the top-traffic countries without sources:** Japan, Germany, Philippines and Bangladesh (all in our query set). Also do China, France, Italy, Saudi Arabia, UAE, Malaysia, Thailand, Turkey, Vietnam and South Korea. Official URLs that competitors cite are listed in section E.
5. **Re-verify India now.** Copies of an official notice on Indian mission sites (eoimanila.gov.in, indembassybern.gov.in, hcigaborone.gov.in) say an ICAO-compliant photo upload, 630×810 px, is mandatory from 1 December 2025. Our India page says photos are taken at the PSK and dismisses 2×2 as "a US standard". OCI and many missions abroad do use 51×51 mm. Confirm on passportindia.gov.in, then add a digital-upload row and an "applying abroad / OCI" row with sources.
6. **Re-verify Bangladesh.** We show 40×50 mm with no source. Competitors disagree: 45×55 mm for the old MRP, 25×30 mm or 35×45 mm for e-passport, 35×45 mm for visa. Nobody cites dip.gov.bd or epassport.gov.bd. This is a chance to be the only page with an official citation. Until it is verified, do not publish a size as fact.
7. **Add document pages, not only country pages.** The biggest gaps are a generic `/passport/2x2-photo` (US passport, green card, US visa, OCI), a `/passport/35x45-photo`, `/passport/print-sheet-4x6` (our PDF sheet is a strong free feature), `/passport/us-visa-photo` (DS-160, 600×600), `/passport/oci-photo`, and `/passport/baby-passport-photo`. Section B has the full list.
8. **Add the E-E-A-T bundle that the top passport sites show on every country page.** That means a visible "Last checked" date (we already have this in the new format; show it near the H1), an "Official sources" block, an editorial-process page, and a short "how we verify" note. PhotoAiD and passport-photo.online also show named writers and reviewers. We can't fake reviewers, but a methodology page plus dates is honest and achievable.
9. **Rebuild compress-pdf and merge-pdf to about 900 to 1,200 words**, with H2s on why PDFs are large, scanned PDFs, a quality trade-off table, size-target links and a FAQ of 8 to 10 questions. Lead every section with our differentiator: files never leave the device. Adobe, Smallpdf, iLovePDF, PDF24 and Sejda all upload to servers and delete after 1 to 2 hours. A browser-only processor is a real, defensible angle (only shadcn.io in the merge SERP claims it).
10. **Add image-to-PDF / screenshot-to-PDF / JPG-to-PDF.** Adobe ranks for all three, and screenshot-to-PDF has a free, privacy-sensitive audience. pdf-lib is already in the codebase, so this is a small build. Also let merge accept JPG and PNG, as Smallpdf does.

---

## A. Scope A: PDF tools

### A1. SERP snapshot (US, standard search)

| Query | Top ranking pages observed |
|---|---|
| compress pdf | adobe.com/acrobat/online/compress-pdf, sejda.com/compress-pdf, smallpdf.com/compress-pdf (iLovePDF and PDF24 also known ranking pages; fetched below) |
| compress pdf to 100kb | adobe.com/in/acrobat/online/compress-pdf-100kb, zamzar.com/tools/compress-pdf-100kb, smallpdf.com/blog/reduce-pdf-file-size-below-100-kb, wps.com (how-to), pdf.wondershare.com/online-pdf/compress-pdf-to-100kb |
| compress pdf to 200kb | adobe.com/in/acrobat/online/compress-pdf-200kb, adobe.com/acrobat/hub/compress-a-pdf-to-200kb, zamzar.com/tools/compress-pdf-200kb, pdf.wondershare.com, hipdf.com/compress-pdf-to-200kb |
| reduce pdf size to 1mb | adobe.com/acrobat/hub/compress-a-pdf-to-1mb, adobe.com/in/acrobat/online/compress-pdf-1mb, smallpdf.com/blog/compress-pdf-to-1mb, zamzar.com/tools/compress-pdf-1mb, wps.com |
| merge pdf | adobe.com/acrobat/online/merge-pdf, smallpdf.com/merge-pdf, cloudinary.com/tools/merge-pdf, freeconvert.com/merge-pdf, shadcn.io/tools/merge-pdf (the only one that claims browser-only processing) |
| screenshot to pdf | adobe.com/acrobat/online/screenshot-to-pdf, wps.com/feature/screenshot-to-pdf, adobe hub how-to, xodo.com blog, pdfgear.com, pdnob.com |
| image to pdf | adobe.com/acrobat/online/image-to-pdf and its regional and JPG-to-PDF variants dominate the whole page |

Patterns: Adobe localises its size-target pages for India (`/in/`) and owns the size-target SERPs. Blog how-tos from Smallpdf, WPS and Wondershare fill the rest. Tool pages with hardly any copy (iLovePDF has about 90 words) still rank on brand strength. We can't copy that. Content depth is the lever available to us.

### A2. Pages analysed

**smallpdf.com/compress-pdf** (https://smallpdf.com/compress-pdf)
- Title and H1: "Compress PDF: Reduce PDF File Size with Free Compressor" / "Compress PDF for Free". About 1,000 words.
- H2s: shrink size and keep quality, a 4-step how-to, a features section (no install, any device, other formats, GDPR, ISO 27001, encryption), a 10-question FAQ, tutorials linking to its 100 KB, 1 MB and "chosen size" blog posts, and related tools.
- Above the fold: upload, accepts PDF, Office and images. Three levels, with Basic free and the stronger two paid. Claims up to 99% reduction.
- FAQ topics: free?, teams, effect on fonts and quality, safety, mobile, "best compressor", how compression works, posters, resumes, scanned PDFs.
- Trust: 4.5/5 from about 533k votes, "1 billion users", ISO 27001, GDPR, files deleted after 1 hour, Swiss company.
- Schema: FAQ and rating layout, probably FAQPage and AggregateRating. Hreflang in many languages.

**ilovepdf.com/compress_pdf** (https://www.ilovepdf.com/compress_pdf)
- H1 "Compress PDF files". One H2 about quality. About 90 words of body copy.
- Tool: three levels (extreme, recommended, less), Google Drive and Dropbox import, batch upload, progress bar.
- No FAQ, no visible trust claims on the page. Huge internal tool mesh (about 30 tools) and about 25 languages. It ranks on brand and links, not on content.

**adobe.com/in/acrobat/online/compress-pdf-100kb.html**
- Title "Compress PDF to 100KB Online – 100% Free at Acrobat.com", H1 "Compress PDF to 100KB". About 1,200 words. Content timestamp June 2025.
- H2s: a 4-step how-to; a card grid of other sizes (1MB, 500KB, 300KB, 150KB, 50KB); "when you need 100KB", with H3s on voter and public-service portals, entrance exams and admission forms, KYC and banking; why Acrobat; a 12-question FAQ; related tools.
- FAQ topics: can I hit exactly 100KB, portal uploads (voter ID, university, PSC), without quality loss, which inputs can reach 100KB, tips, batch, how long, safety for financial documents, mobile, why portals want 100KB, KYC, other size options.
- Internal links to size pages: 50KB, 150KB, 200KB, 250KB, 300KB, 400KB, 500KB, 1MB, 2MB, 5MB, 10MB.
- Trust: 4.6/5 from about 292k votes. Files deleted unless the user signs in. 2 GB limit.
- Takeaway: the use-case H2 aimed at Indian portals is the winning angle. One page per size, each with portal-specific FAQs.

**tools.pdf24.org/en/compress-pdf**
- Title "Compress PDF - 100% free & online - PDF24", H1 "Compress PDF". About 1,000 words.
- Tool: image-quality slider, DPI setting, grayscale option and 14 advanced toggles (strip metadata, subset fonts, flatten forms and so on). Batch. "No limits".
- 7-question FAQ: how to, what compression does, no quality loss, why is my PDF big, does it reduce quality, do PDFs compress well, offline.
- Trust: 4.9 from about 15k votes, testimonials, German servers, deleted after 1 hour, named developer. Offers a desktop app as the offline alternative.

**sejda.com/compress-pdf**
- Two H1s ("Compress PDF" plus a how-to H1). About 500 words.
- Tool: quality presets (medium, good, best), PPI dropdown (72 to 720), grayscale, discard multimedia, optimise fonts. Cloud imports. Free tier is 3 tasks per hour and 200 pages or 100 MB. Files deleted after 2 hours. A desktop app processes locally.
- No FAQ. Scanned documents are flagged as unsupported in a modal.

**smallpdf.com/merge-pdf** (https://smallpdf.com/merge-pdf)
- Title "Merge PDF: Combine PDF Files with Free PDF Combiner", H1 "Merge PDF". About 650 words.
- H2s: how-to, a 7-question FAQ, blog articles. H3 features: free, secure, any device, thumbnail preview and organise, reliable, cloud.
- Tool: page thumbnails, reorder, rotate and delete pages, mixes PDF with JPG, PNG and Office files.
- FAQ: supported formats, PDF plus JPG, reduce the merged size, offline, Mac, Google Drive, non-PDF files.
- Trust: 4.8 from about 741k votes, TLS, deleted after 1 hour, Windows app.

**ilovepdf.com/merge_pdf**
- H1 "Merge PDF files". About 130 words. Drag to reorder, sort by name, Drive and Dropbox. No FAQ, no limits stated.

**adobe.com/acrobat/online/screenshot-to-pdf.html**
- Title "Screenshot to PDF converter | Adobe Acrobat", H1 "Screenshot to PDF". About 1,000 words.
- H2s: how-to, a free-converter feature block (any device, OCR searchable, secure, keeps resolution, do more), an 8-question FAQ, tool grid.
- FAQ: how to, combine several screenshots, formats, who uses it, quality loss, max file size, free?, searchable.
- Links to image, JPG, PNG, TIFF, BMP, GIF and HEIC to PDF, and to merge.

### A3. What top PDF pages cover that ours don't

- A quality trade-off explanation: what compression actually does (image downsampling, font subsetting, metadata), and why scanned PDFs are hard. Smallpdf, PDF24 and Adobe all have this. Ours has 3 FAQs and no explanation.
- Clear limits: max size, pages and files. Ours is limited by device memory, which is a selling point. Say it plainly and give a tested example.
- Size-target guidance and links (100 KB, 200 KB, 1 MB) with use cases: government portals, exam forms, KYC, email attachment caps.
- A "why is my PDF so big" / "how to reduce a scanned PDF" section.
- Mobile how-to (iPhone, Android).
- Related-tool mesh: compress, merge, split, image-to-PDF, PDF-to-image. We have 2 PDF tools, competitors have 20 to 40.
- Trust: ratings and user counts. We can't claim these. Our honest equivalent is "processed on your device, works offline after load, no account". Make it verifiable ("disconnect from the internet and try it"). That beats "deleted after 1 hour".

### A4. Product gaps (PDF), flagged as gaps, not copy

| Gap | Competitors with it | Notes |
|---|---|---|
| Compression levels (3 presets) | Smallpdf, iLovePDF, Adobe, Sejda, PDF24 | Our copy claims this. The tool has one fixed preset. Highest priority. |
| Target-size mode (e.g. "under 200 KB") | Wondershare/PDFelement (custom size), Zamzar, Adobe size pages | Needed before size-target PDF pages can honestly say "to 100 KB". |
| Grayscale option | PDF24, Sejda, Smallpdf (advice) | Big win for scanned docs. |
| DPI / quality controls | PDF24, Sejda | Advanced options panel. |
| Batch compress | iLovePDF, PDF24 | Ours takes one file. |
| Password-protected PDFs | Sejda prompts for a password | Ours fails with an alert. |
| Page thumbnails, rotate and delete before merge | Smallpdf, Adobe | Ours lists files with up and down buttons. |
| Merge images with PDFs | Smallpdf | Ours accepts `application/pdf` only. |
| Image / screenshot / JPG to PDF | Adobe, PDF24, Smallpdf, iLovePDF | We have no tool. |
| Split, extract and delete pages | All | No tool. |

Features we have that competitors highlight (use them in copy): no upload and no server (only shadcn.io claims this in the merge SERP); no account; no daily limit (Sejda caps at 3 per hour, Smallpdf limits free use); free with no paywalled "strong" level (Smallpdf charges for Moderate and Strong); works on mobile browsers; reorder before merge.

---

## B. Page-gap opportunities (pages competitors rank with that we lack)

### PDF
| Page to build | Target query | Who ranks |
|---|---|---|
| /compress-pdf/100kb | compress pdf to 100kb | Adobe IN, Zamzar, Wondershare, Smallpdf blog |
| /compress-pdf/200kb | compress pdf to 200kb | Adobe IN, Zamzar, HiPDF, Wondershare |
| /compress-pdf/500kb | compress pdf to 500kb | Adobe IN (card grid) |
| /compress-pdf/1mb | reduce pdf size to 1mb / compress pdf to 1mb | Adobe (3 URLs), Smallpdf blog, Zamzar |
| /compress-pdf/50kb, /2mb | compress pdf to 50kb / 2mb | Adobe IN |
| /image-to-pdf (+ /jpg-to-pdf, /png-to-pdf) | image to pdf, jpg to pdf | Adobe dominates; Smallpdf, iLovePDF |
| /screenshot-to-pdf | screenshot to pdf | Adobe, WPS, PDFgear, PDNob |
| /split-pdf | split pdf | everyone |
| Guide: why is my PDF so big / compress scanned PDF | how to reduce scanned pdf size | Smallpdf FAQ, PDF24 FAQ |

### Passport / ID photo
| Page to build | Target query | Who ranks |
|---|---|---|
| /passport/2x2-photo | 2x2 photo, 2x2 photo maker | photoaid.com/photo-2x2-inches, picwish, cutout.pro, capcut, media.io |
| /passport/35x45-photo | passport photo 35x45 | passport-photo.online (about 15 locale versions), photoaid en-gb, epassportphoto |
| /passport/print-sheet-4x6 (passport photo template) | passport photo 4x6 sheet template | cutout.pro, passport-photo.online/passport-photo-template, photoaid blog, edesy.in, passportphotosnap |
| /passport/us-visa-photo | us visa photo, visa photo online | visafoto.com/visa-photo, passport-photo.online/visa-to-USA, photoaid/us-visa-photo, photogov |
| /passport/visa-photo (hub by destination) | visa photo online | visafoto.com/visa-photo-online, 123passportphoto guide, photogov visa-photos |
| /passport/oci-photo | oci photo size | passport-photo.online/digital-oci-photo, visafoto in-passport-oci-online-photo |
| /passport/baby-passport-photo | baby passport photo | visafoto, passport-photo.online, photoaid, 123passportphoto (homepage H2) |
| /passport/india-visa-photo | india visa photo | visafoto in-indianvisaonline-evisa-photo |
| /passport/green-card-photo, /uscis-photo | green card photo | photoaid uscis-photos, passport-photo.online |
| /passport/pan-card-photo | pan card photo size | passport-photo.online/en-in/pan-card-photo |
| /passport/stamp-size-photo | stamp size photo | passport-photo.online/en-in/stamp-size-photo |
| /passport/uk-driving-licence-photo | driving licence photo uk | photoaid en-gb/driving-licence-photo |
| /passport/canada-pr-card-photo, /canada-citizenship-photo | pr card photo | passport-photo.online en-ca |
| /passport/pakistan-cnic-nicop-photo | nicop photo size | visafoto (Pakistan page H2) |
| /passport/philippines-id-photo | philippine id photo | passport-photo.online/en-ph/philippine-id-photo |
| /passport/schengen-visa-photo | schengen visa photo | passport-photo.online (Germany visa 35x45 pages), photogov |
| Signature resize pages (e.g. signature 20 KB for Indian forms) | signature size for passport / exam | not checked in this pass, but implied by the Indian-portal demand on Adobe's 100KB page. Validate in GSC. |

Every document page must follow the verified format. Factual specs need an official source link, or the page doesn't ship.

---

## C. Synthesis

### C1. What top pages consistently cover that ours don't

PDF: see A3.

Passport (country pages from passport-photo.online, PhotoAiD, visafoto and Cutout):
- **A spec table at the top of the article** with print size, pixel size, head height, background, dpi and recency. Our new format has a requirements table but no pixel size or head height for most countries. Add those only where the official source states them.
- **A separate "applying abroad / visa / online upload" section.** Visafoto India splits "apply in India" from "apply abroad". Our pages mostly describe one scenario.
- **Children and babies section** (PhotoAiD UK, visafoto India, passport-photo.online PH and IN).
- **Common rejection reasons** (Cutout India, passport-photo.online Nigeria).
- **Where to print** (4×6 at a pharmacy or kiosk, or at home) and the print-at-100% warning. We have the warning in notes. Make it an H2 with a sheet diagram.
- **Document grid** linking to visa, ID and other photo types per country (PR card, OCI, CNIC/NICOP, PH ID).
- **Visible last-updated date and author or reviewer** (passport-photo.online, PhotoAiD, Cutout). We have "Checked … November 2026" in the new format. Surface it near the H1.
- **FAQ of 5 to 17 questions.** Ours has 4. Nigeria on passport-photo.online has 17, many off-topic (passport power, visa-free countries). Don't chase those.
- **Hub:** country directory with crawlable links (we have this; 123passportphoto and idphoto4you lack it). Also a sizes table, a how-to-print section and a baby-photo section.

Where we already beat them:
- We cite **official government URLs on the page**. Visafoto Bangladesh cites none, Cutout India cites a VFS PDF and a third-party tool with a UTM parameter, and PhotoAiD UK cites only general gov.uk passport pages, not the photo rules.
- Competitor pages contradict themselves: passport-photo.online PH gives 35×45 and 35×50 mm and sky blue versus royal blue; PhotoAiD 2x2 says "51x51 cm"; passport-photo.online UK orders the dimensions both ways. Accuracy is a credible angle: "every figure links to the government page it came from".
- Browser-only processing. Ezgif, idphoto4you, visafoto and PhotoAiD all upload, and idphoto4you keeps files up to 6 hours.
- Free printable sheet in six paper sizes (4×6, 5×7, 8×10, A4, A5, Letter). passport-photo.online gives its template only with an order; Cutout's paid status is unclear.
- Digital file output with min and max KB per portal (`encodeToTargetSize`). Competitors charge for this or don't state it.

### C2. Recommended title, H1 and meta patterns

| Page | Title (≤60 chars) | H1 | Meta description pattern |
|---|---|---|---|
| compress-pdf | Compress PDF Free – Reduce PDF Size, No Upload \| Resize-It | Compress PDF Without Uploading It | Shrink a PDF in your browser; files never leave your device. Choose a level or a target size (100 KB, 200 KB, 1 MB). Free, no sign-up. |
| compress-pdf/{size} | Compress PDF to {N} KB Online Free (No Upload) | Compress a PDF to Under {N} KB | Get a PDF under {N} KB for exam, job and government portals. Runs in your browser, nothing uploaded. Tips if it won't go small enough. |
| merge-pdf | Merge PDF Free – Combine PDF Files, No Upload \| Resize-It | Merge PDF Files in Your Browser | Combine PDFs (and images) into one file. Reorder pages, then download. Nothing is uploaded; works on phone and desktop. |
| passport hub | Passport Photo Maker Free – 60+ Countries, Print Sheet | Free Passport Photo Maker | Crop to the official size for 60+ countries, download a digital file, or print a 4×6 / A4 sheet. Runs in your browser; every size links to its government source. |
| country page | {Country} Passport Photo Size ({W×H} mm) & Rules {Year} | {Country} Passport Photo Size and Requirements | {Country} passport photos are {H×W} mm, {background}, taken within {N} months. Checked against {authority}, {Month Year}. Crop yours free. |

Notes: keep the year in country titles. Cutout, PhotoAiD and passport-photo.online all use it, and our "Checked" date justifies it. Avoid the bracketed promises competitors use ("100% Compliance Guarantee"), because we can't honestly offer an acceptance guarantee.

### C3. Recommended H2 outlines and FAQ lists

**compress-pdf (target 1,000 to 1,200 words)**
- H2 Compress a PDF without uploading it (tool)
- H2 How to compress a PDF (4 steps)
- H2 Pick a compression level (table: level, typical result, best for). Requires the product fix.
- H2 Compress to a specific size: links to the 100 KB, 200 KB, 500 KB and 1 MB pages
- H2 Why is my PDF so large? (images, scans, embedded fonts, metadata)
- H2 Compressing scanned PDFs (grayscale, lower dpi, split pages)
- H2 Private by design: what "no upload" means and how to check it
- H2 Common uses (portal uploads, email caps, job applications, e-books)
- H2 FAQ
- FAQ: Is it free and is there a limit? · Are my files uploaded anywhere? · Will text stay sharp? · Why didn't my PDF get smaller? · How do I get a PDF under 100 KB / 1 MB? · Can I compress a scanned PDF? · Does it work on iPhone or Android? · Can I compress a password-protected PDF? · How small can a PDF get? · Can I compress several PDFs at once? (Answer honestly until batch exists.)

**compress-pdf/{size} (target 700 to 900 words each, unique use cases)**
- H2 How to get a PDF under {N} KB · H2 When you need {N} KB (portal or use-case list, different per size) · H2 If it's still too big (grayscale, split, lower dpi, remove pages) · H2 Other sizes · H2 FAQ (exactly {N} KB?, quality, scanned, mobile, multiple files).

**merge-pdf (target 800 to 1,000 words)**
- H2 Merge PDFs in your browser (tool) · H2 How to combine PDF files (4 steps) · H2 Reorder, remove and check before merging · H2 Merge PDFs with images (after the product fix) · H2 Make the merged PDF smaller (link to compress) · H2 Private by design · H2 FAQ
- FAQ: Is there a file or size limit? · Are files uploaded? · Will formatting, links and bookmarks survive? · Can I merge JPG with PDF? · How do I change the page order? · Can I merge on iPhone or Android? · Why is my merged PDF so big? · Can I merge password-protected PDFs?

**Passport hub (target 1,000 to 1,300 words plus the directory)**
- H2 Make a passport photo free (tool)
- H2 How it works (choose country → upload → crop → download digital file or print sheet)
- H2 Passport photo sizes by country (table: country, size mm, inches, background, links to page and source). Data comes from verified JSON only.
- H2 Common photo sizes explained (35×45 mm, 2×2 in / 51×51 mm, 50×70 mm, 40×60 mm), each linking to a size page
- H2 Print passport photos at home or a photo shop (4×6, A4, Letter, print at 100%)
- H2 Digital photos for online applications (pixel and KB limits)
- H2 Taking the photo (lighting, background, distance, glasses). Link to the existing guides what-to-wear and makeup-rules.
- H2 Baby and child photos (general, links to country specifics)
- H2 Why we link every rule to a government source (methodology and last-checked policy)
- H2 Supported countries (directory, grouped by region with proper country names)
- H2 FAQ
- FAQ: What size is a passport photo? · Is a 2×2 photo the same as 35×45 mm? · Can I take a passport photo with my phone? · How do I print passport photos on 4×6 paper? · How many photos fit on a 4×6 or A4 sheet? · Can I use this for a visa photo? · Are my photos uploaded? · Will my photo be accepted? (Honest answer: the authority decides; follow the official rules linked on each page.) · What background colour do I need? · Can I wear glasses? · How recent must the photo be?

**Country page template (target 900 to 1,400 words)**
- H1 {Country} Passport Photo Size and Requirements · subtitle plus "Checked {Month Year} against {authority}"
- Tool (preset to that country)
- H2 {Country} passport photo requirements (table; add rows for pixel size, KB limit and head height only if sourced) plus the official sources block
- H2 Online application / digital upload (portal name, file rules, link)
- H2 Applying from abroad or for a visa (only if official text exists; else link to the embassy page)
- H2 Photos of babies and children (sourced)
- H2 Common reasons photos get rejected (generic photo practice; no country-specific claim without a source)
- H2 How to make and print your photo here (4 steps, sheet sizes)
- H2 Other {Country} photo documents (ID card, visa, residence permit pages when they exist)
- H2 FAQ (5 to 8): size · background · how old the photo can be · glasses or head coverings · number of photos · digital size in KB · visa photo same as passport? · can I take it at home?
- Schema: FAQPage, HowTo (optional), BreadcrumbList, WebApplication or SoftwareApplication on the tool (no fake ratings), `dateModified` = checked date.

### C4. Target word counts

| Page | Competitor range | Our target |
|---|---|---|
| compress-pdf | 90 (iLovePDF) to 1,200 (Adobe size page) | 1,000 to 1,200 |
| compress-pdf/{size} | about 1,200 (Adobe) | 700 to 900, unique per size |
| merge-pdf | 130 (iLovePDF) to 700 (Smallpdf) | 800 to 1,000 |
| screenshot / image to PDF | about 1,000 (Adobe) | 700 to 900 |
| passport hub | 300 (ezgif) to 1,400 (123passportphoto) | 1,000 to 1,300 plus directory |
| country page | 900 (visafoto) to 2,400 (passport-photo.online Nigeria) | 900 to 1,400 (depth from sourced facts, not padding) |
| document page (2x2, 35x45, 4x6 sheet) | 1,100 to 1,800 | 900 to 1,200 |

### C5. Features: what we have vs product gaps (passport)

What competitors highlight that we have (say it in copy): exact crop to official size for 60+ countries; printable sheet in 4×6, 5×7, 8×10, A4, A5 and Letter (a free PDF, where competitors charge or bundle it with an order); digital JPG export with per-portal KB limits; no upload; free with no watermark (state this only after checking the export); no account.

Product gaps (do not claim in copy until built):
| Gap | Competitors with it |
|---|---|
| Background removal / replace with white | PhotoAiD, passport-photo.online, visafoto (9 colour options), cutout.pro, 123passportphoto, VanceAI, PicWish, Fotor |
| Automatic face detection and auto-crop to head-height rules | PhotoAiD, passport-photo.online, cutout.pro, 123passportphoto (idphoto4you removed it) |
| Compliance checker (head size, eyes, shadows) | PhotoAiD, passport-photo.online (AI plus human), visafoto |
| Head-height guide overlay on the cropper | visafoto, PhotoAiD spec boxes give head height in mm or % |
| Tilt correction | visafoto |
| Take photo with camera in browser | PhotoAiD, passport-photo.online ("Take photo" button) |
| Brightness and contrast | idphoto4you |
| Custom size (mm, in, px) | ezgif |
| Acceptance guarantee or refund, human review | PhotoAiD, passport-photo.online (paid services; we won't offer this, so don't mirror the claim) |
| Mobile apps | PhotoAiD, passport-photo.online |

On-device background removal (for example a WASM segmentation model) is the single biggest feature gap. Nearly every ranking maker leads with it.

---

## D. Passport pages analysed (with URLs)

**passport-photo.online/en-in/passport-size-photo** (ranks for "passport size photo online")
- Title and H1 both promise a compliance guarantee in brackets. About 1,100 words. H2s: getting your Indian photo, a "all you need to know" maker guide with H3/H4 steps, a documents directory, a 4-question FAQ.
- Above the fold: upload or take photo, a 3-minute promise, 4.7 app rating with about 82.6k reviews, Trustpilot widget, press logos. Body: AI background removal, auto resize, automated plus human check.
- FAQ: how to make one, JPG size, what 4.5×3.5 cm means, whether it is 4x6.
- Angles: acceptance guarantee with refund, printed copies by post, 4x6 template, named writer and reviewer, "Last update" date (April 2024).
- Official sources cited: passportindia.gov.in (AppOnlineProject), india.gov.in Passport Seva, cgimilan.gov.in PhotoSpecs PDF, plus a VFS PDF.
- Links: PAN card photo, stamp-size photo, 35x45, Canada visa, official documents in India. No OCI, driving licence or baby links on this page.

**passport-photo.online/indian-passport-photo**
- Title "Indian Passport Photo (Size, Requirements & Online Tool)", H1 "Indian Passport-Size Photo Online". About 1,000 words. Updated January 2025. Writer plus "Passport Photography Expert" reviewer.
- Spec table lists 2×2 in, 35×45 or 35×35 mm, digital 350–1000 px square, 20–100 KB.
- FAQ (4): size, same as US?, how many photos, how to make.
- Official sources: passportindia.gov.in minors' guidelines PDF; ociservices.gov.in Photo-Spec-FINAL.pdf.
- Links: digital OCI photo, baby passport photo, passport renewal, 2x2, 35x45.

**cutout.pro/learn/blog-passport-photo-size-india/**
- Title "Passport Photo Size India (2026): Requirements + Quick Maker Steps". About 1,600 words. Dated March 2026, author byline only.
- H2s: official size basics, background and lighting, head position, common rejection reasons (H3s), maker workflow (upload, auto-adjust, download and print sheet), FAQ (9).
- States 35×45 for print and 2×2 for OCI and some visa portals. Head heights for each.
- Official sources: indembarg.gov.in photo guidelines, passportindia.gov.in, passportindia.gov.in/psp, ociservices.gov.in. Also a VFS PDF and a third-party tool link with a ChatGPT UTM parameter (weak).

**visafoto.com/india/passport-photo-requirements-india**
- H1 "India Passport and Visa Photo Requirements". About 1,800 words. Updated June 2026.
- H2s split by applying in India vs abroad, format (H3s on head, pose, glasses, children and more), printing, babies, guidelines, visa specs.
- Specs: 45×35 mm print, 51×51 abroad and OCI, online 630×810 px under 250 KB, visa square 350–1000 px 10–300 KB.
- Official sources: indianvisaonline.gov.in (and the eVisa page). Passport Seva is named but not linked.
- Links: OCI photo, minors, baby, eVisa, 2x2 and 35x45 India variants.

**visafoto.com/pakistan/passport-photo-requirements-pakistan**
- H1 "Pakistan: passport photo requirements". About 900 words. H2s on format and size, background, colour and lighting, pose, clothing, guidelines, getting it online, checking compliance, "CNIC/NICOP/NADRA/visa photo near me".
- Tool above the fold: country and document selector, 9 background colours, head-tilt correction, "see result before you pay".
- Specs: 45×35 print, minimum 350×467 px online, white, colour, within 6 months.
- Official sources: onlinemrp.dgip.gov.pk/photo-requirements/, id.nadra.gov.pk/docs/PhotoGuidelines.pdf, visa.nadra.gov.pk/photograph-guide/.
- Guarantee: replace or refund. No FAQ, no date.

**visafoto.com/bangladesh/passport-visa-photo-requirements-bangladesh**
- About 900 words. Says 25×30 mm for the online MRP form, and lists 40×50, 45×55 and 35×45 for embassies. eVisa 35×45. **Cites no official source**, no date, no FAQ.

**photoaid.com/en-gb/british-passport-photo**
- Title "UK passport photo size, ratio & other requirements (+online tool)", H1 "Create a compliant UK passport photo". About 1,900 words. Updated May 2025, named writer.
- H2s: quick at-home photo, how the app works, benefits (guarantee), photo tips, size and spec, number of prints, requirements, mailing, print quality, children, using the tool, document grid, FAQ (7).
- FAQ: size, near me, phone photo, where to print, rules, children, cost (£9.95).
- Official sources: only general gov.uk passport pages (not the photo-rules page that we cite).
- Links: driving licence and provisional licence photo, baby, retailers (Boots, Tesco, Asda), London, ISIC, student ID, green card. No visa link.
- Trust: about 13.5k Trustpilot reviews, 1M+ users, press logos, 24/7 phone, double money-back guarantee.

**passport-photo.online/en-ca/canada-passport-photo**
- H1 "Get Canadian Passport Photo Size Done Right—From Home". About 1,100 words. Updated April 2024, writer with credentials.
- Spec table: 50×70 mm, 1181×1654 px, head 31–36 mm, white or light, 600 dpi, 6 months.
- FAQ (5): own photo?, requirements, what not to wear, Shoppers Drug Mart price, cost.
- Official sources: canada.ca canadian-passports.html, /photos.html, and the photospecs-e.pdf and pass-photo-spec-eng.pdf PDFs.
- Links: PR card, citizenship, baby, visa 35×45, firearms licence, Toronto, Vancouver, Calgary and Edmonton city pages, retailer pages.

**passport-photo.online/en-ph/philippine-passport-photo**
- About 2,000 words. 16 FAQs (many off-topic). Updated February 2024. **Contradicts itself** on size (35×45 vs 35×50) and background (sky vs royal blue).
- Official sources: consular.dfa.gov.ph/guidelines-on-photo-capturing, dfa-oca.ph/passport/passport-requirements/, philippine-embassy.org.sg photo-capture guidelines, pna.gov.ph article.
- Links: Philippines ID photo, 2x2, 35x45.

**passport-photo.online/nigerian-passport-photo**
- About 2,400 words, 17 FAQs, updated October 2024. Spec 35×45, head 73%, white, 600 dpi; digital square at least 600×600.
- Official sources: immigration.gov.ng, portal.immigration.gov.ng. (Ours cites passport.immigration.gov.ng/image-compliance, which is more specific.)

**photoaid.com/photo-2x2-inches**
- Title and H1 "2x2 Photo Converter - Passport Photo Size Converter". About 1,400 words. Updated September 2025, writer plus expert reviewer.
- H2s: how the apps work, 2×2 size and use, what it is used for (lists about 19 documents and countries), how to use the converter, why us, reviews, where to print, documents, FAQ (6).
- FAQ: where to print, digital 2x2, print 2x2 on 4x6, where to get one, size in cm, how to crop.
- Official sources: travel.state.gov passports/how-apply/photos.html and us-visas/visa-information-resources/photos.html.
- Price: $16.95 digital plus template, $19.95 with prints.

**passport-photo.online/passport-photo-template**
- Title "Passport Photo Template: Print Anywhere For Just Cents", H1 "Printable Passport Photo Templates [Get Yours in Seconds!]". About 1,100 words.
- Templates: 4x6 in with two 2×2 photos; 10×15 cm with eight 35×45 photos. Only free with an order. FAQ (3).

**cutout.pro/passport-photo-maker/4x6-passport-photo-print-template**
- H1 "4x6 passport photo print template". About 1,600 words. H2s: why 4×6, how many fit, how to print, template note, make template, print and size-check table, real print examples, related guides, FAQ (4: why 4x6, print at a store, cutting, resize first).
- Links out to the US State Department photo composition template.

**ezgif.com/passport-photo** (ranks number 1 for "passport photo maker online free")
- H1 "Passport Photo Maker Online". About 330 words. One H2 with H3s for print layout (4×6, A4, Letter) and supported countries. Presets plus custom size in px, mm or in, 300 dpi, files deleted after 1 hour. No FAQ, no country pages.
- Lesson: a thin, fast, free tool ranks on domain strength and an exact-match H1. Our hub can beat it on content but needs the H1 to say "Passport Photo Maker".

**123passportphoto.com**
- Title "Passport Photo Maker - Create Passport Size Photo Online". No real H1. About 1,300 words. H2s: why us (auto crop, background removal, 600 dpi), general requirements, how to print on a colour printer, steps, baby photos, size requirements, quick links by country. 4R (4×6) sheet. Pricing unclear.

**idphoto4you.com**
- H1 "Create your own passport size photo online for free!". About 950 words. Print sheets in 9×13, 10×15 and 13×18 cm. 72 country presets in a dropdown only, no crawlable country pages. Manual crop (face detection removed). Files kept up to 6 hours. "11 million photos" claim.

Other ranking pages seen but not fetched: photoaid.com (home), fotor.com/design/passport-photo-maker, picwish.com/free-passport-photo-maker.html, vanceai.com/passport-maker, cutout.pro/passport-photo-maker, myedit.online, visafoto.com/visa-photo-online, photogov.net, timpson.co.uk country pages, visapics.org, passlens.com, edesy.in/tools/8-passport-size-photos-4x6, passportphotosnap.com.

---

## E. Official source URLs competitors cite (per country)

Re-verify each one yourself before use. Some are mission or third-party mirrors and are marked as such.

| Country | Official URLs seen cited or found in this research | Our status |
|---|---|---|
| United States | https://travel.state.gov/content/travel/en/passports/how-apply/photos.html ; https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html (visa) ; https://tsg.phototool.state.gov/photo (official photo tool) | Verified (2 sources). Add the visa URL for a US visa page. |
| United Kingdom | https://www.gov.uk/photos-for-passports/photo-requirements (we cite it; PhotoAiD only cites general gov.uk pages) | Verified |
| Canada | https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html ; https://www.canada.ca/content/dam/ircc/migration/ircc/english/pdf/pub/pass-photo-spec-eng.pdf ; https://www.canada.ca/content/dam/ircc/documents/pdf/english/services/passport/digital-photo-spec-eng.pdf ; https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/digital-photos.html | Verified (1 source). Add the spec PDF and digital-photo page. |
| India | https://www.passportindia.gov.in/ (minors' PDF at /AppOnlineProject/pdf/GUIDELINES%20FOR%20CAPTURING%20PHOTOGRAPHS%20FOR%20MINORS_v2.1.pdf) ; https://ociservices.gov.in/Photo-Spec-FINAL.pdf (OCI) ; https://indianvisaonline.gov.in/visa/VSS_IMAGE.pdf (visa) ; mission copies of the ICAO notice, e.g. https://eoimanila.gov.in//docs/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf and https://www.indembassybern.gov.in/docs/1764255598Guidelines%20for%20ICAO%20Compliant%20Photographs%20for%20Passport%20Application.pdf | Has sources, but **re-check** against the December 2025 ICAO / 630×810 change |
| Pakistan | https://onlinemrp.dgip.gov.pk/photo-requirements ; https://id.nadra.gov.pk/docs/PhotoGuidelines.pdf (CNIC) ; https://visa.nadra.gov.pk/photograph-guide/ (visa photo checker) | Verified. Add the NADRA links for a CNIC/NICOP page. |
| Bangladesh | None cited by visafoto. Candidates to check: https://www.epassport.gov.bd/ and https://dip.gov.bd/ ; mission page https://bcgdubai.gov.bd/?p=1055 | **No source. 40×50 mm unverified.** |
| Philippines | https://consular.dfa.gov.ph/guidelines-on-photo-capturing ; https://dfa-oca.ph/passport/passport-requirements/ (domain looks unofficial; prefer dfa.gov.ph) ; https://www.philippine-embassy.org.sg/guidelines-during-photo-capture/ | No source yet |
| Nigeria | https://immigration.gov.ng/ ; https://portal.immigration.gov.ng/ (we already cite the more specific https://passport.immigration.gov.ng/image-compliance) | Verified |
| Germany | BMI photo sample chart "Fotomustertafel" (official BMI PDF, mirrored by many municipalities, e.g. https://www.berlin.de/einwanderung/_assets/fotomustertafel.pdf) ; BMI publication https://www.publikationen-bundesregierung.de/pp-de/publikationssuche/biometric-photos-2338844 ; German missions, e.g. https://hongkong.diplo.de/resource/blob/2572988/11fbf86d05a1668f0488a650e7d50aa6/biometric-passport-photos-d-e-data.pdf . Note: from 1 May 2025, domestic ID applications need digital photos from certified providers or office terminals, so printed self-made photos are no longer accepted. Say this prominently. | No source yet. **Content risk:** our tool may mislead German residents. |
| Japan | MOFA passport application documents page (not surfaced by search; find it on mofa.go.jp) ; Embassy of Japan in Nigeria PDF https://www.ng.emb-japan.go.jp/files/100315650.pdf | No source yet |
| Australia, NZ, Hong Kong, Colombia, Mexico, Morocco, Netherlands, Peru, Spain, Sri Lanka, Taiwan, Iran | Already sourced in our JSON | Verified format |

---

## F. Other observations

- Our `/passport` hub `<title>` ("Passport Photo Maker - Professional ID & Visa Photos") and H1 ("Create Perfect Passport Photos") don't contain "free" or "online", which are the head-query modifiers ezgif, idphoto4you and 123passportphoto all use.
- Country directory label: `country.slug.replace("-", " ")` replaces only the first hyphen, so the label for a slug like `united-arab-emirates` keeps one hyphen. Use real names from the JSON.
- 43 of 61 country files have no `requirements.sources`. Under our rule these pages publish unsourced facts. Prioritise them by GSC impressions.
- Competitors stuff country pages with off-topic FAQs (passport power, visa-free countries, fees). Don't follow. Keep FAQs about the photo.
- Don't copy any acceptance or compliance guarantee language. It's a paid-service promise backed by human review, and we can't offer it.
