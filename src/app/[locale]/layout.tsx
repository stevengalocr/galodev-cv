import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { HOME_SEO, pageMetadata } from "@/lib/seo";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { AuroraBackground } from "@/components/motion/AuroraBackground";
import { CursorGlow } from "@/components/motion/CursorGlow";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata({ locale, ...HOME_SEO[locale] }) : {};
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={fontVariables}>
      <body className="bg-bg font-sans text-text antialiased">
        <SmoothScroll>
          <AuroraBackground />
          <CursorGlow />
          <ScrollProgress />
          <Nav locale={locale} dict={dict} />
          <main id="content" className="relative">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </SmoothScroll>
      </body>
    </html>
  );
}
