import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/components/AccessibilityProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Guaraex — Guarapari Extintores | Engenharia de Combate a Incêndio Onshore & Offshore",
  description:
    "Desde 1991 em Guarapari - ES. Venda, recarga, teste hidrostático, sistemas fixos (CO₂, FM-200, Novec, Espuma, Água Neblina), SCBA/EEBD e salvatagem com certificação INMETRO, ISO 9001, DNV, ABS, Lloyd's e BV Marine & Offshore.",
  keywords: [
    "Guarapari Extintores",
    "Guaraex",
    "recarga de extintores Guarapari",
    "teste hidrostático Espírito Santo",
    "combate a incêndio offshore",
    "DNV ABS Lloyds",
    "SCBA EEBD",
    "sistema fixo CO2",
  ],
  openGraph: {
    title: "Guaraex — Guarapari Extintores | Segurança Contra Incêndio Onshore & Offshore",
    description:
      "Plataforma inteligente da Guaraex com Consultor IA, Dimensionador NBR 12693, Inspeção Visual por Foto e Radar de Validade. Certificações INMETRO, ISO 9001, DNV, ABS e Lloyd's.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen antialiased selection:bg-[#C82820]/15 selection:text-[#1D1D1F]">
        <AccessibilityProvider>{children}</AccessibilityProvider>
      </body>
    </html>
  );
}
