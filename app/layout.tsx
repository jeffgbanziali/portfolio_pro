import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeff Gbanziali | Étudiant Data Engineering & IA — EFREI",
  description:
    "Portfolio de Jeff Gbanziali, étudiant EFREI — projets data, ML et apps mobiles. Recherche alternance Data Engineer / Data Scientist.",
  keywords: [
    "portfolio",
    "data engineering",
    "data science",
    "alternance",
    "Kafka",
    "EFREI",
    "Jeff Gbanziali",
  ],
  authors: [{ name: "Jeff Gbanziali" }],
  openGraph: {
    title: "Jeff Gbanziali | Étudiant EFREI — Data & IA",
    description:
      "Étudiant en Mastère Data Engineering & IA — projets Kafka, ML, Flajoo, StyleMate. Alternance dès septembre 2026.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
