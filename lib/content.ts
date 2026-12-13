export type Audience = "empresa" | "profesional";

// result y skills: borrador, validar antes de publicar
export const PILLARS = [
  {
    id: "equipos",
    title: "Agilidad de Equipos",
    result: "Equipos que entregan valor más rápido, con prioridades claras y menos trabajo a medias.",
    skills: ["Organizar el trabajo en ciclos cortos", "Colaborar con autonomía y responsabilidad compartida", "Mejorar de forma continua a partir de datos"],
    topics: ["Mindset Ágil", "El Framework Scrum", "El Método Kanban", "Agilidad en Talento Humano"],
  },
  {
    id: "empresarial",
    title: "Agilidad Empresarial",
    result: "Que la estrategia se traduzca en resultados, con áreas alineadas hacia los mismos objetivos.",
    skills: ["Convertir la estrategia en objetivos accionables", "Hacer seguimiento y rendir cuentas", "Ver la organización como un sistema conectado"],
    topics: ["Agile Coaching", "Planificación y Ejecución Estratégica", "Accountability en la gestión de objetivos", "Pensamiento Sistémico"],
  },
  {
    id: "liderazgo",
    title: "Liderazgo Ágil",
    result: "Líderes que movilizan a sus equipos, delegan con confianza y deciden con criterio.",
    skills: ["Delegar y motivar sin microgestionar", "Facilitar conversaciones que llegan a acuerdos", "Analizar antes de decidir"],
    topics: ["Liderazgo con Management 3.0", "Pensamiento Crítico", "Facilitación con Estructuras Liberadoras y Herramientas Digitales", "Power Skills"],
  },
  {
    id: "cultura",
    title: "Cultura Organizacional",
    result: "Una cultura que impulsa el cambio en lugar de frenarlo, donde las personas se animan a proponer.",
    skills: ["Acompañar a las personas en el cambio", "Crear espacios seguros para opinar y aprender del error", "Convertir los valores en comportamientos diarios"],
    topics: ["Gestión del Cambio", "Transformación Cultural", "Seguridad Psicológica", "Felicidad Organizacional", "Transformación ágil"],
  },
  {
    id: "ia",
    title: "IA para líderes y equipos",
    result: "Líderes y equipos que usan la IA en su trabajo diario, ganando tiempo sin perder criterio.",
    skills: ["Identificar dónde la IA aporta valor", "Pedirle resultados útiles con buenas instrucciones", "Revisar sus respuestas y cuidar los datos"],
    // Temas borrador: confirmar antes de publicar
    topics: ["IA generativa explicada para líderes", "IA en planificación y toma de decisiones", "Asistentes de IA en el trabajo del equipo", "Cómo escribir buenas instrucciones (prompts)", "Uso responsable de datos y criterio humano"],
  },
];

export const COMPANY_SERVICES = [
  {
    title: "Entrenamientos para Empresas",
    modality: "Virtual / Presencial",
    text: "Programas a medida para desarrollar competencias ágiles y de liderazgo en tu organización.",
  },
  {
    title: "Consultorías",
    modality: "Virtual / Presencial",
    text: "Diagnóstico y diseño de estrategias de transformación ágil y cultural de principio a fin.",
  },
  {
    title: "Coaching de Equipos",
    modality: "Virtual / Presencial",
    text: "Fortalecimiento del desempeño colectivo, la confianza y la seguridad psicológica.",
  },
  {
    title: "Mentorías Grupales",
    modality: "Virtual / Presencial",
    text: "Acompañamiento colaborativo para equipos que buscan acelerar su curva de aprendizaje.",
  },
];

export const PROFESSIONAL_SERVICES = [
  {
    title: "Workshops",
    modality: "Virtual",
    text: "Formación abierta con certificaciones de Management 3.0 y Certiprof para profesionales independientes.",
  },
  {
    title: "Mentorías Individuales",
    modality: "Virtual / Presencial",
    text: "Sesiones personalizadas de desarrollo profesional con foco en objetivos concretos.",
  },
  {
    title: "Coaching Ejecutivo",
    modality: "Virtual / Presencial",
    text: "Acompañamiento uno a uno para líderes y gerentes que quieren decidir con más claridad y potenciar su liderazgo.",
  },
];

/** Certificación off-line, sin fechas: la persona avanza a su ritmo. */
export const AT_YOUR_PACE = "Certifícate a tu Ritmo (off-line)";

export const INTERESTS: Record<Audience, string[]> = {
  empresa: [...COMPANY_SERVICES.map((s) => s.title), "Aún no lo sé"],
  profesional: [...PROFESSIONAL_SERVICES.map((s) => s.title), AT_YOUR_PACE, "Aún no lo sé"],
};

