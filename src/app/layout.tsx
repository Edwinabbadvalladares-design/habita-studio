import type { Metadata } from "next";
import { Jost, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Habita Studio | Remodelaciones, Pisos Vinílicos, Pérgolas y Jardines en El Salvador",
  description:
    "Estudio especializado en remodelaciones residenciales y comerciales, pisos vinílicos SPC, pérgolas, decks, tablaroca, paneles WPC, jardines y sistemas de riego en El Salvador.",
  openGraph: {
    title: "Habita Studio · Remodelación y Pisos en El Salvador",
    description:
      "Transformamos espacios con pisos vinílicos, remodelaciones integrales, pérgolas, WPC y paisajismo. Solicita tu cotización en línea.",
    locale: "es_SV",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${jost.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#FAF9F6] text-zinc-900 antialiased">
        {children}
      </body>
    </html>
  );
}
