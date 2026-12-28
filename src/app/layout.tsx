import type { Metadata, Viewport } from "next";
import "@fontsource/elsie/900.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import "./estilo.css";
import "./noite.css";
import { salao } from "@/dados/salao";

export const metadata: Metadata = {
  title: `${salao.nome}: salão em ${salao.cidade}`,
  description: salao.apresentacao,
  // Demonstração não aparece no Google. Troque para true no site de verdade.
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#0c0f0e" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
