import type { About } from "./about/text.ts";
import type { Topics } from "./topics/text.ts";

export type Locale = {
  lang: string;
  territory: string;
  dates: string;
  name: string;
  skip: string;
  nav: { label: string; project: string };
  home: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    parts: readonly (readonly [name: string, text: string])[];
    video: string;
    count: string;
    decompilation: string;
    viewer: string;
    code: string;
  };
  progress: readonly [string, string, string];
  missing: string;
  share: { title: string; lines: readonly string[] };
  about: About;
  topics: Topics;
  footer: {
    label: string;
    rights: string;
    game: { title: string; play: string; leaderboards: string; replays: string; status: string };
    project: { title: string; about: string; source: string; copy: string; decompilation: string; music: string; packages: string; contribute: string; report: string };
    languages: string;
  };
};
