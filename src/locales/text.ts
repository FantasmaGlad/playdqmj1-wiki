export type Locale = {
  lang: string;
  territory: string;
  name: string;
  title: string;
  description: string;
  lead: string;
  play: string;
  code: string;
  missing: string;
  footer: {
    label: string;
    rights: string;
    game: { title: string; play: string; leaderboards: string; replays: string; status: string };
    project: { title: string; source: string; copy: string; decompilation: string; contribute: string; report: string };
    languages: string;
  };
};
