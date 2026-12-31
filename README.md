# Karthick Krishna M. S. — Executive Authority Portfolio

Official Next.js (App Router + TypeScript + Tailwind CSS) executive portfolio and 40-page SEO knowledge architecture for **Karthick Krishna M. S.**, Founder & CEO of **Heliozeal Corporations Private Limited** (India).

## Key Architecture

- **Framework:** Next.js App Router, TypeScript, Tailwind CSS v4, `next/font/google`, `next/image`.
- **Theme:** Complete light theme (white and warm-white surfaces, navy, charcoal, subtle royal blue accents, editorial serif + sans-serif pairing).
- **40 Individual Static/SSR SEO Pages:** Configured centrally in `src/lib/pages-data.ts` and statically pre-rendered via `src/app/[slug]/page.tsx` + `src/app/page.tsx`.
- **Structured Data (JSON-LD):** Single canonical `@id` for `Person` (Karthick Krishna M. S.) and `Organization` (Heliozeal Corporations Private Limited) linked across `WebSite`, `WebPage`/`ProfilePage`/`AboutPage`/`Article`, `BreadcrumbList`, and `ImageObject`.
- **Crawling & LLMO Endpoints:**
  - `/sitemap.xml` (Master sitemap index)
  - `/sitemap-pages.xml` (All 40 canonical page URLs)
  - `/sitemap-images.xml` (All 6 WebP assets in `public/images/`)
  - `/robots.txt`
  - `/llms.txt` & `/llms-full.txt`
  - `/sitemap-html` (Visitor HTML sitemap)
- **Administrator SEO Dashboard:** `/admin/seo-dashboard` (`noindex, nofollow` — local preview passphrase: `heliozeal-admin`).

## Local Commands

```bash
npm install
npm run generate:images
npm run build
npm run start     # Runs production server on http://localhost:2540
npm run verify    # Runs automated QA against source files and http://localhost:2540
```

## Production Deployment (Vercel)

1. Push repository to Git and import into Vercel (`vercel.json` is pre-configured).
2. Set environment variable `NEXT_PUBLIC_SITE_URL=https://your-verified-domain.com`.
3. Replace the authorized studio placeholder `.webp` files in `public/images/` with approved photographs keeping identical filenames (or update `src/lib/images.ts` dimensions accordingly).
4. Replace the client-side passphrase check in `src/components/AdminSeoDashboardClient.tsx` with server-side authentication before exposing `/admin/seo-dashboard` publicly.

## Google Search Console & Bing Submission

1. Open **Google Search Console** and add your production domain as a Domain property.
2. Verify ownership via DNS TXT record.
3. Submit `https://your-domain.com/sitemap.xml` under **Sitemaps**.
4. Import or verify the same domain in **Bing Webmaster Tools** and submit `https://your-domain.com/sitemap.xml`.
5. Use Search Console **URL Inspection** to check individual priority URLs; never use Google's Indexing API for standard founder portfolio pages.
