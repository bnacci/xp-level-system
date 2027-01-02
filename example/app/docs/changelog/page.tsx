import type { Metadata } from "next";
import Link from "next/link";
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
import {
  features,
  hasFeature,
  patchNotes,
  getReleases,
  referenceVersion,
  releaseVersions,
} from "@/lib/releases";

export const metadata: Metadata = {
  title: "Changelog & version comparison — xp-level-system",
  description:
    "Compare the documented xp-level-system versions, inspect feature availability, and read the release history.",
};

export default async function ChangelogPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; lang?: string }>;
}) {
  const params = await searchParams;
  const from = releaseVersions.find((v) => v === params.from) ?? "1.0.0";
  const to = releaseVersions.find((v) => v === params.to) ?? releaseVersions[0];
  const history = getReleases(params.lang);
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
  const topics = getDocs(referenceVersion(to)).map(({ id, title, group }) => ({
    id,
    title,
    group,
  }));
  return (
    <>
      <a className="skip-link" href="#changes-content">
        Skip to changelog
      </a>
      <SiteHeader docs />
      <main className="wrap docs-shell">
        <DocsSidebar topics={topics} version={referenceVersion(to)} changes />
        <article id="changes-content" className="docs-article">
          <div className="docs-intro">
            <span className="docs-breadcrumb">
              xp-level-system <span>/</span>
              <Link href="/docs">Documentation</Link>
              <span>/</span> Releases
            </span>
            <h1>
              Know what
              <br />
              <span>comes next.</span>
            </h1>
            <p>
              Compare features before you upgrade. Release notes come from the
              repository changelog and source history, with links to the
              original revisions.
            </p>
          </div>
          <section id="comparison" className="doc-section">
            <p className="eyebrow">
              <GitCompareArrows aria-hidden="true" /> VERSION COMPARISON
            </p>
            <h2>From one version to the next.</h2>
            <CompareVersions from={from} to={to} lang={history[0].lang} />
            <div className="change-stats" aria-label="Comparison summary">
              <span>
                <Plus aria-hidden="true" />
                <strong>{added.length}</strong> added
              </span>
              <span>
                <Minus aria-hidden="true" />
                <strong>{removed.length}</strong> removed
              </span>
              <span>
                <Check aria-hidden="true" />
                <strong>{unchanged.length}</strong> retained
              </span>
            </div>
            {from === to ? (
              <div className="comparison-empty" role="status">
                <Check aria-hidden="true" />
                <strong>No changes between identical versions.</strong>
                <p>Select a different source or target to compare.</p>
              </div>
            ) : (
              <>
                <aside className="docs-note">
                  <Info aria-hidden="true" />
                  <p>
                    {removed.length > 0
                      ? "This is a downgrade. Features marked removed are unavailable in the target version. Update code using those APIs before switching."
                      : added.length > 0
                        ? "The core XPSystem API remains available. The progression features introduced in v1.1.0 are optional."
                        : "Both versions expose the same public API."}
                  </p>
                </aside>
                <p className="comparison-metadata">
                  {to === "1.1.1" || from === "1.1.1" ? (
                    <>
                      {to === "1.1.1"
                        ? "Upgrading to v1.1.1 requires Node.js 22.12.0 or later."
                        : "The target version predates the dependency and publishing updates in v1.1.1."}{" "}
                      <a href="#v1-1-1" className="text-link">
                        Read the v1.1.1 notes.
                      </a>
                    </>
                  ) : (
                    "Package metadata also differs. The v1.1.0 description and keywords cover the broader toolkit."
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
                    <div key={feature.name}>
                      <span
                        className={`change-kind ${feature.kind.toLowerCase()}`}
                      >
                        {feature.kind}
                      </span>
                      <div>
                        <h3>{feature.name}</h3>
                        <p>{feature.description}</p>
                        <Link
                          href={`/docs?version=${referenceVersion(feature.kind === "Added" ? to : from)}#${feature.topic}`}
                        >
                          Read the reference <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
            <h3 className="availability-title">Feature availability</h3>
            <div
              className="docs-table-scroll"
              tabIndex={0}
              role="region"
              aria-label="Version feature comparison"
            >
              <table>
                <caption className="sr-only">
                  Features available in source and target versions
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">From · v{from}</th>
                    <th scope="col">To · v{to}</th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature) => (
                    <tr key={feature.name}>
                      <th scope="row">{feature.name}</th>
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
                                Included
                              </>
                            ) : (
                              <>
                                <Minus aria-hidden="true" />
                                Unavailable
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
            <p className="eyebrow">RELEASE HISTORY</p>
            <h2>What changed.</h2>
            <p>
              Only versions documented in this repository are listed. Website
              design changes are separate from package releases.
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
                      <span className="version" lang={release.lang}>
                        {release.latestLabel}
                      </span>
                    )}
                    <span lang={release.lang}>{release.date}</span>
                  </div>
                  {release.version === "1.1.1" && (
                    <nav
                      className="release-links mb-4"
                      aria-label="v1.1.1 release notes language"
                    >
                      {patchNotes.map(({ lang, name }) => (
                        <Link
                          key={lang}
                          lang={lang}
                          hrefLang={lang}
                          aria-current={
                            lang === release.lang ? "true" : undefined
                          }
                          className="aria-[current=true]:font-bold aria-[current=true]:underline underline-offset-4"
                          href={`/docs/changelog?from=${from}&to=${to}&lang=${lang}#v1-1-1`}
                        >
                          {name}
                        </Link>
                      ))}
                    </nav>
                  )}
                  <h4 lang={release.lang}>{release.title}</h4>
                  <p lang={release.lang}>{release.description}</p>
                  <ul>
                    {features
                      .filter((feature) => feature.since === release.version)
                      .map((feature) => (
                        <li key={feature.name}>
                          <span className="change-kind added">Added</span>
                          <strong>{feature.name}</strong> —{" "}
                          {feature.description}
                        </li>
                      ))}
                    {release.changes.map(([label, change]) => (
                      <li key={change} lang={release.lang}>
                        <span className="change-kind changed">{label}</span>
                        {change}
                      </li>
                    ))}
                  </ul>
                  <div className="release-links" lang={release.lang}>
                    <Link
                      href={`/docs?version=${referenceVersion(release.version)}`}
                    >
                      {"docsLabel" in release
                        ? release.docsLabel
                        : `Read v${release.version} docs`}{" "}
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
                        : "View source"}{" "}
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
    </>
  );
}
