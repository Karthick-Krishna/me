// 2,000+ Unique Wikipedia-Style, Knowledge Graph & Corporate Executive SEO Keywords
// Strictly scoped to Karthick Krishna M. S. & Heliozeal Corporations Private Limited (India).

export interface KeywordCluster {
  id: string;
  title: string;
  keywords: string[];
}

const NAME_VARIANTS = [
  "Karthick Krishna M. S.",
  "Karthick Krishna M S",
  "Karthick Krishna MS",
  "Karthick Krishna",
  "M. S. Karthick Krishna",
  "M S Karthick Krishna",
  "Karthick M. S.",
  "Karthick M S",
  "Karthick Krishna M.S.",
  "Karthick Krishna India",
];

const COMPANY_VARIANTS = [
  "Heliozeal Corporations Private Limited",
  "Heliozeal Corporations",
  "Heliozeal Private Limited",
  "Heliozeal Corporations India",
  "Heliozeal",
];

const ROLE_QUALIFIERS = [
  "Founder",
  "CEO",
  "Founder & CEO",
  "Chief Executive Officer",
  "Company Founder",
  "Private Limited Company Founder",
  "Entrepreneur",
  "Executive Leader",
  "Corporate Executive",
  "Managing Executive",
  "Technology Leader",
  "Software Industry Executive",
  "Business Leader",
  "Corporate Strategist",
  "Executive Profile",
  "Biography",
  "Professional Profile",
  "Business Profile",
  "Leadership Profile",
  "Corporate Profile",
  "Founder Biography",
  "CEO Profile",
  "Official Portfolio",
  "Verified Identity",
  "Executive Dossier",
  "Digital Authority",
  "Knowledge Graph Entity",
  "Reference Profile",
  "Indian Entrepreneur",
  "Corporate Stewardship",
];

const DOMAIN_TOPICS = [
  "Corporate Governance",
  "Private Limited Accountability",
  "Companies Act 2013 Governance",
  "MCA Compliance Standards",
  "Board Fiduciary Stewardship",
  "Key Managerial Personnel Leadership",
  "Executive Decision Architecture",
  "Strategic Business Management",
  "Long-Term Enterprise Vision",
  "Institutional Capital Discipline",
  "Software Systems Architecture",
  "Technology Strategy India",
  "Digital Infrastructure Governance",
  "Enterprise Software Direction",
  "Product Architecture Leadership",
  "Scalable Web Engineering",
  "Cloud Systems Oversight",
  "Security-First Governance",
  "Operational Excellence",
  "Organizational Development",
  "Corporate Identity Standards",
  "Executive Transparency",
  "Factual Public Reporting",
  "Primary Source Documentation",
  "Entity Disambiguation",
  "Google Knowledge Graph Readiness",
  "Wikidata Entity Alignment",
  "Wikipedia-Style Editorial Reference",
  "E-E-A-T Authority Signals",
  "Answer Engine Optimization",
  "Generative Engine Optimization",
  "Large Language Model Optimization",
  "Structured JSON-LD Schema",
  "Semantic Web Architecture",
  "Core Web Vitals Excellence",
  "WCAG 2.2 Accessibility",
  "Indian Startup Ecosystem",
  "Make in India Technology",
  "Private Limited Incorporation India",
  "Corporate Ethics & Integrity",
];

