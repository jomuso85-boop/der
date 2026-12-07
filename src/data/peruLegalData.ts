export interface LegalArticle {
  articleNumber: string;
  title: string;
  summary: string;
  plainLanguage: string;
  obligation: string;
}

export interface LegalNorm {
  id: string;
  code: string;
  shortTitle: string;
  officialTitle: string;
  year: string;
  promulgationDate: string;
  rectorEntity: string;
  regulation: string;
  scope: string;
  leadParagraph: string;
  impactQuote: string;
  relatedVideoId: string;
  articles: LegalArticle[];
}

export interface RightDomain {
  id: string;
  label: string;
  title: string;
  legalBasis: string;
  summary: string;
  guarantees: string[];
  reasonableAdjustmentExample: string;
  actionIfViolated: string;
  imageUrl: string;
  imageCaption: string;
}

export interface InstitutionalContact {
  institution: string;
  role: string;
  channel: string;
  lspAvailability: string;
  detail: string;
}

export const PERU_IMAGES = {
  hero: '/src/assets/images/hero_lsp_peru_1796664017491.jpg',
  community: '/src/assets/images/comunidad_sorda_dialogo_1796664018604.jpg',
  education: '/src/assets/images/educacion_bilingue_lsp_1796664021359.jpg',
  justice: '/src/assets/images/justicia_interprete_peru_1796664020811.jpg',
  handsArt: '/src/assets/images/arte_manos_expresion_1796664020559.jpg',
  health: '/src/assets/images/acceso_salud_inclusion_1796664020690.jpg',
} as const;

export const KEY_PERU_STATS = [
  {
    value: '232,176',
    label: 'Personas con dificultad auditiva en Perú',
    source: 'INEI · Censos Nacionales 2017',
  },
  {
    value: 'Ley 29535',
    label: 'Reconocimiento oficial de la LSP',
    source: 'Promulgada en mayo de 2010',
  },
  {
    value: 'Ley 29973',
    label: 'Ley General de la Persona con Discapacidad',
    source: 'Vigente desde diciembre de 2012',
  },
  {
    value: '5% / 3%',
    label: 'Cuota laboral en sector público y privado',
    source: 'Art. 49 · Ley N.° 29973',
  },
];

