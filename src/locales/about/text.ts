import type { SERVICES } from "../../links.ts";

export const REPOSITORIES = [
  "playdqmj1-client",
  "playdqmj1-core",
  "playdqmj1-server",
  "playdqmj1-web",
  "playdqmj1-music",
  "playdqmj1-reverse",
  "playdqmj1-decomp",
  "playdqmj1-packages",
  "homebrew-playdqmj1",
  "playdqmj1-overlay",
  "playdqmj1-security",
  "playdqmj1-wiki",
  "playdqmj1-studio",
] as const;

type Row = readonly [name: string, value: string];
type Part = { title: string; texts: readonly string[] };

export type About = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  names: { game: string; others: readonly string[] };
  identity: { game: Row; system: Row; publisher: Row; kind: Row; runs: Row; written: Row; author: Row; license: Row };
  cover: string;
  state: string;
  sites: { title: string; heads: Row; uses: Record<keyof typeof SERVICES, string> };
  repositories: { title: string; heads: Row; content: Record<(typeof REPOSITORIES)[number], string> };
  checks: Part & { keys: string; packages: string };
  limits: Part;
  rights: string;
  mistake: string;
};
