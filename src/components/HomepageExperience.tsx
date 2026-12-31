import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import {
  COMPANY_IDENTITY,
  FOUNDER_IDENTITY,
  SITE_CONFIG,
  VERIFIED_MILESTONES,
} from "@/lib/identity";
import { FOUNDER_IMAGES } from "@/lib/images";
import { getKeywordsSliceForPage } from "@/lib/keywords-2000";
import { ExecutiveChart } from "./ExecutiveCharts";
import { FounderGallery } from "./FounderGallery";
import { ContactInterface, FaqAccordion } from "./InteractivePanels";

export function HomepageExperience() {
  const heroPortrait = FOUNDER_IMAGES[0];
  const topicTags = getKeywordsSliceForPage(1, 12);

  return (
    <div className="bg-white text-slate-900">
      {/* Clean, spacious Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50/70 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-blue-700">
              {FOUNDER_IDENTITY.designation} · {COMPANY_IDENTITY.legalName}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {FOUNDER_IDENTITY.canonicalName}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {FOUNDER_IDENTITY.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/karthick-krishna-biography"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <span>Read Biography</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/karthick-krishna-heliozeal-corporations"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                <Building2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Heliozeal Corporations</span>
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
              <div>
                <dt className="text-xs font-medium text-slate-500">Title</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">Founder &amp; CEO</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Company</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">Heliozeal Pvt. Ltd.</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Legal Form</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">Private Limited</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Country</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">India</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                <img
                  src={heroPortrait.path}
                  alt={heroPortrait.alt}
                  width={heroPortrait.width}
                  height={heroPortrait.height}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
                {heroPortrait.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Clean Biography & Fact Overview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold text-slate-900">
              Executive Overview
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              <strong>Karthick Krishna M. S.</strong> is an Indian business
              executive and entrepreneur serving as Founder &amp; CEO of{" "}
              <strong>{COMPANY_IDENTITY.legalName}</strong>. His focus centers on
              Private Limited corporate governance, business management, and
              software and technology initiatives in India.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Known across official directories as <em>Karthick Krishna M S</em>,{" "}
              <em>Karthick Krishna MS</em>, and <em>M. S. Karthick Krishna</em>,
              this independent portfolio presents his verified biographical and
              corporate record without fabricated metrics or unverified claims.
            </p>
            <div className="pt-2">
              <ExecutiveChart kind="entity-graph" />
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Verified Profile Summary
              </h3>
              <dl className="mt-4 divide-y divide-slate-200/80 text-sm">
                <div className="py-3 first:pt-0">
                  <dt className="text-xs text-slate-500">Full Name</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{FOUNDER_IDENTITY.canonicalName}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-slate-500">Designation</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{FOUNDER_IDENTITY.roleTitle}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-slate-500">Company</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{COMPANY_IDENTITY.legalName}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-slate-500">Industry Focus</dt>
                  <dd className="mt-0.5 text-slate-700">{FOUNDER_IDENTITY.industry}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-slate-500">Corporate CIN</dt>
                  <dd className="mt-0.5 text-xs text-slate-500">{FOUNDER_IDENTITY.verificationPlaceholders.cin}</dd>
                </div>
                <div className="py-3 last:pb-0">
                  <dt className="text-xs text-slate-500">Updated</dt>
                  <dd className="mt-0.5 text-slate-700">{SITE_CONFIG.lastUpdated}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Company Identity & Governance */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Corporate Association
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">
                {COMPANY_IDENTITY.legalName}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {COMPANY_IDENTITY.overview}
              </p>
              <ul className="mt-6 space-y-3">
                {COMPANY_IDENTITY.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <ExecutiveChart kind="leadership-bars" />
              <ExecutiveChart kind="dual-mandate" />
            </div>
          </div>
        </div>
      </section>

      {/* Clean Gallery of All 4 Portraits */}
      <section id="gallery" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Official Portraits
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">
            Image Gallery
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            High-resolution executive portraits of Karthick Krishna M. S.
          </p>
        </div>
        <FounderGallery />
      </section>

      {/* Clean Milestones */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Verified Milestones
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {VERIFIED_MILESTONES.map((m) => (
              <article key={m.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold text-blue-700">{m.phase}</p>
                <h3 className="mt-1.5 text-base font-semibold text-slate-900">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.description}</p>
                <p className="mt-3 text-xs font-medium text-slate-500">{m.status}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Q&A + Topic Tags */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 mb-8 text-sm text-slate-600">
            Clear answers about Karthick Krishna M. S. and Heliozeal Corporations Private Limited.
          </p>
          <FaqAccordion />

          <div className="mt-10 border-t border-slate-200 pt-8">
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
      </section>

      {/* Clean Contact */}
      <section id="contact" className="border-t border-slate-200/80 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="font-serif text-3xl font-bold text-slate-900">
              Contact
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Send a formal inquiry regarding Karthick Krishna M. S. or Heliozeal Corporations Private Limited.
            </p>
          </div>
          <ContactInterface />
        </div>
      </section>
    </div>
  );
}
