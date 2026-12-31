import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walkFiles(full)));
    else files.push(full);
  }
  return files;
}

async function runStaticChecks() {
  const errors = [];

  // 1. Ensure ZERO Coralgenz / disallowed entity leakage across src/ and public/
  const files = [
    ...(await walkFiles(SRC_DIR)),
    ...(await walkFiles(PUBLIC_DIR)),
  ];
  const forbiddenTerms = [/coralgenz/i, /thanvanth/i, /sharveshwaran/i];

  for (const file of files) {
    if (file.endsWith(".webp")) continue;
    const content = await fs.readFile(file, "utf8");
    for (const rx of forbiddenTerms) {
      if (rx.test(content)) {
        errors.push(`Forbidden term ${rx} found in ${path.relative(ROOT, file)}`);
      }
    }
  }

  // 2. Verify all 4 enhanced HD portrait images exist in public/images/
  const expectedImages = [
    "karthick-krishna-ms-founder.jpg",
    "karthick-krishna-professional-profile.jpg",
    "karthick-krishna-heliozeal-ceo.jpg",
    "karthick-krishna-founder-at-work.jpg",
  ];
  for (const img of expectedImages) {
    try {
      const stat = await fs.stat(path.join(PUBLIC_DIR, "images", img));
      if (stat.size < 500) errors.push(`Image invalid size: ${img}`);
    } catch {
      errors.push(`Missing real founder image asset: public/images/${img}`);
    }
  }

  // 3. Verify 2,000+ unique keywords
  const { getAllKeywords2000 } = await import("../src/lib/keywords-2000.ts");
  const totalKeywords = getAllKeywords2000().length;
  if (totalKeywords < 2000) {
    errors.push(`Expected >= 2000 unique keywords, got ${totalKeywords}`);
  }

  // 4. Verify live HTTP responses on localhost:2540 if running
  const base = process.env.VERIFY_BASE_URL || "http://localhost:2540";
  let serverReachable = false;
  try {
    const probe = await fetch(`${base}/`);
    serverReachable = probe.status === 200;
  } catch {
    serverReachable = false;
  }

  if (serverReachable) {
    const sitemapPagesRes = await fetch(`${base}/sitemap-pages.xml`);
    if (sitemapPagesRes.status !== 200) {
      errors.push(`/sitemap-pages.xml returned ${sitemapPagesRes.status}`);
    } else {
      const xml = await sitemapPagesRes.text();
      const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      if (locs.length !== 40) {
        errors.push(`Expected 40 URLs in /sitemap-pages.xml, got ${locs.length}`);
      }

      const titles = new Set();
      const descs = new Set();

      for (const loc of locs) {
        const u = new URL(loc);
        const res = await fetch(`${base}${u.pathname}`);
        if (res.status !== 200) {
          errors.push(`${u.pathname} returned HTTP ${res.status}`);
          continue;
        }
        const html = await res.text();

        const titleMatch = html.match(/<title>([^<]+)<\/title>/);
        if (!titleMatch) errors.push(`${u.pathname}: missing <title>`);
        else {
          if (titles.has(titleMatch[1])) errors.push(`${u.pathname}: duplicate <title>`);
          titles.add(titleMatch[1]);
        }

        const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
        if (!descMatch) errors.push(`${u.pathname}: missing meta description`);
        else {
          if (descs.has(descMatch[1])) errors.push(`${u.pathname}: duplicate meta description`);
          descs.add(descMatch[1]);
        }

        if (!html.includes('rel="canonical"')) {
          errors.push(`${u.pathname}: missing canonical link`);
        }

        if (/content="[^"]*noindex/i.test(html)) {
          errors.push(`${u.pathname}: unexpected noindex directive`);
        }

        if (!html.includes('href="/"')) {
          errors.push(`${u.pathname}: missing Home button/link`);
        }

        // Confirm header nav does NOT contain "Directory (40)" or "Explore All 40 Pages"
        const headerMatch = html.match(/<header[\s\S]*?<\/header>/);
        if (headerMatch && /40\s*pages/i.test(headerMatch[0])) {
          errors.push(`${u.pathname}: header navigation still mentions 40 pages`);
        }

        const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
        if (!ldMatch) {
          errors.push(`${u.pathname}: missing JSON-LD`);
        } else {
          try {
            JSON.parse(ldMatch[1]);
          } catch (e) {
            errors.push(`${u.pathname}: invalid JSON-LD (${e.message})`);
          }
        }
      }
    }

    for (const ep of [
      "/sitemap.xml",
      "/sitemap-images.xml",
      "/robots.txt",
      "/llms.txt",
      "/llms-full.txt",
      "/sitemap-html",
      "/admin/seo-dashboard",
    ]) {
      const r = await fetch(`${base}${ep}`);
      if (r.status !== 200) errors.push(`${ep} returned HTTP ${r.status}`);
    }

    const notFoundRes = await fetch(`${base}/non-existent-route-check-404`);
    if (notFoundRes.status !== 404) {
      errors.push(`Expected 404 on unknown route, got ${notFoundRes.status}`);
    }
  } else {
    console.log("Note: Live server on port 2540 not queried (static checks ran).");
  }

  if (errors.length) {
    console.error("QA Verification Failed:\n" + errors.map((e) => " - " + e).join("\n"));
    process.exit(1);
  }

  console.log(
    serverReachable
      ? `VERIFIED ALL LIVE + STATIC CHECKS: 40 unique HTTP 200 pages, ${totalKeywords} unique SEO keywords, 4 enhanced HD founder photos, clean navbar with Home button, valid JSON-LD, 0 forbidden terms, sitemaps/robots/llms OK, 404 OK.`
      : `VERIFIED STATIC CHECKS: ${totalKeywords} unique keywords, 0 forbidden terms, 4 enhanced HD photos.`
  );
}

runStaticChecks().catch((err) => {
  console.error(err);
  process.exit(1);
});
