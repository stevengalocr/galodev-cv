import type { Bilingual } from "@/lib/i18n/config";

/**
 * Real audience numbers. Nothing here is estimated:
 * - TikTok @galodev: profile capture of 2 Nov 2026 (35.8k followers, 491.6k likes).
 * - Instagram: the account metrics Reelab pulls from the Instagram API
 *   (cut of 17 Dec 2026), last 25 reels of each account.
 * Update the numbers and the date together.
 */
export const SOCIAL_ASOF = "2026-12-17";

export interface SocialAccount {
  platform: "TikTok" | "Instagram";
  handle: string;
  url: string;
  /** The headline number and what it counts. */
  value: number;
  unit: Bilingual;
  /** Optional second line, e.g. likes. */
  extra?: { value: number; unit: Bilingual };
}

export const SOCIAL_ACCOUNTS: SocialAccount[] = [
  {
    platform: "TikTok",
    handle: "@galodev",
    url: "https://www.tiktok.com/@galodev",
    value: 35800,
    unit: { es: "seguidores", en: "followers" },
    extra: { value: 491600, unit: { es: "me gusta", en: "likes" } },
  },
  {
    platform: "Instagram",
    handle: "@galodevcr",
    url: "https://instagram.com/galodevcr",
    value: 6639,
    unit: { es: "seguidores", en: "followers" },
    extra: { value: 13708, unit: { es: "vistas en 25 reels", en: "views over 25 reels" } },
  },
];

/** The automated channels I built and run with my own content pipeline. */
export const AUTOMATED_VIEWS = {
  /** @galodevcr + @iadatos + @galogta6, last 25 reels each. */
  value: 13708 + 25416 + 12873,
  reels: 75,
};

export interface ViralReel {
  slug: string; // /reels/<slug>.mp4 + .jpg
  account: string;
  hook: string;
  views: number;
  url: string;
}

/**
 * "Página que todo programador debería conocer": the series that built the
 * community, filmed by me. Instagram API views, cut of 18 Dec 2026.
 */
export const VIRAL_REELS: ViralReel[] = [
  { slug: "pagina-1", account: "@galodevcr", hook: "v0.dev", views: 238938, url: "https://www.instagram.com/reel/C91LCVDgVzT/" },
  { slug: "pagina-2", account: "@galodevcr", hook: "Refactoring.guru", views: 113288, url: "https://www.instagram.com/reel/DASGFtLg7Ka/" },
  { slug: "pagina-3", account: "@galodevcr", hook: "Lab.reaal.me", views: 48534, url: "https://www.instagram.com/reel/C9lksNOgKZK/" },
  { slug: "pagina-4", account: "@galodevcr", hook: "Splide", views: 43508, url: "https://www.instagram.com/reel/C9JORkYs0RH/" },
  { slug: "pagina-5", account: "@galodevcr", hook: "HTML Cheat Sheet", views: 41454, url: "https://www.instagram.com/reel/DFRXOb1tctF/" },
  { slug: "pagina-6", account: "@galodevcr", hook: "CSS-Tricks", views: 22271, url: "https://www.instagram.com/reel/DAkHYp-AVy2/" },
  { slug: "pagina-7", account: "@galodevcr", hook: "SQL Practice", views: 21127, url: "https://www.instagram.com/reel/C9Gp8H2squT/" },
  { slug: "pagina-8", account: "@galodevcr", hook: "learn-anything.xyz", views: 17875, url: "https://www.instagram.com/reel/C-HEWp7gjzQ/" },
  { slug: "pagina-9", account: "@galodevcr", hook: "OverAPI", views: 17553, url: "https://www.instagram.com/reel/DCk6KOkARSd/" },
];

/** Total views of the series on the wall. */
export const SERIES_VIEWS = VIRAL_REELS.reduce((sum, r) => sum + r.views, 0);

/** "35,8 mil" / "35.8k" — compact, locale-aware. */
export function compactNumber(n: number, locale: "es" | "en"): string {
  const group = (x: number) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, locale === "es" ? "." : ",");
  if (n < 10000) return group(Math.round(n));
  const k = n / 1000;
  const rounded = Math.round(k * 10) / 10;
  const txt = locale === "es" ? String(rounded).replace(".", ",") : String(rounded);
  return locale === "es" ? `${txt} mil` : `${txt}k`;
}
