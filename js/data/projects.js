// ============================================================
// Fichas que se abren desde la mesa y desde la sección de proyectos.
//
// Campos de un proyecto (inGrid: true):
//   id          identificador único
//   types       tipos para los filtros: 'profesional' | 'personal' | 'formacion' | 'ia'
//               (un proyecto puede tener varios, ej. ['personal', 'ia'])
//   year        año
//   url         web pública (botón principal). null = sin web
//   repo        repositorio de código (botón "Ver código"). null = sin código público
//   links       botones extra: [{ label: { es, en }, url }]
//   thumb       miniatura de la tarjeta. null = usa la 1.ª captura de la galería o un dibujo
//   gallery     capturas de la ficha: [{ src, alt: { es, en } }]. Vacío = dibujo
//   stack       tecnologías (HTML, WordPress…)
//   tools       herramientas (VS Code, Figma, Claude Code…)
//   desk        objeto en la mesa (opcional): tipo, posición en % y rotación
//               (el móvil admite screen: { es, en } y la polaroid photo: { es, en })
//   store       app móvil: { banner, icon, playStore, category } → ficha estilo Google Play
//               (playStore con URL = insignia activa; [PLACEHOLDER] = "Próximamente")
//               (gallery.src puede ser { es, en } para capturas por idioma)
//   es / en     label, title, summary (tarjeta), description (ficha),
//               role, challenge, work, result, cta
//
// Fichas solo de mesa (inGrid: false): rows: null = sin filas; action 'cv' = descarga el CV.
//
// Regla: nada inventado. Lo que no está confirmado va como [PLACEHOLDER].
// ============================================================

const P = '[PLACEHOLDER]';