type TitleText = [title: string, text: string];

export type CertificationInfo = {
  name: string;
  badge: string;
  summary: string;
  outcomes: string[];
  /** Borrador: validar antes de publicar. */
  forWho: string[];
  reasons: TitleText[];
  modules: { title: string; topics: string[] }[];
  exam: [value: string, label: string][];
  highlights: TitleText[];
  steps: TitleText[];
};

// Tomado de nextidealab.com/certificacionkaizen (sin precios)
export const KAIZEN_CIP: CertificationInfo = {
  name: "Kaizen Continuous Improvement Professional",
  badge: "/images/partners/kaizen-cip-800.png",
  summary: "Conviértete en un líder capaz de diseñar, gestionar y escalar la mejora continua en cualquier organización.",
  outcomes: [
    "Implementar un sistema de mejora continua con Kaizen desde cero",
    "Liderar proyectos de mejora de procesos con herramientas probadas",
    "Elevar la productividad y calidad de tu equipo con métodos Lean",
    "Resolver problemas complejos con herramientas eficientes",
    "Facilitar equipos de mejora continua",
    "Fomentar una cultura de excelencia operativa",
  ],
  forWho: ["Líderes de procesos y de mejora continua", "Jefes de equipo que buscan resultados sostenibles"],
  reasons: [
    ["Las empresas buscan líderes que mejoren procesos desde el día uno", "Ya no basta con hacer bien tu trabajo: se necesitan personas que resuelvan problemas, eliminen desperdicios y eleven la productividad."],
    ["Dominarás herramientas prácticas que generan impacto real", "Aprenderás a aplicar herramientas que usan las empresas más exitosas del mundo."],
    ["Certificarte te abre puertas y te diferencia", "Mientras la mayoría gestiona equipos por intuición, tú estarás certificado en una metodología reconocida globalmente por su impacto en resultados."],
  ],
  modules: [
    { title: "Filosofía y mentalidad", topics: ["Introducción a Kaizen", "Historia del concepto de Kaizen", "Gestión de Calidad Total (TQM)", "Just in Time", "Principios del Toyota Way"] },
    { title: "Análisis y resolución de problemas", topics: ["Estándares y disciplina como base del aprendizaje", "Innovación incremental vs. disruptiva", "Gestión de desperdicios", "Herramientas de análisis", "Trabajo en equipo y círculos de calidad", "Análisis de variabilidad"] },
    { title: "Mejora continua", topics: ["Prácticas del Gemba Walk", "Ciclo PDCA", "Los 5 porqués de Toyota"] },
    { title: "Liderazgo y desarrollo de equipos", topics: ["El papel de la dirección en la mejora continua", "Coaching Kata", "Liderazgo con el ejemplo", "El aprendizaje como base de Kaizen", "Alineamiento estratégico y Kaizen"] },
    { title: "Cultura organizacional", topics: ["Aprendizaje del error como cultura de equipo", "Respeto por las personas como base de la confianza", "Reglas culturales de Kaizen"] },
  ],
  exam: [
    ["40", "preguntas para marcar"],
    ["80%", "para aprobar"],
    ["60", "minutos para rendirlo"],
    ["2", "intentos"],
  ],
  highlights: [
    ["Certificación internacional", "Soportada en la plataforma de Certiprof, certificadora reconocida internacionalmente."],
    ["Estudia a tu ritmo", "Tú decides cuándo y desde dónde aprender. Revisa el contenido las veces que necesites y practica sin presiones de tiempo."],
    ["100% aplicable", "Kaizen se adapta a empresas de cualquier tamaño, industria o nivel de madurez."],
  ],
  steps: [
    ["Contáctanos y realiza el pago", "Por PayPal (nacional e internacional) o transferencia bancaria (nacional)."],
    ["Envía tu comprobante", "Manda la captura del pago a administracion@nextidealab.com.pe."],
    ["Recibe tus accesos", "En 24 horas te confirmamos el pago y te damos acceso al material oficial y al examen."],
  ],
};

export type Course = {
  slug: string;
  title: string;
  modality: string;
  dates: string;
  /** Último día (AAAA-MM-DD). Al pasar, la web muestra "Nueva fecha por confirmar". */
  endDate: string;
  schedule: string;
  duration: string;
  summary: string;
  forWho: string[];
  outcomes: string[];
  /** Insignia oficial de Management 3.0 (public/images/partners/<badge>.png). */
  badge?: string;
};

const EVENING = "7pm a 10pm (Perú · Ecuador · Colombia)";
const LIVE = "horas online en vivo ·";

