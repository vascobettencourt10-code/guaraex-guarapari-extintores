"use client";

import React, { useState } from "react";
import {
  Check,
  Plus,
  Anchor,
  MapPin,
  Phone,
  ExternalLink,
  Instagram,
  Globe2,
  Waves,
} from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES, GUARAEX_INFO, type ServiceCategory } from "@/data/guaraex";
import { useGuaraex } from "../AccessibilityProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function CatalogOffshoreView() {
  const { readingMode, addQuoteItem, quoteItems, setIsQuoteOpen } = useGuaraex();
  const isSimple = readingMode === "simple";
  const [cat, setCat] = useState<"todos" | ServiceCategory>("todos");

  const filtered = cat === "todos" ? SERVICES : SERVICES.filter((s) => s.category === cat);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    GUARAEX_INFO.address.mapsQuery
  )}`;

  return (
    <div className="space-y-6">
      {/* Studio Banner + Category Filter */}
      <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
              Catálogo de Serviços Onshore &amp; Offshore
            </h1>
            <p className="mt-1 text-sm text-[#6E6E73]">
              Toque em <strong>Orçar</strong> para montar sua lista e enviar direto no WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SERVICE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  cat === c.id ? "bg-[#1D1D1F] text-white" : "bg-[#F5F5F7] text-[#1D1D1F]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => {
            const added = quoteItems.some((i) => i.id === s.id);
            return (
              <div
                key={s.id}
                className="flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-[#FAFAFC] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#C82820]">{s.badge}</span>
                    {s.audience.includes("offshore") && (
                      <Anchor className="h-3.5 w-3.5 text-[#1D1D1F]" aria-label="Offshore" />
                    )}
                  </div>
                  <h2 className="mt-2 text-base font-semibold text-[#1D1D1F]">{s.shortTitle}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                    {isSimple ? s.simpleDesc : s.technicalDesc}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3">
                  <span className="text-[11px] text-[#6E6E73]">{s.norms[0]}</span>
                  <button
                    type="button"
                    onClick={() => {
                      addQuoteItem({ id: s.id, title: s.shortTitle });
                      setIsQuoteOpen(true);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold ${
                      added ? "bg-[#16A34A] text-white" : "bg-[#1D1D1F] text-white hover:bg-black"
                    }`}
                  >
                    {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    {added ? "Adicionado" : "Orçar"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Offshore Operations + Headquarters Contact Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-[28px] bg-[#0B0D10] p-7 text-white lg:col-span-6">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
            <Anchor className="h-4 w-4" />
            Operações Offshore Homologadas
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            DNV • ABS • Lloyd&apos;s • BV Marine &amp; Offshore
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/[0.06] p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#FACC15]">
                <Globe2 className="h-3.5 w-3.5" />
                Singapura
              </p>
              <p className="mt-1 text-xs text-white/80">
                Inspeção técnica dos extintores das plataformas P-50, P-4, P-8 e P-12.
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#FACC15]">
                <Waves className="h-3.5 w-3.5" />
                Bacia de Campos
              </p>
              <p className="mt-1 text-xs text-white/80">
                Equipes embarcadas em plataformas com rigor total em QSMS.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-black/[0.08] bg-white p-7 lg:col-span-6">
          <h2 className="text-xl font-semibold text-[#1D1D1F]">Sede Guarapari - ES</h2>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6E6E73]">
            <MapPin className="h-3.5 w-3.5 text-[#C82820]" />
            {GUARAEX_INFO.address.full}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
            <a
              href={buildWhatsAppUrl("Olá Guaraex! Preciso de atendimento.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl bg-[#C82820] p-3.5 font-semibold text-white hover:bg-[#A61E17]"
            >
              <Phone className="h-4 w-4" />
              {GUARAEX_INFO.contacts.whatsappDisplay}
            </a>
            <a
              href="tel:+552733615727"
              className="flex items-center gap-2 rounded-2xl bg-[#F5F5F7] p-3.5 font-semibold text-[#1D1D1F]"
            >
              <Phone className="h-4 w-4 text-[#C82820]" />
              {GUARAEX_INFO.contacts.phonePrimary}
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl bg-[#F5F5F7] p-3.5 font-semibold text-[#1D1D1F]"
            >
              <ExternalLink className="h-4 w-4" />
              Abrir no Mapa
            </a>
            <a
              href={GUARAEX_INFO.contacts.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl bg-[#F5F5F7] p-3.5 font-semibold text-[#1D1D1F]"
            >
              <Instagram className="h-4 w-4 text-[#C82820]" />
              {GUARAEX_INFO.contacts.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
