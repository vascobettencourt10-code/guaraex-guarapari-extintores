export const GUARAEX_INFO = {
  brand: "Guaraex",
  legalName: "Guarapari Extintores Ltda.",
  foundedYear: 1991,
  yearsExperience: 35,
  offshoreYears: 20,
  taglineSimple: "Proteção contra incêndio simples, segura e certificada.",
  taglineTechnical:
    "Engenharia de prevenção, combate a incêndio e salvatagem para operações terrestres, industriais e offshore.",
  mission:
    "Fornecer produtos e serviços com segurança, excelente qualidade e proteção ao meio ambiente para empresas onshore e do setor offshore.",
  address: {
    street: "Rua Raphael Oliveira Brambati, nº 240",
    neighborhood: "Lagoa Funda",
    city: "Guarapari",
    state: "ES",
    zip: "29214-011",
    full: "Rua Raphael Oliveira Brambati, nº 240 – Lagoa Funda, Guarapari - ES, CEP 29214-011",
    mapsQuery: "Rua Raphael Oliveira Brambati 240 Lagoa Funda Guarapari ES",
  },
  contacts: {
    phonePrimary: "(27) 3361-5727",
    phoneSecondary: "(27) 3129-0687",
    whatsappDisplay: "(27) 99777-2030",
    whatsappRaw: "5527997772030",
    mobileAlt: "(27) 98142-6501",
    email: "guaraex@guarapariextintores.com",
    emailAlt: "guaraex@uol.com.br",
    website: "https://www.guarapariextintores.com",
    instagram: "https://www.instagram.com/guarapariextintores/",
    instagramHandle: "@guarapariextintores",
  },
  hours: "Segunda a Sexta, 08h00 às 18h00 • Plantão Técnico Offshore sob demanda",
};

export interface CertificationItem {
  id: string;
  code: string;
  name: string;
  scope: string;
  simpleDesc: string;
  technicalDesc: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "inmetro",
    code: "INMETRO",
    name: "Registro INMETRO",
    scope: "Manutenção e Recarga de Extintores",
    simpleDesc: "Selo oficial do governo que garante que o extintor foi recarregado com segurança e vai funcionar na hora certa.",
    technicalDesc: "Conformidade integral com a Portaria INMETRO vigente e ABNT NBR 12962 para inspeção, manutenção de 2º e 3º níveis e selagem rastreável.",
  },
  {
    id: "iso9001",
    code: "ISO 9001",
    name: "Gestão da Qualidade ISO 9001",
    scope: "Processos e Rastreabilidade",
    simpleDesc: "Padrão internacional de qualidade: cada equipamento tem histórico controlado, teste documentado e garantia.",
    technicalDesc: "Sistema de Gestão da Qualidade certificado com rastreabilidade de lotes, calibração metrológica e controle rigoroso de ensaios.",
  },
  {
    id: "dnv",
    code: "DNV",
    name: "DNV (Det Norske Veritas)",
    scope: "Classificadora Marítima & Offshore",
    simpleDesc: "Autorização internacional para cuidar da segurança contra incêndio em navios e plataformas de petróleo.",
    technicalDesc: "Aprovação como Approved Service Supplier (AoSS) para inspeção e certificação de sistemas fixos, portáteis, SCBA e salvatagem sob normas SOLAS/IMO.",
  },
  {
    id: "abs",
    code: "ABS",
    name: "ABS (American Bureau of Shipping)",
    scope: "Certificação Naval Internacional",
    simpleDesc: "Reconhecimento global para vistorias e certificados de segurança em embarcações marítimas.",
    technicalDesc: "Homologação ABS para serviços de inspeção, teste hidrostático, pesagem de cilindros e sistemas fixos em unidades marítimas e FPSOs.",
  },
  {
    id: "lloyds",
    code: "LLOYD'S",
    name: "Lloyd's Register",
    scope: "Excelência Marítima & Industrial",
    simpleDesc: "Uma das mais respeitadas instituições de segurança naval do mundo aprova o laboratório técnico da Guaraex.",
    technicalDesc: "Credenciamento Lloyd's Register para serviços de engenharia de combate a incêndio, análise de agentes extintores e certificação de equipamentos de emergência.",
  },
  {
    id: "bv",
    code: "BV MARINE",
    name: "Bureau Veritas (BV Marine & Offshore)",
    scope: "Classificadora Naval & Offshore Global",
    simpleDesc: "Certificação internacional do Bureau Veritas que autoriza a Guaraex a inspecionar e certificar navios e grandes plataformas no Brasil e no exterior.",
    technicalDesc: "Homologação Bureau Veritas Marine & Offshore para inspeção, ensaios e certificação de sistemas e equipamentos de combate a incêndio em unidades marítimas e FPSOs.",
  },
];

