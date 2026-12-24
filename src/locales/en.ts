import { ABOUT_EN } from "./about/en.ts";
import type { Locale } from "./text.ts";

export const EN: Locale = {
  lang: "en",
  territory: "en_US",
  name: "English",
  title: "PlayDQMJ1 | Dragon Quest Monsters: Joker fan project",
  description:
    "Viewer for the models and the music of Dragon Quest Monsters: Joker. No battle can be played yet. Unofficial fan project.",
  lead: "The monsters and the music of Dragon Quest Monsters: Joker, in your browser, from your own ROM.",
  progress: [
    "Works: opens your ROM, shows its models, plays its music, settings.",
    "Not yet: battles, exploration, saves.",
    "Planned: battles, the solo game, online matches, replays.",
  ],
  play: "Open the viewer",
  code: "Source code",
  missing: "This page does not exist.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters: Joker", "Unofficial fan project"] },
  about: ABOUT_EN,
  footer: {
    label: "Site map",
    rights:
      "Unofficial fan project, not affiliated with SQUARE ENIX. All rights to Dragon Quest Monsters: Joker and its music belong to ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX and SUGIYAMA KOBO.",
    game: { title: "Game", play: "Open the viewer", leaderboards: "Leaderboards", replays: "Replays", status: "Server status" },
    project: {
      title: "Project",
      about: "About the project",
      source: "Source code",
      copy: "Backup copy on Codeberg",
      decompilation: "Decompilation",
      music: "Music workshop",
      packages: "Packages",
      contribute: "Contribute",
      report: "Report a vulnerability",
    },
    languages: "Languages",
  },
};
