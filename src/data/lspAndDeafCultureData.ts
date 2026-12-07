import { PERU_IMAGES } from './peruLegalData';

export type VideoCategory = 'todos' | 'leyes' | 'conadis' | 'aprende';

export interface LspVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  author: string;
  category: Exclude<VideoCategory, 'todos'>;
  categoryLabel: string;
  duration: string;
  accessibilityNote: string;
  posterUrl: string;
  description: string;
  keyTakeaways: string[];
  legalReference: string;
}

export interface DeafMythItem {
  id: string;
  myth: string;
  realityTitle: string;
  realityBody: string;
  keyFact: string;
}

export interface CommunicationRule {
  number: string;
  title: string;
  detail: string;
  avoid: string;
}

export interface LspGlossaryTerm {
  id: string;
  term: string;
  category: string;
  gloss: string;
  handshape: string;
  movement: string;
  facialCue: string;
  legalNote: string;
  diagramType: 'open' | 'sweep' | 'tap' | 'balance' | 'circle' | 'heart' | 'book' | 'wave';
}

export const LSP_VIDEOS: LspVideoItem[] = [
  {
    id: 'vid-ley-29535',
    youtubeId: 'X6Z4u3nXpII',
    title: 'Ley 29535: Derechos de las Personas Sordas en el Perú',
    author: 'Canal IPe · ¿Cómo se dice?',
    category: 'leyes',
    categoryLabel: 'Leyes y Derechos',
    duration: 'Cápsula LSP',
    accessibilityNote: 'Lengua de Señas Peruana · Voz · Subtítulos',
    posterUrl: PERU_IMAGES.justice,
    description:
      'Explicación clara y visual sobre la Ley N.° 29535 que otorga reconocimiento oficial a la Lengua de Señas Peruana, el papel de los intérpretes y por qué el acceso lingüístico garantiza dignidad en educación, salud y justicia.',
    keyTakeaways: [
      'La Lengua de Señas Peruana (LSP) es reconocida oficialmente en todo el territorio nacional desde el año 2010.',
      'La ley protege el derecho a contar con intérpretes en entidades públicas y privadas de servicio al ciudadano.',
      'Promueve la enseñanza, investigación y difusión de la LSP para construir una sociedad verdaderamente bilingüe.',
    ],
    legalReference: 'Ley N.° 29535 · D.S. N.° 006-2017-MIMP',
  },
  {
    id: 'vid-ley-29973-cap1',
    youtubeId: '-MevtrOVzC0',
    title: 'Capítulo 1: Ley 29973 de Perú en lenguaje sencillo y LSP',
    author: 'MIUSA / CODIP Perú',
    category: 'leyes',
    categoryLabel: 'Leyes y Derechos',
    duration: 'Serie accesible',
    accessibilityNote: 'Intérprete LSP · Lectura fácil · Subtítulos',
    posterUrl: PERU_IMAGES.hero,
    description:
      'Primer capítulo de la serie educativa sobre la Ley General de la Persona con Discapacidad (Ley N.° 29973), presentado en formato de lenguaje sencillo y Lengua de Señas Peruana para facilitar el ejercicio ciudadano de derechos.',
    keyTakeaways: [
      'Explica de manera directa qué protege la Ley N.° 29973 y quiénes están amparados por ella.',
      'Aborda la igualdad ante la ley, la dignidad personal y el rechazo absoluto a toda discriminación.',
      'Material diseñado junto a organizaciones de personas con discapacidad del Perú.',
    ],
    legalReference: 'Ley N.° 29973 · Arts. 1 al 10',
  },
  {
    id: 'vid-ley-29973-pres',
    youtubeId: 'w4Hun_HkPwY',
    title: 'Presentación: Conoce la Ley 29973 en Lengua de Señas Peruana',
    author: 'MIUSA / CODIP Perú',
    category: 'leyes',
    categoryLabel: 'Leyes y Derechos',
    duration: 'Introducción LSP',
    accessibilityNote: 'Intérprete LSP · Subtítulos en español',
    posterUrl: PERU_IMAGES.community,
    description:
      'Introducción accesible sobre la importancia de conocer el marco legal peruano de discapacidad en formato comprensible para personas sordas, familias, educadores y defensores de derechos.',
    keyTakeaways: [
      'Resume la utilidad práctica de conocer tus derechos antes de realizar un trámite público o laboral.',
      'Destaca la participación activa de las organizaciones de personas con discapacidad bajo el lema "Nada sobre nosotros sin nosotros".',
      'Enlaza la normativa nacional con la Convención de las Naciones Unidas (CDPD).',
    ],
    legalReference: 'Ley N.° 29973 · CDPD ONU',
  },
  {
    id: 'vid-noticonadis',
    youtubeId: 'CuqSezQ5ly8',
    title: 'NotiConadis: Espacio informativo oficial en Lengua de Señas',
    author: 'MIMP · CONADIS Perú',
    category: 'conadis',
    categoryLabel: 'Actualidad CONADIS',
    duration: 'Informativo LSP',
    accessibilityNote: 'Presentado íntegramente en LSP · Subtítulos',
    posterUrl: PERU_IMAGES.health,
    description:
      'Formato oficial de comunicación accesible impulsado por el Consejo Nacional para la Integración de la Persona con Discapacidad (CONADIS) para difundir noticias, servicios y campañas estatales en Lengua de Señas Peruana.',
    keyTakeaways: [
      'Demuestra cómo las entidades públicas peruanas deben comunicar directamente en Lengua de Señas Peruana.',
      'Difunde novedades sobre registro nacional, empleabilidad, accesibilidad y campañas del MIMP.',
      'Referente institucional de comunicación inclusiva estatal en el Perú.',
    ],
    legalReference: 'Ley N.° 29973 · Art. 19 y Art. 64',
  },
  {
    id: 'vid-abecedario-pucp',
    youtubeId: 'aJ8SV3g9OTE',
    title: 'Manos que conectan: El abecedario en Lengua de Señas Peruana',
    author: 'PUCP — Pontificia Universidad Católica del Perú',
    category: 'aprende',
    categoryLabel: 'Aprende LSP',
    duration: 'Lección visual',
    accessibilityNote: 'Demostración dactilológica en LSP',
    posterUrl: PERU_IMAGES.handsArt,
    description:
      'Guía práctica universitaria para aprender el alfabeto dactilológico de la Lengua de Señas Peruana, fundamental para deletrear nombres propios, apellidos, direcciones y términos técnicos cuando aún no existe una seña convencional.',
    keyTakeaways: [
      'Muestra con claridad la configuración manual de cada letra del abecedario en LSP.',
      'Permite presentarte y deletrear tu nombre ante una persona sorda con respeto.',
      'Recuerda que la dactilología complementa la LSP, pero no reemplaza las señas lexicales completas.',
    ],
    legalReference: 'Ley N.° 29535 · Art. 3 (Difusión y enseñanza)',
  },
  {
    id: 'vid-saludos-lsp',
    youtubeId: 'R5L9bpr3QXM',
    title: 'Saludos y expresiones de cortesía en Lengua de Señas Peruana',
    author: 'Manos que Comunican en LSP',
    category: 'aprende',
    categoryLabel: 'Aprende LSP',
    duration: 'Práctica básica',
    accessibilityNote: 'Señas paso a paso · Expresión facial',
    posterUrl: PERU_IMAGES.education,
    description:
      'Aprende los saludos cotidianos más utilizados por la comunidad sorda peruana —hola, buenos días, buenas tardes, por favor, gracias y cómo estás— prestando atención al movimiento manual y a la expresión facial.',
    keyTakeaways: [
      'Incluye los saludos esenciales para brindar una primera acogida respetuosa en oficinas, colegios o comercios.',
      'Muestra cómo la expresión del rostro acompaña y da sentido emocional a cada saludo.',
      'Primer paso práctico para que cualquier ciudadano oyente rompa la barrera de comunicación.',
    ],
    legalReference: 'Cultura Sorda y Comunicación Accesible',
  },
];