export type ServiceCategory =
  | "extintores"
  | "sistemas-fixos"
  | "respiracao"
  | "salvatagem-mangueiras";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  badge: string;
  audience: ("onshore" | "offshore")[];
  simpleDesc: string;
  technicalDesc: string;
  norms: string[];
  periodicity: string;
  highlights: string[];
}

export const SERVICE_CATEGORIES: { id: "todos" | ServiceCategory; label: string; simpleHint: string }[] = [
  { id: "todos", label: "Todos os Serviços", simpleHint: "Ver catálogo completo" },
  { id: "extintores", label: "Extintores & Cilindros", simpleHint: "Venda, recarga e testes" },
  { id: "sistemas-fixos", label: "Sistemas Fixos", simpleHint: "CO₂, FM-200, Espuma e Água Neblina" },
  { id: "respiracao", label: "Respiração & Ar", simpleHint: "SCBA, EEBD e oxigênio medicinal" },
  { id: "salvatagem-mangueiras", label: "Salvatagem & Mangueiras", simpleHint: "Coletes, roupas e mangueiras" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "extintores-portateis-rodas",
    category: "extintores",
    categoryLabel: "Extintores & Cilindros",
    title: "Venda, Inspeção, Recarga e Teste Hidrostático em Extintores",
    shortTitle: "Extintores Portáteis e Sobre Rodas",
    badge: "INMETRO • NBR 12962",
    audience: ["onshore", "offshore"],
    simpleDesc: "Cuidamos de extintores pequenos e grandes (com rodinhas) para casas, condomínios, lojas, indústrias e navios — com selo oficial e coleta programada.",
    technicalDesc: "Manutenção de 1º, 2º e 3º níveis em extintores portáteis e sobre rodas (Pó ABC, Pó BC, CO₂, Água Pressurizada, Espuma Mecânica e Classe K) com ensaio hidrostático a cada 5 anos e pintura anticorrosiva.",
    norms: ["ABNT NBR 12962", "Portaria INMETRO", "SOLAS Cap. II-2"],
    periodicity: "Recarga anual (12 meses) • Teste hidrostático a cada 5 anos",
    highlights: ["Selo INMETRO rastreável", "Extintores reserva durante a manutenção", "Pintura industrial e jateamento"],
  },
  {
    id: "cilindros-co2-45kg",
    category: "extintores",
    categoryLabel: "Extintores & Cilindros",
    title: "Inspeção, Recarga e Teste Hidrostático em Cilindros CO₂ (45 kg)",
    shortTitle: "Cilindros de CO₂ 45 kg",
    badge: "Alta Pressão • Offshore",
    audience: ["onshore", "offshore"],
    simpleDesc: "Revisão completa e pesagem de cilindros grandes de gás carbônico (45 kg) usados em salas de máquinas, indústrias e navios.",
    technicalDesc: "Inspeção visual interna/externa, ensaio hidrostático, recarga controlada de CO₂ de alta pureza, medição de nível por ultrassom e pesagem certificada para baterias fixas de 45 kg.",
    norms: ["ABNT NBR 12274", "DNV / ABS / Lloyd's", "IMO MSC.1/Circ.1432"],
    periodicity: "Inspeção e pesagem anual • Teste hidrostático decenal/quinquenal",
    highlights: ["Medição de nível e pesagem certificada", "Pintura epóxi marítima", "Laudo aceito por classificadoras"],
  },
  {
    id: "pintura-cilindros",
    category: "extintores",
    categoryLabel: "Extintores & Cilindros",
    title: "Pintura Especial e Recuperação de Extintores e Cilindros",
    shortTitle: "Pintura Anticorrosiva & Recondicionamento",
    badge: "Padrão Marítimo",
    audience: ["onshore", "offshore"],
    simpleDesc: "Deixamos seus extintores e cilindros protegidos contra maresia, ferrugem e sol forte, com acabamento novo e identificação clara.",
    technicalDesc: "Preparação de superfície, remoção de oxidação, aplicação de primer anticorrosivo e pintura de alta resistência para ambientes salinos e offshore com rotulagem normativa.",
    norms: ["ABNT NBR 12962", "Normas Petrobras / N-2680"],
    periodicity: "Conforme inspeção visual ou manutenção de 3º nível",
    highlights: ["Proteção contra maresia intensa", "Identificação normativa legível", "Aumenta a vida útil da frota"],
  },
  {
    id: "sistema-fixo-co2-pqs-foam",
    category: "sistemas-fixos",
    categoryLabel: "Sistemas Fixos",
    title: "Inspeção Completa em Sistemas Fixos (CO₂, PQS, Foam, Novec e FM-200)",
    shortTitle: "Sistemas Fixos CO₂, FM-200, Novec & Foam",
    badge: "Engenharia Crítica",
    audience: ["onshore", "offshore"],
    simpleDesc: "Verificamos sistemas automáticos que apagam fogo sozinhos em salas de servidores, geradores, indústrias e plataformas marítimas.",
    technicalDesc: "Inspeção anual e bienal de baterias fixas de CO₂, Pó Químico Seco (PQS), Espuma (Foam), agentes limpos Novec 1230 e FM-200: teste de disparo pneumático/elétrico, sopragem de linhas, válvulas direcionais e detecção.",
    norms: ["NFPA 12 / 2001", "IMO MSC.1/Circ.1432", "DNV / ABS / Lloyd's"],
    periodicity: "Inspeção anual obrigatória • Teste de linhas bienal",
    highlights: ["Teste sem descarga acidental", "Medição de nível por ultrassom", "Relatório fotográfico e certificação"],
  },
  {
    id: "sistema-agua-neblina",
    category: "sistemas-fixos",
    categoryLabel: "Sistemas Fixos",
    title: "Inspeção em Sistemas Fixos de Água Neblina (Water Mist)",
    shortTitle: "Sistemas de Água Neblina (Water Mist)",
    badge: "Alta Tecnologia",
    audience: ["onshore", "offshore"],
    simpleDesc: "Revisão de sistemas que criam uma névoa fina de água para resfriar e apagar incêndios rapidamente sem danificar máquinas caras.",
    technicalDesc: "Verificação de bombas de alta pressão, bicos nebulizadores, válvulas de seção, testes de fluxo e qualidade da água em sistemas Water Mist onshore e offshore.",
    norms: ["NFPA 750", "SOLAS / IMO", "ISO 9001"],
    periodicity: "Inspeção semestral / anual certificada",
    highlights: ["Alta eficiência térmica", "Proteção de praças de máquinas", "Certificado internacional de conformidade"],
  },
  {
    id: "scba-eebd",
    category: "respiracao",
    categoryLabel: "Respiração & Ar",
    title: "Inspeção, Certificação, Teste e Recarga de Conjuntos SCBA e EEBD",
    shortTitle: "Conjuntos SCBA e Escape EEBD",
    badge: "Ar Respirável • SOLAS",
    audience: ["onshore", "offshore"],
    simpleDesc: "Cuidamos das máscaras e cilindros de ar puro que bombeiros, brigadistas e tripulantes usam para respirar em áreas com fumaça.",
    technicalDesc: "Inspeção completa, teste de estanqueidade em bancada computadorizada, ensaio hidrostático de cilindros de aço/fibra de carbono, recarga de ar respirável grau D e certificação de conjuntos autônomos SCBA e fuga EEBD.",
    norms: ["EN 137 / NFPA 1981", "SOLAS / FSS Code", "DNV / ABS / Lloyd's"],
    periodicity: "Inspeção anual • Teste hidrostático conforme cilindro (3 a 5 anos)",
    highlights: ["Bancada de teste de válvulas de demanda", "Higienização hospitalar de máscaras", "Recarga de ar respirável certificado"],
  },
  {
    id: "oxigenio-medicinal-ar",
    category: "respiracao",
    categoryLabel: "Respiração & Ar",
    title: "Conjuntos de Oxigênio Medicinal & Análise de Qualidade do Ar",
    shortTitle: "Oxigênio Medicinal & Qualidade de Ar",
    badge: "Saúde & Emergência",
    audience: ["onshore", "offshore"],
    simpleDesc: "Testamos cilindros de oxigênio para primeiros socorros e conferimos se o ar dos compressores está 100% puro para respiração.",
    technicalDesc: "Inspeção, certificação, teste hidrostático e recarga de cilindros de oxigênio medicinal de emergência (ressuscitadores offshore), além de análise físico-química da qualidade do ar de compressores respiráveis (CO, CO₂, óleo, umidade).",
    norms: ["ABNT NBR 12543", "EN 12021", "CGA Grade D"],
    periodicity: "Análise de ar semestral/anual • Certificação anual",
    highlights: ["Laudo laboratorial de pureza do ar", "Detecção de CO, óleo e umidade", "Atendimento em bordo ou oficina"],
  },
  {
    id: "coletes-roupas-imersao",
    category: "salvatagem-mangueiras",
    categoryLabel: "Salvatagem & Mangueiras",
    title: "Inspeção e Certificação de Coletes Salva-Vidas e Roupas de Imersão",
    shortTitle: "Coletes Autoinfláveis & Roupas de Imersão",
    badge: "Salvatagem Naval",
    audience: ["offshore"],
    simpleDesc: "Testamos coletes salva-vidas que inflam sozinhos e roupas especiais de resgate no mar para garantir que protejam vidas em emergências.",
    technicalDesc: "Inspeção de pressão, verificação de ampolas de CO₂, sensores hidrostáticos automáticos, luzes sinalizadoras, fitas retrorrefletivas e estanqueidade de coletes autoinfláveis e roupas de imersão térmica.",
    norms: ["SOLAS Cap. III", "LSA Code", "DNV / ABS / Lloyd's"],
    periodicity: "Inspeção anual obrigatória",
    highlights: ["Teste de pressão de 24h", "Troca de acionadores vencidos", "Certificação aceita pela Marinha e classificadoras"],
  },
  {
    id: "mangueiras-lge",
    category: "salvatagem-mangueiras",
    categoryLabel: "Salvatagem & Mangueiras",
    title: "Teste Hidrostático de Mangueiras & Análise de LGE (Espuma)",
    shortTitle: "Mangueiras de Incêndio & Análise de LGE",
    badge: "NBR 12779 • Espuma",
    audience: ["onshore", "offshore"],
    simpleDesc: "Testamos a força das mangueiras de incêndio e transferência (água/óleo) e verificamos se o líquido de espuma ainda forma espuma forte contra fogo.",
    technicalDesc: "Ensaio hidrostático em mangueiras de incêndio (Tipos 1 a 5) e mangueiras de transferência de água e óleo, empatamento de uniões Storz, além de análise laboratorial de LGE (Líquido Gerador de Espuma) e certificação de aplicadores.",
    norms: ["ABNT NBR 12779", "IMO MSC.1/Circ.1312", "NFPA 11"],
    periodicity: "Teste de mangueiras anual • Análise de LGE anual",
    highlights: ["Laudo individual por número de série", "Teste de LGE em laboratório", "Substituição de vedações e uniões"],
  },
];

