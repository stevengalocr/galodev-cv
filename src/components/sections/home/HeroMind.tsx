import type { Locale } from "@/lib/i18n/config";

const MIND = { es: "TODO ESTÁ EN LA MENTE", en: "IT'S ALL IN THE MIND" } as const;

const REPEAT = 3;
const R = 47;

/**
 * "Todo está en la mente" written on a perfect circle around the planet,
 * turning very slowly (one compositor-only transform).
 * Every letter is placed by angle instead of using textPath: Safari ignores
 * textLength there and left the circle open. Equal steps always close it.
 */
export function MindRing({ locale }: { locale: Locale }) {
  const phrase = MIND[locale];
  const slots = [...`${phrase} · `];
  const letters = Array.from({ length: REPEAT }, () => slots).flat();
  const step = 360 / letters.length;
  const first = ((phrase.length - 1) / 2) * step; // a phrase centred at the top
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 z-[1] overflow-visible will-change-transform motion-safe:[animation:mind-turn_160s_linear_infinite]"
    >
      <defs>
        <linearGradient id="mind-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0" stopColor="#9fe3ee" />
          <stop offset="0.5" stopColor="#c9d1ff" />
          <stop offset="1" stopColor="#f0b45a" />
        </linearGradient>
        <mask id="mind-m" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="110">
          <g fill="#fff" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: 3.4 }}>
            {letters.map((ch, i) =>
              ch === " " ? null : (
                <text key={i} x="50" y={50 - R + 1.2} transform={`rotate(${(i * step - first).toFixed(3)} 50 50)`}>
                  {ch}
                </text>
              ),
            )}
          </g>
        </mask>
      </defs>
      <rect x="-5" y="-5" width="110" height="110" fill="url(#mind-g)" opacity="0.7" mask="url(#mind-m)" />
    </svg>
  );
}
