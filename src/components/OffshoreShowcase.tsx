"use client";

import React from "react";
import { Anchor, Award, CheckCircle2, Globe2, PhoneCall, Shield, Waves } from "lucide-react";
import { CERTIFICATIONS, GUARAEX_INFO } from "@/data/guaraex";
import { useGuaraex } from "./AccessibilityProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const OFFSHORE_CAPABILITIES = [
  "Inspeção anual e bienal em sistemas fixos de CO₂ (45 kg), PQS, Foam, Novec, FM-200 e Água Neblina",
  "Medição de nível por ultrassom e pesagem certificada de baterias fixas de CO₂",
  "Certificação, teste hidrostático e recarga em conjuntos SCBA, EEBD e oxigênio medicinal",
  "Análise laboratorial da qualidade do ar de compressores respiráveis e análise de LGE",
  "Inspeção e certificação de coletes salva-vidas autoinfláveis e roupas de imersão",
  "Teste hidrostático em mangueiras de incêndio e transferência (água e óleo)",
];

export function OffshoreShowcase() {
  const { readingMode } = useGuaraex();
  const isSimple = readingMode === "simple";

  return (
    <section id="offshore" className="relative overflow-hidden bg-[#0B0D10] py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,_rgba(234,179,8,0.12),_transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#FACC15] uppercase">
              <Anchor className="h-4 w-4" aria-hidden="true" />
              Divisão Marítima & Plataformas Offshore • {GUARAEX_INFO.offshoreYears}+ Anos
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.08]">
              A âncora no nosso emblema não é detalhe.{" "}
              <span className="text-[#FACC15]">É autoridade em alto-mar.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              {isSimple
                ? "Há mais de 20 anos, a Guaraex protege navios e plataformas de petróleo na Bacia de Campos e até em missões internacionais — como a inspeção dos extintores das plataformas P-80 e P-82 em Singapura — com aprovação DNV, ABS, Lloyd's e BV Marine & Offshore."
                : "Operações offshore exigem conformidade absoluta com SOLAS, IMO e QSMS. Com equipes embarcadas na Bacia de Campos e atuação internacional (incluindo inspeção nos FPSOs P-80 e P-82 em Singapura), entregamos certificação homologada por DNV, ABS, Lloyd's Register e Bureau Veritas Marine & Offshore."}
            </p>

            {/* Real Operations Highlight Cards from @guarapariextintores */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#FACC15]/25 bg-white/[0.04] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#FACC15] uppercase">
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Missão Internacional • Singapura
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  FPSOs P-80 e P-82
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Equipe Guaraex mobilizada em Singapura para inspeção dos extintores das novas
                  unidades destinadas ao Brasil.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#FACC15] uppercase">
                  <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                  Bacia de Campos • Oceano Atlântico
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  Equipes Embarcadas & QSMS
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Técnicos qualificados embarcados em plataformas com compromisso inegociável em
                  segurança, saúde e meio ambiente.
                </p>
              </div>
            </div>

            <ul className="mt-7 space-y-3">
              {OFFSHORE_CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm text-white/85">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  "Olá divisão Offshore da Guaraex! Precisamos de cotação/agendamento para inspeção e certificação marítima (DNV / ABS / Lloyd's)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#FACC15] px-7 py-3 text-sm font-bold text-[#0B0D10] transition-colors hover:bg-[#EAB308]"
              >
                <PhoneCall className="h-4 w-4" />
                Acionar Equipe Offshore
              </a>
              <a
                href="#contato"
                className="focus-ring inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Waves className="h-4 w-4 text-[#FACC15]" />
                Falar com Engenharia
              </a>
            </div>
          </div>

          {/* Right Image & Credentials */}
          <div className="space-y-5 lg:col-span-6">
            <div className="overflow-hidden rounded-[32px] border border-white/15 bg-white/5 shadow-2xl">
              <img
                src="/images/offshore-systems.jpg"
                alt="Sala de baterias fixas de cilindros CO2 45 kg em padrão marítimo offshore"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
                    <span className="text-sm font-bold tracking-wide text-white">{c.code}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-white/65">{c.scope}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#C82820]/40 bg-[#C82820]/15 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Shield className="h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span className="text-xs font-semibold text-white">
                  Sede própria em Guarapari - ES desde 1991 • QSMS em operações terrestres e marítimas
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
