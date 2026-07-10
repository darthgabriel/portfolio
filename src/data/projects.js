export const projects = [
  {
    id: 'admonwebv3',
    name: 'AdmonWeb v3',
    description: 'Sistema CRM completo para gestión empresarial. Control de ventas, compras, inventario, RRHH, cuentas por cobrar/pagar.',
    longDescription: 'Plataforma CRM integral con módulos de ventas, compras, inventario, recursos humanos, cuentas por cobrar y pagar. Incluye autenticación con roles, permisos dinámicos, moneda dual (USD/VES) y dashboard interactivo.',
    tech: ['Next.js 14', 'React 18', 'Bootstrap 5', 'Prisma', 'PostgreSQL', 'TanStack Query', 'Zustand', 'TypeScript'],
    features: [
      'CRM completo con 7 módulos principales',
      'Moneda dual USD/VES en todos los montos',
      'Autenticación con roles y permisos',
      'Sidebar dinámico desde base de datos',
      'Exportación a Excel',
      'Notificaciones con SweetAlert2'
    ],
    category: 'nextjs',
    icon: 'building',
    image: null,
    repo: null,
    demo: null,
    year: '2025-2026',
    version: '1.3.11',
    status: 'Producción'
  },
  {
    id: 'autowebv26',
    name: 'AutoWeb v26',
    description: 'Sistema CRM avanzado para gestión automotriz con múltiples módulos operativos y contables.',
    longDescription: 'Sistema CRM de siguiente generación con gestión de RRHH, unidades, cuentas por pagar, tesorería, cuentas por cobrar, contabilidad, inventario, leads, taller y caja. Arquitectura modular con más de 50 modelos de datos.',
    tech: ['Next.js 14', 'React 18', 'Bootstrap 5', 'Prisma', 'MySQL', 'Redux Toolkit', 'TanStack Query', 'TypeScript'],
    features: [
      'Más de 50 modelos de datos en Prisma',
      '10 módulos operativos y contables',
      'Autenticación con iron-session',
      'Permisos granulares por acción',
      'Notificaciones en tiempo real',
      'Exportación de reportes'
    ],
    category: 'nextjs',
    icon: 'car-front',
    image: null,
    repo: null,
    demo: null,
    year: '2025-2026',
    version: '3.91.17',
    status: 'Producción'
  },
  {
    id: 'giveawayweb',
    name: 'Giveaway Web',
    description: 'Plataforma de sorteos y rifas tipo lotería con gestión de números, agencias y ganadores.',
    longDescription: 'Aplicación web para crear y gestionar sorteos tipo lotería. Permite asignar números por agencia, liberar números, declarar ganadores, y generar tickets. Construida con Next.js y Supabase.',
    tech: ['Next.js 14', 'React 18', 'Bootstrap 5', 'Prisma', 'Supabase', 'TanStack Query', 'TypeScript'],
    features: [
      'Gestión de sorteos y números',
      'Asignación por agencias',
      'Declaración de ganadores',
      'Tickets y listados',
      'Múltiples formas de pago'
    ],
    category: 'nextjs',
    icon: 'ticket-perforated',
    image: null,
    repo: null,
    demo: null,
    year: '2025',
    version: '1.0.25',
    status: 'Producción'
  },
  {
    id: 'siaconcacart',
    name: 'SiaconcaCart',
    description: 'Carrito de compras empresarial con gestión de productos, pedidos y clientes.',
    longDescription: 'Plataforma e-commerce con carrito de compras, catálogo de productos, pedidos masivos, gestión de clientes y dashboard para vendedores. Incluye importación por Excel y políticas de precios.',
    tech: ['Next.js 14', 'React 18', 'Bootstrap 5', 'TanStack Query', 'Zustand', 'Vercel KV'],
    features: [
      'Carrito de compras con persistencia',
      'Catálogo de productos por empresa',
      'Pedidos masivos desde Excel',
      'Dashboard para vendedores (workers)',
      'Políticas de precios por cliente',
      'Olvido y cambio de contraseña'
    ],
    category: 'nextjs',
    icon: 'cart',
    image: null,
    repo: null,
    demo: null,
    year: '2024-2025',
    version: '2.1.4',
    status: 'Producción'
  },
  {
    id: 'cuadrosweb',
    name: 'CuadrosWeb',
    description: 'Sistema de gestión para operaciones de cuadros con autenticación, archivos y reportes.',
    longDescription: 'Aplicación web diseñada para la gestión de operaciones relacionadas con cuadros. Incluye autenticación con Passport.js, gestión de archivos, reportes, operaciones de tesorería, RRHH y más.',
    tech: ['Node.js', 'Express', 'MySQL', 'Handlebars', 'Passport.js', 'Bootstrap'],
    features: [
      'Autenticación con Passport.js',
      'Gestión de archivos y documentos',
      'Reportes operativos y financieros',
      'Módulo de tesorería',
      'Gestión de RRHH',
      'Despliegue en Vercel'
    ],
    category: 'express',
    icon: 'grid-3x3',
    image: null,
    repo: null,
    demo: null,
    year: '2024',
    version: '1.3.8',
    status: 'Producción'
  },
  {
    id: 'prologistics',
    name: 'ProLogistics',
    description: 'Sistema de formularios y encuestas con gestión de cuestionarios y clientes.',
    longDescription: 'Aplicación para crear encuestas y cuestionarios dinámicos con preguntas encadenadas. Permite gestionar clientes, asignar cuestionarios y visualizar resultados.',
    tech: ['Next.js 13', 'React 18', 'Bootstrap 5', 'Prisma', 'Redux Toolkit', 'TanStack Query'],
    features: [
      'Módulo de encuestas y cuestionarios',
      'Preguntas encadenadas',
      'Gestión de clientes',
      'Resultados y reportes',
      'Integración con EmailJS'
    ],
    category: 'nextjs',
    icon: 'clipboard-check',
    image: null,
    repo: null,
    demo: null,
    year: '2023-2024',
    version: '1.0.1',
    status: 'Desarrollo'
  },
  {
    id: 'autowebv2',
    name: 'AutoWeb v2',
    description: 'Sistema de gestión de repuestos de automóviles con Express y MySQL.',
    longDescription: 'Aplicación web personalizada para la gestión integral de repuestos de automóviles. Incluye autenticación, catálogo de productos, control de inventario y reportes.',
    tech: ['Node.js', 'Express', 'MySQL', 'Handlebars', 'Passport.js', 'Bootstrap'],
    features: [
      'Catálogo de repuestos',
      'Control de inventario',
      'Autenticación de usuarios',
      'Reportes y estadísticas',
      'Gestión de proveedores'
    ],
    category: 'express',
    icon: 'tools',
    image: null,
    repo: null,
    demo: null,
    year: '2023',
    version: '2.0.0',
    status: 'Producción'
  },
  {
    id: 'autogestionunidades',
    name: 'AutoGestión Unidades',
    description: 'Gestión de unidades de transporte con Next.js y Bootstrap.',
    longDescription: 'Sistema para la administración de unidades de transporte, incluyendo seguimiento, mantenimiento y asignación de conductores.',
    tech: ['Next.js 13', 'React 18', 'Bootstrap 5', 'Redux Toolkit', 'iron-session'],
    features: [
      'Registro y control de unidades',
      'Asignación de conductores',
      'Seguimiento de mantenimiento',
      'Reportes operativos'
    ],
    category: 'nextjs',
    icon: 'truck',
    image: null,
    repo: null,
    demo: null,
    year: '2023',
    version: '0.1.0',
    status: 'Producción'
  },
  {
    id: 'bcv-webscraping',
    name: 'BCV WebScraping',
    description: 'API de web scraping para obtener tasas de cambio oficiales del BCV.',
    longDescription: 'API desplegada en Vercel que realiza web scraping al sitio del Banco Central de Venezuela para obtener y servir las tasas de cambio oficiales del día.',
    tech: ['Next.js 14', 'Cheerio', 'Axios', 'Vercel KV', 'Moment'],
    features: [
      'Scraping de tasas BCV',
      'API REST para consultas',
      'Cache con Vercel KV',
      'Respuestas en JSON',
      'Despliegue serverless'
    ],
    category: 'nextjs',
    icon: 'currency-exchange',
    image: null,
    repo: null,
    demo: null,
    year: '2023',
    version: '1.0.0',
    status: 'Producción'
  },
  {
    id: 'tasaaldia-dai',
    name: 'TasaAlDía DAI',
    description: 'Visualizador de tasas de cambio con frontend en Vite + Bootstrap.',
    longDescription: 'Aplicación frontend construida con Vite y Bootstrap que consume la API de BCV WebScraping para mostrar las tasas de cambio del día de manera visual y amigable.',
    tech: ['Vite 4', 'React 18', 'Bootstrap 5', 'Zustand', 'Sass', 'Axios'],
    features: [
      'Visualización de tasas BCV',
      'Interfaz responsive',
      'Actualización automática',
      'Modo presentación',
      'Diseño moderno con Bootstrap 5'
    ],
    category: 'vite',
    icon: 'graph-up',
    image: null,
    repo: null,
    demo: null,
    year: '2023',
    version: '0.0.0',
    status: 'Producción'
  }
]

export const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'nextjs', label: 'Next.js' },
  { id: 'vite', label: 'Vite' },
  { id: 'express', label: 'Express' }
]
