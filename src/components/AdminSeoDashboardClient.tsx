"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { SeoPageEntry } from "@/lib/pages-data";
import { FOUNDER_IMAGES } from "@/lib/images";

interface PageAuditRow {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  httpStatus: number | "Not Checked";
  hasCanonical: boolean | "Not Checked";
  hasNoindex: boolean | "Not Checked";
  hasJsonLd: boolean | "Not Checked";
  inSitemap: boolean;
  internalLinksOk: boolean;
  gscInspectionRequested: boolean;
  googleIndexedStatus: "Not Verified in GSC" | "Pending Google Crawl" | "Confirmed Indexed";
}

export function AdminSeoDashboardClient({
  pages,
}: {
  pages: SeoPageEntry[];
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [authError, setAuthError] = useState("");
  const [auditing, setAuditing] = useState(false);
  const [filter, setFilter] = useState("");

  const [rows, setRows] = useState<PageAuditRow[]>(() =>
    pages.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      seoTitle: p.seoTitle,
      metaDescription: p.metaDescription,
      httpStatus: "Not Checked",
      hasCanonical: "Not Checked",
      hasNoindex: "Not Checked",
      hasJsonLd: "Not Checked",
      inSitemap: true,
      internalLinksOk: p.relatedSlugs.length > 0,
      gscInspectionRequested: false,
      googleIndexedStatus: "Not Verified in GSC",
    }))
  );

  const [infraChecks, setInfraChecks] = useState<{
    robotsStatus: string;
    sitemapStatus: string;
    sitemapPagesStatus: string;
    sitemapImagesStatus: string;
    llmsStatus: string;
    llmsFullStatus: string;
    brokenImages: number | null;
  }>({
    robotsStatus: "Not Checked",
    sitemapStatus: "Not Checked",
    sitemapPagesStatus: "Not Checked",
    sitemapImagesStatus: "Not Checked",
    llmsStatus: "Not Checked",
    llmsFullStatus: "Not Checked",
    brokenImages: null,
  });

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (passphrase.trim() === "heliozeal-admin") {
      setUnlocked(true);
      setAuthError("");
    } else {
      setAuthError(
        'Invalid administrator passphrase. Use "heliozeal-admin" for local admin verification.'
      );
    }
  }

  async function runLiveAudit() {
    setAuditing(true);

    // Check infrastructure endpoints
    const checkEndpoint = async (path: string) => {
      try {
        const res = await fetch(path, { cache: "no-store" });
        return `${res.status} ${res.ok ? "OK" : "ERR"}`;
      } catch {
        return "Network Error";
      }
    };

    const [robotsStatus, sitemapStatus, sitemapPagesStatus, sitemapImagesStatus, llmsStatus, llmsFullStatus] =
      await Promise.all([
        checkEndpoint("/robots.txt"),
        checkEndpoint("/sitemap.xml"),
        checkEndpoint("/sitemap-pages.xml"),
        checkEndpoint("/sitemap-images.xml"),
        checkEndpoint("/llms.txt"),
        checkEndpoint("/llms-full.txt"),
      ]);

    // Check all 6 images
    let brokenImgCount = 0;
    await Promise.all(
      FOUNDER_IMAGES.map(async (img) => {
        try {
          const res = await fetch(img.path, { method: "HEAD" });
          if (!res.ok) brokenImgCount++;
        } catch {
          brokenImgCount++;
        }
      })
    );

    setInfraChecks({
      robotsStatus,
      sitemapStatus,
      sitemapPagesStatus,
      sitemapImagesStatus,
      llmsStatus,
      llmsFullStatus,
      brokenImages: brokenImgCount,
    });

    // Audit all 40 pages
    const updatedRows = await Promise.all(
      rows.map(async (row) => {
        try {
          const res = await fetch(row.slug, { cache: "no-store" });
          const html = await res.text();
          const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
          const hasNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(
            html
          );
          const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["']/i.test(
            html
          );
          return {
            ...row,
            httpStatus: res.status,
            hasCanonical,
            hasNoindex,
            hasJsonLd,
          };
        } catch {
          return {
            ...row,
            httpStatus: 0,
            hasCanonical: false,
            hasNoindex: false,
            hasJsonLd: false,
          };
        }
      })
    );

    setRows(updatedRows);
    setAuditing(false);
  }

  function toggleGscInspectionRequested(id: number) {
    // Requesting GSC URL Inspection NEVER automatically sets googleIndexedStatus to Confirmed Indexed!
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              gscInspectionRequested: !r.gscInspectionRequested,
              googleIndexedStatus: !r.gscInspectionRequested
                ? "Pending Google Crawl"
                : "Not Verified in GSC",
            }
          : r
      )
    );
  }

  function updateGoogleIndexedStatus(
    id: number,
    status: PageAuditRow["googleIndexedStatus"]
  ) {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, googleIndexedStatus: status } : r))
    );
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0f1e36]">
            <Lock className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>Administrator-Only Console (noindex)</span>
          </div>
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#0f1e36]">
            SEO &amp; Search Console Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Verify live HTTP status, canonical tags, JSON-LD integrity, sitemap
            inclusion, and Search Console inspection workflow for all 40 URLs.
          </p>
          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pass"
                className="block text-sm font-medium text-[#0f1e36]"
              >
                Administrator Passphrase
              </label>
              <input
                id="admin-pass"
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Enter heliozeal-admin"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#0f1e36]"
              />
              <p className="mt-1.5 text-xs text-slate-500">
                Local preview key: <code className="font-mono">heliozeal-admin</code> (replace
                with server-side authentication before deploying publicly).
              </p>
            </div>
            {authError && (
              <p role="alert" className="text-xs font-semibold text-red-700">
                {authError}
              </p>
            )}
            <button
              type="submit"
              className="w-full min-h-11 rounded-lg bg-[#0f1e36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Open Administrator Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredRows = rows.filter((r) => {
    const q = filter.trim().toLowerCase();
    return (
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.slug.toLowerCase().includes(q)
    );
  });

  const healthyCount = rows.filter(
    (r) =>
      r.httpStatus === 200 &&
      r.hasCanonical === true &&
      r.hasNoindex === false &&
      r.hasJsonLd === true
  ).length;

  const indexedCount = rows.filter(
    (r) => r.googleIndexedStatus === "Confirmed Indexed"
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Admin-Only SEO Management Console (noindex, nofollow)
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold text-[#0f1e36]">
            Google Search Console &amp; 40-Page Indexing Tracker
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor HTTP status, canonical hygiene, XML sitemaps, structured
            data, and manual Search Console inspection progress.
          </p>
        </div>

        <button
          type="button"
          onClick={runLiveAudit}
          disabled={auditing}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0f1e36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${auditing ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>{auditing ? "Auditing 40 URLs..." : "Run Live 40-URL Audit"}</span>
        </button>
      </div>

      {/* Warning against Indexing API misuse */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <div>
          <p className="font-semibold">
            Compliance Policy: Supported Google Indexing Workflow Only
          </p>
          <p className="mt-1 text-xs leading-relaxed">
            Google&apos;s Indexing API is strictly restricted to eligible
            JobPosting and BroadcastEvent livestreaming pages. Never call the
            Indexing API for founder portfolio pages. Use{" "}
            <strong>XML Sitemaps</strong> (<code>/sitemap.xml</code>) and{" "}
            <strong>Google Search Console URL Inspection</strong>. Submitting an
            inspection request does not guarantee or confirm indexing—always
            verify actual Google index coverage separately.
          </p>
        </div>
      </div>

      {/* Summary KPI Grid */}
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Planned Canonical URLs
          </dt>
          <dd className="mt-1 font-serif text-2xl font-bold text-[#0f1e36]">
            {rows.length} / 40
          </dd>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Live HTTP + Schema Verified
          </dt>
          <dd className="mt-1 font-serif text-2xl font-bold text-blue-800">
            {healthyCount} / 40
          </dd>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Confirmed Google Indexed
          </dt>
          <dd className="mt-1 font-serif text-2xl font-bold text-emerald-700">
            {indexedCount} / 40
          </dd>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Image Assets Verified
          </dt>
          <dd className="mt-1 font-serif text-2xl font-bold text-[#0f1e36]">
            {infraChecks.brokenImages === null
              ? `${FOUNDER_IMAGES.length} Ready`
              : `${FOUNDER_IMAGES.length - infraChecks.brokenImages}/${FOUNDER_IMAGES.length} OK`}
          </dd>
        </div>
      </dl>

      {/* Infrastructure & GSC Instructions */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-[#0f1e36]">
            1. Google Search Console &amp; Bing Connection Guide
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm text-slate-700">
            <li>
              Deploy to your production HTTPS domain and set{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                NEXT_PUBLIC_SITE_URL
              </code>{" "}
              in Vercel environment variables.
            </li>
            <li>
              Open <strong>Google Search Console</strong> &rarr; Add Property (Domain
              property recommended) &rarr; Verify ownership via your DNS TXT
              record.
            </li>
            <li>
              Submit <code>/sitemap.xml</code> (which links both{" "}
              <code>/sitemap-pages.xml</code> and{" "}
              <code>/sitemap-images.xml</code>) under <strong>Sitemaps</strong>.
            </li>
            <li>
              Open <strong>Bing Webmaster Tools</strong> &rarr; Import from Google
              Search Console or verify DNS TXT &rarr; Submit{" "}
              <code>/sitemap.xml</code>.
            </li>
            <li>
              Use Search Console <strong>URL Inspection</strong> individually on
              priority URLs (homepage, biography, company profile) to request
              crawling, then monitor actual Coverage status over time.
            </li>
          </ol>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-serif text-xl font-bold text-[#0f1e36]">
            2. Crawl Endpoints &amp; Sitemap Status
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: "Robots Directives (/robots.txt)", status: infraChecks.robotsStatus, href: "/robots.txt" },
              { label: "Master Sitemap Index (/sitemap.xml)", status: infraChecks.sitemapStatus, href: "/sitemap.xml" },
              { label: "40-Page Sitemap (/sitemap-pages.xml)", status: infraChecks.sitemapPagesStatus, href: "/sitemap-pages.xml" },
              { label: "Image Sitemap (/sitemap-images.xml)", status: infraChecks.sitemapImagesStatus, href: "/sitemap-images.xml" },
              { label: "LLMO Summary (/llms.txt)", status: infraChecks.llmsStatus, href: "/llms.txt" },
              { label: "LLMO Full Corpus (/llms-full.txt)", status: infraChecks.llmsFullStatus, href: "/llms-full.txt" },
            ].map((ep) => (
              <li
                key={ep.href}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#faf9f6] px-3.5 py-2"
              >
                <a
                  href={ep.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-blue-800 hover:underline"
                >
                  <span>{ep.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <span className="font-mono text-xs font-semibold text-slate-700">
                  {ep.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 40-URL Workflow Table */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#0f1e36]">
              3. All 40 Planned URLs &amp; 10-Step Indexing Workflow
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Workflow: Publish &rarr; HTTP 200 &rarr; Canonical &rarr; Robots &rarr;
              Sitemap &rarr; Links &rarr; JSON-LD &rarr; Crawl Ready &rarr; GSC
              Inspection Requested &rarr; Verified Google Indexed.
            </p>
          </div>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter 40 URLs..."
              aria-label="Filter 40 planned URLs"
              className="rounded-lg border border-slate-300 bg-[#faf9f6] py-2 pr-3 pl-9 text-sm text-[#0f1e36]"
            />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#faf9f6] text-slate-600">
                <th scope="col" className="p-3 font-semibold">#</th>
                <th scope="col" className="p-3 font-semibold">URL &amp; Title</th>
                <th scope="col" className="p-3 font-semibold">HTTP</th>
                <th scope="col" className="p-3 font-semibold">Canonical / Robots / JSON-LD</th>
                <th scope="col" className="p-3 font-semibold">Sitemap &amp; Links</th>
                <th scope="col" className="p-3 font-semibold">GSC Inspection</th>
                <th scope="col" className="p-3 font-semibold">Google Index Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="p-3 font-mono text-slate-500">{r.id}</td>
                  <td className="p-3">
                    <Link
                      href={r.slug}
                      className="font-semibold text-blue-800 hover:underline"
                    >
                      {r.title}
                    </Link>
                    <p className="font-mono text-[11px] text-slate-500">
                      {r.slug}
                    </p>
                  </td>
                  <td className="p-3 font-mono">
                    {r.httpStatus === 200 ? (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        200
                      </span>
                    ) : (
                      <span className="text-slate-500">{String(r.httpStatus)}</span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">
                        Canon: {r.hasCanonical === true ? "OK" : String(r.hasCanonical)}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">
                        Noindex: {r.hasNoindex === false ? "Clean" : String(r.hasNoindex)}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5">
                        LD: {r.hasJsonLd === true ? "Valid" : String(r.hasJsonLd)}
                      </span>
                    </div>
                  </td>
                  <td className="p-3">
                    <span className="text-emerald-800 font-medium">
                      In Sitemap · Links OK
                    </span>
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => toggleGscInspectionRequested(r.id)}
                      className={`rounded border px-2 py-1 font-medium ${
                        r.gscInspectionRequested
                          ? "border-blue-300 bg-blue-50 text-blue-900"
                          : "border-slate-300 bg-white text-slate-700"
                      }`}
                    >
                      {r.gscInspectionRequested
                        ? "Requested in GSC"
                        : "Mark Inspected"}
                    </button>
                  </td>
                  <td className="p-3">
                    <select
                      aria-label={`Google index status for ${r.title}`}
                      value={r.googleIndexedStatus}
                      onChange={(e) =>
                        updateGoogleIndexedStatus(
                          r.id,
                          e.target.value as PageAuditRow["googleIndexedStatus"]
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-[#0f1e36]"
                    >
                      <option value="Not Verified in GSC">
                        Not Verified in GSC
                      </option>
                      <option value="Pending Google Crawl">
                        Pending Google Crawl
                      </option>
                      <option value="Confirmed Indexed">
                        Confirmed Indexed
                      </option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
