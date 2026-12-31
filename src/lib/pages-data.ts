import { FOUNDER_IMAGES, type GalleryImageMeta } from "./images";

export type PageCategory =
  | "Core Identity"
  | "Name Variations"
  | "Founder & CEO"
  | "Biography & Profile"
  | "Heliozeal Corporations"
  | "Leadership & Governance";

export interface PageSectionBlock {
  heading: string;
  body: string[];
  highlights?: string[];
}

export interface PageFactItem {
  label: string;
  value: string;
}

export interface SeoPageEntry {
  id: number;
  slug: string; // "/" for homepage, "/slug" for subpages
  title: string; // Exact requested primary title
  seoTitle: string; // Unique <title> tag
  metaDescription: string; // Unique 145-160 char meta description
  h1: string;
  eyebrow: string;
  category: PageCategory;
  schemaType: "ProfilePage" | "AboutPage" | "WebPage" | "Article";
  intro: string;
  editorialPurpose: string;
  image: GalleryImageMeta;
  keyFacts: PageFactItem[];
  sections: PageSectionBlock[];
  relatedSlugs: string[];
}

const IMG = {
  portrait: FOUNDER_IMAGES[0],
  profile: FOUNDER_IMAGES[1],
  ceo: FOUNDER_IMAGES[2],
  work: FOUNDER_IMAGES[3],
  tech: FOUNDER_IMAGES[2],
  office: FOUNDER_IMAGES[1],
};

