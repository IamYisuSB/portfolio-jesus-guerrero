// ============================================================
// Habilidades, agrupadas por categoría.
//
// Categoría: id, icon (de lineIcons), títulos es/en.
// Habilidad: name (o { es, en }), icon, tipo de icono ('brand' = logo
//            oficial, 'line' = icono de trazo), color de marca y una
//            línea corta que explica para qué la uso.
// ============================================================

export const skills = [
  {
    id: 'dev',
    icon: 'code',
    es: 'Desarrollo web',
    en: 'Web development',
    items: [
      { name: 'HTML', icon: 'html5', kind: 'brand', color: '#E34F26',
        es: 'Maquetación semántica', en: 'Semantic markup' },
      { name: 'CSS', icon: 'css3', kind: 'brand', color: '#1572B6',
        es: 'Layouts responsive y animación', en: 'Responsive layouts and motion' },
      { name: 'JavaScript', icon: 'javascript', kind: 'brand', color: '#F7DF1E', ink: '#16202E',
        es: 'Interacción y lógica en el navegador', en: 'Browser interactivity and logic' },
      { name: 'PHP', icon: 'php', kind: 'brand', color: '#777BB4',
        es: 'Lógica de servidor, temas y plugins', en: 'Server-side logic, themes and plugins' },
      { name: { es: 'Bases de datos (MySQL)', en: 'Databases (MySQL)' },
        icon: 'mysql', kind: 'brand', color: '#4479A1',
        es: 'Consultas SQL y modelado de datos', en: 'SQL queries and data modelling' },
    ],
  },
  {
    id: 'cms',
    icon: 'layers',
    es: 'CMS y e-commerce',
    en: 'CMS & e-commerce',
    items: [
      { name: 'WordPress', icon: 'wordpress', kind: 'brand', color: '#21759B',
        es: 'Desarrollo y configuración de sitios', en: 'Site building and setup' },
      { name: 'Gutenberg', icon: 'blocks', kind: 'line', color: '#3858E9',
        es: 'Temas de bloques y edición completa del sitio', en: 'Block themes and full site editing' },
      { name: 'Elementor', icon: 'elementor', kind: 'brand', color: '#92003B',
        es: 'Maquetación con constructor visual', en: 'Visual page building' },
      { name: 'WooCommerce', icon: 'woocommerce', kind: 'brand', color: '#96588A',
        es: 'Configuración de tiendas online', en: 'Online shop setup' },
    ],
  },
  {
    id: 'quality',
    icon: 'gem',
    es: 'Calidad',
    en: 'Quality',
    items: [
      { name: { es: 'Accesibilidad WCAG 2.1 AA', en: 'Accessibility WCAG 2.1 AA' },
        icon: 'access', kind: 'line', color: '#FF5B2E',
        es: 'Pautas WCAG 2.1 nivel AA', en: 'WCAG 2.1 level AA guidelines' },
      { name: { es: 'Mantenimiento web', en: 'Website maintenance' },
        icon: 'wrench', kind: 'line', color: '#16202E',
        es: 'Actualizaciones y soporte continuo', en: 'Updates and ongoing support' },
      { name: { es: 'Revisión de código generado por IA', en: 'Reviewing AI-generated code' },
        icon: 'review', kind: 'line', color: '#2E9E6B',
        es: 'Revisión y testeo antes de llevarlo a producción', en: 'Review and testing before it ships' },
    ],
  },
  {
    id: 'tools',
    icon: 'toolbox',
    es: 'Herramientas',
    en: 'Tools',
    items: [
      { name: 'Visual Studio Code', icon: 'editor', kind: 'line', color: '#007ACC',
        es: 'Mi editor de código', en: 'My code editor' },
      { name: 'GitHub', icon: 'github', kind: 'brand', color: '#181717',
        es: 'Repositorios y control de versiones', en: 'Repositories and version control' },
      { name: 'phpMyAdmin', icon: 'phpmyadmin', kind: 'brand', color: '#6C78AF',
        es: 'Gestión y mantenimiento de bases de datos', en: 'Database management and upkeep' },
      { name: 'cPanel', icon: 'cpanel', kind: 'brand', color: '#FF6C2C', ink: '#16202E',
        es: 'Hosting: dominios, correo, SSL y copias de seguridad', en: 'Hosting: domains, email, SSL and backups' },
    ],
  },
  {
    id: 'ai',
    icon: 'sparkles',
    es: 'IA aplicada',
    en: 'Applied AI',
    wide: true, // ocupa todo el ancho, con las habilidades en dos columnas
    items: [
      { name: 'Claude Code', icon: 'claude', kind: 'brand', color: '#D97757',
        es: 'Agente de programación en el terminal', en: 'Coding agent in the terminal' },
      { name: 'ChatGPT', icon: 'openai', kind: 'brand', color: '#10A37F',
        es: 'Investigación, ideas y redacción', en: 'Research, ideas and writing' },
      { name: 'n8n', icon: 'n8n', kind: 'brand', color: '#EA4B71',
        es: 'Automatización de flujos de trabajo', en: 'Workflow automation' },
      { name: { es: 'Automatización de catálogos (CSV)', en: 'Catalogue automation (CSV)' },
        icon: 'table', kind: 'line', color: '#2E9E6B',
        es: 'Fichas de producto generadas con IA', en: 'AI-generated product listings' },
      { name: { es: 'Herramientas con IA', en: 'AI-powered tools' },
        icon: 'bolt', kind: 'line', color: '#7B5CFF',
        es: 'Prototipos con APIs de IA', en: 'Prototypes with AI APIs' },
    ],
  },
  {
    id: 'ai-assisted',
    icon: 'review',
    es: 'Con apoyo de IA',
    en: 'AI-assisted',
    wide: true,
    items: [
      { name: 'Astro', icon: 'astro', kind: 'brand', color: '#BC52EE',
        es: 'Proyectos desarrollados con IA; entiendo su uso y reviso el código', en: 'Projects built with AI; I understand it and review the code' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', kind: 'brand', color: '#06B6D4', ink: '#16202E',
        es: 'Proyectos desarrollados con IA; entiendo su uso y reviso el código', en: 'Projects built with AI; I understand it and review the code' },
      { name: 'TypeScript', icon: 'typescript', kind: 'brand', color: '#3178C6',
        es: 'Proyectos desarrollados con IA; entiendo su uso y reviso el código', en: 'Projects built with AI; I understand it and review the code' },
      { name: 'Vite', icon: 'vite', kind: 'brand', color: '#9135FF',
        es: 'Proyectos desarrollados con IA; entiendo su uso y reviso el código', en: 'Projects built with AI; I understand it and review the code' },
      { name: 'Node.js', icon: 'nodejs', kind: 'brand', color: '#5FA04E',
        es: 'Scripts y funciones serverless, con apoyo de IA', en: 'Scripts and serverless functions, AI-assisted' },
    ],
  },
  {
    id: 'learning',
    icon: 'book',
    es: 'En aprendizaje',
    en: 'Currently learning',
    wide: true,
    items: [
      { name: 'Go', icon: 'go', kind: 'brand', color: '#00ADD8',
        badge: { es: 'En curso', en: 'In progress' },
        es: 'Backend y APIs con un lenguaje compilado', en: 'Backend and APIs with a compiled language' },
    ],
  },
];
