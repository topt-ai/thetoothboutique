import type { Metadata } from 'next';
import ServiceHero from '@/components/shared/ServiceHero';
import NumbersSection from '@/components/limpieza/NumbersSection';
import StainSection from '@/components/limpieza/StainSection';
import ProcessSteps from '@/components/shared/ProcessSteps';
import TwoPanelList from '@/components/shared/TwoPanelList';
import ComparisonTable from '@/components/shared/ComparisonTable';
import StatementStrip from '@/components/shared/StatementStrip';
import DoctorMini from '@/components/shared/DoctorMini';
import FAQAccordion from '@/components/shared/FAQAccordion';
import RelatedServices from '@/components/shared/RelatedServices';
import CTABanner from '@/components/shared/CTABanner';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import {
  limpiezaMeta as m,
  limpiezaHero,
  limpiezaSteps,
  limpiezaDifference,
  limpiezaStains,
  limpiezaVsBlanqueamiento,
  limpiezaDoctor,
  limpiezaFaqs,
} from '@/lib/content/limpieza';
import { graph, clinicRef, doctorNode, webPageNode, serviceNode, offeredServiceNode, faqNode, howToNode, breadcrumbNode } from '@/lib/schema';

export const metadata: Metadata = {
  title: m.title,
  description: m.description,
  alternates: { canonical: `${SITE.url}${m.path}` },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  openGraph: { title: m.ogTitle, description: m.description, url: `${SITE.url}${m.path}`, images: [m.image] },
  twitter: { title: m.ogTitle, description: m.description, images: [m.image] },
};

const service = serviceNode({
  path: m.path,
  name: m.serviceName,
  description: m.serviceDescription,
  image: m.image,
  howPerformed: 'Revisión de dientes y encías, retiro de sarro y placa en cada diente y entre dientes, remoción de manchas superficiales de café, té, vino y tabaco, y pulido del esmalte, todo en una sola cita.',
  followup: 'Limpieza cada 6 meses, o cada 4 a 6 meses durante el tratamiento de ortodoncia.',
});

const jsonLd = graph([
  clinicRef(),
  doctorNode(),
  webPageNode({ path: m.path, name: m.title, description: m.description, about: { '@id': service['@id'] }, lastReviewed: '2026-12-12' }),
  service,
  offeredServiceNode({
    path: m.path,
    name: m.serviceName,
    description: m.serviceDescription,
    offer: { name: 'Limpieza dental con remoción de manchas', price: SITE.prices.profilaxis },
  }),
  faqNode(limpiezaFaqs),
  howToNode('Limpieza dental con remoción de manchas en The Tooth Boutique', 'Qué incluye la limpieza dental con remoción de manchas, paso a paso.', limpiezaSteps),
  breadcrumbNode([{ name: 'Limpieza Dental', path: m.path }]),
]);

export default function LimpiezaPage() {
  return (
    <main>
      <JsonLd data={jsonLd} />
      <ServiceHero {...limpiezaHero} imagePosition="center 30%" />
      <NumbersSection />
      <ProcessSteps
        id="que-incluye"
        eyebrow="// Qué incluye"
        titleLine1="Limpieza y manchas."
        titleLine2="En la misma cita."
        intro="Todo esto pasa en la misma cita. No tienes que regresar otro día para quitar las manchas."
        steps={limpiezaSteps}
        bg="bg"
      />
      <StainSection />
      <TwoPanelList
        eyebrow="// Por qué es diferente"
        titleLine1="No es la limpieza"
        titleLine2="que ya conoces."
        intro="Una limpieza rápida deja los dientes sin placa. La nuestra también les quita las manchas, en la misma cita."
        left={limpiezaDifference.left}
        right={limpiezaDifference.right}
      />
      <ComparisonTable
        eyebrow="// Limpieza o blanqueamiento"
        title="¿Cuál necesitas?"
        intro="Las dos dejan tu sonrisa más clara, pero no hacen lo mismo. Así se comparan."
        columns={limpiezaVsBlanqueamiento.columns}
        rows={limpiezaVsBlanqueamiento.rows}
        footnote={limpiezaVsBlanqueamiento.footnote}
        bg="bg"
      />
      <TwoPanelList
        eyebrow="// Manchas"
        titleLine1="Qué manchas salen"
        titleLine2="y cuáles no."
        intro="La limpieza quita lo que está encima del esmalte. Lo que viene de adentro del diente necesita otro tratamiento."
        left={limpiezaStains.left}
        right={limpiezaStains.right}
        footnote={limpiezaStains.footnote}
      />
      <StatementStrip line1="Una limpieza normal deja tus dientes limpios." line2="La nuestra también les quita las manchas." />
      <DoctorMini {...limpiezaDoctor} bg="surface" />
      <FAQAccordion title="Preguntas frecuentes sobre limpieza dental" faqs={limpiezaFaqs} />
      <RelatedServices current="limpieza" />
      <CTABanner
        line1="Dientes limpios y sin manchas"
        line2="en una sola cita."
        text="Sarro, placa y manchas de café, té, vino y tabaco fuera en una sola cita. Escríbenos y agendamos."
        cta="Agendar limpieza por WhatsApp"
      />
    </main>
  );
}