export const DEAF_MYTHS: DeafMythItem[] = [
  {
    id: 'mito-sordomudo',
    myth: '«Se debe llamar "sordomudos" a las personas que no oyen»',
    realityTitle: 'El término correcto es «persona sorda» o «persona con discapacidad auditiva»',
    realityBody:
      'La palabra "sordomudo" es incorrecta y ofensiva. Las personas sordas tienen sus cuerdas vocales completamente sanas y sí tienen voz y lenguaje: se comunican a través de la Lengua de Señas Peruana (un idioma completo) y muchas también hablan o escriben español.',
    keyFact: 'La Ley N.° 29535 y la Convención ONU proscriben el término "sordomudo" y emplean "persona sorda".',
  },
  {
    id: 'mito-universal',
    myth: '«La lengua de señas es universal en todo el mundo»',
    realityTitle: 'Cada país y comunidad desarrolla su propia lengua de señas',
    realityBody:
      'Al igual que las lenguas orales, las lenguas de señas nacen de la historia y la cultura de cada comunidad. En el Perú se usa la Lengua de Señas Peruana (LSP), que es distinta de la Lengua de Señas Española (LSE), la Mexicana (LSM) o la Americana (ASL), e incluso presenta variantes regionales en Lima, Arequipa, Cusco o Trujillo.',
    keyFact: 'Existen más de 300 lenguas de señas distintas en el mundo; la LSP es patrimonio vivo del Perú.',
  },
  {
    id: 'mito-espanol-manos',
    myth: '«La Lengua de Señas es solo español traducido palabra por palabra con las manos»',
    realityTitle: 'La LSP es un idioma natural con gramática, sintaxis y morfología propias',
    realityBody:
      'La Lengua de Señas Peruana no es mímica ni un calco del español. Utiliza el espacio tridimensional, clasificadores visuales, dirección de la mirada y rasgos no manuales (cejas, boca, postura de hombros) para construir preguntas, negaciones, tiempos verbales y matices complejos.',
    keyFact: 'Para muchas personas sordas peruanas, la LSP es su primera lengua y el español escrito su segunda lengua.',
  },
  {
    id: 'mito-lectura-labial',
    myth: '«Todas las personas sordas saben leer los labios perfectamente»',
    realityTitle: 'La lectura labiofacial es agotadora y solo permite captar cerca del 30% del habla',
    realityBody:
      'Muchos sonidos del español se ven idénticos en los labios (como "p", "b" y "m"), y factores como poca luz, barbas, mascarillas o hablar rápido hacen casi imposible comprender un discurso técnico o médico solo leyendo labios.',
    keyFact: 'Por eso la ley exige intérpretes en LSP y subtítulos en lugar de asumir lectura labial.',
  },
  {
    id: 'mito-implante',
    myth: '«Con audífonos o implante coclear una persona sorda oye igual que un oyente»',
    realityTitle: 'Las ayudas auditivas son herramientas útiles para algunos, pero no "curan" la sordera',
    realityBody:
      'Los audífonos amplifican sonidos y el implante coclear estimula el nervio auditivo tras años de terapia, pero en ambientes ruidosos siguen existiendo barreras. Muchas personas con implante o audífono continúan usando la LSP con orgullo como lengua bilingüe.',
    keyFact: 'El enfoque moderno en el Perú respeta la decisión personal y defiende el bilingüismo temprano.',
  },
  {
    id: 'mito-capacidad',
    myth: '«Las personas sordas tienen limitaciones intelectuales o no pueden conducir ni estudiar en la universidad»',
    realityTitle: 'La sordera no afecta la inteligencia ni la capacidad profesional',
    realityBody:
      'Las personas sordas se gradúan como arquitectos, ingenieros, docentes, artistas, abogados y médicos, y en el Perú tienen pleno derecho legal a obtener licencia de conducir (con espejos panorámicos y señalización visual) y ejercer autonomía jurídica completa.',
    keyFact: 'La única barrera real para el desarrollo profesional de una persona sorda es la falta de accesibilidad comunicacional.',
  },
];

