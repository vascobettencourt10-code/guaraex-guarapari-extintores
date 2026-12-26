"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ShoppingBag,
  Menu,
  X,
  Eye,
  Type,
  PhoneCall,
  SlidersHorizontal,
} from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";
import { GUARAEX_INFO } from "@/data/guaraex";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "#guia-rapido", label: "Comece Aqui" },
  { href: "#ia-studio", label: "Central de IA" },
  { href: "#anatomia", label: "Como Funciona" },
  { href: "#servicos", label: "Serviços" },
  { href: "#offshore", label: "Offshore" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const {
    readingMode,
    setReadingMode,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    quoteItems,
    setIsQuoteOpen,
    openAIStudio,
  } = useGuaraex();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [a11yBarOpen, setA11yBarOpen] = useState(false);

  const totalQuoteCount = quoteItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.08] apple-glass">
      {/* Main Apple-style Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#topo"
          className="focus-ring flex items-center gap-3 rounded-full pr-2 transition-opacity hover:opacity-85"
          aria-label="Guaraex - Guarapari Extintores, ir para o topo"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-black/10 bg-white shadow-sm">
            <img
              src="/images/guaraex-logo.jpg"
              alt="Logo oficial Guaraex Guarapari Extintores"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
              Guaraex
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#6E6E73]">
              Guarapari Extintores • Desde 1991
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-3.5 py-2 text-[13px] font-medium text-[#1D1D1F]/80 transition-colors hover:bg-black/[0.05] hover:text-[#1D1D1F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Reading Mode Quick Pill (Desktop) */}
          <div
            className="hidden items-center rounded-full border border-black/10 bg-[#F5F5F7] p-0.5 xl:flex"
            role="group"
            aria-label="Modo de linguagem"
          >
            <button
              type="button"
              onClick={() => setReadingMode("simple")}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                readingMode === "simple"
                  ? "bg-white text-[#1D1D1F] shadow-sm"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              Fácil
            </button>
            <button
              type="button"
              onClick={() => setReadingMode("technical")}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                readingMode === "technical"
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              Técnico
            </button>
          </div>

          {/* Accessibility Toggle Button */}
          <button
            type="button"
            onClick={() => setA11yBarOpen((v) => !v)}
            className={`focus-ring flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
              a11yBarOpen || fontScale !== "normal" || highContrast
                ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                : "border-black/10 bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
            }`}
            aria-expanded={a11yBarOpen}
            aria-label="Ajustar tamanho da letra, contraste e modo de leitura"
            title="Acessibilidade: tamanho da letra e contraste"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Leitura</span>
          </button>

          {/* AI Copilot Trigger */}
          <button
            type="button"
            onClick={() => openAIStudio("copilot")}
            className="focus-ring hidden h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 text-xs font-semibold text-white transition-all hover:bg-black sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
            <span>Consultor IA</span>
          </button>

          {/* Quote Cart Button */}
          <button
            type="button"
            onClick={() => setIsQuoteOpen(true)}
            className="focus-ring relative flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#C82820]/20 bg-[#C82820] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#A61E17]"
            aria-label={`Abrir lista de orçamento (${totalQuoteCount} itens)`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Orçamento</span>
            {totalQuoteCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-[#C82820]">
                {totalQuoteCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="focus-ring flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F] lg:hidden"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Universal Accessibility Bar (5 to 60+ years friendly) */}
      {a11yBarOpen && (
        <div className="border-t border-black/[0.08] bg-[#F5F5F7]/95 px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#1D1D1F]">Modo de Explicação:</span>
              <button
                type="button"
                onClick={() => setReadingMode("simple")}
                className={`cursor-pointer rounded-full px-3 py-1.5 font-medium transition-all ${
                  readingMode === "simple"
                    ? "bg-[#1D1D1F] text-white"
                    : "border border-black/10 bg-white text-[#1D1D1F]"
                }`}
              >
                Simples (Para Todos)
              </button>
              <button
                type="button"
                onClick={() => setReadingMode("technical")}
                className={`cursor-pointer rounded-full px-3 py-1.5 font-medium transition-all ${
                  readingMode === "technical"
                    ? "bg-[#1D1D1F] text-white"
                    : "border border-black/10 bg-white text-[#1D1D1F]"
                }`}
              >
                Técnico (Engenharia & Offshore)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <Type className="h-4 w-4 text-[#6E6E73]" aria-hidden="true" />
                <span className="font-semibold text-[#1D1D1F]">Letra:</span>
                {(["normal", "large", "xl"] as const).map((scale, idx) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => setFontScale(scale)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 font-semibold transition-all ${
                      fontScale === scale
                        ? "bg-[#C82820] text-white"
                        : "border border-black/10 bg-white text-[#1D1D1F]"
                    }`}
                  >
                    {idx === 0 ? "A" : idx === 1 ? "A+" : "A++"}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setHighContrast(!highContrast)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-all ${
                  highContrast
                    ? "bg-black text-yellow-300"
                    : "border border-black/10 bg-white text-[#1D1D1F]"
                }`}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{highContrast ? "Alto Contraste: Ativo" : "Alto Contraste"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-black/[0.08] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/[0.08] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAIStudio("copilot");
              }}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1D1D1F] px-4 py-3 text-sm font-semibold text-white"
            >
              <Sparkles className="h-4 w-4 text-[#FACC15]" />
              Consultor IA
            </button>
            <a
              href={buildWhatsAppUrl("Olá Guaraex! Preciso de atendimento para equipamentos contra incêndio.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#C82820] px-4 py-3 text-sm font-semibold text-white"
            >
              <PhoneCall className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-[#6E6E73]">
            Telefone direto: {GUARAEX_INFO.contacts.phonePrimary}
          </p>
        </div>
      )}
    </header>
  );
}
