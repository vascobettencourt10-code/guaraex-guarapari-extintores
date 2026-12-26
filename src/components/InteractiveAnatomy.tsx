"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Flame,
  Info,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { EXTINGUISHER_HOTSPOTS, FIRE_CLASSES } from "@/data/guaraex";
import { useGuaraex } from "./AccessibilityProvider";

export function InteractiveAnatomy() {
  const { readingMode, openAIStudio } = useGuaraex();
  const isSimple = readingMode === "simple";

  const [selectedHotspotId, setSelectedHotspotId] = useState(EXTINGUISHER_HOTSPOTS[1].id);
  const [selectedFireCode, setSelectedFireCode] = useState<(typeof FIRE_CLASSES)[number]["code"]>("A");

  const activeHotspot =
    EXTINGUISHER_HOTSPOTS.find((h) => h.id === selectedHotspotId) || EXTINGUISHER_HOTSPOTS[0];
  const activeFire = FIRE_CLASSES.find((f) => f.code === selectedFireCode) || FIRE_CLASSES[0];

  return (
    <section id="anatomia" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Interactive Extinguisher Anatomy Explorer */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#C82820] uppercase">
            Experiência Interativa • Aprenda em 10 Segundos
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl">
            {isSimple
              ? "Toque nas partes do extintor para saber se o seu está seguro."
              : "Anatomia técnica e pontos críticos da inspeção de 1º nível."}
          </h2>
          <p className="mt-3 text-base text-[#6E6E73]">
            {isSimple
              ? "Qualquer pessoa — de uma criança curiosa até o síndico do prédio — consegue conferir um extintor olhando estes 5 pontos."
              : "Explore os 5 pontos normativos avaliados segundo a ABNT NBR 12962 e a Portaria INMETRO vigente."}
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Precision SVG Extinguisher */}
          <div className="relative overflow-hidden rounded-[32px] border border-black/[0.08] bg-[#F5F5F7] p-6 sm:p-10 lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-[340px]">
              <svg
                viewBox="0 0 320 400"
                className="h-full w-full drop-shadow-xl"
                role="img"
                aria-label="Diagrama interativo de um extintor de incêndio Guaraex"
              >
                {/* Ground shadow */}
                <ellipse cx="152" cy="378" rx="74" ry="12" fill="rgba(0,0,0,0.12)" />

                {/* Top Handle & Lever */}
                <path
                  d="M112 64 C135 50, 168 50, 198 58 L194 69 C166 64, 140 64, 118 74 Z"
                  fill="#1D1D1F"
                />
                <path
                  d="M118 82 L176 74 L178 85 L122 92 Z"
                  fill="#3F3F46"
                />
                {/* Safety Pin Ring */}
                <circle cx="132" cy="79" r="8" fill="none" stroke="#EAB308" strokeWidth="3.5" />

                {/* Valve Brass Neck */}
                <rect x="139" y="72" width="26" height="32" rx="4" fill="#D4AF37" />
                {/* INMETRO Annual Ring */}
                <rect x="133" y="102" width="38" height="9" rx="4" fill="#EAB308" stroke="#1D1D1F" strokeWidth="1.5" />

                {/* Pressure Gauge (Manometer) */}
                <circle cx="177" cy="96" r="14" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="2.5" />
                <path d="M168 99 A 10 10 0 0 1 175 87" fill="none" stroke="#DC2626" strokeWidth="3.5" />
                <path d="M175 87 A 10 10 0 0 1 183 89" fill="none" stroke="#16A34A" strokeWidth="4" />
                <path d="M183 89 A 10 10 0 0 1 186 99" fill="none" stroke="#DC2626" strokeWidth="3.5" />
                <line x1="177" y1="96" x2="179" y2="87" stroke="#1D1D1F" strokeWidth="2" strokeLinecap="round" />
                <circle cx="177" cy="96" r="2.2" fill="#1D1D1F" />

                {/* Discharge Hose */}
                <path
                  d="M165 86 C218 88, 236 135, 232 238 L228 286"
                  fill="none"
                  stroke="#1D1D1F"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Nozzle / Diffuser */}
                <path d="M220 278 L236 278 L244 316 L212 316 Z" fill="#27272A" />

                {/* Cylinder Body */}
                <defs>
                  <linearGradient id="cylinderRed" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9E1B15" />
                    <stop offset="28%" stopColor="#D92D20" />
                    <stop offset="55%" stopColor="#E63930" />
                    <stop offset="100%" stopColor="#8F1812" />
                  </linearGradient>
                </defs>
                <path
                  d="M100 154 C100 120, 122 108, 152 108 C182 108, 204 120, 204 154 L204 352 C204 364, 194 372, 182 372 L122 372 C110 372, 100 364, 100 352 Z"
                  fill="url(#cylinderRed)"
                />
                {/* Specular Apple-style Highlight */}
                <rect x="118" y="136" width="12" height="218" rx="6" fill="rgba(255,255,255,0.16)" />

                {/* Front Label & INMETRO Badge */}
                <rect x="116" y="166" width="72" height="106" rx="8" fill="#FFFFFF" fillOpacity="0.95" />
                <rect x="122" y="174" width="60" height="14" rx="3" fill="#1D1D1F" />
                <text x="152" y="184" textAnchor="middle" fill="#FACC15" fontSize="8.5" fontWeight="700">
                  GUARAEX
                </text>
                <rect x="122" y="194" width="60" height="6" rx="2" fill="#E5E7EB" />
                <rect x="122" y="205" width="46" height="6" rx="2" fill="#E5E7EB" />
                {/* Classes A B C pills */}
                <rect x="122" y="220" width="17" height="17" rx="4" fill="#16A34A" />
                <text x="130.5" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">A</text>
                <rect x="143" y="220" width="17" height="17" rx="4" fill="#DC2626" />
                <text x="151.5" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">B</text>
                <rect x="164" y="220" width="17" height="17" rx="4" fill="#2563EB" />
                <text x="172.5" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">C</text>
                {/* INMETRO Seal Mini */}
                <rect x="122" y="245" width="60" height="18" rx="4" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
                <text x="152" y="257" textAnchor="middle" fill="#1D1D1F" fontSize="7.5" fontWeight="700">
                  SELO INMETRO
                </text>
              </svg>

              {/* Clickable Hotspots */}
              {EXTINGUISHER_HOTSPOTS.map((spot, idx) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`focus-ring absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-xs font-bold shadow-lg transition-all ${
                      isActive
                        ? "scale-110 bg-[#1D1D1F] text-[#FACC15] ring-4 ring-[#C82820]/30"
                        : "bg-white text-[#1D1D1F] ring-2 ring-black/15 hover:scale-105 hover:bg-[#C82820] hover:text-white"
                    }`}
                    aria-label={spot.label}
                    aria-pressed={isActive}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-center text-xs font-medium text-[#6E6E73]">
              Clique nos números de 1 a 5 para inspecionar cada componente
            </p>
          </div>

          {/* Right Explanation Panel */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Step Pills */}
            <div className="flex flex-wrap gap-2">
              {EXTINGUISHER_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedHotspotId(spot.id)}
                    className={`focus-ring cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#1D1D1F] text-white shadow-sm"
                        : "border border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/[0.08]"
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>

            {/* Active Hotspot Card */}
            <div className="rounded-[28px] border border-black/10 bg-white p-7 shadow-xl shadow-black/[0.04]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C82820]/10 px-3 py-1 text-xs font-semibold text-[#C82820]">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                {activeHotspot.label}
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                {activeHotspot.simpleTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#1D1D1F]/80">
                {activeHotspot.simpleText}
              </p>

              <div className="mt-6 rounded-2xl bg-[#F5F5F7] p-5">
                <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#16A34A] uppercase">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Como conferir agora em 5 segundos
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1D1D1F]">
                  {activeHotspot.howToCheck}
                </p>
              </div>

              {!isSimple && (
                <div className="mt-4 rounded-2xl border border-black/10 bg-[#0B0D10] p-4 text-xs leading-relaxed text-white/85">
                  <span className="font-semibold text-[#FACC15]">Nota de Engenharia: </span>
                  {activeHotspot.technicalNote}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-5">
                <p className="text-xs text-[#6E6E73]">
                  Ficou em dúvida olhando o seu extintor real?
                </p>
                <button
                  type="button"
                  onClick={() => openAIStudio("inspect")}
                  className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C82820] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#A61E17]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Enviar foto para Inspeção com IA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Interactive Fire Class Simulator ("Qual Extintor Usar?") */}
        <div className="mt-20 rounded-[32px] border border-black/[0.08] bg-[#F5F5F7] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#C82820] uppercase">
                <Flame className="h-4 w-4" aria-hidden="true" />
                Simulador Interativo de Classes de Incêndio
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
                Qual extintor apaga cada tipo de fogo com segurança?
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#6E6E73]">
              Escolha uma classe abaixo para ver o agente certo e — mais importante — o que{" "}
              <strong className="text-[#1D1D1F]">nunca</strong> usar.
            </p>
          </div>

          {/* Class Selector Buttons */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {FIRE_CLASSES.map((fc) => {
              const isSelected = fc.code === activeFire.code;
              return (
                <button
                  key={fc.code}
                  type="button"
                  onClick={() => setSelectedFireCode(fc.code)}
                  className={`focus-ring flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-lg"
                      : "border-black/[0.08] bg-white text-[#1D1D1F] hover:border-black/25"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white"
                    style={{ backgroundColor: fc.color }}
                  >
                    {fc.code}
                  </span>
                  <span className="mt-3 text-sm font-semibold">Classe {fc.code}</span>
                  <span
                    className={`mt-0.5 line-clamp-2 text-xs ${
                      isSelected ? "text-white/75" : "text-[#6E6E73]"
                    }`}
                  >
                    {fc.simpleName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Fire Class Detail */}
          <div className="mt-6 grid gap-5 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#6E6E73] uppercase">
                Onde acontece
              </p>
              <h4 className="mt-1 text-lg font-semibold text-[#1D1D1F]">{activeFire.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">{activeFire.examples}</p>
            </div>

            <div className="rounded-2xl bg-[#16A34A]/[0.07] p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#15803D] uppercase">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Equipamento Correto
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {activeFire.bestExtinguishers.map((ext) => (
                  <li key={ext} className="text-sm font-semibold text-[#1D1D1F]">
                    • {ext}
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 text-xs text-[#15803D]">{activeFire.simpleTip}</p>
            </div>

            <div className="rounded-2xl bg-[#C82820]/[0.08] p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#B91C1C] uppercase">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                Atenção — O que evitar
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#7F1D1D]">
                {activeFire.neverUse}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Treinamento e sinalização salvam vidas.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