export const COMMUNICATION_GUIDE: CommunicationRule[] = [
  {
    number: '01',
    title: 'Llama su atención por vía visual o táctil suave',
    detail:
      'Antes de comenzar a comunicarte, toca suavemente su hombro o brazo (nunca por sorpresa desde atrás con brusquedad) o agita levemente la mano dentro de su campo visual.',
    avoid: 'Gritar su nombre desde lejos o chasquear los dedos frente a su rostro.',
  },
  {
    number: '02',
    title: 'Mantén el contacto visual y el rostro iluminado',
    detail:
      'Habla siempre mirándole directamente a los ojos y asegúrate de que la luz ilumine tu rostro (evita pararte de espaldas a una ventana).',
    avoid: 'Hablar mientras miras la computadora, das la espalda o te tapas la boca con la mano.',
  },
  {
    number: '03',
    title: 'Dirígete siempre a la persona sorda, no al intérprete',
    detail:
      'Cuando haya un intérprete de LSP, habla en primera persona mirando a la persona sorda («¿Cómo se siente hoy?» en lugar de «Dígale que...»).',
    avoid: 'Conversar aparte con el intérprete o con el familiar ignorando a la persona sorda.',
  },
  {
    number: '04',
    title: 'Vocaliza con naturalidad y apóyate en lo escrito si hace falta',
    detail:
      'Si no conoces LSP, habla a ritmo pausado y natural, usa gestos claros y ten a mano papel o el teléfono para escribir fechas, direcciones o datos clave.',
    avoid: 'Exagerar las muecas de la boca o gritar: eso distorsiona los labios y dificulta la comprensión.',
  },
];

