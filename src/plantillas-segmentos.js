// Biblioteca de plantillas por segmento: varias propuestas PRO para cada uno de los rubros
// más pedidos (diseño y branding, desarrollo web, marketing, arquitectura, producción
// audiovisual y consultoría). Cada una resuelve un escenario comercial distinto —qué se
// vende, cómo se cobra y cómo se cuenta— y no una variante de color de otra.
//
// Se suman al catálogo ampliado (plantillas-catalogo.js) con el mismo formato corto y,
// además, pueden traer:
//   - segmento: la categoría del explorador y de la pestaña Plantillas.
//   - claves: palabras con las que alguien busca ese rubro.
//   - secciones: orden, títulos y secciones ocultas propios (src/secciones.js).
//   - opciones: formato («presupuesto»), barra de navegación, firma del cliente.
//   - inversion.impuesto / descuento.
//   - tema: el id de un diseño o { preset, portada, decoracion, estilo }.
// Todas son PRO: en Gratis se ven, pero no se aplican ni se envían.

// ---------- Diseños nuevos (todos PRO) ----------
export const TEMAS_SEGMENTOS = {
  'naranja-suizo': {
    nombre: 'Suizo', etiqueta: 'Branding & Grilla', plan: 'pro', acento: '#D9420B', modo: 'claro',
    fondo: '#F5F3EE', fondo2: '#ECE9E2', superficie: '#DFDBD2', superficieBorde: '#CBC6BB',
    texto: '#141414', textoApagado: '#57544E', textoTenue: '#8E8A82',
    fuenteTitulos: 'Syne', fuenteCuerpo: 'Inter',
    portada: 'editorial', decoracion: 'geometrica', estilo: 'editorial'
  },
  'kraft': {
    nombre: 'Kraft', etiqueta: 'Packaging & Producto', plan: 'pro', acento: '#2F6B4F', modo: 'claro',
    fondo: '#F4EDE1', fondo2: '#EBE2D2', superficie: '#DED2BD', superficieBorde: '#CDBFA6',
    texto: '#2A241C', textoApagado: '#6B5D4B', textoTenue: '#9A8C77',
    fuenteTitulos: 'Fraunces', fuenteCuerpo: 'Karla',
    portada: 'tarjeta', decoracion: 'organica', estilo: 'contorno'
  },
  'cobalto': {
    nombre: 'Cobalto', etiqueta: 'Estudio & Abono', plan: 'pro', acento: '#2440E6', modo: 'claro',
    fondo: '#F7F8FC', fondo2: '#EDF0FA', superficie: '#DDE3F6', superficieBorde: '#C6CFEE',
    texto: '#0D1330', textoApagado: '#4A5275', textoTenue: '#8790B0',
    fuenteTitulos: 'Space Grotesk', fuenteCuerpo: 'DM Sans',
    portada: 'impacto', decoracion: 'geometrica', estilo: 'bento'
  },
  'papel-digital': {
    nombre: 'Lila', etiqueta: 'Landing & Conversión', plan: 'pro', acento: '#7C3AED', modo: 'claro',
    fondo: '#FCFBFF', fondo2: '#F4F1FD', superficie: '#E8E2FA', superficieBorde: '#D6CCF4',
    texto: '#1B1530', textoApagado: '#5B5378', textoTenue: '#958DB0',
    fuenteTitulos: 'Outfit', fuenteCuerpo: 'Inter',
    portada: 'tarjeta', decoracion: 'ondas', estilo: 'suave'
  },
  'esmeralda-codigo': {
    nombre: 'Esmeralda', etiqueta: 'Dev & Soporte', plan: 'pro', acento: '#34D399', modo: 'oscuro',
    fondo: '#07100D', fondo2: '#0D1814', superficie: '#16241E', superficieBorde: '#22362D',
    texto: '#ECFDF5', textoApagado: '#9DB8AC', textoTenue: '#62786F',
    fuenteTitulos: 'Space Grotesk', fuenteCuerpo: 'IBM Plex Sans',
    portada: 'franja', decoracion: 'trama', estilo: 'contorno'
  },
  'senal-amarilla': {
    nombre: 'Señal', etiqueta: 'Campaña & Impacto', plan: 'pro', acento: '#FACC15', modo: 'oscuro',
    fondo: '#111013', fondo2: '#19181C', superficie: '#252328', superficieBorde: '#37343B',
    texto: '#FAFAF9', textoApagado: '#B1ADB5', textoTenue: '#77737C',
    fuenteTitulos: 'Archivo Black', fuenteCuerpo: 'Work Sans',
    portada: 'impacto', decoracion: 'geometrica', estilo: 'tarjetas'
  },
  'ciruela': {
    nombre: 'Ciruela', etiqueta: 'Estrategia & Plan', plan: 'pro', acento: '#86198F', modo: 'claro',
    fondo: '#FBF8FA', fondo2: '#F3ECF1', superficie: '#E7DAE3', superficieBorde: '#D6C2D0',
    texto: '#22121D', textoApagado: '#6C5064', textoTenue: '#A08A99',
    fuenteTitulos: 'Playfair Display', fuenteCuerpo: 'Manrope',
    portada: 'editorial', decoracion: 'ondas', estilo: 'tarjetas'
  },
  'hormigon': {
    nombre: 'Hormigón', etiqueta: 'Plano & Proyecto', plan: 'pro', acento: '#2E5A87', modo: 'claro', portadaClara: true,
    fondo: '#F2F2F0', fondo2: '#E7E7E4', superficie: '#D8D8D4', superficieBorde: '#C2C2BD',
    texto: '#1A1A1A', textoApagado: '#575755', textoTenue: '#8C8C88',
    fuenteTitulos: 'Raleway', fuenteCuerpo: 'Karla',
    portada: 'minimal', decoracion: 'trama', estilo: 'contorno'
  },
  'nogal': {
    nombre: 'Nogal', etiqueta: 'Interiores & Madera', plan: 'pro', acento: '#D4A373', modo: 'oscuro',
    fondo: '#14110E', fondo2: '#1C1814', superficie: '#28221C', superficieBorde: '#3A3229',
    texto: '#F3ECE2', textoApagado: '#B5A895', textoTenue: '#7D725F',
    fuenteTitulos: 'Cormorant Garamond', fuenteCuerpo: 'Manrope',
    portada: 'insignia', decoracion: 'marco', estilo: 'editorial'
  },
  'cine': {
    nombre: 'Cine', etiqueta: 'Rodaje & Postproducción', plan: 'pro', acento: '#EF4444', modo: 'oscuro',
    fondo: '#050505', fondo2: '#0E0E0E', superficie: '#1A1A1A', superficieBorde: '#2B2B2B',
    texto: '#F5F5F5', textoApagado: '#A3A3A3', textoTenue: '#6B6B6B',
    fuenteTitulos: 'Bebas Neue', fuenteCuerpo: 'Inter',
    portada: 'impacto', decoracion: 'ondas', estilo: 'editorial'
  },
  'claqueta': {
    nombre: 'Claqueta', etiqueta: 'Publicidad & Spot', plan: 'pro', acento: '#2DD4BF', modo: 'oscuro',
    fondo: '#0A0E17', fondo2: '#111827', superficie: '#1B2333', superficieBorde: '#2A3447',
    texto: '#F1F5F9', textoApagado: '#A0AABB', textoTenue: '#667085',
    fuenteTitulos: 'Oswald', fuenteCuerpo: 'Manrope',
    portada: 'franja', decoracion: 'ondas', estilo: 'tarjetas'
  },
  'estudio-foto': {
    nombre: 'Estudio', etiqueta: 'Foto de producto', plan: 'pro', acento: '#0E7490', modo: 'claro', portadaClara: true,
    fondo: '#FAFAF9', fondo2: '#F2F1EE', superficie: '#E6E4DF', superficieBorde: '#D4D1CA',
    texto: '#1C1B19', textoApagado: '#5F5C56', textoTenue: '#97938B',
    fuenteTitulos: 'DM Serif Display', fuenteCuerpo: 'DM Sans',
    portada: 'minimal', decoracion: 'ninguna', estilo: 'suave'
  },
  'grafito-ejecutivo': {
    nombre: 'Petróleo', etiqueta: 'Directorio & Estrategia', plan: 'pro', acento: '#0F4C5C', modo: 'claro',
    fondo: '#F8F8F6', fondo2: '#EFEFEC', superficie: '#E2E2DE', superficieBorde: '#CFCFCA',
    texto: '#16181D', textoApagado: '#565A63', textoTenue: '#8E929A',
    fuenteTitulos: 'DM Serif Display', fuenteCuerpo: 'IBM Plex Sans',
    portada: 'dividida', decoracion: 'ninguna', estilo: 'minimal'
  },
  'pizarra-noche': {
    nombre: 'Pizarra', etiqueta: 'Finanzas & Datos', plan: 'pro', acento: '#A3B18A', modo: 'oscuro',
    fondo: '#0E1116', fondo2: '#151A21', superficie: '#1F262F', superficieBorde: '#2E3742',
    texto: '#EEF2F6', textoApagado: '#A2ADBA', textoTenue: '#6B7684',
    fuenteTitulos: 'Lexend', fuenteCuerpo: 'Figtree',
    portada: 'tarjeta', decoracion: 'trama', estilo: 'tarjetas'
  }
};

const srv = (nombre, modalidad, cantidad, precio, descripcion, entregables, opcional = false) =>
  ({ nombre, modalidad, cantidad, precio, descripcion, entregables, opcional });
const etapa = (nombre, duracion, descripcion) => ({ nombre, duracion, descripcion });
const faq = (pregunta, respuesta) => ({ pregunta, respuesta });

// Las categorías del explorador (controlador/galeria-plantillas.js) para cada segmento.
export const SEGMENTOS = {
  diseno: 'Diseño & Branding',
  web: 'Desarrollo Web',
  marketing: 'Marketing',
  arquitectura: 'Arquitectura',
  audiovisual: 'Producción Audiovisual',
  consultoria: 'Consultoría'
};

