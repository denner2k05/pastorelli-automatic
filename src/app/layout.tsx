import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";

import { SmoothScroll } from "@/components/effects/SmoothScroll";

import "./globals.css";

/* Títulos — Archivo com eixo de largura: no máximo (125) e no peso 800–900 ele
   vira o grotesco expandido das referências de bike premium e conversa com o
   "BIKE" itálico e largo do logo. */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-archivo",
});

/* Texto corrido — Manrope, limpa e muito legível em telas pequenas. */
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pastorelliautomatic.com.br"),
  title: "Pastorelli Automatic — Especialistas em Câmbio Automático DSG | Vila Carrão, São Paulo",
  description:
    "Oficina especializada em câmbio automático DSG/DQ200, Ford PowerShift, GM, Hyundai/Kia, ZF, Aisin, Mercedes. Diagnóstico preciso, kit vedação, reparo módulos TCU, upgrade performance, preventiva com óleo OEM. Vila Carrão, São Paulo.",
  openGraph: {
    title: "Pastorelli Automatic",
    description: "Recuperamos sua hidráulica 100%. Especialistas em câmbio automático com diagnóstico transparente e peças originais.",
    images: ["/images/hero.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0d0d",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${manrope.variable}`}>
      {/* extensões do navegador (ex.: ColorZilla) injetam atributos no body */}
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}