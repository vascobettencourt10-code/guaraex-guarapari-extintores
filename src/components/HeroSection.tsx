"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Camera,
  Calculator,
  PhoneCall,
  Award,
} from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";
import { CERTIFICATIONS, GUARAEX_INFO } from "@/data/guaraex";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const { readingMode, openAIStudio } = useGuaraex();
  const isSimple = readingMode === "simple";

  return (
    <section id="topo" className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-16 sm:pb-24">
      {/* Subtle Apple-grade radial porcelain depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,_rgba(200,40,32,0.06),_transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Certification Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-2 text-center lg:justify-start"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#F5F5F7] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#1D1D1F]">
            <ShieldCheck className="h-4 w-4 text-[#C82820]" aria-hidden="true" />
            GUARAEX • GUARAPARI EXTINTORES • DESDE {GUARAEX_INFO.foundedYear}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C82820]/20 bg-[#C82820]/[0.06] px-3.5 py-1.5 text-xs font-semibold text-[#A61E17]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            INMETRO • ISO 9001 • DNV • ABS • LLOYD&apos;S • BV MARINE
          </span>
        </motion.div>

        {/* Main Split Grid */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              {isSimple ? (
                <>
                  Segurança contra incêndio{" "}
                  <span className="text-[#C82820]">fácil de entender</span> e aprovada nos padrões
                  mais rigorosos do mundo.
                </>
              ) : (
                <>
                  Engenharia de combate a incêndio{" "}
                  <span className="text-[#C82820]">onshore e offshore</span> com certificação
                  internacional.
                </>
              )}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#6E6E73] lg:mx-0">
              {isSimple
                ? "Da recarga do extintor da sua loja ou condomínio até sistemas completos em navios e plataformas de petróleo. Use nossa Inteligência Artificial gratuita para descobrir exatamente o que você precisa em segundos."
                : "Mais de 35 anos de tradição em Guarapari - ES e 20+ anos atendendo unidades marítimas. Extintores, baterias fixas de CO₂ 45 kg, FM-200, Novec, Água Neblina, SCBA/EEBD e salvatagem com rastreabilidade total."}
            </p>

            {/* Primary Big Accessible Action Buttons */}
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <button
                type="button"
                onClick={() => openAIStudio("dimensionar")}
                className="focus-ring inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1D1D1F] px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-black/10 transition-all hover:bg-black hover:scale-[1.01]"
              >
                <Calculator className="h-5 w-5 text-[#FACC15]" aria-hidden="true" />
                <span>Calcular Meus Extintores com IA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  "Olá equipe Guaraex! Gostaria de falar com um especialista sobre extintores / sistemas contra incêndio."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#C82820]/25 bg-[#C82820] px-7 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-[#A61E17]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Orçamento no WhatsApp</span>
              </a>
            </div>

            {/* Secondary Instant AI Shortcuts */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <button
                type="button"
                onClick={() => openAIStudio("inspect")}
                className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:bg-black/[0.07]"
              >
                <Camera className="h-3.5 w-3.5 text-[#C82820]" aria-hidden="true" />
                Analisar foto do extintor com IA
              </button>
              <button
                type="button"
                onClick={() => openAIStudio("copilot")}
                className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:bg-black/[0.07]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C82820]" aria-hidden="true" />
                Tirar dúvida agora (IA 24h)
              </button>
            </div>
          </motion.div>

          {/* Right Keynote Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-black/10 bg-[#F5F5F7] shadow-2xl shadow-black/[0.08]">
              <img
                src="/images/hero-offshore.jpg"
                alt="Centro de engenharia de segurança contra incêndio Guaraex com equipamento certificado e vista marítima offshore"
                className="aspect-[16/11] w-full object-cover"
              />
              {/* Bottom Floating Apple Glass Telemetry Card */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/40 apple-glass p-4 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/guaraex-logo.jpg"
                      alt="Selo oficial Guaraex"
                      className="h-11 w-11 rounded-full border border-black/10 object-cover shadow-sm"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#1D1D1F]">
                        Laboratório Certificado em Guarapari - ES
                      </p>
                      <p className="text-xs text-[#6E6E73]">
                        Atendimento Onshore, Industrial e Plataformas Offshore
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 border-l border-black/10 pl-4">
                    <div>
                      <p className="text-lg font-bold tracking-tight text-[#1D1D1F]">35+</p>
                      <p className="text-[11px] font-medium text-[#6E6E73]">Anos</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold tracking-tight text-[#C82820]">6</p>
                      <p className="text-[11px] font-medium text-[#6E6E73]">Certificações</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Certifications Strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl border border-black/[0.08] bg-[#F5F5F7]/75 p-4 transition-colors hover:bg-[#F5F5F7]"
            >
              <p className="text-xs font-bold tracking-widest text-[#C82820]">{cert.code}</p>
              <p className="mt-1 text-sm font-semibold text-[#1D1D1F]">{cert.scope}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                {isSimple ? cert.simpleDesc : cert.technicalDesc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
