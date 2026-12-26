import React from "react";
import Link from "next/link";
import { GUARAEX_INFO } from "@/data/guaraex";

export function Footer() {
  return (
    <footer className="border-t border-black/[0.08] bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/guaraex-logo.jpg"
                alt="Logo Guaraex Guarapari Extintores"
                className="h-11 w-11 rounded-full border border-black/10 object-cover"
              />
              <div>
                <p className="text-base font-bold text-[#1D1D1F]">
                  {GUARAEX_INFO.brand} — {GUARAEX_INFO.legalName}
                </p>
                <p className="text-xs text-[#6E6E73]">
                  Desde {GUARAEX_INFO.foundedYear} • Segurança Contra Incêndio Onshore & Offshore
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[#6E6E73]">
              {GUARAEX_INFO.mission}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold tracking-wider text-[#1D1D1F] uppercase">
              Endereço e Canais
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[#6E6E73]">
              <li>{GUARAEX_INFO.address.full}</li>
              <li>
                Fixos: {GUARAEX_INFO.contacts.phonePrimary} | {GUARAEX_INFO.contacts.phoneSecondary}
              </li>
              <li>WhatsApp: {GUARAEX_INFO.contacts.whatsappDisplay}</li>
              <li>E-mail: {GUARAEX_INFO.contacts.email}</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold tracking-wider text-[#1D1D1F] uppercase">
              Acesso Rápido
            </p>
            <ul className="mt-3 space-y-2 text-xs font-medium text-[#1D1D1F]">
              <li>
                <a href="#ia-studio" className="hover:text-[#C82820]">
                  Central de Inteligência Artificial
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#C82820]">
                  Serviços Onshore & Offshore
                </a>
              </li>
              <li>
                <Link href="/bio" className="hover:text-[#C82820]">
                  Link da Bio (/bio)
                </Link>
              </li>
              <li>
                <a
                  href={GUARAEX_INFO.contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C82820]"
                >
                  Instagram {GUARAEX_INFO.contacts.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-black/[0.06] pt-6 text-xs text-[#6E6E73] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {GUARAEX_INFO.legalName} — Todos os direitos reservados.
          </p>
          <p>Certificações: INMETRO • ISO 9001 • DNV • ABS • Lloyd&apos;s Register • BV Marine &amp; Offshore</p>
        </div>
      </div>
    </footer>
  );
}
