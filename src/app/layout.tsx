import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Titles, descriptions and share images are set per page and language: see lib/seo.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "GaloDev",
  // Name under the icon when the site is saved to the home screen.
  appleWebApp: { title: "GaloDev", statusBarStyle: "black" },
  title: "Steven Galo | GaloDev",
};

export const viewport: Viewport = { themeColor: "#08090f", colorScheme: "dark" };

/** <html> lives in [locale]/layout, the one that knows the language of the page. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
