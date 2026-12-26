import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Guaraex — Guarapari Extintores",
    short_name: "Guaraex",
    description:
      "Plataforma inteligente de combate a incêndio onshore e offshore da Guarapari Extintores (Guaraex).",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1d1d1f",
    icons: [
      {
        src: "/images/guaraex-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
