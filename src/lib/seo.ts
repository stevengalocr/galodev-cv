import type { Metadata } from "next";
import { locales, type Bilingual, type Locale } from "@/lib/i18n/config";

/** Everything a tab, a search result and a shared link need, in one place. */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image = `/og/home-${locale}.jpg`,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/es${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "GaloDev",
      locale: locale === "es" ? "es_CR" : "en_US",
      url: `/${locale}${path}`,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const HOME_SEO: Bilingual<{ title: string; description: string }> = {
  es: {
    title: "Steven Galo · Ingeniero full-stack | GaloDev",
    description:
      "Diseño y construyo productos SaaS de extremo a extremo: arquitectura, frontend, backend, base de datos y seguridad. Cuatro productos reales en producción.",
  },
  en: {
    title: "Steven Galo · Full-stack engineer | GaloDev",
    description:
      "I design and build SaaS products end to end: architecture, frontend, backend, database and security. Four real products in production.",
  },
};
