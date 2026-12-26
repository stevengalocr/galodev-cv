import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Portrait } from "@/components/ui/Portrait";
import { LateBackdrop } from "@/components/motion/Decorative";
import { ProjectsBackdrop } from "@/components/motion/ProjectsBackdrop";
import { SocialLinks } from "./SocialLinks";

const BIO = {
  es: "Soy Steven, ingeniero en sistemas con ~4 años construyendo software: freelance, enterprise (.NET, Go, Angular) y producto propio (Next.js, Supabase). GaloDev es la marca bajo la que diseño y envío.",
  en: "I'm Steven, a systems engineer with ~4 years building software: freelance, enterprise (.NET, Go, Angular) and my own products (Next.js, Supabase). GaloDev is the brand I design and ship under.",
};

export function AboutTeaser({ locale, dict }: { locale: Locale; dict: Dict }) {
  return (
    <section className="relative isolate overflow-hidden px-5 py-14 sm:px-8 sm:py-24">
      {/* everything shipped so far, sliding behind the person who built it */}
      <LateBackdrop>
        <ProjectsBackdrop />
      </LateBackdrop>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_30%_50%,rgba(8,9,15,0.82),rgba(8,9,15,0.45)_70%,rgba(8,9,15,0.2))] [mask-image:linear-gradient(to_bottom,transparent,#000_22%,#000_78%,transparent)]"
      />

      <div className="mx-auto grid max-w-page items-center gap-7 sm:grid-cols-[auto_1fr] sm:gap-14">
        <Reveal>
          <div className="flex items-center gap-4 sm:block">
            <div className="h-24 w-24 shrink-0 sm:h-52 sm:w-52">
              <Portrait ratio="1 / 1" className="h-full" />
            </div>
            <div className="sm:hidden">
              <p className="mono-label">{dict.home.aboutEyebrow}</p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight">Steven Galo</p>
              <p className="font-mono text-xs text-muted">GaloDev · Costa Rica</p>
            </div>
          </div>
        </Reveal>

        <div>
          <p className="mono-label mb-4 hidden sm:block">{dict.home.aboutEyebrow}</p>
          <Reveal>
            <p className="max-w-prose text-balance text-xl font-medium leading-snug sm:text-3xl">
              {BIO[locale]}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SocialLinks locale={locale} />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-6">
              <Button href={`/${locale}/about`} variant="ghost">
                {dict.nav.about}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
