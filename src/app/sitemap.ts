import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { PROJECT_SLUGS } from "@/content/work";

/** Last content change. Set by hand: a date that is always "today" stops meaning anything to Google. */
const UPDATED = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = ["", "/about", "/contact", ...PROJECT_SLUGS.map((s) => `/work/${s}`)];

  return locales.flatMap((locale) =>
    paths.map((p) => ({
      url: `${base}/${locale}${p}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}${p}`])) },
    })),
  );
}
