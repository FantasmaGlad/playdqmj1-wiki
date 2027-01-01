import { escape } from "./escape.ts";
import { renderFrame } from "./frame.ts";
import { section, table, terms } from "./html.ts";
import { AUTHOR, LICENSE, MISTAKE, PACKAGES, PROJECT_PATH, repositoryOf, SECURITY, SERVICES } from "./links.ts";
import type { About } from "./locales/about/text.ts";
import { REPOSITORIES } from "./locales/about/text.ts";
import { pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import type { Progress } from "./progress.ts";
import { rich } from "./rich.ts";
import { breadcrumb, projectFacts } from "./structured.ts";

export const PROJECT = { path: PROJECT_PATH, changed: "2027-01-01", digest: "cc7b35c923d90830", counted: true } as const;

const link = (href: string, label: string): string => `<a href="${href}">${escape(label)}</a>`;
const paragraphs = (texts: readonly string[]): string => texts.map((text) => `<p>${escape(text)}</p>`).join("\n");

function identity({ identity: { game, system, publisher, kind, runs, written, author, license } }: About): string {
  const rows = [
    ...[game, system, publisher, kind, runs, written].map(([name, value]) => [name, escape(value)] as const),
    [author[0], link(AUTHOR.url, author[1])] as const,
    [license[0], link(LICENSE, license[1])] as const,
  ];
  return terms(rows);
}

export function renderProject(locale: Locale, count: Progress): string {
  const { about, progress, footer } = locale;
  const { title, description, state, sites, repositories, checks, limits, rights } = about;
  const home = pathOf(locale);
  const services = Object.entries(SERVICES).map(([name, site]) => [link(`${site}${home}`, new URL(site).host), escape(sites.uses[name as keyof typeof SERVICES])] as const);
  const code = REPOSITORIES.map((name) => [link(repositoryOf(name), name), escape(repositories.content[name])] as const);
  const proofs = `<p>${link(`${SECURITY}${home}`, checks.keys)} · ${link(`${PACKAGES}${home}`, checks.packages)}</p>`;
  const main = `<main id="content">
<div>
<h1>${escape(about.heading)}</h1>
<p class="lead">${escape(about.lead)}</p>
</div>
<div class="game">
<img src="/cover.webp" width="333" height="299" alt="${escape(about.cover)}">
${identity(about)}
</div>
${section(state, `<ul class="progress">\n${progress.map((line) => `<li>${escape(line)}</li>`).join("\n")}\n</ul>`)}
${section(sites.title, table(sites.heads, services))}
${section(repositories.title, table(repositories.heads, code))}
${section(checks.title, `${paragraphs(checks.texts)}\n${proofs}`)}
${section(limits.title, limits.texts.map((text) => `<p>${rich(locale, text, count)}</p>`).join("\n"))}
${section(rights, paragraphs([footer.rights]))}
<p>${link(MISTAKE, about.mistake)}</p>
</main>`;
  return renderFrame({ locale, path: PROJECT.path, title, description, facts: [breadcrumb(locale, PROJECT.path, about.heading), projectFacts(locale, PROJECT.path)], sheets: ["content", "project"], main });
}
