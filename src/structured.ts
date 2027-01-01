import { AUTHOR, COPY, DECOMPILATION, LICENSE, PACKAGES, PROGRESS, SITE, SOURCE, TOPIC_LINKS } from "./links.ts";
import { pathOf, urlOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import type { Progress } from "./progress.ts";

const block = (facts: object): string =>
  `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...facts }).replaceAll("<", "\\u003c")}</script>`;

const PERSON = { "@type": "Person", ...AUTHOR } as const;

export function siteName(): string {
  return block({ "@type": "WebSite", name: "PlayDQMJ1", alternateName: new URL(SITE).host, url: `${SITE}/` });
}

export function breadcrumb(locale: Locale, path: string, heading: string): string {
  const items = [["PlayDQMJ1", urlOf(locale)], [heading, urlOf(locale, path)]].map(([name, item], rank) => ({ "@type": "ListItem", position: rank + 1, name, item }));
  return block({ "@type": "BreadcrumbList", itemListElement: items });
}

export function sourceCode(locale: Locale, path: string): string {
  const { heading, lead } = locale.topics.decompilation;
  return block({ "@type": "SoftwareSourceCode", name: heading, description: lead, url: urlOf(locale, path), codeRepository: DECOMPILATION, programmingLanguage: "C", license: TOPIC_LINKS.license, author: PERSON });
}

export function progressData(locale: Locale, path: string, { date }: Progress): string {
  const data = locale.topics.decompilation.sections.find(({ dataset }) => dataset !== undefined);
  if (data === undefined) throw new Error(`${locale.lang}: no section describes the data`);
  return block({
    "@type": "Dataset",
    name: data.title,
    description: data.dataset,
    url: urlOf(locale, path),
    license: TOPIC_LINKS.license,
    creator: PERSON,
    dateModified: date,
    distribution: { "@type": "DataDownload", encodingFormat: "JSON", contentUrl: PROGRESS },
  });
}

export function projectFacts(locale: Locale, path: string): string {
  const { heading, lead, identity, names } = locale.about;
  return block({
    "@type": "AboutPage",
    name: heading,
    url: urlOf(locale, path),
    inLanguage: locale.lang,
    mainEntity: {
      "@type": "SoftwareApplication",
      name: "PlayDQMJ1",
      description: lead,
      url: urlOf(locale),
      applicationCategory: identity.kind[1],
      author: PERSON,
      downloadUrl: `${PACKAGES}${pathOf(locale)}`,
      operatingSystem: ["Linux", "Windows", "macOS"],
      license: LICENSE,
      sameAs: [SOURCE, COPY],
      about: {
        "@type": "VideoGame",
        name: names.game,
        alternateName: names.others,
        gamePlatform: identity.system[1],
        publisher: { "@type": "Organization", name: identity.publisher[1] },
      },
    },
  });
}
