// Datos canónicos del negocio (NAP). Toda mención en el sitio y en el schema sale de aquí.
export const SITE = {
  url: 'https://thetoothboutique.com',
  name: 'The Tooth Boutique',
  alternateName: 'Tooth Boutique',
  phone: '+50379056000',
  phoneDisplay: '+503 7905 6000',
  whatsapp: 'https://wa.me/50379056000',
  email: 'hola@thetoothboutique.com',
  address: {
    // Igual al perfil de Google, letra por letra. street + locality = full.
    street: 'Bulevar del Hipódromo #293, Century Tower, Locales 2A y 2B, Colonia San Benito',
    full: 'Bulevar del Hipódromo #293, Century Tower, Locales 2A y 2B, Colonia San Benito, San Salvador',
    locality: 'San Salvador',
    region: 'San Salvador',
    postalCode: '1101',
    country: 'SV',
    countryName: 'El Salvador',
  },
  geo: { lat: '13.6912581', lng: '-89.2373773' },
  hours: {
    weekdays: 'Lunes a Viernes 9:30 a.m. a 6:00 p.m.',
    saturday: 'Sábado 10:00 a.m. a 5:00 p.m.',
    short: 'Lun a Vie 9:30 a 6:00 p.m. · Sáb 10:00 a 5:00 p.m.',
  },
  placeId: 'ChIJx2ygEgAxY48RnHlQz5Fv2gI',
  mapUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJx2ygEgAxY48RnHlQz5Fv2gI',
  // Mapa del propio Perfil de Google (Maps > Compartir > Insertar un mapa): al hacer clic abre el perfil, no un pin suelto.
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.44776506943!2d-89.2373975!3d13.691309200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f63310012a06cc7%3A0x2da6f91cf50799c!2sThe%20Tooth%20Boutique!5e0!3m2!1ses!2ssv!4v1796922694995!5m2!1ses!2ssv',
  wazeUrl:
    'https://ul.waze.com/ul?place=ChIJx2ygEgAxY48RnHlQz5Fv2gI&ll=13.69125810%2C-89.23737730&navigate=yes',
  reviewUrl: 'https://review.thetoothboutique.com',
  // Calificación y total de reseñas del perfil de Google. Actualizar cuando cambie el total.
  reviews: { rating: '5.0', count: 145 },
  // Abre directamente la lista de reseñas del perfil de Google.
  googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJx2ygEgAxY48RnHlQz5Fv2gI',
  social: {
    instagram: 'https://www.instagram.com/thetoothboutique/',
    facebook: 'https://www.facebook.com/thetoothboutique',
    tiktok: 'https://www.tiktok.com/@dramelissarenee',
  },
  founded: '2020',
  // Zonas de donde llegan los pacientes. type = 'City' para municipios, 'Place' para colonias/zonas.
  // Solo va al schema (areaServed), nunca a copy visible.
  areas: [
    { name: 'San Salvador', type: 'City' },
    { name: 'Antiguo Cuscatlán', type: 'City' },
    { name: 'Santa Tecla', type: 'City' },
    { name: 'Nuevo Cuscatlán', type: 'City' },
    { name: 'Zona Rosa', type: 'Place' },
    { name: 'San Benito', type: 'Place' },
    { name: 'Colonia Escalón', type: 'Place' },
    { name: 'Maquilishuat', type: 'Place' },
    { name: 'Santa Elena', type: 'Place' },
    { name: 'Ciudad Merliot', type: 'Place' },
    { name: 'Jardines de Guadalupe', type: 'Place' },
    { name: 'Lomas de San Francisco', type: 'Place' },
  ],
  images: {
    hero: '/dra-melissa-renee-hero-the-tooth-boutique.webp',
    // Retrato de la doctora: todas las secciones de la Dra. Melissa Reneé.
    doctor: '/main%20tooth.webp',
    logo: '/tooth-logo-v2.webp',
    og: '/main%20tooth.webp',
  },
  prices: {
    // Evaluación de ortodoncia con todo incluido (radiografías incluidas).
    evaluacion: 125,
    // Si el paciente trae radiografías de menos de 6 meses y la doctora aprueba su calidad.
    evaluacionConRadiografias: 75,
    profilaxis: 50,
    // Blanqueamiento: una sesión de 30 a 40 minutos, revisión previa incluida.
    blanqueamiento: 275,
  },
} as const;

export const DOCTOR = {
  id: `${SITE.url}/#dra-melissa`,
  name: 'Dra. Melissa Reneé',
  url: `${SITE.url}/dra-melissa-renee`,
  path: '/dra-melissa-renee',
  jobTitle: 'Ortodoncista',
  image: `${SITE.url}${SITE.images.doctor}`,
  credentials: {
    master: 'Máster en Ortodoncia',
    masterUniversity: 'Universidad Francisco Marroquín',
    undergradUniversity: 'Universidad Evangélica de El Salvador',
    invisalign: 'Invisalign Doctor Provider',
  },
} as const;

export const CLINIC_ID = `${SITE.url}/#clinic`;
export const WEBSITE_ID = `${SITE.url}/#website`;
