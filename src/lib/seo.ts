import type { Metadata } from "next";
import type { ProjectSlug } from "@/content/work/types";
import { SOCIAL_ACCOUNTS } from "@/content/social";
import { locales, type Bilingual, type Locale } from "@/lib/i18n/config";
import { CONTACT, PERSON } from "@/lib/site";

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

/** What Google shows under each project. The tagline alone was too short to say what the product does. */
export const PROJECT_SEO: Record<ProjectSlug, Bilingual> = {
  datfud: {
    es: "Datafud, el menú digital con QR y NFC que construí para restaurantes: pedidos desde la mesa, panel del local, arquitectura y seguridad por dentro.",
    en: "Datafud, the QR and NFC digital menu I built for restaurants: table ordering, the venue's panel, and the architecture and security behind it.",
  },
  seltter: {
    es: "Seltter, las tarjetas de sellos digitales que construí para negocios locales: editor, panel, estación de sellos y cómo está hecho por dentro.",
    en: "Seltter, the digital stamp cards I built for local businesses: card editor, panel, stamping station, and how it works under the hood.",
  },
  bilbildin: {
    es: "BilBildin, la plataforma que construí para tiendas en línea: catálogo, pedidos, fotos, publicaciones y bots con IA, con un solo motor para muchas tiendas.",
    en: "BilBildin, the platform I built for online stores: catalog, orders, photos, posts and AI bots, with a single engine behind many stores.",
  },
  tuanis3d: {
    es: "Tuanis3D, mi taller de impresión 3D en Costa Rica: cinco tiendas propias, cotización sin cuenta y un panel que calcula el costo real de cada pieza.",
    en: "Tuanis3D, my 3D-printing workshop in Costa Rica: five stores of its own, quotes without an account and a panel that computes each piece's real cost.",
  },
};

/** Who is behind the site, for Google: one person and one website, the same on every page. */
export function siteJsonLd(base: string, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${base}/#steven`,
        name: "Steven Galo",
        alternateName: PERSON.brand,
        url: `${base}/${locale}`,
        image: `${base}${PERSON.portrait}`,
        jobTitle: locale === "es" ? "Ingeniero full-stack" : "Full-stack engineer",
        homeLocation: { "@type": "Country", name: "Costa Rica" },
        sameAs: [CONTACT.linkedin, ...SOCIAL_ACCOUNTS.map((a) => a.url)],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: PERSON.brand,
        url: base,
        inLanguage: [...locales],
        publisher: { "@id": `${base}/#steven` },
      },
    ],
  };
}