export const LEGAL_NORMS: LegalNorm[] = [
  {
    id: 'ley-29535',
    code: 'Ley N.° 29535',
    shortTitle: 'Ley de Lengua de Señas Peruana',
    officialTitle: 'Ley que otorga reconocimiento oficial a la Lengua de Señas Peruana',
    year: '2010',
    promulgationDate: '21 de mayo de 2010',
    rectorEntity: 'MIMP / CONADIS y Ministerio de Educación',
    regulation: 'Decreto Supremo N.° 006-2017-MIMP',
    scope: 'Todo el territorio de la República del Perú',
    leadParagraph:
      'La Ley N.° 29535 marcó un hito histórico para la comunidad sorda peruana al reconocer oficialmente a la Lengua de Señas Peruana (LSP) como la lengua natural de las personas con discapacidad auditiva en el país. Con su reglamento aprobado en 2017, el Estado pasó del reconocimiento simbólico a fijar obligaciones concretas sobre formación, registro de intérpretes y accesibilidad comunicacional.',
    impactQuote:
      'Reconocer la Lengua de Señas Peruana significa garantizar que ninguna persona sorda quede excluida de la escuela, del hospital, del juzgado ni de la vida pública.',
    relatedVideoId: 'X6Z4u3nXpII',
    articles: [
      {
        articleNumber: 'Art. 1',
        title: 'Reconocimiento oficial y libre elección comunicacional',
        summary:
          'Otorga reconocimiento oficial y regula la Lengua de Señas Peruana como lengua de las personas con discapacidad auditiva en todo el país, respetando la libertad de elegir otros sistemas de comunicación.',
        plainLanguage:
          'La LSP es una lengua reconocida oficialmente por el Estado peruano. Cada persona sorda decide libremente cómo comunicarse, ya sea en LSP, lectura labial u otro apoyo.',
        obligation:
          'Todas las normas y políticas públicas deben reconocer a la LSP con el mismo respeto lingüístico que las demás lenguas del país.',
      },
      {
        articleNumber: 'Art. 2',
        title: 'Definiciones jurídicas: comunidad sorda e intérprete',
        summary:
          'Define legalmente a la comunidad de personas sordas, el carácter visual-espacial y gestual-manual de la lengua de señas, y reconoce el perfil técnico del intérprete para personas sordas.',
        plainLanguage:
          'La ley explica que la LSP tiene su propia gramática visual y espacial, y que el intérprete es un profesional capacitado para tender puentes entre personas sordas y oyentes.',
        obligation:
          'Impide improvisar traducciones informales en actos oficiales o procedimientos que afecten derechos fundamentales.',
      },
      {
        articleNumber: 'Art. 3',
        title: 'Investigación, enseñanza y difusión nacional',
        summary:
          'Dispone que el Estado, mediante el Ministerio de Educación y universidades, promueva la investigación lingüística, la enseñanza y la difusión de la LSP en el sistema educativo.',
        plainLanguage:
          'El Estado debe crear materiales, diccionarios, programas educativos y carreras o cursos para que más docentes y ciudadanos aprendan LSP.',
        obligation:
          'El MINEDU y los gobiernos regionales deben impulsar modelos educativos bilingües (LSP y español escrito).',
      },
      {
        articleNumber: 'Art. 4',
        title: 'Obligación de contar con intérpretes en servicios públicos',
        summary:
          'Establece que las entidades e instituciones públicas y privadas que brinden servicios de atención al público deben proveer progresivamente y sin costo adicional el servicio de intérpretes en LSP.',
        plainLanguage:
          'Hospitales, municipalidades, comisarías, notarías, bancos y ministerios deben brindar atención accesible con intérprete en LSP de manera gratuita.',
        obligation:
          'Exigible ante entidades estatales, servicios esenciales y programas informativos o de emergencia transmitidos por televisión nacional.',
      },
    ],
  },
  {
    id: 'ley-29973',
    code: 'Ley N.° 29973',
    shortTitle: 'Ley General de Discapacidad',
    officialTitle: 'Ley General de la Persona con Discapacidad',
    year: '2012',
    promulgationDate: '24 de diciembre de 2012',
    rectorEntity: 'CONADIS — Ministerio de la Mujer y Poblaciones Vulnerables',
    regulation: 'Decreto Supremo N.° 002-2014-MIMP',
    scope: 'Derechos civiles, sociales, económicos, culturales y políticos',
    leadParagraph:
      'La Ley N.° 29973 constituye el eje normativo que protege los derechos de todas las personas con discapacidad en el Perú bajo el modelo social de derechos humanos. Consagra la accesibilidad en la comunicación, la educación inclusiva, la cuota laboral obligatoria, el derecho a la salud y la potestad fiscalizadora y sancionadora del CONADIS frente a actos de discriminación.',
    impactQuote:
      'La discapacidad no nace de la persona, sino de las barreras comunicacionales, arquitectónicas y actitudinales que la sociedad aún no elimina.',
    relatedVideoId: '-MevtrOVzC0',
    articles: [
      {
        articleNumber: 'Art. 1 y 3',
        title: 'Finalidad, igualdad y no discriminación',
        summary:
          'Establece el marco legal para la promoción, protección y realización en condiciones de igualdad de los derechos de la persona con discapacidad, prohibiendo cualquier trato discriminatorio.',
        plainLanguage:
          'Las personas sordas tienen los mismos derechos que cualquier ciudadano peruano. Negar un servicio por motivo de sordera es una infracción legal sancionable.',
        obligation:
          'Toda institución pública y privada está obligada a adoptar ajustes razonables para garantizar participación plena.',
      },
      {
        articleNumber: 'Art. 19 y 21',
        title: 'Accesibilidad en la comunicación y medios audiovisuales',
        summary:
          'Garantiza el uso de la Lengua de Señas Peruana, subtítulos ocultos (closed caption) y formatos accesibles en entidades estatales, canales de televisión y portales digitales públicos.',
        plainLanguage:
          'Los noticieros, mensajes presidenciales, campañas de emergencia y páginas web del Estado deben incluir recuadro de intérprete en LSP y subtítulos en español.',
        obligation:
          'Los medios de radiodifusión televisiva deben incorporar progresivamente intérprete de LSP o subtitulado en programas informativos y culturales.',
      },
      {
        articleNumber: 'Art. 35 y 38',
        title: 'Educación inclusiva y educación superior accesible',
        summary:
          'Asegura que ninguna institución educativa pública o privada puede negar matrícula por discapacidad, y establece reserva del 5% de vacantes en universidades e institutos públicos.',
        plainLanguage:
          'Ningún colegio ni universidad puede rechazar a un estudiante sordo. Además, las universidades públicas reservan vacantes y deben adaptar sus exámenes de admisión.',
        obligation:
          'Provisión de intérpretes en aula, modelos lingüísticos sordos, material visual y evaluaciones accesibles.',
      },
      {
        articleNumber: 'Art. 49 y 50',
        title: 'Cuota de empleo y ajustes razonables laborales',
        summary:
          'Las entidades públicas están obligadas a contratar personas con discapacidad en una proporción no inferior al 5% de su personal, y las empresas privadas con más de 50 trabajadores, al menos el 3%.',
        plainLanguage:
          'El Estado y las empresas medianas y grandes deben contratar personas con discapacidad, y los empleadores deben facilitar comunicación accesible en entrevistas y puestos de trabajo.',
        obligation:
          'Además, en concursos públicos de mérito, la persona acreditada con carnet CONADIS recibe una bonificación del 15% sobre el puntaje final aprobatorio (Art. 48).',
      },
    ],
  },
  {
    id: 'cdpd-onu',
    code: 'R.L. N.° 29127',
    shortTitle: 'Convención ONU (CDPD)',
    officialTitle: 'Convención sobre los Derechos de las Personas con Discapacidad de las Naciones Unidas',
    year: '2007',
    promulgationDate: 'Ratificada por Perú el 30 de enero de 2008',
    rectorEntity: 'Estado Peruano · Supervisión Comité CDPD de la ONU',
    regulation: 'Tratado internacional de derechos humanos con rango constitucional',
    scope: 'Obligatorio para los tres poderes del Estado y gobiernos locales',
    leadParagraph:
      'El Perú fue uno de los primeros países en ratificar la Convención sobre los Derechos de las Personas con Discapacidad y su Protocolo Facultativo. Al tratarse de un tratado de derechos humanos, sus disposiciones tienen rango constitucional en el ordenamiento jurídico peruano y reconocen explícitamente la identidad lingüística y cultural de la comunidad sorda.',
    impactQuote:
      'La Convención reconoce por primera vez en el derecho internacional que las lenguas de señas son lenguas plenas y que la identidad sorda merece protección cultural.',
    relatedVideoId: 'w4Hun_HkPwY',
    articles: [
      {
        articleNumber: 'Art. 2',
        title: 'Lengua de señas reconocida como lenguaje pleno',
        summary:
          'Define explícitamente que por "lenguaje" se entiende tanto el lenguaje oral como la lengua de señas y otras formas de comunicación no verbal.',
        plainLanguage:
          'Para el derecho internacional vinculante en el Perú, la Lengua de Señas tiene exactamente el mismo valor humano y legal que el español o el quechua.',
        obligation:
          'Los jueces y autoridades administrativas deben interpretar todas las leyes peruanas a la luz de esta igualdad lingüística.',
      },
      {
        articleNumber: 'Art. 13',
        title: 'Acceso a la justicia en igualdad de condiciones',
        summary:
          'Garantiza ajustes de procedimiento adecuados para facilitar la participación directa o indirecta de las personas sordas como testigos, denunciantes o partes en procesos judiciales.',
        plainLanguage:
          'En comisaría, fiscalía o Poder Judicial, una persona sorda tiene derecho a contar con intérprete oficial gratuito durante todo el proceso.',
        obligation:
          'El Poder Judicial y el Ministerio Público deben proveer intérpretes acreditados y evitar que una persona sorda firme documentos que no comprende.',
      },
      {
        articleNumber: 'Art. 24.3',
        title: 'Identidad lingüística de la comunidad sorda en la escuela',
        summary:
          'Obliga a los Estados a facilitar el aprendizaje de la lengua de señas y la promoción de la identidad lingüística de las personas sordas, contratando docentes competentes en señas.',
        plainLanguage:
          'Los niños sordos tienen derecho a aprender en lengua de señas desde pequeños y a convivir con docentes y pares que dominen su lengua.',
        obligation:
          'Implica garantizar entornos escolares que maximicen el desarrollo académico y social sin forzar únicamente la oralización.',
      },
      {
        articleNumber: 'Art. 30.4',
        title: 'Derecho al reconocimiento de la cultura sorda',
        summary:
          'Reconoce que las personas con discapacidad tienen derecho, en igualdad de condiciones, al reconocimiento y el apoyo de su identidad cultural y lingüística específica, incluidas las lenguas de señas y la cultura de los sordos.',
        plainLanguage:
          'El arte, el teatro en señas, la poesía visual y las asociaciones sordas forman parte del patrimonio cultural que el Estado debe respaldar.',
        obligation:
          'El Ministerio de Cultura y municipalidades deben fomentar actividades culturales accesibles y protagonizadas por artistas sordos.',
      },
    ],
  },
  {
    id: 'conadis-omaped',
    code: 'Rectoría y Registro',
    shortTitle: 'CONADIS, OMAPED y Carnet',
    officialTitle: 'Sistema Nacional para la Integración de la Persona con Discapacidad (SINAPEDIS)',
    year: 'Vigente',
    promulgationDate: 'Artículos 63 al 87 de la Ley N.° 29973',
    rectorEntity: 'CONADIS (MIMP) · Gobiernos Regionales (OREDIS) y Locales (OMAPED)',
    regulation: 'Directivas de Registro Nacional y Fiscalización del CONADIS',
    scope: 'Certificación, fiscalización, sanciones y servicios locales',
    leadParagraph:
      'Para que los derechos escritos en la ley se cumplan en la práctica, el Perú cuenta con el Consejo Nacional para la Integración de la Persona con Discapacidad (CONADIS) a nivel nacional, las OREDIS en los gobiernos regionales y las OMAPED en cada municipalidad provincial y distrital. A través de estas entidades se gestiona el Registro Nacional, se brinda orientación en LSP y se sancionan incumplimientos.',
    impactQuote:
      'El carnet del CONADIS no crea el derecho —toda persona sorda ya posee derechos humanos plenos—, pero facilita acreditar beneficios legales en concursos, trámites y programas.',
    relatedVideoId: 'CuqSezQ5ly8',
    articles: [
      {
        articleNumber: 'Art. 76',
        title: 'Certificado de Discapacidad gratuito',
        summary:
          'Es otorgado por establecimientos de salud del MINSA, EsSalud, Sanidad de las Fuerzas Armadas y PNP, y clínicas autorizadas. Es requisito previo para inscribirse en el CONADIS.',
        plainLanguage:
          'Primero se solicita la evaluación médica para obtener el Certificado de Discapacidad en un centro de salud acreditado; el trámite en establecimientos públicos es gratuito.',
        obligation:
          'Los establecimientos de salud deben emitir el certificado sin barreras administrativas indebidas.',
      },
      {
        articleNumber: 'Art. 78',
        title: 'Registro Nacional y Carnet CONADIS (Celeste / Amarillo)',
        summary:
          'La inscripción en el Registro Nacional de la Persona con Discapacidad es gratuita y puede tramitarse presencialmente o mediante la plataforma virtual "Mi Registro en Todo el Perú".',
        plainLanguage:
          'Con tu certificado de discapacidad y DNI tramitas gratis tu Carnet CONADIS, que acredita bonificación del 15% en concursos públicos y otros beneficios.',
        obligation:
          'CONADIS emite la resolución y el carnet de forma gratuita y cuenta con atención virtual en Lengua de Señas Peruana.',
      },
      {
        articleNumber: 'Art. 70',
        title: 'OMAPED en municipalidades distritales y provinciales',
        summary:
          'Las Oficinas Municipales de Atención a las Personas con Discapacidad (OMAPED) ejecutan programas de inclusión, empadronamiento, capacitación laboral y talleres de LSP en cada distrito.',
        plainLanguage:
          'En la municipalidad de tu distrito existe una oficina OMAPED donde puedes recibir orientación cercana sobre trámites, talleres y defensa de derechos.',
        obligation:
          'Los gobiernos locales destinan presupuesto específico (por ley de presupuesto público) a accesibilidad y actividades OMAPED.',
      },
      {
        articleNumber: 'Art. 80 y 81',
        title: 'Potestad fiscalizadora y sancionadora del CONADIS',
        summary:
          'CONADIS puede supervisar entidades públicas y privadas e imponer multas en UIT cuando se incumple la cuota laboral, la accesibilidad comunicacional o se niega matrícula educativa.',
        plainLanguage:
          'Si una institución se niega a darte ajustes razonables o te discrimina por ser sordo, puedes presentar una denuncia formal ante CONADIS o INDECOPI.',
        obligation:
          'Las infracciones graves y muy graves conllevan sanciones económicas que pueden superar las 10 UIT según la gravedad del daño.',
      },
    ],
  },
];

