"use client";

import React, { useState } from "react";
import {
  LayoutGrid,
  Calculator,
  ScanEye,
  CalendarCheck2,
  Briefcase,
  MessageSquareText,
  ShoppingBag,
  SlidersHorizontal,
  Eye,
  Type,
  PhoneCall,
} from "lucide-react";
import { useGuaraex, type AppView } from "./AccessibilityProvider";
import { OverviewView } from "./views/OverviewView";
import { ConfiguratorView } from "./views/ConfiguratorView";
import { InspectionView } from "./views/InspectionView";
import { FleetView } from "./views/FleetView";
import { CatalogOffshoreView } from "./views/CatalogOffshoreView";
import { CopilotSlideOver } from "./CopilotSlideOver";
import { QuoteCartDrawer } from "./QuoteCartDrawer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const APP_NAV: { id: AppView; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Visão Geral", shortLabel: "Início", icon: LayoutGrid },
  { id: "configurator", label: "Dimensionar", shortLabel: "Calcular", icon: Calculator },
  { id: "inspection", label: "Inspeção Visual", shortLabel: "Inspecionar", icon: ScanEye },
  { id: "fleet", label: "Minha Frota", shortLabel: "Frota", icon: CalendarCheck2 },
  { id: "catalog", label: "Serviços & Offshore", shortLabel: "Serviços", icon: Briefcase },
];

export function GuaraexAppShell() {
  const {
    activeView,
    setActiveView,
    readingMode,
    setReadingMode,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    quoteItems,
    setIsQuoteOpen,
    setIsCopilotOpen,
  } = useGuaraex();

  const [showPrefs, setShowPrefs] = useState(false);
  const totalQuoteCount = quoteItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] pb-20 lg:pb-0">
      {/* Apple Enterprise Application Top Bar */}
      <header className="sticky top-0 z-40 border-b border-black/[0.08] apple-glass">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* App Identity */}
          <button
            type="button"
            onClick={() => setActiveView("overview")}
            className="focus-ring flex cursor-pointer items-center gap-3 rounded-xl py-1 pr-2 text-left transition-opacity hover:opacity-85"
          >
            <img
              src="/images/guaraex-logo.jpg"
              alt="Guaraex"
              className="h-9 w-9 rounded-full border border-black/10 object-cover"
            />
            <div className="leading-tight">
              <span className="block text-[15px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                Guaraex
              </span>
              <span className="block text-[11px] font-medium text-[#6E6E73]">
                Guarapari Extintores • 1991
              </span>
            </div>
          </button>

          {/* Desktop Apple Segmented App Navigation */}
          <nav
            aria-label="Módulos do aplicativo"
            className="hidden items-center gap-1 rounded-full border border-black/[0.08] bg-black/[0.04] p-1 lg:flex"
          >
            {APP_NAV.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`focus-ring flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
                    active
                      ? "bg-white text-[#1D1D1F] shadow-xs"
                      : "text-[#6E6E73] hover:text-[#1D1D1F]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPrefs((v) => !v)}
              className={`focus-ring flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
                showPrefs || fontScale !== "normal" || highContrast
                  ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                  : "border-black/10 bg-white text-[#1D1D1F] hover:bg-black/[0.04]"
              }`}
              aria-expanded={showPrefs}
              aria-label="Preferências de leitura e acessibilidade"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Leitura</span>
            </button>

            <button
              type="button"
              onClick={() => setIsCopilotOpen(true)}
              className="focus-ring flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-xs font-semibold text-[#1D1D1F] transition-colors hover:bg-black/[0.04]"
            >
              <MessageSquareText className="h-3.5 w-3.5 text-[#C82820]" />
              <span className="hidden sm:inline">Assistente</span>
            </button>

            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
              className="focus-ring flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-black"
              aria-label={`Lista de orçamento (${totalQuoteCount} itens)`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Orçamento</span>
              {totalQuoteCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C82820] px-1 text-[10px] font-bold text-white">
                  {totalQuoteCount}
                </span>
              )}
            </button>

            <a
              href={buildWhatsAppUrl("Olá Guaraex! Preciso de atendimento técnico.")}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring hidden h-9 items-center gap-1.5 rounded-full bg-[#C82820] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#A61E17] xl:inline-flex"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Clean Accessibility Popover Strip */}
        {showPrefs && (
          <div className="border-t border-black/[0.06] bg-white/95 px-4 py-2.5 sm:px-6">
            <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#6E6E73]">Linguagem:</span>
                <div className="inline-flex rounded-full bg-[#F5F5F7] p-0.5">
                  <button
                    type="button"
                    onClick={() => setReadingMode("simple")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-medium ${
                      readingMode === "simple"
                        ? "bg-white text-[#1D1D1F] shadow-xs"
                        : "text-[#6E6E73]"
                    }`}
                  >
                    Simples (5–60 anos)
                  </button>
                  <button
                    type="button"
                    onClick={() => setReadingMode("technical")}
                    className={`cursor-pointer rounded-full px-3 py-1 font-medium ${
                      readingMode === "technical"
                        ? "bg-[#1D1D1F] text-white"
                        : "text-[#6E6E73]"
                    }`}
                  >
                    Engenharia &amp; Normas
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Type className="h-3.5 w-3.5 text-[#6E6E73]" />
                  {(["normal", "large", "xl"] as const).map((s, i) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFontScale(s)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-semibold ${
                        fontScale === s
                          ? "bg-[#1D1D1F] text-white"
                          : "bg-[#F5F5F7] text-[#1D1D1F]"
                      }`}
                    >
                      {i === 0 ? "A" : i === 1 ? "A+" : "A++"}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setHighContrast(!highContrast)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                    highContrast
                      ? "bg-black text-yellow-300"
                      : "bg-[#F5F5F7] text-[#1D1D1F]"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Alto Contraste</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Active Workspace View */}
      <main className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 sm:py-8">
        {activeView === "overview" && <OverviewView />}
        {activeView === "configurator" && <ConfiguratorView />}
        {activeView === "inspection" && <InspectionView />}
        {activeView === "fleet" && <FleetView />}
        {activeView === "catalog" && <CatalogOffshoreView />}
      </main>

      {/* Native iOS-style Bottom Tab Bar (Mobile & Tablet) */}
      <nav
        aria-label="Navegação inferior"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.08] apple-glass lg:hidden"
      >
        <div className="grid grid-cols-5">
          {APP_NAV.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                  active ? "text-[#C82820]" : "text-[#6E6E73]"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Slide-Over AI Copilot & Quote Drawer */}
      <CopilotSlideOver />
      <QuoteCartDrawer />
    </div>
  );
}
