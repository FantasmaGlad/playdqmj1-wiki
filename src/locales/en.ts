import { ABOUT_EN } from "./about/en.ts";
import type { Locale } from "./text.ts";
import { TOPICS_EN } from "./topics/en.ts";

export const EN: Locale = {
  lang: "en",
  territory: "en_US",
  dates: "en-GB",
  name: "English",
  skip: "Skip to the content",
  nav: { label: "Pages", project: "Project" },
  home: {
    title: "PlayDQMJ1 | Dragon Quest Monsters: Joker in C and in Rust",
    description:
      "Decompilation of Dragon Quest Monsters: Joker (DQMJ1) in C, an engine in Rust for PC and browser, a server for online battles. No battle can be played yet.",
    heading: "Rebuilding Dragon Quest Monsters: Joker, function by function",
    steps: [
      ["Decompile.", "The code of the DS game is rewritten in C, then compared with the original."],
      ["Recompile.", "An engine in Rust is to follow the same rules, on the desktop and in the browser. For now it shows the models and plays the music."],
      ["Play together.", "An open-source server for online battles is written and running, but the client does not connect to it. No match can be played yet."],
    ],
    count: "In C as of {day}: {written} of the {functions} functions of the game.",
    decompilation: "See the decompilation",
    viewer: "Open the viewer",
    follow: "Follow the project on GitHub",
  },
  progress: [
    "Works: opens your ROM, shows its models, plays its music, settings.",
    "Not yet: battles, exploration, saves.",
    "Planned: battles, the solo game, online matches, replays.",
  ],
  missing: "This page does not exist.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters: Joker", "Unofficial fan project"] },
  about: ABOUT_EN,
  topics: TOPICS_EN,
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