export interface AnatomyHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  simpleTitle: string;
  simpleText: string;
  howToCheck: string;
  technicalNote: string;
}

export const EXTINGUISHER_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: "gatilho",
    label: "1. Gatilho e Pino de Segurança",
    x: 49,
    y: 16,
    simpleTitle: "Trava que impede o disparo sem querer",
    simpleText: "Antes de usar, você puxa o lacre e o pino metálico. Depois, basta apertar o gatilho apontando para a base do fogo.",
    howToCheck: "Olhe se o lacre plástico colorido está inteiro. Se estiver quebrado, o extintor precisa de revisão.",
    technicalNote: "Conjunto válvula de descarga em latão forjado, trava de segurança e lacre inviolável conforme ABNT NBR 15808.",
  },
  {
    id: "manometro",
    label: "2. Manômetro (Reloginho de Pressão)",
    x: 56,
    y: 25,
    simpleTitle: "O 'termômetro' que mostra se está pronto",
    simpleText: "É super fácil de ver: o ponteiro TEM que estar na faixa VERDE. Se estiver no vermelho, o extintor está sem força ou com pressão demais.",
    howToCheck: "Ponteiro no verde = ótimo! Ponteiro fora do verde = chame a Guaraex para recarga imediata.",
    technicalNote: "Indicador de pressão de pressurização direta (exceto CO₂, que é conferido por pesagem anual com tolerância máxima de 10%).",
  },
  {
    id: "mangueira",
    label: "3. Mangueira e Difusor",
    x: 73,
    y: 44,
    simpleTitle: "Por onde sai o jato que apaga o fogo",
    simpleText: "Permite direcionar o jato exatamente para a base das chamas mantendo suas mãos em segurança.",
    howToCheck: "Veja se a mangueira não está ressecada, rachada ou entupida por insetos/sujeira.",
    technicalNote: "Mangote de alta resistência com trama reforçada; em unidades de CO₂, acompanha punho térmico anti-queimadura criogênica.",
  },
  {
    id: "selo",
    label: "4. Selo INMETRO e Etiqueta de Validade",
    x: 45,
    y: 46,
    simpleTitle: "A carteira de identidade e validade",
    simpleText: "Mostra quando foi feita a última recarga e o mês/ano em que vence. Todo extintor precisa de recarga uma vez por ano.",
    howToCheck: "Procure o anel plástico colorido no pescoço (muda de cor todo ano) e a data na etiqueta.",
    technicalNote: "Anel de identificação de manutenção (cor anual definida pelo INMETRO) + selo holográfico rastreável + quadro de instruções NBR.",
  },
  {
    id: "cilindro",
    label: "5. Cilindro e Teste Hidrostático",
    x: 47,
    y: 72,
    simpleTitle: "O corpo de aço resistente à pressão",
    simpleText: "Guarda o agente extintor sob pressão. A cada 5 anos precisa passar por um exame especial de resistência (Teste Hidrostático).",
    howToCheck: "Veja se não há ferrugem profunda, amassados fortes ou pintura descascando — especialmente perto da praia.",
    technicalNote: "Ensaio hidrostático obrigatório a cada 5 anos (ABNT NBR 12962) com gravação permanente e proteção anticorrosiva epóxi.",
  },
];

