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
  // Imagem que aparece quando o link é enviado no WhatsApp. Troque o endereço no site de verdade.
  metadataBase: new URL("https://madeixa-nine.vercel.app"),
  openGraph: {
    title: `${salao.nome}: salão em ${salao.cidade}`,
    description: salao.apresentacao,
    images: [{ url: "/compartilhar.jpg", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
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
