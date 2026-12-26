"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Send, Loader2, PhoneCall, ShoppingBag } from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";
import type { ConsultResponse } from "@/lib/guaraex-ai-engine";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface Msg {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedServices?: { id: string; title: string }[];
  whatsappSummary?: string;
}

const QUICK_CHIPS = [
  "Qual extintor usar em cozinha?",
  "Diferença entre ABC e CO₂",
  "Quando fazer teste hidrostático?",
  "Certificações offshore (BV, DNV, ABS)",
];

export function CopilotSlideOver() {
  const { isCopilotOpen, setIsCopilotOpen, readingMode, addQuoteItem, setIsQuoteOpen } = useGuaraex();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "init",
      role: "assistant",
      content:
        "Olá! Sou o Assistente Técnico da Guaraex. Pergunte sobre extintores, recarga, CBMES ou certificação offshore.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, loading]);

  if (!isCopilotOpen) return null;

  const send = async (override?: string) => {
    const text = (override ?? input).trim();
    if (!text || loading) return;
    setMessages((p) => [...p, { id: `u-${Date.now()}`, role: "user", content: text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/ai/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          mode: readingMode,
          history: messages.slice(-4).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json()) as ConsultResponse;
      setMessages((p) => [
        ...p,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          recommendedServices: data.recommendedServices,
          whatsappSummary: data.whatsappSummary,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Assistente Técnico IA Guaraex"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/[0.08] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img src="/images/guaraex-logo.jpg" alt="Guaraex" className="h-8 w-8 rounded-full border border-black/10" />
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F]">Assistente Guaraex</p>
              <p className="text-[11px] text-[#6E6E73]">IA Técnica • Onshore &amp; Offshore</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCopilotOpen(false)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F]"
            aria-label="Fechar assistente"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-5">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => send(c)}
                className="cursor-pointer rounded-full border border-black/10 bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-medium text-[#1D1D1F] hover:bg-black/10"
              >
                {c}
              </button>
            ))}
          </div>

          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${
                  m.role === "user"
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-[#F5F5F7] text-[#1D1D1F]"
                }`}
              >
                {m.content}
              </div>
              {m.role === "assistant" && (m.recommendedServices?.length || m.whatsappSummary) && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.recommendedServices?.slice(0, 1).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        addQuoteItem({ id: s.id, title: s.title });
                        setIsCopilotOpen(false);
                        setIsQuoteOpen(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1D1D1F] px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      <ShoppingBag className="h-3 w-3" />
                      Orçar
                    </button>
                  ))}
                  {m.whatsappSummary && (
                    <a
                      href={buildWhatsAppUrl(m.whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#C82820] px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      <PhoneCall className="h-3 w-3" />
                      WhatsApp
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Analisando...
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex gap-2 border-t border-black/[0.08] p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Digite sua dúvida..."
            className="focus-ring flex-1 rounded-full bg-[#F5F5F7] px-4 py-2.5 text-xs text-[#1D1D1F]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#C82820] text-white disabled:opacity-40"
            aria-label="Enviar"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
