import { ArrowDown, ArrowUpRight, Info, Sparkles } from "lucide-react";
import { pageLanguage, pageMetadata } from "@/lib/i18n/server";
import { LanguageProvider, SiteLink as Link } from "@/components/Language";
import { Code } from "@/components/Code";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDocs } from "@/lib/versioned-docs";
import { latestVersion, resolveVersion } from "@/lib/releases";
import { DocsSidebar } from "@/components/DocsSidebar";

export const generateMetadata = pageMetadata("docs");

export default async function DocsPage({
  searchParams,
}: {
  searchParams: Promise<{ version?: string; lang?: string }>;
}) {
  const params = await searchParams;
  const { lang, t } = await pageLanguage(params.lang);
  const version = resolveVersion(params.version);
  const docs = getDocs(version);
  return (
    <LanguageProvider lang={lang}>
      <a className="skip-link" href="#docs-content">
        {t("Skip to documentation")}
      </a>
      <SiteHeader docs />
      <main className="wrap docs-shell">
        <DocsSidebar
          topics={docs.map(({ id, title, group }) => ({
            id,
            title: t(title),
            group,
          }))}
          version={version}
        />
        <article id="docs-content" className="docs-article">
          <div className="docs-intro">
            <span className="docs-breadcrumb">
              xp-level-system <span>/</span> {t("Documentation")}{" "}
              <span className="version">v{version}</span>
            </span>
            <h1>
              {t("Build the next")}
              <br />
              <span>{t("level of progress.")}</span>
            </h1>
            <p>
              {t(
                "From your first XP reward to a complete progression system. Learn the concepts, copy the code, and make it yours.",
              )}
            </p>
            <a className="text-link" href="#installation">
              {t("Start in a few lines")} <ArrowDown aria-hidden="true" />
            </a>
          </div>
          {version !== latestVersion && (
            <aside className="docs-note">
              <Info aria-hidden="true" />
              <p>
                {t("You are reading v")}
                {version}. <Link href="/docs">{t("Read the latest docs")}</Link>{" "}
                {t("or")}{" "}
                <Link
                  href={`/docs/changelog?from=${version}&to=${latestVersion}`}
                >
                  {t("compare the changes")}
                </Link>
                .
              </p>
            </aside>
          )}
          {docs.map((section) => (
            <section className="doc-section" id={section.id} key={section.id}>
              <p className="eyebrow">{t(section.group)}</p>
              <h2>
                <a href={`#${section.id}`}>
                  {t(section.title)}
                  <span aria-hidden="true">#</span>
                </a>
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={t(paragraph)}>{t(paragraph)}</p>
              ))}
              {section.table && (
                <div
                  className="docs-table-scroll"
                  tabIndex={0}
                  role="region"
                  aria-label={`${t(section.title)} · ${t("reference table")}`}
                >
                  <table>
                    <caption className="sr-only">
                      {t(section.title)} {t("reference")}
                    </caption>
                    <thead>
                      <tr>
                        {section.table.headers.map((header) => (
                          <th key={t(header)} scope="col">
                            {t(header)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th scope="row" key={i}>
                                <code>{cell}</code>
                              </th>
                            ) : (
                              <td key={i}>
                                {i === row.length - 1 ? t(cell) : cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.examples?.map((example) => (
                <Code
                  key={example.name}
                  name={example.name}
                  code={example.code}
                />
              ))}
              {section.note && (
                <aside className="docs-note">
                  <Info aria-hidden="true" />
                  <p>{t(section.note)}</p>
                </aside>
              )}
            </section>
          ))}
          <div className="docs-next">
            <Sparkles aria-hidden="true" />
            <div>
              <h2>{t("Now make it move.")}</h2>
              <p>
                {t(
                  "Test rewards, ranks, prestige, and snapshots in the live playground.",
                )}
              </p>
            </div>
            <Link className="button primary" href="/#playground">
              {t("Open playground")} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </LanguageProvider>
  );
}
