"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  ScanEye,
  CalendarCheck2,
  Anchor,
  PhoneCall,
  MessageSquareText,
  MapPin,
  Instagram,
  Check,
} from "lucide-react";
import { useGuaraex } from "../AccessibilityProvider";
import { CERTIFICATIONS, GUARAEX_INFO } from "@/data/guaraex";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function OverviewView() {
  const { setActiveView, setPrefillEnv, setIsCopilotOpen, readingMode } = useGuaraex();
  const isSimple = readingMode === "simple";
  const [selectedCert, setSelectedCert] = useState(CERTIFICATIONS[0]);

  return (
    <div className="space-y-6">
      {/* Primary Architectural Hero Canvas */}
      <section className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-white">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <p className="text-xs font-semibold text-[#6E6E73]">
                Guarapari Extintores Ltda. • Desde 1991
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#1D1D1F] sm:text-5xl sm:leading-[1.05]">
                Segurança contra incêndio em terra e em alto-mar.
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#6E6E73]">
                {isSimple
                  ? "Tudo em um só aplicativo: calcule seus extintores, confira fotos, controle prazos de recarga e fale direto com nossa equipe."
                  : "Plataforma operacional para dimensionamento NBR 12693, inspeção visual assistida, gestão de frota e certificação marítima SOLAS."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView("configurator")}
                  className="focus-ring inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#1D1D1F] px-6 text-sm font-semibold text-white transition-colors hover:bg-black"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Dimensionar Agora</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={buildWhatsAppUrl("Olá Guaraex! Gostaria de solicitar um orçamento.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex h-12 items-center gap-2 rounded-full bg-[#C82820] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#A61E17]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>WhatsApp Oficial</span>
                </a>
              </div>
            </div>

            {/* Clean Key Metrics Row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-black/[0.07] pt-6">
              <div>
                <p className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">35+</p>
                <p className="text-xs text-[#6E6E73]">Anos de mercado</p>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">20+</p>
                <p className="text-xs text-[#6E6E73]">Anos offshore</p>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">6</p>
                <p className="text-xs text-[#6E6E73]">Certificações</p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-[#1D1D1F] lg:col-span-6">
            <img
              src="/images/hero-offshore.jpg"
              alt="Centro técnico Guaraex"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Interactive App Launchpad (4 Direct Actions) */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => {
            setPrefillEnv("comercio");
            setActiveView("configurator");
          }}
          className="focus-ring group flex cursor-pointer flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-6 text-left transition-all hover:border-black/20 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#1D1D1F] group-hover:text-white">
            <Calculator className="h-5 w-5" />
          </div>
          <div className="mt-5">
            <h2 className="text-base font-semibold text-[#1D1D1F]">Dimensionador IA</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
              Calcule quantidade e tipo certo de extintores em 3 cliques.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView("inspection")}
          className="focus-ring group flex cursor-pointer flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-6 text-left transition-all hover:border-black/20 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#C82820] group-hover:text-white">
            <ScanEye className="h-5 w-5" />
          </div>
          <div className="mt-5">
            <h2 className="text-base font-semibold text-[#1D1D1F]">Inspeção por Foto</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
              Envie foto do extintor ou explore a anatomia interativa.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveView("fleet")}
          className="focus-ring group flex cursor-pointer flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-6 text-left transition-all hover:border-black/20 hover:shadow-md"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#1D1D1F] transition-colors group-hover:bg-[#1D1D1F] group-hover:text-white">
            <CalendarCheck2 className="h-5 w-5" />
          </div>
          <div className="mt-5">
            <h2 className="text-base font-semibold text-[#1D1D1F]">Radar de Validade</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
              Cadastre seus cilindros e acompanhe recargas e testes de 5 anos.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setIsCopilotOpen(true)}
          className="focus-ring group flex cursor-pointer flex-col justify-between rounded-[24px] border border-black/[0.08] bg-[#1D1D1F] p-6 text-left text-white transition-all hover:bg-black"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
            <MessageSquareText className="h-5 w-5" />
          </div>
          <div className="mt-5">
            <h2 className="text-base font-semibold text-white">Assistente Técnico IA</h2>
            <p className="mt-1 text-xs leading-relaxed text-white/70">
              Tire dúvidas sobre normas, recarga, CBMES e offshore na hora.
            </p>
          </div>
        </button>
      </section>

      {/* Split Row: Offshore Authority + Interactive Certifications Inspector */}
      <section className="grid gap-4 lg:grid-cols-12">
        {/* Offshore Feature Card */}
        <div className="overflow-hidden rounded-[28px] bg-[#0B0D10] text-white lg:col-span-7">
          <div className="grid h-full sm:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:col-span-7">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
                  <Anchor className="h-3.5 w-3.5" />
                  Divisão Offshore &amp; Naval
                </span>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                  De Guarapari à Bacia de Campos e Singapura.
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                  Inspeção internacional nos FPSOs <strong className="text-white">P-50, P-4, P-8 e P-12</strong>{" "}
                  em Singapura, equipes embarcadas e certificação de sistemas fixos CO₂ 45 kg, SCBA,
                  EEBD, LGE e salvatagem.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveView("catalog")}
                  className="focus-ring cursor-pointer rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-white/90"
                >
                  Explorar Serviços
                </button>
                <a
                  href={buildWhatsAppUrl("Olá divisão Offshore da Guaraex!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Contato Offshore
                </a>
              </div>
            </div>
            <div className="min-h-[200px] sm:col-span-5">
              <img
                src="/images/offshore-systems.jpg"
                alt="Sistemas fixos offshore CO2 45 kg"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive 6-Seal Certification Inspector */}
        <div className="flex flex-col justify-between rounded-[28px] border border-black/[0.08] bg-white p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold text-[#6E6E73]">Homologações Oficiais</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {CERTIFICATIONS.map((cert) => {
                const active = cert.id === selectedCert.id;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#1D1D1F] text-white"
                        : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/10"
                    }`}
                  >
                    {cert.code}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-[#F5F5F7] p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
                <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                {selectedCert.name}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                {isSimple ? selectedCert.simpleDesc : selectedCert.technicalDesc}
              </p>
            </div>
          </div>

          {/* Direct Footer Strip inside Overview */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] pt-4 text-xs text-[#6E6E73]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#C82820]" />
              Lagoa Funda, Guarapari - ES
            </span>
            <div className="flex items-center gap-3 font-medium text-[#1D1D1F]">
              <Link href="/bio" className="hover:text-[#C82820]">
                /bio
              </Link>
              <a
                href={GUARAEX_INFO.contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C82820]"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
