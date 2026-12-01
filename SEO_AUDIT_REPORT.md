# Complete SEO Audit & Implementation Report — C&K Courtesy Cleaners

**Business:** C&K Courtesy Cleaners  
**Address:** Unit 139, 1959 152 Street, Surrey, BC V4A 9E3, Canada (Windsor Square Shopping Centre, South Surrey)  
**Phone:** 604-538-8231  
**Email:** clean@ckcourtesycleaners.ca  
**Canonical Domain:** `https://ckcourtesycleaners.ca/`

---

## 1. Keyword Map & Search Intent Classification

> Note: No search volumes, keyword difficulty scores, or ranking positions are fabricated. Keywords are grouped by search intent and local relevance based on Google search results, local business listings, and competitor positioning across South Surrey, Surrey, and White Rock.

| Route | Primary Intent | Mapped Keywords & Phrases |
| :--- | :--- | :--- |
| `/` | Branded + Local Commercial | `C&K Courtesy Cleaners`, `dry cleaning in South Surrey`, `dry cleaners South Surrey`, `wet cleaning South Surrey`, `dry cleaners Surrey BC`, `dry cleaners near White Rock`, `garment care South Surrey` |
| `/services/` | Commercial Exploration | `dry cleaning services South Surrey`, `laundry services South Surrey`, `clothing care South Surrey`, `garment cleaning White Rock BC` |
| `/services/shirt-cleaning/` | Transactional / Service | `shirt cleaning South Surrey`, `shirt laundry service Surrey`, `dress shirt pressing South Surrey`, `blouse cleaning White Rock` |
| `/services/bridal-formal-wear/` | Transactional / Service | `bridal gown cleaning Surrey`, `wedding dress cleaning South Surrey`, `formal wear cleaning Surrey`, `suit cleaning South Surrey` |
| `/services/coats-jackets/` | Transactional / Service | `coat and jacket cleaning South Surrey`, `wool coat cleaning Surrey BC`, `outerwear cleaning White Rock` |
| `/services/household-textiles/` | Transactional / Service | `comforter cleaning South Surrey`, `quilt cleaning Surrey`, `bedding cleaning Surrey`, `blanket cleaning White Rock BC` |
| `/services/stain-treatment/` | Informational / Service | `stain treatment South Surrey`, `garment stain assessment Surrey BC`, `delicate clothing spot cleaning` |
| `/wet-cleaning/` | Informational + Commercial | `wet cleaning South Surrey`, `professional wet cleaning Surrey BC`, `water-based dry cleaning alternative`, `Miele wet cleaning South Surrey` |
| `/about/` | Branded / Trust | `C&K Courtesy Cleaners history`, `C & K Courtesy Cleaners South Surrey`, `C&K Canada`, `Windsor Square dry cleaners since 1990` |
| `/reviews/` | Branded / Social Proof | `C&K Courtesy Cleaners reviews`, `South Surrey wet cleaners reviews`, `White Rock garment care feedback` |
| `/contact/` | Local Navigational | `C&K Courtesy Cleaners address`, `C&K Courtesy Cleaners phone`, `dry cleaners 152 Street Surrey`, `dry cleaners Windsor Square South Surrey` |
| `/gallery/` | Branded / Visual | `C&K Courtesy Cleaners gallery`, `garment care South Surrey` |
| `/guides/` & `/guides/[slug]/` | Informational / Topical Authority | `wet cleaning vs dry cleaning`, `how to care for delicate clothing in South Surrey`, `prepare wedding dress for cleaning`, `care for coats and jackets`, `clean and store quilts and comforters` |

---

## 2. Pages Optimized & Added

