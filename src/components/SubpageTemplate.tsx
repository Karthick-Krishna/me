import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, Home } from "lucide-react";
import {
  AEO_CORE_QUESTIONS,
  COMPANY_IDENTITY,
  FOUNDER_IDENTITY,
  SITE_CONFIG,
} from "@/lib/identity";
import { getKeywordsSliceForPage } from "@/lib/keywords-2000";
import { getPageBySlug, type PageCategory, type SeoPageEntry } from "@/lib/pages-data";
import { ExecutiveChart, type ChartKind } from "./ExecutiveCharts";
import { FounderGallery } from "./FounderGallery";
import { FaqAccordion } from "./InteractivePanels";

function chartForCategory(cat: PageCategory): ChartKind {
  switch (cat) {
    case "Name Variations":
      return "entity-graph";
    case "Founder & CEO":
      return "dual-mandate";
    case "Heliozeal Corporations":
      return "governance-flow";
    case "Leadership & Governance":
      return "leadership-bars";
    default:
      return "entity-graph";
  }
}

export function SubpageTemplate({ page }: { page: SeoPageEntry }) {
  const relatedPages = page.relatedSlugs
    .map((s) => getPageBySlug(s))
    .filter((p): p is SeoPageEntry => Boolean(p));

  const topicTags = getKeywordsSliceForPage(page.id, 12);
  const primaryChart = chartForCategory(page.category);

  return (
    <div className="bg-white text-slate-900">
      {/* Simple Top Bar with Home Button */}
      <div className="border-b border-slate-200/80 bg-slate-50/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-slate-900">
                {page.title}
              </li>
            </ol>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Clean Hero with HD Portrait */}
      <section className="border-b border-slate-200/80">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              {page.eyebrow}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {page.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {page.intro}
            </p>
            <p className="mt-5 text-xs font-medium text-slate-500">
              {FOUNDER_IDENTITY.canonicalName} · {FOUNDER_IDENTITY.designation} ·{" "}
              {COMPANY_IDENTITY.legalName} · Updated {SITE_CONFIG.lastUpdated}
            </p>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                <img
                  src={page.image.path}
                  alt={page.image.alt}
                  width={page.image.width}
                  height={page.image.height}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-600">
                {page.image.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            {page.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                {section.body.map((para) => (
                  <p key={para} className="text-base leading-relaxed text-slate-600">
                    {para}
                  </p>
                ))}
                {section.highlights && (
                  <ul className="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
                    {section.highlights.map((hl) => (
                      <li key={hl}>• {hl}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <ExecutiveChart kind={primaryChart} />
            <ExecutiveChart kind="verification-ledger" />

            <section>
              <h2 className="mb-4 font-serif text-2xl font-bold text-slate-900">
                Key Questions
              </h2>
              <FaqAccordion limit={Math.min(4, AEO_CORE_QUESTIONS.length)} />
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Fact Summary
              </h2>
              <dl className="mt-4 divide-y divide-slate-200/80 text-sm">
                {page.keyFacts.map((fact) => (
                  <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs text-slate-500">{fact.label}</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-semibold text-slate-900">
                Related Pages
              </h2>
              <ul className="mt-3 space-y-2">
                {relatedPages.map((rp) => (
                  <li key={rp.slug}>
                    <Link
                      href={rp.slug}
                      className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
                    >
                      <span>{rp.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Home</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* Clean 4-Portrait Gallery */}
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="mb-6 font-serif text-2xl font-bold text-slate-900">
            Portrait Gallery
          </h2>
          <FounderGallery />
        </section>

        {/* Subtle Topic Tags */}
        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Related Topics
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {topicTags.map((kw) => (
              <li
                key={kw}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {kw}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
