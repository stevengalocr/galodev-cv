import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries";
import { CONTACT, whatsappLink } from "@/lib/site";

export function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  return (
    <footer className="relative">
      <div aria-hidden className="mx-auto h-px max-w-page bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto flex max-w-page flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- mismo archivo que el menú, ya en caché */}
            <img src="/brand/memoji-96.webp" alt="" width={40} height={40} loading="lazy" className="h-10 w-10 rounded-full" />
            <p className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight">Steven Galo</span>
              <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-faint">
                GaloDev
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <nav aria-label="Redes" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
              WhatsApp
            </a>
            <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-text">
              {locale === "es" ? "Correo" : "Email"}
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
              LinkedIn
            </a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
              Instagram
            </a>
            <a href={CONTACT.tiktok} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
              TikTok
            </a>
          </nav>
          <p className="font-mono text-xs text-faint">
            © {new Date().getFullYear()} Steven · GaloDev.{" "}
            <Link href={`/${locale}/contact`} className="hover:text-muted">
              {dict.nav.contact}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