1. **Homepage** (`src/app/page.tsx`) — Updated H1 (`Professional Dry Cleaning & Wet Cleaning in South Surrey.`), unique SEO title/description, canonical URL, `WebPage` schema, `next/image` hero (`priority`), wet-feature & story `<Image>` tags, links to all 5 services, featured local reviews, featured garment-care guides, and full NAP/hours summary.
2. **About** (`src/app/about/page.tsx`) — Unique title/description, canonical `/about/`, breadcrumbs (`Breadcrumbs` + `BreadcrumbList`), documented 1990 founding & 2003 100% wet-cleaning transition, internal links to services, wet cleaning, reviews, and guides.
3. **Services Overview** (`src/app/services/page.tsx`) — Unique metadata, canonical `/services/`, breadcrumbs, `WebPage` schema, links to all 5 services, `/wet-cleaning`, `/guides`, and `/contact`.
4. **Individual Service Pages** (`src/app/services/[slug]/page.tsx`) — Expanded from thin 1-paragraph pages into comprehensive service guides containing: descriptive H1, local South Surrey/White Rock context, confirmed item lists, fabric & care guidance, cleaning process overview, service-specific FAQs, related service cards, `Service` + `FAQPage` + `WebPage` + `BreadcrumbList` JSON-LD, and `next/image` hero images.
5. **Wet Cleaning** (`src/app/wet-cleaning/page.tsx`) — Unique metadata, canonical `/wet-cleaning/`, breadcrumbs, `Service` + `FAQPage` + `WebPage` JSON-LD, FAQ accordion, and link to the wet-cleaning comparison guide.
6. **Gallery** (`src/app/gallery/page.tsx` & `src/components/Gallery.tsx`) — Unique metadata, canonical `/gallery/`, breadcrumbs, and conversion from CSS `background-image` divs to Next.js `<Image>` tags with descriptive `alt` text and lazy loading.
7. **Reviews** (`src/app/reviews/page.tsx`) — Unique metadata, canonical `/reviews/`, breadcrumbs, transparent customer review attribution note, and Google listing link (with **no** unverified `AggregateRating` or `Review` schema).
8. **Contact & Location** (`src/app/contact/page.tsx`) — Unique metadata, canonical `/contact/`, breadcrumbs, exact NAP, opening hours, Windsor Square & Semiahmoo Peninsula service area block, Google Maps link, and embedded Google Map.
9. **Privacy Policy** (`src/app/privacy-policy/page.tsx`) — Unique metadata, canonical `/privacy-policy/`, breadcrumbs, `WebPage` schema, and accurate notice regarding static form/email behaviour and embedded maps.
10. **New Local Content Hub (`/guides/` & `/guides/[slug]/`)** — Added 5 researched, non-thin garment-care guides (`src/lib/guides.ts`, `src/app/guides/page.tsx`, `src/app/guides/[slug]/page.tsx`) with `Article` + `WebPage` + `BreadcrumbList` JSON-LD and natural links to service pages.

---

## 3. Technical SEO Improvements

- **Central Metadata & Canonical Engine (`src/lib/seo.ts`)**: All routes export unique `title`, `description`, `alternates.canonical` (consistently matching `trailingSlash: true`), `robots` (`max-image-preview:large`, `max-snippet:-1`), Open Graph (`locale: "en_CA"`, image dimensions), and Twitter Card (`summary_large_image`) metadata.
- **Sitemap (`src/app/sitemap.ts`)**: Updated with `export const dynamic = "force-static"`, trailing-slash canonical URLs, and all 19 routes (core pages, 5 service pages, `/guides`, and 5 guide pages).
- **Robots (`src/app/robots.ts`)**: Static `robots.txt` allowing crawling of `/` and pointing to `https://ckcourtesycleaners.ca/sitemap.xml`.
- **Breadcrumbs (`src/components/Breadcrumbs.tsx`)**: Added accessible HTML `<nav aria-label="Breadcrumb">` paired with Schema.org `BreadcrumbList` on all inner pages.
- **Image SEO & Core Web Vitals**:
  - Replaced CSS `background-image` blocks in `HomePage`, `ServiceCard`, `Gallery`, and `ServiceDetail` with semantic Next.js `<Image>` elements with descriptive `alt` attributes, `sizes`, `priority` on above-the-fold hero images, and lazy loading below the fold.
  - Optimized `assets/fabricgreen.jpg` from **2,532,430 bytes (2.53 MB)** down to **56,951 bytes (56.9 KB)** (`1800x600`) to protect LCP and mobile bandwidth across all pages.
  - Removed duplicate render-blocking Google Fonts `@import` from `src/app/globals.css`, relying solely on `next/font/google` (`display: "swap"`) in `src/app/layout.tsx`.
- **Search Console & Analytics Readiness**: Added support for `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and optional `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `src/lib/business.ts`, `src/app/layout.tsx`, and `.env.example` without fabricating tokens.

---

## 4. Structured Data Implemented

- **Site-wide (`src/app/layout.tsx` -> `buildSiteSchemas`)**:
  - `DryCleaningOrLaundry` (`@id: https://ckcourtesycleaners.ca/#business`) with verified NAP, phone, email, Google Maps link, Windsor Square geo coordinates (`49.0375, -122.8017`), `areaServed` (South Surrey, Surrey, White Rock, Semiahmoo Peninsula, Ocean Park, Crescent Beach, Morgan Creek, Grandview Heights, Sunnyside), `openingHoursSpecification`, and `OfferCatalog` linking all 5 services. Generic placeholder social URLs are intentionally excluded from `sameAs` until confirmed.
  - `WebSite` (`@id: https://ckcourtesycleaners.ca/#website`).
