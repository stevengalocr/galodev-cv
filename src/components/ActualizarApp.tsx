"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/*
 * «Actualizar» cuando el sitio se abre desde la pantalla de inicio.
 *
 * Guardado como app no hay barra del navegador, y en iPhone tampoco hay gesto para
 * recargar. Aquí: jalar hacia abajo desde arriba de la página recarga (Android ya lo
 * trae), y al volver a la app, si se publicó algo nuevo, sale un aviso para actualizar.
 * En una pestaña normal no hace nada. Nunca recarga con algo escrito sin enviar.
 */

const VERSION = process.env.NEXT_PUBLIC_VERSION ?? "local";
const TOPE = 78;
const CADA = 5 * 60_000;
const TEXTOS = {
  es: { nueva: "Hay una versión nueva", boton: "Actualizar", cerrar: "Cerrar aviso" },
  en: { nueva: "A new version is ready", boton: "Update", cerrar: "Dismiss" },
};

const enIphone = () => (navigator as Navigator & { standalone?: boolean }).standalone === true;
const comoApp = () => enIphone() || matchMedia("(display-mode: standalone)").matches;

/** Lo que está bajo el dedo tiene su propio gesto: un diálogo, un campo, algo que se arrastra o una lista ya bajada. */
function ocupado(desde: EventTarget | null) {
  let el = desde instanceof Element ? desde : null;
  if (el?.closest("dialog, [role=dialog], [aria-modal=true], input, textarea, select, [contenteditable=true], [data-sin-actualizar]")) return true;
  for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollTop > 0 || /^(none|pan-x)/.test(getComputedStyle(el).touchAction)) return true;
  }
  return false;
}

export default function ActualizarApp() {
  const ruta = usePathname();
  const aro = useRef<HTMLDivElement>(null);
  const escrito = useRef(false);
  const [aviso, setAviso] = useState<keyof typeof TEXTOS | null>(null);

  useEffect(() => {
    escrito.current = false;
  }, [ruta]);

  useEffect(() => {
    if (!comoApp()) return;
    const quitar = new AbortController();
    const { signal } = quitar;
    const pasivo = { signal, passive: true } as const;

    document.addEventListener("input", () => { escrito.current = true; }, { signal, capture: true });
    document.addEventListener("submit", () => { escrito.current = false; }, { signal, capture: true });

    let ultima = Date.now();
    document.addEventListener("visibilitychange", async () => {
      if (document.hidden || VERSION === "local" || Date.now() - ultima < CADA) return;
      ultima = Date.now();
      try {
        const r = await fetch("/version.json", { cache: "no-store" });
        const { v } = (await r.json()) as { v?: string };
        if (r.ok && v && v !== VERSION) setAviso(document.documentElement.lang.startsWith("en") ? "en" : "es");
      } catch { /* sin señal: se pregunta la próxima vez */ }
    }, { signal });

    if (!enIphone()) return () => quitar.abort();

    let x0 = 0, y0 = 0, baja = 0, activo = false, saliendo = false;
    const mover = (px: number, suave: boolean) => {
      const el = aro.current;
      if (!el) return;
      el.style.transition = suave ? "transform .28s cubic-bezier(.22,1,.36,1)" : "none";
      el.style.transform = `translate3d(-50%, ${px}px, 0) rotate(${px * 3}deg)`;
      el.dataset.listo = String(px >= TOPE);
    };
    const soltar = () => {
      if (!activo) return;
      activo = false;
      if (baja >= TOPE) {
        saliendo = true;
        mover(TOPE, true);
        aro.current?.setAttribute("data-gira", "");
        location.reload();
      } else mover(0, true);
      baja = 0;
    };
    document.addEventListener("touchstart", (e) => {
      activo = !saliendo && e.touches.length === 1 && scrollY <= 0 && !escrito.current && !ocupado(e.target);
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
      baja = 0;
    }, pasivo);
    document.addEventListener("touchmove", (e) => {
      if (!activo) return;
      const dx = Math.abs(e.touches[0].clientX - x0), dy = e.touches[0].clientY - y0;
      if (e.touches.length > 1 || e.defaultPrevented || scrollY > 0 || dy < -6 || (baja === 0 && dx > dy && dx > 8)) {
        activo = false;
        baja = 0;
        mover(0, true);
        return;
      }
      baja = Math.min(Math.max(0, dy - 12) * 0.5, TOPE + 14);
      mover(baja, false);
    }, pasivo);
    document.addEventListener("touchend", soltar, pasivo);
    document.addEventListener("touchcancel", () => { baja = 0; soltar(); }, pasivo);
    return () => quitar.abort();
  }, []);

  const t = aviso && TEXTOS[aviso];
  return (
    <>
      <style>{`
.act-aro{position:fixed;z-index:2147483000;left:50%;top:calc(env(safe-area-inset-top,0px) - 52px);width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:#fff;color:#5b6166;box-shadow:0 4px 18px rgb(0 0 0/.24);transform:translate3d(-50%,0,0);pointer-events:none;visibility:hidden}
.act-aro[data-listo]{visibility:visible}
.act-aro[data-listo=true]{color:#0e1113}
.act-aro[data-gira] svg{animation:act-gira .8s linear infinite}
@keyframes act-gira{to{transform:rotate(360deg)}}
.act-zona{position:fixed;z-index:2147483000;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);display:flex;justify-content:center;padding:0 12px;pointer-events:none}
.act-aviso{display:flex;align-items:center;gap:10px;max-width:100%;padding:6px 6px 6px 18px;border-radius:999px;background:#14181b;color:#fff;font-size:15px;line-height:1.3;box-shadow:0 8px 30px rgb(0 0 0/.35);pointer-events:auto}
.act-aviso button{min-height:44px;border:0;border-radius:999px;font:inherit;cursor:pointer}
.act-boton{padding:0 18px;background:#fff;color:#14181b;font-weight:600!important}
.act-cerrar{min-width:44px;display:grid;place-items:center;background:transparent;color:#c9ced2}
.act-aviso button:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media print{.act-aro,.act-zona{display:none}}
@media (prefers-reduced-motion:reduce){.act-aro[data-gira] svg{animation:none}}
      `}</style>
      <div ref={aro} className="act-aro" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 12a8 8 0 1 1-2.5-5.8" /><path d="M20 3v4.5h-4.5" />
        </svg>
      </div>
      <div role="status" className="act-zona">
        {t && (
          <div className="act-aviso">
            <span>{t.nueva}</span>
            <button type="button" className="act-boton" onClick={() => location.reload()}>{t.boton}</button>
            <button type="button" className="act-cerrar" aria-label={t.cerrar} onClick={() => setAviso(null)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
