import type { About } from "./about/text.ts";

export type Locale = {
  lang: string;
  territory: string;
  name: string;
  title: string;
  description: string;
  lead: string;
  progress: readonly [string, string, string];
  play: string;
  code: string;
  missing: string;
  share: { title: string; lines: readonly string[] };
  about: About;
  footer: {
    label: string;
    rights: string;
    game: { title: string; play: string; leaderboards: string; replays: string; status: string };
    project: { title: string; about: string; source: string; copy: string; decompilation: string; music: string; packages: string; contribute: string; report: string };
    languages: string;
  };
};
