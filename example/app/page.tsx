import Dashboard from "@/components/Dashboard";
import { LanguageProvider } from "@/components/Language";
import { pageLanguage, pageMetadata } from "@/lib/i18n/server";

export const generateMetadata = pageMetadata("home");

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await pageLanguage((await searchParams).lang);
  return (
    <LanguageProvider lang={lang}>
      <Dashboard />
    </LanguageProvider>
  );
}
