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
    title: "Dragon Quest Monsters Joker (DQMJ1) fan project | PlayDQMJ1",
    description:
      "Fan project for Dragon Quest Monsters Joker (DQMJ1) on Nintendo DS, with its decompilation in C and a viewer for PC and browser. No battle can be played yet.",
    heading: "Dragon Quest Monsters Joker, rebuilt function by function",
    lead: "PlayDQMJ1 is an unofficial fan project for Dragon Quest Monsters Joker (DQMJ1), the Nintendo DS game of scouting and synthesis released in Japan in 2006. The goal is to play it on PC and in the browser, alone and online. No battle can be played yet.",
    parts: [
      ["The game in C", "The DS program is written back in C from its machine code. The battle module is fully written. Damage and skill effects are nearly all proven equal to the original; the rest of the battle is not proven yet. Exploration and menus come next."],
      ["The engine", "A new program in Rust reads your own ROM, on PC and in the browser. It shows the models and plays the music."],
      ["Online play", "The match server is running, but the viewer cannot connect to it."],
    ],
    video: "Video of the PlayDQMJ1 viewer, 14 seconds without sound. The blue slime of the game turns on a black background, with the F3 panel of measurements on the left. The settings menu opens, then closes.",
    count: "As of {day}, {written} of the game’s {functions} functions are written in C, or {share} of its code.",
    decompilation: "See the decompilation",
    viewer: "Open the viewer",
    code: "Source code",
  },
  progress: [
    "Works: opening your ROM, viewing its models, playing its music, changing the settings.",
    "Not yet: battles, exploration, saves.",
    "Planned: battles, the solo game, online matches, replays.",
  ],
  missing: "This page does not exist.",
  share: { title: "PlayDQMJ1", lines: ["Dragon Quest Monsters Joker", "Unofficial fan project"] },
  about: ABOUT_EN,
  topics: TOPICS_EN,
  footer: {
    label: "Site map",
    rights:
      "Unofficial fan project, not affiliated with SQUARE ENIX. All rights to Dragon Quest Monsters Joker and its music belong to ARMOR PROJECT, BIRD STUDIO, SQUARE ENIX and SUGIYAMA KOBO.",
    game: { title: "Game", play: "Open the viewer", leaderboards: "Leaderboards", replays: "Replays", status: "Server status" },
    project: {
      title: "Project",
      about: "About the project",
      source: "Source code",
      copy: "Backup copy on Codeberg",
      decompilation: "Decompilation",
      music: "Music editor",
      packages: "Packages",
      contribute: "Contribute",
      report: "Report a vulnerability",
    },
    languages: "Languages",
  },
};
