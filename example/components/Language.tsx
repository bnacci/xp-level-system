"use client";

import {
  createContext,
  useContext,
  useEffect,
  useTransition,
  type ComponentProps,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import NextLink from "next/link";
import { Languages } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  languageCookie,
  languages,
  resolveLanguage,
  translator,
  type Language,
} from "@/lib/i18n";

const LanguageContext = createContext<Language>("en");

export function LanguageProvider({
  lang,
  children,
}: {
  lang: Language;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const lang = useContext(LanguageContext);
  return { lang, t: translator(lang) };
}

// Keep deep links shareable, including the selected version and section.
export function SiteLink({
  href,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const lang = useContext(LanguageContext);
  const [path, hash] = href.split("#");
  const localized = path + (path.includes("?") ? "&" : "?") + "lang=" + lang;
  return (
    <NextLink {...props} href={hash ? localized + "#" + hash : localized} />
  );
}

export function LanguageSelector() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const current = languages.find(({ id }) => id === lang)!;
  function change(value: string) {
    const next = resolveLanguage(value);
    const params = new URLSearchParams(window.location.search);
    params.set("lang", next);
    document.cookie = `${languageCookie}=${next}; Path=/xplevelsystem; Max-Age=31536000; SameSite=Lax`;
    startTransition(() =>
      router.replace(`${pathname}?${params}${window.location.hash}`, {
        scroll: false,
      }),
    );
  }
  return (
    <Select value={lang} onValueChange={change} disabled={pending}>
      <SelectTrigger
        className="language-trigger"
        aria-label={`${t("Language")} · ${current.name}`}
        aria-busy={pending}
      >
        <Languages aria-hidden="true" />
        <SelectValue>{current.short}</SelectValue>
      </SelectTrigger>
      <SelectContent className="w-48" align="end" sideOffset={5}>
        {languages.map(({ id, name }) => (
          <SelectItem key={id} value={id} lang={id}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
