import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Nunito_Sans } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Bitrock · Market research & corporate strategy",
  description:
    "Research-led strategy for better business decisions. Bitrock helps businesses understand their markets, decide with confidence and plan their growth.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Lets Next.js jump straight to the top on page changes instead of
      // smooth-scrolling (which got cut short and could land on the footer).
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${nunitoSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
