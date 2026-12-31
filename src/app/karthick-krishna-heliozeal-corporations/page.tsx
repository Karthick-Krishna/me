import type { Metadata } from "next";
import { getPageBySlug } from "@/lib/pages-data";
import { buildPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { SubpageTemplate } from "@/components/SubpageTemplate";

const pageData = getPageBySlug("/karthick-krishna-heliozeal-corporations")!;

export const metadata: Metadata = buildPageMetadata(pageData);

export default function Page30() {
  const jsonLd = buildPageJsonLd(pageData);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <SubpageTemplate page={pageData} />
    </>
  );
}
