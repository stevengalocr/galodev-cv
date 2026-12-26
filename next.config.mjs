// Security headers ("perfect security" pass). CSP is tuned for Next.js App
// Router: script needs 'unsafe-inline' + 'unsafe-eval' only in dev; styles need
// 'unsafe-inline' (styled-jsx / framer inline styles). No external origins are
// allowed except self.
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The published build, compared by the "new version" notice (ActualizarApp).
  env: { NEXT_PUBLIC_VERSION: (process.env.VERCEL_GIT_COMMIT_SHA ?? "local").slice(0, 8) },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // CoinDev and DevLoaders left the portfolio (Dec 2026): old links go home.
  async redirects() {
    return [
      { source: "/:locale(es|en)/work/:slug(coindev|devloaders)", destination: "/:locale", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
