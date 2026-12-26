"use client";

import React from "react";
import { X, Plus, Minus, Trash2, PhoneCall, ShoppingBag } from "lucide-react";
import { useGuaraex } from "./AccessibilityProvider";
import { buildQuoteWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function QuoteCartDrawer() {
  const {
    isQuoteOpen,
    setIsQuoteOpen,
    quoteItems,
    updateQuoteQty,
    removeQuoteItem,
    clearQuoteItems,
  } = useGuaraex();

  if (!isQuoteOpen) return null;

  const whatsappUrl = buildWhatsAppUrl(buildQuoteWhatsAppMessage(quoteItems));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Lista de Orçamento Guaraex"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/[0.08] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#C82820]" />
            <h2 className="text-lg font-semibold text-[#1D1D1F]">Lista de Orçamento</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsQuoteOpen(false)}
            className="focus-ring flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/10"
            aria-label="Fechar lista de orçamento"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {quoteItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#6E6E73]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 text-base font-semibold text-[#1D1D1F]">
                Sua lista ainda está vazia
              </p>
              <p className="mt-1.5 max-w-xs text-xs text-[#6E6E73]">
                Adicione serviços no catálogo ou use o Dimensionador Inteligente para montar seu
                pedido em segundos.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {quoteItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-black/[0.08] bg-[#FAFAFC] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#1D1D1F]">{item.title}</p>
                      {item.note && <p className="mt-0.5 text-xs text-[#6E6E73]">{item.note}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeQuoteItem(item.id)}
                      className="cursor-pointer rounded-full p-1 text-[#6E6E73] hover:text-[#C82820]"
                      aria-label={`Remover ${item.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuoteQty(item.id, -1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F]"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold text-[#1D1D1F]">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuoteQty(item.id, 1)}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F]"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-black/[0.08] bg-[#FAFAFC] p-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex w-full min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#C82820] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61E17]"
          >
            <PhoneCall className="h-4 w-4" />
            Finalizar Orçamento no WhatsApp
          </a>
          {quoteItems.length > 0 && (
            <button
              type="button"
              onClick={clearQuoteItems}
              className="mt-3 w-full cursor-pointer text-center text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
            >
              Limpar lista
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
