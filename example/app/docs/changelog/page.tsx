import { pageLanguage, pageMetadata } from "@/lib/i18n/server";
import { LanguageProvider, SiteLink as Link } from "@/components/Language";
import {
  ArrowUpRight,
  Check,
  GitCompareArrows,
  Info,
  Minus,
  Plus,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DocsSidebar } from "@/components/DocsSidebar";
import { CompareVersions } from "@/components/CompareVersions";
import { getDocs } from "@/lib/versioned-docs";
import { features, hasFeature, getReleases, versions } from "@/lib/releases";

export const generateMetadata = pageMetadata("changes");

export default async function ChangelogPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; lang?: string }>;
}) {
  const params = await searchParams;
  const from = versions.find((v) => v === params.from) ?? "1.0.0";
  const to = versions.find((v) => v === params.to) ?? versions[0];
  const { lang, t } = await pageLanguage(params.lang);
  const history = getReleases(lang);
  const added = features.filter(
    (feature) =>
      !hasFeature(from, feature.since) && hasFeature(to, feature.since),
  );
  const removed = features.filter(
    (feature) =>
      hasFeature(from, feature.since) && !hasFeature(to, feature.since),
  );
  const unchanged = features.filter(
    (feature) =>
      hasFeature(from, feature.since) && hasFeature(to, feature.since),
  );
  const topics = getDocs(to).map(({ id, title, group }) => ({
    id,
    title: t(title),
    group,
  }));
  return (
    <LanguageProvider lang={lang}>
      <a className="skip-link" href="#changes-content">
        {t("Skip to changelog")}
      </a>
      <SiteHeader docs />
      <main className="wrap docs-shell">
        <DocsSidebar topics={topics} version={to} changes />
        <article id="changes-content" className="docs-article">
          <div className="docs-intro">
            <span className="docs-breadcrumb">
              xp-level-system <span>/</span>
              <Link href="/docs">{t("Documentation")}</Link>
              <span>/</span> {t("Releases")}
            </span>
            <h1>
              {t("Know what")}
              <br />
              <span>{t("comes next.")}</span>
            </h1>
            <p>
              {t(
                "Compare features before you upgrade. Release notes come from the repository changelog and source history, with links to the original revisions.",
              )}
            </p>
          </div>
          <section id="comparison" className="doc-section">
            <p className="eyebrow">
              <GitCompareArrows aria-hidden="true" /> {t("VERSION COMPARISON")}
            </p>
            <h2>{t("From one version to the next.")}</h2>
            <CompareVersions from={from} to={to} />
            <div className="change-stats" aria-label={t("Comparison summary")}>
              <span>
                <Plus aria-hidden="true" />
                <strong>{added.length}</strong> {t("added")}
              </span>
              <span>
                <Minus aria-hidden="true" />
                <strong>{removed.length}</strong> {t("removed")}
              </span>
              <span>
                <Check aria-hidden="true" />
                <strong>{unchanged.length}</strong> {t("retained")}
              </span>
            </div>
            {from === to ? (
              <div className="comparison-empty" role="status">
                <Check aria-hidden="true" />
                <strong>{t("No changes between identical versions.")}</strong>
                <p>{t("Select a different source or target to compare.")}</p>
              </div>
            ) : (
              <>
                <aside className="docs-note">
                  <Info aria-hidden="true" />
                  <p>
                    {removed.length > 0
                      ? t(
                          "This is a downgrade. Features marked removed are unavailable in the target version. Update code using those APIs before switching.",
                        )
                      : added.length > 0
                        ? t(
                            "The core XPSystem API remains available. The progression features introduced in v1.1.0 are optional.",
                          )
                        : t("Both versions expose the same public API.")}
                  </p>
                </aside>
                <p className="comparison-metadata">
                  {to === "1.1.1" || from === "1.1.1" ? (
                    <>
                      {to === "1.1.1"
                        ? t(
                            "Upgrading to v1.1.1 requires Node.js 22.12.0 or later.",
                          )
                        : t(
                            "The target version predates the dependency and publishing updates in v1.1.1.",
                          )}{" "}
                      <a href="#v1-1-1" className="text-link">
                        {t("Read the v1.1.1 notes.")}
                      </a>
                    </>
                  ) : (
                    t(
                      "Package metadata also differs. The v1.1.0 description and keywords cover the broader toolkit.",
                    )
                  )}
                </p>
                <div className="change-list">
                  {[
                    ...added.map((feature) => ({ ...feature, kind: "Added" })),
                    ...removed.map((feature) => ({
                      ...feature,
                      kind: "Removed",
                    })),
                  ].map((feature) => (
                    <div key={t(feature.name)}>
                      <span
                        className={`change-kind ${feature.kind.toLowerCase()}`}
                      >
                        {t(feature.kind)}
                      </span>
                      <div>
                        <h3>{t(feature.name)}</h3>
                        <p>{t(feature.description)}</p>
                        <Link
                          href={`/docs?version=${feature.kind === "Added" ? to : from}#${feature.topic}`}
                        >
                          {t("Read the reference")}{" "}
                          <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
            <h3 className="availability-title">{t("Feature availability")}</h3>
            <div
              className="docs-table-scroll"
              tabIndex={0}
              role="region"
              aria-label={t("Version feature comparison")}
            >
              <table>
                <caption className="sr-only">
                  {t("Features available in source and target versions")}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{t("Feature")}</th>
                    <th scope="col">
                      {t("From · v")}
                      {from}
                    </th>
                    <th scope="col">
                      {t("To · v")}
                      {to}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature) => (
                    <tr key={t(feature.name)}>
                      <th scope="row">{t(feature.name)}</th>
                      {[from, to].map((version, index) => (
                        <td key={index}>
                          <span
                            className={
                              hasFeature(version, feature.since)
                                ? "feature-included"
                                : "feature-unavailable"
                            }
                          >
                            {hasFeature(version, feature.since) ? (
                              <>
                                <Check aria-hidden="true" />
                                {t("Included")}
                              </>
                            ) : (
                              <>
                                <Minus aria-hidden="true" />
                                {t("Unavailable")}
                              </>
                            )}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section id="release-history" className="doc-section">
            <p className="eyebrow">{t("RELEASE HISTORY")}</p>
            <h2>{t("What changed.")}</h2>
            <p>
              {t(
                "Only versions documented in this repository are listed. Website design changes are separate from package releases.",
              )}
            </p>
            <div className="release-timeline">
              {history.map((release) => (
                <section
                  key={release.version}
                  id={`v${release.version.replaceAll(".", "-")}`}
                  className="release-entry"
                >
                  <div className="release-heading">
                    <h3>v{release.version}</h3>
                    {"latestLabel" in release && (
                      <span className="version" lang={lang}>
                        {release.latestLabel}
                      </span>
                    )}
                    <span lang={lang}>{t(release.date)}</span>
                  </div>
                  <h4 lang={lang}>{t(release.title)}</h4>
                  <p lang={lang}>{t(release.description)}</p>
                  <ul>
                    {features
                      .filter((feature) => feature.since === release.version)
                      .map((feature) => (
                        <li key={t(feature.name)}>
                          <span className="change-kind added">
                            {t("Added")}
                          </span>
                          <strong>{t(feature.name)}</strong> —{" "}
                          {t(feature.description)}
                        </li>
                      ))}
                    {release.changes.map(([label, change]) => (
                      <li key={t(change)} lang={lang}>
                        <span className="change-kind changed">{t(label)}</span>
                        {t(change)}
                      </li>
                    ))}
                  </ul>
                  <div className="release-links" lang={lang}>
                    <Link href={`/docs?version=${release.version}`}>
                      {"docsLabel" in release
                        ? release.docsLabel
                        : t("Read v{n} docs", release.version)}{" "}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                    {release.version === "1.1.1" && (
                      <a href="https://www.npmjs.com/package/xp-level-system/v/1.1.1">
                        npm v1.1.1 <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                    <a href={release.source}>
                      {"sourceLabel" in release
                        ? release.sourceLabel
                        : t("View source")}{" "}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </section>
              ))}
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </LanguageProvider>
  );
}
