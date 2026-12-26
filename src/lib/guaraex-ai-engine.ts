import { GUARAEX_INFO } from "@/data/guaraex";

export type ReadingMode = "simple" | "technical";

export interface ConsultRequest {
  message: string;
  mode: ReadingMode;
  history?: { role: "user" | "assistant"; content: string }[];
}

export interface ConsultResponse {
  reply: string;
  engine: "llm" | "guaraex-specialist";
  norms: string[];
  recommendedServices: { id: string; title: string }[];
  quickFollowUps: string[];
  whatsappSummary: string;
}

export interface SizingInput {
  environment: "residencia" | "comercio" | "cozinha" | "industria" | "offshore";
  areaSqm: number;
  floors: number;
  risks: string[];
  situation: "novo" | "recarga" | "hidrostatico" | "certificacao-offshore";
  mode: ReadingMode;
}

export interface SizingResult {
  summaryTitle: string;
  summaryPlain: string;
  riskClassification: "Baixo" | "Médio" | "Alto" | "Crítico / Offshore";
  estimatedComplianceScore: number;
  equipmentList: {
    name: string;
    quantity: number;
    reason: string;
    norm: string;
    serviceId: string;
  }[];
  fixedSystems: string[];
  maintenanceCalendar: { period: string; action: string }[];
  normsApplied: string[];
  whatsappText: string;
}

export interface VisualInspectionInput {
  scenario?: "upload" | "sample-ok" | "sample-low-pressure" | "sample-expired-rust";
  mode: ReadingMode;
  visionMetrics?: {
    greenRatio: number;
    redRatio: number;
    yellowRatio: number;
    rustRatio: number;
    brightness: number;
    sharpness: number;
    fileName?: string;
  };
  checklist: {
    gaugeInGreen: "sim" | "nao" | "sem-manometro";
    sealIntact: boolean;
    rechargeExpired: boolean;
    rustOrDent: boolean;
    offshoreUnit: boolean;
  };
}

export interface VisualInspectionResult {
  status: "APROVADO" | "ATENCAO" | "CRITICO";
  statusLabel: string;
  score: number;
  headline: string;
  plainExplanation: string;
  technicalReport: string;
  findings: { label: string; severity: "ok" | "warn" | "critical"; detail: string }[];
  nextActions: string[];
  recommendedServiceId: string;
  recommendedServiceTitle: string;
  whatsappText: string;
}

const SYSTEM_PROMPT_GUARAEX = `Você é o Consultor Especialista de IA da Guaraex (Guarapari Extintores Ltda.), fundada em 1991 em Guarapari - ES.
Dados oficiais da Guaraex:
- Endereço: ${GUARAEX_INFO.address.full}
- Telefones: ${GUARAEX_INFO.contacts.phonePrimary} / ${GUARAEX_INFO.contacts.phoneSecondary}
- WhatsApp: ${GUARAEX_INFO.contacts.whatsappDisplay}
- E-mail: ${GUARAEX_INFO.contacts.email}
- Certificações: INMETRO, ISO 9001, DNV, ABS, Lloyd's Register e BV Marine & Offshore (Bureau Veritas).
- Operações de destaque: equipe técnica embarcada na Bacia de Campos e missões internacionais, incluindo inspeção dos extintores das plataformas P-50, P-4, P-8 e P-12 em Singapura.
- Serviços: Venda, inspeção, recarga e teste hidrostático de extintores portáteis/sobre rodas; cilindros CO2 45 kg (pesagem e medição de nível); pintura de cilindros; sistemas fixos CO2, PQS, Foam, Novec, FM-200 e Água Neblina; conjuntos de ar respirável SCBA e escape EEBD; oxigênio medicinal e análise de qualidade do ar de compressores; coletes salva-vidas autoinfláveis e roupas de imersão; teste hidrostático de mangueiras de incêndio/transferência e análise de LGE.
Responda em português do Brasil de forma clara, confiável, objetiva e acolhedora. Nunca invente preços exatos; direcione para orçamento personalizado no WhatsApp (27) 99777-2030 quando o cliente pedir valores.`;

