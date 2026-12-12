import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { SITE } from '@/lib/site';

const url = `${SITE.url}/privacidad`;

export const metadata: Metadata = {
  title: 'Política de Privacidad | The Tooth Boutique',
  description: 'Cómo The Tooth Boutique, clínica de ortodoncia en San Salvador, trata los datos que compartes por WhatsApp, en el sitio web y en los formularios.',
  alternates: { canonical: url },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Privacidad"
      h1="Política de Privacidad"
      updated="10 de diciembre de 2026"
      intro={`${SITE.name} es una clínica de ortodoncia ubicada en ${SITE.address.full}. Esta página explica qué datos recibimos cuando visitas ${SITE.url.replace('https://', '')} o nos escribes, para qué los usamos y cómo puedes pedir que los cambiemos o los borremos.`}
      sections={[
        {
          title: 'Qué datos recibimos',
          body: [
            [
              'Lo que nos escribes por WhatsApp, teléfono o correo para agendar una cita: tu nombre, tu número y lo que nos cuentes sobre tu caso.',
              'Lo que envías en el formulario de opinión (review.thetoothboutique.com): tu nombre y tu comentario.',
              'Lo que envías al aplicar a un empleo (unete.thetoothboutique.com): nombre, teléfono, correo, tu CV en PDF y tu mensaje.',
              'Datos de uso del sitio: páginas visitadas, tipo de dispositivo, ciudad aproximada y clics en el botón de WhatsApp.',
            ],
            'Los datos de tu historia clínica se manejan en la clínica y no se recogen en este sitio web.',
          ],
        },
        {
          title: 'Para qué los usamos',
          body: [
            [
              'Responder tus mensajes y agendar tus citas.',
              'Mejorar la atención con base en tus comentarios.',
              'Evaluar aplicaciones de empleo.',
              'Entender cómo se usa el sitio y medir nuestros anuncios.',
            ],
            'No vendemos tus datos a nadie.',
          ],
        },
        {
          title: 'Herramientas de terceros',
          body: [
            'El sitio usa estas herramientas, que pueden guardar cookies o datos de uso en tu navegador:',
            [
              'Google Analytics, para medir visitas.',
              'Meta Pixel (Facebook e Instagram), para medir y mostrar anuncios.',
              'Vercel Analytics, para medir el rendimiento del sitio.',
              'Google Maps, para mostrar el mapa de la clínica.',
              'WhatsApp, cuando eliges escribirnos por ahí.',
            ],
            'Cada una tiene su propia política de privacidad. Puedes bloquear las cookies desde la configuración de tu navegador; el sitio seguirá funcionando.',
          ],
        },
        {
          title: 'Cuánto tiempo los guardamos',
          body: [
            'Guardamos los mensajes y comentarios mientras sean útiles para atenderte. Las aplicaciones de empleo se guardan mientras el proceso de selección esté abierto. Puedes pedir que los borremos antes.',
          ],
        },
        {
          title: 'Tus derechos',
          body: [
            `Puedes pedirnos ver, corregir o borrar tus datos escribiendo a ${SITE.email} o por WhatsApp al ${SITE.phoneDisplay}. Te respondemos en un plazo razonable.`,
          ],
        },
        {
          title: 'Cambios a esta política',
          body: ['Si cambiamos esta política, publicaremos la nueva versión en esta misma página con su fecha.'],
        },
      ]}
    />
  );
}
