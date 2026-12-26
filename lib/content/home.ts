import type { FAQ } from '@/components/shared/FAQAccordion';
import { SITE } from '@/lib/site';

export const homeMeta = {
  title: 'Mejor Ortodoncista San Salvador - The Tooth Boutique - Invisalign, Brackets Metálicos y Cerámicos, Blanqueamiento Dental y Alineadores Invisibles cerca de mí',
  description: 'Clínica de ortodoncia en San Salvador especializada en Invisalign, brackets metálicos, cerámicos, autoligados y blanqueamiento dental. Zona Rosa, Century Tower. Agenda tu consulta.',
  ogTitle: 'Ortodoncista San Salvador | Invisalign, Brackets y Blanqueamiento – The Tooth Boutique',
  ogDescription: 'Clínica de ortodoncia en San Salvador especializada en Invisalign, brackets y blanqueamiento dental. Zona Rosa, Century Tower.',
  twitterTitle: 'Ortodoncista San Salvador | The Tooth Boutique',
  twitterDescription: 'Invisalign, brackets y blanqueamiento dental en San Salvador. Zona Rosa, Century Tower.',
};

export const homeFaqs: FAQ[] = [
  {
    question: '¿Cuál es la diferencia entre Invisalign y brackets?',
    answer: 'Invisalign usa alineadores transparentes removibles, sin alambres ni brackets visibles. Los brackets son fijos y pueden ser metálicos, cerámicos o autoligados. Ambos corrigen los mismos problemas; la diferencia está en la estética, la comodidad y el estilo de vida de cada paciente.',
  },
  {
    question: '¿Hacen blanqueamiento dental en la misma clínica?',
    answer: 'Sí. Ofrecemos blanqueamiento dental profesional con resultados de 5 a 7 tonos más blanco en una sola sesión de 30 a 40 minutos.',
  },
  {
    question: '¿Qué incluye la evaluación inicial?',
    answer: 'La evaluación incluye revisión clínica completa, escaneo 3D con tecnología iTero, fotografías extraorales e intraorales, radiografía panorámica y cefalométrica para analizar tu caso en detalle.',
  },
  {
    question: '¿Puedo iniciar tratamiento si ya tengo uno comenzado en otro lugar?',
    answer: 'Sí. Realizamos todos los estudios necesarios para analizar tu caso a fondo y te damos un plan de tratamiento detallado con las opciones disponibles para continuar o retomar tu ortodoncia.',
  },
  {
    question: '¿Puedo cambiar a Invisalign si ya empecé con brackets?',
    answer: 'Sí, en muchos casos se puede. Depende de la etapa en que va tu tratamiento. Muchos pacientes hacen el cambio porque Invisalign es más cómodo y casi no se nota. En la evaluación la doctora revisa tu caso y te dice si conviene.',
  },
  {
    question: '¿Dónde está ubicada The Tooth Boutique?',
    answer: `Estamos en ${SITE.address.full}.`,
  },
  {
    question: '¿Cuánto cuesta la primera consulta o evaluación?',
    answer: `La evaluación de ortodoncia tiene un valor de $${SITE.prices.evaluacion} dólares y ya incluye todo: evaluación clínica con la Dra. Melissa Reneé, escaneo 3D con tecnología iTero, radiografía panorámica y cefalométrica, fotografías intraorales y extraorales, diagnóstico y plan de tratamiento. No te cobramos nada más ese día.`,
  },
  {
    question: '¿Y si ya tengo radiografías recientes?',
    answer: `Tráelas. Si tus radiografías panorámica y cefalométrica tienen menos de 6 meses y la doctora confirma que tienen buena calidad, la evaluación queda en $${SITE.prices.evaluacionConRadiografias} dólares. Si no se ven bien, hay que tomarlas de nuevo en la clínica y aplica el precio completo.`,
  },
  {
    question: '¿Cada cuánto debo hacerme una limpieza dental profesional?',
    answer: `Se recomienda una profilaxis o limpieza dental profesional cada 6 meses. En The Tooth Boutique tiene un valor de $${SITE.prices.profilaxis} dólares.`,
  },
  {
    question: '¿La profilaxis dental quita las manchas de los dientes?',
    answer: 'Sí. La limpieza profesional remueve las manchas superficiales causadas por café, té, tabaco y alimentos, además de eliminar placa y sarro. Para aclarar el color natural del diente varios tonos, el tratamiento indicado es el blanqueamiento dental.',
  },
  {
    question: '¿Puedo hacerme una limpieza dental si ya tengo ortodoncia?',
    answer: 'Sí. Se recomienda una limpieza dental cada 4 a 6 meses, ya sea que tengas tratamiento de brackets o Invisalign, para mantener las encías sanas y los dientes limpios durante la ortodoncia.',
  },
  {
    question: '¿Hacen los retenedores en la clínica?',
    answer: 'Sí. Tenemos impresora 3D en la clínica y fabricamos los retenedores transparentes con el escaneo 3D de tu sonrisa, sin mandarlos a un laboratorio externo. Por eso la entrega es más rápida y, si tu caso lo permite, es el mismo día. Tu escaneo queda guardado, así que si necesitas uno nuevo no empezamos de cero.',
  },
  {
    question: '¿Qué es el láser de fotobiomodulación y cuándo se usa?',
    answer: 'Es un complemento opcional que puedes agregar a tu tratamiento de Invisalign o brackets. Se aplica en las citas de control, ayuda a acelerar el tratamiento y a reducir el dolor después de cada ajuste. Tú decides si lo incluyes en tu plan.',
  },
];
