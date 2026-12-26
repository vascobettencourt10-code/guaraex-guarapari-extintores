"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, PhoneCall, RotateCcw } from "lucide-react";
import { INITIAL_SAMPLE_FLEET, type FleetItem } from "@/data/guaraex";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const KEY = "guaraex_fleet_v1";

function addMonths(dateStr: string, months: number): Date {
  const d = new Date(`${dateStr}T12:00:00`);
  d.setMonth(d.getMonth() + months);
  return d;
}

function daysUntil(date: Date): number {
  return Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export function FleetView() {
  const [fleet, setFleet] = useState<FleetItem[]>(INITIAL_SAMPLE_FLEET);
  const [filter, setFilter] = useState<"Todos" | "Onshore" | "Offshore">("Todos");
  const [tag, setTag] = useState("");
  const [equipment, setEquipment] = useState("Extintor Pó ABC 6 kg");
  const [location, setLocation] = useState("");
  const [lastRecharge, setLastRecharge] = useState("2026-04-01");
  const [lastHydro, setLastHydro] = useState("2023-04-01");
  const [sector, setSector] = useState<"Onshore" | "Offshore">("Onshore");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FleetItem[];
        if (Array.isArray(parsed) && parsed.length > 0) setFleet(parsed);
      }
    } catch {
      // keep default
    }
  }, []);

  const save = (next: FleetItem[]) => {
    setFleet(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tag.trim() || !location.trim()) return;
    save([
      {
        id: `gx-${Date.now()}`,
        tag: tag.trim().toUpperCase(),
        equipment,
        location: location.trim(),
        lastRecharge,
        lastHydroTest: lastHydro,
        sector,
      },
      ...fleet,
    ]);
    setTag("");
    setLocation("");
  };

  const evaluated = fleet
    .filter((i) => filter === "Todos" || i.sector === filter)
    .map((item) => {
      const nextR = addMonths(item.lastRecharge, 12);
      const nextH = addMonths(item.lastHydroTest, 60);
      const minD = Math.min(daysUntil(nextR), daysUntil(nextH));
      const status: "ok" | "soon" | "expired" = minD < 0 ? "expired" : minD <= 45 ? "soon" : "ok";
      return { ...item, nextR, nextH, status };
    });

  const expired = evaluated.filter((i) => i.status === "expired").length;
  const soon = evaluated.filter((i) => i.status === "soon").length;
  const score =
    evaluated.length === 0
      ? 100
      : Math.max(0, Math.round(((evaluated.length - expired - soon * 0.4) / evaluated.length) * 100));

  return (
    <div className="space-y-6">
      {/* Header + KPI Strip */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 lg:col-span-6">
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#1D1D1F]">
            Radar de Validade &amp; Frota
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Controle recargas (12 meses) e testes hidrostáticos (5 anos) salvos no seu dispositivo.
          </p>
          <div className="mt-4 flex gap-1.5">
            {(["Todos", "Onshore", "Offshore"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  filter === f ? "bg-[#1D1D1F] text-white" : "bg-[#F5F5F7] text-[#1D1D1F]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:col-span-6">
          <div className="flex flex-col justify-center rounded-[24px] border border-black/[0.08] bg-white p-5">
            <p className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">{score}%</p>
            <p className="mt-1 text-xs text-[#6E6E73]">Conformidade</p>
          </div>
          <div className="flex flex-col justify-center rounded-[24px] border border-black/[0.08] bg-white p-5">
            <p className="text-3xl font-semibold tracking-tight text-[#C82820]">{expired}</p>
            <p className="mt-1 text-xs text-[#6E6E73]">Vencidos</p>
          </div>
          <div className="flex flex-col justify-center rounded-[24px] border border-black/[0.08] bg-white p-5">
            <p className="text-3xl font-semibold tracking-tight text-amber-600">{soon}</p>
            <p className="mt-1 text-xs text-[#6E6E73]">Próx. 45 dias</p>
          </div>
        </div>
      </div>

      {/* Add Form */}
      <form
        onSubmit={addItem}
        className="grid gap-3 rounded-[24px] border border-black/[0.08] bg-white p-5 md:grid-cols-6"
      >
        <input
          type="text"
          required
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          placeholder="Código (EXT-09)"
          className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F]"
        />
        <select
          value={equipment}
          onChange={(e) => setEquipment(e.target.value)}
          className="rounded-xl bg-[#F5F5F7] px-3 py-2.5 text-xs font-medium text-[#1D1D1F]"
        >
          <option>Extintor Pó ABC 6 kg</option>
          <option>Extintor CO₂ 6 kg</option>
          <option>Extintor Classe K</option>
          <option>Cilindro CO₂ 45 kg</option>
          <option>Conjunto SCBA / EEBD</option>
          <option>Mangueira de Incêndio</option>
        </select>
        <input
          type="text"
          required
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Local (Ex.: Garagem)"
          className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs font-medium text-[#1D1D1F]"
        />
        <input
          type="date"
          value={lastRecharge}
          onChange={(e) => setLastRecharge(e.target.value)}
          aria-label="Última recarga"
          className="rounded-xl bg-[#F5F5F7] px-3 py-2.5 text-xs font-medium text-[#1D1D1F]"
        />
        <input
          type="date"
          value={lastHydro}
          onChange={(e) => setLastHydro(e.target.value)}
          aria-label="Último teste hidrostático"
          className="rounded-xl bg-[#F5F5F7] px-3 py-2.5 text-xs font-medium text-[#1D1D1F]"
        />
        <div className="flex gap-2">
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value as "Onshore" | "Offshore")}
            className="w-24 rounded-xl bg-[#F5F5F7] px-2 text-xs font-medium text-[#1D1D1F]"
          >
            <option value="Onshore">Onshore</option>
            <option value="Offshore">Offshore</option>
          </select>
          <button
            type="submit"
            className="flex flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#1D1D1F] text-white hover:bg-black"
            aria-label="Adicionar equipamento"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* Clean Enterprise Data Table */}
      <div className="overflow-hidden rounded-[28px] border border-black/[0.08] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-black/[0.07] bg-[#FAFAFC] text-[#6E6E73]">
                <th className="px-6 py-3.5 font-semibold">Código</th>
                <th className="px-4 py-3.5 font-semibold">Equipamento</th>
                <th className="px-4 py-3.5 font-semibold">Recarga (12m)</th>
                <th className="px-4 py-3.5 font-semibold">Hidrostático (5a)</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
                <th className="px-6 py-3.5 text-right font-semibold">Remover</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {evaluated.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAFAFC]">
                  <td className="px-6 py-4 font-bold text-[#1D1D1F]">{item.tag}</td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-[#1D1D1F]">{item.equipment}</p>
                    <p className="text-[#6E6E73]">{item.location}</p>
                  </td>
                  <td className="px-4 py-4 font-medium">{item.nextR.toLocaleDateString("pt-BR")}</td>
                  <td className="px-4 py-4 font-medium">{item.nextH.toLocaleDateString("pt-BR")}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.status === "expired"
                            ? "bg-[#C82820]"
                            : item.status === "soon"
                              ? "bg-amber-500"
                              : "bg-[#16A34A]"
                        }`}
                      />
                      {item.status === "expired"
                        ? "Vencido"
                        : item.status === "soon"
                          ? "Vence logo"
                          : "Em dia"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => save(fleet.filter((f) => f.id !== item.id))}
                      className="cursor-pointer rounded-full p-1.5 text-[#6E6E73] hover:text-[#C82820]"
                      aria-label={`Remover ${item.tag}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] bg-[#FAFAFC] px-6 py-4">
          <button
            type="button"
            onClick={() => save(INITIAL_SAMPLE_FLEET)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar exemplo
          </button>

          <a
            href={buildWhatsAppUrl(
              `Olá Guaraex! Minha frota no Radar de Validade tem ${expired} vencido(s) e ${soon} vencendo em breve. Gostaria de agendar renovação.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C82820] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#A61E17]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            Agendar Renovação no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
