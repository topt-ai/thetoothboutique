import type { FAQ } from '@/components/shared/FAQAccordion';
import type { Step } from '@/components/shared/ProcessSteps';
import { SITE } from '@/lib/site';

const PRICE = SITE.prices.profilaxis;

export const limpiezaMeta = {
  path: '/limpieza-dental',
  title: 'Limpieza Dental San Salvador | Limpieza con remoción de manchas en una sola cita · The Tooth Boutique',
  description: 'Limpieza dental en San Salvador que también quita las manchas de café, té, vino y tabaco. Sarro, placa y manchas fuera en una cita. Century Tower, Zona Rosa.',
  ogTitle: 'Limpieza Dental San Salvador con remoción de manchas | The Tooth Boutique',
  image: '/limpieza-dental-san-salvador.webp',
  serviceName: 'Limpieza Dental con Remoción de Manchas en San Salvador',
  serviceDescription: 'Limpieza dental profesional en San Salvador que retira sarro, placa y manchas de café, té, vino y tabaco en la misma cita en The Tooth Boutique.',
};

export const limpiezaHero = {
  breadcrumb: 'Limpieza Dental',
  h1: 'Limpieza Dental en San Salvador',
  eyebrow: 'Con remoción de manchas',
  taglineLine1: 'No es solo una limpieza.',
  taglineLine2: 'También quitamos las manchas.',
  text: 'Retiramos el sarro, la placa y las manchas de café, té, vino y tabaco en la misma cita. Sales con los dientes limpios y en su tono natural.',
  chips: ['Remoción de manchas incluida', 'Una sola cita', 'Con o sin ortodoncia'],
  cta: 'Agenda tu limpieza',
  secondary: { label: 'Ver qué incluye', href: '#que-incluye' },
  image: '/limpieza-dental-san-salvador.webp',
  imageAlt: 'Sillón dental donde se hacen las limpiezas en The Tooth Boutique, Century Tower, San Salvador',
};

export const limpiezaStats = [
  { value: 1, prefix: '', suffix: '', label: 'Sola cita para limpieza y manchas' },
  { value: 6, prefix: '', suffix: '', label: 'Meses entre limpiezas' },
  { value: 4, prefix: '', suffix: ' a 6', label: 'Meses entre limpiezas con ortodoncia' },
];

export const limpiezaSteps: Step[] = [
  { title: 'Revisamos', body: 'Vemos dónde hay sarro, placa y manchas, y cómo están tus encías antes de empezar.' },
  { title: 'Retiramos el sarro', body: 'Limpiamos cada diente, también entre diente y diente y junto a la encía, donde el cepillo no llega.' },
  { title: 'Quitamos las manchas', body: 'Removemos las manchas de café, té, vino y tabaco que se pegan a la superficie del esmalte.' },
  { title: 'Pulimos', body: 'Dejamos el esmalte liso y te damos un espejo para que veas la diferencia ese mismo día.' },
];

export const limpiezaDifference = {
  left: {
    title: 'Lo que muchas limpiezas incluyen',
    tone: 'negative' as const,
    items: ['Quitan la placa visible y poco más', 'Las manchas de café o tabaco se quedan', 'La remoción de manchas es otra cita'],
  },
  right: {
    title: 'La limpieza en The Tooth Boutique',
    tone: 'positive' as const,
    items: [
      'Sarro y placa fuera, también entre dientes y junto a la encía',
      'Remoción de manchas en la misma cita',
      'Esmalte pulido: tus dientes vuelven a su tono natural',
    ],
  },
};

export const limpiezaStains = {
  left: {
    title: 'Lo que la limpieza no cambia',
    tone: 'negative' as const,
    items: ['El color natural de tus dientes', 'Manchas internas por medicamentos, golpes o de nacimiento', 'El color de resinas, coronas o carillas'],
  },
  right: {
    title: 'Lo que sí sale en la limpieza',
    tone: 'positive' as const,
    items: [
      'Manchas de café y té',
      'Manchas de vino tinto y refrescos oscuros',
      'Manchas de tabaco',
      'Sarro y placa acumulados',
      'Manchas alrededor de los brackets',
    ],
  },
  footnote: 'Si quieres tus dientes más blancos que su tono natural, eso ya es blanqueamiento dental. Lo hacemos en la misma clínica y te decimos si te conviene.',
};

export const limpiezaVsBlanqueamiento = {
  columns: ['Limpieza con remoción de manchas', 'Blanqueamiento dental'],
  rows: [
    { label: 'Qué hace', values: ['Retira sarro, placa y las manchas de la superficie del esmalte.', 'Aclara el color del diente con gel profesional y luz LED.'] },
    { label: 'Resultado', values: ['Tus dientes vuelven a su tono natural, limpios y sin manchas.', 'De 5 a 7 tonos más blanco que tu tono natural.'] },
    { label: 'Cada cuánto', values: ['Cada 6 meses. Con brackets o Invisalign, cada 4 a 6 meses.', 'El resultado dura de 1 a 2 años, según tus hábitos.'] },
    { label: 'Ideal si', values: ['Quieres dientes limpios y sin manchas de café, té, vino o tabaco.', 'Ya tienes los dientes limpios y quieres un blanco más claro que el natural.'] },
  ],
  footnote: 'Si quieres las dos cosas, empieza por la limpieza. El blanqueamiento funciona mejor sobre un esmalte limpio.',
};

