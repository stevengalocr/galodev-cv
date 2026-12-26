import type { Bilingual } from "@/lib/i18n/config";

/**
 * Real audience numbers. Nothing here is estimated:
 * - TikTok @galodev: public profile, read video by video on 25 Dec 2026
 *   (284 videos; views added from the figure TikTok shows on each one).
 * - Instagram @galodevcr: followers from the Instagram API (cut of 17 Dec 2026).
 * Views always come from TikTok: that is where the videos went viral.
 * Update the numbers and the dates together.
 */
export const SOCIAL_ASOF = { tiktok: "2026-12-25", instagram: "2026-12-17" };

export const TIKTOK = { views: 5223062, videos: 284, followers: 35600, likes: 492300 };

export interface TopVideo {
  title: Bilingual;
  views: number;
  url: string;
}

/** The most watched TikToks of the account, most watched first. */
export const TOP_TIKTOKS: TopVideo[] = [
  { title: { es: "Páginas para programador", en: "Sites for programmers" }, views: 802200, url: "https://www.tiktok.com/@galodev/video/7215039108052225285" },
  { title: { es: "Páginas de IA", en: "AI sites" }, views: 626500, url: "https://www.tiktok.com/@galodev/video/7250287740745534725" },
  { title: { es: "Página de práctica", en: "Practice site" }, views: 392000, url: "https://www.tiktok.com/@galodev/video/7174242297066966278" },
  { title: { es: "Comandos de programación", en: "Programming shortcuts" }, views: 341900, url: "https://www.tiktok.com/@galodev/video/7160090744940662022" },
];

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
    value: TIKTOK.views,
    unit: { es: "vistas", en: "views" },
    extra: { value: TIKTOK.followers, unit: { es: "seguidores", en: "followers" } },
  },
  {
    platform: "Instagram",
    handle: "@galodevcr",
    url: "https://instagram.com/galodevcr",
    value: 6639,
    unit: { es: "seguidores", en: "followers" },
  },
];

/** The automated channels I built and run with my own content pipeline (last 25 reels of each). */
export const AUTOMATED = { reels: 75, channels: 3 };

export interface ViralReel {
  slug: string; // /reels/<slug>.mp4 + .jpg
  /** TikTok views. Missing when the clip was only posted on Instagram. */
  views?: number;
  url: string;
}

/**
 * "Página que todo programador debería de conocer": the series that built the
 * community, filmed by me. Every clip is cut to the seconds the title is on
 * screen. Views are the ones TikTok @galodev shows for that same video (25 Dec
 * 2026), matched by posting time or by its cover. Most watched first.
 */
export const VIRAL_REELS: ViralReel[] = [
  { slug: "pagina-1", views: 203900, url: "https://www.tiktok.com/@galodev/video/7383535673766071557" },
  { slug: "pagina-8", views: 183600, url: "https://www.tiktok.com/@galodev/video/7439183258358713655" },
  { slug: "pagina-3", views: 40800, url: "https://www.tiktok.com/@galodev/video/7389090522805161221" },
  { slug: "pagina-2", views: 35100, url: "https://www.tiktok.com/@galodev/video/7418026623603182854" },
  { slug: "pagina-27", views: 18400, url: "https://www.tiktok.com/@galodev/video/7372014597252943109" },
  { slug: "pagina-14", views: 17700, url: "https://www.tiktok.com/@galodev/video/7445746095013039366" },
  { slug: "pagina-9", views: 17100, url: "https://www.tiktok.com/@galodev/video/7368673125694885126" },
  { slug: "pagina-26", views: 16900, url: "https://www.tiktok.com/@galodev/video/7382772912148761861" },
  { slug: "pagina-17", views: 15500, url: "https://www.tiktok.com/@galodev/video/7465875476960103686" },
  { slug: "pagina-6", views: 15100, url: "https://www.tiktok.com/@galodev/video/7366821346908704005" },
  { slug: "pagina-12", views: 14700, url: "https://www.tiktok.com/@galodev/video/7388358415577402630" },
  { slug: "pagina-21", views: 14100, url: "https://www.tiktok.com/@galodev/video/7445089484191976759" },
  { slug: "pagina-4", views: 13700, url: "https://www.tiktok.com/@galodev/video/7464036135506038021" },
  { slug: "pagina-15", views: 10000, url: "https://www.tiktok.com/@galodev/video/7388663213992267013" },
  { slug: "pagina-24", views: 5850, url: "https://www.tiktok.com/@galodev/video/7440292456618396984" },
  { slug: "pagina-18", views: 5765, url: "https://www.tiktok.com/@galodev/video/7440687457491815735" },
  { slug: "pagina-5", views: 5644, url: "https://www.tiktok.com/@galodev/video/7420622987226926341" },
  { slug: "pagina-33", views: 5136, url: "https://www.tiktok.com/@galodev/video/7441782978918845752" },
  { slug: "pagina-10", views: 5103, url: "https://www.tiktok.com/@galodev/video/7445475752436452613" },
  { slug: "pagina-7", views: 5071, url: "https://www.tiktok.com/@galodev/video/7397987587077442822" },
  { slug: "pagina-29", views: 5032, url: "https://www.tiktok.com/@galodev/video/7442145963831070008" },
  { slug: "pagina-34", views: 4928, url: "https://www.tiktok.com/@galodev/video/7333405554095738118" },
  { slug: "pagina-22", views: 4324, url: "https://www.tiktok.com/@galodev/video/7442515242187246903" },
  { slug: "pagina-20", views: 3714, url: "https://www.tiktok.com/@galodev/video/7443996633513184567" },
  { slug: "pagina-16", views: 3708, url: "https://www.tiktok.com/@galodev/video/7436209057498811703" },
  { slug: "pagina-19", views: 3243, url: "https://www.tiktok.com/@galodev/video/7399461246682156294" },
  { slug: "pagina-13", views: 3012, url: "https://www.tiktok.com/@galodev/video/7420996762241961222" },
  { slug: "pagina-35", views: 2625, url: "https://www.tiktok.com/@galodev/video/7447708156362329349" },
  { slug: "pagina-28", views: 2439, url: "https://www.tiktok.com/@galodev/video/7397250648556735750" },
  { slug: "pagina-31", views: 2325, url: "https://www.tiktok.com/@galodev/video/7441045107047976248" },
  { slug: "pagina-25", views: 2295, url: "https://www.tiktok.com/@galodev/video/7443289600749079864" },
  { slug: "pagina-32", views: 2238, url: "https://www.tiktok.com/@galodev/video/7446943429017373958" },
  { slug: "pagina-30", views: 1567, url: "https://www.tiktok.com/@galodev/video/7442945091045559608" },
  { slug: "pagina-23", views: 773, url: "https://www.tiktok.com/@galodev/video/7462937349920492805" },
  { slug: "pagina-11", url: "https://www.instagram.com/reel/C9TduvrAV5l/" },
];

/** "35,8 mil" / "35.8k" — compact, locale-aware. */
export function compactNumber(n: number, locale: "es" | "en"): string {
  const group = (x: number) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, locale === "es" ? "." : ",");
  if (n < 10000) return group(Math.round(n));
  const million = n >= 1e6;
  const rounded = Math.round((n / (million ? 1e6 : 1000)) * 10) / 10;
  const txt = locale === "es" ? String(rounded).replace(".", ",") : String(rounded);
  if (million) return locale === "es" ? `${txt} M` : `${txt}M`;
  return locale === "es" ? `${txt} mil` : `${txt}k`;
}
