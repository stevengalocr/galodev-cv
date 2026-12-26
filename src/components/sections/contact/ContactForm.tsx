"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dict } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils/cn";

/** Writes the message for the visitor and opens it in WhatsApp: it needs no email service. */
export function ContactForm({ dict, locale }: { dict: Dict; locale: Locale }) {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    const hello = locale === "es" ? `Hola Steven, soy ${name}.` : `Hi Steven, I'm ${name}.`;
    window.open(whatsappLink(locale, `${hello}\n\n${message}`), "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-[#0b0c14]/85 px-4 py-3 text-text placeholder:text-faint outline-none transition-colors focus:border-accent/60 focus:bg-[#0b0c14]";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mono-label mb-2 block">{dict.contact.name}</span>
        <input name="name" required maxLength={120} className={field} autoComplete="name" />
      </label>
      <label className="block">
        <span className="mono-label mb-2 block">{dict.contact.message}</span>
        <textarea name="message" required minLength={5} maxLength={1500} rows={6} className={cn(field, "resize-none")} />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition-[background-color,transform] duration-200 ease-out-strong hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          {dict.cta.sendMessage}
          <Send className="h-4 w-4" />
        </button>

        {opened && (
          <span className="inline-flex items-center gap-2 text-sm text-accent" role="status">
            <Check className="h-4 w-4" /> {dict.contact.success}
          </span>
        )}
      </div>
    </form>
  );
}
