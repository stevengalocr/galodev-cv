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

/** The most-watched reel clips, each with its real view count. */
export const VIRAL_REELS: ViralReel[] = [
  { slug: "gota", account: "@galodevcr", hook: "Tu celular empezó con una gota de estaño", views: 3095, url: "https://www.instagram.com/reel/DfnvIe-gcDF/" },
  { slug: "bostezo", account: "@iadatos", hook: "Intenta no bostezar mientras ves esto", views: 2586, url: "https://www.instagram.com/reel/Df2V07FlEC7/" },
  { slug: "patrulla", account: "@galogta6", hook: "¿El patrullero de GTA 5 volvió en GTA 6?", views: 1767, url: "https://www.instagram.com/reel/DgK1PTeB2FW/" },
  { slug: "serpiente", account: "@galogta6", hook: "Una serpiente gigante en el maletero", views: 1648, url: "https://www.instagram.com/reel/DgD3RoNvCtG/" },
  { slug: "penal", account: "@iadatos", hook: "¿En un penal te tiras o te quedas quieto?", views: 1547, url: "https://www.instagram.com/reel/Df68B7zDU3u/" },
  { slug: "outlook", account: "@galodevcr", hook: "Outlook se cayó casi 18 horas", views: 1498, url: "https://www.instagram.com/reel/DfsgDWpjY7R/" },
  { slug: "alien", account: "@galogta6", hook: "Un alien congelado bajo un puente", views: 1489, url: "https://www.instagram.com/reel/DgkV7QxPTt8/" },
  { slug: "ojo", account: "@iadatos", hook: "Uno de tus ojos manda sobre el otro", views: 1432, url: "https://www.instagram.com/reel/Dg7qGLHP1aQ/" },
  { slug: "starship", account: "@galodevcr", hook: "Volvió del espacio y la agarraron en el aire", views: 1339, url: "https://www.instagram.com/reel/DfxyeXTjMS1/" },
];

/** "35,8 mil" / "35.8k" — compact, locale-aware. */
export function compactNumber(n: number, locale: "es" | "en"): string {
  const group = (x: number) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, locale === "es" ? "." : ",");
  if (n < 10000) return group(Math.round(n));
  const k = n / 1000;
  const rounded = Math.round(k * 10) / 10;
  const txt = locale === "es" ? String(rounded).replace(".", ",") : String(rounded);
  return locale === "es" ? `${txt} mil` : `${txt}k`;
}
