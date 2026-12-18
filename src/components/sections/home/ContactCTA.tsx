import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries";
import { CONTACT, whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/motion/Reveal";
import { Seam } from "@/components/ui/Seam";

/**
 * The close of the page. It does not end on a hard edge: a line of light opens
 * it, and a slow aurora rises from the bottom and dissolves into the stars
 * above. Three doors, quietest last: WhatsApp, email, the form.
 */
export function ContactCTA({ locale, dict }: { locale: Locale; dict: Dict }) {
  const es = locale === "es";
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-6 sm:pb-28 sm:pt-10">
      {/* aurora: rises from the bottom, fades out before the top edge */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_40%,#000_62%,transparent)]"
        style={{
          background:
            "radial-gradient(70% 45% at 20% 70%, rgba(79,93,255,0.3), transparent 70%), radial-gradient(55% 40% at 85% 72%, rgba(240,180,90,0.16), transparent 70%), radial-gradient(40% 30% at 55% 66%, rgba(69,196,214,0.14), transparent 70%)",
        }}
      />

      <Seam label={es ? "Hablemos" : "Let's talk"} />

      <div className="mx-auto mt-12 max-w-page px-5 sm:mt-20 sm:px-8">
        <Reveal>
          <p className="mono-label mb-5">{dict.home.contactLead}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-tighter sm:text-7xl md:text-8xl">
            {dict.home.contactTitle}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-lg text-pretty text-base text-muted sm:text-lg">
            {es
              ? "Un producto, una tienda, una automatización o una idea a medio camino: cuéntamela y la vemos juntos."
              : "A product, a store, an automation or a half-baked idea: tell me about it and we'll look at it together."}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={whatsappLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="press group inline-flex items-center justify-between gap-4 rounded-full bg-text py-2 pl-6 pr-2 text-bg transition-transform duration-200 sm:justify-start"
            >
              <span className="flex flex-col leading-tight">
                <span className="text-[0.95rem] font-semibold">{es ? "Escribir por WhatsApp" : "Message on WhatsApp"}</span>
                <span className="font-mono text-[0.65rem] text-bg/60">{CONTACT.whatsappDisplay}</span>
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#25d366] text-[#062b14] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="press inline-flex items-center justify-between gap-4 rounded-full py-3 pl-6 pr-5 text-text ring-1 ring-white/15 transition-colors duration-200 hover:ring-white/30 sm:justify-start"
            >
              <span className="flex flex-col leading-tight">
                <span className="text-[0.95rem] font-medium">{es ? "Escribir un correo" : "Send an email"}</span>
                <span className="font-mono text-[0.65rem] text-muted">{CONTACT.email}</span>
              </span>
            </a>
            <a
              href={`/${locale}/contact`}
              className="px-2 py-2 text-center text-sm text-muted underline-offset-4 transition-colors hover:text-text hover:underline sm:text-left"
            >
              {es ? "o usa el formulario" : "or use the form"}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
