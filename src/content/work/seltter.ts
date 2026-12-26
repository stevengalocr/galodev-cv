import type { Project } from "./types";

export const seltter: Project = {
  slug: "seltter",
  name: "Seltter",
  accent: "#86D3B0",
  year: "2026",
  status: { es: "v1.0.1 · Producción", en: "v1.0.1 · Production" },
  liveUrl: "https://seltter.com",
  kind: {
    es: "SaaS B2B · Tarjetas de sellos digitales",
    en: "B2B SaaS · Digital stamp cards",
  },
  tagline: {
    es: "Ya vino una vez. Haz que vuelva.",
    en: "They came once. Bring them back.",
  },
  summary: {
    es: "La tarjeta de sellos de cada negocio, en el teléfono de su cliente. Sin cartón y sin descargar una app: el dueño la diseña, la comparte con un QR y sella desde cualquier teléfono.",
    en: "Each business's stamp card, on its customer's phone. No paper and no app to download: the owner designs it, shares it with a QR and stamps from any phone.",
  },
  highlights: [
    { es: "Editor de tarjeta en vivo", en: "Live card editor" },
    { es: "Panel que muestra quién dejó de venir", en: "A panel that shows who stopped coming" },
    { es: "Autoservicio de principio a fin", en: "Self-service from start to finish" },
  ],
  problem: {
    es: "El cartón de sellos se pierde, se moja y no le dice nada al dueño: no sabe quién vuelve ni quién dejó de venir. Y las apps de fidelización piden una descarga que casi ningún cliente de una cafetería o una barbería va a hacer.",
    en: "Paper stamp cards get lost, get wet and tell the owner nothing: not who comes back, not who stopped coming. And loyalty apps ask for a download that hardly any café or barbershop customer will make.",
  },
  solution: [
    {
      es: "Editor en vivo: el dueño parte de una plantilla de su giro, pone nombre, logo, colores, sello y premio, y ve la tarjeta terminada mientras escribe.",
      en: "Live editor: the owner starts from a template for their trade, sets name, logo, colours, stamp and reward, and sees the finished card while typing.",
    },
    {
      es: "Registro por QR: el cliente apunta la cámara, deja su nombre y ya tiene su tarjeta en un enlace propio, sin instalar nada.",
      en: "QR sign-up: the customer points the camera, leaves a name and has the card on a link of their own, with nothing to install.",
    },
    {
      es: "Estación de sellado en el navegador: cualquier teléfono con cámara lee la tarjeta, suma el sello, entrega el premio y permite deshacer un error.",
      en: "Browser stamping station: any phone with a camera reads the card, adds the stamp, redeems the reward and can undo a mistake.",
    },
    {
      es: "Panel del dueño: clientes, sellos, premios, retención y quién se está alejando, con campañas por correo para traerlo de vuelta.",
      en: "Owner's panel: customers, stamps, rewards, retention and who is drifting away, with email campaigns to bring them back.",
    },
  ],
  architecture: {
    summary: {
      es: "Una app de Next.js 16 sirve la landing, el editor, el panel, la estación y la tarjeta del cliente. Cada negocio queda aislado con RLS en Postgres, y dar un sello, canjear un premio o cambiar de plan son funciones de la base: el navegador las pide, nunca las decide.",
      en: "One Next.js 16 app serves the landing page, editor, panel, station and customer card. Each business is isolated with Postgres RLS, and giving a stamp, redeeming a reward or changing plan are database functions: the browser requests them, it never decides them.",
    },
    nodes: [
      { id: "client", label: "Cliente", role: { es: "Abre su tarjeta desde un enlace firmado", en: "Opens the card from a signed link" } },
      { id: "station", label: "Estación", role: { es: "Lee el QR y sella", en: "Reads the QR and stamps" } },
      { id: "next", label: "Next.js 16", role: { es: "Editor, panel, tarjeta y API", en: "Editor, panel, card and API" } },
      { id: "db", label: "Supabase + RLS", role: { es: "Sellos y premios como funciones de la base", en: "Stamps and rewards as database functions" } },
      { id: "pay", label: "ONVO Pay", role: { es: "Cobro por enlace y webhook", en: "Payment by link and webhook" } },
    ],
    edges: [
      { from: "client", to: "station", label: "QR" },
      { from: "station", to: "next" },
      { from: "next", to: "db" },
      { from: "next", to: "pay" },
    ],
  },
  challenges: [
    {
      title: { es: "Un sello que no se puede inventar", en: "A stamp nobody can fake" },
      body: {
        es: "Sellar, canjear y deshacer viven en funciones de Postgres que revisan quién llama y de qué negocio es la tarjeta. La estación solo las invoca, así que no hay forma de sumar sellos desde el navegador.",
        en: "Stamping, redeeming and undoing live in Postgres functions that check who is calling and which business owns the card. The station only invokes them, so stamps cannot be added from the browser.",
      },
    },
    {
      title: { es: "Tarjeta con enlace firmado", en: "A card behind a signed link" },
      body: {
        es: "El cliente no crea cuenta ni contraseña: su enlace lleva una firma propia. Si alguien se registra con un correo que ya existe, el enlace se manda a ese correo y nunca se muestra en pantalla.",
        en: "Customers create no account and no password: their link carries its own signature. If someone signs up with an email that already exists, the link goes to that inbox and is never shown on screen.",
      },
    },
    {
      title: { es: "Apple y Google Wallet, sin SDK de pago", en: "Apple and Google Wallet, no paid SDK" },
      body: {
        es: "Escribí el servicio web de PassKit, el envío a APNs sobre node:http2 y la firma JWT de Google. Está construido y espera las cuentas de desarrollador; mientras tanto la tarjeta web hace el trabajo completo.",
        en: "I wrote the PassKit web service, APNs delivery over node:http2 and Google's JWT signing. It is built and waiting for the developer accounts; meanwhile the web card does the whole job.",
      },
    },
    {
      title: { es: "Migraciones probadas antes de tocar producción", en: "Migrations tested before touching production" },
      body: {
        es: "Todo el esquema corre en un Postgres en memoria con sus políticas: cada migración nueva suma sus casos y la integración continua no deja pasar una que rompa el aislamiento.",
        en: "The whole schema runs on an in-memory Postgres with its policies: each new migration adds its cases, and continuous integration stops any that breaks isolation.",
      },
    },
  ],
  security: [
    {
      es: "Aislamiento por negocio con RLS, y el plan y los límites solo se mueven desde el servidor cuando el cobro queda confirmado.",
      en: "Per-business isolation with RLS, and plans and limits only change on the server once a payment is confirmed.",
    },
    {
      es: "Acceso de administración que falla cerrado, freno a los formularios públicos, y HTML y colores saneados antes de llegar a un correo o a una tarjeta.",
      en: "Admin access that fails closed, throttled public forms, and HTML and colours sanitized before they reach an email or a card.",
    },
  ],
  metrics: [
    { label: { es: "Apps que instala el cliente", en: "Apps the customer installs" }, value: "0" },
    { label: { es: "Pasos para crear la tarjeta", en: "Steps to create the card" }, value: "4" },
    { label: { es: "Billeteras ya programadas", en: "Wallets already coded" }, value: "2" },
  ],
  stack: [
    "Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL/RLS",
    "Tailwind 4", "Framer Motion", "@zxing", "ONVO Pay", "passkit-generator",
    "node:http2 (APNs)", "Nodemailer", "Sharp", "PGlite", "Vercel",
  ],
  screenshots: [
    { src: "/work/seltter/desktop.webp", device: "desktop", alt: { es: "Portada de Seltter con la tarjeta de sellos en un teléfono", en: "Seltter landing page with the stamp card on a phone" } },
    { src: "/work/seltter/detail.webp", device: "desktop", alt: { es: "Panel del dueño, con nombres y números de ejemplo", en: "Owner's panel, with sample names and numbers" } },
    { src: "/work/seltter/mobile.webp", device: "mobile", alt: { es: "Seltter en el teléfono", en: "Seltter on a phone" } },
  ],
};
