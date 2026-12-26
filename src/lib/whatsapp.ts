import { GUARAEX_INFO } from "@/data/guaraex";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${GUARAEX_INFO.contacts.whatsappRaw}?text=${encoded}`;
}

export function buildQuoteWhatsAppMessage(items: { title: string; qty: number; note?: string }[], contextNote?: string): string {
  const lines: string[] = [
    "Olá equipe Guaraex (Guarapari Extintores)!",
    "Vim pela nova plataforma digital e gostaria de solicitar um orçamento:",
    "",
  ];

  if (items.length > 0) {
    items.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.title} (Qtd: ${item.qty})${item.note ? ` — ${item.note}` : ""}`);
    });
  } else {
    lines.push("• Atendimento técnico / orçamento personalizado");
  }

  if (contextNote) {
    lines.push("", `Observações: ${contextNote}`);
  }

  lines.push("", "Pode me informar prazos e valores? Obrigado!");
  return lines.join("\n");
}