- **Per-Page Schemas**:
  - `WebPage` on every route.
  - `BreadcrumbList` on all inner routes.
  - `Service` + `FAQPage` on `/wet-cleaning/` and all `/services/[slug]/` pages.
  - `Article` on all `/guides/[slug]/` pages.
- **Compliance Check**: Zero `AggregateRating` or `Review` schema added for unverified testimonials.

---

## 5. Local SEO Improvements

- Standardized NAP (`C&K Courtesy Cleaners`, `Unit 139, 1959 152 Street, Surrey, BC V4A 9E3, Canada`, `604-538-8231`) across Footer, Contact page, Homepage visit card, Service pages, and `DryCleaningOrLaundry` JSON-LD.
- Added natural local geographic context across South Surrey, White Rock, Semiahmoo Peninsula, Ocean Park, Crescent Beach, Morgan Creek, Grandview Heights, and Sunnyside without creating doorway location pages.
- Prominent Google Maps directions links and embedded map on `/contact/`.

---

## 6. Remaining Issues & Items Requiring Business-Owner Confirmation

1. **Opening Hours Discrepancy**: `src/app/contact/page.tsx` currently displays **Monday–Friday 8:00 AM – 6:00 PM, Saturday 10:00 AM – 2:00 PM, Sunday & Statutory holidays Closed** (as updated by the repository owner), whereas historical web search results for `ckcourtesycleaners.ca` showed **Monday Closed, Tuesday–Friday 9:00 AM – 5:00 PM, Saturday 10:00 AM – 4:00 PM**. Confirm the exact current schedule and ensure Google Business Profile matches the website 100%.
2. **Google Business Profile Review URL (`reviewsUrl`)**: `src/lib/business.ts` currently has `reviewsUrl: ""`. Add the direct Google Business Profile review link and confirm whether the 9 featured customer testimonials (`customerReviews`) match verified GBP reviews before launch.
3. **Social Media URLs (`socials` & `confirmedSocials`)**: Header social icons currently point to `https://facebook.com`, `https://instagram.com`, and `https://tiktok.com`. Provide the official C&K profile URLs (or remove unused icons) and add verified URLs to `confirmedSocials` in `src/lib/business.ts` so `sameAs` schema populates accurately.
4. **Photography Replacement**: Replace temporary remote Unsplash images in `src/lib/business.ts`, `src/lib/guides.ts`, and `src/app/globals.css` with genuine photographs of C&K Courtesy Cleaners' Windsor Square storefront, equipment, and finished garments saved locally under `public/images/` with descriptive filenames.
5. **Service Availability Confirmation**: Confirm all 5 listed services (especially bridal/wedding gowns, leather-trimmed coats, and large quilts) match current management offerings.
6. **Canonical Domain & Legacy Redirects**: Site is currently previewed on GitHub Pages (`/C-K-Courtesy-Cleaners/`), while canonical URLs and sitemap point to `https://ckcourtesycleaners.ca/`. Configure DNS, custom domain, HTTPS, and any 301 redirects from legacy URLs before final launch.
7. **Contact Form Backend & Final Privacy Policy**: `/contact/` currently keeps `<ContactForm />` commented out. Connect a production form endpoint (e.g., Formspree/Resend/API) if desired and have ownership review `/privacy-policy/`.

---

## 7. Steps to Submit the Website to Google Search Console

1. Ensure the site is deployed on its canonical domain (`https://ckcourtesycleaners.ca/`).
2. Open [Google Search Console](https://search.google.com/search-console) and click **Add property** -> choose **Domain** (`ckcourtesycleaners.ca`) or **URL prefix** (`https://ckcourtesycleaners.ca/`).
3. If using the **HTML tag** verification method:
   - Copy the `content` attribute value from `<meta name="google-site-verification" content="..." />`.
   - Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` in `.env.local` (and in your deployment CI/CD environment variables), rebuild, and redeploy.
   - Click **Verify** in Google Search Console.
4. Open **Indexing -> Sitemaps**, enter `sitemap.xml` (full URL: `https://ckcourtesycleaners.ca/sitemap.xml`), and click **Submit**.
5. Use **URL Inspection** to test `https://ckcourtesycleaners.ca/`, `/services/`, `/wet-cleaning/`, and `/contact/`, then click **Request Indexing**.
6. Validate structured data on live URLs using [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/).
