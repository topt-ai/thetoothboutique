import { SITE, DOCTOR, CLINIC_ID, WEBSITE_ID } from './site';
import type { FAQ } from '@/components/shared/FAQAccordion';
import type { Step } from '@/components/shared/ProcessSteps';

const abs = (path: string) => `${SITE.url}${path}`;
const joinAnswer = (a: string | string[]) => (Array.isArray(a) ? a.join(' ') : a);

// Reseñas visibles en la sección de testimonios (home y página de la doctora). Texto tal cual
// aparece en Google; nombre completo como lo publicó cada paciente.
export const REVIEWS = [
  { name: 'Katherine P.', text: 'Increíble el cambio que he visto en tan poco tiempo con usted, la mejor sin duda', image: '/katherine-p-testimonio-paciente.webp' },
  { name: 'Jose David Nerio', text: 'Me gusto mucho la atención personalizada que prestan, y me gustaron mucho las instalaciones, ya que tiene equipos muy modernos. Es una clínica 5 estrellas', image: '/jose-n-testimonio-paciente.webp' },
  { name: 'Isai Nerio', text: 'Super recomendado !!! Disfrute mucho mi tratamiento, tuve resultados muy satisfactorios; el tratamiento que en otros lugares me decían que se tardaría entre 2 años y medio o 3 aproximadamente, salió en solo un año y medio con ella, realmente fue una de las mejores decisiones de mi vida. Quiero resaltar que el lugar es muy moderno, cómodo y aseado, además, la atención de la doctora muy profesional y jovial que hace que tengas una muy buena experiencia en cada cita. Les prometo que no se arrepentirán!!!.', image: '/isai-n-testimonio-paciente.webp' },
  { name: 'Meybel C.', text: 'Encantada con los resultados', image: '/meybel-c-testimonio-paciente.webp' },
  { name: 'Diego Alexander Carranza', text: 'La mejor clínica que existe, la atención fue muy buena y cómoda, la clínica siempre se mantiene ordenada y limpia, sintiéndote comodo siempre y lo mejor es que ponen muy buena música', image: '/diego-c-testimonio-paciente.webp' },
  { name: 'Douglas Geovanny Arévalo Meléndez', text: 'Un lugar muy bonito para la atención de los clientes, esta a la banguardia de la tecnología, cuenta con personal muy amable y profesional. Totalmente satisfecho de la atención. 100% lo recomiendo', image: '/geovanny-a-testimonio-paciente.webp' },
  { name: 'Carlos Esau Hernández Carranza', text: 'Ha sido una de las mejores experiencias en cuanto a la atención y la calidez humana, desde las instalaciones, la tecnología y sobre todo el sistema de calidad, les doy un 100, la Dra. Melissa y su staff desde el inicio buscaron alternativas particulares a mi caso; resaltar que sus servicios también están al alcance de todo tipo de bolsillos pero sin afectar la buena atención, finalmente no quiero dejar de mencionar el buen lazo que el equipo de tooth boutique forma con sus pacientes desde el respeto y el profesionalismo, Gracias por ayudarme a tener una mejor sonrisa.', image: '/carlos-h-testimonio-paciente.webp' },
  { name: 'Eduardo B.', text: 'Muy buena atención y resultados increíbles.', image: '/eduardo-b-testimonio-paciente.webp' },
  { name: 'Shamby Torres', text: 'La mejor clínica de ortodoncia de todo sivar!!', image: '/shamby-t-testimonio-paciente.webp' },
];

const address = {
  '@type': 'PostalAddress',
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.locality,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postalCode,
  addressCountry: SITE.address.country,
};

const areaServed = SITE.areas.map((area) => ({ '@type': area.type, name: area.name }));

const procedure = (name: string, description: string) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'MedicalProcedure', name, description },
});

