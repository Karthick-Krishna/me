import { COMPANY_IDENTITY, FOUNDER_IDENTITY } from "@/lib/identity";
import { getAllKeywords2000 } from "@/lib/keywords-2000";

export type ChartKind =
  | "entity-graph"
  | "leadership-bars"
  | "dual-mandate"
  | "governance-flow"
  | "seo-coverage"
  | "verification-ledger";

export function ExecutiveChart({ kind }: { kind: ChartKind }) {
  if (kind === "entity-graph") {
    return (
      <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Identity Structure
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          Founder &amp; Company Relationship
        </h3>
        <div className="mt-5 overflow-x-auto">
          <svg
            viewBox="0 0 720 180"
            className="h-auto w-full min-w-[520px]"
            role="img"
            aria-label="Diagram connecting Karthick Krishna M. S. as Founder and CEO to Heliozeal Corporations Private Limited"
          >
            <rect width="720" height="180" rx="14" fill="#f8fafc" />
            <path d="M224 90 L286 90 M434 90 L496 90" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
            <rect x="24" y="42" width="200" height="96" rx="12" fill="#0f172a" />
            <text x="124" y="78" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="700">
              FOUNDER &amp; CEO
            </text>
            <text x="124" y="102" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
              {FOUNDER_IDENTITY.canonicalName}
            </text>
            <text x="124" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="11">
              India
            </text>

            <rect x="286" y="54" width="148" height="72" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="360" y="86" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700">
              Executive Mandate
            </text>
            <text x="360" y="106" textAnchor="middle" fill="#475569" fontSize="11">
              Governance &amp; Tech
            </text>

            <rect x="496" y="42" width="200" height="96" rx="12" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
            <text x="596" y="74" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">
              PRIVATE LIMITED
            </text>
            <text x="596" y="96" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">
              Heliozeal Corporations
            </text>
            <text x="596" y="114" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="600">
              Private Limited
            </text>
          </svg>
        </div>
      </figure>
    );
  }

  if (kind === "leadership-bars") {
    const items = [
      { label: "Corporate Governance & Private Limited Accountability", pct: 95 },
      { label: "Software & Technology Systems Direction", pct: 90 },
      { label: "Executive Business Management", pct: 92 },
      { label: "Primary-Source Factual Reporting", pct: 100 },
    ];
    return (
      <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Leadership Focus
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          Executive &amp; Operational Priorities
        </h3>
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div key={item.label}>
              <div className="mb-1.5 flex justify-between gap-2 text-sm">
                <span className="font-medium text-slate-800">{item.label}</span>
                <span className="text-xs font-semibold text-slate-500">Core Priority</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (kind === "dual-mandate") {
    return (
      <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Executive Structure
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          Founder &amp; CEO Responsibilities
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-5">
            <h4 className="text-sm font-semibold text-slate-900">Founder Role</h4>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
              <li>• Institutional charter &amp; corporate identity</li>
              <li>• Long-term enterprise vision</li>
              <li>• Ethical governance standards</li>
            </ul>
          </div>
          <div className="rounded-xl bg-blue-50/70 p-5">
            <h4 className="text-sm font-semibold text-slate-900">CEO Role</h4>
            <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
              <li>• Day-to-day company management</li>
              <li>• Software &amp; technology direction</li>
              <li>• Private Limited accountability</li>
            </ul>
          </div>
        </div>
      </figure>
    );
  }

  if (kind === "governance-flow") {
    const steps = [
      { n: "01", title: "Private Limited Charter", desc: "Companies Act, 2013 governance foundation." },
      { n: "02", title: "Executive Oversight", desc: "Unified Founder & CEO stewardship." },
      { n: "03", title: "Technology Direction", desc: "Structured software & systems engineering." },
      { n: "04", title: "Verified Record", desc: "Factual transparency with clear placeholders." },
    ];
    return (
      <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Governance Spine
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          {COMPANY_IDENTITY.legalName} — Operating Framework
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <span className="text-xs font-bold text-blue-700">{s.n}</span>
              <h4 className="mt-1 text-sm font-semibold text-slate-900">{s.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (kind === "seo-coverage") {
    const totalKw = getAllKeywords2000().length;
    const bars = [
      { label: "Heliozeal Entity Pages", count: 12 },
      { label: "Name Format Variations", count: 8 },
      { label: "Founder & CEO Mandates", count: 7 },
      { label: "Biography & Profiles", count: 7 },
      { label: "Governance & Leadership", count: 6 },
    ];
    return (
      <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Digital Authority Architecture
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          40 Pages · {totalKw.toLocaleString()} Indexed Search Terms
        </h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-5">
          {bars.map((b) => (
            <div key={b.label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-2xl font-bold text-slate-900">{b.count}</p>
              <p className="mt-1 text-xs text-slate-600">{b.label}</p>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  const rows = [
    { item: `Name: ${FOUNDER_IDENTITY.canonicalName}`, status: "Verified", ok: true },
    { item: `Role: ${FOUNDER_IDENTITY.designation}`, status: "Verified", ok: true },
    { item: `Company: ${COMPANY_IDENTITY.legalName}`, status: "Verified", ok: true },
    { item: "Jurisdiction: India (Private Limited)", status: "Verified", ok: true },
    { item: "MCA CIN & Registration Date", status: "Placeholder", ok: false },
    { item: "External Profiles (LinkedIn / GitHub)", status: "Placeholder", ok: false },
  ];
  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
        Factual Verification
      </p>
      <h3 className="mt-1 text-lg font-semibold text-slate-900">
        Verified Facts vs. Pending Placeholders
      </h3>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {rows.map((r) => (
          <li
            key={r.item}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs"
          >
            <span className="font-medium text-slate-800">{r.item}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-semibold ${
                r.ok ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"
              }`}
            >
              {r.status}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
