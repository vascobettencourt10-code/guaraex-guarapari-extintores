"use client";

import React from "react";
import { Sparkles, PhoneCall } from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingAICopilot() {
  const { openAIStudio } = useGuaraex();

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => openAIStudio("copilot")}
        className="focus-ring flex h-12 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#1D1D1F] px-5 text-xs font-semibold text-white shadow-xl shadow-black/25 transition-transform hover:scale-[1.03]"
        aria-label="Abrir Consultor Inteligente IA da Guaraex"
      >
        <Sparkles className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
        <span>Ajuda com IA</span>
      </button>

      <a
        href={buildWhatsAppUrl("Olá Guaraex! Preciso de atendimento rápido.")}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring flex h-12 items-center gap-2 rounded-full bg-[#16A34A] px-5 text-xs font-semibold text-white shadow-xl shadow-green-900/25 transition-transform hover:scale-[1.03] hover:bg-[#15803D]"
        aria-label="Falar com a Guaraex pelo WhatsApp"
      >
        <PhoneCall className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
