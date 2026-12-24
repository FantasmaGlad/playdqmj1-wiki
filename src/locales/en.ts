import type { Locale } from "./text.ts";

export const EN: Locale = {
  lang: "en",
  territory: "en_US",
  name: "English",
  title: "PlayDQMJ1 | Dragon Quest Monsters: Joker fan project",
  description:
    "The monsters and the music of Dragon Quest Monsters: Joker in your browser, from your own ROM, which stays on your device. Unofficial fan project.",
  lead: "The monsters and the music of Dragon Quest Monsters: Joker, in your browser, from your own ROM.",
  play: "Play",
  code: "Source code",
  missing: "This page does not exist.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters: Joker", "Unofficial fan project"] },
  footer: {
    label: "Site map",
    rights:
      "Unofficial fan project, not affiliated with SQUARE ENIX. All rights to Dragon Quest Monsters: Joker and its music belong to ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX and SUGIYAMA KOBO.",
    game: { title: "Game", play: "Play", leaderboards: "Leaderboards", replays: "Replays", status: "Server status" },
    project: {
      title: "Project",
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