// Catálogo en 4 pilares, espejo de la jerarquía visible de la home.
const offerCatalog = {
  '@type': 'OfferCatalog',
  name: 'Servicios de The Tooth Boutique',
  itemListElement: [
    {
      '@type': 'OfferCatalog',
      name: 'Invisalign: ortodoncia invisible',
      itemListElement: [
        procedure('Invisalign', 'Alineadores transparentes Invisalign con escaneo iTero 3D. Invisalign Doctor Provider. Tratamiento aproximado de 18 a 24 meses, según el caso.'),
        procedure('Ortodoncia para Adultos', 'Tratamientos de ortodoncia para adultos y profesionales con opciones discretas como Invisalign y brackets cerámicos.'),
      ],
    },
    {
      '@type': 'OfferCatalog',
      name: 'Brackets: metálicos, cerámicos y autoligados',
      itemListElement: [
        procedure('Brackets Metálicos', 'Brackets metálicos tradicionales, la opción más probada y asequible.'),
        procedure('Brackets Cerámicos', 'Brackets cerámicos estéticos del color del diente.'),
        procedure('Brackets Autoligados', 'Brackets autoligados con menos fricción, para tratamientos más rápidos y menos citas de ajuste.'),
      ],
    },
    {
      '@type': 'OfferCatalog',
      name: 'Blanqueamiento dental y limpieza profesional',
      itemListElement: [
        procedure('Blanqueamiento Dental', `Blanqueamiento dental profesional con resultados de 5 a 7 tonos más blanco en una sola sesión de 30 a 40 minutos, con un costo de $${SITE.prices.blanqueamiento} y la revisión previa incluida.`),
        procedure('Limpieza Dental con Remoción de Manchas', `Limpieza dental profesional que elimina placa, sarro y manchas de café, té, vino y tabaco en la misma cita. Recomendada cada 6 meses, con un costo de $${SITE.prices.profilaxis} con la remoción de manchas incluida.`),
      ],
    },
    {
      '@type': 'OfferCatalog',
      name: 'Evaluación, diagnóstico y seguimiento',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Evaluación de ortodoncia con todo incluido',
          price: String(SITE.prices.evaluacion),
          priceCurrency: 'USD',
          itemOffered: { '@type': 'MedicalProcedure', name: 'Consulta de Ortodoncia', description: 'Evaluación inicial con todo incluido: evaluación clínica, escaneo 3D iTero, radiografía panorámica y cefalométrica, fotografías intraorales y extraorales, diagnóstico y plan de tratamiento personalizado. Sin cargos adicionales.' },
        },
        {
          '@type': 'Offer',
          name: 'Evaluación de ortodoncia con radiografías propias',
          price: String(SITE.prices.evaluacionConRadiografias),
          priceCurrency: 'USD',
          itemOffered: { '@type': 'MedicalProcedure', name: 'Consulta de Ortodoncia con radiografías recientes', description: 'Evaluación de ortodoncia para pacientes que traen radiografía panorámica y cefalométrica de menos de 6 meses, con calidad aprobada por la doctora. Incluye evaluación clínica, escaneo 3D, fotografías, diagnóstico y plan de tratamiento.' },
        },
        procedure('Retenedores', 'Retenedores fijos y removibles para mantener la posición de los dientes después del tratamiento de ortodoncia. Los removibles se imprimen en 3D en la clínica a partir del escaneo del paciente, con entrega más rápida y muchas veces el mismo día.'),
        procedure('Láser de fotobiomodulación (complemento opcional)', 'Complemento opcional al tratamiento de Invisalign o brackets, aplicado en las citas de control. Ayuda a acelerar el tratamiento y a reducir el dolor después de cada ajuste. El paciente decide si lo incluye en su plan.'),
      ],
    },
  ],
};

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    inLanguage: 'es-SV',
    publisher: { '@id': CLINIC_ID },
  };
}

// Nodo completo de la clínica (solo en home).
export function clinicNode() {
  return {
    '@type': ['Dentist', 'LocalBusiness'],
    '@id': CLINIC_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: SITE.url,
    logo: abs(SITE.images.logo),
    image: abs(SITE.images.og),
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: '$$',
    foundingDate: SITE.founded,
    founder: { '@id': DOCTOR.id },
    employee: { '@id': DOCTOR.id },
    medicalSpecialty: 'Dentistry',
    address,
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    areaServed,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:30', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '17:00' },
    ],
    hasOfferCatalog: offerCatalog,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: SITE.reviews.rating, reviewCount: String(SITE.reviews.count), bestRating: '5', worstRating: '1' },
    review: REVIEWS.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
      itemReviewed: { '@id': CLINIC_ID },
    })),
    hasMap: SITE.mapUrl,
    paymentAccepted: ['Cash', 'Credit Card', 'Debit Card'],
    currenciesAccepted: 'USD',
    sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.tiktok],
  };
}

