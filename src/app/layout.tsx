import type { Metadata } from "next";
import { Cairo, Noto_Naskh_Arabic } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  variable: "--font-cairo",
  display: "swap",
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "فضاء الذاكرة التاريخية للمقاومة والتحرير بوادي زم",
  description:
    "Espace de la Mémoire Historique de la Résistance et de la Libération à Oued Zem — institution muséale et culturelle à la Ville des Martyrs.",
  keywords: [
    "Oued Zem",
    "Mémoire",
    "Résistance",
    "وادي زم",
    "المقاومة",
    "التحرير",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} ${notoNaskh.variable} font-[family-name:var(--font-cairo)]`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
