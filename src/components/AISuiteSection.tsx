"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Calculator,
  Camera,
  CalendarClock,
  Send,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Upload,
  Plus,
  Trash2,
  PhoneCall,
  ShoppingBag,
  FileCheck2,
  RotateCcw,
} from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";
import { INITIAL_SAMPLE_FLEET, type FleetItem } from "@/data/guaraex";
import type {
  ConsultResponse,
  SizingResult,
  VisualInspectionResult,
} from "@/lib/guaraex-ai-engine";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  norms?: string[];
  recommendedServices?: { id: string; title: string }[];
  quickFollowUps?: string[];
  whatsappSummary?: string;
}

const STARTER_PROMPTS = [
  "Qual a diferença entre extintor ABC e CO₂?",
  "Quando preciso fazer recarga e teste hidrostático?",
  "Quais certificações offshore a Guaraex tem (DNV, ABS, Lloyd's)?",
  "Qual extintor usar em cozinha de restaurante?",
];

const FLEET_STORAGE_KEY = "guaraex_fleet_v1";

function addMonths(dateStr: string, months: number): Date {
  const d = new Date(`${dateStr}T12:00:00`);
  d.setMonth(d.getMonth() + months);
  return d;
}

function diffDaysFromToday(target: Date): number {
  const now = new Date();
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDateBR(date: Date): string {
  return date.toLocaleDateString("pt-BR");
}

async function analyzeImageFileWithCanvas(file: File) {
  return new Promise<{
    previewUrl: string;
    metrics: {
      greenRatio: number;
      redRatio: number;
      yellowRatio: number;
      rustRatio: number;
      brightness: number;
      sharpness: number;
      fileName: string;
    };
  }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler imagem"));
    reader.onload = () => {
      const previewUrl = String(reader.result);
      const img = new Image();
      img.onerror = () => reject(new Error("Imagem inválida"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxDim = 240;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.max(32, Math.round(img.width * scale));
        canvas.height = Math.max(32, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({
            previewUrl,
            metrics: {
              greenRatio: 2,
              redRatio: 10,
              yellowRatio: 2,
              rustRatio: 4,
              brightness: 130,
              sharpness: 75,
              fileName: file.name,
            },
          });
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);

        let totalPixels = 0;
        let greenPx = 0;
        let redPx = 0;
        let yellowPx = 0;
        let rustPx = 0;
        let brightnessSum = 0;
        let edgeSum = 0;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            totalPixels++;

            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            brightnessSum += lum;

            if (g > 85 && g > r * 1.18 && g > b * 1.18) greenPx++;
            if (r > 130 && r > g * 1.4 && r > b * 1.4) redPx++;
            if (r > 165 && g > 145 && b < 110) yellowPx++;
            if (r > 95 && r < 185 && g > 45 && g < 115 && b < 70 && r > g * 1.35) rustPx++;

            if (x > 0) {
              const prevIdx = idx - 4;
              const prevLum =
                0.299 * data[prevIdx] + 0.587 * data[prevIdx + 1] + 0.114 * data[prevIdx + 2];
              edgeSum += Math.abs(lum - prevLum);
            }
          }
        }

        const safeTotal = Math.max(1, totalPixels);
        resolve({
          previewUrl,
          metrics: {
            greenRatio: Number(((greenPx / safeTotal) * 100).toFixed(2)),
            redRatio: Number(((redPx / safeTotal) * 100).toFixed(2)),
            yellowRatio: Number(((yellowPx / safeTotal) * 100).toFixed(2)),
            rustRatio: Number(((rustPx / safeTotal) * 100).toFixed(2)),
            brightness: Math.round(brightnessSum / safeTotal),
            sharpness: Math.min(99, Math.max(35, Math.round((edgeSum / safeTotal) * 3.8))),
            fileName: file.name,
          },
        });
      };
      img.src = previewUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function AISuiteSection() {
  const { readingMode, activeAITab, setActiveAITab, addQuoteItem, setIsQuoteOpen } = useGuaraex();
  const isSimple = readingMode === "simple";

  // 1. COPILOT STATE
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Olá! Sou o Consultor Inteligente da Guaraex (Guarapari Extintores). Pergunte qualquer coisa — desde qual extintor usar em casa ou restaurante até certificações offshore DNV, ABS e Lloyd's.",
      norms: ["INMETRO", "ISO 9001", "DNV / ABS / Lloyd's"],
      quickFollowUps: STARTER_PROMPTS.slice(0, 3),
    },
  ]);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, chatLoading]);

  const sendChatMessage = async (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text || chatLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await fetch("/api/ai/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          mode: readingMode,
          history: messages.slice(-4).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as ConsultResponse;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply || "Desculpe, tente reformular sua pergunta.",
          norms: data.norms,
          recommendedServices: data.recommendedServices,
          quickFollowUps: data.quickFollowUps,
          whatsappSummary: data.whatsappSummary,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            "Ops! Tivemos uma instabilidade momentânea. Você pode tentar novamente ou chamar nossa equipe direto no WhatsApp (27) 99777-2030.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // 2. DIMENSIONADOR STATE
  const [envType, setEnvType] = useState<"residencia" | "comercio" | "cozinha" | "industria" | "offshore">("comercio");
  const [areaSqm, setAreaSqm] = useState(180);
  const [floors, setFloors] = useState(1);
  const [risks, setRisks] = useState<string[]>(["eletrico"]);
  const [situation, setSituation] = useState<"novo" | "recarga" | "hidrostatico" | "certificacao-offshore">("recarga");
  const [sizingLoading, setSizingLoading] = useState(false);
  const [sizingResult, setSizingResult] = useState<SizingResult | null>(null);

  const toggleRisk = (r: string) => {
    setRisks((prev) => (prev.includes(r) ? prev.filter((item) => item !== r) : [...prev, r]));
  };

  const runSizingAI = async () => {
    setSizingLoading(true);
    try {
      const res = await fetch("/api/ai/dimensionar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          environment: envType,
          areaSqm,
          floors,
          risks,
          situation,
          mode: readingMode,
        }),
      });
      const data = (await res.json()) as SizingResult;
      setSizingResult(data);
    } finally {
      setSizingLoading(false);
    }
  };

  // 3. VISUAL INSPECTION STATE
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [visionMetrics, setVisionMetrics] = useState<{
    greenRatio: number;
    redRatio: number;
    yellowRatio: number;
    rustRatio: number;
    brightness: number;
    sharpness: number;
    fileName?: string;
  } | null>(null);
  const [gaugeInGreen, setGaugeInGreen] = useState<"sim" | "nao" | "sem-manometro">("sim");
  const [sealIntact, setSealIntact] = useState(true);
  const [rechargeExpired, setRechargeExpired] = useState(false);
  const [rustOrDent, setRustOrDent] = useState(false);
  const [offshoreUnit, setOffshoreUnit] = useState(false);
  const [inspectLoading, setInspectLoading] = useState(false);
  const [inspectResult, setInspectResult] = useState<VisualInspectionResult | null>(null);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const analyzed = await analyzeImageFileWithCanvas(file);
      setPhotoPreview(analyzed.previewUrl);
      setVisionMetrics(analyzed.metrics);
    } catch {
      // Ignore corrupt upload
    }
  };

  const runInspectionAI = async (scenario: "upload" | "sample-ok" | "sample-low-pressure" | "sample-expired-rust" = "upload") => {
    setInspectLoading(true);
    const effectiveChecklist =
      scenario === "sample-ok"
        ? { gaugeInGreen: "sim" as const, sealIntact: true, rechargeExpired: false, rustOrDent: false, offshoreUnit: false }
        : scenario === "sample-low-pressure"
          ? { gaugeInGreen: "nao" as const, sealIntact: false, rechargeExpired: false, rustOrDent: false, offshoreUnit: false }
          : scenario === "sample-expired-rust"
            ? { gaugeInGreen: "sim" as const, sealIntact: true, rechargeExpired: true, rustOrDent: true, offshoreUnit: true }
            : { gaugeInGreen, sealIntact, rechargeExpired, rustOrDent, offshoreUnit };

    if (scenario !== "upload") {
      setGaugeInGreen(effectiveChecklist.gaugeInGreen);
      setSealIntact(effectiveChecklist.sealIntact);
      setRechargeExpired(effectiveChecklist.rechargeExpired);
      setRustOrDent(effectiveChecklist.rustOrDent);
      setOffshoreUnit(effectiveChecklist.offshoreUnit);
    }

    try {
      const res = await fetch("/api/ai/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario,
          mode: readingMode,
          visionMetrics: scenario === "upload" ? visionMetrics ?? undefined : undefined,
          checklist: effectiveChecklist,
        }),
      });
      const data = (await res.json()) as VisualInspectionResult;
      setInspectResult(data);
    } finally {
      setInspectLoading(false);
    }
  };

  // 4. FLEET VALIDITY RADAR STATE (Persisted in localStorage)
  const [fleet, setFleet] = useState<FleetItem[]>(INITIAL_SAMPLE_FLEET);
  const [newTag, setNewTag] = useState("");
  const [newEquipment, setNewEquipment] = useState("Extintor Pó ABC 6 kg");
  const [newLocation, setNewLocation] = useState("");
  const [newLastRecharge, setNewLastRecharge] = useState("2026-04-01");
  const [newLastHydro, setNewLastHydro] = useState("2023-04-01");
  const [newSector, setNewSector] = useState<"Onshore" | "Offshore">("Onshore");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FLEET_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FleetItem[];
        if (Array.isArray(parsed) && parsed.length > 0) setFleet(parsed);
      }
    } catch {
      // keep default
    }
  }, []);

  const persistFleet = (next: FleetItem[]) => {
    setFleet(next);
    try {
      localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota
    }
  };

  const addFleetItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTag.trim() || !newLocation.trim()) return;
    const item: FleetItem = {
      id: `gx-${Date.now()}`,
      tag: newTag.trim().toUpperCase(),
      equipment: newEquipment,
      location: newLocation.trim(),
      lastRecharge: newLastRecharge,
      lastHydroTest: newLastHydro,
      sector: newSector,
    };
    persistFleet([item, ...fleet]);
    setNewTag("");
    setNewLocation("");
  };

  const evaluatedFleet = fleet.map((item) => {
    const nextRecharge = addMonths(item.lastRecharge, 12);
    const nextHydro = addMonths(item.lastHydroTest, 60);
    const rechargeDays = diffDaysFromToday(nextRecharge);
    const hydroDays = diffDaysFromToday(nextHydro);
    const minDays = Math.min(rechargeDays, hydroDays);
    const status: "ok" | "soon" | "expired" =
      minDays < 0 ? "expired" : minDays <= 45 ? "soon" : "ok";
    return { ...item, nextRecharge, nextHydro, rechargeDays, hydroDays, status };
  });

  const expiredCount = evaluatedFleet.filter((i) => i.status === "expired").length;
  const soonCount = evaluatedFleet.filter((i) => i.status === "soon").length;
  const compliancePct =
    evaluatedFleet.length === 0
      ? 100
      : Math.round(
          ((evaluatedFleet.length - expiredCount - soonCount * 0.4) / evaluatedFleet.length) * 100
        );

  const tabs = [
    {
      id: "copilot" as const,
      label: "Consultor IA 24h",
      short: "Tire dúvidas na hora",
      icon: Sparkles,
    },
    {
      id: "dimensionar" as const,
      label: "Dimensionador IA",
      short: "Quantos extintores preciso?",
      icon: Calculator,
    },
    {
      id: "inspect" as const,
      label: "Inspeção por Foto",
      short: "Cheque seu extintor",
      icon: Camera,
    },
    {
      id: "radar" as const,
      label: "Radar de Validade",
      short: "Controle seus prazos",
      icon: CalendarClock,
    },
  ];

  return (
    <section id="ia-studio" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#1D1D1F] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C82820]" aria-hidden="true" />
            GUARAEX INTELLIGENCE • 4 FERRAMENTAS REAIS E GRATUITAS
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-5xl">
            Inteligência Artificial que{" "}
            <span className="text-[#C82820]">resolve de verdade.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {isSimple
              ? "Criamos 4 ferramentas inteligentes super fáceis de usar para você descobrir qual extintor comprar, conferir se o seu está bom e nunca mais perder o prazo de recarga."
              : "Suíte de engenharia assistida por IA alinhada às normas ABNT NBR 12693, NBR 12962, NBR 12779, INMETRO e SOLAS/IMO para atendimento imediato onshore e offshore."}
          </p>
        </div>

        {/* Apple-style Segmented Studio Switcher */}
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeAITab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveAITab(tab.id)}
                className={`focus-ring flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-xl shadow-black/10"
                    : "border-black/[0.08] bg-white text-[#1D1D1F] hover:border-black/20"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    active ? "bg-[#C82820] text-white" : "bg-[#F5F5F7] text-[#1D1D1F]"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{tab.label}</p>
                  <p className={`truncate text-xs ${active ? "text-white/70" : "text-[#6E6E73]"}`}>
                    {tab.short}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Studio Workspace Container */}
        <div className="mt-6 overflow-hidden rounded-[32px] border border-black/10 bg-white shadow-2xl shadow-black/[0.05]">
          {/* ================= TAB 1: COPILOT IA ================= */}
          {activeAITab === "copilot" && (
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-black/[0.08] bg-[#FAFAFC] p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
                <p className="text-xs font-bold tracking-widest text-[#C82820] uppercase">
                  Consultor Especialista 24/7
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  Pergunte como se falasse com um engenheiro.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                  Treinado com todo o portfólio oficial da Guaraex (onshore e offshore) e normas
                  brasileiras e marítimas.
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-wide text-[#6E6E73] uppercase">
                    Toque em uma pergunta pronta:
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendChatMessage(prompt)}
                        className="focus-ring cursor-pointer rounded-2xl border border-black/[0.08] bg-white px-4 py-3 text-left text-xs font-medium text-[#1D1D1F] transition-all hover:border-[#C82820]/40 hover:bg-[#C82820]/[0.03]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:col-span-8">
                <div
                  ref={chatScrollRef}
                  className="flex h-[430px] flex-col gap-4 overflow-y-auto p-6 sm:p-8"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[90%] rounded-3xl px-5 py-4 text-sm leading-relaxed whitespace-pre-line sm:max-w-[82%] ${
                          msg.role === "user"
                            ? "bg-[#1D1D1F] text-white"
                            : "border border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F]"
                        }`}
                      >
                        {msg.content}
                      </div>

                      {msg.role === "assistant" && msg.norms && msg.norms.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {msg.norms.map((norm) => (
                            <span
                              key={norm}
                              className="rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[11px] font-semibold text-[#6E6E73]"
                            >
                              {norm}
                            </span>
                          ))}
                        </div>
                      )}

                      {msg.role === "assistant" && msg.recommendedServices && msg.recommendedServices.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {msg.recommendedServices.map((srv) => (
                            <button
                              key={srv.id}
                              type="button"
                              onClick={() => {
                                addQuoteItem({ id: srv.id, title: srv.title });
                                setIsQuoteOpen(true);
                              }}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C82820]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#C82820] hover:bg-[#C82820] hover:text-white"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                              + Orçar: {srv.title}
                            </button>
                          ))}
                          {msg.whatsappSummary && (
                            <a
                              href={buildWhatsAppUrl(msg.whatsappSummary)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#15803D]"
                            >
                              <PhoneCall className="h-3.5 w-3.5" />
                              Falar no WhatsApp
                            </a>
                          )}
                        </div>
                      )}

                      {msg.role === "assistant" && msg.quickFollowUps && msg.quickFollowUps.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.quickFollowUps.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => sendChatMessage(q)}
                              className="cursor-pointer rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex items-center gap-2 text-xs font-medium text-[#6E6E73]">
                      <Loader2 className="h-4 w-4 animate-spin text-[#C82820]" />
                      Guaraex AI analisando normas e recomendações...
                    </div>
                  )}
                </div>

                {/* Chat Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendChatMessage();
                  }}
                  className="flex items-center gap-2 border-t border-black/[0.08] bg-white p-4 sm:px-6"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Escreva sua dúvida aqui (ex.: quantos extintores para loja de 200 m²?)..."
                    aria-label="Digite sua pergunta para o Consultor IA"
                    className="focus-ring flex-1 rounded-full border border-black/15 bg-[#F5F5F7] px-5 py-3 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73]"
                  />
                  <button
                    type="submit"
                    disabled={chatLoading || !chatInput.trim()}
                    className="focus-ring inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#C82820] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#A61E17] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Enviar</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ================= TAB 2: DIMENSIONADOR IA ================= */}
          {activeAITab === "dimensionar" && (
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-black/[0.08] p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
                <p className="text-xs font-bold tracking-widest text-[#C82820] uppercase">
                  Calculadora Inteligente NBR 12693 & SOLAS
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  Responda 3 passos simples e receba o plano completo.
                </h3>

                {/* Step 1: Environment */}
                <div className="mt-6">
                  <label className="block text-sm font-semibold text-[#1D1D1F]">
                    1. Onde você precisa de proteção?
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {[
                      { id: "residencia", label: "Casa / Condomínio" },
                      { id: "comercio", label: "Loja / Escritório" },
                      { id: "cozinha", label: "Restaurante / Cozinha" },
                      { id: "industria", label: "Indústria / Galpão" },
                      { id: "offshore", label: "Navio / Offshore" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setEnvType(opt.id as typeof envType)
                        }
                        className={`focus-ring cursor-pointer rounded-2xl border px-3.5 py-3 text-left text-xs font-semibold transition-all ${
                          envType === opt.id
                            ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                            : "border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:border-black/25"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Area & Floors */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="area-range"
                      className="flex items-center justify-between text-sm font-semibold text-[#1D1D1F]"
                    >
                      <span>2. Tamanho aproximado</span>
                      <span className="text-[#C82820]">{areaSqm} m²</span>
                    </label>
                    <input
                      id="area-range"
                      type="range"
                      min={30}
                      max={3000}
                      step={30}
                      value={areaSqm}
                      onChange={(e) => setAreaSqm(Number(e.target.value))}
                      className="mt-2.5 w-full accent-[#C82820]"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-[#6E6E73]">
                      <span>30 m² (Pequeno)</span>
                      <span>3.000 m² (Grande)</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="floors-input"
                      className="block text-sm font-semibold text-[#1D1D1F]"
                    >
                      Andares / Conveses
                    </label>
                    <div className="mt-2 flex items-center gap-2">
                      {[1, 2, 3, 5, 10].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFloors(num)}
                          className={`h-10 flex-1 cursor-pointer rounded-xl border text-xs font-bold transition-all ${
                            floors === num
                              ? "border-[#C82820] bg-[#C82820] text-white"
                              : "border-black/10 bg-[#F5F5F7] text-[#1D1D1F]"
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 3: Specific Risks & Current Situation */}
                <div className="mt-6">
                  <span className="block text-sm font-semibold text-[#1D1D1F]">
                    3. O que existe no local? (marque o que tiver)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {[
                      { id: "eletrico", label: "Quadros Elétricos / Computadores" },
                      { id: "inflamavel", label: "Combustíveis / Tintas / Óleo" },
                      { id: "cozinha", label: "Fritadeira / Cozinha Industrial" },
                    ].map((risk) => {
                      const active = risks.includes(risk.id);
                      return (
                        <button
                          key={risk.id}
                          type="button"
                          onClick={() => toggleRisk(risk.id)}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                            active
                              ? "border-[#C82820] bg-[#C82820]/10 text-[#A61E17]"
                              : "border-black/10 bg-white text-[#1D1D1F]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {risk.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="situation-select"
                    className="block text-sm font-semibold text-[#1D1D1F]"
                  >
                    Qual sua necessidade hoje?
                  </label>
                  <select
                    id="situation-select"
                    value={situation}
                    onChange={(e) => setSituation(e.target.value as typeof situation)}
                    className="focus-ring mt-2 w-full rounded-2xl border border-black/15 bg-[#F5F5F7] px-4 py-3 text-sm font-medium text-[#1D1D1F]"
                  >
                    <option value="novo">Instalação nova / Primeira compra</option>
                    <option value="recarga">Recarga anual (12 meses) / Selo INMETRO</option>
                    <option value="hidrostatico">Teste Hidrostático (5 anos) + Pintura</option>
                    <option value="certificacao-offshore">Certificação Offshore (DNV / ABS / Lloyd&apos;s)</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={runSizingAI}
                  disabled={sizingLoading}
                  className="focus-ring mt-7 flex w-full min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-black"
                >
                  {sizingLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Calculator className="h-4 w-4 text-[#FACC15]" />
                  )}
                  <span>{sizingLoading ? "Calculando com IA..." : "Gerar Plano Inteligente Agora"}</span>
                </button>
              </div>

              {/* Right Result Panel */}
              <div className="bg-[#FAFAFC] p-6 sm:p-8 lg:col-span-6">
                {!sizingResult ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white p-8 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#C82820]">
                      <FileCheck2 className="h-7 w-7" />
                    </div>
                    <h4 className="mt-4 text-lg font-semibold text-[#1D1D1F]">
                      Seu Relatório Preliminar aparecerá aqui
                    </h4>
                    <p className="mt-2 max-w-sm text-sm text-[#6E6E73]">
                      Escolha o tipo de ambiente e clique em &ldquo;Gerar Plano Inteligente Agora&rdquo; para
                      ver quantidades exatas, normas aplicadas e calendário de manutenção.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#C82820]/10 px-3 py-1 text-xs font-bold text-[#C82820]">
                        Grau de Risco: {sizingResult.riskClassification}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {sizingResult.normsApplied.slice(0, 3).map((n) => (
                          <span
                            key={n}
                            className="rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#6E6E73]"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-[#1D1D1F]">
                        {sizingResult.summaryTitle}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                        {sizingResult.summaryPlain}
                      </p>
                    </div>

                    {/* Equipment List */}
                    <div className="space-y-2.5">
                      {sizingResult.equipmentList.map((eq) => (
                        <div
                          key={eq.name}
                          className="rounded-2xl border border-black/[0.08] bg-white p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-[#1D1D1F]">{eq.name}</p>
                              <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                                {eq.reason}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-xl bg-[#1D1D1F] px-3 py-1.5 text-xs font-bold text-white">
                              {eq.quantity}x
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {sizingResult.fixedSystems.length > 0 && (
                      <div className="rounded-2xl bg-[#0B0D10] p-4 text-white">
                        <p className="text-xs font-bold tracking-wide text-[#FACC15] uppercase">
                          Sistemas Especiais Recomendados
                        </p>
                        <ul className="mt-2 space-y-1 text-xs text-white/85">
                          {sizingResult.fixedSystems.map((s) => (
                            <li key={s}>• {s}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          sizingResult.equipmentList.forEach((eq) =>
                            addQuoteItem({ id: `${eq.serviceId}-${eq.name}`, title: eq.name }, eq.quantity)
                          );
                          setIsQuoteOpen(true);
                        }}
                        className="focus-ring flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      >
                        <ShoppingBag className="h-4 w-4 text-[#C82820]" />
                        Adicionar Tudo ao Orçamento
                      </button>

                      <a
                        href={buildWhatsAppUrl(sizingResult.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C82820] px-5 py-3 text-xs font-semibold text-white hover:bg-[#A61E17]"
                      >
                        <PhoneCall className="h-4 w-4" />
                        Enviar Plano no WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= TAB 3: INSPEÇÃO VISUAL POR FOTO ================= */}
          {activeAITab === "inspect" && (
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-black/[0.08] p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
                <p className="text-xs font-bold tracking-widest text-[#C82820] uppercase">
                  Inspeção Visual Assistida por IA
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  Envie uma foto do extintor ou teste um cenário agora.
                </h3>
                <p className="mt-2 text-sm text-[#6E6E73]">
                  Nosso sistema lê as cores e a nitidez da foto direto no seu navegador e combina
                  com o checklist normativo para gerar um diagnóstico imediato.
                </p>

                {/* Upload Dropzone */}
                <label className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-black/15 bg-[#F5F5F7] p-6 text-center transition-colors hover:border-[#C82820]">
                  <Upload className="h-7 w-7 text-[#C82820]" aria-hidden="true" />
                  <span className="mt-2 text-sm font-semibold text-[#1D1D1F]">
                    Clique para tirar ou escolher uma foto do extintor
                  </span>
                  <span className="mt-1 text-xs text-[#6E6E73]">
                    JPG, PNG ou WebP • Privado (processado localmente no navegador)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>

                {photoPreview && visionMetrics && (
                  <div className="mt-4 flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-3">
                    <img
                      src={photoPreview}
                      alt="Prévia do extintor enviado"
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1 text-xs">
                      <p className="truncate font-semibold text-[#1D1D1F]">
                        {visionMetrics.fileName}
                      </p>
                      <p className="mt-1 text-[#6E6E73]">
                        Nitidez: <strong>{visionMetrics.sharpness}%</strong> • Verde:{" "}
                        <strong>{visionMetrics.greenRatio}%</strong> • Oxidação:{" "}
                        <strong>{visionMetrics.rustRatio}%</strong>
                      </p>
                    </div>
                  </div>
                )}

                {/* Quick Checklist */}
                <div className="mt-5 space-y-3 rounded-2xl border border-black/[0.08] bg-[#FAFAFC] p-4">
                  <p className="text-xs font-bold tracking-wide text-[#1D1D1F] uppercase">
                    Confirme rapidamente o que você vê:
                  </p>

                  <div>
                    <span className="block text-xs font-medium text-[#6E6E73]">
                      O ponteiro do reloginho (manômetro) está no VERDE?
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {[
                        { id: "sim", label: "Sim, no verde" },
                        { id: "nao", label: "Fora do verde" },
                        { id: "sem-manometro", label: "É CO₂ (sem relógio)" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setGaugeInGreen(opt.id as typeof gaugeInGreen)}
                          className={`cursor-pointer rounded-xl border px-2 py-2 text-[11px] font-semibold ${
                            gaugeInGreen === opt.id
                              ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                              : "border-black/10 bg-white text-[#1D1D1F]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 bg-white p-2.5">
                      <input
                        type="checkbox"
                        checked={sealIntact}
                        onChange={(e) => setSealIntact(e.target.checked)}
                        className="h-4 w-4 accent-[#16A34A]"
                      />
                      <span>Lacre intacto</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 bg-white p-2.5">
                      <input
                        type="checkbox"
                        checked={rechargeExpired}
                        onChange={(e) => setRechargeExpired(e.target.checked)}
                        className="h-4 w-4 accent-[#C82820]"
                      />
                      <span>Passou de 1 ano</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 bg-white p-2.5">
                      <input
                        type="checkbox"
                        checked={rustOrDent}
                        onChange={(e) => setRustOrDent(e.target.checked)}
                        className="h-4 w-4 accent-[#C82820]"
                      />
                      <span>Ferrugem / amassado</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 bg-white p-2.5">
                      <input
                        type="checkbox"
                        checked={offshoreUnit}
                        onChange={(e) => setOffshoreUnit(e.target.checked)}
                        className="h-4 w-4 accent-[#1D1D1F]"
                      />
                      <span>Uso Offshore / Naval</span>
                    </label>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => runInspectionAI("upload")}
                  disabled={inspectLoading}
                  className="focus-ring mt-5 flex w-full min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-semibold text-white hover:bg-black"
                >
                  {inspectLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Camera className="h-4 w-4 text-[#FACC15]" />
                  )}
                  <span>Analisar Equipamento Agora</span>
                </button>

                {/* Instant Test Scenarios */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#6E6E73]">
                    Sem foto agora? Teste um exemplo:
                  </span>
                  <button
                    type="button"
                    onClick={() => runInspectionAI("sample-ok")}
                    className="cursor-pointer rounded-full bg-[#16A34A]/10 px-3 py-1 text-[11px] font-semibold text-[#15803D]"
                  >
                    Exemplo Aprovado
                  </button>
                  <button
                    type="button"
                    onClick={() => runInspectionAI("sample-low-pressure")}
                    className="cursor-pointer rounded-full bg-[#C82820]/10 px-3 py-1 text-[11px] font-semibold text-[#B91C1C]"
                  >
                    Exemplo Despressurizado
                  </button>
                  <button
                    type="button"
                    onClick={() => runInspectionAI("sample-expired-rust")}
                    className="cursor-pointer rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-900"
                  >
                    Exemplo Maresia Offshore
                  </button>
                </div>
              </div>

              {/* Right Inspection Result */}
              <div className="bg-[#FAFAFC] p-6 sm:p-8 lg:col-span-6">
                {!inspectResult ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white p-8 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#C82820]">
                      <Camera className="h-7 w-7" />
                    </div>
                    <h4 className="mt-4 text-lg font-semibold text-[#1D1D1F]">
                      Laudo Visual Preliminar da IA
                    </h4>
                    <p className="mt-2 max-w-sm text-sm text-[#6E6E73]">
                      Envie uma foto ou clique em um dos exemplos ao lado para receber a nota de
                      conformidade (0 a 100) e os passos exatos para manter tudo seguro.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-black/[0.08] bg-white p-5">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                            inspectResult.status === "APROVADO"
                              ? "bg-[#16A34A]/10 text-[#15803D]"
                              : inspectResult.status === "ATENCAO"
                                ? "bg-amber-500/15 text-amber-900"
                                : "bg-[#C82820]/10 text-[#B91C1C]"
                          }`}
                        >
                          {inspectResult.status === "APROVADO" ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : inspectResult.status === "ATENCAO" ? (
                            <AlertTriangle className="h-3.5 w-3.5" />
                          ) : (
                            <ShieldAlert className="h-3.5 w-3.5" />
                          )}
                          {inspectResult.statusLabel}
                        </span>
                        <h4 className="mt-2 text-lg font-semibold text-[#1D1D1F]">
                          {inspectResult.headline}
                        </h4>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold tracking-tight text-[#1D1D1F]">
                          {inspectResult.score}
                        </p>
                        <p className="text-[11px] font-medium text-[#6E6E73]">Score / 100</p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#1D1D1F]/80">
                      {isSimple ? inspectResult.plainExplanation : inspectResult.technicalReport}
                    </p>

                    <div className="space-y-2">
                      {inspectResult.findings.map((f) => (
                        <div
                          key={f.label}
                          className="rounded-2xl border border-black/[0.07] bg-white p-3.5 text-xs"
                        >
                          <p
                            className={`font-bold ${
                              f.severity === "ok"
                                ? "text-[#15803D]"
                                : f.severity === "warn"
                                  ? "text-amber-700"
                                  : "text-[#B91C1C]"
                            }`}
                          >
                            {f.label}
                          </p>
                          <p className="mt-1 text-[#6E6E73]">{f.detail}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          addQuoteItem({
                            id: inspectResult.recommendedServiceId,
                            title: inspectResult.recommendedServiceTitle,
                            note: `Triagem IA: ${inspectResult.status} (${inspectResult.score}/100)`,
                          });
                          setIsQuoteOpen(true);
                        }}
                        className="focus-ring flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-4 py-3 text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      >
                        <ShoppingBag className="h-4 w-4 text-[#C82820]" />
                        Orçar Serviço Indicado
                      </button>

                      <a
                        href={buildWhatsAppUrl(inspectResult.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C82820] px-4 py-3 text-xs font-semibold text-white hover:bg-[#A61E17]"
                      >
                        <PhoneCall className="h-4 w-4" />
                        Enviar Diagnóstico no WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= TAB 4: RADAR DE VALIDADE & FROTA ================= */}
          {activeAITab === "radar" && (
            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-black/[0.08] pb-6 md:flex-row md:items-center">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#C82820] uppercase">
                    Gestor Inteligente de Frota & Prazos (Salvo no seu Dispositivo)
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                    Radar Automático de Recargas (12 meses) e Testes Hidrostáticos (5 anos)
                  </h3>
                </div>

                {/* Live Compliance KPIs */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-2xl bg-[#F5F5F7] px-4 py-2.5 text-center">
                    <p className="text-xl font-bold text-[#1D1D1F]">{compliancePct}%</p>
                    <p className="text-[11px] font-medium text-[#6E6E73]">Conformidade</p>
                  </div>
                  <div className="rounded-2xl bg-[#C82820]/10 px-4 py-2.5 text-center">
                    <p className="text-xl font-bold text-[#C82820]">{expiredCount}</p>
                    <p className="text-[11px] font-medium text-[#A61E17]">Vencidos</p>
                  </div>
                  <div className="rounded-2xl bg-amber-500/15 px-4 py-2.5 text-center">
                    <p className="text-xl font-bold text-amber-800">{soonCount}</p>
                    <p className="text-[11px] font-medium text-amber-900">Vence em 45d</p>
                  </div>
                </div>
              </div>

              {/* Add New Equipment Form */}
              <form
                onSubmit={addFleetItem}
                className="mt-6 grid gap-3 rounded-3xl bg-[#F5F5F7] p-5 md:grid-cols-6"
              >
                <input
                  type="text"
                  required
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Código (ex.: EXT-09)"
                  className="rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F]"
                />
                <select
                  value={newEquipment}
                  onChange={(e) => setNewEquipment(e.target.value)}
                  className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-xs font-medium text-[#1D1D1F]"
                >
                  <option>Extintor Pó ABC 6 kg</option>
                  <option>Extintor CO₂ 6 kg</option>
                  <option>Extintor Água 10 L</option>
                  <option>Extintor Classe K</option>
                  <option>Cilindro CO₂ 45 kg (Fixo)</option>
                  <option>Conjunto SCBA / EEBD</option>
                  <option>Mangueira de Incêndio</option>
                </select>
                <input
                  type="text"
                  required
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="Local (ex.: Garagem Subsolo)"
                  className="rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F]"
                />
                <div>
                  <label className="block text-[10px] font-semibold text-[#6E6E73]">
                    Última Recarga
                  </label>
                  <input
                    type="date"
                    value={newLastRecharge}
                    onChange={(e) => setNewLastRecharge(e.target.value)}
                    className="w-full rounded-xl border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-[#6E6E73]">
                    Último Teste Hidro (5a)
                  </label>
                  <input
                    type="date"
                    value={newLastHydro}
                    onChange={(e) => setNewLastHydro(e.target.value)}
                    className="w-full rounded-xl border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F]"
                  />
                </div>
                <div className="flex gap-2">
                  <select
                    value={newSector}
                    onChange={(e) => setNewSector(e.target.value as "Onshore" | "Offshore")}
                    className="w-24 rounded-xl border border-black/10 bg-white px-2 py-2 text-xs font-medium text-[#1D1D1F]"
                  >
                    <option value="Onshore">Onshore</option>
                    <option value="Offshore">Offshore</option>
                  </select>
                  <button
                    type="submit"
                    className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#1D1D1F] px-3 py-2 text-xs font-semibold text-white hover:bg-black"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </button>
                </div>
              </form>

              {/* Fleet Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-black/10 text-[#6E6E73]">
                      <th className="py-3 font-semibold">Código</th>
                      <th className="py-3 font-semibold">Equipamento & Local</th>
                      <th className="py-3 font-semibold">Próx. Recarga (12m)</th>
                      <th className="py-3 font-semibold">Próx. Teste Hidro (5a)</th>
                      <th className="py-3 font-semibold">Status IA</th>
                      <th className="py-3 text-right font-semibold">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06]">
                    {evaluatedFleet.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FAFAFC]">
                        <td className="py-3.5 font-bold text-[#1D1D1F]">
                          {item.tag}
                          <span className="ml-1.5 rounded-md bg-[#F5F5F7] px-1.5 py-0.5 text-[10px] font-semibold text-[#6E6E73]">
                            {item.sector}
                          </span>
                        </td>
                        <td className="py-3.5">
                          <p className="font-semibold text-[#1D1D1F]">{item.equipment}</p>
                          <p className="text-[#6E6E73]">{item.location}</p>
                        </td>
                        <td className="py-3.5 font-medium text-[#1D1D1F]">
                          {formatDateBR(item.nextRecharge)}
                        </td>
                        <td className="py-3.5 font-medium text-[#1D1D1F]">
                          {formatDateBR(item.nextHydro)}
                        </td>
                        <td className="py-3.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                              item.status === "expired"
                                ? "bg-[#C82820]/10 text-[#B91C1C]"
                                : item.status === "soon"
                                  ? "bg-amber-500/15 text-amber-900"
                                  : "bg-[#16A34A]/10 text-[#15803D]"
                            }`}
                          >
                            {item.status === "expired"
                              ? "Vencido — Recarregar"
                              : item.status === "soon"
                                ? "Vence em breve"
                                : "Em dia"}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => persistFleet(fleet.filter((f) => f.id !== item.id))}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#6E6E73] hover:bg-black/5 hover:text-[#C82820]"
                            aria-label={`Remover ${item.tag}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer Actions for Fleet */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => persistFleet(INITIAL_SAMPLE_FLEET)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restaurar frota de demonstração
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Olá Guaraex! Acompanhei minha frota no Radar de Validade do site (${evaluatedFleet.length} itens monitorados, ${expiredCount} vencido(s) e ${soonCount} vencendo em breve): ${evaluatedFleet
                      .filter((i) => i.status !== "ok")
                      .map((i) => `${i.tag} - ${i.equipment}`)
                      .join(", ") || "Revisão preventiva"}. Gostaria de agendar recarga/inspeção!`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#C82820] px-6 py-3 text-xs font-semibold text-white hover:bg-[#A61E17]"
                >
                  <PhoneCall className="h-4 w-4" />
                  Solicitar Renovação dos Itens Pendentes no WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
