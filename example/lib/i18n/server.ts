import { cookies } from "next/headers";
import { languageCookie, resolveLanguage, translator } from "./index";
import reference from "./reference.json";

export async function pageLanguage(value?: string) {
  const lang = resolveLanguage(
    value ?? (await cookies()).get(languageCookie)?.value,
  );
  return { lang, t: translator(lang, reference) };
}

const titles = {
  home: {
    en: "Your next level",
    "pt-BR": "Seu próximo nível",
    es: "Tu próximo nivel",
    ja: "次のレベルへ",
  },
  docs: {
    en: "Documentation",
    "pt-BR": "Documentação",
    es: "Documentación",
    ja: "ドキュメント",
  },
  changes: {
    en: "Changelog & version comparison",
    "pt-BR": "Histórico e comparação de versões",
    es: "Historial y comparación de versiones",
    ja: "変更履歴とバージョン比較",
  },
};
const descriptions = {
  home: "Turn progress into a reason to keep going. XP, levels, ranks, and achievements in one TypeScript package — from the very first point to the next big milestone.",
  docs: "From your first XP reward to a complete progression system. Learn the concepts, copy the code, and make it yours.",
  changes:
    "Compare features before you upgrade. Release notes come from the repository changelog and source history, with links to the original revisions.",
};
export function pageMetadata(page: keyof typeof titles) {
  return async ({
    searchParams,
  }: {
    searchParams: Promise<{ lang?: string }>;
  }) => {
    const { lang, t } = await pageLanguage((await searchParams).lang);
    return {
      title: titles[page][lang] + " — xp-level-system",
      description: t(descriptions[page]),
    };
  };
}
