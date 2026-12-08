import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-spline-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Propuesta Comercial · NegocioUp × Aura Nova Playa del Carmen",
  description:
    "Propuesta de colaboración audiovisual y automatización comercial de NegocioUp para CADU Inmobiliaria en Aura Nova, Playa del Carmen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`scroll-smooth ${newsreader.variable} ${plusJakartaSans.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-coastal-cyan-soft selection:text-aura-navy">
        {children}
      </body>
    </html>
  );
}
