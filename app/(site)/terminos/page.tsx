import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { SITE } from '@/lib/site';

const url = `${SITE.url}/terminos`;

export const metadata: Metadata = {
  title: 'Términos y Condiciones | The Tooth Boutique',
  description: 'Términos de uso del sitio web de The Tooth Boutique, clínica de ortodoncia en San Salvador: información, precios, citas y enlaces.',
  alternates: { canonical: url },
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <LegalPage
      eyebrow="Términos"
      h1="Términos y Condiciones"
      updated="10 de diciembre de 2026"
      intro={`Estos términos aplican al uso del sitio ${SITE.url.replace('https://', '')}, de ${SITE.name}, clínica de ortodoncia en ${SITE.address.full}. Al usar el sitio aceptas estos términos.`}
      sections={[
        {
          title: 'La información del sitio no reemplaza una consulta',
          body: [
            'Lo que publicamos sobre Invisalign, brackets, blanqueamiento y otros tratamientos es información general. Cada caso es distinto: el diagnóstico, la duración y el plan de tratamiento se definen en la evaluación con la Dra. Melissa Reneé.',
          ],
        },
        {
          title: 'Precios',
          body: [
            'Los precios que mostramos son de referencia y pueden cambiar sin aviso. El precio de tu tratamiento se confirma en la evaluación, según tu caso.',
          ],
        },
        {
          title: 'Citas',
          body: [
            `Las citas se agendan por WhatsApp o teléfono al ${SITE.phoneDisplay}. Si no puedes asistir, avísanos con anticipación para darle el espacio a otro paciente.`,
          ],
        },
        {
          title: 'Contenido del sitio',
          body: [
            `Los textos, fotos, videos y el logo de este sitio pertenecen a ${SITE.name}. No los copies ni los uses con fines comerciales sin nuestro permiso. Las fotos de pacientes se publican con su autorización.`,
          ],
        },
        {
          title: 'Enlaces a otros sitios',
          body: [
            'El sitio tiene enlaces a WhatsApp, Google Maps, Waze, Instagram, Facebook y TikTok. No controlamos esos sitios ni respondemos por su contenido.',
          ],
        },
        {
          title: 'Privacidad',
          body: ['El uso de tus datos se explica en nuestra Política de Privacidad, en /privacidad.'],
        },
        {
          title: 'Contacto',
          body: [`Si tienes dudas sobre estos términos, escríbenos a ${SITE.email} o por WhatsApp al ${SITE.phoneDisplay}.`],
        },
      ]}
    />
  );
}
