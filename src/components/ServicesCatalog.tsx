"use client";

import React, { useState } from "react";
import { Check, Plus, ShieldCheck, Anchor, Building2, Clock } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES, type ServiceCategory } from "@/data/guaraex";
import { useGuaraex } from "./AccessibilityProvider";

export function ServicesCatalog() {
  const { readingMode, addQuoteItem, quoteItems, setIsQuoteOpen } = useGuaraex();
  const isSimple = readingMode === "simple";

  const [activeCategory, setActiveCategory] = useState<"todos" | ServiceCategory>("todos");

  const filtered =
    activeCategory === "todos"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="servicos" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Studio Product Feature Banner */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-[#C82820] uppercase">
              Portfólio Certificado Guaraex • Onshore & Offshore
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-4xl">
              {isSimple
                ? "Tudo o que você precisa para prevenção, recarga e segurança contra incêndio."
                : "Engenharia completa em equipamentos, sistemas fixos, respiração autônoma e salvatagem."}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6E6E73]">
              {isSimple
                ? "Toque em qualquer serviço abaixo para montar sua lista de orçamento em segundos — sem burocracia."
                : "Cada serviço segue protocolos auditados por ISO 9001, INMETRO, DNV, ABS e Lloyd's Register, com emissão de laudos e rastreabilidade completa."}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#F5F5F7]">
              <img
                src="/images/studio-equipment.jpg"
                alt="Equipamentos certificados Guaraex: extintor CO2, cilindro SCBA, máscara panorâmica e mangueira de incêndio"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`focus-ring cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#1D1D1F] text-white shadow-md"
                    : "border border-black/10 bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/[0.08]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => {
            const inCart = quoteItems.some((item) => item.id === service.id);
            return (
              <article
                key={service.id}
                className="apple-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C82820]/10 px-3 py-1 text-[11px] font-bold text-[#C82820]">
                      {service.badge}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {service.audience.includes("onshore") && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[10px] font-semibold text-[#6E6E73]"
                          title="Atendimento em terra (casas, condomínios, lojas, indústrias)"
                        >
                          <Building2 className="h-3 w-3" />
                          Onshore
                        </span>
                      )}
                      {service.audience.includes("offshore") && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full bg-[#1D1D1F] px-2.5 py-1 text-[10px] font-semibold text-[#FACC15]"
                          title="Atendimento marítimo (navios e plataformas de petróleo)"
                        >
                          <Anchor className="h-3 w-3" />
                          Offshore
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#1D1D1F]">
                    {isSimple ? service.shortTitle : service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                    {isSimple ? service.simpleDesc : service.technicalDesc}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs font-medium text-[#1D1D1F]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-black/[0.07] pt-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#6E6E73]">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#C82820]" />
                    <span>{service.periodicity}</span>
                  </p>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        addQuoteItem({ id: service.id, title: service.shortTitle });
                        setIsQuoteOpen(true);
                      }}
                      className={`focus-ring flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                        inCart
                          ? "bg-[#16A34A] text-white"
                          : "bg-[#1D1D1F] text-white hover:bg-black"
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="h-4 w-4" />
                          Na Lista de Orçamento
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          Adicionar ao Orçamento
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
