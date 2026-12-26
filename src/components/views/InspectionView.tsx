"use client";

import React, { useState } from "react";
import {
  Upload,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  PhoneCall,
  ShoppingBag,
} from "lucide-react";
import { useGuaraex } from "../AccessibilityProvider";
import { EXTINGUISHER_HOTSPOTS } from "@/data/guaraex";
import type { VisualInspectionResult } from "@/lib/guaraex-ai-engine";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

async function readImageMetrics(file: File) {
  return new Promise<{
    previewUrl: string;
    metrics: {
      greenRatio: number;
      redRatio: number;
      yellowRatio: number;
      rustRatio: number;
      brightness: number;
      sharpness: number;
      fileName: string;
    };
  }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Erro ao ler arquivo"));
    reader.onload = () => {
      const previewUrl = String(reader.result);
      const img = new Image();
      img.onerror = () => reject(new Error("Imagem inválida"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 220 / Math.max(img.width, img.height));
        canvas.width = Math.max(32, Math.round(img.width * scale));
        canvas.height = Math.max(32, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({
            previewUrl,
            metrics: { greenRatio: 2, redRatio: 10, yellowRatio: 2, rustRatio: 3, brightness: 130, sharpness: 80, fileName: file.name },
          });
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let total = 0, green = 0, red = 0, yellow = 0, rust = 0, lumSum = 0, edgeSum = 0;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx], g = data[idx + 1], b = data[idx + 2];
            total++;
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            lumSum += lum;
            if (g > 85 && g > r * 1.18 && g > b * 1.18) green++;
            if (r > 130 && r > g * 1.4 && r > b * 1.4) red++;
            if (r > 165 && g > 145 && b < 110) yellow++;
            if (r > 95 && r < 185 && g > 45 && g < 115 && b < 70 && r > g * 1.35) rust++;
            if (x > 0) {
              const p = idx - 4;
              edgeSum += Math.abs(lum - (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]));
            }
          }
        }
        const safe = Math.max(1, total);
        resolve({
          previewUrl,
          metrics: {
            greenRatio: Number(((green / safe) * 100).toFixed(2)),
            redRatio: Number(((red / safe) * 100).toFixed(2)),
            yellowRatio: Number(((yellow / safe) * 100).toFixed(2)),
            rustRatio: Number(((rust / safe) * 100).toFixed(2)),
            brightness: Math.round(lumSum / safe),
            sharpness: Math.min(99, Math.max(35, Math.round((edgeSum / safe) * 3.8))),
            fileName: file.name,
          },
        });
      };
      img.src = previewUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function InspectionView() {
  const { readingMode, addQuoteItem, setIsQuoteOpen } = useGuaraex();
  const isSimple = readingMode === "simple";

  const [subTab, setSubTab] = useState<"photo" | "anatomy">("photo");
  const [selectedSpotId, setSelectedSpotId] = useState(EXTINGUISHER_HOTSPOTS[1].id);
  const activeSpot = EXTINGUISHER_HOTSPOTS.find((h) => h.id === selectedSpotId) || EXTINGUISHER_HOTSPOTS[0];

  const [preview, setPreview] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<Awaited<ReturnType<typeof readImageMetrics>>["metrics"] | null>(null);
  const [gaugeInGreen, setGaugeInGreen] = useState<"sim" | "nao" | "sem-manometro">("sim");
  const [sealIntact, setSealIntact] = useState(true);
  const [rechargeExpired, setRechargeExpired] = useState(false);
  const [rustOrDent, setRustOrDent] = useState(false);
  const [offshoreUnit, setOffshoreUnit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VisualInspectionResult | null>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const analyzed = await readImageMetrics(file);
      setPreview(analyzed.previewUrl);
      setMetrics(analyzed.metrics);
    } catch {
      // ignore
    }
  };

  const runInspect = async (scenario: "upload" | "sample-ok" | "sample-low-pressure" | "sample-expired-rust" = "upload") => {
    setLoading(true);
    const checklist =
      scenario === "sample-ok"
        ? { gaugeInGreen: "sim" as const, sealIntact: true, rechargeExpired: false, rustOrDent: false, offshoreUnit: false }
        : scenario === "sample-low-pressure"
          ? { gaugeInGreen: "nao" as const, sealIntact: false, rechargeExpired: false, rustOrDent: false, offshoreUnit: false }
          : scenario === "sample-expired-rust"
            ? { gaugeInGreen: "sim" as const, sealIntact: true, rechargeExpired: true, rustOrDent: true, offshoreUnit: true }
            : { gaugeInGreen, sealIntact, rechargeExpired, rustOrDent, offshoreUnit };

    if (scenario !== "upload") {
      setGaugeInGreen(checklist.gaugeInGreen);
      setSealIntact(checklist.sealIntact);
      setRechargeExpired(checklist.rechargeExpired);
      setRustOrDent(checklist.rustOrDent);
      setOffshoreUnit(checklist.offshoreUnit);
    }

    try {
      const res = await fetch("/api/ai/inspect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario,
          mode: readingMode,
          visionMetrics: scenario === "upload" ? metrics ?? undefined : undefined,
          checklist,
        }),
      });
      setResult((await res.json()) as VisualInspectionResult);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Segmented Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
            Inspeção Visual &amp; Anatomia
          </h1>
          <p className="text-sm text-[#6E6E73]">
            Verifique seu extintor por foto ou aprenda os 5 pontos de segurança.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-black/10 bg-white p-1">
          <button
            type="button"
            onClick={() => setSubTab("photo")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
              subTab === "photo" ? "bg-[#1D1D1F] text-white" : "text-[#6E6E73]"
            }`}
          >
            Analisar Foto (IA)
          </button>
          <button
            type="button"
            onClick={() => setSubTab("anatomy")}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
              subTab === "anatomy" ? "bg-[#1D1D1F] text-white" : "text-[#6E6E73]"
            }`}
          >
            Anatomia Interativa
          </button>
        </div>
      </div>

      {subTab === "photo" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-7 lg:col-span-6">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-black/20 bg-[#F5F5F7] p-6 text-center transition-colors hover:border-[#1D1D1F]">
              <Upload className="h-6 w-6 text-[#1D1D1F]" />
              <span className="mt-2 text-sm font-semibold text-[#1D1D1F]">
                Enviar foto do extintor ou manômetro
              </span>
              <span className="mt-0.5 text-xs text-[#6E6E73]">
                Análise óptica instantânea no navegador
              </span>
              <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
            </label>

            {preview && metrics && (
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#F5F5F7] p-3 text-xs">
                <img src={preview} alt="Foto enviada" className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold text-[#1D1D1F]">{metrics.fileName}</p>
                  <p className="text-[#6E6E73]">
                    Nitidez {metrics.sharpness}% • Verde {metrics.greenRatio}% • Oxidação {metrics.rustRatio}%
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 space-y-3">
              <p className="text-xs font-semibold text-[#6E6E73]">Ponteiro do manômetro:</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "sim", label: "No verde" },
                  { id: "nao", label: "Fora do verde" },
                  { id: "sem-manometro", label: "CO₂ (sem relógio)" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGaugeInGreen(opt.id as typeof gaugeInGreen)}
                    className={`cursor-pointer rounded-xl py-2.5 text-xs font-semibold ${
                      gaugeInGreen === opt.id
                        ? "bg-[#1D1D1F] text-white"
                        : "bg-[#F5F5F7] text-[#1D1D1F]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5F5F7] p-3">
                  <input type="checkbox" checked={sealIntact} onChange={(e) => setSealIntact(e.target.checked)} className="accent-[#1D1D1F]" />
                  <span>Lacre intacto</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5F5F7] p-3">
                  <input type="checkbox" checked={rechargeExpired} onChange={(e) => setRechargeExpired(e.target.checked)} className="accent-[#C82820]" />
                  <span>Vencido (&gt; 1 ano)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5F5F7] p-3">
                  <input type="checkbox" checked={rustOrDent} onChange={(e) => setRustOrDent(e.target.checked)} className="accent-[#C82820]" />
                  <span>Ferrugem / amassado</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5F5F7] p-3">
                  <input type="checkbox" checked={offshoreUnit} onChange={(e) => setOffshoreUnit(e.target.checked)} className="accent-[#1D1D1F]" />
                  <span>Offshore / Naval</span>
                </label>
              </div>
            </div>

            <button
              type="button"
              onClick={() => runInspect("upload")}
              disabled={loading}
              className="focus-ring mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D1D1F] text-sm font-semibold text-white hover:bg-black"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Gerar Diagnóstico</span>
            </button>

            <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
              <span className="py-1 font-medium text-[#6E6E73]">Simular:</span>
              <button type="button" onClick={() => runInspect("sample-ok")} className="cursor-pointer rounded-full bg-[#F5F5F7] px-3 py-1 font-semibold text-[#15803D]">
                Aprovado
              </button>
              <button type="button" onClick={() => runInspect("sample-low-pressure")} className="cursor-pointer rounded-full bg-[#F5F5F7] px-3 py-1 font-semibold text-[#B91C1C]">
                Sem Pressão
              </button>
              <button type="button" onClick={() => runInspect("sample-expired-rust")} className="cursor-pointer rounded-full bg-[#F5F5F7] px-3 py-1 font-semibold text-amber-800">
                Maresia Offshore
              </button>
            </div>
          </div>

          {/* Right Result */}
          <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-7 lg:col-span-6">
            {!result ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <p className="text-base font-semibold text-[#1D1D1F]">Aguardando análise</p>
                <p className="mt-1 max-w-xs text-xs text-[#6E6E73]">
                  Envie uma foto ou clique em um cenário de simulação para ver o score de segurança.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-2xl bg-[#F5F5F7] p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
                      {result.status === "APROVADO" ? (
                        <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                      ) : result.status === "ATENCAO" ? (
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                      ) : (
                        <ShieldAlert className="h-4 w-4 text-[#C82820]" />
                      )}
                      {result.statusLabel}
                    </span>
                    <p className="mt-1 text-base font-semibold text-[#1D1D1F]">{result.headline}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-[#1D1D1F]">{result.score}</p>
                    <p className="text-[11px] text-[#6E6E73]">/ 100</p>
                  </div>
                </div>

                <p className="text-sm text-[#6E6E73]">
                  {isSimple ? result.plainExplanation : result.technicalReport}
                </p>

                <div className="space-y-2">
                  {result.findings.map((f) => (
                    <div key={f.label} className="rounded-xl border border-black/[0.06] p-3 text-xs">
                      <p className="font-semibold text-[#1D1D1F]">{f.label}</p>
                      <p className="mt-0.5 text-[#6E6E73]">{f.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      addQuoteItem({ id: result.recommendedServiceId, title: result.recommendedServiceTitle });
                      setIsQuoteOpen(true);
                    }}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1D1D1F] py-3 text-xs font-semibold text-white"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Orçar Serviço
                  </button>
                  <a
                    href={buildWhatsAppUrl(result.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C82820] py-3 text-xs font-semibold text-white"
                  >
                    <PhoneCall className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid items-center gap-6 rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] lg:col-span-5">
            <svg viewBox="0 0 320 400" className="h-full w-full" role="img" aria-label="Anatomia do extintor">
              <ellipse cx="152" cy="378" rx="74" ry="12" fill="rgba(0,0,0,0.09)" />
              <path d="M112 64 C135 50, 168 50, 198 58 L194 69 C166 64, 140 64, 118 74 Z" fill="#1D1D1F" />
              <path d="M118 82 L176 74 L178 85 L122 92 Z" fill="#3F3F46" />
              <circle cx="132" cy="79" r="8" fill="none" stroke="#EAB308" strokeWidth="3.5" />
              <rect x="139" y="72" width="26" height="32" rx="4" fill="#D4AF37" />
              <rect x="133" y="102" width="38" height="9" rx="4" fill="#EAB308" />
              <circle cx="177" cy="96" r="14" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="2.5" />
              <path d="M175 87 A 10 10 0 0 1 183 89" fill="none" stroke="#16A34A" strokeWidth="4" />
              <line x1="177" y1="96" x2="179" y2="87" stroke="#1D1D1F" strokeWidth="2" strokeLinecap="round" />
              <path d="M165 86 C218 88, 236 135, 232 238 L228 286" fill="none" stroke="#1D1D1F" strokeWidth="12" strokeLinecap="round" />
              <path d="M220 278 L236 278 L244 316 L212 316 Z" fill="#27272A" />
              <path d="M100 154 C100 120, 122 108, 152 108 C182 108, 204 120, 204 154 L204 352 C204 364, 194 372, 182 372 L122 372 C110 372, 100 364, 100 352 Z" fill="#C82820" />
              <rect x="116" y="166" width="72" height="106" rx="8" fill="#FFFFFF" fillOpacity="0.95" />
              <rect x="122" y="174" width="60" height="14" rx="3" fill="#1D1D1F" />
              <text x="152" y="184" textAnchor="middle" fill="#FACC15" fontSize="8.5" fontWeight="700">GUARAEX</text>
              <rect x="122" y="245" width="60" height="18" rx="4" fill="#FEF08A" />
              <text x="152" y="257" textAnchor="middle" fill="#1D1D1F" fontSize="7.5" fontWeight="700">INMETRO</text>
            </svg>
            {EXTINGUISHER_HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedSpotId(spot.id)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-xs font-bold shadow-md transition-transform ${
                  spot.id === activeSpot.id
                    ? "scale-110 bg-[#1D1D1F] text-[#FACC15]"
                    : "bg-white text-[#1D1D1F] ring-1 ring-black/15"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-1.5">
              {EXTINGUISHER_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedSpotId(spot.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    spot.id === activeSpot.id
                      ? "bg-[#1D1D1F] text-white"
                      : "bg-[#F5F5F7] text-[#1D1D1F]"
                  }`}
                >
                  {spot.label}
                </button>
              ))}
            </div>
            <h2 className="text-xl font-semibold text-[#1D1D1F]">{activeSpot.simpleTitle}</h2>
            <p className="text-sm leading-relaxed text-[#6E6E73]">{activeSpot.simpleText}</p>
            <div className="rounded-2xl bg-[#F5F5F7] p-4 text-sm text-[#1D1D1F]">
              <p className="text-xs font-bold text-[#15803D]">Como conferir agora:</p>
              <p className="mt-1">{activeSpot.howToCheck}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