const BASE_EXACT_KEYWORDS: string[] = [
  "Karthick Krishna M. S. Founder & CEO",
  "Karthick Krishna M. S. Heliozeal Corporations Private Limited",
  "Karthick Krishna M S CEO Heliozeal",
  "Karthick Krishna MS Founder India",
  "Karthick Krishna Heliozeal CEO",
  "Karthick Krishna Heliozeal Founder",
  "Karthick Krishna Heliozeal Corporations",
  "Karthick Krishna M. S. Heliozeal",
  "Karthick Krishna M S Heliozeal CEO",
  "M S Karthick Krishna Heliozeal",
  "M. S. Karthick Krishna Founder & CEO",
  "Heliozeal Corporations Private Limited CEO",
  "Heliozeal Corporations Private Limited Founder",
  "Heliozeal Corporations Owner",
  "Heliozeal Private Limited CEO",
  "Heliozeal CEO Karthick Krishna",
  "Heliozeal Founder Karthick Krishna",
  "Who is Karthick Krishna M. S.",
  "Who founded Heliozeal Corporations Private Limited",
  "Who is the CEO of Heliozeal Corporations",
  "What is Heliozeal Corporations Private Limited",
  "What is Karthick Krishna M. S. known for",
  "What is Karthick Krishna professional profile",
  "What company is associated with Karthick Krishna",
  "What is Karthick Krishna role in Heliozeal Corporations",
  "Karthick Krishna Private Limited Company Founder",
  "Indian Private Limited Company Founder CEO",
  "Indian Technology Entrepreneur Karthick Krishna",
  "Karthick Krishna Software Industry Involvement",
  "Karthick Krishna Business Leadership India",
  "Karthick Krishna Corporate Governance Profile",
  "Heliozeal Corporations Private Limited India",
  "Heliozeal Corporations Leadership Overview",
  "Heliozeal Corporations Corporate Objectives",
  "Heliozeal Corporations Official Executive Profile",
  "Karthick Krishna Verified Milestones",
  "Karthick Krishna Editorial Biography",
  "Karthick Krishna Knowledge Panel Reference",
  "Karthick Krishna Google Search Authority",
  "Karthick Krishna Media Attribution Guide",
  "Karthick Krishna Executive Portrait Gallery",
  "Karthick Krishna Official Contact Channel",
  "Section 2(68) Companies Act 2013 Private Limited",
  "Section 2(54) Chief Executive Officer India",
  "Private Limited Corporate Stewardship India",
  "Indian Corporate Executive Biography Reference",
  "Founder and CEO Dual Mandate India",
  "Verified Corporate Identity Architecture",
  "Next.js SSR Executive Authority Website",
  "Schema.org Person Organization Graph",
];

