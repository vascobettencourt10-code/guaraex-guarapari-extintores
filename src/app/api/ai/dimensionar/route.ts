import { NextResponse } from "next/server";
import { calculateFireProtectionPlan, type SizingInput } from "@/lib/guaraex-ai-engine";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SizingInput>;
    const validEnvs = ["residencia", "comercio", "cozinha", "industria", "offshore"] as const;
    const environment = validEnvs.includes(body.environment as (typeof validEnvs)[number])
      ? (body.environment as SizingInput["environment"])
      : "comercio";

    const validSituations = ["novo", "recarga", "hidrostatico", "certificacao-offshore"] as const;
    const situation = validSituations.includes(body.situation as (typeof validSituations)[number])
      ? (body.situation as SizingInput["situation"])
      : "recarga";

    const result = calculateFireProtectionPlan({
      environment,
      areaSqm: Number(body.areaSqm) || 120,
      floors: Number(body.floors) || 1,
      risks: Array.isArray(body.risks) ? body.risks : [],
      situation,
      mode: body.mode === "technical" ? "technical" : "simple",
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Erro ao calcular dimensionamento preliminar." },
      { status: 500 }
    );
  }
}
