// Plantilla de las páginas legales (privacidad y términos): texto plano, sin animaciones.
export type LegalSection = { title: string; body: (string | string[])[] };

export default function LegalPage({
  eyebrow,
  h1,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  h1: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main className="px-8 md:px-[8%] pt-40 pb-24">
      <article className="max-w-[760px] mx-auto">
        <span className="font-mono text-[11px] text-accent tracking-[0.12em] uppercase mb-6 block">// {eyebrow}</span>
        <h1 className="font-display font-bold text-[clamp(36px,5vw,56px)] text-text leading-[1.1] mb-4">{h1}</h1>
        <p className="font-body font-light text-[13px] text-muted mb-10">Última actualización: {updated}</p>
        <p className="font-body font-light text-[17px] text-text/80 leading-[1.7] mb-12">{intro}</p>
        {sections.map((s) => (
          <section key={s.title} className="mb-10">
            <h2 className="font-display font-bold text-[22px] text-text mb-4">{s.title}</h2>
            {s.body.map((b, i) =>
              Array.isArray(b) ? (
                <ul key={i} className="list-disc pl-6 space-y-2 mb-4">
                  {b.map((li) => (
                    <li key={li} className="font-body font-light text-[16px] text-text/80 leading-[1.7]">{li}</li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="font-body font-light text-[16px] text-text/80 leading-[1.7] mb-4">{b}</p>
              ),
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