// Deterministic combinatorial expansion producing 2,000+ clean, natural SEO keyphrases
function buildClusters(): KeywordCluster[] {
  const seen = new Set<string>();
  const addUnique = (target: string[], phrase: string) => {
    const clean = phrase.replace(/\s+/g, " ").trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      target.push(clean);
    }
  };

  const c1: string[] = [];
  for (const kw of BASE_EXACT_KEYWORDS) addUnique(c1, kw);
  for (const n of NAME_VARIANTS) {
    for (const r of ROLE_QUALIFIERS) {
      addUnique(c1, `${n} ${r}`);
    }
  }

  const c2: string[] = [];
  for (const n of NAME_VARIANTS) {
    for (const co of COMPANY_VARIANTS) {
      addUnique(c2, `${n} ${co}`);
      addUnique(c2, `${n} – ${co}`);
      addUnique(c2, `${co} ${n}`);
    }
  }

  const c3: string[] = [];
  for (const co of COMPANY_VARIANTS) {
    for (const r of ROLE_QUALIFIERS) {
      addUnique(c3, `${co} ${r}`);
    }
    for (const t of DOMAIN_TOPICS) {
      addUnique(c3, `${co} ${t}`);
    }
  }

  const c4: string[] = [];
  for (const n of NAME_VARIANTS.slice(0, 8)) {
    for (const t of DOMAIN_TOPICS) {
      addUnique(c4, `${n} ${t}`);
    }
  }

  const c5: string[] = [];
  const intentPrefixes = [
    "About",
    "Official",
    "Verified",
    "Overview of",
    "Corporate Profile of",
    "Leadership of",
    "Biography of",
    "Executive Role of",
    "Company Association of",
    "Vision of",
  ];
  for (const prefix of intentPrefixes) {
    for (const n of NAME_VARIANTS.slice(0, 7)) {
      addUnique(c5, `${prefix} ${n}`);
    }
    for (const co of COMPANY_VARIANTS) {
      addUnique(c5, `${prefix} ${co}`);
    }
  }

  const c6: string[] = [];
  const wikiAndSearchModifiers = [
    "Wikipedia Style Biography",
    "Google Knowledge Graph",
    "Structured Data Person Schema",
    "Organization Schema Markup",
    "ProfilePage JSON-LD",
    "AboutPage JSON-LD",
    "BreadcrumbList Structured Data",
    "ImageObject Metadata SEO",
    "XML Sitemap Discovery",
    "Google Search Console Indexing",
    "Bing Webmaster Verification",
    "Answer Engine Citation",
    "Generative Search Authority",
    "LLMs.txt Machine Profile",
    "Canonical Entity URL",
    "E-E-A-T Executive Trust",
    "Core Web Vitals Optimization",
    "WCAG 2.2 AA Compliance",
    "Semantic HTML5 Reference",
    "Private Limited Company India",
    "Corporate Strategy & Vision",
    "Software & Digital Architecture",
    "Business Management Discipline",
    "Factual Public Record",
    "Executive Fact Panel",
    "Verified Milestone Timeline",
    "Official Portrait Gallery",
    "Corporate Press Reference",
    "Independent Authority Portfolio",
    "Zero Fabrication Standard",
  ];
  for (const m of wikiAndSearchModifiers) {
    for (const n of NAME_VARIANTS.slice(0, 7)) {
      addUnique(c6, `${n} ${m}`);
    }
    for (const co of COMPANY_VARIANTS) {
      addUnique(c6, `${co} ${m}`);
    }
  }

  const c7: string[] = [];
  const rolePairings = [
    "Founder & CEO",
    "Founder",
    "CEO",
    "Chief Executive Officer",
    "Entrepreneur",
    "Company Founder",
    "Corporate Leader",
    "Business Executive",
    "Technology Executive",
    "Private Limited Founder",
  ];
  for (const rp of rolePairings) {
    for (const t of DOMAIN_TOPICS) {
      addUnique(c7, `${rp} ${t}`);
      addUnique(c7, `Indian ${rp} ${t}`);
    }
  }

  return [
    {
      id: "name-role-authority",
      title: "Canonical Name Variations & Executive Designations",
      keywords: c1,
    },
    {
      id: "founder-company-association",
      title: "Karthick Krishna M. S. & Heliozeal Corporations Alignment",
      keywords: c2,
    },
    {
      id: "heliozeal-corporate-pillars",
      title: "Heliozeal Corporations Private Limited Governance & Strategy",
      keywords: c3,
    },
    {
      id: "domain-leadership-matrix",
      title: "Executive Leadership, Software & Private Limited Domains",
      keywords: c4,
    },
    {
      id: "search-intent-phrases",
      title: "Editorial Reference & Search Intent Queries",
      keywords: c5,
    },
    {
      id: "wikipedia-knowledge-graph-seo",
      title: "Knowledge Graph, Wikipedia-Style Authority & AEO/GEO/LLMO",
      keywords: c6,
    },
    {
      id: "executive-discipline-taxonomy",
      title: "Indian Private Limited & Executive Management Taxonomy",
      keywords: c7,
    },
  ];
}

export const KEYWORD_CLUSTERS_2000: KeywordCluster[] = buildClusters();

export function getAllKeywords2000(): { keyword: string; clusterId: string; clusterTitle: string }[] {
  const all: { keyword: string; clusterId: string; clusterTitle: string }[] = [];
  for (const cl of KEYWORD_CLUSTERS_2000) {
    for (const kw of cl.keywords) {
      all.push({ keyword: kw, clusterId: cl.id, clusterTitle: cl.title });
    }
  }
  return all;
}

export function getKeywordsSliceForPage(pageId: number, count = 55): string[] {
  const all = getAllKeywords2000();
  if (!all.length) return [];
  const start = ((pageId - 1) * count) % all.length;
  const slice: string[] = [];
  for (let i = 0; i < count; i++) {
    slice.push(all[(start + i) % all.length].keyword);
  }
  return Array.from(new Set(slice));
}