// Fechas y horarios (hora de Perú) de management30.com/facilitators/brando-maco/: actualizar en cada edición.
// TEXTOS (summary, forWho, outcomes): borrador, validar antes de publicar.
export const COURSES: Course[] = [
  {
    slug: "agile-change-leadership",
    badge: "m30-change",
    title: "Agile Change Leadership",
    modality: "Workshop Online",
    dates: "Del 4 al 15 de mayo, 2027",
    endDate: "2027-05-15",
    schedule: EVENING,
    duration: `9 ${LIVE} Martes 4, jueves 13 y sábado 15`,
    summary: "Lidera procesos de cambio con un enfoque ágil e involucrando a las personas.",
    forWho: ["Líderes que impulsan una transformación", "Equipos de Talento Humano", "Agentes de cambio y coaches"],
    outcomes: ["Entender cómo reaccionan las personas ante el cambio", "Planificar el cambio en pasos pequeños y medibles", "Sumar aliados y manejar la resistencia"],
  },
  {
    slug: "liderazgo-agil-con-ia",
    badge: "m30-workshop",
    title: "Liderazgo Ágil con IA",
    modality: "Workshop Online",
    dates: "16 de enero, 2027",
    endDate: "2027-01-16",
    schedule: "9am a 10am (Perú · Ecuador · Colombia)",
    duration: "1 hora online en vivo",
    summary: "Un primer contacto práctico con la Inteligencia Artificial aplicada al liderazgo de equipos.",
    forWho: ["Jefes y líderes de equipo", "Profesionales que quieren empezar con IA"],
    outcomes: ["Reconocer en qué tareas de liderazgo ayuda la IA", "Probar usos concretos para tu día a día", "Definir tu siguiente paso"],
  },
  {
    slug: "agile-co-creation-leadership",
    badge: "m30-co-creation",
    title: "Agile Co-Creation Leadership",
    modality: "Workshop Online",
    dates: "Del 8 al 12 de junio, 2027",
    endDate: "2027-06-12",
    schedule: EVENING,
    duration: `9 ${LIVE} Martes 8, jueves 10 y sábado 12`,
    summary: "Aprende a construir soluciones con tu equipo en lugar de imponerlas.",
    forWho: ["Líderes de equipos y proyectos", "Facilitadores y coaches"],
    outcomes: ["Diseñar conversaciones donde todos aportan", "Usar técnicas de facilitación colaborativa", "Convertir ideas en acuerdos y acciones"],
  },
  {
    slug: "management-3-0-foundation",
    badge: "m30-foundation",
    title: "Management 3.0 Foundation",
    modality: "Workshop Online",
    dates: "Del 9 al 20 de febrero, 2027",
    endDate: "2027-02-20",
    schedule: EVENING,
    duration: `18 ${LIVE} Días 9, 11, 13, 15, 18 y 20`,
    summary: "Workshop oficial de Management 3.0: una forma de liderar en la que las personas son lo más importante.",
    forWho: ["Gerentes y jefes", "Líderes de equipos ágiles", "Profesionales que pronto liderarán"],
    outcomes: ["Motivar y comprometer a tu equipo", "Delegar con claridad", "Aplicar prácticas de gestión en tu trabajo real"],
  },
  {
    slug: "agile-team-leadership",
    badge: "m30-team",
    title: "Agile Team Leadership",
    modality: "Workshop Online",
    dates: "Del 13 al 17 de abril, 2027",
    endDate: "2027-04-17",
    schedule: EVENING,
    duration: `9 ${LIVE} Martes 13, jueves 15 y sábado 17`,
    summary: "Herramientas para liderar equipos ágiles que entregan valor de forma constante.",
    forWho: ["Líderes de equipo", "Scrum Masters y coordinadores de proyecto"],
    outcomes: ["Crear acuerdos de trabajo y confianza", "Ordenar y visualizar el trabajo del equipo", "Mejorar de forma continua"],
  },
  {
    slug: "agile-people-leadership",
    badge: "m30-people",
    title: "Agile People Leadership",
    modality: "Workshop Online",
    dates: "Del 9 al 13 de marzo, 2027",
    endDate: "2027-03-13",
    schedule: EVENING,
    duration: `9 ${LIVE} Martes 9, jueves 11 y sábado 13`,
    summary: "Desarrolla personas y cultura con prácticas ágiles de liderazgo y talento.",
    forWho: ["Profesionales de Talento Humano", "Líderes con personas a cargo"],
    outcomes: ["Acompañar el desarrollo de cada persona", "Dar y recibir retroalimentación útil", "Fortalecer la seguridad psicológica"],
  },
];

export const isPast = (course: Course) => new Date(`${course.endDate}T23:59:59-05:00`).getTime() < Date.now();