export const RIGHTS_DOMAINS: RightDomain[] = [
  {
    id: 'educacion',
    label: 'Educación',
    title: 'Educación Bilingüe Intercultural y Reserva Universitaria',
    legalBasis: 'Ley N.° 29973 (Arts. 35–38) · Ley N.° 29535 (Art. 3)',
    summary:
      'Toda persona sorda tiene derecho a recibir una educación de calidad en condiciones de igualdad, desde el nivel inicial hasta el posgrado, con acceso a la Lengua de Señas Peruana y al español escrito.',
    guarantees: [
      'Prohibición absoluta de negar matrícula en colegios, institutos o universidades públicas y privadas.',
      'Derecho a modelos lingüísticos sordos y docentes formados en educación inclusiva y LSP.',
      'Reserva obligatoria del 5% de vacantes en universidades e institutos superiores públicos.',
      'Adaptación de exámenes de admisión y evaluaciones académicas con intérprete o apoyo visual.',
    ],
    reasonableAdjustmentExample:
      'Durante un examen de admisión universitario o sustentación de tesis, la universidad debe permitir la presencia de un intérprete de LSP acreditado y ofrecer instrucciones escritas claras sin penalizar el tiempo.',
    actionIfViolated:
      'Presentar reclamo ante la UGEL correspondiente, la Dirección Regional de Educación, SUNEDU (universidades) o denuncia ante INDECOPI y CONADIS.',
    imageUrl: PERU_IMAGES.education,
    imageCaption: 'Fig. 4 — Aula inclusiva con enseñanza bilingüe en Lengua de Señas Peruana.',
  },
  {
    id: 'salud',
    label: 'Salud',
    title: 'Atención Médica Accesible y Consentimiento Informado',
    legalBasis: 'Ley N.° 29973 (Arts. 26–31) · Ley N.° 29535 (Art. 4)',
    summary:
      'El acceso a la salud exige que el paciente sordo comprenda plenamente su diagnóstico, tratamiento y medicamentos sin depender obligatoriamente de un familiar para preservar su privacidad médica.',
    guarantees: [
      'Atención preferente y acceso progresivo a intérpretes de LSP o videointerpretación en hospitales del MINSA y EsSalud.',
      'Derecho a recibir explicaciones escritas claras sobre diagnósticos, dosis, exámenes y cirugías.',
      'Consentimiento libre e informado antes de cualquier intervención médica o procedimiento.',
      'Acceso gratuito a la evaluación y emisión del Certificado de Discapacidad en centros públicos.',
    ],
    reasonableAdjustmentExample:
      'Implementación de pantallas visuales de llamado de turnos en salas de espera (en lugar de megáfonos solo sonoros) y videollamada con intérprete de LSP en emergencias médicas.',
    actionIfViolated:
      'Solicitar intervención de la Plataforma de Atención al Usuario en Salud (PAUS), SUSALUD (Línea 113) o Defensoría del Pueblo.',
    imageUrl: PERU_IMAGES.health,
    imageCaption: 'Fig. 5 — Consulta médica con mediación de intérprete en Lengua de Señas Peruana.',
  },
  {
    id: 'justicia',
    label: 'Justicia',
    title: 'Debido Proceso e Intérprete Oficial Gratuito',
    legalBasis: 'CDPD ONU (Art. 13) · Ley N.° 29973 (Art. 9) · Ley N.° 29535',
    summary:
      'Ninguna persona sorda puede ser interrogada, juzgada o vinculada a un trámite notarial o policial sin comprender cabalmente cada palabra y consecuencia jurídica del acto.',
    guarantees: [
      'Provisión gratuita de intérprete en LSP en comisarías, fiscalías, juzgados y defensas públicas.',
      'Validez plena de la capacidad jurídica: las personas sordas pueden firmar contratos, testar y casarse sin tutores.',
      'Prohibición de anular o restringir el derecho a denunciar violencia o delitos por falta de intérprete.',
      'Ajustes de procedimiento en audiencias presenciales y virtuales del Poder Judicial.',
    ],
    reasonableAdjustmentExample:
      'En una audiencia judicial virtual o presencial, la corte asigna un intérprete de LSP registrado, fija su cámara en pantalla principal y otorga pausas para verificar comprensión.',
    actionIfViolated:
      'Exigir la suspensión inmediata de la diligencia hasta contar con intérprete, comunicándolo a la Defensa Pública (MINJUSDH) y a la Defensoría del Pueblo.',
    imageUrl: PERU_IMAGES.justice,
    imageCaption: 'Fig. 6 — Interpretación oficial en Lengua de Señas Peruana durante audiencia pública institucional.',
  },
  {
    id: 'trabajo',
    label: 'Trabajo',
    title: 'Cuota Laboral, Bonificación del 15% y Entorno Seguro',
    legalBasis: 'Ley N.° 29973 (Arts. 45–52) · D.S. N.° 002-2014-MIMP',
    summary:
      'Las personas sordas desempeñan todo tipo de oficios y profesiones. La ley peruana protege su acceso al empleo formal, los concursos meritocráticos y las adaptaciones en el centro de labores.',
    guarantees: [
      'Cuota mínima de empleo del 5% en entidades públicas y 3% en empresas privadas con más de 50 trabajadores.',
      'Bonificación del 15% sobre el puntaje final aprobatorio en concursos públicos de méritos (con carnet CONADIS).',
      'Derecho a ajustes razonables desde la entrevista laboral hasta la capacitación y reuniones internas.',
      'Alarmas luminosas de emergencia y comunicación escrita/visual en seguridad y salud en el trabajo.',
    ],
    reasonableAdjustmentExample:
      'Sustituir llamadas telefónicas obligatorias por mensajería institucional o videollamadas con subtítulos automáticos, e instalar luces estroboscópicas de evacuación sísmica.',
    actionIfViolated:
      'Denunciar ante SUNAFIL (sector privado), SERVIR (sector público) o la Dirección de Fiscalización y Sanciones del CONADIS.',
    imageUrl: PERU_IMAGES.community,
    imageCaption: 'Fig. 7 — Encuentro de profesionales y jóvenes sordos promoviendo la inclusión laboral en Lima.',
  },
];

