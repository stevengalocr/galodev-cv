import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { resolveBilingual } from "@/lib/i18n/resolve";
import { SOCIAL_ACCOUNTS } from "@/content/social";

/** The accounts, right under the bio. Links only, no figures. */
export function SocialLinks({ locale }: { locale: Locale }) {
  return (
    <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:max-w-xl sm:grid-cols-2 sm:gap-3">
      {SOCIAL_ACCOUNTS.map((a) => (
        <li key={a.handle}>
          <a
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            // painted as a gradient, not a blurred layer: Safari let the blur out of the rounded corner
            style={{
              backgroundImage: `radial-gradient(7rem 5rem at 100% 100%, color-mix(in srgb, ${a.tone} 20%, transparent), transparent)`,
            }}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0b0c14]/85 p-4 transition-colors duration-200 hover:border-white/20"
          >
            <span className="min-w-0">
              <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                <span className="h-3 w-[3px] shrink-0 rounded-full" style={{ background: a.tone, boxShadow: `0 0 10px ${a.tone}` }} />
                {a.platform}
              </span>
              <span className="mt-1.5 block truncate text-lg font-semibold tracking-tight text-text sm:text-xl">{a.handle}</span>
              <span className="mt-1 block text-sm text-muted">{resolveBilingual(a.role, locale)}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