/** Dicta todas las certificaciones. */
export const TRAINER = { name: "Brando Maco", role: "Lean Agile Coach Senior · Trainer", url: "https://brandomaco.com/", photo: "/images/brando-maco.jpg" };

/** Próximas certificaciones de Certiprof: aún sin fechas. Descripciones resumidas de certiprof.com (dic. 2026). */
export const CERTIFICATIONS = [
  { name: "Scrum Master Professional", badge: "cp-smpc", text: "Facilita los eventos Scrum, elimina impedimentos y guía a tu equipo y a la organización." },
  { name: "Agile HR Professional", badge: "cp-ahrpc", text: "Aplica prácticas ágiles en recursos humanos, con las personas al centro del talento y el desempeño." },
  { name: "Agile Leader Professional", badge: "cp-alpc", text: "Lidera el cambio con mentalidad ágil, da autonomía a tus equipos y gestiona de forma adaptativa." },
  { name: "Product Owner Professional", badge: "cp-spopc", text: "Gestiona el Product Backlog, maximiza el valor del producto y trabaja con los interesados." },
  { name: "Agile Coach Professional", badge: "cp-acpc", text: "Acompaña a equipos y organizaciones en su transformación ágil con coaching y facilitación." },
];

const PERU = { country: "Perú", flag: "flag-peru.png" };
const COLOMBIA = { country: "Colombia", flag: "flag-colombia.svg" };
const MEXICO = { country: "México", flag: "flag-mexico.png" };

/** Testimonios reales entregados por Next Idea Lab (dic. 2026). Texto tal como lo escribió cada persona. */
export const TESTIMONIALS: { quote: string; name: string; country: string; flag: string }[] = [
  { quote: "La mejor inversión del año … Brando un maravilloso facilitador y coach, qué gran viaje de aprendizaje.", name: "Roxana Quintanilla Gamboa", ...PERU },
  { quote: "Las experiencias de Brando nos ayudan a visualizar cómo aplicar M3.0 … esperando los siguientes cursos.", name: "Gabriel Fernandez Montaño", ...COLOMBIA },
  { quote: "El curso estuvo excelente, grandes sesiones, buenas herramientas … solo gratitud para Brando.", name: "Jose Carlos Castro Rodriguez", ...MEXICO },
  { quote: "El curso me encantó, mejor imposible. Brando lo hizo posible, uno de los mejores entrenamientos del año.", name: "Maria Jose Ramirez Turpo", ...PERU },
  { quote: "Todo estuvo de lujo, las herramientas, los canvas, los tableros en Mural … mi agradecimiento con Brando, el mejor.", name: "Mario Ronaldo Cavero Ruiz", ...MEXICO },
  { quote: "Cada sesión siempre tuvo algo nuevo … aprendiendo mucho de facilitación también con Brando.", name: "Patricia Yesica Martinez Saravia", ...COLOMBIA },
];

/** Agrega SOLO casos reales y autorizados. Con la lista vacía la sección no aparece. */
export const CASES: { company: string; challenge: string; solution: string; result: string }[] = [];

export const COMPANY_FAQ = [
  { q: "¿Cuánto cuesta un programa?", a: "Depende del reto, el número de participantes y el formato. Por eso preparamos una propuesta a medida para tu organización." },
  { q: "¿Es virtual o presencial?", a: "Ofrecemos nuestros servicios para empresas en formato virtual o presencial." },
  { q: "¿Qué necesito para pedir una propuesta?", a: "Contarnos tu reto, a quiénes va dirigido y en qué plazo quieres empezar. Con eso coordinamos una conversación." },
  { q: "¿Incluyen Inteligencia Artificial?", a: "Sí. Nuestros entrenamientos incorporan la aplicación práctica de herramientas de Inteligencia Artificial." },
];

export const PROFESSIONAL_FAQ = [
  { q: "¿Cómo me inscribo?", a: "Déjanos tus datos en el formulario indicando la certificación. Te enviaremos los detalles y los pasos para inscribirte." },
  { q: "¿En qué horario son?", a: "Los workshops son en línea y en vivo, y cada uno indica sus fechas y horario para Perú, Ecuador y Colombia." },
  { q: "¿Quién dicta las certificaciones?", a: "Todas las dicta Brando Maco, Lean Agile Coach Senior y trainer de Next Idea Lab." },
  { q: "¿Entregan certificado?", a: "Sí. Recibes el certificado con el mismo nombre de la certificación que tomas, de Management 3.0 (workshops oficiales) o de Certiprof (somos partner)." },
  { q: "¿Ofrecen acompañamiento individual?", a: "Sí, con mentorías individuales enfocadas en tus objetivos." },
];
