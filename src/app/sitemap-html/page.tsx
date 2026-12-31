import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY_IDENTITY, FOUNDER_IDENTITY } from "@/lib/identity";
import { FOUNDER_IMAGES } from "@/lib/images";
import { FORTY_PAGES, type PageCategory } from "@/lib/pages-data";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "HTML Sitemap — All 40 Pages | Karthick Krishna M. S.",
  description:
    "Human-readable directory of all 40 canonical authority pages for Karthick Krishna M. S., Founder & CEO of Heliozeal Corporations Private Limited.",
  alternates: {
    canonical: absoluteUrl("/sitemap-html"),
  },
};

const CATEGORIES: PageCategory[] = [
  "Core Identity",
  "Name Variations",
  "Founder & CEO",
  "Biography & Profile",
  "Heliozeal Corporations",
  "Leadership & Governance",
];

export default function HtmlSitemapPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-800">
          Visitor Directory
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0f1e36]">
          Complete 40-Page Authority Sitemap
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600">
          All {FORTY_PAGES.length} individually authored, server-rendered
          canonical pages for{" "}
          <strong>{FOUNDER_IDENTITY.canonicalName}</strong>, Founder &amp; CEO
          of <strong>{COMPANY_IDENTITY.legalName}</strong>.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {CATEGORIES.map((cat) => {
          const items = FORTY_PAGES.filter((p) => p.category === cat);
          return (
            <section
              key={cat}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <h2 className="font-serif text-xl font-bold text-[#0f1e36]">
                {cat}{" "}
                <span className="text-sm font-normal text-slate-500">
                  ({items.length})
                </span>
              </h2>
              <ol className="mt-4 space-y-3">
                {items.map((p) => (
                  <li
                    key={p.slug}
                    className="border-b border-slate-100 pb-2.5 last:border-0 last:pb-0"
                  >
                    <Link
                      href={p.slug}
                      className="text-sm font-semibold text-blue-800 hover:underline"
                    >
                      {p.id}. {p.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {p.editorialPurpose}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="font-serif text-xl font-bold text-[#0f1e36]">
          Indexed Founder &amp; Corporate Images ({FOUNDER_IMAGES.length})
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FOUNDER_IMAGES.map((img) => (
            <li
              key={img.id}
              className="rounded-xl border border-slate-200 bg-[#faf9f6] p-3.5 text-xs"
            >
              <p className="font-semibold text-[#0f1e36]">{img.title}</p>
              <p className="mt-1 font-mono text-[11px] text-blue-800">
                {img.path}
              </p>
              <p className="mt-1 text-slate-600">
                {img.width}&times;{img.height} WebP
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
