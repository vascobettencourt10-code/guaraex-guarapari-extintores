"use client";

import React from "react";
import { Home, Store, Factory, Anchor, ArrowRight } from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";

const JOURNEYS = [
  {
    id: "residencia",
    icon: Home,
    title: "Casa ou Condomínio",
    simpleDesc: "Recarga anual de extintores, teste de mangueiras e tranquilidade para moradores e síndicos.",
    technicalDesc: "Manutenção NBR 12962, ensaio hidrostático de mangueiras NBR 12779 e documentação para vistoria CBMES.",
    cta: "Calcular para condomínio",
    action: "dimensionar" as const,
  },
  {
    id: "comercio",
    icon: Store,
    title: "Loja, Clínica ou Restaurante",
    simpleDesc: "Tudo certinho para o alvará do Corpo de Bombeiros, incluindo extintores especiais para cozinha.",
    technicalDesc: "Dimensionamento NBR 12693, unidades Pó ABC, CO₂ para TI e Classe K para cozinhas profissionais.",
    cta: "Ver o que minha loja precisa",
    action: "dimensionar" as const,
  },
  {
    id: "industria",
    icon: Factory,
    title: "Indústria ou Galpão",
    simpleDesc: "Extintores grandes com rodinhas, sistemas automáticos, mangueiras e máscaras de ar puro.",
    technicalDesc: "Carretas PQS/Espuma, sistemas fixos CO₂/FM-200/Novec, análise de LGE e certificação de conjuntos SCBA.",
    cta: "Falar com Consultor IA",
    action: "copilot" as const,
  },
  {
    id: "offshore",
    icon: Anchor,
    title: "Navio ou Plataforma Offshore",
    simpleDesc: "Segurança completa no mar aprovada por DNV, ABS e Lloyd's: cilindros 45 kg, coletes e respiração.",
    technicalDesc: "Approved Service Supplier (DNV/ABS/Lloyd's): baterias CO₂ 45 kg, Water Mist, SCBA/EEBD, coletes e roupas de imersão.",
    cta: "Explorar divisão Offshore",
    action: "offshore" as const,
  },
];

export function QuickGuideStrip() {
  const { readingMode, openAIStudio } = useGuaraex();
  const isSimple = readingMode === "simple";

  const handleSelect = (action: "dimensionar" | "copilot" | "offshore") => {
    if (action === "offshore") {
      document.getElementById("offshore")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    openAIStudio(action);
  };

  return (
    <section id="guia-rapido" className="border-y border-black/[0.06] bg-[#F5F5F7] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#C82820] uppercase">
            Navegação Guiada para Todas as Idades
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-4xl">
            {isSimple
              ? "Escolha seu tipo de local em 1 toque."
              : "Soluções segmentadas por perfil operacional."}
          </h2>
          <p className="mt-3 text-base text-[#6E6E73]">
            {isSimple
              ? "Não precisa saber nomes técnicos. Clique no cartão que mais parece com o seu dia a dia e nós guiamos você passo a passo."
              : "Selecione o segmento para acessar o dimensionamento normativo assistido por IA ou o escopo de certificação aplicável."}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEYS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.action)}
                className="apple-card focus-ring group flex cursor-pointer flex-col justify-between p-6 text-left"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#C82820] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
                    {isSimple ? item.simpleDesc : item.technicalDesc}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C82820]">
                  <span>{item.cta}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
