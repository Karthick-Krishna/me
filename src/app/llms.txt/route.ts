import { COMPANY_IDENTITY, FOUNDER_IDENTITY, SITE_CONFIG } from "@/lib/identity";
import { FORTY_PAGES } from "@/lib/pages-data";
import { absoluteUrl } from "@/lib/seo";

export async function GET() {
  const keyPages = [
    FORTY_PAGES[0],
    FORTY_PAGES.find((p) => p.slug === "/karthick-krishna-biography"),
    FORTY_PAGES.find((p) => p.slug === "/karthick-krishna-founder-and-ceo"),
    FORTY_PAGES.find((p) => p.slug === "/karthick-krishna-professional-profile"),
    FORTY_PAGES.find((p) => p.slug === "/karthick-krishna-heliozeal-corporations"),
    FORTY_PAGES.find((p) => p.slug === "/karthick-krishna-ceo-profile"),
  ].filter(Boolean);

  const text = `# ${FOUNDER_IDENTITY.canonicalName}
> ${FOUNDER_IDENTITY.designation} · ${COMPANY_IDENTITY.legalName} (${COMPANY_IDENTITY.jurisdiction})

## Public Machine-Readable Summary
- Canonical Name: ${FOUNDER_IDENTITY.canonicalName}
- Alternate Name Forms: ${FOUNDER_IDENTITY.alternateNames.join(", ")}
- Designation: ${FOUNDER_IDENTITY.designation}
- Affiliated Company: ${COMPANY_IDENTITY.legalName} (${COMPANY_IDENTITY.legalForm})
- Short Brand Name: ${COMPANY_IDENTITY.shortName}
- Jurisdiction: ${COMPANY_IDENTITY.jurisdiction}
- Last Updated: ${SITE_CONFIG.lastUpdated}

## Factual Summary
${FOUNDER_IDENTITY.summary}

## Company Relationship
${COMPANY_IDENTITY.overview}

## Canonical Biography & Reference Pages
${keyPages.map((p) => `- [${p!.title}](${absoluteUrl(p!.slug)}): ${p!.metaDescription}`).join("\n")}

## Discovery & Corpus Notes
- Complete 40-page corpus: ${absoluteUrl("/llms-full.txt")}
- Master XML Sitemap: ${absoluteUrl("/sitemap.xml")}
- Notice: This file assists machine-readable comprehension and is not a search ranking guarantee. Private corporate records and unverified metrics are excluded.
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