export const INSTITUTIONAL_DIRECTORY: InstitutionalContact[] = [
  {
    institution: 'CONADIS — Plataforma de Atención en LSP',
    role: 'Ente rector en discapacidad, registro de carnet y denuncias',
    channel: 'Línea gratuita 0800-00151 · gob.pe/conadis',
    lspAvailability: 'Atención por videollamada en Lengua de Señas Peruana',
    detail:
      'Ofrece orientación jurídica, trámite de inscripción al Registro Nacional y recepción de denuncias por discriminación o incumplimiento de la Ley N.° 29973.',
  },
  {
    institution: 'Red Alivia Perú (CONADIS / MIMP)',
    role: 'Acompañamiento frente a vulneración de derechos',
    channel: 'Sedes regionales y plataforma digital CONADIS',
    lspAvailability: 'Acompañamiento accesible y derivación con intérpretes',
    detail:
      'Brinda soporte legal y seguimiento personalizado en casos de barreras de acceso a salud, educación, justicia o empleo en regiones del Perú.',
  },
  {
    institution: 'Defensoría del Pueblo del Perú',
    role: 'Supervisión de servicios públicos y derechos fundamentales',
    channel: 'Línea gratuita 0800-15-170 · defensoria.gob.pe',
    lspAvailability: 'Módulos de atención preferente y quejas en línea',
    detail:
      'Interviene de oficio o a pedido ciudadano cuando municipalidades, hospitales, colegios públicos o juzgados incumplen la obligación de accesibilidad.',
  },
  {
    institution: 'OMAPED (Oficina Municipal de Atención)',
    role: 'Atención local en cada municipalidad distrital y provincial',
    channel: 'Palacio Municipal de tu distrito',
    lspAvailability: 'Talleres comunitarios de LSP y apoyo en certificación',
    detail:
      'Primer punto de contacto cercano para gestionar el Certificado de Discapacidad, empadronamiento, cursos gratuitos de LSP e inclusión productiva.',
  },
];
