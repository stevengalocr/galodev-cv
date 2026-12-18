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
  views: number;
  url: string;
}

/**
 * "Página que todo programador debería de conocer": the series that built the
 * community, filmed by me. Every clip is cut to the seconds the title is on
 * screen. Instagram API views, cut of 18 Dec 2026, most watched first.
 */
export const VIRAL_REELS: ViralReel[] = [
  { slug: "pagina-1", views: 238938, url: "https://www.instagram.com/reel/C91LCVDgVzT/" },
  { slug: "pagina-2", views: 113288, url: "https://www.instagram.com/reel/DASGFtLg7Ka/" },
  { slug: "pagina-3", views: 48534, url: "https://www.instagram.com/reel/C9lksNOgKZK/" },
  { slug: "pagina-4", views: 41454, url: "https://www.instagram.com/reel/DFRXOb1tctF/" },
  { slug: "pagina-5", views: 22271, url: "https://www.instagram.com/reel/DAkHYp-AVy2/" },
  { slug: "pagina-6", views: 21127, url: "https://www.instagram.com/reel/C9Gp8H2squT/" },
  { slug: "pagina-7", views: 17875, url: "https://www.instagram.com/reel/C-HEWp7gjzQ/" },
  { slug: "pagina-8", views: 17553, url: "https://www.instagram.com/reel/DCk6KOkARSd/" },
  { slug: "pagina-9", views: 15759, url: "https://www.instagram.com/reel/C9L8oy0gzJ3/" },
  { slug: "pagina-10", views: 12914, url: "https://www.instagram.com/reel/DDRC6YkgzuU/" },
  { slug: "pagina-11", views: 10989, url: "https://www.instagram.com/reel/C9TduvrAV5l/" },
  { slug: "pagina-12", views: 9454, url: "https://www.instagram.com/reel/C9qtnU1A3YN/" },
  { slug: "pagina-13", views: 9301, url: "https://www.instagram.com/reel/DAmt8C5gdk0/" },
  { slug: "pagina-14", views: 9037, url: "https://www.instagram.com/reel/DDScRiMRv67/" },
  { slug: "pagina-15", views: 8435, url: "https://www.instagram.com/reel/C9ta-3WA1TG/" },
  { slug: "pagina-16", views: 8341, url: "https://www.instagram.com/reel/DCQRQGTNAGZ/" },
  { slug: "pagina-17", views: 8216, url: "https://www.instagram.com/reel/DFeH2McgJGp/" },
  { slug: "pagina-18", views: 7996, url: "https://www.instagram.com/reel/DCvVpfyAF6U/" },
  { slug: "pagina-19", views: 6894, url: "https://www.instagram.com/reel/C-RUT92g_KE/" },
  { slug: "pagina-20", views: 6780, url: "https://www.instagram.com/reel/DDGTBR8gl1v/" },
  { slug: "pagina-21", views: 6203, url: "https://www.instagram.com/reel/DDN4UZUAGUc/" },
  { slug: "pagina-22", views: 4829, url: "https://www.instagram.com/reel/DC8BIZZArPL/" },
  { slug: "pagina-23", views: 4715, url: "https://www.instagram.com/reel/DFJugJvt1r_/" },
  { slug: "pagina-24", views: 4312, url: "https://www.instagram.com/reel/DCsmIUgArWg/" },
  { slug: "pagina-25", views: 4199, url: "https://www.instagram.com/reel/DDBZHZMgwh4/" },
  { slug: "pagina-26", views: 4065, url: "https://www.instagram.com/reel/C9jBfOTgIyE/" },
  { slug: "pagina-27", views: 4010, url: "https://www.instagram.com/reel/C9IC0u3x0H6/" },
  { slug: "pagina-28", views: 3964, url: "https://www.instagram.com/reel/C-B736BgLMm/" },
  { slug: "pagina-29", views: 3621, url: "https://www.instagram.com/reel/DC5dN93grRW/" },
  { slug: "pagina-30", views: 3582, url: "https://www.instagram.com/reel/DC_AK7SAn7H/" },
  { slug: "pagina-31", views: 3212, url: "https://www.instagram.com/reel/DCx0jxxA2Ro/" },
  { slug: "pagina-32", views: 3132, url: "https://www.instagram.com/reel/DDavqrwAASV/" },
  { slug: "pagina-33", views: 3088, url: "https://www.instagram.com/reel/DC28GWrAxxm/" },
  { slug: "pagina-34", views: 3036, url: "https://www.instagram.com/reel/C93mKcgAQoJ/" },
  { slug: "pagina-35", views: 2768, url: "https://www.instagram.com/reel/DDgDvZZgZ83/" },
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