export interface FireClassItem {
  code: "A" | "B" | "C" | "D" | "K";
  name: string;
  simpleName: string;
  examples: string;
  bestExtinguishers: string[];
  neverUse: string;
  simpleTip: string;
  color: string;
}

export const FIRE_CLASSES: FireClassItem[] = [
  {
    code: "A",
    name: "Classe A — Sólidos Comuns",
    simpleName: "Papel, Madeira, Tecido e Plástico",
    examples: "Sofás, papéis, caixas de papelão, cortinas, móveis e lixo comum.",
    bestExtinguishers: ["Pó Químico ABC", "Água Pressurizada", "Espuma Mecânica"],
    neverUse: "CO₂ sozinho pode deixar brasas acesas que voltam a queimar.",
    simpleTip: "O extintor Pó ABC apaga rápido e impede o fogo de voltar nas brasas.",
    color: "#16A34A",
  },
  {
    code: "B",
    name: "Classe B — Líquidos Inflamáveis",
    simpleName: "Gasolina, Álcool, Óleo Diesel e Tintas",
    examples: "Postos, garagens, oficinas, tanques de combustível, solventes e embarcações.",
    bestExtinguishers: ["Pó Químico ABC ou BC", "Espuma Mecânica (LGE)", "CO₂"],
    neverUse: "NUNCA use Água! A água espalha o combustível em chamas e aumenta o incêndio.",
    simpleTip: "Use Pó Químico, Espuma ou CO₂ para abafar o fogo sem espalhar o líquido.",
    color: "#DC2626",
  },
  {
    code: "C",
    name: "Classe C — Equipamentos Elétricos",
    simpleName: "Tomadas, Computadores, Painéis e Motores",
    examples: "Quadros de luz, servidores, ar-condicionado, geradores e máquinas ligadas na energia.",
    bestExtinguishers: ["CO₂ (Gás Carbônico)", "Pó Químico ABC", "FM-200 / Novec (Sistemas Fixos)"],
    neverUse: "NUNCA use Água ou Espuma comum! Existe risco grave de choque elétrico fatal.",
    simpleTip: "O CO₂ é o favorito para eletrônicos porque apaga o fogo sem sujar nem estragar o equipamento.",
    color: "#2563EB",
  },
  {
    code: "D",
    name: "Classe D — Metais Combustíveis",
    simpleName: "Magnésio, Alumínio em Pó e Titânio",
    examples: "Indústrias metalúrgicas, usinagem pesada e processos químicos especiais.",
    bestExtinguishers: ["Pó Químico Especial Classe D"],
    neverUse: "NUNCA use Água ou CO₂! Eles reagem violentamente com metais em chamas.",
    simpleTip: "Exige agente extintor industrial específico projetado pela engenharia da Guaraex.",
    color: "#CA8A04",
  },
  {
    code: "K",
    name: "Classe K — Óleos e Gorduras de Cozinha",
    simpleName: "Fritadeiras e Cozinhas Profissionais",
    examples: "Restaurantes, padarias, hotéis, lanchonetes e cozinhas de embarcações.",
    bestExtinguishers: ["Extintor Classe K (Acetato de Potássio)"],
    neverUse: "NUNCA jogue Água em óleo quente! Causa explosão instantânea de vapor e fogo.",
    simpleTip: "O extintor Classe K cria uma espuma fria (saponificação) que apaga a fritadeira com total segurança.",
    color: "#1D1D1F",
  },
];