async function tryExternalLLM(req: ConsultRequest): Promise<string | null> {
  const modeGuidance =
    req.mode === "simple"
      ? "Use linguagem extremamente simples, direta e sem jargões difíceis, fácil para qualquer pessoa de 5 a 60 anos entender."
      : "Use precisão técnica de engenharia de segurança contra incêndio citando normas ABNT NBR, INMETRO, SOLAS, DNV/ABS/Lloyd's quando aplicável.";

  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (geminiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: `${SYSTEM_PROMPT_GUARAEX}\n${modeGuidance}` }],
            },
            contents: [
              ...(req.history || []).slice(-4).map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
              })),
              { role: "user", parts: [{ text: req.message }] },
            ],
            generationConfig: { temperature: 0.4, maxOutputTokens: 480 },
          }),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (typeof text === "string" && text.trim().length > 20) {
          return text.trim();
        }
      }
    } catch {
      // Fallback gracefully to local domain specialist engine
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.4,
          max_tokens: 480,
          messages: [
            { role: "system", content: `${SYSTEM_PROMPT_GUARAEX}\n${modeGuidance}` },
            ...(req.history || []).slice(-4),
            { role: "user", content: req.message },
          ],
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (response.ok) {
        const data = await response.json();
        const text = data?.choices?.[0]?.message?.content;
        if (typeof text === "string" && text.trim().length > 20) {
          return text.trim();
        }
      }
    } catch {
      // Fallback gracefully
    }
  }

  return null;
}