export const LSP_GLOSSARY: LspGlossaryTerm[] = [
  {
    id: 'glos-derecho',
    term: 'Derecho',
    category: 'Jurídico',
    gloss: 'DERECHO (FACULTAD / NORMA)',
    handshape: 'Mano dominante en configuración "D" o palma firme vertical; mano base extendida con palma hacia arriba.',
    movement: 'La mano dominante desciende con firmeza y avanza recta sobre la palma base, evocando rectitud y respaldo legal.',
    facialCue: 'Expresión serena y afirmativa, mirada directa.',
    legalNote: 'Art. 3 · Ley N.° 29973: Igualdad y protección de derechos fundamentales.',
    diagramType: 'sweep',
  },
  {
    id: 'glos-ley',
    term: 'Ley',
    category: 'Jurídico',
    gloss: 'LEY (NORMA ESCRITA)',
    handshape: 'Mano dominante en letra "L" (pulgar e índice extendidos); mano base abierta vertical como página de libro.',
    movement: 'La configuración "L" se apoya primero en la parte superior y luego en la parte inferior de la palma base.',
    facialCue: 'Expresión formal y precisa.',
    legalNote: 'Ley N.° 29535 y Ley N.° 29973 rigen en todo el Perú.',
    diagramType: 'book',
  },
  {
    id: 'glos-interprete',
    term: 'Intérprete',
    category: 'Accesibilidad',
    gloss: 'INTÉRPRETE (MEDIAR / TRADUCIR)',
    handshape: 'Ambas manos en configuración abierta o en "F" / pinza frente al pecho.',
    movement: 'Giro alternado y fluido de ambas muñecas en espejo, simbolizando el intercambio fiel entre dos lenguas.',
    facialCue: 'Atención activa y neutralidad profesional.',
    legalNote: 'Art. 4 · Ley N.° 29535: Obligación gratuita en servicios públicos.',
    diagramType: 'circle',
  },
  {
    id: 'glos-igualdad',
    term: 'Igualdad',
    category: 'Principio',
    gloss: 'IGUAL / EQUIDAD',
    handshape: 'Ambas manos planas o dedos índices extendidos al mismo nivel frente al cuerpo.',
    movement: 'Las dos manos se acercan paralelamente y se tocan con suavidad dos veces a la misma altura.',
    facialCue: 'Asentimiento suave y expresión abierta.',
    legalNote: 'Art. 5 · CDPD ONU: Igualdad y no discriminación.',
    diagramType: 'balance',
  },
  {
    id: 'glos-educacion',
    term: 'Educación',
    category: 'Derecho social',
    gloss: 'EDUCACIÓN / ENSEÑAR',
    handshape: 'Ambas manos juntas con dedos agrupados a la altura de las sienes.',
    movement: 'Se proyectan suavemente hacia adelante abriéndose, representando la transmisión del conocimiento.',
    facialCue: 'Expresión receptiva y clara.',
    legalNote: 'Art. 35 · Ley N.° 29973: Educación inclusiva y bilingüe en LSP.',
    diagramType: 'open',
  },
  {
    id: 'glos-salud',
    term: 'Salud',
    category: 'Derecho social',
    gloss: 'SALUD / BIENESTAR',
    handshape: 'Manos abiertas o dedos medios tocando suavemente pecho y zona de pulso.',
    movement: 'Contacto suave sobre el pecho proyectándose hacia afuera en postura firme y saludable.',
    facialCue: 'Expresión tranquila y positiva.',
    legalNote: 'Art. 26 · Ley N.° 29973: Atención médica accesible sin barreras.',
    diagramType: 'heart',
  },
  {
    id: 'glos-trabajo',
    term: 'Trabajo',
    category: 'Derecho social',
    gloss: 'TRABAJAR / EMPLEO',
    handshape: 'Ambas manos cerradas en puño firme frente al torso.',
    movement: 'La muñeca dominante golpea suavemente dos veces sobre el dorso de la mano base.',
    facialCue: 'Expresión decidida y activa.',
    legalNote: 'Art. 49 · Ley N.° 29973: Cuota del 5% público y 3% privado.',
    diagramType: 'tap',
  },
  {
    id: 'glos-gracias',
    term: 'Gracias',
    category: 'Cortesía',
    gloss: 'GRACIAS',
    handshape: 'Mano dominante extendida con dedos juntos.',
    movement: 'La punta de los dedos parte desde el mentón y avanza suavemente hacia adelante con la palma hacia arriba.',
    facialCue: 'Sonrisa genuina y ligera inclinación de cabeza.',
    legalNote: 'Expresión esencial de respeto cotidiano en la comunidad sorda.',
    diagramType: 'wave',
  },
];