export interface FleetItem {
  id: string;
  tag: string;
  equipment: string;
  location: string;
  lastRecharge: string; // YYYY-MM-DD
  lastHydroTest: string; // YYYY-MM-DD
  sector: "Onshore" | "Offshore";
}

export const INITIAL_SAMPLE_FLEET: FleetItem[] = [
  {
    id: "gx-101",
    tag: "EXT-01",
    equipment: "Extintor Pó ABC 6 kg",
    location: "Recepção / Hall Principal",
    lastRecharge: "2026-08-15",
    lastHydroTest: "2024-08-15",
    sector: "Onshore",
  },
  {
    id: "gx-102",
    tag: "EXT-04",
    equipment: "Extintor CO₂ 6 kg",
    location: "Sala de Servidores / Quadro Elétrico",
    lastRecharge: "2025-11-10",
    lastHydroTest: "2021-11-10",
    sector: "Onshore",
  },
  {
    id: "gx-103",
    tag: "SCBA-02",
    equipment: "Conjunto Autônomo SCBA 300 bar",
    location: "Convés Principal — Armário de Emergência",
    lastRecharge: "2026-02-01",
    lastHydroTest: "2022-02-01",
    sector: "Offshore",
  },
  {
    id: "gx-104",
    tag: "CO2-B45",
    equipment: "Bateria Fixa CO₂ 45 kg (Praça de Máquinas)",
    location: "Sala de Máquinas — Embarcação Apoio",
    lastRecharge: "2026-01-12",
    lastHydroTest: "2023-01-12",
    sector: "Offshore",
  },
];
