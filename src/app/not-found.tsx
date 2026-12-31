import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-blue-800">
        HTTP 404 · Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-bold text-[#0f1e36]">
        The requested record was not found.
      </h1>
      <p className="mt-4 text-base text-slate-600">
        The URL you visited does not match one of the 40 verified authority pages
        for Karthick Krishna M. S. and Heliozeal Corporations Private Limited.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg bg-[#0f1e36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Return to Homepage
        </Link>
        <Link
          href="/sitemap-html"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f1e36] hover:border-blue-700"
        >
          Browse All 40 Pages
        </Link>
      </div>
    </div>
  );
}
