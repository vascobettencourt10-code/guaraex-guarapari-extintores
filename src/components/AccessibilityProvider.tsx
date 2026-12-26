"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { ReadingMode } from "@/lib/guaraex-ai-engine";

export type FontScale = "normal" | "large" | "xl";

export interface QuoteCartItem {
  id: string;
  title: string;
  qty: number;
  note?: string;
}

interface AccessibilityContextValue {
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
  activeAITab: "copilot" | "dimensionar" | "inspect" | "radar";
  setActiveAITab: (tab: "copilot" | "dimensionar" | "inspect" | "radar") => void;
  openAIStudio: (tab: "copilot" | "dimensionar" | "inspect" | "radar") => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [readingMode, setReadingMode] = useState<ReadingMode>("simple");
  const [fontScale, setFontScale] = useState<FontScale>("normal");
  const [highContrast, setHighContrast] = useState(false);
  const [quoteItems, setQuoteItems] = useState<QuoteCartItem[]>([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [activeAITab, setActiveAITab] = useState<"copilot" | "dimensionar" | "inspect" | "radar">("copilot");

  useEffect(() => {
    document.documentElement.setAttribute("data-font-scale", fontScale);
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.setAttribute("data-contrast", highContrast ? "high" : "normal");
  }, [highContrast]);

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

  const openAIStudio = (tab: "copilot" | "dimensionar" | "inspect" | "radar") => {
    setActiveAITab(tab);
    const el = document.getElementById("ia-studio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AccessibilityContext.Provider
      value={{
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
        activeAITab,
        setActiveAITab,
        openAIStudio,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useGuaraex() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error("useGuaraex must be used inside AccessibilityProvider");
  return ctx;
}