export async function generateConsultReply(req: ConsultRequest): Promise<ConsultResponse> {
  const q = req.message.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const isSimple = req.mode === "simple";

  let norms: string[] = ["ABNT NBR 12962", "Portaria INMETRO"];
  let recommendedServices: { id: string; title: string }[] = [
    { id: "extintores-portateis-rodas", title: "Recarga e Inspeção de Extintores" },
  ];
  let quickFollowUps: string[] = [
    "Qual a diferença entre extintor ABC e CO₂?",
    "Quando preciso fazer o teste hidrostático?",
    "Como funciona a certificação offshore?",
  ];
  let fallbackReply = "";

  if (q.includes("offshore") || q.includes("navio") || q.includes("plataforma") || q.includes("embarcacao") || q.includes("dnv") || q.includes("abs") || q.includes("lloyd") || q.includes("bv") || q.includes("bureau") || q.includes("singapura") || q.includes("p50") || q.includes("p4") || q.includes("p8") || q.includes("p12") || q.includes("solas")) {
    norms = ["SOLAS Cap. II-2 / III", "IMO MSC.1/Circ.1432", "DNV", "ABS", "Lloyd's Register", "BV Marine & Offshore"];
    recommendedServices = [
      { id: "sistema-fixo-co2-pqs-foam", title: "Inspeção de Sistemas Fixos (CO₂, Foam, FM-200, Novec)" },
      { id: "scba-eebd", title: "Certificação SCBA & EEBD" },
      { id: "coletes-roupas-imersao", title: "Coletes Autoinfláveis & Roupas de Imersão" },
    ];
    quickFollowUps = [
      "Vocês fazem pesagem de cilindros CO₂ 45 kg?",
      "Como agendar vistoria SCBA e EEBD?",
      "Quais classificadoras certificam a Guaraex?",
    ];
    fallbackReply = isSimple
      ? "A Guaraex tem mais de 20 anos de experiência cuidando da segurança de navios e plataformas de petróleo — com técnicos embarcados na Bacia de Campos e missões internacionais, como a inspeção dos extintores das plataformas P-50, P-4, P-8 e P-12 em Singapura! Somos aprovados por DNV, ABS, Lloyd's Register e BV Marine & Offshore."
      : "A Guaraex atua há mais de 20 anos no segmento offshore (incluindo operações embarcadas na Bacia de Campos e inspeções internacionais nas plataformas P-50, P-4, P-8 e P-12 em Singapura), com aprovações DNV, ABS, Lloyd's Register, BV Marine & Offshore, ISO 9001 e INMETRO. Executamos inspeções de sistemas fixos (CO₂ 45 kg, PQS, Foam, FM-200, Novec e Água Neblina), SCBA/EEBD, oxigênio medicinal, análise de ar/LGE, coletes autoinfláveis e roupas de imersão conforme SOLAS/IMO.";
  } else if (q.includes("cozinha") || q.includes("oleo") || q.includes("gordura") || q.includes("restaurante") || q.includes("classe k")) {
    norms = ["ABNT NBR 12693", "NFPA 10 (Classe K)", "CBMES"];
    recommendedServices = [
      { id: "extintores-portateis-rodas", title: "Extintor Classe K e Pó ABC para Cozinhas" },
    ];
    quickFollowUps = [
      "Por que nunca jogar água em óleo pegando fogo?",
      "Quantos extintores meu restaurante precisa?",
      "Como agendar recarga anual?",
    ];
    fallbackReply = isSimple
      ? "Para cozinha profissional ou fritadeira, o extintor ideal é o **Classe K**! Ele usa um líquido especial que cria uma espuma fria sobre o óleo quente e apaga o fogo na hora sem espirrar. Atenção: nunca use água em fogo de óleo, pois ela explode em vapor e espalha as chamas. Para o restante do salão e quadros elétricos, combinamos com Pó ABC ou CO₂."
      : "Em cozinhas industriais e comerciais com fritadeiras/gorduras (incêndio Classe K), recomenda-se extintor específico Classe K (agente químico úmido à base de acetato de potássio, que atua por saponificação e resfriamento). Deve-se complementar o ambiente com extintores Pó ABC ou CO₂ para proteção de equipamentos energizados (Classe C) e áreas comuns conforme NBR 12693.";
  } else if (q.includes("abc") || q.includes("co2") || q.includes("diferenca") || q.includes("eletrico") || q.includes("servidor") || q.includes("computador")) {
    norms = ["ABNT NBR 12693", "ABNT NBR 15808"];
    recommendedServices = [
      { id: "extintores-portateis-rodas", title: "Extintores Pó ABC e CO₂" },
      { id: "cilindros-co2-45kg", title: "Cilindros de CO₂ 45 kg (Sistemas Fixos)" },
    ];
    quickFollowUps = [
      "Qual extintor colocar em condomínio?",
      "Quando o extintor de CO₂ precisa ser recarregado?",
      "Quero calcular quantos extintores preciso",
    ];
    fallbackReply = isSimple
      ? "É bem fácil escolher entre os dois:\n\n• **Pó ABC (o 'coringa')**: apaga quase tudo — madeira/papel (Classe A), gasolina/óleos (Classe B) e parte elétrica (Classe C). Ótimo para casas, lojas, garagens e condomínios.\n• **CO₂ (Gás Carbônico)**: perfeito para computadores, servidores, painéis elétricos e máquinas caras, porque apaga o fogo usando gás gelado e **não deixa pó nem sujeira** nos equipamentos!"
      : "O **Pó Químico ABC** (fosfato monoamônico) é multipropósito, eficaz nas classes A, B e C, ideal para cobertura geral em edificações conforme NBR 12693. Já o **CO₂ (dióxido de carbono)** atua por abafamento e resfriamento em classes B e C sem deixar resíduos condutivos ou corrosivos — sendo indispensável em salas de TI, painéis elétricos, subestações e praças de máquinas (portátil ou baterias fixas de 45 kg).";
  } else if (q.includes("scba") || q.includes("eebd") || q.includes("respir") || q.includes("ar") || q.includes("oxigenio") || q.includes("mascara")) {
    norms = ["EN 137", "EN 12021", "SOLAS / FSS Code", "DNV / ABS / Lloyd's"];
    recommendedServices = [
      { id: "scba-eebd", title: "Inspeção e Certificação SCBA & EEBD" },
      { id: "oxigenio-medicinal-ar", title: "Oxigênio Medicinal & Análise de Qualidade do Ar" },
    ];
    quickFollowUps = [
      "Vocês fazem análise de ar de compressores?",
      "Qual a validade do teste hidrostático do cilindro SCBA?",
      "Quero orçamento para certificação offshore",
    ];
    fallbackReply = isSimple
      ? "A Guaraex faz toda a revisão, limpeza, recarga de ar puro e certificação das máscaras de respiração autônoma (**SCBA**, usada por brigadistas/bombeiros) e dos kits de fuga rápida (**EEBD**). Também testamos cilindros de oxigênio medicinal e analisamos a pureza do ar de compressores para garantir que quem usar respire ar 100% seguro."
      : "Executamos inspeção técnica, calibração de válvulas de demanda, ensaio hidrostático de cilindros, recarga com ar respirável grau D e certificação completa em conjuntos **SCBA**, **EEBD** e **oxigênio medicinal**, além de análise laboratorial da qualidade do ar de compressores conforme EN 12021 / NBR 12543 — com documentação aceita por DNV, ABS e Lloyd's.";
  } else if (q.includes("mangueira") || q.includes("hidrante") || q.includes("lge") || q.includes("espuma") || q.includes("colete") || q.includes("imersao")) {
    norms = ["ABNT NBR 12779", "IMO MSC.1/Circ.1312", "SOLAS Cap. III"];
    recommendedServices = [
      { id: "mangueiras-lge", title: "Teste Hidrostático de Mangueiras & Análise de LGE" },
      { id: "coletes-roupas-imersao", title: "Coletes Autoinfláveis & Roupas de Imersão" },
    ];
    quickFollowUps = [
      "De quanto em quanto tempo testar mangueiras?",
      "Vocês testam LGE (líquido gerador de espuma)?",
      "Quero solicitar coleta em Guarapari",
    ];
    fallbackReply = isSimple
      ? "Sim! Fazemos o teste de pressão (teste hidrostático) em **mangueiras de incêndio** e mangueiras de água/óleo uma vez por ano para garantir que não tenham furos nem soltem a conexão na hora de usar. Também analisamos o **LGE (líquido de espuma)** e certificamos **coletes salva-vidas autoinfláveis e roupas de imersão**."
      : "Realizamos ensaio hidrostático anual em mangueiras de incêndio (ABNT NBR 12779) e mangueiras de transferência de água e óleo, além de análise físico-química e de desempenho de LGE (IMO MSC.1/Circ.1312) e certificação de aplicadores de espuma, coletes autoinfláveis e roupas de imersão sob homologação marítima.";
  } else if (q.includes("recarga") || q.includes("validade") || q.includes("hidrostatico") || q.includes("quanto tempo") || q.includes("vence") || q.includes("alvara") || q.includes("bombeiro") || q.includes("avcb")) {
    norms = ["ABNT NBR 12962", "Portaria INMETRO", "Normas CBMES"];
    recommendedServices = [
      { id: "extintores-portateis-rodas", title: "Recarga Anual e Teste Hidrostático INMETRO" },
      { id: "mangueiras-lge", title: "Teste Hidrostático de Mangueiras (NBR 12779)" },
    ];
    quickFollowUps = [
      "O que olhar no reloginho (manômetro)?",
      "Vocês deixam extintor reserva durante a recarga?",
      "Quero testar a validade dos meus extintores agora",
    ];
    fallbackReply = isSimple
      ? "Guarde essas duas datas simples para ficar sempre em dia com o Corpo de Bombeiros:\n\n1. **A cada 12 meses (1 ano):** recarga e inspeção obrigatória com selo INMETRO.\n2. **A cada 5 anos:** teste hidrostático (o 'exame de força' do cilindro de aço).\n\nSe o ponteiro do reloginho sair do verde, o lacre quebrar ou o extintor for usado (mesmo que só um pouquinho), precisa recarregar na hora! A Guaraex faz tudo certificado desde 1991."
      : "Pela ABNT NBR 12962 e regulamentação do INMETRO: a **manutenção de 2º nível (recarga)** ocorre a cada **12 meses** (ou imediatamente após uso, despressurização ou violação do lacre; para CO₂, pesagem semestral e recarga se houver perda > 10% da carga). Já a **manutenção de 3º nível (ensaio hidrostático)** é obrigatória a cada **5 anos** para extintores portáteis e sobre rodas. Toda a manutenção na Guaraex gera documentação válida para vistorias do Corpo de Bombeiros (CBMES).";
  } else if (q.includes("endereco") || q.includes("onde") || q.includes("telefone") || q.includes("whatsapp") || q.includes("contato") || q.includes("preco") || q.includes("valor") || q.includes("orcamento")) {
    norms = ["ISO 9001", "INMETRO"];
    recommendedServices = [
      { id: "extintores-portateis-rodas", title: "Solicitar Orçamento Personalizado" },
    ];
    quickFollowUps = [
      "Quero calcular os extintores do meu espaço",
      "Quais serviços offshore vocês realizam?",
      "Quais certificações a Guaraex possui?",
    ];
    fallbackReply = `Você pode falar direto com a equipe da **Guaraex — Guarapari Extintores** pelos canais oficiais:\n\n• **WhatsApp:** ${GUARAEX_INFO.contacts.whatsappDisplay}\n• **Telefones:** ${GUARAEX_INFO.contacts.phonePrimary} | ${GUARAEX_INFO.contacts.phoneSecondary}\n• **E-mail:** ${GUARAEX_INFO.contacts.email}\n• **Endereço:** ${GUARAEX_INFO.address.full}\n\nPara orçamento rápido com valores exatos, clique no botão de WhatsApp abaixo ou use nosso **Dimensionador Inteligente** aqui mesmo na página!`;
  } else {
    norms = ["INMETRO", "ISO 9001", "DNV / ABS / Lloyd's"];
    fallbackReply = isSimple
      ? "Sou o Consultor Inteligente da **Guaraex (Guarapari Extintores)**! Desde 1991 ajudamos casas, condomínios, empresas, indústrias e navios/plataformas offshore a ficarem 100% protegidos contra incêndio.\n\nVocê pode me perguntar coisas simples como:\n• Qual extintor usar no meu espaço?\n• Quando preciso recarregar ou fazer teste hidrostático?\n• Como certificar sistemas fixos, mangueiras, SCBA ou coletes offshore?"
      : "Consultor Técnico **Guaraex — Guarapari Extintores** à disposição. Com certificação INMETRO, ISO 9001, DNV, ABS e Lloyd's Register, atuamos em extintores portáteis/sobre rodas, baterias fixas (CO₂ 45 kg, PQS, Foam, FM-200, Novec, Água Neblina), equipamentos de respiração (SCBA/EEBD), análise de ar e LGE, mangueiras e salvatagem. Informe seu cenário ou equipamento para orientação normativa imediata.";
  }

  const llmText = await tryExternalLLM(req);

  return {
    reply: llmText || fallbackReply,
    engine: llmText ? "llm" : "guaraex-specialist",
    norms,
    recommendedServices,
    quickFollowUps,
    whatsappSummary: `Olá Guaraex! Tirei uma dúvida com o Consultor IA sobre: "${req.message.slice(0, 120)}" e gostaria de um orçamento técnico.`,
  };
}

