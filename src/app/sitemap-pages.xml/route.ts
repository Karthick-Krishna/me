import { SITE_CONFIG } from "@/lib/identity";
import { FORTY_PAGES } from "@/lib/pages-data";
import { absoluteUrl } from "@/lib/seo";

export async function GET() {
  const urls = FORTY_PAGES.map((page) => {
    const priority = page.slug === "/" ? "1.0" : "0.85";
    return `  <url>
    <loc>${absoluteUrl(page.slug)}</loc>
    <lastmod>${SITE_CONFIG.lastUpdated}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
