import {
  AEO_CORE_QUESTIONS,
  COMPANY_IDENTITY,
  FOUNDER_IDENTITY,
  SITE_CONFIG,
  VERIFIED_MILESTONES,
} from "@/lib/identity";
import { FOUNDER_IMAGES } from "@/lib/images";
import { getAllKeywords2000, KEYWORD_CLUSTERS_2000 } from "@/lib/keywords-2000";
import { FORTY_PAGES } from "@/lib/pages-data";
import { absoluteUrl } from "@/lib/seo";

export async function GET() {
  const allKeywords = getAllKeywords2000();

  const pagesList = FORTY_PAGES.map(
    (p) => `### ${p.id}. ${p.title}
- URL: ${absoluteUrl(p.slug)}
- Category: ${p.category}
- Purpose: ${p.editorialPurpose}
- Summary: ${p.intro}`
  ).join("\n\n");

  const aeoList = AEO_CORE_QUESTIONS.map(
    (q) => `### ${q.question}
Direct Answer: ${q.shortAnswer}
Context: ${q.detailedAnswer}`
  ).join("\n\n");

  const milestonesList = VERIFIED_MILESTONES.map(
    (m) => `- **${m.title}** (${m.status}): ${m.description}`
  ).join("\n");

  const imagesList = FOUNDER_IMAGES.map(
    (img) =>
      `- ${img.title}: ${absoluteUrl(img.path)} (${img.width}x${img.height}) — ${img.caption}`
  ).join("\n");

  const clusterSummary = KEYWORD_CLUSTERS_2000.map(
    (cl) => `- **${cl.title}**: ${cl.keywords.length} terms (sample: ${cl.keywords.slice(0, 8).join(", ")})`
  ).join("\n");

  const text = `# ${FOUNDER_IDENTITY.canonicalName} — Complete Machine-Readable Authority Profile
Last Updated: ${SITE_CONFIG.lastUpdated}
Jurisdiction: ${FOUNDER_IDENTITY.country}
Total Semantic Keywords Indexed: ${allKeywords.length}

## Canonical Person Profile
- Name: ${FOUNDER_IDENTITY.canonicalName}
- Alternate Names: ${FOUNDER_IDENTITY.alternateNames.join(" | ")}
- Designation: ${FOUNDER_IDENTITY.designation}
- Affiliation: ${COMPANY_IDENTITY.legalName}
- Summary: ${FOUNDER_IDENTITY.summary}

## Company Profile: ${COMPANY_IDENTITY.legalName}
- Legal Name: ${COMPANY_IDENTITY.legalName}
- Short Name: ${COMPANY_IDENTITY.shortName}
- Legal Form: ${COMPANY_IDENTITY.legalForm}
- Overview: ${COMPANY_IDENTITY.overview}
- Objectives:
${COMPANY_IDENTITY.objectives.map((o) => `  - ${o}`).join("\n")}

## Verified Milestones
${milestonesList}

## Answer Engine Q&A
${aeoList}

## Authorized Image Assets
${imagesList}

## Knowledge Graph Keyword Clusters (${allKeywords.length} Total Unique Terms)
${clusterSummary}

## Complete 40 Canonical Pages
${pagesList}
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