export function calculateFireProtectionPlan(input: SizingInput): SizingResult {
  const area = Math.max(20, Math.min(50000, Number(input.areaSqm) || 100));
  const floors = Math.max(1, Math.min(40, Number(input.floors) || 1));
  const hasElectrical = input.risks.includes("eletrico");
  const hasFlammable = input.risks.includes("inflamavel");
  const hasKitchen = input.risks.includes("cozinha") || input.environment === "cozinha";
  const isOffshore = input.environment === "offshore" || input.situation === "certificacao-offshore";

  // NBR 12693 coverage heuristic (1 unit per ~150-250 m² depending on risk, minimum 2 per floor for commercial/industrial)
  const coveragePerUnit =
    input.environment === "industria" || isOffshore ? 150 : input.environment === "comercio" ? 200 : 250;
  const baseUnits = Math.max(
    input.environment === "residencia" ? 1 : 2,
    Math.ceil(area / coveragePerUnit)
  ) * floors;

  const equipmentList: SizingResult["equipmentList"] = [];
  const fixedSystems: string[] = [];
  const normsApplied = new Set<string>(["ABNT NBR 12693", "ABNT NBR 12962", "Portaria INMETRO"]);

  if (isOffshore) {
    normsApplied.add("SOLAS Cap. II-2 & III");
    normsApplied.add("IMO MSC.1/Circ.1432");
    normsApplied.add("DNV / ABS / Lloyd's Register");

    equipmentList.push({
      name: "Extintores Portáteis Pó ABC / CO₂ (Homologação Marítima)",
      quantity: Math.max(6, baseUnits),
      reason: "Cobertura de convés, acomodações e painéis de comando conforme plano de segurança naval.",
      norm: "SOLAS / INMETRO",
      serviceId: "extintores-portateis-rodas",
    });
    equipmentList.push({
      name: "Inspeção e Pesagem de Cilindros CO₂ 45 kg (Sistema Fixo)",
      quantity: Math.max(2, Math.ceil(area / 200)),
      reason: "Medição de nível por ultrassom, pesagem certificada e inspeção de válvulas para praça de máquinas.",
      norm: "IMO MSC.1/Circ.1432",
      serviceId: "cilindros-co2-45kg",
    });
    equipmentList.push({
      name: "Certificação de Conjuntos SCBA & Escape EEBD",
      quantity: Math.max(4, floors * 2),
      reason: "Equipamentos obrigatórios de combate a incêndio e fuga emergencial em atmosfera com fumaça.",
      norm: "SOLAS / FSS Code",
      serviceId: "scba-eebd",
    });
    equipmentList.push({
      name: "Inspeção de Coletes Autoinfláveis, Roupas de Imersão e Mangueiras",
      quantity: Math.max(4, floors * 2),
      reason: "Vistoria anual obrigatória para salvatagem e linhas de hidrante marítimo.",
      norm: "SOLAS Cap. III / NBR 12779",
      serviceId: "coletes-roupas-imersao",
    });

    fixedSystems.push(
      "Inspeção anual de Sistema Fixo de CO₂ / FM-200 / Novec / Água Neblina",
      "Análise laboratorial de LGE (Líquido Gerador de Espuma) e aplicadores",
      "Teste de qualidade de ar respirável dos compressores de bordo"
    );
  } else {
    equipmentList.push({
      name: "Extintor Pó Químico ABC (4 kg ou 6 kg)",
      quantity: baseUnits,
      reason:
        input.mode === "simple"
          ? "Proteção versátil que apaga fogo em papel, madeira, líquidos e parte elétrica com segurança."
          : "Cobertura primária multipropósito (Classes A, B e C) distribuída respeitando distância máxima de caminhamento NBR 12693.",
      norm: "ABNT NBR 12693",
      serviceId: "extintores-portateis-rodas",
    });

    if (hasElectrical || input.environment === "comercio" || input.environment === "industria") {
      equipmentList.push({
        name: "Extintor CO₂ 6 kg (Gás Carbônico)",
        quantity: Math.max(1, Math.ceil(floors * (hasElectrical ? 2 : 1))),
        reason:
          input.mode === "simple"
            ? "Apaga fogo em tomadas, quadros elétricos e computadores sem deixar pó nem estragar os aparelhos."
            : "Agente limpo dielétrico dedicado a quadros elétricos, nobreaks, servidores e motores energizados (Classe C).",
        norm: "ABNT NBR 12693 / NR-10",
        serviceId: "extintores-portateis-rodas",
      });
    }

    if (hasKitchen) {
      equipmentList.push({
        name: "Extintor Classe K (Acetato de Potássio)",
        quantity: Math.max(1, floors),
        reason:
          input.mode === "simple"
            ? "Essencial perto de fogões e fritadeiras — apaga fogo em óleo quente sem risco de explosão."
            : "Supressão por saponificação específica para óleos vegetais e gorduras animais em alta temperatura.",
        norm: "NFPA 10 / CBMES",
        serviceId: "extintores-portateis-rodas",
      });
    }

    if (hasFlammable || input.environment === "industria" || area >= 400) {
      equipmentList.push({
        name: "Extintor Sobre Rodas (Carreta PQS 20 kg ou Espuma) + Teste de Mangueiras",
        quantity: Math.max(1, Math.ceil(area / 600)),
        reason:
          input.mode === "simple"
            ? "Reforço de alta capacidade para áreas grandes ou com combustíveis e tintas."
            : "Unidade móvel de alto poder extintor e ensaio hidrostático anual em mangueiras de hidrante (NBR 12779).",
        norm: "ABNT NBR 12779",
        serviceId: "mangueiras-lge",
      });
      normsApplied.add("ABNT NBR 12779");
    }

    if (input.environment === "industria" || area >= 750) {
      fixedSystems.push(
        "Avaliação de Sistema Fixo (CO₂, FM-200, Novec ou Espuma) para áreas críticas/geradores",
        "Análise anual de LGE e certificação de conjuntos SCBA para brigada industrial"
      );
    }
  }

  const riskClassification: SizingResult["riskClassification"] = isOffshore
    ? "Crítico / Offshore"
    : input.environment === "industria" || (hasFlammable && hasElectrical)
      ? "Alto"
      : input.environment === "comercio" || hasKitchen
        ? "Médio"
        : "Baixo";

  const estimatedComplianceScore =
    input.situation === "novo" ? 45 : input.situation === "recarga" ? 58 : input.situation === "hidrostatico" ? 50 : 62;

  const envLabelMap: Record<SizingInput["environment"], string> = {
    residencia: "Residência / Condomínio",
    comercio: "Comércio / Escritório",
    cozinha: "Restaurante / Cozinha Profissional",
    industria: "Indústria / Galpão Logístico",
    offshore: "Embarcação / Plataforma Offshore",
  };

  const maintenanceCalendar = [
    { period: "Mensal", action: "Conferência visual rápida: ponteiro no verde, lacre intacto e acesso livre." },
    { period: "Anual (12 meses)", action: "Recarga oficial com selo INMETRO, teste de mangueiras e inspeção de sistemas." },
    { period: "A cada 5 anos", action: "Teste Hidrostático obrigatório nos cilindros e pintura anticorrosiva." },
  ];

  if (isOffshore) {
    maintenanceCalendar.push({
      period: "Anual / Bienal Naval",
      action: "Certificação DNV / ABS / Lloyd's de SCBA, EEBD, sistemas fixos CO₂, coletes e LGE.",
    });
  }

  const summaryItems = equipmentList.map((e) => `${e.quantity}x ${e.name}`).join("; ");
  const whatsappText = `Olá Guaraex! Usei o Dimensionador IA no site para *${envLabelMap[input.environment]}* (${area} m², ${floors} pavimento(s)). Recomendação preliminar: ${summaryItems}. Gostaria de um orçamento oficial!`;

  return {
    summaryTitle: `Plano Preliminar — ${envLabelMap[input.environment]}`,
    summaryPlain:
      input.mode === "simple"
        ? `Para proteger seus ${area} m² (${floors} andar${floors > 1 ? "es" : ""}) com tranquilidade e dentro da lei, preparamos a lista exata de equipamentos e cuidados recomendados pela Guaraex.`
        : `Dimensionamento orientativo para ${envLabelMap[input.environment]} (${area} m², ${floors} pavimento(s), grau de risco ${riskClassification}) alinhado às normas vigentes e sujeito à vistoria técnica in loco.`,
    riskClassification,
    estimatedComplianceScore,
    equipmentList,
    fixedSystems,
    maintenanceCalendar,
    normsApplied: Array.from(normsApplied),
    whatsappText,
  };
}

