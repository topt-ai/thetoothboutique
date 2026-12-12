'use client';

import { useEffect, useRef } from 'react';
import type { CleanPhase } from './stainScene';

type Props = {
  className?: string;
  // En el hero se carga de inmediato; más abajo en la página, solo cuando se acerca.
  eager?: boolean;
};

// Lienzo 3D de la limpieza con remoción de manchas. three.js se descarga aparte y la
// animación se pausa cuando sale de la pantalla.
export default function StainCanvas({ className = '', eager = false }: Props) {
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

    const onProgress = (phase: CleanPhase, pct: number) => {
      if (statusRef.current) statusRef.current.textContent = phase === 'done' ? 'Limpio y sin manchas' : 'Removiendo sarro y manchas';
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

    const mount = async () => {
      try {
        const { mountStainScene } = await import('./stainScene');
        if (cancelled) return;
        scene = mountStainScene(canvas, wrap, { reducedMotion, onProgress });
        wrap.dataset.ready = 'true';
        visibility.observe(wrap);
      } catch (err) {
        console.error('[StainCanvas]', err);
        // Sin WebGL el panel se queda con su fondo; no rompe la página.
      }
    };

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        mount();
      },
      { rootMargin: '400px 0px' },
    );
    if (eager) mount();
    else loader.observe(wrap);

    return () => {
      cancelled = true;
      loader.disconnect();
      visibility.disconnect();
      scene?.dispose();
    };
  }, [eager]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="Animación de una limpieza dental que retira el sarro y las manchas de los dientes frontales"
      className={`group relative overflow-hidden bg-dark bg-[radial-gradient(ellipse_at_50%_40%,rgba(34,211,238,0.2),transparent_62%)] ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-700 group-data-[ready=true]:opacity-100"
      />
      <div className="absolute left-5 right-5 bottom-5 md:left-7 md:right-7 md:bottom-6 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center justify-between font-mono text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-[#FAFAF8]/80">
          <span ref={statusRef}>Limpieza dental</span>
          <span ref={pctRef} className="text-accent" />
        </div>
        <span className="block h-px w-full bg-white/15 overflow-hidden">
          <span ref={barRef} className="block h-full w-full bg-accent origin-left scale-x-0" />
        </span>
      </div>
    </div>
  );
}
