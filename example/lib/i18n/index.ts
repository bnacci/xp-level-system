import messages from "./interface.json";

export const languages = [
  { id: "en", name: "English", short: "EN" },
  { id: "pt-BR", name: "Português (Brasil)", short: "PT" },
  { id: "es", name: "Español", short: "ES" },
  { id: "ja", name: "日本語", short: "JA" },
] as const;
export type Language = (typeof languages)[number]["id"];
export const languageCookie = "xp-level-system-lang";
export function resolveLanguage(value?: string) {
  return languages.find(({ id }) => id === value)?.id ?? "en";
}

type Catalog = Record<string, Record<Exclude<Language, "en">, string>>;
const ui: Catalog = messages;
export function translator(lang: Language, extra?: Catalog) {
  return (text: string, n?: string | number) => {
    const value =
      lang === "en"
        ? text
        : (extra?.[text]?.[lang] ?? ui[text]?.[lang] ?? text);
    return n === undefined ? value : value.replace("{n}", String(n));
  };
}
