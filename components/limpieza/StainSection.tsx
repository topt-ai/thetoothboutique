import { Check } from 'lucide-react';
import StainCanvas from '@/components/shared/StainCanvas';

// Animación de la limpieza con remoción de manchas, con el mismo formato que la sección
// de impresión 3D: lienzo a un lado y explicación corta al otro.
const POINTS = [
  'Sarro y placa fuera, también entre diente y diente',
  'Manchas de café, té, vino y tabaco en la misma cita',
  'Esmalte pulido y liso al terminar',
];

export default function StainSection({ bg = 'surface' }: { bg?: 'bg' | 'surface' }) {
  return (
    <section id="manchas" className={`${bg === 'surface' ? 'bg-surface' : 'bg-bg'} py-[90px] md:py-[120px] px-8 md:px-[8%]`}>
      <div className="max-w-[1400px] mx-auto flex flex-col-reverse md:flex-row md:items-center gap-12 md:gap-[7%]">
        <div className="w-full md:w-[52%]">
          <StainCanvas className="w-full aspect-square md:aspect-[5/4] rounded-[24px]" />
        </div>
        <div className="w-full md:w-[41%]">
          <span className="font-mono text-[11px] text-accent tracking-[0.12em] uppercase mb-5 block">// Así se ve</span>
          <h2 className="font-display font-bold text-[clamp(32px,3.6vw,54px)] text-text leading-[1.1] mb-5">
            Lo que el cepillo no alcanza,<br />
            <span className="italic font-normal">lo retiramos en la cita.</span>
          </h2>
          <p className="font-body font-light text-[17px] text-muted leading-[1.7] mb-8 max-w-[520px]">
            El sarro y las manchas se pegan junto a la encía y entre diente y diente, justo donde el cepillo casi no llega. En la limpieza los retiramos pieza por pieza y pulimos el esmalte para que tus dientes vuelvan a su tono natural.
          </p>
          <ul className="flex flex-col gap-4">
            {POINTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check size={18} className="text-accent mt-[3px] shrink-0" />
                <span className="font-body font-normal text-[15px] text-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
