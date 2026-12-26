"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Clock,
  ExternalLink,
  Send,
  CheckCircle2,
} from "lucide-react";
import { GUARAEX_INFO } from "@/data/guaraex";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactLocationSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [sector, setSector] = useState("Condomínio / Residência");
  const [need, setNeed] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Olá equipe Guaraex (Guarapari Extintores)!",
      `Nome: ${name || "Cliente"}`,
      company ? `Empresa / Embarcação: ${company}` : null,
      `Segmento: ${sector}`,
      `Necessidade: ${need || "Orçamento de extintores / manutenção"}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSent(true);
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const mapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    GUARAEX_INFO.address.mapsQuery
  )}`;

  return (
    <section id="contato" className="bg-[#F5F5F7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#C82820] uppercase">
            Atendimento Direto em Guarapari - ES & Operações Offshore
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-4xl">
            Fale com a Guaraex sem filas ou burocracia.
          </h2>
          <p className="mt-3 text-base text-[#6E6E73]">
            Ligue, envie WhatsApp, visite nossa sede em Lagoa Funda ou preencha o formulário rápido
            ao lado.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Official Info & Map */}
          <div className="space-y-5 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={`tel:+552733615727`}
                className="apple-card focus-ring block p-5"
              >
                <Phone className="h-5 w-5 text-[#C82820]" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold text-[#6E6E73]">Telefones Fixos</p>
                <p className="mt-1 text-base font-bold text-[#1D1D1F]">
                  {GUARAEX_INFO.contacts.phonePrimary}
                </p>
                <p className="text-xs font-medium text-[#6E6E73]">
                  {GUARAEX_INFO.contacts.phoneSecondary}
                </p>
              </a>

              <a
                href={buildWhatsAppUrl("Olá Guaraex! Gostaria de solicitar um atendimento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-card focus-ring block p-5"
              >
                <Phone className="h-5 w-5 text-[#16A34A]" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold text-[#6E6E73]">WhatsApp Comercial</p>
                <p className="mt-1 text-base font-bold text-[#1D1D1F]">
                  {GUARAEX_INFO.contacts.whatsappDisplay}
                </p>
                <p className="text-xs font-medium text-[#16A34A]">Resposta rápida →</p>
              </a>

              <a
                href={`mailto:${GUARAEX_INFO.contacts.email}`}
                className="apple-card focus-ring block p-5"
              >
                <Mail className="h-5 w-5 text-[#1D1D1F]" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold text-[#6E6E73]">E-mail Oficial</p>
                <p className="mt-1 truncate text-sm font-bold text-[#1D1D1F]">
                  {GUARAEX_INFO.contacts.email}
                </p>
                <p className="text-xs text-[#6E6E73]">Orçamentos e certidões</p>
              </a>

              <a
                href={GUARAEX_INFO.contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-card focus-ring block p-5"
              >
                <Instagram className="h-5 w-5 text-[#C82820]" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold text-[#6E6E73]">Instagram Oficial</p>
                <p className="mt-1 text-base font-bold text-[#1D1D1F]">
                  {GUARAEX_INFO.contacts.instagramHandle}
                </p>
                <p className="text-xs text-[#6E6E73]">Acompanhe serviços e dicas →</p>
              </a>
            </div>

            {/* Address & Interactive Map */}
            <div className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C82820]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#1D1D1F]">
                      {GUARAEX_INFO.address.street}
                    </p>
                    <p className="text-xs text-[#6E6E73]">
                      {GUARAEX_INFO.address.neighborhood}, {GUARAEX_INFO.address.city} -{" "}
                      {GUARAEX_INFO.address.state} • CEP {GUARAEX_INFO.address.zip}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6E6E73]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {GUARAEX_INFO.hours}
                    </p>
                  </div>
                </div>
                <a
                  href={mapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1D1D1F] px-4 py-2 text-xs font-semibold text-white hover:bg-black"
                >
                  Como chegar
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <iframe
                title="Localização Guaraex Guarapari Extintores em Lagoa Funda, Guarapari - ES"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  GUARAEX_INFO.address.mapsQuery
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-60 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Fast Quote Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-[32px] border border-black/[0.08] bg-white p-7 shadow-xl shadow-black/[0.04] sm:p-9"
            >
              <h3 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                Peça seu Orçamento em 30 Segundos
              </h3>
              <p className="mt-1.5 text-sm text-[#6E6E73]">
                Preencha os campos simples abaixo e abrimos seu pedido pronto no WhatsApp oficial da
                Guaraex.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#1D1D1F]">
                    Seu nome *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Como podemos chamar você?"
                    className="focus-ring mt-1.5 w-full rounded-2xl border border-black/15 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F]"
                  />
                </div>

                <div>
                  <label htmlFor="c-company" className="block text-xs font-semibold text-[#1D1D1F]">
                    Condomínio, Empresa ou Embarcação (opcional)
                  </label>
                  <input
                    id="c-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex.: Edifício Praia do Morro / Navio Apoio"
                    className="focus-ring mt-1.5 w-full rounded-2xl border border-black/15 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F]"
                  />
                </div>

                <div>
                  <label htmlFor="c-sector" className="block text-xs font-semibold text-[#1D1D1F]">
                    Tipo de atendimento
                  </label>
                  <select
                    id="c-sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="focus-ring mt-1.5 w-full rounded-2xl border border-black/15 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F]"
                  >
                    <option>Condomínio / Residência</option>
                    <option>Comércio / Restaurante / Clínica</option>
                    <option>Indústria / Galpão</option>
                    <option>Offshore / Embarcação / Plataforma (DNV/ABS/Lloyd&apos;s)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-need" className="block text-xs font-semibold text-[#1D1D1F]">
                    O que você precisa? *
                  </label>
                  <textarea
                    id="c-need"
                    rows={4}
                    required
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    placeholder="Ex.: Preciso recarregar 8 extintores e testar 4 mangueiras de incêndio em Guarapari..."
                    className="focus-ring mt-1.5 w-full rounded-2xl border border-black/15 bg-[#F5F5F7] px-4 py-3 text-sm text-[#1D1D1F]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="focus-ring mt-6 flex w-full min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C82820] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61E17]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Enviar Pedido pelo WhatsApp Oficial</span>
              </button>

              {sent && (
                <p className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-4 w-4" />
                  Mensagem preparada no WhatsApp oficial da Guaraex!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
