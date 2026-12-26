"use client";

import React, { useEffect, useState } from "react";
import {
  Home,
  Store,
  UtensilsCrossed,
  Factory,
  Anchor,
  Loader2,
  ShoppingBag,
  PhoneCall,
  Printer,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";
import { useGuaraex } from "../AccessibilityProvider";
import { FIRE_CLASSES } from "@/data/guaraex";
import type { SizingResult } from "@/lib/guaraex-ai-engine";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const ENV_OPTIONS = [
  { id: "residencia" as const, label: "Casa / Condomínio", icon: Home },
  { id: "comercio" as const, label: "Loja / Escritório", icon: Store },
  { id: "cozinha" as const, label: "Restaurante", icon: UtensilsCrossed },
  { id: "industria" as const, label: "Indústria", icon: Factory },
  { id: "offshore" as const, label: "Navio / Offshore", icon: Anchor },
];

export function ConfiguratorView() {
  const { readingMode, prefillEnv, addQuoteItem, setIsQuoteOpen } = useGuaraex();

  const [envType, setEnvType] = useState(prefillEnv);
  const [areaSqm, setAreaSqm] = useState(180);
  const [floors, setFloors] = useState(1);
  const [risks, setRisks] = useState<string[]>(["eletrico"]);
  const [situation, setSituation] = useState<
    "novo" | "recarga" | "hidrostatico" | "certificacao-offshore"
  >("recarga");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SizingResult | null>(null);
  const [fireCode, setFireCode] = useState<(typeof FIRE_CLASSES)[number]["code"]>("A");

  // Auto-calculate live like an Apple Store Configurator whenever inputs change!
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/ai/dimensionar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            environment: envType,
            areaSqm,
            floors,
            risks,
            situation: envType === "offshore" ? "certificacao-offshore" : situation,
            mode: readingMode,
          }),
        });
        const data = (await res.json()) as SizingResult;
        if (!cancelled) setResult(data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [envType, areaSqm, floors, risks, situation, readingMode]);

  const toggleRisk = (r: string) => {
    setRisks((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  };

  const activeFire = FIRE_CLASSES.find((f) => f.code === fireCode) || FIRE_CLASSES[0];

  return (
    <div className="space-y-6">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: Apple-Style Interactive Configurator */}
        <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 lg:col-span-6">
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
            Configurador Inteligente de Proteção
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Selecione seu ambiente — o plano atualiza automaticamente em tempo real.
          </p>

          {/* Step 1: Environment */}
          <div className="mt-6">
            <label className="text-xs font-semibold text-[#6E6E73]">1. Tipo de ambiente</label>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {ENV_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = envType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEnvType(opt.id)}
                    className={`focus-ring flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3.5 text-left text-xs font-semibold transition-all ${
                      active
                        ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                        : "border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:border-black/25"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Area & Floors */}
          <div className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#6E6E73]">2. Área aproximada</span>
                <span className="text-sm font-bold text-[#1D1D1F]">{areaSqm} m²</span>
              </div>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {[80, 180, 450, 1200].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAreaSqm(val)}
                    className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition-colors ${
                      areaSqm === val
                        ? "bg-[#1D1D1F] text-white"
                        : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/10"
                    }`}
                  >
                    {val} m²
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={30}
                max={3000}
                step={30}
                value={areaSqm}
                onChange={(e) => setAreaSqm(Number(e.target.value))}
                aria-label="Área em metros quadrados"
                className="mt-3 w-full accent-[#1D1D1F]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="text-xs font-semibold text-[#6E6E73]">Andares / Conveses</span>
                <div className="mt-2 flex gap-1.5">
                  {[1, 2, 3, 5, 10].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setFloors(n)}
                      className={`h-10 flex-1 cursor-pointer rounded-xl text-xs font-bold ${
                        floors === n
                          ? "bg-[#1D1D1F] text-white"
                          : "bg-[#F5F5F7] text-[#1D1D1F]"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="cfg-sit" className="text-xs font-semibold text-[#6E6E73]">
                  Objetivo
                </label>
                <select
                  id="cfg-sit"
                  value={situation}
                  onChange={(e) => setSituation(e.target.value as typeof situation)}
                  className="focus-ring mt-2 h-10 w-full rounded-xl border border-black/10 bg-[#F5F5F7] px-3 text-xs font-semibold text-[#1D1D1F]"
                >
                  <option value="novo">Instalação nova</option>
                  <option value="recarga">Recarga anual (12m)</option>
                  <option value="hidrostatico">Teste Hidrostático (5a)</option>
                  <option value="certificacao-offshore">Certificação Offshore</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 3: Risks */}
          <div className="mt-6">
            <span className="text-xs font-semibold text-[#6E6E73]">3. Riscos no local</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                { id: "eletrico", label: "Elétrico / TI" },
                { id: "inflamavel", label: "Combustível / Tintas" },
                { id: "cozinha", label: "Óleo / Fritadeira" },
              ].map((r) => {
                const active = risks.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => toggleRisk(r.id)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                        : "border-black/10 bg-white text-[#1D1D1F]"
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Specification Sheet */}
        <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#6E6E73]">Especificação em Tempo Real</p>
              <h2 className="mt-0.5 text-xl font-semibold text-[#1D1D1F]">
                {result?.summaryTitle || "Calculando..."}
              </h2>
            </div>
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#6E6E73]" />
            ) : (
              result && (
                <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-bold text-[#1D1D1F]">
                  Risco: {result.riskClassification}
                </span>
              )
            )}
          </div>

          {result && (
            <div className="mt-5 space-y-4">
              <div className="divide-y divide-black/[0.06] rounded-2xl border border-black/[0.07] bg-[#FAFAFC]">
                {result.equipmentList.map((eq) => (
                  <div key={eq.name} className="flex items-start justify-between gap-4 p-4">
                    <div>
                      <p className="text-sm font-semibold text-[#1D1D1F]">{eq.name}</p>
                      <p className="mt-0.5 text-xs text-[#6E6E73]">{eq.reason}</p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-[#1D1D1F] px-2.5 py-1 text-xs font-bold text-white">
                      {eq.quantity}x
                    </span>
                  </div>
                ))}
              </div>

              {result.fixedSystems.length > 0 && (
                <div className="rounded-2xl bg-[#0B0D10] p-4 text-xs text-white/85">
                  <p className="font-semibold text-[#FACC15]">Sistemas Complementares</p>
                  <ul className="mt-1.5 space-y-1">
                    {result.fixedSystems.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {result.normsApplied.map((n) => (
                  <span
                    key={n}
                    className="rounded-md bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#6E6E73]"
                  >
                    {n}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    result.equipmentList.forEach((eq) =>
                      addQuoteItem({ id: `${eq.serviceId}-${eq.name}`, title: eq.name }, eq.quantity)
                    );
                    setIsQuoteOpen(true);
                  }}
                  className="focus-ring flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-4 py-3 text-xs font-semibold text-white hover:bg-black"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Adicionar à Lista
                </button>
                <a
                  href={buildWhatsAppUrl(result.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C82820] px-4 py-3 text-xs font-semibold text-white hover:bg-[#A61E17]"
                >
                  <PhoneCall className="h-4 w-4" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="focus-ring flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
                  title="Imprimir / Salvar PDF"
                  aria-label="Imprimir relatório"
                >
                  <Printer className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compact Interactive Fire Class Reference Bar */}
      <div className="rounded-[28px] border border-black/[0.08] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-base font-semibold text-[#1D1D1F]">
            Guia Rápido: Qual extintor usar em cada tipo de fogo?
          </h3>
          <div className="flex gap-1.5">
            {FIRE_CLASSES.map((fc) => (
              <button
                key={fc.code}
                type="button"
                onClick={() => setFireCode(fc.code)}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-xs font-bold transition-all ${
                  fireCode === fc.code
                    ? "scale-105 text-white shadow-sm"
                    : "bg-[#F5F5F7] text-[#1D1D1F]"
                }`}
                style={fireCode === fc.code ? { backgroundColor: fc.color } : undefined}
              >
                {fc.code}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#F5F5F7] p-4">
            <p className="text-xs font-bold text-[#1D1D1F]">{activeFire.name}</p>
            <p className="mt-1 text-xs text-[#6E6E73]">{activeFire.examples}</p>
          </div>
          <div className="rounded-2xl bg-[#16A34A]/[0.08] p-4">
            <p className="flex items-center gap-1 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Use: {activeFire.bestExtinguishers.join(" • ")}
            </p>
            <p className="mt-1 text-xs text-[#15803D]/90">{activeFire.simpleTip}</p>
          </div>
          <div className="rounded-2xl bg-[#C82820]/[0.08] p-4">
            <p className="flex items-center gap-1 text-xs font-bold text-[#B91C1C]">
              <ShieldAlert className="h-3.5 w-3.5" />
              Nunca use
            </p>
            <p className="mt-1 text-xs text-[#7F1D1D]">{activeFire.neverUse}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
