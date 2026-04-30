/* ============================================================
   CEFREDENT — SITE CONFIG
   All brand-specific values for cefredent.com
   Loaded before any section scripts.
   ============================================================ */

window.CEFREDENT_CONFIG = {

  /* ---------- Brand ---------- */
  brand: {
    name: 'Cefredent',
    tagline: 'Centro de Fresado & Laboratorio Dental en Bogotá',
  },

  /* ---------- Colors (mirrors CSS variables) ---------- */
  colors: {
    primary:   '#003165',   /* --color-primary: dark navy */
    accent:    '#72C5DD',   /* --color-accent: light cyan */
    black:     '#000000',
    white:     '#ffffff',
  },

  /* ---------- Assets ---------- */
  assets: {
    logoNav:    'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67ca5207b326535c3186d14e.png',
    logoFooter: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67ccfe8c04d6592285352ede.jpeg',

    heroBg:     'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a0a71031c9c23c97758b.jpeg',
    heroBadgeDesktop: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/68f03b63f074ed7e2d8793bb.png',
    heroBadgeMobile:  'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5b3ef5106d5596c32bc4a.png',

    nosotrosBadge: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/68f03b63f074ed7e2d8793bb.png',
    nosotrosVideo: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67cc7503ceacb1646e0a4d13.mp4',

    officePhoto: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67cd03bb3d108850afd7e675.jpeg',
  },

  /* ---------- Contact ---------- */
  contact: {
    whatsappUrl:  'https://wa.me/573107681514?text=Hola,%20estoy%20interesado%20en%20sus%20servicios.',
    phone1:       '3107681514',
    phone1Label:  '(+57) 310 768 1514',
    phone2:       '3105893503',
    phone2Label:  '(+57) 310 589 3503',
    email:        'cefredentlab@gmail.com',
    address:      'Calle 125 Bis # 20-75. Oficina 206.',
    hoursWeekday: 'Lunes-Viernes: 7 am a 5 pm',
    hoursWeekend: 'Sábado/Domingo: Cerrado',
    mapPlaceId:   'ChIJ5yd1KbWaP44RZJ5GNZH83Hs',
    mapUrl:       'https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJ5yd1KbWaP44RZJ5GNZH83Hs',
  },

  /* ---------- Navigation links ---------- */
  navLinks: [
    { label: 'Nosotros',  href: '#section-nosotros' },
    { label: 'Servicios', href: '#section-servicios' },
    { label: 'Productos', href: '#section-productos' },
    { label: 'Contacto',  href: '#section-contacto' },
  ],

  /* ---------- Servicios ---------- */
  servicios: [
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1f81031c9cc08977e2a.png',
      label: 'Impresión Digital',
      href:  'https://cefredent.com/impresion-digital',
      desc:  'Capturamos tus detalles con precisión absoluta para agilizar y mejorar cada tratamiento.',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1f88b28014486c17861.png',
      label: 'Centro de Fresado',
      href:  'https://cefredent.com/fresado',
      desc:  'Brindamos alta calidad y durabilidad en tus prótesis gracias a un fresado de vanguardia.',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1f88b280139b6c17860.png',
      label: 'Impresión 3D',
      href:  'https://cefredent.com/impresion-3d',
      desc:  'Damos vida a tus diseños de forma rápida y confiable, logrando resultados sobresalientes.',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1f87a118622e674ff7a.png',
      label: 'Fotografía Dental',
      href:  'https://cefredent.com/fotografia',
      desc:  'Registramos cada detalle de tu sonrisa con imágenes profesionales, optimizando los resultados en cada caso.',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1f87a11867c5a74ff7d.png',
      label: 'Toma de Color',
      href:  'https://cefredent.com/toma-color',
      desc:  'Ajustamos el tono exacto de tu prótesis para lucir una sonrisa armónica y natural.',
    },
  ],

  /* ---------- Productos ---------- */
  productos: [
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1e41031c9b5ec977a18.png',
      label: 'Zirconio',
      href:  'https://cefredent.com/zirconio',
      desc:  'Asegura una sonrisa resistente y con un acabado natural gracias a su alta dureza y estética.',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5a1e41b97ac6936ff125d.png',
      label: 'Disilicato de Litio',
      href:  'https://cefredent.com/disilicato',
      desc:  'Ofrece un equilibrio perfecto entre fuerza y translucidez para lograr resultados duraderos y estéticos.',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67d5b5f41b97ac138dff2dac.png',
      label: 'Metal Cerámica',
      href:  'https://cefredent.com/ceramica',
      desc:  'Combina la solidez de una base metálica con la elegancia de la cerámica, brindando una solución resistente y armoniosa.',
    },
  ],

  /* ---------- Social / Instagram grid ---------- */
  social: {
    instagram: 'https://www.instagram.com/cefredentlaboratorio/',
    facebook:  'https://www.facebook.com/Cefredent',
  },

  instagramPosts: [
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67ce09362d5867d95436ad31.jpeg',
      href:  'https://www.instagram.com/p/DGWj6fYBpUJ/',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67ce093654acb45d9ed9873b.jpeg',
      href:  'https://www.instagram.com/p/DGwOMEYR87T/',
    },
    {
      image: 'https://assets.cdn.filesafe.space/mG4qG5wxo7WnpMQqtQZU/media/67ce093654acb4e51bd9873a.jpeg',
      href:  'https://www.instagram.com/p/DG3ZHU3P6L2/',
    },
  ],

  /* ---------- Footer nav ---------- */
  footerNav: {
    servicios: [
      { label: 'Impresión Digital Oral', href: 'https://cefredent.com/impresion-digital' },
      { label: 'Centro de Fresado',      href: 'https://cefredent.com/fresado' },
      { label: 'Impresión 3D',           href: 'https://cefredent.com/impresion-3d' },
      { label: 'Fotografía Dental',      href: 'https://cefredent.com/fotografia' },
      { label: 'Toma de Color',          href: 'https://cefredent.com/toma-color' },
    ],
    productos: [
      { label: 'Zirconio',          href: 'https://cefredent.com/zirconio' },
      { label: 'Disilicato de Litio', href: 'https://cefredent.com/disilicato' },
      { label: 'Metal Cerámica',    href: 'https://cefredent.com/ceramica' },
    ],
  },

  /* ---------- Copyright ---------- */
  copyright: `Cefredent ${new Date().getFullYear()} ©. Todos los derechos reservados.`,
  developer: { label: 'ViBE', href: 'https://vibe-software.com/' },
};

/* Inject site CSS variables so sections can use them */
(function() {
  const cfg = window.CEFREDENT_CONFIG.colors;
  const root = document.documentElement;
  root.style.setProperty('--color-primary', cfg.primary);
  root.style.setProperty('--color-accent',  cfg.accent);
  root.style.setProperty('--color-text',    cfg.black);
  root.style.setProperty('--color-white',   cfg.white);
})();