// Nodo mínimo de la clínica para que provider/@id resuelva en páginas interiores.
export function clinicRef() {
  return {
    '@type': ['Dentist', 'LocalBusiness'],
    '@id': CLINIC_ID,
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address,
    image: abs(SITE.images.og),
  };
}

// Persona: la doctora. En schema.org Physician y Dentist son tipos de organización,
// por eso la persona va como Person con ocupación y credenciales.
export function doctorNode() {
  return {
    '@type': 'Person',
    '@id': DOCTOR.id,
    name: DOCTOR.name,
    url: DOCTOR.url,
    image: DOCTOR.image,
    jobTitle: DOCTOR.jobTitle,
    worksFor: { '@id': CLINIC_ID },
    hasOccupation: { '@type': 'Occupation', name: 'Ortodoncista', occupationLocation: { '@type': 'City', name: 'San Salvador' } },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: DOCTOR.credentials.undergradUniversity },
      { '@type': 'CollegeOrUniversity', name: DOCTOR.credentials.masterUniversity },
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: DOCTOR.credentials.master, recognizedBy: { '@type': 'CollegeOrUniversity', name: DOCTOR.credentials.masterUniversity } },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: DOCTOR.credentials.invisalign, recognizedBy: { '@type': 'Organization', name: 'Align Technology' } },
    ],
    knowsAbout: ['Ortodoncia', 'Invisalign', 'Brackets autoligados', 'Ortodoncia para adultos', 'Escaneo intraoral iTero'],
    sameAs: [SITE.social.tiktok],
  };
}

type PageArgs = { path: string; name: string; description: string; about?: object; lastReviewed?: string };

export function webPageNode({ path, name, description, about, lastReviewed = '2026-09-06' }: PageArgs) {
  return {
    '@type': 'MedicalWebPage',
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: 'es-SV',
    isPartOf: { '@id': WEBSITE_ID },
    about: about ?? { '@id': CLINIC_ID },
    reviewedBy: { '@id': DOCTOR.id },
    lastReviewed,
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE.url },
      ...items.map((it, i) => ({ '@type': 'ListItem', position: i + 2, name: it.name, item: abs(it.path) })),
    ],
  };
}

export function faqNode(faqs: FAQ[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: joinAnswer(f.answer) },
    })),
  };
}

export function howToNode(name: string, description: string, steps: Step[]) {
  return {
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })),
  };
}

type ServiceArgs = { path: string; name: string; description: string; image?: string; howPerformed?: string; followup?: string };

// El tratamiento como procedimiento médico: solo campos que MedicalProcedure admite.
// Quién lo ofrece, dónde y a qué precio va en offeredServiceNode.
export function serviceNode({ path, name, description, image, howPerformed, followup }: ServiceArgs) {
  return {
    '@type': 'MedicalProcedure',
    '@id': `${abs(path)}#service`,
    name,
    description,
    url: abs(path),
    image: image ? abs(image) : undefined,
    procedureType: 'https://schema.org/NoninvasiveProcedure',
    howPerformed,
    followup,
  };
}

// El tratamiento como servicio de la clínica: proveedor, zonas y precio de la evaluación.
// category apunta al MedicalProcedure de la misma página.
// offer: por defecto la evaluación de ortodoncia; un servicio con precio fijo (la limpieza) pasa el suyo,
// y null deja el servicio sin Offer.
export function offeredServiceNode({
  path, name, description, offer = { name: 'Evaluación de ortodoncia con todo incluido', price: SITE.prices.evaluacion },
}: Pick<ServiceArgs, 'path' | 'name' | 'description'> & { offer?: { name: string; price: number } | null }) {
  return {
    '@type': 'Service',
    '@id': `${abs(path)}#offered-service`,
    name,
    description,
    url: abs(path),
    category: { '@id': `${abs(path)}#service` },
    provider: { '@id': CLINIC_ID },
    areaServed,
    ...(offer && {
      offers: {
        '@type': 'Offer',
        name: offer.name,
        price: String(offer.price),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: abs(path),
      },
    }),
  };
}

export function graph(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
