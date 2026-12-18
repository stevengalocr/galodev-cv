import type { ExtraIcon } from "@/content/extras";

/**
 * One drawing per build, made for this site: thin line work on a 40-unit grid,
 * with a single solid point of light where the idea lives. Inherits the card's
 * tone through currentColor.
 */
export function ExtraGlyph({ icon, className }: { icon: ExtraIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {GLYPHS[icon]}
    </svg>
  );
}

/** Fixed precision: server and browser must print the same path. */
const f = (n: number) => n.toFixed(2);

const Dot = ({ cx, cy, r = 1.6 }: { cx: number; cy: number; r?: number }) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
);

const GLYPHS: Record<ExtraIcon, React.ReactNode> = {
  // Reelab: a vertical reel whose content is code
  clapper: (
    <>
      <rect x="12" y="5" width="16" height="30" rx="3.5" />
      <path d="M17.5 16.5 14.5 20l3 3.5M22.5 16.5l3 3.5-3 3.5" />
      <path d="M16 9h8" opacity=".5" />
      <Dot cx={20} cy={30.5} r={1.2} />
    </>
  ),
  // Autopilot: a launch that loops back to post again
  rocket: (
    <>
      <path d="M8 30c6-1 10-5 12-11s7-10 13-11" />
      <path d="M33 8l-4.5.2M33 8l-.6 4.4" />
      <path d="M8 30c2.5 2.8 6.5 3.4 9.5 1.6" strokeDasharray="1.5 2.5" opacity=".6" />
      <Dot cx={20} cy={19} />
    </>
  ),
  // Automated channels: three feeds stacked, the front one live
  broadcast: (
    <>
      <rect x="6" y="11" width="11" height="20" rx="2.5" opacity=".35" />
      <rect x="11" y="8" width="11" height="22" rx="2.5" opacity=".6" />
      <rect x="17" y="5" width="13" height="26" rx="3" />
      <path d="M21.5 15.5v5l4-2.5z" />
      <Dot cx={33.5} cy={7} r={1.3} />
    </>
  ),
  // GaloDeVibes: the 24-hour dial with the day filling in
  gamepad: (
    <>
      <circle cx="20" cy="20" r="13" opacity=".35" />
      <path d="M20 7a13 13 0 0 1 12.4 16.9" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <path
            key={i}
            d={`M${f(20 + Math.sin(a) * 9.5)} ${f(20 - Math.cos(a) * 9.5)}L${f(20 + Math.sin(a) * 10.8)} ${f(20 - Math.cos(a) * 10.8)}`}
            opacity=".55"
          />
        );
      })}
      <path d="M20 20l5-6" />
      <Dot cx={32.4} cy={23.9} />
    </>
  ),
  // Tech team: four roles passing the work around a loop
  team: (
    <>
      <circle cx="20" cy="8" r="3" />
      <circle cx="32" cy="20" r="3" />
      <circle cx="20" cy="32" r="3" />
      <circle cx="8" cy="20" r="3" />
      <path d="M23 9.5c3.5 1.5 6 4 7.5 7.5M30.5 23c-1.5 3.5-4 6-7.5 7.5M17 30.5c-3.5-1.5-6-4-7.5-7.5M9.5 17c1.5-3.5 4-6 7.5-7.5" strokeDasharray="2 2" />
      <Dot cx={20} cy={20} r={1.4} />
    </>
  ),
  // Client finder: a sweep over a map that lands on one point
  radar: (
    <>
      <circle cx="20" cy="20" r="14" opacity=".3" />
      <circle cx="20" cy="20" r="8.5" opacity=".5" />
      <path d="M20 20 31 11" />
      <path d="M20 6a14 14 0 0 1 11 5" opacity=".7" />
      <Dot cx={25.5} cy={14.5} r={2} />
      <Dot cx={13} cy={25} r={1} />
      <Dot cx={27} cy={27} r={1} />
    </>
  ),
  // Order assistant: a chat bubble carrying a printed cube
  chat: (
    <>
      <path d="M8 10.5A3.5 3.5 0 0 1 11.5 7h17A3.5 3.5 0 0 1 32 10.5v12a3.5 3.5 0 0 1-3.5 3.5H17l-6 5v-5h.5A3.5 3.5 0 0 1 8 22.5z" />
      <path d="M20 11.5l5 2.6v5.6l-5 2.6-5-2.6v-5.6zM15 14.1l5 2.6 5-2.6M20 16.7v5.6" />
      <Dot cx={32} cy={7.5} r={1.3} />
    </>
  ),
  // NFC review card: the card, the waves, the star it asks for
  nfc: (
    <>
      <rect x="5" y="10" width="22" height="20" rx="3" />
      <path d="M11 24.5l1.2-2.6 2.8-.3-2.1-1.9.6-2.8-2.5 1.4-2.5-1.4.6 2.8-2.1 1.9 2.8.3z" opacity=".8" />
      <path d="M30 15.5a6.5 6.5 0 0 1 0 9M33.5 12.5a11 11 0 0 1 0 15" />
      <Dot cx={21.5} cy={15} r={1.3} />
    </>
  ),
  // Project chats: folder tabs, one open with a conversation
  panel: (
    <>
      <path d="M6 12.5V30a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V15.5a3 3 0 0 0-3-3H19l-3-3.5H9a3 3 0 0 0-3 3z" />
      <path d="M12 20h10M12 25h6" opacity=".6" />
      <Dot cx={27} cy={22.5} />
    </>
  ),
};
