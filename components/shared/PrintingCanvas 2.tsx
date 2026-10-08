'use client';

import { useEffect, useRef } from 'react';
import type { PrintPhase } from './printingScene';

// Lienzo 3D de la sección de impresión. three.js se descarga solo cuando la sección está
// cerca de la pantalla y la animación se pausa cuando sale de ella.
export default function PrintingCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let cancelled = false;
    let scene: { start: () => void; stop: () => void; dispose: () => void } | null = null;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onProgress = (phase: PrintPhase, pct: number) => {
      if (statusRef.current) statusRef.current.textContent = phase === 'done' ? 'Listo para entregar' : 'Imprimiendo retenedor';
      if (pctRef.current) pctRef.current.textContent = `${pct}%`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct / 100})`;
    };

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) scene?.start();
        else scene?.stop();
      },
      { threshold: 0.05 },
    );

    const loader = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        try {
          const { mountPrintingScene } = await import('./printingScene');
          if (cancelled) return;
          scene = mountPrintingScene(canvas, wrap, { reducedMotion, onProgress });
          wrap.dataset.ready = 'true';
          visibility.observe(wrap);
        } catch (err) {
          console.error('[PrintingCanvas]', err);
          // Sin WebGL el panel se queda con su fondo y el texto; no rompe la página.
        }
      },
      { rootMargin: '400px 0px' },
    );
    loader.observe(wrap);

    return () => {
      cancelled = true;
      loader.disconnect();
      visibility.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="Animación de un retenedor transparente imprimiéndose en 3D, capa por capa"
      className="group relative w-full aspect-square md:aspect-[5/4] rounded-[24px] overflow-hidden bg-dark bg-[radial-gradient(ellipse_at_50%_35%,rgba(34,211,238,0.22),transparent_62%)]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-700 group-data-[ready=true]:opacity-100"
      />
      <div className="absolute left-5 right-5 bottom-5 md:left-7 md:right-7 md:bottom-6 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center justify-between font-mono text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-[#FAFAF8]/80">
          <span ref={statusRef}>Impresión 3D</span>
          <span ref={pctRef} className="text-accent" />
        </div>
        <span className="block h-px w-full bg-white/15 overflow-hidden">
          <span ref={barRef} className="block h-full w-full bg-accent origin-left scale-x-0" />
        </span>
      </div>
    </div>
  );
}
