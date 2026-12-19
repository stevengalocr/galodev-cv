/**
 * Keeps a wall of posters alive with a hard ceiling of videos. Phones kill a
 * tab (black screen) when too many decoders pile up, so: the poster is always
 * there, at most `limit` clips exist at once, and a clip that leaves the screen
 * is destroyed, not paused, so its memory really goes back to the system.
 */
export function liveClips(slots: HTMLElement[], limit: number): () => void {
  const visible = new Set<HTMLElement>();
  const live = new Map<HTMLElement, HTMLVideoElement>();
  let allowed = limit;

  const drop = (slot: HTMLElement) => {
    const video = live.get(slot);
    if (!video) return;
    live.delete(slot);
    video.pause();
    video.removeAttribute("src");
    video.load(); // the documented way to free the decoder
    video.remove();
  };

  const add = (slot: HTMLElement) => {
    const video = document.createElement("video");
    video.muted = video.loop = video.playsInline = true;
    video.disableRemotePlayback = true;
    video.className = "absolute inset-0 h-full w-full object-cover";
    video.src = slot.dataset.clip ?? "";
    live.set(slot, video);
    slot.append(video);
    video.addEventListener("error", () => drop(slot), { once: true });
    video.play()?.catch((e: unknown) => {
      drop(slot);
      // low power mode says no to every video: stay with the posters
      if ((e as Error)?.name === "NotAllowedError") allowed = 0;
    });
  };

  const fill = () => {
    if (live.size >= allowed) return;
    const perColumn = new Map<string, number>();
    for (const s of live.keys()) bump(perColumn, s);
    const waiting = [...visible].filter((s) => !live.has(s));
    while (live.size < allowed && waiting.length) {
      // spread them: the column with fewer clips playing goes first
      waiting.sort((a, b) => count(perColumn, a) - count(perColumn, b));
      const next = waiting.shift()!;
      bump(perColumn, next);
      add(next);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const slot = target as HTMLElement;
        if (isIntersecting) visible.add(slot);
        else {
          visible.delete(slot);
          drop(slot);
        }
      }
      fill();
    },
    { threshold: 0.2 },
  );
  slots.forEach((s) => io.observe(s));

  return () => {
    io.disconnect();
    [...live.keys()].forEach(drop);
  };
}

const count = (m: Map<string, number>, s: HTMLElement) => m.get(s.dataset.column ?? "") ?? 0;
const bump = (m: Map<string, number>, s: HTMLElement) => m.set(s.dataset.column ?? "", count(m, s) + 1);