export const limpiezaDoctor = {
  eyebrow: '// La especialista',
  subtitle: 'Máster en Ortodoncia',
  text: 'En The Tooth Boutique la limpieza es parte de cuidar tu sonrisa completa. Si estás en tratamiento de ortodoncia, mantener tus dientes sin sarro ni manchas cuida tus encías y hace que el resultado se vea mejor al final.',
  bullets: ['Limpieza para pacientes con y sin ortodoncia', 'Remoción de manchas en la misma cita', 'Si vemos algo que necesita atención, te lo decimos'],
};

export const limpiezaFaqs: FAQ[] = [
  {
    question: '¿Cuánto cuesta la limpieza dental?',
    answer: [
      `En The Tooth Boutique la limpieza dental tiene un valor de $${PRICE} dólares y ya incluye la remoción de manchas. No es un cargo aparte: en la misma cita retiramos el sarro, la placa y las manchas de café, té, vino y tabaco.`,
      `Estamos en ${SITE.address.full}. Para agendar, escríbenos por WhatsApp al ${SITE.phoneDisplay}.`,
    ],
  },
  {
    question: '¿La remoción de manchas tiene costo extra?',
    answer: `No. Los $${PRICE} incluyen la limpieza completa y la remoción de manchas. En otros lugares la limpieza básica y el retiro de manchas a veces se cobran por separado. Aquí es un solo precio y una sola cita.`,
  },
  {
    question: '¿Qué manchas quita la limpieza dental?',
    answer: [
      'La limpieza quita las manchas que se pegan a la superficie del esmalte: café, té, vino tinto, refrescos oscuros, tabaco y algunos alimentos con mucho pigmento. También retira el sarro, que es placa endurecida y suele verse amarilla o café junto a la encía y entre los dientes.',
      'Lo que no cambia es el color natural del diente. Tampoco salen las manchas que están dentro del diente, como las causadas por algunos medicamentos, por golpes o las que vienen de nacimiento. Las resinas, coronas y carillas mantienen su color. Si tu caso es así, te lo explicamos en la cita.',
    ],
  },
  {
    question: '¿Es lo mismo una limpieza que un blanqueamiento?',
    answer: [
      'No. La limpieza retira lo que está encima del diente: sarro, placa y manchas de la superficie. Al terminar, tus dientes vuelven a su tono natural, limpios y sin manchas.',
      'El blanqueamiento aclara el color del diente desde adentro con un gel profesional activado con luz LED. Con él los dientes quedan de 5 a 7 tonos más blancos que su tono natural, en una sola sesión de 30 a 40 minutos.',
      'Si quieres las dos cosas, lo ideal es empezar por la limpieza para que el gel actúe sobre un esmalte limpio.',
    ],
  },
  {
    question: '¿Cada cuánto debo hacerme una limpieza dental?',
    answer: 'Se recomienda una limpieza cada 6 meses. Si tienes brackets o usas Invisalign, lo ideal es cada 4 a 6 meses, porque la placa se acumula más fácil alrededor de los brackets y los aditamentos. Si tomas mucho café o fumas, las manchas regresan más rápido y te puede convenir no pasar de los 6 meses.',
  },
  {
    question: '¿Puedo hacerme la limpieza si tengo brackets o Invisalign?',
    answer: [
      'Sí, y es cuando más la necesitas. Alrededor de los brackets se acumula placa y sarro que el cepillo no alcanza, y con el tiempo eso inflama las encías y deja manchas alrededor de cada bracket.',
      'Con Invisalign retiramos los alineadores durante la cita y limpiamos igual que a cualquier paciente. Mantener tus dientes limpios durante la ortodoncia hace que al terminar tu sonrisa se vea pareja, sin marcas.',
    ],
  },
  {
    question: '¿Duele la limpieza dental?',
    answer: 'No debería doler. Si tienes mucho sarro o encías sensibles puedes sentir una molestia leve en algunas zonas. Si pasa, nos avisas y vamos más despacio. Es normal que las encías sangren un poco si estaban inflamadas; con limpiezas regulares y buen cepillado eso mejora.',
  },
  {
    question: '¿Qué pasa si no me hago limpiezas dentales?',
    answer: [
      'La placa que no se retira se endurece y se convierte en sarro. El sarro ya no sale con el cepillo ni con hilo dental, solo con una limpieza profesional.',
      'Con el tiempo el sarro inflama las encías, que empiezan a sangrar al cepillarte, y puede causar mal aliento. Además atrapa pigmentos, así que los dientes se ven más amarillos o con manchas. Una limpieza cada 6 meses evita que esto avance.',
    ],
  },
  {
    question: '¿Cómo mantengo mis dientes sin manchas después de la limpieza?',
    answer: [
      'Cepíllate dos veces al día y usa hilo dental una vez al día, sobre todo entre los dientes de enfrente, donde las manchas se notan más.',
      'No tienes que dejar el café. Ayuda tomar las bebidas oscuras con pajilla, enjuagarte con agua después y cepillarte unos 30 minutos después de comer. Y vuelve a tu limpieza cada 6 meses: así las manchas no tienen tiempo de acumularse.',
    ],
  },
  {
    question: '¿Cómo agendo mi limpieza dental?',
    answer: `Escríbenos por WhatsApp al ${SITE.phoneDisplay} y te damos un horario. Atendemos ${SITE.hours.weekdays.toLowerCase()} y ${SITE.hours.saturday.toLowerCase()}, en ${SITE.address.full}.`,
  },
];