export function analyzeVisualInspection(input: VisualInspectionInput): VisualInspectionResult {
  const { checklist, visionMetrics, mode, scenario } = input;
  const findings: VisualInspectionResult["findings"] = [];
  let score = 100;

  // Apply real image computer vision cues if an image was uploaded
  if (visionMetrics) {
    if (visionMetrics.brightness < 45) {
      findings.push({
        label: "Iluminação da Foto",
        severity: "warn",
        detail: "A imagem está um pouco escura. Para confirmação visual definitiva, a equipe técnica pode validar presencialmente ou via foto com flash.",
      });
    } else {
      findings.push({
        label: "Leitura Óptica da Imagem",
        severity: "ok",
        detail: `Imagem "${visionMetrics.fileName || "captura"}" processada com nitidez ${Math.round(visionMetrics.sharpness)}% e leitura cromática ativa.`,
      });
    }

    if (visionMetrics.rustRatio > 14 && !checklist.rustOrDent) {
      score -= 18;
      findings.push({
        label: "Indício Cromático de Oxidação / Desgaste",
        severity: "warn",
        detail: `A análise de pixels detectou ${visionMetrics.rustRatio.toFixed(1)}% de tons alaranjados/ferruginosos. Em cidades litorâneas como Guarapari, a maresia exige inspeção da pintura e teste hidrostático.`,
      });
    }

    if (visionMetrics.greenRatio >= 1.2 && checklist.gaugeInGreen === "sim") {
      findings.push({
        label: "Faixa Verde Detectada",
        severity: "ok",
        detail: "Presença cromática compatível com zona operacional verde identificada na imagem.",
      });
    }
  }

  if (scenario === "sample-low-pressure" || checklist.gaugeInGreen === "nao") {
    score -= 45;
    findings.push({
      label: "Pressão Fora da Faixa Verde (Manômetro)",
      severity: "critical",
      detail:
        mode === "simple"
          ? "O ponteiro está fora do verde! Isso significa que o extintor pode falhar se houver um incêndio agora."
          : "Despressurização ou sobrepressurização detectada no indicador. Equipamento reprovado na inspeção de 1º nível (ABNT NBR 12962).",
    });
  } else if (checklist.gaugeInGreen === "sem-manometro") {
    findings.push({
      label: "Cilindro Sem Manômetro (Ex.: CO₂)",
      severity: "ok",
      detail:
        mode === "simple"
          ? "Extintores de gás CO₂ não têm reloginho — a checagem é feita pesando o cilindro na balança."
          : "Equipamento de alta pressão (CO₂): verificação obrigatória por pesagem periódica (limite de perda ≤ 10% da carga nominal).",
    });
  } else {
    findings.push({
      label: "Pressão do Manômetro",
      severity: "ok",
      detail: "Ponteiro na zona verde — pressão operacional adequada.",
    });
  }

  if (!checklist.sealIntact) {
    score -= 30;
    findings.push({
      label: "Lacre ou Pino Violado",
      severity: "critical",
      detail:
        mode === "simple"
          ? "Sem o lacre intacto, não dá para ter certeza de que o extintor ainda está cheio. Precisa de recarga imediata."
          : "Violação do lacre inviolável exige encaminhamento imediato para manutenção de 2º nível (recarga e nova selagem INMETRO).",
    });
  } else {
    findings.push({
      label: "Lacre e Pino de Segurança",
      severity: "ok",
      detail: "Lacre preservado e pino corretamente posicionado.",
    });
  }

  if (scenario === "sample-expired-rust" || checklist.rechargeExpired) {
    score -= 35;
    findings.push({
      label: "Validade Anual Vencida",
      severity: "critical",
      detail:
        mode === "simple"
          ? "Passou de 1 ano da última recarga. Além do risco de segurança, pode gerar multa na vistoria dos Bombeiros."
          : "Manutenção de 2º nível vencida (> 12 meses). Obrigatória recarga em oficina certificada INMETRO para conformidade legal.",
    });
  }

  if (scenario === "sample-expired-rust" || checklist.rustOrDent) {
    score -= 25;
    findings.push({
      label: "Corrosão / Ferrugem ou Amassado",
      severity: "warn",
      detail:
        mode === "simple"
          ? "Ferrugem ou batidas enfraquecem o metal. Recomendamos o Teste Hidrostático e pintura nova anticorrosiva."
          : "Sinais de corrosão ou deformação mecânica requerem ensaio hidrostático (manutenção de 3º nível) e pintura anticorrosiva padrão marítimo.",
    });
  }

  if (checklist.offshoreUnit) {
    findings.push({
      label: "Requisitos Offshore / Marítimo",
      severity: "warn",
      detail: "Unidades marítimas exigem certificação anual com laudo reconhecido por DNV, ABS ou Lloyd's Register.",
    });
  }

  score = Math.max(12, Math.min(100, score));
  const status: VisualInspectionResult["status"] = score >= 82 ? "APROVADO" : score >= 55 ? "ATENCAO" : "CRITICO";

  const statusLabel =
    status === "APROVADO"
      ? "Equipamento em Conformidade Preliminar"
      : status === "ATENCAO"
        ? "Requer Revisão Preventiva em Breve"
        : "Ação Urgente — Recarga / Manutenção Necessária";

  const headline =
    status === "APROVADO"
      ? "Tudo certo na checagem rápida!"
      : status === "ATENCAO"
        ? "Identificamos pontos de atenção que merecem cuidado."
        : "Este equipamento não está seguro para uso imediato.";

  const plainExplanation =
    status === "APROVADO"
      ? "Pelos dados e pela foto analisados, seu equipamento aparenta estar pronto para uso. Lembre-se de acompanhar a data anual da etiqueta e registrar no Radar de Validade abaixo!"
      : status === "ATENCAO"
        ? "O equipamento ainda não está em estado crítico, mas encontramos indícios de desgaste ou necessidade de verificação técnica. Agendar uma visita preventiva evita falhas e multas."
        : "Encontramos sinais claros de que este equipamento precisa passar pela oficina certificada da Guaraex (INMETRO). Podemos recolher, fornecer reserva e devolver certificado.";

  const technicalReport = `Triagem preliminar assistida por IA (Score ${score}/100 | Status: ${status}). Conformidade avaliada segundo critérios visuais da ABNT NBR 12962, Portaria INMETRO e diretrizes SOLAS quando aplicável. Este diagnóstico não substitui o laudo técnico presencial assinado por responsável habilitado.`;

  const nextActions =
    status === "APROVADO"
      ? [
          "Mantenha o equipamento desobstruído e com sinalização visível.",
          "Cadastre a data da última recarga no Radar de Validade aqui no site.",
          "Repita a inspeção visual simples uma vez por mês.",
        ]
      : [
          "Solicite coleta e recarga certificada INMETRO com a Guaraex.",
          checklist.rustOrDent
            ? "Inclua Teste Hidrostático (3º nível) e pintura anticorrosiva."
            : "Confirme o prazo do teste hidrostático de 5 anos no cilindro.",
          "Peça extintor reserva durante a manutenção para não ficar desprotegido.",
        ];

  const recommendedServiceId = checklist.offshoreUnit
    ? "cilindros-co2-45kg"
    : checklist.rustOrDent
      ? "pintura-cilindros"
      : "extintores-portateis-rodas";

  const recommendedServiceTitle = checklist.rustOrDent
    ? "Recarga + Teste Hidrostático e Pintura Anticorrosiva"
    : "Inspeção e Recarga Certificada INMETRO";

  const whatsappText = `Olá Guaraex! Fiz a Inspeção Visual com IA no site. Resultado: *${status}* (Score ${score}/100). Situação: ${findings
    .filter((f) => f.severity !== "ok")
    .map((f) => f.label)
    .join(", ") || "Revisão preventiva"}. Gostaria de agendar atendimento técnico.`;

  return {
    status,
    statusLabel,
    score,
    headline,
    plainExplanation,
    technicalReport,
    findings,
    nextActions,
    recommendedServiceId,
    recommendedServiceTitle,
    whatsappText,
  };
}