// ---------- Plantillas ----------
export const PLANTILLAS_SEGMENTOS = {
  // ======================= Diseño & Branding =======================
  'marca-desde-cero': {
    nombre: 'Identidad de marca desde cero',
    rubro: 'Diseño & Branding',
    segmento: 'diseno',
    desc: 'Estrategia, logo, sistema visual y manual para un negocio que arranca, con naming y registro como opcionales.',
    claves: 'logo logotipo identidad marca branding emprendimiento naming manual de marca disenador grafico',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Estudio Norte Gráfico',
        rol: 'Estrategia e identidad de marca',
        email: 'hola@estudionorte.com.ar',
        telefono: '+54 9 11 6233-4810',
        web: 'estudionorte.com.ar',
        presentacion: 'Somos un estudio chico, de tres personas, que diseña marcas para negocios que recién empiezan. Antes de dibujar, entendemos qué vendés, a quién y contra quién: así el logo no es solo lindo, también trabaja.'
      },
      cliente: { nombre: 'Valentina Ruiz', empresa: 'Brote Cosmética Natural', cargo: 'Fundadora' },
      propuesta: { titulo: 'Identidad de marca para Brote Cosmética Natural', numero: 'B-2026-041', validez: 15 },
      contexto: 'Brote lanza en marzo una línea de cinco productos de cosmética natural hechos en Mendoza. Hoy la marca es un nombre y un logo armado en una app, que no se lee en el frasco ni se distingue en las redes.\n\nAntes de imprimir etiquetas y abrir la tienda online, necesita una identidad completa que transmita lo artesanal sin parecer casera.',
      objetivos: [
        'Una marca que se reconozca en góndola, en Instagram y en una etiqueta de 4 cm.',
        'Un sistema visual que cualquier diseñador o imprenta pueda aplicar sin consultarnos.',
        'Llegar al lanzamiento de marzo con todas las piezas básicas listas.'
      ],
      servicios: [
        srv('Estrategia y plataforma de marca', 'unico', 1, 950000, 'Taller de descubrimiento, análisis de competencia y definición de personalidad, tono y promesa de la marca.', 'Taller de 3 horas con las fundadoras\nMapa de competencia\nPlataforma de marca en un documento'),
        srv('Diseño de logotipo', 'unico', 1, 1450000, 'Tres rutas creativas distintas, presentadas aplicadas en contexto. Elegís una y la refinamos en dos rondas.', 'Tres rutas creativas\nDos rondas de ajustes\nVersión principal, secundaria e isotipo'),
        srv('Sistema visual', 'unico', 1, 880000, 'Paleta, tipografías, iconografía y un patrón propio para envases y redes.', 'Paleta con códigos para pantalla e imprenta\nTipografías con licencia\nPatrón y set de 12 íconos'),
        srv('Manual de marca', 'unico', 1, 420000, 'Las reglas para usar la marca bien: tamaños mínimos, usos correctos e incorrectos y ejemplos.', 'Manual en PDF de 24 páginas\nArchivos en todos los formatos'),
        srv('Aplicaciones esenciales', 'unico', 1, 560000, 'Las piezas que vas a usar desde el primer día.', 'Tarjetas personales y firma de mail\nPlantillas editables para redes\nEtiqueta base para los frascos'),
        srv('Naming', 'unico', 1, 780000, 'Si querés revisar el nombre: exploración de alternativas, chequeo de dominios y redes, y presentación de cinco finalistas.', 'Cinco nombres finalistas con fundamento\nDisponibilidad de dominio y redes', true),
        srv('Registro de marca en el INPI', 'unico', 1, 320000, 'Búsqueda de antecedentes y presentación con un agente de la propiedad industrial. Las tasas del INPI se pagan aparte.', 'Informe de antecedentes\nPresentación de la solicitud', true)
      ],
      etapas: [
        etapa('Descubrimiento', 'Semanas 1 y 2', 'Taller, investigación y plataforma de marca.'),
        etapa('Rutas creativas', 'Semanas 3 y 4', 'Presentación de las tres rutas aplicadas en contexto.'),
        etapa('Refinamiento', 'Semana 5', 'Ajustes sobre la ruta elegida hasta el logo final.'),
        etapa('Sistema y manual', 'Semanas 6 y 7', 'Paleta, tipografías, aplicaciones y entrega de archivos.')
      ],
      faqs: [
        faq('¿Cuántas opciones de logo vemos?', 'Tres rutas creativas bien distintas, cada una mostrada en un frasco, una historia de Instagram y una tarjeta. Así se decide viendo la marca funcionando, no un dibujo suelto.'),
        faq('¿Los archivos quedan a mi nombre?', 'Sí. Con el pago completo te cedemos todos los derechos y te entregamos los archivos editables.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar, para empezar el descubrimiento', 40], ['Con la ruta creativa elegida', 30], ['Con la entrega del manual y los archivos', 30]] },
      condiciones: 'Incluye dos rondas de ajustes sobre la ruta elegida; las rondas extra se cotizan aparte.\nLas tipografías con licencia paga se compran a nombre del cliente.\nLos derechos de la marca se ceden con el pago completo.\nLos plazos corren desde que recibimos las respuestas del cuestionario inicial.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompletar el cuestionario de marca (lleva 20 minutos).\nAgendar el taller de descubrimiento.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'etapas', 'servicios', 'inversion', 'faqs', 'condiciones'],
        titulos: { contexto: 'Dónde está la marca hoy', objetivos: 'Qué tiene que lograr', etapas: 'El proceso creativo', servicios: 'El sistema de marca' }
      },
      opciones: { barraNav: true },
      tema: 'naranja-suizo'
    })
  },

  'rebranding-empresa': {
    nombre: 'Rebranding de una empresa con trayectoria',
    rubro: 'Diseño & Branding',
    segmento: 'diseno',
    desc: 'Auditoría de marca, evolución sin perder reconocimiento y plan de transición en planta, flota y papelería.',
    claves: 'rebranding redisenar logo renovar marca empresa industria evolucion identidad corporativa',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Forma Branding',
        rol: 'Consultora de marca para empresas',
        email: 'proyectos@formabranding.com',
        telefono: '+54 9 341 588-2017',
        web: 'formabranding.com',
        presentacion: 'Hace 12 años acompañamos a empresas industriales y de servicios a renovar su marca sin perder lo que construyeron. Trabajamos con dirección, comercial y planta, porque una marca se cambia en todos lados a la vez.'
      },
      cliente: { nombre: 'Ricardo Benítez', empresa: 'Metalúrgica Benítez Hnos.', cargo: 'Director general' },
      propuesta: { titulo: 'Evolución de marca de Metalúrgica Benítez', numero: 'FB-2026-019', validez: 20 },
      contexto: 'Metalúrgica Benítez tiene 45 años, 120 empleados y clientes en todo el país. El logo es de 1982 y convive con versiones distintas en camiones, ropa de trabajo, folletos y el sitio.\n\nEste año abre una unidad de exportación y los distribuidores de Chile y Uruguay piden una imagen que esté a la altura de la calidad del producto.',
      objetivos: [
        'Conservar el reconocimiento que tiene la marca entre clientes y proveedores.',
        'Una identidad que funcione igual en una planta industrial y en una feria internacional.',
        'Ordenar las versiones del logo que hoy conviven y hacer la transición en etapas, sin tirar stock.'
      ],
      servicios: [
        srv('Auditoría de marca', 'unico', 1, 1800, 'Relevamiento de todas las piezas en uso, entrevistas a directivos, vendedores y diez clientes, y análisis de competidores locales e internacionales.', 'Inventario de piezas y versiones del logo\nInforme de percepción de clientes\nMapa competitivo'),
        srv('Estrategia y arquitectura de marca', 'unico', 1, 2400, 'Cómo se relaciona la marca madre con la nueva unidad de exportación y con las líneas de producto.', 'Arquitectura de marca\nMensajes clave por público'),
        srv('Evolución de la identidad visual', 'unico', 1, 3600, 'Rediseño del logo conservando sus rasgos reconocibles, nueva paleta, tipografías y lenguaje gráfico.', 'Logo evolucionado y variantes\nSistema visual completo\nPruebas en piezas reales'),
        srv('Implementación en puntos de contacto', 'unico', 1, 2900, 'Diseño de papelería, ploteo de flota, señalética de planta, ropa de trabajo, presentación comercial y plantillas.', 'Más de 30 piezas listas para producir\nGuía de proveedores para cada pieza'),
        srv('Manual de marca y biblioteca de archivos', 'unico', 1, 1200, 'Manual completo y una carpeta compartida ordenada para el equipo y los proveedores.', 'Manual en PDF\nBiblioteca de archivos por uso'),
        srv('Video de presentación de la nueva marca', 'unico', 1, 1500, 'Pieza animada de 60 segundos para contarles el cambio a clientes y distribuidores.', 'Video horizontal y vertical', true),
        srv('Lanzamiento interno', 'unico', 1, 900, 'Kit para presentarle la marca al personal: presentación, cartelería y una charla con dirección.', 'Presentación para el equipo\nPiezas para la planta', true)
      ],
      etapas: [
        etapa('Auditoría', '3 semanas', 'Relevamiento, entrevistas y diagnóstico.'),
        etapa('Estrategia', '2 semanas', 'Arquitectura de marca y mensajes.'),
        etapa('Diseño', '4 semanas', 'Evolución del logo y sistema visual.'),
        etapa('Transición', '8 semanas', 'Implementación escalonada: primero digital, después papelería y por último flota y planta.')
      ],
      faqs: [
        faq('¿Vamos a perder el reconocimiento de la marca?', 'No. Trabajamos sobre una evolución: conservamos los rasgos que los clientes asocian con Benítez y corregimos lo que hoy no funciona. Lo probamos con clientes antes de aprobarlo.'),
        faq('¿Hay que cambiar todo de golpe?', 'No. El plan de transición ordena qué se cambia primero y qué espera a que se agote el stock, para no tirar folletos ni ropa de trabajo.')
      ],
      inversion: { moneda: 'USD', impuesto: 21, pagos: [['Al aceptar', 30], ['Con la identidad aprobada', 40], ['Con el manual y las piezas de implementación', 30]] },
      condiciones: 'La producción de las piezas (imprenta, ploteo, señalética, ropa) se contrata aparte; te acompañamos a cotizarla.\nIncluye tres rondas de ajustes en la etapa de diseño.\nLos derechos de la marca se ceden con el pago completo.\nLos montos están expresados en dólares; se pueden abonar en pesos al tipo de cambio del día de pago.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviarnos las piezas que hoy usan (fotos sirven).\nAgendar las entrevistas con dirección y el equipo comercial.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'servicios', 'etapas', 'faqs', 'inversion', 'condiciones'],
        titulos: { contexto: 'Por qué cambiar ahora', objetivos: 'Qué no vamos a perder y qué vamos a ganar', etapas: 'Plan de transición' }
      },
      opciones: { firmaCliente: true },
      tema: { preset: 'editorial-studio', portada: 'editorial', estilo: 'contorno' }
    })
  },

  'packaging-linea-productos': {
    nombre: 'Packaging para una línea de productos',
    rubro: 'Diseño & Branding',
    segmento: 'diseno',
    desc: 'Envases por SKU, maquetas impresas, artes finales para imprenta y control de impresión en máquina.',
    claves: 'packaging envase etiqueta caja producto gondola supermercado imprenta troquel sku',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Lupe Ferraro',
        rol: 'Diseño de packaging y etiquetas',
        email: 'lupe@lupeferraro.com',
        telefono: '+54 9 11 4120-9935',
        web: 'lupeferraro.com',
        presentacion: 'Diseño packaging hace diez años para marcas de alimentos, bebidas y cosmética. Conozco la góndola, los sistemas de impresión y lo que pide el Código Alimentario, así que lo que diseñamos se puede imprimir sin sorpresas.'
      },
      cliente: { nombre: 'Federico Lamas', empresa: 'Yerba Monte Alto', cargo: 'Gerente de marketing' },
      propuesta: { titulo: 'Packaging de la línea de yerbas compuestas', numero: 'PK-2026-028', validez: 15 },
      contexto: 'Monte Alto lanza seis yerbas compuestas (menta, cedrón, naranja, burrito, peperina y la clásica con palo) para entrar a dos cadenas de supermercados en abril.\n\nEl paquete actual es el mismo para todas: en la góndola no se distinguen los sabores y el diseño se pierde al lado de las marcas grandes.',
      objetivos: [
        'Que cada sabor se reconozca a dos metros de la góndola.',
        'Una familia de envases que se vea como una sola marca.',
        'Artes listos para imprenta con los textos legales correctos, a tiempo para abril.'
      ],
      servicios: [
        srv('Concepto de packaging', 'unico', 1, 980000, 'Recorrida de góndola, análisis de la competencia y dos conceptos para toda la línea, aplicados en un paquete.', 'Informe de góndola\nDos conceptos aplicados en 3D'),
        srv('Diseño por sabor', 'unico', 6, 210000, 'Desarrollo del concepto elegido en cada uno de los seis sabores, con su color, ilustración y jerarquía de textos.', 'Diseño de frente, dorso y laterales\nIlustración propia de cada hierba'),
        srv('Maquetas impresas', 'unico', 3, 95000, 'Paquetes impresos y armados para ver el diseño en la mano y en una góndola real antes de aprobar.', 'Tres maquetas físicas'),
        srv('Artes finales y troquel', 'unico', 1, 640000, 'Preparación de cada archivo según la imprenta: troquel, sangrados, colores Pantone, códigos de barras y tabla nutricional.', 'Seis artes finales listos para imprimir\nRevisión de textos legales'),
        srv('Control de impresión en máquina', 'hora', 6, 45000, 'Presencia en la imprenta durante la primera tirada para ajustar color antes de imprimir miles de paquetes.', 'Aprobación de pliego en máquina'),
        srv('Fotografía de producto', 'unico', 1, 480000, 'Fotos de los seis paquetes en fondo blanco y ambientadas, para la tienda online y las cadenas.', '18 fotos en fondo blanco\n6 fotos ambientadas', true),
        srv('Exhibidor de góndola', 'unico', 1, 520000, 'Diseño de un exhibidor de cartón para punta de góndola y cajas de mostrador.', 'Diseño y troquel del exhibidor', true)
      ],
      etapas: [
        etapa('Investigación', 'Semana 1', 'Recorrida de góndola y análisis de la competencia.'),
        etapa('Concepto', 'Semanas 2 y 3', 'Dos conceptos para la línea y elección de uno.'),
        etapa('Desarrollo por sabor', 'Semanas 4 a 6', 'Los seis diseños, maquetas y ajustes.'),
        etapa('Imprenta', 'Semanas 7 y 8', 'Artes finales, pruebas de color y control en máquina.')
      ],
      faqs: [
        faq('¿La impresión está incluida?', 'No. Te recomendamos imprentas y revisamos las cotizaciones, pero la impresión se contrata directo, así no pagás intermediación.'),
        faq('¿Quién se ocupa de los textos legales?', 'Los datos (RNPA, RNE, tabla nutricional) los aporta la empresa; nosotros los diagramamos según lo que piden el Código Alimentario y el rotulado frontal.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 40], ['Con el concepto aprobado', 30], ['Con los artes finales', 30]] },
      condiciones: 'Incluye dos rondas de ajustes por sabor.\nLa impresión, las pruebas de color de la imprenta y los traslados fuera de CABA y GBA se cobran aparte.\nLos derechos de los diseños e ilustraciones se ceden con el pago completo.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar los textos legales y la tabla nutricional de cada sabor.\nCoordinar la recorrida de góndola.',
      secciones: {
        titulos: { servicios: 'Del concepto a la góndola', etapas: 'Del boceto a la imprenta' }
      },
      tema: 'kraft'
    })
  },

  'diseno-grafico-abono': {
    nombre: 'Diseño gráfico por abono mensual',
    rubro: 'Diseño & Branding',
    segmento: 'diseno',
    desc: 'Un equipo de diseño a demanda: bolsa de piezas por mes, tiempos de entrega fijos y horas extra a tarifa cerrada.',
    claves: 'abono mensual fee retainer disenador grafico piezas redes flyers cartas menu a demanda',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Tándem Diseño',
        rol: 'Equipo de diseño por abono',
        email: 'pedidos@tandemdiseno.ar',
        telefono: '+54 9 11 5980-3321',
        web: 'tandemdiseno.ar',
        presentacion: 'Somos un equipo de cuatro diseñadores que trabaja por abono para marcas con mucho movimiento: gastronomía, retail y servicios. Pedís por un tablero compartido y recibís las piezas en plazos fijos, siempre con la misma calidad.'
      },
      cliente: { nombre: 'Mariana Ocampo', empresa: 'Grupo Ñandú Gastronomía', cargo: 'Responsable de marketing' },
      propuesta: { titulo: 'Abono de diseño para los cuatro locales de Ñandú', numero: 'TD-2026-112', validez: 10 },
      contexto: 'Grupo Ñandú tiene cuatro restaurantes y cada mes necesita cartas, promociones, piezas para redes, cartelería y menús de eventos. Hoy las piden a freelancers distintos: los tiempos varían y la marca se ve diferente en cada local.',
      objetivos: [
        'Un solo equipo para todas las piezas, con tiempos de entrega previsibles.',
        'Que los cuatro locales se vean como una misma marca.'
      ],
      servicios: [
        srv('Puesta en marcha', 'unico', 1, 350000, 'Revisamos todas las piezas actuales, armamos plantillas base y configuramos el tablero de pedidos.', 'Biblioteca de plantillas editables\nTablero de pedidos compartido\nGuía rápida de marca'),
        srv('Abono de diseño', 'mensual', 1, 980000, 'Hasta 30 piezas por mes: redes, cartas, promociones, cartelería, menús y presentaciones. Entregas en 48 horas hábiles las simples y en 5 días las complejas.', 'Hasta 30 piezas por mes\nDos rondas de cambios por pieza\nArchivos listos para imprimir y publicar'),
        srv('Reunión mensual de planificación', 'incluido', 1, 0, 'Repasamos el calendario del mes que viene (fechas especiales, lanzamientos, eventos) para adelantar las piezas.', 'Calendario de piezas del mes'),
        srv('Animaciones para redes', 'mensual', 1, 320000, 'Ocho piezas animadas por mes para historias y reels.', 'Ocho animaciones cortas', true),
        srv('Horas extra de diseño', 'hora', 5, 38000, 'Para los meses con más movimiento. Se usan solo si las pedís y se cobran a la misma tarifa.', 'Tarifa cerrada por hora', true)
      ],
      etapas: [
        etapa('Puesta en marcha', 'Semana 1', 'Plantillas, tablero y guía de marca.'),
        etapa('Pedidos', 'Todo el mes', 'Cargás el pedido en el tablero y te confirmamos la fecha de entrega en el día.'),
        etapa('Entregas', '48 horas a 5 días hábiles', 'Según la complejidad de la pieza, con dos rondas de cambios.'),
        etapa('Revisión trimestral', 'Cada 3 meses', 'Revisamos el volumen y ajustamos el abono si hace falta.')
      ],
      faqs: [
        faq('¿Qué cuenta como una pieza?', 'Un diseño con un formato: una historia, un posteo, un A4 o una carta de una página. Las adaptaciones a otro tamaño de la misma pieza cuentan como media.'),
        faq('¿Si un mes pido menos, se acumula?', 'Hasta 10 piezas sin usar pasan al mes siguiente. Así no perdés lo que pagaste en un mes tranquilo.'),
        faq('¿Puedo dar de baja el abono?', 'Sí, con 30 días de aviso. Te entregamos todas las plantillas y archivos editables.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Puesta en marcha y primer mes, al aceptar', 100]] },
      condiciones: 'El abono se paga por mes adelantado, del 1 al 10 de cada mes.\nLa permanencia mínima es de tres meses.\nLa impresión y las fotografías no están incluidas.\nLos archivos editables de cada pieza quedan a disposición del cliente.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir el manual de marca y las piezas actuales.\nAgendar la primera reunión de planificación.',
      secciones: {
        orden: ['sobre', 'contexto', 'servicios', 'faqs', 'etapas', 'inversion', 'condiciones'],
        ocultas: ['objetivos'],
        titulos: { contexto: 'Lo que nos contaste', servicios: 'Qué incluye cada mes', etapas: 'Cómo funciona el abono' },
        textos: { 'inversion-mensual': 'Abono mensual', 'servicio-mensual': 'Por mes' }
      },
      tema: 'cobalto'
    })
  },

  'catalogo-diseno-editorial': {
    nombre: 'Catálogo de productos y diseño editorial',
    rubro: 'Diseño & Branding',
    segmento: 'diseno',
    desc: 'Catálogo impreso y PDF interactivo cobrado por página, con retoque de fotos y archivo listo para imprenta.',
    claves: 'catalogo editorial revista libro memoria anual diagramacion pdf interactivo imprenta lista de precios',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Página Par Estudio',
        rol: 'Diseño editorial y catálogos',
        email: 'estudio@paginapar.com.ar',
        telefono: '+54 9 11 3375-6402',
        web: 'paginapar.com.ar',
        presentacion: 'Diseñamos catálogos, memorias y libros para empresas. Ordenamos mucha información para que se encuentre rápido, se lea bien y venda, tanto impresa como en el celular de un vendedor.'
      },
      cliente: { nombre: 'Gustavo Pérez', empresa: 'Iluminación Lumen S.R.L.', cargo: 'Gerente comercial' },
      propuesta: { titulo: 'Catálogo 2027 de Iluminación Lumen', numero: 'PP-2026-057', validez: 15 },
      contexto: 'Lumen vende 320 productos a través de 180 distribuidores. El catálogo actual es un PDF de 140 páginas armado en planillas: pesa 90 MB, no se puede mandar por WhatsApp y los vendedores no encuentran los productos.\n\nPara la temporada 2027 quieren un catálogo nuevo, impreso para los distribuidores y digital para la fuerza de ventas.',
      objetivos: [
        'Encontrar cualquier producto en menos de tres toques.',
        'Un PDF liviano que se pueda mandar por WhatsApp.',
        'Una estructura que se actualice el año que viene sin rehacer todo.'
      ],
      servicios: [
        srv('Grilla editorial y portada', 'unico', 1, 620000, 'Diseño de la estructura: familias de productos, fichas tipo, índice y portada.', 'Grilla y fichas tipo\nPortada y separadores de familia'),
        srv('Diagramación de páginas', 'unico', 96, 18000, 'Armado de las 96 páginas del catálogo con fichas, medidas, códigos y fotos.', '96 páginas diagramadas\nDos rondas de correcciones'),
        srv('Retoque y recorte de fotos', 'unico', 320, 2500, 'Recorte, corrección de color y sombra uniforme para que todos los productos se vean iguales.', '320 fotos retocadas'),
        srv('Catálogo PDF interactivo', 'unico', 1, 380000, 'Versión digital con índice que lleva a cada familia, links a las fichas técnicas y peso menor a 15 MB.', 'PDF interactivo optimizado\nVersión para ver en el celular'),
        srv('Preimpresión', 'unico', 1, 260000, 'Archivo para imprenta con pruebas de color y control de calidad.', 'Archivo listo para imprimir\nRevisión de la prueba de imprenta'),
        srv('Fotografía de productos nuevos', 'unico', 40, 12000, 'Fotos en estudio de los productos que todavía no tienen imagen.', 'Hasta 40 productos fotografiados', true),
        srv('Lista de precios vinculada', 'unico', 1, 290000, 'Lista de precios separada, que se genera desde una planilla y se actualiza sin tocar el catálogo.', 'Plantilla vinculada a una planilla', true)
      ],
      etapas: [
        etapa('Estructura', 'Semanas 1 y 2', 'Grilla, fichas tipo y portada aprobadas.'),
        etapa('Diagramación', 'Semanas 3 a 6', 'Armado por familias, una por semana para revisar en partes.'),
        etapa('Correcciones', 'Semana 7', 'Dos rondas de correcciones sobre el catálogo completo.'),
        etapa('Entrega', 'Semana 8', 'PDF interactivo y archivo para imprenta.')
      ],
      faqs: [
        faq('¿Y si cambian los precios después de imprimir?', 'Por eso proponemos la lista de precios aparte: el catálogo dura todo el año y solo actualizás una hoja.'),
        faq('¿Quién carga los datos técnicos?', 'Nos pasan una planilla con códigos, medidas y descripciones; nosotros la volcamos al diseño. Lo que cambie después de diagramado se cobra como corrección extra.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 40], ['Con la mitad del catálogo diagramado', 40], ['Con la entrega final', 20]] },
      condiciones: 'El precio por página se ajusta a la cantidad final de páginas.\nLa impresión se contrata aparte.\nLos textos y datos técnicos los aporta el cliente; las correcciones de contenido después de la segunda ronda se cotizan aparte.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar la planilla de productos y las fotos que ya tienen.\nAgendar la reunión de estructura.',
      secciones: {
        titulos: { contexto: 'El catálogo de hoy', servicios: 'Página por página' }
      },
      tema: { preset: 'tinta', estilo: 'contorno' }
    })
  },

  // ======================= Desarrollo Web =======================
  'landing-page-lanzamiento': {
    nombre: 'Landing page para un lanzamiento',
    rubro: 'Desarrollo Web',
    segmento: 'web',
    desc: 'Una página enfocada en vender: copy persuasivo, diseño, desarrollo rápido, píxeles de medición y test A/B.',
    claves: 'landing page pagina de ventas lanzamiento curso conversion campana embudo copy pixel',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Rocío Almada',
        rol: 'Landing pages que convierten',
        email: 'rocio@rocioalmada.dev',
        telefono: '+54 9 351 711-4058',
        web: 'rocioalmada.dev',
        presentacion: 'Diseño y desarrollo landing pages para lanzamientos de cursos, productos y servicios. Escribo el texto, diseño y programo: una sola persona responsable de que la página venda.'
      },
      cliente: { nombre: 'Diego Funes', empresa: 'Finanzas en Orden', cargo: 'Fundador' },
      propuesta: { titulo: 'Landing de lanzamiento del programa Finanzas en Orden', numero: 'L-2026-064', validez: 7 },
      contexto: 'Diego lanza el 1 de marzo la segunda edición de su programa online de finanzas personales, con un cupo de 300 personas. La primera edición se vendió por mensajes privados y un formulario de Google.\n\nPara esta edición va a invertir en anuncios y necesita una página que convierta las visitas en inscripciones.',
      objetivos: [
        'Una tasa de conversión mayor al 3% desde los anuncios.',
        'Que la página cargue en menos de 2 segundos en el celular.',
        'Medir cada inscripción para saber qué anuncio la trajo.'
      ],
      servicios: [
        srv('Estrategia y copy de conversión', 'unico', 1, 420000, 'Entrevista, análisis de los mensajes de la primera edición y texto completo de la página: promesa, beneficios, objeciones y llamados a la acción.', 'Estructura de la página\nTexto completo con dos titulares para probar'),
        srv('Diseño para celular y computadora', 'unico', 1, 520000, 'Diseño pensado primero para el celular, donde llega el 85% del tráfico de anuncios.', 'Diseño en dos tamaños\nUna ronda de cambios'),
        srv('Desarrollo y publicación', 'unico', 1, 680000, 'Página rápida, con formulario, botón de pago de Mercado Pago y contador de cupos.', 'Página publicada en tu dominio\nIntegración con Mercado Pago\nCarga en menos de 2 segundos'),
        srv('Medición de conversiones', 'unico', 1, 240000, 'Píxel de Meta, API de conversiones, Google Analytics 4 y eventos de cada paso.', 'Eventos configurados y probados\nTablero simple de conversiones'),
        srv('Variante para test A/B', 'unico', 1, 260000, 'Una segunda versión con otro titular y otra oferta para probar cuál vende más.', 'Variante B publicada\nInforme del test a los 14 días', true),
        srv('Secuencia de emails de seguimiento', 'unico', 1, 310000, 'Tres emails para quienes dejaron sus datos y no se inscribieron.', 'Tres emails escritos y programados', true)
      ],
      etapas: [
        etapa('Brief y copy', 'Días 1 a 4', 'Entrevista y texto completo de la página.'),
        etapa('Diseño', 'Días 5 a 8', 'Diseño para celular y computadora.'),
        etapa('Desarrollo', 'Días 9 a 13', 'Programación, pagos y medición.'),
        etapa('Publicación', 'Día 14', 'Pruebas de compra y salida al aire.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 50], ['Con la página publicada', 50]] },
      condiciones: 'Incluye una ronda de cambios en el diseño y dos en el texto.\nEl dominio y el hosting quedan a nombre del cliente.\nLa inversión en anuncios no está incluida.\nPara cumplir la fecha, los accesos y materiales tienen que llegar en los primeros tres días.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir accesos a Meta, Mercado Pago y el dominio.\nAgendar la entrevista de copy.',
      secciones: {
        orden: ['sobre', 'contexto', 'servicios', 'objetivos', 'etapas', 'inversion', 'condiciones'],
        titulos: { objetivos: 'Cómo vamos a medir el éxito', servicios: 'Qué incluye la landing', etapas: 'Publicada en 14 días' }
      },
      tema: 'papel-digital'
    })
  },

  'sitio-corporativo-cms': {
    nombre: 'Sitio corporativo bilingüe con CMS',
    rubro: 'Desarrollo Web',
    segmento: 'web',
    desc: 'Para empresas medianas: arquitectura de contenidos, CMS editable por áreas, dos idiomas, accesibilidad y SEO técnico.',
    claves: 'sitio corporativo institucional empresa cms bilingue ingles accesibilidad rrhh prensa web empresa mediana',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Órbita Web Studio',
        rol: 'Sitios corporativos y plataformas de contenido',
        email: 'proyectos@orbitaweb.com.ar',
        telefono: '+54 9 11 4762-1190',
        web: 'orbitaweb.com.ar',
        presentacion: 'Hacemos sitios corporativos para empresas que necesitan que comunicación, recursos humanos y comercial publiquen por su cuenta, sin romper el diseño y sin depender de sistemas.'
      },
      cliente: { nombre: 'Carolina Méndez', empresa: 'Agroquímica del Litoral S.A.', cargo: 'Jefa de comunicación institucional' },
      propuesta: { titulo: 'Nuevo sitio corporativo de Agroquímica del Litoral', numero: 'OW-2026-033', validez: 20 },
      contexto: 'El sitio actual tiene ocho años, 120 páginas y solo lo puede actualizar un proveedor externo. Comunicación publica novedades con semanas de demora, RRHH recibe currículums por mail y los distribuidores del exterior no tienen versión en inglés.\n\nLa empresa necesita un sitio que cada área actualice por su cuenta, que cumpla con estándares de accesibilidad y que se pueda auditar.',
      objetivos: [
        'Que cada área publique lo suyo sin pedírselo a nadie.',
        'Un sitio en español e inglés, ordenado para clientes, distribuidores y postulantes.',
        'Cumplir con WCAG 2.2 nivel AA y mejorar la velocidad de carga.'
      ],
      servicios: [
        srv('Arquitectura de información y UX', 'unico', 1, 2200, 'Entrevistas con cada área, mapa del sitio y wireframes de las páginas clave.', 'Mapa del sitio\nWireframes navegables\nInforme de entrevistas'),
        srv('Diseño UI y sistema de componentes', 'unico', 1, 3400, 'Diseño visual sobre la marca de la empresa, armado como componentes reutilizables.', 'Diseño de 12 plantillas de página\nBiblioteca de componentes'),
        srv('Desarrollo con CMS y roles', 'unico', 1, 5600, 'Sitio desarrollado sobre un CMS con permisos por área: comunicación edita novedades, RRHH las búsquedas y comercial las fichas de producto.', 'Sitio en producción\nCMS con roles y flujo de aprobación\nFormulario de postulaciones'),
        srv('Versión en inglés', 'unico', 1, 1400, 'Estructura bilingüe completa, selector de idioma y URLs por idioma. La traducción de textos no está incluida.', 'Sitio en dos idiomas\nEtiquetas hreflang'),
        srv('Accesibilidad y SEO técnico', 'unico', 1, 1200, 'Auditoría WCAG 2.2 AA, datos estructurados, mapa del sitio y velocidad de carga.', 'Informe de accesibilidad\nSitio indexado correctamente'),
        srv('Migración de contenidos', 'unico', 120, 15, 'Carga de las páginas actuales en el nuevo CMS, con redirecciones desde las direcciones viejas.', '120 páginas migradas\nRedirecciones 301'),
        srv('Portal de distribuidores', 'unico', 1, 2600, 'Área privada con usuario para que los distribuidores descarguen fichas, precios y material de venta.', 'Login por distribuidor\nDescargas por categoría', true),
        srv('Soporte y evolución', 'mensual', 1, 380, 'Mantenimiento, seguridad y hasta 6 horas de mejoras por mes.', 'Soporte con respuesta en el día\n6 horas de mejoras', true)
      ],
      etapas: [
        etapa('Descubrimiento', '3 semanas', 'Entrevistas con las áreas y arquitectura de información.'),
        etapa('Diseño', '4 semanas', 'Plantillas y sistema de componentes.'),
        etapa('Desarrollo', '6 semanas', 'CMS, roles, formularios y versión en inglés.'),
        etapa('Migración y pruebas', '2 semanas', 'Carga de contenidos, accesibilidad y pruebas con cada área.'),
        etapa('Lanzamiento', '1 semana', 'Publicación, redirecciones y capacitación por área.')
      ],
      faqs: [
        faq('¿Con qué CMS lo hacen?', 'Proponemos un CMS de código abierto con licencia libre: no pagan licencias por usuario y el sitio no depende de nosotros. Lo definimos en el descubrimiento según lo que necesite cada área.'),
        faq('¿El hosting está incluido?', 'Lo configuramos a nombre de la empresa en un proveedor con servidores en la región. El costo mensual del hosting se paga directo al proveedor.')
      ],
      inversion: { moneda: 'USD', impuesto: 21, pagos: [['Al aceptar', 30], ['Con el diseño aprobado', 30], ['Con el sitio en el entorno de pruebas', 20], ['Con el lanzamiento', 20]] },
      condiciones: 'Los montos no incluyen IVA; se factura con factura A.\nIncluye dos rondas de cambios por etapa.\nLa traducción al inglés y las fotografías se cotizan aparte.\nEl código y los contenidos son de la empresa con el pago completo.\nIncluye 60 días de garantía sobre lo desarrollado.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nDesignar un referente por área para las entrevistas.\nCompartir el manual de marca y los accesos al sitio actual.',
      opciones: { barraNav: true, firmaCliente: true },
      tema: { preset: 'indigo-producto', portada: 'dividida', estilo: 'tarjetas' }
    })
  },

  'tienda-online-completa': {
    nombre: 'Tienda online lista para vender',
    rubro: 'Desarrollo Web',
    segmento: 'web',
    desc: 'Tiendanube o Shopify configurada de punta a punta: catálogo, pagos, envíos, diseño, políticas y capacitación.',
    claves: 'tienda online ecommerce tiendanube shopify woocommerce carrito catalogo productos mercado pago envios',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Mostrador Digital',
        rol: 'Tiendas online para marcas y comercios',
        email: 'hola@mostradordigital.com.ar',
        telefono: '+54 9 11 6612-0473',
        web: 'mostradordigital.com.ar',
        presentacion: 'Armamos tiendas online para marcas que venden por Instagram y WhatsApp y quieren vender solas. Llevamos más de 140 tiendas: sabemos qué hace que alguien termine la compra y qué la frena.'
      },
      cliente: { nombre: 'Pilar Giménez', empresa: 'Almacén de Lino', cargo: 'Dueña' },
      propuesta: { titulo: 'Tienda online de Almacén de Lino', numero: 'MD-2026-148', validez: 10 },
      contexto: 'Almacén de Lino vende ropa de lino y blanquería por Instagram y en un showroom en Palermo. Cada venta online se cierra por mensajes privados: Pilar pasa tres horas por día respondiendo talles, stock y costos de envío.\n\nQuiere una tienda que venda sola, con el mismo cuidado estético que el showroom.',
      objetivos: [
        'Vender las 24 horas sin responder cada consulta a mano.',
        'Una tienda que se vea como la marca, no como una plantilla más.',
        'Poder cargar productos y precios sola, sin depender de nadie.'
      ],
      servicios: [
        srv('Configuración de la plataforma', 'unico', 1, 380000, 'Alta de la tienda, dominio propio, correos, categorías, filtros por talle y color, y ajustes de compra.', 'Tienda configurada con tu dominio\nCategorías y filtros'),
        srv('Diseño de la tienda', 'unico', 1, 890000, 'Diseño a medida de la página de inicio, categorías y ficha de producto, pensado para el celular.', 'Diseño propio sobre la plataforma\nBanners editables'),
        srv('Carga del catálogo', 'unico', 150, 3200, 'Carga de productos con variantes de talle y color, fotos, descripciones y stock.', '150 productos cargados con variantes'),
        srv('Medios de pago y envíos', 'unico', 1, 290000, 'Mercado Pago, transferencia con descuento, envíos a todo el país y retiro en el showroom.', 'Pagos configurados y probados\nTarifas de envío por zona'),
        srv('Políticas y legales', 'incluido', 1, 0, 'Términos y condiciones, política de cambios y botón de arrepentimiento, como pide la ley de defensa del consumidor.', 'Páginas legales publicadas'),
        srv('Capacitación', 'unico', 1, 120000, 'Dos sesiones para aprender a cargar productos, gestionar pedidos y armar promociones.', 'Dos sesiones grabadas\nGuía paso a paso'),
        srv('Facturación electrónica automática', 'unico', 1, 260000, 'Integración para que cada venta genere su factura sin cargarla a mano.', 'Integración configurada', true),
        srv('Catálogo en Instagram y Google', 'unico', 1, 240000, 'Productos etiquetables en Instagram y publicados en Google Shopping.', 'Catálogo sincronizado', true)
      ],
      etapas: [
        etapa('Plataforma y diseño', 'Semanas 1 y 2', 'Configuración, diseño y aprobación.'),
        etapa('Catálogo', 'Semana 3', 'Carga de productos, fotos y stock.'),
        etapa('Pagos y pruebas', 'Semana 4', 'Pagos, envíos y compras de prueba.'),
        etapa('Lanzamiento', 'Fin de la semana 4', 'Tienda abierta y capacitación.')
      ],
      faqs: [
        faq('¿Tiendanube o Shopify?', 'Para una marca que vende en Argentina, Tiendanube suele ser lo más simple: cobra en pesos y se integra con los correos locales. Si pensás vender afuera, conviene Shopify. Lo definimos juntos antes de empezar.'),
        faq('¿Después puedo cargar productos yo?', 'Sí, para eso es la capacitación. La mayoría de nuestros clientes carga sus productos nuevos desde el celular.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 50], ['Con la tienda abierta', 50]] },
      condiciones: 'El plan mensual de la plataforma y las comisiones de pago se abonan directo a cada empresa.\nLas fotos de producto las aporta el cliente.\nIncluye 30 días de soporte después del lanzamiento.\nLa tienda y el dominio quedan a nombre del cliente.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar la planilla de productos y las fotos.\nAgendar la reunión de diseño.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'servicios', 'faqs', 'etapas', 'inversion', 'condiciones'],
        titulos: { servicios: 'Todo lo que tu tienda necesita para vender' }
      },
      tema: 'rosa-editorial'
    })
  },

  'mantenimiento-web-soporte': {
    nombre: 'Mantenimiento y soporte web mensual',
    rubro: 'Desarrollo Web',
    segmento: 'web',
    desc: 'Actualizaciones, seguridad, copias, monitoreo y horas de cambios, con tiempos de respuesta por escrito.',
    claves: 'mantenimiento web soporte wordpress actualizaciones seguridad backup hosting abono mensual hackeo',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Guardia Web',
        rol: 'Mantenimiento y soporte de sitios',
        email: 'soporte@guardiaweb.com.ar',
        telefono: '+54 9 11 3302-8814',
        web: 'guardiaweb.com.ar',
        presentacion: 'Cuidamos más de 90 sitios de pymes y profesionales. Nos ocupamos de que tu sitio esté siempre arriba, seguro y actualizado, y de que cuando necesites un cambio no tengas que buscar a nadie.'
      },
      cliente: { nombre: 'Sergio Varela', empresa: 'Clínica Odontológica Varela', cargo: 'Director' },
      propuesta: { titulo: 'Plan de mantenimiento del sitio de la Clínica Varela', numero: 'GW-2026-091', validez: 15 },
      contexto: 'El sitio de la clínica está hecho en WordPress, tiene 34 complementos sin actualizar y se cayó dos veces este año. Los turnos online se cortaron una semana entera sin que nadie lo notara.\n\nEl desarrollador original ya no trabaja con ellos y cada cambio chico se vuelve un problema.',
      objetivos: [
        'Que el sitio esté siempre arriba y los turnos online funcionen.'
      ],
      servicios: [
        srv('Puesta a punto inicial', 'unico', 1, 280000, 'Actualizamos todo, sacamos lo que no se usa, revisamos la seguridad y medimos la velocidad.', 'Informe de estado inicial\nSitio actualizado y limpio\nVelocidad medida antes y después'),
        srv('Plan de mantenimiento', 'mensual', 1, 120000, 'Actualizaciones semanales probadas antes de aplicarlas, copias diarias fuera del servidor y monitoreo las 24 horas.', 'Actualizaciones semanales\nCopias de seguridad diarias\nMonitoreo y aviso de caídas'),
        srv('Bolsa de cambios', 'mensual', 1, 95000, 'Tres horas por mes para cambios de textos, fotos, secciones nuevas o ajustes del sistema de turnos.', 'Tres horas de cambios por mes'),
        srv('Soporte prioritario', 'incluido', 1, 0, 'Si el sitio se cae, respondemos en menos de 4 horas hábiles y lo resolvemos en el día.', 'Respuesta en 4 horas hábiles'),
        srv('Reporte SEO mensual', 'mensual', 1, 70000, 'Cómo te encuentran en Google, qué búsquedas traen pacientes y qué mejorar.', 'Reporte mensual con recomendaciones', true),
        srv('Horas extra', 'hora', 4, 32000, 'Para proyectos más grandes que la bolsa mensual, a tarifa cerrada.', 'Tarifa fija por hora', true)
      ],
      etapas: [
        etapa('Puesta a punto', 'Semana 1', 'Dejamos el sitio actualizado, seguro y con copias.'),
        etapa('Mantenimiento preventivo', 'Todas las semanas', 'Actualizaciones probadas, copias y monitoreo.'),
        etapa('Pedidos de cambios', 'Cuando los necesites', 'Nos escribís por WhatsApp o mail y te confirmamos el tiempo en el día.'),
        etapa('Reporte mensual', 'Primeros días del mes', 'Qué se hizo, horas usadas y estado del sitio.')
      ],
      faqs: [
        faq('¿Qué pasa si el sitio se cae un fin de semana?', 'El monitoreo nos avisa en el momento. Las caídas se atienden también fines de semana y feriados.'),
        faq('¿Las horas que no uso se pierden?', 'Se acumulan hasta un máximo de seis horas, para cuando necesites un cambio más grande.'),
        faq('¿Me puedo dar de baja?', 'Sí, avisando con 30 días. Te entregamos los accesos y la última copia completa del sitio.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Puesta a punto y primer mes, al aceptar', 100]] },
      condiciones: 'El plan se paga por mes adelantado.\nEl hosting y el dominio no están incluidos; si querés, los migramos a un servidor más rápido.\nLos complementos pagos se renuevan a nombre del cliente.\nNo hay permanencia mínima.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir los accesos del sitio y del hosting.\nRecibir el informe de estado inicial en 5 días.',
      secciones: {
        orden: ['sobre', 'contexto', 'servicios', 'etapas', 'faqs', 'inversion', 'condiciones'],
        ocultas: ['objetivos'],
        titulos: { contexto: 'Cómo está hoy el sitio', servicios: 'El plan', etapas: 'Cómo funciona el soporte' },
        textos: { 'inversion-mensual': 'Plan mensual' }
      },
      tema: 'esmeralda-codigo'
    })
  },

  'rediseno-migracion-seo': {
    nombre: 'Rediseño y migración sin perder posicionamiento',
    rubro: 'Desarrollo Web',
    segmento: 'web',
    desc: 'Para sitios con tráfico: auditoría, mapa de redirecciones, nuevo diseño, velocidad y seguimiento después de publicar.',
    claves: 'rediseno migracion seo wordpress velocidad core web vitals redirecciones relanzamiento sitio lento',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Kilo Byte Lab',
        rol: 'Rediseño y performance web',
        email: 'hola@kilobytelab.com',
        telefono: '+54 9 11 5098-2260',
        web: 'kilobytelab.com',
        presentacion: 'Rediseñamos sitios que ya funcionan y no se pueden dar el lujo de perder tráfico. Combinamos diseño, desarrollo y SEO técnico en un mismo equipo, así nada se rompe en el camino.'
      },
      cliente: { nombre: 'Lucas Romero', empresa: 'Viajes Patagonia Austral', cargo: 'Gerente de marketing' },
      propuesta: { titulo: 'Rediseño y migración del sitio de Patagonia Austral', numero: 'KB-2026-047', validez: 15 },
      contexto: 'El sitio recibe 18.000 visitas por mes desde Google y genera el 60% de las consultas de la agencia. Pero tarda 6 segundos en cargar en el celular, el diseño es de 2017 y cada temporada cuesta más mantenerlo.\n\nEl miedo es razonable: rediseñar mal puede hacer perder en un mes el posicionamiento de cinco años.',
      objetivos: [
        'No perder tráfico orgánico durante la migración.',
        'Bajar el tiempo de carga en celular a menos de 2 segundos.',
        'Subir un 30% las consultas desde el sitio en la próxima temporada.'
      ],
      servicios: [
        srv('Auditoría técnica y de contenidos', 'unico', 1, 1200, 'Qué páginas traen tráfico y consultas, qué palabras clave hay que cuidar y qué sobra.', 'Inventario de 400 páginas\nPáginas que no se pueden tocar\nInforme de velocidad'),
        srv('Mapa de redirecciones', 'unico', 1, 900, 'Cada dirección vieja apunta a su nueva página, para no perder posiciones ni enlaces.', 'Mapa de redirecciones 301\nPrueba antes de publicar'),
        srv('Rediseño UX/UI', 'unico', 1, 2800, 'Nuevo diseño de inicio, destinos, paquetes y blog, con foco en la consulta.', 'Diseño de 8 plantillas\nPrototipo navegable'),
        srv('Desarrollo en una tecnología más rápida', 'unico', 1, 4200, 'Sitio estático con CMS, imágenes optimizadas y carga instantánea.', 'Sitio en producción\nCMS para editar paquetes y blog'),
        srv('Optimización de velocidad', 'incluido', 1, 0, 'Core Web Vitals en verde en las páginas principales.', 'Informe de velocidad final'),
        srv('Seguimiento post lanzamiento', 'unico', 1, 950, 'Durante 60 días revisamos Search Console, corregimos errores y ajustamos redirecciones.', 'Reportes quincenales\nCorrecciones durante 60 días'),
        srv('Buscador de paquetes con reserva', 'unico', 1, 2400, 'Filtros por destino, fecha y precio, con reserva de cupo y seña online.', 'Buscador y reserva integrados', true),
        srv('Contenidos de blog optimizados', 'mensual', 1, 600, 'Cuatro artículos por mes sobre destinos, pensados para búsquedas reales.', 'Cuatro artículos por mes', true)
      ],
      etapas: [
        etapa('Auditoría', '2 semanas', 'Inventario, palabras clave y redirecciones.'),
        etapa('Diseño', '3 semanas', 'Plantillas nuevas y prototipo.'),
        etapa('Desarrollo', '5 semanas', 'Sitio nuevo en un entorno de pruebas.'),
        etapa('Migración', '1 semana', 'Contenidos, redirecciones y publicación en temporada baja.'),
        etapa('Seguimiento', '60 días', 'Monitoreo de tráfico y correcciones.')
      ],
      faqs: [
        faq('¿Vamos a perder posiciones en Google?', 'Una baja leve en las primeras semanas es normal en cualquier migración. Con el mapa de redirecciones y el seguimiento, en nuestros proyectos el tráfico se recupera en 4 a 6 semanas y después crece por la mejora de velocidad.'),
        faq('¿Cuándo conviene publicar?', 'En temporada baja. Proponemos publicar en mayo, para llegar a la temporada de verano con el sitio estabilizado.')
      ],
      inversion: { moneda: 'USD', pagos: [['Al aceptar', 30], ['Con el diseño aprobado', 40], ['Con el sitio publicado', 30]] },
      condiciones: 'Los montos están expresados en dólares; se pueden abonar en pesos al tipo de cambio del día de pago.\nIncluye dos rondas de cambios en el diseño.\nEl hosting se paga directo al proveedor.\nNo garantizamos posiciones en Google, que dependen de factores externos, pero sí el trabajo técnico descrito.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nDarnos acceso a Search Console, Analytics y el sitio actual.\nAgendar la reunión de auditoría.',
      tema: { preset: 'aurora-tech', portada: 'franja', estilo: 'contorno' }
    })
  },

  // ======================= Marketing =======================
  'seo-posicionamiento-organico': {
    nombre: 'Posicionamiento SEO por 6 meses',
    rubro: 'Marketing',
    segmento: 'marketing',
    desc: 'Auditoría técnica, palabras clave, contenidos y autoridad, con una hoja de ruta mes a mes y reporte de resultados.',
    claves: 'seo posicionamiento google organico palabras clave contenidos link building trafico buscadores',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Raíz SEO',
        rol: 'Posicionamiento orgánico para e-commerce',
        email: 'equipo@raizseo.com.ar',
        telefono: '+54 9 11 4409-6658',
        web: 'raizseo.com.ar',
        presentacion: 'Hacemos SEO para tiendas online y marcas que quieren depender menos de los anuncios. Medimos todo en ventas, no en posiciones sueltas.'
      },
      cliente: { nombre: 'Andrea Sosa', empresa: 'Colchones Descanso Real', cargo: 'Gerente de e-commerce' },
      propuesta: { titulo: 'Plan SEO de seis meses para Descanso Real', numero: 'RS-2026-022', validez: 15 },
      contexto: 'La tienda online de Descanso Real factura el 35% de la empresa, pero el 80% de ese tráfico viene de anuncios pagos que cada mes cuestan más. En Google aparece en la página 3 para «colchón de resortes» y no aparece para las búsquedas por medida.',
      objetivos: [
        'Aumentar un 60% el tráfico orgánico en seis meses.',
        'Entrar en la primera página para 20 búsquedas con intención de compra.',
        'Bajar la dependencia de los anuncios: que lo orgánico traiga el 30% de las ventas.'
      ],
      servicios: [
        srv('Auditoría SEO técnica', 'unico', 1, 540000, 'Indexación, velocidad, estructura, datos estructurados y errores que hoy frenan el posicionamiento.', 'Informe con prioridades\nCorrecciones técnicas guiadas'),
        srv('Palabras clave y arquitectura', 'unico', 1, 420000, 'Las búsquedas que traen ventas, ordenadas por categoría, y cómo reorganizar las páginas para atacarlas.', 'Mapa de 150 palabras clave\nNueva estructura de categorías'),
        srv('SEO mensual', 'mensual', 1, 690000, 'Optimización de categorías y fichas, cuatro artículos por mes, enlaces desde sitios relevantes y ajustes técnicos.', 'Cuatro artículos optimizados\nOptimización de 20 páginas por mes\nTres enlaces de calidad por mes'),
        srv('Reporte y reunión mensual', 'incluido', 1, 0, 'Tráfico, posiciones y ventas orgánicas, con lo que hicimos y lo que viene.', 'Tablero en vivo\nReunión mensual de 45 minutos'),
        srv('SEO local para los locales', 'unico', 1, 380000, 'Perfiles de Google de los cinco locales optimizados para búsquedas cercanas.', 'Cinco perfiles optimizados\nEstrategia de reseñas', true),
        srv('Artículos extra', 'unico', 4, 85000, 'Para acelerar en temporada alta (Hot Sale, Cyber Monday).', 'Cuatro artículos adicionales', true)
      ],
      etapas: [
        etapa('Base técnica', 'Mes 1', 'Auditoría, correcciones técnicas y mapa de palabras clave.'),
        etapa('Contenido', 'Meses 2 y 3', 'Optimizamos categorías y fichas y publicamos los primeros artículos.'),
        etapa('Autoridad', 'Meses 4 a 6', 'Sumamos enlaces de calidad y ampliamos a nuevas búsquedas.')
      ],
      faqs: [
        faq('¿Cuándo voy a ver resultados?', 'Las correcciones técnicas se notan en 4 a 8 semanas. El crecimiento fuerte llega entre el mes 4 y el 6: por eso el plan es de seis meses.'),
        faq('¿Garantizan el primer puesto?', 'No, y desconfiá de quien lo garantice: Google no vende posiciones. Lo que sí garantizamos es el trabajo y la medición transparente de los resultados.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Auditoría, palabras clave y primer mes, al aceptar', 100]] },
      condiciones: 'El plan es de seis meses; el abono se paga por mes adelantado.\nLos cambios técnicos los implementa el equipo de la tienda con nuestra guía, o los cotizamos aparte.\nLos artículos se publican con la aprobación del cliente.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nDarnos acceso a Search Console, Analytics y la tienda.\nAgendar la reunión de inicio.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'etapas', 'servicios', 'faqs', 'inversion', 'condiciones'],
        titulos: { objetivos: 'Metas a seis meses', etapas: 'Hoja de ruta' }
      },
      tema: { preset: 'azul-notarial', portada: 'franja', estilo: 'bento' }
    })
  },

  'campana-lanzamiento-producto': {
    nombre: 'Campaña de lanzamiento de producto',
    rubro: 'Marketing',
    segmento: 'marketing',
    desc: 'Estrategia, idea creativa, piezas, creadores de contenido, pauta y evento en una campaña de 90 días.',
    claves: 'lanzamiento campana producto nuevo influencers creadores pauta evento activacion agencia publicidad',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Agencia Fuego Lento',
        rol: 'Campañas de lanzamiento integrales',
        email: 'nuevos@fuegolento.ar',
        telefono: '+54 9 11 6704-2289',
        web: 'fuegolento.ar',
        presentacion: 'Lanzamos productos de consumo masivo con campañas que combinan idea creativa, creadores de contenido y medios. Un solo equipo, una sola idea en todos los canales.'
      },
      cliente: { nombre: 'Tomás Aguilar', empresa: 'Cervecería Andina', cargo: 'Brand manager' },
      propuesta: { titulo: 'Lanzamiento de Andina IPA 0,0', numero: 'FL-2026-015', validez: 10 },
      contexto: 'Cervecería Andina lanza en febrero su primera IPA sin alcohol, en lata, para supermercados y bares. La categoría crece fuerte, pero el público todavía asocia «sin alcohol» con «sin sabor».\n\nLa campaña tiene que instalar el producto en 90 días, generar prueba en bares y llegar a la góndola con demanda.',
      objetivos: [
        '3 millones de personas alcanzadas en el público de 25 a 40 años.',
        'Presencia en 80 bares durante los primeros tres meses.',
        'Que la lata sea la más vendida de su categoría en las dos cadenas al cierre de la campaña.'
      ],
      servicios: [
        srv('Estrategia y concepto creativo', 'unico', 1, 1200000, 'Investigación de la categoría, concepto de campaña y plan de medios.', 'Concepto y línea creativa\nPlan de medios de 90 días'),
        srv('Producción de piezas', 'unico', 1, 1850000, 'Pieza principal, 12 videos cortos, gráfica para vía pública y piezas para punto de venta.', 'Pieza principal\n12 videos para redes\nGráfica para vía pública y góndola'),
        srv('Campaña con creadores de contenido', 'unico', 8, 180000, 'Ocho creadores afines a la marca, con contenido propio y derechos de uso para anuncios por 6 meses.', 'Ocho creadores con dos piezas cada uno\nDerechos de uso para pauta'),
        srv('Gestión de pauta digital', 'mensual', 1, 420000, 'Campañas en Meta, TikTok y YouTube, optimizadas cada semana. La inversión en medios se paga aparte.', 'Campañas activas\nReporte semanal'),
        srv('Evento de lanzamiento', 'unico', 1, 2400000, 'Noche de lanzamiento para prensa, creadores y dueños de bares, con degustación.', 'Producción integral del evento\nCobertura en video', true),
        srv('Activación en bares', 'unico', 10, 95000, 'Noches de degustación con promotoras y material de punto de venta.', 'Diez activaciones', true)
      ],
      etapas: [
        etapa('Estrategia', 'Semanas 1 y 2', 'Investigación, concepto y plan de medios.'),
        etapa('Producción', 'Semanas 3 a 6', 'Rodaje, gráfica y contenido con creadores.'),
        etapa('Prelanzamiento', 'Semanas 7 y 8', 'Intriga en redes y seeding a bares y creadores.'),
        etapa('Lanzamiento', 'Semanas 9 a 12', 'Campaña completa en todos los canales.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 40], ['Con las piezas aprobadas', 40], ['Al cierre de la campaña', 20]] },
      condiciones: 'La inversión en medios (anuncios, vía pública) se abona aparte, directo a cada medio.\nLos derechos de uso de las piezas con creadores son por 6 meses en Argentina.\nIncluye dos rondas de cambios por pieza.\nLa gestión de pauta se factura por cada mes de campaña.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir el brief de producto y los estudios de mercado.\nAgendar el taller de estrategia.',
      secciones: {
        titulos: { objetivos: 'Qué vamos a medir', etapas: 'Los 90 días de campaña' }
      },
      opciones: { barraNav: true },
      tema: 'senal-amarilla'
    })
  },

  'email-marketing-automatizacion': {
    nombre: 'Email marketing y automatizaciones',
    rubro: 'Marketing',
    segmento: 'marketing',
    desc: 'Flujos automáticos que venden solos (bienvenida, carrito abandonado, recompra) y newsletter mensual.',
    claves: 'email marketing newsletter mailchimp klaviyo brevo automatizacion carrito abandonado mails',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Correo Vivo',
        rol: 'Email marketing para tiendas online',
        email: 'hola@correovivo.com.ar',
        telefono: '+54 9 11 3816-5540',
        web: 'correovivo.com.ar',
        presentacion: 'Hacemos que tu base de contactos venda: diseñamos y escribimos los mails, armamos las automatizaciones y medimos cuánto factura cada envío.'
      },
      cliente: { nombre: 'Florencia Navarro', empresa: 'Café de Origen', cargo: 'Cofundadora' },
      propuesta: { titulo: 'Email marketing para Café de Origen', numero: 'CV-2026-038', validez: 10 },
      contexto: 'Café de Origen vende café de especialidad por suscripción y en su tienda online. Tiene 9.000 contactos que dejaron su mail al comprar, pero solo les escribe cuando hay una promoción, desde una cuenta gratuita y sin automatizaciones.',
      objetivos: [
        'Que el email traiga el 20% de las ventas de la tienda.',
        'Recuperar uno de cada diez carritos abandonados.',
        'Que quien compra una vez vuelva a comprar en 30 días.'
      ],
      servicios: [
        srv('Configuración de la plataforma', 'unico', 1, 320000, 'Plataforma de email integrada con la tienda, dominio autenticado y lista ordenada.', 'Integración con la tienda\nDominio autenticado para no caer en spam\nSegmentos de clientes'),
        srv('Flujos automáticos', 'unico', 5, 160000, 'Bienvenida, carrito abandonado, post compra, recompra a 30 días y recuperación de clientes inactivos.', 'Cinco flujos escritos, diseñados y activos'),
        srv('Plantillas de email', 'unico', 1, 260000, 'Diseño con la identidad de la marca, editable y probado en todos los correos.', 'Tres plantillas editables'),
        srv('Newsletter mensual', 'mensual', 1, 280000, 'Cuatro envíos por mes: novedades, recetas, orígenes del café y promociones.', 'Cuatro envíos por mes\nReporte de ventas por envío'),
        srv('Ventana de suscripción', 'unico', 1, 120000, 'Ventana en la tienda que ofrece un descuento a cambio del mail.', 'Ventana configurada y medida', true),
        srv('Segmentación avanzada y WhatsApp', 'unico', 1, 240000, 'Mensajes según lo que compró cada cliente y recordatorios por WhatsApp.', 'Segmentos por producto\nFlujo de WhatsApp', true)
      ],
      etapas: [
        etapa('Configuración', 'Semana 1', 'Plataforma, dominio y lista.'),
        etapa('Flujos', 'Semanas 2 y 3', 'Los cinco flujos automáticos activos.'),
        etapa('Primer newsletter', 'Semana 4', 'Primer envío y medición.'),
        etapa('Optimización', 'Todos los meses', 'Pruebas de asunto, horarios y contenidos.')
      ],
      faqs: [
        faq('¿Mis mails van a caer en spam?', 'Autenticamos tu dominio y limpiamos la lista antes del primer envío, que es lo que más influye en llegar a la bandeja de entrada.'),
        faq('¿Cuánto cuesta la plataforma?', 'Con 9.000 contactos, entre USD 40 y 80 por mes según la que elijamos. Se paga directo a la plataforma.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 60], ['Con los flujos activos', 40]] },
      condiciones: 'La plataforma de email se paga directo, a nombre del cliente.\nEl newsletter se factura por mes adelantado, con permanencia mínima de tres meses.\nLos contactos y los contenidos son siempre del cliente.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nDarnos acceso a la tienda y a la lista de contactos.\nElegir juntos la plataforma.',
      tema: { preset: 'kraft', portada: 'minimal', estilo: 'suave' }
    })
  },

  'generacion-leads-b2b': {
    nombre: 'Generación de leads B2B',
    rubro: 'Marketing',
    segmento: 'marketing',
    desc: 'LinkedIn Ads, prospección outbound y contenido del fundador para llenar la agenda de reuniones calificadas.',
    claves: 'b2b linkedin leads prospeccion outbound ventas empresas reuniones demanda software industria',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Pipeline Lab',
        rol: 'Generación de demanda B2B',
        email: 'hola@pipelinelab.io',
        telefono: '+54 9 11 5527-0941',
        web: 'pipelinelab.io',
        presentacion: 'Ayudamos a empresas de software y servicios B2B a conseguir reuniones con quienes deciden. No medimos seguidores: medimos reuniones calificadas y oportunidades.'
      },
      cliente: { nombre: 'Martín Paz', empresa: 'Kubo Software Logístico', cargo: 'CEO' },
      propuesta: { titulo: 'Programa de generación de reuniones para Kubo', numero: 'PL-2026-071', validez: 10 },
      contexto: 'Kubo vende un sistema de gestión de depósitos a empresas medianas. El 90% de sus clientes llegó por recomendación: funciona, pero no alcanza para crecer al ritmo que necesita la ronda de inversión.\n\nEl equipo comercial tiene capacidad para 25 reuniones por mes y hoy consigue 6.',
      objetivos: [
        '20 reuniones calificadas por mes a partir del tercer mes.',
        'Que Martín sea una voz reconocida en logística dentro de LinkedIn.',
        'Saber qué canal trae cada oportunidad y cuánto cuesta.'
      ],
      servicios: [
        srv('Cliente ideal y mensajes', 'unico', 1, 900, 'Definición de empresas y cargos objetivo, dolores por cargo y mensajes para cada uno.', 'Perfil de cliente ideal\nMensajes por cargo\nBase inicial de 1.500 empresas'),
        srv('Contenido del fundador en LinkedIn', 'mensual', 1, 650, 'Ocho publicaciones por mes escritas con Martín, sobre lo que pasa en los depósitos.', 'Ocho publicaciones por mes\nOptimización del perfil'),
        srv('Prospección outbound', 'mensual', 1, 1100, 'Secuencias por email y LinkedIn a 400 contactos por mes, con respuestas atendidas y reuniones agendadas.', '400 contactos por mes\nReuniones agendadas en la agenda comercial'),
        srv('Gestión de LinkedIn Ads', 'mensual', 1, 600, 'Campañas a cuentas objetivo con contenido descargable. La inversión en anuncios se paga aparte.', 'Campañas activas\nOptimización semanal'),
        srv('Tablero de oportunidades', 'unico', 1, 500, 'Tablero conectado al CRM con reuniones, oportunidades y costo por canal.', 'Tablero en vivo'),
        srv('Webinar trimestral', 'unico', 1, 1400, 'Organización, promoción y seguimiento de un webinar con un cliente invitado.', 'Webinar producido\nSeguimiento de asistentes', true),
        srv('Caso de éxito descargable', 'unico', 1, 800, 'Entrevista a un cliente y caso escrito y diseñado.', 'Caso en PDF y versión web', true)
      ],
      etapas: [
        etapa('Diseño', 'Semanas 1 y 2', 'Cliente ideal, mensajes y base de empresas.'),
        etapa('Lanzamiento', 'Semanas 3 y 4', 'Primeras secuencias, publicaciones y anuncios.'),
        etapa('Optimización', 'Meses 2 y 3', 'Ajustes por cargo y por mensaje hasta llegar a la meta.')
      ],
      faqs: [
        faq('¿Qué es una reunión calificada?', 'Una reunión con alguien de una empresa del perfil acordado, con el cargo correcto y un problema que Kubo resuelve. Las que no cumplen eso no cuentan en el reporte.'),
        faq('¿Usan la cuenta de LinkedIn de Martín?', 'Para el contenido, sí, siempre con su aprobación. La prospección sale de cuentas del equipo comercial, con mensajes acordados.')
      ],
      inversion: { moneda: 'USD', pagos: [['Diseño y primer mes, al aceptar', 100]] },
      condiciones: 'La permanencia mínima es de tres meses; después, mes a mes.\nLa inversión en LinkedIn Ads y las licencias de herramientas se pagan aparte.\nLas bases de contactos se arman cumpliendo la ley de protección de datos personales.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nAgendar el taller de cliente ideal con el equipo comercial.\nDarnos acceso al CRM.',
      secciones: {
        titulos: { objetivos: 'La meta: reuniones, no likes', servicios: 'El programa' }
      },
      tema: { preset: 'medianoche', portada: 'dividida', estilo: 'tarjetas' }
    })
  },

  'plan-marketing-anual': {
    nombre: 'Plan de marketing anual',
    rubro: 'Marketing',
    segmento: 'marketing',
    desc: 'Diagnóstico, cliente ideal, posicionamiento, presupuesto por canal y tablero de indicadores para todo el año.',
    claves: 'plan de marketing estrategia anual diagnostico presupuesto indicadores kpi posicionamiento consultoria marketing',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Lucía Benedetti',
        rol: 'Estrategia de marketing para empresas',
        email: 'lucia@luciabenedetti.com',
        telefono: '+54 9 11 4256-7713',
        web: 'luciabenedetti.com',
        presentacion: 'Fui gerenta de marketing en retail durante 14 años. Hoy ayudo a empresas medianas a decidir dónde invertir en marketing y a medirlo, para que el presupuesto deje de ser una apuesta.'
      },
      cliente: { nombre: 'Gabriela Torres', empresa: 'Ópticas Visión Clara', cargo: 'Gerenta general' },
      propuesta: { titulo: 'Plan de marketing 2027 de Visión Clara', numero: 'LB-2026-009', validez: 20 },
      contexto: 'Visión Clara tiene ocho sucursales y un presupuesto de marketing que se reparte por costumbre: radio, folletos, redes y algo de Google. Nadie puede decir qué trae clientes y qué no.\n\nPara 2027 la dirección quiere un plan con objetivos claros y un presupuesto justificado por canal.',
      objetivos: [
        'Saber qué canal trae cada cliente nuevo y a qué costo.',
        'Un plan anual que el equipo pueda ejecutar sin agencia fija.',
        'Crecer un 15% en ventas con el mismo presupuesto.'
      ],
      servicios: [
        srv('Diagnóstico de marketing', 'unico', 1, 850000, 'Entrevistas con dirección y encargados, auditoría de canales, análisis de la competencia y encuesta a 300 clientes.', 'Informe de diagnóstico\nResultados de la encuesta'),
        srv('Cliente ideal y posicionamiento', 'unico', 1, 620000, 'Quiénes compran, por qué eligen Visión Clara y qué la distingue de las cadenas y de las ópticas de barrio.', 'Perfiles de cliente\nPosicionamiento y mensajes clave'),
        srv('Plan anual por canal', 'unico', 1, 980000, 'Objetivos, acciones, calendario y presupuesto por canal y por sucursal.', 'Plan anual en documento y planilla\nCalendario de campañas'),
        srv('Tablero de indicadores', 'unico', 1, 480000, 'Tablero que junta ventas, consultas y costos por canal, actualizado solo.', 'Tablero en vivo\nCapacitación para leerlo'),
        srv('Seguimiento mensual', 'mensual', 1, 220000, 'Una reunión por mes para revisar los indicadores y ajustar el plan.', 'Reunión mensual\nMinuta con decisiones', true),
        srv('Capacitación al equipo', 'unico', 1, 350000, 'Taller para encargados de sucursal sobre cómo ejecutar y registrar las acciones.', 'Taller de 4 horas', true)
      ],
      etapas: [
        etapa('Diagnóstico', '3 semanas', 'Entrevistas, auditoría y encuesta.'),
        etapa('Estrategia', '2 semanas', 'Cliente ideal y posicionamiento.'),
        etapa('Plan y presupuesto', '2 semanas', 'Acciones, calendario y números.'),
        etapa('Presentación', '1 jornada', 'Presentación al directorio y ajustes finales.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 50], ['Con la presentación del plan', 50]] },
      condiciones: 'La ejecución de las campañas no está incluida; el plan está pensado para que la haga el equipo o proveedores.\nLa encuesta a clientes se hace online con la base de la empresa.\nLa información de la empresa se trata con confidencialidad.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir las ventas por sucursal de los últimos dos años.\nAgendar las entrevistas con dirección.',
      secciones: {
        orden: ['sobre', 'objetivos', 'contexto', 'servicios', 'etapas', 'inversion', 'condiciones'],
        titulos: { objetivos: 'Qué tiene que resolver el plan', contexto: 'Diagnóstico inicial', servicios: 'Entregables del plan' }
      },
      tema: 'ciruela'
    })
  },

  // ======================= Arquitectura =======================
  'vivienda-unifamiliar': {
    nombre: 'Proyecto y dirección de vivienda nueva',
    rubro: 'Arquitectura',
    segmento: 'arquitectura',
    desc: 'Casa a medida: anteproyecto, proyecto ejecutivo, permisos municipales y dirección de obra hasta la entrega de llaves.',
    claves: 'arquitecto casa vivienda obra nueva lote barrio cerrado permiso de obra direccion de obra proyecto',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Arq. Malena Quiroga',
        rol: 'Arquitectura residencial',
        email: 'estudio@malenaquiroga.com.ar',
        telefono: '+54 9 11 6077-3148',
        web: 'malenaquiroga.com.ar',
        presentacion: 'Proyecto y dirijo casas a medida desde hace 15 años. Me ocupo de todo el camino: del primer croquis al permiso, la elección de constructora y cada visita de obra, para que ustedes se ocupen solo de decidir.'
      },
      cliente: { nombre: 'Paula y Ezequiel Sartori', empresa: '', cargo: '' },
      propuesta: { titulo: 'Casa Sartori en Canning', numero: 'MQ-2026-012', validez: 20 },
      contexto: 'Paula y Ezequiel compraron un lote de 20 × 40 m en un barrio cerrado de Canning, con orientación norte al fondo. Quieren una casa de unos 180 m², de una planta, con tres dormitorios, un espacio de trabajo y una galería integrada al jardín.\n\nTienen dos chicos y un presupuesto de obra definido, así que el proyecto tiene que ser eficiente desde el primer plano.',
      objetivos: [
        'Una casa luminosa, abierta al jardín y fácil de mantener.',
        'Mantener la obra dentro del presupuesto acordado.',
        'Mudarse en 18 meses desde el inicio del proyecto.'
      ],
      servicios: [
        srv('Anteproyecto', 'unico', 1, 2800, 'Programa de necesidades, dos alternativas de implantación, modelo 3D y estimación de costo de obra.', 'Plantas, cortes y vistas\nModelo 3D navegable\nEstimación de costo por m²'),
        srv('Proyecto ejecutivo', 'unico', 1, 5200, 'Documentación completa para cotizar y construir: arquitectura, detalles, carpinterías e instalaciones coordinadas con los ingenieros.', 'Planos de obra completos\nPlanillas de carpinterías y terminaciones\nCómputo y pliego para cotizar'),
        srv('Permisos municipales y del barrio', 'unico', 1, 1600, 'Presentación del proyecto ante el barrio y el municipio y seguimiento hasta la aprobación.', 'Planos municipales\nAprobación del barrio\nPermiso de obra'),
        srv('Dirección de obra', 'mensual', 1, 950, 'Visitas semanales, control de calidad, certificación de avances y coordinación de gremios. Estimamos 12 meses de obra.', 'Visita semanal y acta de obra\nCertificación de avances\nReunión mensual con ustedes'),
        srv('Cálculo estructural', 'unico', 1, 2200, 'Cálculo y planos de estructura con ingeniero asociado.', 'Memoria de cálculo y planos firmados', true),
        srv('Interiorismo y terminaciones', 'unico', 1, 2400, 'Diseño de cocina, baños y placares, selección de pisos, revestimientos y luminarias.', 'Planos de muebles a medida\nTablero de materiales', true),
        srv('Proyecto de jardín', 'unico', 1, 1500, 'Diseño de jardín y galería con paisajista asociada.', 'Plano de plantación y riego', true)
      ],
      etapas: [
        etapa('Anteproyecto', '6 semanas', 'Dos alternativas, elección y ajuste de la casa.'),
        etapa('Proyecto ejecutivo', '8 semanas', 'Documentación completa y cotizaciones.'),
        etapa('Permisos', '6 a 10 semanas', 'Aprobación del barrio y del municipio.'),
        etapa('Obra', 'Unos 12 meses', 'Dirección hasta la entrega de llaves.')
      ],
      faqs: [
        faq('¿Cuánto va a costar construir?', 'Con el anteproyecto les damos una estimación por m² según las terminaciones elegidas, y con el proyecto ejecutivo, cotizaciones reales de tres constructoras.'),
        faq('¿Ustedes construyen?', 'No, y es a propósito: la dirección de obra controla a la constructora en nombre de ustedes. Los ayudamos a elegirla con cotizaciones comparables.')
      ],
      inversion: { moneda: 'USD', pagos: [['Al encargar el anteproyecto', 20], ['Con el anteproyecto aprobado', 30], ['Con el proyecto ejecutivo', 30], ['Con el permiso de obra', 20]] },
      condiciones: 'Los honorarios no incluyen los costos de obra, tasas municipales, aportes profesionales ni el estudio de suelos.\nLa dirección de obra se abona por mes mientras dure la obra.\nIncluye dos rondas de cambios en el anteproyecto; los cambios después de aprobado el ejecutivo se cotizan aparte.\nLos montos están en dólares y se pueden abonar en pesos al tipo de cambio del día de pago.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar el plano del lote y el reglamento de construcción del barrio.\nAgendar la visita al lote.',
      secciones: {
        titulos: { contexto: 'El lote y la familia', etapas: 'Del lote a la mudanza', servicios: 'Los honorarios, etapa por etapa' }
      },
      opciones: { barraNav: true, firmaCliente: true },
      tema: 'hormigon'
    })
  },

  'reforma-departamento-integral': {
    nombre: 'Reforma integral de departamento',
    rubro: 'Arquitectura',
    segmento: 'arquitectura',
    desc: 'Proyecto de interiorismo, cómputo y gestión de obra por administración, con honorario sobre el costo de obra.',
    claves: 'reforma departamento remodelacion interiorismo cocina bano obra por administracion arquitecta interiores',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Casa Taller Arquitectura',
        rol: 'Reformas e interiorismo residencial',
        email: 'hola@casataller.com.ar',
        telefono: '+54 9 11 4815-3392',
        web: 'casataller.com.ar',
        presentacion: 'Transformamos departamentos usados en casas a medida. Diseñamos, compramos con ustedes y gestionamos la obra, con un presupuesto abierto donde ven cada peso.'
      },
      cliente: { nombre: 'Julieta Cáceres', empresa: '', cargo: '' },
      propuesta: { titulo: 'Reforma del departamento de Belgrano', numero: 'CT-2026-044', validez: 15 },
      contexto: 'Julieta compró un tres ambientes de 85 m² de 1970, en un piso alto con muy buena luz. La cocina está cerrada, los baños son originales y la instalación eléctrica no soporta un aire acondicionado más.\n\nQuiere integrar la cocina al living, sumar un toilette y ganar guardado, sin perder el carácter de los pisos de pinotea.',
      objetivos: [
        'Una cocina abierta al living, con isla y mucho guardado.',
        'Instalaciones nuevas para los próximos 30 años.',
        'Conservar y recuperar los pisos de pinotea.'
      ],
      servicios: [
        srv('Proyecto de interiorismo', 'unico', 1, 2400000, 'Relevamiento, distribución, cuatro renders y paleta de materiales.', 'Planta de distribución\nCuatro renders\nTablero de materiales'),
        srv('Documentación y cómputo', 'unico', 1, 1600000, 'Planos para cada gremio y cómputo de materiales para pedir cotizaciones comparables.', 'Planos de obra por rubro\nCómputo y comparativo de cotizaciones'),
        srv('Compras acompañadas', 'unico', 3, 220000, 'Jornadas de recorrida por proveedores para elegir revestimientos, grifería y luminarias.', 'Tres jornadas con descuentos de estudio'),
        srv('Gestión de obra por administración', 'unico', 1, 4200000, 'Contratamos y coordinamos a cada gremio en tu nombre, controlamos la calidad y rendimos cada gasto. Honorario del 12% sobre un costo de obra estimado de $35.000.000.', 'Coordinación diaria de gremios\nRendición semanal de gastos\nVisita de obra tres veces por semana'),
        srv('Muebles a medida', 'unico', 1, 1300000, 'Diseño de cocina, placares y biblioteca, con seguimiento de taller.', 'Planos de fabricación\nControl en taller y en obra'),
        srv('Domótica básica', 'unico', 1, 950000, 'Persianas, luces y climatización desde el celular.', 'Proyecto y puesta en marcha', true),
        srv('Ambientación final', 'unico', 1, 680000, 'Cortinas, cuadros, plantas y objetos para entrar a vivir.', 'Styling completo del departamento', true)
      ],
      etapas: [
        etapa('Proyecto', '4 semanas', 'Distribución, renders y materiales.'),
        etapa('Cotizaciones', '2 semanas', 'Documentación y comparativo de gremios.'),
        etapa('Obra', '10 semanas', 'Demolición, instalaciones, terminaciones y muebles.'),
        etapa('Entrega', '1 semana', 'Limpieza final, ajustes y ambientación.')
      ],
      faqs: [
        faq('¿Qué es la obra por administración?', 'En lugar de un precio cerrado de una constructora, contratamos a cada gremio con su propia cotización y pagás lo que realmente cuesta. Nuestro honorario es un porcentaje fijo y ves cada factura.'),
        faq('¿Qué pasa si la obra sale más cara?', 'El honorario se recalcula sobre el costo real. Si aparece un imprevisto, te lo mostramos con su costo antes de hacerlo.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 30], ['Con el proyecto aprobado', 30], ['Durante la obra, en cuotas mensuales', 40]] },
      condiciones: 'Los materiales y la mano de obra se pagan directo a cada proveedor, con nuestra rendición semanal.\nEl honorario de gestión se ajusta al costo final de obra.\nLa obra respeta el reglamento del consorcio; los permisos del edificio corren por cuenta de la propietaria.\nIncluye dos rondas de cambios en el proyecto.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar los planos del departamento, si los tenés.\nAgendar el relevamiento.',
      secciones: {
        titulos: { servicios: 'Qué hacemos por tu casa', etapas: 'De la llave vieja a la nueva' }
      },
      opciones: { firmaCliente: true },
      tema: 'nogal'
    })
  },

  'oficinas-corporativas': {
    nombre: 'Diseño de oficinas corporativas',
    rubro: 'Arquitectura',
    segmento: 'arquitectura',
    desc: 'Workplace: estudio de uso del espacio, layout para trabajo híbrido, interiorismo, licitación y dirección del fit-out.',
    claves: 'oficinas corporativas workplace fit out layout trabajo hibrido puestos salas interiorismo empresa mudanza',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Planta Libre Workplace',
        rol: 'Arquitectura de oficinas',
        email: 'proyectos@plantalibre.com.ar',
        telefono: '+54 9 11 5240-6631',
        web: 'plantalibre.com.ar',
        presentacion: 'Diseñamos oficinas a partir de cómo trabaja cada equipo, no de cuántos escritorios entran. Llevamos más de 60.000 m² de oficinas proyectadas y dirigidas en Buenos Aires y Montevideo.'
      },
      cliente: { nombre: 'Eugenia Bravo', empresa: 'Fintech Pampa', cargo: 'Head of People' },
      propuesta: { titulo: 'Oficinas de Fintech Pampa en Palermo', numero: 'PLW-2026-018', validez: 20 },
      contexto: 'Fintech Pampa tiene 70 personas que trabajan tres días en la oficina y alquiló una planta de 600 m² en Palermo. La oficina anterior tenía un escritorio por persona y estaba vacía el 60% del tiempo, mientras las salas de reunión no alcanzaban.',
      objetivos: [
        'Una oficina pensada para los días presenciales: reuniones, foco y encuentro.',
        'Entrar en la planta nueva antes del vencimiento del alquiler actual, en 6 meses.',
        'Un espacio que represente la cultura de la empresa y ayude a atraer talento.'
      ],
      servicios: [
        srv('Estudio de uso del espacio', 'unico', 1, 1900, 'Encuestas al equipo, medición de ocupación y talleres con cada área.', 'Informe de uso y necesidades\nPrograma de espacios'),
        srv('Programa y layout', 'unico', 1, 2600, 'Puestos flexibles, salas por tamaño, cabinas de llamadas, zonas de foco y espacio de encuentro.', 'Dos alternativas de layout\nLayout final aprobado'),
        srv('Interiorismo y renders', 'unico', 1, 3800, 'Materiales, mobiliario, iluminación y acústica, con renders de las zonas clave.', 'Ocho renders\nEspecificación de mobiliario'),
        srv('Documentación y licitación', 'unico', 1, 2900, 'Pliego para cotizar el fit-out con tres constructoras y comparativo técnico y económico.', 'Pliego de licitación\nComparativo de ofertas'),
        srv('Dirección de obra', 'mensual', 1, 1800, 'Dirección del fit-out durante unos tres meses: visitas, certificaciones y control de calidad.', 'Visitas semanales\nCertificación de avances'),
        srv('Señalética y gráfica del espacio', 'unico', 1, 1600, 'Gráfica de marca, señalización de salas y vinilos.', 'Diseño y especificación', true),
        srv('Plan de mudanza', 'unico', 1, 900, 'Cronograma, coordinación con la empresa de mudanzas y guía para el equipo.', 'Mudanza en un fin de semana', true)
      ],
      etapas: [
        etapa('Estudio', '3 semanas', 'Encuestas, ocupación y talleres.'),
        etapa('Diseño', '5 semanas', 'Layout, interiorismo y renders.'),
        etapa('Licitación', '3 semanas', 'Pliego, ofertas y adjudicación.'),
        etapa('Obra', '12 semanas', 'Fit-out, mobiliario y equipamiento.'),
        etapa('Mudanza', '1 fin de semana', 'Entrada a la oficina nueva.')
      ],
      inversion: { moneda: 'USD', impuesto: 21, pagos: [['Al aceptar', 25], ['Con el layout aprobado', 25], ['Con el interiorismo aprobado', 25], ['Con la adjudicación de la obra', 25]] },
      condiciones: 'Los montos no incluyen IVA.\nEl costo del fit-out, el mobiliario y los permisos del edificio se contratan aparte.\nLa dirección de obra se factura por mes mientras dure la obra.\nIncluye dos rondas de cambios por etapa.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar los planos de la planta y el reglamento del edificio.\nLanzar la encuesta al equipo.',
      secciones: {
        titulos: { contexto: 'Cómo trabaja el equipo hoy', objetivos: 'La oficina que necesitan' }
      },
      opciones: { firmaCliente: true },
      tema: { preset: 'arquitectura', portada: 'impacto', estilo: 'bento' }
    })
  },

  'renders-visualizacion-3d': {
    nombre: 'Renders y visualización 3D',
    rubro: 'Arquitectura',
    segmento: 'arquitectura',
    desc: 'Imágenes fotorrealistas, plantas 3D y recorrido animado, cobrados por imagen, para preventas y estudios.',
    claves: 'renders 3d visualizacion arquitectonica fotorrealista recorrido virtual tour 360 preventa desarrollos plantas',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Vértice Visual',
        rol: 'Visualización arquitectónica',
        email: 'renders@verticevisual.com',
        telefono: '+54 9 341 677-2045',
        web: 'verticevisual.com',
        presentacion: 'Hacemos imágenes y recorridos 3D para desarrolladoras y estudios de arquitectura. Nuestras imágenes venden departamentos antes de que exista la primera losa.'
      },
      cliente: { nombre: 'Arq. Ignacio Luna', empresa: 'Luna & Asociados', cargo: 'Socio' },
      propuesta: { titulo: 'Visualización del Edificio Paraná 1240', numero: 'VV-2026-083', validez: 10 },
      contexto: 'Luna & Asociados proyectó un edificio de 24 unidades frente al río, en Rosario. La preventa arranca en seis semanas y la desarrolladora necesita imágenes para el sitio, los portales y el showroom.',
      objetivos: [
        'Imágenes a la altura de un edificio premium frente al río.',
        'Material listo para la preventa en seis semanas.',
        'Plantas que el comprador entienda sin saber leer un plano.'
      ],
      servicios: [
        srv('Modelado 3D del edificio', 'unico', 1, 1400, 'Modelo completo a partir de los planos, con entorno, río y vegetación.', 'Modelo 3D completo'),
        srv('Renders exteriores', 'unico', 4, 380, 'Fachada de día, fachada al atardecer, vista desde el río y acceso.', 'Cuatro imágenes en 4K'),
        srv('Renders interiores', 'unico', 6, 320, 'Living, cocina, dormitorio principal, baño, amenities y terraza.', 'Seis imágenes en 4K'),
        srv('Plantas 3D ambientadas', 'unico', 5, 160, 'Una por tipología, con muebles y medidas, para portales y folletos.', 'Cinco plantas en alta'),
        srv('Recorrido animado', 'unico', 1, 2200, 'Video de 60 segundos desde el río hasta la terraza, con música.', 'Video 4K horizontal y vertical', true),
        srv('Tour virtual 360', 'unico', 2, 450, 'Recorridos navegables de las dos tipologías principales.', 'Dos tours para web y celular', true)
      ],
      etapas: [
        etapa('Modelado y cámaras', 'Semana 1', 'Modelo y elección de los puntos de vista.'),
        etapa('Primera vuelta', 'Semana 2', 'Todas las imágenes en baja para corregir.'),
        etapa('Ajustes', 'Semana 3', 'Dos rondas de correcciones de materiales y luz.'),
        etapa('Finales', 'Semana 4', 'Imágenes en 4K y entregas.')
      ],
      faqs: [
        faq('¿Cuántas correcciones incluye?', 'Dos rondas sobre las imágenes en baja. Los cambios de proyecto (no de materiales o luz) se cotizan aparte.'),
        faq('¿Qué tenemos que mandar?', 'Planos en DWG, cortes, vistas y la planilla de terminaciones. Si hay referencias de estilo, mejor.')
      ],
      inversion: { moneda: 'USD', pagos: [['Al aceptar', 50], ['Con las imágenes finales', 50]] },
      condiciones: 'Las imágenes se pueden usar sin límite para la comercialización del edificio.\nIncluye dos rondas de correcciones.\nLos montos están en dólares; se pueden abonar en pesos al tipo de cambio del día de pago.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar planos y planilla de terminaciones.\nAprobar los puntos de vista en la primera semana.',
      secciones: {
        orden: ['sobre', 'contexto', 'servicios', 'etapas', 'faqs', 'inversion', 'condiciones'],
        ocultas: ['objetivos'],
        titulos: { servicios: 'Las imágenes', etapas: 'Cuatro semanas a la preventa' }
      },
      tema: { preset: 'cine', portada: 'dividida', estilo: 'bento' }
    })
  },

  'planos-tramites-municipales': {
    nombre: 'Regularización de planos y trámites',
    rubro: 'Arquitectura',
    segmento: 'arquitectura',
    desc: 'Relevamiento, planos conforme a obra y gestión municipal para habilitar un comercio, en formato presupuesto de una hoja.',
    claves: 'planos municipales regularizacion habilitacion comercial final de obra conforme a obra tramites matriculado plano electrico',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Arq. Daniel Ferreyra',
        rol: 'Planos, trámites y habilitaciones',
        email: 'daniel@ferreyraplanos.com.ar',
        telefono: '+54 9 11 3517-2290',
        web: 'ferreyraplanos.com.ar',
        presentacion: 'Hace 20 años resuelvo planos y trámites municipales para comercios y viviendas en zona oeste.'
      },
      cliente: { nombre: 'Roberto Iglesias', empresa: 'Panadería La Espiga', cargo: 'Dueño' },
      propuesta: { titulo: 'Planos y habilitación de Panadería La Espiga', numero: 'DF-2026-156', validez: 15 },
      contexto: 'La panadería necesita la habilitación comercial y tiene una ampliación del obrador sin declarar.',
      objetivos: ['Obtener la habilitación comercial del local.'],
      servicios: [
        srv('Relevamiento con medición láser', 'unico', 1, 380000, 'Medición completa del local y del obrador.', 'Plano de relevamiento'),
        srv('Planos conforme a obra', 'unico', 1, 950000, 'Regularización de la ampliación sin declarar.', 'Planos para presentar'),
        srv('Plano de instalación eléctrica', 'unico', 1, 420000, 'Con firma de electricista matriculado.', 'Plano firmado'),
        srv('Plano de protección contra incendio', 'unico', 1, 380000, 'Matafuegos, salidas y señalización según la actividad.', 'Plano y memoria'),
        srv('Gestión ante el municipio', 'unico', 1, 520000, 'Presentación, seguimiento y respuesta de observaciones.', 'Expediente hasta la aprobación'),
        srv('Inspecciones', 'unico', 3, 85000, 'Acompañamiento en las inspecciones municipales.', 'Presencia en cada inspección'),
        srv('Certificado de aptitud ambiental', 'unico', 1, 450000, 'Si el municipio lo pide por el horno industrial.', 'Certificado tramitado', true)
      ],
      etapas: [
        etapa('Relevamiento', '1 semana', 'Medición del local.'),
        etapa('Planos', '2 a 3 semanas', 'Planos y firmas.'),
        etapa('Trámite', '60 a 120 días', 'Presentación y seguimiento hasta la aprobación.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 50], ['Con la presentación en el municipio', 50]] },
      condiciones: 'Las tasas municipales, sellados y derechos de construcción se pagan aparte.\nLos plazos del municipio no dependen de nosotros.\nSi el municipio pide obras para habilitar, se presupuestan aparte.',
      proximosPasos: 'Aceptar el presupuesto desde este link.\nEnviar la escritura o el contrato de alquiler y los planos anteriores.\nCoordinar la visita de relevamiento.',
      opciones: { formato: 'presupuesto' },
      tema: { preset: 'hormigon', portada: 'franja', estilo: 'minimal' }
    })
  },

  // ======================= Producción Audiovisual =======================
  'video-institucional': {
    nombre: 'Video institucional',
    rubro: 'Producción Audiovisual',
    segmento: 'audiovisual',
    desc: 'Pieza de 2 a 3 minutos que cuenta quién es la empresa: guion, entrevistas, rodaje en planta, drone y cortes para redes.',
    claves: 'video institucional corporativo empresa entrevistas planta drone productora filmmaker documental',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Plano Secuencia Films',
        rol: 'Video corporativo y documental',
        email: 'produccion@planosecuencia.com.ar',
        telefono: '+54 9 11 4699-5016',
        web: 'planosecuencia.com.ar',
        presentacion: 'Contamos historias de empresas con lenguaje de documental: gente real, lugares reales y nada de frases de folleto. Somos un equipo de cinco, con equipamiento propio de cine.'
      },
      cliente: { nombre: 'Laura Bianchi', empresa: 'Lácteos Don Ernesto', cargo: 'Responsable de comunicación' },
      propuesta: { titulo: 'Video institucional de Lácteos Don Ernesto', numero: 'PS-2026-052', validez: 15 },
      contexto: 'Don Ernesto es una láctea familiar de Santa Fe, con 70 años y tercera generación al frente. Van a presentar la empresa en ferias internacionales y a nuevos clientes de supermercados, y hoy no tienen un video que muestre la planta, el tambo y a la familia.',
      objetivos: [
        'Mostrar en tres minutos la escala de la planta y el origen familiar.',
        'Un video que funcione con y sin sonido, en ferias y en redes.',
        'Versiones cortas para redes y para la presentación comercial.'
      ],
      servicios: [
        srv('Preproducción y guion', 'unico', 1, 680000, 'Entrevistas previas, guion, plan de rodaje y visita a la planta.', 'Guion aprobado\nPlan de rodaje'),
        srv('Rodaje', 'unico', 2, 1150000, 'Jornadas con director, director de fotografía, sonidista y asistente, con cámara de cine y luces.', 'Dos jornadas de rodaje\nEntrevistas con sonido profesional'),
        srv('Tomas aéreas con drone', 'unico', 1, 380000, 'Vistas del tambo, la planta y el entorno, con piloto habilitado.', 'Tomas aéreas en 4K'),
        srv('Posproducción', 'unico', 1, 1400000, 'Edición, corrección de color, gráficos animados, mezcla de sonido y música con licencia.', 'Video de 3 minutos en 4K\nDos rondas de cambios'),
        srv('Versiones cortas', 'unico', 3, 180000, 'Cortes de 30 y 60 segundos y uno vertical para redes.', 'Tres versiones adaptadas'),
        srv('Subtítulos en inglés y portugués', 'unico', 1, 220000, 'Para usar en ferias internacionales.', 'Subtítulos en dos idiomas', true),
        srv('Locución profesional', 'unico', 1, 260000, 'Voz en off en estudio, en español o inglés.', 'Locución grabada y mezclada', true)
      ],
      etapas: [
        etapa('Preproducción', '2 semanas', 'Entrevistas, guion y plan de rodaje.'),
        etapa('Rodaje', '2 jornadas', 'Planta, tambo, entrevistas y drone.'),
        etapa('Primer corte', '2 semanas', 'Edición y primera versión para revisar.'),
        etapa('Entrega', '1 semana', 'Ajustes, color, sonido y versiones finales.')
      ],
      faqs: [
        faq('¿La música está incluida?', 'Sí, con licencia comercial para usar el video sin límite de tiempo en redes, web y ferias.'),
        faq('¿Cuántas correcciones tenemos?', 'Dos rondas sobre el primer corte. Cambios de guion después del rodaje se cotizan aparte.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 40], ['Al terminar el rodaje', 30], ['Con la entrega final', 30]] },
      condiciones: 'Los viáticos fuera de un radio de 100 km de Rosario se cobran aparte.\nSi llueve el día de rodaje de exteriores, reprogramamos sin costo.\nEl video y las versiones son de la empresa con el pago completo; el material en bruto queda en archivo por un año.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nDefinir quiénes van a dar entrevista.\nAgendar la visita a la planta.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'etapas', 'servicios', 'inversion', 'faqs', 'condiciones'],
        titulos: { etapas: 'Cómo lo vamos a hacer', servicios: 'La producción' }
      },
      tema: 'cine'
    })
  },

  'spot-publicitario': {
    nombre: 'Spot publicitario para TV y digital',
    rubro: 'Producción Audiovisual',
    segmento: 'audiovisual',
    desc: 'Producción integral con casting, locación, equipo técnico, derechos de imagen y versiones por medio.',
    claves: 'spot comercial publicidad tv television anuncio casting actores productora rodaje derechos',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Corte Final Productora',
        rol: 'Producción publicitaria',
        email: 'bids@cortefinal.tv',
        telefono: '+54 9 11 5833-1407',
        web: 'cortefinal.tv',
        presentacion: 'Producimos spots para marcas y agencias desde 2012. Nos ocupamos de todo: casting, locaciones, permisos, equipo técnico y posproducción, con un presupuesto abierto por rubro.'
      },
      cliente: { nombre: 'Agustina Leiva', empresa: 'Seguros Horizonte', cargo: 'Gerenta de marca' },
      propuesta: { titulo: 'Spot «Lo que importa» para Seguros Horizonte', numero: 'CF-2026-029', validez: 10 },
      contexto: 'Seguros Horizonte lanza en abril su nuevo seguro de hogar con una campaña en TV abierta, YouTube y redes. La agencia ya aprobó el guion: una familia que vuelve a su casa después de una tormenta.\n\nNecesitan una productora que lo filme con calidad de TV y entregue todas las versiones a tiempo para la compra de medios.',
      objetivos: [
        'Un spot de 30 segundos con calidad de cine para TV abierta.',
        'Todas las versiones listas antes del 20 de marzo.',
        'Derechos claros para usar el material en todos los medios.'
      ],
      servicios: [
        srv('Desarrollo creativo y guion técnico', 'unico', 1, 2400, 'Propuesta de dirección, referencias, guion técnico y storyboard.', 'Tratamiento del director\nStoryboard'),
        srv('Casting y talentos', 'unico', 3, 900, 'Casting de una familia de tres, con derechos de imagen por 12 meses en Argentina.', 'Casting filmado\nContratos de cesión de imagen'),
        srv('Locación y permisos', 'unico', 1, 1600, 'Búsqueda de una casa con jardín, alquiler por dos días y permisos.', 'Locación y permisos gestionados'),
        srv('Jornada de rodaje', 'unico', 1, 9800, 'Equipo completo: director, director de fotografía, cámara de cine, luces, arte, vestuario, maquillaje, lluvia artificial y catering.', 'Una jornada de 12 horas'),
        srv('Posproducción', 'unico', 1, 4200, 'Edición, color, efectos de tormenta, diseño sonoro, música original y mezcla para TV.', 'Master para TV\nDos rondas de cambios'),
        srv('Versiones por medio', 'unico', 4, 450, 'Cortes de 20 y 15 segundos, vertical para redes y versión de 6 segundos para YouTube.', 'Cuatro versiones adaptadas'),
        srv('Derechos por 24 meses', 'unico', 1, 2800, 'Extensión de los derechos de imagen de los talentos a dos años.', 'Contratos extendidos', true),
        srv('Making of', 'unico', 1, 1200, 'Video detrás de escena para redes de la marca.', 'Video de 90 segundos', true)
      ],
      etapas: [
        etapa('Creatividad', '2 semanas', 'Tratamiento, storyboard y aprobación.'),
        etapa('Preproducción', '2 semanas', 'Casting, locación, arte y reunión de preproducción con la agencia.'),
        etapa('Rodaje', '1 jornada', 'Rodaje con jornada de contingencia reservada.'),
        etapa('Posproducción', '3 semanas', 'Edición, color, sonido y versiones.')
      ],
      faqs: [
        faq('¿Qué pasa si llueve el día de rodaje?', 'Reservamos una jornada de contingencia con el equipo y los talentos. Si hay que usarla, se cobra solo el adicional de locación.'),
        faq('¿La música es original?', 'Sí, compuesta para el spot, con derechos de uso en todos los medios incluidos.')
      ],
      inversion: { moneda: 'USD', impuesto: 21, pagos: [['Al aprobar el presupuesto', 50], ['Antes del rodaje', 30], ['Con el master final', 20]] },
      condiciones: 'Los montos no incluyen IVA.\nLos derechos de imagen son por 12 meses en Argentina; otros países se cotizan aparte.\nLa compra de medios no está incluida.\nLos cambios de guion después de la reunión de preproducción pueden modificar el presupuesto.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nAgendar la reunión de tratamiento con la agencia.\nConfirmar fechas de rodaje.',
      opciones: { barraNav: true, firmaCliente: true },
      tema: 'claqueta'
    })
  },

  'cobertura-evento-streaming': {
    nombre: 'Cobertura de evento y transmisión en vivo',
    rubro: 'Producción Audiovisual',
    segmento: 'audiovisual',
    desc: 'Congresos y lanzamientos: streaming multicámara, foto, video resumen el mismo día y entrevistas a oradores.',
    claves: 'streaming transmision en vivo evento congreso conferencia cobertura foto video aftermovie hibrido zoom youtube',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'En Vivo Producciones',
        rol: 'Streaming y cobertura de eventos',
        email: 'eventos@envivoprod.com.ar',
        telefono: '+54 9 11 6390-7724',
        web: 'envivoprod.com.ar',
        presentacion: 'Transmitimos y registramos congresos, lanzamientos y eventos corporativos. Más de 300 transmisiones sin cortes, con internet de respaldo propio en cada evento.'
      },
      cliente: { nombre: 'Sebastián Ortiz', empresa: 'Congreso Pyme Federal 2027', cargo: 'Coordinador general' },
      propuesta: { titulo: 'Transmisión y cobertura del Congreso Pyme Federal', numero: 'EV-2026-118', validez: 10 },
      contexto: 'El congreso reúne a 800 personas durante dos días en un centro de convenciones de Córdoba, con 12 charlas y paneles. Este año suman 3.000 inscriptos online que lo van a seguir en vivo desde todo el país.',
      objetivos: [
        'Una transmisión sin cortes para 3.000 personas en línea.',
        'Material para comunicar el congreso durante todo el año.',
        'Un video resumen para proyectar en el cierre del segundo día.'
      ],
      servicios: [
        srv('Transmisión multicámara', 'unico', 1, 2200000, 'Tres cámaras, mesa de switcheo, gráficos en vivo con nombres de oradores y salida a YouTube, LinkedIn o la plataforma del congreso.', 'Dos días de transmisión\nGráficos en vivo\nGrabación completa'),
        srv('Internet de respaldo', 'unico', 1, 420000, 'Enlace propio que se combina con el del lugar: si uno falla, la transmisión sigue.', 'Conexión redundante'),
        srv('Fotografía del evento', 'unico', 2, 450000, 'Dos fotógrafos, uno por jornada, con selección y edición.', '400 fotos editadas\nAdelanto en 24 horas'),
        srv('Video resumen en el día', 'unico', 1, 680000, 'Editamos durante el evento y proyectamos el resumen en el cierre.', 'Video de 2 minutos proyectado en el cierre'),
        srv('Entrevistas a oradores', 'unico', 8, 75000, 'Entrevistas cortas en un set armado en el lugar.', 'Ocho entrevistas editadas'),
        srv('Edición de charlas completas', 'unico', 12, 60000, 'Cada charla editada con la presentación integrada, para publicar después.', '12 charlas editadas', true),
        srv('Clips verticales', 'unico', 10, 40000, 'Momentos clave de las charlas, subtitulados para redes.', '10 clips verticales', true)
      ],
      etapas: [
        etapa('Visita técnica', '2 semanas antes', 'Relevamiento del lugar, conexión y ubicación de cámaras.'),
        etapa('Prueba general', 'El día anterior', 'Armado y prueba completa de la transmisión.'),
        etapa('Evento', '2 jornadas', 'Transmisión, fotografía, entrevistas y resumen.'),
        etapa('Entregas', '48 horas a 10 días', 'Fotos, entrevistas y charlas editadas.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar, para reservar las fechas', 50], ['Al terminar el evento', 50]] },
      condiciones: 'Los traslados y el alojamiento del equipo fuera de Córdoba capital se cobran aparte.\nEl lugar tiene que garantizar energía estable y acceso 6 horas antes del inicio.\nLas fechas se reservan con el primer pago.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir el programa y el contacto técnico del lugar.\nAgendar la visita técnica.',
      secciones: {
        titulos: { etapas: 'Antes, durante y después', servicios: 'La cobertura' }
      },
      tema: { preset: 'oceano-dinamico', portada: 'impacto', estilo: 'bento' }
    })
  },

  'fotografia-producto-ecommerce': {
    nombre: 'Fotografía de producto para tienda online',
    rubro: 'Producción Audiovisual',
    segmento: 'audiovisual',
    desc: 'Fotos por producto en fondo blanco y ambientadas, con retoque, en formato presupuesto de una hoja.',
    claves: 'fotografia de producto fondo blanco ecommerce mercado libre catalogo packshot estudio retoque fotos productos',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Clara Medina Fotografía',
        rol: 'Fotografía de producto',
        email: 'clara@claramedinafoto.com',
        telefono: '+54 9 11 4087-6625',
        web: 'claramedinafoto.com',
        presentacion: 'Fotografío productos para tiendas online y catálogos en mi estudio de Villa Crespo.'
      },
      cliente: { nombre: 'Natalia Ramos', empresa: 'Cerámica Barro Vivo', cargo: 'Dueña' },
      propuesta: { titulo: 'Fotos de producto de Cerámica Barro Vivo', numero: 'CM-2026-204', validez: 15 },
      contexto: 'Barro Vivo necesita fotos de su colección de vajilla para la tienda online y Mercado Libre.',
      objetivos: ['Fotos parejas para toda la tienda.'],
      servicios: [
        srv('Fotos en fondo blanco', 'unico', 60, 9500, 'Tres ángulos por producto, recortadas y con sombra natural.', 'Tres fotos por producto'),
        srv('Fotos ambientadas', 'unico', 15, 28000, 'Composiciones con mesa puesta, comida y luz natural.', 'Una foto por composición'),
        srv('Producción y ambientación', 'unico', 1, 180000, 'Fondos, telas, comida y objetos para las fotos ambientadas.', 'Props y fondos incluidos'),
        srv('Retoque y recorte', 'incluido', 1, 0, 'Corrección de color, limpieza y recorte para Mercado Libre.', 'Formatos para tienda y Mercado Libre'),
        srv('Videos giratorios 360', 'unico', 10, 22000, 'Video corto de cada pieza girando, para la ficha de producto.', 'Un video por producto', true),
        srv('Fotos con manos', 'unico', 8, 35000, 'Fotos en uso, para mostrar tamaño y escala.', 'Una foto por composición', true)
      ],
      etapas: [
        etapa('Recepción', 'Día 1', 'Recibimos los productos en el estudio.'),
        etapa('Sesión', 'Días 2 y 3', 'Fondo blanco y ambientadas.'),
        etapa('Entrega', 'Día 7', 'Fotos retocadas en galería online.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 50], ['Con la entrega de las fotos', 50]] },
      condiciones: 'Los productos se entregan y retiran en el estudio.\nLas fotos se pueden usar sin límite en la tienda, redes y marketplaces.\nEl precio por producto se ajusta a la cantidad final.',
      proximosPasos: 'Aceptar el presupuesto desde este link.\nCoordinar el día de entrega de los productos.',
      opciones: { formato: 'presupuesto' },
      tema: 'estudio-foto'
    })
  },

  'podcast-video-temporada': {
    nombre: 'Producción de podcast en video',
    rubro: 'Producción Audiovisual',
    segmento: 'audiovisual',
    desc: 'Temporada completa: concepto, identidad, grabación multicámara, edición, clips para redes y publicación.',
    claves: 'podcast videopodcast temporada episodios estudio grabacion clips spotify youtube contenido de marca',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Estudio Onda Corta',
        rol: 'Podcasts de marca',
        email: 'hola@ondacorta.com.ar',
        telefono: '+54 9 11 5165-9081',
        web: 'ondacorta.com.ar',
        presentacion: 'Producimos podcasts en video para marcas y profesionales: desde la idea hasta el clip que se comparte. Tenemos estudio propio en Chacarita con tres sets.'
      },
      cliente: { nombre: 'Camila Herrera', empresa: 'Herrera & Asociados', cargo: 'Socia' },
      propuesta: { titulo: 'Temporada 1 de «Números Claros»', numero: 'OC-2026-061', validez: 10 },
      contexto: 'Herrera & Asociados es un estudio contable que quiere acercarse a emprendedores y pymes con un podcast que explique impuestos, finanzas y negocios sin tecnicismos.\n\nLa idea es una temporada de 12 episodios con invitados, que funcione en YouTube y Spotify y alimente sus redes toda la semana.',
      objetivos: [
        'Posicionar al estudio como referente para emprendedores.',
        'Contenido semanal para redes durante tres meses.',
        '5.000 reproducciones por episodio al cierre de la temporada.'
      ],
      servicios: [
        srv('Concepto y formato', 'unico', 1, 480000, 'Nombre, estructura de episodio, lista de temas e invitados y guion base.', 'Formato del programa\nCalendario de la temporada'),
        srv('Identidad del podcast', 'unico', 1, 380000, 'Portada, apertura animada, música original y gráficos para el video.', 'Portada y apertura\nMúsica original'),
        srv('Grabación en estudio', 'unico', 12, 240000, 'Set con tres cámaras, cuatro micrófonos, iluminación y operador técnico.', '12 episodios grabados'),
        srv('Edición de episodios', 'unico', 12, 160000, 'Edición de video y audio, color, gráficos con nombres y subtítulos.', 'Episodios para YouTube y Spotify'),
        srv('Clips para redes', 'unico', 36, 22000, 'Tres clips verticales subtitulados por episodio.', '36 clips verticales'),
        srv('Publicación y distribución', 'incluido', 1, 0, 'Subida a YouTube, Spotify y Apple Podcasts, con títulos, descripciones y miniaturas.', 'Publicación semanal'),
        srv('Grabación fuera del estudio', 'unico', 2, 180000, 'Episodios especiales en la oficina de un invitado o en un evento.', 'Dos grabaciones móviles', true),
        srv('Newsletter de cada episodio', 'mensual', 1, 120000, 'Resumen escrito del episodio para la base de clientes.', 'Cuatro envíos por mes', true)
      ],
      etapas: [
        etapa('Concepto', '2 semanas', 'Formato, identidad e invitados.'),
        etapa('Piloto', '1 semana', 'Primer episodio grabado y ajustado.'),
        etapa('Temporada', '12 semanas', 'Un episodio por semana, con sus clips.'),
        etapa('Cierre', '1 semana', 'Métricas de la temporada y propuesta para la segunda.')
      ],
      faqs: [
        faq('¿Quién consigue a los invitados?', 'Armamos la lista juntos y nos ocupamos de la invitación, la coordinación y la preparación de cada uno.'),
        faq('¿Podemos grabar varios episodios el mismo día?', 'Sí. La mayoría de nuestros clientes graba dos o tres por jornada para optimizar la agenda.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 30], ['Con el piloto aprobado', 35], ['A mitad de la temporada', 35]] },
      condiciones: 'Los episodios y clips son del cliente.\nLas grabaciones se agendan con una semana de anticipación; las reprogramaciones con menos de 48 horas se cobran.\nLa música original tiene licencia para usar sin límite.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nAgendar el taller de concepto.\nEmpezar a pensar en los primeros tres invitados.',
      secciones: {
        titulos: { etapas: 'La temporada, semana a semana' }
      },
      tema: { preset: 'neon-pulso', portada: 'tarjeta', estilo: 'tarjetas' }
    })
  },

  // ======================= Consultoría =======================
  'plan-estrategico-pyme': {
    nombre: 'Plan estratégico y tablero de gestión',
    rubro: 'Consultoría',
    segmento: 'consultoria',
    desc: 'Para pymes que crecieron sin plan: diagnóstico, visión a 3 años, objetivos por área y tablero de indicadores.',
    claves: 'plan estrategico consultoria pyme empresa familiar tablero indicadores kpi directorio gestion sucesion',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Rumbo Consultores',
        rol: 'Estrategia y gestión para pymes',
        email: 'contacto@rumboconsultores.com.ar',
        telefono: '+54 9 11 4318-2207',
        web: 'rumboconsultores.com.ar',
        presentacion: 'Acompañamos a pymes y empresas familiares a pasar de decidir por intuición a decidir con datos. Trabajamos codo a codo con los dueños, en sus oficinas y con sus números.'
      },
      cliente: { nombre: 'Alberto Giménez', empresa: 'Distribuidora Giménez e Hijos', cargo: 'Presidente' },
      propuesta: { titulo: 'Plan estratégico 2027-2029 de Distribuidora Giménez', numero: 'RC-2026-027', validez: 20 },
      contexto: 'La distribuidora creció de 10 a 85 empleados en 15 años, con tres centros de distribución. Las decisiones siguen pasando por Alberto, los hijos se están sumando a la gestión y no hay objetivos escritos ni indicadores comunes.\n\nLa familia quiere ordenar el crecimiento antes de abrir el cuarto centro.',
      objetivos: [
        'Un plan a tres años que compartan la familia y los gerentes.',
        'Objetivos e indicadores por área, revisados todos los meses.',
        'Decidir con datos si abrir el cuarto centro y cuándo.'
      ],
      servicios: [
        srv('Diagnóstico integral', 'unico', 1, 1200000, 'Entrevistas con 12 personas clave, análisis de tres años de estados contables y ventas, y relevamiento de procesos.', 'Informe de diagnóstico\nPresentación a la familia'),
        srv('Talleres de visión y estrategia', 'unico', 2, 450000, 'Jornadas con la familia y los gerentes para definir hacia dónde va la empresa.', 'Dos jornadas facilitadas\nActa de acuerdos'),
        srv('Plan estratégico a tres años', 'unico', 1, 980000, 'Visión, objetivos por año y por área, iniciativas, responsables y presupuesto.', 'Plan estratégico escrito\nMapa de iniciativas'),
        srv('Tablero de indicadores', 'unico', 1, 850000, 'Indicadores por área conectados a los sistemas de la empresa, actualizados solos.', 'Tablero en vivo\nCapacitación a los gerentes'),
        srv('Acompañamiento mensual', 'mensual', 1, 520000, 'Reunión mensual de directorio para revisar indicadores y avance del plan, durante seis meses.', 'Reunión mensual facilitada\nInforme de avance'),
        srv('Protocolo familiar', 'unico', 1, 1600000, 'Reglas para la participación de la familia en la empresa: roles, sucesión y dividendos.', 'Protocolo familiar consensuado', true)
      ],
      etapas: [
        etapa('Diagnóstico', '4 semanas', 'Entrevistas, números y procesos.'),
        etapa('Talleres', '2 semanas', 'Visión y estrategia con la familia y los gerentes.'),
        etapa('Plan y tablero', '3 semanas', 'Plan escrito e indicadores.'),
        etapa('Implementación', '6 meses', 'Acompañamiento mensual del directorio.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 40], ['Con los talleres', 30], ['Con el plan y el tablero', 30]] },
      condiciones: 'Toda la información de la empresa se trata con confidencialidad.\nEl acompañamiento mensual se factura por mes y se puede cancelar con 30 días de aviso.\nLos viajes a los centros de distribución del interior se cobran aparte.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir estados contables y ventas de los últimos tres años.\nAgendar las entrevistas.',
      secciones: {
        titulos: { contexto: 'Lo que vimos en la primera reunión', etapas: 'Metodología', servicios: 'El trabajo' }
      },
      opciones: { firmaCliente: true },
      tema: 'grafito-ejecutivo'
    })
  },

  'cfo-part-time': {
    nombre: 'Dirección financiera part-time',
    rubro: 'Consultoría',
    segmento: 'consultoria',
    desc: 'Un CFO externo: costos, precios, flujo de fondos proyectado, bancos y una reunión mensual con los números en la mano.',
    claves: 'cfo finanzas director financiero costos precios flujo de fondos cash flow rentabilidad bancos financiamiento',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Cr. Pablo Iturbe',
        rol: 'Dirección financiera para pymes',
        email: 'pablo@iturbefinanzas.com.ar',
        telefono: '+54 9 11 6182-3305',
        web: 'iturbefinanzas.com.ar',
        presentacion: 'Fui gerente financiero en empresas de consumo masivo durante 15 años. Hoy trabajo como CFO externo para pymes que facturan bien pero no saben cuánto ganan con cada producto.'
      },
      cliente: { nombre: 'Verónica Luque', empresa: 'Laboratorio Cosmético Aurum', cargo: 'Socia gerente' },
      propuesta: { titulo: 'Dirección financiera de Aurum', numero: 'PI-2026-014', validez: 15 },
      contexto: 'Aurum fabrica cosmética para cadenas y marcas propias. Las ventas crecen, pero la caja está siempre justa: los precios se actualizan a ojo, no se sabe qué productos dejan margen y las decisiones de compra se toman sin proyección.',
      objetivos: [
        'Saber cuánto gana la empresa con cada producto y cada cliente.',
        'Una proyección de caja para anticipar los meses difíciles.',
        'Precios que se actualicen con una regla, no a ojo.'
      ],
      servicios: [
        srv('Diagnóstico financiero', 'unico', 1, 780000, 'Revisión de estados contables, cuentas por cobrar y pagar, deudas y condiciones con bancos.', 'Informe de situación financiera'),
        srv('Costos y precios por producto', 'unico', 1, 1100000, 'Costo real de cada producto (materia prima, mano de obra, indirectos) y política de precios por canal.', 'Modelo de costos en planilla\nPolítica de precios'),
        srv('Flujo de fondos proyectado', 'unico', 1, 650000, 'Proyección de caja a 12 meses, con escenarios.', 'Flujo de fondos con tres escenarios'),
        srv('Dirección financiera mensual', 'mensual', 1, 950000, 'Hasta 16 horas por mes: tablero financiero, reunión con los socios, relación con bancos y decisiones de inversión.', 'Tablero financiero mensual\nReunión mensual con los socios'),
        srv('Búsqueda de financiamiento', 'unico', 1, 900000, 'Armado de la carpeta y gestión con bancos y SGR para financiar la nueva línea de envasado.', 'Carpeta de crédito\nGestión con tres entidades', true),
        srv('Capacitación del área administrativa', 'hora', 6, 45000, 'Para que el equipo mantenga el modelo de costos y la proyección.', 'Seis horas de capacitación', true)
      ],
      etapas: [
        etapa('Diagnóstico', '2 semanas', 'Situación financiera actual.'),
        etapa('Costos y precios', '3 semanas', 'Modelo de costos y nueva política de precios.'),
        etapa('Proyección', '1 semana', 'Flujo de fondos a 12 meses.'),
        etapa('Gestión mensual', 'Desde el mes 2', 'Tablero, reuniones y decisiones.')
      ],
      faqs: [
        faq('¿Reemplaza al contador?', 'No. El contador se ocupa de impuestos y balances; un CFO usa esa información para decidir: precios, inversiones, financiamiento. Trabajo junto con él.'),
        faq('¿Por qué no contratar a alguien full time?', 'Una pyme como Aurum necesita la experiencia de un CFO, pero no 160 horas por mes. Así acceden a ese nivel por una fracción del costo.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 50], ['Con el modelo de costos', 50]] },
      condiciones: 'La dirección mensual se factura por mes adelantado, con permanencia mínima de seis meses.\nLas horas que excedan las 16 mensuales se cobran a la tarifa de capacitación.\nToda la información se trata con confidencialidad.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nCompartir balances, ventas por producto y deudas vigentes.\nAgendar la primera reunión con los socios.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'servicios', 'faqs', 'etapas', 'inversion', 'condiciones'],
        titulos: { servicios: 'Qué hace tu CFO', faqs: 'Lo que suelen preguntar' }
      },
      tema: 'pizarra-noche'
    })
  },

  'automatizacion-procesos': {
    nombre: 'Automatización de procesos',
    rubro: 'Consultoría',
    segmento: 'consultoria',
    desc: 'Relevamiento, mapa de procesos, herramientas a medida (CRM, órdenes, automatizaciones) y adopción del equipo.',
    claves: 'transformacion digital automatizacion procesos excel crm erp no code zapier make sistemas ordenar empresa',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Engranaje Consultoría Digital',
        rol: 'Procesos y automatización',
        email: 'hola@engranaje.com.ar',
        telefono: '+54 9 11 3944-5172',
        web: 'engranaje.com.ar',
        presentacion: 'Ordenamos empresas que viven entre planillas, WhatsApp y papel. Primero entendemos cómo trabajan, después elegimos las herramientas, y nos quedamos hasta que el equipo las usa de verdad.'
      },
      cliente: { nombre: 'Diego Medina', empresa: 'Transportes Medina', cargo: 'Gerente general' },
      propuesta: { titulo: 'Digitalización de la operación de Transportes Medina', numero: 'EC-2026-036', validez: 15 },
      contexto: 'Transportes Medina tiene 40 camiones y 65 empleados. Los pedidos llegan por WhatsApp, las órdenes de viaje se arman en Excel, los remitos vuelven en papel y la facturación se atrasa dos semanas.\n\nCada mes se pierden viajes por errores de coordinación y nadie sabe en tiempo real dónde está cada carga.',
      objetivos: [
        'Recuperar 120 horas por mes de trabajo administrativo.',
        'Facturar cada viaje en menos de 48 horas.',
        'Saber en tiempo real el estado de cada carga.'
      ],
      servicios: [
        srv('Relevamiento y mapa de procesos', 'unico', 1, 1400, 'Entrevistas, observación del trabajo diario y mapa de cada proceso, desde el pedido hasta la cobranza.', 'Mapa de procesos actual\nPuntos de pérdida de tiempo y errores'),
        srv('Diseño de la solución', 'unico', 1, 900, 'Proceso nuevo y elección de herramientas, priorizando las que ya pagan.', 'Proceso rediseñado\nArquitectura de herramientas'),
        srv('Implementación', 'unico', 1, 3600, 'Sistema de pedidos y órdenes de viaje, app para choferes con remito digital y automatizaciones con la facturación.', 'Herramientas configuradas\nAutomatizaciones activas\nApp para choferes'),
        srv('Migración de datos', 'unico', 1, 700, 'Clientes, tarifas, camiones y choferes cargados en el sistema nuevo.', 'Datos migrados y verificados'),
        srv('Capacitación y adopción', 'unico', 4, 250, 'Talleres por rol y acompañamiento las primeras semanas de uso.', 'Cuatro talleres\nManuales en video'),
        srv('Tablero de dirección', 'unico', 1, 1100, 'Viajes, facturación, cobranzas y rentabilidad por cliente, en un tablero.', 'Tablero en vivo', true),
        srv('Soporte y mejoras', 'mensual', 1, 350, 'Soporte al equipo y ajustes de las automatizaciones.', 'Soporte en el día\n4 horas de mejoras', true)
      ],
      etapas: [
        etapa('Relevamiento', '2 semanas', 'Cómo se trabaja hoy.'),
        etapa('Diseño', '1 semana', 'Proceso nuevo y herramientas.'),
        etapa('Implementación', '6 semanas', 'Por etapas: pedidos, viajes y facturación.'),
        etapa('Adopción', '4 semanas', 'Capacitación y acompañamiento.')
      ],
      inversion: { moneda: 'USD', pagos: [['Al aceptar', 30], ['Con el diseño aprobado', 40], ['Con el sistema en uso', 30]] },
      condiciones: 'Las licencias de las herramientas se pagan aparte, a nombre de la empresa.\nIncluye 30 días de garantía sobre lo implementado.\nLos montos están en dólares; se pueden abonar en pesos al tipo de cambio del día de pago.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nDesignar un referente interno del proyecto.\nAgendar las entrevistas de relevamiento.',
      secciones: {
        orden: ['sobre', 'contexto', 'objetivos', 'etapas', 'servicios', 'inversion', 'condiciones'],
        titulos: { contexto: 'Cómo se trabaja hoy', objetivos: 'Horas que vuelven al equipo' }
      },
      tema: { preset: 'indigo-producto', portada: 'impacto', estilo: 'contorno' }
    })
  },

  'rrhh-estructura-organizacional': {
    nombre: 'Estructura organizacional y gestión de personas',
    rubro: 'Consultoría',
    segmento: 'consultoria',
    desc: 'Organigrama, descripciones de puesto, bandas salariales, evaluación de desempeño y onboarding para equipos que crecieron rápido.',
    claves: 'recursos humanos rrhh organigrama puestos salarios evaluacion de desempeno clima rotacion onboarding cultura',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Equipo Humano Consultora',
        rol: 'Organización y gestión de personas',
        email: 'consultas@equipohumano.com.ar',
        telefono: '+54 9 294 455-3108',
        web: 'equipohumano.com.ar',
        presentacion: 'Ayudamos a empresas de 20 a 200 personas a ordenar cómo se organizan, cómo pagan y cómo cuidan a su gente. Herramientas simples, que se usan.'
      },
      cliente: { nombre: 'Lorena Castro', empresa: 'Hotel Boutique Las Lengas', cargo: 'Directora' },
      propuesta: { titulo: 'Organización y gestión de personas de Las Lengas', numero: 'EH-2026-021', validez: 15 },
      contexto: 'Las Lengas pasó de 20 a 45 empleados en dos temporadas. La rotación llega al 40%, no hay descripciones de puesto ni criterios de sueldo, y cada encargado incorpora gente a su manera.',
      objetivos: [
        'Bajar la rotación al 20% en la próxima temporada.',
        'Que cada persona sepa qué se espera de ella y cómo crecer.',
        'Criterios de sueldo claros y justos.'
      ],
      servicios: [
        srv('Diagnóstico de clima y rotación', 'unico', 1, 850000, 'Encuesta anónima, entrevistas y análisis de las salidas del último año.', 'Informe de clima\nCausas de la rotación'),
        srv('Organigrama y descripciones de puesto', 'unico', 14, 65000, 'Estructura y descripción de cada uno de los 14 puestos tipo.', 'Organigrama\n14 descripciones de puesto'),
        srv('Política de compensaciones', 'unico', 1, 980000, 'Bandas salariales por puesto, comparadas con el mercado de la zona.', 'Bandas por puesto\nPolítica escrita'),
        srv('Evaluación de desempeño', 'unico', 1, 720000, 'Formulario simple y proceso de conversación semestral.', 'Sistema de evaluación\nGuía para encargados'),
        srv('Programa de onboarding', 'unico', 1, 540000, 'Los primeros 30 días de cada persona nueva, paso a paso.', 'Programa de bienvenida\nManual del empleado'),
        srv('Formación de líderes', 'unico', 4, 180000, 'Encuentros con los encargados sobre feedback, conversaciones difíciles y organización del equipo.', 'Cuatro encuentros de 3 horas', true),
        srv('Encuesta de clima anual', 'unico', 1, 380000, 'Medición al cierre de la temporada para comparar.', 'Informe comparativo', true)
      ],
      etapas: [
        etapa('Diagnóstico', '3 semanas', 'Encuesta, entrevistas y análisis.'),
        etapa('Diseño', '5 semanas', 'Estructura, puestos, sueldos y evaluación.'),
        etapa('Implementación', '4 semanas', 'Presentación al equipo y capacitación a encargados.'),
        etapa('Seguimiento', 'A los 6 meses', 'Revisión de la rotación y ajustes.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar', 40], ['Con el diagnóstico', 30], ['Con la implementación', 30]] },
      condiciones: 'Las respuestas de la encuesta son anónimas y se informan agregadas.\nLos viáticos fuera de Bariloche se cobran aparte.\nLa información de la empresa y del personal se trata con confidencialidad.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nEnviar la nómina actual y las salidas del último año.\nAgendar la presentación al equipo.',
      tema: { preset: 'menta-clinica', portada: 'dividida', estilo: 'minimal' }
    })
  },

  'asesoria-bolsa-horas': {
    nombre: 'Asesoría por bolsa de horas',
    rubro: 'Consultoría',
    segmento: 'consultoria',
    desc: 'Un consultor senior cuando lo necesitás: horas prepagas, respuesta en 48 horas y reporte de uso, sin contratos largos.',
    claves: 'asesoria horas bolsa de horas consultor senior advisor mentor dueno pyme por hora sin contrato',
    plan: 'pro',
    datos: () => ({
      emisor: {
        nombre: 'Marcelo Andrade',
        rol: 'Asesor de negocios para dueños de pymes',
        email: 'marcelo@marceloandrade.com.ar',
        telefono: '+54 9 11 4770-2563',
        web: 'marceloandrade.com.ar',
        presentacion: 'Dirigí dos empresas de distribución durante 20 años. Hoy acompaño a dueños de pymes en decisiones puntuales: una negociación, un socio nuevo, un cambio de precios, una contratación clave.'
      },
      cliente: { nombre: 'Hernán Vidal', empresa: 'Vidal Neumáticos', cargo: 'Dueño' },
      propuesta: { titulo: 'Bolsa de horas de asesoría para Vidal Neumáticos', numero: 'MA-2026-048', validez: 15 },
      contexto: 'Hernán quiere alguien con experiencia para consultar decisiones importantes sin contratar una consultoría completa: la renegociación con su principal proveedor, la apertura de una segunda sucursal y la incorporación de un gerente.',
      objetivos: [
        'Tener a quién consultar antes de cada decisión importante.'
      ],
      servicios: [
        srv('Bolsa de 20 horas', 'hora', 20, 60000, 'Reuniones, llamadas, revisión de documentos y acompañamiento en negociaciones. Se usan en fracciones de 30 minutos.', '20 horas para usar en 6 meses'),
        srv('Sesión inicial de diagnóstico', 'incluido', 1, 0, 'Dos horas para conocer la empresa y priorizar los temas. No se descuentan de la bolsa.', 'Mapa de temas prioritarios'),
        srv('Consultas por WhatsApp', 'incluido', 1, 0, 'Consultas rápidas con respuesta en 48 horas hábiles; las que llevan más de 15 minutos se descuentan de la bolsa.', 'Respuesta en 48 horas hábiles'),
        srv('Reporte de uso mensual', 'incluido', 1, 0, 'Detalle de horas usadas, temas tratados y decisiones tomadas.', 'Reporte mensual'),
        srv('Horas adicionales', 'hora', 10, 60000, 'Si la bolsa se termina antes, a la misma tarifa.', '10 horas adicionales', true),
        srv('Taller para el equipo', 'unico', 1, 450000, 'Media jornada con los encargados sobre un tema a elegir: negociación, ventas o gestión.', 'Taller de 4 horas', true)
      ],
      etapas: [
        etapa('Sesión inicial', 'Semana 1', 'Conocemos la empresa y ordenamos los temas.'),
        etapa('Uso de las horas', 'Según lo necesites', 'Reuniones presenciales u online, con agenda acordada.'),
        etapa('Reporte', 'Cada mes', 'Horas usadas y decisiones tomadas.'),
        etapa('Renovación', 'Al terminar la bolsa', 'Seguimos si te sirve, sin compromiso.')
      ],
      faqs: [
        faq('¿Las horas vencen?', 'Sí, a los seis meses de la compra. Si queda un saldo chico, lo extendemos un mes.'),
        faq('¿Cómo se cuentan?', 'En fracciones de 30 minutos. Las consultas rápidas por WhatsApp de menos de 15 minutos no se cuentan.')
      ],
      inversion: { moneda: 'ARS', pagos: [['Al aceptar; las 20 horas quedan disponibles', 100]] },
      condiciones: 'Las horas no usadas no se reintegran.\nLas reuniones presenciales fuera de CABA suman el tiempo de traslado.\nLo conversado es confidencial.',
      proximosPasos: 'Aceptar la propuesta desde este link.\nAgendar la sesión inicial.',
      secciones: {
        orden: ['sobre', 'contexto', 'servicios', 'etapas', 'faqs', 'inversion', 'condiciones'],
        ocultas: ['objetivos'],
        titulos: { contexto: 'Para qué me necesitás', servicios: 'Cómo funciona la bolsa', etapas: 'Paso a paso' },
        textos: { 'servicio-hora': 'Por hora de asesoría' }
      },
      tema: { preset: 'grafito-ejecutivo', portada: 'minimal', estilo: 'contorno' }
    })
  }
};
