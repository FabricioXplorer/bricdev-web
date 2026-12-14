export const INITIAL_ROOMS = [
  {
    id: '101',
    name: 'Hab. 101',
    type: 'Matrimonial',
    rate: 180,
    status: 'Disponible',
    guest: null,
    checkOut: null,
    paymentMethod: null,
    cleaning: 'Limpia',
  },
  {
    id: '102',
    name: 'Hab. 102',
    type: 'Doble',
    rate: 220,
    status: 'Ocupada',
    guest: 'Huésped 1',
    checkOut: '16/12/2026',
    paymentMethod: 'QR / Transferencia',
    cleaning: 'Ocupada',
  },
  {
    id: '103',
    name: 'Hab. 103',
    type: 'Simple',
    rate: 120,
    status: 'Disponible',
    guest: null,
    checkOut: null,
    paymentMethod: null,
    cleaning: 'Limpia',
  },
  {
    id: '201',
    name: 'Hab. 201',
    type: 'Cuádruple',
    rate: 320,
    status: 'Ocupada',
    guest: 'Huésped 2',
    checkOut: '15/12/2026',
    paymentMethod: 'Efectivo',
    cleaning: 'Ocupada',
  },
  {
    id: '202',
    name: 'Hab. 202',
    type: 'Doble',
    rate: 220,
    status: 'Reservada',
    guest: 'Huésped 3',
    checkOut: '18/12/2026',
    paymentMethod: 'Tarjeta',
    cleaning: 'Limpia',
  },
  {
    id: '204',
    name: 'Hab. 204',
    type: 'Mantenimiento',
    rate: 180,
    status: 'Mantenimiento',
    guest: null,
    checkOut: null,
    paymentMethod: null,
    cleaning: 'Revisión técnica',
  },
];

export const INITIAL_GUESTS = [
  {
    id: 'G-1',
    name: 'Huésped 1',
    room: '102',
    status: 'Hospedado',
    checkIn: '13/12/2026',
    checkOut: '16/12/2026',
    amount: 660,
    payment: 'QR / Transferencia',
  },
  {
    id: 'G-2',
    name: 'Huésped 2',
    room: '201',
    status: 'Hospedado',
    checkIn: '12/12/2026',
    checkOut: '15/12/2026',
    amount: 960,
    payment: 'Efectivo',
  },
  {
    id: 'G-3',
    name: 'Huésped 3',
    room: '202',
    status: 'Reserva Futura',
    checkIn: '15/12/2026',
    checkOut: '18/12/2026',
    amount: 660,
    payment: 'Tarjeta',
  },
  {
    id: 'G-4',
    name: 'Huésped 4',
    room: '103',
    status: 'Finalizado',
    checkIn: '08/12/2026',
    checkOut: '10/12/2026',
    amount: 240,
    payment: 'Efectivo',
  },
];

export const CATALOG_CATEGORIES = ['Todas las Categorías', 'Joyería', 'Skincare'];

export const CATALOG_BRANDS = [
  'Todas las Marcas',
  'Marca A',
  'Marca B',
  'Marca C',
];

export const CATALOG_PRODUCTS = [
  {
    id: 'P-1',
    name: 'Argollas con Circones',
    category: 'Joyería',
    brand: 'Marca A',
    price: 35,
    stock: 1,
    description:
      'Argollas bañadas con circones blancos de alta luminosidad, cierre seguro y acabado hipoalergénico.',
    accentBg: '#FEF3C7',
    iconType: 'ring',
  },
  {
    id: 'P-2',
    name: 'Espuma Limpiadora Facial',
    category: 'Skincare',
    brand: 'Marca B',
    price: 35,
    stock: 0,
    description:
      'Espuma suave de limpieza profunda que ayuda a retirar impurezas sin resecar la piel.',
    accentBg: '#FCE7F3',
    iconType: 'bottle',
  },
  {
    id: 'P-3',
    name: 'Sérum Calmante Centella',
    category: 'Skincare',
    brand: 'Marca B',
    price: 20,
    stock: 3,
    description:
      'Fórmula ligera que ayuda a calmar rojeces, hidratar y fortalecer la barrera cutánea diaria.',
    accentBg: '#DCFCE7',
    iconType: 'serum',
  },
  {
    id: 'P-4',
    name: 'Aretes Doble Corazón',
    category: 'Joyería',
    brand: 'Marca C',
    price: 43,
    stock: 1,
    description:
      'Aretes estilo poste con diseño de doble corazón y cristales brillantes para uso diario o regalo.',
    accentBg: '#FFE4E6',
    iconType: 'heart',
  },
  {
    id: 'P-5',
    name: 'Aretes Moño con Cristal',
    category: 'Joyería',
    brand: 'Marca A',
    price: 50,
    stock: 2,
    description:
      'Diseño delicado en forma de moño con piedra central engastada y broche cómodo.',
    accentBg: '#FEF9C3',
    iconType: 'bow',
  },
];

export const LANDING_SERVICES = [
  {
    title: 'Identidad & Presencia Digital',
    tag: 'Conversión',
    summary:
      'Estructuras claras que explican qué haces en segundos y guían al visitante hacia una consulta directa.',
    points: [
      'Carga rápida en móvil',
      'Secciones enfocadas en confianza',
      'CTA directo a WhatsApp',
    ],
  },
  {
    title: 'Captación de Clientes Locales',
    tag: 'Visibilidad',
    summary:
      'Diseñado para que negocios y profesionales presenten sus servicios con orden y credibilidad.',
    points: [
      'Arquitectura SEO limpia',
      'Testimonios y casos reales',
      'Sección de preguntas frecuentes',
    ],
  },
  {
    title: 'Escalable a Sistemas y Catálogos',
    tag: 'Crecimiento',
    summary:
      'Empieza con una landing o sitio corporativo y súmale módulos de gestión o catálogo cuando lo necesites.',
    points: [
      'Componentes reutilizables',
      'Paneles y formularios a medida',
      'Acompañamiento técnico',
    ],
  },
];

export const LANDING_FAQS = [
  {
    q: '¿Cuánto tiempo toma tener lista una página web o landing comercial?',
    a: 'Una landing o sitio corporativo base suele tomar entre 5 y 10 días hábiles según la claridad del contenido y las revisiones acordadas.',
  },
  {
    q: '¿La página se adapta bien a celulares y tablets?',
    a: 'Sí, cada vista se construye bajo diseño responsive para que formularios, botones de WhatsApp y secciones se lean con comodidad en cualquier pantalla.',
  },
  {
    q: '¿Qué pasa si más adelante necesito un sistema o catálogo?',
    a: 'La arquitectura puede ampliarse por etapas sin empezar de cero: puedes sumar catálogos con pedido por WhatsApp o paneles administrativos a medida.',
  },
];