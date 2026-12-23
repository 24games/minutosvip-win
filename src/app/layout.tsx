import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Señales VIP - Minutos que Pagan",
  description: "Únete al grupo VIP de señales y transforma tu juego hoy mismo",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#050508] text-white antialiased font-[family-name:var(--font-montserrat)]">
        {children}
      </body>
    </html>
  );
}
