import { PROJECTS } from "@/content/work";
import { EXTRA_BUILDS } from "@/content/extras";
import { PauseOffscreen } from "@/lib/motion/offscreen";

/**
 * Everything I have shipped, as a backdrop: real captures of the products
 * sliding past in tilted rows, with the names of the bots and apps drifting
 * between them in outline type. Decorative only; CSS animation, no JS.
 */
export function ProjectsBackdrop() {
  const shots = PROJECTS.flatMap((p) => [`/work/${p.slug}/desktop-thumb.webp`, `/work/${p.slug}/mobile-thumb.webp`]);
  const rowA = shots.filter((_, i) => i % 2 === 0);
  const rowB = shots.filter((_, i) => i % 2 === 1).concat(rowA.slice(0, 2));
  const names = [...PROJECTS.map((p) => p.name), ...EXTRA_BUILDS.map((b) => b.name)];

  const Row = ({ items, seconds, reverse, tall }: { items: string[]; seconds: number; reverse?: boolean; tall?: boolean }) => (
    <div className="overflow-hidden">
      <div
        className="flex w-max motion-safe:[animation:extras-marquee_linear_infinite]"
        style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((src, i) => (
          <div key={i} className="pr-4 sm:pr-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              width={src.includes("desktop") ? 717 : 207}
              height={448}
              loading="lazy"
              decoding="async"
              className={`${tall ? "h-40 sm:h-56" : "h-32 sm:h-44"} w-auto rounded-xl border border-white/10 object-cover`}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <PauseOffscreen wall className="pointer-events-none absolute inset-0 -z-20 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_22%,#000_78%,transparent)]">
      <div className="absolute -inset-x-[15%] -inset-y-[6%] flex -rotate-6 flex-col justify-evenly gap-4 opacity-[0.24] sm:gap-6">
        <Row items={rowA} seconds={70} />
        <p
          className="flex w-max whitespace-pre font-mono text-4xl font-semibold uppercase tracking-tight text-transparent sm:text-6xl motion-safe:[animation:extras-marquee_90s_linear_infinite]"
          style={{ WebkitTextStroke: "1px rgba(236,237,242,0.5)" }}
        >
          <span>{names.join("  ·  ") + "  ·  "}</span>
          <span>{names.join("  ·  ") + "  ·  "}</span>
        </p>
        <Row items={rowB} seconds={84} reverse tall />
        <div className="sm:hidden">
          <Row items={[...rowA].reverse()} seconds={76} />
        </div>
      </div>
    </PauseOffscreen>
  );
}
