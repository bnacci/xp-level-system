"use client";
import { LanguageSelector, useLanguage, SiteLink as Link } from "./Language";

import { latestVersion } from "@/lib/releases";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { SectionNavigation } from "./SectionNavigation";
import { XPLogo } from "./XPLogo";

export function SiteHeader({ docs = false }: { docs?: boolean }) {
  const { t } = useLanguage();
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={t("XP Level System home")}>
        <XPLogo className="xp-logo" aria-hidden="true" />
        <span>
          xp-level-system<small>{t("THE PROGRESSION ENGINE")}</small>
        </span>
        <span className="version">v{latestVersion}</span>
      </Link>
      {docs ? (
        <nav aria-label={t("Main navigation")}>
          <Link href="/#playground">
            <ArrowLeft aria-hidden="true" /> {t("Playground")}
          </Link>
          <Link href="/docs" aria-current="page">
            <BookOpen aria-hidden="true" /> {t("Docs")}
          </Link>
          <a href="https://github.com/bnacci/xp-level-system">
            GitHub <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      ) : (
        <SectionNavigation />
      )}
      <LanguageSelector />
    </header>
  );
}