export const FORTY_PAGES: SeoPageEntry[] = [
  // 1
  {
    id: 1,
    slug: "/",
    title: "Karthick Krishna M. S.",
    seoTitle: "Karthick Krishna M. S. | Founder & CEO – Heliozeal Corporations Private Limited",
    metaDescription:
      "Official executive authority portfolio of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited, India. Verified profile, biography, and leadership overview.",
    h1: "Karthick Krishna M. S.",
    eyebrow: "Founder & Chief Executive Officer · India",
    category: "Core Identity",
    schemaType: "ProfilePage",
    intro:
      "Karthick Krishna M. S. is an Indian entrepreneur and corporate executive serving as the Founder & CEO of Heliozeal Corporations Private Limited. This independent authority publication presents his verified professional identity, company association, and long-term business vision.",
    editorialPurpose: "Flagship executive homepage and canonical entity anchor.",
    image: IMG.portrait,
    keyFacts: [
      { label: "Canonical Name", value: "Karthick Krishna M. S." },
      { label: "Designation", value: "Founder & CEO" },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Legal Structure", value: "Private Limited company (India)" },
    ],
    sections: [
      {
        heading: "Executive Identity & Corporate Mandate",
        body: [
          "As Founder & CEO of Heliozeal Corporations Private Limited, Karthick Krishna M. S. directs corporate strategy, technology systems oversight, and Private Limited institutional governance in India.",
        ],
      },
    ],
    relatedSlugs: [
      "/karthick-krishna-biography",
      "/karthick-krishna-professional-profile",
      "/karthick-krishna-ceo",
      "/karthick-krishna-heliozeal-corporations",
    ],
  },

  // 2
  {
    id: 2,
    slug: "/karthick-krishna-m-s",
    title: "Karthick Krishna M S",
    seoTitle: "Karthick Krishna M S | Official Name Format & Identity Reference",
    metaDescription:
      "Verified reference page for Karthick Krishna M S (Karthick Krishna M. S.), Founder & CEO of Heliozeal Corporations Private Limited in India. Unpunctuated name standard and entity profile.",
    h1: "Karthick Krishna M S",
    eyebrow: "Name Standard & Disambiguation",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "In unpunctuated digital directories, domain filings, and search queries, Karthick Krishna M. S. is frequently indexed as Karthick Krishna M S. This page consolidates that exact spelling to prevent entity fragmentation across search engines.",
    editorialPurpose: "Unpunctuated initials formatting and search engine disambiguation.",
    image: IMG.profile,
    keyFacts: [
      { label: "Query Variant", value: "Karthick Krishna M S" },
      { label: "Canonical Form", value: "Karthick Krishna M. S." },
      { label: "Executive Role", value: "Founder & CEO" },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Standardizing Unpunctuated Initials in Digital Records",
        body: [
          "Automated corporate forms, banking portals, and software repositories frequently strip periods from initials, producing the representation 'Karthick Krishna M S'. Both forms refer identically to the Founder & CEO of Heliozeal Corporations Private Limited.",
          "Maintaining explicit linkage between spaced initials and punctuated canonical typography helps search engines and answer engines consolidate authority onto one verified Person record.",
        ],
        highlights: [
          "Canonical display form: Karthick Krishna M. S.",
          "Space-separated registry form: Karthick Krishna M S",
          "Single affiliated enterprise: Heliozeal Corporations Private Limited",
        ],
      },
      {
        heading: "Entity Verification Context",
        body: [
          "Visitors searching for Karthick Krishna M S in connection with Indian Private Limited software and business leadership are directed here to confirm official corporate affiliation and verified role details without third-party ambiguity.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms", "/m-s-karthick-krishna", "/karthick-krishna-biography"],
  },

  // 3
  {
    id: 3,
    slug: "/karthick-krishna-ms",
    title: "Karthick Krishna MS",
    seoTitle: "Karthick Krishna MS | Founder & CEO Reference Dossier",
    metaDescription:
      "Reference dossier for Karthick Krishna MS, Founder & CEO of Heliozeal Corporations Private Limited. Compact initials format, professional scope, and verified Indian corporate identity.",
    h1: "Karthick Krishna MS",
    eyebrow: "Compact Initials Reference",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "Karthick Krishna MS represents the compact initials format commonly used in professional handles, search queries, and concise directory listings for Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Compact initials search intent and cross-platform identity alignment.",
    image: IMG.profile,
    keyFacts: [
      { label: "Compact Form", value: "Karthick Krishna MS" },
      { label: "Full Name", value: "Karthick Krishna M. S." },
      { label: "Position", value: "Founder & CEO" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Cross-Platform Consistency Across Compact Handles",
        body: [
          "Modern developer networks, business directories, and search autocomplete systems often compress trailing initials into 'Karthick Krishna MS'. Linking this compact variant to official structured metadata ensures unambiguous identification.",
          "Whether referenced in compact form or formal punctuated notation, his sole documented corporate leadership role is Founder & CEO of Heliozeal Corporations Private Limited.",
        ],
      },
      {
        heading: "Core Professional Focus",
        body: [
          "Under the leadership of Karthick Krishna MS, Heliozeal Corporations Private Limited operates with a focus on disciplined business governance, technology development, and transparent Private Limited accountability.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-m-s", "/karthick-krishna-professional-profile", "/karthick-krishna-heliozeal"],
  },

  // 4
  {
    id: 4,
    slug: "/karthick-krishna",
    title: "Karthick Krishna",
    seoTitle: "Karthick Krishna | Founder & CEO – Heliozeal Corporations Private Limited",
    metaDescription:
      "Primary public overview for Karthick Krishna (Karthick Krishna M. S.), Founder & CEO of Heliozeal Corporations Private Limited in India. Executive summary, role clarity, and verification.",
    h1: "Karthick Krishna",
    eyebrow: "Primary Search Overview",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "Karthick Krishna is the everyday professional reference for Karthick Krishna M. S., an Indian business leader serving as Founder & CEO of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Disambiguating the common two-word search query with verified corporate context.",
    image: IMG.portrait,
    keyFacts: [
      { label: "Common Reference", value: "Karthick Krishna" },
      { label: "Full Legal Style", value: "Karthick Krishna M. S." },
      { label: "Role", value: "Founder & CEO" },
      { label: "Enterprise", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Disambiguating 'Karthick Krishna' in Public Search",
        body: [
          "Because 'Karthick Krishna' is searched widely across India, clear corporate attribution is essential. This profile specifically documents Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
          "No unverified claims, unrelated individuals, or external organizations are associated with this official reference record.",
        ],
        highlights: [
          "Distinguishing marker: Initials M. S. and association with Heliozeal Corporations Private Limited",
          "Jurisdiction: India",
          "Role: Founder & Chief Executive Officer",
        ],
      },
      {
        heading: "Executive Focus & Public Clarity",
        body: [
          "His work bridges executive company direction, software technology strategy, and long-term Private Limited stewardship, anchored by factual, primary-source documentation.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-biography", "/karthick-krishna-founder-and-ceo", "/karthick-krishna-heliozeal-corporations"],
  },

  // 5
  {
    id: 5,
    slug: "/m-s-karthick-krishna",
    title: "M. S. Karthick Krishna",
    seoTitle: "M. S. Karthick Krishna | Formal Initial-First Executive Record",
    metaDescription:
      "Formal citation and executive profile for M. S. Karthick Krishna (Karthick Krishna M. S.), Founder & CEO of Heliozeal Corporations Private Limited in India.",
    h1: "M. S. Karthick Krishna",
    eyebrow: "Formal Initial-First Nomenclature",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "In formal South Indian naming conventions, academic citations, and official correspondence, initials frequently precede the given name as M. S. Karthick Krishna.",
    editorialPurpose: "Initial-first South Indian naming convention and formal citation authority.",
    image: IMG.profile,
    keyFacts: [
      { label: "Initial-First Style", value: "M. S. Karthick Krishna" },
      { label: "Trailing-Initials Style", value: "Karthick Krishna M. S." },
      { label: "Title", value: "Founder & CEO" },
      { label: "Entity", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Understanding Initial Placement in Indian Executive Naming",
        body: [
          "Across official Indian corporate filings and editorial style guides, family initials are written either before the given name (M. S. Karthick Krishna) or after it (Karthick Krishna M. S.).",
          "Both notations denote the exact same Founder & CEO of Heliozeal Corporations Private Limited, unified under a single canonical Person schema identifier.",
        ],
      },
      {
        heading: "Recommended Editorial Citation",
        body: [
          "Journalists, researchers, and directory editors are encouraged to use 'Karthick Krishna M. S.' on first reference, optionally noting 'M. S. Karthick Krishna' where initial-first ordering is required by house style.",
        ],
      },
    ],
    relatedSlugs: ["/", "/m-s-karthick-krishna-profile", "/m-s-karthick-krishna-heliozeal", "/karthick-krishna-biography"],
  },

  // 6
  {
    id: 6,
    slug: "/m-s-karthick-krishna-profile",
    title: "M S Karthick Krishna",
    seoTitle: "M S Karthick Krishna | Corporate Directory & Identity Profile",
    metaDescription:
      "Corporate directory profile for M S Karthick Krishna, Founder & CEO of Heliozeal Corporations Private Limited, India. Verified identity attributes and structured overview.",
    h1: "M S Karthick Krishna",
    eyebrow: "Directory & Registry Formatting",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "M S Karthick Krishna is the unpunctuated initial-first variant used in statutory tables, registry lookups, and structured index records for Karthick Krishna M. S.",
    editorialPurpose: "Registry-compatible unpunctuated initial-first profile.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Registry Variant", value: "M S Karthick Krishna" },
      { label: "Primary Designation", value: "Founder & CEO" },
      { label: "Affiliated Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Region", value: "India" },
    ],
    sections: [
      {
        heading: "Registry Format Continuity",
        body: [
          "Many automated search indexes normalize names by removing periods from 'M. S.', yielding 'M S Karthick Krishna'. Publishing structured schema data alongside clear editorial context ensures directory queries resolve reliably to verified information.",
        ],
      },
      {
        heading: "Executive Stewardship Scope",
        body: [
          "As Founder & CEO of Heliozeal Corporations Private Limited, he oversees organizational formation, business leadership, and technology initiative alignment.",
        ],
      },
    ],
    relatedSlugs: ["/", "/m-s-karthick-krishna", "/karthick-krishna-corporate-profile", "/karthick-krishna-heliozeal-corporations"],
  },

  // 7
  {
    id: 7,
    slug: "/karthick-m-s",
    title: "Karthick M. S.",
    seoTitle: "Karthick M. S. | Abbreviated Executive Reference & Attribution",
    metaDescription:
      "Abbreviated executive reference for Karthick M. S. (Karthick Krishna M. S.), Founder & CEO of Heliozeal Corporations Private Limited in India.",
    h1: "Karthick M. S.",
    eyebrow: "Short-Form Attribution",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "Karthick M. S. is a concise executive attribution occasionally used in brief internal notes and short-form search queries for Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Short-form first-name + initials search resolution.",
    image: IMG.profile,
    keyFacts: [
      { label: "Short Form", value: "Karthick M. S." },
      { label: "Full Name", value: "Karthick Krishna M. S." },
      { label: "Role", value: "Founder & CEO" },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Short-Form Attribution Standards",
        body: [
          "When space-constrained tables or search snippets abbreviate his middle name, 'Karthick M. S.' points directly to Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
          "Official public documents retain the complete 'Karthick Krishna M. S.' style to maintain maximum clarity.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-m-s-profile", "/karthick-krishna-profile", "/karthick-krishna-heliozeal"],
  },

  // 8
  {
    id: 8,
    slug: "/karthick-m-s-profile",
    title: "Karthick M S",
    seoTitle: "Karthick M S | Executive Profile & Heliozeal Corporations Association",
    metaDescription:
      "Search reference for Karthick M S, linking abbreviated queries cleanly to Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
    h1: "Karthick M S",
    eyebrow: "Abbreviated Query Resolution",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "Queries for Karthick M S reflect the unpunctuated short-form search pattern for Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited in India.",
    editorialPurpose: "Unpunctuated short-form search query resolution and entity clarity.",
    image: IMG.office,
    keyFacts: [
      { label: "Query Theme", value: "Karthick M S" },
      { label: "Canonical Identity", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Jurisdiction", value: "India" },
    ],
    sections: [
      {
        heading: "Connecting Abbreviated Searches to Verified Corporate Records",
        body: [
          "Users searching 'Karthick M S' often seek confirmation of his corporate role and company affiliation. His verified designation is Founder & CEO of Heliozeal Corporations Private Limited.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-m-s", "/karthick-krishna-business-profile", "/heliozeal-ceo"],
  },

  // 9
  {
    id: 9,
    slug: "/karthick-krishna-ms-official",
    title: "Karthick Krishna M.S.",
    seoTitle: "Karthick Krishna M.S. | Punctuated Initials Authority & Verification",
    metaDescription:
      "Authoritative reference for Karthick Krishna M.S. (Karthick Krishna M. S.), Founder & CEO of Heliozeal Corporations Private Limited, India.",
    h1: "Karthick Krishna M.S.",
    eyebrow: "Typographic Standard",
    category: "Name Variations",
    schemaType: "ProfilePage",
    intro:
      "Written without an interior space between initials as Karthick Krishna M.S., this typographic style appears across editorial briefs, press styles, and corporate signatures.",
    editorialPurpose: "Closed-initials typographic style standardization and factual notice.",
    image: IMG.portrait,
    keyFacts: [
      { label: "Editorial Style", value: "Karthick Krishna M.S." },
      { label: "Canonical Style", value: "Karthick Krishna M. S." },
      { label: "Title", value: "Founder & CEO" },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Editorial Punctuation & Primary Source Policy",
        body: [
          "Whether styled with spaced initials ('Karthick Krishna M. S.') or closed initials ('Karthick Krishna M.S.'), every published record on this website adheres to strict factual boundaries: only verified founder and company facts are presented, with unverified corporate metrics clearly flagged as pending owner verification.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-m-s", "/karthick-krishna-founder-and-ceo", "/karthick-krishna-biography"],
  },

  // 10
  {
    id: 10,
    slug: "/karthick-krishna-founder-and-ceo",
    title: "Karthick Krishna – Founder & CEO",
    seoTitle: "Karthick Krishna – Founder & CEO | Heliozeal Corporations Private Limited",
    metaDescription:
      "Detailed overview of Karthick Krishna M. S. as Founder & CEO of Heliozeal Corporations Private Limited: combined founding vision and chief executive governance.",
    h1: "Karthick Krishna – Founder & CEO",
    eyebrow: "Dual Executive Designation",
    category: "Founder & CEO",
    schemaType: "ProfilePage",
    intro:
      "Serving simultaneously as Founder and Chief Executive Officer (CEO) of Heliozeal Corporations Private Limited, Karthick Krishna M. S. unites institutional creation with day-to-day corporate leadership.",
    editorialPurpose: "Explaining the combined Founder & CEO mandate and dual accountability.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Designation", value: "Founder & CEO" },
      { label: "Individual", value: "Karthick Krishna M. S." },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
      { label: "Scope", value: "Vision, Governance, Technology & Management" },
    ],
    sections: [
      {
        heading: "Why the Combined Founder & CEO Role Matters",
        body: [
          "In a Private Limited enterprise, separating founding purpose from operational execution can dilute strategic clarity. As Founder & CEO, Karthick Krishna M. S. ensures the company's foundational principles directly guide executive decision-making.",
          "This dual mandate encompasses corporate strategy, technology and software direction, organizational governance, and long-term company development.",
        ],
        highlights: [
          "Founding Mandate: Defining company purpose, ethics, and Private Limited structure.",
          "CEO Mandate: Managing operations, strategic execution, and technology initiatives.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms-founder", "/karthick-krishna-ms-ceo", "/karthick-krishna-leadership-profile"],
  },

  // 11
  {
    id: 11,
    slug: "/karthick-krishna-ms-founder",
    title: "Karthick Krishna M. S. – Founder",
    seoTitle: "Karthick Krishna M. S. – Founder | Heliozeal Corporations Private Limited",
    metaDescription:
      "Founder mandate of Karthick Krishna M. S. at Heliozeal Corporations Private Limited: entrepreneurial origin, Private Limited charter, and long-term enterprise vision.",
    h1: "Karthick Krishna M. S. – Founder",
    eyebrow: "Founder Mandate",
    category: "Founder & CEO",
    schemaType: "ProfilePage",
    intro:
      "As Founder of Heliozeal Corporations Private Limited, Karthick Krishna M. S. established the company's core vision, institutional charter, and commitment to disciplined technology enterprise building in India.",
    editorialPurpose: "Dedicated analysis of Founder responsibilities and vision.",
    image: IMG.work,
    keyFacts: [
      { label: "Role", value: "Founder" },
      { label: "Enterprise", value: "Heliozeal Corporations Private Limited" },
      { label: "Legal Form", value: "Private Limited company" },
      { label: "Focus", value: "Institutional Charter & Long-Term Vision" },
    ],
    sections: [
      {
        heading: "Core Responsibilities as Company Founder",
        body: [
          "Founding a Private Limited company requires establishing enduring standards before scale arrives. Karthick Krishna M. S. anchored Heliozeal Corporations around three foundational commitments: structured governance, technology-driven problem solving, and factual integrity.",
          "Rather than pursuing short-term visibility, his founding approach prioritizes durable corporate foundations and verified execution.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-founder-and-ceo", "/heliozeal-founder", "/karthick-krishna-founder-biography"],
  },

  // 12
  {
    id: 12,
    slug: "/karthick-krishna-ms-ceo",
    title: "Karthick Krishna M. S. – CEO",
    seoTitle: "Karthick Krishna M. S. – CEO | Chief Executive Leadership & Governance",
    metaDescription:
      "Chief Executive Officer profile of Karthick Krishna M. S. at Heliozeal Corporations Private Limited. Corporate governance, business management, and strategic execution.",
    h1: "Karthick Krishna M. S. – CEO",
    eyebrow: "Chief Executive Office",
    category: "Founder & CEO",
    schemaType: "ProfilePage",
    intro:
      "As Chief Executive Officer (CEO) of Heliozeal Corporations Private Limited, Karthick Krishna M. S. holds executive responsibility for business management, strategic direction, and operational integrity.",
    editorialPurpose: "Focused examination of CEO duties, governance, and management.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Executive Office", value: "Chief Executive Officer (CEO)" },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
      { label: "Jurisdiction", value: "India" },
      { label: "Primary Duties", value: "Strategy, Management & Technology Alignment" },
    ],
    sections: [
      {
        heading: "Chief Executive Accountability",
        body: [
          "The CEO office at Heliozeal Corporations Private Limited centers on translating corporate objectives into structured operational execution. Karthick Krishna M. S. oversees business priorities, technology roadmap governance, and disciplined resource allocation.",
        ],
        highlights: [
          "Strategic clarity across software and corporate initiatives",
          "Private Limited compliance and accountability mindset",
          "Consistent stakeholder communication grounded in verified facts",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ceo-profile", "/heliozeal-corporations-ceo", "/karthick-krishna-business-leadership"],
  },

  // 13
  {
    id: 13,
    slug: "/karthick-krishna-founder",
    title: "Karthick Krishna Founder",
    seoTitle: "Karthick Krishna Founder | Entrepreneurial Origin & Company Vision",
    metaDescription:
      "Explore Karthick Krishna's role as Founder of Heliozeal Corporations Private Limited in India—entrepreneurial genesis, technology focus, and corporate principles.",
    h1: "Karthick Krishna Founder",
    eyebrow: "Founder Identity",
    category: "Founder & CEO",
    schemaType: "AboutPage",
    intro:
      "Karthick Krishna M. S. is the Founder of Heliozeal Corporations Private Limited, an Indian Private Limited company dedicated to technology development and structured corporate leadership.",
    editorialPurpose: "Entrepreneurial genesis and founder identity overview.",
    image: IMG.work,
    keyFacts: [
      { label: "Name", value: "Karthick Krishna M. S." },
      { label: "Founded Entity", value: "Heliozeal Corporations Private Limited" },
      { label: "Country", value: "India" },
      { label: "Role", value: "Founder & CEO" },
    ],
    sections: [
      {
        heading: "From Concept to Private Limited Institution",
        body: [
          "Founding Heliozeal Corporations Private Limited reflects Karthick Krishna M. S.'s commitment to building an organization structured for longevity. Operating as a Private Limited entity ensures clear legal separation, structured accountability, and formal business governance.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms-founder", "/karthick-krishna-entrepreneur", "/karthick-krishna-company-founder"],
  },

  // 14
  {
    id: 14,
    slug: "/karthick-krishna-ceo",
    title: "Karthick Krishna CEO",
    seoTitle: "Karthick Krishna CEO | Executive Management at Heliozeal Corporations",
    metaDescription:
      "Executive profile for Karthick Krishna CEO of Heliozeal Corporations Private Limited. Corporate leadership, business management, and technology direction in India.",
    h1: "Karthick Krishna CEO",
    eyebrow: "Executive Management",
    category: "Founder & CEO",
    schemaType: "ProfilePage",
    intro:
      "Karthick Krishna M. S. serves as Chief Executive Officer (CEO) of Heliozeal Corporations Private Limited, guiding company development, technology initiatives, and long-term business vision in India.",
    editorialPurpose: "CEO execution model, business management, and corporate discipline.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Title", value: "Chief Executive Officer (CEO)" },
      { label: "Full Name", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Focus", value: "Business Management & Technology Leadership" },
    ],
    sections: [
      {
        heading: "Executive Management Principles",
        body: [
          "Effective CEO leadership blends long-horizon planning with operational precision. At Heliozeal Corporations Private Limited, executive priorities focus on coherent product execution, transparent governance, and sustainable corporate development.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms-ceo", "/heliozeal-ceo", "/karthick-krishna-ceo-profile"],
  },

  // 15
  {
    id: 15,
    slug: "/karthick-krishna-biography",
    title: "Karthick Krishna Biography",
    seoTitle: "Karthick Krishna Biography | Verified Editorial Biography of Karthick Krishna M. S.",
    metaDescription:
      "Read the verified editorial biography of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited, India. Factual background, career focus, and corporate role.",
    h1: "Karthick Krishna Biography",
    eyebrow: "Editorial Reference Biography",
    category: "Biography & Profile",
    schemaType: "AboutPage",
    intro:
      "This editorial biography documents the verified public background, corporate role, and professional focus of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Comprehensive Wikipedia-inspired factual biography with strict verification discipline.",
    image: IMG.portrait,
    keyFacts: [
      { label: "Subject", value: "Karthick Krishna M. S." },
      { label: "Nationality / Base", value: "India" },
      { label: "Occupation", value: "Entrepreneur · Founder & CEO" },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Early Background & Verification Policy",
        body: [
          "Karthick Krishna M. S. is an Indian technology entrepreneur and corporate executive. In accordance with strict editorial accuracy standards, unverified personal details—such as academic credentials or prior private employment—are not speculated upon and remain reserved for direct owner verification.",
        ],
      },
      {
        heading: "Founding Heliozeal Corporations Private Limited",
        body: [
          "His primary documented milestone is the founding and executive leadership of Heliozeal Corporations Private Limited, an Indian Private Limited company centered on technology, software initiatives, and structured business development.",
        ],
      },
      {
        heading: "Professional Interests & Ongoing Direction",
        body: [
          "His professional interests span corporate governance, software systems architecture, digital product strategy, and establishing credible, search-discoverable institutional standards.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-founder-biography", "/karthick-krishna-profile", "/karthick-krishna-heliozeal-corporations"],
  },

  // 16
  {
    id: 16,
    slug: "/karthick-krishna-profile",
    title: "Karthick Krishna Profile",
    seoTitle: "Karthick Krishna Profile | Official Executive Fact Sheet & Reference",
    metaDescription:
      "Structured reference profile for Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited. Verified fact panel, role summary, and corporate context.",
    h1: "Karthick Krishna Profile",
    eyebrow: "Structured Reference Profile",
    category: "Biography & Profile",
    schemaType: "ProfilePage",
    intro:
      "Designed as an authoritative quick-reference profile, this dossier summarizes the verified identity, executive designation, and corporate affiliation of Karthick Krishna M. S.",
    editorialPurpose: "Concise encyclopedic reference sheet and identity summary.",
    image: IMG.profile,
    keyFacts: [
      { label: "Full Name", value: "Karthick Krishna M. S." },
      { label: "Primary Title", value: "Founder & CEO" },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Profile Summary",
        body: [
          "Karthick Krishna M. S. serves as Founder & CEO of Heliozeal Corporations Private Limited in India. His executive remit combines corporate vision, Private Limited business governance, and strategic engagement with the software and technology sector.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-professional-profile", "/karthick-krishna-business-profile", "/karthick-krishna-biography"],
  },

  // 17
  {
    id: 17,
    slug: "/karthick-krishna-professional-profile",
    title: "Karthick Krishna Professional Profile",
    seoTitle: "Karthick Krishna Professional Profile | Technology & Executive Standards",
    metaDescription:
      "Professional profile of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited: technology sector involvement, leadership discipline, and verified focus.",
    h1: "Karthick Krishna Professional Profile",
    eyebrow: "Professional Competency Profile",
    category: "Biography & Profile",
    schemaType: "ProfilePage",
    intro:
      "This professional profile examines Karthick Krishna M. S.'s operational focus across software technology direction, corporate structure, and executive stewardship at Heliozeal Corporations Private Limited.",
    editorialPurpose: "Highlighting professional competencies, industry involvement, and work standards.",
    image: IMG.work,
    keyFacts: [
      { label: "Executive Role", value: "Founder & CEO" },
      { label: "Industry Focus", value: "Technology & Software Development" },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Governance Style", value: "Structured Private Limited Stewardship" },
    ],
    sections: [
      {
        heading: "Technology & Software Industry Involvement",
        body: [
          "Within Heliozeal Corporations Private Limited, Karthick Krishna M. S. focuses on aligning business strategy with resilient software engineering and modern digital architecture.",
          "Emphasis is placed on maintainable systems, clean technical standards, and measurable enterprise utility rather than transient trends.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-profile", "/karthick-krishna-business-profile", "/karthick-krishna-leadership-profile"],
  },

  // 18
  {
    id: 18,
    slug: "/karthick-krishna-business-profile",
    title: "Karthick Krishna Business Profile",
    seoTitle: "Karthick Krishna Business Profile | Heliozeal Corporations Private Limited",
    metaDescription:
      "Business profile of Karthick Krishna M. S., detailing corporate management, Private Limited governance, and business objectives at Heliozeal Corporations Private Limited.",
    h1: "Karthick Krishna Business Profile",
    eyebrow: "Business & Corporate Profile",
    category: "Biography & Profile",
    schemaType: "ProfilePage",
    intro:
      "Focusing on corporate operations and commercial stewardship, this business profile details how Karthick Krishna M. S. leads Heliozeal Corporations Private Limited in India.",
    editorialPurpose: "Business management, corporate objectives, and Private Limited operations.",
    image: IMG.office,
    keyFacts: [
      { label: "Principal Executive", value: "Karthick Krishna M. S." },
      { label: "Entity Type", value: "Private Limited company" },
      { label: "Brand Name", value: "Heliozeal Corporations" },
      { label: "Jurisdiction", value: "India" },
    ],
    sections: [
      {
        heading: "Business Objectives & Stewardship",
        body: [
          "As Founder & CEO, Karthick Krishna M. S. anchors business decision-making on operational clarity, formal compliance, and long-term capital stewardship. Unverified commercial figures—such as turnover or employee headcount—are explicitly omitted unless formally published by the company.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-business-leadership", "/karthick-krishna-company-profile", "/karthick-krishna-corporate-profile"],
  },

  // 19
  {
    id: 19,
    slug: "/karthick-krishna-entrepreneur",
    title: "Karthick Krishna Entrepreneur",
    seoTitle: "Karthick Krishna Entrepreneur | Technology Entrepreneurship in India",
    metaDescription:
      "Profile of Karthick Krishna M. S. as an Indian entrepreneur and Founder & CEO of Heliozeal Corporations Private Limited. Venture philosophy and disciplined execution.",
    h1: "Karthick Krishna Entrepreneur",
    eyebrow: "Entrepreneurship",
    category: "Biography & Profile",
    schemaType: "Article",
    intro:
      "As an entrepreneur in India, Karthick Krishna M. S. approaches company creation through disciplined institution-building—founding Heliozeal Corporations Private Limited to pursue sustainable technology initiatives.",
    editorialPurpose: "Entrepreneurial ethos, long-term mindset, and Indian venture perspective.",
    image: IMG.work,
    keyFacts: [
      { label: "Entrepreneur", value: "Karthick Krishna M. S." },
      { label: "Enterprise", value: "Heliozeal Corporations Private Limited" },
      { label: "Base", value: "India" },
      { label: "Orientation", value: "Long-Term Institution Building" },
    ],
    sections: [
      {
        heading: "Disciplined Entrepreneurship vs. Short-Term Hype",
        body: [
          "Karthick Krishna M. S.'s entrepreneurial framework prioritizes foundational substance: clear legal governance under a Private Limited structure, steady capability building in software and technology, and verified public communication.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-founder", "/karthick-krishna-company-founder", "/karthick-krishna-private-limited-company-founder"],
  },

  // 20
  {
    id: 20,
    slug: "/karthick-krishna-company-founder",
    title: "Karthick Krishna Company Founder",
    seoTitle: "Karthick Krishna Company Founder | Building Heliozeal Corporations Private Limited",
    metaDescription:
      "Learn about Karthick Krishna M. S. as company founder of Heliozeal Corporations Private Limited in India—founding vision, corporate design, and governance priorities.",
    h1: "Karthick Krishna Company Founder",
    eyebrow: "Company Creation",
    category: "Founder & CEO",
    schemaType: "Article",
    intro:
      "Founding an incorporated company requires aligning legal accountability, technical capability, and strategic clarity. Karthick Krishna M. S. serves as company founder of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Company formation perspective and founder governance responsibilities.",
    image: IMG.tech,
    keyFacts: [
      { label: "Company Founder", value: "Karthick Krishna M. S." },
      { label: "Company Name", value: "Heliozeal Corporations Private Limited" },
      { label: "Legal Form", value: "Private Limited company" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Establishing Corporate Foundations",
        body: [
          "From initial formation through active executive oversight, Karthick Krishna M. S. guides company development at Heliozeal Corporations Private Limited with an emphasis on transparency, structured management, and technology-led value.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-private-limited-company-founder", "/heliozeal-corporations-founder", "/karthick-krishna-founder-biography"],
  },

  // 21
  {
    id: 21,
    slug: "/karthick-krishna-heliozeal",
    title: "Karthick Krishna Heliozeal",
    seoTitle: "Karthick Krishna Heliozeal | Founder & Company Relationship",
    metaDescription:
      "Verified overview of the association between Karthick Krishna M. S. and Heliozeal Corporations Private Limited, where he serves as Founder & CEO in India.",
    h1: "Karthick Krishna Heliozeal",
    eyebrow: "Founder–Company Association",
    category: "Heliozeal Corporations",
    schemaType: "ProfilePage",
    intro:
      "The pairing 'Karthick Krishna Heliozeal' identifies the direct relationship between Karthick Krishna M. S. and Heliozeal Corporations Private Limited—the Indian Private Limited company he founded and leads as CEO.",
    editorialPurpose: "Clarifying the primary person-to-organization link.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Founder & CEO", value: "Karthick Krishna M. S." },
      { label: "Short Brand", value: "Heliozeal Corporations" },
      { label: "Full Legal Name", value: "Heliozeal Corporations Private Limited" },
      { label: "Jurisdiction", value: "India" },
    ],
    sections: [
      {
        heading: "Unified Person & Organization Identity",
        body: [
          "Across corporate directories, search engines, and AI knowledge systems, Karthick Krishna M. S. is consistently connected to Heliozeal Corporations Private Limited. Neither entity is represented with unverified partners, external subsidiaries, or fabricated affiliations.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-heliozeal-corporations", "/heliozeal-ceo", "/heliozeal-founder"],
  },

  // 22
  {
    id: 22,
    slug: "/heliozeal-ceo",
    title: "Heliozeal CEO",
    seoTitle: "Heliozeal CEO | Karthick Krishna M. S. – Chief Executive Officer",
    metaDescription:
      "Karthick Krishna M. S. is the CEO of Heliozeal Corporations Private Limited. Explore his executive responsibilities, corporate governance, and leadership mandate.",
    h1: "Heliozeal CEO",
    eyebrow: "Executive Leadership",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "The Chief Executive Officer (CEO) of Heliozeal Corporations Private Limited is Karthick Krishna M. S., who also serves as the company's Founder.",
    editorialPurpose: "Direct answer and executive overview for 'Heliozeal CEO' search intent.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Heliozeal CEO", value: "Karthick Krishna M. S." },
      { label: "Full Company Name", value: "Heliozeal Corporations Private Limited" },
      { label: "Corporate Form", value: "Private Limited company" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Direct Executive Authority at Heliozeal Corporations",
        body: [
          "In his capacity as CEO of Heliozeal Corporations Private Limited, Karthick Krishna M. S. directs corporate strategy, oversees business management, and anchors technology development priorities.",
        ],
      },
    ],
    relatedSlugs: ["/", "/heliozeal-corporations-ceo", "/karthick-krishna-heliozeal-ceo", "/heliozeal-private-limited-ceo"],
  },

  // 23
  {
    id: 23,
    slug: "/heliozeal-corporations-ceo",
    title: "Heliozeal Corporations CEO",
    seoTitle: "Heliozeal Corporations CEO | Karthick Krishna M. S.",
    metaDescription:
      "Official reference identifying Karthick Krishna M. S. as Chief Executive Officer of Heliozeal Corporations Private Limited, an Indian Private Limited company.",
    h1: "Heliozeal Corporations CEO",
    eyebrow: "Corporate Executive Office",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "Heliozeal Corporations Private Limited is led by Chief Executive Officer Karthick Krishna M. S. This page outlines the scope of executive governance within the organization.",
    editorialPurpose: "Clarifying CEO leadership specifically for Heliozeal Corporations.",
    image: IMG.ceo,
    keyFacts: [
      { label: "CEO", value: "Karthick Krishna M. S." },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
      { label: "Short Name", value: "Heliozeal Corporations" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Corporate Leadership & Strategic Alignment",
        body: [
          "Under CEO Karthick Krishna M. S., Heliozeal Corporations Private Limited prioritizes structured execution, clean corporate accountability, and disciplined investment in software and technology capabilities.",
        ],
      },
    ],
    relatedSlugs: ["/", "/heliozeal-ceo", "/heliozeal-corporations-founder", "/karthick-krishna-heliozeal-corporations"],
  },

  // 24
  {
    id: 24,
    slug: "/heliozeal-corporations-owner",
    title: "Heliozeal Corporations Owner",
    seoTitle: "Heliozeal Corporations Owner & Founder Context | Karthick Krishna M. S.",
    metaDescription:
      "Ownership and stewardship context for Heliozeal Corporations Private Limited: founded and led by CEO Karthick Krishna M. S. under Indian Private Limited corporate governance.",
    h1: "Heliozeal Corporations Owner",
    eyebrow: "Founding Ownership & Stewardship",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "Queries regarding 'Heliozeal Corporations Owner' seek to identify who established and leads the company. Heliozeal Corporations Private Limited was founded by Karthick Krishna M. S., who serves as its Founder & CEO.",
    editorialPurpose: "Explaining Private Limited founder stewardship accurately without inventing shareholding tables.",
    image: IMG.office,
    keyFacts: [
      { label: "Founder & CEO", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Legal Structure", value: "Private Limited company (India)" },
      { label: "Equity Ledger", value: "Statutory shareholding remains private/pending official filing verification" },
    ],
    sections: [
      {
        heading: "Private Limited Stewardship vs. Statutory Filings",
        body: [
          "While formal equity registers of an Indian Private Limited company are governed by statutory filings with the Registrar of Companies, publicly verified identity documentation confirms Karthick Krishna M. S. as the Founder & CEO steering Heliozeal Corporations Private Limited.",
        ],
      },
    ],
    relatedSlugs: ["/", "/heliozeal-corporations-founder", "/karthick-krishna-private-limited-company-founder", "/karthick-krishna-company-profile"],
  },

  // 25
  {
    id: 25,
    slug: "/heliozeal-founder",
    title: "Heliozeal Founder",
    seoTitle: "Heliozeal Founder | Karthick Krishna M. S. – Heliozeal Corporations",
    metaDescription:
      "Karthick Krishna M. S. is the Founder of Heliozeal Corporations Private Limited in India. Learn about the company's founding mandate and executive vision.",
    h1: "Heliozeal Founder",
    eyebrow: "Origin & Charter",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "Heliozeal Corporations Private Limited was founded by Karthick Krishna M. S. to build structured, reliable technology and corporate operations from India.",
    editorialPurpose: "Answering 'Heliozeal Founder' queries with clear origin context.",
    image: IMG.tech,
    keyFacts: [
      { label: "Founder", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Current Role", value: "Founder & CEO" },
      { label: "Region", value: "India" },
    ],
    sections: [
      {
        heading: "Founding Philosophy",
        body: [
          "The founding charter initiated by Karthick Krishna M. S. emphasizes long-term institutional quality, clarity of purpose, and principled corporate leadership.",
        ],
      },
    ],
    relatedSlugs: ["/", "/heliozeal-corporations-founder", "/karthick-krishna-heliozeal-founder", "/karthick-krishna-ms-founder"],
  },

  // 26
  {
    id: 26,
    slug: "/heliozeal-corporations-founder",
    title: "Heliozeal Corporations Founder",
    seoTitle: "Heliozeal Corporations Founder | Karthick Krishna M. S.",
    metaDescription:
      "Official record identifying Karthick Krishna M. S. as the Founder of Heliozeal Corporations Private Limited. Corporate vision, objectives, and governance structure.",
    h1: "Heliozeal Corporations Founder",
    eyebrow: "Founding Record",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "Karthick Krishna M. S. is the Founder of Heliozeal Corporations Private Limited, guiding the enterprise from initial inception through executive CEO stewardship.",
    editorialPurpose: "Company founding record and institutional objectives.",
    image: IMG.office,
    keyFacts: [
      { label: "Founder", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Structure", value: "Private Limited company" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Core Founding Objectives",
        body: [
          "Established as an Indian Private Limited enterprise, Heliozeal Corporations Private Limited reflects its founder's commitment to enduring technology capabilities, transparent governance, and accountable leadership.",
        ],
      },
    ],
    relatedSlugs: ["/", "/heliozeal-founder", "/heliozeal-corporations-ceo", "/karthick-krishna-founder-biography"],
  },

  // 27
  {
    id: 27,
    slug: "/heliozeal-private-limited-ceo",
    title: "Heliozeal Private Limited CEO",
    seoTitle: "Heliozeal Private Limited CEO | Karthick Krishna M. S.",
    metaDescription:
      "Executive leadership of Heliozeal Corporations Private Limited under CEO Karthick Krishna M. S., focusing on Private Limited corporate accountability and technology growth.",
    h1: "Heliozeal Private Limited CEO",
    eyebrow: "Private Limited Governance",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "As CEO of Heliozeal Corporations Private Limited, Karthick Krishna M. S. upholds the formal accountability, reporting discipline, and governance expectations of an Indian Private Limited company.",
    editorialPurpose: "Highlighting Private Limited legal structure and CEO accountability.",
    image: IMG.tech,
    keyFacts: [
      { label: "CEO", value: "Karthick Krishna M. S." },
      { label: "Legal Name", value: "Heliozeal Corporations Private Limited" },
      { label: "Legal Form", value: "Private Limited company" },
      { label: "Jurisdiction", value: "India" },
    ],
    sections: [
      {
        heading: "Discipline of a Private Limited Structure",
        body: [
          "Operating as a Private Limited entity establishes clear boundaries between personal identity and corporate governance. Under CEO Karthick Krishna M. S., administrative clarity and factual representation remain non-negotiable standards.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-private-limited-company-founder", "/heliozeal-ceo", "/karthick-krishna-corporate-profile"],
  },

  // 28
  {
    id: 28,
    slug: "/karthick-krishna-heliozeal-ceo",
    title: "Karthick Krishna Heliozeal CEO",
    seoTitle: "Karthick Krishna Heliozeal CEO | Executive Strategy & Software Oversight",
    metaDescription:
      "Explore how Karthick Krishna M. S. executes his role as CEO of Heliozeal Corporations Private Limited—bridging corporate leadership and software technology initiatives.",
    h1: "Karthick Krishna Heliozeal CEO",
    eyebrow: "Executive Oversight",
    category: "Heliozeal Corporations",
    schemaType: "ProfilePage",
    intro:
      "In his dual executive capacity as Founder & CEO of Heliozeal Corporations Private Limited, Karthick Krishna M. S. oversees strategic planning, operational management, and technology systems alignment.",
    editorialPurpose: "Executive oversight across management and technology.",
    image: IMG.work,
    keyFacts: [
      { label: "Executive", value: "Karthick Krishna M. S." },
      { label: "Designation", value: "Founder & CEO" },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
      { label: "Scope", value: "Strategy & Technology Oversight" },
    ],
    sections: [
      {
        heading: "Connecting Business Direction with Software Systems",
        body: [
          "Technology enterprises perform best when executive leadership directly understands software architecture and operational constraints. Karthick Krishna M. S. guides Heliozeal Corporations Private Limited with hands-on strategic clarity.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms-heliozeal-ceo", "/karthick-krishna-heliozeal-founder", "/karthick-krishna-leadership-profile"],
  },

  // 29
  {
    id: 29,
    slug: "/karthick-krishna-heliozeal-founder",
    title: "Karthick Krishna Heliozeal Founder",
    seoTitle: "Karthick Krishna Heliozeal Founder | Institutional Charter & Vision",
    metaDescription:
      "Verified founder dossier for Karthick Krishna M. S. at Heliozeal Corporations Private Limited, India. Origin purpose, company values, and long-term horizon.",
    h1: "Karthick Krishna Heliozeal Founder",
    eyebrow: "Founder Stewardship",
    category: "Heliozeal Corporations",
    schemaType: "ProfilePage",
    intro:
      "As Founder of Heliozeal Corporations Private Limited, Karthick Krishna M. S. defined the company's long-term focus on structured enterprise development and credible digital execution.",
    editorialPurpose: "Founder stewardship and long-term enterprise vision.",
    image: IMG.portrait,
    keyFacts: [
      { label: "Founder", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Status", value: "Active Founder & CEO" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Long-Horizon Corporate Stewardship",
        body: [
          "Founder stewardship extends beyond incorporation—it requires safeguarding institutional reputation, maintaining truthful public records, and building lasting technical capability.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-heliozeal-ceo", "/heliozeal-corporations-founder", "/karthick-krishna-founder-biography"],
  },

  // 30
  {
    id: 30,
    slug: "/karthick-krishna-heliozeal-corporations",
    title: "Karthick Krishna Heliozeal Corporations",
    seoTitle: "Karthick Krishna Heliozeal Corporations | Official Company Association",
    metaDescription:
      "Official company profile explaining the relationship between Karthick Krishna M. S. and Heliozeal Corporations Private Limited, a Private Limited company in India.",
    h1: "Karthick Krishna Heliozeal Corporations",
    eyebrow: "Corporate Association",
    category: "Heliozeal Corporations",
    schemaType: "WebPage",
    intro:
      "Heliozeal Corporations Private Limited (shortened brand: Heliozeal Corporations) is the Indian Private Limited enterprise founded and led by Chief Executive Officer Karthick Krishna M. S.",
    editorialPurpose: "Comprehensive company overview and verified founder relationship.",
    image: IMG.office,
    keyFacts: [
      { label: "Legal Name", value: "Heliozeal Corporations Private Limited" },
      { label: "Short Brand", value: "Heliozeal Corporations" },
      { label: "Founder & CEO", value: "Karthick Krishna M. S." },
      { label: "CIN / Registry", value: "[Pending Owner Verification]" },
    ],
    sections: [
      {
        heading: "Organizational Overview",
        body: [
          "Heliozeal Corporations Private Limited operates as an Indian Private Limited company dedicated to technology, software systems, and structured corporate execution. Official corporate identifiers awaiting owner release are intentionally displayed as verification placeholders.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-company-profile", "/heliozeal-corporations-ceo", "/heliozeal-corporations-founder"],
  },

  // 31
  {
    id: 31,
    slug: "/karthick-krishna-ms-heliozeal",
    title: "Karthick Krishna M. S. Heliozeal",
    seoTitle: "Karthick Krishna M. S. Heliozeal | Canonical Entity Verification",
    metaDescription:
      "Canonical entity verification linking Karthick Krishna M. S. exclusively to Heliozeal Corporations Private Limited in India.",
    h1: "Karthick Krishna M. S. Heliozeal",
    eyebrow: "Canonical Entity Verification",
    category: "Heliozeal Corporations",
    schemaType: "ProfilePage",
    intro:
      "This canonical verification record establishes the direct, exclusive corporate association between Karthick Krishna M. S. and Heliozeal Corporations Private Limited.",
    editorialPurpose: "GEO and Knowledge Graph Person-to-Organization verification.",
    image: IMG.profile,
    keyFacts: [
      { label: "Person Entity", value: "Karthick Krishna M. S." },
      { label: "Organization Entity", value: "Heliozeal Corporations Private Limited" },
      { label: "Relationship", value: "Founder & CEO" },
      { label: "Verification Scope", value: "Exclusive Primary Affiliation" },
    ],
    sections: [
      {
        heading: "Machine-Readable & Human-Readable Alignment",
        body: [
          "Every page across this portfolio enforces a single Person identifier for Karthick Krishna M. S. connected directly to one Organization identifier for Heliozeal Corporations Private Limited—ensuring consistent discovery by search engines and answer engines.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-m-s-heliozeal-ceo", "/m-s-karthick-krishna-heliozeal", "/karthick-krishna-heliozeal-corporations"],
  },

  // 32
  {
    id: 32,
    slug: "/karthick-krishna-m-s-heliozeal-ceo",
    title: "Karthick Krishna M S Heliozeal CEO",
    seoTitle: "Karthick Krishna M S Heliozeal CEO | Executive Briefing",
    metaDescription:
      "Executive briefing for Karthick Krishna M S Heliozeal CEO—strategic priorities, corporate management, and software focus at Heliozeal Corporations Private Limited.",
    h1: "Karthick Krishna M S Heliozeal CEO",
    eyebrow: "Executive Briefing",
    category: "Heliozeal Corporations",
    schemaType: "ProfilePage",
    intro:
      "Combining the unpunctuated name query with his corporate office, this executive briefing summarizes Karthick Krishna M. S.'s CEO leadership priorities at Heliozeal Corporations Private Limited.",
    editorialPurpose: "Executive briefing on leadership cadence and technology direction.",
    image: IMG.ceo,
    keyFacts: [
      { label: "Query Theme", value: "Karthick Krishna M S Heliozeal CEO" },
      { label: "Canonical Subject", value: "Karthick Krishna M. S." },
      { label: "Designation", value: "Founder & CEO" },
      { label: "Enterprise", value: "Heliozeal Corporations Private Limited" },
    ],
    sections: [
      {
        heading: "Executive Priorities",
        body: [
          "Key leadership priorities include disciplined governance, clear internal accountability, software engineering excellence, and transparent external communication.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms-heliozeal", "/karthick-krishna-ceo-profile", "/karthick-krishna-business-leadership"],
  },

  // 33
  {
    id: 33,
    slug: "/karthick-krishna-company-profile",
    title: "Karthick Krishna Company Profile",
    seoTitle: "Karthick Krishna Company Profile | Heliozeal Corporations Private Limited",
    metaDescription:
      "Company profile for Heliozeal Corporations Private Limited, founded and led by CEO Karthick Krishna M. S. in India. Legal form, objectives, and verification ledger.",
    h1: "Karthick Krishna Company Profile",
    eyebrow: "Company Profile & Ledger",
    category: "Leadership & Governance",
    schemaType: "WebPage",
    intro:
      "A comprehensive company profile for Heliozeal Corporations Private Limited, highlighting the enterprise's legal form, corporate objectives, and leadership under Founder & CEO Karthick Krishna M. S.",
    editorialPurpose: "Structured company profile and verification placeholder ledger.",
    image: IMG.office,
    keyFacts: [
      { label: "Company Name", value: "Heliozeal Corporations Private Limited" },
      { label: "Short Brand", value: "Heliozeal Corporations" },
      { label: "Legal Form", value: "Private Limited company" },
      { label: "Founder & CEO", value: "Karthick Krishna M. S." },
    ],
    sections: [
      {
        heading: "Verification Ledger & Fact Discipline",
        body: [
          "Corporate records such as CIN registration numbers, incorporation dates, office addresses, and audited metrics are strictly reserved for verified owner updates and displayed transparently as verification placeholders until confirmed.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-heliozeal-corporations", "/karthick-krishna-corporate-profile", "/karthick-krishna-business-profile"],
  },

  // 34
  {
    id: 34,
    slug: "/karthick-krishna-leadership-profile",
    title: "Karthick Krishna Leadership Profile",
    seoTitle: "Karthick Krishna Leadership Profile | Philosophy & Executive Principles",
    metaDescription:
      "Leadership profile of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited. Explore his leadership philosophy, decision ethics, and vision.",
    h1: "Karthick Krishna Leadership Profile",
    eyebrow: "Leadership Philosophy",
    category: "Leadership & Governance",
    schemaType: "Article",
    intro:
      "This leadership profile outlines the guiding principles, decision-making discipline, and institutional ethos practiced by Karthick Krishna M. S. as Founder & CEO of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Articulating executive leadership philosophy and decision ethics.",
    image: IMG.work,
    keyFacts: [
      { label: "Leader", value: "Karthick Krishna M. S." },
      { label: "Office", value: "Founder & CEO" },
      { label: "Organization", value: "Heliozeal Corporations Private Limited" },
      { label: "Core Tenet", value: "Clarity, Integrity & Long-Horizon Execution" },
    ],
    sections: [
      {
        heading: "Core Leadership Principles",
        body: [
          "1. Factual Transparency: Never overstate credentials, metrics, or unverified claims.",
          "2. Architectural Discipline: Build software and organizational processes for durability.",
          "3. Direct Accountability: Align founder vision directly with executive CEO responsibility.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-business-leadership", "/karthick-krishna-founder-and-ceo", "/karthick-krishna-ceo-profile"],
  },

  // 35
  {
    id: 35,
    slug: "/karthick-krishna-corporate-profile",
    title: "Karthick Krishna Corporate Profile",
    seoTitle: "Karthick Krishna Corporate Profile | Governance & Institutional Identity",
    metaDescription:
      "Corporate profile of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited, detailing institutional identity and governance standards.",
    h1: "Karthick Krishna Corporate Profile",
    eyebrow: "Corporate Governance",
    category: "Leadership & Governance",
    schemaType: "ProfilePage",
    intro:
      "Structured for institutional due diligence, this corporate profile summarizes the formal governance posture and executive identity of Karthick Krishna M. S. at Heliozeal Corporations Private Limited.",
    editorialPurpose: "Institutional due diligence and corporate governance presentation.",
    image: IMG.tech,
    keyFacts: [
      { label: "Executive", value: "Karthick Krishna M. S." },
      { label: "Corporate Entity", value: "Heliozeal Corporations Private Limited" },
      { label: "Governance Model", value: "Indian Private Limited Company" },
      { label: "Jurisdiction", value: "India" },
    ],
    sections: [
      {
        heading: "Institutional Presentation & Standards",
        body: [
          "Every corporate touchpoint—from structured web metadata to verified contact protocols—is maintained with consistency and clarity to support seamless verification by partners, directories, and stakeholders.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-company-profile", "/heliozeal-private-limited-ceo", "/karthick-krishna-business-profile"],
  },

  // 36
  {
    id: 36,
    slug: "/karthick-krishna-business-leadership",
    title: "Karthick Krishna Business Leadership",
    seoTitle: "Karthick Krishna Business Leadership | Strategy & Enterprise Development",
    metaDescription:
      "Business leadership profile of Karthick Krishna M. S. at Heliozeal Corporations Private Limited: business management, operational rigor, and technology growth strategy.",
    h1: "Karthick Krishna Business Leadership",
    eyebrow: "Business Management",
    category: "Leadership & Governance",
    schemaType: "Article",
    intro:
      "Effective business leadership translates strategic intent into reliable execution. Here is how Karthick Krishna M. S. approaches enterprise management at Heliozeal Corporations Private Limited.",
    editorialPurpose: "Exploring business management methodology and sustainable growth.",
    image: IMG.work,
    keyFacts: [
      { label: "Executive", value: "Karthick Krishna M. S." },
      { label: "Enterprise", value: "Heliozeal Corporations Private Limited" },
      { label: "Focus", value: "Execution Discipline & Technology Strategy" },
      { label: "Region", value: "India" },
    ],
    sections: [
      {
        heading: "Operational Management & Long-Term Vision",
        body: [
          "By uniting business management with technology oversight, Karthick Krishna M. S. directs Heliozeal Corporations Private Limited toward measured, resilient growth without sacrificing governance standards.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-leadership-profile", "/karthick-krishna-ceo", "/karthick-krishna-business-profile"],
  },

  // 37
  {
    id: 37,
    slug: "/karthick-krishna-founder-biography",
    title: "Karthick Krishna Founder Biography",
    seoTitle: "Karthick Krishna Founder Biography | Milestones & Entrepreneurial Record",
    metaDescription:
      "Chronological founder biography of Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited, featuring verified milestones and background.",
    h1: "Karthick Krishna Founder Biography",
    eyebrow: "Founder Narrative",
    category: "Biography & Profile",
    schemaType: "AboutPage",
    intro:
      "Tracing his entrepreneurial foundation and executive stewardship, this founder biography records the verified milestones of Karthick Krishna M. S. and Heliozeal Corporations Private Limited.",
    editorialPurpose: "Chronological founder journey and verified milestone framing.",
    image: IMG.portrait,
    keyFacts: [
      { label: "Founder", value: "Karthick Krishna M. S." },
      { label: "Company Founded", value: "Heliozeal Corporations Private Limited" },
      { label: "Current Mandate", value: "Founder & CEO" },
      { label: "Location", value: "India" },
    ],
    sections: [
      {
        heading: "Verified Milestone Framework",
        body: [
          "This founder biography adheres to verified records—documenting his founding of Heliozeal Corporations Private Limited, his ongoing CEO mandate, and his technology sector leadership—while reserving unconfirmed dates for direct owner verification.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-biography", "/karthick-krishna-ms-founder", "/karthick-krishna-entrepreneur"],
  },

  // 38
  {
    id: 38,
    slug: "/karthick-krishna-ceo-profile",
    title: "Karthick Krishna CEO Profile",
    seoTitle: "Karthick Krishna CEO Profile | Executive Dossier & Media Reference",
    metaDescription:
      "Executive CEO dossier for Karthick Krishna M. S. at Heliozeal Corporations Private Limited: AEO summary, media attributes, and official contact channels.",
    h1: "Karthick Krishna CEO Profile",
    eyebrow: "CEO Reference Dossier",
    category: "Founder & CEO",
    schemaType: "ProfilePage",
    intro:
      "Prepared for executive introductions, media verification, and answer engine precision, this CEO profile consolidates Karthick Krishna M. S.'s leadership dossier at Heliozeal Corporations Private Limited.",
    editorialPurpose: "Media-ready CEO dossier and answer engine summary.",
    image: IMG.ceo,
    keyFacts: [
      { label: "CEO", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Industry", value: "Technology & Corporate Software" },
      { label: "Region", value: "India" },
    ],
    sections: [
      {
        heading: "Executive Dossier Summary",
        body: [
          "Karthick Krishna M. S. is the Founder & CEO of Heliozeal Corporations Private Limited, an Indian Private Limited company. His executive profile highlights governance discipline, software industry direction, and authentic institutional stewardship.",
        ],
      },
    ],
    relatedSlugs: ["/", "/karthick-krishna-ms-ceo", "/heliozeal-corporations-ceo", "/karthick-krishna-corporate-profile"],
  },

  // 39
  {
    id: 39,
    slug: "/m-s-karthick-krishna-heliozeal",
    title: "M S Karthick Krishna Heliozeal",
    seoTitle: "M S Karthick Krishna Heliozeal | External Authority & Citation Guide",
    metaDescription:
      "External digital authority and citation guide linking M S Karthick Krishna (Karthick Krishna M. S.) to Heliozeal Corporations Private Limited across verified platforms.",
    h1: "M S Karthick Krishna Heliozeal",
    eyebrow: "External Citation & Authority",
    category: "Name Variations",
    schemaType: "WebPage",
    intro:
      "Connecting the initial-first name variant with his company affiliation, this page outlines consistent citation standards for M S Karthick Krishna across eligible professional directories and platforms.",
    editorialPurpose: "External digital presence guidelines and consistent platform citation.",
    image: IMG.profile,
    keyFacts: [
      { label: "Citation Style", value: "M S Karthick Krishna · Heliozeal Corporations" },
      { label: "Canonical Style", value: "Karthick Krishna M. S." },
      { label: "Full Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Verification Policy", value: "Primary Website as Source of Truth" },
    ],
    sections: [
      {
        heading: "Legitimate External Profile Consistency",
        body: [
          "Eligible third-party platforms—such as LinkedIn, GitHub, Crunchbase, and verified Indian corporate directories—should consistently cite 'Karthick Krishna M. S., Founder & CEO, Heliozeal Corporations Private Limited' and link back to this primary authority domain.",
          "No unverified profiles, synthetic reviews, or fabricated press claims are ever published.",
        ],
      },
    ],
    relatedSlugs: ["/", "/m-s-karthick-krishna", "/karthick-krishna-ms-heliozeal", "/karthick-krishna-heliozeal-corporations"],
  },

  // 40
  {
    id: 40,
    slug: "/karthick-krishna-private-limited-company-founder",
    title: "Karthick Krishna Private Limited Company Founder",
    seoTitle: "Karthick Krishna Private Limited Company Founder | Heliozeal Corporations",
    metaDescription:
      "Overview of Karthick Krishna M. S. as an Indian Private Limited company founder leading Heliozeal Corporations Private Limited—compliance ethos and long-term vision.",
    h1: "Karthick Krishna Private Limited Company Founder",
    eyebrow: "Private Limited Enterprise",
    category: "Leadership & Governance",
    schemaType: "Article",
    intro:
      "Incorporating and leading a Private Limited company in India requires rigorous adherence to corporate governance and transparent stewardship. Karthick Krishna M. S. serves as Founder & CEO of Heliozeal Corporations Private Limited.",
    editorialPurpose: "Private Limited incorporation ethos, compliance discipline, and long-term vision.",
    image: IMG.office,
    keyFacts: [
      { label: "Founder & CEO", value: "Karthick Krishna M. S." },
      { label: "Company", value: "Heliozeal Corporations Private Limited" },
      { label: "Entity Type", value: "Private Limited company" },
      { label: "Country", value: "India" },
    ],
    sections: [
      {
        heading: "Why Private Limited Governance Matters",
        body: [
          "Establishing Heliozeal Corporations Private Limited as a Private Limited company underscores a commitment to formal institutional structure, clear leadership accountability, and durable enterprise growth in India.",
          "Official registration identifiers (CIN and statutory dates) are reserved exclusively for verified entry by the company's authorized leadership.",
        ],
      },
    ],
    relatedSlugs: ["/", "/heliozeal-private-limited-ceo", "/karthick-krishna-company-founder", "/karthick-krishna-company-profile"],
  },
];

export const SUBPAGES_39 = FORTY_PAGES.filter((p) => p.slug !== "/");

export function getPageBySlug(slug: string): SeoPageEntry | undefined {
  const normalized = slug === "" ? "/" : slug.startsWith("/") ? slug : `/${slug}`;
  return FORTY_PAGES.find((p) => p.slug === normalized);
}
