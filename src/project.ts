import { escape } from "./escape.ts";
import { renderFrame } from "./frame.ts";
import { LICENSE, MISTAKE, PACKAGES, PROJECT_PATH, repositoryOf, SECURITY, SERVICES } from "./links.ts";
import type { About } from "./locales/about/text.ts";
import { REPOSITORIES } from "./locales/about/text.ts";
import { pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { breadcrumb, projectFacts } from "./structured.ts";

export const PROJECT = { path: PROJECT_PATH, changed: "2026-12-31", digest: "eeda6458b1cbd6a6", counted: false } as const;

const link = (href: string, label: string): string => `<a href="${href}">${escape(label)}</a>`;
const paragraphs = (texts: readonly string[]): string => texts.map((text) => `<p>${escape(text)}</p>`).join("\n");
const section = (title: string, content: string): string => `<section>\n<h2>${escape(title)}</h2>\n${content}\n</section>`;

function table([first, second]: readonly [string, string], rows: readonly (readonly [string, string])[]): string {
  const body = rows.map(([head, cell]) => `<tr><th scope="row">${head}</th><td>${escape(cell)}</td></tr>`);
  return `<table>
<thead><tr><th scope="col">${escape(first)}</th><th scope="col">${escape(second)}</th></tr></thead>
<tbody>
${body.join("\n")}
</tbody>
</table>`;
}

function identity({ identity: { game, system, publisher, runs, written, license } }: About): string {
  const rows = [
    ...[game, system, publisher, runs, written].map(([name, value]) => [name, escape(value)] as const),
    [license[0], link(LICENSE, license[1])] as const,
  ];
  return `<dl>\n${rows.map(([name, value]) => `<div><dt>${escape(name)}</dt><dd>${value}</dd></div>`).join("\n")}\n</dl>`;
}

export function renderProject(locale: Locale): string {
  const { about, progress, footer } = locale;
  const { title, description, state, sites, repositories, built, checks, limits, rights } = about;
  const home = pathOf(locale);
  const services = Object.entries(SERVICES).map(([name, site]) => [link(`${site}${home}`, new URL(site).host), sites.uses[name as keyof typeof SERVICES]] as const);
  const code = REPOSITORIES.map((name) => [link(repositoryOf(name), name), repositories.content[name]] as const);
  const proofs = `<p>${link(`${SECURITY}${home}`, checks.keys)} · ${link(`${PACKAGES}${home}`, checks.packages)}</p>`;
  const main = `<main id="content">
<div>
<h1>${escape(about.heading)}</h1>
<p class="lead">${escape(about.lead)}</p>
</div>
${identity(about)}
${section(state, `<ul class="progress">\n${progress.map((line) => `<li>${escape(line)}</li>`).join("\n")}\n</ul>`)}
${section(sites.title, table(sites.heads, services))}
${section(built.title, paragraphs(built.texts))}
${section(repositories.title, table(repositories.heads, code))}
${section(checks.title, `${paragraphs(checks.texts)}\n${proofs}`)}
${section(limits.title, paragraphs(limits.texts))}
${section(rights, paragraphs([footer.rights]))}
<p>${link(MISTAKE, about.mistake)}</p>
</main>`;
  return renderFrame({ locale, path: PROJECT.path, title, description, facts: [breadcrumb(locale, PROJECT.path, about.heading), projectFacts(locale, PROJECT.path)], main });
}
