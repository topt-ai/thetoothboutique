import { REVIEWS } from '@/lib/schema';
import { ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/site';

const Card = ({ name, text, image }: { name: string; text: string; image?: string }) => (
  <div className="bg-white rounded-[16px] p-6 shadow-[0_2px_20px_rgba(15,76,92,0.06)] border border-dark/5 mb-6">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center font-display font-semibold text-[20px] text-accent overflow-hidden">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          name.charAt(0)
        )}
      </div>
      <div>
        <h4 className="font-body font-semibold text-[15px] text-dark leading-tight">
          {name}
        </h4>
        <span className="font-mono text-[10px] text-muted uppercase tracking-wider">
          Paciente
        </span>
      </div>
    </div>
    <p className="font-body font-light text-[14px] text-muted leading-[1.7] mb-4">
      "{text}"
    </p>
    <div className="flex text-gold text-[14px]">
      ★★★★★
    </div>
  </div>
);

export default function Testimonials() {
  const testimonials = REVIEWS;

  // Distribute into 3 columns
  const col1 = [...testimonials.slice(0, 3), ...testimonials.slice(0, 3)];
  const col2 = [...testimonials.slice(3, 6), ...testimonials.slice(3, 6)];
  const col3 = [...testimonials.slice(6, 9), ...testimonials.slice(6, 9)];

  return (
    <section className="bg-bg py-[120px] px-8 md:px-[8%] overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto text-center mb-16">
        <span className="font-mono text-[11px] text-accent tracking-[0.12em] uppercase mb-6 block">
          // Pacientes reales
        </span>

        <h2 className="font-display font-bold text-[clamp(36px,4vw,56px)] text-text leading-[1.1]">
          Sonrisas para impresionar
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto relative h-[600px] overflow-hidden">
        {/* Gradients for smooth fade */}
        <div className="absolute top-0 left-0 right-0 h-[15%] bg-gradient-to-b from-bg to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[15%] bg-gradient-to-t from-bg to-transparent z-10 pointer-events-none"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
          {/* Column 1: Scroll Up */}
          <div className="group h-full overflow-hidden hidden md:block">
            <div className="animate-[scrollUp_35s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col">
              {col1.map((t, i) => <Card key={i} {...t} />)}
            </div>
          </div>

          {/* Column 2: Scroll Down */}
          <div className="group h-full overflow-hidden">
            <div className="animate-[scrollDown_35s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col">
              {col2.map((t, i) => <Card key={i} {...t} />)}
            </div>
          </div>

          {/* Column 3: Scroll Up */}
          <div className="group h-full overflow-hidden hidden md:block">
            <div className="animate-[scrollUp_40s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col">
              {col3.map((t, i) => <Card key={i} {...t} />)}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-12 flex flex-col items-center gap-2 text-center">
        <p className="font-body text-[15px] text-text">
          <span className="text-gold">★★★★★</span> {SITE.reviews.rating} · {SITE.reviews.count} reseñas en Google
        </p>
        <a
          href={SITE.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 font-body font-medium text-[15px] text-accent hover:text-text transition-colors"
        >
          Mira todas nuestras reseñas en Google
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <style>{`
        @keyframes scrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
