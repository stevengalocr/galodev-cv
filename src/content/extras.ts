import type { Bilingual } from "@/lib/i18n/config";

export type ExtraIcon = "clapper" | "rocket" | "gamepad" | "radar" | "chat" | "team" | "broadcast" | "nfc" | "panel";

export interface ExtraBuild {
  name: string;
  kind: Bilingual;
  what: Bilingual;
  tech: string;
  icon: ExtraIcon;
  tone: string;
}

/**
 * What runs around the products and never shows up as a public GitHub repo:
 * bots, agents, automations and in-house apps. All of them exist and run today.
 */
export const EXTRA_BUILDS: ExtraBuild[] = [
  {
    name: "Reelab",
    kind: { es: "App", en: "App" },
    what: { es: "Estudio de contenido con IA: guion, voz, video en código y publicación.", en: "AI content studio: script, voice, code-rendered video and publishing." },
    tech: "Node · Remotion",
    icon: "clapper",
    tone: "#ff5d8f",
  },
  {
    name: "Piloto automático",
    kind: { es: "Bot", en: "Bot" },
    what: { es: "Crea y publica reels solo en Instagram, YouTube y TikTok.", en: "Creates and posts reels on its own to Instagram, YouTube and TikTok." },
    tech: "Claude · APIs",
    icon: "rocket",
    tone: "#f0b45a",
  },
  {
    name: "Canales automáticos",
    kind: { es: "Automatización", en: "Automation" },
    what: { es: "Tres cuentas que publican reels a diario sin que yo toque nada.", en: "Three accounts posting reels every day, hands-off." },
    tech: "Remotion · TTS",
    icon: "broadcast",
    tone: "#45c4d6",
  },
  {
    name: "GaloDeVibes",
    kind: { es: "App", en: "App" },
    what: { es: "Mi semana convertida en juego, con un equipo de agentes por proyecto.", en: "My week turned into a game, with an agent team per project." },
    tech: "Node · JS",
    icon: "gamepad",
    tone: "#b18cff",
  },
  {
    name: "Equipo técnico",
    kind: { es: "Agentes", en: "Agents" },
    what: { es: "Investiga, implementa, revisa y documenta en mis repos.", en: "Researches, implements, reviews and documents across my repos." },
    tech: "Claude Code",
    icon: "team",
    tone: "#5ed3a6",
  },
  {
    name: "Buscador de clientes",
    kind: { es: "Bot", en: "Bot" },
    what: { es: "Encuentra restaurantes con señal de compra y redacta el primer mensaje.", en: "Finds restaurants with a buying signal and drafts the first message." },
    tech: "Agente · Web",
    icon: "radar",
    tone: "#5fa8ff",
  },
  {
    name: "Asistente de pedidos",
    kind: { es: "Bot", en: "Bot" },
    what: { es: "Lee fotos y capturas de cada pedido y propone la respuesta de WhatsApp.", en: "Reads each order's photos and chats and drafts the WhatsApp reply." },
    tech: "Agente · Supabase",
    icon: "chat",
    tone: "#25d366",
  },
  {
    name: "Tarjetas NFC de reseñas",
    kind: { es: "Hardware", en: "Hardware" },
    what: { es: "Tarjeta impresa en 3D con chip NFC y QR directo a la reseña de Google.", en: "3D-printed card with an NFC chip and a QR straight to the Google review." },
    tech: "Python · 3D",
    icon: "nfc",
    tone: "#ff8a5c",
  },
  {
    name: "Chats por proyecto",
    kind: { es: "Herramienta", en: "Tool" },
    what: { es: "Abre un chat de IA que solo conoce el contexto de cada proyecto.", en: "Opens an AI chat that only knows one project's context." },
    tech: "Windows · JSON",
    icon: "panel",
    tone: "#8b9cff",
  },
];
