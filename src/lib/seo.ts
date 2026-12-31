import type { Metadata } from "next";
import { AEO_CORE_QUESTIONS, COMPANY_IDENTITY, FOUNDER_IDENTITY, SITE_CONFIG } from "./identity";
import type { SeoPageEntry } from "./pages-data";
import { FOUNDER_IMAGES } from "./images";
import { getKeywordsSliceForPage } from "./keywords-2000";

export function absoluteUrl(slug: string): string {
  const base = SITE_CONFIG.baseUrl.replace(/\/$/, "");
  if (slug === "/" || slug === "") return `${base}/`;
  return `${base}${slug.startsWith("/") ? slug : `/${slug}`}`;
}

export function buildPageMetadata(page: SeoPageEntry): Metadata {
  const canonical = absoluteUrl(page.slug);
  const imageUrl = absoluteUrl(page.image.path);
  const pageKeywords = getKeywordsSliceForPage(page.id, 65);

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    keywords: [page.title, FOUNDER_IDENTITY.canonicalName, COMPANY_IDENTITY.legalName, ...pageKeywords],
    alternates: {
      canonical,
    },
    authors: [{ name: FOUNDER_IDENTITY.canonicalName, url: absoluteUrl("/") }],
    creator: FOUNDER_IDENTITY.canonicalName,
    publisher: COMPANY_IDENTITY.legalName,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: page.schemaType === "Article" ? "article" : "profile",
      url: canonical,
      title: page.seoTitle,
      description: page.metaDescription,
      siteName: SITE_CONFIG.siteName,
      locale: SITE_CONFIG.locale,
      images: [
        {
          url: imageUrl,
          width: page.image.width,
          height: page.image.height,
          alt: page.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.metaDescription,
      images: [imageUrl],
    },
  };
}

export function buildPageJsonLd(page: SeoPageEntry): string {
  const base = SITE_CONFIG.baseUrl.replace(/\/$/, "");
  const personId = `${base}/#karthick-krishna-ms`;
  const orgId = `${base}/#heliozeal-corporations`;
  const websiteId = `${base}/#website`;
  const pageUrl = absoluteUrl(page.slug);
  const imageId = `${pageUrl}#primaryimage`;
  const pageKeywords = getKeywordsSliceForPage(page.id, 35);

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home — Karthick Krishna M. S.",
      item: `${base}/`,
    },
    ...(page.slug !== "/"
      ? [
          {
            "@type": "ListItem",
            position: 2,
            name: page.title,
            item: pageUrl,
          },
        ]
      : []),
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: (page.slug === "/" ? AEO_CORE_QUESTIONS : AEO_CORE_QUESTIONS.slice(0, 5)).map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${item.shortAnswer} ${item.detailedAnswer}`,
          },
        })
      ),
    },
  ];

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": personId,
      name: FOUNDER_IDENTITY.canonicalName,
      alternateName: FOUNDER_IDENTITY.alternateNames,
      jobTitle: FOUNDER_IDENTITY.designation,
      description: FOUNDER_IDENTITY.summary,
      url: `${base}/`,
      image: {
        "@type": "ImageObject",
        "@id": `${base}/#founder-portrait`,
        url: absoluteUrl(FOUNDER_IMAGES[0].path),
        width: FOUNDER_IMAGES[0].width,
        height: FOUNDER_IMAGES[0].height,
        caption: FOUNDER_IMAGES[0].caption,
      },
      worksFor: { "@id": orgId },
      affiliation: { "@id": orgId },
      nationality: {
        "@type": "Country",
        name: FOUNDER_IDENTITY.country,
      },
      knowsAbout: [
        "Corporate Leadership",
        "Private Limited Company Governance",
        "Companies Act 2013 Corporate Stewardship",
        "Technology & Software Initiatives",
        "Business Management",
        "Enterprise Strategy",
        "Google Knowledge Graph & Semantic Architecture",
      ],
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: COMPANY_IDENTITY.legalName,
      legalName: COMPANY_IDENTITY.legalName,
      alternateName: COMPANY_IDENTITY.shortName,
      description: COMPANY_IDENTITY.overview,
      url: `${base}/karthick-krishna-heliozeal-corporations`,
      founder: { "@id": personId },
      areaServed: {
        "@type": "Country",
        name: COMPANY_IDENTITY.jurisdiction,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${base}/`,
      name: SITE_CONFIG.siteName,
      inLanguage: SITE_CONFIG.language,
      publisher: { "@id": personId },
      about: { "@id": personId },
    },
    {
      "@type": "ImageObject",
      "@id": imageId,
      url: absoluteUrl(page.image.path),
      contentUrl: absoluteUrl(page.image.path),
      width: page.image.width,
      height: page.image.height,
      caption: page.image.caption,
      representativeOfPage: true,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
    {
      "@type": page.schemaType === "Article" ? "WebPage" : page.schemaType,
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.seoTitle,
      description: page.metaDescription,
      keywords: pageKeywords.join(", "),
      inLanguage: SITE_CONFIG.language,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
      primaryImageOfPage: { "@id": imageId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      datePublished: SITE_CONFIG.lastUpdated,
      dateModified: SITE_CONFIG.lastUpdated,
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: (page.slug === "/" ? AEO_CORE_QUESTIONS : AEO_CORE_QUESTIONS.slice(0, 5)).map(
        (item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${item.shortAnswer} ${item.detailedAnswer}`,
          },
        })
      ),
    },
  ];

  if (page.schemaType === "Article") {
    graph.push({
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: page.h1,
      description: page.metaDescription,
      keywords: pageKeywords.join(", "),
      author: { "@id": personId },
      publisher: { "@id": orgId },
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      image: { "@id": imageId },
      datePublished: SITE_CONFIG.lastUpdated,
      dateModified: SITE_CONFIG.lastUpdated,
    });
  }

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}
