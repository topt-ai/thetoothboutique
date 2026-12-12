'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { limpiezaStats } from '@/lib/content/limpieza';

gsap.registerPlugin(ScrollTrigger);

// Mismo bloque de cifras que Blanqueamiento, con los datos de la limpieza.
export default function NumbersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const valueRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      limpiezaStats.forEach((stat, i) => {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stat.value,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
          onUpdate: () => {
            const el = valueRefs.current[i];
            if (el) el.textContent = `${stat.prefix}${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });

      gsap.fromTo(
        '.limp-stat-item',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-dark py-[100px] px-8 md:px-[8%]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24">
        {limpiezaStats.map((stat, i) => (
          <div key={stat.label} className="limp-stat-item text-center">
            <div
              ref={(el) => {
                valueRefs.current[i] = el;
              }}
              className="font-display font-bold text-[clamp(64px,8vw,120px)] text-accent leading-none"
            >
              {stat.prefix}{stat.value}{stat.suffix}
            </div>
            <div className="font-mono text-[11px] text-white/60 tracking-[0.1em] uppercase mt-4">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
