import type { Project } from "./types";

export const datfud: Project = {
  slug: "datfud",
  name: "DataFud",
  accent: "#E0B04A",
  year: "2026",
  status: { es: "v1.20.2 · Producción", en: "v1.20.2 · Production" },
  liveUrl: "https://datafud.com",
  kind: {
    es: "SaaS multi-tenant · Menú digital QR",
    en: "Multi-tenant SaaS · QR digital menu",
  },
  tagline: {
    es: "La carta digital con QR para sodas, cafeterías y restaurantes.",
    en: "The QR digital menu for cafés and restaurants.",
  },
  summary: {
    es: "Menú digital con QR y NFC para sodas, cafeterías y restaurantes. El comensal pide desde la mesa y el local sigue cada orden en su panel hasta cobrarla.",
    en: "QR and NFC digital menu for cafés and restaurants. Diners order from the table and the venue follows each order in its panel until it is paid.",
  },
  highlights: [
    { es: "Multi-tenant aislado con RLS", en: "Multi-tenant, isolated with RLS" },
    { es: "Precios recalculados en el servidor", en: "Prices recomputed server-side" },
    { es: "Multi-idioma y multi-moneda", en: "Multi-language and multi-currency" },
  ],
  problem: {
    es: "Los restaurantes y sodas pierden tiempo y ventas con menús de papel desactualizados y comandas a mano. Necesitan que el cliente pida solo, que la cocina lo vea al instante y que el dueño controle el negocio sin contratar software a la medida.",
    en: "Restaurants lose time and sales to outdated paper menus and handwritten orders. They need diners to self-order, the kitchen to see it instantly, and the owner to run the business without bespoke software.",
  },
  solution: [
    {
      es: "Menú por QR y NFC: el comensal navega, elige opciones y extras, y envía su orden sin instalar nada ni iniciar sesión.",
      en: "QR and NFC menu: the diner browses, picks options and extras, and sends the order with no install and no login.",
    },
    {
      es: "Panel del restaurante: gestión de menú, mesas/QR, comandas en vivo (tablero kanban), reportes y configuración de marca, idioma y moneda.",
      en: "Restaurant panel: menu management, tables/QR, live order board (kanban), reports, and brand/language/currency settings.",
    },
    {
      es: "Panel super-admin: locales, planes y cobros. La activación se paga con un enlace y se confirma sola por webhook firmado.",
      en: "Super-admin panel: venues, plans and billing. Activation is paid through a link and confirmed by a signed webhook.",
    },
    {
      es: "Multi-idioma, multi-moneda y temas por local — un solo deployment sirve a muchos restaurantes.",
      en: "Multi-language, multi-currency and per-venue themes — one deployment serves many restaurants.",
    },
  ],
  architecture: {
    summary: {
      es: "El cliente anónimo nunca toca las tablas. Todo el menú y los pedidos pasan por funciones SECURITY DEFINER en Postgres que validan slug + qr_token y calculan precios en el servidor. El resto del negocio queda aislado por RLS por tenant_id.",
      en: "The anonymous client never touches tables. The menu and orders go through SECURITY DEFINER Postgres functions that validate slug + qr_token and compute prices server-side. Everything else is isolated by per-tenant RLS.",
    },
    nodes: [
      { id: "diner", label: "Comensal (anon)", role: { es: "Escanea el QR de la mesa", en: "Scans the table QR" } },
      { id: "next", label: "Next.js 15", role: { es: "Menú, panel, super-admin", en: "Menu, panel, super-admin" } },
      { id: "rpc", label: "RPCs SECURITY DEFINER", role: { es: "get_menu() · place_order()", en: "get_menu() · place_order()" } },
      { id: "db", label: "Supabase + RLS", role: { es: "Tenants aislados por tenant_id", en: "Tenants isolated by tenant_id" } },
    ],
    edges: [
      { from: "diner", to: "next", label: "QR" },
      { from: "next", to: "rpc" },
      { from: "rpc", to: "db" },
    ],
  },
  challenges: [
    {
      title: { es: "Precios recalculados en el servidor", en: "Prices recomputed server-side" },
      body: {
        es: "place_order() ignora cualquier precio que mande el cliente: relee los productos del tenant, recalcula totales y guarda snapshots. Anti-manipulación real, no validación cosmética.",
        en: "place_order() ignores any price the client sends: it re-reads the tenant's products, recomputes totals and stores snapshots. Real anti-tampering, not cosmetic validation.",
      },
    },
    {
      title: { es: "Cliente anónimo sin acceso a tablas", en: "Anonymous client, zero table access" },
      body: {
        es: "El rol anon no tiene SELECT sobre el negocio. get_menu(slug, qr_token) expone solo lo seguro de un tenant activo. Un bug de aplicación no puede filtrar datos de otro restaurante.",
        en: "The anon role has no SELECT on business tables. get_menu(slug, qr_token) exposes only the safe data of an active tenant. An app bug can't leak another restaurant's data.",
      },
    },
    {
      title: { es: "El esquema se prueba antes de publicar", en: "The schema is tested before release" },
      body: {
        es: "Las políticas RLS, las funciones y el aislamiento entre locales corren contra un Postgres en memoria en cada push. Un cambio que abra datos de otro local no llega a producción.",
        en: "RLS policies, functions and isolation between venues run against an in-memory Postgres on every push. A change that exposes another venue's data does not reach production.",
      },
    },
    {
      title: { es: "Límites de plan en la base de datos", en: "Plan limits in the database" },
      body: {
        es: "Triggers enforce_plan_limit('max_products' | 'max_categories' | 'max_tables') hacen cumplir los planes en Postgres — imposible saltarlos desde el frontend.",
        en: "enforce_plan_limit('max_products' | 'max_categories' | 'max_tables') triggers enforce plans in Postgres — impossible to bypass from the frontend.",
      },
    },
  ],
  security: [
    {
      es: "Multi-tenant por RLS: cada tabla filtra por tenant_id con current_tenant_id(); los roles viven en profiles, no en claims manipulables por el usuario.",
      en: "Multi-tenant via RLS: every table filters by tenant_id through current_tenant_id(); roles live in profiles, not in user-manipulable claims.",
    },
  ],
  metrics: [
    { label: { es: "Vistas por rol", en: "Role views" }, value: "4" },
    { label: { es: "Comprobaciones del esquema", en: "Schema checks" }, value: "61" },
    { label: { es: "Idiomas / monedas", en: "Languages / currencies" }, value: "3 / LATAM" },
  ],
  stack: [
    "Next.js 15", "React 19", "TypeScript", "Supabase", "PostgreSQL/RLS",
    "SECURITY DEFINER RPCs", "Tailwind", "qrcode", "Zod", "ONVO Pay", "Resend", "Playwright", "Vercel",
  ],
  screenshots: [
    { src: "/work/datfud/desktop.webp", device: "desktop", alt: { es: "Portada de DataFud", en: "DataFud landing page" } },
    { src: "/work/datfud/detail.webp", device: "desktop", alt: { es: "Panel del restaurante con órdenes en vivo, datos de ejemplo", en: "Restaurant panel with live orders, sample data" } },
    { src: "/work/datfud/mobile.webp", device: "mobile", alt: { es: "DataFud en el teléfono", en: "DataFud on a phone" } },
  ],
};
