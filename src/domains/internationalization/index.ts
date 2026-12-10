export const SUPPORTED_LOCALES = ["pt", "es", "en"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/**
 * Launch market: Paraguay. Public UI uses Spanish.
 * Catalogs for pt/en remain available for a future locale switch.
 */
export const DEFAULT_LOCALE: Locale = "es";

const foundationMessages = {
  pt: {
    eyebrow: "Autoconhecimento",
    title: "Numerologia",
    description: "Plataforma de autoconhecimento baseada em numerologia pitagórica.",
    status: "Base técnica inicial. Nenhuma fórmula de cálculo foi aprovada ainda.",
    productsHeading: "Produtos previstos",
    integralMap: "Mapa Numerológico Integral",
    integralMapDetail: "Compra única, com relatório aprofundado.",
    cycles: "Ciclos",
    cyclesDetail: "Acompanhamento trimestral.",
    notebook: "Caderno de Integração",
    notebookDetail: "Módulo privado e permanente do usuário.",
    languages: "Português, espanhol e inglês",
    currencies: "BRL, PYG e USD",
  },
  es: {
    eyebrow: "Autoconocimiento",
    title: "Numerología",
    description: "Plataforma de autoconocimiento basada en numerología pitagórica.",
    status: "Base técnica inicial. Ninguna fórmula de cálculo fue aprobada todavía.",
    productsHeading: "Productos previstos",
    integralMap: "Mapa Numerológico Integral",
    integralMapDetail: "Compra única, con informe profundo.",
    cycles: "Ciclos",
    cyclesDetail: "Acompañamiento trimestral.",
    notebook: "Cuaderno de Integración",
    notebookDetail: "Módulo privado y permanente de la persona usuaria.",
    languages: "Portugués, español e inglés",
    currencies: "BRL, PYG y USD",
  },
  en: {
    eyebrow: "Self-knowledge",
    title: "Numerology",
    description: "A self-knowledge platform based on Pythagorean numerology.",
    status: "Initial technical foundation. No calculation formula has been approved yet.",
    productsHeading: "Planned products",
    integralMap: "Integral Numerological Map",
    integralMapDetail: "One-time purchase, with an in-depth report.",
    cycles: "Cycles",
    cyclesDetail: "Quarterly follow-up.",
    notebook: "Integration Notebook",
    notebookDetail: "A private, permanent module for the user.",
    languages: "Portuguese, Spanish, and English",
    currencies: "BRL, PYG, and USD",
  },
} as const;

const portuguese = {
  shell: {
    skip: "Ir para o conteúdo",
  },
  navigation: {
    home: "Início",
    map: "Meu Mapa",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    label: "Navegação principal",
  },
  footer: {
    note: "Interface do primeiro lançamento. Os espaços numéricos permanecem abertos enquanto o cálculo não estiver autorizado.",
    languagesLabel: "Idiomas",
    currenciesLabel: "Moedas",
  },
  homePage: {
    eyebrow: "Autoconhecimento",
    title: "Um olhar mais profundo sobre quem você é.",
    lead: "Descubra os números associados ao seu nome e à sua data de nascimento e explore suas características, potenciais e desafios.",
    cta: "Ver amostra gratuita",
    indicatorsHeading: "Sete indicadores",
    indicatorsIntro:
      "A leitura reúne sete indicadores do nome e da data de nascimento. Cada um terá número e texto próprios quando houver resultado autorizado e texto publicado.",
    proposalHeading: "A proposta",
    proposal:
      "O mapa parte do nome completo de nascimento e da data de nascimento. Nesta etapa você vê uma amostra gratuita da estrutura do relatório. Os números reais aguardam autorização metodológica.",
  },
  indicators: {
    expression: {
      name: "Expressão",
      summary: "Os talentos e capacidades que o nome completo sugere para o caminho.",
    },
    soul: {
      name: "Alma",
      summary: "O que move por dentro: desejos, motivações e anseios mais profundos.",
    },
    personality: {
      name: "Personalidade",
      summary: "Como os outros te percebem e a imagem que projetas no dia a dia.",
    },
    "life-path": {
      name: "Caminho de Vida",
      summary: "O fio condutor da vida: orientação, aprendizagem e sentido de conjunto.",
    },
    "life-cycles": {
      name: "Ciclos de Vida",
      summary: "Três etapas longas da vida, com momentos de mudança marcados pela idade.",
    },
    pinnacles: {
      name: "Pináculos",
      summary: "Quatro fases de oportunidade e crescimento ao longo dos anos.",
    },
    challenges: {
      name: "Desafios",
      summary: "Quatro temas de aprendizagem; o terceiro destaca-se como o desafio principal.",
    },
  },
  sections: {
    introduction: "Introdução",
    interpretation: "Interpretação",
    traits: "Características e potenciais",
    attention: "Pontos de atenção",
    development: "Desenvolvimento e aprendizado",
    pendingTitle: "Conteúdo pendente",
    pendingBody:
      "Este trecho ainda não está publicado no catálogo. A tela não preenche o espaço com um texto provisório.",
  },
  birth: {
    title: "Dados de nascimento",
    lead: "Informe o nome completo de nascimento e a data. O que você escrever fica apenas nesta visita, no navegador, e não é gravado como análise.",
    nameLabel: "Nome completo de nascimento",
    nameHint:
      "Escreva o nome com os sobrenomes, como você quer apresentá-lo nesta etapa. A tela não altera letras, não remove acentos e não calcula. Se o texto contiver Y ou y, a etapa seguinte pede a classe de cada ocorrência.",
    dateLabel: "Data de nascimento",
    dateHint:
      "Use a data do registro. Esta tela só verifica se a data existe no calendário. A aceitação metodológica fica para o motor.",
    submit: "Continuar",
    nameError: "Escreva o nome completo de nascimento.",
    dateError: "Informe uma data de calendário válida.",
  },
  y: {
    title: "Confirmação do Y",
    lead: "Cada Y precisa da sua confirmação. A classe segue a pronúncia desse Y no nome e pode ser diferente em cada ocorrência. A tela não escolhe a classe e não infere a pronúncia.",
    occurrence: "Ocorrência",
    position: "Posição no texto",
    contextLabel: "Contexto no nome",
    vowel: "Vogal",
    consonant: "Consoante",
    choiceLegend: "Classe desta ocorrência",
    required: "Confirme se este Y funciona como vogal ou como consoante.",
    submit: "Confirmar e ver a amostra",
    notApplicableTitle: "Esta etapa não se aplica",
    notApplicableBody:
      "O nome informado não contém a letra Y nem a letra y. A confirmação individual só aparece quando há pelo menos uma ocorrência.",
    continue: "Ver a amostra gratuita",
    noNameTitle: "Nome ainda não informado",
    noNameBody: "Informe o nome de nascimento para verificar se existe algum Y a confirmar.",
    backToForm: "Informar os dados",
    nameLabel: "Nome informado",
  },
  map: {
    title: "Meu Mapa",
    lead: "Visão geral dos sete indicadores.",
    nameLabel: "Nome",
    dateLabel: "Data de nascimento",
    analysisLabel: "Identificação da análise",
    analysisPending: "Pendente. A versão da análise ainda não foi definida.",
    noDraftTitle: "Mapa ainda sem dados de nascimento",
    noDraftBody:
      "Os cartões mostram a estrutura da leitura. Os números permanecem pendentes. Nenhum valor de demonstração é tratado como resultado.",
    editData: "Alterar dados de nascimento",
    create: "Criar meu mapa",
    open: "Abrir",
    pendingNumber: "Pendente",
    sessionNote: "Dados desta visita. Não são uma análise gravada.",
  },
  demonstration: {
    title: "Demonstração de interface",
    body: "Estes espaços ilustram a organização da leitura. Não são uma análise real, não usam o motor e não contornam o gate metodológico.",
  },
  sample: {
    title: "Amostra gratuita",
    loading: "Preparando a amostra…",
    missingTitle: "Informe seus dados para ver a amostra",
    missingBody:
      "A amostra gratuita usa o nome e a data desta visita. Os números exibidos são de demonstração enquanto o cálculo real não estiver autorizado.",
    createLabel: "Informar os dados",
    editLabel: "Alterar dados de nascimento",
    demoBadge: "Demonstração",
    nameLabel: "Nome",
    dateLabel: "Data de nascimento",
    overviewHeading: "Visão geral",
    freeChapterHeading: "Capítulo gratuito — Expressão",
    lockedHeading: "Capítulos do mapa completo",
    lockedBadge: "Bloqueado",
    preparing: "Conteúdo em preparação.",
    previewLabel: "Prévia",
    openChapter: "Ver capítulo",
    waitlistEmail: "Seu e-mail",
    waitlistSubmit: "Quero ser avisado",
    waitlistSuccess:
      "Registramos seu interesse nesta sessão. Avisaremos quando o mapa completo estiver disponível.",
    waitlistDuplicate: "Este e-mail já está na lista de interessados desta sessão.",
    waitlistInvalid: "Informe um e-mail válido.",
    blockersHeading: "Autorizações ainda necessárias para resultados reais",
  },
  lifeCycles: {
    orderLabel: "Os três ciclos",
    first: "Primeiro",
    second: "Segundo",
    third: "Terceiro",
    firstDetail: "Mês",
    secondDetail: "Dia",
    thirdDetail: "Ano",
    milestones: "Marcos de idade",
    noCurrent:
      "Nenhum ciclo vigente é selecionado. A data de consulta não é pedida para essa escolha.",
    pendingAge: "Idade pendente",
  },
  pinnacles: {
    orderLabel: "Os quatro pináculos",
    first: "Primeiro",
    second: "Segundo",
    third: "Terceiro",
    fourth: "Quarto",
    milestones: "Marcos de idade",
    noCurrent: "Nenhum pináculo vigente é selecionado.",
  },
  challenges: {
    orderLabel: "Os quatro desafios",
    first: "Primeiro",
    second: "Segundo",
    fourth: "Quarto",
    principal: "Principal",
    bandsTitle: "Referências interpretativas",
    band1: "Do nascimento até aproximadamente 30–35 anos",
    band2: "Aproximadamente dos 30–35 até os 55–60 anos",
    band3: "Do nascimento até o fim da vida",
    band4: "Tende a ganhar maior expressão a partir de aproximadamente 55–60 anos",
    note: "As faixas etárias apresentadas são referências aproximadas baseadas na metodologia numerológica adotada. Elas ajudam a contextualizar os possíveis períodos de maior expressão dos desafios, mas não representam limites rígidos ou transições obrigatórias. Cada pessoa vivencia esses aprendizados de maneira particular, e diferentes desafios podem se manifestar simultaneamente ao longo da vida.",
    noCurrent:
      "Nenhum desafio vigente é selecionado. As faixas são referências interpretativas e não escolhem um resultado.",
  },
  states: {
    loading: "Preparando a página",
    errorTitle: "Não foi possível abrir esta página",
    errorBody: "A leitura visual encontrou um erro. Você pode tentar de novo ou voltar ao início.",
    retry: "Tentar de novo",
    home: "Ir para o início",
    notFoundTitle: "Página não encontrada",
    notFoundBody: "Este caminho não faz parte da interface atual.",
  },
} as const;

type CopyShape<T> = {
  [K in keyof T]: T[K] extends string ? string : CopyShape<T[K]>;
};

const spanish = {
  shell: {
    skip: "Ir al contenido",
  },
  navigation: {
    home: "Inicio",
    map: "Mi mapa",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    label: "Navegación principal",
  },
  footer: {
    note: "Interfaz del primer lanzamiento. Los espacios numéricos siguen abiertos mientras el cálculo no esté autorizado.",
    languagesLabel: "Idiomas",
    currenciesLabel: "Monedas",
  },
  homePage: {
    eyebrow: "Autoconocimiento",
    title: "Una mirada más profunda sobre quién eres.",
    lead: "Descubre los números asociados a tu nombre y a tu fecha de nacimiento y explora tus características, potenciales y desafíos.",
    cta: "Ver muestra gratuita",
    indicatorsHeading: "Siete indicadores",
    indicatorsIntro:
      "La lectura reúne siete indicadores del nombre y de la fecha de nacimiento. Cada uno tendrá número y texto propios cuando haya un resultado autorizado y un texto publicado.",
    proposalHeading: "La propuesta",
    proposal:
      "El mapa parte de tu nombre completo de nacimiento y de tu fecha de nacimiento. Aquí organizamos la lectura y guardamos lo que informás solo durante esta visita. Los números personales llegan cuando el cálculo esté autorizado.",
  },
  indicators: {
    expression: {
      name: "Expresión",
      summary: "Los talentos y capacidades que tu nombre completo sugiere para el camino.",
    },
    soul: {
      name: "Alma",
      summary: "Lo que te mueve por dentro: deseos, motivaciones y anhelos más profundos.",
    },
    personality: {
      name: "Personalidad",
      summary: "Cómo te perciben los demás y la imagen que proyectás en el día a día.",
    },
    "life-path": {
      name: "Camino de Vida",
      summary: "El hilo conductor de tu vida: orientación, aprendizaje y sentido de conjunto.",
    },
    "life-cycles": {
      name: "Ciclos de Vida",
      summary: "Tres etapas largas de la vida, con momentos de cambio marcados por la edad.",
    },
    pinnacles: {
      name: "Pináculos",
      summary: "Cuatro fases de oportunidad y crecimiento a lo largo de los años.",
    },
    challenges: {
      name: "Desafíos",
      summary: "Cuatro temas de aprendizaje; el tercero se destaca como el desafío principal.",
    },
  },
  sections: {
    introduction: "Introducción",
    interpretation: "Interpretación",
    traits: "Características y potenciales",
    attention: "Puntos de atención",
    development: "Desarrollo y aprendizaje",
    pendingTitle: "Contenido pendiente",
    pendingBody:
      "Este tramo todavía no está publicado en el catálogo. La pantalla no llena el espacio con un texto provisional.",
  },
  birth: {
    title: "Datos de nacimiento",
    lead: "Informa el nombre completo de nacimiento y la fecha. Lo que escribas queda solo en esta visita, en el navegador, y no se guarda como análisis.",
    nameLabel: "Nombre completo de nacimiento",
    nameHint:
      "Escribe el nombre con los apellidos, tal como quieres presentarlo en esta etapa. La pantalla no altera letras, no quita acentos y no calcula. Si el texto contiene Y o y, la etapa siguiente pide la clase de cada aparición.",
    dateLabel: "Fecha de nacimiento",
    dateHint:
      "Usa la fecha del registro. Esta pantalla solo comprueba si la fecha existe en el calendario. La aceptación metodológica queda para el motor.",
    submit: "Continuar",
    nameError: "Escribe el nombre completo de nacimiento.",
    dateError: "Informa una fecha de calendario válida.",
  },
  y: {
    title: "Confirmación de la Y",
    lead: "Cada Y necesita tu confirmación. La clase sigue la pronunciación de esa Y en el nombre y puede ser distinta en cada aparición. La pantalla no elige la clase ni infiere la pronunciación.",
    occurrence: "Aparición",
    position: "Posición en el texto",
    contextLabel: "Contexto en el nombre",
    vowel: "Vocal",
    consonant: "Consonante",
    choiceLegend: "Clase de esta aparición",
    required: "Confirma si esta Y funciona como vocal o como consonante.",
    submit: "Confirmar y ver la muestra",
    notApplicableTitle: "Esta etapa no se aplica",
    notApplicableBody:
      "El nombre informado no contiene la letra Y ni la letra y. La confirmación individual solo aparece cuando hay al menos una aparición.",
    continue: "Ver la muestra gratuita",
    noNameTitle: "Nombre aún no informado",
    noNameBody: "Informa el nombre de nacimiento para comprobar si hay alguna Y que confirmar.",
    backToForm: "Informar los datos",
    nameLabel: "Nombre informado",
  },
  map: {
    title: "Mi mapa",
    lead: "Visión general de los siete indicadores.",
    nameLabel: "Nombre",
    dateLabel: "Fecha de nacimiento",
    analysisLabel: "Identificación del análisis",
    analysisPending: "Pendiente. La versión del análisis todavía no fue definida.",
    noDraftTitle: "Mapa aún sin datos de nacimiento",
    noDraftBody:
      "Las tarjetas muestran la estructura de la lectura. Los números siguen pendientes. Ningún valor de demostración se trata como resultado.",
    editData: "Cambiar datos de nacimiento",
    create: "Crear mi mapa",
    open: "Abrir",
    pendingNumber: "Pendiente",
    sessionNote: "Datos de esta visita. No son un análisis guardado.",
  },
  demonstration: {
    title: "Demostración de interfaz",
    body: "Estos espacios ilustran la organización de la lectura. No son un análisis real, no usan el motor y no eluden el gate metodológico.",
  },
  sample: {
    title: "Muestra gratuita",
    loading: "Preparando la muestra…",
    missingTitle: "Informa tus datos para ver la muestra",
    missingBody:
      "La muestra gratuita usa el nombre y la fecha de esta visita. Los números mostrados son de demostración mientras el cálculo real no esté autorizado.",
    createLabel: "Informar los datos",
    editLabel: "Cambiar datos de nacimiento",
    demoBadge: "Demostración",
    nameLabel: "Nombre",
    dateLabel: "Fecha de nacimiento",
    overviewHeading: "Visión general",
    freeChapterHeading: "Capítulo gratuito — Expresión",
    lockedHeading: "Capítulos del mapa completo",
    lockedBadge: "Bloqueado",
    preparing: "Contenido en preparación.",
    previewLabel: "Vista previa",
    openChapter: "Ver capítulo",
    waitlistEmail: "Tu correo",
    waitlistSubmit: "Quiero que me avisen",
    waitlistSuccess:
      "Registramos tu interés en esta sesión. Te avisaremos cuando el mapa completo esté disponible.",
    waitlistDuplicate: "Este correo ya está en la lista de interesados de esta sesión.",
    waitlistInvalid: "Informa un correo válido.",
    blockersHeading: "Autorizaciones aún necesarias para resultados reales",
  },
  lifeCycles: {
    orderLabel: "Los tres ciclos",
    first: "Primero",
    second: "Segundo",
    third: "Tercero",
    firstDetail: "Mes",
    secondDetail: "Día",
    thirdDetail: "Año",
    milestones: "Hitos de edad",
    noCurrent:
      "No se selecciona ningún ciclo vigente. No se pide la fecha de consulta para esa elección.",
    pendingAge: "Edad pendiente",
  },
  pinnacles: {
    orderLabel: "Los cuatro pináculos",
    first: "Primero",
    second: "Segundo",
    third: "Tercero",
    fourth: "Cuarto",
    milestones: "Hitos de edad",
    noCurrent: "No se selecciona ningún pináculo vigente.",
  },
  challenges: {
    orderLabel: "Los cuatro desafíos",
    first: "Primero",
    second: "Segundo",
    fourth: "Cuarto",
    principal: "Principal",
    bandsTitle: "Referencias interpretativas",
    band1: "Desde el nacimiento hasta aproximadamente los 30–35 años",
    band2: "Aproximadamente de los 30–35 hasta los 55–60 años",
    band3: "Desde el nacimiento hasta el fin de la vida",
    band4: "Tiende a ganar mayor expresión a partir de aproximadamente los 55–60 años",
    note: "Los rangos de edad presentados son referencias aproximadas basadas en la metodología numerológica adoptada. Ayudan a contextualizar los posibles períodos de mayor expresión de los desafíos, pero no representan límites rígidos ni transiciones obligatorias. Cada persona vive esos aprendizajes de manera particular, y diferentes desafíos pueden manifestarse al mismo tiempo a lo largo de la vida.",
    noCurrent:
      "No se selecciona ningún desafío vigente. Las franjas son referencias interpretativas y no eligen un resultado.",
  },
  states: {
    loading: "Preparando la página",
    errorTitle: "No fue posible abrir esta página",
    errorBody: "La lectura visual encontró un error. Puedes intentarlo de nuevo o volver al inicio.",
    retry: "Intentar de nuevo",
    home: "Ir al inicio",
    notFoundTitle: "Página no encontrada",
    notFoundBody: "Este camino no forma parte de la interfaz actual.",
  },
} satisfies CopyShape<typeof portuguese>;

const english = {
  shell: {
    skip: "Skip to content",
  },
  navigation: {
    home: "Home",
    map: "My Map",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    label: "Main navigation",
  },
  footer: {
    note: "Interface for the first release. Numeric spaces stay open until calculation is authorized.",
    languagesLabel: "Languages",
    currenciesLabel: "Currencies",
  },
  homePage: {
    eyebrow: "Self-knowledge",
    title: "A deeper look at who you are.",
    lead: "Discover the numbers associated with your name and your date of birth, and explore your characteristics, potentials, and challenges.",
    cta: "View free sample",
    indicatorsHeading: "Seven indicators",
    indicatorsIntro:
      "The reading brings together seven indicators from the name and the date of birth. Each one will have its own number and text when an authorized result and a published text exist.",
    proposalHeading: "The proposal",
    proposal:
      "The map starts from the full birth name and the date of birth. This interface organizes the reading, keeps what you enter during this visit, and leaves validation, calculation, and the audit trail to the engine. Nothing on this screen produces a number.",
  },
  indicators: {
    expression: {
      name: "Expression",
      summary: "The talents and capacities your full name suggests for the path ahead.",
    },
    soul: {
      name: "Soul",
      summary: "What moves you inwardly: deeper desires, motivations, and longings.",
    },
    personality: {
      name: "Personality",
      summary: "How others perceive you and the image you project day to day.",
    },
    "life-path": {
      name: "Life Path",
      summary: "The through-line of your life: orientation, learning, and overall sense.",
    },
    "life-cycles": {
      name: "Life Cycles",
      summary: "Three long life stages, with age-marked moments of change.",
    },
    pinnacles: {
      name: "Pinnacles",
      summary: "Four phases of opportunity and growth across the years.",
    },
    challenges: {
      name: "Challenges",
      summary: "Four learning themes; the third stands out as the principal challenge.",
    },
  },
  sections: {
    introduction: "Introduction",
    interpretation: "Interpretation",
    traits: "Characteristics and potentials",
    attention: "Points of attention",
    development: "Development and learning",
    pendingTitle: "Content pending",
    pendingBody:
      "This passage is not published in the catalog yet. The screen does not fill the space with a provisional text.",
  },
  birth: {
    title: "Birth data",
    lead: "Enter the full birth name and the date. What you write stays only for this visit, in the browser, and is not stored as an analysis.",
    nameLabel: "Full birth name",
    nameHint:
      "Write the name with the surnames, as you want to present it at this step. The screen does not change letters, does not remove accents, and does not calculate. If the text contains Y or y, the next step asks for the class of each occurrence.",
    dateLabel: "Date of birth",
    dateHint:
      "Use the date from the record. This screen only checks that the date exists on the calendar. Methodological acceptance waits for the engine.",
    submit: "Continue",
    nameError: "Write the full birth name.",
    dateError: "Enter a valid calendar date.",
  },
  y: {
    title: "Y confirmation",
    lead: "Each Y needs your confirmation. The class follows the pronunciation of that Y in the name and may differ for each occurrence. The screen does not choose the class and does not infer pronunciation.",
    occurrence: "Occurrence",
    position: "Position in the text",
    contextLabel: "Context in the name",
    vowel: "Vowel",
    consonant: "Consonant",
    choiceLegend: "Class of this occurrence",
    required: "Confirm whether this Y works as a vowel or as a consonant.",
    submit: "Confirm and view the sample",
    notApplicableTitle: "This step does not apply",
    notApplicableBody:
      "The name entered contains neither Y nor y. Individual confirmation appears only when there is at least one occurrence.",
    continue: "View the free sample",
    noNameTitle: "Name not entered yet",
    noNameBody: "Enter the birth name to check whether any Y needs confirmation.",
    backToForm: "Enter the data",
    nameLabel: "Name entered",
  },
  map: {
    title: "My Map",
    lead: "Overview of the seven indicators.",
    nameLabel: "Name",
    dateLabel: "Date of birth",
    analysisLabel: "Analysis identification",
    analysisPending: "Pending. The analysis version has not been defined yet.",
    noDraftTitle: "Map still without birth data",
    noDraftBody:
      "The cards show the structure of the reading. The numbers stay pending. No demonstration value is treated as a result.",
    editData: "Change birth data",
    create: "Create my map",
    open: "Open",
    pendingNumber: "Pending",
    sessionNote: "Data from this visit. This is not a stored analysis.",
  },
  demonstration: {
    title: "Interface demonstration",
    body: "These spaces illustrate how the reading is organized. They are not a real analysis, they do not use the engine, and they do not bypass the methodology gate.",
  },
  sample: {
    title: "Free sample",
    loading: "Preparing the sample…",
    missingTitle: "Enter your details to see the sample",
    missingBody:
      "The free sample uses the name and date from this visit. The numbers shown are demonstration values while live calculation is not authorized.",
    createLabel: "Enter birth data",
    editLabel: "Edit birth data",
    demoBadge: "Demonstration",
    nameLabel: "Name",
    dateLabel: "Date of birth",
    overviewHeading: "Overview",
    freeChapterHeading: "Free chapter — Expression",
    lockedHeading: "Full-map chapters",
    lockedBadge: "Locked",
    preparing: "Content in preparation.",
    previewLabel: "Preview",
    openChapter: "Open chapter",
    waitlistEmail: "Your email",
    waitlistSubmit: "Notify me",
    waitlistSuccess:
      "We recorded your interest for this session. We will notify you when the full map is available.",
    waitlistDuplicate: "This email is already on the interest list for this session.",
    waitlistInvalid: "Enter a valid email.",
    blockersHeading: "Authorizations still required for live results",
  },
  lifeCycles: {
    orderLabel: "The three cycles",
    first: "First",
    second: "Second",
    third: "Third",
    firstDetail: "Month",
    secondDetail: "Day",
    thirdDetail: "Year",
    milestones: "Age markers",
    noCurrent: "No current cycle is selected. A consultation date is not requested for that choice.",
    pendingAge: "Age pending",
  },
  pinnacles: {
    orderLabel: "The four pinnacles",
    first: "First",
    second: "Second",
    third: "Third",
    fourth: "Fourth",
    milestones: "Age markers",
    noCurrent: "No current pinnacle is selected.",
  },
  challenges: {
    orderLabel: "The four challenges",
    first: "First",
    second: "Second",
    fourth: "Fourth",
    principal: "Principal",
    bandsTitle: "Interpretive references",
    band1: "From birth until approximately 30–35 years",
    band2: "Approximately from 30–35 until 55–60 years",
    band3: "From birth until the end of life",
    band4: "Tends to gain greater expression from approximately 55–60 years",
    note: "The age ranges shown are approximate references based on the adopted numerological methodology. They help contextualize the possible periods when the challenges may be more strongly expressed, but they do not represent rigid limits or mandatory transitions. Each person experiences these lessons in their own way, and different challenges may appear at the same time throughout life.",
    noCurrent:
      "No current challenge is selected. The ranges are interpretive references and do not choose a result.",
  },
  states: {
    loading: "Preparing the page",
    errorTitle: "This page could not be opened",
    errorBody: "The visual reading ran into an error. You can try again or return to the start.",
    retry: "Try again",
    home: "Go to the start",
    notFoundTitle: "Page not found",
    notFoundBody: "This path is not part of the current interface.",
  },
} satisfies CopyShape<typeof portuguese>;

const interfaceCopy = {
  pt: portuguese,
  es: spanish,
  en: english,
} as const;

export const messages = {
  pt: { ...foundationMessages.pt, ...interfaceCopy.pt },
  es: { ...foundationMessages.es, ...interfaceCopy.es },
  en: { ...foundationMessages.en, ...interfaceCopy.en },
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}