export const projects = [
  // ---------- Proyectos ----------
  {
    id: 'kipack',
    inGrid: true,
    types: ['personal', 'ia'],
    year: '2026',
    url: null,
    repo: 'https://github.com/IamYisuSB/kipack',
    thumb: '/img/proyectos/kipack/thumb.webp',
    // App móvil: la ficha se muestra como una página de Google Play
    store: {
      banner: '/img/proyectos/kipack/banner.webp',
      icon: '/img/proyectos/kipack/icon.webp',
      playStore: 'https://play.google.com/store/apps/details?id=com.fooserd.kipack',
      category: { es: 'Viajes · IA', en: 'Travel · AI' },
    },
    gallery: [
      { src: { es: '/img/proyectos/kipack/es-01.webp', en: '/img/proyectos/kipack/en-01.webp' }, alt: { es: 'Inicio: todos tus viajes en un solo lugar', en: 'Home: all your trips in one place' } },
      { src: { es: '/img/proyectos/kipack/es-02.webp', en: '/img/proyectos/kipack/en-02.webp' }, alt: { es: 'Nuevo viaje: destino, fechas, tipo de viaje y actividades', en: 'New trip: destination, dates, trip type and activities' } },
      { src: { es: '/img/proyectos/kipack/es-03.webp', en: '/img/proyectos/kipack/en-03.webp' }, alt: { es: 'Maleta generada con IA, por categorías y con progreso', en: 'AI-generated suitcase, by category with progress' } },
      { src: { es: '/img/proyectos/kipack/es-04.webp', en: '/img/proyectos/kipack/en-04.webp' }, alt: { es: 'Clima día a día del destino', en: 'Day-by-day weather at the destination' } },
      { src: { es: '/img/proyectos/kipack/es-05.webp', en: '/img/proyectos/kipack/en-05.webp' }, alt: { es: 'Mapa de países visitados y programados', en: 'Map of visited and planned countries' } },
      { src: { es: '/img/proyectos/kipack/es-06.webp', en: '/img/proyectos/kipack/en-06.webp' }, alt: { es: 'Perfil y ajustes de la cuenta', en: 'Profile and account settings' } },
    ],
    stack: ['Flutter', 'Dart', 'Open-Meteo API'],
    tools: [P],
    desk: { type: 'phone', x: 87, y: 28, rot: 6, screen: { es: '/img/proyectos/kipack/desk-es.webp', en: '/img/proyectos/kipack/desk-en.webp' } },
    es: {
      label: 'App móvil · IA',
      title: 'Kipack',
      summary: 'App con IA que prepara tu maleta: le dices a dónde vas y te organiza el equipaje según el tiempo que hará.',
      description: 'Kipack es una app de viajes con inteligencia artificial. Eliges destino, fechas y tipo de viaje (playa, montaña, ciudad, negocios…) y la IA crea una lista de equipaje personalizada según la previsión del tiempo en tu destino. Mientras haces la maleta vas marcando lo que ya has metido y ves tu progreso. Además, guarda todos tus viajes y los muestra en un mapa de países visitados y programados.',
      role: 'Proyecto propio en solitario: idea, diseño de la app y desarrollo completo en Flutter.',
      challenge: 'Que no se te olvide nada al hacer la maleta. Las listas genéricas no tienen en cuenta el destino, el clima ni el tipo de viaje, y siempre acabas olvidando algo importante o cargando con cosas que no vas a usar.',
      work: 'Una app en Flutter para crear viajes (destino, fechas, tipo de viaje y actividades) que genera con IA la lista de equipaje a partir de la previsión del tiempo de Open-Meteo. La lista se organiza por categorías, se marca a medida que haces la maleta y muestra el progreso. Además, un mapa de países visitados y programados y la gestión de la cuenta.',
      result: 'Publicada y disponible para descargar en Google Play.',
      cta: null,
    },
    en: {
      label: 'Mobile app · AI',
      title: 'Kipack',
      summary: 'An AI app that packs your suitcase: tell it where you are going and it organises your luggage around the weather.',
      description: 'Kipack is an AI-powered travel app. Pick a destination, dates and trip type (beach, mountain, city, business…) and the AI builds a personalised packing list based on the weather forecast at your destination. As you pack, you tick off what is already in your suitcase and track your progress. It also keeps all your trips and shows them on a map of visited and planned countries.',
      role: 'Solo project: idea, app design and full development in Flutter.',
      challenge: 'Never forgetting anything when packing. Generic lists ignore the destination, the weather and the type of trip, so you always end up forgetting something important or carrying things you will never use.',
      work: 'A Flutter app to create trips (destination, dates, trip type and activities) that uses AI to generate the packing list from the Open-Meteo weather forecast. The list is grouped by category, ticked off as you pack and shows your progress. It also includes a map of visited and planned countries and account management.',
      result: 'Live and available to download on Google Play.',
      cta: null,
    },
  },
  {
    id: 'pixelote',
    inGrid: true,
    types: ['personal', 'ia'],
    year: '2026',
    url: 'https://pixelote.de',
    repo: 'https://github.com/IamYisuSB/proyecto-archivos',
    links: [
      { label: { es: 'Descargar para Windows', en: 'Download for Windows' }, url: 'https://pixelote.de/descargar/' },
    ],
    thumb: { es: '/img/proyectos/pixelote/thumb-es.webp', en: '/img/proyectos/pixelote/thumb-en.webp' },
    gallery: [
      { src: { es: '/img/proyectos/pixelote/banner-es.webp', en: '/img/proyectos/pixelote/banner-en.webp' }, alt: { es: 'Pixelote: convierte, comprime y recorta imágenes por lotes', en: 'Pixelote: convert, compress and crop images in bulk' } },
      { src: '/img/proyectos/pixelote/01.webp', alt: { es: 'App en modo claro: zona para soltar imágenes y panel de ajustes', en: 'App in light mode: drop zone and settings panel' } },
      { src: '/img/proyectos/pixelote/02.webp', alt: { es: 'App en modo oscuro', en: 'App in dark mode' } },
      { src: '/img/proyectos/pixelote/03.webp', alt: { es: 'Versión en inglés (también en portugués y alemán)', en: 'English version (also in Portuguese and German)' } },
      { src: '/img/proyectos/pixelote/04.webp', alt: { es: 'Página de descarga de la app para Windows', en: 'Download page for the Windows app' } },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Web Workers', 'WebAssembly', 'PWA', 'Tauri'],
    tools: ['Visual Studio Code', 'Claude', 'GitHub', 'Vercel'],
    desk: { type: 'polaroid', x: 13, y: 30, rot: -6, photo: { es: '/img/proyectos/pixelote/desk-es.webp', en: '/img/proyectos/pixelote/desk-en.webp' } },
    es: {
      label: 'Web app · PWA · Windows',
      title: 'Pixelote',
      summary: 'Conversor de imágenes por lotes: cambia el formato, comprime, redimensiona y recorta. Todo en el navegador, sin subir nada.',
      description: 'Pixelote convierte, comprime, redimensiona y recorta imágenes por lotes directamente en el navegador: las imágenes nunca se suben a ningún servidor. Lee JPG, PNG, WebP, AVIF, HEIC, TIFF, RAW y más, y exporta a WebP, JPG, PNG, AVIF, GIF, PDF, BMP, TIFF o ICO. Se puede instalar como app y usar sin conexión, tiene versión de escritorio para Windows y está en cuatro idiomas.',
      role: 'Proyecto propio en solitario: idea, diseño y desarrollo, usando Claude como asistente de programación.',
      challenge: 'Las webs para convertir imágenes que ya existían limitaban cuántas podías subir, no dejaban aplicar los cambios a todas a la vez y obligaban a ir imagen por imagen. Quería una herramienta sin límites, que trabajase con lotes enteros y sin subir las fotos a ningún servidor.',
      work: 'Procesado en paralelo en segundo plano con Web Workers y códecs en WebAssembly (MozJPEG y AVIF); comparador antes/después, recorte, giro, marca de agua y atajos que se pueden compartir; app instalable sin conexión (PWA) y versión para Windows con Tauri; seguridad con CSP estricta y librerías verificadas con SRI.',
      result: 'Publicada en la web y como app para Windows (versión 4.4.0).',
      cta: 'Abrir la app',
    },
    en: {
      label: 'Web app · PWA · Windows',
      title: 'Pixelote',
      summary: 'A bulk image converter: change format, compress, resize and crop. Everything runs in the browser, nothing is uploaded.',
      description: 'Pixelote converts, compresses, resizes and crops images in bulk right in the browser: images are never uploaded to a server. It reads JPG, PNG, WebP, AVIF, HEIC, TIFF, RAW and more, and exports to WebP, JPG, PNG, AVIF, GIF, PDF, BMP, TIFF or ICO. It can be installed as an app and used offline, has a Windows desktop version and comes in four languages.',
      role: 'Solo project: idea, design and development, using Claude as a coding assistant.',
      challenge: 'Existing image converter web apps limited how many images you could upload, would not let you apply changes to all of them at once and made you go one by one. I wanted a tool with no limits that works on whole batches without uploading photos to any server.',
      work: 'Parallel background processing with Web Workers and WebAssembly codecs (MozJPEG and AVIF); before/after comparison, cropping, rotation, watermarks and shareable presets; an installable offline app (PWA) and a Windows version built with Tauri; security with a strict CSP and SRI-verified libraries.',
      result: 'Live on the web and as a Windows app (version 4.4.0).',
      cta: 'Open the app',
    },
  },
  {
    id: 'estante',
    inGrid: true,
    types: ['personal', 'ia'],
    year: '2026',
    url: null,
    repo: 'https://github.com/IamYisuSB/estante',
    thumb: '/img/proyectos/estante/thumb.webp',
    gallery: [
      { src: '/img/proyectos/estante/01.webp', alt: { es: 'Panel web: biblioteca con carpetas en la barra lateral, filtros por etiqueta y marcadores en tarjetas', en: 'Web dashboard: library with folders in the sidebar, tag filters and bookmarks as cards' } },
      { src: '/img/proyectos/estante/02.webp', alt: { es: 'Detalle de un marcador con su carpeta, etiquetas, nota y resaltados', en: 'Bookmark details with its folder, tags, note and highlights' } },
      { src: '/img/proyectos/estante/03.webp', alt: { es: 'Extensión del navegador: ventana para guardar la página y panel lateral con la biblioteca', en: 'Browser extension: popup to save the page and side panel with the library' } },
      { src: '/img/proyectos/estante/04.webp', alt: { es: 'Todos los marcadores en vista de lista con el tema oscuro', en: 'All bookmarks in list view with the dark theme' } },
      { src: '/img/proyectos/estante/05.webp', alt: { es: 'Ajustes de seguridad: cambio de contraseña y verificación en dos pasos', en: 'Security settings: password change and two-step verification' } },
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Hono', 'Drizzle ORM', 'PostgreSQL', 'Docker', 'WXT'],
    tools: ['Claude Code'],
    es: {
      label: 'App autoalojada · Extensión de navegador',
      title: 'Estante',
      summary: 'Gestor de marcadores autoalojado: extensión para Chrome, Edge y Firefox y panel web, sobre una API propia.',
      description: 'Estante es un gestor de marcadores que cada persona instala en su propio servidor. Desde la extensión guardas la página o un enlace con carpeta, etiquetas, nota y el texto que tengas seleccionado como resaltado, y el icono te avisa si la página ya está guardada. En el panel web organizas la biblioteca por carpetas y etiquetas, buscas con Ctrl K, arrastras tarjetas para moverlas y tienes papelera. Admite varias cuentas, cada una con su biblioteca privada, y un administrador que gestiona el equipo.',
      role: 'Proyecto personal en solitario: la idea es mía. Se desarrolló con IA (Claude Code); mi papel fue dirigir el desarrollo, revisar el código y probarlo.',
      challenge: 'Tener mis marcadores en un servidor propio, sin depender de un servicio de terceros, y que guardar un enlace desde el navegador fuese inmediato.',
      work: 'Monorepo con tres aplicaciones y un paquete compartido de tipos y cliente de la API: API en Hono con Drizzle y PostgreSQL, panel web en React con Vite, Tailwind y TanStack Query, y extensión con WXT (popup, panel lateral y menú del clic derecho). Cuentas con roles, verificación en dos pasos (TOTP) con códigos de recuperación, avisos por correo vía SMTP, invitaciones, lectura del título y la imagen de cada enlace bloqueando direcciones de la red interna, e instalador para Docker.',
      result: 'Se instala en cualquier servidor con Docker con un solo comando. Cada versión publica la imagen en GitHub Container Registry y los zip de la extensión.',
      cta: null,
    },
    en: {
      label: 'Self-hosted app · Browser extension',
      title: 'Estante',
      summary: 'A self-hosted bookmark manager: an extension for Chrome, Edge and Firefox and a web dashboard, on its own API.',
      description: 'Estante is a bookmark manager that each person installs on their own server. From the extension you save the page or a link with a folder, tags, a note and any selected text as a highlight, and the icon tells you when the page is already saved. In the web dashboard you organise the library by folders and tags, search with Ctrl K, drag cards to move them and have a trash bin. It supports several accounts, each with a private library, and an admin who manages the team.',
      role: 'Solo personal project: the idea is mine. It was built with AI (Claude Code); my role was to direct the development, review the code and test it.',
      challenge: 'Keeping my bookmarks on my own server, without relying on a third-party service, and making saving a link from the browser instant.',
      work: 'A monorepo with three apps and a shared package of types and API client: a Hono API with Drizzle and PostgreSQL, a React web dashboard with Vite, Tailwind and TanStack Query, and a WXT extension (popup, side panel and right-click menu). Accounts with roles, two-step verification (TOTP) with recovery codes, SMTP email notifications, invitations, fetching each link\'s title and image while blocking internal network addresses, and a Docker installer.',
      result: 'It installs on any server with Docker in a single command. Each release publishes the image to GitHub Container Registry along with the extension zips.',
      cta: null,
    },
  },
  {
    id: 'que-nos-hackean',
    inGrid: true,
    types: ['formacion', 'ia'],
    year: '2026',
    url: 'https://que-nos-hackean.jesusgs.es',
    repo: 'https://github.com/IamYisuSB/que-nos-hackean',
    thumb: '/img/proyectos/que-nos-hackean/thumb.webp',
    gallery: [
      { src: '/img/proyectos/que-nos-hackean/01.webp', alt: { es: 'Portada del juego con los seis niveles', en: 'Game home screen with the six levels' } },
      { src: '/img/proyectos/que-nos-hackean/02.webp', alt: { es: 'Correo de phishing en el que la dirección completa del remitente delata el engaño', en: 'Phishing email where the sender\'s full address gives the scam away' } },
      { src: '/img/proyectos/que-nos-hackean/03.webp', alt: { es: 'Nota de rescate de un ransomware simulado sobre el escritorio', en: 'Ransom note from a simulated ransomware on the desktop' } },
      { src: '/img/proyectos/que-nos-hackean/04.webp', alt: { es: 'Terminal simulada con órdenes como ping y grep', en: 'Simulated terminal with commands such as ping and grep' } },
      { src: '/img/proyectos/que-nos-hackean/05.webp', alt: { es: 'Mapa de red con un equipo infectado y aislado', en: 'Network map with an infected, isolated computer' } },
      { src: '/img/proyectos/que-nos-hackean/06.webp', alt: { es: 'App del banco con tres pagos pendientes por revisar', en: 'Bank app with three pending payments to review' } },
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Zustand', 'Bun', 'Hono', 'Drizzle ORM', 'PostgreSQL', 'Zod', 'Docker'],
    tools: ['Claude Code', 'Coolify'],
    es: {
      label: 'Juego educativo · Ciberseguridad',
      title: '¡Que nos hackean!',
      summary: 'Juego de ciberseguridad: un PC de oficina simulado en el navegador donde aprendes a detectar phishing, ransomware y estafas tomando decisiones.',
      description: 'Eres Alex, el nuevo técnico de Croquetas Digitales, y un hacker quiere robar la receta secreta de la empresa. Todo ocurre dentro de CroquetOS, un ordenador simulado con escritorio, ventanas, correo, archivos, chat, terminal, mapa de red, banco y teléfono. Nadie te dice qué es peligroso: investigas y decides, y si te equivocas ves las consecuencias. Seis niveles sobre phishing, ransomware, intrusiones, gusanos y el fraude del CEO, con un informe final que explica qué señales había. Todo es simulado.',
      role: 'Proyecto final del certificado de profesionalidad, en solitario: la idea, la historia y las decisiones son mías. Se desarrolló con IA (Claude Code); mi papel fue dirigir el desarrollo, revisar el código y probarlo.',
      challenge: 'Enseñar ciberseguridad sin dar miedo: que se aprenda equivocándose sin consecuencias reales, con correos, archivos y llamadas en lugar de preguntas tipo test.',
      work: 'Monorepo en TypeScript: los niveles son JSON validados con Zod y los ejecuta un motor puro y determinista que comparten la web y el servidor. La web en React recrea el sistema operativo; la API en Bun con Hono y PostgreSQL repite cada partida para calcular la puntuación, así que no se puede inventar. Ranking sin cuentas, terminal propia que no ejecuta nada, cabeceras CSP, límite de peticiones, contenedor Docker sin privilegios y más de 130 tests.',
      result: 'Publicado y jugable en el navegador, también en el móvil, con seis niveles, ranking sin registro y un vídeo final.',
      cta: 'Jugar ahora',
    },
    en: {
      label: 'Educational game · Cybersecurity',
      title: '¡Que nos hackean!',
      summary: 'A cybersecurity game: a simulated office PC in the browser where you learn to spot phishing, ransomware and scams by making decisions.',
      description: 'You are Alex, the new IT technician at Croquetas Digitales, and a hacker wants to steal the company\'s secret recipe. Everything happens inside CroquetOS, a simulated computer with a desktop, windows, email, files, chat, terminal, network map, bank and phone. Nobody tells you what is dangerous: you investigate and decide, and if you get it wrong you see the consequences. Six levels on phishing, ransomware, intrusions, worms and CEO fraud, with a final report explaining the warning signs. Everything is simulated. The game is in Spanish.',
      role: 'Final project for my professional certificate, solo: the idea, the story and the decisions are mine. It was built with AI (Claude Code); my role was to direct the development, review the code and test it.',
      challenge: 'Teaching cybersecurity without scaring people: learning by making mistakes with no real consequences, through emails, files and calls instead of multiple-choice questions.',
      work: 'A TypeScript monorepo: levels are JSON validated with Zod and run by a pure, deterministic engine shared by the web app and the server. The React web app recreates the operating system; the Bun API with Hono and PostgreSQL replays every game to compute the score, so it cannot be faked. Account-free leaderboard, a custom terminal that executes nothing, CSP headers, rate limiting, an unprivileged Docker container and over 130 tests.',
      result: 'Live and playable in the browser, on mobile too, with six levels, a sign-up-free leaderboard and a closing video.',
      cta: 'Play now',
    },
  },
  {
    id: 'palpito',
    inGrid: true,
    types: ['personal', 'ia'],
    year: '2026',
    url: 'https://palpito-plum.vercel.app',
    repo: 'https://github.com/IamYisuSB/palpito',
    thumb: '/img/proyectos/palpito/thumb.webp',
    gallery: [
      { src: '/img/proyectos/palpito/01.webp', alt: { es: 'Partida en curso, estadísticas en tema oscuro y pantalla de ayuda', en: 'Game in progress, stats in dark mode and help screen' } },
      { src: '/img/proyectos/palpito/02.webp', alt: { es: 'Versión de escritorio con la pantalla de cómo jugar', en: 'Desktop version with the how-to-play screen' } },
      { src: '/img/proyectos/palpito/03.webp', alt: { es: 'Partida en curso con el teclado en pantalla y la Ñ', en: 'Game in progress with the on-screen keyboard and the Ñ key' } },
      { src: '/img/proyectos/palpito/04.webp', alt: { es: 'Estadísticas tras ganar, con racha y distribución de intentos', en: 'Stats after winning, with streak and guess distribution' } },
    ],
    stack: ['TypeScript', 'Vite', 'CSS', 'Vitest'],
    tools: ['Claude Code', 'GitHub', 'Vercel'],
    es: {
      label: 'Juego web · Palabra del día',
      title: 'Pálpito',
      summary: 'Juego diario de palabras en español: adivina la palabra de 5 letras en 6 intentos. Una nueva cada medianoche.',
      description: 'Pálpito es un juego diario de palabras en español para la web. Cada medianoche aparece una palabra nueva, la misma para todos los jugadores, y tienes 6 intentos para adivinarla: tras cada uno, las casillas cambian de color para indicar qué letras están en su sitio, cuáles están en otro y cuáles no están. Sin servidor, sin cuentas y sin anuncios.',
      role: 'Proyecto personal en solitario: la idea y el diseño son míos. Se desarrolló con IA (Claude Code); mi papel fue dirigir el desarrollo, revisar el código y probarlo.',
      challenge: 'Hacer un juego de palabras pensado para el español (con la Ñ como letra propia y sin que cuenten las tildes) que funcione entero en el navegador, sin backend, y que aun así dé la misma palabra a todo el mundo cada día.',
      work: 'Motor del juego en TypeScript sin frameworks ni dependencias en producción (~35 KB), con colores correctos incluso con letras repetidas. La palabra del día se calcula a partir de la fecha sobre una lista de unas 570 respuestas, con un diccionario de más de 10.800 palabras aceptadas. Teclado en pantalla y físico, estadísticas con rachas, compartir el resultado con emojis, modo difícil, tema oscuro, modo alto contraste para daltónicos y tests con Vitest.',
      result: 'Publicado en la web y jugable desde el móvil o el ordenador.',
      cta: 'Jugar',
    },
    en: {
      label: 'Web game · Word of the day',
      title: 'Pálpito',
      summary: 'A daily Spanish word game: guess the 5-letter word in 6 tries. A new one every midnight.',
      description: 'Pálpito is a daily Spanish word game for the web. Every midnight a new word appears, the same for every player, and you have 6 tries to guess it: after each one, the tiles change colour to show which letters are in the right spot, which are elsewhere and which are not in the word. No server, no accounts and no ads.',
      role: 'Solo personal project: the idea and design are mine. It was built with AI (Claude Code); my role was to direct the development, review the code and test it.',
      challenge: 'Building a word game designed for Spanish (with Ñ as its own letter and accents ignored) that runs entirely in the browser with no backend, while still giving everyone the same word each day.',
      work: 'A TypeScript game engine with no frameworks or production dependencies (~35 KB), with correct colours even for repeated letters. The daily word is derived from the date over a list of about 570 answers, with a dictionary of over 10,800 accepted words. On-screen and physical keyboard, stats with streaks, emoji result sharing, hard mode, dark theme, a high-contrast mode for colour-blind players and tests with Vitest.',
      result: 'Live on the web and playable on mobile or desktop.',
      cta: 'Play',
    },
  },
  {
    id: 'tienda-ubeda',
    inGrid: true,
    types: ['profesional'],
    year: '2026',
    url: null, // la tienda cerró: sin botón de visitar
    repo: null,
    thumb: '/img/proyectos/tienda-ubeda/thumb.webp',
    gallery: [
      { src: '/img/proyectos/tienda-ubeda/01.webp', alt: { es: 'Portada de la tienda online', en: 'Online shop homepage' } },
      { src: '/img/proyectos/tienda-ubeda/02.webp', alt: { es: 'Categorías y productos más vendidos', en: 'Categories and best sellers' } },
      { src: '/img/proyectos/tienda-ubeda/03.webp', alt: { es: 'Página de categoría con el catálogo', en: 'Category page with the catalogue' } },
      { src: '/img/proyectos/tienda-ubeda/04.webp', alt: { es: 'Ficha de producto', en: 'Product page' } },
      { src: '/img/proyectos/tienda-ubeda/05.webp', alt: { es: 'Surtidos personalizables de golosinas', en: 'Custom sweet mixes' } },
      { src: '/img/proyectos/tienda-ubeda/06.webp', alt: { es: 'Versión móvil con barra de navegación inferior', en: 'Mobile version with bottom navigation bar' } },
    ],
    stack: ['WordPress', 'WooCommerce', 'PHP', 'CSS', 'JavaScript'],
    tools: ['Gutenberg', 'Claude Code'],
    es: {
      label: 'E-commerce para cliente · WooCommerce',
      title: 'La Tienda de Úbeda',
      summary: 'Tienda online de una tienda de barrio de Úbeda: chuches, bollería, snacks y bebidas, con envío en 24-48 h.',
      description: 'Tienda online para una tienda de barrio de Úbeda que vende golosinas a granel, bollería, snacks, chocolates y bebidas. Los clientes compran por categorías, montan su propio surtido de golosinas y pagan con tarjeta o Bizum, con envío en 24-48 h y atención por WhatsApp.',
      role: 'Encargo de un cliente que quería vender online los productos de su tienda. Diseñé y desarrollé la tienda completa: el tema a medida, la configuración de WooCommerce, los pagos y los envíos.',
      challenge: 'Llevar una tienda física de barrio a la venta online con un catálogo grande de productos pequeños y baratos, y que comprar fuese tan fácil y rápido como entrar en la tienda.',
      work: 'Tema de bloques de WordPress hecho a medida para la marca, sobre WooCommerce: navegación por categorías, catálogo con buscador cargado desde CSV con ayuda de IA, fichas de producto, surtidos de golosinas personalizables, pago con tarjeta y Bizum (Redsys), envíos con Correos, botón de WhatsApp y una versión móvil con barra de navegación inferior tipo app.',
      result: 'La tienda estuvo publicada y en funcionamiento hasta que el negocio la cerró.',
      cta: null,
    },
    en: {
      label: 'Client e-commerce · WooCommerce',
      title: 'La Tienda de Úbeda',
      summary: 'Online shop for a neighbourhood store in Úbeda, Spain: sweets, pastries, snacks and drinks, delivered in 24-48 h.',
      description: 'An online shop for a neighbourhood store in Úbeda that sells pick-and-mix sweets, pastries, snacks, chocolates and drinks. Customers shop by category, build their own sweet mix and pay by card or Bizum, with 24-48 h delivery and WhatsApp support.',
      role: 'Commissioned by a client who wanted to sell the products of their shop online. I designed and built the whole store: the custom theme, the WooCommerce setup, payments and shipping.',
      challenge: 'Taking a local corner shop online with a large catalogue of small, low-priced products, and making buying as quick and easy as walking into the store.',
      work: 'A custom WordPress block theme built for the brand on top of WooCommerce: category navigation, a searchable catalogue loaded from CSV with the help of AI, product pages, customisable sweet mixes, card and Bizum payments (Redsys), shipping with Correos, a WhatsApp button and a mobile version with an app-style bottom navigation bar.',
      result: 'The shop was live and running until the business closed it.',
      cta: null,
    },
  },
  {
    id: 'eclipse-gibraltar',
    inGrid: true,
    types: ['profesional'],
    year: '2026',
    url: 'https://eclipse-gibraltar-2027.vercel.app',
    repo: null,
    thumb: { es: '/img/proyectos/eclipse-gibraltar/thumb-es.webp', en: '/img/proyectos/eclipse-gibraltar/thumb-en.webp' },
    gallery: [
      { src: { es: '/img/proyectos/eclipse-gibraltar/cover-es.webp', en: '/img/proyectos/eclipse-gibraltar/cover-en.webp' }, alt: { es: 'Portada: eclipse animado sobre la bahía de Gibraltar y cuenta atrás hasta la totalidad', en: 'Hero: animated eclipse over the Bay of Gibraltar and countdown to totality' } },
      { src: '/img/proyectos/eclipse-gibraltar/02.webp', alt: { es: 'La experiencia: alojamiento, champán, jamón ibérico y observación privada', en: 'The experience: stay, champagne, Iberian ham and private viewing' } },
      { src: '/img/proyectos/eclipse-gibraltar/03.webp', alt: { es: 'El día: horario del amanecer y de cada fase del eclipse', en: 'The day: sunrise and eclipse phase timeline' } },
      { src: '/img/proyectos/eclipse-gibraltar/04.webp', alt: { es: 'Opciones de alojamiento', en: 'Accommodation options' } },
      { src: '/img/proyectos/eclipse-gibraltar/05.webp', alt: { es: 'Formulario de reserva con servicios adicionales', en: 'Booking form with optional extras' } },
      { src: '/img/proyectos/eclipse-gibraltar/06.webp', alt: { es: 'Versión móvil', en: 'Mobile version' } },
    ],
    stack: ['Astro', 'HTML', 'CSS', 'JavaScript'],
    tools: [P],
    es: {
      label: 'Web para cliente · Reservas',
      title: 'Eclipse Privado · Gibraltar 2027',
      summary: 'Web para promocionar una villa privada frente al Peñón de Gibraltar desde la que ver el eclipse total de Sol del 2 de agosto de 2027.',
      description: 'Web para un cliente que alquila su villa en San García (Algeciras), en primera línea frente al Peñón, para vivir el eclipse total de Sol del 2 de agosto de 2027. La página vende una experiencia exclusiva para un máximo de ocho huéspedes: alojamiento, recepción con champán, jamón ibérico y observación privada, con tres opciones de estancia y servicios extra.',
      role: P,
      challenge: 'Vender una experiencia única con fecha fija y muy pocas plazas: transmitir la emoción del eclipse y la exclusividad de la villa, y convertir las visitas en reservas para un máximo de ocho huéspedes.',
      work: 'Una web en Astro, en español e inglés: portada con el eclipse animado y cuenta atrás hasta la totalidad, secciones que aparecen al hacer scroll, horario del día con cada fase del eclipse, opciones de alojamiento con precios y un formulario de reserva con servicios adicionales y contacto por WhatsApp.',
      result: P,
      cta: 'Ver la web',
    },
    en: {
      label: 'Client website · Bookings',
      title: 'Private Eclipse · Gibraltar 2027',
      summary: 'A website promoting a private villa facing the Rock of Gibraltar to watch the total solar eclipse of 2 August 2027.',
      description: 'A website for a client renting out their seafront villa in San García (Algeciras), facing the Rock of Gibraltar, to experience the total solar eclipse of 2 August 2027. The page sells an exclusive experience for up to eight guests: accommodation, a champagne reception, Iberian ham and private viewing, with three stay options and optional extras.',
      role: P,
      challenge: 'Selling a one-off experience with a fixed date and very few places: conveying the thrill of the eclipse and the exclusivity of the villa, and turning visits into bookings for up to eight guests.',
      work: 'An Astro website in Spanish and English: a hero with an animated eclipse and a countdown to totality, sections that reveal on scroll, a timeline of every eclipse phase, accommodation options with prices and a booking form with optional extras and WhatsApp contact.',
      result: P,
      cta: 'Visit the website',
    },
  },
  {
    id: 'lezzgo-pizza',
    inGrid: true,
    types: ['profesional'],
    year: '2025',
    url: 'https://lezzgopizza.com',
    repo: null,
    thumb: '/img/proyectos/lezzgo-pizza/thumb.webp',
    gallery: [
      { src: '/img/proyectos/lezzgo-pizza/01.webp', alt: { es: 'Portada de la web de la pizzería', en: 'Pizzeria website homepage' } },
      { src: '/img/proyectos/lezzgo-pizza/02.webp', alt: { es: 'Sección "Más que una pizza, una experiencia"', en: '"More than a pizza, an experience" section' } },
      { src: '/img/proyectos/lezzgo-pizza/03.webp', alt: { es: 'Carta por categorías con precios y alérgenos', en: 'Menu by category with prices and allergens' } },
      { src: '/img/proyectos/lezzgo-pizza/04.webp', alt: { es: 'Página "Sobre nosotros"', en: '"About us" page' } },
      { src: '/img/proyectos/lezzgo-pizza/05.webp', alt: { es: 'Galería de fotos de producto', en: 'Product photo gallery' } },
      { src: '/img/proyectos/lezzgo-pizza/06.webp', alt: { es: 'Versión móvil', en: 'Mobile version' } },
    ],
    stack: ['WordPress', 'Elementor Pro', 'CSS'],
    tools: ['Elementor'],
    es: {
      label: 'Web para cliente · Restaurante',
      title: 'LezzGo Pizza',
      summary: 'Web de una pizzería italiana en La Carihuela (Torremolinos): carta online con alérgenos, historia del local y contacto.',
      description: 'Web para LezzGo Pizza, una pizzería de masa italiana en La Carihuela, Torremolinos. Presenta el local con fotografía de producto a pantalla completa, la carta online por categorías con precios y alérgenos, la historia del restaurante, horarios, cómo llegar y contacto, además de la carta en PDF en español e inglés.',
      role: 'Encargo de un cliente que quería la web de su pizzería. Diseñé y desarrollé la web completa: la estructura, el diseño en Elementor, la carta online con alérgenos y la puesta en marcha.',
      challenge: 'Que una pizzería de barrio transmitiera en la web lo mismo que en el local: producto artesanal y ambiente cuidado, y que los clientes encontrasen en segundos la carta, los alérgenos, el horario y cómo llegar.',
      work: 'Una web en WordPress con Elementor Pro: portada con fotografía de producto, carta interactiva con pestañas por categoría (bruschette, pizzas, pasta, postres…) con precios y alérgenos según la normativa europea, páginas de nosotros y contacto, carta en PDF en dos idiomas, selector de idioma, herramientas de accesibilidad y suscripción a la newsletter.',
      result: 'Web publicada y en funcionamiento.',
      cta: 'Ver la web',
    },
    en: {
      label: 'Client website · Restaurant',
      title: 'LezzGo Pizza',
      summary: 'Website for an Italian pizzeria in La Carihuela (Torremolinos, Spain): online menu with allergens, the story of the place and contact.',
      description: 'A website for LezzGo Pizza, an Italian-dough pizzeria in La Carihuela, Torremolinos. It showcases the restaurant with full-width product photography, an online menu by category with prices and allergens, the story of the place, opening hours, directions and contact, plus a PDF menu in Spanish and English.',
      role: 'Commissioned by a client who wanted a website for their pizzeria. I designed and built the whole site: the structure, the Elementor design, the online menu with allergens and the launch.',
      challenge: 'Making a neighbourhood pizzeria feel online the way it does in person, with handmade food and a carefully styled space, and letting customers find the menu, allergens, opening hours and directions in seconds.',
      work: 'A WordPress site built with Elementor Pro: a homepage with product photography, an interactive menu with category tabs (bruschette, pizzas, pasta, desserts…) showing prices and allergens as required by EU rules, about and contact pages, a two-language PDF menu, a language switcher, accessibility tools and a newsletter sign-up.',
      result: 'Website live and up and running.',
      cta: 'Visit the website',
    },
  },
  {
    id: 'caraba-studio',
    inGrid: true,
    types: ['profesional', 'ia'],
    year: '2026',
    url: 'https://caraba-studio.vercel.app',
    repo: null,
    thumb: '/img/proyectos/caraba-studio/thumb.webp',
    gallery: [
      { src: '/img/proyectos/caraba-studio/01.webp', alt: { es: 'Portada en tema oscuro con la demo animada de un agente de IA que procesa un lead', en: 'Dark-theme hero with an animated demo of an AI agent processing a lead' } },
      { src: '/img/proyectos/caraba-studio/02.webp', alt: { es: 'Portada en tema claro con la demo del agente completada', en: 'Light-theme hero with the agent demo completed' } },
      { src: '/img/proyectos/caraba-studio/03.webp', alt: { es: 'Sección de servicios', en: 'Services section' } },
      { src: '/img/proyectos/caraba-studio/04.webp', alt: { es: 'Diagrama animado de una automatización, con y sin Caraba', en: 'Animated automation diagram, with and without Caraba' } },
      { src: '/img/proyectos/caraba-studio/05.webp', alt: { es: 'Casos de éxito con métricas', en: 'Case studies with metrics' } },
      { src: '/img/proyectos/caraba-studio/06.webp', alt: { es: 'Planes con precio mensual o anual', en: 'Plans with monthly or yearly pricing' } },
      { src: '/img/proyectos/caraba-studio/07.webp', alt: { es: 'Versión móvil', en: 'Mobile version' } },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Canvas'],
    tools: [P],
    es: {
      label: 'Web para cliente · Consultoría de IA',
      title: 'Caraba Studio',
      summary: 'Web para una consultoría de IA que diseña agentes, automatizaciones, webs y asesoría IT para empresas.',
      description: 'Web para Caraba Studio, una consultoría que ayuda a las empresas con agentes de IA, automatizaciones, desarrollo web y asesoría IT. La página explica sus servicios, enseña con demos animadas cómo trabaja un agente de IA, cuenta su método en cuatro pasos y muestra casos con métricas, testimonios, planes de precios, preguntas frecuentes y un formulario de contacto.',
      role: P,
      challenge: 'Explicar algo tan abstracto como un agente de IA o una automatización a empresas que no son técnicas, y que la propia web transmita que el estudio domina la tecnología que vende.',
      work: 'Una web en HTML, CSS y JavaScript sin frameworks, en español, inglés y catalán, con tema claro y oscuro. Portada con una red de puntos animada en canvas y una terminal que simula a un agente de IA procesando leads, facturas o tickets de soporte. Diagrama animado que compara el proceso con y sin automatización, contadores, secciones que aparecen al hacer scroll, carrusel de testimonios, precios con cambio mensual/anual, preguntas frecuentes, formulario con validación y versión móvil con menú propio. Respeta la preferencia de reducir el movimiento.',
      result: P,
      cta: 'Ver la web',
    },
    en: {
      label: 'Client website · AI consultancy',
      title: 'Caraba Studio',
      summary: 'A website for an AI consultancy that builds agents, automations, websites and IT consulting for businesses.',
      description: 'A website for Caraba Studio, a consultancy that helps businesses with AI agents, automations, web development and IT consulting. The page explains its services, shows how an AI agent works through animated demos, outlines its four-step method and presents case studies with metrics, testimonials, pricing plans, an FAQ and a contact form.',
      role: P,
      challenge: 'Explaining something as abstract as an AI agent or an automation to non-technical businesses, while making the site itself show that the studio masters the technology it sells.',
      work: 'A website in HTML, CSS and JavaScript with no frameworks, in Spanish, English and Catalan, with light and dark themes. A hero with an animated canvas dot network and a terminal that simulates an AI agent processing leads, invoices or support tickets. An animated diagram comparing the process with and without automation, counters, scroll-reveal sections, a testimonial carousel, monthly/yearly pricing toggle, an FAQ, a validated contact form and a mobile version with its own menu. It respects the reduced-motion preference.',
      result: P,
      cta: 'Visit the website',
    },
  },
  {
    id: 'fooserd',
    inGrid: true,
    types: ['personal'],
    year: P,
    url: 'https://fooserd.com',
    repo: null,
    thumb: { es: '/img/proyectos/fooserd/thumb-es.webp', en: '/img/proyectos/fooserd/thumb-en.webp' },
    gallery: [
      { src: { es: '/img/proyectos/fooserd/cover-es.webp', en: '/img/proyectos/fooserd/cover-en.webp' }, alt: { es: 'Portada de fooserd.com', en: 'fooserd.com homepage' } },
      { src: '/img/proyectos/fooserd/02.webp', alt: { es: 'Sección de servicios', en: 'Services section' } },
      { src: '/img/proyectos/fooserd/03.webp', alt: { es: 'Proyectos destacados', en: 'Featured projects' } },
      { src: '/img/proyectos/fooserd/04.webp', alt: { es: 'Formulario de contacto y presupuesto', en: 'Contact and quote form' } },
      { src: '/img/proyectos/fooserd/05.webp', alt: { es: 'Versión móvil', en: 'Mobile version' } },
    ],
    stack: ['Astro', 'Tailwind CSS', 'JavaScript'],
    tools: [P],
    es: {
      label: 'Proyecto personal · Marca propia',
      title: 'Fooserd',
      summary: 'Mi web profesional como desarrollador: servicios de desarrollo web, e-commerce e IA, proyectos y contacto.',
      description: 'Fooserd es la web de mi marca como desarrollador autónomo. Presenta los servicios que ofrezco (desarrollo web, tiendas online, integración de IA, automatizaciones y mantenimiento), los proyectos realizados, opiniones de clientes y un formulario para pedir presupuesto. Está en español e inglés y tiene páginas propias para cada servicio y cada proyecto.',
      role: 'Proyecto propio: diseño y contenido de toda la web. Se desarrolló con IA (Claude Code); mi papel fue dirigir el desarrollo, revisar el código y probarlo.',
      challenge: 'Tener una presencia profesional propia que explicase con claridad qué hago, enseñase trabajos reales y convirtiese las visitas en peticiones de presupuesto, en dos idiomas y cargando rápido.',
      work: 'Una web en Astro con Tailwind CSS: portada animada, páginas de servicios y de proyectos, sección de opiniones, formulario de presupuesto, versión en español e inglés, chat de ayuda, gestión de cookies y SEO por servicio y por ciudad.',
      result: 'Web publicada y en funcionamiento.',
      cta: 'Ver la web',
    },
    en: {
      label: 'Personal project · Own brand',
      title: 'Fooserd',
      summary: 'My professional website as a developer: web development, e-commerce and AI services, projects and contact.',
      description: 'Fooserd is the website of my brand as a self-employed developer. It presents the services I offer (web development, online shops, AI integration, automations and maintenance), past projects, client reviews and a quote request form. It is in Spanish and English, with dedicated pages for each service and each project.',
      role: 'My own project: design and copy for the whole site. It was built with AI (Claude Code); my role was to direct the development, review the code and test it.',
      challenge: 'Building my own professional presence that clearly explains what I do, shows real work and turns visits into quote requests, in two languages and loading fast.',
      work: 'An Astro site with Tailwind CSS: an animated homepage, service and project pages, a reviews section, a quote form, Spanish and English versions, a help chat, cookie management and SEO per service and per city.',
      result: 'Website live and up and running.',
      cta: 'Visit the website',
    },
  },
  {
    id: 'biblioteca',
    inGrid: true,
    types: ['formacion'],
    year: '2026',
    url: 'https://biblioteca-municipal.freedev.app',
    repo: null,
    thumb: '/img/proyectos/biblioteca/thumb.webp',
    gallery: [
      { src: '/img/proyectos/biblioteca/01.webp', alt: { es: 'Panel de la biblioteca: préstamos en curso, libros, lectores y libros por género', en: 'Library dashboard: active loans, books, readers and books by genre' } },
      { src: '/img/proyectos/biblioteca/02.webp', alt: { es: 'Catálogo de libros con buscador por título o autor', en: 'Book catalogue with title and author search' } },
      { src: '/img/proyectos/biblioteca/03.webp', alt: { es: 'Historial de préstamos de un lector', en: 'A reader\'s loan history' } },
      { src: '/img/proyectos/biblioteca/04.webp', alt: { es: 'Inicio de sesión con acceso de demostración', en: 'Login with demo access' } },
      { src: '/img/proyectos/biblioteca/05.webp', alt: { es: 'Préstamos en curso exportados en XML', en: 'Active loans exported as XML' } },
      { src: '/img/proyectos/biblioteca/06.webp', alt: { es: 'Versión móvil del panel', en: 'Mobile version of the dashboard' } },
    ],
    stack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'XML'],
    tools: [P],
    es: {
      label: 'Proyecto de clase · PHP',
      title: 'Biblioteca municipal',
      summary: 'Aplicación web en PHP para gestionar una biblioteca: libros, lectores y préstamos, con avisos de retraso.',
      description: 'Aplicación web para gestionar el día a día de una biblioteca municipal. Desde un panel se ven los préstamos en curso, los que van con retraso, el catálogo y los lectores. Permite dar de alta y editar libros y lectores, buscar por título o autor, prestar y devolver libros, consultar el historial de cada lector y exportar los préstamos en XML. Tiene una cuenta de demostración para verla entera sin poder guardar cambios.',
      role: 'Proyecto de clase hecho en solitario: diseño y desarrollo de toda la aplicación.',
      challenge: 'Llevar la gestión de préstamos de una biblioteca a una aplicación web: saber en todo momento qué libros están disponibles, quién tiene cada uno y qué préstamos han superado el plazo de 15 días.',
      work: 'Aplicación en PHP con inicio de sesión y protección CSRF en los formularios: panel con resumen y libros por género, catálogo con buscador, altas y ediciones de libros y lectores, préstamos y devoluciones que resaltan los retrasos, historial por lector, exportación de los préstamos en curso a XML, diseño adaptado al móvil y un modo demo de solo lectura.',
      result: 'Publicada en la web con una cuenta de demostración (usuario demo, contraseña demo1234).',
      cta: 'Ver la aplicación',
    },
    en: {
      label: 'Class project · PHP',
      title: 'Municipal library',
      summary: 'A PHP web app to run a library: books, readers and loans, with overdue alerts.',
      description: 'A web app to manage the day-to-day of a municipal library. A dashboard shows active loans, overdue ones, the catalogue and readers. You can add and edit books and readers, search by title or author, lend and return books, check each reader\'s history and export loans as XML. A demo account lets you see everything without saving changes.',
      role: 'Solo class project: design and development of the whole application.',
      challenge: 'Moving a library\'s loan management into a web app: knowing at any time which books are available, who has each one and which loans are past the 15-day limit.',
      work: 'A PHP app with login and CSRF-protected forms: a dashboard with a summary and books by genre, a searchable catalogue, adding and editing books and readers, loans and returns that highlight overdue ones, per-reader history, XML export of active loans, a mobile-friendly design and a read-only demo mode.',
      result: 'Live on the web with a demo account (user demo, password demo1234).',
      cta: 'Open the app',
    },
  },
  {
    id: 'taskly',
    inGrid: true,
    types: ['personal'],
    year: '2026',
    url: 'https://taskly-sinapi.jesusgs.es',
    repo: 'https://github.com/IamYisuSB/proyecto-To-Do-sin-API',
    thumb: '/img/proyectos/taskly/thumb.webp',
    gallery: [
      { src: '/img/proyectos/taskly/01.webp', alt: { es: 'Vista Hoy con saludo, barra de progreso, tareas por proyecto y prioridad, y una tarea atrasada', en: 'Today view with greeting, progress bar, tasks by project and priority, and an overdue task' } },
      { src: '/img/proyectos/taskly/02.webp', alt: { es: 'Vista Próximas con las tareas de los próximos días', en: 'Upcoming view with tasks for the coming days' } },
      { src: '/img/proyectos/taskly/03.webp', alt: { es: 'Ventana para elegir fecha y hora, proyecto y prioridad de una tarea nueva', en: 'Dialog to pick date and time, project and priority for a new task' } },
      { src: '/img/proyectos/taskly/04.webp', alt: { es: 'Versión móvil de la vista Hoy', en: 'Mobile version of the Today view' } },
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    tools: [P],
    es: {
      label: 'App web · Gestor de tareas',
      title: 'Taskly',
      summary: 'Gestor de tareas en HTML, CSS y JavaScript puro: vistas por día, proyectos con color, prioridades y progreso diario.',
      description: 'Taskly es una aplicación web de lista de tareas. Cada tarea lleva fecha y hora, proyecto y prioridad, y se organizan en las vistas Hoy, Próximas, Bandeja y Completadas, con filtros de todas, pendientes y hechas. Las tareas atrasadas aparecen en rojo en Hoy, una barra muestra el progreso del día y la app te saluda por tu nombre según la hora. Esta es la versión sin API, que guarda los datos en el navegador; la versión con API está en desarrollo.',
      role: 'Proyecto de práctica en solitario: diseño y desarrollo.',
      challenge: 'Hacer un gestor de tareas completo sin frameworks ni backend, con todo el estado en el navegador, como base para una segunda versión conectada a una API.',
      work: 'JavaScript sin dependencias con un único render() que pinta la interfaz a partir del estado, delegación de eventos, persistencia en localStorage con JSON y manejo de fechas con Intl. Ventanas con <dialog> nativo y plantillas con <template>. CSS con variables, Flexbox, :has() y @starting-style, iconos SVG con mask-image y diseño adaptado al móvil con menú hamburguesa.',
      result: 'Publicada en la web. Siguiente paso: la versión con API.',
      cta: 'Ver la aplicación',
    },
    en: {
      label: 'Web app · Task manager',
      title: 'Taskly',
      summary: 'A task manager in plain HTML, CSS and JavaScript: daily views, colour-coded projects, priorities and daily progress.',
      description: 'Taskly is a to-do web app. Each task has a date and time, a project and a priority, and tasks are grouped into Today, Upcoming, Inbox and Completed views, with all / pending / done filters. Overdue tasks show in red under Today, a bar tracks the day\'s progress and the app greets you by name depending on the time of day. This is the no-API version, which stores data in the browser; the API version is in progress.',
      role: 'Solo practice project: design and development.',
      challenge: 'Building a complete task manager with no frameworks or backend, keeping all state in the browser, as the base for a second version connected to an API.',
      work: 'Dependency-free JavaScript with a single render() that draws the UI from state, event delegation, localStorage persistence with JSON and date handling with Intl. Native <dialog> popups and <template> rendering. CSS with custom properties, Flexbox, :has() and @starting-style, SVG icons via mask-image and a mobile layout with a hamburger menu.',
      result: 'Live on the web. Next step: the API version.',
      cta: 'Open the app',
    },
  },
  {
    id: 'mundo-vivo',
    inGrid: true,
    types: ['personal', 'ia'],
    year: '2026',
    url: 'https://geoquiz.jesusgs.es',
    repo: 'https://github.com/IamYisuSB/GeoQuiz',
    thumb: '/img/proyectos/mundo-vivo/thumb.webp',
    gallery: [
      { src: '/img/proyectos/mundo-vivo/01.webp', alt: { es: 'Planeta 3D low-poly con la carta de un personaje que pide ayuda', en: 'Low-poly 3D planet with a character\'s letter asking for help' } },
      { src: '/img/proyectos/mundo-vivo/02.webp', alt: { es: 'Menú principal con los ocho juegos', en: 'Main menu with the eight games' } },
      { src: '/img/proyectos/mundo-vivo/03.webp', alt: { es: 'Creación de jugador con perfiles por edad y avatares', en: 'Player setup with age profiles and avatars' } },
      { src: '/img/proyectos/mundo-vivo/04.webp', alt: { es: 'Pregunta del quiz de banderas', en: 'A question from the flags quiz' } },
      { src: '/img/proyectos/mundo-vivo/05.webp', alt: { es: 'Versión móvil del planeta con una carta', en: 'Mobile version of the planet with a letter' } },
    ],
    stack: ['JavaScript', 'Three.js', 'Vite', 'HTML', 'CSS', 'Web Audio', 'Web Speech', 'PWA'],
    tools: [P],
    es: {
      label: 'Juego web 3D · Geografía',
      title: 'Mundo Vivo',
      summary: 'Juegos de geografía en 3D para toda la familia: gira un planeta, vuela en avioneta y haz que cada país cobre vida.',
      description: 'Mundo Vivo es un juego de geografía en 3D para el navegador, pensado para toda la familia. Giras un planeta low-poly, vuelas en una avioneta para ayudar a los personajes que te escriben cartas y, con cada acierto, ese país se llena de color, árboles, monumentos y animales. Incluye ocho juegos (Mundo Vivo, Quiz, Modo Estudio, Desafío diario, En familia, Rescate de Animales, Mensajero del Mundo y Detective Geográfico), perfiles por edad, un álbum de postales y logros, y un modo profesor para crear cartas propias. Funciona en ordenador y móvil, se instala como app y se juega sin conexión.',
      role: 'Proyecto personal en solitario: la idea y el diseño son míos. Se desarrolló con IA (Claude Code); mi papel fue dirigir el desarrollo, revisar el código y probarlo.',
      challenge: 'Hacer un juego de geografía que sirva igual a un niño de 4 años que a un adulto que quiere estudiar, con un mundo en 3D fluido en el móvil, sin servidor ni cuentas y sin descargar modelos externos.',
      work: 'Planeta en Three.js con las fronteras de Natural Earth, detección del país tocado y vuelos animados. Todos los modelos (avión, árboles, monumentos y animales) están hechos por código con figuras simples. Cuatro perfiles por edad que ajustan la dificultad, repetición espaciada con estadísticas y mapa de dominio en el modo Estudio, desafío diario igual para todos, partidas por turnos de 2 a 4 jugadores, sonido y música generados con Web Audio, lectura en voz alta con Web Speech, texto grande, control por teclado, progreso en localStorage y PWA con service worker para jugar sin conexión.',
      result: 'Publicado en la web y jugable desde el móvil o el ordenador, también instalado como app.',
      cta: 'Jugar',
    },
    en: {
      label: '3D web game · Geography',
      title: 'Mundo Vivo',
      summary: '3D geography games for the whole family: spin a planet, fly a little plane and bring every country to life.',
      description: 'Mundo Vivo is a 3D geography game for the browser, made for the whole family. You spin a low-poly planet, fly a little plane to help characters who write you letters and, with each right answer, that country fills with colour, trees, landmarks and animals. It includes eight games (Mundo Vivo, Quiz, Study Mode, Daily Challenge, Family, Animal Rescue, World Courier and Geo Detective), age-based profiles, a postcard album with achievements, and a teacher mode to create your own letters. It works on desktop and mobile, installs as an app and plays offline.',
      role: 'Solo personal project: the idea and design are mine. It was built with AI (Claude Code); my role was to direct the development, review the code and test it.',
      challenge: 'Building a geography game that works as well for a 4-year-old as for an adult who wants to study, with a 3D world that runs smoothly on mobile, no server or accounts, and no external models to download.',
      work: 'A Three.js planet with Natural Earth borders, detection of the tapped country and animated flights. Every model (plane, trees, landmarks and animals) is built in code from simple shapes. Four age profiles that adjust difficulty, spaced repetition with stats and a mastery map in Study Mode, a daily challenge that is the same for everyone, 2–4 player turn-based games, sound and music generated with Web Audio, read-aloud with Web Speech, large text, keyboard control, progress in localStorage and a PWA with a service worker for offline play.',
      result: 'Live on the web and playable on mobile or desktop, also installable as an app.',
      cta: 'Play',
    },
  },
  {
    id: 'este-portfolio',
    inGrid: true,
    types: ['personal'],
    year: '2026',
    url: null,
    repo: 'https://github.com/IamYisuSB/portfolio-jesus-guerrero',
    thumb: '/img/proyectos/este-portfolio/thumb.webp?v=2',
    gallery: [
      { src: '/img/proyectos/este-portfolio/01.webp?v=2', alt: { es: 'Mesa de trabajo interactiva en modo claro', en: 'Interactive desk in light mode' } },
      { src: '/img/proyectos/este-portfolio/02.webp?v=2', alt: { es: 'Mesa con la lámpara apagada: modo oscuro, versión en inglés', en: 'Desk with the lamp off: dark mode, English version' } },
      { src: '/img/proyectos/este-portfolio/03.webp?v=2', alt: { es: 'Sección de habilidades en modo oscuro', en: 'Skills section in dark mode' } },
      { src: '/img/proyectos/este-portfolio/04.webp?v=2', alt: { es: 'Versión móvil: los objetos se apilan bajo el titular', en: 'Mobile version: objects stack below the headline' } },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    tools: ['Visual Studio Code', 'Claude Code'],
    // "Cómo está hecha": fragmentos reales del código, comentados
    code: [
      {
        title: { es: 'Inercia con fricción', en: 'Inertia with friction' },
        es: `// Cada frame (normalizado a 60 fps) el objeto avanza y frena
o.x += o.vx * dt;
o.y += o.vy * dt;
const f = Math.pow(0.93, dt); // misma fricción a 60 o a 144 Hz
o.vx *= f;
o.vy *= f;

// Rebote en el borde: invierte la velocidad y pierde energía
if (o.x < minX) { o.x = minX; o.vx = Math.abs(o.vx) * 0.55; }`,
        en: `// Every frame (normalised to 60 fps) the object moves and slows down
o.x += o.vx * dt;
o.y += o.vy * dt;
const f = Math.pow(0.93, dt); // same friction at 60 or 144 Hz
o.vx *= f;
o.vy *= f;

// Edge bounce: flip the velocity and lose some energy
if (o.x < minX) { o.x = minX; o.vx = Math.abs(o.vx) * 0.55; }`,
      },
      {
        title: { es: '¿Clic o arrastre?', en: 'Click or drag?' },
        es: `el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId); // ratón, lápiz y táctil con el mismo código
  start = { x: e.clientX, y: e.clientY };
});

el.addEventListener('pointermove', (e) => {
  // Menos de 5 px es un clic (abre la ficha); más, un arrastre
  if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) return;
  dragging = true;
});`,
        en: `el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId); // mouse, pen and touch with the same code
  start = { x: e.clientX, y: e.clientY };
});

el.addEventListener('pointermove', (e) => {
  // Under 5 px it is a click (opens the sheet); more, a drag
  if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5) return;
  dragging = true;
});`,
      },
      {
        title: { es: 'Choques entre objetos', en: 'Collisions between objects' },
        es: `// Cajas alineadas (AABB): ¿cuánto se solapan en cada eje?
const ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x);
const oy = (a.h + b.h) / 2 - Math.abs(a.y - b.y);

if (ox > 0 && oy > 0) {
  // Se separan por el eje de menor solapamiento
  // y el golpeado hereda parte de la velocidad
  if (ox < oy) { b.x += Math.sign(b.x - a.x) * ox; b.vx = a.vx * 0.75; }
  else         { b.y += Math.sign(b.y - a.y) * oy; b.vy = a.vy * 0.75; }
}`,
        en: `// Axis-aligned boxes (AABB): how much do they overlap on each axis?
const ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x);
const oy = (a.h + b.h) / 2 - Math.abs(a.y - b.y);

if (ox > 0 && oy > 0) {
  // Push apart along the axis with the smallest overlap
  // and hand part of the velocity to the object that was hit
  if (ox < oy) { b.x += Math.sign(b.x - a.x) * ox; b.vx = a.vx * 0.75; }
  else         { b.y += Math.sign(b.y - a.y) * oy; b.vy = a.vy * 0.75; }
}`,
      },
      {
        title: { es: 'Modo oscuro sin parpadeo', en: 'Dark mode without flicker' },
        es: `<script>
  // En el <head>, antes de pintar nada: así nunca se ve
  // un destello del tema equivocado al cargar la página
  var t = localStorage.getItem('theme')
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = t;
</script>`,
        en: `<script>
  // In the <head>, before anything is painted: the page never
  // flashes the wrong theme while it loads
  var t = localStorage.getItem('theme')
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = t;
</script>`,
      },
    ],
    desk: { type: 'stamp', x: 86, y: 76, rot: 10 },
    es: {
      label: 'Proyecto personal',
      title: 'Este portfolio',
      summary: 'Una mesa de trabajo interactiva hecha con HTML, CSS y JavaScript, sin frameworks ni librerías.',
      description: 'Mi portfolio planteado como una mesa de trabajo: los objetos se arrastran, se lanzan con inercia y abren fichas como esta. Está hecho sin frameworks ni librerías, en español e inglés y con modo claro y oscuro.',
      role: P,
      challenge: P,
      work: 'Física de arrastre y lanzamiento con inercia, rebotes y choques entre objetos (Pointer Events + requestAnimationFrame), una lámpara que cambia entre modo claro y oscuro con un foco que sigue al cursor, fichas en <dialog> con galería, versión en español e inglés indexable, banner de cookies y textos legales.',
      result: P,
      cta: null,
    },
    en: {
      label: 'Personal project',
      title: 'This portfolio',
      summary: 'An interactive desk built with HTML, CSS and JavaScript, no frameworks or libraries.',
      description: 'My portfolio as a work desk: objects can be dragged, thrown with inertia and opened into detail sheets like this one. Built with no frameworks or libraries, in Spanish and English, with light and dark mode.',
      role: P,
      challenge: P,
      work: 'Drag-and-throw physics with inertia, bounces and collisions between objects (Pointer Events + requestAnimationFrame), a lamp that switches between light and dark mode with a spotlight that follows the cursor, <dialog> detail sheets with a gallery, an indexable Spanish/English version, a cookie banner and legal pages.',
      result: P,
      cta: null,
    },
  },

  // ---------- Solo en la mesa ----------
  {
    id: 'experiencia',
    inGrid: false,
    desk: { type: 'badge', x: 69, y: 10, rot: 4 },
    es: {
      label: 'Disponible',
      title: 'Busco mi próximo equipo',
      summary: 'Después de mi etapa como desarrollador web autónomo, quiero incorporarme a una empresa con contrato y seguir creciendo dentro de un equipo.',
      rows: null,
      cta: 'Ver experiencia',
      ctaHref: '#experiencia',
    },
    en: {
      label: 'Open to work',
      title: 'Looking for my next team',
      summary: 'After working as a self-employed web developer, I want to join a company as an employee and keep growing as part of a team.',
      rows: null,
      cta: 'See experience',
      ctaHref: '#experience',
    },
  },
  {
    id: 'cv',
    inGrid: false,
    action: 'cv',
    desk: { type: 'cv', x: 31, y: 10, rot: -4 },
    es: {
      label: 'Currículum',
      title: 'Mi CV',
      summary: 'Ábrelo en la web, imprímelo o guárdalo en PDF para compartirlo con tu equipo.',
      rows: null,
      cta: 'Ver mi CV',
    },
    en: {
      label: 'Résumé',
      title: 'My CV',
      summary: 'Open it on the web, print it or save it as a PDF to share with your team.',
      rows: null,
      cta: 'View my CV',
    },
  },
  {
    id: 'sobre-mi',
    inGrid: false,
    photo: '/img/personal/avatar.webp?v=6',      // foto del post-it
    photoLarge: '/img/personal/avatar-lg.webp?v=3', // foto de la ficha
    desk: { type: 'postit', x: 12, y: 74, rot: 4 },
    es: {
      label: 'Sobre mí',
      title: 'Hola, soy Jesús',
      summary: [
        'Soy Jesús, desarrollador web en Granada. Llevo años diseñando y construyendo webs con WordPress y Elementor, adaptadas a cada cliente y cuidando el diseño, el rendimiento y el posicionamiento.',
        'Hoy construyo proyectos con código propio, como esta misma web, hecha sin frameworks: HTML, CSS y JavaScript en cliente, y PHP en servidor. Actualmente completo el Certificado de Profesionalidad en Desarrollo de Aplicaciones con Tecnologías Web, que da soporte formal a lo que ya hago cada día.',
        'Mi otro gran foco es la IA aplicada. Uso ChatGPT, Claude y GitHub Copilot en mi día a día, y desarrollo chatbots y agentes autónomos con OpenRouter, DeepSeek e InsForge como backend.',
        'Soy de los que, cuando un problema se repite, construye la solución: así nacieron Pixelote, porque ningún conversor me dejaba editar todas mis fotos a la vez, y Kipack, para no volver a olvidarme nada al hacer la maleta. Ahora busco un equipo al que aportar todo esto y seguir creciendo como desarrollador full stack.',
      ],
      rows: null,
      cta: 'Escríbeme',
      ctaHref: '#contacto',
    },
    en: {
      label: 'About me',
      title: "Hi, I'm Jesús",
      summary: [
        "I'm Jesús, a web developer based in Granada, Spain. I've spent years designing and building websites with WordPress and Elementor, tailored to each client, with care for design, performance and SEO.",
        "Today I build projects with my own code, like this very site, made without frameworks: HTML, CSS and JavaScript on the client, and PHP on the server. I'm currently completing the Spanish Professional Certificate in Web Application Development, which gives formal backing to what I already do every day.",
        'My other big focus is applied AI. I use ChatGPT, Claude and GitHub Copilot every day, and I build chatbots and autonomous agents with OpenRouter, DeepSeek and InsForge as the backend.',
        "When a problem keeps coming back, I build the fix: that's how Pixelote came about, because no converter let me edit all my photos at once, and Kipack, so I never forget anything when packing again. Now I'm looking for a team I can bring all of this to while I keep growing as a full stack developer.",
      ],
      rows: null,
      cta: 'Get in touch',
      ctaHref: '#contact',
    },
  },
  {
    id: 'contacto',
    inGrid: false,
    desk: { type: 'key', x: 27, y: 88, rot: -8 },
    es: {
      label: 'Contacto',
      title: '¿Hablamos?',
      summary: '¿Buscas a alguien para tu equipo? Escríbeme y lo vemos.',
      rows: null,
      cta: 'Ir a contacto',
      ctaHref: '#contacto',
    },
    en: {
      label: 'Contact',
      title: "Let's talk",
      summary: 'Looking for someone to join your team? Drop me a line.',
      rows: null,
      cta: 'Go to contact',
      ctaHref: '#contact',
    },
  },
];

// Tipos de proyecto, en el orden en que salen los filtros
export const projectTypes = ['profesional', 'personal', 'formacion', 'ia'];

export const getProject = (id) => projects.find((p) => p.id === id);
