import type { Metadata } from "next";
import { FORTY_PAGES } from "@/lib/pages-data";
import { buildPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { HomepageExperience } from "@/components/HomepageExperience";

const homePage = FORTY_PAGES[0];

export const metadata: Metadata = buildPageMetadata(homePage);

export default function HomePage() {
  const jsonLd = buildPageJsonLd(homePage);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <HomepageExperience />
    </>
  );
}
