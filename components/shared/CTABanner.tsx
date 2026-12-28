import { SITE } from '@/lib/site';

type Props = {
  line1: string;
  line2: string;
  text: string;
  cta: string;
};

export default function CTABanner({ line1, line2, text, cta }: Props) {
  return (
    <section className="relative w-full bg-bg py-[80px] md:py-[120px] px-6 md:px-[8%] overflow-hidden">
      <div className="relative max-w-[1080px] mx-auto">
        {/* Esferas detrás del vidrio: sin color atrás, el efecto de vidrio no se nota. */}
        <div aria-hidden="true" className="cta-orb cta-orb-dark"></div>
        <div aria-hidden="true" className="cta-orb cta-orb-cyan"></div>
        <div aria-hidden="true" className="cta-orb cta-orb-small"></div>

        <div className="cta-glass relative rounded-[32px] md:rounded-[40px] px-6 py-14 md:px-16 md:py-20 text-center flex flex-col items-center">
          <p className="font-display font-bold text-[clamp(32px,4vw,60px)] text-dark leading-[1.1] mb-5 text-balance">
            {line1}<br />
            <span className="italic font-normal">{line2}</span>
          </p>

          <p className="font-body font-normal text-[16px] md:text-[17px] text-dark/80 max-w-[480px] leading-[1.6] mb-10">{text}</p>

          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-dark hover:bg-[#0B3A47] text-white font-body font-semibold text-[15px] px-10 py-4 rounded-full shadow-[0_8px_24px_rgba(15,76,92,0.28)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark"
          >
            {cta}
          </a>
        </div>
      </div>
    </section>
  );
}
