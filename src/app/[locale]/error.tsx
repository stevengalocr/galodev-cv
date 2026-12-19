"use client";

import { useEffect } from "react";
import { CONTACT } from "@/lib/site";

/** If something breaks, the visitor gets a way forward instead of a black screen. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // A tab left open through a new release asks for files that moved: reload once.
    if (!/ChunkLoadError|Loading (CSS )?chunk/i.test(`${error.name} ${error.message}`)) return;
    try {
      if (sessionStorage.getItem("chunk-reload")) return;
      sessionStorage.setItem("chunk-reload", "1");
      window.location.reload();
    } catch {
      // storage blocked: the button below still works
    }
  }, [error]);

  return (
    <div className="grid min-h-[80svh] place-items-center px-5 text-center">
      <div>
        <h1 className="text-2xl font-semibold">Algo se trabó / Something got stuck</h1>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="press rounded-full bg-text px-5 py-2.5 text-sm font-medium text-bg">
            Reintentar / Retry
          </button>
          <a href={`mailto:${CONTACT.email}`} className="press rounded-full border border-border px-5 py-2.5 text-sm">
            {CONTACT.email}
          </a>
        </div>
      </div>
    </div>
  );
}
