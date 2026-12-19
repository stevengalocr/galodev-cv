import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Decorative } from "@/components/motion/Decorative";
import { Starfield } from "@/components/motion/Starfield";
import { HeroCosmos } from "@/components/sections/home/HeroCosmos";
import { SkillsJourney } from "@/components/sections/home/SkillsJourney";
import { ProductShowcase } from "@/components/sections/home/ProductShowcase";
import { BuildLog } from "@/components/sections/home/BuildLog";
import { AboutTeaser } from "@/components/sections/home/AboutTeaser";
import { ContactCTA } from "@/components/sections/home/ContactCTA";
import { Seam, TalkSeam } from "@/components/ui/Seam";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      {/* Deep-space backdrop: paints over the layout aurora on the home only
          (same stacking layer, later in DOM, opaque base). */}
      <Decorative>
        <Starfield />
      </Decorative>
      <HeroCosmos locale={locale} dict={dict} />
      <Seam />
      <SkillsJourney locale={locale} dict={dict} />
      <ProductShowcase locale={locale} dict={dict} />
      <TalkSeam locale={locale} className="mt-14 sm:mt-24" />
      <BuildLog locale={locale} dict={dict} />
      <Seam className="mt-10 sm:mt-16" />
      <AboutTeaser locale={locale} dict={dict} />
      <ContactCTA locale={locale} dict={dict} />
    </>
  );
}
