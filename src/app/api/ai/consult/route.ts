import { NextResponse } from "next/server";
import { generateConsultReply, type ConsultRequest } from "@/lib/guaraex-ai-engine";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ConsultRequest>;
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Digite sua dúvida para o Consultor Inteligente da Guaraex." },
        { status: 400 }
      );
    }

    const result = await generateConsultReply({
      message: message.slice(0, 1000),
      mode: body.mode === "technical" ? "technical" : "simple",
      history: Array.isArray(body.history) ? body.history.slice(-6) : [],
    });

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Não foi possível processar sua pergunta agora. Tente novamente." },
      { status: 500 }
    );
  }
}
