import type { Metadata } from "next";
import { FORTY_PAGES } from "@/lib/pages-data";
import { AdminSeoDashboardClient } from "@/components/AdminSeoDashboardClient";

export const metadata: Metadata = {
  title: "Administrator SEO & Search Console Dashboard | Heliozeal Corporations",
  description:
    "Private administrator console for monitoring Google Search Console indexing, sitemaps, canonical health, and metadata across all 40 pages.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminSeoDashboardPage() {
  return <AdminSeoDashboardClient pages={FORTY_PAGES} />;
}
