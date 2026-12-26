"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReadingMode } from "@/lib/guaraex-ai-engine";

export type FontScale = "normal" | "large" | "xl";
export type AppView = "overview" | "configurator" | "inspection" | "fleet" | "catalog";

export interface QuoteCartItem {
  id: string;
  title: string;
  qty: number;
  note?: string;
}

interface AppContextValue {
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  readingMode: ReadingMode;
  setReadingMode: (mode: ReadingMode) => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  quoteItems: QuoteCartItem[];
  addQuoteItem: (item: Omit<QuoteCartItem, "qty">, qty?: number) => void;
  updateQuoteQty: (id: string, delta: number) => void;
  removeQuoteItem: (id: string) => void;
  clearQuoteItems: () => void;
  isQuoteOpen: boolean;
  setIsQuoteOpen: (open: boolean) => void;
  isCopilotOpen: boolean;
  setIsCopilotOpen: (open: boolean) => void;
  prefillEnv: "residencia" | "comercio" | "cozinha" | "industria" | "offshore";
  setPrefillEnv: (env: "residencia" | "comercio" | "cozinha" | "industria" | "offshore") => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveViewState] = useState<AppView>("overview");
  const [readingMode, setReadingMode] = useState<ReadingMode>("simple");
  const [fontScale, setFontScale] = useState<FontScale>("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [quoteItems, setQuoteItems] = useState<QuoteCartItem[]>([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [prefillEnv, setPrefillEnv] = useState<
    "residencia" | "comercio" | "cozinha" | "industria" | "offshore"
  >("comercio");

  const setActiveView = (view: AppView) => {
    setActiveViewState(view);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-font-scale", fontScale);
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.setAttribute("data-contrast", highContrast ? "high" : "normal");
  }, [highContrast]);

  // Support hash deep-links from /bio
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (hash === "#ia-studio" || hash === "#calcular") setActiveViewState("configurator");
    else if (hash === "#inspecao") setActiveViewState("inspection");
    else if (hash === "#frota") setActiveViewState("fleet");
    else if (hash === "#offshore" || hash === "#servicos") setActiveViewState("catalog");
  }, []);

  const addQuoteItem = (item: Omit<QuoteCartItem, "qty">, qty = 1) => {
    setQuoteItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + qty, note: item.note ?? p.note } : p
        );
      }
      return [...prev, { ...item, qty }];
    });
  };

  const updateQuoteQty = (id: string, delta: number) => {
    setQuoteItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeQuoteItem = (id: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearQuoteItems = () => setQuoteItems([]);

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        readingMode,
        setReadingMode,
        fontScale,
        setFontScale,
        highContrast,
        setHighContrast,
        quoteItems,
        addQuoteItem,
        updateQuoteQty,
        removeQuoteItem,
        clearQuoteItems,
        isQuoteOpen,
        setIsQuoteOpen,
        isCopilotOpen,
        setIsCopilotOpen,
        prefillEnv,
        setPrefillEnv,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useGuaraex() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useGuaraex must be used inside AccessibilityProvider");
  return ctx;
}
