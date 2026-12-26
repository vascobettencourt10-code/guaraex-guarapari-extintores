import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  PhoneCall,
  Sparkles,
  Calculator,
  Anchor,
  Globe,
  MapPin,
  Instagram,
  Mail,
  ShieldCheck,
  ChevronRight,
  Phone,
} from "lucide-react";
import { GUARAEX_INFO } from "@/data/guaraex";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Guaraex — Links Oficiais (/bio) | Guarapari Extintores",
  description:
    "Acesso rápido oficial da Guaraex (Guarapari Extintores): WhatsApp, Calculadora IA de Extintores, Divisão Offshore DNV/ABS/Lloyd's, Localização e Site Completo.",
};

export default function BioPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    GUARAEX_INFO.address.mapsQuery
  )}`;

  const primaryActions = [
    {
      title: "Orçamento Rápido no WhatsApp",
      subtitle: "Recarga, venda, teste hidrostático e coleta em Guarapari",
      href: buildWhatsAppUrl(
        "Olá equipe Guaraex! Vim pelo link da bio do Instagram e gostaria de solicitar um orçamento."
      ),
      external: true,
      icon: PhoneCall,
      variant: "crimson" as const,
    },
    {
      title: "Calcular Meus Extintores com IA",
      subtitle: "Descubra em 20 segundos o que seu imóvel ou empresa precisa",
      href: "/#ia-studio",
      external: false,
      icon: Calculator,
      variant: "obsidian" as const,
    },
    {
      title: "Atendimento Offshore & Marítimo",
      subtitle: "DNV • ABS • Lloyd's • BV Marine • FPSOs, CO₂ 45 kg e SCBA",
      href: buildWhatsAppUrl(
        "Olá divisão Offshore da Guaraex! Vim pelo link da bio e preciso de atendimento/certificação marítima."
      ),
      external: true,
      icon: Anchor,
      variant: "gold" as const,
    },
    {
      title: "Consultor IA & Inspeção por Foto",
      subtitle: "Tire dúvidas 24h ou confira se seu extintor está no prazo",
      href: "/#ia-studio",
      external: false,
      icon: Sparkles,
      variant: "light" as const,
    },
    {
      title: "Acessar Plataforma Completa",
      subtitle: "Catálogo onshore/offshore, anatomia interativa e radar de validade",
      href: "/",
      external: false,
      icon: Globe,
      variant: "light" as const,
    },
    {
      title: "Como Chegar — Lagoa Funda, Guarapari",
      subtitle: "Rua Raphael Oliveira Brambati, nº 240 • CEP 29214-011",
      href: mapsUrl,
      external: true,
      icon: MapPin,
      variant: "light" as const,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F5F7] px-4 py-10 text-[#1D1D1F] sm:py-14">
      <div className="mx-auto max-w-md">
        {/* Top Apple Profile Card */}
        <div className="rounded-[32px] border border-black/[0.08] bg-white p-7 text-center shadow-xl shadow-black/[0.04]">
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-black/10 bg-white shadow-md">
            <img
              src="/images/guaraex-logo.jpg"
              alt="Logo oficial Guaraex Guarapari Extintores"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#C82820]/10 px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#C82820]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            DESDE {GUARAEX_INFO.foundedYear} • GUARAPARI - ES
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
            Guaraex — Guarapari Extintores
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
            Prevenção e combate a incêndio para condomínios, empresas, indústrias e operações
            offshore.
          </p>

          {/* Certifications Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            {["INMETRO", "ISO 9001", "DNV", "ABS", "LLOYD'S", "BV MARINE"].map((cert) => (
              <span
                key={cert}
                className="rounded-full border border-black/10 bg-[#F5F5F7] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#1D1D1F]"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links Stack */}
        <div className="mt-4 space-y-3">
          {primaryActions.map((item) => {
            const Icon = item.icon;
            const styleClass =
              item.variant === "crimson"
                ? "bg-[#C82820] text-white border-[#C82820] hover:bg-[#A61E17]"
                : item.variant === "obsidian"
                  ? "bg-[#1D1D1F] text-white border-[#1D1D1F] hover:bg-black"
                  : item.variant === "gold"
                    ? "bg-[#0B0D10] text-white border-[#FACC15]/40 hover:bg-[#161A20]"
                    : "bg-white text-[#1D1D1F] border-black/[0.08] hover:border-black/20";

            const iconWrapClass =
              item.variant === "crimson"
                ? "bg-white/15 text-white"
                : item.variant === "obsidian"
                  ? "bg-white/12 text-[#FACC15]"
                  : item.variant === "gold"
                    ? "bg-[#FACC15] text-[#0B0D10]"
                    : "bg-[#F5F5F7] text-[#C82820]";

            const subClass =
              item.variant === "light" ? "text-[#6E6E73]" : "text-white/75";

            const inner = (
              <>
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconWrapClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[15px] font-semibold leading-snug">{item.title}</p>
                  <p className={`mt-0.5 text-xs leading-snug ${subClass}`}>{item.subtitle}</p>
                </div>
                <ChevronRight
                  className={`h-5 w-5 shrink-0 ${
                    item.variant === "light" ? "text-[#6E6E73]" : "text-white/70"
                  }`}
                  aria-hidden="true"
                />
              </>
            );

            if (item.external) {
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`focus-ring flex items-center gap-3.5 rounded-[24px] border p-4 shadow-sm transition-all active:scale-[0.99] ${styleClass}`}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`focus-ring flex items-center gap-3.5 rounded-[24px] border p-4 shadow-sm transition-all active:scale-[0.99] ${styleClass}`}
              >
                {inner}
              </Link>
            );
          })}
        </div>

        {/* Direct Quick Contact Strip */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          <a
            href="tel:+552733615727"
            className="focus-ring flex flex-col items-center justify-center rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center transition-colors hover:bg-black/[0.03]"
          >
            <Phone className="h-4 w-4 text-[#1D1D1F]" />
            <span className="mt-1.5 text-[11px] font-semibold text-[#1D1D1F]">Ligar Fixo</span>
          </a>
          <a
            href={`mailto:${GUARAEX_INFO.contacts.email}`}
            className="focus-ring flex flex-col items-center justify-center rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center transition-colors hover:bg-black/[0.03]"
          >
            <Mail className="h-4 w-4 text-[#1D1D1F]" />
            <span className="mt-1.5 text-[11px] font-semibold text-[#1D1D1F]">E-mail</span>
          </a>
          <a
            href={GUARAEX_INFO.contacts.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex flex-col items-center justify-center rounded-2xl border border-black/[0.08] bg-white p-3.5 text-center transition-colors hover:bg-black/[0.03]"
          >
            <Instagram className="h-4 w-4 text-[#C82820]" />
            <span className="mt-1.5 text-[11px] font-semibold text-[#1D1D1F]">Instagram</span>
          </a>
        </div>

        {/* Footer Info */}
        <p className="mt-7 text-center text-xs text-[#6E6E73]">
          {GUARAEX_INFO.contacts.phonePrimary} • {GUARAEX_INFO.contacts.whatsappDisplay}
          <br />
          {GUARAEX_INFO.address.street} — {GUARAEX_INFO.address.neighborhood}, Guarapari - ES
        </p>
      </div>
    </main>
  );
}
