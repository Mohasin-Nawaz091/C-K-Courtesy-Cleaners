# C&K Courtesy Cleaners website

A multi-page Next.js website for **C&K Courtesy Cleaners** in South Surrey, BC.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production checks
```bash
npm run typecheck
npm run build
```

## Google Search Console & Analytics Setup
1. Copy `.env.example` to `.env.local` (or add repository secrets/variables in GitHub Actions).
2. **Google Search Console verification**:
   - In Google Search Console, choose **Add property** -> **URL prefix** (`https://ckcourtesycleaners.ca/`) or **Domain**.
   - Select the **HTML tag** verification method and copy only the `content="..."` token value.
   - Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<your-token>` in `.env.local` and your hosting environment, then rebuild and deploy.
   - After verification succeeds, submit `https://ckcourtesycleaners.ca/sitemap.xml` under **Indexing -> Sitemaps**.
3. **Google Analytics 4 (optional)**:
   - Once approved by business ownership and documented in the Privacy Policy, set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`.

## Before launch
1. Replace the illustrative Unsplash photography with approved C&K photographs (stored under `public/images/` with descriptive filenames).
2. Confirm current services, opening hours (`Monday–Friday 8:00 AM–6:00 PM`, `Saturday 10:00 AM–2:00 PM` vs. historical listings), contact details and management-approved company history.
3. Verify the official social profile URLs in `src/lib/business.ts` (`socials` and `confirmedSocials`).
4. Replace `reviewsUrl` in `src/lib/business.ts` with the verified Google Business Profile review URL and confirm featured customer testimonials.
5. Configure a production contact-form delivery service if re-enabling the contact form on `/contact`.
6. Confirm legal/privacy requirements and finalize `/privacy-policy`.
7. Verify canonical domain (`https://ckcourtesycleaners.ca`) and configure 301 redirects from any legacy URLs before launch.

## Notes
- No fabricated reviews, opening hours, prices, or unsupported environmental/award claims are included in Schema.org structured data.
- Photography currently uses remote Unsplash images as temporary visual placeholders, not photographs of C&K's premises or work.
- See `SEO_AUDIT_REPORT.md` for the full keyword map, technical SEO audit, and pre-launch checklist.
