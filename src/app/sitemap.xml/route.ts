import { SITE_CONFIG } from "@/lib/identity";
import { absoluteUrl } from "@/lib/seo";

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${absoluteUrl("/sitemap-pages.xml")}</loc>
    <lastmod>${SITE_CONFIG.lastUpdated}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${absoluteUrl("/sitemap-images.xml")}</loc>
    <lastmod>${SITE_CONFIG.lastUpdated}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
