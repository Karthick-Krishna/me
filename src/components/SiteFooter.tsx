import Link from "next/link";
import { Home } from "lucide-react";
import { BackToTopButton } from "./InteractivePanels";
import { COMPANY_IDENTITY, FOUNDER_IDENTITY } from "@/lib/identity";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-base font-bold text-slate-900">
              {FOUNDER_IDENTITY.canonicalName}
            </p>
            <p className="mt-1 text-sm font-medium text-blue-700">
              {FOUNDER_IDENTITY.designation} · {COMPANY_IDENTITY.legalName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Official independent executive portfolio and reference publication
              for {FOUNDER_IDENTITY.canonicalName} in {FOUNDER_IDENTITY.country}.
              Not affiliated with or endorsed by Wikipedia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Profile
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/" className="inline-flex items-center gap-1.5 font-medium text-slate-900 hover:text-blue-700">
                    <Home className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Home</span>
                  </Link>
                </li>
                <li><Link href="/karthick-krishna-biography" className="text-slate-600 hover:text-blue-700">Biography</Link></li>
                <li><Link href="/karthick-krishna-founder-and-ceo" className="text-slate-600 hover:text-blue-700">Founder &amp; CEO</Link></li>
                <li><Link href="/karthick-krishna-professional-profile" className="text-slate-600 hover:text-blue-700">Professional Profile</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Company
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link href="/karthick-krishna-heliozeal-corporations" className="text-slate-600 hover:text-blue-700">Heliozeal Corporations</Link></li>
                <li><Link href="/heliozeal-corporations-ceo" className="text-slate-600 hover:text-blue-700">Heliozeal CEO</Link></li>
                <li><Link href="/heliozeal-corporations-founder" className="text-slate-600 hover:text-blue-700">Heliozeal Founder</Link></li>
                <li><Link href="/karthick-krishna-leadership-profile" className="text-slate-600 hover:text-blue-700">Leadership</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Discovery
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a href="/sitemap.xml" className="text-slate-600 hover:text-blue-700">XML Sitemap</a></li>
                <li><a href="/sitemap-images.xml" className="text-slate-600 hover:text-blue-700">Image Sitemap</a></li>
                <li><a href="/llms.txt" className="text-slate-600 hover:text-blue-700">llms.txt</a></li>
                <li><Link href="/sitemap-html" className="text-slate-600 hover:text-blue-700">HTML Index</Link></li>
                <li><Link href="/admin/seo-dashboard" className="font-medium text-blue-700 hover:underline">SEO Console</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>&copy; 2026 {FOUNDER_IDENTITY.canonicalName} · {COMPANY_IDENTITY.legalName}</p>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
