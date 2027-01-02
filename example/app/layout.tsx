import { cookies } from "next/headers";
import { languageCookie, resolveLanguage } from "@/lib/i18n";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "xp-level-system — Your next level",
  description:
    "Build progression experiences with TypeScript: an interactive playground, integration examples, XP curves, achievements, and prestige.",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const lang = resolveLanguage((await cookies()).get(languageCookie)?.value);
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
