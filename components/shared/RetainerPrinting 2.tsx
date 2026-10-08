import { Check } from 'lucide-react';
import PrintingCanvas from './PrintingCanvas';

// Retenedores impresos en 3D dentro de la clínica. Va en la home y en Invisalign y Brackets.
// Sin marca de la impresora: lo que le importa al paciente es la entrega rápida.
const RETAINER_POINTS = [
  'Hechos a la medida con el escaneo 3D de tu sonrisa',
  'Entrega más rápida, muchas veces el mismo día',
  'Tu escaneo queda guardado: si necesitas uno nuevo, no empezamos de cero',
];

export default function RetainerPrinting({ bg = 'bg' }: { bg?: 'bg' | 'surface' }) {
  return (
    <section id="impresion-3d" className={`${bg === 'surface' ? 'bg-surface' : 'bg-bg'} py-[90px] md:py-[120px] px-8 md:px-[8%]`}>
      <div className="max-w-[1400px] mx-auto flex flex-col-reverse md:flex-row md:items-center gap-12 md:gap-[7%]">
        <div className="w-full md:w-[52%]">
          <PrintingCanvas />
        </div>
        <div className="w-full md:w-[41%]">
          <span className="font-mono text-[11px] text-accent tracking-[0.12em] uppercase mb-5 block">// Impresión 3D en la clínica</span>
          <h2 className="font-display font-bold text-[clamp(32px,3.6vw,54px)] text-text leading-[1.1] mb-5">
            Tus retenedores,<br />
            <span className="italic font-normal">impresos aquí mismo.</span>
          </h2>
          <p className="font-body font-light text-[17px] text-muted leading-[1.7] mb-8 max-w-[520px]">
            Tenemos impresora 3D en la clínica. Con el escaneo 3D de tu sonrisa fabricamos tus retenedores transparentes aquí, sin mandarlos a un laboratorio externo. Por eso te los entregamos más rápido, y si tu caso lo permite, el mismo día.
          </p>
          <ul className="flex flex-col gap-4">
            {RETAINER_POINTS.map((item) => (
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
