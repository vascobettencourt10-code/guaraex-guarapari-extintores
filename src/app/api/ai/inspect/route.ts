import { NextResponse } from "next/server";
import { analyzeVisualInspection, type VisualInspectionInput } from "@/lib/guaraex-ai-engine";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<VisualInspectionInput>;
    const result = analyzeVisualInspection({
      scenario: body.scenario || "upload",
      mode: body.mode === "technical" ? "technical" : "simple",
      visionMetrics: body.visionMetrics,
      checklist: {
        gaugeInGreen: body.checklist?.gaugeInGreen || "sim",
        sealIntact: body.checklist?.sealIntact ?? true,
        rechargeExpired: body.checklist?.rechargeExpired ?? false,
        rustOrDent: body.checklist?.rustOrDent ?? false,
        offshoreUnit: body.checklist?.offshoreUnit ?? false,
      },
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Não foi possível analisar a inspeção visual." },
      { status: 500 }
    );
  }
}
